// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART IV, take D (prompts/FILM_REVIT_LONG_MARCH.md PART IV STORYBOARD v1, beats 4, 7–10, 13–14, 16–20, 23):
// Duplex online, NVIDIA GPU (GL=sw for SwiftShader), under `flock /tmp/claude-1000/gpu.lock` + the browser lock, alone. The steps, rule picks and checks are the
// witnesses' (bim-ootb modeller/tests/): W-FAMILY-COUNT C7 (the stair rail refused), W-SECTION-CUT S1/S3, W-ROOM-AREA R1, W-WALL-COPY W1/W2, W-SCHEDULE-EDIT E2,
// W-LEVELS L3/L5/L6/L8, W-WALL-JOINS J1–J3 (+ the Save gate), W-EDIT-TOOLS E1/E2 — done at film tempo with real typed keys, in cameras chosen for the picture:
//   refuse (F17 must-NOT): the first IfcRailing whose w + 0.5 the app refuses family-oblique-band; typed → §PARAM-REFUSE, 0 rows ·
//   section (F19): Section ▸ Plan → ONE plane (0,0,−1); a real click at the pixel (rule: nearest the screen centre whose oracle ray meets an element above the
//   cut AND one at or below it) selects the first at or below, never the one above · room (F20): a typed rectangle "Ext 250" beside Duplex, Room ▸ Pick walls
//   → ONE GEOM_SLAB kind room, area (a − t)(b − t) ≤1e-9 · wall copy (F21): a Duplex door copied into the south wall; the 4 walls selected, Ctrl+C / Ctrl+V +
//   a click 12 m east → ONE gesture: 4 walls of the same type + the door + its cut + its link; the copied hole open · schedule (F22): w=<w+0.1> on the door by
//   the field (off-picture) → R1, Ctrl+Z, the same in the schedule's w cell → R2: parameters byte-identical, the mesh hash equal ·
//   level (V2): "+ new level" L-W at 6.5, a rectangle + a copied door on it; z=7.2 → ONE GEOM_LEVEL_SET, every element +0.7 in z, 0 in plan, the hole open;
//   Ctrl+Z / Ctrl+Y byte-exact · joins (V5): an L of two gestures (B started on A's end corner) and a T (a wall drawn across a stem's end): union = Σ = the
//   formula; the Save gate (window.__runSave, the Save button's own function) names no clash between the T's walls; B moved +1 m (M + →): union = Σ =
//   t·h·(LA + 1 + LB) · corner (V6): two walls selected, J → ONE GEOM_JOIN, union = Σ from the crossing · offset (V6): o=0.5 → ONE GEOM_MOVE +0.5 on the
//   normal, the corner follows · export (F20, V4): Export ▸ IFC; IfcSpace "Room <id>" NetFloorArea = the room's area; IfcOpenShell (levels_ifc.py): the
//   storey "L-W" at 7.2, the level's walls and door contained in it.
// Every number the film shows is a § line of THIS run. Read take_D.log after every run; the exit code is not evidence.
// usage: OO=<bim-ootb worktree> node take_duplex.js <out dir>
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(path.join(OUT, 'dl'), { recursive: true });
let pass = 0, fail = 0; const V = {};
const assert = (k, n, ok, x) => { V[k] = !!ok; if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + 'D ' + k + ' ' + n + (x ? '  ' + String(x).slice(0, 600) : '')); console.log('§TAKE_D_VERDICT ' + k + '=' + (ok ? 'PASS' : 'FAIL')); };
const cost = (step, line) => { const ms = ((line || '').match(/ ms=(\d+)/) || [])[1]; console.log('§TAKE_COST D step=' + step + ' ms=' + (ms != null ? ms : 'n/a')); };
const near = (a, b, e) => Math.abs(a - b) <= (e || 1e-4), rel = (a, b) => Math.abs(a - b) / Math.max(1e-12, Math.abs(b));
const PRE = /^§PARAM commit |^§PARAM-REFUSE /, T = 0.2, H = 3;
const RG = require(path.join(OO, 'modeller', 'roof_geom.js'));
const PY = require(path.join(OO, 'modeller', 'tests', 'pyenv.js'));

