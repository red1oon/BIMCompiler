// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART III "Scale the Great Wall", take R (prompts/FILM_REVIT_LONG_MARCH.md PART III STORYBOARD v1, beats 2–13 +
// the morph target + the closing image): Duplex online, NVIDIA GPU (GL=sw for SwiftShader), under `flock /tmp/claude-1000/gpu.lock`, alone. Copied from Part II's
// take_palette.js; the steps, selectors, waits and checks are W-DESIGNER-CHAIN PART=3's (bim-ootb modeller/tests/witness_designer_chain.js addTypes + otherSteps +
// familySteps + the §FAM-EXPORT parse), done at film tempo with real typed keys, in cameras chosen for the picture:
//   add: Palette ▸ "Add this model's types" → W (layered wall type) by the witness's rule · other (§FAM-OTHER, F16): the first IfcFurnishingElement the app's own
//   checkFamily accepts, w = ext + 0.2 typed in #dim-param → ONE GEOM_PARAM, every plane stays or moves by Δ, w typed, vertex count same; Ctrl+Z byte-identical ·
//   Clear · walls: the W row, a rectangle (0,0)–(10,6) → 4 GEOM_WALL (+ §FILM_MORPH_TARGET: the camera + the south wall's box + its screen outline) · doors:
//   D (a design the model holds in two widths, the narrower; S the wider — the witness's rule) ×2 into the south wall at x = 3, 7 · flex (§FAM-FLEX, F12): w = D + 0.2
//   on D1 → ONE GEOM_PARAM, frame planes kept, w typed, a ray at the new hole edge solid → open · undo (§FAM-UNDO): Ctrl+Z byte-identical, Ctrl+Y the flexed door ·
//   refuse (§FAM-REFUSE, F13): w=0.1 → family-too-small, 0 rows · sibling (§FAM-SIBLING, F14): D's stored mesh flexed to S's width = S's planes · type (§FAM-TYPE,
//   F15): new=Wide … on D1, w = +0.3 on the type → D1 follows, D2 not; D2 retyped → follows; D1 CLICKED on the canvas, w = +0.4 on the type → both ·
//   set (§FAM-SET, §0.5): D1 selected, D2 lit amber (window.__familySet, emissive 0x4a3200, outline 0xffb74d), held ≥ 2.5 s · window (§FAM-WINDOW): the smallest
//   palette window into the north wall, w + 0.2 then h + 0.1 → frame planes kept on both axes, rays solid → open · signed · export (§FAM-EXPORT, F11): Export ▸ IFC
//   (the menu, a real download), parsed as the witness does: ONE IfcDoorType = the duplicate, each IfcDoor / IfcWindow OverallWidth / OverallHeight = its size ·
//   closing: the selection cleared, D1 in its wall.
// Every number the film shows is a § line of THIS run. Read take_R.log after every run; the exit code is not evidence.
// usage: OO=<bim-ootb worktree> node take_family.js <out dir>
'use strict';
const path = require('path'), fs = require('fs');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(path.join(OUT, 'dl'), { recursive: true });
let pass = 0, fail = 0; const V = {};
const assert = (k, n, ok, x) => { V[k] = !!ok; if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + 'R ' + k + ' ' + n + (x ? '  ' + x : '')); console.log('§TAKE_R_VERDICT ' + k + '=' + (ok ? 'PASS' : 'FAIL')); };
const cost = (step, line) => { const ms = ((line || '').match(/ ms=(\d+)/) || [])[1]; console.log('§TAKE_COST R step=' + step + ' ms=' + (ms != null ? ms : 'n/a')); };
const near = (a, b, e) => Math.abs(a - b) <= (e || 1e-4);

