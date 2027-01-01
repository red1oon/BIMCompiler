// ⚠ DO NOT REMOVE — film "Data Centre cabling, part 1: the BIM" (Cabling Film): the take. Steps follow rehearse.js; the form follows scripts/film_revit_gap_map/take.js.
// ISSUE each §TAKE_VERDICT answers: did the step named in the film really happen on the LIVE site, with the number the voice says, and is a picture there (seen_*)?
// The app is the public site, real clicks and keys; nothing of it is changed (window.showOpenFilePicker is removed, as the Gap Map take does). Read the log to its last line; the exit code is not evidence.
// PRIVACY: the model is a private client's neutral copy. Every output goes under $FILM_DIR (outside any repository). Every request that sends something is counted.
// usage: node take.js <dry|take> <m|v>     part 1, the BIM: m = the Modeller (joints, cables), v = the Viewer (the Cabling discipline, the cost, the press that sends it to the ERP). run_take.sh takes the locks and the memory cap.
//   dry  = software GL with the draw calls switched off, a screenshot at every mark (layout and steps only, no graphics card)
//   take = headless on the graphics card, recorded as a CDP screencast
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const { chromium } = require('playwright');
const MODE = process.argv[2], SEG = process.argv[3];
if (!['dry', 'take'].includes(MODE) || !['m', 'v'].includes(SEG)) { console.log('usage: node take.js <dry|take> <m|v>'); process.exit(2); }
const SITE = 'https://red1oon.github.io/bim-ootb/';
const DIR = process.env.FILM_DIR || path.join(os.homedir(), '.cache/jasad_2027d/film_cabling');
const FILE = path.join(DIR, 'model', 'DataCentre.db'), OUT = path.join(DIR, MODE === 'take' ? 'take' : 'dry'), SAVED = path.join(OUT, 'saved', 'DataCentre_cabled.db');
const W = 1600, H = 760, DSF = 1.5;
// SAMPLE rates (owner, 2027-01-02: "This is a demo, so any sample will do"): the US pack holds none for the five cabling steps. Typed into the app's own rate editor, off camera.
const SAMPLES = { 'CABLE:Cutting': 1.5, 'CABLE:Pulling': 6, 'CABLE:Termination': 45, 'CABLE:Testing (internal)': 30, 'CABLE:Testing (IOW)': 60 };
for (const d of ['frames', 'saved', 'shots']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), T0 = Date.now(), now = () => Date.now() / 1000;
const say = (m) => console.log(m);
const note = (m) => say(((Date.now() - T0) / 1000).toFixed(1).padStart(7) + ' ' + m);
let pass = 0, fail = 0;
const A = (k, ok, x) => { if (ok) pass++; else fail++; say('§TAKE_VERDICT ' + SEG + '_' + k + '=' + (ok ? 'PASS' : 'FAIL') + ' ' + String(x === undefined ? '' : x).slice(0, 500)); return !!ok; };
const SLOG = [], NET = { sends: 0, hosts: {}, errors: [], away: {} };
const REC = { on: false, frames: [], n: 0, cdp: new Map() };
const MARKS = [], KEYS = [], MOUSE = [];
let ctx, page, cur = [W / 2, H / 2];

const NO_PICKER = () => { delete window.showOpenFilePicker; };
const NO_DRAW = () => { [window.WebGLRenderingContext, window.WebGL2RenderingContext].forEach((C) => { if (!C) return; ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced', 'drawRangeElements'].forEach((k) => { if (C.prototype[k]) C.prototype[k] = function () {}; });
  const ge = C.prototype.getExtension; C.prototype.getExtension = function (n) { const x = ge.call(this, n); if (x && n === 'WEBGL_multi_draw') return new Proxy(x, { get: () => function () {} }); return x; }; }); };

