// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy" v3 SPLICE, take V3 (prompts/FILM_REVIT_LONG_MARCH.md §PART VI BUILD RESULT v3): ONLY beat 3 re-taken.
// Copied from scripts/film_long_march_p6v2/take_viewer.js (beats 0 / 2 unchanged as the way in; beat 4 BCF not recorded: v2's segment is reused).
// v3 change (owner 2026-12-15, "Yes to the zoom correction splice"): the NEW row's click drives the Viewer's OWN pair view — bim-ootb #4048 (viewer v2013):
// clash_versions.js row click → measure.js A._flyToClashPair → its 2 s camera flight + its red / blue pair overlays, logging §CLASH_PAIR_VIEW. v2's scripted fly
// (§TAKE_V_PAIRFLY) and the take's own tint (A.showRuleModeTint) are REMOVED. Asserted here (NEWPAIR3): the row = the pair X|Y; §CLASH_PAIR_VIEW present=2/2 with
// sel = {X, Y} (the app's own tint); the camera reached the line's target; framed = W-CLASH-DIFF's rule (target inside the pair's box, both centres in the view).
// NVIDIA GPU, under `flock /tmp/claude-1000/gpu.lock` + the browser lock, alone. Read take_V3.log after every run; the exit code is not evidence.
// usage: OO=<bim-ootb worktree> node take_viewer.js <out dir>   (the out dir's take_V.json is renamed take_V3.json by run_take3.sh)
'use strict';
const path = require('path'), fs = require('fs'), os = require('os'), http = require('http'), cp = require('child_process');
const C = require('../film_long_march_p6v2/take_common');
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

    // ── beat 3 (v3): ① the NEW clash, close — the NEW row clicked: the app's OWN pair view (A._flyToClashPair: the flight + the red / blue overlays), nothing scripted ──
    // warm-up (v3, measured: on a cold page the click's first frame came 3.69 s late, so the app's 2 s flight was never seen): the renderer state the pair view switches on
    // (local clipping → every program recompiles) is switched on BEFORE the beat's window, then held; the camera and the overlays stay the app's. WARM=0 turns it off.
    if (process.env.WARM !== '0') { const tw = Date.now(); await pg.evaluate(() => { APP.renderer.localClippingEnabled = true; APP.markDirty && APP.markDirty(); }); await R.hold(3000); console.log('§TAKE_V3_WARM localClippingEnabled=true held ' + (Date.now() - tw) + ' ms before the window'); }
    const rowSel = '#clash-diff-panel .cd-pair[data-kind="new"]'; p = await K.centre(rowSel); if (p) await R.glide(p[0], p[1], 500);
    const rowPair = await pg.evaluate(s => { const e = document.querySelector(s); return e ? [e.dataset.a, e.dataset.b] : null; }, rowSel);
    const ml = R.logs.length; R.keys.push({ t: Date.now() / 1000, k: 'r', take: 'V' }); await R.mark('new_click'); const tClick = Date.now(); await pg.click(rowSel);
    let pv = null; { const t1 = Date.now(); while (Date.now() - t1 < 10000 && !(pv = R.logs.slice(ml).find(l => /§CLASH_PAIR_VIEW/.test(l)))) await R.hold(50); }
    console.log('§TAKE_V3_PAIRVIEW ' + (pv || 'no §CLASH_PAIR_VIEW line'));
    const tm = pv && /target=([-\d.]+),([-\d.]+),([-\d.]+)/.exec(pv), tgt = tm ? [+tm[1], +tm[2], +tm[3]] : null; let arrived = false, tArr = null;
    if (tgt) { const t1 = Date.now(); while (Date.now() - t1 < 20000) { const t = await pg.evaluate(() => [APP.controls.target.x, APP.controls.target.y, APP.controls.target.z]);
      if ([0, 1, 2].every(j => Math.abs(t[j] - tgt[j]) < 0.01)) { arrived = true; tArr = Date.now(); break; } await R.hold(50); } }
    const fl = await pg.evaluate(() => ({ id: APP._camFlyId })); console.log('§TAKE_V3_ARRIVE arrived=' + arrived + ' after_ms=' + (tArr ? tArr - tClick : 'n/a') + ' target=' + JSON.stringify(tgt) + ' flyId=' + fl.id);
    await R.hold(150);
    const pairBox = [Xe, Y].map(r => [r[3] - r[6] / 2, r[4] - r[7] / 2, r[5] - r[8] / 2, r[3] + r[6] / 2, r[4] + r[7] / 2, r[5] + r[8] / 2]);
    const XB = [Y[3] - Xe[6] / 2, Y[4] - Xe[7] / 2, Y[5] - Xe[8] / 2, Y[3] + Xe[6] / 2, Y[4] + Xe[7] / 2, Y[5] + Xe[8] / 2];   // X moved to Y's centre in v2
    const U = [0, 1, 2].map(i => Math.min(XB[i], pairBox[1][i])).concat([3, 4, 5].map(i => Math.max(XB[i], pairBox[1][i])));
    // framed (W-CLASH-DIFF's rule, viewer/tests/witness_clash_diff.js view()): the camera target inside the pair's box (scene frame), both element centres inside the view (NDC)
    const fr = await pg.evaluate((boxes) => { const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity], ndc = [];
      APP.camera.updateMatrixWorld();
      boxes.forEach(r => { const c = [(r[0] + r[3]) / 2, (r[1] + r[4]) / 2, (r[2] + r[5]) / 2];
        for (let i = 0; i < 8; i++) { const q = APP.ifc2three(i & 1 ? r[3] : r[0], i & 2 ? r[4] : r[1], i & 4 ? r[5] : r[2]); [q.x, q.y, q.z].forEach((x, j) => { mn[j] = Math.min(mn[j], x); mx[j] = Math.max(mx[j], x); }); }
        const w = APP.ifc2three(c[0], c[1], c[2]); const v = new THREE.Vector3(w.x, w.y, w.z).project(APP.camera); ndc.push([v.x, v.y, v.z]); });
      const t = [APP.controls.target.x, APP.controls.target.y, APP.controls.target.z];
      const sel = Array.from(new Set((APP._clashHighlights || []).map(m => m.userData && m.userData.guid).filter(Boolean))).sort();
      return { t, mn, mx, ndc, sel, inBox: [0, 1, 2].every(j => t[j] >= mn[j] - 1e-3 && t[j] <= mx[j] + 1e-3), inView: ndc.every(n => Math.abs(n[0]) <= 1 && Math.abs(n[1]) <= 1 && n[2] > -1 && n[2] < 1) }; }, [XB, pairBox[1]]);
    const selOk = setEq(fr.sel, [Xe[0], Y[0]]) && /present=2\/2/.test(pv || '');
    console.log('§TAKE_V3_FRAMED inBox=' + fr.inBox + ' inView=' + fr.inView + ' ndc=' + JSON.stringify(fr.ndc.map(n => n.map(x => +x.toFixed(3)))) + ' sel=' + JSON.stringify(fr.sel) + ' (the app\'s own overlays) selOk=' + selOk);
    // the moved element (X at Y's centre) wholly in the view, every corner in front of the camera (ifc2three, the app's frame)
    const xv = await pg.evaluate((r) => { const P = []; APP.camera.updateMatrixWorld(); for (let i = 0; i < 8; i++) { const q = APP.ifc2three(i & 1 ? r[3] : r[0], i & 2 ? r[4] : r[1], i & 4 ? r[5] : r[2]);
      const v = new THREE.Vector3(q.x, q.y, q.z).project(APP.camera); P.push([v.x, v.y, v.z]); } return { ndc: P, inside: P.every(n => Math.abs(n[0]) <= 1 && Math.abs(n[1]) <= 1 && n[2] > -1 && n[2] < 1),
      h_frac: (Math.max(...P.map(n => n[1])) - Math.min(...P.map(n => n[1]))) / 2 }; }, XB);
    console.log('§TAKE_V3_XVIEW the moved element wholly in view=' + xv.inside + ' h_frac=' + xv.h_frac.toFixed(3) + ' ndc_x=' + Math.min(...xv.ndc.map(n => n[0])).toFixed(3) + '..' + Math.max(...xv.ndc.map(n => n[0])).toFixed(3) + ' ndc_y=' + Math.min(...xv.ndc.map(n => n[1])).toFixed(3) + '..' + Math.max(...xv.ndc.map(n => n[1])).toFixed(3));
    const pf = await pg.evaluate(B => window.__proj8(B), U); console.log('§FILM_FIT beat=3 kind=pair bbox_px=' + JSON.stringify(pf.bbox) + ' h_frac=' + pf.h_frac + ' inside=' + pf.inside + ' (by=app)');
    await R.mark('new_close', { classes: [Xe[2], Y[2]], pairview: (pv || '').slice(0, 300) });
    // v2's beat-3 window was 4.642 s (click − 0.4 s … held): hold so that click − 0.4 s … held = 4.64 s, at least 1.6 s after the arrival
    await R.hold(Math.max(1600, 4240 - (Date.now() - tClick))); await R.mark('new_held');
    { const fr_ = R.frames.map(f => f.ts).filter(t => t >= tClick / 1000 - 0.4 && t <= Date.now() / 1000); let g = 0, at = 0; for (let i = 1; i < fr_.length; i++) if (fr_[i] - fr_[i - 1] > g) { g = fr_[i] - fr_[i - 1]; at = fr_[i - 1] - tClick / 1000; }
      const nf = fr_.filter(t => t >= tClick / 1000 && t <= tArr / 1000).length, fl_s = (tArr - tClick) / 1000;
      // the flight is SEEN: >= 12 frames a second between the click and the arrival, and no hold longer than 0.4 s (measured cold: 3.69 s, the whole flight unseen)
      console.log('§TAKE_V3_FRAMEGAP frames=' + fr_.length + ' max_gap_s=' + g.toFixed(3) + ' at=' + at.toFixed(2) + 's after the click | flight ' + fl_s.toFixed(2) + ' s, ' + nf + ' frames (' + (nf / fl_s).toFixed(1) + ' fps)'); var gapOk = g <= 0.4 && nf / fl_s >= 12; }
    const flown = await pg.evaluate(() => APP._camFlyId); console.log('§TAKE_V3_NOMOVE flyId after hold=' + flown + ' (= ' + fl.id + ': no other camera move after the app\'s)');
    assert('NEWPAIR3', 'the NEW row clicked = the pair X|Y; the click drove the app\'s OWN pair view (§CLASH_PAIR_VIEW present=2/2, sel = {X, Y}: its red / blue overlays); the camera reached its target; framed: the target inside the pair\'s box, both centres in view, the moved element wholly in view; the flight recorded (>= 12 fps, no frame gap > 0.4 s); no scripted move',
      !!rowPair && key(rowPair[0], rowPair[1]) === XY && !!pv && arrived && selOk && fr.inBox && fr.inView && xv.inside && gapOk && flown === fl.id, JSON.stringify({ rowPair, arrived, ms: tArr ? tArr - tClick : null, selOk, inBox: fr.inBox, inView: fr.inView, xInside: xv.inside, gapOk, inside: pf.inside }));
  }
  console.log('§TAKE_V_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec(); R.save({ verdicts: V, axisPx: axis, fit: FIT });
  console.log('§TAKE_V_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); srv.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_V crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
