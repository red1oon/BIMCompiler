// ⚠ DO NOT REMOVE — FILM FACTORY (prompts/FILM_FACTORY.md §2, §3): plays ONE lesson file on the real Modeller. Read the log after every run; the exit code is not evidence.
//   node run.js <lesson.json> rehearse <work>   every step done and judged, no pictures (the course's test)
//   node run.js <lesson.json> take <work>       the same steps, shot picture by picture; the voice made before it sets the holds
//   node run.js <lesson.json> stills <work>     the same steps, one picture at the end of each: for the page of a lesson that has no film
// An app is a row of apps.json (its page, names, picture size); a lesson says "app": "erp", else it is the Modeller's. What only the ERP needs stands in erp.js. "before" and "from" = steps done before the lesson starts, judged but not shown.
// Real page (OO = a bim-ootb tree, only served), real mouse and keys, software drawing: no graphics card, no window. The film's clock is the picture count (24 a second): every key, click, spoken line and
// close-up is stamped on it in take.json, and the cut is drawn from that file alone. A step: its words are said first (or while the view turns), then the hand moves; so no word falls on a key.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), puppeteer = require(path.join(process.env.HOME, 'bim-compiler/node_modules/puppeteer'));
const [, , LF, MODE, WORK] = process.argv, L = JSON.parse(fs.readFileSync(LF)), APP = JSON.parse(fs.readFileSync(path.join(__dirname, 'apps.json')))[L.app || 'modeller'], NM = JSON.parse(fs.readFileSync(path.join(__dirname, APP.names))), OO = process.env.OO, STILLS = MODE === 'stills', TAKE = MODE === 'take' || STILLS, OUT = path.join(WORK, MODE);
const [VW, VH] = APP.view, DSF = TAKE ? APP.dsf : 1, FPS = 24, BUDGET = 150, sleep = ms => new Promise(r => setTimeout(r, ms)), ease = u => u * u * (3 - 2 * u), J = JSON.stringify;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' };
const VOICE = TAKE && !STILLS ? JSON.parse(fs.readFileSync(path.join(WORK, 'voice', 'index.json'))) : {}, durOf = s => TAKE && !STILLS ? VOICE[s].dur : s.split(' ').length / 2.6;
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(path.join(OUT, 'frames'), { recursive: true });
const R = { lesson: path.basename(LF), frames: [], events: [], mouse: [], say: [], near: [], steps: [], facts: {}, fps: FPS, view: [VW, VH], dsf: DSF }, log = []; let n = 0, moving = 0, at = [VW * .55, VH * .62], busy = 0, pass = 0, fail = 0, off = 0, pg, D = null;
const vt = () => n / FPS, tell = s => console.log(s), judge = (i, ok, x) => { ok ? pass++ : fail++; tell('§LESSON_STEP ' + i + '=' + (ok ? 'PASS' : 'FAIL') + ' ' + String(x).slice(0, 500)); return ok; };

// ── pictures and time ──
const drawn = () => pg.evaluate(() => { if (window.A && A.requestRender) A.requestRender(); return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); });
async function shot(live, last) { if (off || (STILLS && !last)) return; if (!TAKE) { if (live) n++; return; } await drawn(); const file = String(R.frames.length).padStart(4, '0') + '.jpg'; await pg.screenshot({ path: path.join(OUT, 'frames', file), type: 'jpeg', quality: 93 }); R.frames.push({ file, t: vt() }); if (live) { moving++; if (moving > BUDGET) throw new Error('over the picture budget: ' + moving); } }
const hold = async s => { await shot(); n += Math.max(0, Math.round(s * FPS)); };
const live = 2;   // a moving picture stands for two of the film's: 12 a second, doubled
const until = async (f, ms) => { const t0 = Date.now(); while (Date.now() - t0 < (ms || 20000)) { const v = await f(); if (v) return v; await sleep(80); } return null; };
const quiet = async () => { if (D) return D.settle(); await pg.evaluate(() => window.Bonsai && Bonsai._pending).catch(() => {}); await until(() => pg.evaluate(() => !window.__flyLive), 8000); await sleep(TAKE ? 350 : 150); };

