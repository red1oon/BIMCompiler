// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART II, take P (prompts/FILM_REVIT_LONG_MARCH.md PART II STORYBOARD v1, beats 2–12): Duplex online,
// NVIDIA GPU (GL=sw for SwiftShader), under `flock /tmp/claude-1000/gpu.lock`, alone. The steps, selectors, waits and checks are W-DESIGNER-CHAIN PART=2's
// (bim-ootb modeller/tests/witness_designer_chain.js addTypes + designerSteps(pal) + the export / re-open), done at film tempo in a low 3/4 view, with the
// palette panel's own rows clicked (a wall type row → the Wall tool takes it; a door type row → placing armed → a click on the wall):
//   add: Palette ▸ "Add this model's types" → §PALETTE-ADD; W (layered wall type, a common height first, most layers) and D (door type) chosen by the
//   witness's rule, never by name · clear: Clear → 0 meshes, the palette's entries unchanged · walls: the W row, a rectangle → 4 GEOM_WALL + 1 GEOM_TYPE
//   (source = Duplex / W), each wall Σ layers thick · door: the D row, a click on the south wall's face → TYPE + INSERT{typeRef} + CUT + LINK, one gid,
//   the hole open · floor / roof: Pick walls (+ Enter) → (a−T0)(b−T0), HIP_ROOF · type: layer1 = L0 + 0.05 typed → all 4 T1 · Ctrl+Z / Ctrl+Y → T0 / T1 ·
//   verify · Export ▸ IFC (the menu; the download) → IfcOpenShell (ifc_check.py + ifc_types.py): IfcWallType W with layers L1, IfcDoorType D with its 1 door
//   (and whether its GlobalId = the source type's) · a FRESH page opens the file: 4 walls, floor, roof, 1 IfcDoor of IfcDoorType D.
// Every number the film shows is a § line of THIS run. Read take_P.log after every run; the exit code is not evidence.
// usage: OO=<bim-ootb worktree> node take_palette.js <out dir>
'use strict';
const path = require('path'), fs = require('fs'), cp = require('child_process');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(path.join(OUT, 'dl'), { recursive: true });
const initSqlJs = require(path.join(process.env.HOME, 'bim-compiler', 'node_modules', 'sql.js'));
let pass = 0, fail = 0; const assert = (n, ok, x) => { if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + n + (x ? '  ' + x : '')); };
const cost = (step, line) => { const ms = ((line || '').match(/ ms=(\d+)/) || [])[1]; console.log('§TAKE_COST P step=' + step + ' ms=' + (ms != null ? ms : 'n/a')); };

