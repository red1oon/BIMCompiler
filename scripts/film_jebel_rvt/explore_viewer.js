// exploration helper (not part of the film): lists the Viewer's landing / hub / pill-tray controls on the private screen so the take's selectors are READ, not guessed.
'use strict';
const path = require('path'), L = require('./lib.js');
(async () => {
  const OO = process.env.OO, X = await L.startX(), S = await L.serve(OO, 0), base = 'http://127.0.0.1:' + S.port;
  const br = await L.launch(X, '/tmp/film_explore_udd'), pg = (await br.pages())[0] || await br.newPage();
  pg.on('console', m => { const x = m.text(); if (x.includes('§') && /BLANK|HUB|RVT_AFFIRM|VAULT/.test(x)) console.log('  page: ' + x.slice(0, 160)); });
  await pg.evaluateOnNewDocument(() => { window.open = function (u) { console.log('§TAKE_OPEN_STUB ' + u); return null; }; });
  await pg.goto(base + '/index.html', { waitUntil: 'domcontentloaded' }); await L.sleep(4000);
  const dump = async (label, sel) => console.log(label, JSON.stringify(await pg.evaluate(s => Array.from(document.querySelectorAll(s)).filter(e => e.offsetParent !== null).slice(0, 60).map(e => ({ id: e.id, cls: String(e.className).slice(0, 40), t: (e.innerText || e.title || '').trim().slice(0, 40), r: (r => [r.x | 0, r.y | 0, r.width | 0, r.height | 0])(e.getBoundingClientRect()) })), sel)));
  await dump('LANDING', 'button,[onclick],.icon,.mx-icon,[data-id]');
  await pg.evaluate(() => { if (window.openHub) openHub(); }); await L.sleep(2500);
  await dump('HUB', '.hub-card');
  await pg.evaluate(() => { openBlankViewer(); }); await L.sleep(8000);
  console.log('URL', pg.url());
  await dump('VIEWER', '#mobile-bar *, #pill-more, [id*=more], [id*=trigger], #pill-rail *');
  await pg.keyboard.press('Escape');
  const html = await pg.evaluate(() => Array.from(document.querySelectorAll('[id]')).filter(e => e.offsetParent !== null && /pill|more|dots|rail|tray/i.test(e.id)).map(e => e.id + ':' + (e.getBoundingClientRect().x | 0) + ',' + (e.getBoundingClientRect().y | 0)).slice(0, 60));
  console.log('PILL_IDS', JSON.stringify(html));
  await br.close(); S.close(); X.stop(); process.exit(0);
})();
