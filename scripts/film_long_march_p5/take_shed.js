// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART V "Blitzkrieg", take S (prompts/FILM_REVIT_LONG_MARCH.md PART V STORYBOARD v1, beats 0b / 2 / 6 / 17): the shed.
// NVIDIA GPU, under `flock /tmp/claude-1000/gpu.lock` + the browser lock, alone. The steps are W-DXF-ADD-BAY's (bim-ootb modeller/tests/witness_dxf_add_bay.js): the 9
// CLI-marked shed sheets (SHED_MARKED_DIR, private, never committed) through Open ▸ DXF, the editor's Element defaults ▸ building.type ▸ Farming Shed ▸ Set, Convert —
// all OFF picture (the recording starts on the converted 3D model, as the public BricsCAD film showed it) — then "Add a bay" at the max end, filmed:
//   the camera looks from +y so the bay axis (+x) runs to SCREEN-LEFT (the map arrow's direction: the match cut) and tracks along +x at a steady world speed whose
//   screen speed is logged (§FILM_TRACK px_per_s) for the opening's push · §FILM_MORPH_TARGET: the shed's max end and the new bay's place on screen at the press ·
//   the bay: §DXF-BAY plan ok / §DXF-BAY-BOM (REPEAT … CONVENTION) / §DXF-BAY committed verify=true, the copies = one typical bay (W-DXF-ADD-BAY B1's counts) ·
//   one engine: window.BomStrategies.REPEAT / SPAN wrapped with counters on the ONE module object the page loaded (bay_add.js looks it up per call) — the bay's calls.
// Every number on screen is a § line of THIS run. Read take_S.log after every run; the exit code is not evidence.
// usage: OO=<bim-ootb worktree> SHED_MARKED_DIR=<dir> node take_shed.js <out dir>
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(OUT, { recursive: true });
const MARKED = process.env.SHED_MARKED_DIR || path.join(os.homedir(), 'Videos', '_recipes_kept', 'dxf2bim_film_work', 'why', 'cli', 'marked');
const WANT = { IfcBeam: 2, IfcWall: 2, IfcMember: 12, IfcPlate: 9, IfcColumn: 2, IfcFooting: 2 };
let pass = 0, fail = 0; const V = {};
const assert = (k, n, ok, x) => { V[k] = !!ok; if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + 'S ' + k + ' ' + n + (x ? '  ' + String(x).slice(0, 500) : '')); console.log('§TAKE_S_VERDICT ' + k + '=' + (ok ? 'PASS' : 'FAIL')); };

