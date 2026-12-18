// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VIII "Redemption" (copied from Part VI v2; prompts/FILM_REVIT_LONG_MARCH.md PART VIII STORYBOARD v1): what every take shares.
// Part VIII additions: serve() routes '/' to the Viewer and a few named files (FILES map: '/__f/<key>' -> a local path, never shown); term() = a REAL shell command
// run beside the page, its typed keys stamped on the page clock and every output line stamped as it prints (the split-screen terminal is drawn from this record).
// The REAL Modeller (bim-ootb worktree OO, served from disk), headless Chrome on the NVIDIA GPU (EGL, as scripts/film_german_house/ps_fly.js) or SwiftShader
// (GL=sw), recorded as ONE CDP screencast whose frame times are the browser's own wall clock; every mark / typed key is stamped on the same clock (Date.now()/1e3).
// Every state the film shows is a § line from the page (the app's own commit lines) or a number read off the page state — never typed here.
// The gestures are the witness's (bim-ootb modeller/tests/witness_designer_chain.js + witness_wall_snap.js): the same selectors, waits, still-camera rule.
// Read the take log after every run; the exit code is not evidence.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http');
const puppeteer = require(path.join(process.env.HOME, 'bim-compiler', 'node_modules', 'puppeteer'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.db': 'application/octet-stream', '.data': 'application/octet-stream' };
const VW = 1920, VH = 1080;

function serve(OO, port, FILES) {
  const srv = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/viewer/viewer.html';
    const f = (FILES && p.startsWith('/__f/')) ? FILES[p.slice(5)] : path.join(OO, p);
    if (!f) { s.writeHead(404); s.end(); return; }
    if (FILES && p.startsWith('/__f/')) { s.writeHead(200, { 'Content-Type': 'application/octet-stream' }); fs.createReadStream(f).pipe(s); return; }
    fs.readFile(f, (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Accept-Ranges': 'bytes' }); s.end(b); }); });
  const socks = new Set(); srv.on('connection', k => { socks.add(k); k.on('close', () => socks.delete(k)); });
  return new Promise(r => srv.listen(port || 0, '127.0.0.1', () => r({ srv, port: srv.address().port, close: () => new Promise(z => { srv.close(z); socks.forEach(k => k.destroy()); }) })));
}

function launch(opts) {
  opts = opts || {};
  const gpu = (process.env.GL || 'gpu') === 'gpu';
  const args = ['--no-sandbox', '--ignore-gpu-blocklist', '--hide-scrollbars', '--window-size=' + (VW + 20) + ',' + (VH + 100)].concat(gpu ? ['--use-angle=gl-egl'] : ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']).concat(opts.extra || []);
  const env = Object.assign({}, process.env); if (gpu) env.__EGL_VENDOR_LIBRARY_FILENAMES = '/usr/share/glvnd/egl_vendor.d/10_nvidia.json';
  console.log('§TAKE_GL ' + (gpu ? 'nvidia-egl' : 'swiftshader') + ' args=' + JSON.stringify(args));
  return puppeteer.launch({ headless: 'new', protocolTimeout: 2400e3, env, args, userDataDir: opts.udd });
}

// one page: § log, page errors, outside requests (anything not the page's own origin), the recorder, marks and typed keys
async function rig(br, base, out, tag) {
  fs.mkdirSync(path.join(out, 'frames'), { recursive: true });
  const pg = await br.newPage(); await pg.setViewport({ width: VW, height: VH, deviceScaleFactor: 1 });
  const R = { pg, out, tag, slog: [], logs: [], errs: [], outside: [], failed: [], frames: [], marks: [], keys: [], n: 0, lastTs: 0, libs: new Set() };
  pg.on('console', m => { const x = m.text(); R.logs.push(x); const i = x.indexOf('§'); if (i >= 0) R.slog.push(x.slice(i)); });
  pg.on('pageerror', e => R.errs.push(String(e).slice(0, 200)));
  pg.on('request', r => { const u = r.url(); if (u.startsWith(base)) { const q = u.slice(base.length).split('?')[0]; if (/\/lib\/|\.wasm$/.test(q)) R.libs.add(q); } if (!u.startsWith(base) && !/^(data|blob|chrome-extension):/.test(u)) R.outside.push(u.slice(0, 160)); });
  pg.on('requestfailed', r => R.failed.push(r.url().replace(base, '').split('?')[0] + ' ' + ((r.failure() || {}).errorText || '')));
  R.startRec = async () => {
    const cdp = await pg.target().createCDPSession(); R.cdp = cdp;
    cdp.on('Page.screencastFrame', async f => { const ts = f.metadata.timestamp, file = tag + '_' + String(R.n++).padStart(5, '0') + '.jpg';
      fs.writeFileSync(path.join(out, 'frames', file), Buffer.from(f.data, 'base64')); R.frames.push({ file, ts }); R.lastTs = ts;
      try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) { } });
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: VW, maxHeight: VH, everyNthFrame: 1 });
    const now = Date.now() / 1e3; await sleep(600); console.log('§TAKE_CLOCK ' + tag + ' node=' + now.toFixed(3) + ' firstFrameTs=' + (R.frames[0] ? R.frames[0].ts.toFixed(3) : 'none'));
  };
  R.stopRec = async () => { if (R.cdp) await R.cdp.send('Page.stopScreencast').catch(() => { }); };
  R.mark = async (name, state) => { const m = { name, t: Date.now() / 1e3, take: tag }; if (state !== undefined) m.state = state; R.marks.push(m); console.log('§TAKE_MARK ' + tag + ' ' + name + ' t=' + m.t.toFixed(3) + (state !== undefined ? ' ' + JSON.stringify(state).slice(0, 400) : '')); };
  // keep frames coming on a still page (the Modeller AND the Viewer render on demand: v1's take V got 74 frames in 20 s; v2 forces a redraw each tick)
  R.hold = async ms => { const t = Date.now(); while (Date.now() - t < ms) { await pg.evaluate(() => { if (window.A && window.A.requestRender) window.A.requestRender(); if (window.APP && window.APP.markDirty) window.APP.markDirty(); return Promise.race([new Promise(r => requestAnimationFrame(() => r())), new Promise(r => setTimeout(r, 120))]); }).catch(() => { }); await sleep(40); } };   // Data First: a quiet page (a static dialog) may not paint: rAF raced with 120 ms (take B v1 stalled ~2 min at the Vault dialog)
  R.waitLine = async (re, mark, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30e3)) { const l = R.slog.slice(mark).find(x => re.test(x)); if (l) return l; await R.hold(120); } return null; };
  R.settle = async (mark, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 90e3)) { if (R.slog.slice(mark).some(l => /^§BONSAI chain ops=/.test(l)) && await pg.evaluate(() => !!(window.Bonsai && window.Bonsai._pending && window.Bonsai._pending.size === 0))) return true; await R.hold(120); } return false; };
  // a real typed line: one key at a time, each stamped (key sound 'k'); Enter = 'r'
  R.type = async (text, cps) => { for (const ch of String(text)) { R.keys.push({ t: Date.now() / 1e3, k: 'k', take: tag }); await pg.keyboard.type(ch); await R.hold(1e3 / (cps || 14)); } };
  R.enter = async () => { R.keys.push({ t: Date.now() / 1e3, k: 'r', take: tag }); await pg.keyboard.press('Enter'); };
  R.chord = async (k) => { R.keys.push({ t: Date.now() / 1e3, k: 'k', take: tag }); await pg.keyboard.down('Control'); await sleep(60); R.keys.push({ t: Date.now() / 1e3, k: 'r', take: tag }); await pg.keyboard.press(k); await pg.keyboard.up('Control'); };
  // the cursor glides (eased) to a screen point, so the hover / snap marker is seen; pointermove events are real
  R.cur = [VW / 2, VH / 2];
  R.glide = async (x, y, ms) => { const [x0, y0] = R.cur, n = Math.max(4, Math.round((ms || 700) / 40)); for (let i = 1; i <= n; i++) { const u = i / n, e = u * u * (3 - 2 * u); await pg.mouse.move(x0 + (x - x0) * e, y0 + (y - y0) * e); await R.hold(30); } R.cur = [x, y]; };
  R.press = async () => { await pg.mouse.down(); await sleep(40); await pg.mouse.up(); await R.hold(200); };
  // a REAL command beside the page: typed key by key (stamped 'k', Enter 'r'), then run; every output line stamped (t = page clock). shown = what the terminal draws.
  R.term = []; R.termRun = async (shown, cmd, opt) => { opt = opt || {}; const cp = require('child_process'); const rec = { shown, t_type: Date.now() / 1e3, lines: [] };
    for (const ch of shown) { R.keys.push({ t: Date.now() / 1e3, k: 'k', take: tag }); await R.hold(1e3 / (opt.cps || 16)); }
    await R.hold(250); R.keys.push({ t: Date.now() / 1e3, k: 'r', take: tag }); rec.t_ret = Date.now() / 1e3; await R.hold(200);
    const ch = cp.spawn('bash', ['-c', cmd], { cwd: opt.cwd, env: Object.assign({}, process.env, opt.env || {}), detached: !!opt.background });
    const onData = d => String(d).split('\n').filter(x => x.length).forEach(x => { rec.lines.push({ t: Date.now() / 1e3, text: x }); console.log('§TERM_OUT ' + x.slice(0, 300)); });
    ch.stdout.on('data', onData); ch.stderr.on('data', onData); rec.pid = ch.pid; R.term.push(rec);
    console.log('§TERM_CMD ' + shown);
    if (opt.background) { const t0 = Date.now(); while (Date.now() - t0 < (opt.waitMs || 30e3) && !rec.lines.some(l => opt.until.test(l.text))) await R.hold(150); rec.t_end = Date.now() / 1e3; return { rec, child: ch }; }
    let code = null; ch.on('close', c => { code = c; }); while (code === null) await R.hold(150);
    rec.code = code; rec.t_end = Date.now() / 1e3; console.log('§TERM_EXIT code=' + code + ' secs=' + (rec.t_end - rec.t_ret).toFixed(1)); await R.hold(300); return { rec }; };
  R.save = (extra) => { fs.writeFileSync(path.join(out, 'take_' + tag + '.json'), JSON.stringify(Object.assign({ frames: R.frames, marks: R.marks, keys: R.keys, term: R.term, libs: Array.from(R.libs).sort(), viewport: [VW, VH] }, extra || {})));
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


// ── the take kit (Part IV): open a resident, the film-tempo gestures every take uses (copied from Part III's take_family.js helpers) ──
async function openResident(R, base, key, t0) {
  const pg = R.pg;
  await pg.goto(base + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120e3 });
  await pg.waitForFunction('window.__sceneReady===true && !!window.Bonsai', { timeout: 180e3 });
  await pg.click('#b-open'); await sleep(300); await pg.click('#m-open-panel .mo-row[data-key="' + key + '"]');
  await pg.waitForFunction(() => !!window.__dwBuf, { timeout: 120e3 }).catch(() => { });
  { let last = -1, same = 0; while (Date.now() - t0 < 300e3) { const n = await pg.evaluate(() => window.Bonsai.group().children.filter(o => o.isMesh).length); if (n > 50 && n === last) { if (++same >= 3) break; } else same = 0; last = n; await sleep(1500); } }
  if (key === 'Duplex') { const t1 = Date.now(); while (Date.now() - t1 < 60e3 && !R.slog.some(l => /§SLIDE-SEED building=Duplex /.test(l))) await sleep(300); }
  await R.settle(0, 240e3);
  await installHelpers(pg);
  await pg.evaluate(() => {
    window.__dc.look = (p, t, up) => { const cam = window.A.camera, ctl = window.A.controls; const u = up || [0, 0, 1]; cam.up.set(u[0], u[1], u[2]); cam.position.set(p[0], p[1], p[2]); ctl.target.set(t[0], t[1], t[2]); ctl.update(); cam.updateMatrixWorld(true); if (window.A.requestRender) window.A.requestRender(); };
    // a part's pieces off its WORLD mesh (welded 1e-4, joined by triangles): the longest run of same-shape pieces on one line at one step (W-DESIGNER-CHAIN PART=4 __dc.run)
    window.__dc.run = (f) => { const m = window.__dc.mesh(f); if (!m) return null; const g = m.geometry, p = g.attributes.position.array, ix = g.index ? g.index.array : null; if (!ix) return null;
      const nv = p.length / 3, par = new Int32Array(nv); for (let i = 0; i < nv; i++) par[i] = i; const fd = a => { while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; } return a; }, un = (a, b) => { a = fd(a); b = fd(b); if (a !== b) par[b] = a; };
      const q = v => Math.round(v / 1e-4), at = new Map(); for (let i = 0; i < nv; i++) { const k = q(p[3 * i]) + ',' + q(p[3 * i + 1]) + ',' + q(p[3 * i + 2]); if (at.has(k)) un(at.get(k), i); else at.set(k, i); }
      for (let t = 0; t < ix.length; t += 3) { un(ix[t], ix[t + 1]); un(ix[t], ix[t + 2]); }
      const pcs = new Map(); for (let i = 0; i < nv; i++) { const r = fd(i); if (!pcs.has(r)) pcs.set(r, { v: 0, b: [Infinity, -Infinity, Infinity, -Infinity, Infinity, -Infinity] }); const Q = pcs.get(r); Q.v++; for (let k = 0; k < 3; k++) { const x = p[3 * i + k]; Q.b[2 * k] = Math.min(Q.b[2 * k], x); Q.b[2 * k + 1] = Math.max(Q.b[2 * k + 1], x); } }
      const B = [Infinity, -Infinity, Infinity, -Infinity, Infinity, -Infinity]; for (let i = 0; i < nv; i++) for (let k = 0; k < 3; k++) { B[2 * k] = Math.min(B[2 * k], p[3 * i + k]); B[2 * k + 1] = Math.max(B[2 * k + 1], p[3 * i + k]); }
      const kw = (B[1] - B[0]) >= (B[3] - B[2]) ? 0 : 1, groups = new Map();
      for (const Q of pcs.values()) { const key = Q.v + '|' + [0, 1, 2].map(a => q(Q.b[2 * a + 1] - Q.b[2 * a])).join(',') + '|' + [0, 1, 2].filter(a => a !== kw).map(a => q(Q.b[2 * a])).join(','); if (!groups.has(key)) groups.set(key, []); groups.get(key).push(Q.b[2 * kw]); if (!groups.has(key + '#w')) groups.set(key + '#w', Q.b[2 * kw + 1] - Q.b[2 * kw]); }
      let best = { n: 0 }; for (const [gk, xs] of groups.entries()) { if (!Array.isArray(xs) || xs.length < 3) continue; xs.sort((a, b) => a - b);
        for (let i = 0; i < xs.length - 1;) { const s = xs[i + 1] - xs[i]; let j = i + 1; while (j + 1 < xs.length && Math.abs((xs[j + 1] - xs[j]) - s) <= 1e-4) j++; if (j - i + 1 > best.n) best = { n: j - i + 1, P: s, first: xs[i], last: xs[j], pw: groups.get(gk + '#w') }; i = j; } }
      return { w: B[2 * kw + 1] - B[2 * kw], kw, n: best.n, P: best.P, pieceW: best.pw, first: best.first, last: best.last, span: best.n ? best.last - best.first : 0, verts: nv, box: B }; };
    window.__dc.hash = (f) => { const m = window.__dc.mesh(f); if (!m) return null; const p = m.geometry.attributes.position, u = new Uint32Array(p.array.buffer, p.array.byteOffset, p.array.length); let h = 0x811c9dc5; for (let i = 0; i < u.length; i++) { h ^= u[i]; h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16) + ':' + p.count; };
  });
}