// ── the hand ──
async function glide(x, y, s) { const [x0, y0] = at, N = Math.max(3, Math.round((s || .6) * FPS)); for (let i = 1; i <= N; i++) { const e = ease(i / N); at = [x0 + (x - x0) * e, y0 + (y - y0) * e]; R.mouse.push([vt(), at[0], at[1]]); n++; if (i === N || i % 6 === 0) await pg.mouse.move(at[0], at[1]); } await sleep(60); await shot(); }
const down = async () => { R.events.push({ t: vt(), k: 'down', at: at.slice() }); await pg.mouse.down(); await sleep(60); }, up = async k => { await pg.mouse.up(); R.events.push({ t: vt(), k: k || 'up', at: at.slice() }); };
async function press(sel, name) {
  const o = await pg.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const h = e.closest('#bar') && e.classList.contains('folded') ? e.dataset.group : null; let r = e.getBoundingClientRect(), p, q; const aim = () => { p = [r.x + r.width / 2, r.y + r.height / 2]; q = document.elementFromPoint(p[0], p[1]); return q === e || e.contains(q); }; let hit = aim(); const L = e.getClientRects(); if (!hit && L.length > 1) { r = [...L].sort((a, b) => b.width - a.width)[0]; hit = aim(); } return { h, p, hit, off: e.disabled }; }, sel);   // a link broken over two lines: its middle is empty, so the hand goes to its longest line
  if (!o) throw new Error(name + ' is not on the page'); if (o.h) { await press('#bar [data-head="' + o.h + '"]', o.h); await sleep(450); await shot(); return press(sel, name); }
  if (!o.hit || o.off) throw new Error('a click on ' + name + ' would ' + (o.off ? 'do nothing: it is off' : 'miss it'));
  await glide(o.p[0], o.p[1], .7); await down(); await shot(); n += 3; await up(); await sleep(120);
}
const CAP = { Control: 'Ctrl', Enter: '↵', Escape: 'Esc', ArrowDown: '↓', ArrowUp: '↑', ArrowRight: '→', ArrowLeft: '←' };
async function key(combo) { const K = combo.split('+'); for (const k of K.slice(0, -1)) { R.events.push({ t: vt(), k: 'key', cap: CAP[k] || k }); await pg.keyboard.down(k); n += 5; } const z = K[K.length - 1]; R.events.push({ t: vt(), k: 'key', cap: CAP[z] || z.toUpperCase(), last: K.length > 1 || z === 'Enter' }); await pg.keyboard.press(z); for (const k of K.slice(0, -1).reverse()) await pg.keyboard.up(k); n += 6; }
/** {name} in a row's text = a fact read earlier in this run. */
const fact = t => String(t).replace(/\{(\w+)\}/g, (m, k) => { if (!(k in R.facts)) throw new Error('no fact ' + k); return R.facts[k]; });
async function type(text) { for (const c of text) { R.events.push({ t: vt(), k: 'key', cap: c, typed: true }); await pg.keyboard.type(c); await shot(); n += 3; } }

// ── the voice: a line starts here; the next thing waits for it. Off stage (the lessons this one stands on) nothing is said ──
const line = s => { if (off) return; const [who, text] = [s[0], s.slice(2).trim()]; if (vt() < busy) n += Math.round((busy - vt()) * FPS); R.say.push({ t: vt(), who, text, dur: durOf(s) }); busy = vt() + durOf(s) + .28; };
const said = async extra => { await shot(); if (vt() < busy) n += Math.round((busy + (extra || 0) - vt()) * FPS); };

