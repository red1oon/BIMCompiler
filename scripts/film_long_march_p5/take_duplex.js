// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART V "Blitzkrieg", take D (prompts/FILM_REVIT_LONG_MARCH.md PART V STORYBOARD v1, beats 5, 8, 9, 11, 13, 14): Duplex
// online, NVIDIA GPU, under `flock /tmp/claude-1000/gpu.lock` + the browser lock, alone. Steps and checks after W-ROOM-SAVE (S2), W-LEDGER-CLEAR (L1 / L2),
// W-FAMILY-YELLOW page (P1 / P2), W-FAMILY-YELLOW node Y8 (slope), W-INSERT-NO-BOX (N1 / N2) and W-FAMILY-FLEX, at film tempo with real typed keys:
//   fixes: a typed 8 × 6 rectangle (t 0.25, h 3) beside Duplex, the glass door (rule pick: the first opened door with an authored opening whose w stretch rule is
//   DEFAULT with > 2 bands) Copied into its south wall, Slab ▸ Room ▸ Pick walls; the REAL Save button: §SAVE_GATE names no red pair holding the room; with the
//   ledger shown, every shown field of the dimension row is the element at its own centre (no cover) · back to back: a second door and a window (rule picks: an
//   opened door / window with an authored opening, copied into the north wall) w + 0.2 each, ONE GEOM_PARAM each, frame planes kept · ladder: the glass door selected
//   through its hole → "How it resizes", its w stretch row DEFAULT + yellow chip; w + 0.2 typed; the band left of the centre chosen in the row's select → ONE GEOM_PARAM
//   rule.w.band, one band +0.2 and the centre back; Ctrl+Z byte-exact, Ctrl+Y · slope: the first IfcRailing whose w plan takes the slope rule (§2.4) and accepts
//   w + 1.0 → ONE GEOM_PARAM, §FAMILY-COUNT n → n' along the slope, its w rule kind slope DEFAULT · insert: Insert ▸ a catalog card with a mesh → drawn FIRST with
//   the asset's vertex count; a card with no mesh (found by the panel's search) → refused entry-no-real-mesh, 0 rows.
// Every number on screen is a § line of THIS run. Read take_D.log after every run; the exit code is not evidence.
'use strict';
const path = require('path'), fs = require('fs');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(path.join(OUT, 'dl'), { recursive: true });
let pass = 0, fail = 0; const V = {};
const assert = (k, n, ok, x) => { V[k] = !!ok; if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + 'D ' + k + ' ' + n + (x ? '  ' + String(x).slice(0, 600) : '')); console.log('§TAKE_D_VERDICT ' + k + '=' + (ok ? 'PASS' : 'FAIL')); };
const cost = (step, line) => { const ms = ((line || '').match(/ ms=(\d+)/) || [])[1]; console.log('§TAKE_COST D step=' + step + ' ms=' + (ms != null ? ms : 'n/a')); };
const near = (a, b, e) => Math.abs(a - b) <= (e || 1e-4), PRE = /^§PARAM commit |^§PARAM-REFUSE /;

