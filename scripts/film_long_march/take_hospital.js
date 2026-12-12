// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART I, take H: the teaser on Hospital (storyboard beats 1 and 1b). NVIDIA GPU, run under
// `flock /tmp/claude-1000/gpu.lock`, alone. Read take_H.log after every run; the exit code is not evidence.
// Beat 1 (W-WALL-SNAP's method, bim-ootb modeller/tests/witness_wall_snap.js): the Wall tool, line mode; the cursor glides to 0.15 m off a corner of the
//   longest straight DIAGONAL wall (the witness's own target pick: its OWN hull, never the code under test) — the snap marker shows; click; the cursor glides
//   to 0.15 m outside that wall's outer face 8 m along it; click → the wall commits. Checked here, on this take: the start is a wall-mesh vertex (≤1e-6 m),
//   the end lies on the face (a vertical ray 1 mm inside hits that wall, 1 mm outside misses), the marker was shown, the two §WALL-SNAP lines say corner / edge.
// Beat 1b (W-LINK-RIDE's method): a host wall carrying doors/windows (window.SdgCascade.ridersFor), Move, three arrow nudges of 0.5 m: each nudge writes ONE
//   GEOM_MOVE row with ride=derived and the app logs §LINK-RIDE fold derivedRows= rides=; every rider's box moves by the host's step (≤1e-6 m). Not logged = cut.
// usage: OO=<bim-ootb worktree> [MODE=pre|take] node take_hospital.js <out dir>   (MODE=pre = the pre-take run: no recorder, the checks only)
'use strict';
const path = require('path'), fs = require('fs');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]), MODE = process.env.MODE || 'take', T6 = 1e-6;
fs.mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0; const assert = (n, ok, x) => { if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + n + (x ? '  ' + x : '')); };