(async () => {
  const S = await C.serve(OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({});
  const R = await C.rig(br, base, OUT, 'P'), pg = R.pg;
  console.log('§TAKE_MACHINE ' + JSON.stringify(C.machine()) + ' chrome=' + await br.version());
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 });
  await pg.waitForFunction('window.__sceneReady===true && !!window.Bonsai', { timeout: 180000 });
  // a fresh profile per launch (puppeteer's temp dir): the palette store starts empty, so "Add" is the first add
  const t0 = Date.now();
  await pg.click('#b-open'); await C.sleep(300); await pg.click('#m-open-panel .mo-row[data-key="Duplex"]');
  await pg.waitForFunction(() => !!window.__dwBuf, { timeout: 120000 }).catch(() => { });
  { let last = -1, same = 0; while (Date.now() - t0 < 180000) { const n = await pg.evaluate(() => window.Bonsai.group().children.filter(o => o.isMesh).length); if (n > 50 && n === last) { if (++same >= 3) break; } else same = 0; last = n; await C.sleep(1500); } }
  { const t1 = Date.now(); while (Date.now() - t1 < 60000 && !R.slog.some(l => /§SLIDE-SEED building=Duplex /.test(l))) await C.sleep(300); }
  await R.settle(0, 120000);
  await C.installHelpers(pg);
  const elements = await pg.evaluate(() => window.__dc.elements());
  const BB = await pg.evaluate(() => { const all = new window.THREE.Box3(); for (const m of window.Bonsai.group().children) if (m.isMesh && !m.userData.anchor) { const b = new window.THREE.Box3().setFromObject(m); if (isFinite(b.min.x)) all.union(b); } return [all.min.x, all.min.y, all.min.z, all.max.x, all.max.y, all.max.z]; });
  console.log('§TAKE_P_SETUP bldg=Duplex elements=' + elements + ' open_s=' + ((Date.now() - t0) / 1000).toFixed(1) + ' box=' + JSON.stringify(BB.map(v => +v.toFixed(2))));
  // ── helpers at film tempo (take_duplex.js's) ──
  const blur = () => pg.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
  const typeIn = async (sel, v) => { await pg.click(sel, { clickCount: 3 }); await pg.keyboard.press('Backspace'); if (v !== '') await pg.keyboard.type(String(v)); await blur(); };
  const DW = () => pg.evaluate(() => window.DesignerWall ? { active: window.DesignerWall.active, tool: window.DesignerWall.tool, mode: window.DesignerWall.mode, kind: window.DesignerWall.kind, type: (document.getElementById('dim-wall-type') || {}).value } : null);
  const toolOn = async (tool) => { const s = await DW(); if (!(s && s.active && s.tool === tool)) { const m = R.slog.length; await pg.click('#b-' + tool); await R.waitLine(/§(WALL|SLAB|ROOF) tool on/, m, 60000); } };
  const toolOff = async () => { const s = await DW(); if (s && s.active) { await pg.click('#b-' + s.tool); await R.hold(200); } };
  const setMode = async (m) => { for (let i = 0; i < 6 && (await DW()).mode !== m; i++) { await pg.click('#b-wallmode'); await R.hold(120); } };
  const setKind = async (k) => { for (let i = 0; i < 4 && (await DW()).kind !== k; i++) { await pg.click('#b-slabkind'); await R.hold(120); } };
  const px = (x, y, z) => pg.evaluate((a, b, c) => window.__dc.px(a, b, c), x, y, z || 0);
  const centre = sel => pg.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel);
  const camCut = async (p, t) => { await pg.evaluate((q, r) => window.__dc.look(q, r), p, t); await R.hold(350); };
  const select = async (fid) => { await pg.evaluate(f => window.Bonsai.select(f), fid); await R.hold(300);
    let last = null, still = 0; const t1 = Date.now();
    while (Date.now() - t1 < 45000 && still < 4) { const p = await pg.evaluate(() => { const c = window.A.camera.position; return [c.x, c.y, c.z]; }); if (last && Math.hypot(p[0] - last[0], p[1] - last[1], p[2] - last[2]) < 1e-4 && !(await pg.evaluate(() => !!window.__flyLive))) still++; else still = 0; last = p; await R.hold(120); } };
  const facePx = async (fid, x, z) => pg.evaluate((f, x, z) => { const b = window.__dc.box(f); if (!b) return null; const p = window.__dc.px(x, b[1] - 0.002, z), cv = window.A.renderer.domElement, r = cv.getBoundingClientRect(), rc = new window.THREE.Raycaster();
    rc.setFromCamera(new window.THREE.Vector2((p[0] - r.left) / r.width * 2 - 1, -((p[1] - r.top) / r.height) * 2 + 1), window.A.camera);
    const h = rc.intersectObjects(window.Bonsai.group().children.filter(o => o.isMesh && o.visible && !o.userData.anchor), false)[0];
    const el = document.elementFromPoint(p[0], p[1]); return { px: p, first: h ? h.object.userData.featureId : null, onCanvas: el === cv }; }, fid, x, z);
  const histN = () => pg.evaluate(() => (document.getElementById('hist-label') || {}).textContent || null);
  const panelOpen = () => pg.evaluate(() => !!(window.DesignerPalette && window.DesignerPalette.open));
  const palCount = () => pg.evaluate(() => window.DesignerPalette ? window.DesignerPalette.cached().length : null);
  const rowPx = async (key) => { await pg.evaluate(k => { const e = document.querySelector('#palette-panel .pal-row[data-key="' + k + '"]'); if (e) e.scrollIntoView({ block: 'center' }); }, key); await R.hold(200); return centre('#palette-panel .pal-row[data-key="' + key + '"]'); };
  // the building view (from the south-east, low) for the add beat
  const BCX = (BB[0] + BB[3]) / 2, BCY = (BB[1] + BB[4]) / 2;
  await pg.evaluate((p, t) => window.__dc.look(p, t), [BCX + 16, BB[1] - 20, 12], [BCX - 1.5, BCY, 2.5]); await R.hold(400);
  await R.startRec(); await R.hold(700);

  // ═══ beat 2: Palette ▸ "Add this model's types" ═══
  await R.mark('add_start'); await R.hold(300);
  await R.glide(...(await centre('#b-palette')), 600);
  let m = R.slog.length; await pg.click('#b-palette'); await R.waitLine(/^§PALETTE panel open/, m, 60000); await R.hold(500);
  const before = await palCount();
  await R.glide(...(await centre('#pal-add')), 550);
  m = R.slog.length; await pg.click('#pal-add'); const al = await R.waitLine(/^§PALETTE-ADD |^§PALETTE-REFUSE/, m, 60000);
  await R.hold(400); await pg.evaluate(() => { const l = document.getElementById('pal-list'); if (l) l.scrollTop = 0; });
  await R.glide(VWm(), 520, 500); await R.hold(1600);
  const E = await pg.evaluate(() => { const model = window.__dwName; return { model, all: window.DesignerPalette.cached().filter(e => e.source && e.source.model === model).map(e => ({ key: e.key, cls: e.cls, name: e.name, greyed: e.greyed || null, src: e.source,
    t: e.params && e.params.thickness, layers: e.params && e.params.layers, h: e.params && e.params.height, verts: e.mesh ? e.mesh.v.length / 3 : 0, opening: e.params && e.params.opening })) }; });
  const by = {}; E.all.forEach(e => { by[e.cls] = (by[e.cls] || 0) + 1; });
  // the witness's rule (witness_designer_chain.js addTypes): W = a layered wall type, a common height first, then most layers, then name; D = the first door type by name
  const W = E.all.filter(e => e.cls === 'IfcWallType' && e.layers && !e.greyed).sort((a, b) => ((b.h > 0) - (a.h > 0)) || b.layers.length - a.layers.length || (a.name < b.name ? -1 : 1))[0] || null;
  const D = E.all.filter(e => e.cls === 'IfcDoorType' && !e.greyed).sort((a, b) => (a.name < b.name ? -1 : 1))[0] || null;
  await R.mark('add_done', { line: (al || '').slice(0, 300), panel: await pg.evaluate(() => window.__dc.rect('#palette-panel')) });
  console.log('§TAKE_P_ADD ' + (al || '(no add line)').slice(0, 260) + ' before=' + before + ' byClass=' + JSON.stringify(by) + ' W=' + (W && JSON.stringify({ key: W.key, name: W.name, t: W.t, layers: W.layers.map(l => l.thickness), h: W.h })) + ' D=' + (D && JSON.stringify({ key: D.key, name: D.name, opening: D.opening, verts: D.verts, type_guid: D.src && D.src.type_guid })));
  const sumOk = W && Math.abs(W.layers.reduce((s, l) => s + l.thickness, 0) - W.t) <= 1e-6;
  assert('P ADD one click adds Duplex\'s wall types (layer sets, Σ layers) and door types (a real mesh + an opening) as palette entries (F7)', /^§PALETTE-ADD /.test(al || '') && before === 0 && !!W && sumOk && !!D && D.verts > 0 && D.opening && D.opening[0] > 0, 'byClass=' + JSON.stringify(by));
  cost('add', al);
  if (!W || !D) { console.log('§TAKE_P FATAL no layered wall type or no door type'); process.exit(1); }
  const T0 = W.t, L0 = W.layers.map(l => l.thickness), L1 = [+(L0[0] + 0.05).toFixed(9)].concat(L0.slice(1)), T1 = +(T0 + 0.05).toFixed(9);

  // ═══ beat 3: Clear → a new empty model; the palette stays ═══
  await R.mark('clear_start'); await R.hold(250);
  await R.glide(...(await centre('#b-clear')), 600);
  const nPal0 = await palCount(); m = R.slog.length;
  await pg.click('#b-clear'); await R.hold(1500);
  const X0 = 0, Y0 = 0, X1 = 8, Y1 = 6, CX = 4, CY = 3, W_CAM = [[CX + 6.5, Y0 - 12.5, 7.5], [CX - 0.5, CY - 0.5, 0.8]];
  await camCut(W_CAM[0], W_CAM[1]); await R.glide(820, 560, 400); await R.hold(1300);
  const meshes = await pg.evaluate(() => window.Bonsai.group().children.filter(o => o.isMesh && o.userData.featureId != null).length), nPal1 = await palCount(), rows0 = await pg.evaluate(() => window.__dc.active());
  await R.mark('clear_done', { meshes, pal: [nPal0, nPal1] });
  console.log('§TAKE_P_CLEAR meshes=' + meshes + ' activeRows=' + rows0 + ' palette ' + nPal0 + '→' + nPal1 + ' panelOpen=' + await panelOpen() + ' (' + (R.slog.slice(m).find(l => /clear/i.test(l)) || '').slice(0, 100) + ')');
  assert('P CLEAR a new empty model (0 element meshes, 0 active rows); the palette keeps its ' + nPal0 + ' entries', meshes === 0 && rows0 === 0 && nPal1 === nPal0 && nPal0 > 0, meshes + ' / ' + rows0 + ' / ' + nPal0 + '→' + nPal1);
  if (!(await panelOpen())) { m = R.slog.length; await pg.click('#b-palette'); await R.waitLine(/^§PALETTE panel open/, m, 30000); }

  // ═══ beat 5: the palette wall type → the Wall tool; a rectangle ═══
  await R.mark('walls_start'); await R.hold(250);
  const wr = await rowPx(W.key); await R.glide(wr[0], wr[1], 650); await R.hold(150);
  m = R.slog.length; await pg.click('#palette-panel .pal-row[data-key="' + W.key + '"]'); await R.waitLine(/§WALL tool on/, m, 30000).catch(() => null); await R.hold(500);
  let st = await DW(); console.log('§TAKE_P_WALLTOOL ' + JSON.stringify(st) + ' pick=' + (R.slog.slice(m).find(l => /§PALETTE pick /.test(l)) || '(no pick line)').slice(0, 140));
  await setMode('rect'); if (!(W.h > 0)) await typeIn('#dim-wall-h', '3');   // the palette type states no common height: the tool asks for one (typed, never guessed — the witness's rule)
  await R.hold(200); await R.mark('walls_typesel', { sel: await pg.evaluate(() => window.__dc.rect('#dim-wall-type')), selText: await pg.evaluate(() => { const e = document.getElementById('dim-wall-type'); return e && e.selectedOptions[0] ? e.selectedOptions[0].textContent : null; }) });
  const h0 = await histN(); let n0 = await pg.evaluate(() => window.__dc.len()); m = R.slog.length;
  await R.glide(...(await px(X0, Y0)), 650); await R.press();
  await R.glide(...(await px(X1, Y1)), 900); await R.press();
  const wl = await R.waitLine(/^§WALL commit |^§WALL-REFUSE /, m, 30000); if (wl && / commit /.test(wl)) await R.settle(m);
  await R.glide(...(await px(X1 + 3, Y0 - 3)), 400); await R.hold(1200); await R.mark('walls_done', { hist: [h0, await histN()] });
  await toolOff();
  let rows = await pg.evaluate(n => window.__dc.rows(n), n0);
  const walls = rows.filter(r => r.op_type === 'GEOM_WALL'), ty = rows.find(r => r.op_type === 'GEOM_TYPE');
  const thin0 = walls.length === 4 ? await pg.evaluate(ids => ids.map(f => window.__dc.thin(f)), walls.map(w => w.id)) : [];
  const useL = R.slog.slice(m).find(l => /^§PALETTE-USE /.test(l));
  console.log('§DP-WALLS P ' + (wl || '(no line)').slice(0, 170) + ' rows=' + JSON.stringify(rows.map(r => r.op_type)) + ' gids=' + new Set(rows.map(r => r.gid)).size + ' source=' + JSON.stringify(ty && ty.p.source) + ' thin=' + JSON.stringify(thin0.map(v => v && +v.toFixed(6))) + ' T0=' + T0 + ' ' + (useL || '(no §PALETTE-USE line)').slice(0, 160));
  assert('P WALLS the palette wall type "' + W.name + '" + a rectangle = 4 GEOM_WALL + 1 GEOM_TYPE in ONE gesture; the type row names Duplex; each wall Σ layers = ' + T0 + ' m (≤1e-5) (F1, F7)',
    walls.length === 4 && !!ty && new Set(rows.map(r => r.gid)).size === 1 && ty.p.source && ty.p.source.model === E.model && ty.p.source.palette === W.key && thin0.every(v => Math.abs(v - T0) <= 1e-5), JSON.stringify(thin0));
  cost('walls', wl);
  if (walls.length !== 4 || !ty) { console.log('§TAKE_P FATAL the walls did not commit'); process.exit(1); }
  const south = walls.find(w => w.p.axis.line.every(q => Math.abs(q[1] - Y0) < 0.5)) || walls[0];

  // ═══ beat 6: the palette door type → a click on the south wall ═══
  let hole = null, doorId = null;
  await R.mark('door_start'); await R.hold(200);
  if (!(await panelOpen())) { m = R.slog.length; await pg.click('#b-palette'); await R.waitLine(/^§PALETTE panel open/, m, 30000); }
  const dr = await rowPx(D.key); await R.glide(dr[0], dr[1], 600); await R.hold(150);
  m = R.slog.length; await pg.click('#palette-panel .pal-row[data-key="' + D.key + '"]'); const armed = await R.waitLine(/^§PALETTE placing armed/, m, 10000); await R.hold(300);
  const fp = await facePx(south.id, CX, 1.0); console.log('§TAKE_P_DOORPX ' + JSON.stringify(fp) + ' armed=' + !!armed);
  n0 = await pg.evaluate(() => window.__dc.len()); m = R.slog.length;
  await R.glide(fp.px[0], fp.px[1], 650); await R.press();
  const dl = await R.waitLine(/^§PALETTE-DOOR commit |^§PALETTE-REFUSE /, m, 30000); if (dl && / commit /.test(dl)) await R.settle(m);
  await R.glide(...(await px(X1 + 3, Y0 - 3)), 400); await R.hold(900); await R.mark('door_done', { line: (dl || '').slice(0, 200) });
  if (await panelOpen()) { await pg.click('#b-palette'); await R.hold(200); }
  rows = await pg.evaluate(n => window.__dc.rows(n), n0);
  { const cut = rows.find(r => r.op_type === 'GEOM_CUT'), ins = rows.find(r => r.op_type === 'GEOM_INSERT'), dty = rows.find(r => r.op_type === 'GEOM_TYPE');
    if (cut) { const v = cut.p.void; hole = [(v.c1[0] + v.c2[0]) / 2, (v.c1[1] + v.c2[1]) / 2, (v.c1[2] + v.c2[2]) / 2]; doorId = ins && ins.id; }
    const open = hole ? await pg.evaluate((f, h) => window.__dc.solidAt(f, h[0], h[1], h[2]), south.id, hole) : null;
    const mv = doorId != null ? await pg.evaluate(f => { const mm = window.__dc.mesh(f); return mm ? mm.geometry.attributes.position.count : null; }, doorId) : null;
    console.log('§DP-DOOR P palette entry=' + D.key + ' "' + D.name + '" ' + (dl || '(no line)').slice(0, 220) + ' rows=' + JSON.stringify(rows.map(r => r.op_type)) + ' holeSolid=' + open + ' meshVerts=' + mv + ' entryVerts=' + D.verts);
    assert('P DOOR the palette door type "' + D.name + '" into the south wall = GEOM_TYPE + GEOM_INSERT {typeRef} + GEOM_CUT + GEOM_LINK in ONE gesture; the type row names Duplex; a ray through the hole misses the wall (F2, F7)',
      JSON.stringify(rows.map(r => r.op_type).sort()) === JSON.stringify(['GEOM_CUT', 'GEOM_INSERT', 'GEOM_LINK', 'GEOM_TYPE']) && new Set(rows.map(r => r.gid)).size === 1 && !!ins && !!dty && String(ins.p.typeRef) === String(dty.id) && dty.p.source && dty.p.source.model === E.model && open === false,
      'rows=' + rows.length + ' holeSolid=' + open); }
  cost('door', dl);
  const holeOpen = async () => hole ? pg.evaluate((f, h) => !window.__dc.solidAt(f, h[0], h[1], h[2]), south.id, hole) : null;

  // ═══ beat 7: floor + roof by Pick walls ═══
  await toolOn('slab'); await setKind('floor'); await setMode('pick'); await typeIn('#dim-slab-t', '0.2'); await R.hold(300);
  await R.mark('floor_start'); await R.hold(250);
  let fq = await facePx(south.id, CX - 2, 1.4); console.log('§TAKE_P_FLOORPX ' + JSON.stringify(fq));
  n0 = await pg.evaluate(() => window.__dc.len()); m = R.slog.length;
  await R.glide(fq.px[0], fq.px[1], 600); await R.press();
  const fl = await R.waitLine(/^§SLAB commit |§SLAB-REFUSE/, m, 30000); if (fl && / commit /.test(fl)) await R.settle(m);
  await R.hold(700); await R.mark('floor_done'); await toolOff();
  rows = await pg.evaluate(n => window.__dc.rows(n), n0);
  const ax = walls.flatMap(w => w.p.axis.line), A = Math.max(...ax.map(q => q[0])) - Math.min(...ax.map(q => q[0])), B = Math.max(...ax.map(q => q[1])) - Math.min(...ax.map(q => q[1]));
  const fr = rows.find(r => r.op_type === 'GEOM_SLAB'), want = (A - T0) * (B - T0), fa = fr ? await pg.evaluate(p => window.__dc.area(p), fr.p.boundary.points) : null;
  console.log('§DP-FLOOR P ' + (fl || '(no line)').slice(0, 160) + ' area=' + fa + ' want (a−t)(b−t)=' + want);
  assert('P FLOOR Pick walls on the palette walls = 1 GEOM_SLAB FLOOR, area (a−' + T0 + ')(b−' + T0 + ') (≤1e-9) (F3)', !!fr && rows.length === 1 && fr.p.ifc_class === 'IfcSlab' && fr.p.kind === 'floor' && Math.abs(fa - want) <= 1e-9, 'area=' + fa);
  cost('floor', fl);
  await toolOn('roof'); await setMode('pick'); await typeIn('#dim-roof-t', '0.2'); await typeIn('#dim-roof-pitch', '30'); await typeIn('#dim-roof-oh', '0.3'); await typeIn('#dim-roof-z', '3'); await R.hold(300);
  await R.mark('roof_start'); await R.hold(200);
  fq = await facePx(south.id, CX - 2, 1.4);
  n0 = await pg.evaluate(() => window.__dc.len()); m = R.slog.length;
  await R.glide(fq.px[0], fq.px[1] - 6, 350); await R.press();
  await R.waitLine(/§ROOF outline |§ROOF-REFUSE/, m, 30000); await R.hold(500); await blur(); await pg.keyboard.press('Enter');
  const rl = await R.waitLine(/^§ROOF commit |§ROOF-REFUSE/, m, 30000); if (rl && / commit /.test(rl)) await R.settle(m);
  await R.glide(...(await px(X1 + 3, Y0 - 3)), 400); await R.hold(1300); await R.mark('roof_done'); await toolOff();
  rows = await pg.evaluate(n => window.__dc.rows(n), n0);
  const rr = rows.find(r => r.op_type === 'GEOM_ROOF');
  console.log('§DP-ROOF P ' + (rl || '(no line)').slice(0, 170));
  assert('P ROOF Pick walls + Enter = 1 GEOM_ROOF HIP_ROOF (F4)', !!rr && rows.length === 1 && rr.p.predefined_type === 'HIP_ROOF', (rl || '').slice(0, 90));
  cost('roof', rl);

  // ═══ beat 9: edit the borrowed type, layer1 = L0 + 0.05 → all 4 walls ═══
  const th = async () => pg.evaluate(ids => ids.map(f => window.__dc.thin(f)), walls.map(w => w.id));
  await R.mark('type_start'); await R.hold(150);
  await select(walls[1].id); await R.hold(200);
  await camCut([CX + 4.5, Y0 - 7.5, 10.5], [CX, CY, 0.5]); await R.hold(150);
  const h1 = await histN(); n0 = await pg.evaluate(() => window.__dc.len()); m = R.slog.length;
  await pg.evaluate(() => { const e = document.getElementById('dim-type'); if (e) e.value = ''; }); await R.mark('type_field'); await pg.click('#dim-type'); await R.hold(80);
  await R.type('layer1=' + L1[0], 25); await R.hold(60); await R.enter();
  const tl = await R.waitLine(/^§TYPE-EDIT |^§TYPE-REFUSE /, m, 60000); if (tl && /^§TYPE-EDIT /.test(tl)) await R.settle(m); await blur(); await pg.keyboard.press('Escape');
  await R.mark('type_typed', { inset: await pg.evaluate(() => window.__dc.rect('#dim-type')), hist: await pg.evaluate(() => window.__dc.rect('#hist-label')) });
  await R.hold(4800); const h2 = await histN(); await R.mark('type_done', { hist: [h1, h2] });
  rows = await pg.evaluate(n => window.__dc.rows(n), n0);
  const t1 = await th(), ho2 = await holeOpen();
  console.log('§DP-TYPE P ' + (tl || '(no line)').slice(0, 150) + ' thickness ' + JSON.stringify(thin0.map(v => v && +v.toFixed(6))) + ' → ' + JSON.stringify(t1.map(v => v && +v.toFixed(6))) + ' holeOpen=' + ho2 + ' hist ' + h1 + '→' + h2 + ' L1=' + JSON.stringify(L1) + ' T1=' + T1);
  assert('P TYPE layer1=' + L1[0] + ' = 1 GEOM_TYPE_OVERRIDE and all 4 walls ' + T1 + ' thick (≤1e-5), the hole still open (F6)', rows.length === 1 && rows[0].op_type === 'GEOM_TYPE_OVERRIDE' && t1.every(v => Math.abs(v - T1) <= 1e-5) && ho2 === true, JSON.stringify(t1));
  cost('type', tl);

  // ═══ beat 10: Ctrl+Z / Ctrl+Y (key sounds) ═══
  const key = async (k) => { await blur(); const a = await pg.evaluate(() => window.__dc.active()), mm = R.slog.length; await R.chord(k); const t2 = Date.now(); while (Date.now() - t2 < 30000 && await pg.evaluate(() => window.__dc.active()) === a) await R.hold(100); await R.settle(mm); };
  await R.mark('undo_start'); await R.hold(300);
  await key('KeyZ'); const t2 = await th(); await R.mark('undo_done', { thick: t2 }); await R.hold(2300);
  await key('KeyY'); const t3 = await th(); await R.hold(900); await R.mark('redo_done', { thick: t3 });
  console.log('§DP-UNDO P undo ' + JSON.stringify(t2.map(v => v && +v.toFixed(6))) + ' redo ' + JSON.stringify(t3.map(v => v && +v.toFixed(6))));
  assert('P UNDO Ctrl+Z → the 4 walls back to ' + T0 + '; Ctrl+Y → ' + T1 + ' (≤1e-5) (F6 "one undo")', t2.every(v => Math.abs(v - T0) <= 1e-5) && t3.every(v => Math.abs(v - T1) <= 1e-5), JSON.stringify([t2, t3]));

  // §DP-SIGNED
  const v = await pg.evaluate(async () => { const r = await window.Bonsai.oplog.verify(); return { ok: !!(r && (r.ok === true || r === true)), r: JSON.stringify(r).slice(0, 160), len: window.Bonsai.oplog._allGeom().length }; });
  console.log('§DP-SIGNED P verify=' + v.r + ' rows=' + v.len);
  assert('P SIGNED the whole op-log verifies after the chain (F10)', v.ok, v.r);

  // ═══ beat 12: Export ▸ IFC (the menu, a real download), IfcOpenShell reads it, a FRESH page opens it ═══
  const dld = path.join(OUT, 'dl'); for (const f of fs.readdirSync(dld)) fs.unlinkSync(path.join(dld, f));
  await (await pg.target().createCDPSession()).send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dld }).catch(async () => { await (await pg.target().createCDPSession()).send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: dld }); });
  await pg.keyboard.press('Escape'); await R.hold(200);
  await camCut([CX + 7, Y0 - 11, 8], [CX, CY, 1.2]);
  await R.mark('export_start'); await R.hold(100);
  await R.glide(...(await centre('#b-export')), 400);
  await pg.click('#b-export'); await R.hold(350);
  await R.glide(...(await pg.evaluate(() => { const r = document.querySelector('#m-export-panel .me-row[data-key="ifc"]').getBoundingClientRect(); return [r.x + 60, r.y + r.height / 2]; })), 400);
  const te = Date.now();
  await pg.click('#m-export-panel .me-row[data-key="ifc"]');
  let ifcf = null; { const t4 = Date.now(); while (Date.now() - t4 < 120000) { const fs_ = fs.readdirSync(dld).filter(f => /\.ifc$/.test(f)); if (fs_.length) { ifcf = path.join(dld, fs_[0]); break; } await R.hold(150); } }
  await R.hold(500); const stat = await pg.evaluate(() => (document.getElementById('stat') || {}).textContent);
  await R.mark('export_done', { file: ifcf && path.basename(ifcf), bytes: ifcf && fs.statSync(ifcf).size, stat });
  console.log('§TAKE_P_EXPORT file=' + ifcf + ' bytes=' + (ifcf && fs.statSync(ifcf).size) + ' wall_s=' + ((Date.now() - te) / 1000).toFixed(2) + ' stat=' + JSON.stringify(stat));
  if (!ifcf) assert('P EXPORT the menu wrote an .ifc', false);
  else {
    const PY = require(path.join(OO, 'modeller', 'tests', 'pyenv.js'));
    const a = cp.spawnSync(PY, [path.join(__dirname, 'ifc_check.py'), ifcf, String(fr && fr.id), String(rr && rr.id)], { encoding: 'utf8' }); const al2 = (a.stdout || '').trim().split('\n').pop(); console.log(al2 || ('§TAKE_IFCOS error ' + (a.stderr || '').slice(0, 300)));
    const b = cp.spawnSync(PY, [path.join(OO, 'modeller', 'tests', 'ifc_types.py'), ifcf], { encoding: 'utf8' }); let j = null; try { j = JSON.parse((b.stdout || '').trim().split('\n').pop()); } catch (e) { j = { error: (b.stderr || '').slice(0, 200) }; }
    let J = null; try { J = JSON.parse(al2.replace(/^§TAKE_IFCOS /, '')); } catch (e) { }
    const T = J && J.wallTypes.find(x => x.name === W.name), DT = J && (J.doorTypes || []).find(x => x.name === D.name);
    const lay = T ? T.layers.map(x => +(+x).toFixed(6)) : null, wantLay = L1.map(x => +x.toFixed(6));
    const guidSame = !!(DT && D.src && D.src.type_guid && DT.guid === D.src.type_guid);
    console.log('§DP-EXPORT P ifc_types.py statementsOurs=' + (j && j.statementsOurs) + ' wallType=' + JSON.stringify(T).slice(0, 300) + ' doorType=' + JSON.stringify(DT) + ' doorTypeGuid=source:' + guidSame + ' (source ' + (D.src && D.src.type_guid) + ')');
    console.log('§TAKE_P_GUID door type GlobalId = the source type\'s: ' + guidSame);
    assert('P EXPORT IfcOpenShell reads IfcWallType "' + W.name + '" with its 4 walls, layers ' + JSON.stringify(wantLay) + '; IfcDoorType "' + D.name + '" with its 1 IfcDoor; IfcSlab FLOOR; IfcRoof HIP_ROOF; 0 schema statements on what we wrote (F2, F7, F11)',
      !!T && T.walls.length === 4 && JSON.stringify(lay) === JSON.stringify(wantLay) && !!DT && DT.n === 1 && JSON.stringify(DT.occClasses) === '["IfcDoor"]' && J.floor.length === 1 && J.floor[0][1] === 'FLOOR' && J.roof.length === 1 && J.roof[0][1] === 'HIP_ROOF' && j && j.statementsOurs === 0,
      JSON.stringify(T && { walls: T.walls.length, lay }) + ' ' + JSON.stringify(DT) + ' stmts=' + (j && j.statementsOurs));
    // a FRESH page (its own recorder) opens the file: real Open ▸ local file
    const Q = await C.rig(br, base, OUT, 'P2'), p2 = Q.pg;
    await p2.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 60000 }); await p2.waitForFunction('window.__sceneReady===true && !!window.Bonsai', { timeout: 60000 }).catch(() => { });
    await C.installHelpers(p2); await Q.startRec(); await Q.hold(300);
    await Q.mark('reopen_start');
    await p2.click('#b-open'); await p2.waitForSelector('#m-open-panel .mo-row[data-key="__local"]', { visible: true, timeout: 20000 }); await Q.hold(500);
    const [fc] = await Promise.all([p2.waitForFileChooser({ timeout: 20000 }), p2.click('#m-open-panel .mo-row[data-key="__local"]')]); await fc.accept([ifcf]);
    await Q.mark('reopen_chosen');
    await p2.waitForFunction('!!window.__dwBuf', { timeout: 300000, polling: 300 }).catch(() => { });
    { let last = -1, same = 0; const t5 = Date.now(); while (Date.now() - t5 < 120000) { const n = await p2.evaluate(() => window.Bonsai.group().children.filter(o => o.isMesh).length); if (n > 3 && n === last) { if (++same >= 3) break; } else same = 0; last = n; await Q.hold(500); } }
    await p2.evaluate((p, t) => window.__dc.look(p, t), [CX + 7, Y0 - 11, 8], [CX, CY, 1.2]); await Q.hold(300);
    await Q.mark('reopen_shown');
    await Q.glide(1500, 700, 300);
    await p2.evaluate((x, y) => { window.__cx = x; window.__cy = y; }, CX, CY);
    for (let k = 0; k <= 30; k++) { await p2.evaluate((k) => { const a = -0.25 + k / 30 * 0.4; window.__dc.look([window.__cx + 13 * Math.sin(a), window.__cy - 13 * Math.cos(a), 8], [window.__cx, window.__cy, 1.2]); }, k).catch(() => { }); await Q.hold(45); }
    await Q.hold(400); await Q.mark('reopen_done');
    const dbb = await p2.evaluate(() => window.__dwBuf ? btoa(Array.from(new Uint8Array(window.__dwBuf), c => String.fromCharCode(c)).join('')) : null);
    if (!dbb) assert('P RE-OPEN the fresh page opened the file', false);
    else { const SQL = await initSqlJs(), db = new SQL.Database(Buffer.from(dbb, 'base64'));
      const q = s => { try { const r = db.exec(s); return r.length ? r[0].values : []; } catch (e) { return []; } };
      const names = new Map(q('SELECT m.element_name, m.ifc_class FROM elements_meta m').map(r => [r[0], r[1]])), nDoor = (q("SELECT count(*) FROM elements_meta WHERE ifc_class='IfcDoor'")[0] || [0])[0];
      const dtype = q("SELECT t.type_class, t.name, count(e.guid) FROM element_type_def t JOIN element_type e ON e.type_guid = t.type_guid WHERE t.type_class='IfcDoorType' GROUP BY t.type_guid"); db.close();
      const got = { walls: walls.filter(w => /^IfcWall/.test(names.get('Wall ' + w.id) || '')).length, floor: names.get('Floor ' + (fr && fr.id)) || null, roof: names.get('Roof ' + (rr && rr.id)) || null, doors: nDoor, doorTypes: dtype };
      console.log('§DP-EXPORT P re-opened ' + JSON.stringify(got));
      assert('P RE-OPEN a fresh page (real Open ▸ local file) gets the 4 walls, the floor, the roof and 1 IfcDoor of IfcDoorType "' + D.name + '" back (our own extractor: element_type_def) (F11)',
        got.walls === 4 && got.floor === 'IfcSlab' && got.roof === 'IfcRoof' && got.doors === 1 && dtype.length === 1 && dtype[0][1] === D.name && dtype[0][2] === 1, JSON.stringify(got)); }
    await Q.stopRec(); Q.save({});
    console.log('§TAKE_P2_ERRORS page=' + Q.errs.length + ' ' + Q.errs.slice(0, 3).join(' | '));
  }
  console.log('§TAKE_P_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]));
  console.log('§TAKE_P_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec(); R.save({ elements, W: { name: W.name, t: T0, L0, L1, T1 }, D: { name: D.name, opening: D.opening, verts: D.verts } });
  console.log('§TAKE_P_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); await S.close(); process.exit(fail ? 1 : 0);
  function VWm() { return 760; }
})().catch(e => { console.log('§TAKE_P crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
