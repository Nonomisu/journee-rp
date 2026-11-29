// Chasse par rangs depuis Journée RP : rangs et oiseaux venus d'Iloh (résumé), ratios, oiseau, groupe (tirage commun, meilleur rang,
// après « avec qui »), tirage figé à la validation, plus de prise à la main ; code commun identique à celui d'Iloh Khurdan.
// Usage : NONO_EMAIL=… node dev/tests/e2e42.js [largeur]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const W = +(process.argv[2] || 420);
const common = f => { const s = fs.readFileSync(f, 'utf8'); return s.slice(s.indexOf('// ==== Chasse : code commun'), s.indexOf('// ==== Fin du code commun de la chasse ===='));
};
const ok = (c, l) => { console.log((c ? '  ok  ' : '  ÉCHEC ') + l); if (!c) process.exitCode = 1; };
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: W, height: 900 } });
  await ctx.clock.setFixedTime(new Date('2026-12-02T14:00:00'));   // journée RP du 2 décembre (nouveau système)
  await ctx.route('https://www.gstatic.com/firebasejs/**', r => r.fulfill({ body: fs.readFileSync(path.join(__dirname, 'mockfb', r.request().url().split('/').pop())), contentType: 'application/javascript' }));
  await ctx.route('**fonts.g*.com**', r => r.fulfill({ body: '' }));
  await ctx.route('https://cdn.jsdelivr.net/**', r => r.fulfill({ body: 'window.htmlToImage={toBlob:async()=>new Blob(["png"])};', contentType: 'application/javascript' }));
  const calls = []; await ctx.route('https://discord.test/**', r => { calls.push(r.request().method()); r.fulfill({ status: 200, contentType: 'application/json', body: '{"id":"m1"}' }); });
  const errs = [];
  const rp = new Date(Date.parse('2026-12-02T14:00:00') - 5 * 3600e3), pad = n => String(n).padStart(2, '0'), iso = `${rp.getFullYear()}-${pad(rp.getMonth() + 1)}-${pad(rp.getDate())}`;
  const live = { iso, at: 1, names: { boroo: 'Boroo', reaksa: 'Reaksa' }, players: {}, ops: {}, todo: {}, events: [], shared: {}, fiches: {}, joins: [], projects: [],
    hunt: { ranks: { tamachag: 'elite', taiga: 'initie', reaksa: 'elite' }, birds: { tamachag: { name: 'Aigle royal', traits: 'indépendant et neutre', size: 'grand' }, taiga: { name: 'Faucon crécerelle', size: 'petit' } }, rare: {}, fem: { reaksa: true } } };
  const seed = await ctx.newPage(); await seed.goto('http://localhost:8765/icon.svg');
  await seed.evaluate(([iso, live]) => { localStorage.removeItem('mockdb'); localStorage.setItem('mockdb', JSON.stringify({ ['iloh/_live/months/' + iso]: live })); }, [iso, live]); await seed.close();
  const p = await ctx.newPage(); p.on('pageerror', x => errs.push(x.message));
  await p.addInitScript(e => { window.name = 'f1'; window.MOCK_EMAIL = e; }, process.env.NONO_EMAIL);
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(400); if (await p.isVisible('#login-btn')) await p.click('#login-btn'); await p.waitForTimeout(1500);
  const wide = () => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  const row = l => p.textContent(`.act-wrap:has([data-act="${l}"])`);

  ok(common(path.join(__dirname, '..', 'apercu.html')) === common('/home/claude/khurdan/dev/apercu.html'), 'code de la chasse identique à celui d\'Iloh Khurdan');
  console.log('Solo (Tamachag, Chasseur d\'élite, Aigle royal)');
  await p.evaluate(() => { go('tamachag'); state.tamachag.checked.add('Chasse solo'); renderChar('tamachag'); }); await p.waitForTimeout(300);
  const s1 = await p.evaluate(() => huntFor('tamachag', 'Chasse solo'));
  ok(s1.rank === 'elite' && s1.bird?.name === 'Aigle royal' && (await row('Chasse solo')).includes('Chasseur d\'élite'), 'ratios de Chasseur d\'élite (rang venu d\'Iloh), Aigle royal');
  ok(await p.locator('.act-wrap:has([data-act="Chasse solo"]) .hunt.bird').count() === 1, 'ligne de l\'oiseau');
  ok(await p.evaluate(() => huntFor('khubunjin', 'Chasse solo', rpDay)?.none || !HUNTS.khubunjin) , 'sans rang : pas de tirage');

  console.log('Groupe : Tamachag avec Taiga et Boroo (personnage de l\'Iloh)');
  await p.evaluate(() => { state.tamachag.checked.delete('Chasse solo'); state.tamachag.checked.add('Chasse en groupe'); renderChar('tamachag'); }); await p.waitForTimeout(200);
  ok((await row('Chasse en groupe')).includes('Indique avec qui'), 'tirage seulement une fois le groupe indiqué');
  const g = await p.evaluate(() => { setWith('tamachag', 'Chasse en groupe', 'taiga', true, true); setWith('tamachag', 'Chasse en groupe', 'boroo', true, true);
    state.taiga.checked.add('Chasse en groupe'); setWith('taiga', 'Chasse en groupe', 'tamachag', true, true); setWith('taiga', 'Chasse en groupe', 'boroo', true, true); renderChar('tamachag');
    return [huntFor('tamachag', 'Chasse en groupe'), huntFor('taiga', 'Chasse en groupe')]; });
  ok(g[0].lead === 'tamachag' && g[0].rank === 'elite' && g[0].crew.join() === 'boroo,taiga,tamachag', 'meilleur rang du groupe : Tamachag');
  ok(JSON.stringify(g[0].catches) === JSON.stringify(g[1].catches) && g[0].bird.name === 'Aigle royal' && g[1].bird.name === 'Faucon crécerelle', 'tirage commun sur les deux fiches, chaque oiseau chasse pour son maître');
  await p.evaluate(() => { const L = ILOH_LIVE; L.hunt.ranks.taiga = 'elite'; L.hunt.ranks.tamachag = 'initie'; renderChar('tamachag'); });
  ok(await p.evaluate(() => huntFor('tamachag', 'Chasse en groupe').lead) === 'taiga', 'rangs changés dans l\'Iloh (avant validation) : le meilleur rang suit');
  await p.evaluate(() => { const L = ILOH_LIVE; L.hunt.ranks.taiga = 'initie'; L.hunt.ranks.tamachag = 'elite'; });

  console.log('Validation et prise à la main');
  await p.evaluate(() => { state.tamachag.mood ||= 'Calme'; renderChar('tamachag'); document.getElementById('done-tamachag').click(); }); await p.waitForTimeout(1500);
  const ym = iso.slice(0, 7), dd = String(+iso.slice(8)), d = await p.evaluate(() => JSON.parse(localStorage.getItem('mockdb')));
  ok(d[`days/tamachag/months/${ym}`]?.[dd]?.huntRes?.['Chasse en groupe']?.lead === 'tamachag', 'tirage figé et enregistré (huntRes)');
  ok(await p.evaluate(() => { ILOH_LIVE.hunt.ranks.tamachag = 'independant'; ILOH_LIVE.hunt.ranks.taiga = 'independant'; return huntFor('tamachag', 'Chasse en groupe').rank === 'elite'; }), 'fiche validée : le tirage ne bouge plus');
  await p.evaluate(() => { state.taiga.huntSet = { 'Chasse en groupe': [{ name: 'Mammouth', qty: 1 }] }; renderChar('tamachag'); });
  ok(!(await p.evaluate(() => huntFor('taiga', 'Chasse en groupe').manual)) && await p.locator('[data-hunt-mode]').count() === 0, 'plus de prise choisie à la main (bouton retiré, ancien choix ignoré)');
  ok(await p.evaluate(() => { setWith('taiga', 'Chasse en groupe', 'shiruun', true, true); const h = huntFor('taiga', 'Chasse en groupe'); return h.rank === 'maitre' && h.lead === 'shiruun' && HUNT_RANKS.find(r => r.id === 'maitre').fail === HUNT_RANKS.find(r => r.id === 'elite').fail; }), 'Shiruun, Maître de chasse : rang le plus haut d\'un groupe (ratios d\'élite)');
  ok(await p.evaluate(() => huntGame('taiga', 'Chasse en groupe').includes('Muu shuwuu') && !huntGame('taiga', 'Chasse en groupe').includes('Tigre')), 'proies proposées : la nouvelle liste (Tigre retiré)');
  ok(await wide(), 'pas de débordement horizontal');
  console.log('erreurs :', errs.length ? errs : 'aucune'); if (errs.length) process.exitCode = 1;
  await b.close();
})();
