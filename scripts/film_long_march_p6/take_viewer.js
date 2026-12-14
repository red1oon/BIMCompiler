// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy", take V (prompts/FILM_REVIT_LONG_MARCH.md PART VI STORYBOARD v1, beats 0b / 3 / 4): the Viewer, Duplex.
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
  const br = await C.launch({}), R = await C.rig(br, base, OUT, 'V'), pg = R.pg;
  console.log('§TAKE_MACHINE ' + JSON.stringify(C.machine()) + ' chrome=' + await br.version());
  const ready = () => pg.waitForFunction(() => !!(window.APP && APP.guidMap && Object.keys(APP.guidMap).length && APP.streaming === false && APP.lazy && APP.camera && APP.renderer && APP.clashNarrow && APP._queryClashesPairAll && window.HistoryTap && APP.showRuleModeTint), { timeout: 300000, polling: 500 }).then(() => true, () => false);
  await pg.goto(base + '/viewer/viewer.html?db=buildings/' + DB, { waitUntil: 'domcontentloaded', timeout: 120000 });
  if (!await ready()) { console.log('§TAKE_V FATAL the Duplex page never became ready ' + R.errs.slice(0, 3).join(' | ')); process.exit(1); }
  await C.sleep(2500);
  await pg.evaluate(() => { window.__blobs = []; const o = URL.createObjectURL.bind(URL); URL.createObjectURL = (b) => { if (b && b.size) window.__blobs.push(b); return o(b); }; });
  const info = await pg.evaluate(() => { const m = APP.modelOffset; const g = APP.dbQuery("SELECT m.guid FROM elements_meta m JOIN element_transforms t USING(guid) WHERE m.ifc_class LIKE 'IfcWall%' ORDER BY m.guid LIMIT 3").map(r => r[0]);
    const c = APP.dbQuery('SELECT AVG(center_x), AVG(center_y), AVG(center_z), MIN(center_z - bbox_z/2), MAX(center_z + bbox_z/2) FROM element_transforms')[0]; return { off: { x: m.x, y: m.y, z: m.z }, walls: g, ctr: c }; });
  // the morph target: the model's vertical axis (base centre → top centre in the DB's world frame → the scene frame (x, z, -y) less the offset → this camera)
  const axis = await pg.evaluate((I) => { const o = I.off, c = I.ctr, T = window.THREE; const px = (x, y, z) => { const v = new T.Vector3(x - o.x, z - o.z, -(y - o.y)).project(APP.camera), r = APP.renderer.domElement.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; };
    return [px(c[0], c[1], c[4]), px(c[0], c[1], c[3])]; }, info);
  console.log('§FILM_MORPH_TARGET axisPx=' + JSON.stringify(axis.map(p => p.map(v => +v.toFixed(1)))) + ' (the model\'s top centre → base centre, element boxes, projected by the page camera) cam=' + JSON.stringify(await pg.evaluate(() => [APP.camera.position.x, APP.camera.position.y, APP.camera.position.z].map(v => +v.toFixed(3)))));
  console.log('§FILM_TRACK world_speed=0 m/s; px_per_s=[0,0] (the Viewer camera holds still)');
  await R.startRec(); await R.hold(1500); await R.mark('open_view', { axisPx: axis });

  // ── V.BCF ──
  const C0 = info.ctr, planes = [{ location: [C0[0], C0[1], C0[2] + 1.2], direction: [0, 0, 1] }, { location: [C0[0] + 2, C0[1], C0[2]], direction: [0.6, 0.8, 0] }];
  const BW = require(path.join(OO, 'common', 'bcf_write.js'));
  const topic = { guid: '7a3e9c10-3333-4c4d-8e5f-6a7b8c9d0e1f', folder: '7a3e9c10-3333-4c4d-8e5f-6a7b8c9d0e1f', type: 'Issue', status: 'Open', title: 'Duplex: check the walls at the stair', date: '2026-12-14T08:00:00Z', author: 'consultant@example.invalid',
    labels: [], comments: [], header: null, viewpoints: [{ guid: '8b4f0d21-4444-4d5e-9f60-7b8c9d0e1f2a', file: 'viewpoint.bcfv', snapshotName: null, index: null,
      camera: { kind: 'perspective', pos: [C0[0] + 15, C0[1] - 15, C0[2] + 10], dir: [-0.6396, 0.6396, -0.4264], up: [0, 0, 1], fov: 60 }, selection: [], visibility: { defaultVisible: true, exceptions: [] },
      coloring: [{ color: 'FF0000', guids: [info.walls[0], info.walls[1]] }, { color: '00C853', guids: [info.walls[2]] }], clipping: planes }] };
  const fx = path.join(TMP, 'Duplex_issue.bcfzip'); fs.writeFileSync(fx, Buffer.from(BW.build(BW.topicEntries(topic))));
  const MAXI = path.join(OO, 'viewer', 'tests', 'fixtures', 'bcf', 'MaximumInformation.bcf');
  await pg.evaluate(() => { if (!document.getElementById('issues-panel').classList.contains('active')) window.toggleIssues(); }); await R.hold(900);
  await R.mark('bcf_start');
  let m = R.slog.length; const bi = await C.kit(R).centre('#issues-import-bcf'); if (bi) await R.glide(bi[0], bi[1], 500);
  const [ch] = await Promise.all([pg.waitForFileChooser({ timeout: 30000 }), pg.click('#issues-import-bcf')]); await ch.accept([MAXI, fx]);
  const il = await R.waitLine(/^§BCF_IMPORT file=Duplex_issue/, m, 60000), il2 = R.slog.slice(m).find(l => /^§BCF_IMPORT file=MaximumInformation/.test(l));
  await R.hold(700); await R.mark('bcf_imported', { lines: [il, il2].map(x => (x || '').slice(0, 200)) });
  const card = await pg.waitForSelector('#issues-list .issue-bcf[data-bcf-topic="' + topic.guid + '"]', { timeout: 30000 }).catch(() => null);
  if (card) { await pg.evaluate(e => e.scrollIntoView({ block: 'center' }), card); const bb = await card.boundingBox(); await R.glide(bb.x + bb.width / 2, bb.y + bb.height / 2, 500); }
  m = R.slog.length; if (card) await card.click(); const rl = await R.waitLine(/^§BCF_RESTORE topic=7a3e9c10/, m, 30000); await R.hold(1600);
  const st = await pg.evaluate(() => (APP.renderer.clippingPlanes || []).map(p => ({ n: [p.normal.x, p.normal.y, p.normal.z], c: p.constant })));
  const exp = planes.map(p => { const o = info.off, d = { x: p.direction[0], y: p.direction[2], z: -p.direction[1] }, L = { x: p.location[0] - o.x, y: p.location[2] - o.z, z: -(p.location[1] - o.y) }; const l = Math.hypot(d.x, d.y, d.z), n = [-d.x / l, -d.y / l, -d.z / l]; return { n, c: -(n[0] * L.x + n[1] * L.y + n[2] * L.z) }; });
  const planesOk = st.length === exp.length && exp.every((e, i) => Math.hypot(st[i].n[0] - e.n[0], st[i].n[1] - e.n[1], st[i].n[2] - e.n[2]) <= 1e-9 && Math.abs(st[i].c - e.c) <= 1e-9);
  await R.mark('bcf_shown', { restore: (rl || '').slice(0, 200), planes: st.length });
  const be = await C.kit(R).centre('#issues-export-bcf'); if (be) await R.glide(be[0], be[1], 500);
  const nb = await pg.evaluate(() => window.__blobs.length); await pg.click('#issues-export-bcf');
  { const t1 = Date.now(); while (Date.now() - t1 < 30000 && (await pg.evaluate(() => window.__blobs.length)) === nb) await R.hold(150); }
  const bytes = await pg.evaluate(async n => { const b = window.__blobs[window.__blobs.length - 1]; if (!b || window.__blobs.length === n) return null; return Array.from(new Uint8Array(await b.arrayBuffer())); }, nb);
  await R.hold(900); await R.mark('bcf_exported');
  let X = 0, N = 0, topics = [], bad = [];
  if (bytes) { const rx = path.join(OUT, 'reexport.bcfzip'); fs.writeFileSync(rx, Buffer.from(bytes)); const L0 = leavesOf(MAXI), L1 = leavesOf(rx); topics = Object.keys(L0).filter(k => k && L0[k]['markup.bcf']);
    topics.forEach(f => { const c = compareFolder(L0[f], L1[f]); N += c.n; X += c.eq; if (c.diff.length) bad.push(f + ': ' + c.diff.slice(0, 4).join(' | ')); }); }
  console.log('§TAKE_V_BCF import=' + (il2 || 'none').slice(0, 140) + ' | ' + (il || 'none').slice(0, 140) + ' | restore=' + (rl || 'none').slice(0, 160) + ' planes=' + st.length + ' | export bytes=' + (bytes ? bytes.length : 0) + ' leaves ' + X + '/' + N + ' over ' + topics.length + ' topics' + (bad.length ? ' bad=' + bad.join(' ; ') : ''));
  assert('BCF', 'MaximumInformation.bcf + a Duplex issue imported through the real chooser; the Duplex card restores its 2 clip planes (≤ 1e-9); Export BCF: ' + X + ' of ' + N + ' leaves of the ' + topics.length + ' imported topics equal (bcf_leaves.py)',
    !!il && !!il2 && !!rl && planesOk && N > 0 && X === N && !bad.length, JSON.stringify({ planesOk, X, N }));

  // ── V.DIFF ──
  await pg.evaluate(() => { if (document.getElementById('issues-panel').classList.contains('active')) window.toggleIssues(); });
  await pg.evaluate(() => new Promise(res => { const r = indexedDB.deleteDatabase('bim_ootb_clash_runs'); r.onsuccess = r.onerror = r.onblocked = () => res(); }));
  const v1 = await pg.evaluate(async () => { await APP.lazy('clashver'); const r = await APP.clashVersionRerun({ show: false }); return { pairs: r.cur.pairs, model: r.cur.model }; });
  const P = v1.pairs, open1 = Object.keys(P).filter(k => P[k].verdict === 'CLASH'), all1 = Object.keys(P);
  const cnt = {}; all1.forEach(k => k.split('|').forEach(g => { cnt[g] = (cnt[g] || 0) + 1; }));
  const SQL = await require(path.join(os.homedir(), 'bim-compiler', 'node_modules', 'sql.js'))(); const db = new SQL.Database(fs.readFileSync(path.join(BLD, DB)));
  const q = (s, a) => { const x = db.prepare(s); x.bind(a || []); const o = []; while (x.step()) o.push(x.get()); x.free(); return o; };
  const A1 = open1.map(k => k.split('|')).find(pr => cnt[pr[0]] === 1 || cnt[pr[1]] === 1);
  if (!A1) { assert('DIFF', 'no open clash whose element has exactly one row', false); }
  else {
    const A = cnt[A1[0]] === 1 ? A1[0] : A1[1], AB = key(A1[0], A1[1]);
    const box = q('SELECT m.guid, m.discipline, m.ifc_class, t.center_x, t.center_y, t.center_z, t.bbox_x, t.bbox_y, t.bbox_z FROM element_transforms t JOIN elements_meta m USING(guid) WHERE t.bbox_x IS NOT NULL');
    const lo = r => [r[3] - r[6] / 2, r[4] - r[7] / 2, r[5] - r[8] / 2], hi = r => [r[3] + r[6] / 2, r[4] + r[7] / 2, r[5] + r[8] / 2], ov = (aL, aH, r) => { const L = lo(r), H = hi(r); return [0, 1, 2].every(i => aH[i] > L[i] && aL[i] < H[i]); };
    let Xe = null, Y = null;
    for (const x of box.filter(r => r[1] === 'ELEC' && !cnt[r[0]] && r[0] !== A)) { for (const y of box.filter(r => r[2] === 'IfcWallStandardCase' && r[0] !== A)) {
      const c = [y[3], y[4], y[5]], xL = [c[0] - x[6] / 2, c[1] - x[7] / 2, c[2] - x[8] / 2], xH = [c[0] + x[6] / 2, c[1] + x[7] / 2, c[2] + x[8] / 2], hit = box.filter(r => r[0] !== x[0] && ov(xL, xH, r));
      if (hit.length === 1 && hit[0][0] === y[0] && x[6] < y[6] + y[7]) { Xe = x; Y = y; break; } } if (Xe) break; }
    db.run('UPDATE element_transforms SET center_x = ?, center_y = ?, center_z = ? WHERE guid = ?', [Y[3], Y[4], Y[5], Xe[0]]); db.run('UPDATE element_transforms SET center_x = center_x + 200 WHERE guid = ?', [A]);
    try { db.run('DROP TABLE IF EXISTS elements_rtree'); } catch (e) { }
    fs.writeFileSync(path.join(TMP, DB), Buffer.from(db.export())); db.close();
    const XY = key(Xe[0], Y[0]), expNew = [XY], expRes = [AB], expStill = open1.filter(k => k !== AB);
    console.log('§TAKE_V_DIFF v1 rows=' + all1.length + ' open=' + open1.length + ' A=' + A + ' (pair ' + AB + ') X=' + Xe[0] + ' (' + Xe[2] + ') into Y=' + Y[0]);
    serveV2 = true;
    await pg.evaluate(() => new Promise(res => { const r = indexedDB.deleteDatabase('bim_ootb_cache'); r.onsuccess = r.onerror = r.onblocked = () => res(); }).then(() => (self.caches ? caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))) : null)));
    await R.mark('v2_open'); m = R.slog.length;
    await pg.goto(base + '/viewer/viewer.html?db=buildings/' + DB, { waitUntil: 'domcontentloaded', timeout: 120000 }); await ready();
    const got = await pg.waitForFunction(() => !!APP._clashDiff && !!document.getElementById('cd-counts'), { timeout: 600000, polling: 300 }).then(() => true, () => false);
    await R.mark('diff_panel'); await R.hold(2600);
    const line = R.slog.slice(m).find(l => /^§CLASH-DIFF model=.* new=/.test(l));
    const r2 = got ? await pg.evaluate(() => ({ diff: APP._clashDiff.diff, counts: document.getElementById('cd-counts').textContent, rect: (() => { const e = document.getElementById('clash-diff-panel'); if (!e) return null; const b = e.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height }; })() })) : null;
    await R.mark('diff_shown', { counts: r2 && r2.counts, panel: r2 && r2.rect, still: r2 ? r2.diff.still.length : null });
    const d = r2 && r2.diff;
    console.log('§TAKE_V_DIFF ' + (line || 'no §CLASH-DIFF line').slice(0, 200) + ' | counts="' + (r2 && r2.counts) + '" expected new=' + expNew.length + ' resolved=' + expRes.length + ' still=' + expStill.length);
    assert('DIFF', 'opening v2 re-ran the clashes by itself; NEW = {X|Y}, RESOLVED = {A|B}, STILL OPEN = v1 open − {A|B} (set equality); the counts shown',
      !!line && !!d && setEq(d.new, expNew) && setEq(d.resolved, expRes) && setEq(d.still, expStill) && /NEW 1/.test(r2.counts) && /RESOLVED 1/.test(r2.counts), JSON.stringify(d && { n: d.new, r: d.resolved, s: d.still.length }));
  }
  console.log('§TAKE_V_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]));
  console.log('§TAKE_V_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec(); R.save({ verdicts: V, axisPx: axis });
  console.log('§TAKE_V_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); srv.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_V crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
