// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART II, take Q: beat 13 "with the network cut, the palette is still in the browser, and the same steps
// work, door included". W-DESIGNER-CHAIN PART=2 phase B's run (bim-ootb modeller/tests/witness_designer_chain.js): ONE online visit (the service worker
// installs; Duplex opened; Palette ▸ "Add this model's types"); the server is closed; the browser restarts on the SAME profile with every request behind a
// dead proxy; the cut itself is checked (the origin, an outside host and OCI all blocked). Then, on an EMPTY model, at film tempo, with the palette panel's
// rows: the wall type → a rectangle; the door type → a click on the south wall; floor + hip roof by Pick walls; then off camera the type edit, undo / redo,
// the IFC export (IfcWallType + IfcDoorType in the file) and the op-log verify. Counted for the WHOLE offline take: every request outside the page's own
// origin (the three probe fetches of the cut check excluded by URL), every failed request for an app file, every page error.
// NVIDIA GPU under `flock /tmp/claude-1000/gpu.lock`. Read take_Q.log after every run; the exit code is not evidence.
// usage: OO=<bim-ootb worktree> node take_offline.js <out dir>
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0; const assert = (n, ok, x) => { if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + n + (x ? '  ' + x : '')); };
const PROBE = /\/__none|example\.com|oraclecloud\.com\/n\/x\//;