(async () => {
  const S = await C.serve(OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({});
  const R = await C.rig(br, base, OUT, 'D'), pg = R.pg, K = C.kit(R);
  console.log('§TAKE_MACHINE ' + JSON.stringify(C.machine()) + ' chrome=' + await br.version());
  const t0 = Date.now(); await C.openResident(R, base, 'Duplex', t0);
  const elements = await pg.evaluate(() => window.__dc.elements());
  const BB = await pg.evaluate(() => { const all = new window.THREE.Box3(); for (const m of window.Bonsai.group().children) if (m.isMesh && !m.userData.anchor) { const b = new window.THREE.Box3().setFromObject(m); if (isFinite(b.min.x)) all.union(b); } return [all.min.x, all.min.y, all.min.z, all.max.x, all.max.y, all.max.z]; });
  const gx = Math.ceil(BB[3] + 4), gy = Math.floor(BB[1]);
  console.log('§TAKE_D_SETUP bldg=Duplex elements=' + elements + ' open_s=' + ((Date.now() - t0) / 1000).toFixed(1) + ' clear ground ' + gx + ',' + gy);
  await pg.evaluate(async () => { await window.Bonsai.paramLib(); if (window.DesignerParam.ladderLib) await window.DesignerParam.ladderLib(); });
  const dld = path.join(OUT, 'dl'); for (const f of fs.readdirSync(dld)) fs.unlinkSync(path.join(dld, f));
  await (await pg.target().createCDPSession()).send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dld }).catch(() => { });
  await pg.click('#ol-collapse').catch(() => { }); await C.sleep(300);
  // rule picks among the opened model's fillings with an authored opening (GEOM_CUT slide): the glass door (w stretch DEFAULT, > 2 bands), a second door, a window
  const P = await pg.evaluate(() => { const DP = window.DesignerParam, ops = window.Bonsai.oplog._geomOps(), byId = new Map(ops.map(o => [o.id, o])), seen = new Set(), out = { glass: null, door: null, win: null, all: [] };
    for (const o of ops) { if (o.op_type !== 'GEOM_CUT' || !o.parameters || !o.parameters.slide || o.parameters.slide.fillingFid == null) continue; const f = byId.get(o.parameters.slide.fillingFid); if (!f || !f.parameters.realGeomHash || seen.has(f.parameters.realGeomHash)) continue; seen.add(f.parameters.realGeomHash);
      const cls = f.parameters.ifc_class, L = DP.familyRules(f.id), w = L && L.rules.find(r => r.key === 'w.stretch'); out.all.push([f.id, cls, w && w.level, w && w.options && w.options.length]);
      if (cls === 'IfcDoor' && !out.glass && w && w.level === 'DEFAULT' && w.options && w.options.length > 2) out.glass = f.id;
      else if (cls === 'IfcDoor' && !out.door && w && (w.level === 'SHAPE' || w.level === 'SIBLING')) out.door = f.id;
      else if (cls === 'IfcWindow' && w && w.level) { const b = window.__dc.box(f.id), ww = b ? Math.max(b[3] - b[0], b[4] - b[1]) : 99; if (!out.win || ww < out.winW) { out.win = f.id; out.winW = ww; } } }
    return out; });
  console.log('§TAKE_D_PICK ' + JSON.stringify(P));
  if (!P.glass) { console.log('§TAKE_D FATAL no glass door with a DEFAULT w rule'); process.exit(1); }
  const X0 = gx, Y0 = gy, X1 = gx + 8, Y1 = gy + 6;
  let A1 = [[X0 + 4 + 6.5, Y0 - 12.5, 7.8], [X0 + 4, Y0 + 3, 0.9]];
  const facePt = async (fid, u, z, side) => { const b = await K.box(fid), thinX = (b[3] - b[0]) < (b[4] - b[1]); return thinX ? [side > 0 ? b[3] + 0.002 : b[0] - 0.002, u, z] : [u, side > 0 ? b[4] + 0.002 : b[1] - 0.002, z]; };
  const copyInto = async (src, wall, u, side, cam) => { await K.select(src); await pg.click('#b-insopen'); await R.hold(300); await K.still(); await K.camCut(cam[0], cam[1]);
    const q = await facePt(wall, u, 1.0, side), n0 = await K.len(), m = R.slog.length; await K.clickAt(q[0], q[1], q[2], 450);
    const l = await R.waitLine(/§INSOPEN commit |§INSOPEN REFUSED/, m, 30000); if (l && /commit/.test(l)) await R.settle(m); await pg.keyboard.press('Escape'); await R.hold(200);
    const rows = await K.rows(n0), ins = rows.find(r => r.op_type === 'GEOM_INSERT'); console.log('§TAKE_D_COPY src=' + src + ' into #' + wall + ' ' + (l || '(no line)').slice(0, 160)); return ins ? ins.id : null; };

  // ═══ setup (off picture): the rectangle, the glass door into its south wall, a second door and a window into its north wall ═══
  await K.camCut(A1[0], A1[1]);
  await K.toolOn('wall'); await K.setMode('rect'); await pg.select('#dim-wall-type', '').catch(() => { }); await K.typeIn('#dim-wall-t', '0.25'); await K.typeIn('#dim-wall-h', '3');
  let n0 = await K.len(), m = R.slog.length; await K.clickAt(X0, Y0, 0, 300); await K.clickAt(X1, Y1, 0, 300);
  const wl = await R.waitLine(/^§WALL commit |^§WALL-REFUSE /, m, 30000); if (wl && / commit /.test(wl)) await R.settle(m); await K.toolOff();
  const walls = (await K.rows(n0)).filter(r => r.op_type === 'GEOM_WALL'), south = walls.find(w => w.p.axis.line.every(q => Math.abs(q[1] - Y0) < 0.5)), north = walls.find(w => w.p.axis.line.every(q => Math.abs(q[1] - Y1) < 0.5));
  if (!south || !north) { console.log('§TAKE_D FATAL the rectangle'); process.exit(1); }
  const AN = [[X0 + 4 - 2.5, Y1 + 9.5, 4.0], [X0 + 4, Y1, 1.1]];
  const D1 = await copyInto(P.glass, south.id, X0 + 3, -1, A1);
  const D2 = P.door ? await copyInto(P.door, north.id, X0 + 1.8, 1, AN) : null, W1 = P.win ? await copyInto(P.win, north.id, X1 - 0.6 - (P.winW || 1) / 2, 1, AN) : null;   // the narrowest window, its far jamb 0.6 m inside the corner
  console.log('§TAKE_D_SETUP2 walls=' + walls.map(w => w.id) + ' D1=' + D1 + ' D2=' + D2 + ' W1=' + W1);
  await K.toolOn('slab'); await K.setKind('room'); await K.setMode('pick'); await K.typeIn('#dim-slab-t', '');
  await K.camCut(A1[0], A1[1]); await R.startRec(); await R.hold(400);

  // ═══ beat 14: the room, the real Save button, the fields clear ═══
  await R.mark('fix_start');
  n0 = await K.len(); m = R.slog.length; const rq = await facePt(south.id, X0 + 6, 2.2, -1); await K.clickAt(rq[0], rq[1], rq[2], 550);
  const rl = await R.waitLine(/^§SLAB commit |^§SLAB-REFUSE /, m, 30000); if (rl && / commit /.test(rl)) await R.settle(m); await R.hold(600); await K.toolOff();
  const room = (await K.rows(n0)).find(r => r.op_type === 'GEOM_SLAB');
  // the fields: the cost ledger counts moves (W-LEDGER-CLEAR's own setup: a wall of the rectangle nudged, M, →), then the Wall tool's fields, each the element at its own centre
  { const east = walls.find(w => w.p.axis.line.every(q => Math.abs(q[0] - X1) < 0.5)); await K.select(east.id); await K.camCut(A1[0], A1[1]); await R.mark('nudge_start');
    await K.hit('m'); await R.hold(300); const c0 = await pg.evaluate(() => window.Bonsai.oplog.cursor), mm = R.slog.length; await K.hit('ArrowRight');
    const tw = Date.now(); while (Date.now() - tw < 15000 && await pg.evaluate(() => window.Bonsai.oplog.cursor) === c0) await R.hold(80); await R.settle(mm, 30000);
    console.log('§TAKE_D_NUDGE ' + (R.slog.slice(mm).find(l => /^§MOVE commit /.test(l)) || '(no §MOVE line)').slice(0, 160));
    await pg.keyboard.press('Escape'); await R.hold(150); await pg.keyboard.press('Escape'); await pg.evaluate(() => window.Bonsai.select(null)); await K.camCut(A1[0], A1[1]); }
  { const tw = Date.now(); while (Date.now() - tw < 15000 && !(await pg.evaluate(() => { const L = document.getElementById('s10-ledger'); return !!L && L.style.display !== 'none' && L.getBoundingClientRect().width > 0; }))) await R.hold(150); }
  await K.camCut(A1[0], A1[1]); await K.toolOn('wall'); await R.hold(500);
  const clr = await pg.evaluate(() => { const L = document.getElementById('s10-ledger'), shown = !!L && L.style.display !== 'none' && L.getBoundingClientRect().width > 0, out = [];   // position:fixed: offsetParent is null, so the box decides
    for (const e of document.querySelectorAll('#dim-row input, #dim-row select')) { if (!e.offsetParent) continue; const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); out.push([e.id, h === e || e.contains(h)]); }
    const lh = shown ? (() => { const r = L.getBoundingClientRect(), h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return h === L || L.contains(h); })() : false; out.push(['s10-ledger', lh]); return { ledger: shown, ledgerRect: shown ? (() => { const r = L.getBoundingClientRect(); return [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; })() : null, fields: out }; });
  await R.mark('fields_shown', { stat: await K.stat(), ledger: clr.ledgerRect }); await R.hold(1200); await R.mark('fields_done'); await K.toolOff();
  console.log('§TAKE_D_FIELDS ' + JSON.stringify(clr));
  assert('FIELDS', 'with the cost ledger shown, every shown field of the dimension row is clear at its own centre at 1920 × 1080 (W-LEDGER-CLEAR L1)', clr.ledger && clr.fields.length > 0 && clr.fields.every(f => f[1]), JSON.stringify(clr));
  const sv = await K.centre('#b-save'); await R.glide(sv[0], sv[1], 550); m = R.slog.length; await R.mark('save_press'); await pg.click('#b-save');
  const gl = await R.waitLine(/^§SAVE_GATE /, m, 60000); { const tw = Date.now(); while (Date.now() - tw < 20000 && !(await pg.evaluate(() => !!window.__lastSaveResult))) await R.hold(200); }
  const res = await pg.evaluate(() => { const r = window.__lastSaveResult || {}; return { ok: r.ok, reason: r.reason, red: (r.red || []).map(q => [q.kind, q.a, q.b]) }; }); await R.hold(1400); await R.mark('save_done', { stat: await K.stat() }); await R.mark('fix_done');
  const roomRed = room ? res.red.filter(q => q[1] === room.id || q[2] === room.id) : ['no room'];
  console.log('§TAKE_D_SAVE room=' + (room && room.id) + ' ' + (rl || '').slice(0, 140) + ' | ' + (gl || '(no §SAVE_GATE)') + ' result=' + JSON.stringify(res) + ' stat=' + JSON.stringify(await K.stat()));
  assert('ROOMSAVE', 'a room on a wall chain holding a door: the real Save button\'s gate names NO red pair with the room (W-ROOM-SAVE S2)', !!room && room.p.kind === 'room' && !!gl && roomRed.length === 0, JSON.stringify({ room: room && room.id, red: res.red }));

  // ═══ beat 5: a door and a window, back to back ═══
  const facts = (f) => pg.evaluate((fid) => { const mm = window.__dc.mesh(fid); if (!mm) return null; const p = mm.geometry.attributes.position, b = window.__dc.box(fid), kw = (b[3] - b[0]) >= (b[4] - b[1]) ? 0 : 1;
    const a = []; for (let i = 0; i < p.count; i++) a.push(kw === 0 ? p.getX(i) : p.getY(i)); a.sort((x, y) => x - y); const o = []; for (const v of a) if (!o.length || v - o[o.length - 1] > 1e-4) o.push(v);
    return { w: b[3 + kw] - b[kw], pw: o.map(v => Math.round((v - o[0]) * 1e5) / 1e5), hash: window.__dc.hash(fid) }; }, f);
  const kept = (a, b) => JSON.stringify(a.slice(0, 2)) === JSON.stringify(b.slice(0, 2)) && near(a[a.length - 1] - a[a.length - 2], b[b.length - 1] - b[b.length - 2]);
  let bb = false;
  if (D2 && W1) {
    const fd0 = await facts(D2), fw0 = await facts(W1), WD = Math.round((fd0.w + 0.2) * 1e4) / 1e4, WW = Math.round((fw0.w + 0.2) * 1e4) / 1e4;
    const NC = (u) => [[u - 1.6, Y1 + 4.2, 1.9], [u, Y1, 1.1]];
    await K.select(D2); const cd = (await K.box(D2)); await K.camCut(...NC((cd[0] + cd[3]) / 2)); await R.mark('door_start'); await R.hold(250);
    const e1 = await K.typed('door', '#dim-param', 'w=' + WD, PRE); await R.hold(700); await R.mark('door_done');
    await K.select(W1); const cw = (await K.box(W1)); await K.camCut(...NC((cw[0] + cw[3]) / 2)); await R.mark('win_start'); await R.hold(250);
    const e2 = await K.typed('win', '#dim-param', 'w=' + WW, PRE); await R.hold(1100); await R.mark('win_done');
    const fd1 = await facts(D2), fw1 = await facts(W1);
    console.log('§TAKE_D_B2B door ' + (e1.line || '').slice(0, 160) + ' | window ' + (e2.line || '').slice(0, 160) + ' door ' + JSON.stringify([fd0.pw, fd1.pw]) + ' window ' + JSON.stringify([fw0.pw, fw1.pw]));
    bb = e1.rows.length === 1 && e1.rows[0].op_type === 'GEOM_PARAM' && near(fd1.w, WD) && kept(fd0.pw, fd1.pw) && e2.rows.length === 1 && e2.rows[0].op_type === 'GEOM_PARAM' && near(fw1.w, WW) && kept(fw0.pw, fw1.pw);
    cost('door', e1.line); cost('window', e2.line);
  }
  assert('BACK2BACK', 'a door then a window, w + 0.2 each = ONE GEOM_PARAM each; overall w = typed; the frame planes kept (F12)', bb, JSON.stringify({ D2, W1 }));

  // ═══ beats 8–9: the glass door's rules, a guess switched ═══
  const selectSide = async (fid) => { for (const sd of [-4.5, 4.5]) { const r = await pg.evaluate((f, sd) => { const b = window.__dc.box(f); if (!b) return null; const c = [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2], thinX = (b[3] - b[0]) < (b[4] - b[1]);
      window.__dc.look([thinX ? c[0] + sd : c[0] - 0.6, thinX ? c[1] + 0.6 : c[1] + sd, c[2] + 0.35], c); return { p: window.__dc.px(c[0], c[1], c[2]), cam: [thinX ? c[0] + sd : c[0] - 0.6, thinX ? c[1] + 0.6 : c[1] + sd, c[2] + 0.35], c }; }, fid, sd);
      if (!r) continue; await R.hold(250); await R.glide(r.p[0], r.p[1], 450); await R.press(); await R.hold(300); await K.still(); await pg.evaluate((p, t) => window.__dc.look(p, t), r.cam, r.c); await R.hold(250);
      if (await pg.evaluate(() => window.Bonsai._selId) === fid) return r; } return null; };
  const panel = () => pg.evaluate(() => { const Pp = document.getElementById('pp-panel'); if (!Pp || Pp.style.display !== 'block') return null;
    return { group: !!Pp.querySelector('[data-pp-group="How it resizes"]'), rect: (() => { const r = Pp.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })(), rows: Array.from(Pp.querySelectorAll('.pp-rule')).map(r => ({ key: r.getAttribute('data-pp-rule-key'), level: r.getAttribute('data-pp-level'), yellow: r.classList.contains('dm-defrow'), chip: r.querySelector('.dm-src') ? r.querySelector('.dm-src').getAttribute('data-src') : null, sel: r.querySelector('select') ? r.querySelector('select').getAttribute('data-pp-rule') : null, opts: r.querySelector('select') ? Array.from(r.querySelector('select').options).map(o => o.value) : [] })) }; });
  await R.mark('rules_start');
  const ss = await selectSide(D1);
  let p1 = null; { const tw = Date.now(); while (Date.now() - tw < 15000) { p1 = await panel(); if (p1 && p1.rows.some(r => r.key === 'w.stretch')) break; await R.hold(250); } }
  await R.hold(1800); await R.mark('rules_shown', { panel: p1 && p1.rect });
  const r1 = p1 && p1.rows.find(r => r.key === 'w.stretch');
  console.log('§TAKE_D_RULES selected=' + !!ss + ' panel=' + JSON.stringify(p1).slice(0, 700));
  assert('RULES', 'the glass door selected (a real click through its hole) → "How it resizes": every row a level; the w stretch row DEFAULT, yellow, chip "default" (W-FAMILY-YELLOW page P1)', !!ss && !!p1 && p1.group && p1.rows.length > 0 && p1.rows.every(r => !!r.level) && !!r1 && r1.level === 'DEFAULT' && r1.yellow && r1.chip === 'default', JSON.stringify(r1));
  let sw = false;
  if (r1 && r1.sel) {
    const f0 = await facts(D1), W2 = Math.round((f0.w + 0.2) * 1e4) / 1e4;
    const e3 = await K.typed('gw', '#dim-param', 'w=' + W2, PRE); await R.hold(500);
    const bW = await facts(D1), opts = r1.opts.map(o => JSON.parse(o)), ci = await pg.evaluate(() => { const s = document.querySelector('#pp-panel select[data-pp-rule="rule.w.band"]'); return s ? s.selectedIndex : -1; }), target = opts[ci - 1];
    const sp = await K.centre('#pp-panel select[data-pp-rule="rule.w.band"]'); if (sp) await R.glide(sp[0], sp[1], 500);
    const nS = await K.len(), mS = R.slog.length; await R.mark('switch_press', { sel: await K.rect('#pp-panel select[data-pp-rule="rule.w.band"]') });
    await pg.select('#pp-panel select[data-pp-rule="rule.w.band"]', JSON.stringify(target));
    const l4 = await R.waitLine(/^§FAMILY-RULE-SWITCH |^§PARAM-REFUSE /, mS, 30000); if (l4 && /SWITCH/.test(l4)) await R.settle(mS); await R.hold(1100); await R.mark('switch_done');
    const rowsS = await K.rows(nS), bS = await facts(D1), band = f => f.pw.slice(1).map((v, i) => Math.round((v - f.pw[i]) * 1e4) / 1e4), d = band(bS).map((v, i) => Math.round((v - band(bW)[i]) * 1e4) / 1e4);
    await R.mark('sundo_start'); await K.key('KeyZ'); const hU = (await facts(D1)).hash; await R.mark('sundo_done'); await R.hold(1200); await K.key('KeyY'); const hR = (await facts(D1)).hash; await R.hold(800); await R.mark('sredo_done');
    console.log('§TAKE_D_SWITCH ' + (e3.line || '').slice(0, 140) + ' | ' + (l4 || '(no line)').slice(0, 200) + ' rows=' + JSON.stringify(rowsS.map(r => [r.op_type, r.p && r.p.path])) + ' bands ' + JSON.stringify(band(bW)) + ' → ' + JSON.stringify(band(bS)) + ' Δ=' + JSON.stringify(d) + ' undo ' + (hU === bW.hash) + ' redo ' + (hR === bS.hash));
    sw = e3.rows.length === 1 && rowsS.length === 1 && rowsS[0].op_type === 'GEOM_PARAM' && rowsS[0].p.path === 'rule.w.band' && d.filter(x => x !== 0).length === 2 && d.some(x => near(x, 0.2)) && d.some(x => near(x, -0.2)) && hU === bW.hash && hR === bS.hash;
    cost('switch', l4);
  }
  assert('SWITCH', 'w + 0.2, then the band left of the centre chosen in the yellow row\'s list = ONE GEOM_PARAM rule.w.band: that band +0.2, the centre band back; Ctrl+Z byte-exact, Ctrl+Y (W-FAMILY-YELLOW page P2)', sw, '');

  // ═══ beat 11: a rail on one slope grows along it ═══
  const sl = await pg.evaluate(async () => { const DP = window.DesignerParam, FF = window.FamilyFlex, L = window.Bonsai.library, ops = DP.liveOps(), tried = [];
    for (const o of ops) { const Q = o.parameters || {}; if (o.op_type !== 'GEOM_INSERT' || Q.ifc_class !== 'IfcRailing' || !Q.realGeomHash || Q.anchorOnly) continue; const e = L.realGeometryEntry(Q.realGeomHash); if (!e) continue;
      const A = FF.planFor(Q.realGeomHash, e.v, e.f); if (!(A.axes.w.ok && A.axes.w.slope)) { tried.push(o.id + ':' + (A.axes.w.ok ? 'no-slope' : A.axes.w.reason)); continue; }
      const W = Math.round((A.axes.w.ext + 1.0) * 1e4) / 1e4, ck = await DP.checkFamily(o.id, o, 'w', W, ops); if (ck.ok) return { fid: o.id, W, ext: A.axes.w.ext, tried }; tried.push(o.id + ':slope but ' + ck.reason); }
    return { fid: null, tried }; });
  console.log('§TAKE_D_SLOPEPICK ' + JSON.stringify(sl));
  if (sl.fid == null) assert('SLOPE', 'a railing whose w takes the slope rule', false, JSON.stringify(sl.tried));
  else {
    const cam = await pg.evaluate((F) => { const T = window.THREE, b = window.__dc.box(F), c = new T.Vector3((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2), ms = window.Bonsai.group().children.filter(o => o.isMesh && o.visible && !o.userData.anchor && o.userData.featureId !== F); let best = null;
      for (const ez of [0.2, 0.4]) for (let k = 0; k < 24; k++) { const a = k / 24 * 2 * Math.PI, d = new T.Vector3(Math.cos(a), Math.sin(a), ez).normalize(), h = new T.Raycaster(c.clone(), d, 0.05, 9).intersectObjects(ms, false)[0], free = h ? h.distance : 9; if (!best || free > best.free) best = { d: [d.x, d.y, d.z], free }; }
      const dist = Math.max(2.4, Math.min(best.free - 0.3, 6)); return { pos: [c.x + best.d[0] * dist, c.y + best.d[1] * dist, c.z + best.d[2] * dist], tgt: [c.x, c.y, c.z] }; }, sl.fid);
    await K.select(sl.fid); await K.camCut(cam.pos, cam.tgt); await R.mark('slope_start'); await R.hold(250);
    const rules = await pg.evaluate(f => { const L = window.DesignerParam.familyRules(f); return L ? L.rules.map(r => ({ key: r.key, kind: r.kind, level: r.level })) : null; }, sl.fid);
    const e4 = await K.typed('slope', '#dim-param', 'w=' + sl.W, PRE); await R.hold(1500); await R.mark('slope_done');
    const fc = R.slog.slice(e4.mark).find(l => /§FAMILY-COUNT fold /.test(l)) || '', fm = fc.match(/ n (\d+)→(\d+)/), wr = rules && rules.find(r => r.kind === 'slope');
    console.log('§TAKE_D_SLOPE ' + (e4.line || '(no line)').slice(0, 220) + ' | ' + fc.slice(0, 200) + ' rules=' + JSON.stringify(rules));
    assert('SLOPE', 'the rail w=' + sl.W + ' = ONE GEOM_PARAM; it grows along its one slope, its w rule kind slope at level DEFAULT (yellow)' + (fm ? '; its sloped run ' + fm[1] + ' → ' + fm[2] : '') + ' (§2.4, Y8)',
      e4.rows.length === 1 && e4.rows[0].op_type === 'GEOM_PARAM' && !!wr && wr.level === 'DEFAULT' && (!fm || +fm[2] >= +fm[1]), JSON.stringify({ fm: fm && fm.slice(1), wr }));
    cost('slope', e4.line);
  }

  // ═══ beat 13: Insert — the real shape at once, or refused ═══
  await pg.keyboard.press('Escape'); await pg.evaluate(() => window.Bonsai.select(null)); await K.camCut(A1[0], A1[1]);
  await R.mark('ins_start'); const ib = await K.centre('#b-insert'); await R.glide(ib[0], ib[1], 450); await pg.click('#b-insert'); await R.hold(600);
  const CI = await pg.evaluate(async () => { const L = window.Bonsai.library, cards = Array.from(document.querySelectorAll('#ins-panel .ins-c[data-hash]')).map(e => e.getAttribute('data-hash'));
    const any = cards.find(h => L.get(h) && L.get(h).gh); if (any) await L.ensureMesh(any);
    const withMesh = cards.find(h => L.hasMesh(h)), nm = L.catalog().find(c => !L.hasMesh(c.hash) && (c.name || c.id));
    const vc = h => { const c = L.get(h), g = c && c.gh && L._geom && L._geom[c.gh]; if (!g) return null; return Math.round(atob(g.v).length / 12); };
    return { cards: cards.length, withMesh, noMesh: nm ? nm.hash : null, assetVerts: withMesh ? vc(withMesh) : null, name: withMesh ? (L.get(withMesh).name || L.get(withMesh).id) : null, noName: nm ? (nm.name || nm.id) : null }; });
  console.log('§TAKE_D_INSERT catalog ' + JSON.stringify(CI));
  const placeAt = async (hash, x, y, tag) => { const cp = await pg.evaluate(h => { const e = document.querySelector('#ins-panel .ins-c[data-hash="' + h + '"]'); if (!e) return null; e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, hash);
    if (cp) { await R.glide(cp[0], cp[1], 450); await pg.mouse.click(cp[0], cp[1]); await R.hold(300); }
    const p = await K.px(x, y, 0), n0 = await pg.evaluate(() => window.Bonsai.oplog.length), mm = R.slog.length; await R.glide(p[0], p[1], 500); await R.mark(tag); await pg.mouse.down(); await C.sleep(50); await pg.mouse.up();
    const first = await pg.evaluate(async (n) => { for (let i = 0; i < 400; i++) { const O = window.Bonsai.oplog; if (O.length > n) { const id = O._geomOps()[O._geomOps().length - 1].id; const mm2 = window.Bonsai.group().children.find(o => o.isMesh && o.userData.featureId === id); if (mm2) return { id, verts: mm2.geometry.attributes.position.count }; } await new Promise(r => setTimeout(r, 10)); } return null; }, n0);
    await R.hold(1200); await R.settle(mm, 30000); const n1 = await pg.evaluate(() => window.Bonsai.oplog.length); return { rows: n1 - n0, first, refuse: R.slog.slice(mm).find(l => /^§INSERT-REFUSE /.test(l)) || null }; };
  const i1 = CI.withMesh ? await placeAt(CI.withMesh, X0 + 4, Y0 - 3.5, 'ins_press1') : null; await R.mark('ins_placed');
  let i2 = null;
  if (CI.noMesh) { const sp = await K.centre('#ins-search'); if (sp) await R.glide(sp[0], sp[1], 400); await pg.click('#ins-search', { clickCount: 3 }); await R.type(String(CI.noName), 16); await R.hold(400); await R.mark('ins_search');
    i2 = await placeAt(CI.noMesh, X0 + 6.5, Y0 - 3.5, 'ins_press2'); await R.hold(800); }
  await R.mark('ins_done', { stat: await K.stat(), toast: await K.rect('#toast-stack .toast:last-child') });
  console.log('§TAKE_D_INSERT N1 ' + JSON.stringify(i1) + ' N2 ' + JSON.stringify(i2));
  assert('INSERT', 'Insert ▸ "' + CI.name + '" → ONE row, drawn FIRST with the asset\'s ' + CI.assetVerts + ' vertices (not a box); "' + CI.noName + '" (no mesh) → refused entry-no-real-mesh, 0 rows (W-INSERT-NO-BOX N1 / N2)',
    !!i1 && i1.rows === 1 && !!i1.first && i1.first.verts === CI.assetVerts && CI.assetVerts !== 8 && !!i2 && i2.rows === 0 && /reason=entry-no-real-mesh/.test(i2.refuse || ''), JSON.stringify({ i1, i2 }));
  await pg.click('#b-insert').catch(() => { }); await R.hold(200);
  const v = await pg.evaluate(async () => { const r = await window.Bonsai.oplog.verify(); return { ok: !!(r && (r.ok === true || r === true)), r: JSON.stringify(r).slice(0, 160) }; });
  console.log('§DP-SIGNED D verify=' + v.r); assert('SIGNED', 'the whole op-log verifies (F10)', v.ok, v.r);
  console.log('§TAKE_D_OUTSIDE requests=' + R.outside.length + ' hosts=' + JSON.stringify([...new Set(R.outside.map(x => x.split('/').slice(0, 3).join('/')))]));
  console.log('§TAKE_D_ERRORS page=' + R.errs.length + ' ' + R.errs.slice(0, 3).join(' | '));
  await R.stopRec();
  R.save({ elements, verdicts: V, pick: P, slope: sl, insert: { CI, i1, i2 } });
  console.log('§TAKE_D_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  await br.close(); await S.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_D crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
