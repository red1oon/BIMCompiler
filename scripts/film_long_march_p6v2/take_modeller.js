// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy" v2, take M (prompts/FILM_REVIT_LONG_MARCH.md PART VI v2 STORYBOARD, beats 5 / 6 / 7 / 10): the Modeller,
// Open ▸ Duplex · ARC.ifc. NVIDIA GPU, under `flock /tmp/claude-1000/gpu.lock` + the browser lock, alone. The gestures are the witnesses' (bim-ootb modeller/tests/
// witness_ids_app.js P1/P3, witness_e2e_sheet.js E2, witness_palette_linkout.js F2/F4) — asserted HERE, live, on this recording:
//   M.IDS    Export ▸ "Check against IDS…", standards/ids/dxf2bim-evidence-1.ids through the real chooser → the page's report = ifctester's (modeller/tests/ids_oracle.py,
//            the witness's oracle + compare rule): every requirement the oracle judged has the same verdict + the same failing GlobalIds, or is "not checked" (listed), 0
//            different; then a failing "material" row clicked → §IDS-SELECT selected > 0
//   M.SHEET  Export ▸ 2D drawings: plan 1 at 1:50, "Compose sheet", "PDF" clicked, the download caught → pdfinfo page size = the §SHEET paper's mm (± 0.5 mm); pdftotext
//            holds "1:50" and a title-block value from the model (§SHEET_PROJECT); pdfimages: 0 raster images (a vector sheet); the PDF rendered (pdftoppm) for the film
//   M.FIND   Palette ▸ "Find on…": door, "900 x 2100" typed, NBS Source → ONE window.open('https://source.thenbs.com/', '_blank', noopener) (recorded, never followed),
//            §PALETTE-FIND query "door 900 × 2100 mm"; 0 requests to any provider host
// v2: the model FITTED (3/4 view, §FILM_FIT); each beat's menu call marked (<x>_menu); beat 6's GHOST: plan 1's grid lines (the 1:50 std2d DXF of Duplex_ARC.ifc, made in node
//   as take R makes the set) mapped mm → m at the cut height and projected by the page camera, beside the model's grid (std2d's §GRID positions from the model's walls) on the
//   same camera: every ghost grid line within ±3 px of its model grid line (§FILM_GHOST); the model placed in the LEFT half for the split frame.
// Read take_M.log after every run; the exit code is not evidence.   usage: OO=<bim-ootb worktree> node take_modeller.js <out dir>
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0; const V = {};
const assert = (k, n, ok, x) => { V[k] = !!ok; if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + 'M ' + k + ' ' + n + (x ? '  ' + String(x).slice(0, 600) : '')); console.log('§TAKE_M_VERDICT ' + k + '=' + (ok ? 'PASS' : 'FAIL')); };
const PY = require(path.join(OO, 'modeller', 'tests', 'pyenv.js'));
const IDS = path.join(OO, 'standards', 'ids', 'dxf2bim-evidence-1.ids'), IFC = path.join(OO, 'IFC', 'Duplex_ARC.ifc');
function oracle(idsF, ifcF) { const r = cp.spawnSync(PY, ['-I', path.join(OO, 'modeller', 'tests', 'ids_oracle.py'), idsF, ifcF], { encoding: 'utf8', maxBuffer: 1 << 26 }); try { return JSON.parse(r.stdout.trim().split('\n').pop()); } catch (e) { return { error: (r.stderr || '').slice(-300) }; } }
function compare(rep, O) { let N = 0, X = 0, K = 0, D = 0; const lines = [];
  O.specs.forEach((o, i) => { const s = rep.specs[i]; o.requirements.forEach((q, j) => { N++; const r = s && s.requirements[j]; if (!r) { D++; lines.push('spec ' + i + ' req ' + j + ' MISSING'); return; }
    if (r.verdict === 'not checked') { K++; lines.push('spec ' + i + ' req ' + j + ' not checked: ' + (r.why || '')); return; }
    if ((r.verdict === 'pass') === q.status && JSON.stringify(r.failed.slice().sort()) === JSON.stringify(q.failed)) X++; else { D++; lines.push('spec ' + i + ' req ' + j + ' DIFF ours=' + r.verdict + ' oracle=' + q.status); } }); });
  return { N, X, K, D, lines }; }
