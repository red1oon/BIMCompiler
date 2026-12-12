// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART I, take B: beat 13 "and all of it works with the network cut off". W-DESIGNER-CHAIN phase B's cut
// (bim-ootb modeller/tests/witness_designer_chain.js): ONE online visit installs the service worker; the server is closed; the browser restarts with every
// request behind a dead proxy; the cut itself is checked (the origin, an outside host and OCI all blocked). Then, on a NEW EMPTY model, at film tempo:
// walls (a new type) + floor + hip roof + h=3.2 + Edit type + Ctrl+Z / Ctrl+Y + IFC export, each committing. Counted for the WHOLE offline take: every
// request outside the page's own origin (house style OFFLINE "0 outside requests"; the three probe fetches of the cut check are excluded by URL), every
// failed request for an app file, every page error. NVIDIA GPU under `flock /tmp/claude-1000/gpu.lock`. Read take_B.log; the exit code is not evidence.
// usage: OO=<bim-ootb worktree> node take_offline.js <out dir>
'use strict';
const path = require('path'), fs = require('fs'), os = require('os');
const C = require('./take_common');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(OUT, { recursive: true });
let pass = 0, fail = 0; const assert = (n, ok, x) => { if (ok) pass++; else fail++; console.log('  ' + (ok ? '✅ ' : '❌ ') + n + (x ? '  ' + x : '')); };
const PROBE = /\/__none|example\.com|oraclecloud\.com\/n\/x\//;

