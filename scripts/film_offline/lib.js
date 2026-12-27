// ⚠ DO NOT REMOVE — film "Working with the network off" (prompts/FILM_GUIDE_SCRIPTS.md §5): the take kit, copied from scripts/film_till_kitchen. The REAL, LIVE Viewer and ERP, headless Chromium behind proxy.js (the switch), on the graphics card,
// inside Xvfb with the DBus session unset; recorded as one CDP screencast; every key, mouse move and press stamped on the same clock. Read the take log after every run.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const OOTB = os.homedir() + '/bim-ootb';
const { chromium } = require(OOTB + '/tests/node_modules/playwright');
const { proxy } = require('./proxy');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const VW = 1440, VH = 840, ROOT = 'https://red1oon.github.io/bim-ootb/', ERP = ROOT + 'erp/';
async function rig(out, tag) {
  fs.mkdirSync(path.join(out, 'frames'), { recursive: true });
  const P = await proxy();
  const br = await chromium.launch({ proxy: { server: P.url }, args: ['--no-sandbox', '--ignore-gpu-blocklist', '--use-angle=gl-egl', '--hide-scrollbars'], env: Object.assign({}, process.env, { __EGL_VENDOR_LIBRARY_FILENAMES: '/usr/share/glvnd/egl_vendor.d/10_nvidia.json' }) });
  const ctx = await br.newContext({ viewport: { width: VW, height: VH }, acceptDownloads: true }); const pg = await ctx.newPage();
  const R = { P, br, ctx, pg, out, slog: [], errs: [], failed: [], frames: [], marks: [], keys: [], mouse: [], hand: [], n: 0, cur: [800, 600] };
  { const M = pg.mouse, mv = M.move.bind(M), dn = M.down.bind(M), up = M.up.bind(M); let at = [800, 600]; const log = k => R.mouse.push([Date.now() / 1000, Math.round(at[0] * 10) / 10, Math.round(at[1] * 10) / 10, k]);
    M.move = (x, y, o) => { at = [x, y]; log('m'); return mv(x, y, o); }; M.down = o => { log('d'); return dn(o); }; M.up = o => { log('u'); return up(o); }; }
  pg.on('console', m => { const x = m.text(); if (/^§/.test(x)) R.slog.push(x); });
  pg.on('pageerror', e => R.errs.push(String(e).slice(0, 200)));
  pg.on('requestfailed', r => R.failed.push(r.url().slice(0, 120)));
  pg.on('dialog', d => d.accept());
  R.startRec = async () => {
    const cdp = await ctx.newCDPSession(pg); R.cdp = cdp;
    cdp.on('Page.screencastFrame', async f => { const file = tag + '_' + String(R.n++).padStart(5, '0') + '.jpg'; fs.writeFileSync(path.join(out, 'frames', file), Buffer.from(f.data, 'base64')); R.frames.push({ file, ts: f.metadata.timestamp });
      try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) { } });
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: VW, maxHeight: VH, everyNthFrame: 1 });
    const now = Date.now() / 1000; await sleep(600); console.log('§TAKE_CLOCK ' + tag + ' node=' + now.toFixed(3) + ' firstFrameTs=' + (R.frames[0] ? R.frames[0].ts.toFixed(3) : 'none'));
  };
  R.stopRec = async () => { if (R.cdp) await R.cdp.send('Page.stopScreencast').catch(() => { }); };
  R.mark = async name => { const m = { name, t: Date.now() / 1000 }; R.marks.push(m); console.log('§TAKE_MARK ' + name + ' t=' + m.t.toFixed(3)); };
  R.hold = async ms => { const t = Date.now(); while (Date.now() - t < ms) { await pg.evaluate(() => new Promise(r => { if (window.APP && window.APP.requestRender) window.APP.requestRender(); requestAnimationFrame(() => r()); setTimeout(r, 100); })).catch(() => { }); await sleep(40); } };
  const H = (kind, label) => R.hand.push({ t: Date.now() / 1000, kind, label });   // exactly what the hand did, when it did it: the film's top strip draws from this list only
  R.glide = async (x, y, ms) => { const [x0, y0] = R.cur, n = Math.max(4, Math.round((ms || 450) / 40)); for (let i = 1; i <= n; i++) { const u = i / n, e = u * u * (3 - 2 * u); await pg.mouse.move(x0 + (x - x0) * e, y0 + (y - y0) * e); await sleep(30); } R.cur = [x, y]; };
  R.box = async sel => { const l = pg.locator(sel + ' >> visible=true').first(); await l.waitFor({ timeout: 30000 }); await l.scrollIntoViewIfNeeded(); await R.hold(120); const b = await l.boundingBox(); return [b.x, b.y, b.width, b.height]; };
  // one visible click: the pointer glides there and presses (real, trusted events)
  R.click = async (sel, label, ms) => { const [x, y, w, h] = await R.box(sel); await R.glide(x + Math.min(w / 2, 90), y + h / 2, ms); await R.hold(100); H('click', label || 'click'); await pg.mouse.down(); await sleep(50); await pg.mouse.up(); await R.hold(200); };
  // a click into a field and the line typed one key at a time (each key stamped for its sound)
  R.type = async (sel, text, label) => { await R.click(sel, 'click'); await pg.keyboard.press('Control+a'); let t = ''; for (const ch of text) { t += ch; R.keys.push({ t: Date.now() / 1000, k: 'k', take: tag }); await pg.keyboard.type(ch); H('type', t); await sleep(55); } await R.hold(100); };
  // the address opened in the same tab (a till and a kitchen in ONE browser): the strip says so, no key is claimed
  R.open = async (url, label) => { H('open', label); return pg.goto(url, { waitUntil: 'load', timeout: 180000 }).then(r => 'status=' + (r ? r.status() : '?') + ' fromSW=' + (r ? r.fromServiceWorker() : '?')).catch(e => e.message.split('\n')[0]); };
  R.key = async (k, label) => { R.keys.push({ t: Date.now() / 1000, k: 'k', take: tag }); H('key', label || k); await pg.keyboard.press(k); await R.hold(200); };
  // the switch: the proxy (which only this browser uses) closes, the browser is told it is offline, and its ordinary page cache is emptied so nothing is served from it
  R.netOff = async () => { const c = await ctx.newCDPSession(pg); await c.send('Network.clearBrowserCache'); P.off(); await ctx.setOffline(true); H('switch', 'network OFF'); };
  R.tab = async () => { R.keys.push({ t: Date.now() / 1000, k: 'r', take: tag }); await pg.keyboard.press('Tab'); await R.hold(200); };
  // a drop-down: the pointer goes to it and the choice is made (a headless page draws no open list, so the strip names what was chosen)
  R.pick = async (sel, re) => { const [x, y, w, h] = await R.box(sel); await R.glide(x + Math.min(w / 2, 90), y + h / 2); const opts = await pg.locator(sel + ' >> visible=true').first().evaluate(e => [...e.options].map(o => [o.value, o.text]));
    const o = opts.find(o => re.test(o[1])); if (!o) throw new Error('pick ' + sel + ' ' + re + ' not in ' + JSON.stringify(opts.slice(0, 8))); H('pick', o[1]); await pg.locator(sel + ' >> visible=true').first().selectOption(o[0]); await R.hold(500); return o[1]; };
  R.save = extra => { fs.writeFileSync(path.join(out, 'take_main.json'), JSON.stringify(Object.assign({ frames: R.frames, marks: R.marks, keys: R.keys, mouse: R.mouse, hand: R.hand, viewport: [VW, VH] }, extra || {})));
    console.log('§TAKE frames=' + R.frames.length + ' span_s=' + (R.frames.length ? (R.frames[R.frames.length - 1].ts - R.frames[0].ts).toFixed(1) : 0) + ' marks=' + R.marks.length + ' keys=' + R.keys.length + ' hand=' + R.hand.length); };
  return R;
}
module.exports = { rig, sleep, VW, VH, ROOT, ERP, OOTB };
