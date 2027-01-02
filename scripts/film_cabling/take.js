// ⚠ DO NOT REMOVE — film "Data Centre cabling, part 1: the BIM" (Cabling Film): the take. Steps follow rehearse.js; the form follows scripts/film_revit_gap_map/take.js.
// ISSUE each §TAKE_VERDICT answers: did the step named in the film really happen on the LIVE site, with the number the voice says, and is a picture there (seen_*)?
// The app is the public site, real clicks and keys; nothing of it is changed (window.showOpenFilePicker is removed, as the Gap Map take does). Read the log to its last line; the exit code is not evidence.
// PRIVACY: the model is a private client's neutral copy. Every output goes under $FILM_DIR (outside any repository). Every request that sends something is counted.
// usage: node take.js <dry|take> <m|v>     part 1, the BIM: m = the Modeller (joints close up, cables, the engineer's list), v = the Viewer (the joints in Find, the Cabling discipline opened, the cost, the press that sends it to the ERP). run_take.sh takes the locks and the memory cap.
//   SITE=<url> = the app to drive (default: the public site). A rehearsal of scenes whose code is not live yet serves an app tree with serve_tree.js. §TAKE_PREFLIGHT says which features the SITE lacks, and a take stops there.
//   FILM_DIR = the private film folder (default ~/.cache/jasad_2027e/film5)
//   dry  = software GL with the draw calls switched off, a screenshot at every mark (layout and steps only, no graphics card)
//   take = headless on the graphics card, recorded as a CDP screencast
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const { chromium } = require('playwright');
const MODE = process.argv[2], SEG = process.argv[3];
if (!['dry', 'take'].includes(MODE) || !['m', 'v'].includes(SEG)) { console.log('usage: node take.js <dry|take> <m|v>'); process.exit(2); }
const SITE = (process.env.SITE || 'https://red1oon.github.io/bim-ootb/').replace(/\/?$/, '/'), SITE_HOST = new URL(SITE).host;
const DIR = process.env.FILM_DIR || path.join(os.homedir(), '.cache/jasad_2027e/film5');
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

/** does this SITE have what the new scenes need? said file by file; a take of the graphics card stops here when one is missing */
const NEEDS = { m: [['common/cabling_model.js', 'joints_found']], v: [['viewer/nf_trees.js', '_buildJointTree'], ['viewer/link_base.js', 'dbhash']] };
async function preflight() {
  const miss = []; for (const [f, mark_] of NEEDS[SEG]) { const r = await ctx.request.get(SITE + f + '?film=' + Date.now()); if (!r.ok() || !(await r.text()).includes(mark_)) miss.push(f); }
  note('§TAKE_PREFLIGHT site=' + SITE + ' needed=' + NEEDS[SEG].length + ' missing=' + JSON.stringify(miss)); return miss;
}

