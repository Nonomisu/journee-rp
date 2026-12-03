// Wrap : accords selon le genre du personnage (occupé·e, vu·e, discret·ète), « au Ralliement », mois abrégés.
// Usage : node dev/tests/e2e47.js   (aperçu, sans connexion)
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const ok = (c, l) => { console.log((c ? '  ok  ' : '  ÉCHEC ') + l); if (!c) process.exitCode = 1; };
(async () => { const b = await chromium.launch(); const p = await b.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.route('**fonts.g*.com**', r => r.fulfill({ body: '' }));
  await p.route('**/dev/apercu.html', r => r.fulfill({ body: fs.readFileSync(path.join(__dirname, '..', 'apercu.html')), contentType: 'text/html; charset=utf-8' }));
  await p.goto('http://localhost:8765/dev/apercu.html'); await p.waitForTimeout(800);
  const t = await p.evaluate(() => { simulateWrapDay = true;
    return Object.fromEntries(['taiga', 'tamachag'].map(id => { state[id].view = 'history'; state[id].wrap = true; go(id); return [id, document.querySelector('article.wrap').textContent.replace(/\s+/g, ' ')]; })); });
  ok(t.taiga.includes("Ce qui l'a occupée") && t.taiga.includes("Là où on l'a vue"), 'Taiga : occupée, vue');
  ok(/Ce qui l'a occupé(?!e)/.test(t.tamachag) && /Là où on l'a vu(?!e)/.test(t.tamachag), 'Tamachag : occupé, vu');
  ok(!/discrete\b/.test(t.taiga + t.tamachag), 'plus de « discrete »');
  ok(!/à Le |à Chez /.test(t.taiga + t.tamachag), 'plus de « à Le » ni « à Chez »');
  ok(!/mars\.|avri\.|jui\./.test(t.taiga + t.tamachag), 'mois abrégés corrects');
  console.log('erreurs :', errs.length ? errs : 'aucune'); if (errs.length) process.exitCode = 1;
  await b.close(); })();
