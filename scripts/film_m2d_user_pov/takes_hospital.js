// ⚠ DO NOT REMOVE — film M2D user POV: the takes on the Hospital (public model, the SERVED split files + patches: fetch_live_hospital.sh <dir>). Slow in software rendering: few frames, one page for all marks.
// usage: HOSP=<dir> node takes_hospital.js H1   READ take.log and the §TAKE lines. The waits are cut in the film (said on its last card).
'use strict';
const L = require('./lib.js'), S = process.env.HOSP || process.env.HOME + '/.cache/film_m2d/hosp', LEVEL = process.env.LEVEL || 'c:plan:Level 3';
const hold = async (K, n) => { for (let i = 0; i < n; i++) await K.shot(); };
const btn = v => '#grid-overlay-panel .grid-view-btn[data-view="' + v + '"]';
(async () => {
  const K = await L.open('H1', { quiet: true, serve: S, url: '/buildings/Hospital_extracted.db' }); for (let i = 0; i < 5; i++) await K.pg.mouse.wheel(0, -120); await K.settle(); await K.pg.waitForTimeout(3000);
  K.mark('model'); await hold(K, 1);   // one still: the turning model costs about 20 s a frame without a graphics card
  K.from(); K.mark('two'); await K.key('2', '2'); await K.waitLog(/§M2D_FLOORS ask=/, 3600e3); await K.pg.waitForTimeout(3000); K.mark('list'); await hold(K, 1);
  const p = await K.at(btn(LEVEL)); await K.glide(p[0], p[1], 5); K.from(); await K.click('Level 3'); await K.waitLog(/§PLAN_OUTLINE_DRAWN/, 2400e3); await K.pg.waitForTimeout(3000); K.mark('plan'); await hold(K, 2);
  const f = await K.pg.evaluate(() => { const b = document.querySelector('#grid-overlay-panel b').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }); await K.glide(f[0], f[1], 5); await K.click('fold the list'); await K.pg.waitForTimeout(1000); K.mark('clean'); await hold(K, 2);
  // the move in: few real frames (about 40 s each), and with each the place of two model points on the picture (T.cam), so that the film can carry the picture smoothly from one real frame to the next
  K.anchor = await K.pg.evaluate(() => { const q = APP.three2ifc(APP.controls.target.x, APP.controls.target.y, APP.controls.target.z); return [q.ix, q.iy, q.iz]; }); await K.glide(715, 190, 8); K.mark('zoom');
await hold(K, 1);
  const goal = await K.pg.evaluate(() => { const e = APP._gridOverlayState.envCache; return [(e.xMin + e.xMax) / 2 + 22, (e.yMin + e.yMax) / 2 + 43, e.zMin]; });   // a row of rooms along a corridor, to be brought to the middle (metres from the middle of the model)
  const rest = () => K.pg.evaluate(() => new Promise(r => { let i = 0; (function f() { if (++i > 90) return r(); requestAnimationFrame(f); })(); }));
  const toward = async part => { const g = await K.px(...goal), dx = (640 - g[0]) * part, dy = (300 - g[1]) * part; await K.pg.mouse.down({ button: 'right' }); for (let q = 1; q <= 6; q++) await K.pg.mouse.move(715 + dx * q / 6, 190 + dy * q / 6); await K.pg.mouse.up({ button: 'right' }); await K.pg.mouse.move(715, 190); await rest(); const e = await K.px(...goal); return Math.hypot(640 - e[0], 300 - e[1]); };
  for (let i = 0; i < 3; i++) { K.ev('drag', 'slide'); await K.quietly(async () => { let off = await toward(i < 2 ? 0.45 : 0.9); for (let k = 0; i === 2 && off > 5 && k < 5; k++) off = await toward(0.9); console.log('§TAKE_SLIDE ' + i + ' off_px=' + off.toFixed(1)); }); }
  for (let i = 0; i < +(process.env.ZOOMS || 7); i++) { K.ev('wheel', 'zoom in'); await K.quietly(async () => { for (let q = 0; q < 6; q++) await K.pg.mouse.wheel(0, -120); }); console.log('§TAKE_ZOOM ' + i + ' cam=' + JSON.stringify(K.T.cam[Object.keys(K.T.cam).pop()].map(Math.round))); }
  K.mark('close'); await hold(K, 1);
  console.log('§TAKE_CAM ' + JSON.stringify(K.T.cam)); K.mark('end');
  await K.done();
})().catch(e => { console.error('§TAKE_FAIL ' + (e && e.stack || e)); process.exit(1); });