// PART VI v2 (§FILM_FIT): fit the Modeller camera so a world box [x0,y0,z0,x1,y1,z1] fills `frac` of the canvas height in a 3/4 view (azimuth az, elevation el, degrees),
// re-centred on screen; the 8 corners projected by the page's own camera. proj8 = the same projection for the CURRENT camera (the §FILM_FIT log of a beat).
async function fitM(pg, box, az, el, frac, opt) {
  opt = opt || {}; return pg.evaluate((B, az, el, frac, cxf, wmax) => { const T = window.THREE, cam = window.A.camera, ctl = window.A.controls, r = window.A.renderer.domElement.getBoundingClientRect();
    const C = []; for (const x of [B[0], B[3]]) for (const y of [B[1], B[4]]) for (const z of [B[2], B[5]]) C.push(new T.Vector3(x, y, z));
    const ctr = new T.Vector3((B[0] + B[3]) / 2, (B[1] + B[4]) / 2, (B[2] + B[5]) / 2), a = az * Math.PI / 180, e = el * Math.PI / 180, dir = new T.Vector3(Math.cos(e) * Math.cos(a), Math.cos(e) * Math.sin(a), Math.sin(e));
    let d = Math.hypot(B[3] - B[0], B[4] - B[1], B[5] - B[2]) * 1.5;
    const place = () => { cam.up.set(0, 0, 1); cam.position.copy(ctr).addScaledVector(dir, d); ctl.target.copy(ctr); ctl.update(); cam.updateMatrixWorld(true); };
    const pb = () => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; C.forEach(p => { const v = p.clone().project(cam), X = r.left + (v.x + 1) / 2 * r.width, Y = r.top + (1 - v.y) / 2 * r.height; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }); return [x0, y0, x1, y1]; };
    for (let i = 0; i < 10; i++) { place(); let b = pb(); d *= Math.max((b[3] - b[1]) / r.height / frac, (b[2] - b[0]) / r.width / wmax); place(); b = pb();
      const wpp = 2 * d * Math.tan(cam.fov * Math.PI / 360) / r.height, rt = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), up = new T.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
      ctr.addScaledVector(rt, ((b[0] + b[2]) / 2 - (r.left + r.width * cxf)) * wpp).addScaledVector(up, -((b[1] + b[3]) / 2 - (r.top + r.height / 2)) * wpp); }
    place(); if (window.A.requestRender) window.A.requestRender(); const b = pb();
    return { bbox: b.map(v => +v.toFixed(1)), h_frac: +((b[3] - b[1]) / r.height).toFixed(3), pos: [cam.position.x, cam.position.y, cam.position.z], tgt: [ctl.target.x, ctl.target.y, ctl.target.z] }; }, box, az, el, frac, opt.cx == null ? 0.5 : opt.cx, opt.wmax || 0.94);
}
async function proj8M(pg, box) {
  return pg.evaluate(B => { const T = window.THREE, cam = window.A.camera, r = window.A.renderer.domElement.getBoundingClientRect(); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const x of [B[0], B[3]]) for (const y of [B[1], B[4]]) for (const z of [B[2], B[5]]) { const v = new T.Vector3(x, y, z).project(cam), X = r.left + (v.x + 1) / 2 * r.width, Y = r.top + (1 - v.y) / 2 * r.height; x0 = Math.min(x0, X); x1 = Math.max(x1, X); y0 = Math.min(y0, Y); y1 = Math.max(y1, Y); }
    return { bbox: [x0, y0, x1, y1].map(v => +v.toFixed(1)), h_frac: +((y1 - y0) / r.height).toFixed(3) }; }, box);
}
async function modelBoxM(pg) { return pg.evaluate(() => { const T = window.THREE, b = new T.Box3(); window.Bonsai.group().children.filter(o => o.isMesh).forEach(o => b.expandByObject(o)); return [b.min.x, b.min.y, b.min.z, b.max.x, b.max.y, b.max.z]; }); }
// v2: the Outliner (a 240 px panel over the canvas' left edge) folded through its own chevron, so a fitted model is not hidden under it (logged)
async function foldOutliner(pg) { const r = await pg.evaluate(() => { const b = document.getElementById('ol-collapse'); if (!b || document.body.classList.contains('ol-collapsed') || !b.offsetParent) return 'none'; b.click(); return document.body.classList.contains('ol-collapsed') ? 'folded' : 'click-no-effect'; });
  console.log('§TAKE_OUTLINER ' + r); return r; }