// ── the model: a part by the number its row shows ──
const part = name => pg.evaluate(id => { const T = window.BOMTree, e = window.BOMTreeOutliner.parts().find(p => T.partName(p.name).id === id); if (!e) return null; const f = window.__arcFidByGuid[e.guid], g = Bonsai.group(), m = g.children.filter(o => o.isMesh && o.userData.featureId === f); if (!m.length) return null; const b = new THREE.Box3(); m.forEach(o => { o.updateMatrixWorld(true); b.expandByObject(o); }); return { fid: f, name: e.name, min: b.min.toArray(), max: b.max.toArray(), c: b.getCenter(new THREE.Vector3()).toArray() }; }, (L.parts || {})[name]);
const px = p => pg.evaluate(p => { const v = new THREE.Vector3(...p).project(A.camera), r = A.renderer.domElement.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * r.width, r.top + (1 - v.y) / 2 * r.height]; }, p);
const under = q => pg.evaluate(q => { const c = A.renderer.domElement, e = document.elementFromPoint(q[0], q[1]); if (e !== c) return 'page:' + (e && (e.id || e.tagName)); const r = c.getBoundingClientRect(), k = new THREE.Raycaster(); k.setFromCamera(new THREE.Vector2((q[0] - r.left) / r.width * 2 - 1, 1 - (q[1] - r.top) / r.height * 2), A.camera); const h = k.intersectObjects(Bonsai.group().children.filter(o => o.isMesh && o.visible && !o.userData.anchor), false).find(x => !(window.SectionPlane && SectionPlane.plane) || SectionPlane.kept(x.point)); return h ? h.object.userData.featureId : null; }, q);
/** How many wall faces a level line across the wall meets at p, across axis k (0 = x, 1 = y): 0 = the hole is there. */
const wallAt = (p, k) => pg.evaluate((p, k) => { const by = {}; window.BOMTreeOutliner.parts().forEach(e => { if (/^IfcWall/.test(e.cls)) by[window.__arcFidByGuid[e.guid]] = 1; }); Bonsai.oplog._geomOps().slice(0, Bonsai.oplog.cursor).forEach(q => { if (q.op_type === 'GEOM_WALL') by[q.id] = 1; }); const o = p.slice(), d = [0, 0, 0]; o[k] += .7; d[k] = -1; const r = new THREE.Raycaster(new THREE.Vector3(...o), new THREE.Vector3(...d), 0, 1.4), M = Bonsai.group().children.filter(m => m.isMesh && by[m.userData.featureId]), side = M.map(m => m.material); M.forEach(m => { m.material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }); }); const n = r.intersectObjects(M, false).length; M.forEach((m, i) => { m.material = side[i]; }); return n; }, p, k);
async function look(p1, t1, s) {
  const c = await pg.evaluate(() => ({ p: A.camera.position.toArray(), t: A.controls.target.toArray() })), sph = (p, t) => { const d = p.map((v, i) => v - t[i]), r = Math.hypot(...d); return [r, Math.atan2(d[1], d[0]), Math.asin(d[2] / r)]; }, a = sph(c.p, c.t), b = sph(p1, t1); let da = b[1] - a[1]; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
  const N = TAKE && s ? Math.round(s * FPS / live) : 1; for (let i = 1; i <= N; i++) { const e = ease(i / N), t = c.t.map((v, k) => v + (t1[k] - v) * e), r = a[0] * Math.pow(b[0] / a[0], e), az = a[1] + da * e, el = a[2] + (b[2] - a[2]) * e; await pg.evaluate((p, t) => { A.camera.up.set(0, 0, 1); A.camera.position.set(...p); A.controls.target.set(...t); A.controls.update(); }, [t[0] + r * Math.cos(el) * Math.cos(az), t[1] + r * Math.cos(el) * Math.sin(az), t[2] + r * Math.sin(el)], t); await shot(N > 1); n += N > 1 ? live : 0; }
}

