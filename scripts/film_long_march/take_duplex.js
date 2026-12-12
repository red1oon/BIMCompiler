// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART I, take D: the Designer chain on Duplex (storyboard beats 3–12), online, NVIDIA GPU (GL=sw for
// SwiftShader), under `flock /tmp/claude-1000/gpu.lock`, alone. The steps, selectors, waits and checks are W-DESIGNER-CHAIN's
// (bim-ootb modeller/tests/witness_designer_chain.js designerSteps + exportIfc + the fresh-page re-open), done at film tempo in a low 3/4 view:
// the walls clicks land on the work plane (z = 0, designer_wall.js _ground), the wall picks on the south wall's outer face (checked: the pixel's first hit
// IS that wall before the click). Every number the film shows is a § line of THIS run. Read take_D.log after every run; the exit code is not evidence.
//   walls_type: "+ new type…", name "Ext 250", layers "0.1, 0.05, 0.1" typed (keys stamped) · walls: a rectangle, 2 clicks → 4 GEOM_WALL + 1 GEOM_TYPE, ONE gid;
//   off camera: ONE Ctrl+Z removes all 4 walls, Ctrl+Y brings them back (the "one undo" of beat 3b) · door: a model door, Copy into wall, a click on the
//   south wall → INSERT+CUT+LINK, the hole open · floor / roof: Pick walls (+ Enter) → GEOM_SLAB FLOOR area (a−t)(b−t), GEOM_ROOF HIP_ROOF · h=3.2 typed ·
//   layer1=0.15 typed → 4 × 0.30 · Ctrl+Z / Ctrl+Y → 0.25 / 0.30 · Delete the door's wall → "1 door", the toast's Undo → both back · verify · Export ▸ IFC
//   (the menu; the download) → IfcOpenShell reads it (ifc_check.py + the witness's ifc_types.py) → a FRESH page opens it (Open ▸ local file).
// usage: OO=<bim-ootb worktree> node take_duplex.js <out dir>
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(path.join(OUT, 'dl'), { recursive: true });
const initSqlJs = require(path.join(process.env.HOME, 'bim-compiler', 'node_modules', 'sql.js'));
let pass = 0, fail = 0; const assert = (n, ok, x) => { if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + n + (x ? '  ' + x : '')); };
const cost = (step, line, extra) => { const ms = ((line || '').match(/ ms=(\d+)/) || [])[1]; console.log('§TAKE_COST D step=' + step + ' ms=' + (ms != null ? ms : 'n/a') + (extra || '')); };

