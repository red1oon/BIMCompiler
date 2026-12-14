// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy" v2, take R (prompts/FILM_REVIT_LONG_MARCH.md PART VI v2 STORYBOARD, beats 8 / 9): THE WIN, the closed
// round trip on Duplex. NVIDIA GPU, under `flock /tmp/claude-1000/gpu.lock` + the browser lock, alone. Asserted HERE, live:
//   R.CONVERT  the drawings = Duplex_ARC.ifc's std2d sheet set with its markings (plans 1:50, the rest 1:100), made in node EXACTLY as bim-ootb modeller/tests/
//              witness_roundtrip_closed.js resident() makes them; Open ▸ DXF in the real Modeller with those files through the real chooser → Convert → the model on
//              screen; the page's inserts per class (§DXF counts, state.last.counts) = node's convert of the same files (dxf2bim_import.js), class by class
//   R.RT       the witness itself, re-run inside this take (log kept as logs/take_R_witness.log): every Duplex row §PASS (walls, doors, windows, slabs, roofs, grid,
//              footings, levels, stairs, lap-2 grid, second lap), none FAIL
//   R.LAP      the second lap as the witness runs it (secondLap: the re-imported model → our IFC writer → extracted → one interior wall +0.5 m, W-SHEET-GRADE moveArm with
//              the kept rows), its verdict PASS; the composed sheets before / after written by OUR PDF writer (sheet_pdf.js) and rendered (pdftoppm, 72 dpi): the changed
//              pixels are COMPUTED (a diff) and their box logged — nothing drawn by hand
// v2: the converted model FITTED (3/4 view, the same azimuth / elevation as take M's original; §FILM_FIT), then framed in the LEFT half exactly as take M frames the original (compose pastes it on the right of the split).
// Read take_R.log after every run; the exit code is not evidence.   usage: OO=<bim-ootb worktree> node take_roundtrip.js <out dir>
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process'), crypto = require('crypto');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(OUT, { recursive: true });
const M = path.join(OO, 'modeller'), D = path.join(M, 'dxf2bim') + '/';
let pass = 0, fail = 0; const V = {};
const assert = (k, n, ok, x) => { V[k] = !!ok; if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + 'R ' + k + ' ' + n + (x ? '  ' + String(x).slice(0, 700) : '')); console.log('§TAKE_R_VERDICT ' + k + '=' + (ok ? 'PASS' : 'FAIL')); };