/** The newest part placed here that still stands: its id, class and box. */
const newest = () => pg.evaluate(() => { const O = Bonsai.oplog, I = O._geomOps().slice(0, O.cursor).filter(o => o.op_type === 'GEOM_INSERT' && !window.__arcGuidByFid[o.id] && Bonsai.meshFor(o.id)); if (!I.length) return null; const o = I[I.length - 1], b = new THREE.Box3().setFromObject(Bonsai.meshFor(o.id)), P = typeof o.parameters === 'string' ? JSON.parse(o.parameters) : o.parameters; return { id: o.id, n: I.length, cls: P.ifc_class, c: b.getCenter(new THREE.Vector3()).toArray(), min: b.min.toArray(), max: b.max.toArray() }; });
// ── the verbs ──
const V = {
  async click(s) { await press(NM.buttons[s.on] || (() => { throw new Error('no such name: ' + s.on); })(), s.on); },
  async type(s) { if (s.in) await press(NM.places[s.in], s.in); await type(s.text); },
  /** Set a closed list by hand: a click on it, the arrow keys down to the name, Enter. */
  async list(s) {
    const q = NM.places[s.in], now = () => pg.evaluate(q => { const e = document.querySelector(q); return e.options[e.selectedIndex] ? e.options[e.selectedIndex].text : ''; }, q); await press(q, s.in); await sleep(250);
    const N = await pg.evaluate((q, t) => { const e = document.querySelector(q), i = [...e.options].findIndex(o => o.text.includes(t)); return i < 0 ? null : i - e.selectedIndex; }, q, s.row); if (N == null) throw new Error('no "' + s.row + '" in the list ' + s.in);
    for (let i = 0; i < Math.abs(N); i++) await key(N > 0 ? 'ArrowDown' : 'ArrowUp'); await key('Enter'); await sleep(200); const t = await now(); if (!t.includes(s.row)) throw new Error('the list ' + s.in + ' says "' + t + '" and not ' + s.row); R.facts.list = t;
  },
  async key(s) { await pg.evaluate(() => { if (document.activeElement) document.activeElement.blur(); }); for (let i = 0; i < (s.times || 1); i++) { await key(s.press); await sleep(80); n += 4; } },
  async look(s) { const p = s.at === 'the house' ? null : await part(s.at), t = p ? p.c : await pg.evaluate(() => new THREE.Box3().setFromObject(Bonsai.group()).getCenter(new THREE.Vector3()).toArray()), tt = s.aim ? t.map((v, i) => v + s.aim[i]) : t; await look(t.map((v, i) => v + s.from[i]), tt, s.move); },
  /** Take a part by its middle and pull it by so many metres, as the hand does. */
  async pull(s) {
    const p = await part(s.part); if (!p) throw new Error('no part ' + s.part); const a = await px(p.c), hit = await under(a); if (hit !== p.fid) throw new Error('the hand would take hold of ' + hit + ' and not of ' + s.part + ' #' + p.fid);
    R.was = Object.assign(R.was || {}, { [s.part]: p }); await glide(a[0], a[1], .8); await down(); await shot(); n += 4; const N = TAKE ? Math.round((s.move || 1.6) * FPS / live) : 8;
    for (let i = 1; i <= N; i++) { const e = ease(i / N), q = await px(p.c.map((v, k) => v + s.by[k] * e)); at = q; await pg.mouse.move(q[0], q[1]); R.mouse.push([vt(), q[0], q[1]]); await shot(true); if (TAKE) n += live; }
    await hold(.5); await up('let go');
  },
  /** Choose a row of a list by the words on it, as a person does: the wheel turns until it is in sight, then a click. */
  async choose(s) {
    const box = NM.places[s.in], find = () => pg.evaluate((b, t) => { const P = document.querySelector(b); if (!P) return null; const Q = [...P.querySelectorAll('.pal-row,[data-bnode],summary')].filter(x => x.title.includes(t) || x.textContent.includes(t)), e = Q.find(x => x.textContent.replace(/^[^\p{L}\p{N}]+/u, '').replace(/\s*open$/, '').trim() === t) || Q[0]; if (!e) return null; const r = e.getBoundingClientRect(), p = [r.x + Math.min(r.width / 2, 110), r.y + r.height / 2], q = document.elementFromPoint(p[0], p[1]), L = P.getBoundingClientRect(); return { p, own: e.textContent.replace(/^[^\p{L}\p{N}]+/u, '').replace(/\s*open$/, '').trim() === t, hit: q === e || e.contains(q), d: r.y + r.height / 2 - (L.y + L.height * .55), l: [L.x + L.width / 2, L.y + L.height * .6], text: e.textContent.trim().slice(0, 60) }; }, box, s.row);
    let o = await until(find, 20000); if (!o) throw new Error('no row "' + s.row + '" in ' + s.in); if (!o.hit) { await glide(o.l[0], o.l[1], .6); for (let i = 0; i < 40 && !o.hit; i++) { await pg.mouse.wheel({ deltaY: Math.sign(o.d) * Math.min(120, Math.abs(o.d)) }); await sleep(120); await shot(true); if (TAKE) n += 1; o = await find(); } }
    if (!o.hit) throw new Error('row "' + s.row + '" stays out of sight'); R.facts.row = o.text; const rest = async () => { let a = await find(), same = 0; for (let i = 0; i < 60; i++) { await sleep(150); const b = await find(); same = a && b && Math.abs(a.p[1] - b.p[1]) < 1 ? same + 1 : 0; if (same > 2) return b; a = b; } throw new Error('the list never came to rest'); };
    if (!o.own) { const z = await until(async () => { const z = await find(); return z && z.own ? z : null; }, 4000); if (z) { o = z; R.facts.row = z.text; } }   // only a longer name so far ("Level 1  (52)"): the list with the row itself may still be coming; pressed too early it took the wrong row, once in 7 (2027-01-01)
    let sure = false; for (let i = 0; i < 4 && !sure; i++) { o = await rest(); await glide(o.p[0], o.p[1], i ? .3 : .7); const z = await find(); sure = !!z && z.hit && Math.abs(z.p[1] - at[1]) < 3; }   // the row moved under the hand: follow it, as a person does
    if (!sure) throw new Error('row "' + s.row + '" would not stay under the hand'); await down(); await shot(); n += 3; await up(); await sleep(200);
  },
  /** A click on a point of the model; `takes`: what must be under the hand there. */
  async point(s) { const a = await px(s.at), f = await under(a); if (f == null || /^page/.test(f)) throw new Error('the click at ' + J(s.at) + ' would land on ' + f); R.under = f; R.last = await newest(); await glide(a[0], a[1], .9); await down(); await shot(); n += 3; await up(); await sleep(200); },
  async hold(s) { await hold(s.s || 1); }
};
// ── what must be true after a step, read from the model ──
const CHECK = {
  async moved(c) { const a = R.was[c.part], p = await until(async () => { const q = await part(c.part); return q && Math.hypot(...q.c.map((v, i) => v - a.c[i] - c.by[i])) < (c.within || .06) ? q : null; }, 15000) || await part(c.part), d = p.c.map((v, i) => +(v - a.c[i]).toFixed(3)); return [Math.hypot(...d.map((v, i) => v - c.by[i])) < (c.within || .06), c.part + ' moved by ' + J(d) + ' asked ' + J(c.by)]; },
  async back(c) { const a = R.was[c.part], p = await until(async () => { const q = await part(c.part); return q && Math.hypot(...q.c.map((v, i) => v - a.c[i])) < 1e-3 ? q : null; }, 15000); return [!!p, c.part + (p ? ' stands where it stood' : ' is not back')]; },
  /** The wall is open where the part is and closed where it was (or the other way round after an undo). */
  async hole(c) { const a = R.was[c.part].c, z = a.map((v, i) => v + c.by[i]), f = async p => wallAt(p, c.across), ok = await until(async () => { const o = await f(c.at === 'new' ? z : a), s = await f(c.at === 'new' ? a : z); return o === 0 && s > 0 ? [o, s] : null; }, 15000) || [await f(c.at === 'new' ? z : a), await f(c.at === 'new' ? a : z)]; return [ok[0] === 0 && ok[1] > 0, 'wall faces met where the hole must be=' + ok[0] + ', where it must be closed=' + ok[1]]; },
  async shows(c) { const s = NM.places[c.place] || NM.buttons[c.place], v = await until(() => pg.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).display !== 'none' ? e.textContent.trim().slice(0, 60) || 'shown' : null; }, s), 12000); return [!!v, c.place + ': ' + v]; },
  /** One more part stands near the point clicked, of the class named, and the wall is open behind it. */
  async placed(c) { const b = R.last, p = await until(async () => { const q = await newest(); return q && (!b || q.id !== b.id) ? q : null; }, 25000); if (!p) return [false, 'nothing was placed']; (R.placed = R.placed || []).push(p); const w = await until(async () => await wallAt(p.c, c.across) === 0 ? 'open' : null, 15000), d = Math.hypot(...[0, 1].map(i => p.c[i] - c.near[i])); const wide = Math.max(p.max[0] - p.min[0], p.max[1] - p.min[1]); const by = c.beside ? await wallAt(p.c.map((v, i) => v + c.beside[i]), c.across) : null;   // beside the hole the wall must be met, or an open hole says nothing
    return [p.cls === c.cls && d < .6 && w === 'open' && by !== 0 && Math.abs(wide - c.wide) < .25, 'wide=' + wide.toFixed(2) + ' ' + p.cls + ' #' + p.id + ' ' + d.toFixed(2) + ' m from the click, wall behind it ' + (w || 'closed') + (by == null ? '' : ', faces met beside it=' + by) + ' box=' + J([p.min, p.max].map(a => a.map(v => +v.toFixed(2))))]; },
  /** The wall just drawn runs between the two ends named, on its floor, of its thickness and height; the names say what each end touches. */
  async wall(c) {
    const p = await until(() => pg.evaluate(() => { const I = Bonsai.oplog._geomOps().slice(0, Bonsai.oplog.cursor).filter(o => o.op_type === 'GEOM_WALL'), o = I[I.length - 1], m = o && Bonsai.meshFor(o.id); if (!m) return null; const b = new THREE.Box3().setFromObject(m); return { id: o.id, n: I.length, min: b.min.toArray(), max: b.max.toArray() }; }), 20000); if (!p || p.n !== (c.n || 1)) return [false, 'walls drawn=' + (p ? p.n : 0)];
    const want = [c.min, c.max], off = Math.max(...[p.min, p.max].map((a, i) => Math.max(...a.map((v, k) => Math.abs(v - want[i][k]))))); return [off < .03, 'wall #' + p.id + ' box=' + J([p.min, p.max].map(a => a.map(v => +v.toFixed(3)))) + ' furthest from what is asked=' + off.toFixed(3) + ' m'];
  },
  /** One more part stands on the floor near the point clicked, of the class and plan size named, and its box meets no other part's (the floor under it apart). */
  async stands(c, m) {
    const b = R.last, no = () => log.slice(m).find(x => /-REFUSE /.test(x)), p = await until(async () => { const q = await newest(); return q && (!b || q.id !== b.id) ? q : no() ? 'no' : null; }, 25000); if (!p || p === 'no') return [false, 'nothing was placed: ' + (no() || 'the page said nothing')]; (R.placed = R.placed || []).push(p);
    const d = Math.hypot(...[0, 1].map(i => p.c[i] - c.near[i])), size = [0, 1].map(i => p.max[i] - p.min[i]), meets = await pg.evaluate((id, lo, hi) => { const M = Bonsai.group().children.filter(o => o.isMesh && o.visible && !o.userData.anchor && o.userData.featureId !== id), out = {}, w = new THREE.Box3(); let n = 0; M.forEach(o => { o.updateMatrixWorld(true); w.setFromObject(o); n++; if ([0, 1, 2].every(i => w.min.getComponent(i) < hi[i] - .02 && w.max.getComponent(i) > lo[i] + .02)) out[o.userData.featureId] = 1; }); return { n, hit: Object.keys(out) }; }, p.id, p.min, p.max);
    const name = await pg.evaluate(ids => { const by = {}; window.BOMTreeOutliner.parts().forEach(e => { by[window.__arcFidByGuid[e.guid]] = e.cls + ' ' + e.name; }); return ids.map(i => by[i] || '#' + i); }, meets.hit);
    // which way its back is: where its highest points lie beside its middle (a chair's back, a piano's upright), so a part set the wrong way round is seen
    const back = c.back ? await pg.evaluate((id, lo, hi) => { const m = Bonsai.meshFor(id), a = m.geometry.attributes.position, v = new THREE.Vector3(); m.updateMatrixWorld(true); let x = 0, y = 0, n = 0; for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld); if (v.z > lo[2] + .85 * (hi[2] - lo[2])) { x += v.x; y += v.y; n++; } } return [x / n - (lo[0] + hi[0]) / 2, y / n - (lo[1] + hi[1]) / 2]; }, p.id, p.min, p.max) : null, right = !back || back[0] * c.back[0] + back[1] * c.back[1] > .04;
    return [right && p.cls === c.cls && d < .1 && size.every((v, i) => Math.abs(v - c.size[i]) < .1) && Math.abs(p.min[2] - c.floor) < .02 && meets.n > 100 && !name.length, p.cls + ' #' + p.id + ' ' + d.toFixed(2) + ' m from the click, plan size=' + J(size.map(v => +v.toFixed(2))) + ' underside=' + p.min[2].toFixed(3) + (back ? ' back towards=' + J(back.map(v => +v.toFixed(2))) : '') + ' boxes looked at=' + meets.n + ' met=' + J(name)];
  },
  /** The last part placed is gone, and the wall is closed where it stood. */
  async taken(c) { const p = R.placed[R.placed.length - 1], g = await until(async () => !(await pg.evaluate(f => !!Bonsai.meshFor(f), p.id)) && await wallAt(p.c, c.across) > 0, 20000); return [!!g, '#' + p.id + (g ? ' is gone and the wall is closed there' : ' still stands, or the hole does')]; },
  async picked(c) { const p = R.placed[R.placed.length - 1], v = await until(() => pg.evaluate(f => Bonsai._selSet && Bonsai._selSet.size === 1 && Bonsai._selSet.has(f), p.id), 8000); return [!!v, 'picked #' + p.id + '=' + !!v]; },
  /** The page's own status line says it. */
  async says(c) { const v = await until(() => pg.evaluate(t => { const x = document.getElementById('stat').textContent; return x.includes(t) ? x : null; }, c.text), 8000) || await pg.evaluate(() => document.getElementById('stat').textContent); return [v.includes(c.text), 'status line: ' + v]; },
  async gone(c) { const s = NM.places[c.place] || NM.buttons[c.place]; return [!!await until(() => pg.evaluate(s => { const e = document.querySelector(s); return !e || !e.getBoundingClientRect().height; }, s), 8000), c.place + ' is gone']; }
};
/** The part of the page a close-up shows: a place by name, or a part of the model, with room around it; kept in the page's shape. */
async function near(w, min) {
  let b = null, N = APP.near; if (D && w !== 'the whole page') b = await D.where(w); else if (w !== 'the whole page') { if (NM.places[w] || NM.buttons[w]) b = await pg.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }, NM.places[w] || NM.buttons[w]); else { const p = await part(w); if (p) { const Q = []; for (const x of [p.min[0], p.max[0]]) for (const y of [p.min[1], p.max[1]]) for (const z of [p.min[2], p.max[2]]) Q.push(await px([x, y, z])); b = [Math.min(...Q.map(q => q[0])), Math.min(...Q.map(q => q[1])), Math.max(...Q.map(q => q[0])), Math.max(...Q.map(q => q[1]))]; } } if (!b) throw new Error('nothing to go near: ' + w); }
  let win = [0, 0, VW]; if (b) { const wd = Math.min(VW, Math.max(min || N.min, (b[2] - b[0]) * N.w, (b[3] - b[1]) * N.h * VW / VH)), h = wd * VH / VW, K = N.keep && b[0] >= N.keep[0] - 4 && b[2] <= N.keep[1] + 4 && wd <= N.keep[1] - N.keep[0] ? N.keep : [0, VW];   // a close-up inside the form does not cut into the side panels
    win = [Math.max(K[0], Math.min(K[1] - wd, (b[0] + b[2] - wd) / 2)), Math.max(0, Math.min(VH - h, (b[1] + b[3] - h) / 2)), wd]; } R.near.push({ t: vt(), win: win.map(v => +v.toFixed(1)), what: w });
}