(async () => {
  const S = await C.serve(OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({});
  const R = await C.rig(br, base, OUT, 'D'), pg = R.pg;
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
  const [gx, gy] = await pg.evaluate(() => { const all = new window.THREE.Box3(); for (const m of window.Bonsai.group().children) if (m.isMesh && !m.userData.anchor) { const b = new window.THREE.Box3().setFromObject(m); if (isFinite(b.min.x)) all.union(b); } return [Math.ceil(all.max.x + 4), Math.floor(all.min.y)]; });
  const door = await pg.evaluate(() => { const ID = window.Bonsai.itemdrag, cls = ID._buildInsertMaps().classByFid; const ops = window.Bonsai.oplog._geomOps();
    const c = ops.find(o => o.op_type === 'GEOM_CUT' && o.parameters && o.parameters.slide && cls[o.parameters.slide.fillingFid] === 'IfcDoor'); return c ? c.parameters.slide.fillingFid : null; });
  const X0 = gx + 1, Y0 = gy + 1, X1 = gx + 9, Y1 = gy + 7, CX = (X0 + X1) / 2, CY = (Y0 + Y1) / 2;
  console.log('§TAKE_D_SETUP bldg=Duplex elements=' + elements + ' open_s=' + ((Date.now() - t0) / 1000).toFixed(1) + ' clear ground ' + gx + ',' + gy + ' rect=' + [X0, Y0, X1, Y1] + ' model door=' + door);
  // ── helpers at film tempo ──
  const blur = () => pg.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
  const typeIn = async (sel, v) => { await pg.click(sel, { clickCount: 3 }); await pg.keyboard.press('Backspace'); if (v !== '') await pg.keyboard.type(String(v)); await blur(); };
  const DW = () => pg.evaluate(() => window.DesignerWall ? { active: window.DesignerWall.active, tool: window.DesignerWall.tool, mode: window.DesignerWall.mode, kind: window.DesignerWall.kind } : null);
  const toolOn = async (tool) => { const s = await DW(); if (!(s && s.active && s.tool === tool)) { const m = R.slog.length; await pg.click('#b-' + tool); await R.waitLine(/§(WALL|SLAB|ROOF) tool on/, m, 60000); } };
  const toolOff = async () => { const s = await DW(); if (s && s.active) { await pg.click('#b-' + s.tool); await R.hold(200); } };
  const setMode = async (m) => { for (let i = 0; i < 6 && (await DW()).mode !== m; i++) { await pg.click('#b-wallmode'); await R.hold(120); } };
  const setKind = async (k) => { for (let i = 0; i < 4 && (await DW()).kind !== k; i++) { await pg.click('#b-slabkind'); await R.hold(120); } };
  const px = (x, y, z) => pg.evaluate((a, b, c) => window.__dc.px(a, b, c), x, y, z || 0);
  // the camera glides (eased) to a pose: the picture direction, never a scene change
  // take 2: a CUT, not a glide — under a camera that moves every 30 ms the page paints part-drawn scenes (§FLASH: 29 % of take 1's paints), so the
  // camera jumps and holds 350 ms while the scene completes (the app's own select flights are left as they are)
  const camGlide = async (p, t) => { await pg.evaluate((q, r) => window.__dc.look(q, r), p, t); await R.hold(350); };
  const camGlideOld = async (p, t, ms) => { const s = await pg.evaluate(() => { const c = window.A.camera.position, g = window.A.controls.target; return [c.x, c.y, c.z, g.x, g.y, g.z]; });
    const n = Math.max(2, Math.round((ms || 800) / 40)); for (let i = 1; i <= n; i++) { const u = i / n, e = u * u * (3 - 2 * u);
      await pg.evaluate((q, r) => window.__dc.look(q, r), [0, 1, 2].map(k => s[k] + (p[k] - s[k]) * e), [0, 1, 2].map(k => s[3 + k] + (t[k] - s[3 + k]) * e)); await R.hold(30); } };
  // select like a user (the app flies the camera to the selection), then wait until the camera is still (the witness's rule)
  const select = async (fid) => { await pg.evaluate(f => window.Bonsai.select(f), fid); await R.hold(300);
    let last = null, still = 0; const t1 = Date.now();
    while (Date.now() - t1 < 45000 && still < 4) { const p = await pg.evaluate(() => { const c = window.A.camera.position; return [c.x, c.y, c.z]; }); if (last && Math.hypot(p[0] - last[0], p[1] - last[1], p[2] - last[2]) < 1e-4 && !(await pg.evaluate(() => !!window.__flyLive))) still++; else still = 0; last = p; await R.hold(120); } };
  // a screen point on a wall's outer (south, −y) face at height z whose FIRST hit is that wall (else null)
  const facePx = async (fid, x, z) => pg.evaluate((f, x, z) => { const b = window.__dc.box(f); if (!b) return null; const p = window.__dc.px(x, b[1] - 0.002, z), cv = window.A.renderer.domElement, r = cv.getBoundingClientRect(), rc = new window.THREE.Raycaster();
    rc.setFromCamera(new window.THREE.Vector2((p[0] - r.left) / r.width * 2 - 1, -((p[1] - r.top) / r.height) * 2 + 1), window.A.camera);
    const h = rc.intersectObjects(window.Bonsai.group().children.filter(o => o.isMesh && o.visible && !o.userData.anchor), false)[0];
    const el = document.elementFromPoint(p[0], p[1]); return { px: p, first: h ? h.object.userData.featureId : null, onCanvas: el === cv }; }, fid, x, z);
  const histN = () => pg.evaluate(() => (document.getElementById('hist-label') || {}).textContent || null);
  const W_CAM = [[CX + 6.5, Y0 - 12.5, 7.5], [CX - 0.5, CY - 0.5, 0.8]];   // the walls view: from the south-east, low
  // the recorder starts on the open model, the Wall tool off
  await pg.evaluate((p, t) => window.__dc.look(p, t), W_CAM[0], W_CAM[1]); await R.hold(400);
  await R.startRec(); await R.hold(600);

  // ═══ beat 1 (teaser, moved from Hospital to Duplex — see §TAKE_H_ZPLANE in take_H.log): the snap to the building's own walls ═══
  // target (selection only, the W-WALL-SNAP rule: its OWN hull): the longest straight Level-1 wall (4 hull corners, base within 0.3 m of z = 0, the work plane)
  // whose outer long face lies on the building's outline (within 0.5 m of the model box); P0 = that face's corner, u along it, n outward
  const SW = await pg.evaluate(() => {
    const ID = window.Bonsai.itemdrag, cls = ID._buildInsertMaps().classByFid, WC = ID.HOST_CLASSES.WALL, T = window.THREE;
    const all = new T.Box3(); window.Bonsai.group().children.forEach(o => { if (o.isMesh && !o.userData.anchor) all.expandByObject(o); });
    const hullOf = (pts) => { const P = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], hi = [];
      for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 1e-12) lo.pop(); lo.push(p); }
      for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 1e-12) hi.pop(); hi.push(p); }
      lo.pop(); hi.pop(); const H = lo.concat(hi);
      for (let g = 0; g < H.length && H.length > 3;) { const a = H[(g + H.length - 1) % H.length], b = H[g], c = H[(g + 1) % H.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L > 0 && Math.abs(cr(a, c, b)) / L < 1e-4) H.splice(g, 1); else g++; }
      return H; };
    const Cc = [(all.min.x + all.max.x) / 2, (all.min.y + all.max.y) / 2]; let best = null;
    for (const m of window.Bonsai.group().children) { if (!m.isMesh || m.userData.featureId == null || WC.indexOf(cls[m.userData.featureId]) < 0) continue;
      const b = new T.Box3().setFromObject(m); if (Math.abs(b.min.z) > 0.3 || b.max.z < 2.4) continue;
      const p = m.geometry.attributes.position, v = new T.Vector3(), pts = []; m.updateMatrixWorld(true); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); pts.push([v.x, v.y]); }
      const h = hullOf(pts); if (h.length !== 4) continue;
      const E = [0, 1, 2, 3].map(i => { const a = h[i], c = h[(i + 1) % 4]; return { a, c, L: Math.hypot(c[0] - a[0], c[1] - a[1]) }; }).sort((p, q) => q.L - p.L);
      const mid = e => [(e.a[0] + e.c[0]) / 2, (e.a[1] + e.c[1]) / 2], d2 = q => (q[0] - Cc[0]) ** 2 + (q[1] - Cc[1]) ** 2;
      const outer = d2(mid(E[0])) >= d2(mid(E[1])) ? E[0] : E[1], om = mid(outer);
      const onOutline = Math.min(Math.abs(om[0] - all.min.x), Math.abs(om[0] - all.max.x), Math.abs(om[1] - all.min.y), Math.abs(om[1] - all.max.y)) < 0.5;
      if (!onOutline || outer.L < 4) continue; if (!best || outer.L > best.L) best = { fid: m.userData.featureId, L: outer.L, outer, inner: outer === E[0] ? E[1] : E[0], z: [b.min.z, b.max.z] }; }
    if (!best) return null;
    const o = best.outer, ux = (o.c[0] - o.a[0]) / o.L, uy = (o.c[1] - o.a[1]) / o.L; let nx = -uy, ny = ux; const mo = [(o.a[0] + o.c[0]) / 2, (o.a[1] + o.c[1]) / 2], mi = [(best.inner.a[0] + best.inner.c[0]) / 2, (best.inner.a[1] + best.inner.c[1]) / 2];
    if ((mo[0] - mi[0]) * nx + (mo[1] - mi[1]) * ny < 0) { nx = -nx; ny = -ny; }
    return { fid: best.fid, L: o.L, P0: o.a, u: [ux, uy], n: [nx, ny], z: best.z };
  });
  console.log('§TAKE_D_SNAP_TARGET ' + JSON.stringify(SW && { fid: SW.fid, L: +SW.L.toFixed(2), P0: SW.P0.map(v => +v.toFixed(3)), u: SW.u.map(v => +v.toFixed(3)), n: SW.n.map(v => +v.toFixed(3)), z: SW.z.map(v => +v.toFixed(3)) }));
  if (SW) {
    const P0 = SW.P0, u = SW.u, n = SW.n, LEN = Math.min(5, SW.L * 0.6);
    const s1 = [P0[0] + (n[0] - u[0]) * 0.15 / Math.SQRT2, P0[1] + (n[1] - u[1]) * 0.15 / Math.SQRT2], s2 = [P0[0] + u[0] * LEN + n[0] * 0.15, P0[1] + u[1] * LEN + n[1] * 0.15], far = [P0[0] + n[0] * 3 - u[0] * 2, P0[1] + n[1] * 3 - u[1] * 2];
    const mid = [P0[0] + u[0] * LEN * 0.5, P0[1] + u[1] * LEN * 0.5];
    await pg.evaluate((p, t) => window.__dc.look(p, t), [mid[0] + n[0] * 9 - u[0] * 7, mid[1] + n[1] * 9 - u[1] * 7, 4.2], [mid[0] - n[0] * 1, mid[1] - n[1] * 1, 1.3]);
    await toolOn('wall'); await setMode('line'); await typeIn('#dim-wall-t', '0.2'); await typeIn('#dim-wall-h', '3'); await R.hold(300);
    await pg.mouse.move(...(await px(far[0], far[1]))); R.cur = await px(far[0], far[1]); await R.hold(400);
    const g0 = await pg.evaluate(() => window.Bonsai.oplog._geomOps().length), ms0 = R.slog.length;
    await R.mark('snap_hover_start'); await R.hold(300);
    await R.glide(...(await px(s1[0], s1[1])), 1000); await R.hold(300);
    const shown = await pg.evaluate(() => !!window.__snapMarkerShown); await R.mark('snap_marker', { shown });
    await R.press(); await R.glide(...(await px(s2[0], s2[1])), 1200); await R.hold(200); await R.press();
    const sl = await R.waitLine(/^§WALL commit |^§WALL-REFUSE /, ms0, 30000); if (sl && / commit /.test(sl)) await R.settle(ms0, 60000);
    await R.mark('snap_committed', { line: (sl || '').slice(0, 200) });
    await R.glide(...(await px(s2[0] + n[0] * 2.5, s2[1] + n[1] * 2.5)), 450); await R.hold(1200); await R.mark('snap_wall_risen');
    const sn = R.slog.slice(ms0).filter(x => /^§WALL-SNAP kind=/.test(x)); sn.forEach(x => console.log('§TAKE_D_SNAP_LINE ' + x));
    const nw = await pg.evaluate(n => { const o = window.Bonsai.oplog._geomOps().slice(n).find(q => q.op_type === 'GEOM_WALL'); return o ? { id: o.id, a: o.parameters.axis.line[0], b: o.parameters.axis.line[1], box: window.__dc.box(o.id) } : null; }, g0);
    if (nw) await pg.evaluate(id => { window.__nwid = id; }, nw.id);
    const chk = nw ? await pg.evaluate((fid, a, b, n) => {   // the start = a vertex of a wall mesh; the end on the face: a vertical ray 1 mm inside hits the target, 1 mm outside misses
      const T = window.THREE, ID = window.Bonsai.itemdrag, cls = ID._buildInsertMaps().classByFid, WC = ID.HOST_CLASSES.WALL; let best = Infinity;
      for (const m of window.Bonsai.group().children) { if (!m.isMesh || m.userData.featureId == null || WC.indexOf(cls[m.userData.featureId]) < 0 || m.userData.featureId === window.__nwid) continue; const p = m.geometry.attributes.position, v = new T.Vector3(); m.updateMatrixWorld(true); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); best = Math.min(best, Math.hypot(v.x - a[0], v.y - a[1])); } }
      const tm = window.__dc.mesh(fid), ray = (x, y) => new T.Raycaster(new T.Vector3(x, y, 200), new T.Vector3(0, 0, -1), 0, 400).intersectObject(tm, false).length > 0;
      return { d: best, inside: ray(b[0] - n[0] * 0.001, b[1] - n[1] * 0.001), outside: ray(b[0] + n[0] * 0.001, b[1] + n[1] * 0.001) }; }, SW.fid, nw.a, nw.b, n) : null;
    console.log('§TAKE_D_SNAP ' + (sl || '(no line)').slice(0, 170) + ' start=' + (nw && nw.a.map(v => v.toFixed(6))) + ' end=' + (nw && nw.b.map(v => v.toFixed(6))) + ' z=' + JSON.stringify(nw && [nw.box[2], nw.box[5]].map(v => +v.toFixed(3))) + ' ' + JSON.stringify(chk) + ' marker=' + shown);
    assert('D SNAP (beat 1) marker shown 0.15 m off the corner; the drawn wall starts ON a wall-mesh vertex (≤1e-6 m, kind=corner) and ends ON the outer face (1 mm in hits, out misses, kind=edge)',
      shown && chk && chk.d <= 1e-6 && chk.inside === true && chk.outside === false && /kind=corner/.test(sn[0] || '') && /kind=edge/.test(sn[1] || ''), JSON.stringify(chk));
    cost('snap', sl);
    // off camera: the teaser's wall is taken back (one undo), so the chain below runs on the witness's model
    { const a = await pg.evaluate(() => window.__dc.active()), mm = R.slog.length; await toolOff(); await blur(); await pg.keyboard.down('Control'); await pg.keyboard.press('KeyZ'); await pg.keyboard.up('Control');
      const t1 = Date.now(); while (Date.now() - t1 < 30000 && await pg.evaluate(() => window.__dc.active()) === a) await R.hold(120); await R.settle(mm);
      console.log('§TAKE_D_SNAP_UNDONE active rows ' + a + '→' + await pg.evaluate(() => window.__dc.active()) + ' wall on screen=' + (nw ? !!(await pg.evaluate(f => !!window.__dc.mesh(f), nw.id)) : null)); }
    await pg.evaluate((p, t) => window.__dc.look(p, t), W_CAM[0], W_CAM[1]); await R.hold(400);
  } else assert('D SNAP (beat 1) a straight exterior Level-1 wall to snap to', false, 'none found');

  // ═══ beat 3a: a wall type typed in place ═══
  await toolOn('wall'); await setMode('rect'); await typeIn('#dim-wall-h', '3');
  await pg.waitForFunction(() => { const e = document.getElementById('dim-wall-type'); return e && Array.from(e.options).some(o => o.value === 'new'); }, { timeout: 60000 }).catch(() => { });
  await R.hold(300); await R.mark('walls_type_start');
  await R.hold(150); await pg.select('#dim-wall-type', 'new'); await R.hold(300);
  await pg.click('#dim-wall-tname'); await R.type('Ext 250', 18); await R.hold(100);
  await pg.click('#dim-wall-layers'); await R.type('0.1, 0.05, 0.1', 20); await R.hold(80); await R.enter(); await blur();
  await R.mark('walls_type_typed', { inset: await pg.evaluate(() => window.__dc.rect('#dim-wall-tname')), inset2: await pg.evaluate(() => window.__dc.rect('#dim-wall-layers')) });
  await R.hold(3400); await R.mark('walls_type_done');
  // ═══ beat 3b: the rectangle — 4 walls, one gesture ═══
  const h0 = await histN(); let n0 = await pg.evaluate(() => window.__dc.len()), m = R.slog.length;
  await R.mark('walls_rect_start'); await R.hold(250);
  await R.glide(...(await px(X0, Y0)), 650); await R.press();
  await R.glide(...(await px(X1, Y1)), 900); await R.press();
  const wl = await R.waitLine(/^§WALL commit |^§WALL-REFUSE /, m, 30000); if (wl && / commit /.test(wl)) await R.settle(m);
  await R.glide(...(await px(X1 + 3, Y0 - 3)), 400); await R.hold(1200); await R.mark('walls_done', { hist: [h0, await histN()] });
  await pg.select('#dim-wall-type', ''); await toolOff();
  let rows = await pg.evaluate(n => window.__dc.rows(n), n0);
  const walls = rows.filter(r => r.op_type === 'GEOM_WALL'), ty = rows.find(r => r.op_type === 'GEOM_TYPE');
  console.log('§DP-WALLS D ' + (wl || '(no line)').slice(0, 170) + ' rows=' + JSON.stringify(rows.map(r => r.op_type)) + ' gids=' + new Set(rows.map(r => r.gid)).size + ' type=' + JSON.stringify(ty && { name: ty.p.name, layers: ty.p.layers }).slice(0, 160) + ' hist ' + h0 + '→' + await histN());
  assert('D WALLS a new type + a closed rectangle = 4 GEOM_WALL + 1 GEOM_TYPE in ONE gesture (F1, F6)', walls.length === 4 && !!ty && new Set(rows.map(r => r.gid)).size === 1, rows.length + ' rows');
  cost('walls', wl);
  if (walls.length !== 4 || !ty) { console.log('§TAKE_D FATAL the walls did not commit'); process.exit(1); }
  const south = walls.find(w => w.p.axis.line.every(q => Math.abs(q[1] - Y0) < 0.5)) || walls[0];
  // off camera: ONE undo takes the whole gesture back (beat 3b "one undo"), one redo brings it back
  { const meshes = () => pg.evaluate(ids => ids.filter(f => !!window.__dc.mesh(f)).length, walls.map(w => w.id));
    const k = async (key) => { await blur(); const a = await pg.evaluate(() => window.__dc.active()), mm = R.slog.length; await pg.keyboard.down('Control'); await pg.keyboard.press(key); await pg.keyboard.up('Control');
      const t1 = Date.now(); while (Date.now() - t1 < 30000 && await pg.evaluate(() => window.__dc.active()) === a) await R.hold(150); await R.settle(mm); };
    const before = await meshes(); await k('KeyZ'); const afterU = await meshes(); await k('KeyY'); const afterR = await meshes();
    console.log('§TAKE_WALLS_UNDO walls on screen ' + before + ' → Ctrl+Z ' + afterU + ' → Ctrl+Y ' + afterR);
    assert('D WALLS ONE Ctrl+Z takes all 4 walls back, Ctrl+Y returns them (beat 3b "one undo")', before === 4 && afterU === 0 && afterR === 4, before + '→' + afterU + '→' + afterR); }

  // ═══ beat 5 (shot before floor/roof, as the witness's order): a model door copied into the south wall ═══
  let hole = null, R_door = null;
  await R.mark('door_start'); await R.hold(200);
  await select(door); await R.hold(200);
  await R.glide(...(await pg.evaluate(() => { const r = document.getElementById('b-insopen').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })), 400);
  await pg.click('#b-insopen'); await R.hold(200);
  await camGlide(W_CAM[0], W_CAM[1], 650); await R.hold(100);
  let fp = await facePx(south.id, CX, 1.0);
  console.log('§TAKE_D_DOORPX ' + JSON.stringify(fp));
  n0 = await pg.evaluate(() => window.__dc.len()); m = R.slog.length;
  await R.glide(fp.px[0], fp.px[1], 550); await R.press();
  const il = await R.waitLine(/§INSOPEN commit |§INSOPEN REFUSED/, m, 30000); if (il && /commit/.test(il)) await R.settle(m);
  await pg.keyboard.press('Escape'); await R.hold(200);
  await R.glide(...(await px(X1 + 3, Y0 - 3)), 400); await R.hold(700); await R.mark('door_done');
  rows = await pg.evaluate(n => window.__dc.rows(n), n0);
  { const cut = rows.find(r => r.op_type === 'GEOM_CUT'); if (cut) { const v = cut.p.void; hole = [(v.c1[0] + v.c2[0]) / 2, (v.c1[1] + v.c2[1]) / 2, (v.c1[2] + v.c2[2]) / 2]; R_door = (rows.find(r => r.op_type === 'GEOM_INSERT') || {}).id; } }
  const open0 = hole ? await pg.evaluate((f, h) => window.__dc.solidAt(f, h[0], h[1], h[2]), south.id, hole) : null;
  console.log('§DP-DOOR D source=' + door + ' ' + (il || '(no line)').slice(0, 170) + ' rows=' + JSON.stringify(rows.map(r => r.op_type)) + ' hole=' + JSON.stringify(hole && hole.map(v => +v.toFixed(3))) + ' holeSolid=' + open0);
  assert('D DOOR a model door copied into the south wall = INSERT + CUT + LINK in one gesture; a ray through the hole misses the wall', JSON.stringify(rows.map(r => r.op_type).sort()) === JSON.stringify(['GEOM_CUT', 'GEOM_INSERT', 'GEOM_LINK']) && new Set(rows.map(r => r.gid)).size === 1 && open0 === false, 'rows=' + rows.length + ' holeSolid=' + open0);
  cost('door', il);
  const holeOpen = async () => hole ? pg.evaluate((f, h) => !window.__dc.solidAt(f, h[0], h[1], h[2]), south.id, hole) : null;

  // ═══ beat 4: floor + roof by Pick walls ═══
  await toolOn('slab'); await setKind('floor'); await setMode('pick'); await typeIn('#dim-slab-t', '0.2'); await R.hold(300);
  await R.mark('floor_start'); await R.hold(250);
  fp = await facePx(south.id, CX - 2, 1.4); console.log('§TAKE_D_FLOORPX ' + JSON.stringify(fp));
  n0 = await pg.evaluate(() => window.__dc.len()); m = R.slog.length;
  await R.glide(fp.px[0], fp.px[1], 600); await R.press();
  const fl = await R.waitLine(/^§SLAB commit |§SLAB-REFUSE/, m, 30000); if (fl && / commit /.test(fl)) await R.settle(m);
  await R.hold(700); await R.mark('floor_done');
  await toolOff();
  rows = await pg.evaluate(n => window.__dc.rows(n), n0);
  const ax = walls.flatMap(w => w.p.axis.line), A = Math.max(...ax.map(q => q[0])) - Math.min(...ax.map(q => q[0])), B = Math.max(...ax.map(q => q[1])) - Math.min(...ax.map(q => q[1]));
  const fr = rows.find(r => r.op_type === 'GEOM_SLAB'), want = (A - 0.25) * (B - 0.25), fa = fr ? await pg.evaluate(p => window.__dc.area(p), fr.p.boundary.points) : null;
  console.log('§DP-FLOOR D ' + (fl || '(no line)').slice(0, 160) + ' area=' + fa + ' want (a−t)(b−t)=' + want);
  assert('D FLOOR Pick walls on the typed walls = 1 GEOM_SLAB FLOOR, area (a−0.25)(b−0.25) (≤1e-9) (F3)', !!fr && rows.length === 1 && fr.p.ifc_class === 'IfcSlab' && fr.p.kind === 'floor' && Math.abs(fa - want) <= 1e-9, 'area=' + fa);
  cost('floor', fl);
  await toolOn('roof'); await setMode('pick'); await typeIn('#dim-roof-t', '0.2'); await typeIn('#dim-roof-pitch', '30'); await typeIn('#dim-roof-oh', '0.3'); await typeIn('#dim-roof-z', '3'); await R.hold(300);
  await R.mark('roof_start'); await R.hold(200);
  fp = await facePx(south.id, CX - 2, 1.4);
  n0 = await pg.evaluate(() => window.__dc.len()); m = R.slog.length;
  await R.glide(fp.px[0], fp.px[1] - 6, 350); await R.press();
  await R.waitLine(/§ROOF outline |§ROOF-REFUSE/, m, 30000); await R.hold(500); await blur(); await pg.keyboard.press('Enter');
  const rl = await R.waitLine(/^§ROOF commit |§ROOF-REFUSE/, m, 30000); if (rl && / commit /.test(rl)) await R.settle(m);
  await R.glide(...(await px(X1 + 3, Y0 - 3)), 400); await R.hold(1300); await R.mark('roof_done');
  await toolOff();
  rows = await pg.evaluate(n => window.__dc.rows(n), n0);
  const rr = rows.find(r => r.op_type === 'GEOM_ROOF');
  console.log('§DP-ROOF D ' + (rl || '(no line)').slice(0, 170));
  assert('D ROOF Pick walls + Enter = 1 GEOM_ROOF HIP_ROOF (F4)', !!rr && rows.length === 1 && rr.p.predefined_type === 'HIP_ROOF', (rl || '').slice(0, 90));
  cost('roof', rl);

  // ═══ beat 7: h=3.2 on the door's wall ═══
  await R.mark('param_start'); await R.hold(200);
  await select(south.id); await R.hold(100);
  n0 = await pg.evaluate(() => window.__dc.len()); m = R.slog.length;
  await pg.evaluate(() => { const e = document.getElementById('dim-param'); if (e) e.value = ''; }); await pg.click('#dim-param'); await R.hold(100);
  await R.type('h=3.2', 18); await R.hold(80); await R.enter();
  const pl = await R.waitLine(/^§PARAM commit |^§PARAM-REFUSE /, m, 60000); if (pl && /commit/.test(pl)) await R.settle(m); await blur();
  await R.mark('param_typed', { inset: await pg.evaluate(() => window.__dc.rect('#dim-param')) });
  await R.hold(3200); await R.mark('param_done');
  rows = await pg.evaluate(n => window.__dc.rows(n), n0);
  const top = await pg.evaluate(f => { const b = window.__dc.box(f); return b ? b[5] : null; }, south.id), ho1 = await holeOpen();
  console.log('§DP-PARAM D ' + (pl || '(no line)').slice(0, 150) + ' top=' + top + ' holeOpen=' + ho1);
  assert('D PARAM h=3.2 on the door\'s wall = 1 GEOM_PARAM, its top 3.2 (≤1e-5), the hole still open (F5)', rows.length === 1 && rows[0].op_type === 'GEOM_PARAM' && Math.abs(top - 3.2) <= 1e-5 && ho1 === true, 'top=' + top + ' hole=' + ho1);
  cost('param', pl);

  // ═══ beat 8: layer1=0.15 on the type → all 4 walls ═══
  const th = async () => pg.evaluate(ids => ids.map(f => window.__dc.thin(f)), walls.map(w => w.id));
  const tBefore = await th();
  await R.mark('type_start'); await R.hold(150);
  await select(walls[1].id); await R.hold(200);
  await camGlide([CX + 4.5, Y0 - 7.5, 10.5], [CX, CY, 0.5], 700); await R.hold(150);
  const h1 = await histN(); n0 = await pg.evaluate(() => window.__dc.len()); m = R.slog.length;
  await pg.evaluate(() => { const e = document.getElementById('dim-type'); if (e) e.value = ''; }); await R.mark('type_field'); await pg.click('#dim-type'); await R.hold(80);
  await R.type('layer1=0.15', 25); await R.hold(60); await R.enter();
  const tl = await R.waitLine(/^§TYPE-EDIT |^§TYPE-REFUSE /, m, 60000); if (tl && /^§TYPE-EDIT /.test(tl)) await R.settle(m); await blur(); await pg.keyboard.press('Escape');
  await R.mark('type_typed', { inset: await pg.evaluate(() => window.__dc.rect('#dim-type')), hist: await pg.evaluate(() => window.__dc.rect('#hist-label')) });
  await R.hold(4800); const h2 = await histN(); await R.mark('type_done', { hist: [h1, h2] });
  rows = await pg.evaluate(n => window.__dc.rows(n), n0);
  const t1 = await th(), ho2 = await holeOpen();
  console.log('§DP-TYPE D ' + (tl || '(no line)').slice(0, 150) + ' thickness ' + JSON.stringify(tBefore.map(v => v && +v.toFixed(6))) + ' → ' + JSON.stringify(t1.map(v => v && +v.toFixed(6))) + ' holeOpen=' + ho2 + ' hist ' + h1 + '→' + h2);
  assert('D TYPE layer1=0.15 = 1 GEOM_TYPE_OVERRIDE and all 4 walls 0.30 thick (≤1e-5), the hole still open (F6)', rows.length === 1 && rows[0].op_type === 'GEOM_TYPE_OVERRIDE' && t1.every(v => Math.abs(v - 0.30) <= 1e-5) && ho2 === true, JSON.stringify(t1));
  cost('type', tl);

  // ═══ beat 9: Ctrl+Z / Ctrl+Y (key sounds) ═══
  const key = async (k) => { await blur(); const a = await pg.evaluate(() => window.__dc.active()), mm = R.slog.length; await R.chord(k); const t2 = Date.now(); while (Date.now() - t2 < 30000 && await pg.evaluate(() => window.__dc.active()) === a) await R.hold(100); await R.settle(mm); };
  await R.mark('undo_start'); await R.hold(300);
  await key('KeyZ'); const t2 = await th(); await R.mark('undo_done', { thick: t2 }); await R.hold(2300);
  await key('KeyY'); const t3 = await th(); await R.hold(900); await R.mark('redo_done', { thick: t3 });
  console.log('§DP-UNDO D undo ' + JSON.stringify(t2.map(v => v && +v.toFixed(6))) + ' redo ' + JSON.stringify(t3.map(v => v && +v.toFixed(6))));
  assert('D UNDO Ctrl+Z → the 4 walls back to 0.25; Ctrl+Y → 0.30 (≤1e-5) (F6 "one undo")', t2.every(v => Math.abs(v - 0.25) <= 1e-5) && t3.every(v => Math.abs(v - 0.30) <= 1e-5), JSON.stringify([t2, t3]));

  // ═══ beat 10: delete the door's wall; the toast's Undo brings both back ═══
  await R.mark('delete_start'); await R.hold(150);
  await select(south.id); await R.hold(100); await R.mark('delete_sel');
  await camGlide(W_CAM[0], W_CAM[1], 400);
  const a0 = await pg.evaluate(() => window.__dc.active()); m = R.slog.length;
  await R.glide(...(await pg.evaluate(() => { const r = document.getElementById('b-del').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })), 450);
  await pg.click('#b-del'); await R.settle(m, 60000); await R.hold(200);
  const toast = await pg.evaluate(() => { const e = document.querySelector('#toast-stack .toast'); return e ? e.textContent.trim() : null; });
  const gone = await pg.evaluate((w, d) => !window.__dc.mesh(w) && !window.__dc.mesh(d), south.id, R_door);
  await R.mark('delete_done', { toast, toastRect: await pg.evaluate(() => { const e = document.querySelector('#toast-stack .toast'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; }) });
  await R.hold(1500);
  const ub = await pg.evaluate(() => { const e = document.querySelector('#toast-stack .toast'); if (!e) return null; const b = Array.from(e.querySelectorAll('button,a,span,[role=button]')).find(x => /^\s*Undo\s*$/.test(x.textContent)); if (!b) return null; const r = b.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  m = R.slog.length;
  if (ub) { await R.glide(ub[0], ub[1], 500); await R.press(); } else { console.log('§TAKE_D no Undo on the toast — Ctrl+Z'); await key('KeyZ'); }
  { const t3_ = Date.now(); while (Date.now() - t3_ < 30000 && await pg.evaluate(() => window.__dc.active()) !== a0) await R.hold(120); await R.settle(m, 30000); }
  const back = await pg.evaluate((w, d) => !!window.__dc.mesh(w) && !!window.__dc.mesh(d), south.id, R_door), a1 = await pg.evaluate(() => window.__dc.active());
  await R.hold(900); await R.mark('delete_undone');
  console.log('§DP-DELETE D toast=' + JSON.stringify(toast) + ' wallAndDoorGone=' + gone + ' undoBack=' + back + ' activeRows ' + a0 + '→' + a1 + ' undoVia=' + (ub ? 'toast' : 'Ctrl+Z'));
  assert('D DELETE the door\'s wall: wall + door gone, the note names "1 door"; one undo brings both back', gone && /1 door/.test(toast || '') && back && a1 === a0, 'toast=' + JSON.stringify(toast));

  // §DP-SIGNED
  const v = await pg.evaluate(async () => { const r = await window.Bonsai.oplog.verify(); return { ok: !!(r && (r.ok === true || r === true)), r: JSON.stringify(r).slice(0, 160), len: window.Bonsai.oplog._allGeom().length }; });
  console.log('§DP-SIGNED D verify=' + v.r + ' rows=' + v.len);
  assert('D SIGNED the whole op-log verifies after the chain (F10)', v.ok, v.r);

  // ═══ beat 12: Export ▸ IFC (the menu, a real download), IfcOpenShell reads it, a FRESH page opens it ═══
  const dl = path.join(OUT, 'dl'); for (const f of fs.readdirSync(dl)) fs.unlinkSync(path.join(dl, f));
  await (await pg.target().createCDPSession()).send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dl }).catch(async () => { await (await pg.target().createCDPSession()).send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: dl }); });
  await pg.keyboard.press('Escape'); await R.hold(200);
  await camGlide([CX + 7, Y0 - 11, 8], [CX, CY, 1.2], 500);
  await R.mark('export_start'); await R.hold(100);
  await R.glide(...(await pg.evaluate(() => { const r = document.getElementById('b-export').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })), 400);
  await pg.click('#b-export'); await R.hold(350);
  await R.glide(...(await pg.evaluate(() => { const r = document.querySelector('#m-export-panel .me-row[data-key="ifc"]').getBoundingClientRect(); return [r.x + 60, r.y + r.height / 2]; })), 400);
  m = R.slog.length; const te = Date.now();
  await pg.click('#m-export-panel .me-row[data-key="ifc"]');
  let ifcf = null; { const t4 = Date.now(); while (Date.now() - t4 < 120000) { const fs_ = fs.readdirSync(dl).filter(f => /\.ifc$/.test(f)); if (fs_.length) { ifcf = path.join(dl, fs_[0]); break; } await R.hold(150); } }
  await R.hold(500); const stat = await pg.evaluate(() => (document.getElementById('stat') || {}).textContent);
  await R.mark('export_done', { file: ifcf && path.basename(ifcf), bytes: ifcf && fs.statSync(ifcf).size, stat, statRect: await pg.evaluate(() => window.__dc.rect('#stat')) });
  console.log('§TAKE_D_EXPORT file=' + ifcf + ' bytes=' + (ifcf && fs.statSync(ifcf).size) + ' wall_s=' + ((Date.now() - te) / 1000).toFixed(2) + ' stat=' + JSON.stringify(stat));
  const R2 = { floor: fr && fr.id, roof: rr && rr.id };
  if (!ifcf) assert('D EXPORT the menu wrote an .ifc', false);
  else {
    const PY = require(path.join(OO, 'modeller', 'tests', 'pyenv.js'));
    const a = cp.spawnSync(PY, [path.join(__dirname, 'ifc_check.py'), ifcf, String(R2.floor), String(R2.roof)], { encoding: 'utf8' }); const al = (a.stdout || '').trim().split('\n').pop(); console.log(al || ('§TAKE_IFCOS error ' + (a.stderr || '').slice(0, 300)));
    const b = cp.spawnSync(PY, [path.join(OO, 'modeller', 'tests', 'ifc_types.py'), ifcf], { encoding: 'utf8' }); let j = null; try { j = JSON.parse((b.stdout || '').trim().split('\n').pop()); } catch (e) { j = { error: (b.stderr || '').slice(0, 200) }; }
    let J = null; try { J = JSON.parse(al.replace(/^§TAKE_IFCOS /, '')); } catch (e) { }
    const T = J && J.wallTypes.find(x => x.name === 'Ext 250');
    console.log('§DP-EXPORT D ifc_types.py statementsOurs=' + (j && j.statementsOurs) + ' type=' + JSON.stringify(j && j.wallTypes && j.wallTypes.find(x => x.name === 'Ext 250')).slice(0, 300));
    assert('D EXPORT IfcOpenShell reads IfcWallType "Ext 250" with its 4 walls, layers [0.15, 0.05, 0.1]; IfcSlab FLOOR "Floor ' + R2.floor + '"; IfcRoof HIP_ROOF "Roof ' + R2.roof + '"; 0 schema statements on what we wrote (F3, F11)',
      !!T && T.walls.length === 4 && JSON.stringify(T.layers) === JSON.stringify([0.15, 0.05, 0.1]) && J.floor.length === 1 && J.floor[0][1] === 'FLOOR' && J.roof.length === 1 && J.roof[0][1] === 'HIP_ROOF' && j && j.statementsOurs === 0, JSON.stringify(T) + ' ' + JSON.stringify(J && [J.floor, J.roof]));
    // a FRESH page (its own recorder) opens the file: real Open ▸ local file
    const Q = await C.rig(br, base, OUT, 'D2'), p2 = Q.pg;
    await p2.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 60000 }); await p2.waitForFunction('window.__sceneReady===true && !!window.Bonsai', { timeout: 60000 }).catch(() => { });
    await C.installHelpers(p2); await Q.startRec(); await Q.hold(300);
    await Q.mark('reopen_start');
    await p2.click('#b-open'); await p2.waitForSelector('#m-open-panel .mo-row[data-key="__local"]', { visible: true, timeout: 20000 }); await Q.hold(500);
    const [fc] = await Promise.all([p2.waitForFileChooser({ timeout: 20000 }), p2.click('#m-open-panel .mo-row[data-key="__local"]')]); await fc.accept([ifcf]);
    await Q.mark('reopen_chosen');
    await p2.waitForFunction('!!window.__dwBuf', { timeout: 300000, polling: 300 }).catch(() => { });
    { let last = -1, same = 0; const t5 = Date.now(); while (Date.now() - t5 < 120000) { const n = await p2.evaluate(() => window.Bonsai.group().children.filter(o => o.isMesh).length); if (n > 50 && n === last) { if (++same >= 3) break; } else same = 0; last = n; await Q.hold(500); } }
    // the picture: the drawn house (its four walls, floor, roof) from the same 3/4 view as the take
    await p2.evaluate((p, t) => window.__dc.look(p, t), [CX + 7, Y0 - 11, 8], [CX, CY, 1.2]); await Q.hold(300);
    await Q.mark('reopen_shown');
    await Q.glide(1500, 700, 300);
    for (let k = 0; k <= 30; k++) { await p2.evaluate((k) => { const a = -0.25 + k / 30 * 0.4; window.__dc.look([window.__cx + 13 * Math.sin(a), window.__cy - 13 * Math.cos(a), 8], [window.__cx, window.__cy, 1.2]); }, k).catch(() => { }); if (k === 0) await p2.evaluate((x, y) => { window.__cx = x; window.__cy = y; }, CX, CY); await Q.hold(45); }
    await Q.hold(400); await Q.mark('reopen_done');
    const dbb = await p2.evaluate(() => window.__dwBuf ? btoa(Array.from(new Uint8Array(window.__dwBuf), c => String.fromCharCode(c)).join('')) : null);
    if (!dbb) assert('D RE-OPEN the fresh page opened the file', false);
    else { const SQL = await initSqlJs(), db = new SQL.Database(Buffer.from(dbb, 'base64'));
      const q = s => { try { const r = db.exec(s); return r.length ? r[0].values : []; } catch (e) { return []; } };
      const names = new Map(q('SELECT m.element_name, m.ifc_class FROM elements_meta m').map(r => [r[0], r[1]])); db.close();
      const got = { walls: walls.filter(w => /^IfcWall/.test(names.get('Wall ' + w.id) || '')).length, floor: names.get('Floor ' + R2.floor) || null, roof: names.get('Roof ' + R2.roof) || null };
      console.log('§DP-EXPORT D re-opened ' + JSON.stringify(got));
      assert('D RE-OPEN a fresh page (real Open ▸ local file) gets the 4 drawn walls (IfcWall), the floor (IfcSlab) and the roof (IfcRoof) back (F11)', got.walls === 4 && got.floor === 'IfcSlab' && got.roof === 'IfcRoof', JSON.stringify(got)); }
    await Q.stopRec(); Q.save({});
    console.log('§TAKE_D2_ERRORS page=' + Q.errs.length + ' ' + Q.errs.slice(0, 3).join(' | '));
  }
  console.log('§TAKE_D_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]));
  console.log('§TAKE_D_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec(); R.save({ elements });
  console.log('§TAKE_D_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); await S.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_D crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