// ═══ m: the Modeller, scenes 1 and 2 ═══
const panel = () => textOf(page, '#cable-walk');
const bodyOnly = async () => (await panel()).replace(/ Settings of this layout.*$/, '');
const phase = (re, ms) => until(() => page.evaluate((q) => { const e = document.getElementById('cable-walk'); return e && new RegExp('^(' + q + ')$').test(e.dataset.phase) ? e.dataset.phase : null; }, re), ms || 300000, 'panel phase ' + re);
/** The row of trays where most joints appear within a few seconds of one another. The order is the walker's own (modeller/cable_walker.js spread(): outwards from the largest network), the times are its 14 s walk. Nothing is placed by hand. */
const rowOfJoints = () => page.evaluate(() => {
  const S = window.CableWalker.state(), M = window.CablingModel, w = M.walk(S.model, S.settings, []), up = new Map(), list = new Map(), part = new Map();
  S.model.ends.forEach((e) => { part.set(e.id, e.part); if (!up.has(e.part)) { up.set(e.part, e.part); list.set(e.part, [e.part]); } });
  const find = (x) => { while (up.get(x) !== x) { up.set(x, up.get(up.get(x))); x = up.get(x); } return x; };
  const join = (a, b) => { a = find(a); b = find(b); if (a === b) return a; if (list.get(a).length < list.get(b).length) { const c = a; a = b; b = c; } up.set(b, a); const la = list.get(a); list.get(b).forEach((p) => la.push(p)); list.delete(b); return a; };
  S.model.joints.forEach((j) => { if (part.has(j[0]) && part.has(j[1])) join(part.get(j[0]), part.get(j[1])); });
  let big = null; list.forEach((l, k) => { if (!big || l.length > list.get(big).length) big = k; });
  let todo = w.joined.slice(), order = [], moved = true;
  while (moved && todo.length) { moved = false; const later = []; todo.forEach((s) => { const a = find(part.get(s.end)), b = find(s.part), at = find(big); if (a !== at && b !== at) { later.push(s); return; } join(a, b); order.push(s); moved = true; }); todo = later; }
  order = order.concat(todo); const n = order.length, at = order.map((s) => s.at); let best = null;
  at.forEach((p) => { [0, 1].forEach((ax) => { const ot = 1 - ax, m = []; at.forEach((q, k) => { if (Math.abs(q[2] - p[2]) < 0.6 && Math.abs(q[ot] - p[ot]) < 1.5 && q[ax] - p[ax] >= 0 && q[ax] - p[ax] <= 24) m.push(k); }); if (m.length < 6) return;
    m.forEach((k0) => { const t0 = k0 / n * 14; if (t0 < 1.5) return; const in_ = m.filter((k) => k >= k0 && k / n * 14 <= t0 + 7), places = new Set(in_.map((k) => Math.round(at[k][0]) + ',' + Math.round(at[k][1]))).size;
      if (!best || places > best.places || (places === best.places && t0 < best.t0)) best = { places, t0, t1: in_[in_.length - 1] / n * 14, ids: in_, pts: in_.map((k) => at[k]) }; }); }); });
  if (best) { const lo = [0, 1, 2].map((k) => Math.min(...best.pts.map((q) => q[k]))), hi = [0, 1, 2].map((k) => Math.max(...best.pts.map((q) => q[k]))); best.centre = [0, 1, 2].map((k) => (lo[k] + hi[k]) / 2); best.length_m = Math.max(hi[0] - lo[0], hi[1] - lo[1]); best.of = n; }
  return best;
});
/** where points of the scene are on the screen now, and how far the camera stands */
const onScreen = (pts) => page.evaluate((pts) => { const c = window.A.camera; c.updateMatrixWorld(); const t = window.A.controls.target; return { away: c.position.distanceTo(t), p: pts.map((q) => { const v = new window.THREE.Vector3(q[0], q[1], q[2]).project(c); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight, v.z]; }) }; }, pts);
/** a drag with the RIGHT button: the picture moves with the hand (OrbitControls' pan) */
async function pan(p, dx, dy) {
  const x0 = Math.max(300, Math.min(1100, 700 - dx / 2)), y0 = Math.max(120, Math.min(640, 390 - dy / 2));
  await glide(p, x0, y0, 250); MOUSE.push([now(), x0, y0, 'd', 'R']); await p.mouse.down({ button: 'right' });
  for (let i = 1; i <= 14; i++) { const x = x0 + dx * i / 14, y = y0 + dy * i / 14; await p.mouse.move(x, y); MOUSE.push([now(), +x.toFixed(1), +y.toFixed(1), 'm']); await sleep(25); }
  MOUSE.push([now(), x0 + dx, y0 + dy, 'u', 'R']); await p.mouse.up({ button: 'right' }); cur = [x0 + dx, y0 + dy]; await sleep(500);
}
/** come close to one place with the hand: drag it to the middle, scroll nearer, drag again, until the camera is `near` metres from what it turns round */
async function closeUp(p, centre, near) {
  const mid = [700, 390], recentre = async (tol) => { for (let i = 0; i < 5; i++) { const s = await onScreen([centre]), d = [mid[0] - s.p[0][0], mid[1] - s.p[0][1]]; if (Math.hypot(...d) < tol) return; const k = Math.min(1, 520 / Math.hypot(...d)); await pan(p, d[0] * k, d[1] * k); } };
  await recentre(40); await glide(p, mid[0], mid[1], 300);
  for (let i = 0; i < 60; i++) { const s = await onScreen([centre]); if (s.away <= near) break; MOUSE.push([now(), mid[0], mid[1], 'w']); await p.mouse.wheel(0, s.away > near * 1.6 ? -300 : -100); await sleep(220); const z = await onScreen([centre]); if (Math.hypot(z.p[0][0] - mid[0], z.p[0][1] - mid[1]) > 170) await recentre(60); }
  await sleep(700); await recentre(50);
}
/** how many of the row's dots stand on the picture now (the walker's own dot mesh: scale 0 = not made yet) */
const rowDots = (ids) => page.evaluate((ids) => { const r = window.Bonsai.group().parent.getObjectByName('cable_walk'), d = r && r.children.find((o) => o.userData.kind === 'joints'); if (!d) return null; const m = new window.THREE.Matrix4(), c = window.A.camera; c.updateMatrixWorld();
  return ids.reduce((a, i) => { d.getMatrixAt(i, m); const e = m.elements; if (!e[0]) return a; const v = new window.THREE.Vector3(e[12], e[13], e[14]).project(c); a.made++; if (Math.abs(v.x) < 1 && Math.abs(v.y) < 1 && v.z < 1) a.seen++; return a; }, { made: 0, seen: 0 }); }, ids);