function watch(p) {
  p.on('console', (m) => { const t = m.text(); const i = t.indexOf('§'); if (i >= 0) { SLOG.push(t.slice(i)); say('        | ' + t.slice(i, i + 500)); } else if (m.type() === 'error') { NET.errors.push(t.slice(0, 300)); say('        | [error] ' + t.slice(0, 300)); } });
  p.on('pageerror', (e) => { NET.errors.push('[pageerror] ' + e.message.slice(0, 300)); note('[pageerror] ' + e.message.slice(0, 300)); });
  p.on('dialog', (d) => { note('§TAKE_DIALOG type=' + d.type() + ' says="' + d.message() + '"'); d.dismiss().catch(() => {}); });
}
// ── recorder: one screencast a page; frames are kept only while REC.on ──
async function cast(p) {
  if (MODE !== 'take') return;
  await p.bringToFront();
  for (const [q, c] of REC.cdp) if (q !== p) { await c.send('Page.stopScreencast').catch(() => {}); REC.cdp.delete(q); }
  if (REC.cdp.has(p)) return;
  const c = await ctx.newCDPSession(p); REC.cdp.set(p, c);
  c.on('Page.screencastFrame', async (f) => { if (REC.on) { const file = SEG + '_' + String(REC.n++).padStart(5, '0') + '.jpg'; fs.writeFileSync(path.join(OUT, 'frames', file), Buffer.from(f.data, 'base64')); REC.frames.push({ file, ts: f.metadata.timestamp }); }
    try { await c.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) { /* closed */ } });
  await c.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: W * DSF, maxHeight: H * DSF, everyNthFrame: 1 });
}
/** a still of the page kept in the frame list (a page at rest sends no screencast frame) */
async function still(p) {
  if (MODE !== 'take' || !REC.on) return;
  const file = SEG + '_' + String(REC.n++).padStart(5, '0') + '.jpg', ts = now();
  await p.screenshot({ path: path.join(OUT, 'frames', file), type: 'jpeg', quality: 92 }); REC.frames.push({ file, ts });
}
async function recOn(p) { REC.on = true; await cast(p); await sleep(250); await still(p); }
async function recOff(p) { await sleep(200); await still(p); REC.on = false; }
const rects = (p, sels) => p.evaluate((o) => { const out = {}; for (const k in o) { const e = document.querySelector(o[k]); if (!e) continue; const r = e.getBoundingClientRect(); if (r.width > 1 && r.height > 1) out[k] = [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; } return out; }, sels || {}).catch(() => ({}));
async function mark(p, name, extra, sels) {
  await still(p);
  const m = Object.assign({ name, t: now(), rect: await rects(p, sels) }, extra || {}); MARKS.push(m);
  note('§TAKE_MARK ' + SEG + ' ' + name + ' ' + JSON.stringify(Object.assign({}, m, { name: undefined })).slice(0, 600));
  if (MODE === 'dry') await p.screenshot({ path: path.join(OUT, 'shots', SEG + '_' + String(MARKS.length).padStart(2, '0') + '_' + name + '.png') }).catch(() => {});
}
// ── hand: a real mouse that glides, real keys ──
async function glide(p, x, y, ms) {
  const [x0, y0] = cur, n = Math.max(6, Math.round((ms || 550) / 25));
  for (let i = 1; i <= n; i++) { const u = i / n, e = u * u * (3 - 2 * u), px = x0 + (x - x0) * e, py = y0 + (y - y0) * e; await p.mouse.move(px, py); MOUSE.push([now(), +px.toFixed(1), +py.toFixed(1), 'm']); await sleep(18); }
  cur = [x, y];
}
async function clickAt(p, x, y, ms) { await glide(p, x, y, ms); await sleep(120); MOUSE.push([now(), x, y, 'd']); await p.mouse.down(); await sleep(70); MOUSE.push([now(), x, y, 'u']); await p.mouse.up(); await sleep(150); }
async function press(p, sel, ms) {
  const loc = p.locator(sel).first(); await loc.waitFor({ state: 'visible', timeout: 60000 }); await loc.scrollIntoViewIfNeeded();
  const b = await loc.boundingBox();
  const d = await loc.evaluate((e) => { const r = e.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { text: (e.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 60), covered: hit && hit !== e && !e.contains(hit) ? ((hit.closest('[id]') || {}).id || hit.tagName) : '' }; });
  note('§TAKE_PRESS name="' + d.text + '" at=' + Math.round(b.x + b.width / 2) + ',' + Math.round(b.y + b.height / 2) + (d.covered ? ' COVERED_BY=' + d.covered : ''));
  await clickAt(p, b.x + b.width / 2, b.y + b.height / 2, ms);
}
async function key(p, k) { KEYS.push({ t: now(), k: 'r', c: k.length === 1 ? k.toUpperCase() : k === 'Escape' ? 'Esc' : k }); note('§TAKE_KEY ' + k); await p.keyboard.press(k); await sleep(200); }
const until = async (fn, ms, what) => { const t = Date.now(); while (Date.now() - t < ms) { const v = await fn().catch(() => null); if (v) return v; await sleep(150); } throw new Error('not in ' + Math.round(ms / 1000) + ' s: ' + what); };
const slog = (re, from, ms) => until(async () => SLOG.slice(from || 0).filter((x) => re.test(x)).pop(), ms || 60000, 'log line ' + re);
const textOf = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); return e && getComputedStyle(e).display !== 'none' ? e.innerText.trim().replace(/\s+/g, ' ') : ''; }, sel);
/** is a picture there: share of sampled pixels that are not the commonest colour */
const seen = async (p, name, app) => {
  if (MODE !== 'take') return;
  const f = await p.evaluate((q) => { const X = q === 'm' ? window.A : window.APP, g = X.renderer.getContext(); if (X.composer && X._outlinePass && X._outlinePass.enabled) X.composer.render(); else X.renderer.render(X.scene, X.camera);
    const w = g.drawingBufferWidth, h = g.drawingBufferHeight, a = new Uint8Array(w * h * 4); g.readPixels(0, 0, w, h, g.RGBA, g.UNSIGNED_BYTE, a); const c = {}; let n = 0; for (let i = 0; i < a.length; i += 148) { const k = (a[i] >> 3) + ',' + (a[i + 1] >> 3) + ',' + (a[i + 2] >> 3); c[k] = (c[k] || 0) + 1; n++; } return 1 - Math.max(...Object.values(c)) / n; }, app).catch((e) => { note('§TAKE_NOTE seen failed ' + e.message); return -1; });
  A('seen_' + name, f > 0.01, 'share of the canvas that is not its commonest colour=' + f.toFixed(3));
};
/** a slow turn of the model by the mouse, as a person looks round it */
async function orbit(p, x0, y0, dx, dy, ms) {
  await glide(p, x0, y0, 350); MOUSE.push([now(), x0, y0, 'd']); await p.mouse.down();
  const n = Math.round(ms / 40); for (let i = 1; i <= n; i++) { const x = x0 + dx * i / n, y = y0 + dy * i / n; await p.mouse.move(x, y); MOUSE.push([now(), +x.toFixed(1), +y.toFixed(1), 'm']); await sleep(28); }
  MOUSE.push([now(), x0 + dx, y0 + dy, 'u']); await p.mouse.up(); cur = [x0 + dx, y0 + dy]; await sleep(400);
}

