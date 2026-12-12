// ⚠ DO NOT REMOVE — film "A scanned house, measured" (prompts/FILM_GERMAN_HOUSE.md §BUILD SPEC v1). THE TAKE: the real Modeller (headless, CPU GL / SwiftShader,
// never beside a live tab, no GPU) on the PUBLIC sheets samples/german_house_scan, recorded as one CDP screencast; every stage writes a mark (§TAKE_MARK)
// with the screencast clock, every state a § line read from the page (never typed here). Read take.log after every run; exit code is not evidence.
// Stages: open -> arrange (the sheets fly into place) -> gate -> yellow list -> #36 located -> Make it a door -> Convert -> orbit -> walk (PLB, ELEC).
// usage: OO=<bim-ootb worktree> node take.js <out dir>
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http');
const OO = process.env.OO, OUT = path.resolve(process.argv[2]); fs.mkdirSync(path.join(OUT, 'frames'), { recursive: true });
const puppeteer = require(path.join(process.env.HOME, 'bim-compiler', 'node_modules', 'puppeteer'));
const SAMPLE = path.join(OO, 'samples', 'german_house_scan'), sleep = ms => new Promise(r => setTimeout(r, ms));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.db': 'application/octet-stream' };
const VW = 1920, VH = 1080;
(async () => {
  const srv = http.createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]); fs.readFile(path.join(OO, p), (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); s.end(b); }); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + srv.address().port;
  const br = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars'], userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), 'ghtake-')) + '/udd', protocolTimeout: 900000 });
  const pg = await br.newPage(); await pg.setViewport({ width: VW, height: VH, deviceScaleFactor: 1 });
  const logs = [], errs = []; pg.on('console', m => logs.push(m.text())); pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const outside = []; pg.on('request', r => { const u = r.url(); if (!u.startsWith(base) && !u.startsWith('data:') && !u.startsWith('blob:')) outside.push(u.slice(0, 120)); });
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 });
  await pg.waitForFunction('window.__sceneReady===true && window.DxfImportUI && window.Bonsai && window.Bonsai.exportViewerDb && window.__restoreDone===true', { timeout: 180000 });
  // the recorder: one screencast for the whole take; frame times are the browser's own clock (metadata.timestamp, s)
  const cdp = await pg.target().createCDPSession(), frames = []; let n = 0, lastTs = 0;
  cdp.on('Page.screencastFrame', async f => { const ts = f.metadata.timestamp; const file = 'f' + String(n++).padStart(5, '0') + '.jpg'; fs.writeFileSync(path.join(OUT, 'frames', file), Buffer.from(f.data, 'base64')); frames.push({ file, ts }); lastTs = ts; try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) { } });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: VW, maxHeight: VH, everyNthFrame: 1 });
  const marks = []; const mark = async (name, extra) => { await sleep(120); const m = { name, ts: lastTs, frame: n - 1 }; if (extra) m.state = extra; marks.push(m); console.log('§TAKE_MARK ' + name + ' ts=' + lastTs.toFixed(3) + ' frame=' + (n - 1) + (extra ? ' ' + JSON.stringify(extra).slice(0, 300) : '')); };
  const hold = async ms => { const t = Date.now(); while (Date.now() - t < ms) { await pg.evaluate(() => new Promise(r => requestAnimationFrame(() => r()))).catch(() => { }); await sleep(60); } };   // keep frames coming on a still page
  const still = async (name, clip, scale) => { const f = path.join(OUT, 'still_' + name + '.png'); await pg.screenshot({ path: f, clip: Object.assign({}, clip, { scale: scale || 2.5 }) }); console.log('§TAKE_STILL ' + name + ' ' + JSON.stringify(clip)); };
  const panelClip = () => pg.evaluate(() => { const b = document.getElementById('dm-body'); const p = b && b.parentElement; const r = (p || b).getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) }; });
  const gate = () => pg.evaluate(() => { const g = window.DxfImportUI.state.gate, v = g && g.verdict; return v ? { ok: g.ok, verdict: v.verdict, blocking: v.blocking.length, accepted: (v.accepted || []).length, advisory: v.advisory.length, yellow_codes: [...new Set(v.advisory.map(a => a.code))] } : null; });
  await hold(800); await mark('page_ready');
  // 1 open the 7 public sheets (the chooser = a real click on the Open menu row)
  await pg.click('#b-open'); await pg.waitForSelector('#m-open-panel .mo-row[data-key="__dxf"]', { visible: true }); await hold(500);
  const names = fs.readdirSync(SAMPLE).filter(f => /\.dxf$/i.test(f)).sort();
  const [ch] = await Promise.all([pg.waitForFileChooser(), pg.click('#m-open-panel .mo-row[data-key="__dxf"]')]); await mark('open_click', { sheets: names });
  await ch.accept(names.map(x => path.join(SAMPLE, x)));
  await pg.waitForFunction('window.DxfImportUI.state.gate && window.DxfImportUI.state.gate.verdict && window.DxfMetaEditor && !window.DxfMetaEditor.state.busy', { timeout: 300000 }); await hold(1500);
  await mark('opened', await gate());
  // 2 arrange: the sheets as drawn, then each placing marking moves them into the building (§D34; stepMs / holdMs are the page's own options)
  await mark('arrange_start');
  const arr = await pg.evaluate(() => window.DxfImportUI.arrange({ stepMs: 420, holdMs: 500 }).then(r => r ? { steps: (r.steps || []).length || r.steps } : null));
  await hold(1500); await mark('arrange_end', arr);
  await mark('gate', await gate());
  // 3 the yellow list: Verdict ▸ Advisory (every value the drawing does not print, with its source)
  await pg.evaluate(() => { if (window.DxfMetaEditor.show) window.DxfMetaEditor.show(); }); await hold(600);
  if (!(await pg.$('[data-act="vtab"][data-tab="advisory"]'))) { const sec = await pg.$('[data-act="sec"][data-sec="verdict"]'); if (sec) { await sec.click(); await hold(500); } }
  const tab = await pg.$('[data-act="vtab"][data-tab="advisory"]'); if (tab) { await tab.click(); await hold(700); }
  const rows = await pg.evaluate(() => window.DxfImportUI.state.gate.verdict.advisory.map(a => a.code + (a.detail && a.detail.setting ? ' ' + a.detail.setting + '=' + a.detail.value + ' (' + a.detail.source + ')' : '')));
  const panel = await pg.evaluate(() => { const e = document.querySelector('[data-act="vtab"][data-tab="advisory"]'); const p = e && e.closest('[id]'); const r = p ? p.getBoundingClientRect() : null; return r ? { id: p.id, x: r.x, y: r.y, w: r.width, h: r.height } : null; });
  await mark('yellow', { rows: rows.length, panel, first: rows.slice(0, 12) });
  { const c = await panelClip(); await still('yellow_0', c);
    for (const fr of [0.33, 0.66, 1.0]) { await pg.evaluate(fr => { const b = document.getElementById('dm-body'); b.scrollTop = (b.scrollHeight - b.clientHeight) * fr; }, fr); await hold(300); await still('yellow_' + Math.round(fr * 100), c); }
    await pg.evaluate(() => { const b = document.getElementById('dm-body'), tb = document.querySelector('[data-act="vtab"][data-tab="advisory"]'); b.scrollTop = 0; if (tb) b.scrollTop = tb.getBoundingClientRect().top - b.getBoundingClientRect().top - 170; }); await hold(400); await still('yellow_verdict', c);
    await pg.evaluate(() => { document.getElementById('dm-body').scrollTop = 0; }); await hold(300); }
  // scroll the list slowly so every row passes the eye
  await pg.evaluate(async () => { const t = document.querySelector('[data-act="vtab"][data-tab="advisory"]'); let el = t; while (el && el.scrollHeight <= el.clientHeight + 4) el = el.parentElement; if (!el) return; for (let y = 0; y <= el.scrollHeight; y += 6) { el.scrollTop = y; await new Promise(r => setTimeout(r, 30)); } });
  await hold(800); await mark('yellow_scrolled');
  // 4 locate #36 (the kind row's own button zooms the sheet onto it), then "Make it a door"
  // bring the kind row into view WITHOUT scrollIntoView (it slid the whole panel sideways): the panel body scrolls vertically, the row's own strip horizontally
  const view36 = () => pg.evaluate(() => { const b = document.querySelector('[data-act="kindsw"][data-k="door"][data-x="12307.5"][data-y="-6011.2"]'); if (!b) return null;
    let el = b.parentElement; while (el && !(el.scrollWidth > el.clientWidth + 2 && /auto|scroll/.test(getComputedStyle(el).overflowX))) el = el.parentElement;
    document.querySelectorAll('*').forEach(e => { if (e.scrollLeft && e !== el) e.scrollLeft = 0; });
    if (el) { const r = b.getBoundingClientRect(), q = el.getBoundingClientRect(); el.scrollLeft += (r.right - q.right) + 12; }
    const body = document.getElementById('dm-body'); if (body) { const r = b.getBoundingClientRect(), q = body.getBoundingClientRect(); body.scrollTop += (r.top - q.top) - q.height * 0.35; }
    const r = b.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, strip: el ? el.className || el.tagName : null }; });
  const go = await pg.$('[data-act="kindgo"][data-h="36"]'); if (go) { await view36(); await hold(500); await go.click(); }
  await hold(1500); await mark('door36_located', await pg.evaluate(() => window.DxfMetaEditor.state.lastZoom || null));
  const b36 = await pg.$('[data-act="kindsw"][data-k="door"][data-x="12307.5"][data-y="-6011.2"]');
  const lab = b36 ? await b36.evaluate(b => b.textContent.trim()) : null;
  if (b36) { const rect = await view36(); await hold(900); await still('door36_strip', { x: Math.max(0, Math.round(rect.x - 300)), y: Math.round(rect.y - 40), width: 360, height: Math.round(rect.h + 80) }, 3); await mark('door36_before_click', { button: lab, rect }); await b36.click(); }
  await hold(600); await pg.evaluate(() => window.DxfMetaEditor.whenIdle && window.DxfMetaEditor.whenIdle());
  await pg.waitForFunction('window.DxfImportUI.state.gate && window.DxfImportUI.state.gate.verdict && !window.DxfMetaEditor.state.busy', { timeout: 120000 }); await hold(1500);
  const marks36 = await pg.evaluate(() => window.DxfMetaEditor.state.sheets.map(s => s.marks.filter(m => m.key === 'KIND' && m.source === 'user').map(m => s.name + ':@KIND=' + m.value + '@' + m.x + ',' + m.y)).flat());
  const ev = await pg.evaluate(() => { document.querySelectorAll('*').forEach(e => { if (e.scrollLeft) e.scrollLeft = 0; }); const r = [...document.querySelectorAll('#dm-body *')].find(e => e.children.length === 0 && /^kind_evidence$/.test(e.textContent.trim())); if (!r) return null; const body = document.getElementById('dm-body'), q = body.getBoundingClientRect(), b = r.getBoundingClientRect(); body.scrollTop += (b.top - q.top) - q.height * 0.35; const c = r.getBoundingClientRect(); return { x: c.x, y: c.y, w: c.width, h: c.height }; });
  await hold(1800); if (ev) await still('door36_after', Object.assign(await panelClip(), {}), 2.5);
  await mark('door36_after', Object.assign({ button: lab, user_marks: marks36, evidence_row: ev }, await gate()));
  // 5 Convert: walls, doors, windows from the library (matched by size), then the model turns
  await pg.click('#dxf-convert'); await mark('convert_click');
  await pg.waitForFunction('window.DxfImportUI.state.last && window.DxfImportUI.state.last.nInserts > 0', { timeout: 300000 }); await hold(2500);
  const L = await pg.evaluate(() => { const l = window.DxfImportUI.state.last; return { inserts: l.nInserts, cuts: l.nCuts, fills: l.fills.length }; });
  const cls = await pg.evaluate(async () => { const db = await window.Bonsai.oplog._ensureDb(), r = db.exec('SELECT parameters FROM kernel_ops'); const c = {}; (r.length ? r[0].values : []).forEach(v => { try { const P = JSON.parse(v[0]); if (P.ifc_class) c[P.ifc_class] = (c[P.ifc_class] || 0) + 1; } catch (e) { } }); return c; });
  await mark('converted', { last: L, op_classes: cls, libline: (logs.find(l => /§DXF-LIB/.test(l)) || '').slice(0, 160) });
  // the 3D view: close the 2D panels (the model stands behind them), frame the model, one slow turn around it
  await pg.evaluate(() => { const U = window.DxfImportUI; if (U.state && !U.state.closed && U.togglePanel) U.togglePanel(); }); await hold(700);
  console.log('§TAKE_PANELS ' + JSON.stringify(await pg.evaluate(() => [...document.querySelectorAll('[id]')].filter(e => /dxf|dm-/.test(e.id) && e.offsetParent).map(e => e.id).slice(0, 12))));
  await pg.evaluate(() => { const g = window.Bonsai.group && window.Bonsai.group(); const A = window.A, T = window.THREE; if (!g || !A) return; const box = new T.Box3().setFromObject(g), c = box.getCenter(new T.Vector3()), s = box.getSize(new T.Vector3()); window.__orb = { c: [c.x, c.y, c.z], r: Math.max(s.x, s.y, s.z) * 1.05 }; });
  const orb = await pg.evaluate(() => window.__orb); await mark('orbit_start', orb);
  for (let k = 0; k <= 120; k++) { await pg.evaluate(k => { const A = window.A, o = window.__orb; if (!A || !o) return; const a = -0.6 + k / 120 * Math.PI * 0.9; A.camera.up.set(0, 0, 1); A.controls.target.set(o.c[0], o.c[1], o.c[2]); A.camera.position.set(o.c[0] + o.r * Math.cos(a), o.c[1] + o.r * Math.sin(a), o.c[2] + o.r * 0.55); A.controls.update(); }, k); await sleep(70); }
  await hold(600); await mark('orbit_end');
  // export the Viewer database (the menu's own function), then open it as a building: the outliner's walk rows exist only for an opened .db
  const R = await pg.evaluate(async () => { const r = await window.Bonsai.exportViewerDb({ download: false }); let s = ''; const u = r.bytes; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return { elements: r.elements, b64: btoa(s) }; });
  const dbf = path.join(OUT, 'GermanHouse_SH.db'); fs.writeFileSync(dbf, Buffer.from(R.b64, 'base64')); await mark('exported', { elements: R.elements, bytes: fs.statSync(dbf).size });
  await pg.click('#b-open'); await pg.waitForSelector('#m-open-panel .mo-row[data-key="__local"]', { visible: true }); await hold(400);
  const [fc] = await Promise.all([pg.waitForFileChooser(), pg.click('#m-open-panel .mo-row[data-key="__local"]')]); await fc.accept([dbf]); await mark('db_open_click');
  await pg.waitForFunction('!!window.__dwBuf && !!window.__arcSeedReady', { timeout: 600000, polling: 1000 }); await pg.evaluate(async () => { await window.__arcSeedReady; }); await hold(3000);
  await pg.evaluate(() => { const g = window.Bonsai.group && window.Bonsai.group(); const A = window.A, T = window.THREE; if (!g || !A) return; const box = new T.Box3().setFromObject(g), c = box.getCenter(new T.Vector3()), s = box.getSize(new T.Vector3()); window.__orb = { c: [c.x, c.y, c.z], r: Math.max(s.x, s.y, s.z) * 1.05 }; });
  for (let k = 0; k <= 30; k++) { await pg.evaluate(k => { const A = window.A, o = window.__orb; if (!A || !o) return; const a = 0.4 + k / 30 * 0.3; A.camera.up.set(0, 0, 1); A.controls.target.set(o.c[0], o.c[1], o.c[2]); A.camera.position.set(o.c[0] + o.r * Math.cos(a), o.c[1] + o.r * Math.sin(a), o.c[2] + o.r * 0.9); A.controls.update(); }, k); await sleep(60); }
  await mark('db_opened', await pg.evaluate(() => ({ rooms: [...document.querySelectorAll('[data-bnode]')].filter(d => /IfcSpace|room/i.test(d.textContent)).length, group: window.Bonsai.group && window.Bonsai.group().children.length })));
  // 6 the walk: the outliner's discipline nodes (the ▶ walk entry points), PLB then ELEC, if the page offers them for this model
  const discs = await pg.evaluate(() => [...document.querySelectorAll('[data-disc]')].map(d => d.getAttribute('data-disc')));
  await mark('walk_offer', { discs });
  // Walk ALL (the outliner's own row, as witness_band_no_host_page.js): every discipline walks the rooms; counts read from the page's live placements
  await pg.evaluate(() => { window.__dwAllDone = false; });
  const all = await pg.$('[data-bnode="dw-all"]'); if (!all) console.log('§TAKE_WALK no Walk ALL row on this page');
  else { await all.click(); await mark('walk_click');
    const t0 = Date.now(); while (Date.now() - t0 < 600000) { if (await pg.evaluate(() => window.__dwAllDone === true)) break; await hold(1000); }
    await hold(2500);
    const w = await pg.evaluate(() => { const W = window.__dwWalks || {}, o = {}; Object.keys(W).forEach(d => { const L = W[d] || []; o[d] = { all: L.length, prov: L.filter(p => p.provisional).length }; }); return { done: window.__dwAllDone === true, walks: o }; });
    await mark('walk_done', w); }
  // look inside: hide the roof meshes in the picture only (the model and its data are unchanged), then look down on the rooms from above
  { const Database = require(path.join(process.env.HOME, 'bim-compiler', 'node_modules', 'better-sqlite3')), d = new Database(path.join(OUT, 'GermanHouse_SH.db'), { readonly: true });
    const rg = d.prepare("select guid from elements_meta where ifc_class = 'IfcRoof'").all().map(r => r.guid); d.close(); await pg.evaluate(g => { window.__roofGuids = g; }, rg); }
  const hid = await pg.evaluate(() => { const g = window.Bonsai.group && window.Bonsai.group(); if (!g) return { hidden: 0, why: 'no group' };
    const guids = window.__roofGuids || [], F = window.__arcFidByGuid || {}, fids = {}; guids.forEach(gd => { if (F[gd] != null) fids[F[gd]] = 1; });
    let n = 0; g.traverse(m => { if (m.isMesh && m.userData && fids[m.userData.featureId]) { m.visible = false; n++; } }); return { roof_rows: guids.length, fids: Object.keys(fids).length, hidden: n }; });
  console.log('§TAKE_HIDE_ROOF ' + JSON.stringify(hid));
  for (let k = 0; k <= 60; k++) { await pg.evaluate(k => { const A = window.A, o = window.__orb; if (!A || !o) return; const e = 0.9 + k / 60 * 1.2, a = 0.7 + k / 60 * 0.5; A.camera.up.set(0, 0, 1); A.controls.target.set(o.c[0], o.c[1], o.c[2] - 2); A.camera.position.set(o.c[0] + o.r * 0.55 * Math.cos(a), o.c[1] + o.r * 0.55 * Math.sin(a), o.c[2] + o.r * e); A.controls.update(); }, k); await sleep(70); }
  await hold(1500); await mark('walk_inside', hid);
  await cdp.send('Page.stopScreencast');
  fs.writeFileSync(path.join(OUT, 'take.json'), JSON.stringify({ frames, marks, viewport: [VW, VH] }));
  console.log('§TAKE frames=' + frames.length + ' span_s=' + (frames.length ? (frames[frames.length - 1].ts - frames[0].ts).toFixed(1) : 0) + ' marks=' + marks.length);
  console.log('§TAKE_OUTSIDE requests=' + outside.length + (outside.length ? ' ' + [...new Set(outside.map(u => u.split('/').slice(0, 3).join('/')))].join(' ') : ''));
  console.log('§TAKE_ERRORS page=' + errs.length + (errs.length ? ' ' + errs.join(' | ').slice(0, 300) : ''));
  logs.filter(l => /§DXF-LIB|§DXF-KIND|§ARR/.test(l)).slice(-12).forEach(l => console.log('  page: ' + l.slice(0, 200)));
  await br.close(); srv.close();
})().catch(e => { console.log('§TAKE crash ' + String(e && e.stack || e).slice(0, 600)); process.exit(1); });
