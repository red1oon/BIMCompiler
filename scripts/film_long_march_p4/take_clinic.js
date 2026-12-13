// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART IV, take C (prompts/FILM_REVIT_LONG_MARCH.md PART IV STORYBOARD v1, beats 2, 3, 5 + the morph target +
// the closing image): Clinic online, NVIDIA GPU (GL=sw for SwiftShader), under `flock /tmp/claude-1000/gpu.lock` + the browser lock, alone.
// The steps, rule picks and checks are W-DESIGNER-CHAIN PART=4's §P4-COUNT / §P4-COPYRAIL (bim-ootb modeller/tests/witness_designer_chain.js part4Steps) and
// W-FAMILY-COUNT page P1–P4, done at film tempo with real typed keys, in a camera chosen for the picture:
//   grow (§P4-COUNT, F17): the railing by rule (the first IfcRailing insert whose mesh holds a run of ≥ 3 and whose w + 0.5 the app's own checkFamily accepts);
//   w = ext + 0.5 typed in #dim-param → ONE row; the run holds ⌊(span + 0.5)/P⌋ + 1 pieces at P; overall w = typed · undo: Ctrl+Z byte-identical, Ctrl+Y back ·
//   copy (§P4-COPYRAIL, F18): Ctrl+C / Ctrl+V + a click beside it; w = ext + 0.24 on the COPY → its own count; the source untouched (hash) ·
//   §FILM_MORPH_TARGET: the camera + the railing's box + its top line on screen · closing: the grown railing, a slow push.
// Every number the film shows is a § line of THIS run. Read take_C.log after every run; the exit code is not evidence.
// usage: OO=<bim-ootb worktree> node take_clinic.js <out dir>
'use strict';
const path = require('path'), fs = require('fs');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0; const V = {};
const assert = (k, n, ok, x) => { V[k] = !!ok; if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + 'C ' + k + ' ' + n + (x ? '  ' + x : '')); console.log('§TAKE_C_VERDICT ' + k + '=' + (ok ? 'PASS' : 'FAIL')); };
const cost = (step, line) => { const ms = ((line || '').match(/ ms=(\d+)/) || [])[1]; console.log('§TAKE_COST C step=' + step + ' ms=' + (ms != null ? ms : 'n/a')); };
const T4 = 1e-4, PRE = /^§PARAM commit |^§PARAM-REFUSE /;

