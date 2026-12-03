// Wrap de Khopses : section « Côté clients » (nuits, mois, retour, appels, jours de travail) et duel clients contre Viggo.
// Usage : NONO_EMAIL=… node dev/tests/e2e46.js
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
  const t = await p.evaluate(() => {
    const ym = `${rpDay.getFullYear()}-${String(rpDay.getMonth() + 1).padStart(2, '0')}`;
    const cl = (h, call) => ({ mood: 'ok', done: true, checked: { $set: ['Rendez-vous client'] }, night: { hot: true, with: 'client' }, returnHour: h, callPartner: call });
    window.RP_APP.applyMonth('khopses', ym, { 1: cl(2, true), 2: cl(6, false) });
    const pm = new Date(rpDay.getFullYear(), rpDay.getMonth() - 1, 15), pym = `${pm.getFullYear()}-${String(pm.getMonth() + 1).padStart(2, '0')}`;
    window.RP_APP.applyMonth('khopses', pym, { 15: { mood: 'ok', done: true, night: { hot: true, with: 'viggo' } } });
    WORKDAYS.khopses = new Set([1, 4]);
    const c = C.find(x => x.id === 'khopses'), x = wrapExtras(c, rpDay.getFullYear());
    const box = document.createElement('div'); box.innerHTML = clientsHtml(c, x); return [...box.querySelectorAll('.fx, .battle-row, .battle-joke')].map(e => [...e.children].map(x => x.textContent.trim()).join(' ') || e.textContent.trim()).join(' | ');
  });
  console.log(t);
  ok(/Nuits avec un client 2 67 %/.test(t), 'nuits avec un client et part des nuits chaudes');
  ok(/vers 4 h au plus tard à 6 h/.test(t), 'retour moyen et plus tardif');
  ok(/Appels à Viggo 1/.test(t), 'appels à Viggo');
  ok(/lundi et jeudi/.test(t), 'jours de travail');
  ok(/Les clients ont eu sa préférence/.test(t), 'duel : les clients gagnent 2 à 1');
  console.log('erreurs :', errs.length ? errs : 'aucune'); if (errs.length) process.exitCode = 1;
  await b.close();
})();
