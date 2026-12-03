// Wrap : les activités communes acceptées dans Iloh Khurdan comptent dans les statistiques, sans changer l'historique.
// Usage : NONO_EMAIL=… node dev/tests/e2e45.js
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
    const y = rpDay.getFullYear(), id = 'taiga';
    // Trois jours passés : une fiche avec « Couture », et deux activités communes acceptées dans l'Iloh.
    const ym = `${y}-${String(rpDay.getMonth() + 1).padStart(2, '0')}`;
    window.RP_APP.applyMonth(id, ym, { 1: { mood: 'ok', checked: { $set: ['Couture'] }, done: true }, 2: { mood: 'ok', checked: { $set: ['Couture'] }, done: true } });
    window.RP_APP.applyIloh(id, ym, { 1: { added: ['Banquet du Naadam'], with: { 'Banquet du Naadam': ['tamachag'] } }, 2: { added: ['Banquet du Naadam'] }, 3: { added: ['Banquet du Naadam'] } });
    const c = C.find(x => x.id === id), d1 = new Date(y, rpDay.getMonth(), 1);
    const rec = dayRecord(c, d1), rec3 = dayRecord(c, new Date(y, rpDay.getMonth(), 3));
    const yearDays = Array.from({ length: 366 }, (_, i) => new Date(y, 0, 1 + i)).filter(d => d.getFullYear() === y);
    return { acts: rec.acts, added: rec.ilohAdded, rec3: rec3 && rec3.ilohAdded, top: statsFor(c, yearDays).acts };
  });
  console.log(JSON.stringify(r));
  ok(r.acts.join() === 'Couture' && r.added.join() === 'Banquet du Naadam', 'historique : la fiche reste telle quelle, l\'activité de l\'Iloh à part');
  ok(r.rec3?.join() === 'Banquet du Naadam', 'jour rempli seulement dans l\'Iloh : compté');
  ok(r.top[0]?.[0] === 'Banquet du Naadam' && r.top[0][1] === 3, 'wrap : activité de l\'Iloh comptée (×3)');
  console.log('erreurs :', errs.length ? errs : 'aucune'); if (errs.length) process.exitCode = 1;
  await b.close();
})();