/** the walk beside the engineer's own list, by the walker's own module, before any question is answered: the figures of prompts/datacentre_cabling.md §B4 RESULT (bim-compiler, "lengths, 150 runs | engineer 7,892 m, route 6,952 m ... 7.6 m a run" and "typical miss 3.3 m") worked out again from this file, never copied */
const beside = () => page.evaluate(() => { const S = window.CableWalker.state(), M = window.CablingModel, L = S.model.runs.map((x) => [x, M.follow(S.model, S.walked, x, S.settings)]).filter(([x, r]) => !r.why && x.length_m > 0);
  const med = (v) => { v.sort((a, b) => a - b); return (v[(v.length - 1) >> 1] + v[v.length >> 1]) / 2; }, more = med(L.map(([x, r]) => x.length_m - r.metres));
  return { n: L.length, list: L.reduce((a, [x]) => a + x.length_m, 0), walked: L.reduce((a, [, r]) => a + r.metres, 0), more, miss: med(L.map(([x, r]) => Math.abs(x.length_m - (r.metres + more)))), end_m: S.settings.end_m, confirmed: S.confirmed.length }; });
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
  // ── close up on one row of trays BEFORE the walk is started, so that the joints are seen made there (the owner, 2027-01-02: "zoom closer when joints been done, to catch one row forming visibly") ──
  const row = await rowOfJoints(); note('§TAKE_ROW joints_in_row=' + row.ids.length + ' places=' + row.places + ' length_m=' + row.length_m.toFixed(1) + ' made_between_s=' + row.t0.toFixed(1) + ',' + row.t1.toFixed(1) + ' of_joints=' + row.of);
  await mark(page, 'zoomfrom', {}, M_SEL); await closeUp(page, row.centre, 28);
  const z = await onScreen(row.pts), on = z.p.filter((q) => q[0] > 0 && q[0] < 1250 && q[1] > 0 && q[1] < H && q[2] < 1), xs = on.map((q) => q[0]), ys = on.map((q) => q[1]);
  await mark(page, 'zoomed', { away_m: +z.away.toFixed(1), row_px: [Math.round(Math.min(...xs)), Math.round(Math.min(...ys)), Math.round(Math.max(...xs)), Math.round(Math.max(...ys))] }, M_SEL);
  A('zoom_row', on.length >= Math.ceil(row.ids.length * 0.8) && z.away <= 40 && Math.max(...xs) - Math.min(...xs) + Math.max(...ys) - Math.min(...ys) > 250, 'camera ' + z.away.toFixed(1) + ' m from its target, ' + on.length + ' of ' + row.ids.length + ' joint places of the row on the picture, spread ' + Math.round(Math.max(...xs) - Math.min(...xs)) + ' x ' + Math.round(Math.max(...ys) - Math.min(...ys)) + ' px');
  // was the walk drawn smoothly? long gaps between the page's own frames are written down (a stall would hide the row's making: seen once on the card, 2027-01-02)
  await page.evaluate(() => { window.__gaps = []; let was = performance.now(); const t0 = was; (function tick() { const t = performance.now(); if (t - was > 500) window.__gaps.push([Math.round(was - t0), Math.round(t - was)]); was = t; if (t - t0 < 20000) requestAnimationFrame(tick); })(); });
  from = SLOG.length; await press(page, '#cw-yes'); await sleep(900); await mark(page, 'walking', { panel: await bodyOnly() }, M_SEL);
  const t0 = Date.now(), formed = []; let was = 0;
  while (Date.now() - t0 < 120000) { const d = await rowDots(row.ids).catch(() => null), ph = await page.evaluate(() => document.getElementById('cable-walk').dataset.phase); if (d && d.made !== was) { was = d.made; formed.push([+((Date.now() - t0) / 1000).toFixed(1), d.made, d.seen]); if (formed.length === 1) await mark(page, 'rowfirst', { made: d.made }, M_SEL); }
    if (d && d.made === row.ids.length && !MARKS.some((m) => m.name === 'rowlast')) { await mark(page, 'rowlast', { made: d.made, seen: d.seen }, M_SEL); await sleep(1200); await mark(page, 'rowrest', {}, M_SEL); break; } if (ph !== 'walking') break; await sleep(200); }
  note('§TAKE_ROW_FORMED seconds,made,on_picture=' + JSON.stringify(formed).slice(0, 700)); note('§TAKE_WALK_GAPS at_ms,gap_ms=' + JSON.stringify(await page.evaluate(() => window.__gaps)));
  A('row_forming', formed.length >= 3 && was === row.ids.length && formed[formed.length - 1][2] >= Math.ceil(row.ids.length * 0.8), 'the dots of the row were seen made in ' + formed.length + ' steps, ' + was + ' of ' + row.ids.length + ', on the picture ' + (formed.length ? formed[formed.length - 1][2] : 0));
  await still(page); await phase('offer|nolist'); const jl = await slog(/§CABLE-WALK joints /, from); await sleep(1500);
  await mark(page, 'joined', { panel: await bodyOnly() }, M_SEL); await seen(page, 'joined', 'm');
  A('joints', /joined=669 /.test(jl) && /largest=2134>6695/.test(jl), jl);
  await sleep(2500);
  from = SLOG.length; const offer = await bodyOnly(); await press(page, '#cw-yes'); await mark(page, 'trial', { offer }, M_SEL);
  await phase('shown'); await sleep(900); const cl = await slog(/§CABLE-WALK cable /, from);
  await mark(page, 'shown', { panel: await bodyOnly() }, M_SEL); await seen(page, 'shown', 'm');
  A('trial', /run=112 /.test(cl) && /metres=59\.8/.test(cl) && /engineer=60/.test(cl), cl);
  const trialRun = +(/run=(\d+)/.exec(cl) || [])[1], trialBefore = +(/metres=([\d.]+)/.exec(cl) || [])[1];
  const b = await beside(); note('§TAKE_LIST compared=' + b.n + ' list_m=' + b.list.toFixed(1) + ' walked_m=' + b.walked.toFixed(1) + ' more_each_m=' + b.more.toFixed(2) + ' typical_miss_m=' + b.miss.toFixed(2) + ' end_m=' + b.end_m + ' confirmed=' + b.confirmed);
  A('list', b.n === 150 && Math.round(b.list) === 7892 && Math.abs(b.walked - 6952) < 1 && b.more > 7.4 && b.more < 7.8 && b.miss > 3.1 && b.miss < 3.5 && b.end_m === 0 && b.confirmed === 0, 'the figures of §B4 worked out again from this file: ' + b.n + ' cables, list ' + b.list.toFixed(0) + ' m, walked ' + b.walked.toFixed(0) + ' m, more each ' + b.more.toFixed(1) + ' m, typical miss ' + b.miss.toFixed(1) + ' m');
  // the picture is turned slowly while the voice says where the engineer's figure comes from (a person looks round the way)
  await sleep(900); await mark(page, 'why', {}, M_SEL); await orbit(page, 620, 420, 230, -15, 7600); await sleep(700); await orbit(page, 850, 405, -190, -25, 7200); await sleep(900); await mark(page, 'whyend', {}, M_SEL);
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
  // after the yes to the crossings the trial cable goes another way. The panel says so where the app has it (#cw-changed); this build's app may not yet.
  const changed = await textOf(page, '#cw-changed'), after = await page.evaluate((id) => { const S = window.CableWalker.state(), i = S.model.runs.findIndex((x) => x.id === id || String(x.id) === String(id)), r = S.routes[i]; return r && !r.why ? { along: r.metres, told: window.CablingModel.told(r, S.settings).metres, end_m: S.settings.end_m } : null; }, trialRun);
  note('§TAKE_SHORTER cable=' + trialRun + ' along_before_m=' + trialBefore.toFixed(2) + ' along_after_m=' + (after ? after.along.toFixed(2) : 'none') + ' told_after_m=' + (after ? after.told.toFixed(2) : 'none') + ' end_each_m=' + (after ? after.end_m : 'none') + ' panel_says=' + (changed ? JSON.stringify(changed) : 'NOTHING (this app has no #cw-changed line)'));
  A('shorter', !!after && after.along < trialBefore - 1, 'cable ' + trialRun + ': ' + trialBefore.toFixed(1) + ' m along the trays before the crossings, ' + (after ? after.along.toFixed(1) : '?') + ' m after');
  await mark(page, 'done', { panel: await bodyOnly(), asked: asked.length, changed }, Object.assign({ changed: '#cw-changed' }, M_SEL)); await seen(page, 'done', 'm');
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
const V_SEL = { jnote: '#find-joint-note', find: '#find-panel', tree: '#find-tree', axis: '#find-axis-toggle', bar: '#find-selected', cost: '#find-selected-cost', erpbtn: '#find-erp-btn', erpopen: '#find-erp-open', status: '#status', settings: '#settings-panel', editor: '[id^="json-editor-"]', cabrow: '[data-find-parent="CABLE"]', openpill: '#pill-open' };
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
  await toAxis('disc');
}
const axisName = () => page.evaluate(() => { const b = document.getElementById('find-axis-toggle'); return { key: b.getAttribute('data-axis'), name: (b.querySelectorAll('span')[1] || b).textContent }; });
/** the axis button pressed until the list is `key` */
async function toAxis(key) { for (let i = 0; i < 9 && (await axisName()).key !== key; i++) { await press(page, '#find-axis-toggle'); await sleep(1000); } return (await axisName()).key === key; }
/** the rows of the list as the person sees them; each gets data-film-row so that it can be pressed */
const treeRows = () => page.evaluate(() => Array.from(document.querySelectorAll('#find-tree .find-tree-row')).map((r, i) => { r.setAttribute('data-film-row', i); const q = r.getBoundingClientRect(); return { i, on: q.width > 1 && q.height > 1, top: r.hasAttribute('data-find-parent'), arrow: r.children[0].textContent, text: r.children[1].textContent, badge: r.children[2] ? r.children[2].textContent : '' }; }));
const rowSel = (i, part) => '[data-film-row="' + i + '"] > span:nth-child(' + (part || 2) + ')';
/** wait until the camera stands still, then say how far it is from what it looks at */
async function camRest(ms) { let was = '', same = 0; const t = Date.now(); while (Date.now() - t < (ms || 20000)) { const q = await page.evaluate(() => { const A = window.APP; return A.camera.position.toArray().map((v) => v.toFixed(2)).join(); }); same = q === was ? same + 1 : 0; was = q; if (same >= 3) break; await sleep(250); }
  return page.evaluate(() => { const A = window.APP; return { away: A.camera.position.distanceTo(A.controls.target), target: A.controls.target.toArray() }; }); }