function fitLog(beat, kind, p) { console.log('§FILM_FIT beat=' + beat + ' kind=' + kind + ' bbox_px=' + JSON.stringify(p.bbox) + ' h_frac=' + p.h_frac); }

function kit(R) {
  const pg = R.pg, K = {};
  K.blur = () => pg.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
  K.typeIn = async (sel, v) => { await K.focusField(sel); if (v !== '') await pg.keyboard.type(String(v)); await K.blur(); };
  K.DW = () => pg.evaluate(() => window.DesignerWall ? { active: window.DesignerWall.active, tool: window.DesignerWall.tool, mode: window.DesignerWall.mode, kind: window.DesignerWall.kind } : null);
  K.toolOn = async (tool) => { const s = await K.DW(); if (!(s && s.active && s.tool === tool)) { const m = R.slog.length; await pg.click('#b-' + tool); await R.waitLine(/§(WALL|SLAB|ROOF) tool on/, m, 60e3); await R.hold(150); } };
  K.toolOff = async () => { const s = await K.DW(); if (s && s.active) { await pg.click('#b-' + s.tool); await R.hold(200); } };
  K.setMode = async (m) => { for (let i = 0; i < 6 && (await K.DW()).mode !== m; i++) { await pg.click('#b-wallmode'); await R.hold(120); } return (await K.DW()).mode; };
  K.setKind = async (k) => { for (let i = 0; i < 5 && (await K.DW()).kind !== k; i++) { await pg.click('#b-slabkind'); await R.hold(120); } return (await K.DW()).kind; };
  K.px = (x, y, z) => pg.evaluate((a, b, c) => window.__dc.px(a, b, c), x, y, z || 0);
  K.centre = sel => pg.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel);
  K.rect = sel => pg.evaluate(s => window.__dc.rect(s), sel);
  // a camera cut: first let any selection fly (§ZOOM-SEL, after a select / undo / paste) land, then place the camera; re-placed once if a fly moved it after (logged)
  K.camCut = async (p, t) => { await K.still(); await pg.evaluate((q, r) => window.__dc.look(q, r), p, t); await R.hold(350);
    const d = await pg.evaluate((q) => { const c = window.A.camera.position; return Math.hypot(c.x - q[0], c.y - q[1], c.z - q[2]); }, p);
    if (d > 1e-3) { console.log('§TAKE_CAMCUT moved ' + d.toFixed(3) + ' m after the cut (a fly): placed again'); await K.still(); await pg.evaluate((q, r) => window.__dc.look(q, r), p, t); await R.hold(350); } };
  K.camNow = () => pg.evaluate(() => { const c = window.A.camera, t = window.A.controls.target; return { pos: [c.position.x, c.position.y, c.position.z], tgt: [t.x, t.y, t.z], fov: c.fov, aspect: c.aspect }; });
  K.still = async () => { let last = null, n = 0; const t1 = Date.now();
    while (Date.now() - t1 < 45e3 && n < 4) { const p = await pg.evaluate(() => { const c = window.A.camera.position; return [c.x, c.y, c.z]; }); if (last && Math.hypot(p[0] - last[0], p[1] - last[1], p[2] - last[2]) < 1e-4 && !(await pg.evaluate(() => !!window.__flyLive))) n++; else n = 0; last = p; await R.hold(120); } };
  K.select = async (fid) => { await pg.evaluate(f => window.Bonsai.select(f), fid); await R.hold(250); await K.still(); };
  K.selectMany = async (ids) => { await pg.evaluate(a => window.Bonsai.selectMany(a), ids); await R.hold(250); await K.still(); };
  K.len = () => pg.evaluate(() => window.__dc.len());
  K.rows = (n) => pg.evaluate(k => window.__dc.rows(k), n);
  K.box = (f) => pg.evaluate(x => window.__dc.box(x), f);
  K.hash = (f) => pg.evaluate(x => window.__dc.hash(x), f);
  K.run = (f) => pg.evaluate(x => window.__dc.run(x), f);
  K.solidAt = (f, q) => pg.evaluate((a, b) => window.__dc.solidAt(a, b[0], b[1], b[2]), f, q);
  K.stat = () => pg.evaluate(() => (document.getElementById('stat') || {}).textContent);
  // a field may lie under a transient overlay (a commit's cost / gate chip, a toast): wait until the field is the element at its own centre, click it, and
  // check it has the focus — a miss is logged (§TAKE_FIELD), never silently typed into the page (a stray 'o' opens the Open panel: found in the recon take)
  K.focusField = async (sel) => { const t1 = Date.now(); let cov = null;
    const at = () => pg.evaluate(s => { const e = document.querySelector(s); if (!e) return 'missing'; const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return h === e || e.contains(h) ? null : (h ? h.tagName + '#' + h.id : 'null'); }, sel);
    while (Date.now() - t1 < 3e3) { cov = await at(); if (!cov) break; await R.hold(150); }
    if (!cov) { await pg.click(sel, { clickCount: 3 }); }
    else {   // the user clicks the part of the field still showing (found: the §S10 cost ledger, fixed at bottom 92 px, lies over the dimension row once drawn edits exist)
      const p = await pg.evaluate(s => { const e = document.querySelector(s), r = e.getBoundingClientRect(); for (let y = r.y + 2; y < r.y + r.height - 1; y += 2) for (let x = r.x + 4; x < r.x + r.width - 3; x += 4) { const h = document.elementFromPoint(x, y); if (h === e || e.contains(h)) return [x, y]; } return null; }, sel);
      console.log('§TAKE_FIELD ' + sel + ' covered at its centre by ' + cov + (p ? ': clicked its visible part at ' + JSON.stringify(p) : ': no visible part'));
      if (p) await pg.mouse.click(p[0], p[1], { clickCount: 3 }); }
    let ok = await pg.evaluate(s => document.activeElement === document.querySelector(s), sel);
    if (!ok) { console.log('§TAKE_FIELD ' + sel + ' the click did not focus it: focus() instead'); await pg.evaluate(s => { const e = document.querySelector(s); e.focus(); e.select && e.select(); }, sel); ok = true; }
    await pg.keyboard.press('Backspace'); return ok; };
  // a typed edit at film tempo on the element ALREADY selected: the field cleared, clicked, typed key by key (key sounds), Enter; the app's own line awaited
  K.typed = async (tag, sel, text, re, opt) => { opt = opt || {}; const k0 = await K.len(), mm = R.slog.length;
    await pg.evaluate(s => { const e = document.querySelector(s); if (e) e.value = ''; }, sel); await R.mark(tag + '_field', { field: await K.rect(sel) });
    await K.focusField(sel); await R.hold(80); await R.type(text, opt.cps || 25); await R.hold(60); await R.enter();
    const l = await R.waitLine(re, mm, 60e3); if (l && !/REFUSE/.test(l)) await R.settle(mm); await K.blur();
    await R.mark(tag + '_typed', { field: await K.rect(sel), stat: await K.stat(), line: (l || '').slice(0, 300) });
    return { line: l, rows: await K.rows(k0), mark: mm }; };
  // Ctrl+<k> (undo / redo / copy): the chord is a key sound; waits for the op-log to change, then the fold
  K.key = async (k) => { await K.blur(); const a = await pg.evaluate(() => [window.__dc.len(), window.__dc.active()]), mm = R.slog.length; await R.chord(k);
    const t2 = Date.now(); while (Date.now() - t2 < 8e3) { const b = await pg.evaluate(() => [window.__dc.len(), window.__dc.active()]); if (b[0] !== a[0] || b[1] !== a[1]) break; await R.hold(80); } await R.settle(mm, 30e3); };
  // a plain key press (J, S, M, arrows), stamped as a key sound
  // a single action key (J, M, an arrow): the longer press sound ('r'), so the voice may follow it
  K.hit = async (k) => { R.keys.push({ t: Date.now() / 1e3, k: 'r', take: R.tag }); await pg.keyboard.press(k); };
  // a click on the canvas at a world point (the cursor glides there first, so the hover / snap is seen)
  K.clickAt = async (x, y, z, ms) => { const p = await K.px(x, y, z); await R.glide(p[0], p[1], ms || 600); await R.press(); return p; };
  K.outside = () => R.outside.length;
  return K;
}

function machine() {
  const cp = require('child_process'); const sh = c => { try { return cp.execSync(c, { encoding: 'utf8' }).trim(); } catch (e) { return ''; } };
  return { cpu: (sh("lscpu | grep 'Model name'").split(':')[1] || '').trim(), gpu: sh('nvidia-smi --query-gpu=name --format=csv,noheader'), ram_gb: Math.round(os.totalmem() / 2 ** 30), chrome: '' };
}

module.exports = { serve, launch, rig, installHelpers, openResident, kit, machine, sleep, VW, VH, fitM, proj8M, modelBoxM, fitLog, foldOutliner };
