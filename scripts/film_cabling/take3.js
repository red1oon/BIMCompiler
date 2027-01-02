// ⚠ DO NOT REMOVE — film "Data Centre cabling, part 2: the ERP": the PHONE scene. The contractor's phone opens the address read out of the day sheet's own PDF (take2.js wrote it to link.json), and walks his cable.
// ISSUE each §TAKE_VERDICT answers: does that very address light that cable on a phone, say its name and metres, walk it place by place with the parts named, take two fingers and a tap, and reach the end?
// A phone is another device: its own browser profile, 390 x 844, touch, device scale 3. It must hold the model first: the link asks for the file and the file is opened OFF CAMERA (owner 2027-01-02: the scheme of devices is not for the film).
// PRIVACY: the model is a private client's neutral copy; every output goes under $FILM_DIR. The model's only label in frame is the cable's number and the neutral panel numbers. Read the log to its last line.
// usage: node take3.js <dry|take>      dry = software GL, draw calls off, a screenshot at every mark. take = headless on the graphics card, recorded as one screenshot after another (a screencast gives 390 pixels across, a screenshot the phone's own 1170).
//   SITE must be the SITE of take2.js (the address carries it). FILM_DIR = the private film folder (default ~/.cache/jasad_2027e/film5)
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const { chromium } = require('playwright');
const MODE = process.argv[2];
if (!['dry', 'take'].includes(MODE)) { console.log('usage: node take3.js <dry|take>'); process.exit(2); }
const DIR = process.env.FILM_DIR || path.join(os.homedir(), '.cache/jasad_2027e/film5');
const SAVED = path.join(DIR, MODE === 'take' ? 'take' : 'dry', 'saved', 'DataCentre_cabled.db'), FROM = path.join(DIR, MODE === 'take' ? 'take2' : 'dry2', 'link.json'), OUT = path.join(DIR, MODE === 'take' ? 'take3' : 'dry3');
const W = 390, H = 844, DSF = 3;
fs.rmSync(OUT, { recursive: true, force: true }); for (const d of ['frames', 'shots']) fs.mkdirSync(path.join(OUT, d), { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms)), T0 = Date.now(), now = () => Date.now() / 1000;
const say = (m) => console.log(m), note = (m) => say(((Date.now() - T0) / 1000).toFixed(1).padStart(7) + ' ' + m);
let pass = 0, fail = 0; const A = (k, ok, x) => { if (ok) pass++; else fail++; say('§TAKE_VERDICT p_' + k + '=' + (ok ? 'PASS' : 'FAIL') + ' ' + String(x === undefined ? '' : x).slice(0, 500)); return !!ok; };
const SLOG = [], NET = { sends: 0, errors: [] }, REC = { on: false, done: false, frames: [], n: 0 }, MARKS = [], TOUCH = [];
let ctx, page, cdp;
const NO_PICKER = () => { delete window.showOpenFilePicker; };
const NO_DRAW = () => { [window.WebGLRenderingContext, window.WebGL2RenderingContext].forEach((C) => { if (!C) return; ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced', 'drawRangeElements'].forEach((k) => { if (C.prototype[k]) C.prototype[k] = function () {}; });
  const ge = C.prototype.getExtension; C.prototype.getExtension = function (n) { const x = ge.call(this, n); if (x && n === 'WEBGL_multi_draw') return new Proxy(x, { get: () => function () {} }); return x; }; }); };
function watch(p) {
  p.on('console', (m) => { const t = m.text(), i = t.indexOf('§'); if (i >= 0) { SLOG.push(t.slice(i)); say('        | ' + t.slice(i, i + 400)); } else if (m.type() === 'error') { NET.errors.push(t.slice(0, 300)); say('        | [error] ' + t.slice(0, 300)); } });
  p.on('pageerror', (e) => { NET.errors.push('[pageerror] ' + e.message.slice(0, 300)); note('[pageerror] ' + e.message.slice(0, 300)); });
}
// ── recorder: screenshots one after another while REC.on, at the phone's own pixels (the card's small print must stay sharp when the cut magnifies it) ──
async function shoot() { if (MODE !== 'take' || !REC.on) return; const file = 'p_' + String(REC.n++).padStart(5, '0') + '.jpg', ts = now();
  try { await page.screenshot({ path: path.join(OUT, 'frames', file), type: 'jpeg', quality: 88, scale: 'device' }); REC.frames.push({ file, ts }); } catch (e) { /* the page is loading */ } }