// ═══ m: the Modeller, scenes 1 and 2 ═══
const panel = () => textOf(page, '#cable-walk');
const bodyOnly = async () => (await panel()).replace(/ Settings of this layout.*$/, '');
const phase = (re, ms) => until(() => page.evaluate((q) => { const e = document.getElementById('cable-walk'); return e && new RegExp('^(' + q + ')$').test(e.dataset.phase) ? e.dataset.phase : null; }, re), ms || 300000, 'panel phase ' + re);
const M_SEL = { panel: '#cable-walk', stat: '#stat', openpanel: '#m-open-panel', localrow: '#m-open-panel .mo-row[data-key="__local"]', canvas: 'canvas', cabrow: '[data-bnode="dw-cabling"]', outliner: '[data-bnode="dw-root"]' };
async function modeller() {
  await page.goto(SITE + 'modeller/modeller.html', { waitUntil: 'load', timeout: 180000 }); await page.waitForFunction(() => window.__sceneReady === true, null, { timeout: 180000 }); await sleep(4000);
  note('§TAKE_GL ' + await page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'), x = g && g.getExtension('WEBGL_debug_renderer_info'); return x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : 'no name'; }));
  await recOn(page); await mark(page, 'start', {}, M_SEL); await sleep(600);
  await key(page, 'o'); await page.waitForSelector('#m-open-panel .mo-row[data-key="__local"]', { state: 'visible', timeout: 30000 }); await sleep(900);
  await mark(page, 'openpanel', {}, M_SEL);
  const ch = page.waitForEvent('filechooser', { timeout: 30000 }); await press(page, '#m-open-panel .mo-row[data-key="__local"]'); await sleep(400);
  await mark(page, 'picked', {}, M_SEL); await recOff(page); await (await ch).setFiles(FILE);
  await page.waitForFunction(() => window.__dwName === 'DataCentre.db' && window.Bonsai.oplog.length > 0 && !!document.querySelector('[data-bnode="dw-root"]'), null, { timeout: 900000, polling: 300 });
  await until(() => page.evaluate(() => window.FileServices && window.FileServices.state() && window.FileServices.state().n), 600000, 'the trays drawn'); await sleep(5000);
  const drawn = await page.evaluate(() => window.FileServices.state().n); A('open', drawn > 20000, 'trays drawn=' + drawn);
  await recOn(page); await mark(page, 'drawn', { drawn, stat: await textOf(page, '#stat') }, M_SEL); await seen(page, 'drawn', 'm');
  await sleep(700); await orbit(page, 700, 430, 260, -40, 2600); await mark(page, 'looked', {}, M_SEL);
  let from = SLOG.length; await press(page, '[data-bnode="dw-cabling"] .bn-walk', 900); await phase('ready|kept'); const open = await slog(/§CABLE-WALK open /, from); await sleep(700);
  await mark(page, 'panel', { panel: await bodyOnly() }, M_SEL);
  A('parts', /21,008 trays in 1,944 separate networks/.test(await panel()) && /cables=325/.test(open), open);
  await sleep(2600);
  from = SLOG.length; await press(page, '#cw-yes'); await sleep(1200); await mark(page, 'walking', { panel: await bodyOnly() }, M_SEL);
  await sleep(4000); await still(page); await phase('offer|nolist'); const jl = await slog(/§CABLE-WALK joints /, from); await sleep(1500);
  await mark(page, 'joined', { panel: await bodyOnly() }, M_SEL); await seen(page, 'joined', 'm');
  A('joints', /joined=669 /.test(jl) && /largest=2134>6695/.test(jl), jl);
  await sleep(2500);
  from = SLOG.length; const offer = await bodyOnly(); await press(page, '#cw-yes'); await mark(page, 'trial', { offer }, M_SEL);
  await phase('shown'); await sleep(900); const cl = await slog(/§CABLE-WALK cable /, from);
  await mark(page, 'shown', { panel: await bodyOnly() }, M_SEL); await seen(page, 'shown', 'm');
  A('trial', /run=112 /.test(cl) && /metres=59\.8/.test(cl) && /engineer=60/.test(cl), cl);
  await sleep(3000);
  await press(page, '#cw-yes'); await phase('others'); await sleep(1100); await mark(page, 'others', { panel: await bodyOnly() }, M_SEL);
  from = SLOG.length; await press(page, '#cw-yes'); await sleep(900); await mark(page, 'allgo', { panel: await bodyOnly() }, M_SEL);
  await phase('ask|done'); await sleep(500);
  const asked = []; let shownCross = false;
  for (let n = 1; n <= 12; n++) {
    if (await page.evaluate(() => document.getElementById('cable-walk').dataset.phase) !== 'ask') break;
    const q = await bodyOnly(), cross = /Do the cables cross here\?/.test(q); asked.push(q); note('§TAKE_ASKED "' + q + '"');
    if (cross && !shownCross) {
      shownCross = true; if (!REC.on) await recOn(page); await sleep(900); await mark(page, 'cross', { panel: q }, M_SEL); await seen(page, 'cross', 'm'); await sleep(3800);
      await press(page, '#cw-yes'); await sleep(500); await mark(page, 'crossyes', {}, M_SEL); await recOff(page);
    } else { if (REC.on) { await mark(page, 'skipfrom', {}, M_SEL); await recOff(page); } await press(page, '#cw-yes'); await sleep(900); }
    await phase('ask|done'); await sleep(400);
  }
  await phase('done'); await sleep(800); await recOn(page);
  const al = SLOG.slice(from).filter((x) => /§CABLE-WALK all /.test(x)).pop() || '';
  await mark(page, 'done', { panel: await bodyOnly(), asked: asked.length }, M_SEL); await seen(page, 'done', 'm');
  A('all', /followed=151 of=325/.test(al) && /confirmed=3/.test(al), al);
  A('asked', asked.length === 4 && shownCross, 'questions=' + asked.length);
  await sleep(1200); await orbit(page, 640, 420, 200, -20, 2200); await sleep(1500);
  await press(page, '#cw-yes'); await phase('kept|done'); await sleep(1200); await mark(page, 'kept', { panel: await bodyOnly(), stat: await textOf(page, '#stat') }, M_SEL);
  A('kept', await page.evaluate(() => document.getElementById('cable-walk').dataset.phase) === 'kept', await textOf(page, '#stat'));
  await sleep(1200);
  from = SLOG.length; const dl = page.waitForEvent('download', { timeout: 600000 }); await press(page, '#cw-save'); await sleep(500); await mark(page, 'saveclick', {}, M_SEL); await recOff(page);
  const d = await dl; await d.saveAs(SAVED); await sleep(1500);
  await recOn(page); await mark(page, 'saved', { stat: await textOf(page, '#stat') }, M_SEL); await sleep(1500); await mark(page, 'end', {}, M_SEL); await recOff(page);
  A('saved', fs.existsSync(SAVED) && fs.statSync(SAVED).size > 100e6, 'bytes=' + (fs.existsSync(SAVED) ? fs.statSync(SAVED).size : 0));
}

// ═══ v: the Viewer: the Cabling discipline, the cost, the hand-over to the ERP ═══
const V_SEL = { find: '#find-panel', tree: '#find-tree', axis: '#find-axis-toggle', bar: '#find-selected', cost: '#find-selected-cost', erpbtn: '#find-erp-btn', erpopen: '#find-erp-open', status: '#status', settings: '#settings-panel', editor: '[id^="json-editor-"]', cabrow: '[data-find-parent="CABLE"]', openpill: '#pill-open' };
const viewerReady = () => page.waitForFunction(() => { const X = window.APP; return !!(X && X.db && !X.streaming && !(X._bboxPlaceholders || []).length); }, null, { timeout: 900000, polling: 500 });
const hittable = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); if (!e) return false; const r = e.getBoundingClientRect(), st = getComputedStyle(e); if (r.width < 3 || r.height < 3 || st.visibility === 'hidden' || +st.opacity < 0.05) return false; const h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!h && (h === e || e.contains(h)); }, sel);
async function pill(sel) { if (!(await hittable(page, sel))) { await press(page, '#mobile-trigger'); await sleep(900); } return press(page, sel); }
async function openSaved(shown) {
  await page.goto(SITE + 'viewer/viewer.html?blank=1', { waitUntil: 'load', timeout: 180000 });
  await page.waitForFunction(() => !!(window.APP && typeof window.APP.openModelDb === 'function' && window.APP._SQL), null, { timeout: 180000 }); await sleep(3500);
  if (shown) { await recOn(page); await mark(page, 'blank', {}, V_SEL); await sleep(500); }
  const ch = page.waitForEvent('filechooser', { timeout: 90000 }); ch.catch(() => {}); await pill('#pill-open'); const c = await ch;
  if (shown) { await mark(page, 'picked', {}, V_SEL); await recOff(page); }
  await c.setFiles(SAVED);
  await page.waitForFunction(() => !!(window.APP && window.APP.db && window.APP.activeBuilding), null, { timeout: 900000, polling: 500 }); await viewerReady(); await sleep(9000);
}
const ghost = () => page.evaluate(() => !!(window.ghostXrayOn && window.ghostXrayOn()) || !!window.APP.xrayOn);
async function findDisc() {
  await key(page, 'f'); await page.waitForSelector('#find-axis-toggle', { state: 'visible', timeout: 120000 }); await sleep(1500);
  note('§TAKE_SHELL ghost_or_xray=' + await ghost());
  for (let i = 0; i < 3 && await ghost(); i++) { KEYS.push({ t: now(), k: 'r', c: 'Alt+Z' }); await page.keyboard.down('Alt'); await page.keyboard.press('z'); await page.keyboard.up('Alt'); await sleep(700); note('§TAKE_KEY Alt+Z ghost_or_xray=' + await ghost()); }
  for (let i = 0; i < 8 && await page.locator('#find-axis-toggle').getAttribute('data-axis') !== 'disc'; i++) { await press(page, '#find-axis-toggle'); await sleep(1100); }
}
async function pickCabling() {
  const from = SLOG.length; await press(page, '[data-find-parent="CABLE"] > span:nth-child(2)');
  await slog(/§FIND_COST scope=.* precision=\d/, from, 90000);
  let was = null, t = ''; for (let i = 0; i < 40; i++) { t = await textOf(page, '#find-selected'); if (t && t === was) break; was = t; await sleep(700); }
  return { bar: t, cost: await textOf(page, '#find-selected-cost'), title: await page.evaluate(() => (document.getElementById('find-selected-cost') || {}).title || ''), line: SLOG.slice(from).filter((x) => /§FIND_COST scope=/.test(x)).pop() || '' };
}
async function openRateEditor() {
  await pill('#pill-settings'); await page.waitForSelector('#settings-panel', { state: 'visible', timeout: 30000 }); await sleep(1300);
  await press(page, '#settings-panel >> text=Edit Project JSON'); await sleep(1200);
  const row = page.locator('#settings-panel >> text=/^5D Rate Pack \\(/').first(); await row.scrollIntoViewIfNeeded(); await sleep(600);
  const label = (await row.innerText()).trim();
  await press(page, '#settings-panel >> text=/^5D Rate Pack \\(/'); await page.waitForSelector('[data-row-id="materials/CABLE:Cutting"] input', { state: 'attached', timeout: 120000 }); await sleep(1500);
  return label;
}
async function setRates() {
  await openSaved(false); await findDisc(); const before = await pickCabling();
  note('§TAKE_RATE_BEFORE bar="' + before.bar + '" ' + before.line);
  A('before_rates_not_set', /rate not set/.test(before.cost), before.cost);
  const label = await openRateEditor(); note('§TAKE_RATE_PACK row="' + label + '"');
  for (const [id, rate] of Object.entries(SAMPLES)) {
    const inp = page.locator('[data-row-id="materials/' + id + '"] input'); const was = JSON.parse(await inp.inputValue());
    await inp.scrollIntoViewIfNeeded(); await inp.fill(JSON.stringify(Object.assign({}, was, { rate }))); await inp.press('Tab'); await sleep(400);
    note('§TAKE_SAMPLE_RATE row=' + id + ' unit=' + was.unit + ' was=' + was.rate + ' sample=' + rate + ' (typed into the rate editor, off camera)');
  }
  const kept = await page.evaluate(() => { const o = JSON.parse(localStorage.getItem('json_rates_rsmeans2024_us') || '{}'), m = o.materials || {}; return Object.keys(m).filter((k) => /^CABLE:/.test(k)).map((k) => k + '=' + m[k].rate + '/' + m[k].unit); });
  A('samples_kept', kept.length === 5 && kept.every((x) => !/=null/.test(x)), JSON.stringify(kept));
}
async function viewer() {
  if (!fs.existsSync(SAVED)) throw new Error('no saved copy: run the m take first');
  await setRates();
  MOUSE.length = 0; KEYS.length = 0;   // the set-up is off camera
  await openSaved(true);
  const n = await page.evaluate(() => window.APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0]); const b = await page.evaluate(() => window.APP.activeBuilding);
  note('§TAKE_GL ' + await page.evaluate(() => { const g = window.APP.renderer.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); return x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : 'no name'; }));
  note('§TAKE_LOCALE browser=' + await page.evaluate(() => navigator.language) + ' pack=' + await page.evaluate(() => window.RATE_TEMPLATE_NAME));
  await recOn(page); await mark(page, 'opened', { elements: n, building: b, status: await textOf(page, '#status') }, V_SEL); await seen(page, 'opened', 'v');
  const opened = await textOf(page, '#status'); A('viewer_open', /Data Centre 21,235 elements/.test(opened) && b === 'Data Centre', opened + ' | rows in elements_meta=' + n + ' building=' + b);
  await sleep(900); await findDisc(); await sleep(900);
  const rows = await page.evaluate(() => Array.from(document.querySelectorAll('.find-tree-row')).filter((x) => x.offsetParent).map((x) => x.innerText.replace(/\s+/g, ' ')).slice(0, 8));
  await mark(page, 'disc', { rows }, V_SEL); A('discipline', rows.some((r) => /Cabling \(325\)/.test(r)), JSON.stringify(rows));
  await sleep(1600);
  const pc = await pickCabling(); await sleep(1200); await mark(page, 'cost', pc, V_SEL); await seen(page, 'cost', 'v');
  A('cost', /USD [\d,]+/.test(pc.cost) && !/rateNotSet=[1-9]/.test(pc.line), pc.cost + ' | ' + pc.line + ' | ' + pc.title);
  await sleep(2800);
  const label = await openRateEditor(); A('rate_pack', /rsmeans2024_us/.test(label), label);
  await page.locator('[data-row-id="materials/CABLE:Cutting"]').evaluate((e) => e.scrollIntoView({ block: 'center' })); await sleep(900);
  const shown = await page.evaluate(() => Array.from(document.querySelectorAll('[data-row-id^="materials/CABLE:"] input')).map((i) => i.value));
  await mark(page, 'rates', { shown, label }, Object.assign({ r1: '[data-row-id="materials/CABLE:Cutting"]', r2: '[data-row-id="materials/CABLE:Testing (IOW)"]', r3: '[data-row-id="materials/CABLE:Pulling"]', r4: '[data-row-id="materials/CABLE:Termination"]', r5: '[data-row-id="materials/CABLE:Testing (internal)"]' }, V_SEL));
  await sleep(2800);
  await key(page, 'Escape'); await sleep(400); await key(page, 'Escape'); await sleep(900);
  const left = await page.evaluate(() => ['settings-panel'].concat(Array.from(document.querySelectorAll('[id^="json-editor-"]')).map((e) => e.id)).filter((i) => { const e = document.getElementById(i); return e && getComputedStyle(e).display !== 'none'; }));
  await mark(page, 'closed', { still_open: left }, V_SEL);
  // ── scene 4 ──
  if (!(await page.locator('#find-erp-btn').isVisible().catch(() => false))) { note('§TAKE_NOTE Find was closed by Escape: opened again'); await findDisc(); await pickCabling(); }
  await sleep(900);
  if (!(await hittable(page, '#find-erp-btn'))) { note('§TAKE_NOTE the ERP button is covered: Menu pressed'); await press(page, '#mobile-trigger'); await sleep(900); }
  let from = SLOG.length; await press(page, '#find-erp-btn', 800); await sleep(600); await mark(page, 'erpclick', {}, V_SEL);
  await until(async () => { const again = page.locator('#find-erp-again-push'); if (await again.isVisible().catch(() => false)) { note('§TAKE_ASKED "Push again?"'); await press(page, '#find-erp-again-push'); } return SLOG.slice(from).some((t) => /§PROJ_PUSH_(LINK|DEFER|ERR|DBERR|REFUSED) /.test(t)); }, 900000, 'the end of the push'); await sleep(2000);
  const push = SLOG.slice(from).filter((x) => /§PROJ_PUSH project=/.test(x)).pop() || '';
  await mark(page, 'pushed', { status: await textOf(page, '#status'), link: await textOf(page, '#find-erp-open'), push }, V_SEL);
  A('push', /phases=\+5 /.test(push) && /lines=\+1571 /.test(push), push);
  await sleep(3000);
  await mark(page, 'end', { status: await textOf(page, '#status') }, V_SEL); await recOff(page);
  // part one ENDS here (owner, 2027-01-02: "At least do film in 2 parts. The BIM and ERP"): the ERP's own windows are part two's.
}

