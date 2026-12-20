// ⚠ DO NOT REMOVE — film "Revit Reusability CH 0" (bim-compiler prompts/FILM_JEBEL_RVT_TOUR.md FINAL SCRIPT): what every take shares. Read the take log after every run; the exit code is not evidence.
// Recording = ffmpeg x11grab of a private Xvfb screen (so the REAL GTK file chooser is on the film), headed Chrome with SOFTWARE GL only (swiftshader), launched with no DBus session
// (a headed browser otherwise pops dialogs on the owner's real screen). NO GPU, NO bake. Every state the film shows is a § line from the page or a number read off the page state.
// The recording's frame times are wall-clock (ffmpeg -use_wallclock_as_timestamps), the same clock as every mark and key stamp here (Date.now() / 1e3).
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http'), cp = require('child_process');
const puppeteer = require(path.join(process.env.HOME, 'bim-compiler', 'node_modules', 'puppeteer'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.db': 'application/octet-stream', '.data': 'application/octet-stream' };
const VW = 1920, VH = 1080, DISP = process.env.FILM_DISPLAY || ':77';
function serve(OO, port, extra) {
  const srv = http.createServer((q, s) => { const p = decodeURIComponent(q.url.split('?')[0]);
    if (extra && extra[p]) { s.writeHead(200, { 'Content-Type': 'text/html' }); s.end(extra[p]); return; }
    fs.readFile(path.join(OO, p), (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Accept-Ranges': 'bytes' }); s.end(b); }); });
  const socks = new Set(); srv.on('connection', k => { socks.add(k); k.on('close', () => socks.delete(k)); });
  return new Promise(r => srv.listen(port || 0, '127.0.0.1', () => r({ srv, port: srv.address().port, close: () => new Promise(z => { srv.close(z); socks.forEach(k => k.destroy()); }) })));
}
async function startX() {
  const env = Object.assign({}, process.env, { DISPLAY: DISP, XDG_CONFIG_HOME: '/tmp/film_xdg/config', XDG_DATA_HOME: '/tmp/film_xdg/data', XDG_CACHE_HOME: '/tmp/film_xdg/cache' }); delete env.DBUS_SESSION_BUS_ADDRESS; delete env.WAYLAND_DISPLAY;   // a private GTK / XDG home: the file dialogs show no bookmark of the owner's, no recent file
  fs.mkdirSync('/tmp/film_xdg/config/gtk-3.0', { recursive: true }); fs.mkdirSync('/tmp/film_xdg/data', { recursive: true }); fs.mkdirSync('/tmp/film_xdg/cache', { recursive: true });
  const x = cp.spawn('Xvfb', [DISP, '-screen', '0', VW + 'x' + VH + 'x24', '-nolisten', 'tcp'], { stdio: 'ignore' });
  for (let i = 0; i < 50 && !fs.existsSync('/tmp/.X11-unix/X' + DISP.slice(1)); i++) await sleep(100);
  const wm = cp.spawn('openbox', [], { env, stdio: 'ignore' }); await sleep(800);
  console.log('§TAKE_X display=' + DISP + ' size=' + VW + 'x' + VH + ' xvfb_pid=' + x.pid + ' wm=openbox dbus_session=' + (process.env.DBUS_SESSION_BUS_ADDRESS ? 'LEAKED' : 'unset'));
  const stop = () => { try { wm.kill(); } catch (e) { } try { x.kill(); } catch (e) { } };
  process.on('exit', stop); process.on('SIGTERM', () => { stop(); process.exit(1); }); process.on('SIGINT', () => { stop(); process.exit(1); });
  return { env, stop };
}
function startRec(env, file, fps) {
  const ff = cp.spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'x11grab', '-use_wallclock_as_timestamps', '1', '-framerate', String(fps || 15), '-video_size', VW + 'x' + VH, '-i', DISP + '.0', '-c:v', 'libx264', '-preset', 'ultrafast', '-crf', '20', '-pix_fmt', 'yuv420p', '-vsync', 'vfr', '-copyts', file], { env, stdio: ['pipe', 'ignore', 'inherit'] });
  return { ff, stop: () => new Promise(r => { ff.on('close', r); try { ff.stdin.write('q'); } catch (e) { ff.kill('INT'); } }) };
}
function launch(X, udd, extra) {
  const args = ['--no-sandbox', '--kiosk', '--window-position=0,0', '--window-size=' + VW + ',' + VH, '--disable-gpu', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--hide-scrollbars',
    '--no-first-run', '--no-default-browser-check', '--disable-infobars', '--password-store=basic', '--use-mock-keychain', '--js-flags=--max-old-space-size=8192',
    '--disable-gpu-watchdog'].concat(extra || []);   // v3: software GL draws an X-ray room frame in 10-21 s; the GPU watchdog killed the renderer twice (§WEBGL_CONTEXT_LOST), the restore's re-upload froze the page 5 min and the save never landed. Recording only: the product is unchanged.
  console.log('§TAKE_GL swiftshader (software only) headed=true args=' + JSON.stringify(args));
  return puppeteer.launch({ headless: false, defaultViewport: null, protocolTimeout: 2400e3, env: X.env, args, userDataDir: udd, ignoreDefaultArgs: ['--enable-automation'] });
}
function rig(pg, out, tag, X) {
  const R = { pg, out, tag, slog: [], errs: [], outside: [], marks: [], keys: [], term: [] };
  const live = fs.openSync(path.join(out, 'slog_live.txt'), 'a');   // v2: the page's § lines reach the disk AS THEY COME (v1 wrote them only at the take's end: a stuck take left no log to read)
  pg.on('console', m => { const x = m.text(); const i = x.indexOf('§'); if (i >= 0) { R.slog.push(x.slice(i)); try { fs.writeSync(live, (Date.now() / 1e3).toFixed(1) + ' ' + x.slice(i, i + 1500) + '\n'); } catch (e) { } } });
  pg.on('pageerror', e => R.errs.push(String(e).slice(0, 200)));
  R.mark = (name, state) => { const m = { name, t: Date.now() / 1e3, take: tag }; if (state !== undefined) m.state = state; R.marks.push(m); console.log('§TAKE_MARK ' + tag + ' ' + name + ' t=' + m.t.toFixed(3) + (state !== undefined ? ' ' + JSON.stringify(state).slice(0, 300) : '')); return m.t; };
  R.waitLine = async (re, from, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30e3)) { const l = R.slog.slice(from).find(x => re.test(x)); if (l) return l; await sleep(150); } return null; };
  R.key = (k) => R.keys.push({ t: Date.now() / 1e3, k, take: tag });
  R.cur = [VW / 2, VH / 2]; R.setX = x => { R.X = x; };
  // the REAL pointer (xdotool on the private screen): the cursor is on the recording, Chrome gets genuine X events (user activation for the file pickers)
  R.X = null; const xd = a => cp.spawnSync('xdotool', a, { env: R.X.env });
  R.glide = async (x, y, ms) => { const [x0, y0] = R.cur, n = Math.max(4, Math.round((ms || 700) / 45)); for (let i = 1; i <= n; i++) { const u = i / n, e = u * u * (3 - 2 * u); xd(['mousemove', String(Math.round(x0 + (x - x0) * e)), String(Math.round(y0 + (y - y0) * e))]); await sleep(30); } R.cur = [x, y]; };
  // a keyboard shortcut by the REAL keyboard (xdotool): activation comes from the key itself, so a busy page cannot make the picker's 5-second gesture window expire (measured: clicks on a loaded scene arrived with no activation)
  R.chord = async (key) => { R.key('k'); xd(['keydown', 'ctrl']); await sleep(120); R.key('r'); xd(['key', key]); await sleep(120); xd(['keyup', 'ctrl']); await sleep(200); };
  R.press = async () => { xd(['mousedown', '1']); await sleep(90); xd(['mouseup', '1']); await sleep(200); };
  R.clickEl = async (sel, ms) => { const c = await pg.evaluate(s => { const e = document.querySelector(s); if (!e) return null; try { e.scrollIntoView({ block: 'center', inline: 'center' }); } catch (x) { } const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, sel); if (!c) throw new Error('no element ' + sel); await R.glide(c[0], c[1], ms || 800); await sleep(250); await R.press(); };
  R.termRun = async (shown, cmd, opt) => { opt = opt || {}; const rec = { shown, t_type: Date.now() / 1e3, lines: [] };
    for (const ch of shown) { R.key('k'); await sleep(1e3 / (opt.cps || 16)); }
    await sleep(250); R.key('r'); rec.t_ret = Date.now() / 1e3; await sleep(200);
    const ch = cp.spawn('bash', ['-c', cmd], { cwd: opt.cwd, env: Object.assign({}, process.env, opt.env || {}), detached: true });
    const onData = d => String(d).split('\n').filter(x => x.length).forEach(x => { const t = x.split(process.env.HOME).join('~'); rec.lines.push({ t: Date.now() / 1e3, text: t }); console.log('§TERM_OUT ' + t.slice(0, 300)); });
    ch.stdout.on('data', onData); ch.stderr.on('data', onData); rec.pid = ch.pid; R.term.push(rec); console.log('§TERM_CMD ' + shown);
    const t0 = Date.now(); while (Date.now() - t0 < (opt.waitMs || 30e3) && !rec.lines.some(l => opt.until.test(l.text))) await sleep(150); rec.t_end = Date.now() / 1e3; return { rec, child: ch }; };
  R.save = (extra) => { fs.writeFileSync(path.join(out, 'take_' + tag + '.json'), JSON.stringify(Object.assign({ marks: R.marks, keys: R.keys, term: R.term, viewport: [VW, VH] }, extra || {}))); console.log('§TAKE ' + tag + ' marks=' + R.marks.length + ' keys=' + R.keys.length); };
  return R;
}
// the REAL GTK file chooser (Chrome's own dialog on the private screen), driven by xdotool: Ctrl+L, the path typed key by key (each stamped for the key sound), Enter
async function chooserPick(R, X, dirAndName, opt) {
  opt = opt || {}; const run = (a) => cp.spawnSync('xdotool', a, { env: X.env, encoding: 'utf8' });
  let wid = ''; for (let i = 0; i < 100 && !wid; i++) { await sleep(200); wid = (run(['search', '--onlyvisible', '--name', opt.title || '^(Open|Save|Select|Choose|Warning)']).stdout || '').trim().split('\n').pop(); }
  if (!wid) { console.log('§CHOOSER_MISSING no dialog window within 20 s'); return false; }
  const g = {}; (run(['getwindowgeometry', '--shell', wid]).stdout || '').split('\n').forEach(l => { const m = /^(\w+)=(\d+)/.exec(l); if (m) g[m[1]] = +m[2]; });
  R.mark((opt.label || 'chooser') + '_open', { wid, geom: g }); await sleep(opt.dwell || 2500);
  run(['windowfocus', wid]); await sleep(300);
  if (!opt.save) { R.key('k'); run(['key', '--clearmodifiers', 'ctrl+l']); await sleep(500); }
  for (const ch of dirAndName) { R.key('k'); run(['type', '--clearmodifiers', '--delay', '0', ch]); await sleep(1e3 / (opt.cps || 11)); }
  await sleep(900); R.mark((opt.label || 'chooser') + '_typed', { path: dirAndName });
  // the dialog's own Open / Save button, reached by the real pointer (a Return key is eaten by the location bar's completion popup: measured)
  const bx = g.X + g.WIDTH - 50, by = g.Y + g.HEIGHT - 46; await R.glide(bx, by, 900); await sleep(400); R.key('r'); await R.press(); R.mark((opt.label || 'chooser') + '_accepted'); await sleep(2000);
  if ((run(['search', '--onlyvisible', '--name', opt.title || '^(Open|Save|Select|Choose|Warning)']).stdout || '').trim()) { console.log('§CHOOSER_STILL_OPEN after the button click: clicking again'); await R.press(); await sleep(800); }
  return true;
}
module.exports = { serve, startX, startRec, launch, rig, chooserPick, sleep, VW, VH, DISP };
