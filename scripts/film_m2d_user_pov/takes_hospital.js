// ⚠ DO NOT REMOVE — film M2D user POV: the takes on the Hospital (public model, the SERVED split files + patches: fetch_live_hospital.sh <dir>). Slow in software rendering: few frames, one page for all marks.
// usage: HOSP=<dir> node takes_hospital.js H1   READ take.log and the §TAKE lines. The waits are cut in the film (said on its last card).
'use strict';
const L = require('./lib.js'), S = process.env.HOSP || process.env.HOME + '/.cache/film_m2d/hosp', LEVEL = process.env.LEVEL || 'c:plan:Level 3';
const hold = async (K, n) => { for (let i = 0; i < n; i++) await K.shot(); };
const btn = v => '#grid-overlay-panel .grid-view-btn[data-view="' + v + '"]';
(async () => {
  const K = await L.open('H1', { serve: S, url: '/buildings/Hospital_extracted.db' }); for (let i = 0; i < +(process.env.NEAR || 4); i++) { await K.pg.mouse.wheel(0, -120); await K.settle(); } await K.pg.waitForTimeout(3000);
  K.mark('model'); await hold(K, 1);   // one still: the turning model costs about 20 s a frame without a graphics card
  K.from(); K.mark('two'); await K.key('2', '2'); await K.waitLog(/§M2D_FLOORS ask=/, 3600e3); await K.pg.waitForTimeout(3000); K.mark('list'); await hold(K, 1);
  const p = await K.at(btn(LEVEL)); await K.glide(p[0], p[1], 5); K.from(); await K.click('Level 3'); await K.waitLog(/§PLAN_CAPTION/, 1200e3); await K.pg.waitForTimeout(3000); K.mark('plan'); await hold(K, 2);
  const f = await K.pg.evaluate(() => { const b = document.querySelector('#grid-overlay-panel b').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }); await K.glide(f[0], f[1], 5); await K.click('fold the list'); await K.pg.waitForTimeout(1000); K.mark('clean'); await hold(K, 2);
  K.mark('zoom'); const t = Date.now(); await K.wheel(-100, 2); const ms = (Date.now() - t) / 2, Z = Math.max(12, Math.min(60, Math.round(900e3 / ms * 0.55))), D = Math.round(Z * 0.8); console.log('§TAKE_COST ms_per_frame=' + ms.toFixed(0) + ' zoom_frames=' + Z + ' slide_frames=' + D);
  await K.wheel(-2900, Z); K.mark('close'); await hold(K, 1); await K.drag(-180, 60, D, 'right'); K.mark('end'); await hold(K, 2);
  await K.done();
})().catch(e => { console.error('§TAKE_FAIL ' + (e && e.stack || e)); process.exit(1); });
