// ⚠ DO NOT REMOVE — film "Two Clicks Up" (prompts/FILM_STAIRS.md): the picture-by-picture take kit. Real page, real mouse and keys, SOFTWARE drawing (no graphics card, no window on the owner's screen).
// The film's clock is the picture count (24 a second), not the wall clock: every picture, mouse place, press and key is stamped on it, so the hand strip, the pointer and the key sounds are read from the take's own record.
// Page opening and the field / canvas helpers are scripts/film_author_on_the_fly/take_common.js, unchanged. The product tree (OO) is only served, never written. READ the take's log after every run.
'use strict';
process.env.GL = 'sw';
const fs = require('fs'), path = require('path'), C = require('../film_author_on_the_fly/take_common.js');
const VW = 1280, VH = 560, DSF = 1.5, FPS = 24, ease = u => u * u * (3 - 2 * u);
async function start(OO, OUT, tag) {
  const S = await C.serve(OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({}), R = await C.rig(br, base, OUT, tag), pg = R.pg, K = C.kit(R);
  await pg.setViewport({ width: VW, height: VH, deviceScaleFactor: DSF });
  await C.openResident(R, base, 'Duplex', Date.now()); await pg.waitForFunction(() => !!window.__dwGeoBuf && window.Bonsai.group().children.length > 100, { timeout: 120000 }); await C.sleep(3000);
  R.mouse.length = 0; R.keys.length = 0; let n = 0, on = false, at = [VW / 2, VH / 2]; const T = { pg, R, K, C, S, clicks: [], hi: 1 }, vt = () => n / FPS, two = () => pg.evaluate(() => { if (window.A && window.A.requestRender) window.A.requestRender(); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); });
  const rawMove = async (x, y) => { at = [x, y]; if (on) R.mouse.push([vt(), x, y, 'm']); const k = R.mouse.length; await pg.mouse.move(x, y); if (R.mouse.length > k) R.mouse.length = k; };   // the shared rig stamps its own wall clock: dropped
  T.vt = vt; T.on = async () => { on = true; await T.put(); }; T.off = () => { on = false; };
  // QUICK=1: a rehearsal, only the held pictures are taken
  T.put = async force => { if (!on) return; if (process.env.QUICK && !force) { n++; return; } await two(); const file = tag + '_' + String(R.frames.length).padStart(5, '0') + '.jpg'; await pg.screenshot({ path: path.join(OUT, 'frames', file), type: 'jpeg', quality: 93 }); R.frames.push({ file, ts: vt() }); n++; };
  T.still = async s => { if (!on) return C.sleep(300); await C.sleep(250); await T.put(true); n += Math.max(0, Math.round(s * FPS)); };   // nothing moves: one picture, held
  T.mark = (name, state) => { if (!on) return; const m = { name, t: vt(), take: tag }; if (state !== undefined) m.state = state; R.marks.push(m); console.log('§TAKE_MARK ' + tag + ' ' + name + ' film_t=' + vt().toFixed(3) + (state !== undefined ? ' ' + JSON.stringify(state).slice(0, 600) : '')); };
  // a spoken line starts here: its length is read from the voice made before the take, so the picture waits for the words and no key falls on them
  const cues = JSON.parse(fs.readFileSync(path.join(process.env.WORK, 'cues.json'))).beats, VI = JSON.parse(fs.readFileSync(path.join(process.env.WORK, 'voice', 'voice_index.json'))); let busy = 0;
  T.say = (id, i, gap) => { const u = VI[cues.findIndex(b => b.id === id)].turns[i]; if (on && vt() < busy + (gap == null ? .3 : gap)) n += Math.round((busy + (gap == null ? .3 : gap) - vt()) * FPS); T.mark('say_' + id + '_' + i); busy = vt() + u.end - u.start; };
  T.rest = async extra => { await T.still(busy + (extra == null ? .35 : extra) - vt()); };
  T.glide = async (x, y, s, live) => { const [x0, y0] = at, N = on ? Math.max(3, Math.round((s || .6) * FPS)) : 6; for (let i = 1; i <= N; i++) { const e = ease(i / N); await rawMove(x0 + (x - x0) * e, y0 + (y - y0) * e); if (on) { if (live) await T.put(); else n++; } } if (on && !live) await T.put(); };
  const btn = async (k, fn) => { if (on) R.mouse.push([vt(), at[0], at[1], k]); const q = R.mouse.length; await fn(); R.mouse.length = Math.min(q, R.mouse.length); };
  T.press = async () => { if (on) T.clicks.push(vt()); await btn('d', () => pg.mouse.down()); await T.put(); await C.sleep(40); await btn('u', () => pg.mouse.up()); await C.sleep(120); await T.put(); };
  T.over = sel => pg.evaluate(s => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(), p = [r.x + r.width / 2, r.y + r.height / 2], h = document.elementFromPoint(p[0], p[1]); return { p, hit: h === e || e.contains(h) }; }, sel);
  T.click = async (sel, s) => { const o = await T.over(sel); if (!o || !o.hit) throw new Error('the click on ' + sel + ' would miss it: ' + JSON.stringify(o)); await T.glide(o.p[0], o.p[1], s); await T.press(); };
  T.ground = async (x, y, z, s, live) => { const p = await K.px(x, y, z), h = await pg.evaluate(p => { const e = document.elementFromPoint(p[0], p[1]); return e === window.A.renderer.domElement ? '' : e ? e.tagName + '#' + e.id : 'off the screen'; }, p); if (h) throw new Error('the click at ' + [x, y, z] + ' would land on ' + h); await T.glide(p[0], p[1], s, live); };
  const stamp = (k, c) => { if (on) R.keys.push({ t: vt(), k, c, take: tag }); };
  T.type = async (text, gap) => { for (const ch of text) { stamp('k', ch); await pg.keyboard.type(ch); await T.put(); if (on) n += (gap == null ? 2 : gap); else await C.sleep(30); } };
  T.key = async (key, cap, gap) => { stamp(key === 'Enter' ? 'r' : 'k', cap || key); await pg.keyboard.press(key); await C.sleep(60); await T.put(); if (on) n += (gap == null ? 5 : gap); };
  T.ctrl = async k => { stamp('k', 'Ctrl'); await pg.keyboard.down('Control'); if (on) n += 5; stamp('r', k.toUpperCase()); await pg.keyboard.press(k); await pg.keyboard.up('Control'); await T.put(); };
  T.line = async (re, m, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 60000)) { const l = R.slog.slice(m).find(x => re.test(x)); if (l) return l; await C.sleep(100); } return null; };   // a wait of the page is not filmed
  T.cam = async (p1, t1, s) => { const c = await K.camNow(), sph = (p, t) => { const d = [p[0] - t[0], p[1] - t[1], p[2] - t[2]], r = Math.hypot(...d); return [r, Math.atan2(d[1], d[0]), Math.asin(d[2] / r)]; }, a = sph(c.pos, c.tgt), b = sph(p1, t1); let da = b[1] - a[1]; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; const N = on && s ? Math.round(s * FPS) : 1;
    for (let i = 1; i <= N; i++) { const e = ease(i / N), t = c.tgt.map((v, k) => v + (t1[k] - v) * e), r = a[0] * Math.pow(b[0] / a[0], e), az = a[1] + da * e, el = a[2] + (b[2] - a[2]) * e; await pg.evaluate((q, w) => window.__dc.look(q, w), [t[0] + r * Math.cos(el) * Math.cos(az), t[1] + r * Math.cos(el) * Math.sin(az), t[2] + r * Math.sin(el)], t); if (on) await T.put(); } await C.sleep(200); await T.put(); };
  T.settle = m => R.settle(m, 40000);
  T.save = extra => { fs.writeFileSync(path.join(OUT, 'take_' + tag + '.json'), JSON.stringify(Object.assign({ frames: R.frames, marks: R.marks, keys: R.keys, mouse: R.mouse, clicks: T.clicks, viewport: [VW, VH], dsf: DSF }, extra || {}))); fs.writeFileSync(path.join(OUT, 'page.log'), R.logs.join('\n')); console.log('§TAKE ' + tag + ' pictures=' + R.frames.length + ' film_s=' + vt().toFixed(1) + ' marks=' + R.marks.length + ' keys=' + R.keys.length + ' clicks=' + T.clicks.length + ' outside_requests=' + R.outside.length); };
  T.close = async () => { await Promise.race([br.close(), C.sleep(8000)]); };
  return T;
}
module.exports = { start, VW, VH, DSF, FPS };