(async () => {
  const port = 19000 + Math.floor(Math.random() * 3000), UDD = fs.mkdtempSync(path.join(os.tmpdir(), 'lmoff2-'));
  let S = await C.serve(OO, port); const base = 'http://127.0.0.1:' + port;
  // ── the online visit: the service worker, Duplex opened, its types added ──
  let br = await C.launch({ udd: UDD }), pg = await br.newPage(); await pg.setViewport({ width: C.VW, height: C.VH });
  const vlog = []; pg.on('console', mm => { const x = mm.text(); if (/^§/.test(x)) vlog.push(x); });
  const wl0 = async (re, mark, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30000)) { const l = vlog.slice(mark).find(x => re.test(x)); if (l) return l; await C.sleep(150); } return null; };
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 }); await pg.waitForFunction('window.__sceneReady===true && !!window.Bonsai', { timeout: 120000 });
  await pg.evaluate(async () => { await navigator.serviceWorker.ready; for (let i = 0; i < 240 && !navigator.serviceWorker.controller; i++) await new Promise(z => setTimeout(z, 500)); }); await C.sleep(4000);
  await pg.click('#b-open'); await C.sleep(300); await pg.click('#m-open-panel .mo-row[data-key="Duplex"]');
  await pg.waitForFunction(() => !!window.__dwBuf, { timeout: 120000 }).catch(() => { });
  { const t1 = Date.now(); while (Date.now() - t1 < 120000 && !vlog.some(l => /§SLIDE-SEED building=/.test(l))) await C.sleep(300); } await C.sleep(4000);
  let m = vlog.length; await pg.click('#b-palette'); await wl0(/^§PALETTE panel open/, m, 60000);
  m = vlog.length; await pg.click('#pal-add'); const al = await wl0(/^§PALETTE-ADD |^§PALETTE-REFUSE/, m, 60000);
  await pg.click('#b-palette'); await C.sleep(200);
  const E = await pg.evaluate(() => { const model = window.__dwName; return window.DesignerPalette.cached().filter(e => e.source && e.source.model === model).map(e => ({ key: e.key, cls: e.cls, name: e.name, greyed: e.greyed || null,
    t: e.params && e.params.thickness, layers: e.params && e.params.layers, h: e.params && e.params.height, verts: e.mesh ? e.mesh.v.length / 3 : 0 })); });
  const W = E.filter(e => e.cls === 'IfcWallType' && e.layers && !e.greyed).sort((a, b) => ((b.h > 0) - (a.h > 0)) || b.layers.length - a.layers.length || (a.name < b.name ? -1 : 1))[0] || null;
  const D = E.filter(e => e.cls === 'IfcDoorType' && !e.greyed).sort((a, b) => (a.name < b.name ? -1 : 1))[0] || null;
  const cached = await pg.evaluate(async () => { let n = 0; for (const k of await caches.keys()) n += (await (await caches.open(k)).keys()).length; return n; });
  console.log('§TAKE_Q online visit done, cached entries=' + cached + ' ' + (al || '(no add line)').slice(0, 200) + ' W=' + (W && W.name) + ' D=' + (D && D.name));
  await br.close(); await S.close();
  if (!W || !D) { console.log('§TAKE_Q FATAL the visit gave no palette wall / door type'); process.exit(1); }
  // ── offline ──
  br = await C.launch({ udd: UDD, extra: ['--proxy-server=http://127.0.0.1:9', '--proxy-bypass-list=<-loopback>'] });
  const R = await C.rig(br, base, OUT, 'Q'); pg = R.pg;
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 }); await pg.waitForFunction('window.__sceneReady===true && !!window.Bonsai', { timeout: 120000 });
  const net = await pg.evaluate(async () => { const t = async u => { try { await fetch(u, { mode: 'no-cors', cache: 'no-store' }); return 'reached'; } catch (e) { return 'blocked'; } }; return [await t('https://objectstorage.ap-kulai-2.oraclecloud.com/n/x/b/x/o/p' + Date.now()), await t('https://example.com/?' + Date.now()), await t('/__none' + Date.now())]; });
  console.log('§TAKE_Q cut ' + JSON.stringify(net));
  if (net.some(x => x !== 'blocked')) { console.log('§TAKE_Q INCONCLUSIVE the network was not really cut'); assert('Q CUT INCONCLUSIVE', false); }
  else {
    await C.installHelpers(pg);
    const blur = () => pg.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
    const typeIn = async (sel, v) => { await pg.click(sel, { clickCount: 3 }); await pg.keyboard.press('Backspace'); if (v !== '') await pg.keyboard.type(String(v)); await blur(); };
    const DW = () => pg.evaluate(() => ({ active: window.DesignerWall.active, tool: window.DesignerWall.tool, mode: window.DesignerWall.mode, kind: window.DesignerWall.kind }));
    const toolOn = async (tool) => { const m2 = R.slog.length; await pg.click('#b-' + tool); await R.waitLine(/§(WALL|SLAB|ROOF) tool on/, m2, 60000); };
    const toolOff = async () => { const s = await DW(); if (s && s.active) { await pg.click('#b-' + s.tool); await R.hold(150); } };
    const setMode = async (md) => { for (let i = 0; i < 6 && (await DW()).mode !== md; i++) { await pg.click('#b-wallmode'); await R.hold(100); } };
    const setKind = async (k) => { for (let i = 0; i < 4 && (await DW()).kind !== k; i++) { await pg.click('#b-slabkind'); await R.hold(100); } };
    const px = (x, y, z) => pg.evaluate((a, b, c) => window.__dc.px(a, b, c), x, y, z || 0);
    const centre = sel => pg.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel);
    const panelOpen = () => pg.evaluate(() => !!(window.DesignerPalette && window.DesignerPalette.open));
    const rowPx = async (key) => { await pg.evaluate(k => { const e = document.querySelector('#palette-panel .pal-row[data-key="' + k + '"]'); if (e) e.scrollIntoView({ block: 'center' }); }, key); await R.hold(150); return centre('#palette-panel .pal-row[data-key="' + key + '"]'); };
    const X0 = 0, Y0 = 0, X1 = 8, Y1 = 6, CX = 4, CY = 3, CAM = [[CX + 6.5, Y0 - 12.5, 7.5], [CX - 0.5, CY - 0.5, 0.8]];
    await pg.evaluate((p, t) => window.__dc.look(p, t), CAM[0], CAM[1]);
    await R.startRec(); await R.hold(500);
    const step = async (name, re, fn) => { const m2 = R.slog.length; await fn(); const l = await R.waitLine(re, m2, 30000); if (l && / commit |^§TYPE-EDIT /.test(l)) await R.settle(m2); console.log('§TAKE_Q_STEP ' + name + ' ' + (l || '(no line)').slice(0, 200)); return l; };
    // the palette, offline (IndexedDB)
    m = R.slog.length; await pg.click('#b-palette'); const po = await R.waitLine(/^§PALETTE panel open/, m, 60000);
    const has = await pg.evaluate((w, d) => { const L = window.DesignerPalette.cached(); return [L.some(e => e.key === w), L.some(e => e.key === d), L.length]; }, W.key, D.key);
    console.log('§TAKE_Q_PALETTE ' + (po || '(no panel line)') + ' W=' + has[0] + ' D=' + has[1] + ' entries=' + has[2]);
    assert('Q PALETTE the palette is still in the browser with the network cut (IndexedDB): the wall type and the door type are entries', has[0] && has[1], JSON.stringify(has));
    await R.mark('off_start'); await R.hold(300);
    const wr = await rowPx(W.key); await R.glide(wr[0], wr[1], 450);
    m = R.slog.length; await pg.click('#palette-panel .pal-row[data-key="' + W.key + '"]'); await R.waitLine(/§WALL tool on/, m, 30000); await R.hold(250);
    await setMode('rect'); if (!(W.h > 0)) await typeIn('#dim-wall-h', '3');
    const n0 = await pg.evaluate(() => window.__dc.len());
    const wl = await step('walls', /^§WALL commit |^§WALL-REFUSE /, async () => { await R.glide(...(await px(X0, Y0)), 450); await R.press(); await R.glide(...(await px(X1, Y1)), 650); await R.press(); });
    await R.hold(500); await R.mark('off_walls_done'); await toolOff();
    const rows = await pg.evaluate(n => window.__dc.rows(n), n0), walls = rows.filter(r => r.op_type === 'GEOM_WALL'), south = walls.find(w => w.p.axis.line.every(q => Math.abs(q[1] - Y0) < 0.5)) || walls[0];
    const thin0 = await pg.evaluate(ids => ids.map(f => window.__dc.thin(f)), walls.map(w => w.id));
    const face = async (x, z) => { const b = await pg.evaluate(f => window.__dc.box(f), south.id); return px(x, b[1] - 0.002, z); };
    await R.mark('off_door_start');
    if (!(await panelOpen())) { m = R.slog.length; await pg.click('#b-palette'); await R.waitLine(/^§PALETTE panel open/, m, 30000); }
    const dr = await rowPx(D.key); await R.glide(dr[0], dr[1], 450);
    m = R.slog.length; await pg.click('#palette-panel .pal-row[data-key="' + D.key + '"]'); await R.waitLine(/^§PALETTE placing armed/, m, 10000); await R.hold(200);
    const dl = await step('door', /^§PALETTE-DOOR commit |^§PALETTE-REFUSE /, async () => { await R.glide(...(await face(CX, 1.0)), 500); await R.press(); });
    await R.hold(500); await R.mark('off_door_done');
    if (await panelOpen()) { await pg.click('#b-palette'); await R.hold(150); }
    await toolOn('slab'); await setKind('floor'); await setMode('pick'); await typeIn('#dim-slab-t', '0.2');
    await R.mark('off_floor_start');
    const fl = await step('floor', /^§SLAB commit |§SLAB-REFUSE/, async () => { await R.glide(...(await face(CX - 2, 1.4)), 450); await R.press(); });
    await R.hold(400); await R.mark('off_floor_done'); await toolOff();
    await toolOn('roof'); await setMode('pick'); await typeIn('#dim-roof-t', '0.2'); await typeIn('#dim-roof-pitch', '30'); await typeIn('#dim-roof-oh', '0.3'); await typeIn('#dim-roof-z', '3');
    await R.mark('off_roof_start');
    const rl = await step('roof', /^§ROOF commit |§ROOF-REFUSE/, async () => { const m2 = R.slog.length; await R.glide(...(await face(CX - 2, 1.4)), 400); await R.press(); await R.waitLine(/§ROOF outline |§ROOF-REFUSE/, m2, 30000); await R.hold(250); await blur(); await pg.keyboard.press('Enter'); });
    await R.hold(900); await R.mark('off_done'); await toolOff();
    // the rest, off camera (each must commit offline)
    const T0 = W.t, L1 = +(W.layers[0].thickness + 0.05).toFixed(9), T1 = +(T0 + 0.05).toFixed(9);
    await pg.evaluate(f => window.Bonsai.select(f), walls[1].id); await R.hold(1500);
    const tl = await step('type', /^§TYPE-EDIT |^§TYPE-REFUSE /, async () => { await typeIn('#dim-type', ''); await pg.click('#dim-type'); await pg.keyboard.type('layer1=' + L1); await pg.keyboard.press('Enter'); }); await blur(); await pg.keyboard.press('Escape');
    const th = () => pg.evaluate(ids => ids.map(f => window.__dc.thin(f)), walls.map(w => w.id));
    const key = async (k) => { const a = await pg.evaluate(() => window.__dc.active()), mm = R.slog.length; await pg.keyboard.down('Control'); await pg.keyboard.press(k); await pg.keyboard.up('Control'); const t2 = Date.now(); while (Date.now() - t2 < 30000 && await pg.evaluate(() => window.__dc.active()) === a) await R.hold(100); await R.settle(mm); };
    await blur(); await key('KeyZ'); const tu = await th(); await key('KeyY'); const tr = await th();
    const ex = await pg.evaluate(async () => { const r = await window.Bonsai.ifc.exportModel({ download: false }); const u = r.bytes; let s = ''; for (let i = 0; i < Math.min(u.length, 4 << 20); i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return { n: u.length, wt: /IFCWALLTYPE\(/.test(s), dt: /IFCDOORTYPE\(/.test(s), fl: /IFCSLAB\([^;]*\.FLOOR\./.test(s), rf: /IFCROOF\([^;]*\.HIP_ROOF\./.test(s) }; });
    const v = await pg.evaluate(async () => { const r = await window.Bonsai.oplog.verify(); return { ok: !!(r && (r.ok === true || r === true)), len: window.Bonsai.oplog._allGeom().length }; });
    console.log('§TAKE_Q_CHAIN walls=' + /commit/.test(wl || '') + ' thin=' + JSON.stringify(thin0.map(x => +x.toFixed(5))) + ' T0=' + T0 + ' door=' + /commit/.test(dl || '') + ' floor=' + /commit/.test(fl || '') + ' roof=' + /commit/.test(rl || '') + ' type=' + /^§TYPE-EDIT/.test(tl || '') + ' undo=' + JSON.stringify(tu.map(x => +x.toFixed(4))) + ' redo=' + JSON.stringify(tr.map(x => +x.toFixed(4))) + ' export=' + JSON.stringify(ex) + ' verify=' + JSON.stringify(v));
    assert('Q OFFLINE palette walls (each Σ layers ' + T0 + ') + palette door + floor + hip roof + Edit type each commit; undo ' + T0 + ' / redo ' + T1 + '; IFC export with IfcWallType, IfcDoorType, IfcSlab FLOOR, IfcRoof HIP_ROOF; op-log verifies (F2, F7, F8)',
      [wl, dl, fl, rl].every(l => / commit /.test(l || '')) && walls.length === 4 && thin0.every(x => Math.abs(x - T0) <= 1e-5) && /^§TYPE-EDIT/.test(tl || '') && tu.every(x => Math.abs(x - T0) <= 1e-5) && tr.every(x => Math.abs(x - T1) <= 1e-5) && ex.n > 0 && ex.wt && ex.dt && ex.fl && ex.rf && v.ok, '');
    const outside = R.outside.filter(u => !PROBE.test(u)), badApp = R.failed.filter(u => !PROBE.test(u));
    console.log('§TAKE_Q_OUTSIDE requests=' + outside.length + (outside.length ? ' ' + JSON.stringify(outside.slice(0, 5)) : '') + ' (probe fetches of the cut check excluded: ' + (R.outside.length - outside.length) + ')');
    console.log('§TAKE_Q_FAILED appRequests=' + badApp.length + ' ' + JSON.stringify(badApp.slice(0, 5)) + ' pageErrors=' + R.errs.length + ' ' + JSON.stringify(R.errs.slice(0, 2)));
    assert('Q OFFLINE 0 outside requests, 0 failed app requests, 0 page errors for the whole offline take (house style OFFLINE)', outside.length === 0 && badApp.length === 0 && R.errs.length === 0, outside.length + ' / ' + badApp.length + ' / ' + R.errs.length);
    await R.stopRec(); R.save({});
  }
  await br.close(); fs.rmSync(UDD, { recursive: true, force: true });
  console.log('§TAKE_Q_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_Q crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
