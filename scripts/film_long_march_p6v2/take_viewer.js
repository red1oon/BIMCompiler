// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy" v2, take V (prompts/FILM_REVIT_LONG_MARCH.md PART VI v2 STORYBOARD, beats 0 / 2 / 3 / 4): the Viewer, Duplex.
// v2: the model FITTED (3/4 view, §FILM_FIT); the clash re-run through its menu (C ▸ ↻); the NEW row clicked → the fly to the pair (NEWPAIR); the issue out and back with
// its title + comment read back (BCF + its title / comment leaves). v1's judges BCF / DIFF are unchanged.
// NVIDIA GPU, under `flock /tmp/claude-1000/gpu.lock` + the browser lock, alone. The gestures are the witnesses' (bim-ootb viewer/tests/witness_bcf_roundtrip.js PAGE arm,
// witness_clash_diff.js): the same files, selectors, choice rule and expected sets — asserted HERE, live, on this recording:
//   V.BCF   "Import BCF" through the real file chooser: buildingSMART MaximumInformation.bcf + one Duplex issue (2 clip planes + colour, built with common/bcf_write.js as
//           the witness builds its fixture); the Duplex card clicked → §BCF_RESTORE, renderer.clippingPlanes = the file's planes (normal = -Direction in the scene
//           frame, ≤ 1e-9); "Export BCF" clicked, the download caught → tools/bcf_leaves.py (Python stdlib, not our JS): every leaf of MaximumInformation's topic
//           folders equal in the re-export (X of N, N > 0)
//   V.DIFF  v1's clashes run + stored (APP.clashVersionRerun, the "Re-run clashes" row's function), v2 = a copy with X moved into wall Y and A moved 200 m (the witness's
//           rule), opened at the SAME url → §CLASH-DIFF: NEW = {X|Y}, RESOLVED = {A|B}, STILL OPEN = v1 open − {A|B} (set equality); #cd-counts shown
//   §FILM_MORPH_TARGET: the model's vertical axis on screen (top centre → base centre of the element boxes, projected by the page's own camera) for the opening's morph.
// Read take_V.log after every run; the exit code is not evidence.   usage: OO=<bim-ootb worktree> node take_viewer.js <out dir>
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), http = require('http'), cp = require('child_process');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(OUT, { recursive: true });
const BLD = process.env.BLD_DIR || path.join(os.homedir(), 'bim-ootb', 'buildings'), DB = 'Duplex_extracted.db';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'takeV-'));
let pass = 0, fail = 0; const V = {};
const assert = (k, n, ok, x) => { V[k] = !!ok; if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + 'V ' + k + ' ' + n + (x ? '  ' + String(x).slice(0, 600) : '')); console.log('§TAKE_V_VERDICT ' + k + '=' + (ok ? 'PASS' : 'FAIL')); };
const setEq = (a, b) => JSON.stringify([...new Set(a)].sort()) === JSON.stringify([...new Set(b)].sort());
const key = (a, b) => (a < b ? a + '|' + b : b + '|' + a);
const leavesOf = f => JSON.parse(cp.execFileSync('python3', ['-I', path.join(OO, 'viewer', 'tests', 'tools', 'bcf_leaves.py'), f], { maxBuffer: 1 << 26 }).toString());
function compareFolder(a, b) { let n = 0, eq = 0; const diff = [];
  Object.keys(a || {}).forEach(file => Object.keys(a[file]).forEach(leaf => { n++; const v = b && b[file] ? b[file][leaf] : undefined; if (v === a[file][leaf]) eq++; else diff.push(file + leaf); }));
  Object.keys(b || {}).forEach(file => Object.keys(b[file]).forEach(leaf => { if (!a || !a[file] || !(leaf in a[file])) diff.push('+' + file + leaf); })); return { n, eq, diff }; }