(async () => {
  // ── the drawings (node, the witness's resident() lines) ──
  const WebIFC = require('web-ifc'), SQL = await require('sql.js')();
  const Core = require(D + 'ifc_extract_core.js'), S = require(D + 'std2d.js'), Mk = require(D + 'std2d_marks.js'), MK = require(D + 'dxf2marks.js'), B = require(D + 'dxf2bim.js'), SHC = require(D + 'dxf2shell_config.js');
  const DxfParser = require(path.join(M, 'lib/dxf-parser.js')), I = require(path.join(M, 'dxf2bim_import.js')), hashHex = s => crypto.createHash('sha256').update(s).digest('hex');
  const api = new WebIFC.IfcAPI(); await api.Init(); const sdb = new SQL.Database();
  await Core.extractToDb({ WebIFC, ifcApi: api, ifcData: new Uint8Array(fs.readFileSync(path.join(OO, 'IFC', 'Duplex_ARC.ifc'))), db: Core.sqljsDb(sdb), Buf: Core.browserBuf, buildingName: 'DUPLEX', sourceName: 'Duplex_ARC.ifc', log: () => {} });
  const q = sql => { const r = sdb.exec(sql); return r.length ? r[0].values.map(v => Object.fromEntries(r[0].columns.map((c, i) => [c, v[i]]))) : []; };
  const R50 = S.writeStdSet(q, 'DUPLEX', { scale: 50 }), R100 = S.writeStdSet(q, 'DUPLEX', { scale: 100 });
  const D50 = Mk.deriveMarks(R50, { B, DxfParser, hashHex, MK, SHC }, { set: 'DUPLEX' }), D100 = Mk.deriveMarks(R100, { B, DxfParser, hashHex, MK, SHC }, { set: 'DUPLEX' });
  const files = Object.keys(D100.files).sort().map(n => ({ name: n, text: /_FLOOR_/.test(n) && D50.files[n] ? D50.files[n] : D100.files[n] }));
  const SET = path.join(OUT, 'set'); fs.mkdirSync(SET, { recursive: true }); files.forEach(f => fs.writeFileSync(path.join(SET, f.name), f.text));
  const out = I.convert(I.readSheets(files), {}), nodeBy = {}; out.els.forEach(e => { nodeBy[e.class] = (nodeBy[e.class] || 0) + 1; });
  out.ST.forEach(st => (st.after || []).forEach(o => { if (o.op_type === 'DXF_OPENING') { const k = 'opening:' + o.params.kind; nodeBy[k] = (nodeBy[k] || 0) + 1; } }));
  console.log('§TAKE_R_SET sheets=' + files.length + ' (' + files.map(f => f.name).join(',') + ') node convert els=' + out.els.length + ' by class=' + JSON.stringify(nodeBy));

  // ── the second lap (node, the witness's secondLap lines + its moveArm) — the composed sheets captured for the picture ──
  const X = require(path.join(M, 'dxf2ifc.js')), SC = require(path.join(M, 'sheet_compose.js')), SP = require(path.join(M, 'sheet_pdf.js'));
  const els = X.fromEls(out.els, out.ST), built = await X.build(els, { api, WebIFC, name: 'Duplex re-imported' });
  const api2 = new WebIFC.IfcAPI(); await api2.Init(); const db2 = new SQL.Database();
  await Core.extractToDb({ WebIFC, ifcApi: api2, ifcData: built.bytes, db: Core.sqljsDb(db2), Buf: Core.browserBuf, buildingName: 'DUPLEX', sourceName: 'Duplex_reimported.ifc', log: () => {} });
  const q2 = sql => { const x = db2.exec(sql); return x.length ? x[0].values.map(v => Object.fromEntries(x[0].columns.map((c, i) => [c, v[i]]))) : []; };
  const R2 = S.writeStdSet(q2, 'DUPLEX'), PLAN = {}; Object.keys(R2.files).filter(n => /_FLOOR_/.test(n)).forEach(n => { PLAN[n.replace('DUPLEX_', '').replace('_std.dxf', '')] = 50; });
  const views = Object.keys(PLAN).map(id => ({ id, scale: PLAN[id], text: S.writeStdSet(q2, 'DUPLEX', { scale: 50 }).files[`DUPLEX_${id}_std.dxf`] })), sheet = SC.compose(views, { paper: null });
  const comp = []; const SCw = Object.assign({}, SC, { compose: (...a) => { const r = SC.compose(...a); comp.push(r); return r; } });
  const lapLines = []; let lapOk = null;
  const W = require(path.join(M, 'tests', 'witness_sheet_grade_lib.js'));
  await W.moveArm({ sdb: db2, SQL, S, SC: SCw, sheet, prefix: 'DUPLEX', PLAN, project: null, id: 'RT Duplex second lap', say: s => { lapLines.push(s); console.log('§TAKE_R_LAP ' + s.slice(0, 300)); },
    ok: (id, issue, c, m) => { lapOk = (lapOk === null ? true : lapOk) && !!c; console.log('§TAKE_R_LAP ' + (c ? 'PASS ' : 'FAIL ') + id + ' | ' + String(m).slice(0, 300)); }, na: (id, why) => { lapOk = false; console.log('§TAKE_R_LAP INCONCLUSIVE ' + id + ' ' + why); }, M, ROOT: OO });
  let lapPix = null;
  if (comp.length >= 2) {
    let PD = require(path.join(OO, 'common/pdfwriter/pdfkit.standalone.js')); if (PD.default) PD = PD.default;
    const font = new Uint8Array(fs.readFileSync(path.join(OO, 'common/pdfwriter/fonts/LiberationSans-Regular.ttf')));
    const lg = console.log, wn = console.warn; console.warn = () => { };
    for (const [k, shp] of [['before', comp[0]], ['after', comp[1]]]) { const by = await SP.render(shp, { PDFDocument: PD, font, penOf: d => SC.penOf(d, shp.lineGroup), date: new Date(Date.UTC(2026, 11, 14)) });
      fs.writeFileSync(path.join(OUT, 'lap_' + k + '.pdf'), Buffer.from(by)); cp.spawnSync('pdftoppm', ['-r', '72', '-png', '-singlefile', path.join(OUT, 'lap_' + k + '.pdf'), path.join(OUT, 'lap_' + k)]); }
    console.log = lg; console.warn = wn;
    const r = cp.spawnSync('python3', ['-c', `
import sys, json, numpy as np
from PIL import Image
a = np.asarray(Image.open(sys.argv[1]).convert('L'), np.int16); b = np.asarray(Image.open(sys.argv[2]).convert('L'), np.int16)
if a.shape != b.shape: print(json.dumps({'error': 'size'})); sys.exit()
d = np.abs(a - b) > 40; ys, xs = np.nonzero(d)
print(json.dumps({'size': [a.shape[1], a.shape[0]], 'changed': int(d.sum()), 'box': [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())] if len(xs) else None}))`, path.join(OUT, 'lap_before.png'), path.join(OUT, 'lap_after.png')], { encoding: 'utf8' });
    try { lapPix = JSON.parse(r.stdout.trim()); } catch (e) { lapPix = { error: r.stderr.slice(-200) }; }
    console.log('§TAKE_R_LAP_PIXELS ' + JSON.stringify(lapPix) + ' (72 dpi renders of OUR PDF writer\'s before / after sheets; changed = |Δgrey| > 40)');
  }

  // ── the page: Open ▸ DXF with the drawings → Convert → the model ──
  const Sv = await C.serve(OO), base = 'http://127.0.0.1:' + Sv.port, br = await C.launch({});
  const R = await C.rig(br, base, OUT, 'R'), pg = R.pg, K = C.kit(R);
  console.log('§TAKE_MACHINE ' + JSON.stringify(C.machine()) + ' chrome=' + await br.version());
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 });
  await pg.waitForFunction('window.__sceneReady===true && window.DxfImportUI && window.Bonsai', { timeout: 180000 });
  await pg.evaluate(() => { window.DxfImportUI.state.arrangeOnOpen = false; });
  await R.startRec(); await R.hold(800); await R.mark('rt_start');
  await R.mark('rt_menu'); let p = await K.centre('#b-open'); await R.glide(p[0], p[1], 400); await pg.click('#b-open'); await pg.waitForSelector('#m-open-panel .mo-row[data-key="__dxf"]', { visible: true });
  p = await K.centre('#m-open-panel .mo-row[data-key="__dxf"]'); if (p) await R.glide(p[0], p[1], 400);
  R.keys.push({ t: Date.now() / 1000, k: 'r', take: 'R' }); const [ch] = await Promise.all([pg.waitForFileChooser(), pg.click('#m-open-panel .mo-row[data-key="__dxf"]')]); await ch.accept(files.map(f => path.join(SET, f.name))); await R.mark('rt_chosen');
  await pg.waitForFunction('window.DxfImportUI.state.gate && window.DxfMetaEditor && !window.DxfMetaEditor.state.busy', { timeout: 300000 }).catch(() => { });
  await R.hold(1500); await R.mark('rt_sheets');
  await pg.waitForFunction('window.DxfImportUI.state.gate && window.DxfImportUI.state.gate.ok', { timeout: 120000 }).catch(() => { });
  await pg.click('#dm-close').catch(() => { }); await R.hold(300);
  p = await K.centre('#dxf-convert'); if (p) await R.glide(p[0], p[1], 400); const m = R.slog.length; R.keys.push({ t: Date.now() / 1000, k: 'r', take: 'R' }); await R.mark('rt_convert_press'); await pg.click('#dxf-convert');
  await pg.waitForFunction('window.DxfImportUI.state.last && window.DxfImportUI.state.last.nInserts > 0', { timeout: 300000 }).catch(() => { });
  await R.settle(m, 240000); await K.still(); await C.installHelpers(pg);
  await C.foldOutliner(pg); await R.hold(300);
  const BOX = await C.modelBoxM(pg), FIT = await C.fitM(pg, BOX, 40, 30, 0.70); await K.camCut(FIT.pos, FIT.tgt); await R.hold(600);
  console.log('§TAKE_R_FIT box=' + JSON.stringify(BOX.map(v => +v.toFixed(3))) + ' cam=' + JSON.stringify(FIT.pos.map(v => +v.toFixed(3))) + ' h_frac=' + FIT.h_frac);
  await R.mark('rt_model'); C.fitLog('8', 'overview', await C.proj8M(pg, BOX)); await R.hold(900);
  const FITR = await C.fitM(pg, BOX, 40, 30, 0.70, { cx: 0.25, wmax: 0.47 });   /* framed in the LEFT half exactly as take M frames the original (the right half off-axis spreads the box: 0.494); compose pastes this half on the right */ await K.camCut(FITR.pos, FITR.tgt); await R.hold(500);   /* camCut: a selection fly after the convert must not move it after (v2 first take: 0.494) */ C.fitLog('8s', 'overview', await C.proj8M(pg, BOX));
  await R.mark('rt_split'); await R.hold(2500); await R.mark('rt_split_end');
  await pg.evaluate((a, b) => window.__dc.look(a, b), FIT.pos, FIT.tgt); await R.hold(400);
  // a slow turn round the converted model (the fitted camera, its target kept)
  const cam0 = await K.camNow(); await R.mark('rt_orbit_start');
  for (let k = 0; k <= 60; k++) { const a = (k / 60) * 0.5, c = cam0.pos, t = cam0.tgt, dx = c[0] - t[0], dy = c[1] - t[1];
    await pg.evaluate((pp, tt) => window.__dc.look(pp, tt), [t[0] + dx * Math.cos(a) - dy * Math.sin(a), t[1] + dx * Math.sin(a) + dy * Math.cos(a), c[2]], t); await R.hold(45); }
  await R.hold(600); await R.mark('rt_orbit_end');
  const last = await pg.evaluate(() => { const L = window.DxfImportUI.state.last, G = window.DxfImportUI.state.gate; if (!L || !G || !G.R) return null; const by = {};
    G.R.els.forEach(e => { by[e.class] = (by[e.class] || 0) + 1; }); G.R.ST.forEach(st => (st.after || []).forEach(o => { if (o.op_type === 'DXF_OPENING') { const k = 'opening:' + o.params.kind; by[k] = (by[k] || 0) + 1; } }));
    return { n: L.nInserts, counts: L.counts, by }; });
  const pageBy = last ? last.by : {};
  const cl = R.slog.slice(m).find(l => /counts=\{/.test(l)) || '';
  console.log('§TAKE_R_CONVERT page inserts=' + (last && last.n) + ' (shown: ' + JSON.stringify(last && last.counts) + ') the page\'s convert by class=' + JSON.stringify(pageBy) + ' | node=' + JSON.stringify(nodeBy) + ' | ' + cl.slice(0, 200));
  const sameAll = !!last && Object.keys(nodeBy).every(k => pageBy[k] === nodeBy[k]), extra = Object.keys(pageBy).filter(k => !(k in nodeBy));
  const extraOk = extra.every(k => (k === 'IfcDoor' && pageBy[k] <= nodeBy['opening:door']) || (k === 'IfcWindow' && pageBy[k] <= nodeBy['opening:window']));
  assert('CONVERT', 'Open ▸ DXF with Duplex\'s drawing set (' + files.length + ' sheets) → Convert: the page\'s own convert (state.gate.R) = node\'s convert of the same files (the witness\'s reader) for every class and opening kind node reads; the page adds only door / window bodies from the project library, never more than the openings',
    sameAll && extraOk, JSON.stringify({ pageBy, nodeBy, extra }));
  console.log('§TAKE_R_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]) + ' first=' + JSON.stringify(R.outside.slice(0, 3)));
  console.log('§TAKE_R_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec(); await br.close(); await Sv.close();

  // ── the witness itself, re-run inside the take ──
  const wl = path.join(path.dirname(require.main.filename), 'logs', 'take_R_witness.log');
  cp.spawnSync('node', [path.join(M, 'tests', 'witness_roundtrip_closed.js')], { cwd: OO, env: Object.assign({}, process.env, { NODE_PATH: process.env.NODE_PATH }), stdio: ['ignore', fs.openSync(wl, 'w'), fs.openSync(wl, 'a')], timeout: 3000000 });
  const WL = fs.readFileSync(wl, 'utf8').split('\n'), dup = WL.filter(l => /^§(PASS|FAIL|INCONCLUSIVE) RT Duplex /.test(l));
  const rows = dup.map(l => { const mm = /^§(\w+) RT Duplex ([^|]+?) \|.*?\| (.*)$/.exec(l); return mm ? { verdict: mm[1], row: mm[2].trim(), m: mm[3].slice(0, 80) } : null; }).filter(Boolean);
  rows.forEach(r => console.log('§TAKE_R_RT ' + r.verdict + ' ' + r.row + ' | ' + r.m));
  assert('RT', 'W-ROUNDTRIP-CLOSED re-run inside the take: every Duplex row PASS (' + rows.filter(r => r.verdict === 'PASS').length + ' of ' + rows.length + ')', rows.length >= 10 && rows.every(r => r.verdict === 'PASS'), rows.map(r => r.row + '=' + r.verdict).join(', '));
  assert('LAP', 'the second lap (one wall +0.5 m on the round-tripped model): moveArm PASS, the before / after sheets from OUR PDF writer differ only in a computed box', lapOk === true && !!lapPix && !lapPix.error && lapPix.changed > 0, JSON.stringify(lapPix));
  R.save({ verdicts: V, fit: FIT, rows, nodeBy, pageBy, lapPix, lap: lapLines.slice(0, 6) });
  console.log('§TAKE_R_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_R crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
