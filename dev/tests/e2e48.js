// Wrap : « Duo de l'année » = duo qui a fait le plus d'activités ensemble (« avec d'autres personnages », retours d'Iloh),
// une activité notée sur les deux fiches comptant une seule fois.
// Usage : NONO_EMAIL=… node dev/tests/e2e48.js
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ok = (c, l) => { console.log((c ? '  ok  ' : '  ÉCHEC ') + l); if (!c) process.exitCode = 1; };
(async () => { const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 420, height: 900 } });
  await ctx.route('https://www.gstatic.com/firebasejs/**', r => r.fulfill({ body: fs.readFileSync(path.join(__dirname, 'mockfb', r.request().url().split('/').pop())), contentType: 'application/javascript' }));
  await ctx.route('**fonts.g*.com**', r => r.fulfill({ body: '' }));
  const errs = [];
  const s0 = await ctx.newPage(); await s0.goto('http://localhost:8765/icon.svg'); await s0.evaluate(() => localStorage.removeItem('mockdb')); await s0.close();
  const p = await ctx.newPage(); p.on('pageerror', x => errs.push(x.message));
  await p.addInitScript(() => { window.name = 'f2'; window.MOCK_EMAIL = 'jynette@example.com'; });
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(400); if (await p.isVisible('#login-btn')) await p.click('#login-btn'); await p.waitForTimeout(1500);
  const r = await p.evaluate(() => {
    const pm = new Date(rpDay.getFullYear(), rpDay.getMonth() - 1, 1), ym = `${pm.getFullYear()}-${String(pm.getMonth() + 1).padStart(2, '0')}`;
    const e = (acts, w) => ({ mood: 'ok', done: true, checked: { $set: acts }, withActs: w });
    // Taiga et Tamachag : Cuisine le 1er notée sur les deux fiches (1 seule fois), Chasse le 2 ; Taiga et Ankhbayar : 3 activités.
    window.RP_APP.applyMonth('taiga', ym, { 1: e(['Cuisine'], { Cuisine: ['tamachag'] }), 3: e(['Couture'], { Couture: ['ankhbayar'] }), 4: e(['Couture'], { Couture: ['ankhbayar'] }) });
    window.RP_APP.applyMonth('tamachag', ym, { 1: e(['Cuisine'], { Cuisine: ['taiga'] }), 2: e(['Chasse'], { Chasse: ['taiga'] }) });
    window.RP_APP.applyMonth('ankhbayar', ym, { 5: e(['Pêche'], { Pêche: ['taiga', 'Shiruun'] }) });
    Object.keys(hotDuoCache).forEach(k => delete hotDuoCache[k]);
    return actDuo(rpDay.getFullYear());
  });
  console.log(JSON.stringify(r));
  ok(r && r.pair.join('+') === 'ankhbayar+taiga' && r.n === 3, 'duo de l\'année : Ankhbayar et Taiga (3), devant Taiga et Tamachag (2, doublon compté une fois)');
  console.log('erreurs :', errs.length ? errs : 'aucune'); if (errs.length) process.exitCode = 1;
  await b.close();
})();
