// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART III (copied from Part II; prompts/FILM_REVIT_LONG_MARCH.md PART III STORYBOARD v1): what every take shares.
// The REAL Modeller (bim-ootb worktree OO, served from disk), headless Chrome on the NVIDIA GPU (EGL, as scripts/film_german_house/ps_fly.js) or SwiftShader
// (GL=sw), recorded as ONE CDP screencast whose frame times are the browser's own wall clock; every mark / typed key is stamped on the same clock (Date.now()/1000).
// Every state the film shows is a § line from the page (the app's own commit lines) or a number read off the page state — never typed here.
// The gestures are the witness's (bim-ootb modeller/tests/witness_designer_chain.js + witness_wall_snap.js): the same selectors, waits, still-camera rule.
// Read the take log after every run; the exit code is not evidence.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http');
const puppeteer = require(path.join(process.env.HOME, 'bim-compiler', 'node_modules', 'puppeteer'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.db': 'application/octet-stream', '.data': 'application/octet-stream' };
const VW = 1920, VH = 1080;

function serve(OO, port) {
  const srv = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/modeller/modeller.html';
    fs.readFile(path.join(OO, p), (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Accept-Ranges': 'bytes' }); s.end(b); }); });
  const socks = new Set(); srv.on('connection', k => { socks.add(k); k.on('close', () => socks.delete(k)); });
  return new Promise(r => srv.listen(port || 0, '127.0.0.1', () => r({ srv, port: srv.address().port, close: () => new Promise(z => { srv.close(z); socks.forEach(k => k.destroy()); }) })));
}

function launch(opts) {
  opts = opts || {};
  const gpu = (process.env.GL || 'gpu') === 'gpu';
  const args = ['--no-sandbox', '--ignore-gpu-blocklist', '--hide-scrollbars', '--window-size=' + (VW + 20) + ',' + (VH + 100)].concat(gpu ? ['--use-angle=gl-egl'] : ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']).concat(opts.extra || []);
  const env = Object.assign({}, process.env); if (gpu) env.__EGL_VENDOR_LIBRARY_FILENAMES = '/usr/share/glvnd/egl_vendor.d/10_nvidia.json';
  console.log('§TAKE_GL ' + (gpu ? 'nvidia-egl' : 'swiftshader') + ' args=' + JSON.stringify(args));
  return puppeteer.launch({ headless: 'new', protocolTimeout: 2400000, env, args, userDataDir: opts.udd });
}

// one page: § log, page errors, outside requests (anything not the page's own origin), the recorder, marks and typed keys
async function rig(br, base, out, tag) {
  fs.mkdirSync(path.join(out, 'frames'), { recursive: true });
  const pg = await br.newPage(); await pg.setViewport({ width: VW, height: VH, deviceScaleFactor: 1 });
  const R = { pg, out, tag, slog: [], logs: [], errs: [], outside: [], failed: [], frames: [], marks: [], keys: [], n: 0, lastTs: 0 };
  pg.on('console', m => { const x = m.text(); R.logs.push(x); if (/^§/.test(x)) R.slog.push(x); });
  pg.on('pageerror', e => R.errs.push(String(e).slice(0, 200)));
  pg.on('request', r => { const u = r.url(); if (!u.startsWith(base) && !/^(data|blob|chrome-extension):/.test(u)) R.outside.push(u.slice(0, 160)); });
  pg.on('requestfailed', r => R.failed.push(r.url().replace(base, '').split('?')[0] + ' ' + ((r.failure() || {}).errorText || '')));
  R.startRec = async () => {
    const cdp = await pg.target().createCDPSession(); R.cdp = cdp;
    cdp.on('Page.screencastFrame', async f => { const ts = f.metadata.timestamp, file = tag + '_' + String(R.n++).padStart(5, '0') + '.jpg';
      fs.writeFileSync(path.join(out, 'frames', file), Buffer.from(f.data, 'base64')); R.frames.push({ file, ts }); R.lastTs = ts;
      try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) { } });
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: VW, maxHeight: VH, everyNthFrame: 1 });
    const now = Date.now() / 1000; await sleep(600); console.log('§TAKE_CLOCK ' + tag + ' node=' + now.toFixed(3) + ' firstFrameTs=' + (R.frames[0] ? R.frames[0].ts.toFixed(3) : 'none'));
  };
  R.stopRec = async () => { if (R.cdp) await R.cdp.send('Page.stopScreencast').catch(() => { }); };
  R.mark = async (name, state) => { const m = { name, t: Date.now() / 1000, take: tag }; if (state !== undefined) m.state = state; R.marks.push(m); console.log('§TAKE_MARK ' + tag + ' ' + name + ' t=' + m.t.toFixed(3) + (state !== undefined ? ' ' + JSON.stringify(state).slice(0, 400) : '')); };
  // keep frames coming on a still page (the Modeller renders on demand)
  R.hold = async ms => { const t = Date.now(); while (Date.now() - t < ms) { await pg.evaluate(() => { if (window.A && window.A.requestRender) window.A.requestRender(); return new Promise(r => requestAnimationFrame(() => r())); }).catch(() => { }); await sleep(40); } };
  R.waitLine = async (re, mark, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30000)) { const l = R.slog.slice(mark).find(x => re.test(x)); if (l) return l; await R.hold(120); } return null; };
  R.settle = async (mark, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 90000)) { if (R.slog.slice(mark).some(l => /^§BONSAI chain ops=/.test(l)) && await pg.evaluate(() => !!(window.Bonsai && window.Bonsai._pending && window.Bonsai._pending.size === 0))) return true; await R.hold(120); } return false; };
  // a real typed line: one key at a time, each stamped (key sound 'k'); Enter = 'r'
  R.type = async (text, cps) => { for (const ch of String(text)) { R.keys.push({ t: Date.now() / 1000, k: 'k', take: tag }); await pg.keyboard.type(ch); await R.hold(1000 / (cps || 14)); } };
  R.enter = async () => { R.keys.push({ t: Date.now() / 1000, k: 'r', take: tag }); await pg.keyboard.press('Enter'); };
  R.chord = async (k) => { R.keys.push({ t: Date.now() / 1000, k: 'k', take: tag }); await pg.keyboard.down('Control'); await sleep(60); R.keys.push({ t: Date.now() / 1000, k: 'r', take: tag }); await pg.keyboard.press(k); await pg.keyboard.up('Control'); };
  // the cursor glides (eased) to a screen point, so the hover / snap marker is seen; pointermove events are real
  R.cur = [VW / 2, VH / 2];
  R.glide = async (x, y, ms) => { const [x0, y0] = R.cur, n = Math.max(4, Math.round((ms || 700) / 40)); for (let i = 1; i <= n; i++) { const u = i / n, e = u * u * (3 - 2 * u); await pg.mouse.move(x0 + (x - x0) * e, y0 + (y - y0) * e); await R.hold(30); } R.cur = [x, y]; };
  R.press = async () => { await pg.mouse.down(); await sleep(40); await pg.mouse.up(); await R.hold(200); };
  R.save = (extra) => { fs.writeFileSync(path.join(out, 'take_' + tag + '.json'), JSON.stringify(Object.assign({ frames: R.frames, marks: R.marks, keys: R.keys, viewport: [VW, VH] }, extra || {})));
    console.log('§TAKE ' + tag + ' frames=' + R.frames.length + ' span_s=' + (R.frames.length ? (R.frames[R.frames.length - 1].ts - R.frames[0].ts).toFixed(1) : 0) + ' marks=' + R.marks.length + ' keys=' + R.keys.length); };
  return R;
}

