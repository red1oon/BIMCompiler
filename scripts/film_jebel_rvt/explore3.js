'use strict';
const L = require('./lib.js');
(async () => {
  const OO = process.env.OO, X = await L.startX(), S = await L.serve(OO, 0), base = 'http://127.0.0.1:' + S.port;
  const br = await L.launch(X, '/tmp/film_explore_udd'), pg = (await br.pages())[0] || await br.newPage();
  await pg.evaluateOnNewDocument(() => { window.open = function (u) { return null; }; });
  await pg.goto(base + '/viewer/viewer.html?blank=1&ghost=1', { waitUntil: 'domcontentloaded' }); await L.sleep(7000);
  await pg.mouse.click(1880, 1040); await L.sleep(2000); await pg.screenshot({ path: '/tmp/ex_tray.png' });
  console.log(JSON.stringify(await pg.evaluate(() => [896, 943, 849].map(y => { const e = document.elementFromPoint(1883, y); return e ? [e.tagName, e.id, e.className && e.className.baseVal === undefined ? e.className : '', e.getAttribute('aria-label'), e.title, e.parentElement && e.parentElement.id, e.parentElement && e.parentElement.className && String(e.parentElement.className).slice(0,40), e.closest('[data-pill-id],[data-pill],[data-id]') && Object.assign({}, e.closest('[data-pill-id],[data-pill],[data-id]').dataset)] : null; }))));
  console.log(JSON.stringify(await pg.evaluate(() => Array.from(document.querySelectorAll('[id]')).filter(e => { const r = e.getBoundingClientRect(); return false; }).slice(0, 50).map(e => (e.id || e.getAttribute('data-id')) + '|' + (e.title || e.innerText || '').trim().slice(0, 24) + '|' + ((r) => [r.x | 0, r.y | 0, r.width | 0, r.height | 0].join(','))(e.getBoundingClientRect())))));
  await br.close(); S.close(); X.stop(); process.exit(0);
})();
