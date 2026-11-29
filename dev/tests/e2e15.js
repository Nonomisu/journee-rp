// Chasse : plus de prise choisie à la main (tirage seulement) ; déroulé du jour : une activité sur deux périodes apparaît dans chacune.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => { const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 420, height: 900 } });
  await ctx.route('https://www.gstatic.com/firebasejs/13.1.0/*', r => r.fulfill({ body: fs.readFileSync(path.join(path.join(__dirname, 'mockfb'), r.request().url().split('/').pop())), contentType: 'application/javascript' }));
  await ctx.route('**fonts.googleapis.com**', r => r.fulfill({ body: '', contentType: 'text/css' }));
  const errs = []; const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(e => { window.name = 'hu'; window.MOCK_EMAIL = e; }, process.env.NONO_EMAIL);
  await p.goto('http://localhost:8765/'); await p.evaluate(() => localStorage.removeItem('mockdb')); await p.reload(); await p.waitForTimeout(400); await p.click('#login-btn'); await p.waitForSelector('#login[hidden]', { state: 'attached' });
  await p.evaluate(() => go('tamachag'));
  await p.click('[data-act="Chasse solo"]'); await p.waitForTimeout(150);
  console.log('Tirage :', (await p.textContent('.hunt')).trim());
  console.log('Choix à la main :', await p.locator('[data-hunt-mode]').count() === 0 ? 'retiré (ok)' : 'ÉCHEC encore présent');
  // Activité sur deux périodes
  await p.click('[data-slot="matin"][data-for="Chasse solo"]').catch(() => {}); await p.click('[data-slot="aube"][data-for="Chasse solo"]').catch(() => {});
  await p.evaluate(() => { state.tamachag.slots['Chasse solo'] = ['aube', 'matin']; renderChar('tamachag'); });
  await p.click('#done-tamachag'); await p.waitForTimeout(1200);
  console.log('Récap :', await p.$$eval('#view .recap .recap-list li', l => l.map(x => x.textContent.trim().replace(/\s+/g, ' '))));
  const db = JSON.parse(await p.evaluate(() => localStorage.getItem('mockdb'))); const ym = await p.evaluate(() => RP_APP.ym), d = await p.evaluate(() => RP_APP.day);
  console.log('Enregistré :', JSON.stringify(db[`days/tamachag/months/${ym}`]?.[d]?.checked));
  console.log('erreurs :', errs.length ? errs : 'aucune'); await b.close(); })();