// the witness's page helpers (witness_designer_chain.js installHelpers), unchanged, + a perspective camera for the picture
async function installHelpers(pg) {
  await pg.evaluate(() => {
    window.__dc = {
      plan(cx, cy, h) { const cam = window.A.camera, ctl = window.A.controls; cam.up.set(0, 1, 0); cam.position.set(cx, cy, h); ctl.target.set(cx, cy, 0); ctl.update(); cam.updateMatrixWorld(true); if (window.A.requestRender) window.A.requestRender(); },
      look(p, t) { const cam = window.A.camera, ctl = window.A.controls; cam.up.set(0, 0, 1); cam.position.set(p[0], p[1], p[2]); ctl.target.set(t[0], t[1], t[2]); ctl.update(); cam.updateMatrixWorld(true); if (window.A.requestRender) window.A.requestRender(); },
      px(x, y, z) { const v = new window.THREE.Vector3(x, y, z || 0).project(window.A.camera), r = window.A.renderer.domElement.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; },
      len() { return window.Bonsai.oplog._allGeom().length; },
      active() { return window.Bonsai.oplog._geomOps().length; },
      rows(n) { const O = window.Bonsai.oplog, gidOf = new Map(O._allGeom().map(o => [o.id, o.gid])); return O._allGeom().slice(n).map(o => ({ id: o.id, op_type: o.op_type, gid: gidOf.get(o.id), undone: !!o.undone, p: o.p || o.parameters })); },
      mesh(f) { return window.Bonsai.group().children.find(o => o.isMesh && o.userData.featureId === f) || null; },
      box(f) { const m = this.mesh(f); if (!m) return null; const b = new window.THREE.Box3().setFromObject(m); return [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z]; },
      thin(f) { const b = this.box(f); return b ? Math.min(b[3] - b[0], b[4] - b[1]) : null; },
      solidAt(f, x, y, z) { const m = this.mesh(f); if (!m) return null; const b = new window.THREE.Box3().setFromObject(m), thinX = (b.max.x - b.min.x) < (b.max.y - b.min.y);
        const o = new window.THREE.Vector3(thinX ? b.min.x - 1 : x, thinX ? y : b.min.y - 1, z), d = new window.THREE.Vector3(thinX ? 1 : 0, thinX ? 0 : 1, 0);
        return new window.THREE.Raycaster(o, d, 0, (thinX ? b.max.x - b.min.x : b.max.y - b.min.y) + 2).intersectObject(m, false).length > 0; },
      area(pts) { let s = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; },
      elements() { return window.Bonsai.group().children.filter(o => o.isMesh && o.userData.featureId != null).length; },
      rect(sel) { const e = document.querySelector(sel); if (!e || !e.offsetParent) return null; const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; },
    };
  });
}

function machine() {
  const cp = require('child_process'); const sh = c => { try { return cp.execSync(c, { encoding: 'utf8' }).trim(); } catch (e) { return ''; } };
  return { cpu: (sh("lscpu | grep 'Model name'").split(':')[1] || '').trim(), gpu: sh('nvidia-smi --query-gpu=name --format=csv,noheader'), ram_gb: Math.round(os.totalmem() / 2 ** 30), chrome: '' };
}

module.exports = { serve, launch, rig, installHelpers, machine, sleep, VW, VH };
