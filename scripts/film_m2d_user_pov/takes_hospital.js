// ⚠ DO NOT REMOVE — film M2D user POV: the takes on the Hospital (public model, the SERVED split files + patches: fetch_live_hospital.sh <dir>). Slow in software rendering: few frames, one page for all marks.
// usage: HOSP=<dir> node takes_hospital.js H1   READ take.log and the §TAKE lines. The waits are cut in the film (said on its last card).
'use strict';
const L = require('./lib.js'), S = process.env.HOSP || process.env.HOME + '/.cache/film_m2d/hosp', LEVEL = process.env.LEVEL || 'c:plan:Level 3';
const hold = async (K, n) => { for (let i = 0; i < n; i++) await K.shot(); };
const btn = v => '#grid-overlay-panel .grid-view-btn[data-view="' + v + '"]';
(async () => {
  const K = await L.open('H1', { serve: S, url: '/buildings/Hospital_extracted.db' }); for (let i = 0; i < +(process.env.NEAR || 4); i++) { await K.pg.mouse.wheel(0, -120); await K.settle(); } await K.pg.waitForTimeout(3000);
  K.mark('model'); await K.drag(-110, -14, +(process.env.ORBIT || 44)); await hold(K, 2);
  K.from(); K.mark('two'); await K.key('2', '2'); await K.waitLog(/§M2D_FLOORS ask=/, 3600e3); await K.pg.waitForTimeout(3000); K.mark('list'); await hold(K, 3);
  const p = await K.at(btn(LEVEL)); await K.glide(p[0], p[1], 14); K.from(); await K.click('Level 3'); await K.waitLog(/§PLAN_CAPTION/, 1200e3); await K.pg.waitForTimeout(3000); K.mark('plan'); await hold(K, 3);
  const f = await K.pg.evaluate(() => { const b = document.querySelector('#grid-overlay-panel b').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }); await K.glide(f[0], f[1], 10); await K.click('fold the list'); await K.pg.waitForTimeout(1000); K.mark('clean'); await hold(K, 3);
  await K.glide(700, 380, 10); K.mark('zoom'); await K.wheel(-1500, 60); K.mark('close'); await hold(K, 3); await K.drag(-180, 60, 60, 'right'); K.mark('end'); await hold(K, 3);
  await K.done();
})().catch(e => { console.error('§TAKE_FAIL ' + (e && e.stack || e)); process.exit(1); });