(async () => {
  const files = fs.existsSync(MARKED) ? fs.readdirSync(MARKED).filter(f => /\.dxf$/i.test(f)).sort().map(f => path.join(MARKED, f)) : [];
  if (files.length !== 9) { console.log('§TAKE_S FATAL the 9 marked shed sheets are missing (' + MARKED + ', found ' + files.length + ')'); process.exit(2); }
  const S = await C.serve(OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({});
  const R = await C.rig(br, base, OUT, 'S'), pg = R.pg, K = C.kit(R);
  console.log('§TAKE_MACHINE ' + JSON.stringify(C.machine()) + ' chrome=' + await br.version());
  const t0 = Date.now();
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 });
  await pg.waitForFunction('window.__sceneReady===true && window.DxfImportUI && window.Bonsai', { timeout: 180000 });
  await pg.evaluate(() => { window.DxfImportUI.state.arrangeOnOpen = false; });
  await pg.click('#b-open'); await pg.waitForSelector('#m-open-panel .mo-row[data-key="__dxf"]', { visible: true });
  const [ch] = await Promise.all([pg.waitForFileChooser(), pg.click('#m-open-panel .mo-row[data-key="__dxf"]')]); await ch.accept(files);
  await pg.waitForFunction('window.DxfImportUI.state.gate && window.DxfMetaEditor && !window.DxfMetaEditor.state.busy', { timeout: 300000 }); await C.sleep(800);
  const how = await pg.evaluate(async t => { const sh = document.querySelector('#dm-panel [data-act="sec"][data-sec="edefaults"]'); if (!sh) return 'no Element defaults section';
    if (!window.DxfMetaEditor.state.sec.edefaults) { sh.click(); await new Promise(r => setTimeout(r, 400)); }
    const row = document.querySelector('#dm-panel [data-edef="building.type"]'); if (!row) return 'no building.type row'; const sel = row.querySelector('select'); if (!sel) return 'no select';
    sel.value = t; sel.dispatchEvent(new Event('change', { bubbles: true })); const set = row.querySelector('[data-act="edefset"]'); if (!set) return 'no Set button'; set.click(); return 'set'; }, 'Farming Shed');
  console.log('§TAKE_S_TYPE Farming Shed: ' + how); await C.sleep(1500);
  await pg.waitForFunction('window.DxfImportUI.state.gate && window.DxfMetaEditor && !window.DxfMetaEditor.state.busy', { timeout: 300000 }); await C.sleep(800);
  await pg.waitForFunction('window.DxfImportUI.state.gate && window.DxfImportUI.state.gate.ok', { timeout: 300000 }).catch(() => { });
  await pg.click('#dxf-convert'); await pg.waitForFunction('window.DxfImportUI.state.last && window.DxfImportUI.state.last.nInserts > 0', { timeout: 300000 }); await C.sleep(2500);
  await R.settle(0, 240000); await C.installHelpers(pg);
  await pg.evaluate(() => { window.__dc.look = (p, t) => { const cam = window.A.camera, ctl = window.A.controls; cam.up.set(0, 0, 1); cam.position.set(p[0], p[1], p[2]); ctl.target.set(t[0], t[1], t[2]); ctl.update(); cam.updateMatrixWorld(true); if (window.A.requestRender) window.A.requestRender(); }; });
  const elements = await pg.evaluate(() => window.__dc.elements());
  const offer = R.slog.filter(l => /^§DXF-BAY offer=/.test(l)).pop() || '';
  const BB = await pg.evaluate(() => { const all = new window.THREE.Box3(); for (const m of window.Bonsai.group().children) if (m.isMesh && !m.userData.anchor && m.userData.featureId != null) { const b = new window.THREE.Box3().setFromObject(m); if (isFinite(b.min.x)) all.union(b); } return [all.min.x, all.min.y, all.min.z, all.max.x, all.max.y, all.max.z]; });
  console.log('§TAKE_S_SETUP converted elements=' + elements + ' open+convert_s=' + ((Date.now() - t0) / 1000).toFixed(1) + ' box=' + JSON.stringify(BB.map(v => +v.toFixed(2))) + ' | ' + offer.slice(0, 160));
  if (!/axis=x/.test(offer)) { console.log('§TAKE_S FATAL the bay is not offered along x: ' + offer); process.exit(1); }
  // one engine: count the calls into the ONE BomStrategies object the page loaded (bay_add.js and family_flex.js look it up at each call)
  const wrapped = await pg.evaluate(() => { const B = window.BomStrategies; if (!B) return false; window.__bomCalls = { REPEAT: 0, SPAN: 0 }; ['REPEAT', 'SPAN'].forEach(k => { const f = B[k]; B[k] = function () { window.__bomCalls[k]++; return f.apply(this, arguments); }; }); return true; });
  console.log('§TAKE_S_ENGINE wrapped=' + wrapped + ' (window.BomStrategies = viewer/bom_engine/bom_strategies.js, loaded by the DXF import before bay_add.js)');
  // the camera: from +y looking -y, so +x (the bay axis, the max end) is SCREEN-LEFT; the last bays and the new bay's place in view
  // the canvas cleared as a user does: the drawing metadata panel closed (its ×), the Outliner collapsed; the DXF panel (it holds "Add a bay") stays
  await pg.click('#dm-close').catch(() => { }); await C.sleep(300); await pg.click('#ol-collapse').catch(() => { }); await C.sleep(400);
  const PITCH = 3.048, cz = (BB[2] + BB[5]) / 2, ty = (BB[1] + BB[4]) / 2, DIST = 24, EL = 0.38, ENDX = 980, PXS = 70;   // the max end at screen x 980; the scene moves ~70 px/s
  const camAt = (tx) => [[tx, ty + DIST, cz + DIST * EL], [tx, ty, cz * 0.6]];
  let tx0 = BB[3] - 2 * PITCH, cam = camAt(tx0); await K.camCut(cam[0], cam[1]);
  for (let k = 0; k < 4; k++) { const e = await K.px(BB[3], BB[4], BB[5] * 0.82), pm = await pg.evaluate((tx, ty, tz) => { const a = window.__dc.px(tx, ty, tz), b = window.__dc.px(tx + 1, ty, tz); return b[0] - a[0]; }, BB[3], BB[4], BB[5] * 0.82);
    tx0 += (e[0] - ENDX) / pm; cam = camAt(tx0); await K.camCut(cam[0], cam[1]); console.log('§TAKE_S_FRAME end at x=' + e[0].toFixed(0) + ' (want ' + ENDX + ') px/m=' + pm.toFixed(2) + ' → tx=' + tx0.toFixed(2)); }
  // the screen speed of a +x camera track (measured on the page's own projection, not assumed): 1 m along +x moves the target's projection by px_per_m
  const pm0 = await pg.evaluate((tx, ty, tz) => { const a = window.__dc.px(tx, ty, tz), b = window.__dc.px(tx + 1, ty, tz); return Math.abs(b[0] - a[0]); }, tx0, ty, cz * 0.6);
  const SPEED = +(PXS / pm0).toFixed(3);   // m/s, world: the screen speed PXS at the target's depth
  const pxm = await pg.evaluate((tx, ty, tz) => { const a = window.__dc.px(tx, ty, tz), b = window.__dc.px(tx + 1, ty, tz); return [b[0] - a[0], b[1] - a[1]]; }, tx0, ty, cz * 0.6);
  console.log('§FILM_TRACK world_speed=' + SPEED + ' m/s along +x; the scene moves on screen by ' + JSON.stringify(pxm.map(v => +(-v).toFixed(2))) + ' px per metre of camera travel → px_per_s=' + JSON.stringify(pxm.map(v => +(-v * SPEED).toFixed(1))) + ' (the camera moves toward screen-' + (pxm[0] < 0 ? 'left' : 'right') + ')');
  await R.startRec(); await R.hold(500);
  { // §FILM_MORPH_TARGET: the max end's top edge and the new bay's place (one pitch beyond), projected from this camera at the press
    const c = await K.camNow(), y0 = BB[4], zt = BB[5] * 0.82;
    const axisPx = [await K.px(BB[3], y0, zt), await K.px(BB[3] + PITCH, y0, zt)], face = [];
    for (const [x, z] of [[BB[3], BB[2]], [BB[3] + PITCH, BB[2]], [BB[3] + PITCH, zt], [BB[3], zt]]) face.push(await K.px(x, y0, z));
    console.log('§FILM_MORPH_TARGET cam=' + JSON.stringify(c) + ' box=' + JSON.stringify([BB[3], BB[1], BB[2], BB[3] + PITCH, BB[4], zt].map(v => +v.toFixed(3))) + ' axis=' + JSON.stringify([[BB[3], y0, zt], [BB[3] + PITCH, y0, zt]].map(p => p.map(v => +v.toFixed(3)))) + ' axisPx=' + JSON.stringify(axisPx.map(p => p.map(v => +v.toFixed(1)))) + ' facePx=' + JSON.stringify(face.map(p => p.map(v => +v.toFixed(1)))));
    await R.mark('morph_target', { cam: c, axisPx, facePx: face });
  }
  // the track runs in the page (a steady rAF loop, so the clicks below do not stall it); its own start / end and travel are logged
  await pg.evaluate((cam0, tgt0, v) => { window.__trackStop = false; const t0 = performance.now(), log = [];
    const step = () => { if (window.__trackStop) { window.__trackLog = { ms: performance.now() - t0, dx: (performance.now() - t0) / 1000 * v }; return; } const dx = (performance.now() - t0) / 1000 * v;
      window.__dc.look([cam0[0] + dx, cam0[1], cam0[2]], [tgt0[0] + dx, tgt0[1], tgt0[2]]); requestAnimationFrame(step); }; requestAnimationFrame(step); }, cam[0], cam[1], SPEED);
  await R.mark('track_start'); await R.hold(900);
  const bayBtn = await K.centre('#dxf-bay-max');
  if (!bayBtn) { console.log('§TAKE_S FATAL no #dxf-bay-max'); process.exit(1); }
  await pg.evaluate(() => document.getElementById('dxf-bay-max').scrollIntoView({ block: 'center' })); const bp = await K.centre('#dxf-bay-max');
  await R.glide(bp[0], bp[1], 500); const n0 = await K.len(), m = R.slog.length, c0 = await pg.evaluate(() => Object.assign({}, window.__bomCalls)), tp = Date.now();
  await R.mark('bay_press'); await pg.click('#dxf-bay-max');
  const lc = await R.waitLine(/^§DXF-BAY committed |^§DXF-BAY refused|Add a bay refused/, m, 120000), press_ms = Date.now() - tp; await R.settle(m, 120000); await R.mark('bay_committed');
  await R.hold(2400); await pg.evaluate(() => { window.__trackStop = true; }); await R.hold(200); await R.mark('track_end', { track: await pg.evaluate(() => window.__trackLog) });
  const c1 = await pg.evaluate(() => Object.assign({}, window.__bomCalls)), rows = await K.rows(n0);
  const lp = R.slog.slice(m).find(l => /^§DXF-BAY plan /.test(l)) || '', lb = R.slog.slice(m).find(l => /^§DXF-BAY-BOM /.test(l)) || '';
  const counts = (() => { const mm = lp.match(/copies=\d+ (\{[^}]*\})/); return mm ? JSON.parse(mm[1]) : null; })();
  console.log('§TAKE_S_BAY ' + lp.slice(0, 260) + ' | ' + lb.slice(0, 320) + ' | ' + (lc || '(no commit line)').slice(0, 200) + ' rows=' + rows.length + ' press→committed_ms=' + press_ms);
  console.log('§TAKE_S_ENGINE bay calls REPEAT=' + (c1.REPEAT - c0.REPEAT) + ' SPAN=' + (c1.SPAN - c0.SPAN) + ' (window.BomStrategies)');
  assert('BAY', '"Add a bay" at the max end = ONE commit (verify=true); the copies are one typical bay (' + JSON.stringify(WANT) + '); the bay is a REPEAT line [CONVENTION] of the building\'s BOM (W-DXF-ADD-BAY)',
    /^§DXF-BAY committed verify=true /.test(lc || '') && !!counts && Object.keys(WANT).every(k => counts[k] === WANT[k]) && Object.keys(counts).length === Object.keys(WANT).length && /REPEAT qty=\d+ \[CONVENTION/.test(lb), JSON.stringify({ counts, lc: (lc || '').slice(0, 120) }));
  assert('ENGINE', 'the bay was sized by calls into window.BomStrategies (REPEAT ≥ 1 and SPAN ≥ 1): the one engine module the railing also calls (W-BOM-ONE-ENGINE)', c1.REPEAT - c0.REPEAT >= 1 && c1.SPAN - c0.SPAN >= 1, JSON.stringify({ c0, c1 }));
  // the closing image: the shed with its new bay, a slow pull back
  const tr = await pg.evaluate(() => window.__trackLog), camEnd = camAt(tx0 + (tr ? tr.dx : 0));
  await R.mark('close_start');
  for (let k = 0; k <= 40; k++) { const u = k / 40, e = u * u * (3 - 2 * u); await pg.evaluate((p, t) => window.__dc.look(p, t), [camEnd[0][0], camEnd[0][1] + 6 * e, camEnd[0][2] + 2.5 * e], camEnd[1]); await R.hold(45); }
  await R.hold(800); await R.mark('close_end');
  const v = await pg.evaluate(async () => { const r = await window.Bonsai.oplog.verify(); return { ok: !!(r && (r.ok === true || r === true)), r: JSON.stringify(r).slice(0, 160) }; });
  console.log('§DP-SIGNED S verify=' + v.r); assert('SIGNED', 'the whole op-log verifies (F10)', v.ok, v.r);
  console.log('§TAKE_S_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]));
  console.log('§TAKE_S_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec();
  R.save({ elements, verdicts: V, counts, calls: { REPEAT: c1.REPEAT - c0.REPEAT, SPAN: c1.SPAN - c0.SPAN }, press_ms, track: tr, pxm, SPEED });
  console.log('§TAKE_S_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); await S.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_S crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
