// ⚠ DO NOT REMOVE — POSTSCRIPT film "Unseen houses" (prompts/FILM_GERMAN_HOUSE.md §PS SPEC). THE TAKE, one catalogue house per run: the real Modeller headless (CPU GL), the
// house's 2 sheets as the nightly regression run wrote them (plan + roof), the LOCAL library the nightly built (catalogue sizes are not published), served exactly as
// witness_dxf_scan_set_page.js serves it. Qualifies -> Convert -> a turn of the model. Blocked -> Verdict ▸ Blocking, each blocking row clicked (the page zooms the
// sheet onto it) and photographed. Read the § lines; exit code is not evidence.   usage: OO=<ootb wt> LIBD=<lib dir> node ps_take.js <std dir> <out dir>
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http');
const OO = process.env.OO, LIBD = process.env.LIBD, DIR = path.resolve(process.argv[2]), OUT = path.resolve(process.argv[3]); fs.mkdirSync(OUT, { recursive: true });
const puppeteer = require(path.join(process.env.HOME, 'bim-compiler', 'node_modules', 'puppeteer')), sleep = ms => new Promise(r => setTimeout(r, ms));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.db': 'application/octet-stream' };
(async () => {
  const srv = http.createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); fs.readFile(p.startsWith('/__lib/') ? path.join(LIBD, p.slice(7)) : path.join(OO, p), (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); s.end(b); }); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars'], userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), 'pstake-')) + '/udd', protocolTimeout: 900000 });
  const pg = await br.newPage(); await pg.setViewport({ width: 1920, height: 1080 }); const logs = [], errs = []; pg.on('console', m => logs.push(m.text())); pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  await pg.setBypassServiceWorker(true); await pg.evaluateOnNewDocument(() => { const f0 = window.fetch, LP = '/dxf2bim/library/'; window.fetch = function (u, o) { const t = typeof u === 'string' ? u : (u && u.url) || '', k = t.indexOf(LP); return k >= 0 ? f0.call(this, '/__lib/' + t.slice(k + LP.length), o) : f0.call(this, u, o); }; });
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 });
  await pg.waitForFunction('window.__sceneReady===true && window.DxfImportUI && window.Bonsai && window.__restoreDone===true', { timeout: 180000 });
  const names = fs.readdirSync(DIR).filter(f => /\.dxf$/i.test(f)).sort();
  await pg.click('#b-open'); await pg.waitForSelector('#m-open-panel .mo-row[data-key="__dxf"]', { visible: true });
  const [ch] = await Promise.all([pg.waitForFileChooser(), pg.click('#m-open-panel .mo-row[data-key="__dxf"]')]); await ch.accept(names.map(n => path.join(DIR, n)));
  await pg.waitForFunction('window.DxfImportUI.state.gate && window.DxfImportUI.state.gate.verdict && window.DxfMetaEditor && !window.DxfMetaEditor.state.busy', { timeout: 300000 }); await sleep(2500);
  const g = await pg.evaluate(() => { const G = window.DxfImportUI.state.gate, v = G.verdict, n = {}; v.blocking.forEach(b => { n[b.code] = (n[b.code] || 0) + 1; }); return { ok: G.ok, verdict: v.verdict, blocking: v.blocking.length, codes: n, msgs: v.blocking.map(b => b.message.slice(0, 160)) }; });
  console.log('§PS_GATE ' + JSON.stringify(g).slice(0, 900)); console.log((logs.find(l => /§DXF-LIB/.test(l)) || '§DXF-LIB (none)').slice(0, 140));
  const panel = async name => { const c = await pg.evaluate(() => { const b = document.getElementById('dm-body'); const p = b && b.parentElement; const r = (p || b).getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) }; }); await pg.screenshot({ path: path.join(OUT, name + '.png'), clip: Object.assign(c, { scale: 2.5 }) }); };
  const toVerdict = async tabName => { await pg.evaluate(() => { if (window.DxfMetaEditor.show) window.DxfMetaEditor.show(); }); await sleep(500);
    if (!(await pg.$('[data-act="vtab"][data-tab="' + tabName + '"]'))) { const sec = await pg.$('[data-act="sec"][data-sec="verdict"]'); if (sec) { await sec.click(); await sleep(400); } }
    const tab = await pg.$('[data-act="vtab"][data-tab="' + tabName + '"]'); if (tab) { await tab.click(); await sleep(500); }
    await pg.evaluate(() => { const b = document.getElementById('dm-body'), tb = document.querySelector('[data-act="vtab"]'); if (b && tb) b.scrollTop += tb.getBoundingClientRect().top - b.getBoundingClientRect().top - 150; }); await sleep(400); };
  const res = { sheets: names, gate: g };
  // Arrange: the sheets as drawn, then each placing marking moves them into the building (the page's own animation, DxfImportUI.arrange)
  fs.mkdirSync(path.join(OUT, 'arrange'), { recursive: true }); let ka = 0;   // the screen stream (CDP screencast): screenshots alone gave ~3 frames a second
  const cdp = await pg.target().createCDPSession(); cdp.on('Page.screencastFrame', async f => { fs.writeFileSync(path.join(OUT, 'arrange', String(ka++).padStart(4, '0') + '.jpg'), Buffer.from(f.data, 'base64')); try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) { } });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 });
  res.arrange_steps = await pg.evaluate(() => window.DxfImportUI.arrange({ stepMs: 800, holdMs: 900 }).then(r => r ? (r.steps || []).length || r.steps : null));
  await sleep(1200); await cdp.send('Page.stopScreencast'); await cdp.detach();
  console.log('§PS_ARRANGE steps=' + res.arrange_steps + ' frames=' + ka);
  if (g.ok) {
    await toVerdict('blocking'); await panel('panel_gate');
    await pg.click('#dxf-convert'); await pg.waitForFunction('window.DxfImportUI.state.last && window.DxfImportUI.state.last.nInserts > 0', { timeout: 300000 }).catch(() => { }); await sleep(2500);
    res.last = await pg.evaluate(() => { const l = window.DxfImportUI.state.last; return l ? { inserts: l.nInserts, cuts: l.nCuts, fills: l.fills.length } : null; }); console.log('§PS_CONVERTED ' + JSON.stringify(res.last));
    await pg.evaluate(() => { const U = window.DxfImportUI; if (U.state && !U.state.closed && U.togglePanel) U.togglePanel(); const me = document.getElementById('dm-body'); if (me && me.parentElement && window.DxfMetaEditor.hide) window.DxfMetaEditor.hide(); });
    await pg.evaluate(() => { const g = window.Bonsai.group && window.Bonsai.group(); const A = window.A, T = window.THREE; const box = new T.Box3().setFromObject(g), c = box.getCenter(new T.Vector3()), s = box.getSize(new T.Vector3()); window.__orb = { c: [c.x, c.y, c.z], r: Math.max(s.x, s.y, s.z) * 1.15 }; });
    fs.mkdirSync(path.join(OUT, 'orbit'), { recursive: true });
    for (let k = 0; k < 48; k++) { await pg.evaluate(k => { const A = window.A, o = window.__orb; const a = -0.9 + k / 48 * 1.6; A.camera.up.set(0, 0, 1); A.controls.target.set(o.c[0], o.c[1], o.c[2]); A.camera.position.set(o.c[0] + o.r * Math.cos(a), o.c[1] + o.r * Math.sin(a), o.c[2] + o.r * 0.6); A.controls.update(); }, k); await sleep(120); await pg.screenshot({ path: path.join(OUT, 'orbit', String(k).padStart(3, '0') + '.jpg'), type: 'jpeg', quality: 90 }); }
    const R = await pg.evaluate(async () => { const r = await window.Bonsai.exportViewerDb({ download: false }); let s = ''; const u = r.bytes; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return { elements: r.elements, b64: btoa(s) }; });
    const dbf = path.join(OUT, 'CatalogueHouse_SH.db'); fs.writeFileSync(dbf, Buffer.from(R.b64, 'base64'));   // the _SH name routes a single-family house to the residential rules (WalkerDoctrine), as W-S75c
    console.log('§PS_EXPORTED elements=' + R.elements);
    if (process.env.WALK) {   // owner 2026-12-12: the walk on ONE house only ("And chose only one. Keep brief"); the MEP walk: open the DB as a building, Walk ALL, camera close, roof hidden in the picture only
    await pg.click('#b-open'); await pg.waitForSelector('#m-open-panel .mo-row[data-key="__local"]', { visible: true });
    const [fc] = await Promise.all([pg.waitForFileChooser(), pg.click('#m-open-panel .mo-row[data-key="__local"]')]); await fc.accept([dbf]);
    await pg.waitForFunction('!!window.__dwBuf && !!window.__arcSeedReady', { timeout: 600000, polling: 1000 }); await pg.evaluate(async () => { await window.__arcSeedReady; }); await sleep(3000);
    const Database = require(path.join(process.env.HOME, 'bim-compiler', 'node_modules', 'better-sqlite3')), d = new Database(dbf, { readonly: true });
    const roofs = d.prepare("select guid from elements_meta where ifc_class = 'IfcRoof'").all().map(r => r.guid);
    const rooms = d.prepare('select long_name n, storey s, center_x x, center_y y, center_z z, size_x sx, size_y sy, size_z sz from ifc_spaces order by storey, center_x').all(); d.close(); res.rooms = rooms.map(r => r.n + '@' + r.s);
    const hideRoof = () => pg.evaluate(g => { const G = window.Bonsai.group && window.Bonsai.group(), F = window.__arcFidByGuid || {}, f = {}; g.forEach(x => { if (F[x] != null) f[F[x]] = 1; }); let n = 0; if (G) G.traverse(m => { if (m.isMesh && m.userData && f[m.userData.featureId]) { m.visible = false; n++; } }); return n; }, roofs);
    console.log('§PS_ROOF_HIDDEN ' + await hideRoof() + ' rooms=' + rooms.length);
    await pg.evaluate(() => { const g = window.Bonsai.group(), A = window.A, T = window.THREE, box = new T.Box3().setFromObject(g), c = box.getCenter(new T.Vector3()), s = box.getSize(new T.Vector3()); window.__orb = { c: [c.x, c.y, c.z], r: Math.max(s.x, s.y) * 0.95 };
      A.camera.up.set(0, 0, 1); A.controls.target.set(c.x, c.y, c.z - 1); A.camera.position.set(c.x + window.__orb.r * 0.45, c.y - window.__orb.r * 0.75, c.z + window.__orb.r * 0.95); A.controls.update(); });
    fs.mkdirSync(path.join(OUT, 'walk'), { recursive: true }); await pg.evaluate(() => { window.__dwAllDone = false; });
    const all = await pg.$('[data-bnode="dw-all"]'); let k = 0;
    if (all) { await all.click(); const t0 = Date.now(); while (Date.now() - t0 < 600000) { await hideRoof(); await pg.screenshot({ path: path.join(OUT, 'walk', String(k++).padStart(3, '0') + '.jpg'), type: 'jpeg', quality: 90 }); if (await pg.evaluate(() => window.__dwAllDone === true)) break; await sleep(250); } }
    await sleep(1500); await hideRoof(); for (let j = 0; j < 8; j++) { await pg.screenshot({ path: path.join(OUT, 'walk', String(k++).padStart(3, '0') + '.jpg'), type: 'jpeg', quality: 90 }); await sleep(150); }
    res.walk = await pg.evaluate(() => { const W = window.__dwWalks || {}, o = {}; Object.keys(W).forEach(d => { const L = W[d] || []; o[d] = { all: L.length, prov: L.filter(p => p.provisional).length }; }); return { offered: !!document.querySelector('[data-bnode="dw-all"]'), done: window.__dwAllDone === true, walks: o, status: (document.getElementById('stat') || {}).textContent }; });
    console.log('§PS_WALK ' + JSON.stringify(res.walk).slice(0, 400));
    if (process.env.WALKTHRU) {   // eye level (1.6 m above each room's floor) through the ground-floor rooms, in order, looking at the next room
      fs.mkdirSync(path.join(OUT, 'thru'), { recursive: true }); const lv = rooms.filter(r => r.s === rooms[0].s); const pts = lv.map(r => [r.x, r.y, r.z - r.sz / 2 + 1.6]); let n = 0;
      for (let a = 0; a < pts.length - 1; a++) for (let u = 0; u < 1; u += 1 / 14) {
        await pg.evaluate((p, q, u) => { const A = window.A, x = p[0] + (q[0] - p[0]) * u, y = p[1] + (q[1] - p[1]) * u, z = p[2]; A.camera.up.set(0, 0, 1); A.camera.position.set(x, y, z); A.controls.target.set(x + (q[0] - p[0]) * 0.5 + 0.01, y + (q[1] - p[1]) * 0.5, z - 0.25); A.controls.update(); }, pts[a], pts[a + 1], u);
        await sleep(90); await pg.screenshot({ path: path.join(OUT, 'thru', String(n++).padStart(3, '0') + '.jpg'), type: 'jpeg', quality: 90 }); }
      res.thru = { rooms: lv.map(r => r.n), frames: n }; console.log('§PS_THRU ' + JSON.stringify(res.thru));
    }
    }
  } else {
    await toVerdict('blocking'); await panel('panel_blocking');
    const n = Math.min(g.blocking, 4); res.zooms = [];
    for (let i = 0; i < n; i++) {
      const it = await pg.$('[data-act="item"][data-i="' + i + '"]'); if (!it) break;
      await pg.evaluate(() => { window.DxfMetaEditor.state.lastZoom = null; }); await it.click(); await sleep(1300);
      const z = await pg.evaluate(() => { const z = window.DxfMetaEditor.state.lastZoom || null, A = window.A, T = window.THREE; if (!z || !z.centre || !A) return z;   // the page's own zoom centre, projected to the screen (for the ring)
        const v = new T.Vector3(z.centre[0], z.centre[1], z.centre[2] || 0).project(A.camera), r = A.renderer.domElement.getBoundingClientRect(); z.screen = [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; return z; }); const rr = await it.evaluate(e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, text: e.textContent.trim().slice(0, 140) }; });
      await pg.screenshot({ path: path.join(OUT, 'zoom_' + i + '.png') }); res.zooms.push({ zoom: z, row: rr }); console.log('§PS_ZOOM ' + i + ' ' + JSON.stringify({ zoom: z, row: rr }).slice(0, 300));
    }
  }
  res.errors = errs.length; fs.writeFileSync(path.join(OUT, 'house.json'), JSON.stringify(res, null, 1));
  console.log('§PS_ERRORS page=' + errs.length + (errs.length ? ' ' + errs.join(' | ').slice(0, 300) : '')); await br.close(); srv.close();
})().catch(e => { console.log('§PS crash ' + String(e && e.stack || e).slice(0, 500)); process.exit(1); });
