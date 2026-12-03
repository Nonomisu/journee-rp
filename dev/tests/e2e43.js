// Appel à Viggo : affiché sur le récap ; jamais envoyé si la nuit n'est plus « avec un client » au moment de valider
// (nuit changée depuis la fiche de Viggo, ou appel décoché sur un autre appareil de Jynette).
// Usage : NONO_EMAIL=… node dev/tests/e2e43.js
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ok = (c, l) => { console.log((c ? '  ok  ' : '  ÉCHEC ') + l); if (!c) process.exitCode = 1; };
(async () => { const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 420, height: 900 } });
  await ctx.route('https://www.gstatic.com/firebasejs/**', r => r.fulfill({ body: fs.readFileSync(path.join(__dirname, 'mockfb', r.request().url().split('/').pop())), contentType: 'application/javascript' }));
  await ctx.route('**fonts.g*.com**', r => r.fulfill({ body: '' }));
  const errs = [];
  const open = async (n, e) => { const p = await ctx.newPage(); p.on('pageerror', x => errs.push(n + ': ' + x.message));
    await p.addInitScript(([a, c]) => { window.name = a; window.MOCK_EMAIL = c; }, [n, e]);
    await p.goto('http://localhost:8765/'); await p.waitForTimeout(400); if (await p.isVisible('#login-btn')) await p.click('#login-btn'); await p.waitForTimeout(1500); return p; };
  const reset = async () => { const s = await ctx.newPage(); await s.goto('http://localhost:8765/icon.svg'); await s.evaluate(() => localStorage.removeItem('mockdb')); await s.close(); };
  const news = p => p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('mockdb') || '{}')).filter(k => k.startsWith('news/')));
  const clientCall = p => p.evaluate(() => { go('khopses'); WORKDAYS.khopses.clear(); setNight('khopses', true, 'client'); renderChar('khopses');
    const cb = document.getElementById('call-partner-khopses'); cb.checked = true; cb.dispatchEvent(new Event('change', { bubbles: true })); });
  const validate = async p => { await p.evaluate(() => { go('khopses'); state.khopses.mood ||= 'ok'; renderChar('khopses'); }); await p.click('#done-khopses'); await p.waitForTimeout(2000); };

  // 1. Cas normal : l'appel figure sur le récap et part à la validation.
  await reset(); let elle = await open('f2', 'jynette@example.com');
  await clientCall(elle); await elle.waitForTimeout(800); await validate(elle);
  ok(await elle.evaluate(() => document.querySelector('#view .recap')?.textContent.includes('appel à Viggo')), 'récap : « appel à Viggo »');
  let ks = await news(elle); ok(ks.some(k => k.includes('call')) && ks.some(k => k.includes('client')), 'nouvelles client + appel envoyées');
  await elle.close();

  // 2. Nono tente ensuite de cocher la nuit de Viggo avec Khopses : refusé, la nuit avec le client reste et ses nouvelles partent.
  await reset(); elle = await open('f2', 'jynette@example.com'); const nono = await open('f1', process.env.NONO_EMAIL);
  await clientCall(elle); await elle.waitForTimeout(1500);
  await nono.evaluate(() => { go('viggo'); setNight('viggo', true, 'khopses'); document.body.click(); }); await nono.waitForTimeout(2000);
  ok(await elle.evaluate(() => nightOf('khopses').with === 'client'), 'la nuit de Khopses reste avec le client');
  await validate(elle);
  ks = await news(elle); ok(ks.some(k => k.includes('call')) && ks.some(k => k.includes('client')), 'appel et client envoyés : ' + ks.join(', '));
  ok(await elle.evaluate(() => { const k = NEWS.find(n => n.key.startsWith('call:')); state.khopses.callPartner = false; const r = !newsStillTrue(k); state.khopses.callPartner = true; return r; }), 'garde-fou : un appel décoché ne part pas');
  await elle.close(); await nono.close();

  // 3. Deux appareils de Jynette : appel décoché sur l'un, validation sur l'autre.
  await reset(); const tel = await open('f2', 'jynette@example.com'); await clientCall(tel); await tel.waitForTimeout(1500);
  const pc = await open('f3', 'jynette@example.com');
  ok(await pc.evaluate(() => NEWS.some(n => n.key.startsWith('call:'))), 'PC : appel en attente retrouvé');
  await tel.evaluate(() => { go('khopses'); const cb = document.getElementById('call-partner-khopses'); cb.checked = false; cb.dispatchEvent(new Event('change', { bubbles: true })); }); await tel.waitForTimeout(2000);
  ok(await pc.evaluate(() => !NEWS.some(n => n.key.startsWith('call:'))), 'PC : appel retiré quand le téléphone le décoche');
  await validate(pc); await tel.waitForTimeout(1500);
  ks = await news(pc); ok(!ks.some(k => k.includes('call')) && ks.some(k => k.includes('client')), 'validation sur le PC : client envoyé, pas l\'appel');
  console.log('erreurs :', errs.length ? errs : 'aucune'); if (errs.length) process.exitCode = 1;
  await b.close();
})();