// ── the joints the walk found, in Find: an axis of their own (the owner, 2027-01-02: "Under what type are they in Find Panel later? The zooming can help answer the questions") ──
async function joints() {
  const from = SLOG.length; await toAxis('joint'); await sleep(1600);
  const name = (await axisName()).name, jr = await slog(/§JOINT_READ /, from), table = await page.evaluate(() => window.APP.dbQuery('SELECT rule, COUNT(*) FROM joints_found GROUP BY rule').map((r) => r[0] + ':' + r[1]));
  let rows = await treeRows(); await mark(page, 'jaxis', { axis: name, rows: rows.filter((r) => r.on).map((r) => r.text + ' ' + r.badge) }, V_SEL);
  note('§TAKE_JOINTS axis="' + name + '" ' + jr + ' table=' + table.join(','));
  const n = +(/joints=(\d+)/.exec(jr) || [])[1], conf = +(/confirmed:(\d+)/.exec(jr) || [0, 0])[1];
  A('joints_axis', name === 'Joints found (' + n + ')' && n - conf === 669 && conf === 3, 'Find names it "' + name + '": ' + (n - conf) + ' found by the walk, ' + conf + ' confirmed by a person');
  // one rule: the ends face each other, the joint of the widest gap of that rule (so that the camera has something to show)
  const pick = await page.evaluate(() => { const a = window.APP.dbQuery("SELECT seq, distance_m, x, y, z FROM joints_found WHERE rule='straight' ORDER BY seq"); let k = 0; a.forEach((r, i) => { if (r[1] > a[k][1]) k = i; }); return { k, n: a.length, m: a[k][1], at: a[k].slice(2) }; });
  const head = rows.find((r) => r.top && /face each other/.test(r.text)); if (!head) throw new Error('no rule "face each other" in the list');
  let f2 = SLOG.length; await press(page, rowSel(head.i), 700); await slog(/§JOINT_GROUP rule=straight/, f2); await sleep(2600); await mark(page, 'jgroup', { rule: head.text, badge: head.badge }, V_SEL);
  await press(page, rowSel(head.i, 1), 500); await sleep(900); rows = await treeRows();
  const one = rows[head.i + 1 + pick.k]; await page.locator('[data-film-row="' + one.i + '"]').evaluate((e) => e.scrollIntoView({ block: 'center' })); await sleep(700);
  await mark(page, 'jlist', { row: one.text + ' ' + one.badge }, V_SEL);
  f2 = SLOG.length; await press(page, rowSel(one.i), 600); await slog(/§JOINT_PICK /, f2); const c = await camRest(); await sleep(900);
  const off = await page.evaluate(([x, y, z]) => { const A = window.APP, q = A.ifc2three(x, y, z), t = A.controls.target; return Math.hypot(t.x - q.x, t.y - q.y, t.z - q.z); }, pick.at);
  const said = await page.evaluate(() => Array.from(document.getElementById('find-joint-note').children).map((e) => e.textContent));
  await mark(page, 'jone', { said, away_m: +c.away.toFixed(2), off_m: +off.toFixed(3) }, V_SEL);
  note('§TAKE_JOINT_ONE away_m=' + c.away.toFixed(2) + ' target_off_m=' + off.toFixed(3) + ' distance_mm=' + Math.round(pick.m * 1000) + ' of_rule=' + pick.n + ' said=' + JSON.stringify(said));
  A('joint_one', off < 0.05 && c.away < 8 && /face each other\. Distance: \d+ mm/.test(said[1] || ''), 'camera ' + c.away.toFixed(1) + ' m from the joint, card: ' + said.join(' | '));
  await sleep(3600); await mark(page, 'jend', {}, V_SEL); await seen(page, 'jone', 'v');   // (seen draws once without the app's glow: asked only when the scene is over)
}