const sh = (cmd, args) => { const r = cp.spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1 << 26 }); return (r.stdout || '') + (r.stderr || ''); };

(async () => {
  const ORA = oracle(IDS, IFC); if (ORA.error) { console.log('§TAKE_M FATAL ifctester: ' + ORA.error); process.exit(2); }
  console.log('§TAKE_M_ORACLE tools=' + JSON.stringify(ORA.tools) + ' specs=' + ORA.specs.length);
  // ── the GHOST data (node): plan 1 at 1:50 from the IFC (take R's set lines), its A-GRID lines + labels and its wall lines; the model grid = std2d's §GRID lines ──
  const WebIFC = require('web-ifc'), SQLm = await require('sql.js')(), D2 = path.join(OO, 'modeller', 'dxf2bim') + '/';
  const Core = require(D2 + 'ifc_extract_core.js'), S2 = require(D2 + 'std2d.js'), DxfParser = require(path.join(OO, 'modeller', 'lib', 'dxf-parser.js'));
  const api = new WebIFC.IfcAPI(); await api.Init(); const sdb = new SQLm.Database();
  await Core.extractToDb({ WebIFC, ifcApi: api, ifcData: new Uint8Array(fs.readFileSync(IFC)), db: Core.sqljsDb(sdb), Buf: Core.browserBuf, buildingName: 'DUPLEX', sourceName: 'Duplex_ARC.ifc', log: () => {} });
  const qq = sql => { const r = sdb.exec(sql); return r.length ? r[0].values.map(v => Object.fromEntries(r[0].columns.map((c, i) => [c, v[i]]))) : []; };
  const cl0 = console.log, gl = []; console.log = (...a) => gl.push(a.join(' ')); let R50; try { R50 = S2.writeStdSet(qq, 'DUPLEX', { scale: 50 }); } finally { console.log = cl0; }
  const lgL = [].concat(R50.log && (R50.log.lines || R50.log) || [], gl).map(String).join('\n').split('\n');
  const MG = lgL.map(l => /§GRID (\S+) axis=([xy]) pos=([-\d.]+) m/.exec(l)).filter(Boolean).map(m_ => ({ label: m_[1], axis: m_[2], pos: +m_[3] }));
  const cutL = lgL.map(l => /§GRID_DRAWN storey='Level 1' cut_z=([\d.]+)/.exec(l)).find(Boolean), CUTZ = cutL ? +cutL[1] : null;
  const dxf = new DxfParser().parseSync(R50.files['DUPLEX_FLOOR_LEVEL_1_std.dxf']), ents = dxf.entities;
  const gtx = ents.filter(e => e.layer === 'A-GRID' && /TEXT/.test(e.type)).map(e => ({ t: e.text, p: e.startPoint || e.position }));
  const GL = ents.filter(e => e.layer === 'A-GRID' && e.type === 'LINE').map(e => { const a = e.vertices[0], b = e.vertices[1], vert = Math.abs(a.x - b.x) < 1e-6;
    const lab = gtx.filter(t => vert ? Math.abs(t.p.x - a.x) < 1 : Math.abs(t.p.y - a.y) < 1).map(t => t.t)[0]; return { label: lab, a: [a.x / 1000, a.y / 1000], b: [b.x / 1000, b.y / 1000] }; }).filter(g => g.label);
  const WL = ents.filter(e => /^A-WALL/.test(e.layer) && (e.type === 'LWPOLYLINE' || e.type === 'POLYLINE' || e.type === 'LINE')).map(e => (e.vertices || []).map(v => [v.x / 1000, v.y / 1000]).concat(e.shape || e.closed ? [[e.vertices[0].x / 1000, e.vertices[0].y / 1000]] : []));
  console.log('§TAKE_M_GHOST_SRC plan=DUPLEX_FLOOR_LEVEL_1_std.dxf (1:50, mm) cut_z=' + CUTZ + ' grid lines=' + GL.length + ' labels=' + JSON.stringify(GL.map(g => g.label)) + ' wall polylines=' + WL.length + ' | model grid (std2d §GRID)=' + JSON.stringify(MG));
  const S = await C.serve(OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({});
  const R = await C.rig(br, base, OUT, 'M'), pg = R.pg, K = C.kit(R);
  console.log('§TAKE_MACHINE ' + JSON.stringify(C.machine()) + ' chrome=' + await br.version());
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 });
  await pg.waitForFunction('window.__sceneReady===true && !!window.Bonsai', { timeout: 180000 });
  await pg.click('#b-open'); await C.sleep(300); await pg.click('#m-open-panel .mo-row[data-ifc="Duplex-IFC"]');
  await pg.waitForFunction(() => !!window.__lastIfcFile && window.Bonsai && window.Bonsai.group && window.Bonsai.group().children.length > 0, { timeout: 240000, polling: 500 });
  { let last = -1, same = 0; const t0 = Date.now(); while (Date.now() - t0 < 120000) { const n = await pg.evaluate(() => window.Bonsai.group().children.length); if (n === last) { if (++same >= 3) break; } else same = 0; last = n; await C.sleep(1000); } }
  await R.settle(0, 120000); await C.installHelpers(pg); await K.still();
  await pg.evaluate(() => { window.__dl = []; const o = URL.createObjectURL.bind(URL); URL.createObjectURL = (b) => { if (b && b.size) window.__dl.push(b); return o(b); };
    window.__opened = []; window.open = function (u, n, f) { window.__opened.push([String(u), String(n), String(f)]); return null; }; });
  await C.foldOutliner(pg); await C.sleep(400);
  const BOX = await C.modelBoxM(pg), FIT = await C.fitM(pg, BOX, 40, 30, 0.70); await R.hold(400);
  console.log('§TAKE_M_FIT box=' + JSON.stringify(BOX.map(v => +v.toFixed(3))) + ' cam=' + JSON.stringify(FIT.pos.map(v => +v.toFixed(3))) + ' h_frac=' + FIT.h_frac);
  const fitNow = async (beat) => { const p = await C.proj8M(pg, BOX); C.fitLog(beat, 'overview', p); return p; };
  await R.startRec(); await R.hold(1200); await R.mark('open_view'); await fitNow('0M');

  // ── M.IDS ──
  await R.mark('ids_start'); await R.mark('ids_menu'); let p = await K.centre('#b-export'); await R.glide(p[0], p[1], 500); await pg.click('#b-export'); await R.hold(500);
  p = await K.centre('#m-export-panel .me-row[data-key="ids"]'); if (p) await R.glide(p[0], p[1], 500);
  await R.mark('ids_row_click'); R.keys.push({ t: Date.now() / 1000, k: 'r', take: 'M' }); const [ch] = await Promise.all([pg.waitForFileChooser({ timeout: 60000 }), pg.click('#m-export-panel .me-row[data-key="ids"]')]); await ch.accept([IDS]);
  await pg.waitForFunction(() => window.__idsLast && window.__idsLast.report, { timeout: 240000, polling: 300 }).catch(() => { });
  await R.hold(1200); const panel = await K.rect('#ids-check-panel'); await R.mark('ids_report', { panel }); await fitNow('5');
  const rep = await pg.evaluate(() => window.__idsLast); const cmp = rep ? compare(rep.report, ORA) : null;
  const line = R.slog.filter(l => /^§IDS-CHECK file=/.test(l)).pop();
  cmp && cmp.lines.forEach(l => console.log('§TAKE_M_IDS ' + l));
  console.log('§TAKE_M_IDS ' + (line || 'no §IDS-CHECK line').slice(0, 220) + ' | of ' + (cmp && cmp.N) + ' requirements ifctester judged: same ' + (cmp && cmp.X) + ', not checked ' + (cmp && cmp.K) + ', different ' + (cmp && cmp.D));
  const fr = await pg.evaluate(() => { const el = Array.from(document.querySelectorAll('#ids-check-panel .ids-req[data-verdict="fail"]')).find(e => /material/.test(e.textContent)); if (!el) return null; el.scrollIntoView({ block: 'center' }); const b = el.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; });
  let sl = null; if (fr) { await R.glide(fr[0], fr[1], 500); const m = R.slog.length; await pg.mouse.click(fr[0], fr[1]); sl = await R.waitLine(/^§IDS-SELECT /, m, 20000); await R.hold(1800); }
  await R.mark('ids_select', { line: (sl || '').slice(0, 200) });
  assert('IDS', 'Check against IDS on the opened Duplex: of ' + (cmp && cmp.N) + ' requirements ifctester judged, ' + (cmp && cmp.X) + ' the same verdict + failing GlobalIds, ' + (cmp && cmp.K) + ' not checked, ' + (cmp && cmp.D) + ' different; a failing row selects its elements',
    !!cmp && cmp.N > 0 && cmp.D === 0 && cmp.X + cmp.K === cmp.N && cmp.X >= 1 && /source=opened/.test(line || '') && /selected=[1-9]/.test(sl || ''), (sl || 'no select line').slice(0, 160));
  await pg.evaluate(() => { const x = document.querySelector('#ids-check-panel [data-act="close"], #ids-check-panel .x, #ids-close'); if (x) x.click(); else { const e = document.getElementById('ids-check-panel'); if (e) e.style.display = 'none'; } window.Bonsai.select && window.Bonsai.select(null); });
  await R.hold(600);

  // ── beat 6: the GHOST frame (the model in the LEFT half, plan 1's lines over its floor plate, computed) ──
  const FITL = await C.fitM(pg, BOX, 40, 30, 0.70, { cx: 0.25, wmax: 0.47 }); await K.camCut(FITL.pos, FITL.tgt); await R.hold(500);
  const prj = await pg.evaluate((G, W_, M_, z, B) => { const P = (x, y) => window.__dc.px(x, y, z);
    const ghost = G.map(g => ({ label: g.label, a: P(g.a[0], g.a[1]), b: P(g.b[0], g.b[1]) })), walls = W_.map(pl => pl.map(q => P(q[0], q[1])));
    const model = M_.map(m => ({ label: m.label, a: m.axis === 'x' ? P(m.pos, B[1]) : P(B[0], m.pos), b: m.axis === 'x' ? P(m.pos, B[4]) : P(B[3], m.pos) }));
    return { ghost, walls, model }; }, GL, WL, MG, CUTZ, BOX);
  const dist = (p, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); return Math.abs((p[0] - a[0]) * dy - (p[1] - a[1]) * dx) / L; };
  const gres = prj.ghost.map(g => { const mo = prj.model.find(m => m.label === g.label); return { label: g.label, px: mo ? +Math.max(dist(g.a, mo.a, mo.b), dist(g.b, mo.a, mo.b)).toFixed(3) : null }; });
  const gmax = Math.max(...gres.map(r => r.px == null ? Infinity : r.px)), gok = gres.length >= 1 && gres.length === MG.length && gmax <= 3;
  fs.writeFileSync(path.join(OUT, 'ghost.json'), JSON.stringify({ cut_z: CUTZ, ghost: prj.ghost, walls: prj.walls, model: prj.model, res: gres }));
  console.log('§FILM_GHOST lines=' + gres.length + ' of model grid ' + MG.length + ' max_px=' + (isFinite(gmax) ? gmax.toFixed(3) : 'inf') + ' per=' + JSON.stringify(gres) + ' ' + (gok ? 'PASS' : 'FAIL') + ' (plan 1 A-GRID mm→m at cut_z=' + CUTZ + ' vs std2d §GRID on the model box, the page camera)');
  { const pL = await C.proj8M(pg, BOX); C.fitLog('6', 'overview', pL); }
  await R.mark('ghost_frame'); await R.hold(1500); await R.mark('ghost_held');
  assert('GHOST', 'plan 1\'s grid lines (DXF mm → m at the cut height) project within ±3 px of the model\'s grid (std2d §GRID) on the page camera, every line', gok, JSON.stringify({ n: gres.length, max: gmax }));

  // ── M.SHEET ──
  await R.mark('sheet_start'); await R.mark('sheet_menu'); p = await K.centre('#b-export'); await R.glide(p[0], p[1], 400); await pg.click('#b-export'); await R.hold(400);
  p = await K.centre('#m-export-panel .me-row[data-key="dxf"]'); if (p) await R.glide(p[0], p[1], 400); await pg.click('#m-export-panel .me-row[data-key="dxf"]');
  await pg.waitForFunction(() => { const e = document.getElementById('m-dxfexp-panel'); return e && e.style.display !== 'none' && /Drawable|Not drawable|Could not/.test(e.textContent); }, { timeout: 180000 });
  await R.hold(600); await pg.select('#dxfexp-sheet select[data-ss="FLOOR_LEVEL_1"]', '50'); await R.hold(400);
  p = await K.centre('#dxfexp-compose'); if (p) await R.glide(p[0], p[1], 400); await R.mark('sheet_compose_click'); R.keys.push({ t: Date.now() / 1000, k: 'r', take: 'M' }); let m = R.slog.length; await pg.click('#dxfexp-compose');
  await pg.waitForFunction(() => !!document.querySelector('#dxfexp-sheet [data-rx]'), { timeout: 90000 }).catch(() => { }); await R.hold(900);
  const head = R.slog.slice(m).filter(l => /^§SHEET paper=/.test(l)).pop() || '', proj = R.slog.filter(l => /^§SHEET_PROJECT /.test(l)).pop() || '';
  await R.mark('sheet_composed', { panel: await K.rect('#m-dxfexp-panel'), head: head.slice(0, 160) });
  p = await K.centre('#dxfexp-sheetpdf'); if (p) await R.glide(p[0], p[1], 400); await R.mark('pdf_menu'); R.keys.push({ t: Date.now() / 1000, k: 'r', take: 'M' }); const nd = await pg.evaluate(() => window.__dl.length); await pg.click('#dxfexp-sheetpdf');
  { const t1 = Date.now(); while (Date.now() - t1 < 60000 && (await pg.evaluate(() => window.__dl.length)) === nd) await R.hold(150); }
  const pdf = await pg.evaluate(async n => { if (window.__dl.length === n) return null; const b = window.__dl[window.__dl.length - 1]; return Array.from(new Uint8Array(await b.arrayBuffer())); }, nd);
  await R.hold(800); await R.mark('sheet_pdf');
  let pok = false, why = 'no PDF';
  if (pdf) { const pf = path.join(OUT, 'sheet.pdf'); fs.writeFileSync(pf, Buffer.from(pdf));
    const info = sh('pdfinfo', [pf]), txt = sh('pdftotext', ['-layout', pf, '-']), imgs = sh('pdfimages', ['-list', pf]).trim().split('\n').slice(2).filter(Boolean).length;
    const mm = /mm=([\d.]+)x([\d.]+)/.exec(head), ps = /Page size:\s+([\d.]+) x ([\d.]+) pts/.exec(info), pw = ps ? [ps[1] * 25.4 / 72, ps[2] * 25.4 / 72] : null;
    let pj = {}; try { pj = JSON.parse(proj.replace(/^§SHEET_PROJECT /, '')) || {}; } catch (e) { }
    const vals = Object.values(pj).filter(v => typeof v === 'string' && v.length >= 3 && v !== '?'), found = vals.filter(v => txt.includes(v));
    const sizeOk = !!(mm && pw) && ((Math.abs(pw[0] - mm[1]) <= 0.5 && Math.abs(pw[1] - mm[2]) <= 0.5) || (Math.abs(pw[0] - mm[2]) <= 0.5 && Math.abs(pw[1] - mm[1]) <= 0.5));
    pok = sizeOk && /1:50/.test(txt) && found.length >= 1 && imgs === 0; why = JSON.stringify({ sheet: mm && [mm[1], mm[2]], pdf_mm: pw && pw.map(v => +v.toFixed(1)), scale150: /1:50/.test(txt), titleblock_from_model: found, images: imgs, bytes: pdf.length });
    sh('pdftoppm', ['-r', '60', '-png', '-singlefile', pf, path.join(OUT, 'sheet')]);
    console.log('§TAKE_M_SHEET ' + head.slice(0, 160) + ' | ' + proj.slice(0, 200) + ' | pdf ' + why); }
  assert('SHEET', 'Compose sheet (plan 1 at 1:50) → PDF: the page is the §SHEET paper, "1:50" and a title-block value from the model are TEXT, 0 raster images (vector)', pok, why);
  await pg.evaluate(() => { const x = document.getElementById('dxfexp-x'); if (x) x.click(); }); await R.hold(500);

  // ── M.FIND ──
  await K.camCut(FIT.pos, FIT.tgt); await R.hold(300);
  await R.mark('find_start'); await fitNow('10'); await R.mark('find_menu'); m = R.slog.length; p = await K.centre('#b-palette'); if (p) await R.glide(p[0], p[1], 400); await pg.click('#b-palette');
  { const t0 = Date.now(); while (Date.now() - t0 < 30000 && !R.slog.slice(m).some(l => /panel open/.test(l))) await R.hold(200); }
  await pg.evaluate(() => { const e = document.getElementById('pal-find'); if (e) e.scrollIntoView({ block: 'center' }); }); await R.hold(500);
  await pg.select('#pal-find-kind', 'door'); await R.hold(300);
  await K.focusField('#pal-find-size'); await R.mark('find_field', { field: await K.rect('#pal-find') }); await R.type('900 x 2100', 12); await R.hold(400);
  p = await K.centre('.pal-find-go[data-p="nbs"]'); if (p) await R.glide(p[0], p[1], 400);
  const n0 = await pg.evaluate(() => window.__opened.length); m = R.slog.length; R.keys.push({ t: Date.now() / 1000, k: 'r', take: 'M' }); await pg.click('.pal-find-go[data-p="nbs"]');
  const fl = await R.waitLine(/§PALETTE-FIND|§PALETTE-FIND-REFUSE/, m, 10000); await R.hold(1500);
  const op = await pg.evaluate(n => window.__opened.slice(n), n0); const prov = R.outside.filter(u => /thenbs\.com|bimobject\.com|bimandco\.com/i.test(u)).length;
  await R.mark('find_done', { field: await K.rect('#pal-find'), opened: op, line: (fl || '').slice(0, 200) });
  console.log('§TAKE_M_FIND opened=' + JSON.stringify(op) + ' | ' + (fl || 'no line').slice(0, 200) + ' | provider requests=' + prov);
  assert('FIND', 'Find on…: door + "900 x 2100" + NBS Source → ONE window.open of the library\'s own page (https://source.thenbs.com/, _blank, noopener), query "door 900 × 2100 mm"; 0 requests to a provider',
    op.length === 1 && op[0][0] === 'https://source.thenbs.com/' && op[0][1] === '_blank' && /noopener/.test(op[0][2]) && /query="door 900 × 2100 mm"/.test(fl || '') && prov === 0, JSON.stringify(op));
  console.log('§TAKE_M_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]));
  console.log('§TAKE_M_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec(); R.save({ verdicts: V, fit: FIT, fitL: FITL, ids: cmp && { N: cmp.N, X: cmp.X, K: cmp.K, D: cmp.D } });
  console.log('§TAKE_M_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); await S.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_M crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
