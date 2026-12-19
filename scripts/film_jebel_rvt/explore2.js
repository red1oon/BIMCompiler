'use strict';
const L = require('./lib.js');
(async () => {
  const OO = process.env.OO, X = await L.startX(), S = await L.serve(OO, 0), base = 'http://127.0.0.1:' + S.port;
  const br = await L.launch(X, '/tmp/film_explore_udd'), pg = (await br.pages())[0] || await br.newPage();
  await pg.evaluateOnNewDocument(() => { window.open = function (u) { return null; }; });
  await pg.goto(base + '/index.html', { waitUntil: 'domcontentloaded' }); await L.sleep(4000);
  await pg.screenshot({ path: '/tmp/ex_landing.png' });
  await pg.mouse.click(790, 540); await L.sleep(9000); await pg.screenshot({ path: "/tmp/ex_after1.png" });
  console.log(JSON.stringify(await pg.evaluate(() => Array.from(document.querySelectorAll('*')).filter(e => e.offsetParent !== null && (e.onclick || e.tagName === 'BUTTON' || /icon|gate|launch/i.test(String(e.className)))).slice(0, 40).map(e => (e.id || e.className || e.tagName).toString().slice(0, 30) + '|' + (e.innerText || '').trim().slice(0, 20) + '|' + ((r) => [r.x | 0, r.y | 0, r.width | 0, r.height | 0].join(','))(e.getBoundingClientRect())))));
  await br.close(); S.close(); X.stop(); process.exit(0);
})();