/** One step: its words, its hand, its checks. -> [judged, right, what was read] */
async function play(s) {
  const m = log.length; let ok = true, why = [], did; if (s.near) await near(s.near, s.min);
  for (const w of s.say || []) line(w); if (s.do !== 'look') await said();
  if (s.do) { did = await V[s.do](s); await quiet(); if (s.do !== 'hold') await hold(s.rest == null ? .35 : s.rest); }
  if (s.do === 'look') await said(); if (typeof did === 'string') why.push(did);
  if (s.expect) { const l = await until(() => log.slice(m).find(x => new RegExp(s.expect).test(x)), 20000); ok = !!l; why.push(l || 'the page never said ' + s.expect); }
  for (const c of [].concat(s.check || [])) { const [o, x] = await CHECK[c.is](c, m); ok = ok && o; why.push(x); }
  if (s.then) await near(s.then, s.min);   // where the result stands
  if (s.check || s.expect) await hold(s.rest == null ? .3 : s.rest); return [!!(s.expect || s.check || typeof did === 'string'), ok, why.join(' | ')];
}
const saying = s => (s.do || 'say') + ' ' + (s.on || s.part || s.press || s.at || s.field || s.window || '');
/** The steps a lesson stands on: the lesson named in "from" (and what that one stands on), then its own "before". Done by the same hand, judged, never shown. */
const ground = l => { const B = l.from ? JSON.parse(fs.readFileSync(path.join(path.dirname(LF), fs.readdirSync(path.dirname(LF)).find(f => f.startsWith(l.from))))) : null; return [...(B ? [...ground(B), ...B.steps.filter(s => s.do || s.check)] : []), ...(l.before || [])]; };