let busy = null;
async function recorder() { while (!REC.done) { if (REC.on) { busy = shoot(); await busy; await sleep(15); } else await sleep(50); } }
const still = async () => { if (MODE === 'take' && REC.on) await shoot(); };
async function recOn() { REC.on = true; await sleep(450); }
async function recOff() { await sleep(450); REC.on = false; await busy; }
const rects = (sels) => page.evaluate((o) => { const out = {}; for (const k in o) { const e = document.querySelector(o[k]); if (!e) continue; const r = e.getBoundingClientRect(); if (r.width > 1 && r.height > 1) out[k] = [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; } return out; }, sels).catch(() => ({}));
const SEL = { card: '#cable-way', text: '#cable-way-text', tap: '#cable-way-tap', go: '#cable-way-go', next: '#cable-way-next' };
async function mark(name, extra) {
  await still(); const m = Object.assign({ name, t: now(), rect: await rects(SEL) }, extra || {}); MARKS.push(m); note('§TAKE_MARK p ' + name + ' ' + JSON.stringify(Object.assign({}, m, { name: undefined, t: undefined })).slice(0, 600));
  if (MODE === 'dry') await page.screenshot({ path: path.join(OUT, 'shots', String(MARKS.length).padStart(2, '0') + '_' + name + '.png') }).catch(() => {});
}
// ── fingers: every touch is recorded for the cut, which draws it where it was ──
const until = async (fn, ms, what) => { const t = Date.now(); while (Date.now() - t < ms) { const v = await fn().catch(() => null); if (v) return v; await sleep(200); } throw new Error('not in ' + Math.round(ms / 1000) + ' s: ' + what); };
const slog = (re, from, ms) => until(async () => SLOG.slice(from || 0).filter((x) => re.test(x)).pop(), ms || 60000, 'log line ' + re);
async function gesture(word, paths) {
  const n = paths[0].length, at = (i) => paths.map((p, id) => ({ x: p[i][0], y: p[i][1], id })), log = (i, k) => TOUCH.push({ t: now(), w: word, k, p: paths.map((p) => [+p[i][0].toFixed(1), +p[i][1].toFixed(1)]) });
  note('§TAKE_TOUCH ' + word + ' from=' + JSON.stringify(at(0)) + ' to=' + JSON.stringify(at(n - 1))); log(0, 'd'); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(0) });
  for (let i = 1; i < n; i++) { await sleep(n > 2 ? 45 : 90); await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(i) }); log(i, 'm'); }
  await sleep(60); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); log(n - 1, 'u');
}
const line = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
const tapAt = (x, y) => gesture('tap', [[[x, y], [x, y]]]);
async function tapOn(sel) { const b = await page.locator(sel).first().boundingBox(); await tapAt(b.x + b.width / 2, b.y + b.height / 2); await sleep(150); }
const cardText = () => page.evaluate(() => { const t = document.getElementById('cable-way-text'), p = document.getElementById('cable-way-tap'); return { lines: t ? Array.from(t.children).map((x) => x.textContent) : [], tap: p ? p.textContent : '' }; });
const steps = (from) => SLOG.slice(from).filter((t) => t.startsWith('§CABLE_WAY step=')).map((t) => { const m = /step=(\d+)\/(\d+) part=(\S+) m=(\S+)/.exec(t); return { i: +m[1], n: +m[2], m: +m[4] }; });
const ready = () => page.waitForFunction(() => { const c = document.getElementById('cable-way'), X = window.APP; return !!(c && c.style.display !== 'none' && X && X.db && !X.streaming && !(X._bboxPlaceholders || []).length); }, null, { timeout: 900000, polling: 500 });