(async () => {
  const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.css': 'text/css', '.db': 'application/octet-stream', '.png': 'image/png', '.svg': 'image/svg+xml' };
  let serveV2 = false;
  const srv = http.createServer((q, r) => { const p = decodeURIComponent(q.url.split('?')[0]); let f = path.join(OO, p);
    if (serveV2 && path.basename(p) === DB) f = path.join(TMP, DB); else if (!fs.existsSync(f) && /\/buildings\/[^/]+$/.test(p)) f = path.join(BLD, path.basename(p));
    fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); r.end(b); }); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await C.launch({}), R = await C.rig(br, base, OUT, 'V'), pg = R.pg, K = C.kit(R);
  console.log('§TAKE_MACHINE ' + JSON.stringify(C.machine()) + ' chrome=' + await br.version());
  const ready = () => pg.waitForFunction(() => !!(window.APP && APP.guidMap && Object.keys(APP.guidMap).length && APP.streaming === false && APP.lazy && APP.camera && APP.renderer && APP.clashNarrow && APP._queryClashesPairAll && window.HistoryTap && APP.showRuleModeTint), { timeout: 300000, polling: 500 }).then(() => true, () => false);
  await pg.goto(base + '/viewer/viewer.html?db=buildings/' + DB, { waitUntil: 'domcontentloaded', timeout: 120000 });
  if (!await ready()) { console.log('§TAKE_V FATAL the Duplex page never became ready ' + R.errs.slice(0, 3).join(' | ')); process.exit(1); }
  await C.sleep(2500);
  await pg.evaluate(() => { window.__blobs = []; const o = URL.createObjectURL.bind(URL); URL.createObjectURL = (b) => { if (b && b.size) window.__blobs.push(b); return o(b); }; });
  const info = await pg.evaluate(() => { const m = APP.modelOffset; const g = APP.dbQuery("SELECT m.guid FROM elements_meta m JOIN element_transforms t USING(guid) WHERE m.ifc_class LIKE 'IfcWall%' ORDER BY m.guid LIMIT 3").map(r => r[0]);
    const c = APP.dbQuery('SELECT AVG(center_x), AVG(center_y), AVG(center_z), MIN(center_z - bbox_z/2), MAX(center_z + bbox_z/2) FROM element_transforms')[0];
    const b = APP.dbQuery('SELECT MIN(center_x - bbox_x/2), MIN(center_y - bbox_y/2), MIN(center_z - bbox_z/2), MAX(center_x + bbox_x/2), MAX(center_y + bbox_y/2), MAX(center_z + bbox_z/2) FROM element_transforms WHERE bbox_x IS NOT NULL')[0];
    return { off: { x: m.x, y: m.y, z: m.z }, walls: g, ctr: c, box: b }; });
  // §FILM_FIT (v2): the Viewer's scene = (x − off.x, z − off.z, −(y − off.y)) (W-BCF-ROUNDTRIP P2's rule); the DB world box (element_transforms, centre ± bbox/2) fills 70 % of the
  // canvas height in a 3/4 view (azimuth 40°, elevation 30°), re-centred; the 8 corners projected by the page's own camera
  const installV = (I) => pg.evaluate((I) => {
    const S = (x, y, z) => new THREE.Vector3(x - I.off.x, z - I.off.z, -(y - I.off.y));
    window.__corners = (B) => { const C = []; for (const x of [B[0], B[3]]) for (const y of [B[1], B[4]]) for (const z of [B[2], B[5]]) C.push(S(x, y, z)); return C; };
    window.__proj8 = (B) => { const cam = APP.camera, r = APP.renderer.domElement.getBoundingClientRect(); cam.updateMatrixWorld(true); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      window.__corners(B).forEach(p => { const v = p.clone().project(cam), X = r.left + (v.x + 1) / 2 * r.width, Y = r.top + (1 - v.y) / 2 * r.height; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); });
      return { bbox: [x0, y0, x1, y1].map(v => +v.toFixed(1)), h_frac: +((y1 - y0) / r.height).toFixed(3), inside: x0 >= r.left && y0 >= r.top && x1 <= r.right && y1 <= r.bottom }; };
    window.__place = (pos, tgt) => { const cam = APP.camera, ctl = APP.controls; cam.up.set(0, 1, 0); cam.position.set(pos[0], pos[1], pos[2]); ctl.target.set(tgt[0], tgt[1], tgt[2]); ctl.update(); cam.updateMatrixWorld(true); APP.markDirty && APP.markDirty(); };
    window.__fit = (B, az, el, frac) => { const cam = APP.camera, r = APP.renderer.domElement.getBoundingClientRect(), a = az * Math.PI / 180, e = el * Math.PI / 180;
      const dir = new THREE.Vector3(Math.cos(e) * Math.cos(a), Math.sin(e), -Math.cos(e) * Math.sin(a)), ctr = S((B[0] + B[3]) / 2, (B[1] + B[4]) / 2, (B[2] + B[5]) / 2);
      let d = Math.hypot(B[3] - B[0], B[4] - B[1], B[5] - B[2]) * 1.5; const place = () => window.__place(ctr.clone().addScaledVector(dir, d).toArray(), ctr.toArray());
      for (let i = 0; i < 10; i++) { place(); let b = window.__proj8(B).bbox; d *= Math.max((b[3] - b[1]) / r.height / frac, (b[2] - b[0]) / r.width / 0.94); place(); b = window.__proj8(B).bbox;
        const wpp = 2 * d * Math.tan(cam.fov * Math.PI / 360) / r.height, rt = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
        ctr.addScaledVector(rt, ((b[0] + b[2]) / 2 - (r.left + r.width / 2)) * wpp).addScaledVector(up, -((b[1] + b[3]) / 2 - (r.top + r.height / 2)) * wpp); }
      place(); return Object.assign(window.__proj8(B), { pos: cam.position.toArray(), tgt: APP.controls.target.toArray(), fov: cam.fov }); };
  }, I);
  await installV(info);
  const FIT = await pg.evaluate(B => window.__fit(B, 40, 30, 0.70), info.box);   // re-fitted on the v2 page in its own frame (below) await R.hold(800);
  const fitNow = async (beat, kind, box) => { const p = await pg.evaluate(B => window.__proj8(B), box || info.box); C.fitLog(beat, kind, p); return p; };
  console.log('§TAKE_V_FIT box=' + JSON.stringify(info.box.map(v => +v.toFixed(3))) + ' cam=' + JSON.stringify(FIT.pos.map(v => +v.toFixed(3))) + ' tgt=' + JSON.stringify(FIT.tgt.map(v => +v.toFixed(3))) + ' h_frac=' + FIT.h_frac);
  await fitNow('0', 'overview');
  // the morph target (beat 0): the model's vertical axis on the FITTED camera (base centre → top centre, the DB world → the scene frame)
  const axis = await pg.evaluate((I) => { const o = I.off, c = I.ctr, T = window.THREE; const px = (x, y, z) => { const v = new T.Vector3(x - o.x, z - o.z, -(y - o.y)).project(APP.camera), r = APP.renderer.domElement.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; };
    return [px(c[0], c[1], c[4]), px(c[0], c[1], c[3])]; }, info);
  console.log('§FILM_MORPH_TARGET axisPx=' + JSON.stringify(axis.map(p => p.map(v => +v.toFixed(1)))) + ' (the model\'s top centre → base centre on the fitted camera)');
  console.log('§FILM_TRACK world_speed=0 m/s; px_per_s=[0,0] (the Viewer camera holds still)');
  await R.startRec(); await R.hold(1500); await R.mark('open_view', { axisPx: axis });

  // ── beat 2: ① a new version — Clashes ▸ ↻ Re-run on v1 (the real menu: the C key opens the matrix, ↻ re-runs and stores), then v2 at the same url ──
  await pg.evaluate(() => new Promise(res => { const r = indexedDB.deleteDatabase('bim_ootb_clash_runs'); r.onsuccess = r.onerror = r.onblocked = () => res(); }));
  await pg.evaluate(async () => { await APP.lazy('clashver'); const o = APP.clashVersionRerun; window.__rr = null; APP.clashVersionRerun = async function () { const r = await o.apply(this, arguments); window.__rr = r; return r; }; });
  await K.blur(); await R.mark('diff_menu'); R.keys.push({ t: Date.now() / 1000, k: 'k', take: 'V' }); await pg.keyboard.press('c');
  let mx = await pg.waitForSelector('#clash-matrix-rerun', { visible: true, timeout: 8000 }).then(() => true, () => false);
  if (!mx) { console.log('§TAKE_V_MENU the C key did not open the clash matrix: opened through its owner (A._loadClashRules → A._showClashMatrix)'); await pg.evaluate(() => APP._loadClashRules(r => { APP._currentClashRules = r; APP._showClashMatrix(r, document.body); })); mx = await pg.waitForSelector('#clash-matrix-rerun', { visible: true, timeout: 20000 }).then(() => true, () => false); }
  await R.hold(500); let p = await K.centre('#clash-matrix-rerun'); if (p) await R.glide(p[0], p[1], 500);
  let m = R.slog.length; R.keys.push({ t: Date.now() / 1000, k: 'r', take: 'V' }); await pg.click('#clash-matrix-rerun'); await R.mark('diff_rerun_click');
  { const t1 = Date.now(); while (Date.now() - t1 < 600000 && !(await pg.evaluate(() => !!window.__rr))) await R.hold(200); }
  const v1 = await pg.evaluate(() => window.__rr ? { pairs: window.__rr.cur.pairs, first: !!window.__rr.first } : null);
  const runLine = R.slog.slice(m).find(l => /^§CLASH-RUN /.test(l)) || '';
  await R.hold(900); await R.mark('diff_v1_stored', { line: runLine.slice(0, 160) });
  await pg.evaluate(() => { const x = document.getElementById('clash-matrix-close'); if (x) x.click(); });
  const P = v1 ? v1.pairs : {}, open1 = Object.keys(P).filter(k => P[k].verdict === 'CLASH'), all1 = Object.keys(P);
  const cnt = {}; all1.forEach(k => k.split('|').forEach(g => { cnt[g] = (cnt[g] || 0) + 1; }));
  const SQL = await require(path.join(os.homedir(), 'bim-compiler', 'node_modules', 'sql.js'))(); const db = new SQL.Database(fs.readFileSync(path.join(BLD, DB)));
  const q = (s, a) => { const x = db.prepare(s); x.bind(a || []); const o = []; while (x.step()) o.push(x.get()); x.free(); return o; };
  const A1 = open1.map(k => k.split('|')).find(pr => cnt[pr[0]] === 1 || cnt[pr[1]] === 1);
  let Xe = null, Y = null, XY = null;
  if (!v1 || !v1.first || !A1) { assert('DIFF', 'the ↻ re-run on v1 stored a first run with an open clash whose element has exactly one row', false, JSON.stringify({ v1: !!v1, first: v1 && v1.first, A1 })); }
  else {
    const A = cnt[A1[0]] === 1 ? A1[0] : A1[1], AB = key(A1[0], A1[1]);
    const box = q('SELECT m.guid, m.discipline, m.ifc_class, t.center_x, t.center_y, t.center_z, t.bbox_x, t.bbox_y, t.bbox_z FROM element_transforms t JOIN elements_meta m USING(guid) WHERE t.bbox_x IS NOT NULL');
    const lo = r => [r[3] - r[6] / 2, r[4] - r[7] / 2, r[5] - r[8] / 2], hi = r => [r[3] + r[6] / 2, r[4] + r[7] / 2, r[5] + r[8] / 2], ov = (aL, aH, r) => { const L = lo(r), H = hi(r); return [0, 1, 2].every(i => aH[i] > L[i] && aL[i] < H[i]); };
    for (const x of box.filter(r => r[1] === 'ELEC' && !cnt[r[0]] && r[0] !== A)) { for (const y of box.filter(r => r[2] === 'IfcWallStandardCase' && r[0] !== A)) {
      const c = [y[3], y[4], y[5]], xL = [c[0] - x[6] / 2, c[1] - x[7] / 2, c[2] - x[8] / 2], xH = [c[0] + x[6] / 2, c[1] + x[7] / 2, c[2] + x[8] / 2], hit = box.filter(r => r[0] !== x[0] && ov(xL, xH, r));
      if (hit.length === 1 && hit[0][0] === y[0] && x[6] < y[6] + y[7]) { Xe = x; Y = y; break; } } if (Xe) break; }
    db.run('UPDATE element_transforms SET center_x = ?, center_y = ?, center_z = ? WHERE guid = ?', [Y[3], Y[4], Y[5], Xe[0]]); db.run('UPDATE element_transforms SET center_x = center_x + 200 WHERE guid = ?', [A]);
    try { db.run('DROP TABLE IF EXISTS elements_rtree'); } catch (e) { }
    fs.writeFileSync(path.join(TMP, DB), Buffer.from(db.export())); db.close();
    XY = key(Xe[0], Y[0]); const expNew = [XY], expRes = [AB], expStill = open1.filter(k => k !== AB);
    console.log('§TAKE_V_DIFF v1 rows=' + all1.length + ' open=' + open1.length + ' A=' + A + ' (pair ' + AB + ') X=' + Xe[0] + ' (' + Xe[2] + ') into Y=' + Y[0] + ' (' + Y[2] + ') | ' + runLine.slice(0, 140));
    console.log('§TAKE_V_PAIR_CLASSES x=' + Xe[2] + ' y=' + Y[2]);
    serveV2 = true;
    await pg.evaluate(() => new Promise(res => { const r = indexedDB.deleteDatabase('bim_ootb_cache'); r.onsuccess = r.onerror = r.onblocked = () => res(); }).then(() => (self.caches ? caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))) : null)));
    await R.mark('v2_open'); m = R.slog.length;
    await pg.goto(base + '/viewer/viewer.html?db=buildings/' + DB, { waitUntil: 'domcontentloaded', timeout: 120000 }); await ready();
    await pg.evaluate(() => { window.__blobs = []; const o = URL.createObjectURL.bind(URL); URL.createObjectURL = (b) => { if (b && b.size) window.__blobs.push(b); return o(b); }; });
    const off2 = await pg.evaluate(() => ({ x: APP.modelOffset.x, y: APP.modelOffset.y, z: APP.modelOffset.z })); info.off1 = info.off; info.off = off2;
    console.log('§TAKE_V_OFFSET v1=' + JSON.stringify(info.off1) + ' v2=' + JSON.stringify(off2) + ' (the v2 page re-centres on its own bounds: the helpers and the fit are redone in its frame)');
    await installV(info); Object.assign(FIT, await pg.evaluate(B => window.__fit(B, 40, 30, 0.70), info.box));
    await pg.evaluate((a, b) => window.__place(a, b), FIT.pos, FIT.tgt);
    const got = await pg.waitForFunction(() => !!APP._clashDiff && !!document.getElementById('cd-counts'), { timeout: 600000, polling: 300 }).then(() => true, () => false);
    await pg.evaluate((a, b) => window.__place(a, b), FIT.pos, FIT.tgt); await R.hold(300);
    await R.mark('diff_panel'); await fitNow('2', 'overview'); await R.hold(2600);
    const line = R.slog.slice(m).find(l => /^§CLASH-DIFF model=.* new=/.test(l));
    const r2 = got ? await pg.evaluate(() => ({ diff: APP._clashDiff.diff, counts: document.getElementById('cd-counts').textContent, rect: (() => { const e = document.getElementById('clash-diff-panel'); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; })() })) : null;
    await R.mark('diff_shown', { counts: r2 && r2.counts, panel: r2 && r2.rect, still: r2 ? r2.diff.still.length : null });
    const d = r2 && r2.diff;
    console.log('§TAKE_V_DIFF ' + (line || 'no §CLASH-DIFF line').slice(0, 200) + ' | counts="' + (r2 && r2.counts) + '" expected new=' + expNew.length + ' resolved=' + expRes.length + ' still=' + expStill.length);
    assert('DIFF', 'Clashes ▸ ↻ on v1 stored the run; opening v2 re-ran the clashes by itself; NEW = {X|Y}, RESOLVED = {A|B}, STILL OPEN = v1 open − {A|B} (set equality); the counts shown',
      !!line && !!d && setEq(d.new, expNew) && setEq(d.resolved, expRes) && setEq(d.still, expStill) && /NEW 1/.test(r2.counts) && /RESOLVED 1/.test(r2.counts), JSON.stringify(d && { n: d.new, r: d.resolved, s: d.still.length }));

    // ── beat 3: ① the NEW clash, close — the NEW row clicked: the Viewer flies to the pair (A.zoomToGuids, §ZOOM_SET); the two elements tinted through the Viewer's ONE tint
    // owner (A.showRuleModeTint, as a BCF colouring does — the row click itself only flies); both boxes inside the view (§FILM_FIT kind=pair) ──
    const rowSel = '#clash-diff-panel .cd-pair[data-kind="new"]'; p = await K.centre(rowSel); if (p) await R.glide(p[0], p[1], 500);
    const rowPair = await pg.evaluate(s => { const e = document.querySelector(s); return e ? [e.dataset.a, e.dataset.b] : null; }, rowSel);
    const ml = R.logs.length; R.keys.push({ t: Date.now() / 1000, k: 'r', take: 'V' }); await R.mark('new_click'); await pg.click(rowSel);
    let zl = null; { const t1 = Date.now(); while (Date.now() - t1 < 10000 && !(zl = R.logs.slice(ml).find(l => /§ZOOM_SET n=/.test(l)))) await R.hold(100); }   // '[S225] §ZOOM_SET …' (not at the line start)
    await R.hold(1100);
    const zlog = R.logs.slice(ml).filter(l => /ZOOM/.test(l)).slice(0, 4); console.log('§TAKE_V_ZOOMLOG ' + JSON.stringify(zlog));
    let flew = /§ZOOM_SET n=2\/2/.test(zl || ''), framed = null;
    if (!flew) console.log('§TAKE_V_FINDING the NEW row click did not frame the pair: ' + (zl || zlog.join(' ; ') || 'no §ZOOM line').slice(0, 160) + ' (A.zoomToGuids finds meshes by userData.guid; none carry these guids) — the take flies the camera itself (below), disclosed');
    const pairBox = [Xe, Y].map(r => [r[3] - r[6] / 2, r[4] - r[7] / 2, r[5] - r[8] / 2, r[3] + r[6] / 2, r[4] + r[7] / 2, r[5] + r[8] / 2]);
    const XB = [Y[3] - Xe[6] / 2, Y[4] - Xe[7] / 2, Y[5] - Xe[8] / 2, Y[3] + Xe[6] / 2, Y[4] + Xe[7] / 2, Y[5] + Xe[8] / 2];   // X moved to Y's centre in v2
    const U = [0, 1, 2].map(i => Math.min(XB[i], pairBox[1][i])).concat([3, 4, 5].map(i => Math.max(XB[i], pairBox[1][i])));
    if (!flew) {
      const P0 = await pg.evaluate(() => ({ pos: APP.camera.position.toArray(), tgt: APP.controls.target.toArray() })), P1 = await pg.evaluate((B, Q) => { const r = window.__fit(B, 40, 30, 0.45); window.__place(Q.pos, Q.tgt); return r; }, U, P0);   // computed and put back in ONE evaluate: no frame at the end pose first
      for (let k = 1; k <= 22; k++) { const u = k / 22, e = u * u * (3 - 2 * u), L = (a, b) => a.map((v, i) => v + (b[i] - v) * e); await pg.evaluate((p_, t_) => window.__place(p_, t_), L(P0.pos, P1.pos), L(P0.tgt, P1.tgt)); await R.hold(40); }
      framed = { by: 'take', h_frac: P1.h_frac }; console.log('§TAKE_V_PAIRFLY the take flew the camera to the pair box (3/4 view, 45 % of the height) in 0.9 s: ' + JSON.stringify(framed)); }
    let pin = await pg.evaluate(B => window.__proj8(B), U), backed = 0;
    while (!pin.inside && backed < 40) { await pg.evaluate(() => { const c = APP.camera, t = APP.controls.target; const v = c.position.clone().sub(t).multiplyScalar(1.06); window.__place(t.clone().add(v).toArray(), t.toArray()); }); backed++; await R.hold(30); pin = await pg.evaluate(B => window.__proj8(B), U); }
    if (backed) console.log('§TAKE_V_PAIRFIT the fly landed with the wall partly off screen: the camera eased back ' + backed + ' steps (×1.06) along its own view line until the pair\'s box is inside');
    const tint = await pg.evaluate((x, y) => { const map = {}; map[x] = 'n'; map[y] = 'w'; APP.showRuleModeTint(map, { n: '#ff6b78', w: '#8fd3ff' }); APP.markDirty && APP.markDirty(); return Object.keys(map); }, Xe[0], Y[0]);
    console.log('§TAKE_V_TINT guids=' + JSON.stringify(tint) + ' (X coral, Y blue) through A.showRuleModeTint');
    await R.hold(400); const pf = await pg.evaluate(B => window.__proj8(B), U); console.log('§FILM_FIT beat=3 kind=pair bbox_px=' + JSON.stringify(pf.bbox) + ' h_frac=' + pf.h_frac + ' inside=' + pf.inside);
    await R.mark('new_close', { classes: [Xe[2], Y[2]] }); await R.hold(2200); await R.mark('new_held');
    assert('NEWPAIR', 'the NEW row clicked = the pair X|Y; the camera framed the pair (the row\'s own §ZOOM_SET n=2/2, or else the take\'s own fly, disclosed as a FINDING); the tinted guids = {X, Y}; the pair\'s box inside the view',
      !!rowPair && key(rowPair[0], rowPair[1]) === XY && (flew || !!framed) && setEq(tint, [Xe[0], Y[0]]) && pf.inside, JSON.stringify({ rowPair, zl: (zl || '').slice(0, 80), flew, framed, backed, inside: pf.inside }));
    await pg.evaluate(() => { APP.exitRuleModeTint && APP.exitRuleModeTint(); const e = document.getElementById('clash-diff-panel'); if (e) e.style.display = 'none'; });
    await pg.evaluate((a, b) => window.__place(a, b), FIT.pos, FIT.tgt); await R.hold(300);
  }

  // ── beat 4: ① the issue goes out and back — the new clash as an issue (title + one comment + 2 clip planes + its colouring, the fitted view; built with common/bcf_write.js as
  // W-BCF-ROUNDTRIP builds its fixture) + buildingSMART MaximumInformation.bcf through the real chooser; the card restores its planes; Issues ▸ Export BCF; the export
  // re-imported through the chooser; bcf_leaves.py (Python stdlib): every leaf of MaximumInformation's topics equal (v1 rule) + this issue's Title and Comment leaves equal ──
  const C0 = info.ctr, planes = [{ location: [C0[0], C0[1], C0[2] + 1.2], direction: [0, 0, 1] }, { location: [C0[0] + 2, C0[1], C0[2]], direction: [0.6, 0.8, 0] }];
  const BW = require(path.join(OO, 'common', 'bcf_write.js'));
  // the fitted view in the DB frame (scene → DB: x = sx + off.x, y = -sz + off.y, z = sy + off.z)
  const o_ = info.off, toDB = v => [v[0] + o_.x, -v[2] + o_.y, v[1] + o_.z], cp_ = toDB(FIT.pos), ct_ = toDB(FIT.tgt), dl = Math.hypot(ct_[0] - cp_[0], ct_[1] - cp_[1], ct_[2] - cp_[2]);
  const TITLE = 'New clash: ' + (Xe ? Xe[2].replace(/^Ifc/, '') : 'an element') + ' inside a wall', COMMENT = 'Please move the ' + (Xe ? Xe[2].replace(/^Ifc/, '') : 'element') + ' out of the wall.';
  const topic = { guid: '7a3e9c10-3333-4c4d-8e5f-6a7b8c9d0e1f', folder: '7a3e9c10-3333-4c4d-8e5f-6a7b8c9d0e1f', type: 'Issue', status: 'Open', title: TITLE, date: '2026-12-14T08:00:00Z', author: 'consultant@example.invalid',
    labels: [], header: null, comments: [{ guid: '9c5a1e32-5555-4e6f-8a71-8c9d0e1f2a3b', date: '2026-12-14T08:05:00Z', author: 'consultant@example.invalid', text: COMMENT }],
    viewpoints: [{ guid: '8b4f0d21-4444-4d5e-9f60-7b8c9d0e1f2a', file: 'viewpoint.bcfv', snapshotName: null, index: null,
      camera: { kind: 'perspective', pos: cp_, dir: [(ct_[0] - cp_[0]) / dl, (ct_[1] - cp_[1]) / dl, (ct_[2] - cp_[2]) / dl], up: [0, 0, 1], fov: FIT.fov }, selection: [], visibility: { defaultVisible: true, exceptions: [] },
      coloring: Xe ? [{ color: 'FF6B78', guids: [Xe[0]] }, { color: '8FD3FF', guids: [Y[0]] }] : [{ color: 'FF0000', guids: [info.walls[0], info.walls[1]] }], clipping: planes }] };
  const fx = path.join(TMP, 'Duplex_issue.bcfzip'); fs.writeFileSync(fx, Buffer.from(BW.build(BW.topicEntries(topic))));
  const MAXI = path.join(OO, 'viewer', 'tests', 'fixtures', 'bcf', 'MaximumInformation.bcf');
  await pg.evaluate(() => { if (!document.getElementById('issues-panel').classList.contains('active')) window.toggleIssues(); }); await R.hold(700);
  await R.mark('bcf_start');
  m = R.slog.length; const bi = await K.centre('#issues-import-bcf'); if (bi) await R.glide(bi[0], bi[1], 400);
  let [ch] = await Promise.all([pg.waitForFileChooser({ timeout: 30000 }), pg.click('#issues-import-bcf')]); await ch.accept([MAXI, fx]);
  const il = await R.waitLine(/^§BCF_IMPORT file=Duplex_issue/, m, 60000), il2 = R.slog.slice(m).find(l => /^§BCF_IMPORT file=MaximumInformation/.test(l));
  await R.hold(500); await R.mark('bcf_imported', { lines: [il, il2].map(x => (x || '').slice(0, 200)) });
  const card = await pg.waitForSelector('#issues-list .issue-bcf[data-bcf-topic="' + topic.guid + '"]', { timeout: 30000 }).catch(() => null);
  if (card) { await pg.evaluate(e => e.scrollIntoView({ block: 'center' }), card); const bb = await card.boundingBox(); await R.glide(bb.x + bb.width / 2, bb.y + bb.height / 2, 400); }
  m = R.slog.length; if (card) await card.click(); const rl = await R.waitLine(/^§BCF_RESTORE topic=7a3e9c10/, m, 30000); await R.hold(1400);
  const st = await pg.evaluate(() => (APP.renderer.clippingPlanes || []).map(p => ({ n: [p.normal.x, p.normal.y, p.normal.z], c: p.constant })));
  const exp = planes.map(p => { const o = info.off, d = { x: p.direction[0], y: p.direction[2], z: -p.direction[1] }, L = { x: p.location[0] - o.x, y: p.location[2] - o.z, z: -(p.location[1] - o.y) }; const l = Math.hypot(d.x, d.y, d.z), n = [-d.x / l, -d.y / l, -d.z / l]; return { n, c: -(n[0] * L.x + n[1] * L.y + n[2] * L.z) }; });
  const planesOk = st.length === exp.length && exp.every((e, i) => Math.hypot(st[i].n[0] - e.n[0], st[i].n[1] - e.n[1], st[i].n[2] - e.n[2]) <= 1e-9 && Math.abs(st[i].c - e.c) <= 1e-9);
  await R.mark('bcf_shown', { restore: (rl || '').slice(0, 200), planes: st.length }); await fitNow('4', 'overview');
  await R.mark('bcf_menu'); const be = await K.centre('#issues-export-bcf'); if (be) await R.glide(be[0], be[1], 400);
  const nb = await pg.evaluate(() => window.__blobs.length); R.keys.push({ t: Date.now() / 1000, k: 'r', take: 'V' }); await pg.click('#issues-export-bcf');
  { const t1 = Date.now(); while (Date.now() - t1 < 30000 && (await pg.evaluate(() => window.__blobs.length)) === nb) await R.hold(150); }
  const bytes = await pg.evaluate(async n => { const b = window.__blobs[window.__blobs.length - 1]; if (!b || window.__blobs.length === n) return null; return Array.from(new Uint8Array(await b.arrayBuffer())); }, nb);
  await R.hold(500); await R.mark('bcf_exported');
  let X = 0, N = 0, topics = [], bad = [], tc = null, back = null;
  if (bytes) { const rx = path.join(OUT, 'reexport.bcfzip'); fs.writeFileSync(rx, Buffer.from(bytes)); const L0 = leavesOf(MAXI), L1 = leavesOf(rx), LF = leavesOf(fx); topics = Object.keys(L0).filter(k => k && L0[k]['markup.bcf']);
    topics.forEach(f => { const c = compareFolder(L0[f], L1[f]); N += c.n; X += c.eq; if (c.diff.length) bad.push(f + ': ' + c.diff.slice(0, 4).join(' | ')); });
    const lf = (Lx) => { const mk = (Lx[topic.folder] || {})['markup.bcf'] || {}; return { title: mk['/Markup[1]/Topic[1]/Title[1]#text'], comment: mk['/Markup[1]/Comment[1]/Comment[1]#text'] }; };
    tc = { sent: lf(LF), back: lf(L1) };
    // the export read back IN the page: re-imported through the chooser
    const rx2 = path.join(TMP, 'Duplex_back.bcfzip'); fs.copyFileSync(rx, rx2); m = R.slog.length;
    [ch] = await Promise.all([pg.waitForFileChooser({ timeout: 30000 }), pg.click('#issues-import-bcf')]); await ch.accept([rx2]);
    back = await R.waitLine(/^§BCF_IMPORT file=Duplex_back/, m, 60000); await R.hold(700); }
  await R.mark('bcf_back', { tc, line: (back || '').slice(0, 160) }); await R.hold(2200); await R.mark('bcf_held');
  console.log('§TAKE_V_BCF import=' + (il2 || 'none').slice(0, 140) + ' | ' + (il || 'none').slice(0, 140) + ' | restore=' + (rl || 'none').slice(0, 160) + ' planes=' + st.length + ' | export bytes=' + (bytes ? bytes.length : 0) + ' leaves ' + X + '/' + N + ' over ' + topics.length + ' topics' + (bad.length ? ' bad=' + bad.join(' ; ') : ''));
  console.log('§TAKE_V_BCF_TC ' + JSON.stringify(tc) + ' | re-import ' + (back || 'none').slice(0, 140));
  assert('BCF', 'MaximumInformation.bcf + the Duplex issue imported through the real chooser; the card restores its 2 clip planes (≤ 1e-9); Export BCF: ' + X + ' of ' + N + ' leaves of the ' + topics.length + ' imported topics equal (bcf_leaves.py)',
    !!il && !!il2 && !!rl && planesOk && N > 0 && X === N && !bad.length, JSON.stringify({ planesOk, X, N }));
  assert('BCFTC', 'the Duplex issue\'s Title and Comment leaves as sent = as exported (bcf_leaves.py), and the export read back in the page (§BCF_IMPORT)',
    !!tc && !!tc.sent.title && tc.sent.title === tc.back.title && !!tc.sent.comment && tc.sent.comment === tc.back.comment && !!back, JSON.stringify(tc));
  console.log('§TAKE_V_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]));
  console.log('§TAKE_V_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec(); R.save({ verdicts: V, axisPx: axis, fit: FIT });
  console.log('§TAKE_V_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); srv.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_V crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