// ── the Cabling discipline opened, its next level pressed, one cable gone to: the picture moves while the voice speaks (the owner, 2027-01-02: "expand the Cabling to click on next level types so it zooms further rather than silent during narration") ──
async function openCabling(cable) {
  let rows = await treeRows(); const disc = rows.find((r) => r.top && r.text === 'Cabling');
  await press(page, rowSel(disc.i, 1), 600); await sleep(1100); rows = await treeRows();
  const type = rows[disc.i + 1]; await mark(page, 'cabopen', { type: type && (type.text + ' ' + type.badge) }, V_SEL);
  let from = SLOG.length; const c0 = await camRest(3000); await press(page, rowSel(type.i), 600); await slog(/§TYPE_SELECT /, from, 90000); const c1 = await camRest(); await sleep(700);
  await mark(page, 'cabtype', { type: type.text, badge: type.badge, away_m: +c1.away.toFixed(1) }, V_SEL);
  from = SLOG.length; await press(page, rowSel(type.i, 1), 500); await sleep(1800); rows = await treeRows();
  const kinds = rows.filter((r) => r.on && r.i > type.i && !r.top).map((r) => r.text + ' ' + r.badge).slice(0, 6); note('§TAKE_CABLE_KINDS ' + JSON.stringify(kinds) + ' ' + (SLOG.slice(from).filter((x) => /§FIND_KIND/.test(x)).pop() || ''));
  // the trial cable of the Modeller, by its name; where the list is put in kinds first, the kinds are opened until its row is there
  let mine = rows.find((r) => r.on && r.text === cable);
  for (let i = 0; i < 12 && !mine; i++) { const k = rows.find((r) => r.on && !r.top && r.i > type.i && r.arrow === '\u25B8'); if (!k) break; await press(page, rowSel(k.i, 1), 400); await sleep(900); rows = await treeRows(); mine = rows.find((r) => r.on && r.text === cable); }
  if (!mine) throw new Error('the row of ' + cable + ' is not in the list under Cabling');
  await page.locator('[data-film-row="' + mine.i + '"]').evaluate((e) => e.scrollIntoView({ block: 'center' })); await sleep(700); await mark(page, 'cablist', { kinds }, V_SEL);
  from = SLOG.length; await press(page, rowSel(mine.i), 600); await sleep(900); const c2 = await camRest(); await sleep(900);
  const lit = await page.evaluate(() => (window.APP.findSelection && window.APP.findSelection().set) ? Array.from(window.APP.findSelection().set) : []);
  await mark(page, 'cabone', { cable, lit, away_m: +c2.away.toFixed(1) }, V_SEL);
  note('§TAKE_CABLE_ONE "' + cable + '" lit=' + JSON.stringify(lit) + ' away_m_type=' + c1.away.toFixed(1) + ' away_m_cable=' + c2.away.toFixed(1) + ' away_m_before=' + c0.away.toFixed(1));
  A('expand', /325/.test(type.badge) && lit.length === 1 && lit[0] === 'cable_' + cable.split(' ').pop() && Math.abs(c2.away - c1.away) > 1, 'next level "' + type.text + ' ' + type.badge + '", then ' + cable + ' alone, camera ' + c1.away.toFixed(1) + ' m to ' + c2.away.toFixed(1) + ' m');
  await sleep(2600); await mark(page, 'cabend', {}, V_SEL); await seen(page, 'cabone', 'v');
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
  await sleep(1200);
  await joints();
  await toAxis('disc'); await sleep(900); await mark(page, 'back', {}, V_SEL);
  await openCabling('Cable 112');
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
  ctx.on('request', (r) => { const u = new URL(r.url()); if (u.protocol === 'blob:' || u.protocol === 'data:') return; NET.hosts[u.host] = (NET.hosts[u.host] || 0) + 1; if (u.host !== SITE_HOST) { const k = decodeURIComponent(u.pathname).replace(/[0-9a-f]{8,}/g, '#'); NET.away[k] = (NET.away[k] || 0) + 1; } if (r.method() !== 'GET' && r.method() !== 'HEAD') { NET.sends++; note('§TAKE_SEND method=' + r.method() + ' host=' + u.host + ' bytes=' + (r.postData() || '').length); } });
  page = ctx.pages()[0] || await ctx.newPage(); ctx.pages().forEach(watch); ctx.on('page', watch); page.setDefaultTimeout(90000);
  note('§TAKE_SITE ' + SITE + ' ' + (await (await ctx.request.get(SITE + 'erp/version.json')).text()).trim());
  const miss = await preflight(); if (miss.length) { say('§TAKE_RESULT ' + SEG + ' INCONCLUSIVE the site lacks ' + miss.join(', ') + ': the app of the new scenes is not there'); await ctx.close(); process.exit(2); }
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