async function phone(L) {
  // ── off camera: this device takes the model once ──
  await page.goto(L.url, { waitUntil: 'load', timeout: 300000 }); await page.waitForSelector('#link-base-open', { timeout: 300000 }); await sleep(800);
  const asks = await page.evaluate(() => document.getElementById('link-base').innerText.replace(/\s+/g, ' ')); note('§TAKE_ASKS "' + asks + '"');
  if (MODE === 'dry') await page.screenshot({ path: path.join(OUT, 'shots', '00_offcamera_asks.png') });
  const ch = page.waitForEvent('filechooser', { timeout: 90000 }); await page.locator('#link-base-open').tap(); await (await ch).setFiles(SAVED);
  await slog(/§LINK_BASE kept=1/, 0, 900000); await ready(); await sleep(4000); note('§TAKE_SET where="the phone" model="kept on the device, off camera"');
  // ── on camera: the same address, opened again ──
  await page.goto('about:blank'); const from0 = SLOG.length; await page.goto(L.url, { waitUntil: 'load', timeout: 300000 }); await ready(); await sleep(7000);
  const held = SLOG.slice(from0).filter((x) => /§LINK_BASE held=/.test(x)).pop() || ''; A('held', /held=1 same=1/.test(held), held);
  note('§TAKE_GL ' + await page.evaluate(() => { const g = window.APP.renderer.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); return x ? g.getParameter(x.UNMASKED_RENDERER_WEBGL) : 'no name'; }));
  const open = SLOG.slice(from0).filter((x) => /§CABLE_WAY open=/.test(x)).pop() || ''; const a = await cardText(), seen = await page.evaluate(() => document.body.innerText.replace(/\s+/g, ' ').slice(0, 900));
  note('§TAKE_SCREEN_TEXT "' + seen.slice(0, 600) + '"');
  A('lit', /open=cable_112 shown=1 followed=1/.test(open) && a.lines[0] && a.lines[0].startsWith(L.tag + ' · ') && /Route [\d.]+ m/.test(a.lines[1] || ''), open + ' | ' + a.lines.join(' / '));
  A('no_file_name', !/datacentre|\.db\b/i.test(seen), 'the words on the phone hold no file name: ' + !/datacentre|\.db\b/i.test(seen));
  await recOn(); await mark('lit', { card: a }); await sleep(4200);
  let from = SLOG.length; await tapOn('#cable-way-go'); await until(async () => steps(from).length >= 2, 60000, 'the walk'); await mark('walking', { card: await cardText() });
  await until(async () => steps(from).length >= 6, 60000, 'six places'); await sleep(300); await tapOn('#cable-way-go'); await sleep(900);
  const c6 = await cardText(), s6 = steps(from); await mark('paused', { card: c6, place: s6.length });
  A('walk', s6.length >= 6 && s6.every((s, i) => s.i === i + 1) && /place \d+ of \d+/.test(c6.lines[1] || ''), c6.lines.join(' / '));
  await sleep(2600);
  // two fingers apart: nearer
  const h0 = SLOG.length; await gesture('two fingers', [line([175, 330], [153, 297], 14), line([215, 390], [237, 423], 14)]); const h1 = await slog(/§CABLE_WAY hand=/, h0); await sleep(700);
  await mark('pinched', { card: await cardText() }); const m = /away_m=([\d.]+)>([\d.]+)/.exec(h1) || [];
  A('pinch', Number(m[2]) < Number(m[1]) * 0.85, h1); await sleep(1600);
  const h2 = SLOG.length; await gesture('one finger', [line([110, 330], [250, 320], 14)]); const h3 = await slog(/§CABLE_WAY hand=/, h2); await sleep(700); await mark('turned');
  A('turn', /turned_deg=(?!0\.0)/.test(h3), h3); await sleep(1200);
  // a tap on the cable: the part there is named. The camera looks at the place the walk stands on, so the cable is at the middle of what it shows; a few places round it are tried
  let named = '';
  const spots = await page.evaluate(() => { const A = window.APP, c = A.camera; c.updateMatrixWorld(); const q = new THREE.Vector3().copy(A.controls.target).project(c); const x = (q.x + 1) / 2 * innerWidth, y = (1 - q.y) / 2 * innerHeight; return [[x, y], [x + 8, y], [x - 8, y], [x, y + 8], [x, y - 8], [x + 20, y + 12], [x - 20, y - 12]]; });
  for (const [x, y] of spots) { const t0 = SLOG.length; await tapAt(x, y); await sleep(1100); const t = SLOG.slice(t0).filter((s) => /§CABLE_WAY tap=/.test(s)).pop() || ''; if (/on_way=1/.test(t)) { named = t; break; } note('§TAKE_NOTE tap missed the way: ' + t); }
  await mark('tapped', { card: await cardText() }); A('tap', !!named, named); await sleep(3000);
  // on to the end: the first places seen, the middle cut, the end seen
  from = SLOG.length; await tapOn('#cable-way-go'); await sleep(3200); await mark('goon'); await recOff();
  await until(async () => { const s = steps(from).pop(); return s && s.i >= s.n - 2; }, 600000, 'near the end'); await recOn(); await mark('nearend', { card: await cardText() });
  await until(async () => { const s = steps(from).pop(); return s && s.i === s.n; }, 120000, 'the end'); await sleep(1500);
  const e = await cardText(), last = steps(from).pop(); await mark('end', { card: e, places: last.n, metres: last.m });
  A('end', last.i === last.n && new RegExp('place ' + last.n + ' of ' + last.n).test(e.lines[1] || ''), e.lines.join(' / '));
  note('§TAKE_PHONE places=' + last.n + ' metres=' + last.m.toFixed(1) + ' card_route="' + a.lines[1] + '" part_named=' + ((/said="([^"]*)"/.exec(named) || [])[1] || 'none'));
  await sleep(1200);
  const h4 = SLOG.length; await gesture('two fingers', [line([110, 240], [175, 330], 16), line([280, 520], [215, 390], 16)]); const h5 = await slog(/§CABLE_WAY hand=/, h4); await sleep(900); await mark('backout');
  const m2 = /away_m=([\d.]+)>([\d.]+)/.exec(h5) || []; A('back_out', Number(m2[2]) > Number(m2[1]) * 2, h5);
  await sleep(2600); await mark('done'); await recOff();
}