(async () => {
  const S = await C.serve(OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({});
  const R = await C.rig(br, base, OUT, 'H'), pg = R.pg;
  console.log('§TAKE_MACHINE ' + JSON.stringify(C.machine()) + ' chrome=' + await br.version());
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 });
  await pg.waitForFunction('window.__sceneReady===true && !!window.Bonsai', { timeout: 180000 });
  const t0 = Date.now();
  await pg.click('#b-open'); await C.sleep(300); await pg.click('#m-open-panel .mo-row[data-key="Hospital"]');
  await pg.waitForFunction(() => !!window.__dwBuf, { timeout: 120000 }).catch(() => { });
  { let last = -1, same = 0; while (Date.now() - t0 < 240000) { const n = await pg.evaluate(() => window.Bonsai.group().children.filter(o => o.isMesh).length); if (n > 1000 && n === last) { if (++same >= 4) break; } else same = 0; last = n; await C.sleep(1500); } }
  await R.settle(0, 180000);
  await C.installHelpers(pg);
  const elements = await pg.evaluate(() => window.__dc.elements());
  const heap = await pg.evaluate(() => performance.memory ? Math.round(performance.memory.usedJSHeapSize / 2 ** 20) : null);
  console.log('§TAKE_H_OPEN elements=' + elements + ' open_s=' + ((Date.now() - t0) / 1000).toFixed(1) + ' heapMB=' + heap);
  // ── the witness's target pick (witness_wall_snap.js pick(): its OWN monotone-chain hull, selection only) ──
  await pg.evaluate(() => {
    window.__ws = {
      walls() { const ID = window.Bonsai.itemdrag, cls = ID._buildInsertMaps().classByFid, W = ID.HOST_CLASSES.WALL; return window.Bonsai.group().children.filter(o => o.isMesh && o.userData.featureId != null && W.indexOf(cls[o.userData.featureId]) >= 0); },
      xy(m) { const p = m.geometry.attributes.position, v = new window.THREE.Vector3(), out = []; m.updateMatrixWorld(true); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); out.push([v.x, v.y]); } return out; },
      nearestVertex(x, y) { let best = Infinity, fid = null; for (const m of this.walls()) for (const q of this.xy(m)) { const d = Math.hypot(q[0] - x, q[1] - y); if (d < best) { best = d; fid = m.userData.featureId; } } return { d: best, fid }; },
      hullOf(pts) { const P = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], hi = [];
        for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 1e-12) lo.pop(); lo.push(p); }
        for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (hi.length >= 2 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 1e-12) hi.pop(); hi.push(p); }
        lo.pop(); hi.pop(); const H = lo.concat(hi);
        for (let g = 0; g < H.length && H.length > 3;) { const a = H[(g + H.length - 1) % H.length], b = H[g], c = H[(g + 1) % H.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L > 0 && Math.abs(cr(a, c, b)) / L < 1e-4) H.splice(g, 1); else g++; }
        return H; },
      // the longest DIAGONAL straight wall (4 hull corners); its OUTER long face (the long hull edge farther from the building's centre) = P0 → P1
      pick() {
        const all = new window.THREE.Box3(); window.Bonsai.group().children.forEach(o => { if (o.isMesh) all.expandByObject(o); });
        const Cc = [(all.min.x + all.max.x) / 2, (all.min.y + all.max.y) / 2]; let best = null;
        for (const m of this.walls()) { const b = new window.THREE.Box3().setFromObject(m); if (b.max.x - b.min.x < 2 || b.max.y - b.min.y < 2) continue;
          const h = this.hullOf(this.xy(m)); if (h.length !== 4) continue;
          const E = [0, 1, 2, 3].map(i => { const a = h[i], c = h[(i + 1) % 4]; return { a, c, L: Math.hypot(c[0] - a[0], c[1] - a[1]) }; }).sort((p, q) => q.L - p.L);
          if (!best || E[0].L > best.L) best = { m, h, L: E[0].L, long: E.slice(0, 2), z: [b.min.z, b.max.z] }; }
        if (!best) return null;
        const mid = e => [(e.a[0] + e.c[0]) / 2, (e.a[1] + e.c[1]) / 2], d2 = p => (p[0] - Cc[0]) ** 2 + (p[1] - Cc[1]) ** 2;
        const outer = d2(mid(best.long[0])) >= d2(mid(best.long[1])) ? best.long[0] : best.long[1], inner = outer === best.long[0] ? best.long[1] : best.long[0];
        const ux = (outer.c[0] - outer.a[0]) / outer.L, uy = (outer.c[1] - outer.a[1]) / outer.L; let nx = -uy, ny = ux;
        const mo = mid(outer), mi = mid(inner); if ((mo[0] - mi[0]) * nx + (mo[1] - mi[1]) * ny < 0) { nx = -nx; ny = -ny; }
        return { fid: best.m.userData.featureId, L: outer.L, P0: outer.a, P1: outer.c, u: [ux, uy], n: [nx, ny], z: best.z, bbox: [all.min.x, all.min.y, all.min.z, all.max.x, all.max.y, all.max.z] };
      },
      rayHits(fid, x, y) { const m = window.Bonsai.group().children.find(o => o.isMesh && o.userData.featureId === fid); if (!m) return null; m.updateMatrixWorld(true);
        return new window.THREE.Raycaster(new window.THREE.Vector3(x, y, 200), new window.THREE.Vector3(0, 0, -1), 0, 400).intersectObject(m, false).length > 0; },
      lastWall(n0) { const ops = window.Bonsai.oplog._geomOps().slice(n0).filter(o => o.op_type === 'GEOM_WALL'); const P = ops[0] && ops[0].parameters; return P && P.axis && P.axis.line ? { id: ops[0].id, a: P.axis.line[0], b: P.axis.line[1] } : null; },
    };
  });
  const W = await pg.evaluate(() => window.__ws.pick());
  console.log('§TAKE_H_TARGET ' + JSON.stringify(W && { fid: W.fid, L: +W.L.toFixed(2), P0: W.P0.map(v => +v.toFixed(3)), u: W.u.map(v => +v.toFixed(4)), n: W.n.map(v => +v.toFixed(4)), z: W.z.map(v => +v.toFixed(2)) }));
  if (!W) { console.log('§TAKE_H INCONCLUSIVE no diagonal straight wall'); process.exit(2); }
  // the Wall tool, line mode, t 0.2 h 3 (W-WALL-SNAP's values)
  const typeIn = async (sel, v) => { await pg.click(sel, { clickCount: 3 }); await pg.keyboard.press('Backspace'); if (v !== '') await pg.keyboard.type(String(v)); await pg.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur()); };
  { const m = R.slog.length; await pg.click('#b-wall'); await R.waitLine(/§WALL tool on/, m, 60000); }
  await typeIn('#dim-wall-t', '0.2'); await typeIn('#dim-wall-h', '3');
  for (let i = 0; i < 5 && await pg.evaluate(() => window.DesignerWall.mode) !== 'line'; i++) { await pg.click('#b-wallmode'); await C.sleep(120); }
  // points (plan, z = 0 = the tool's work plane): s1 = 0.15 m off the corner P0 (outward + back along the face), s2 = 0.15 m outside the face 8 m along it
  const LEN = Math.min(8, W.L * 0.6), P0 = W.P0, u = W.u, n = W.n;
  const s1 = [P0[0] + (n[0] - u[0]) * 0.15 / Math.SQRT2, P0[1] + (n[1] - u[1]) * 0.15 / Math.SQRT2], s2 = [P0[0] + u[0] * LEN + n[0] * 0.15, P0[1] + u[1] * LEN + n[1] * 0.15];
  const far = [P0[0] + n[0] * 3.5 - u[0] * 2.5, P0[1] + n[1] * 3.5 - u[1] * 2.5];
  // the picture: a low 3/4 perspective from outside, looking along the face at the corner
  const mid = [P0[0] + u[0] * LEN * 0.5, P0[1] + u[1] * LEN * 0.5], camP = [mid[0] + n[0] * 13 - u[0] * 9, mid[1] + n[1] * 13 - u[1] * 9, 6.5], camT = [mid[0] - n[0] * 1.5, mid[1] - n[1] * 1.5, 1.4];
  await pg.evaluate((p, t) => window.__dc.look(p, t), camP, camT); await R.hold(500);
  const px = (q, z) => pg.evaluate((a, b, c) => window.__dc.px(a, b, c), q[0], q[1], z || 0);
  if (MODE === 'take') await R.startRec();
  await R.hold(400);
  // ═══ beat 1: the snap (MODE=pre only since the work-plane finding: the evidence §TAKE_H_ZPLANE) ═══
  if (MODE === 'pre') {
  await pg.mouse.move(...(await px(far))); R.cur = await px(far); await R.hold(500);
  await R.mark('snap_hover_start', { camP, camT });
  await R.hold(500);
  await R.glide(...(await px(s1)), 1100); await R.hold(350);
  const shown = await pg.evaluate(() => !!window.__snapMarkerShown);
  await R.mark('snap_marker', { shown });
  const n0 = await pg.evaluate(() => window.Bonsai.oplog._geomOps().length), m0 = R.slog.length;
  await R.press(); await R.mark('snap_click1');
  await R.glide(...(await px(s2)), 1400); await R.hold(250);
  await R.press(); await R.mark('snap_click2');
  const wl = await R.waitLine(/^§WALL commit |^§WALL-REFUSE /, m0, 30000); if (wl && / commit /.test(wl)) await R.settle(m0, 60000);
  await R.mark('snap_committed', { line: (wl || '').slice(0, 200) });
  await R.glide(...(await px([s2[0] + n[0] * 3, s2[1] + n[1] * 3])), 500); await R.hold(900);
  await R.mark('snap_wall_risen');
  const zN = await pg.evaluate(n => { const o = window.Bonsai.oplog._geomOps().slice(n).find(q => q.op_type === 'GEOM_WALL'); const b = o && window.__dc.box(o.id); return b ? [b[2], b[5]] : null; }, n0);
  console.log('§TAKE_H_ZPLANE drawn wall z=' + JSON.stringify(zN && zN.map(v => +v.toFixed(3))) + ' the wall it snapped to z=' + JSON.stringify(W.z.map(v => +v.toFixed(3))) + ' building z=' + JSON.stringify([W.bbox[2], W.bbox[5]].map(v => +v.toFixed(3))) + ' gap=' + (zN ? (W.z[0] - zN[0]).toFixed(3) : '?') + ' m (designer_wall.js _ground: the work plane is z = 0)');
  const w = await pg.evaluate(n => window.__ws.lastWall(n), n0), snaps = R.slog.slice(m0).filter(x => /^§WALL-SNAP kind=/.test(x));
  console.log('§TAKE_H_SNAP ' + (wl || '(no commit line)').slice(0, 200)); snaps.forEach(s => console.log('§TAKE_H_SNAP_LINE ' + s));
  if (!w) assert('H1 SNAP a wall committed', false, wl || 'no line');
  else {
    const nv = await pg.evaluate((x, y) => window.__ws.nearestVertex(x, y), w.a[0], w.a[1]);
    const inn = await pg.evaluate((f, x, y) => window.__ws.rayHits(f, x, y), W.fid, w.b[0] - n[0] * 0.001, w.b[1] - n[1] * 0.001), out = await pg.evaluate((f, x, y) => window.__ws.rayHits(f, x, y), W.fid, w.b[0] + n[0] * 0.001, w.b[1] + n[1] * 0.001);
    console.log('§TAKE_H_CHECK start=' + w.a.map(v => v.toFixed(6)) + ' nearestWallVertex d=' + nv.d.toExponential(3) + ' fid=' + nv.fid + ' end=' + w.b.map(v => v.toFixed(6)) + ' ray1mmInside=' + inn + ' ray1mmOutside=' + out + ' marker=' + shown);
    assert('H1 MARKER the snap marker shows when the cursor is 0.15 m off the corner', shown === true);
    assert('H1 CORNER the drawn wall starts ON a wall-mesh vertex (≤1e-6 m) and the app says kind=corner', nv.d <= T6 && /kind=corner/.test(snaps[0] || ''), 'd=' + nv.d.toExponential(3));
    assert('H1 FACE the drawn wall ends ON the outer face (1 mm inside hits, 1 mm outside misses) and the app says kind=edge', inn === true && out === false && /kind=edge/.test(snaps[1] || ''), 'in=' + inn + ' out=' + out);
  }
  // leave the Wall tool
  await pg.click('#b-wall'); await R.hold(300);
  } else if (await pg.evaluate(() => !!(window.DesignerWall && window.DesignerWall.active))) { await pg.click('#b-wall'); await R.hold(300); }
  // ═══ beat 1b: a host wall moved, its doors/windows ride (W-LINK-RIDE's method) ═══
  // a host wall carrying 2..8 doors/windows that a camera 12 m off either face SEES first (a ray from that camera to the host's centre hits the host or one of
  // its riders first) — any orientation; most riders first, then the lowest storey
  const H = await pg.evaluate(() => {
    const fills = (window.swXEdges && window.swXEdges.fills) || [], gbf = window.__arcGuidByFid, fbg = window.__arcFidByGuid;
    if (!fills.length || !window.SdgCascade) return { none: 'no relation index (swXEdges/SdgCascade)', fills: fills.length };
    const T = window.THREE, ms = window.Bonsai.group().children.filter(o => o.isMesh && o.visible && !o.userData.anchor), rc = new T.Raycaster();
    const hs = Array.from(new Set(fills.map(e => fbg[e.host_guid]).filter(h => h != null))); const cand = [], hist = {};
    for (const h of hs) { const r = window.SdgCascade.ridersFor([h], gbf, fbg, fills, new Set([h])); hist[r.length] = (hist[r.length] || 0) + 1; if (r.length < 1) continue;
      const b = window.__dc.box(h); if (!b) continue; const sx = b[3] - b[0], sy = b[4] - b[1]; if (Math.min(sx, sy) > 1.0 || Math.max(sx, sy) < 2) continue;
      cand.push({ h, riders: r, b, axis: sx < sy ? 'x' : 'y' }); }
    cand.sort((p, q) => (q.riders.length - p.riders.length) || (p.b[2] - q.b[2]));
    const tried = [];
    // the farthest clear view wins: every host is tried at 14 m (from outside the facade) before any is tried closer (take 1: a 4.5 m interior view was unreadable)
    for (const dist of [14, 10, 7]) for (const c of cand.filter(q => q.riders.length >= 2).slice(0, 400)) { const b = c.b, ctr = new T.Vector3((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, b[2] + 1.6);
      for (const side of [1, -1]) { const nrm = c.axis === 'x' ? [side, 0] : [0, side], cam = new T.Vector3(ctr.x + nrm[0] * dist, ctr.y + nrm[1] * dist, ctr.z + 2.5);
        const along = c.axis === 'x' ? [0, 1] : [1, 0], L = c.axis === 'x' ? b[4] - b[1] : b[3] - b[0];
        const hits = [0, 0.3, -0.3].map(f => { const tgt = ctr.clone().add(new T.Vector3(along[0] * f * L, along[1] * f * L, 0)); rc.set(cam, tgt.clone().sub(cam).normalize()); const hit = rc.intersectObjects(ms, false)[0]; return hit ? hit.object.userData.featureId : null; });
        const ok = hits.every(f => f === c.h || c.riders.indexOf(f) >= 0);
        if (tried.length < 12) tried.push({ h: c.h, n: c.riders.length, dist, side, hits });
        if (ok) return { hosts: cand.length, hist, pick: Object.assign(c, { side, dist, z0: b[2] }), tried }; } }
    return { hosts: cand.length, hist, pick: null, tried };
  });
  console.log('§TAKE_H_RIDE_HOST ' + JSON.stringify(H).slice(0, 1500));
  if (!H.pick) { console.log('§TAKE_H_RIDE CUT no host wall with a door/window that a camera sees unobstructed: beat 1b is cut'); }
  else {
    const h = H.pick, ax = h.axis, side = h.side, key = ax === 'x' ? (side > 0 ? 'ArrowLeft' : 'ArrowRight') : (side > 0 ? 'ArrowDown' : 'ArrowUp');   // AWAY from the camera (take 3: toward it, the wall filled the lens)
    // select first (a far selection flies the camera: wait until it is still — the witness's rule), then set the picture camera
    await pg.evaluate(f => window.Bonsai.select(f), h.h); await R.hold(400);
    { let last = null, still = 0; const t1 = Date.now(); while (Date.now() - t1 < 45000 && still < 4) { const p = await pg.evaluate(() => { const c = window.A.camera.position; return [c.x, c.y, c.z]; }); if (last && Math.hypot(p[0] - last[0], p[1] - last[1], p[2] - last[2]) < 1e-4 && !(await pg.evaluate(() => !!window.__flyLive))) still++; else still = 0; last = p; await R.hold(250); } }
    await pg.click('#b-move'); await R.hold(400);
    await pg.evaluate(() => { const e = document.getElementById('dim-move'); e.value = '0.5'; e.dispatchEvent(new Event('input')); e.dispatchEvent(new Event('change')); });
    const b = h.b, c = [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, b[2]], nrm = ax === 'x' ? [side, 0] : [0, side], along = ax === 'x' ? [0, 1] : [1, 0];
    // the picture camera = the pose the visibility test cleared (take 2: a 3.5 m sideways offset put the facade in front of the wall)
    const DS = h.dist || 12, cp = [c[0] + nrm[0] * DS, c[1] + nrm[1] * DS, c[2] + 4.1], ct = [c[0], c[1], c[2] + 1.6];
    await pg.evaluate((p, t) => window.__dc.look(p, t), cp, ct); await R.hold(700);
    const boxes = () => pg.evaluate(ids => ids.map(f => window.__dc.box(f)), [h.h].concat(h.riders));
    const pre = await boxes(), g0 = await pg.evaluate(() => window.Bonsai.oplog._geomOps().length), m1 = R.slog.length;
    await R.mark('ride_start', { host: h.h, riders: h.riders, key });
    await R.hold(500);
    // each nudge re-selects the wall and the app flies the camera to it (§ZOOM-SEL, modeller.html zoomToSelection on every selection change):
    // the take marks the moved state BEFORE the fly, waits for the fly to end, puts the picture camera back and marks again — the film cuts the flight out
    const still = async () => { let last = null, n = 0; const t1 = Date.now(); while (Date.now() - t1 < 30000 && n < 3) { const p = await pg.evaluate(() => { const c = window.A.camera.position; return [c.x, c.y, c.z]; }); if (last && Math.hypot(p[0] - last[0], p[1] - last[1], p[2] - last[2]) < 1e-4 && !(await pg.evaluate(() => !!window.__flyLive))) n++; else n = 0; last = p; await R.hold(80); } };
    for (let k = 1; k <= 3; k++) { const mk = R.slog.length; await pg.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur()); await pg.keyboard.press(key);
      await R.waitLine(/§MOVE commit/, mk, 30000); await R.mark('ride_' + k + '_moved'); await R.settle(mk, 30000); await still();
      await pg.evaluate((p, t) => window.__dc.look(p, t), cp, ct); await R.hold(120); await R.mark('ride_' + k + '_back'); await R.hold(500); }
    await R.hold(600); await R.mark('ride_end');
    const post = await boxes(), rows = await pg.evaluate(n => window.Bonsai.oplog._geomOps().slice(n).map(o => ({ op: o.op_type, ride: o.parameters.ride || null, parent: o.parameters.parent, induced: o.parameters.induced || null })), g0);
    const want = [-nrm[0] * 1.5, -nrm[1] * 1.5], dl = post.map((q, i) => q && pre[i] ? [q[0] - pre[i][0], q[1] - pre[i][1]] : null);
    const T5 = 1e-5;   // float32 vertices at |y| ≈ 64 m: one ulp = 7.6e-6 m (pre-take 3: a 3.8e-6 m delta failed a 1e-6 bound)
    const ok = dl.every(d => d && Math.abs(d[0] - want[0]) <= T5 && Math.abs(d[1] - want[1]) <= T5);
    const rideLines = R.slog.slice(m1).filter(x => /§LINK-RIDE/.test(x)), moveLines = R.slog.slice(m1).filter(x => /^§MOVE commit|^§MOVE-TAIL/.test(x));
    rideLines.forEach(l => console.log('§TAKE_H_RIDE_LINE ' + l.slice(0, 200))); moveLines.forEach(l => console.log('§TAKE_H_MOVE_LINE ' + l.slice(0, 240)));
    const rcls = await pg.evaluate(ids => { const c = window.Bonsai.itemdrag._buildInsertMaps().classByFid; return ids.map(f => c[f] || null); }, h.riders);
    console.log('§TAKE_H_RIDE host=' + h.h + ' riders=' + JSON.stringify(h.riders) + ' classes=' + JSON.stringify(rcls) + ' rows=' + JSON.stringify(rows) + ' deltas=' + JSON.stringify(dl.map(d => d && d.map(v => +v.toFixed(6)))) + ' want=' + JSON.stringify(want));
    assert('H1b RIDE three 0.5 m nudges: 3 rows, each ONE GEOM_MOVE ride=derived (no rider rows), and the app logs §LINK-RIDE fold derivedRows', rows.length === 3 && rows.every(r => r.op === 'GEOM_MOVE' && r.ride === 'derived') && rideLines.some(l => /derivedRows=\d+ rides=[1-9]/.test(l)), JSON.stringify(rows));
    assert('H1b RIDE the host and every one of its ' + h.riders.length + ' doors/windows moved by the same 1.5 m (≤1e-5 m, float32)', ok, JSON.stringify(dl));
  }
  console.log('§TAKE_H_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]));
  console.log('§TAKE_H_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  if (MODE === 'take') { await R.stopRec(); R.save({ elements }); }
  console.log('§TAKE_H_RESULT ' + pass + ' PASS / ' + fail + ' FAIL (' + MODE + ')');
  await br.close(); await S.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_H crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