(async () => {
  const S = await C.serve(OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({});
  const R = await C.rig(br, base, OUT, 'D'), pg = R.pg, K = C.kit(R);
  console.log('§TAKE_MACHINE ' + JSON.stringify(C.machine()) + ' chrome=' + await br.version());
  const t0 = Date.now(); await C.openResident(R, base, 'Duplex', t0);
  const elements = await pg.evaluate(() => window.__dc.elements());
  const BB = await pg.evaluate(() => { const all = new window.THREE.Box3(); for (const m of window.Bonsai.group().children) if (m.isMesh && !m.userData.anchor) { const b = new window.THREE.Box3().setFromObject(m); if (isFinite(b.min.x)) all.union(b); } return [all.min.x, all.min.y, all.min.z, all.max.x, all.max.y, all.max.z]; });
  const gx = Math.ceil(BB[3] + 4), gy = Math.floor(BB[1]), BCX = (BB[0] + BB[3]) / 2, BCY = (BB[1] + BB[4]) / 2;
  console.log('§TAKE_D_SETUP bldg=Duplex elements=' + elements + ' open_s=' + ((Date.now() - t0) / 1000).toFixed(1) + ' box=' + JSON.stringify(BB.map(v => +v.toFixed(2))) + ' clear ground ' + gx + ',' + gy);
  await pg.evaluate(() => window.Bonsai.paramLib());
  await pg.evaluate(() => { window.__dc.vols = async (fids) => { const q = await window.Bonsai.queryFeatures(fids, { volume: true, union: true }); const s = fids.reduce((a, f) => a + (q.volumes[f] || 0), 0); return { volumes: q.volumes, sum: s, union: q.union }; };
    window.__dc.hull = (f) => { const m = window.__dc.mesh(f); if (!m) return null; const p = m.geometry.attributes.position, v = new window.THREE.Vector3(), pts = []; m.updateMatrixWorld(true); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); pts.push([v.x, v.y]); } return window.WallGeom ? window.WallGeom.planHull(pts) : null; }; });
  const dld = path.join(OUT, 'dl'); for (const f of fs.readdirSync(dld)) fs.unlinkSync(path.join(dld, f));
  await (await pg.target().createCDPSession()).send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dld }).catch(async () => { await (await pg.target().createCDPSession()).send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: dld }); });
  // a model door with its own authored opening (Copy into wall needs one) — W-DESIGNER-CHAIN's rule
  const mdoor = await pg.evaluate(() => { const ID = window.Bonsai.itemdrag, cls = ID._buildInsertMaps().classByFid, ops = window.Bonsai.oplog._geomOps();
    const c = ops.find(o => o.op_type === 'GEOM_CUT' && o.parameters && o.parameters.slide && cls[o.parameters.slide.fillingFid] === 'IfcDoor'); return c ? c.parameters.slide.fillingFid : null; });
  // helpers of this take
  const silent = async (sel, text, re) => { const k0 = await K.len(), mm = R.slog.length; await K.focusField(sel); await pg.keyboard.type(text); await pg.keyboard.press('Enter');
    const l = await R.waitLine(re, mm, 60000); if (l && !/REFUSE/.test(l)) await R.settle(mm); await K.blur(); return { line: l, rows: await K.rows(k0) }; };
  const silentKey = async (k) => { await K.blur(); const a = await K.len(), c0 = await pg.evaluate(() => window.Bonsai.oplog.cursor), mm = R.slog.length; await pg.keyboard.down('Control'); await pg.keyboard.press(k); await pg.keyboard.up('Control');
    const t2 = Date.now(); while (Date.now() - t2 < 8000 && await pg.evaluate(() => window.Bonsai.oplog.cursor) === c0) await R.hold(80); await R.settle(mm, 30000); return a; };
  const facePt = async (fid, u, z, side) => { const b = await K.box(fid), thinX = (b[3] - b[0]) < (b[4] - b[1]);   // a point just off a wall's face (side +1 = max face, -1 = min face) at axis coordinate u, height z
    return thinX ? [side > 0 ? b[3] + 0.002 : b[0] - 0.002, u, z] : [u, side > 0 ? b[4] + 0.002 : b[1] - 0.002, z]; };
  const wallGesture = async (pts, tag) => { const n0 = await K.len(), m = R.slog.length; for (const q of pts) await K.clickAt(q[0], q[1], q[2] || 0, 550);
    const l = await R.waitLine(/^§WALL commit |^§WALL-REFUSE /, m, 30000); if (l && / commit /.test(l)) await R.settle(m);
    const rows = await K.rows(n0); console.log('§TAKE_D_WALL ' + tag + ' ' + (l || '(no §WALL line) state=' + JSON.stringify(await K.DW())).slice(0, 200) + ' rows=' + JSON.stringify(rows.map(r => r.op_type)));
    return { line: l, rows, walls: rows.filter(r => r.op_type === 'GEOM_WALL') }; };
  const levelNone = async () => { await pg.select('#dim-level', '').catch(() => { }); await R.hold(100); };
  const copyDoorInto = async (wallFid, u, z, side, cam) => {   // a model door selected, Copy into wall, a click on the wall face (the take's camera restored after the selection fly)
    await K.select(mdoor); await pg.click('#b-insopen'); await R.hold(300); await K.still(); await K.camCut(cam[0], cam[1]);
    const q = await facePt(wallFid, u, z, side), n0 = await K.len(), m = R.slog.length; await K.clickAt(q[0], q[1], q[2], 500);
    const l = await R.waitLine(/§INSOPEN commit |§INSOPEN REFUSED/, m, 30000); if (l && /commit/.test(l)) await R.settle(m); await pg.keyboard.press('Escape'); await R.hold(200);
    const rows = await K.rows(n0), ins = rows.find(r => r.op_type === 'GEOM_INSERT'), cut = rows.find(r => r.op_type === 'GEOM_CUT');
    console.log('§TAKE_D_DOOR into #' + wallFid + ' ' + (l || '(no line)').slice(0, 160) + ' rows=' + JSON.stringify(rows.map(r => r.op_type)));
    if (!ins || !cut) return null; const v = cut.p.void; return { fid: ins.id, hole: [(v.c1[0] + v.c2[0]) / 2, (v.c1[1] + v.c2[1]) / 2, (v.c1[2] + v.c2[2]) / 2], line: l }; };
  const frameCorners = async (camv, pts) => { for (let k = 0; k < 8; k++) { const xs = []; for (const q of pts) xs.push((await K.px(q[0], q[1], q[2] || 0))[0]);   // keep the drawn corners clear of the Outliner (left) and the toolbar rail (right)
      if (Math.max(...xs) <= 1500 && Math.min(...xs) >= 320) break; const sh = Math.max(...xs) > 1500 ? 0.8 : -0.8; camv[0][0] += sh; camv[1][0] += sh; await K.camCut(camv[0], camv[1]); } return camv; };

  // ═══ beat 4: the stair rail refused (W-FAMILY-COUNT C7) ═══
  const rp = await pg.evaluate(async () => { const DP = window.DesignerParam, ops = DP.liveOps(), tried = [];
    for (const o of ops) { const Q = o.parameters || {}; if (o.op_type !== 'GEOM_INSERT' || Q.ifc_class !== 'IfcRailing' || !Q.realGeomHash || Q.anchorOnly) continue;
      const b = window.__dc.box(o.id); if (!b) continue; const w = Math.max(b[3] - b[0], b[4] - b[1]), W = Math.round((w + 0.5) * 1e4) / 1e4, ck = await DP.checkFamily(o.id, o, 'w', W, ops);
      tried.push(o.id + ':' + (ck.ok ? 'ok' : ck.reason)); if (!ck.ok && ck.reason === 'family-oblique-band') return { fid: o.id, W, box: b, tried }; }
    return { fid: null, tried }; });
  console.log('§TAKE_D_RAILPICK ' + JSON.stringify(rp));
  if (rp.fid != null) {
    const b = rp.box, c = [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2];
    const rc = await pg.evaluate((F, c) => { const T = window.THREE, ms = window.Bonsai.group().children.filter(o => o.isMesh && o.visible && !o.userData.anchor && o.userData.featureId !== F); let best = null;
      for (const ez of [0.15, 0.35, 0.6]) for (let k = 0; k < 24; k++) { const a = k / 24 * 2 * Math.PI, d = new T.Vector3(Math.cos(a), Math.sin(a), ez).normalize(), h = new T.Raycaster(new T.Vector3(...c), d, 0.05, 9).intersectObjects(ms, false)[0], free = h ? h.distance : 9; if (!best || free > best.free) best = { d: [d.x, d.y, d.z], free }; }
      const dist = Math.max(2.5, Math.min(best.free - 0.3, 6)); return { pos: [c[0] + best.d[0] * dist, c[1] + best.d[1] * dist, c[2] + best.d[2] * dist], tgt: c, free: best.free }; }, rp.fid, c);
    console.log('§TAKE_D_RAILCAM ' + JSON.stringify(rc));
    await K.select(rp.fid); await K.camCut(rc.pos, rc.tgt);
  }
  await R.startRec(); await R.hold(500);
  if (rp.fid == null) assert('REFUSE', 'a Duplex IfcRailing refused family-oblique-band', false, JSON.stringify(rp.tried));
  else { await R.mark('refuse_start'); await R.hold(400);
    const e = await K.typed('refuse', '#dim-param', 'w=' + rp.W, PRE); await R.hold(2300); await R.mark('refuse_done');
    console.log('§TAKE_D_REFUSE ' + (e.line || '(no line)').slice(0, 300));
    assert('REFUSE', 'w=' + rp.W + ' on Duplex\'s stair rail #' + rp.fid + ' → refused family-oblique-band, 0 rows (F17: never a stair railing)', /reason=family-oblique-band /.test(e.line || '') && e.rows.length === 0, (e.line || '').slice(0, 200)); }
  await pg.keyboard.press('Escape'); await pg.evaluate(() => window.Bonsai.select(null)); await R.hold(200);

  // ═══ beat 7: Section ▸ Plan + a click through the cut (W-SECTION-CUT S1/S3) ═══
  await K.camCut([BCX + 8.5, BCY - 10.5, 9.5], [BCX, BCY, 0.6]);
  await R.mark('section_start'); await R.hold(300);
  await R.glide(...(await K.centre('#b-section')), 600);
  let m = R.slog.length; await R.mark('section_click1'); await pg.click('#b-section'); const sl = await R.waitLine(/^§SECTION plan at /, m, 30000); await R.hold(900);
  const planes = await pg.evaluate(() => (window.A.renderer.clippingPlanes || []).map(p => ({ n: [p.normal.x, p.normal.y, p.normal.z], c: p.constant }))), cutZ = planes[0] ? planes[0].c : NaN;
  const spx = await pg.evaluate((cut) => { const cv = window.A.renderer.domElement, r = cv.getBoundingClientRect(), ms = window.Bonsai.group().children.filter(o => o.isMesh && o.visible && !o.userData.anchor && o.userData.featureId != null), rc = new window.THREE.Raycaster(); let best = null;
    for (let x = 520; x <= 1400; x += 20) for (let y = 220; y <= 860; y += 20) { if (document.elementFromPoint(x, y) !== cv) continue;
      rc.setFromCamera(new window.THREE.Vector2((x - r.left) / r.width * 2 - 1, -((y - r.top) / r.height) * 2 + 1), window.A.camera); const h = rc.intersectObjects(ms, false);
      if (!h.length || h[0].point.z <= cut) continue; const k = h.find(q => q.point.z <= cut + 1e-6); if (!k) continue;
      const d = Math.hypot(x - 960, y - 540); if (!best || d < best.d) best = { px: [x, y], d, first: { fid: h[0].object.userData.featureId, z: h[0].point.z }, kept: { fid: k.object.userData.featureId, z: k.point.z } }; }
    return best; }, cutZ);
  console.log('§TAKE_D_SECTION ' + (sl || '(no §SECTION line)') + ' planes=' + JSON.stringify(planes) + ' pick=' + JSON.stringify(spx));
  let selS = null;
  if (spx) { await R.glide(spx.px[0], spx.px[1], 700); await R.mark('section_press'); await R.press(); await R.hold(500); selS = await pg.evaluate(() => window.Bonsai._selId); await R.hold(900); await R.mark('section_done', { sel: selS, stat: await K.stat() }); }
  console.log('§TAKE_D_SECTION_CLICK selected=' + selS + ' first(above)=' + JSON.stringify(spx && spx.first) + ' firstKept=' + JSON.stringify(spx && spx.kept));
  assert('SECTION', 'Section ▸ Plan = ONE plane (0,0,−1) at ' + cutZ + '; a click through the cut selects the first element at or below it (#' + (spx && spx.kept.fid) + '), not the one above (#' + (spx && spx.first.fid) + ') (F19)',
    planes.length === 1 && planes[0].n[2] === -1 && !!spx && selS === spx.kept.fid && selS !== spx.first.fid, JSON.stringify({ planes, selS }));
  await K.still(); for (let i = 0; i < 5 && (await pg.evaluate(() => window.SectionPlane ? window.SectionPlane.mode : 'off')) !== 'off'; i++) { await pg.click('#b-section'); await R.hold(200); }
  await pg.keyboard.press('Escape'); await pg.evaluate(() => window.Bonsai.select(null)); await R.hold(200);

  // ═══ beats 8–10: area 1 — a typed rectangle "Ext 250", a Duplex door in it, the room, the copy, the schedule ═══
  const X0 = gx, Y0 = gy, X1 = gx + 8, Y1 = gy + 6;
  let A1CAM = [[X0 + 4 + 6.5, Y0 - 13.5, 8.2], [X0 + 4, Y0 + 3, 0.9]];
  await K.camCut(A1CAM[0], A1CAM[1]); A1CAM = await frameCorners(A1CAM, [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]]);
  await K.toolOn('wall'); await levelNone(); await K.setMode('rect');
  await pg.waitForFunction(() => { const e = document.getElementById('dim-wall-type'); return e && Array.from(e.options).some(o => o.value === 'new'); }, { timeout: 30000 }).catch(() => { });
  await pg.select('#dim-wall-type', 'new'); await R.hold(150);
  await K.typeIn('#dim-wall-tname', 'Ext 250'); await K.typeIn('#dim-wall-layers', '0.1, 0.05, 0.1'); await K.typeIn('#dim-wall-h', '3');
  await R.mark('a1walls_start');
  const g1 = await wallGesture([[X0, Y0], [X1, Y1]], 'area1'); await K.toolOff(); await R.mark('a1walls_done');
  const w1 = g1.walls, south1 = w1.find(w => w.p.axis.line.every(q => Math.abs(q[1] - Y0) < 0.5)), north1 = w1.find(w => w.p.axis.line.every(q => Math.abs(q[1] - Y1) < 0.5));
  if (w1.length !== 4 || !south1) { console.log('§TAKE_D FATAL area-1 walls'); process.exit(1); }
  const d1 = await copyDoorInto(south1.id, X0 + 3, 1.0, -1, A1CAM);
  // beat 8: Room ▸ Pick walls
  await K.toolOn('slab'); const kind = await K.setKind('room'); await K.setMode('pick'); await K.typeIn('#dim-slab-t', '');
  await R.mark('room_start'); await R.hold(250);
  let n0 = await K.len(); m = R.slog.length; const rq = await facePt(south1.id, X0 + 6, 2.2, -1); await K.clickAt(rq[0], rq[1], rq[2], 650);
  const rl = await R.waitLine(/^§SLAB commit |^§SLAB-REFUSE /, m, 30000); if (rl && / commit /.test(rl)) await R.settle(m); await R.hold(1500); await R.mark('room_done', { stat: await K.stat() }); await K.toolOff();
  const room = (await K.rows(n0)).find(r => r.op_type === 'GEOM_SLAB'), ax1 = w1.flatMap(w => w.p.axis.line);
  const aA = Math.max(...ax1.map(p => p[0])) - Math.min(...ax1.map(p => p[0])), aB = Math.max(...ax1.map(p => p[1])) - Math.min(...ax1.map(p => p[1])), tW = south1.p.thickness || 0.25;
  const wantA = (aA - 0.25) * (aB - 0.25), area = room ? Math.abs(RG.area(room.p.boundary.points)) : null;
  console.log('§TAKE_D_ROOM kind=' + kind + ' ' + (rl || '(no line)').slice(0, 220) + ' area=' + area + ' want (a−t)(b−t)=' + wantA + ' a×b=' + aA + '×' + aB + ' height=' + (room && room.p.thickness));
  assert('ROOM', 'Room ▸ Pick walls on the typed rectangle → ONE GEOM_SLAB kind room (IfcSpace); area = (a − 0.25)(b − 0.25) = ' + wantA.toFixed(4) + ' (≤1e-9) (F20)', !!room && room.p.kind === 'room' && room.p.ifc_class === 'IfcSpace' && Math.abs(area - wantA) <= 1e-9, JSON.stringify({ area, wantA }));
  cost('room', rl);
  // beat 9: the 4 walls (and their door) copied, pasted 12 m east
  const box0 = {}; for (const f of w1.map(w => w.id).concat(d1 ? [d1.fid] : [])) box0[f] = await K.box(f);
  await K.selectMany(w1.map(w => w.id)); let CPCAM = [[X0 + 10 + 9, Y0 - 21, 13.5], [X0 + 10, Y0 + 3, 0.6]]; await K.camCut(CPCAM[0], CPCAM[1]); CPCAM = await frameCorners(CPCAM, [[X0, Y0], [X1 + 12, Y0], [X1 + 12, Y1], [X0, Y1]]);
  await R.mark('copy_start'); await R.hold(400);
  await K.blur(); m = R.slog.length; await R.chord('KeyC'); await R.waitLine(/^§CLIPBOARD copy /, m, 10000); await R.hold(200); await R.chord('KeyV'); const lp = await R.waitLine(/^§CLIPBOARD place /, m, 10000); await R.hold(200);
  const an = lp ? lp.match(/anchor=([-\d.]+),([-\d.]+) z=([-\d.]+)/) : null; n0 = await K.len(); const mp = R.slog.length;
  if (an) { const p = await K.px(+an[1] + 12, +an[2], +an[3]); await R.glide(p[0] - 60, p[1], 500); await R.glide(p[0], p[1], 350); await R.mark('copy_press'); await R.press(); }
  const lpaste = await R.waitLine(/^§CLIPBOARD paste |^§CLIPBOARD paste refused/, mp, 60000); await R.mark('copy_pasted'); if (lpaste && /paste n=/.test(lpaste)) await R.settle(mp); await R.hold(300); await K.camCut(CPCAM[0], CPCAM[1]); await R.mark('copy_shown'); await R.hold(1300); await R.mark('copy_done', { line: (lpaste || '').slice(0, 240) });   // the paste selects the copies and the app flies to them: the picture cuts back
  const P = await K.rows(n0), cw = P.filter(r => r.op_type === 'GEOM_WALL'), ci = P.filter(r => r.op_type === 'GEOM_INSERT'), cc = P.filter(r => r.op_type === 'GEOM_CUT'), cl = P.filter(r => r.op_type === 'GEOM_LINK');
  const cS = cw.find(r => String(r.p.copyOf) === String(south1.id)), shift = cS ? [cS.p.axis.line[0][0] - south1.p.axis.line[0][0], cS.p.axis.line[0][1] - south1.p.axis.line[0][1], 0] : null;
  const cd = ci[0] ? ci[0].id : null, holeOpen = cd != null && d1 && shift ? (await K.solidAt(cS.id, [d1.hole[0] + shift[0], d1.hole[1] + shift[1], d1.hole[2]])) === false : false;
  let boxOk = !!shift; for (const r of cw.concat(ci)) { const b = await K.box(r.id), s = box0[r.p.copyOf]; if (!b || !s || [0, 1, 2, 3, 4, 5].some(i => Math.abs(b[i] - s[i] - shift[i % 3]) > 1e-5)) boxOk = false; }
  console.log('§TAKE_D_WALLCOPY ' + (lpaste || '(no paste line)').slice(0, 260) + ' rows=' + JSON.stringify(P.map(r => [r.id, r.op_type, r.gid])) + ' typeRefs=' + JSON.stringify(cw.map(r => r.p.typeRef)) + ' shift=' + JSON.stringify(shift) + ' boxes=' + boxOk + ' holeOpen=' + holeOpen);
  assert('WALLCOPY', 'Ctrl+C / Ctrl+V + a click = ONE gesture: 4 walls of the SAME type + the door + its cut + its link; every box = source + shift (≤1e-5); the copied hole open (F21)',
    cw.length === 4 && cw.every(r => JSON.stringify(r.p.typeRef) === JSON.stringify(south1.p.typeRef)) && ci.length === 1 && cc.length === 1 && cl.length === 1 && new Set(P.map(r => r.gid)).size === 1 && boxOk && holeOpen, JSON.stringify({ w: cw.length, i: ci.length, c: cc.length, l: cl.length, boxOk, holeOpen }));
  cost('wallcopy', lpaste);
  await pg.keyboard.press('Escape'); await pg.evaluate(() => window.Bonsai.select(null)); await R.hold(200);
  // beat 10: the schedule — the door's w cell = the very same row as typing it in the field (W-SCHEDULE-EDIT E2)
  if (d1) {
    await K.select(d1.fid); const SCCAM = [[X0 + 3 - 3.2, Y0 - 6.2, 2.9], [X0 + 3 + 0.6, Y0, 1.1]]; await K.camCut(SCCAM[0], SCCAM[1]);
    const f0 = await K.hash(d1.fid), b0 = await K.box(d1.fid), w0 = Math.max(b0[3] - b0[0], b0[4] - b0[1]), W = Math.round((w0 + 0.1) * 1e4) / 1e4;
    const e1 = await silent('#dim-param', 'w=' + W, PRE), R1 = e1.rows.find(r => r.op_type === 'GEOM_PARAM'), h1 = await K.hash(d1.fid); await silentKey('KeyZ'); const hu = await K.hash(d1.fid);
    await K.camCut(SCCAM[0], SCCAM[1]); await R.mark('sched_start'); await R.hold(300);
    await R.glide(...(await K.centre('#b-schedule')), 600); m = R.slog.length; await pg.click('#b-schedule'); const ls = await R.waitLine(/^§SCHEDULE rows=/, m, 30000); await R.hold(700);
    const sel = '#sched-panel tr[data-fid="' + d1.fid + '"] input[data-k="w"]';
    await pg.evaluate(s => { const e = document.querySelector(s); if (e) e.scrollIntoView({ block: 'center' }); }, sel); await R.hold(300);
    n0 = await K.len(); m = R.slog.length; await R.glide(...(await K.centre(sel)), 500); await R.mark('sched_field', { field: await K.rect(sel) });
    await K.focusField(sel); await R.hold(100); await R.type(String(W), 14); await R.hold(80); await R.enter();
    const l2 = await R.waitLine(/^§PARAM commit |^§PARAM-REFUSE /, m, 60000); if (l2 && /commit/.test(l2)) await R.settle(m); await R.hold(400);
    await R.mark('sched_typed', { field: await K.rect(sel), panel: await K.rect('#sched-panel') }); await R.hold(1300);
    const R2 = (await K.rows(n0)).find(r => r.op_type === 'GEOM_PARAM'), h2 = await K.hash(d1.fid), cellV = await pg.evaluate(s => { const i = document.querySelector(s); return i ? i.value : null; }, sel);
    const b2 = await K.box(d1.fid), w2 = Math.max(b2[3] - b2[0], b2[4] - b2[1]); await R.mark('sched_done');
    console.log('§TAKE_D_SCHEDULE ' + (ls || '(no §SCHEDULE line)').slice(0, 120) + ' field R1=' + JSON.stringify(R1 && R1.p) + ' cell R2=' + JSON.stringify(R2 && R2.p) + ' hash before=' + f0 + ' field=' + h1 + ' undo=' + hu + ' cell=' + h2 + ' cell value=' + cellV + ' measured w=' + w2 + ' | ' + (l2 || '').slice(0, 160));
    assert('SCHEDULE', 'the door\'s w cell = ' + W + ' writes the SAME row as typing w=' + W + ' in the field (op_type + parameters byte-identical); the mesh hash equal; the cell reads the measured width (F22)',
      !!R1 && !!R2 && R1.op_type === R2.op_type && JSON.stringify(R1.p) === JSON.stringify(R2.p) && h1 === h2 && hu === f0 && cellV != null && Math.abs(+cellV - w2) <= 1e-4, JSON.stringify({ R1: R1 && R1.p, R2: R2 && R2.p, h: [f0, h1, hu, h2], cellV, w2 }));
    cost('schedule', l2);
    const x = await pg.$('#sched-panel button[data-sch="close"]'); if (x) await x.click(); await R.hold(300);
  } else assert('SCHEDULE', 'a door in the drawn wall for the schedule', false, 'no door copied');
  await pg.keyboard.press('Escape'); await pg.evaluate(() => window.Bonsai.select(null)); await R.hold(200);

  // ═══ beats 13–14: a typed level L-W, everything on it moves with one z= (W-LEVELS L3 / L5 / L6) ═══
  const ZW = 6.5, ZW2 = 7.2, LX0 = gx, LY0 = gy + 15, LX1 = gx + 8, LY1 = gy + 21;
  let LVCAM = [[LX0 + 4 + 7.5, LY0 - 12.5, ZW + 7.5], [LX0 + 4, LY0 + 3, ZW + 0.6]];
  await K.camCut(LVCAM[0], LVCAM[1]);
  await K.toolOn('wall'); await K.setMode('rect'); await pg.select('#dim-wall-type', '').catch(() => { }); await R.hold(120); await K.typeIn('#dim-wall-t', String(T)); await K.typeIn('#dim-wall-h', String(H));
  n0 = await K.len(); m = R.slog.length; await pg.select('#dim-level', 'new'); await R.hold(150); await K.typeIn('#dim-level-name', 'L-W');
  await K.focusField('#dim-level-z'); await pg.keyboard.type(String(ZW)); await pg.keyboard.press('Enter');
  const ll = await R.waitLine(/^§LEVEL new |^§LEVEL-REFUSE /, m, 30000); if (ll && /new/.test(ll)) await R.settle(m);
  const LK = ((await K.rows(n0)).find(r => r.op_type === 'GEOM_LEVEL') || {}).id; console.log('§TAKE_D_LEVEL new ' + (ll || '(no line)').slice(0, 200) + ' key=' + LK);
  LVCAM = await frameCorners(LVCAM, [[LX0, LY0, ZW], [LX1, LY0, ZW], [LX1, LY1, ZW], [LX0, LY1, ZW]]);
  const gl = await wallGesture([[LX0, LY0, ZW], [LX1, LY1, ZW]], 'L-W'); await K.toolOff();
  const wl = gl.walls, southL = wl.find(w => w.p.axis.line.every(q => Math.abs(q[1] - LY0) < 0.5));
  const dL = southL ? await copyDoorInto(southL.id, LX0 + 3, ZW + 1.0, -1, LVCAM) : null;
  const memb = wl.map(w => w.id).concat(dL ? [dL.fid] : []), bxA = {}, hA = {}; for (const f of memb) { bxA[f] = await K.box(f); hA[f] = await K.hash(f); }
  const lvOk = wl.length === 4 && wl.every(w => String(w.p.level) === String(LK)) && wl.every(w => near(bxA[w.id][2], ZW, 1e-5));
  console.log('§TAKE_D_LEVEL on L-W walls=' + JSON.stringify(wl.map(w => [w.id, w.p.level, +bxA[w.id][2].toFixed(6)])) + ' door=' + JSON.stringify(dL));
  await K.toolOn('wall'); await pg.select('#dim-level', String(LK)).catch(() => { }); await R.hold(250);
  let LV2 = [[LVCAM[0][0] + 3, LVCAM[0][1] - 3, LVCAM[0][2] + 1.5], [LVCAM[1][0], LVCAM[1][1], LVCAM[1][2] + 0.3]]; await K.camCut(LV2[0], LV2[1]);
  await R.mark('lvl_start'); await R.hold(300);
  const el = await K.typed('lvl', '#dim-level-set', 'z=' + ZW2, /^§LEVEL commit |^§LEVEL-REFUSE /); await R.hold(1700); await R.mark('lvl_done');
  const bxB = {}, hB = {}; for (const f of memb) { bxB[f] = await K.box(f); hB[f] = await K.hash(f); }
  const dz = ZW2 - ZW, moved = memb.every(f => bxA[f] && bxB[f] && [0, 1, 3, 4].every(i => Math.abs(bxB[f][i] - bxA[f][i]) <= 1e-5) && Math.abs(bxB[f][2] - bxA[f][2] - dz) <= 1e-5 && Math.abs(bxB[f][5] - bxA[f][5] - dz) <= 1e-5);
  const holeL = dL ? (await K.solidAt(southL.id, [dL.hole[0], dL.hole[1], dL.hole[2] + dz])) === false : false;
  console.log('§TAKE_D_LEVELSET ' + (el.line || '(no line)').slice(0, 220) + ' rows=' + JSON.stringify(el.rows.map(r => [r.op_type, r.p])) + ' deltas=' + JSON.stringify(memb.map(f => [f, bxB[f] && bxB[f].map((v, i) => +(v - bxA[f][i]).toFixed(6))])) + ' holeOpen=' + holeL + ' | ' + (R.slog.slice(el.mark).find(l => /§LEVEL fold /.test(l)) || '(no §LEVEL fold line)').slice(0, 200));
  assert('LEVEL', 'z=' + ZW2 + ' on the typed level L-W = ONE GEOM_LEVEL_SET; its 4 walls and the door moved +' + dz.toFixed(1) + ' in z, 0 in plan (≤1e-5); the hole open at its new height (V2)',
    lvOk && !!dL && el.rows.length === 1 && el.rows[0].op_type === 'GEOM_LEVEL_SET' && moved && holeL, JSON.stringify({ lvOk, rows: el.rows.length, moved, holeL }));
  cost('level', el.line);
  await R.mark('lvlundo_start'); await R.hold(300);
  await K.key('KeyZ'); const hU = {}; for (const f of memb) hU[f] = await K.hash(f); await R.mark('lvlundo_done'); await R.hold(1500);
  await K.key('KeyY'); const hY = {}; for (const f of memb) hY[f] = await K.hash(f); await R.hold(900); await R.mark('lvlredo_done');
  const uOk = memb.every(f => hU[f] === hA[f]) && memb.every(f => hY[f] === hB[f]);
  console.log('§TAKE_D_LEVELUNDO ' + JSON.stringify(memb.map(f => [f, hA[f], hU[f], hB[f], hY[f]])));
  assert('LEVELUNDO', 'Ctrl+Z → every L-W element byte-identical to before the edit; Ctrl+Y → to after (V2: one undo)', uOk, '');
  await K.toolOff();

  // ═══ beats 16–18: joins between separate gestures (W-WALL-JOINS J1–J3) ═══
  const JX = gx + 27, JY = gy + 2; let JCAM = [[JX + 6 + 5, JY - 12, 10.5], [JX + 6, JY + 1, 0.6]];
  await K.camCut(JCAM[0], JCAM[1]); JCAM = await frameCorners(JCAM, [[JX, JY], [JX + 13, JY], [JX + 13, JY + 3], [JX, JY + 3]]);
  const wall1 = async (p0, p1, tag) => { await K.toolOn('wall'); await levelNone(); await K.setMode('line'); await pg.select('#dim-wall-type', '').catch(() => { }); await K.typeIn('#dim-wall-t', String(T)); await K.typeIn('#dim-wall-h', String(H));
    await K.camCut(JCAM[0], JCAM[1]); await R.mark(tag + '_start'); let g = await wallGesture([p0, p1], tag);
    if (!g.walls.length) { console.log('§TAKE_D_RETRY ' + tag + ' (no wall: the Wall tool state ' + JSON.stringify(await K.DW()) + ') — said, not hidden'); await K.toolOn('wall'); await K.setMode('line'); await R.mark(tag + '_start'); g = await wallGesture([p0, p1], tag + '-retry'); }
    await R.hold(1100); await R.mark(tag + '_done'); await K.toolOff(); const r = g.walls[0]; return r ? { id: r.id, ax: r.p.axis.line } : null; };
  const meet = (a, b) => { const ua = [a[1][0] - a[0][0], a[1][1] - a[0][1]], ub = [b[1][0] - b[0][0], b[1][1] - b[0][1]], den = ua[0] * ub[1] - ua[1] * ub[0]; if (Math.abs(den) < 1e-12) return null; const tt = ((b[0][0] - a[0][0]) * ub[1] - (b[0][1] - a[0][1]) * ub[0]) / den; return [a[0][0] + tt * ua[0], a[0][1] + tt * ua[1]]; };
  const far = (ax, X) => Math.max(Math.hypot(ax[0][0] - X[0], ax[0][1] - X[1]), Math.hypot(ax[1][0] - X[0], ax[1][1] - X[1]));
  const JA = await wall1([JX, JY], [JX + 4, JY], 'jA');
  const hAx = JA ? await pg.evaluate(f => window.__dc.hull(f), JA.id) : null, endA = JA && JA.ax[1];
  const cA = hAx ? hAx.slice().sort((p, q) => Math.hypot(p[0] - endA[0], p[1] - (endA[1] + T / 2)) - Math.hypot(q[0] - endA[0], q[1] - (endA[1] + T / 2)))[0] : null;
  const JB = cA ? await wall1(cA, [cA[0], cA[1] + 3], 'jB') : null;
  let LAB = null;
  if (JA && JB) { const X = meet(JA.ax, JB.ax), LA = far(JA.ax, X), LB = far(JB.ax, X), want = T * H * (LA + LB), v = await pg.evaluate(ids => window.__dc.vols(ids), [JA.id, JB.id]); LAB = { LA, LB };
    console.log('§TAKE_D_JOIN_L X=' + JSON.stringify(X) + ' LA=' + LA + ' LB=' + LB + ' sum=' + v.sum + ' union=' + v.union + ' closedL=' + want + ' | ' + (R.slog.filter(l => /§WALL-JOINS fold/.test(l)).pop() || '(no §WALL-JOINS line)').slice(0, 200));
    assert('JOIN_L', 'an L of two gestures (B started on A\'s end corner): no overlap and no gap — union = Σ = t·h·(LA + LB) from the axes\' crossing (≤1e-6 rel) (V5)', v.union > 0 && rel(v.sum, v.union) <= 1e-6 && rel(v.union, want) <= 1e-6, JSON.stringify({ sum: v.sum, union: v.union, want })); }
  else assert('JOIN_L', 'the L of two gestures', false, 'walls did not commit');
  const JS = await wall1([JX + 10, JY - 2], [JX + 10, JY + 1], 'jS'), JC = JS ? await wall1([JX + 8, JS.ax[1][1]], [JX + 12, JS.ax[1][1]], 'jC') : null;
  if (JS && JC) { const Lc = Math.hypot(JC.ax[1][0] - JC.ax[0][0], JC.ax[1][1] - JC.ax[0][1]), X = meet(JS.ax, JC.ax), Ls = far(JS.ax, X), want = T * H * (Lc + Ls - T / 2), v = await pg.evaluate(ids => window.__dc.vols(ids), [JS.id, JC.id]);
    const sv = await pg.evaluate(async () => { const x = await window.__runSave(); return { ok: x.ok, reason: x.reason, red: (x.red || []).map(q => [q.kind, q.a, q.b]) }; }), svLine = R.slog.filter(l => /^§SAVE_GATE /.test(l)).pop() || null;
    const pair = (sv.red || []).some(q => (q[1] === JS.id && q[2] === JC.id) || (q[1] === JC.id && q[2] === JS.id));
    console.log('§TAKE_D_JOIN_T sum=' + v.sum + ' union=' + v.union + ' want=' + want + ' save ok=' + sv.ok + ' reason=' + sv.reason + ' red=' + JSON.stringify(sv.red) + ' | ' + (svLine || '(no §SAVE_GATE line)').slice(0, 200));
    assert('JOIN_T', 'a wall drawn across a stem\'s end: no overlap, the stem stops at its near face — union = Σ = t·h·(Lc + Ls − t/2) (≤1e-6 rel); the Save gate names no clash between them (V5)', v.union > 0 && rel(v.sum, v.union) <= 1e-6 && rel(v.union, want) <= 1e-6 && !pair, JSON.stringify({ sum: v.sum, union: v.union, want, pair, red: sv.red })); }
  else assert('JOIN_T', 'the T of two gestures', false, 'walls did not commit');
  if (JA && JB && LAB) {   // beat 18: B nudged +1 m (M, →): A grows to meet it
    await K.select(JB.id); await K.camCut(JCAM[0], JCAM[1]); await R.mark('jmove_start'); await R.hold(300);
    await K.hit('m'); await R.hold(400); const c0 = await pg.evaluate(() => window.Bonsai.oplog.cursor); m = R.slog.length; await K.hit('ArrowRight');
    { const t2 = Date.now(); while (Date.now() - t2 < 15000 && await pg.evaluate(() => window.Bonsai.oplog.cursor) === c0) await R.hold(80); } await R.settle(m, 30000); await R.hold(700); await R.mark('jmove_moved'); await pg.keyboard.press('Escape'); await R.hold(900); await R.mark('jmove_done');
    const v = await pg.evaluate(ids => window.__dc.vols(ids), [JA.id, JB.id]), want = T * H * (LAB.LA + 1 + LAB.LB), mvl = R.slog.slice(m).find(l => /§MOVE|§NUDGE|GEOM_MOVE/.test(l));
    console.log('§TAKE_D_JOIN_MOVE ' + (mvl || '(no move line)').slice(0, 200) + ' sum=' + v.sum + ' union=' + v.union + ' want=' + want);
    assert('JOIN_MOVE', 'B moved +1 m (M, →): A grows to meet it — union = Σ = t·h·(LA + 1 + LB) (≤1e-6 rel) (V5: they stay joined)', rel(v.sum, v.union) <= 1e-6 && rel(v.union, want) <= 1e-6, JSON.stringify({ sum: v.sum, union: v.union, want }));
    await pg.keyboard.press('Escape'); await R.hold(150); await pg.keyboard.press('Escape'); await pg.evaluate(() => window.Bonsai.select(null)); await R.hold(200);
  }

  // ═══ beats 19–20: J to a corner, o= offset (W-EDIT-TOOLS E1 / E2) ═══
  const EX = gx + 27, EY = gy + 12; JCAM = [[EX + 3 + 5, EY - 11, 10], [EX + 3, EY + 1.5, 0.6]]; await K.camCut(JCAM[0], JCAM[1]); JCAM = await frameCorners(JCAM, [[EX, EY], [EX + 6, EY], [EX + 6, EY + 4], [EX, EY + 4]]);
  const EA = await wall1([EX, EY], [EX + 4, EY], 'eA'), EB = await wall1([EX + 6, EY + 1], [EX + 6, EY + 4], 'eB');
  let ELAB = null;
  if (EA && EB) { await K.selectMany([EA.id, EB.id]); await K.camCut(JCAM[0], JCAM[1]); await R.mark('corner_start'); await R.hold(500);
    const n1 = await K.len(); m = R.slog.length; await K.hit('j'); const l = await R.waitLine(/^§CORNER commit |^§CORNER-REFUSE /, m, 15000); if (l && /commit/.test(l)) await R.settle(m); await R.hold(1400); await R.mark('corner_done');
    const rows = await K.rows(n1), X = meet(EA.ax, EB.ax), LA = far(EA.ax, X), LB = far(EB.ax, X), want = T * H * (LA + LB), v = await pg.evaluate(ids => window.__dc.vols(ids), [EA.id, EB.id]); ELAB = { LA, LB };
    console.log('§TAKE_D_CORNER ' + (l || '(no line)').slice(0, 200) + ' rows=' + JSON.stringify(rows.map(r => r.op_type)) + ' sum=' + v.sum + ' union=' + v.union + ' want=' + want);
    assert('CORNER', 'J on two walls that do not meet = ONE GEOM_JOIN; both reach the crossing of their axes — union = Σ = t·h·(LA + LB) (≤1e-6 rel) (V6)', rows.length === 1 && rows[0].op_type === 'GEOM_JOIN' && rel(v.sum, v.union) <= 1e-6 && rel(v.union, want) <= 1e-6, JSON.stringify({ rows: rows.map(r => r.op_type), sum: v.sum, union: v.union, want }));
    cost('corner', l);
    await pg.keyboard.press('Escape'); await R.hold(200);
    const stateAfterJ = await K.DW(); console.log('§TAKE_D_AFTER_J wall tool=' + JSON.stringify(stateAfterJ) + ' (W-EDIT-TOOLS\' known glitch: the Wall tool found off after J + Escape)');
    await K.select(EA.id); await K.camCut(JCAM[0], JCAM[1]); const b0 = await K.box(EA.id); await R.mark('offset_start'); await R.hold(300);
    const eo = await K.typed('offset', '#dim-param', 'o=0.5', /^§OFFSET commit |^§OFFSET-REFUSE |^§PARAM-REFUSE |^§PARAM commit /); await R.hold(1500); await R.mark('offset_done');
    const b1 = await K.box(EA.id), v2 = await pg.evaluate(ids => window.__dc.vols(ids), [EA.id, EB.id]), want2 = T * H * (LA + LB - 0.5);
    console.log('§TAKE_D_OFFSET ' + (eo.line || '(no line)').slice(0, 200) + ' rows=' + JSON.stringify(eo.rows.map(r => r.op_type)) + ' box0=' + JSON.stringify(b0) + ' box1=' + JSON.stringify(b1) + ' sum=' + v2.sum + ' union=' + v2.union + ' want=' + want2);
    assert('OFFSET', 'o=0.5 on wall A = ONE GEOM_MOVE; A moved 0.5 along its left normal, 0 along its axis (≤1e-5); the corner follows — union = Σ = t·h·(LA + LB − 0.5) (V6)',
      eo.rows.length === 1 && eo.rows[0].op_type === 'GEOM_MOVE' && !!b1 && Math.abs(b1[1] - b0[1] - 0.5) <= 1e-5 && Math.abs(b1[4] - b0[4] - 0.5) <= 1e-5 && Math.abs(b1[0] - b0[0]) <= 1e-5 && rel(v2.sum, v2.union) <= 1e-6 && rel(v2.union, want2) <= 1e-6, JSON.stringify({ rows: eo.rows.length, b0, b1, v2, want2 }));
    cost('offset', eo.line);
    // the scale on a drawn wall: what the REAL key does (S) — logged, not filmed as a claim (the shipped UI offers the scale cubes on a single insert only)
    await K.blur(); m = R.slog.length; await pg.keyboard.press('s'); await R.hold(400); console.log('§TAKE_D_SCALE_KEY stat=' + JSON.stringify(await K.stat()) + ' lines=' + JSON.stringify(R.slog.slice(m).map(x => x.slice(0, 120))));
    await pg.keyboard.press('Escape'); await R.hold(150); await pg.keyboard.press('Escape'); await pg.evaluate(() => window.Bonsai.select(null)); await R.hold(200);
  } else { assert('CORNER', 'two walls for J', false, 'walls did not commit'); assert('OFFSET', 'a cornered wall to offset', false, 'no corner'); }

  // §DP-SIGNED
  const sg = await pg.evaluate(async () => { const r = await window.Bonsai.oplog.verify(); return { ok: !!(r && (r.ok === true || r === true)), r: JSON.stringify(r).slice(0, 160), len: window.Bonsai.oplog._allGeom().length }; });
  console.log('§DP-SIGNED D verify=' + sg.r + ' rows=' + sg.len); assert('SIGNED', 'the whole op-log verifies (F10)', sg.ok, sg.r);

  // ═══ beat 23: Export ▸ IFC (the menu, a real download): the room as IfcSpace with its area; L-W as a storey holding its elements (F20, V4) ═══
  for (const f of fs.readdirSync(dld)) fs.unlinkSync(path.join(dld, f));
  await K.camCut([gx + 4 + 16, gy - 20, 22], [gx + 4, gy + 14, 2]);
  await R.mark('export_start'); await R.hold(150);
  await R.glide(...(await K.centre('#b-export')), 450); await pg.click('#b-export'); await R.hold(350);
  await R.glide(...(await pg.evaluate(() => { const r = document.querySelector('#m-export-panel .me-row[data-key="ifc"]').getBoundingClientRect(); return [r.x + 60, r.y + r.height / 2]; })), 400);
  const te = Date.now(); await pg.click('#m-export-panel .me-row[data-key="ifc"]');
  let ifcf = null; { const t4 = Date.now(); while (Date.now() - t4 < 180000) { const l = fs.readdirSync(dld).filter(f => /\.ifc$/.test(f)); if (l.length) { ifcf = path.join(dld, l[0]); break; } await R.hold(150); } }
  await R.hold(500); await R.mark('export_done', { file: ifcf && path.basename(ifcf), bytes: ifcf && fs.statSync(ifcf).size });
  console.log('§TAKE_D_EXPORT file=' + ifcf + ' bytes=' + (ifcf && fs.statSync(ifcf).size) + ' wall_s=' + ((Date.now() - te) / 1000).toFixed(2));
  if (!ifcf) assert('EXPORT', 'the menu wrote an .ifc', false);
  else { await R.hold(300);
    const txt = fs.readFileSync(ifcf).toString('latin1'), L = new Map(); txt.split(/;\s*\n/).forEach(s => { const mm = /^\s*#(\d+)\s*=\s*([A-Z0-9_]+)\s*\((.*)\)\s*$/s.exec(s); if (mm) L.set(+mm[1], { t: mm[2], a: mm[3] }); });
    const sp = room ? [...L.values()].filter(l => l.t === 'IFCSPACE' && new RegExp("'Room " + room.id + "'").test(l.a)).length : 0, qa = [...L.values()].filter(l => l.t === 'IFCQUANTITYAREA' && /'NetFloorArea'/.test(l.a)).map(l => +l.a.split(',')[3]);
    const names = wl.map(w => 'Wall ' + w.id).concat(dL ? ['IfcDoor ' + dL.fid] : []);
    const r = cp.spawnSync(PY, [path.join(OO, 'modeller', 'tests', 'levels_ifc.py'), 'export', ifcf].concat(names), { encoding: 'utf8', maxBuffer: 1 << 26 }); let j = {}; try { j = JSON.parse(r.stdout.trim().split('\n').pop()); } catch (e) { j = { error: (r.stderr || '').slice(-300) }; }
    const sw = (j.storeys || []).find(s => s.name === 'L-W'), inL = names.filter(n => ((j.contains || {})['L-W'] || []).includes(n));
    console.log('§TAKE_D_IFC IfcSpace "Room ' + (room && room.id) + '"=' + sp + ' NetFloorArea=' + JSON.stringify(qa) + ' | IfcOpenShell storey L-W=' + JSON.stringify(sw) + ' contains ' + inL.length + '/' + names.length + ' ' + JSON.stringify(inL) + (j.error ? ' ERROR ' + j.error : ''));
    assert('EXPORT', 'the file: IfcSpace "Room ' + (room && room.id) + '" NetFloorArea = ' + (area != null ? area.toFixed(4) : '?') + ' (≤1e-6); IfcBuildingStorey "L-W" at z ' + ZW2 + ' (Elevation ' + ZW2 + ', IfcOpenShell) containing its 4 walls and the door (F20, V4)',
      sp === 1 && qa.some(v => Math.abs(v - area) <= 1e-6) && !!sw && near(sw.z, ZW2, 1e-6) && near(sw.elevation, ZW2, 1e-6) && inL.length === names.length && names.length === 5, JSON.stringify({ sp, qa, sw, inL: inL.length }));
  }
  await R.hold(400);
  console.log('§TAKE_D_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]));
  console.log('§TAKE_D_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec();
  R.save({ elements, verdicts: V, area, wantA, cutZ, ZW, ZW2, rail: rp.fid, W: rp.W });
  console.log('§TAKE_D_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); await S.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_D crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