(async () => {
  const env = Object.assign({}, process.env); delete env.DBUS_SESSION_BUS_ADDRESS;
  const gpu = MODE === 'take'; if (gpu) env.__EGL_VENDOR_LIBRARY_FILENAMES = '/usr/share/glvnd/egl_vendor.d/10_nvidia.json';
  const args = ['--hide-scrollbars', '--js-flags=--max-old-space-size=6144', '--ignore-gpu-blocklist'].concat(gpu ? ['--use-angle=gl-egl'] : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']);
  if (!fs.existsSync(FROM)) { say('§TAKE_RESULT p INCONCLUSIVE no address from part 2: ' + FROM); process.exit(2); }
  const L = JSON.parse(fs.readFileSync(FROM, 'utf8'));
  if (gpu) { const smi = require('child_process').execSync('nvidia-smi --query-gpu=memory.free,memory.used --format=csv,noheader,nounits', { encoding: 'utf8' }).trim(), free = +smi.split(',')[0];
    say('§GPU_AT_START free_mb,used_mb=' + smi + ' load=' + os.loadavg()[0].toFixed(2)); if (free < 2000 || os.loadavg()[0] > 12) { say('§TAKE_RESULT p INCONCLUSIVE card or machine busy: take not started'); process.exit(3); } }
  note('§TAKE start mode=' + MODE + ' seg=p load=' + os.loadavg()[0].toFixed(1) + ' phone=' + W + 'x' + H + '@' + DSF + ' args=' + JSON.stringify(args));
  const profile = path.join(OUT, 'profile'); fs.rmSync(profile, { recursive: true, force: true });
  ctx = await chromium.launchPersistentContext(profile, { headless: true, channel: 'chromium', env, viewport: { width: W, height: H }, deviceScaleFactor: DSF, isMobile: true, hasTouch: true, locale: 'en-US', args });
  await ctx.addInitScript(NO_PICKER); if (!gpu) await ctx.addInitScript(NO_DRAW);
  ctx.on('request', (r) => { if (r.method() !== 'GET' && r.method() !== 'HEAD') { NET.sends++; note('§TAKE_SEND method=' + r.method() + ' host=' + new URL(r.url()).host); } });
  page = ctx.pages()[0] || await ctx.newPage(); watch(page); page.setDefaultTimeout(90000); cdp = await ctx.newCDPSession(page);
  const rec = recorder();
  try { if (!fs.existsSync(SAVED)) throw new Error('no saved copy from part 1: ' + SAVED); await phone(L); }
  catch (e) { A('run', false, String(e && e.stack || e)); await page.screenshot({ path: path.join(OUT, 'fail.png') }).catch(() => {}); }
  REC.on = false; REC.done = true; await rec;
  fs.writeFileSync(path.join(OUT, 'take_p.json'), JSON.stringify({ frames: REC.frames, marks: MARKS, touch: TOUCH, keys: [], mouse: [], viewport: [W, H], dsf: DSF, res: { pass, fail }, net: NET, mode: MODE }));
  fs.writeFileSync(path.join(OUT, 'p_slog.txt'), SLOG.join('\n'));
  A('nothing_sent', NET.sends === 0, 'requests that send=' + NET.sends);
  say('§TAKE_RESULT p ' + (fail ? 'FAIL' : pass ? 'PASS' : 'INCONCLUSIVE') + ' mode=' + MODE + ' pass=' + pass + ' fail=' + fail + ' frames=' + REC.frames.length + ' marks=' + MARKS.length + ' console_errors=' + NET.errors.length + ' load=' + os.loadavg()[0].toFixed(1));
  await ctx.close(); process.exit(fail ? 1 : 0);
})().catch((e) => { say('§TAKE_RESULT p INCONCLUSIVE error ' + e.stack); process.exit(2); });
