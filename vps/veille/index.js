// Veille du VPS : prévient sur Discord quand les services n'arrivent plus à joindre Google / Firebase, ou plantent.
// - écoute les journaux de tous les services pm2 (sans les modifier) : erreurs Firebase répétées → alerte ;
// - teste toutes les 5 minutes que Google répond bien au VPS ;
// - un service qui redémarre en boucle ou passe en « errored » → alerte ;
// - un message quand tout repart.
// L'adresse du webhook Discord est lue dans ~/secrets/veille-webhook.txt (jamais dans le code).
const pm2 = require('pm2');
const fs = require('fs');
const os = require('os');
const path = require('path');

const HOOK_FILE = process.env.VEILLE_WEBHOOK_FILE || path.join(os.homedir(), 'secrets', 'veille-webhook.txt');
const SONDE = process.env.VEILLE_SONDE || 'https://firestore.googleapis.com/';   // Google répond 404 quand tout va bien
const SELF = process.env.name || 'veille';
const MIN = 60e3;
const FENETRE = 30 * MIN, SEUIL = 3, CALME = 25 * MIN;                 // 3 erreurs en 30 min → alerte ; 25 min sans erreur → rétabli
const SONDE_TOUTES = +(process.env.VEILLE_SONDE_MS || 5 * MIN), SONDE_ECHECS = 3;
const ERR = /PERMISSION_DENIED|UNAUTHENTICATED|UNAVAILABLE|DEADLINE_EXCEEDED|RESOURCE_EXHAUSTED|invalid_grant|ECONNREFUSED|ECONNRESET|ETIMEDOUT|ENOTFOUND|EAI_AGAIN/;

const hook = fs.readFileSync(HOOK_FILE, 'utf8').trim();
const now = () => new Date().toLocaleString('fr-FR', { timeZone: 'Europe/Paris' });
const log = (...a) => console.log(now(), '|', ...a);
const clip = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

async function post(text) {
  log('Discord :', text.split('\n')[0]);
  try {
    const r = await fetch(hook, { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ username: 'Veille du VPS', content: clip(text, 1900) }) });
    if (!r.ok) log('Discord a répondu', r.status);
  } catch (e) { log('Discord injoignable :', e.message); }
}

// ---------- erreurs dans les journaux des services ----------
const svc = {};   // nom → { errs: [horodatages], alerted, last, lastAt }
const S = name => (svc[name] ||= { errs: [], alerted: false, last: '', lastAt: 0 });
function onLine(name, line) {
  if (name === SELF || !ERR.test(line)) return;
  const s = S(name), t = Date.now();
  s.errs = s.errs.filter(x => t - x < FENETRE); s.errs.push(t);
  s.last = line.trim(); s.lastAt = t;
  if (!s.alerted && s.errs.length >= SEUIL) {
    s.alerted = true;
    post(`⚠️ **${name}** n'arrive plus à joindre Google / Firebase (${s.errs.length} erreurs en 30 min).\nDernière : \`${clip(s.last, 300)}\``);
  }
}
setInterval(() => {
  for (const [name, s] of Object.entries(svc)) {
    if (s.alerted && Date.now() - s.lastAt > CALME) { s.alerted = false; s.errs = []; post(`✅ **${name}** fonctionne de nouveau (aucune erreur depuis 25 min).`); }
  }
}, MIN);

// ---------- plantages ----------
const exits = {};   // nom → horodatages des arrêts
const errored = new Set();
function onEvent(name, event) {
  if (name === SELF) return;
  if (event === 'exit') {
    const t = Date.now();
    exits[name] = (exits[name] || []).filter(x => t - x < 10 * MIN); exits[name].push(t);
    if (exits[name].length === 5) post(`⚠️ **${name}** redémarre en boucle (5 arrêts en 10 min).`);
  }
}
function checkList() {
  pm2.list((err, list) => {
    if (err) return log('pm2 list :', err.message);
    for (const p of list) {
      const name = p.name, st = p.pm2_env?.status;
      if (name === SELF) continue;
      if (st === 'errored' && !errored.has(name)) { errored.add(name); post(`🛑 **${name}** est arrêté sur erreur (pm2 : errored).`); }
      if (st === 'online' && errored.has(name)) { errored.delete(name); post(`✅ **${name}** est reparti.`); }
    }
  });
}

// ---------- test direct : Google répond-il au VPS ? ----------
let fails = 0, sondeAlert = false;
async function sonde() {
  let res;
  try { const r = await fetch(SONDE, { signal: AbortSignal.timeout(20e3) }); res = r.status; } catch (e) { res = e.cause?.code || e.cause?.message || e.message; }
  if (res === 404) {
    if (sondeAlert) post('✅ Google répond de nouveau normalement au VPS.');
    fails = 0; sondeAlert = false; return;
  }
  fails++; log('sonde :', res, `(${fails})`);
  if (fails === SONDE_ECHECS && !sondeAlert) {
    sondeAlert = true;
    post(`⚠️ Google ne répond plus normalement au VPS (réponse : ${res}, ${SONDE_ECHECS} fois de suite). Les services qui utilisent Firebase sont sans doute bloqués.`);
  }
}

pm2.connect(err => {
  if (err) { console.error('pm2 :', err); process.exit(1); }
  pm2.launchBus((e, bus) => {
    if (e) { console.error('bus pm2 :', e); process.exit(1); }
    const onLog = p => String(p.data || '').split('\n').forEach(l => l && onLine(p.process?.name, l));
    bus.on('log:out', onLog);
    bus.on('log:err', onLog);
    bus.on('process:event', p => onEvent(p.process?.name, p.event));
    log('Veille démarrée');
    post('👀 Veille du VPS démarrée : je préviens ici si un service n\'arrive plus à joindre Google / Firebase ou plante.');
    sonde(); setInterval(sonde, SONDE_TOUTES);
    checkList(); setInterval(checkList, MIN);
  });
});
