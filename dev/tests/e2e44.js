// Nuit de Khopses avec un client : Viggo qui coche puis décoche sa nuit chaude ou calme ne l'efface plus.
// Usage : NONO_EMAIL=… node dev/tests/e2e44.js
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const D=__dirname; const ok = (c, l) => { console.log((c ? '  ok  ' : '  ÉCHEC ') + l); if (!c) process.exitCode = 1; };
(async () => { const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 420, height: 900 } });
  await ctx.route('https://www.gstatic.com/firebasejs/**', r => r.fulfill({ body: fs.readFileSync(path.join(D, 'mockfb', r.request().url().split('/').pop())), contentType: 'application/javascript' }));
  await ctx.route('**fonts.g*.com**', r => r.fulfill({ body: '' }));
  const errs=[];
  const open = async (n, e) => { const p = await ctx.newPage(); p.on('pageerror', x => errs.push(n + ': ' + x.message));
    await p.addInitScript(([a, c]) => { window.name = a; window.MOCK_EMAIL = c; }, [n, e]);
    await p.goto('http://localhost:8765/'); await p.waitForTimeout(400); if (await p.isVisible('#login-btn')) await p.click('#login-btn'); await p.waitForTimeout(1500); return p; };
  const s = await ctx.newPage(); await s.goto('http://localhost:8765/icon.svg'); await s.evaluate(() => localStorage.removeItem('mockdb')); await s.close();
  const elle = await open('f2','jynette@example.com'), nono = await open('f1', process.env.NONO_EMAIL);
  await elle.evaluate(() => { go('khopses'); setNight('khopses', true, 'client'); state.khopses.mood='ok'; renderChar('khopses'); });
  await elle.click('#done-khopses'); await elle.waitForTimeout(2000);
  const look = async (p, l) => ok((await p.evaluate(() => { go('khopses'); return JSON.stringify(nightOf('khopses')) + ' | ' + (document.querySelector('.night-line')?.textContent || 'PAS DE LIGNE NUIT'); })).includes('avec un client'), l + ' : nuit de Khopses toujours avec un client');
  await look(nono, 'Nono');
  for (const [l, f] of [['viggo calme', () => setCalm('viggo', true)], ['viggo calme off', () => setCalm('viggo', false)], ['viggo chaude', () => setNight('viggo', true)], ['viggo chaude off', () => setNight('viggo', false)]]) {
    await nono.evaluate(f); await nono.evaluate(() => document.body.click()); await nono.waitForTimeout(1500);
    await look(nono, 'Nono après ' + l); await look(elle, 'Elle après ' + l);
  }
  console.log('erreurs :', errs.length ? errs : 'aucune'); if (errs.length) process.exitCode = 1; await b.close(); })();