(async () => {
  const env = Object.assign({}, process.env); delete env.DBUS_SESSION_BUS_ADDRESS;
  const gpu = MODE === 'take'; if (gpu) env.__EGL_VENDOR_LIBRARY_FILENAMES = '/usr/share/glvnd/egl_vendor.d/10_nvidia.json';
  const args = ['--hide-scrollbars', '--js-flags=--max-old-space-size=6144', '--ignore-gpu-blocklist'].concat(gpu ? ['--use-angle=gl-egl'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']);
  const profile = path.join(OUT, 'profile_' + SEG); fs.rmSync(profile, { recursive: true, force: true });
  if (gpu) { const smi = require('child_process').execSync('nvidia-smi --query-gpu=memory.free,memory.used --format=csv,noheader,nounits', { encoding: 'utf8' }).trim(), free = +smi.split(',')[0];
    say('§GPU_AT_START free_mb,used_mb=' + smi + ' load=' + os.loadavg()[0].toFixed(2)); if (free < 2000 || os.loadavg()[0] > 12) { say('§TAKE_RESULT ' + SEG + ' INCONCLUSIVE card or machine busy: take not started'); process.exit(3); } }
  note('§TAKE start mode=' + MODE + ' seg=' + SEG + ' load=' + os.loadavg()[0].toFixed(1) + ' args=' + JSON.stringify(args));
  ctx = await chromium.launchPersistentContext(profile, { headless: true, channel: 'chromium', env, viewport: { width: W, height: H }, deviceScaleFactor: DSF, locale: 'en-US', acceptDownloads: true, args });
  await ctx.addInitScript(NO_PICKER); if (!gpu) await ctx.addInitScript(NO_DRAW);
  ctx.on('request', (r) => { const u = new URL(r.url()); if (u.protocol === 'blob:' || u.protocol === 'data:') return; NET.hosts[u.host] = (NET.hosts[u.host] || 0) + 1; if (u.host !== 'red1oon.github.io') { const k = decodeURIComponent(u.pathname).replace(/[0-9a-f]{8,}/g, '#'); NET.away[k] = (NET.away[k] || 0) + 1; } if (r.method() !== 'GET' && r.method() !== 'HEAD') { NET.sends++; note('§TAKE_SEND method=' + r.method() + ' host=' + u.host + ' bytes=' + (r.postData() || '').length); } });
  page = ctx.pages()[0] || await ctx.newPage(); ctx.pages().forEach(watch); ctx.on('page', watch); page.setDefaultTimeout(90000);
  note('§TAKE_SITE ' + (await (await ctx.request.get(SITE + 'erp/version.json')).text()).trim());
  try { if (SEG === 'm') await modeller(); else await viewer(); }
  catch (e) { A('run', false, String(e && e.stack || e)); for (const p of ctx.pages()) await p.screenshot({ path: path.join(OUT, SEG + '_fail_' + ctx.pages().indexOf(p) + '.png') }).catch(() => {}); }
  const SHOTS = { frames: REC.frames, marks: MARKS, keys: KEYS, mouse: MOUSE, viewport: [W, H], dsf: DSF, res: { pass, fail }, net: NET, mode: MODE };
  fs.writeFileSync(path.join(OUT, 'take_' + SEG + '.json'), JSON.stringify(SHOTS));
  fs.writeFileSync(path.join(OUT, SEG + '_slog.txt'), SLOG.join('\n'));
  say('§TAKE_AWAY distinct_paths=' + Object.keys(NET.away).length + ' ' + JSON.stringify(Object.keys(NET.away).slice(0, 12)));
  A('no_model_name_asked', !Object.keys(NET.away).some((k) => /data.?centre|cabl|panel/i.test(k)), 'addresses asked outside the site=' + Object.keys(NET.away).length);
  A('nothing_sent', NET.sends === 0, 'requests that send=' + NET.sends + ' hosts=' + JSON.stringify(NET.hosts));
  say('§TAKE_RESULT ' + SEG + ' ' + (fail ? 'FAIL' : pass ? 'PASS' : 'INCONCLUSIVE') + ' mode=' + MODE + ' pass=' + pass + ' fail=' + fail + ' frames=' + REC.frames.length + ' marks=' + MARKS.length + ' console_errors=' + NET.errors.length + ' load=' + os.loadavg()[0].toFixed(1));
  await ctx.close(); process.exit(fail ? 1 : 0);
})().catch((e) => { say('§TAKE_RESULT ' + SEG + ' INCONCLUSIVE error ' + e.stack); process.exit(2); });
