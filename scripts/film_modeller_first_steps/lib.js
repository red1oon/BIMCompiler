// ⚠ DO NOT REMOVE — film "Modeller, first steps" (prompts/FILM_GUIDE_SCRIPTS.md §1): the take kit. The REAL, LIVE Modeller (red1oon.github.io/bim-ootb), headless Chrome on the
// graphics card inside Xvfb with the DBus session unset; recorded as one CDP screencast; every key, mouse move and press stamped on the same clock. The rig is copied from
// scripts/film_author_on_the_fly/take_common.js; the pick helper (clickPointFor) from bim-ootb modeller/tests/e2e_harness.js. Read the take log after every run.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), http = require('http');
const puppeteer = require(path.join(process.env.HOME, 'bim-compiler', 'node_modules', 'puppeteer'));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.db': 'application/octet-stream', '.data': 'application/octet-stream' };
const VW = 1600, VH = 700;   // the page as it is shown: 1.2x in the cut (1920x840), so the UI is legible on a phone
const LIVE = 'https://red1oon.github.io/bim-ootb';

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
  const R = { pg, out, tag, slog: [], logs: [], errs: [], outside: [], failed: [], frames: [], marks: [], keys: [], mouse: [], n: 0, lastTs: 0 };
  // this film: every place of the mouse and every press, on the same clock (a headless page draws no pointer; the cut draws it from these)
  { const M = pg.mouse, mv = M.move.bind(M), dn = M.down.bind(M), up = M.up.bind(M); let at = [VW / 2, VH / 2]; const log = k => R.mouse.push([Date.now() / 1000, Math.round(at[0] * 10) / 10, Math.round(at[1] * 10) / 10, k]); M.move = (x, y, o) => { at = [x, y]; log('m'); return mv(x, y, o); }; M.down = o => { log('d'); return dn(o); }; M.up = o => { log('u'); return up(o); }; }
  pg.on('console', m => { const x = m.text(); R.logs.push(x); if (/^§/.test(x)) R.slog.push(x); });
  pg.on('pageerror', e => R.errs.push(String(e).slice(0, 200)));
  pg.on('request', r => { const u = r.url(); if (!u.startsWith(base) && !/^(data|blob|chrome-extension):/.test(u)) R.outside.push(u.slice(0, 160)); });
  pg.on('requestfailed', r => R.failed.push(r.url().replace(base, '').split('?')[0] + ' ' + ((r.failure() || {}).errorText || '')));
  R.startRec = async () => {
    const cdp = await R.pg.target().createCDPSession(); R.cdp = cdp;
    cdp.on('Page.screencastFrame', async f => { const ts = f.metadata.timestamp, file = tag + '_' + String(R.n++).padStart(5, '0') + '.jpg';
      fs.writeFileSync(path.join(out, 'frames', file), Buffer.from(f.data, 'base64')); R.frames.push({ file, ts }); R.lastTs = ts;
      try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) { } });
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: VW, maxHeight: VH, everyNthFrame: 1 });
    const now = Date.now() / 1000; await sleep(600); console.log('§TAKE_CLOCK ' + tag + ' node=' + now.toFixed(3) + ' firstFrameTs=' + (R.frames[0] ? R.frames[0].ts.toFixed(3) : 'none'));
  };
  R.stopRec = async () => { if (R.cdp) await R.cdp.send('Page.stopScreencast').catch(() => { }); };
  R.mark = async (name, state) => { const m = { name, t: Date.now() / 1000, take: tag }; if (state !== undefined) m.state = state; R.marks.push(m); console.log('§TAKE_MARK ' + tag + ' ' + name + ' t=' + m.t.toFixed(3) + (state !== undefined ? ' ' + JSON.stringify(state).slice(0, 400) : '')); };
  // keep frames coming on a still page (the Modeller renders on demand)
  R.hold = async ms => { const t = Date.now(); while (Date.now() - t < ms) { await R.pg.evaluate(() => { if (window.A && window.A.requestRender) window.A.requestRender(); return new Promise(r => { requestAnimationFrame(() => r()); setTimeout(r, 100); }); }).catch(() => { }); await sleep(40); } };
  R.waitLine = async (re, mark, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 30000)) { const l = R.slog.slice(mark).find(x => re.test(x)); if (l) return l; await R.hold(120); } return null; };
  R.settle = async (mark, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 90000)) { if (R.slog.slice(mark).some(l => /^§BONSAI chain ops=/.test(l)) && await R.pg.evaluate(() => !!(window.Bonsai && window.Bonsai._pending && window.Bonsai._pending.size === 0))) return true; await R.hold(120); } return false; };
  // a real typed line: one key at a time, each stamped (key sound 'k'); Enter = 'r'
  R.type = async (text, cps) => { for (const ch of String(text)) { R.keys.push({ t: Date.now() / 1000, k: 'k', take: tag }); await R.pg.keyboard.type(ch); await R.hold(1000 / (cps || 14)); } };
  R.enter = async () => { R.keys.push({ t: Date.now() / 1000, k: 'r', take: tag }); await R.pg.keyboard.press('Enter'); };
  R.chord = async (k) => { R.keys.push({ t: Date.now() / 1000, k: 'k', take: tag }); await R.pg.keyboard.down('Control'); await sleep(60); R.keys.push({ t: Date.now() / 1000, k: 'r', take: tag }); await R.pg.keyboard.press(k); await R.pg.keyboard.up('Control'); };
  // the cursor glides (eased) to a screen point, so the hover / snap marker is seen; pointermove events are real
  R.cur = [VW / 2, VH / 2];
  R.glide = async (x, y, ms) => { const [x0, y0] = R.cur, n = Math.max(4, Math.round((ms || 700) / 40)); for (let i = 1; i <= n; i++) { const u = i / n, e = u * u * (3 - 2 * u); await R.pg.mouse.move(x0 + (x - x0) * e, y0 + (y - y0) * e); await R.hold(30); } R.cur = [x, y]; };
  R.press = async () => { await R.pg.mouse.down(); await sleep(40); await R.pg.mouse.up(); await R.hold(200); };
  R.save = (extra) => { fs.writeFileSync(path.join(out, 'take_' + tag + '.json'), JSON.stringify(Object.assign({ frames: R.frames, marks: R.marks, keys: R.keys, mouse: R.mouse, viewport: [VW, VH] }, extra || {})));
    console.log('§TAKE ' + tag + ' frames=' + R.frames.length + ' span_s=' + (R.frames.length ? (R.frames[R.frames.length - 1].ts - R.frames[0].ts).toFixed(1) : 0) + ' marks=' + R.marks.length + ' keys=' + R.keys.length); };
  return R;
}


