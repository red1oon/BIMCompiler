// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VIII "Redemption", TAKE E = chapter 10 "walk hands-free on mobile" (prompts/FILM_REVIT_LONG_MARCH.md PART VIII STORYBOARD v1,
// beat 18). The REAL Viewer on a Pixel-7-emulated page (412x915 CSS px, touch, mobile UA) opens the building take D reopened from the edited .rvt (take D's own export of the page DB,
// served at /__f/edited.db, never copied into the bim-ootb tree) → the Walk pill (#pill-walk, tapped) → the anchor prompt → Set (#walk-anchor-prompt button = APP.setWalkAnchor:
// the camera goes to the ground-floor door, §WALK_DOOR) → the PHONE turns: deviceorientation events (alpha 0 → 60 deg, beta 90 = held upright) → the camera yaw follows (measured
// from the camera, not assumed) → five steps, each the step detector's own call (A.walkStepCount++; A.advanceWalkStep(), as walk.js's pedometer and find_talk's FREE WALK do) →
// the camera's travel measured. usage: OO=<bim-ootb worktree> EDB=<take D edited_viewer.db> node take_e.js <out dir>   Read the log after every run; the exit code is not evidence.
'use strict';
const fs = require('fs'), path = require('path');
const C = require('./take_common.js');
const OUT = process.argv[2], OO = process.env.OO || '/tmp/wt-film-p8', EDB = process.env.EDB;
const PIXEL7 = { width: 412, height: 915, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true, isLandscape: false };
const UA = 'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';
(async () => {
  if (!EDB || !fs.existsSync(EDB)) { console.log('§TAKE_E_RESULT INCONCLUSIVE no EDB (run take D first)'); process.exit(2); }
  const S = await C.serve(OO, 0, { 'edited.db': EDB }), base = 'http://127.0.0.1:' + S.port;
  const br = await C.launch({ udd: path.join(OUT, 'udd') }); const R = await C.rig(br, base, OUT, 'E'), pg = R.pg; const res = {};
  const yaw = () => pg.evaluate(() => { const A = window.APP, d = new A.camera.position.constructor(); A.camera.getWorldDirection(d); return +(Math.atan2(d.x, -d.z) * 180 / Math.PI).toFixed(2); });
  const pos = () => pg.evaluate(() => window.APP.camera.position.toArray());
  const orient = (alpha) => pg.evaluate(a => window.dispatchEvent(Object.assign(new Event('deviceorientation'), { alpha: a, beta: 90, gamma: 0, absolute: false })), alpha);
  pg.on('dialog', async d => { console.log('§TAKE_E dialog ' + d.type() + ' "' + d.message().slice(0, 120) + '" accepted'); try { await d.accept(); } catch (e) { } });   // v1: an unanswered dialog froze the page (evaluate never returned)
  const T = (p, ms, what) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout ' + what)), ms))]);
  try {
    await pg.setUserAgent(UA); await pg.setViewport(PIXEL7);
    await pg.goto(base + '/viewer/viewer.html?db=/__f/edited.db', { waitUntil: 'domcontentloaded', timeout: 120e3 });
    await pg.waitForFunction(() => { try { return window.APP && window.APP.db && window.APP.streaming === false && window.APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0] > 0; } catch (e) { return false; } }, { timeout: 300e3 });
    res.phone = await pg.evaluate(() => ({ isMobile: window._isMobile === true, phone: !!(window._caps && window._caps.phone), w: innerWidth, h: innerHeight }));
    res.elements = await pg.evaluate(() => window.APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0]);
    await R.startRec(); await R.hold(3e3); await R.mark('opened', { elements: res.elements, phone: res.phone });
    const m1 = R.slog.length;
    const pill = await pg.evaluate(() => { const e = document.getElementById('pill-walk'); if (!e || !e.offsetParent) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    if (pill) { await T(pg.touchscreen.tap(pill[0], pill[1]), 8e3, 'tap pill').catch(e => console.log('§TAKE_E ' + e.message)); } else { console.log('§TAKE_E pill-walk not visible: APP.toggleWalkMode() used'); await pg.evaluate(() => window.APP.toggleWalkMode()); }
    console.log('§TAKE_E step pill done'); await R.hold(1500); res.prompt = await pg.evaluate(() => { const e = document.getElementById('walk-anchor-prompt'); return !!(e && e.style.display === 'block'); }); await R.mark('walk_prompt', { prompt: res.prompt }); await R.hold(2e3);
    const setb = await pg.evaluate(() => { const e = document.querySelector('#walk-anchor-prompt button'); if (!e || !e.offsetParent) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
    if (setb) await T(pg.touchscreen.tap(setb[0], setb[1]), 8e3, 'tap set').catch(e => console.log('§TAKE_E ' + e.message)); console.log('§TAKE_E step set done'); await R.hold(800);
    if (!(await pg.evaluate(() => window.APP.walkModeActive))) { console.log('§TAKE_E prompt button did not start the walk: APP.setWalkAnchor() used'); await pg.evaluate(() => window.APP.setWalkAnchor()); }
    res.door = await R.waitLine(/§WALK_DOOR|§WALK_MODE_START/, m1, 10e3); res.walk = await pg.evaluate(() => window.APP.walkModeActive === true);
    await R.hold(2500); await R.mark('at_door', { door: res.door, walk: res.walk });
    // the phone turns: a baseline reading, then a smooth 60-degree turn over 3 s
    for (let i = 0; i < 4; i++) { await orient(0); await R.hold(150); }
    const y0 = await yaw(); await R.mark('turn_start', { yaw: y0 });
    for (let i = 1; i <= 30; i++) { await orient(i * 2); await R.hold(100); }
    await R.hold(800); const y1 = await yaw(); res.turn_deg = +Math.abs(((y1 - y0 + 540) % 360) - 180).toFixed(1); res.turn_lines = R.slog.slice(m1).filter(l => /§WALK_(BASELINE|UNLOCK)/.test(l));
    await R.mark('turned', { yaw0: y0, yaw1: y1, deg: res.turn_deg }); await R.hold(1500);
    // five steps
    const p0 = await pos(); await R.mark('steps_start');
    for (let i = 0; i < 5; i++) { await pg.evaluate(() => { const A = window.APP; A.walkStepCount++; A.advanceWalkStep(); if (A.markDirty) A.markDirty(); }); await R.hold(700); }
    const p1 = await pos(); res.steps = await pg.evaluate(() => window.APP.walkStepCount); res.step_m = +Math.hypot(p1[0] - p0[0], p1[2] - p0[2]).toFixed(3);
    await R.mark('stepped', { steps: res.steps, metres: res.step_m }); await R.hold(3e3);
  } catch (e) { console.log('§TAKE_E_ERROR ' + (e && e.message)); res.error = String(e && e.message); }
  await R.stopRec(); R.save({ res, viewport_phone: [PIXEL7.width, PIXEL7.height], slog: R.slog.filter(l => /§(WALK|TAKE)/.test(l)).slice(0, 100), errs: R.errs.slice(0, 20), outside: R.outside.slice(0, 20) });
  console.log('§TAKE_E_RESULT ' + (res.error ? 'FAIL ' + res.error : (res.walk && res.turn_deg > 30 && res.step_m > 0.5 ? 'OK' : 'FAIL walk/turn/steps not measured')) + ' ' + JSON.stringify(res).slice(0, 1500));
  await br.close(); await S.close(); process.exit(0);
})();