(async () => {
  const words = J(L).toLowerCase(), bad = NM.refused_words.filter(w => words.includes(w)); if (bad.length) { tell('§LESSON_REFUSED words=' + J(bad)); process.exit(1); }
  const srv = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; fs.readFile(path.join(OO, p), (e, b) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); s.end(b); }); }); await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + srv.address().port, br = await puppeteer.launch({ headless: 'new', protocolTimeout: 300000, args: [...(APP.offline ? ['--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1'] : []), '--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--hide-scrollbars'] }), errs = [], t0 = Date.now(); pg = await br.newPage(); await pg.setViewport({ width: VW, height: VH, deviceScaleFactor: DSF });
  pg.on('console', m => log.push(m.text())); pg.on('pageerror', e => errs.push(String(e).slice(0, 200)));
  const app = APP.files.reduce((h, f) => h.update(fs.readFileSync(path.join(OO, f))), crypto.createHash('sha1')).digest('hex').slice(0, 12); R.app = app; R.lesson_sha = crypto.createHash('sha1').update(J(L)).digest('hex').slice(0, 12);
  if (APP.driver) { D = require('./' + APP.driver)({ page: () => pg, press, glide, key, type, until, sleep, shot, hold, pause: s => { n += Math.round(s * FPS); }, down, up, R, J, NM, log, fact }); Object.assign(V, D.V); Object.assign(CHECK, D.CHECK); pg.on('dialog', d => d.accept()); R.build = require('child_process').execFileSync('git', ['-C', OO, 'rev-parse', '--short=9', 'HEAD'], { encoding: 'utf8' }).trim(); }
  try {
    if (L.visited) await pg.evaluateOnNewDocument(() => { try { localStorage.setItem('mod_start_choice', 'house'); localStorage.setItem('mod_keep_offered', '1'); } catch (e) { } });   // a second visit: no welcome card
    await pg.goto(base + L.open, { waitUntil: 'load', timeout: 60000 }); const ready = await until(D ? D.ready : async () => log.some(x => /^§OPEN-FIT (building=|skipped)/.test(x)) && await pg.evaluate(() => Bonsai.group().children.length > 100), 60000); await sleep(2500); await pg.mouse.move(...at); judge(0, !!ready, 'opened ' + L.open + ' in ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s' + (D ? '' : ', parts=' + (R.facts.parts = await pg.evaluate(() => window.BOMTreeOutliner.parts().length))));
    const G = ground(L); let nb = 0; off = 1; for (let i = 0; i < G.length; i++) { const [j, ok, why] = await play(G[i]); if (!ok) throw new Error('before the lesson, step ' + (i + 1) + ': ' + saying(G[i]) + ' | ' + why); nb += j ? 1 : 0; }
    if (G.length) { tell('§LESSON_BEFORE steps=' + G.length + ' judged=' + nb + ' right=' + nb + ' ' + ((Date.now() - t0) / 1000).toFixed(0) + ' s'); off = 0; n = busy = 0; ['events', 'mouse', 'say', 'near'].forEach(k => { R[k].length = 0; }); await pg.mouse.move(...(at = [VW * .55, VH * .62])); }
    off = 0;
    R.mouse.push([0, at[0], at[1]]); await hold(.6);
    for (let i = 0; i < L.steps.length; i++) {
      const s = L.steps[i], t = vt(), w0 = Date.now(), [judged, ok, why] = await play(s); let gaps = [];
      if (D) { const W = (R.near[R.near.length - 1] || { win: [0, 0, VW] }).win; if (STILLS) await shot(false, true); gaps = await D.gaps(W); if (TAKE) R.steps.push({ i: i + 1, t0: t, t1: vt(), picture: R.frames[R.frames.length - 1].file, win: W, box: await D.mark(s) }); if (gaps.length) tell('§LESSON_SCREEN ' + (i + 1) + ' the picture holds ' + J(gaps)); }
      else if (TAKE) R.steps.push({ i: i + 1, t0: t, t1: vt(), picture: R.frames[R.frames.length - 1].file });
      if (judged || gaps.length) { if (!judge(i + 1, ok && !gaps.length, saying(s) + ' | ' + why + ' | ' + ((Date.now() - w0) / 1000).toFixed(1) + ' s')) break; }
    }
    if (vt() < busy) n += Math.round((busy + .3 - vt()) * FPS); await hold(.8);
  } catch (e) { judge('error', false, e.stack); await pg.screenshot({ path: path.join(OUT, 'error.jpg'), type: 'jpeg' }).catch(() => {}); }
  R.length = vt(); R.moving = moving; fs.writeFileSync(path.join(OUT, 'take.json'), J(R)); fs.writeFileSync(path.join(OUT, 'page.log'), log.join('\n'));
  if (fail) log.filter(x => new RegExp(APP.faults, 'i').test(x)).slice(-12).forEach(x => tell('  page: ' + x.slice(0, 260)));
  tell('§LESSON ' + path.basename(LF) + ' mode=' + MODE + ' judged=' + (pass + fail) + ' pass=' + pass + ' fail=' + fail + ' film_s=' + vt().toFixed(1) + ' pictures=' + R.frames.length + ' moving=' + moving + '/' + BUDGET + ' page_errors=' + J(errs) + ' app=' + app + ' lesson=' + R.lesson_sha + ' took_s=' + ((Date.now() - t0) / 1000).toFixed(0) + ' verdict=' + (fail || errs.length ? 'FAIL' : pass > 1 ? 'PASS' : 'INCONCLUSIVE'));
  await Promise.race([br.close(), sleep(5000)]); process.exit(fail || errs.length ? 1 : 0);
})();