(async () => {
  const S = await C.serve(OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({});
  const R = await C.rig(br, base, OUT, 'C'), pg = R.pg, K = C.kit(R);
  console.log('§TAKE_MACHINE ' + JSON.stringify(C.machine()) + ' chrome=' + await br.version());
  const t0 = Date.now(); await C.openResident(R, base, 'Clinic', t0);
  const elements = await pg.evaluate(() => window.__dc.elements());
  console.log('§TAKE_C_SETUP bldg=Clinic elements=' + elements + ' open_s=' + ((Date.now() - t0) / 1000).toFixed(1));
  await pg.evaluate(() => window.Bonsai.paramLib());

  // ═══ the railing by rule (W-DESIGNER-CHAIN §P4-COUNT's pick, never a name) ═══
  const pick = await pg.evaluate(async () => { const DP = window.DesignerParam, ops = DP.liveOps(), tried = [];
    for (const o of ops) { const Q = o.parameters || {}; if (o.op_type !== 'GEOM_INSERT' || Q.ifc_class !== 'IfcRailing' || !Q.realGeomHash || Q.anchorOnly) continue;
      const r = window.__dc.run(o.id); if (!r || r.n < 3) { tried.push(o.id + ':run=' + (r && r.n)); continue; }
      const W = Math.round((r.w + 0.5) * 1e4) / 1e4, ck = await DP.checkFamily(o.id, o, 'w', W, ops); if (ck.ok) return Object.assign({ fid: o.id, W, name: (window.Bonsai.meshFor(o.id) || { userData: {} }).userData.name || null, tried }, r);
      tried.push(o.id + ':' + ck.reason); }
    return { fid: null, tried }; });
  console.log('§TAKE_C_PICK ' + JSON.stringify(pick));
  if (pick.fid == null) { console.log('§TAKE_C FATAL no railing the rule accepts'); process.exit(1); }
  const F = pick.fid, want = d => Math.floor((pick.span + d) / pick.P + T4 / pick.P) + 1, h0 = await K.hash(F);
  // the camera: square to the railing's length, ~3.3 m back, eye a little above the top rail, the freest side (rays against the model's own meshes)
  const B0 = pick.box, kw = pick.kw, cx = (B0[0] + B0[1]) / 2, cy = (B0[2] + B0[3]) / 2, z0 = B0[4], z1 = B0[5];
  const cam = await pg.evaluate((F, kw, cx, cy, z0, z1) => { const T = window.THREE, ms = window.Bonsai.group().children.filter(o => o.isMesh && o.visible && !o.userData.anchor && o.userData.featureId !== F);
    const c = new T.Vector3(kw === 0 ? cx + 0.25 : cx, kw === 0 ? cy : cy + 0.25, (z0 + z1) / 2); let best = null;
    for (const side of [1, -1]) for (const yaw of [0, 0.25, -0.25, 0.45, -0.45]) { const n = kw === 0 ? [Math.sin(yaw), side * Math.cos(yaw)] : [side * Math.cos(yaw), Math.sin(yaw)];
      const d = new T.Vector3(n[0], n[1], 0.32).normalize(), h = new T.Raycaster(c.clone(), d, 0.05, 6).intersectObjects(ms, false)[0], free = h ? h.distance : 6;
      if (!best || free > best.free + 0.3) best = { side, yaw, free, d: [d.x, d.y, d.z] }; }
    const dist = Math.max(1.6, Math.min(best.free - 0.25, 3.3)); return { pos: [c.x + best.d[0] * dist, c.y + best.d[1] * dist, c.z + best.d[2] * dist], tgt: [c.x, c.y, c.z], free: best.free, side: best.side, yaw: best.yaw, dist }; }, F, kw, cx, cy, z0, z1);
  console.log('§TAKE_C_CAM ' + JSON.stringify(cam));
  await K.select(F); await K.camCut(cam.pos, cam.tgt);
  await R.startRec(); await R.hold(600);
  { // §FILM_MORPH_TARGET: the camera + the railing's box + its top line on screen (the morph's end shape, compose.py) — the near face's top edge and its base
    const c = await K.camNow(), b = await K.box(F), ny = cam.pos[kw === 0 ? 1 : 0] > (kw === 0 ? cy : cx);   // the near side of the thin axis
    const thin = kw === 0 ? (ny ? b[4] : b[1]) : (ny ? b[3] : b[0]);
    const P = (u, z) => kw === 0 ? [u, thin, z] : [thin, u, z], lo = b[kw === 0 ? 0 : 1], hi = b[kw === 0 ? 3 : 4];
    const face = []; for (const [u, z] of [[lo, b[2]], [hi, b[2]], [hi, b[5]], [lo, b[5]]]) face.push(await K.px(...P(u, z)));
    const axisPx = [await K.px(...P(lo, b[5])), await K.px(...P(hi, b[5]))];
    console.log('§FILM_MORPH_TARGET cam=' + JSON.stringify(c) + ' box=' + JSON.stringify(b.map(v => +v.toFixed(4))) + ' axis=' + JSON.stringify([P(lo, b[5]), P(hi, b[5])].map(p => p.map(v => +v.toFixed(4)))) + ' axisPx=' + JSON.stringify(axisPx.map(p => p.map(v => +v.toFixed(1)))) + ' facePx=' + JSON.stringify(face.map(p => p.map(v => +v.toFixed(1)))));
    await R.mark('morph_target', { cam: c, box: b, axisPx, facePx: face });
  }
  await R.mark('rail_before'); await R.hold(1400);

  // ═══ beat 2: w = ext + 0.5 (F17) ═══
  await R.mark('grow_start'); await R.hold(300);
  const e1 = await K.typed('grow', '#dim-param', 'w=' + pick.W, PRE); await R.hold(1700); await R.mark('grow_done');
  const r1 = await K.run(F), h1 = await K.hash(F);
  console.log('§TAKE_C_GROW ' + (e1.line || '(no line)').slice(0, 240) + ' run ' + pick.n + ' → ' + (r1 && r1.n) + ' at ' + (r1 && r1.P) + ' w ' + pick.w + ' → ' + (r1 && r1.w) + ' want n=' + want(0.5) + ' fam=' + JSON.stringify(R.slog.slice(e1.mark).filter(l => /^§FAMILY/.test(l)).map(l => l.slice(0, 200))));
  assert('GROW', 'w=' + pick.W + ' on the railing = ONE GEOM_PARAM; its run holds ' + want(0.5) + ' balusters at the source pitch ' + pick.P.toFixed(4) + ' (was ' + pick.n + '); overall w = typed (F17)',
    e1.rows.length === 1 && e1.rows[0].op_type === 'GEOM_PARAM' && !!r1 && r1.n === want(0.5) && Math.abs(r1.P - pick.P) <= T4 && Math.abs(r1.w - pick.W) <= T4, JSON.stringify({ rows: e1.rows.length, r1 }));
  cost('grow', e1.line);

  // ═══ beat 3: Ctrl+Z / Ctrl+Y ═══
  await R.mark('undo_start'); await R.hold(300);
  await K.key('KeyZ'); const hu = await K.hash(F), ru = await K.run(F); await R.mark('undo_done', { n: ru && ru.n }); await R.hold(1500);
  await K.key('KeyY'); const hy = await K.hash(F), ry = await K.run(F); await R.hold(900); await R.mark('redo_done', { n: ry && ry.n });
  console.log('§TAKE_C_UNDO hashes ' + [h0, h1, hu, hy].join(' ') + ' n ' + [pick.n, r1 && r1.n, ru && ru.n, ry && ry.n].join(' → '));
  assert('UNDO', 'Ctrl+Z → the railing byte-identical to before (' + pick.n + '); Ctrl+Y → the counted one again (F17, F10)', hu === h0 && hy === h1 && h1 !== h0, JSON.stringify({ h0, h1, hu, hy }));

  // ═══ beat 5: copy / paste + w= on the copy (F18) ═══
  // the copy's spot and the copy camera, by rule: spots beside the railing (across it on the camera's open side, and along its line), cameras = the first camera
  // pulled back / raised; the first (spot, camera) whose lines of sight to the railing's centre and to the spot meet no mesh (the railing itself excluded) and
  // whose spot projects inside the clear canvas (x 330..1480, y 160..880: off the Outliner and the toolbar rail) — logged with what it tried
  const bR = await K.box(F), ax = kw === 0 ? 0 : 1, nx = 1 - ax;   // ax: the railing's line; nx: across it
  const sgn = Math.sign(cam.pos[nx] - cam.tgt[nx]) || 1;
  const CAM2 = await pg.evaluate((F, cp, ct, ax, nx, sgn, b) => { const T = window.THREE, ms = window.Bonsai.group().children.filter(o => o.isMesh && o.visible && !o.userData.anchor && o.userData.featureId !== F);
    const clear = (p, q) => { const d = new T.Vector3(q[0] - p[0], q[1] - p[1], q[2] - p[2]), L = d.length(); d.normalize(); return !new T.Raycaster(new T.Vector3(...p), d, 0.05, L - 0.1).intersectObjects(ms, false).length; };
    const cv = window.A.renderer.domElement.getBoundingClientRect(), c0 = [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, b[2] + 0.55], cam = window.A.camera.clone(), tried = [];
    const vd = [cp[0] - ct[0], cp[1] - ct[1], cp[2] - ct[2]], vl = Math.hypot(...vd);
    const proj = (pos, tgt, q) => { cam.up.set(0, 0, 1); cam.position.set(...pos); cam.lookAt(...tgt); cam.updateMatrixWorld(true); const v = new T.Vector3(...q).project(cam); return [cv.left + (v.x + 1) / 2 * cv.width, cv.top + (1 - v.y) / 2 * cv.height, v.z]; };
    for (const [a_, n_] of [[0, 1.6], [-0.9, 1.6], [0.9, 1.6], [0, 2.2], [-1.4, 1.2], [1.4, 1.2]]) {
      const spot = [0, 0, b[2]]; spot[ax] = (b[ax] + b[3 + ax]) / 2 + a_; spot[nx] = (b[nx] + b[3 + nx]) / 2 + sgn * n_; const s5 = spot.slice(); s5[2] += 0.55;
      if (!clear([c0[0], c0[1], c0[2]], s5)) { tried.push('spot ' + a_ + ',' + n_ + ': blocked from the railing'); continue; }
      for (const back of [1.0, 1.5, 0.6]) for (const up of [0.6, 1.0, 0.3]) { const tgt = [(c0[0] + spot[0]) / 2, (c0[1] + spot[1]) / 2, ct[2]], pos = [0, 1, 2].map(i => tgt[i] + vd[i] * (1 + back / vl) + (i === 2 ? up : 0));
        const p1 = proj(pos, tgt, c0), p2 = proj(pos, tgt, s5), inside = p => p[0] > 330 && p[0] < 1480 && p[1] > 160 && p[1] < 880 && p[2] < 1;
        if (clear(pos, c0) && clear(pos, s5) && inside(p1) && inside(p2)) return { pos, tgt, spot, a: a_, n: n_, back, up, tried };
        tried.push([a_, n_, back, up, clear(pos, c0), clear(pos, s5), inside(p1), inside(p2)].join(':')); } }
    return { pos: null, tried }; }, F, cam.pos, cam.tgt, ax, nx, sgn, bR);
  const tg = CAM2.spot;
  if (!CAM2.pos) { console.log('§TAKE_C_CAM2 none ' + JSON.stringify(CAM2.tried.slice(0, 20))); console.log('§TAKE_C FATAL no clear view of the railing and a spot for its copy'); process.exit(1); }
  console.log('§TAKE_C_CAM2 ' + JSON.stringify(CAM2));
  await K.camCut(CAM2.pos, CAM2.tgt);
  const camLog = async (tag) => console.log('§TAKE_C_CAMLOG ' + tag + ' ' + JSON.stringify(await K.camNow()) + ' fly=' + await pg.evaluate(() => !!window.__flyLive));
  await camLog('after-cut'); await R.mark('copy_start'); await R.hold(300); await camLog('copy_start+0.3');
  await K.blur(); let mk = R.slog.length; await R.chord('KeyC'); await R.waitLine(/^§CLIPBOARD copy /, mk, 10000); await R.hold(250); await camLog('after Ctrl+C');
  await R.chord('KeyV'); const pl0 = await R.waitLine(/^§CLIPBOARD place /, mk, 10000); await R.hold(200); await camLog('after Ctrl+V');
  const n0 = await K.len(), mp = R.slog.length;
  const at = await K.px(tg[0], tg[1], tg[2]); await R.glide(at[0] - 40, at[1], 500); await R.glide(at[0], at[1], 300); await R.mark('copy_click'); await R.press();
  const pl = await R.waitLine(/^§CLIPBOARD paste /, mp, 60000); await R.mark('copy_pasted'); if (pl && /paste n=/.test(pl)) await R.settle(mp);
  const prow = await K.rows(n0), ins = prow.find(r => r.op_type === 'GEOM_INSERT'), CP = ins ? ins.id : null; await R.hold(700); await R.mark('copy_placed', { line: (pl || '').slice(0, 260) });
  await K.camCut(CAM2.pos, CAM2.tgt); await R.mark('copy_shown'); await R.hold(1100); await R.mark('copy_shown_end');   // the paste selects the copy and the app flies to it: the picture cuts back to the copy camera
  const rc0 = CP != null ? await K.run(CP) : null;
  console.log('§TAKE_C_PASTE place=' + (pl0 || '(none)').slice(0, 140) + ' | ' + (pl || '(no paste)').slice(0, 260) + ' copy=#' + CP + ' run=' + JSON.stringify(rc0) + ' rows=' + JSON.stringify(prow.map(r => [r.id, r.op_type, r.gid])));
  let e2 = { rows: [] }, rc = null; const W2 = Math.round((pick.w + 0.24) * 1e4) / 1e4;
  if (CP != null) { await K.select(CP); await K.camCut(CAM2.pos, CAM2.tgt); await R.mark('copyw_start'); await R.hold(250);
    e2 = await K.typed('copyw', '#dim-param', 'w=' + W2, PRE); await R.hold(1500); await R.mark('copyw_done'); rc = await K.run(CP); }
  const hs = await K.hash(F);
  console.log('§TAKE_C_COPYRAIL ' + (e2.line || '(no line)').slice(0, 200) + ' copy run=' + JSON.stringify(rc) + ' source ' + (hs === h1 ? 'untouched' : 'CHANGED ' + hs));
  assert('COPY', 'Ctrl+C / Ctrl+V + a click = ONE paste gesture (the copy holds ' + want(0.5) + '); w=' + W2 + ' on the COPY → its own ' + want(0.24) + ' balusters at the pitch; the source untouched (F18)',
    !!pl && /paste n=1 /.test(pl) && !!rc0 && rc0.n === want(0.5) && e2.rows.length === 1 && !!rc && rc.n === want(0.24) && Math.abs(rc.P - pick.P) <= T4 && Math.abs(rc.w - W2) <= T4 && hs === h1, JSON.stringify({ CP, rc0: rc0 && rc0.n, rc, src: hs === h1 }));
  cost('copyw', e2.line);
  const gate = (pl || '').match(/gate=(.*)$/); console.log('§TAKE_C_GATE ' + (gate ? gate[1].slice(0, 120) : '(none)') + ' (the paste\'s clash gate as the app printed it: NOT claimed by the film)');

  // §DP-SIGNED
  const v = await pg.evaluate(async () => { const r = await window.Bonsai.oplog.verify(); return { ok: !!(r && (r.ok === true || r === true)), r: JSON.stringify(r).slice(0, 160), len: window.Bonsai.oplog._allGeom().length }; });
  console.log('§DP-SIGNED C verify=' + v.r + ' rows=' + v.len); assert('SIGNED', 'the whole op-log verifies (F10)', v.ok, v.r);

  // ═══ beat 26: the closing image — the selection cleared, both railings, a slow push on the grown one ═══
  await pg.keyboard.press('Escape'); await pg.evaluate(() => window.Bonsai.select(null)); await R.hold(250);
  const c0 = CAM2.pos, ct = CAM2.tgt; await K.camCut(c0, ct); await R.mark('close_start'); await R.hold(200);
  for (let k = 0; k <= 40; k++) { const u = k / 40, e = u * u * (3 - 2 * u); await pg.evaluate((p, t) => window.__dc.look(p, t), [c0[0] + (ct[0] - c0[0]) * 0.22 * e, c0[1] + (ct[1] - c0[1]) * 0.22 * e, c0[2] - 0.15 * e], ct); await R.hold(45); }
  await R.hold(800); const rEnd = await K.run(F); await R.mark('close_end', { n: rEnd && rEnd.n });
  console.log('§TAKE_C_CLOSE railing n=' + (rEnd && rEnd.n) + ' w=' + (rEnd && rEnd.w));

  console.log('§TAKE_C_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]));
  console.log('§TAKE_C_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec();
  R.save({ elements, pick: { fid: F, w: pick.w, W: pick.W, n: pick.n, P: pick.P, span: pick.span, name: pick.name }, W2, verdicts: V, n1: r1 && r1.n, ncopy: rc && rc.n });
  console.log('§TAKE_C_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); await S.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_C crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
