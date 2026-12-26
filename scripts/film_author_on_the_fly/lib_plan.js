// ⚠ DO NOT REMOVE — film "Author On The Fly": the frame-stepped take kit for the Viewer plan shot, copied from scripts/film_m2d_user_pov/lib.js.
// A take writes frames (JPEG) + take.json: every frame's mouse place, every key / click with the frame it happened on, and the page's own § lines. READ take.log after every run.
// The product tree filmed is a fixed commit: TREE (default /tmp/wt-film-m2d, detached at bim-ootb 5ff4df4f6). Nothing in it is written.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http');
const { chromium } = require(os.homedir() + '/bim-ootb/tests/node_modules/playwright');
const TREE = process.env.TREE || '/tmp/wt-film-m2d', WORK = process.env.WORK || os.homedir() + '/.cache/film_m2d/work', VW = 1280, VH = 608, DSF = 1.5;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
async function open(name, { db, serve, url, quiet, vw = VW, vh = VH, dsf = DSF }) {   // vw / vh / dsf: a smaller window at a higher density = the same picture size, the page's own figures larger (the close-ups)
  const dir = path.join(WORK, 'take_' + name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const srv = http.createServer((q, r) => {
    const u = decodeURIComponent(q.url.split('?')[0]); let f = path.join(TREE, path.normalize(u));
    if (u.startsWith('/buildings/')) { const b = path.normalize(u.slice(11)); if (db && b === 'Structure.db') f = db; else if (serve && fs.existsSync(path.join(serve, b))) f = path.join(serve, b); else if (serve) f = '/nonexistent'; }
    if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'content-length': fs.statSync(f).size }); fs.createReadStream(f).pipe(r);
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const br = await chromium.launch(process.env.GL === 'sw' ? { args: ['--disable-gpu', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] } : { executablePath: process.env.PUPPETEER_EXECUTABLE_PATH, args: ['--headless=new', '--ignore-gpu-blocklist', '--use-angle=gl-egl'], env: Object.assign({}, process.env, { __EGL_VENDOR_LIBRARY_FILENAMES: '/usr/share/glvnd/egl_vendor.d/10_nvidia.json' }) });
  const pg = await (await br.newContext({ serviceWorkers: 'block', viewport: { width: vw, height: vh }, deviceScaleFactor: dsf })).newPage();
  const lf = fs.createWriteStream(path.join(dir, 'take.log')), LOG = [], T = { name, tree: TREE, vw, vh, dsf, frames: [], events: [], marks: {} };
  const say = s => { LOG.push(s); lf.write(s + '\n'); if (/§/.test(s) && !/§LOAD|§STREAM/.test(s) && process.env.VERBOSE) console.log(s.slice(0, 200)); };
  pg.on('console', m => say(m.text())); pg.on('pageerror', e => say('PAGEERR ' + e.message));
  let mx = vw * 0.62, my = vh * 0.62, n = 0; const t0 = Date.now();
  const K = { pg, LOG, T, dir,
    settle: () => pg.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))),
    async shot() { await K.settle(); await pg.screenshot({ path: path.join(dir, String(n).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 96, timeout: 900e3 }); T.frames.push([Math.round(mx * 10) / 10, Math.round(my * 10) / 10]); if (K.anchor) (T.cam = T.cam || {})[n] = await K.px(K.anchor[0], K.anchor[1], K.anchor[2]).then(async a => a.concat(await K.px(K.anchor[0] + 10, K.anchor[1], K.anchor[2]))); n++; },
    // a costly page (40 s a drawn frame): the input runs with the drawing held, the page's own glide comes to rest, then ONE frame is drawn and shot
    async quietly(fn) { await pg.evaluate(() => { window.__draw = APP.renderer.render; APP.renderer.render = function () {}; }); await fn(); await pg.evaluate(() => new Promise(r => { let i = 0; (function f() { if (++i > 90) return r(); requestAnimationFrame(f); })(); })); await pg.evaluate(() => { APP.renderer.render = window.__draw; APP.markDirty(); }); await K.shot(); },
    mark(k) { T.marks[k] = n; console.log('§TAKE_MARK ' + name + ' ' + k + ' frame=' + n + ' wall=' + ((Date.now() - t0) / 1000).toFixed(0) + 's'); },
    ev(kind, label) { T.events.push({ f: n, kind, label }); },
    async key(k, label, kind) { K.ev(kind || 'key', label || k); await pg.keyboard.press(k); },
    async waitLog(re, ms) { const from = K._from || 0; for (const t = Date.now(); Date.now() - t < (ms || 600e3);) { const h = LOG.slice(from).find(l => re.test(l)); if (h) { K._from = LOG.indexOf(h, from) + 1; return h; } await pg.waitForTimeout(150); } throw new Error('no log line ' + re); },
    from() { K._from = LOG.length; },
    async glide(x, y, steps) { const x0 = mx, y0 = my; for (let i = 1; i <= steps; i++) { const t = i / steps, e = t * t * (3 - 2 * t); mx = x0 + (x - x0) * e; my = y0 + (y - y0) * e; await pg.mouse.move(mx, my); await K.shot(); } },
    async click(label) { K.ev('click', label); await pg.mouse.down(); await pg.mouse.up(); },
    async drag(dx, dy, steps, button) { K.ev('drag', button === 'right' ? 'slide' : 'turn'); const x0 = mx, y0 = my; await pg.mouse.down({ button: button || 'left' }); for (let i = 1; i <= steps; i++) { const t = i / steps, e = t * t * (3 - 2 * t); mx = x0 + dx * e; my = y0 + dy * e; await pg.mouse.move(mx, my); await K.shot(); } await pg.mouse.up({ button: button || 'left' }); },
    async wheel(total, steps) { K.ev('wheel', total < 0 ? 'zoom in' : 'zoom out'); for (let i = 0; i < steps; i++) { await pg.mouse.wheel(0, total / steps * 6 * ((i + 1) / steps) * (1 - (i + .5) / steps)); await K.shot(); } },
    async at(sel) { return pg.evaluate(s => { const e = typeof s === 'string' ? document.querySelector(s) : null; if (!e) return null; e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel); },
    // a point of the model (DB frame, metres) on the screen, and the drawn view's own numbers (for the alternate cut's wipe)
    px: (x, y, z) => pg.evaluate(p => { const q = APP.ifc2three(p[0], p[1], p[2]), v = new THREE.Vector3(q.x, q.y, q.z); APP.camera.updateMatrixWorld(); v.project(APP.camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }, [x, y, z]),
    // the middle of the bay between two drawn axes, `at` of the way along them (screen), read from the drawn lines
    wing: (a, b, at) => pg.evaluate(p => { const g = APP._gridOverlayState.gridGroup.children, mid = t => { const e = g.filter(o => o.isSprite && o.userData.gridLabel && !o.userData.isDimChain && (o.userData.gridText || o.userData.gridLabel) === t).map(o => o.position); if (e.length < 2) throw new Error('axis ' + t + ' has ' + e.length + ' ends'); const n = e[0].z < e[1].z ? [e[0], e[1]] : [e[1], e[0]]; return n[0].clone().lerp(n[1], p[2]); }, v = mid(p[0]).lerp(mid(p[1]), 0.5); APP.camera.updateMatrixWorld(); v.project(APP.camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; }, [a, b, at]),
    async done() { fs.writeFileSync(path.join(dir, 'take.json'), JSON.stringify(T)); lf.end(); await br.close(); srv.close(); console.log('§TAKE_DONE ' + name + ' frames=' + n + ' events=' + T.events.length + ' pageerr=' + LOG.filter(l => /^PAGEERR/.test(l)).length + ' wall=' + ((Date.now() - t0) / 1000).toFixed(0) + 's'); } };
  await pg.goto('http://127.0.0.1:' + srv.address().port + '/viewer/viewer.html?db=' + url);
  // quiet: nothing is drawn while a big model loads (13 to 20 s a frame in software, 126 frames); the page's own drawing is put back before the first frame of the take
  if (quiet) { await pg.waitForFunction(() => window.APP && APP.renderer && APP.renderer.render, null, { timeout: 600e3 }); await pg.evaluate(() => { const r = APP.renderer; window.__draw = r.render; r.render = function () {}; }); }
  await pg.waitForFunction(() => window.APP && APP.db && APP.streaming === false && window.ModelViews && window.GridContours, null, { timeout: 1800000 });
  await pg.waitForFunction(() => /^DONE/.test((document.getElementById('status') || {}).textContent || ''), null, { timeout: 3600e3, polling: 1000 });   // the whole model is drawn, not its boxes
  console.log('§TAKE_STATUS ' + await pg.evaluate(() => document.getElementById('status').textContent)); if (quiet) await pg.evaluate(() => { APP.renderer.render = window.__draw; APP.markDirty(); }); await pg.waitForTimeout(3000);
  pg.setDefaultTimeout(900e3); await pg.mouse.move(mx, my); console.log('§TAKE_OPEN ' + name + ' wall=' + ((Date.now() - t0) / 1000).toFixed(0) + 's');
  return K;
}
module.exports = { open, WORK, VW, VH, DSF };