// the app's pick oracle, on the page (e2e_harness.js __e2e.proj / centre / clickPointFor, unchanged)
async function helpers(pg) { await pg.evaluate(() => { window.__e2e = {
          proj(x, y, z) { const v = new window.THREE.Vector3(x, y, z).project(window.A.camera); const cv = window.A.renderer.domElement, r = cv.getBoundingClientRect(); return [(v.x * 0.5 + 0.5) * r.width + r.left, (-v.y * 0.5 + 0.5) * r.height + r.top, v.z]; },
          centre(fid) { const g = window.Bonsai.group(); const m = g.children.find(o => o.isMesh && o.userData.featureId === fid); if (!m) return null; const b = new window.THREE.Box3().setFromObject(m); const c = new window.THREE.Vector3(); b.getCenter(c); return [c.x, c.y, c.z]; },
          clickPointFor(fid, ok) {
            const g = window.Bonsai.group(); const m = g.children.find(o => o.isMesh && o.userData.featureId === fid); if (!m) return null;
            const cam = window.A.camera, rc = new window.THREE.Raycaster();
            const meshes = g.children.filter(o => o.isMesh);
            const cv = window.A.renderer.domElement, r = cv.getBoundingClientRect();
            m.updateMatrixWorld();
            const pos = m.geometry.attributes.position, idx = m.geometry.index;
            const triN = idx ? idx.count / 3 : pos.count / 3;
            const samples = Math.min(triN, 60), p = new window.THREE.Vector3();
            for (let s = 0; s < samples; s++) {
              const ti = Math.floor(s * triN / samples);
              const a = idx ? idx.getX(ti * 3) : ti * 3, b = idx ? idx.getX(ti * 3 + 1) : ti * 3 + 1, c = idx ? idx.getX(ti * 3 + 2) : ti * 3 + 2;
              p.set((pos.getX(a) + pos.getX(b) + pos.getX(c)) / 3, (pos.getY(a) + pos.getY(b) + pos.getY(c)) / 3, (pos.getZ(a) + pos.getZ(b) + pos.getZ(c)) / 3).applyMatrix4(m.matrixWorld);
              const sp = this.proj(p.x, p.y, p.z);
              if (sp[0] < r.left + 8 || sp[0] > r.right - 8 || sp[1] < r.top + 8 || sp[1] > r.bottom - 8 || sp[2] > 1) continue;
              rc.setFromCamera(new window.THREE.Vector2(((sp[0] - r.left) / r.width) * 2 - 1, -(((sp[1] - r.top) / r.height) * 2 - 1)), cam);
              const hits = rc.intersectObjects(meshes, false);
              if (hits.length && hits[0].object === m && (!ok || ok([sp[0], sp[1]]))) return [sp[0], sp[1]];
            }
            return null;
          }
  }; }); }
module.exports = { launch, rig, sleep, VW, VH, LIVE, helpers };