(async () => {
  const S = await C.serve(OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({});
  const R = await C.rig(br, base, OUT, 'R'), pg = R.pg;
  console.log('§TAKE_MACHINE ' + JSON.stringify(C.machine()) + ' chrome=' + await br.version());
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 });
  await pg.waitForFunction('window.__sceneReady===true && !!window.Bonsai', { timeout: 180000 });
  const t0 = Date.now();
  await pg.click('#b-open'); await C.sleep(300); await pg.click('#m-open-panel .mo-row[data-key="Duplex"]');
  await pg.waitForFunction(() => !!window.__dwBuf, { timeout: 120000 }).catch(() => { });
  { let last = -1, same = 0; while (Date.now() - t0 < 180000) { const n = await pg.evaluate(() => window.Bonsai.group().children.filter(o => o.isMesh).length); if (n > 50 && n === last) { if (++same >= 3) break; } else same = 0; last = n; await C.sleep(1500); } }
  { const t1 = Date.now(); while (Date.now() - t1 < 60000 && !R.slog.some(l => /§SLIDE-SEED building=Duplex /.test(l))) await C.sleep(300); }
  await R.settle(0, 120000);
  await C.installHelpers(pg);
  const elements = await pg.evaluate(() => window.__dc.elements());
  const BB = await pg.evaluate(() => { const all = new window.THREE.Box3(); for (const m of window.Bonsai.group().children) if (m.isMesh && !m.userData.anchor) { const b = new window.THREE.Box3().setFromObject(m); if (isFinite(b.min.x)) all.union(b); } return [all.min.x, all.min.y, all.min.z, all.max.x, all.max.y, all.max.z]; });
  console.log('§TAKE_R_SETUP bldg=Duplex elements=' + elements + ' open_s=' + ((Date.now() - t0) / 1000).toFixed(1) + ' box=' + JSON.stringify(BB.map(v => +v.toFixed(2))));
  await pg.evaluate(() => window.Bonsai.paramLib());

  // ── helpers at film tempo ──
  const blur = () => pg.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
  const typeIn = async (sel, v) => { await pg.click(sel, { clickCount: 3 }); await pg.keyboard.press('Backspace'); if (v !== '') await pg.keyboard.type(String(v)); await blur(); };
  const DW = () => pg.evaluate(() => window.DesignerWall ? { active: window.DesignerWall.active, tool: window.DesignerWall.tool, mode: window.DesignerWall.mode } : null);
  const toolOff = async () => { const s = await DW(); if (s && s.active) { await pg.click('#b-' + s.tool); await R.hold(200); } };
  const setMode = async (m) => { for (let i = 0; i < 6 && (await DW()).mode !== m; i++) { await pg.click('#b-wallmode'); await R.hold(120); } };
  const px = (x, y, z) => pg.evaluate((a, b, c) => window.__dc.px(a, b, c), x, y, z || 0);
  const centre = sel => pg.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel);
  const rect = sel => pg.evaluate(s => window.__dc.rect(s), sel);
  const camCut = async (p, t) => { await pg.evaluate((q, r) => window.__dc.look(q, r), p, t); await R.hold(350); };
  const camNow = () => pg.evaluate(() => { const c = window.A.camera, t = window.A.controls.target; return { pos: [c.position.x, c.position.y, c.position.z], tgt: [t.x, t.y, t.z], fov: c.fov, aspect: c.aspect }; });
  const still = async () => { let last = null, n = 0; const t1 = Date.now();
    while (Date.now() - t1 < 45000 && n < 4) { const p = await pg.evaluate(() => { const c = window.A.camera.position; return [c.x, c.y, c.z]; }); if (last && Math.hypot(p[0] - last[0], p[1] - last[1], p[2] - last[2]) < 1e-4 && !(await pg.evaluate(() => !!window.__flyLive))) n++; else n = 0; last = p; await R.hold(120); } };
  const select = async (fid) => { await pg.evaluate(f => window.Bonsai.select(f), fid); await R.hold(250); await still(); };
  const panelOpen = () => pg.evaluate(() => !!(window.DesignerPalette && window.DesignerPalette.open));
  const rowPx = async (key) => { await pg.evaluate(k => { const e = document.querySelector('#palette-panel .pal-row[data-key="' + k + '"]'); if (e) e.scrollIntoView({ block: 'center' }); }, key); await R.hold(200); return centre('#palette-panel .pal-row[data-key="' + key + '"]'); };
  const openPanel = async () => { if (!(await panelOpen())) { const m = R.slog.length; await pg.click('#b-palette'); await R.waitLine(/^§PALETTE panel open/, m, 30000); await R.hold(200); } };
  const closePanel = async () => { if (await panelOpen()) { await pg.click('#b-palette'); await R.hold(200); } };
  // a point on a wall's outer face (side 'S' = its min-y face, 'N' = its max-y face) and what a ray from the camera meets there first
  const facePx = async (fid, x, z, side) => pg.evaluate((f, x, z, side) => { const b = window.__dc.box(f); if (!b) return null; const p = window.__dc.px(x, side === 'N' ? b[4] + 0.002 : b[1] - 0.002, z), cv = window.A.renderer.domElement, r = cv.getBoundingClientRect(), rc = new window.THREE.Raycaster();
    rc.setFromCamera(new window.THREE.Vector2((p[0] - r.left) / r.width * 2 - 1, -((p[1] - r.top) / r.height) * 2 + 1), window.A.camera);
    const h = rc.intersectObjects(window.Bonsai.group().children.filter(o => o.isMesh && o.visible && !o.userData.anchor), false)[0];
    const el = document.elementFromPoint(p[0], p[1]); return { px: p, first: h ? h.object.userData.featureId : null, onCanvas: el === cv }; }, fid, x, z, side);
  // the witness's mesh facts (planes along the width axis and z from the min, overall w / h, an FNV hash of the vertex buffer)
  const facts = (f) => pg.evaluate((fid) => { const m = window.__dc.mesh(fid); if (!m) return null; const p = m.geometry.attributes.position, b = window.__dc.box(fid), kw = (b[3] - b[0]) >= (b[4] - b[1]) ? 0 : 1;
    const pl = (k) => { const a = []; for (let i = 0; i < p.count; i++) a.push(k === 0 ? p.getX(i) : k === 1 ? p.getY(i) : p.getZ(i)); a.sort((x, y) => x - y); const o = []; for (const v of a) if (!o.length || v - o[o.length - 1] > 1e-4) o.push(v); return o.map(v => Math.round((v - o[0]) * 1e5) / 1e5); };
    const u = new Uint32Array(p.array.buffer, p.array.byteOffset, p.array.length); let h = 0x811c9dc5; for (let i = 0; i < u.length; i++) { h ^= u[i]; h = Math.imul(h, 0x01000193) >>> 0; }
    return { w: b[3 + kw] - b[kw], h: b[5] - b[2], kw, pw: pl(kw), pz: pl(2), hash: h.toString(16) + ':' + p.count }; }, f);
  const edges = (fv) => [Math.min(fv.c1[0], fv.c2[0]), Math.max(fv.c1[0], fv.c2[0]), Math.min(fv.c1[1], fv.c2[1]), Math.max(fv.c1[1], fv.c2[1]), Math.min(fv.c1[2], fv.c2[2]), Math.max(fv.c1[2], fv.c2[2])];
  const kept = (a, b) => JSON.stringify(a.slice(0, 2)) === JSON.stringify(b.slice(0, 2)) && near(a[a.length - 1] - a[a.length - 2], b[b.length - 1] - b[b.length - 2]);
  const PRE = /^§PARAM commit |^§PARAM-REFUSE /, TRE = /^§FAMILY-TYPE (duplicate|edit) |^§TYPE-REFUSE |^§TYPE-EDIT /;
  // a typed edit at film tempo on the element ALREADY selected: the field cleared, clicked, typed key by key (key sounds), Enter; the app's own line awaited
  const typed = async (tag, sel, text, re) => { const k0 = await pg.evaluate(() => window.__dc.len()), mm = R.slog.length;
    await pg.evaluate(s => { const e = document.querySelector(s); if (e) e.value = ''; }, sel); await R.mark(tag + '_field', { field: await rect(sel) });
    await pg.click(sel); await R.hold(80); await R.type(text, 25); await R.hold(60); await R.enter();
    const l = await R.waitLine(re, mm, 60000); if (l && !/REFUSE/.test(l)) await R.settle(mm); await blur();
    await R.mark(tag + '_typed', { field: await rect(sel), stat: await pg.evaluate(() => (document.getElementById('stat') || {}).textContent), toast: await rect('#toast-stack .toast:last-child') });
    return { line: l, rows: await pg.evaluate(n => window.__dc.rows(n), k0) }; };
  const key = async (k) => { await blur(); const a = await pg.evaluate(() => [window.__dc.len(), window.__dc.active()]), mm = R.slog.length; await R.chord(k);
    const t2 = Date.now(); while (Date.now() - t2 < 8000) { const b = await pg.evaluate(() => [window.__dc.len(), window.__dc.active()]); if (b[0] !== a[0] || b[1] !== a[1]) break; await R.hold(80); } await R.settle(mm, 30000); };
  const solidAt = (f, q) => pg.evaluate((f, q) => window.__dc.solidAt(f, q[0], q[1], q[2]), f, q);

  // ═══ beat 2a: Palette ▸ "Add this model's types" (building view from the south-east) ═══
  const BCX = (BB[0] + BB[3]) / 2, BCY = (BB[1] + BB[4]) / 2;
  await pg.evaluate((p, t) => window.__dc.look(p, t), [BCX + 16, BB[1] - 20, 12], [BCX - 1.5, BCY, 2.5]); await R.hold(400);
  await R.startRec(); await R.hold(700);
  await R.mark('add_start'); await R.hold(300);
  await R.glide(...(await centre('#b-palette')), 600);
  let m = R.slog.length; await pg.click('#b-palette'); await R.waitLine(/^§PALETTE panel open/, m, 60000); await R.hold(400);
  await R.glide(...(await centre('#pal-add')), 550);
  await R.mark('add_click'); m = R.slog.length; await pg.click('#pal-add'); const al = await R.waitLine(/^§PALETTE-ADD |^§PALETTE-REFUSE/, m, 60000);
  await R.hold(400); await pg.evaluate(() => { const l = document.getElementById('pal-list'); if (l) l.scrollTop = 0; });
  await R.glide(760, 520, 500); await R.hold(1200);
  const model = await pg.evaluate(() => window.__dwName);
  const PE = await pg.evaluate((model) => window.DesignerPalette.cached().filter(e => e.source && e.source.model === model).map(e => ({ key: e.key, cls: e.cls, name: e.name, greyed: e.greyed || null,
    t: e.params && e.params.thickness, layers: e.params && e.params.layers, h: e.params && e.params.height })), model);
  const by = {}; PE.forEach(e => { by[e.cls] = (by[e.cls] || 0) + 1; });
  const W = PE.filter(e => e.cls === 'IfcWallType' && e.layers && !e.greyed).sort((a, b) => ((b.h > 0) - (a.h > 0)) || b.layers.length - a.layers.length || (a.name < b.name ? -1 : 1))[0] || null;
  await R.mark('add_done', { line: (al || '').slice(0, 300), panel: await rect('#palette-panel') });
  console.log('§TAKE_R_ADD ' + (al || '(no add line)').slice(0, 260) + ' byClass=' + JSON.stringify(by) + ' W=' + (W && JSON.stringify({ key: W.key, name: W.name, t: W.t, layers: W.layers.map(l => l.thickness), h: W.h })));
  assert('ADD', 'Add types gives Duplex\'s wall and door / window types as palette entries; a layered wall type W', /^§PALETTE-ADD /.test(al || '') && !!W && (by.IfcDoorType || 0) > 0, 'byClass=' + JSON.stringify(by));
  cost('add', al);
  if (!W) { console.log('§TAKE_R FATAL no layered wall type'); process.exit(1); }
  await closePanel();

  // ═══ beat 11b (shot here, on the OPENED model): a piece of furniture takes w= by the same rule (§FAM-OTHER, F16) ═══
  const pick = await pg.evaluate(async () => { const DP = window.DesignerParam, ops = DP.liveOps(), L = window.Bonsai.library, tried = [];
    for (const o of ops) { const P = o.parameters || {}; if (o.op_type !== 'GEOM_INSERT' || P.ifc_class !== 'IfcFurnishingElement' || !P.realGeomHash || P.anchorOnly) continue;
      const e = L.realGeometryEntry(P.realGeomHash); if (!e) continue; const A = window.FamilyFlex.planFor(P.realGeomHash, e.v, e.f); if (!A.axes.w.ok) { tried.push(o.id + ':' + A.axes.w.reason); continue; }
      const w = Math.round((A.axes.w.ext + 0.2) * 1e4) / 1e4, r = await DP.checkFamily(o.id, o, 'w', w, ops); if (!r.ok) { tried.push(o.id + ':' + r.reason); continue; }
      return { fid: o.id, w, ext: A.axes.w.ext, name: (window.Bonsai.meshFor(o.id) || { userData: {} }).userData.name || null, tried }; }
    return { fid: null, tried }; });
  console.log('§TAKE_R_OTHER_PICK ' + JSON.stringify(pick));
  let O = null;
  if (pick.fid == null) assert('OTHER', 'a piece of furniture of the opened model the rule accepts', false, JSON.stringify(pick.tried.slice(0, 6)));
  else {
    const ofacts = () => pg.evaluate((f) => { const mm = window.__dc.mesh(f); if (!mm) return null; const p = mm.geometry.attributes.position, b = window.__dc.box(f), kw = (b[3] - b[0]) >= (b[4] - b[1]) ? 0 : 1;
      const a = []; for (let i = 0; i < p.count; i++) a.push(kw === 0 ? p.getX(i) : p.getY(i)); a.sort((x, y) => x - y); const o = []; for (const v of a) if (!o.length || v - o[o.length - 1] > 1e-4) o.push(v);
      const u = new Uint32Array(p.array.buffer, p.array.byteOffset, p.array.length); let h = 0x811c9dc5; for (let i = 0; i < u.length; i++) { h ^= u[i]; h = Math.imul(h, 0x01000193) >>> 0; }
      return { w: b[3 + kw] - b[kw], kw, pw: o.map(v => Math.round((v - o[0]) * 1e5) / 1e5), hash: h.toString(16) + ':' + p.count }; }, pick.fid);
    const oneStep = (a, b, d) => { if (a.length !== b.length) return false; let moved = false; for (let i = 0; i < a.length; i++) { const x = b[i] - a[i];
      if (Math.abs(x) <= 1e-4) { if (moved) return false; } else if (Math.abs(x - d) <= 1e-4) moved = true; else return false; } return moved; };
    const f0 = await ofacts(); await select(pick.fid);
    // the camera: from the furniture's centre, the freest horizontal-ish direction across its width axis (rays against the model's own meshes), ≤ 3.6 m back
    const oc = await pg.evaluate((f, kw) => { const T = window.THREE, b = window.__dc.box(f), c = new T.Vector3((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2);
      const ms = window.Bonsai.group().children.filter(o => o.isMesh && o.visible && !o.userData.anchor && o.userData.featureId !== f); let best = null;
      for (const ez of [-0.35, 0, 0.3, 0.6]) for (let k = 0; k < 24; k++) { const a = k / 24 * 2 * Math.PI, d = new T.Vector3(Math.cos(a), Math.sin(a), ez).normalize(); const across = Math.abs(kw === 0 ? d.x : d.y) / Math.hypot(d.x, d.y); if (across > 0.55) continue;
        const o = c.clone(), h = new T.Raycaster(o, d, 0.05, 8).intersectObjects(ms, false)[0], free = h ? h.distance : 8; if (!best || free > best.free) best = { a, ez, free, d: [d.x, d.y, d.z] }; }
      const dist = Math.max(1.2, Math.min(best.free - 0.2, 3.4)); return { pos: [c.x + best.d[0] * dist, c.y + best.d[1] * dist, c.z + best.d[2] * dist], tgt: [c.x, c.y, c.z], free: best.free, ez: best.ez, dist }; }, pick.fid, f0.kw);
    console.log('§TAKE_R_OTHER_CAM ' + JSON.stringify(oc));
    await camCut(oc.pos, oc.tgt);
    await R.mark('other_start'); await R.hold(500);
    const e = await typed('other', '#dim-param', 'w=' + pick.w, PRE);
    await R.hold(1500); const f1 = await ofacts(); await R.mark('other_done');
    await key('KeyZ'); const fu = await ofacts();
    O = { fid: pick.fid, w0: f0.w, w1: f1 && f1.w, typed: pick.w };
    console.log('§FAM-OTHER IfcFurnishingElement #' + pick.fid + ' ' + (e.line || '(no line)').slice(0, 160) + ' before=' + JSON.stringify(f0) + ' after=' + JSON.stringify(f1) + ' undo=' + (fu && fu.hash) + ' skipped=' + JSON.stringify(pick.tried.slice(0, 4)));
    assert('OTHER', 'a IfcFurnishingElement of the opened model: w=' + pick.w + ' = ONE GEOM_PARAM; kept bands unchanged; overall w = typed; vertex count same; Ctrl+Z byte-identical (F16)',
      e.rows.length === 1 && e.rows[0].op_type === 'GEOM_PARAM' && !!f1 && oneStep(f0.pw, f1.pw, pick.w - pick.ext) && near(f1.w, pick.w) && f0.hash.split(':')[1] === f1.hash.split(':')[1] && fu && fu.hash === f0.hash,
      JSON.stringify({ rows: e.rows.length, planes: [f0.pw, f1 && f1.pw], w: f1 && f1.w, undo: [f0.hash, fu && fu.hash] }));
    cost('other', e.line);
    await pg.evaluate(() => window.Bonsai.select(null)); await R.hold(200);
  }

  // ═══ beat 2b: Clear → a new empty model (the palette stays) ═══
  const X0 = 0, Y0 = 0, X1 = 10, Y1 = 6, CX = 5, CY = 3, W_CAM = [[CX + 6.5, Y0 - 14.5, 7.2], [CX + 0.5, CY - 0.5, 0.9]];
  await R.mark('clear_start'); await R.hold(250);
  await R.glide(...(await centre('#b-clear')), 600);
  await R.mark('clear_click'); m = R.slog.length; await pg.click('#b-clear'); await R.hold(1200);
  await camCut(W_CAM[0], W_CAM[1]); await R.glide(820, 560, 400); await R.hold(900);
  const meshes0 = await pg.evaluate(() => window.Bonsai.group().children.filter(o => o.isMesh && o.userData.featureId != null).length), rows0 = await pg.evaluate(() => window.__dc.active());
  await R.mark('clear_done', { meshes: meshes0 });
  console.log('§DP-NEW R Clear → meshes=' + meshes0 + ' rows=' + rows0);
  assert('CLEAR', 'Clear = a new, empty model (0 element meshes, 0 active rows)', meshes0 === 0 && rows0 === 0, meshes0 + ' / ' + rows0);

  // ═══ beat 2c: the palette wall type, a rectangle (0,0)–(10,6) ═══
  // the walls camera, framed so the rectangle's corners stay clear of the palette panel (right:70px, 290 px wide) and the Outliner (measured, logged)
  for (let k = 0; k < 8; k++) { const xs = []; for (const q of [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]) xs.push((await px(q[0], q[1], 0))[0]);
    console.log('§TAKE_R_FRAME walls k=' + k + ' cam=' + JSON.stringify(W_CAM) + ' cornersX=' + JSON.stringify(xs.map(v => Math.round(v))));
    if (Math.max(...xs) <= 1480 && Math.min(...xs) >= 300) break;
    const sh = Math.max(...xs) > 1480 ? 0.8 : -0.8; W_CAM[0][0] += sh; W_CAM[1][0] += sh; await camCut(W_CAM[0], W_CAM[1]); }
  await openPanel();
  await R.mark('walls_start'); await R.hold(200);
  const wr = await rowPx(W.key); await R.glide(wr[0], wr[1], 600); await R.hold(120);
  m = R.slog.length; await pg.click('#palette-panel .pal-row[data-key="' + W.key + '"]'); await R.waitLine(/§WALL tool on/, m, 30000); await R.hold(400);
  await setMode('rect'); if (!(W.h > 0)) await typeIn('#dim-wall-h', '3');
  await R.hold(150); await R.mark('walls_empty', { cam: await camNow() });
  let n0 = await pg.evaluate(() => window.__dc.len()); m = R.slog.length;
  await R.glide(...(await px(X0, Y0)), 650); await R.press();
  await R.glide(...(await px(X1, Y1)), 900); await R.mark('walls_click2'); await R.press();
  const wl = await R.waitLine(/^§WALL commit |^§WALL-REFUSE /, m, 30000); await R.mark('walls_commit'); if (wl && / commit /.test(wl)) await R.settle(m);
  await R.glide(...(await px(X1 + 3, Y0 - 3)), 400); await R.hold(900); await R.mark('walls_done');
  await pg.select('#dim-wall-type', '').catch(() => { }); await toolOff(); await closePanel();
  let rows = await pg.evaluate(n => window.__dc.rows(n), n0);
  const walls = rows.filter(r => r.op_type === 'GEOM_WALL');
  const south = walls.find(w => w.p.axis.line.every(q => Math.abs(q[1] - Y0) < 0.5)), north = walls.find(w => w.p.axis.line.every(q => Math.abs(q[1] - Y1) < 0.5));
  console.log('§DP-WALLS R ' + (wl || '(no line)').slice(0, 170) + ' rows=' + JSON.stringify(rows.map(r => r.op_type)) + ' W="' + W.name + '" T0=' + W.t);
  assert('WALLS', 'the palette wall type "' + W.name + '", a closed rectangle = 4 GEOM_WALL', walls.length === 4 && !!south && !!north, (wl || '').slice(0, 120));
  cost('walls', wl);
  if (!south || !north) { console.log('§TAKE_R FATAL the walls did not commit'); process.exit(1); }
  { // §FILM_MORPH_TARGET: the camera of the walls frame + the south wall's box + its plan line and outline on screen (the morph's end shape, compose.py)
    const cam = await camNow(), box = await pg.evaluate(f => window.__dc.box(f), south.id), ax = south.p.axis.line;
    const axisPx = []; for (const q of ax) axisPx.push(await px(q[0], q[1], 0));
    const face = []; for (const [x, z] of [[box[0], box[2]], [box[3], box[2]], [box[3], box[5]], [box[0], box[5]]]) face.push(await px(x, box[1], z));
    console.log('§FILM_MORPH_TARGET cam=' + JSON.stringify(cam) + ' box=' + JSON.stringify(box.map(v => +v.toFixed(4))) + ' axis=' + JSON.stringify(ax) + ' axisPx=' + JSON.stringify(axisPx.map(p => p.map(v => +v.toFixed(1)))) + ' facePx=' + JSON.stringify(face.map(p => p.map(v => +v.toFixed(1)))));
    await R.mark('morph_target', { cam, box, axisPx, facePx: face });
  }

  // ═══ the doors: D (the narrower of a design the model holds in two widths), S (the wider) — the witness's rule, never a name ═══
  const E = await pg.evaluate((model) => window.DesignerPalette.cached().filter(e => e.source && e.source.model === model && !e.greyed && e.mesh).map(e => {
    const v = e.mesh.v instanceof Float32Array ? e.mesh.v : new Float32Array(e.mesh.v), f = e.mesh.f instanceof Uint32Array ? e.mesh.f : new Uint32Array(e.mesh.f), A = window.FamilyFlex.analyse(v, f);
    return { key: e.key, cls: e.cls, name: e.name, ok: A.axes.w.ok && A.axes.h.ok, w: A.axes.w.ext, h: A.axes.h.ext, pw: A.axes.w.planes, ph: A.axes.h.planes }; }), model);
  console.log('§FAM-ENTRIES ' + JSON.stringify(E.filter(e => /Door|Window/.test(e.cls)).map(e => [e.cls, e.name, e.ok, +e.w.toFixed(4), +e.h.toFixed(4), e.pw, e.ph])));
  const doors = E.filter(e => e.cls === 'IfcDoorType' && e.ok), wins = E.filter(e => e.cls === 'IfcWindowType' && e.ok);
  const bands = pl => { let g = 0, gi = 1; for (let i = 1; i < pl.length; i++) if (pl[i] - pl[i - 1] > g) { g = pl[i] - pl[i - 1]; gi = i; } const x = pl[pl.length - 1]; return JSON.stringify([pl.slice(0, gi), pl.slice(gi).map(v => Math.round((x - v) * 1e4) / 1e4)]); };
  const sameDesign = (a, b) => bands(a.pw) === bands(b.pw) && JSON.stringify(a.ph) === JSON.stringify(b.ph);
  let D = null, SB = null; for (const a of doors.slice().sort((x, y) => x.w - y.w)) { const b = doors.find(o => sameDesign(o, a) && o.w > a.w + 1e-3); if (b) { D = a; SB = b; break; } }
  const Wn = wins.slice().sort((x, y) => x.w * x.h - y.w * y.h)[0] || null;
  console.log('§FAM-PICK doors=' + doors.length + ' windows=' + wins.length + ' D=' + JSON.stringify(D && { name: D.name, w: D.w, pw: D.pw, ph: D.ph }) + ' S=' + JSON.stringify(SB && { name: SB.name, w: SB.w, pw: SB.pw, ph: SB.ph }) + ' W=' + JSON.stringify(Wn && { name: Wn.name, w: Wn.w, h: Wn.h }));
  if (!D || !Wn) { console.log('§TAKE_R FATAL no door design in two widths or no window type'); process.exit(1); }
  const place = async (tag, k, wall, x, side) => {
    await R.mark(tag + '_start'); await R.hold(150); await openPanel();
    const dr = await rowPx(k); await R.glide(dr[0], dr[1], 550); await R.hold(120);
    let mm = R.slog.length; await pg.click('#palette-panel .pal-row[data-key="' + k + '"]'); const armed = await R.waitLine(/^§PALETTE placing armed/, mm, 10000); await R.hold(250);
    const fp = await facePx(wall.id, x, 1.0, side); console.log('§TAKE_R_PLACEPX ' + tag + ' ' + JSON.stringify(fp) + ' armed=' + !!armed);
    const k0 = await pg.evaluate(() => window.__dc.len()); mm = R.slog.length;
    await R.glide(fp.px[0], fp.px[1], 600); await R.mark(tag + '_press'); await R.press();
    const l = await R.waitLine(/^§PALETTE-DOOR commit |^§PALETTE-REFUSE /, mm, 30000); if (l && / commit /.test(l)) await R.settle(mm);
    await closePanel(); await R.glide(1500, 760, 350); await R.hold(700); await R.mark(tag + '_done', { line: (l || '').slice(0, 200) });
    const rr = await pg.evaluate(n => window.__dc.rows(n), k0), ins = rr.find(r => r.op_type === 'GEOM_INSERT'), cut = rr.find(r => r.op_type === 'GEOM_CUT');
    console.log('§FAM-PLACE ' + k + ' ' + tag + ' at ' + x + ' → ' + (l || '(no line)').slice(0, 160));
    return ins && cut ? { fid: ins.id, cut: cut.p.void, host: cut.p.parent, line: l } : null; };
  const d1 = await place('door1', D.key, south, 3, 'S'); cost('door1', d1 && d1.line);
  const d2 = await place('door2', D.key, south, 7, 'S'); cost('door2', d2 && d2.line);
  assert('DOORS', 'two doors of one palette door type "' + D.name + '" into the south wall, each TYPE/INSERT + CUT + LINK, the hole cut', !!d1 && !!d2, JSON.stringify([d1 && d1.fid, d2 && d2.fid]));
  if (!d1 || !d2) { console.log('§TAKE_R FATAL the doors did not commit'); process.exit(1); }

  // ═══ beat 3: w = +0.2 on D1 (§FAM-FLEX, F12) ═══
  const CLOSE = (x) => [[x + 0.9, -3.9, 1.7], [x, 0, 1.08]];
  const f0 = await facts(d1.fid), v1 = edges(d1.cut), W1 = Math.round((f0.w + 0.2) * 1e4) / 1e4, kwv = f0.kw;
  const probe = (vb, dW, z) => { const x = vb[2 * kwv + 1] + dW / 4, ym = (vb[2 * (1 - kwv)] + vb[2 * (1 - kwv) + 1]) / 2; return kwv === 0 ? [x, ym, z] : [ym, x, z]; };
  const pr1 = probe(v1, 0.2, (v1[4] + v1[5]) / 2), solid0 = await solidAt(south.id, pr1);
  const dcx = (v1[0] + v1[1]) / 2;
  await select(d1.fid); await camCut(...CLOSE(dcx)); await R.mark('flex_start'); await R.hold(500);
  const e1 = await typed('flex', '#dim-param', 'w=' + W1, PRE); await R.hold(1600); await R.mark('flex_done');
  const f1 = await facts(d1.fid), solid1 = await solidAt(south.id, pr1);
  console.log('§FAM-FLEX ' + (e1.line || '(no line)').slice(0, 200) + ' before=' + JSON.stringify(f0) + ' after=' + JSON.stringify(f1) + ' edgeRay ' + solid0 + '→' + solid1);
  assert('FLEX', 'w=' + W1 + ' on D1 = ONE GEOM_PARAM; frame planes kept; overall w = typed; the hole follows (ray at the new edge solid → open) (F12)',
    e1.rows.length === 1 && e1.rows[0].op_type === 'GEOM_PARAM' && kept(f0.pw, f1.pw) && near(f1.w, W1) && solid0 === true && solid1 === false, JSON.stringify({ rows: e1.rows.length, pw: [f0.pw, f1.pw], w: f1.w, ray: [solid0, solid1] }));
  cost('flex', e1.line);

  // ═══ beat 4: Ctrl+Z / Ctrl+Y (§FAM-UNDO) ═══
  await R.mark('undo_start'); await R.hold(300);
  await key('KeyZ'); const fu = await facts(d1.fid); await R.mark('undo_done', { w: fu.w }); await R.hold(1600);
  await key('KeyY'); const fy = await facts(d1.fid); await R.hold(900); await R.mark('redo_done', { w: fy.w });
  console.log('§FAM-UNDO hash before=' + f0.hash + ' after=' + f1.hash + ' undo=' + fu.hash + ' redo=' + fy.hash + ' w ' + [f0.w, fu.w, fy.w].map(v => +v.toFixed(4)).join(' → '));
  assert('UNDO', 'Ctrl+Z → D1 byte-identical to the source door; Ctrl+Y → the flexed door (F10, F12)', fu.hash === f0.hash && fy.hash === f1.hash, JSON.stringify([f0.hash, fu.hash, f1.hash, fy.hash]));

  // ═══ beat 5: w=0.1 refused (§FAM-REFUSE, F13) ═══
  await R.mark('refuse_start'); await R.hold(200);
  const e5 = await typed('refuse', '#dim-param', 'w=0.1', PRE); await R.hold(2200); await R.mark('refuse_done');
  console.log('§FAM-REFUSE ' + (e5.line || '(no line)').slice(0, 260));
  assert('REFUSE', 'w=0.1 → family-too-small, named, 0 rows (F13)', /reason=family-too-small /.test(e5.line || '') && e5.rows.length === 0, (e5.line || '').slice(0, 160));

  // ═══ beat 8: the sibling (§FAM-SIBLING, F14) — D's stored mesh flexed to S's overall width, against S's mesh (the palette store) ═══
  const sib = await pg.evaluate((dk, sk) => { const L = window.DesignerPalette.cached(), g = k => L.find(e => e.key === k), arr = e => [e.mesh.v instanceof Float32Array ? e.mesh.v : new Float32Array(e.mesh.v), e.mesh.f instanceof Uint32Array ? e.mesh.f : new Uint32Array(e.mesh.f)];
    const [dv, df] = arr(g(dk)), [sv, sf] = arr(g(sk)), FF = window.FamilyFlex, A = FF.analyse(dv, df), Sa = FF.analyse(sv, sf), F = FF.flex(dv, A, { w: Sa.axes.w.ext }), B = FF.analyse(F.positions, df);
    return { flexed: { w: B.axes.w.planes, h: B.axes.h.planes }, sibling: { w: Sa.axes.w.planes, h: Sa.axes.h.planes }, sw: Sa.axes.w.ext, source: { w: A.axes.w.planes, h: A.axes.h.planes } }; }, D.key, SB.key);
  const same = (a, b) => a.length === b.length && a.every((v, i) => near(v, b[i]));
  console.log('§FAM-SIBLING "' + D.name + '" flexed to w=' + sib.sw + ': ' + JSON.stringify(sib.flexed) + ' vs "' + SB.name + '" ' + JSON.stringify(sib.sibling) + ' source=' + JSON.stringify(sib.source));
  assert('SIBLING', '"' + D.name + '" flexed to the overall width of "' + SB.name + '" lands on its planes (w and h, ≤1e-4) (F14)', same(sib.flexed.w, sib.sibling.w) && same(sib.flexed.h, sib.sibling.h), JSON.stringify(sib).slice(0, 300));

  // ═══ beat 10: types (§FAM-TYPE, F15) + the family set lit (§FAM-SET, §0.5) ═══
  const NAME = 'Wide ' + String(D.name).split(':')[0].replace(/^M_/, '');
  const BOTH = [[CX + 1.6, -7.6, 2.5], [CX, 0, 1.15]];
  await camCut(...BOTH); await R.mark('type_start'); await R.hold(400);
  const t1 = await typed('tnew', '#dim-type', 'new=' + NAME, TRE), KEY = (t1.rows.find(r => r.op_type === 'GEOM_TYPE') || {}).id; await R.hold(700);
  const W2 = Math.round((f0.w + 0.3) * 1e4) / 1e4, t2 = await typed('tw2', '#dim-type', 'w=' + W2, TRE); await R.hold(1100);
  const g2 = await facts(d1.fid), h2 = await facts(d2.fid); await R.mark('tw2_done', { d1: g2.w, d2: h2.w });
  // D2 retyped: D2 selected (the camera flies to it — cut in the film), the two-door view again, the type chosen in #dim-retype
  await select(d2.fid); await camCut(...BOTH); await R.mark('retype_start', { retype: await rect('#dim-retype') }); await R.hold(500);
  const mm3 = R.slog.length; await pg.select('#dim-retype', String(KEY)); const l3 = await R.waitLine(/^§TYPE-RETYPE |^§TYPE-REFUSE /, mm3, 60000); if (l3 && !/REFUSE/.test(l3)) await R.settle(mm3);
  await R.hold(400); const fsR = await pg.evaluate(() => window.__familySet); await R.mark('retype_done', { set: fsR }); await R.hold(900);
  const g3 = await facts(d2.fid);
  // D1 CLICKED on the canvas (a real pick): the click's status line names the type and its other member; the fly is cut in the film
  const c1 = await pg.evaluate((x, z) => window.__dc.px(x, -0.4, z), dcx, 1.0), d1px = await facePx(south.id, dcx, 1.0, 'S');
  await R.glide(d1px.px[0], d1px.px[1], 500); await R.press(); await still(); await camCut(...BOTH);
  const statClick = await pg.evaluate(() => (document.getElementById('stat') || {}).textContent), selNow = await pg.evaluate(() => window.Bonsai._selId);
  await R.mark('click_done', { stat: statClick, statRect: await rect('#stat'), sel: selNow }); await R.hold(400);
  console.log('§TAKE_R_CLICK D1 px=' + JSON.stringify(d1px) + ' c1=' + JSON.stringify(c1) + ' selected=' + selNow + ' stat=' + JSON.stringify(statClick));
  if (selNow !== d1.fid) { console.log('§TAKE_R_CLICK the click did not select D1: Bonsai.select(D1) instead'); await select(d1.fid); await camCut(...BOTH); }
  const W4 = Math.round((f0.w + 0.4) * 1e4) / 1e4, t4 = await typed('tw4', '#dim-type', 'w=' + W4, TRE);
  const g4a = await facts(d1.fid), g4b = await facts(d2.fid);
  console.log('§FAM-TYPE ' + [t1.line, t2.line, l3, t4.line].map(x => (x || '(no line)').slice(0, 150)).join(' | ') + ' d1=' + [f1.w, g2.w, g4a.w] + ' d2=' + [h2.w, g3.w, g4b.w]);
  assert('TYPE', 'new=' + NAME + ' (GEOM_TYPE + GEOM_RETYPE), w=' + W2 + ' on it → D1 follows, D2 (old type) unchanged; D2 retyped → ' + W2 + '; w=' + W4 + ' → D1 AND D2, one row (F15)',
    t1.rows.length >= 2 && KEY != null && t2.rows.length === 1 && near(g2.w, W2) && near(h2.w, f0.w) && near(g3.w, W2) && t4.rows.length === 1 && near(g4a.w, W4) && near(g4b.w, W4) && kept(f0.pw, g4a.pw) && kept(f0.pw, g4b.pw),
    JSON.stringify({ t1: t1.rows.map(r => r.op_type), d1: [g2.w, g4a.w], d2: [h2.w, g3.w, g4b.w] }));
  cost('type', t4.line);
  // §FAM-SET: D1 selected (blue), its type's other door D2 lit amber — held for the film, asserted at the start and the end of the hold
  const setNow = () => pg.evaluate((d2f) => { const g = window.Bonsai.group(), mm = g.children.find(o => o.isMesh && o.userData.featureId === d2f), l = g.children.find(o => o.userData && o.userData.selOutline && o.userData.outlineFor === d2f);
    return { set: window.__familySet, em: mm && mm.material.emissive ? mm.material.emissive.getHex() : null, ol: l ? l.material.color.getHex() : null, sel: window.Bonsai._selId }; }, d2.fid);
  const s0 = await setNow(); await R.mark('set_hold_start', { set: s0, stat: await pg.evaluate(() => (document.getElementById('stat') || {}).textContent) });
  await R.hold(3200); const s1 = await setNow(); await R.mark('set_hold_end', { set: s1 });
  const setOk = s => !!s.set && s.set.sel === d1.fid && s.set.members.includes(d2.fid) && s.em === 0x4a3200 && s.ol === 0xffb74d;
  console.log('§FAM-SET start=' + JSON.stringify(s0) + ' end=' + JSON.stringify(s1) + ' held_s=' + (R.marks.find(x => x.name === 'set_hold_end').t - R.marks.find(x => x.name === 'set_hold_start').t).toFixed(2) + ' retypeSet=' + JSON.stringify(fsR));
  assert('SET', 'right after the type edit D1 is selected and its type\'s other door D2 is lit amber (window.__familySet, emissive 0x4a3200, outline 0xffb74d), at the start AND the end of a ≥ 2.5 s hold (§0.5)', setOk(s0) && setOk(s1), JSON.stringify([s0, s1]));

  // ═══ beat 11: the palette window into the north wall, w= then h= (§FAM-WINDOW, F12) ═══
  await pg.evaluate(() => window.Bonsai.select(null)); await R.hold(150);
  const NW = [[CX - 2.2, Y1 + 6.4, 2.6], [CX, Y1, 1.3]];
  await camCut(...NW);
  const wn = await place('win', Wn.key, north, CX, 'N'); cost('window', wn && wn.line);
  let WW = null, WH = null;
  if (!wn) assert('WINDOW', 'the palette window into the north wall', false, 'not placed');
  else {
    const w0 = await facts(wn.fid), vb = edges(wn.cut); WW = Math.round((w0.w + 0.2) * 1e4) / 1e4; WH = Math.round((w0.h + 0.1) * 1e4) / 1e4;
    const pw = probe(vb, 0.2, (vb[4] + vb[5]) / 2), ph = (() => { const cx = (vb[2 * kwv] + vb[2 * kwv + 1]) / 2, ym = (vb[2 * (1 - kwv)] + vb[2 * (1 - kwv) + 1]) / 2, z = vb[5] + 0.05; return kwv === 0 ? [cx, ym, z] : [ym, cx, z]; })();
    const r0 = [await solidAt(north.id, pw), await solidAt(north.id, ph)];
    const wcx = (vb[0] + vb[1]) / 2, wcz = (vb[4] + vb[5]) / 2;
    await select(wn.fid); await camCut([wcx - 0.9, Y1 + 3.6, wcz + 0.5], [wcx, Y1, wcz]); await R.mark('winflex_start'); await R.hold(400);
    const ew = await typed('winw', '#dim-param', 'w=' + WW, PRE); await R.hold(700);
    const eh = await typed('winh', '#dim-param', 'h=' + WH, PRE); await R.hold(1500); await R.mark('winflex_done');
    const w1 = await facts(wn.fid), r1 = [await solidAt(north.id, pw), await solidAt(north.id, ph)];
    console.log('§FAM-WINDOW "' + Wn.name + '" ' + (ew.line || '').slice(0, 120) + ' | ' + (eh.line || '').slice(0, 120) + ' before=' + JSON.stringify(w0) + ' after=' + JSON.stringify(w1) + ' rays ' + JSON.stringify(r0) + '→' + JSON.stringify(r1));
    assert('WINDOW', 'the palette window "' + Wn.name + '": w=' + WW + ' and h=' + WH + ' (one row each); frame planes kept on both axes; the hole follows on both (rays solid → open) (F12)',
      ew.rows.length === 1 && eh.rows.length === 1 && near(w1.w, WW) && near(w1.h, WH) && kept(w0.pw, w1.pw) && kept(w0.pz, w1.pz) && r0[0] === true && r0[1] === true && r1[0] === false && r1[1] === false,
      JSON.stringify({ w: w1.w, h: w1.h, pw: [w0.pw, w1.pw], pz: [w0.pz, w1.pz], rays: [r0, r1] }));
    cost('window-w', ew.line); cost('window-h', eh.line);
  }

  // §DP-SIGNED
  const v = await pg.evaluate(async () => { const r = await window.Bonsai.oplog.verify(); return { ok: !!(r && (r.ok === true || r === true)), r: JSON.stringify(r).slice(0, 160), len: window.Bonsai.oplog._allGeom().length }; });
  console.log('§DP-SIGNED R verify=' + v.r + ' rows=' + v.len);
  assert('SIGNED', 'the whole op-log verifies after the family chain (F10)', v.ok, v.r);

  // ═══ beat 13: Export ▸ IFC (the menu, a real download), parsed as the witness's §FAM-EXPORT ═══
  await pg.evaluate(() => window.Bonsai.select(null)); await R.hold(150);
  const dld = path.join(OUT, 'dl'); for (const f of fs.readdirSync(dld)) fs.unlinkSync(path.join(dld, f));
  await (await pg.target().createCDPSession()).send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dld }).catch(async () => { await (await pg.target().createCDPSession()).send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: dld }); });
  await camCut([CX + 6.5, Y0 - 11.5, 6.5], [CX, CY, 1.2]);
  await R.mark('export_start'); await R.hold(100);
  await R.glide(...(await centre('#b-export')), 400);
  await pg.click('#b-export'); await R.hold(350);
  await R.glide(...(await pg.evaluate(() => { const r = document.querySelector('#m-export-panel .me-row[data-key="ifc"]').getBoundingClientRect(); return [r.x + 60, r.y + r.height / 2]; })), 400);
  const te = Date.now(); await pg.click('#m-export-panel .me-row[data-key="ifc"]');
  let ifcf = null; { const t4_ = Date.now(); while (Date.now() - t4_ < 120000) { const l = fs.readdirSync(dld).filter(f => /\.ifc$/.test(f)); if (l.length) { ifcf = path.join(dld, l[0]); break; } await R.hold(150); } }
  await R.hold(600); await R.mark('export_done', { file: ifcf && path.basename(ifcf), bytes: ifcf && fs.statSync(ifcf).size });
  console.log('§TAKE_R_EXPORT file=' + ifcf + ' bytes=' + (ifcf && fs.statSync(ifcf).size) + ' wall_s=' + ((Date.now() - te) / 1000).toFixed(2));
  if (!ifcf) assert('EXPORT', 'the menu wrote an .ifc', false);
  else {
    const bytes = fs.readFileSync(ifcf), lines = new Map();
    bytes.toString('latin1').split(/;\s*\n/).forEach(s => { const mm = /^\s*#(\d+)\s*=\s*([A-Z0-9_]+)\s*\((.*)\)\s*$/s.exec(s); if (mm) lines.set(+mm[1], { t: mm[2], a: mm[3] }); });
    const args = (x) => { const o = []; let d = 0, q = false, cur = ''; for (const ch of x) { if (ch === "'") q = !q; if (!q && ch === '(') d++; if (!q && ch === ')') d--; if (!q && d === 0 && ch === ',') { o.push(cur.trim()); cur = ''; } else cur += ch; } o.push(cur.trim()); return o; };
    const prod = (T, fid) => { const e = [...lines.values()].find(l => l.t === T && new RegExp("'" + (T === 'IFCDOOR' ? 'IfcDoor' : 'IfcWindow') + ' ' + fid + "'").test(l.a)); if (!e) return null; const a = args(e.a); return { oh: +a[8], ow: +a[9] }; };
    const types = [...lines.values()].filter(l => l.t === 'IFCDOORTYPE').map(l => args(l.a)[2]);
    const x1 = prod('IFCDOOR', d1.fid), x2 = prod('IFCDOOR', d2.fid), xw = wn ? prod('IFCWINDOW', wn.fid) : null;
    console.log('§FAM-EXPORT file=' + ifcf + ' doorTypes=' + JSON.stringify(types) + ' d1=' + JSON.stringify(x1) + ' d2=' + JSON.stringify(x2) + ' window=' + JSON.stringify(xw));
    assert('EXPORT', 'IfcDoorType "' + NAME + '" (the palette type, now unused, is not written); D1 / D2 OverallWidth ' + W4 + ' at height ' + (+f0.h.toFixed(4)) + '; the window OverallWidth / OverallHeight ' + WW + ' / ' + WH + ' (F11)',
      types.includes("'" + NAME + "'") && types.length === 1 && x1 && x2 && near(x1.ow, W4) && near(x2.ow, W4) && near(x1.oh, f0.h) && (!wn || (xw && near(xw.ow, WW) && near(xw.oh, WH))), JSON.stringify({ types, x1, x2, xw }));
  }

  // ═══ beat 16: the closing image — the selection cleared, D1 in its wall, a slow push ═══
  await pg.keyboard.press('Escape'); await pg.evaluate(() => window.Bonsai.select(null)); await R.hold(200);
  const g5 = await facts(d1.fid), ccx = dcx;
  await camCut([ccx + 2.2, -6.6, 1.9], [ccx, 0, 1.15]); await R.mark('close_start'); await R.hold(200);
  for (let k = 0; k <= 40; k++) { const u = k / 40, e = u * u * (3 - 2 * u); await pg.evaluate((p, t) => window.__dc.look(p, t), [ccx + 2.2 - 1.4 * e, -6.6 + 2.6 * e, 1.9 - 0.4 * e], [ccx, 0, 1.15]); await R.hold(45); }
  await R.hold(800); await R.mark('close_end', { d1w: g5.w });
  console.log('§TAKE_R_CLOSE D1 w=' + g5.w.toFixed(4) + ' cam end=' + JSON.stringify(await camNow()));

  console.log('§TAKE_R_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]));
  console.log('§TAKE_R_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec();
  R.save({ elements, W: { name: W.name, t: W.t }, D: { name: D.name, w: f0.w, h: f0.h, pw: f0.pw }, S: { name: SB.name, w: SB.w }, Wn: { name: Wn.name, w: Wn.w, h: Wn.h }, NAME, W1, W2, W4, WW, WH, O, verdicts: V });
  console.log('§TAKE_R_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); await S.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_R crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