(async () => {
  const port = 19000 + Math.floor(Math.random() * 3000), UDD = fs.mkdtempSync(path.join(os.tmpdir(), 'lmoff-'));
  let S = await C.serve(OO, port); const base = 'http://127.0.0.1:' + port;
  let br = await C.launch({ udd: UDD }), pg = await br.newPage(); await pg.setViewport({ width: C.VW, height: C.VH });
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 }); await pg.waitForFunction('window.__sceneReady===true && !!window.Bonsai', { timeout: 120000 });
  await pg.evaluate(async () => { await navigator.serviceWorker.ready; for (let i = 0; i < 240 && !navigator.serviceWorker.controller; i++) await new Promise(z => setTimeout(z, 500)); }); await C.sleep(4000);
  const cached = await pg.evaluate(async () => { let n = 0; for (const k of await caches.keys()) n += (await (await caches.open(k)).keys()).length; return n; });
  console.log('§TAKE_B online visit done, cached entries=' + cached);
  await br.close(); await S.close();
  br = await C.launch({ udd: UDD, extra: ['--proxy-server=http://127.0.0.1:9', '--proxy-bypass-list=<-loopback>'] });
  const R = await C.rig(br, base, OUT, 'B'); pg = R.pg;
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 }); await pg.waitForFunction('window.__sceneReady===true && !!window.Bonsai', { timeout: 120000 });
  const net = await pg.evaluate(async () => { const t = async u => { try { await fetch(u, { mode: 'no-cors', cache: 'no-store' }); return 'reached'; } catch (e) { return 'blocked'; } }; return [await t('https://objectstorage.ap-kulai-2.oraclecloud.com/n/x/b/x/o/p' + Date.now()), await t('https://example.com/?' + Date.now()), await t('/__none' + Date.now())]; });
  console.log('§TAKE_B cut ' + JSON.stringify(net));
  if (net.some(x => x !== 'blocked')) { console.log('§TAKE_B INCONCLUSIVE the network was not really cut'); assert('B CUT INCONCLUSIVE', false); }
  else {
    await C.installHelpers(pg);
    const blur = () => pg.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
    const typeIn = async (sel, v) => { await pg.click(sel, { clickCount: 3 }); await pg.keyboard.press('Backspace'); if (v !== '') await pg.keyboard.type(String(v)); await blur(); };
    const DW = () => pg.evaluate(() => ({ active: window.DesignerWall.active, tool: window.DesignerWall.tool, mode: window.DesignerWall.mode, kind: window.DesignerWall.kind }));
    const toolOn = async (tool) => { const m = R.slog.length; await pg.click('#b-' + tool); await R.waitLine(/§(WALL|SLAB|ROOF) tool on/, m, 60000); };
    const toolOff = async () => { const s = await DW(); if (s && s.active) { await pg.click('#b-' + s.tool); await R.hold(150); } };
    const setMode = async (m) => { for (let i = 0; i < 6 && (await DW()).mode !== m; i++) { await pg.click('#b-wallmode'); await R.hold(100); } };
    const setKind = async (k) => { for (let i = 0; i < 4 && (await DW()).kind !== k; i++) { await pg.click('#b-slabkind'); await R.hold(100); } };
    const px = (x, y, z) => pg.evaluate((a, b, c) => window.__dc.px(a, b, c), x, y, z || 0);
    const X0 = 0, Y0 = 0, X1 = 8, Y1 = 6, CX = 4, CY = 3, CAM = [[CX + 6.5, Y0 - 12.5, 7.5], [CX - 0.5, CY - 0.5, 0.8]];
    await pg.evaluate((p, t) => window.__dc.look(p, t), CAM[0], CAM[1]);
    await R.startRec(); await R.hold(500);
    const step = async (name, re, fn) => { const m = R.slog.length; await fn(); const l = await R.waitLine(re, m, 30000); if (l && / commit |^§TYPE-EDIT /.test(l)) await R.settle(m); console.log('§TAKE_B_STEP ' + name + ' ' + (l || '(no line)').slice(0, 170)); return l; };
    await toolOn('wall'); await setMode('rect'); await typeIn('#dim-wall-h', '3');
    await pg.waitForFunction(() => { const e = document.getElementById('dim-wall-type'); return e && Array.from(e.options).some(o => o.value === 'new'); }, { timeout: 60000 }).catch(() => { });
    await pg.select('#dim-wall-type', 'new'); await typeIn('#dim-wall-tname', 'Ext 250'); await typeIn('#dim-wall-layers', '0.1, 0.05, 0.1');
    await R.mark('off_start'); await R.hold(300);
    const n0 = await pg.evaluate(() => window.__dc.len());
    const wl = await step('walls', /^§WALL commit |^§WALL-REFUSE /, async () => { await R.glide(...(await px(X0, Y0)), 450); await R.press(); await R.glide(...(await px(X1, Y1)), 650); await R.press(); });
    await R.hold(500); await R.mark('off_walls_done');
    await pg.select('#dim-wall-type', ''); await toolOff();
    const walls = (await pg.evaluate(n => window.__dc.rows(n), n0)).filter(r => r.op_type === 'GEOM_WALL'), south = walls.find(w => w.p.axis.line.every(q => Math.abs(q[1] - Y0) < 0.5)) || walls[0];
    const face = async (x, z) => { const b = await pg.evaluate(f => window.__dc.box(f), south.id); return px(x, b[1] - 0.002, z); };
    await toolOn('slab'); await setKind('floor'); await setMode('pick'); await typeIn('#dim-slab-t', '0.2');
    await R.mark('off_floor_start');
    const fl = await step('floor', /^§SLAB commit |§SLAB-REFUSE/, async () => { await R.glide(...(await face(CX - 2, 1.4)), 450); await R.press(); });
    await R.hold(400); await R.mark('off_floor_done'); await toolOff();
    await toolOn('roof'); await setMode('pick'); await typeIn('#dim-roof-t', '0.2'); await typeIn('#dim-roof-pitch', '30'); await typeIn('#dim-roof-oh', '0.3'); await typeIn('#dim-roof-z', '3');
    await R.mark('off_roof_start');
    const rl = await step('roof', /^§ROOF commit |§ROOF-REFUSE/, async () => { const m = R.slog.length; await R.glide(...(await face(CX - 2, 1.4)), 400); await R.press(); await R.waitLine(/§ROOF outline |§ROOF-REFUSE/, m, 30000); await R.hold(250); await blur(); await pg.keyboard.press('Enter'); });
    await R.hold(900); await R.mark('off_done'); await toolOff();
    // the rest of the chain, off camera (each must commit offline)
    await pg.evaluate(f => window.Bonsai.select(f), south.id); await R.hold(1500);
    const pl = await step('param', /^§PARAM commit |^§PARAM-REFUSE /, async () => { await typeIn('#dim-param', ''); await pg.click('#dim-param'); await pg.keyboard.type('h=3.2'); await pg.keyboard.press('Enter'); }); await blur();
    await pg.evaluate(f => window.Bonsai.select(f), walls[1].id); await R.hold(1500);
    const tl = await step('type', /^§TYPE-EDIT |^§TYPE-REFUSE /, async () => { await typeIn('#dim-type', ''); await pg.click('#dim-type'); await pg.keyboard.type('layer1=0.15'); await pg.keyboard.press('Enter'); }); await blur(); await pg.keyboard.press('Escape');
    const th = () => pg.evaluate(ids => ids.map(f => window.__dc.thin(f)), walls.map(w => w.id));
    const key = async (k) => { const a = await pg.evaluate(() => window.__dc.active()), mm = R.slog.length; await pg.keyboard.down('Control'); await pg.keyboard.press(k); await pg.keyboard.up('Control'); const t2 = Date.now(); while (Date.now() - t2 < 30000 && await pg.evaluate(() => window.__dc.active()) === a) await R.hold(100); await R.settle(mm); };
    await blur(); await key('KeyZ'); const tu = await th(); await key('KeyY'); const tr = await th();
    const ex = await pg.evaluate(async () => { const r = await window.Bonsai.ifc.exportModel({ download: false }); const u = r.bytes; let s = ''; for (let i = 0; i < Math.min(u.length, 4 << 20); i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return { n: u.length, wt: /IFCWALLTYPE\(/.test(s), fl: /IFCSLAB\([^;]*\.FLOOR\./.test(s), rf: /IFCROOF\([^;]*\.HIP_ROOF\./.test(s) }; });
    const v = await pg.evaluate(async () => { const r = await window.Bonsai.oplog.verify(); return { ok: !!(r && (r.ok === true || r === true)), len: window.Bonsai.oplog._allGeom().length }; });
    console.log('§TAKE_B_CHAIN walls=' + /commit/.test(wl || '') + ' floor=' + /commit/.test(fl || '') + ' roof=' + /commit/.test(rl || '') + ' param=' + /commit/.test(pl || '') + ' type=' + /^§TYPE-EDIT/.test(tl || '') + ' undo=' + JSON.stringify(tu.map(x => +x.toFixed(4))) + ' redo=' + JSON.stringify(tr.map(x => +x.toFixed(4))) + ' export=' + JSON.stringify(ex) + ' verify=' + JSON.stringify(v));
    assert('B OFFLINE walls + floor + hip roof + h=3.2 + Edit type each commit; undo 0.25 / redo 0.30; IFC export with IfcWallType, IfcSlab FLOOR, IfcRoof HIP_ROOF; op-log verifies (F8)',
      [wl, fl, rl, pl].every(l => / commit /.test(l || '')) && /^§TYPE-EDIT/.test(tl || '') && tu.every(x => Math.abs(x - 0.25) <= 1e-5) && tr.every(x => Math.abs(x - 0.30) <= 1e-5) && ex.n > 0 && ex.wt && ex.fl && ex.rf && v.ok, '');
    const outside = R.outside.filter(u => !PROBE.test(u)), badApp = R.failed.filter(u => !PROBE.test(u));
    console.log('§TAKE_B_OUTSIDE requests=' + outside.length + (outside.length ? ' ' + JSON.stringify(outside.slice(0, 5)) : '') + ' (probe fetches of the cut check excluded: ' + (R.outside.length - outside.length) + ')');
    console.log('§TAKE_B_FAILED appRequests=' + badApp.length + ' ' + JSON.stringify(badApp.slice(0, 5)) + ' pageErrors=' + R.errs.length + ' ' + JSON.stringify(R.errs.slice(0, 2)));
    assert('B OFFLINE 0 outside requests, 0 failed app requests, 0 page errors for the whole offline take (house style OFFLINE)', outside.length === 0 && badApp.length === 0 && R.errs.length === 0, outside.length + ' / ' + badApp.length + ' / ' + R.errs.length);
    await R.stopRec(); R.save({});
  }
  await br.close(); fs.rmSync(UDD, { recursive: true, force: true });
  console.log('§TAKE_B_RESULT ' + pass + ' PASS / ' + fail + ' FAIL');
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log('§TAKE_B crash ' + String(e && e.stack || e).slice(0, 800)); process.exit(1); });
