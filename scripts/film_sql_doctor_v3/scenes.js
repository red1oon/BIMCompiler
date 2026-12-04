// ⚠ DO NOT REMOVE — SCOPE: film 8 "The Doctor on Call" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 8 SCRIPT; v1's §LAYOUT + RULE shown-and-highlighted): the SCENES, every picture as a 1920x1080 still, with the MEASURED
//   rectangle of every highlight target. v2's frames and render code are reused unchanged; the scene LIST and the MARKS are film 8's. Nothing typed by hand: the ERP pictures are out/stills (shoot_v3.js),
//   the top strip shows the page's OWN log line of that moment (out/page.json), the cards out/cards (cards.js). Output: out/film/scenes/*.png + out/film/scenes.json. Prints §SCENE lines; READ THE LOG.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const puppeteer = require(process.env.PUPPETEER_PATH || path.join(os.homedir(), 'bim-compiler', 'node_modules', 'puppeteer'));
const OUT = path.join(__dirname, 'out'), FD = path.join(OUT, 'film'), SD = path.join(FD, 'scenes'); fs.mkdirSync(SD, { recursive: true });
const SP = JSON.parse(fs.readFileSync(path.join(OUT, 'stills', 'plan.json'), 'utf8')), CP = JSON.parse(fs.readFileSync(path.join(OUT, 'cards', 'plan.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(OUT, 'page.json'), 'utf8')), N = require('./narr.js');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64'), pics = {}, img = (f) => pics[f] || (pics[f] = b64(f)), cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
const BAR = 30, CAP = 170, FR = { erp: { top: 220, mh: 660 }, term: { top: 320, mh: 560 } }, GW = 'GardenWorld Admin (role 102)';
const CSS = `*{box-sizing:border-box;margin:0;padding:0} body{width:1920px;height:1080px;background:#0f172a;color:#F3EEE8;font-family:'DejaVu Sans',sans-serif;overflow:hidden;position:relative}
.top{position:absolute;left:0;top:0;width:1920px;background:#0b0f17;padding:14px 34px;font-family:'DejaVu Sans Mono',monospace;font-size:25px;line-height:36px;overflow:hidden;border-bottom:2px solid #334155}
.l{white-space:pre;color:#F3EEE8} .cmd:before{content:'$ ';color:#4ade80} .ans{white-space:pre;color:#fbbf24} .dim{color:#94a3b8;white-space:pre} .role{color:#7dd3fc;white-space:pre} .sw{color:#FF6B78;font-weight:700;white-space:pre} .bad{color:#f87171;font-weight:700} .good{color:#4ade80}
.cur{display:inline-block;width:15px;height:27px;background:#4ade80;vertical-align:-5px;margin-left:2px}
.bar{position:absolute;left:0;right:0;height:${BAR}px;background:#1e293b;color:#94a3b8;font-size:19px;line-height:${BAR}px;padding:0 28px;letter-spacing:1px} .bar b{color:#7dd3fc}
.low{position:absolute;left:0;width:1920px;overflow:hidden;background:#000} .low img{position:absolute}
.kp{position:absolute;left:0;width:1920px;background:#0b0f17;padding:18px 34px;font-family:'DejaVu Sans Mono',monospace;font-size:25px;line-height:36px;overflow:hidden}
.inset{position:absolute;background:rgba(15,23,42,.94);border:2px solid #7dd3fc;color:#F3EEE8;font-family:'DejaVu Sans Mono',monospace;font-size:26px;line-height:56px;text-align:center}`;
const page = (topH, topPx, barTxt, lowerH, lowPx) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="top" style="height:${topPx}px">${topH}</div><div class="bar" style="top:${topPx}px">${barTxt}</div><div class="low" style="top:${topPx + BAR}px;height:${lowPx}px">${lowerH}</div></body></html>`;
const barTxt = (up, down, step) => `▲ <b>${esc(up)}</b> &nbsp;·&nbsp; ▼ <b>${esc(down)}</b> &nbsp;·&nbsp; ${esc(step)}`;
const MAXL = 8;   // 320 px / 36 px: the visible lines of the typing frame's terminal
const termHtml = (lines, typing) => { const vis = lines.slice(-(typing ? MAXL - 1 : MAXL)); return vis.map((x) => '<div class="l ' + (x.cls || '') + '"' + (x.t ? ' data-t="' + x.t + '"' : '') + '>' + (x.cmd ? '<span class="cmd"></span>' : '') + esc(x.text) + '</div>').join('') + (typing ? '<div class="l"><span class="cmd"></span>' + esc(typing.text) + (typing.cur ? '<span class="cur"></span>' : '') + '</div>' : ''); };
const outLines = (txt, marks) => txt.split('\n').filter((l) => l.trim()).map((l) => { const m = (marks || []).find((k) => k.re.test(l)); return { cls: 'ans', text: cut(l.replace(/\s+vscode:\/\/\S+$/, ''), 116), t: m && m.t }; });
const SC = {}, ENT = {}, MARKS = {}, ALL = [];   // ALL = html to render {id, html, kind, measure}
const addScene = (id, html, rectsFn) => { ALL.push({ id, html, rectsFn }); SC[id] = { file: 'scenes/' + id + '.png', rects: {}, turn: [] }; };
const lowerImg = (rel) => `<img src="${img(path.join(OUT, 'stills', rel))}" style="left:0;top:0;width:1920px;height:660px">`;
const stripLines = (role, lines, sw) => `<div class="${sw ? 'sw' : 'role'}">${esc(role)}</div>` + lines.map((x) => '<div class="ans">' + esc(cut(x, 118)) + '</div>').join('');
const erpScene = (id, shot, lines, step) => { const sh = SP.shots[shot]; if (!sh || sh.verdict !== 'PASS') throw new Error('shoot still ' + shot + ' is not PASS'); const off = FR.erp.top + BAR;
  addScene(id, page(stripLines('signed in as  ' + GW, lines, false), FR.erp.top, barTxt('the page\'s own log lines', 'the real ERP page, headless, as GardenWorld Admin', step), lowerImg(shot + '.png'), FR.erp.mh), null);
  const R = {}; Object.keys(sh.rects).forEach((k) => { const v = Array.isArray(sh.rects[k]) ? sh.rects[k] : [sh.rects[k]]; R[k] = v.map((r) => ({ x: r.x, y: r.y + off, w: r.w, h: r.h })); });
  SC[id].rects = R; SC[id].frame = 'erp'; SC[id].legible = { effective_px: sh.effective_px, from: 'shoot_v3.js ' + shot }; };
const tl = (l) => cut(String(l || '').replace(/ baseBytes=\d+/, ''), 118);
const T = (re) => (P.checkupTags || []).find((t) => re.test(t)) || '', row = (arr, re) => (arr || []).find((r) => re.test(r)) || '';
erpScene('refused_form', 'refused_form', ['§ a new Sales Order for Tree Farm Inc., its Order Line: Lawn Fertilizer, quantity 1, line ' + P.lineNo], 'the order line, before Save');
erpScene('refused_status', 'refused_status', ['§ Save: ' + P.refused.text], 'Save: refused, the status line in red');
erpScene('errors_tab', 'errors_tab', ['§ the logo opens About: the Errors tab = ' + P.about.label + ' at the trace level ' + P.about.level + ' (the box is for System only)'], 'where iDempiere keeps its errors');
erpScene('lens_on', 'lens_on', ['§ the developer overlay loaded: the SQL lens is on, recording every statement'], 'the SQL lens, switched on');
erpScene('refused_again', 'refused_again', ['§ Save again: ' + P.again.text], 'the same answer, now recorded');
erpScene('menu', 'menu', ['§ the menu, filtered on the name: SQL Doctor'], 'how the user arrives: the menu');
erpScene('checkup', 'checkup', [tl(T(/§DOCTOR-KERNEL-LOG/)), tl(T(/§DOCTOR-RUNTIME/))], 'the checkup: kernel log, recent saves, runtime');
erpScene('inspect', 'inspect', [tl(P.inspect)], 'Inspect: what the save read');
erpScene('lens_panel', 'lens_panel', [tl(P.inspect)], 'the SQL lens panel, Inspect mode');
erpScene('fix', 'fix', ['§ Product Lawn Fertilizer > Price: a new price on the Standard list, the prices copied from ' + P.like.product + ' (the same list)'], 'the missing row, entered');
erpScene('retry', 'retry', ['§ ' + (P.retryPersist || '').slice(0, 110), '§ Save: ' + P.retry.text], 'the same line: saved');
const typedSeq = (id, base, cmd, lowerHtml, bar) => { const mk = (txt, cur) => page(termHtml(base, { text: txt, cur }), FR.term.top, bar, lowerHtml, FR.term.mh), seq = [{ html: mk('', true), frames: 14 }];
  for (let k = 1; k <= cmd.length; k++) seq.push({ html: mk(cmd.slice(0, k), true), frames: 1, key: 'k' }); seq.push({ html: mk(cmd, false), frames: 8, key: 'r' }); return seq; };
const cmdLine = (c) => ({ cmd: true, text: c, cls: 'l' });
const TBAR = (down, step) => barTxt('a terminal: the real command, run now', down, step);
const push = (beat, prefix, seq) => { let n = 0; seq.forEach((x) => { const id = prefix + (n++); ALL.push({ id, html: x.html, inline: true }); ENT[beat].push({ type: 'typing', ref: id, frames: x.frames, key: x.key }); }); };


// test: the developer types the journey's witness (as it ran in the pinned tree: out/cmd_test.log, first line = the command); its verdict line; the lower panel = the saved line (the retry still)
{ const t = fs.readFileSync(path.join(OUT, 'cmd_test.log'), 'utf8').split('\n'), cmd = t[0].replace(/^\$ /, ''), outL = t.slice(1).filter((l) => /§CHK VERDICT/.test(l)).map((l) => ({ cls: 'ans', text: cut(l, 116), t: 'term_test_line' }));
  if (!/§CMD_EXIT 0/.test(t.join('\n'))) throw new Error('the test did not exit 0');
  const low = '<img src="' + img(path.join(OUT, 'stills', 'retry.png')) + '" style="left:0;top:-50px;width:1920px;height:660px">'; ENT.test = [];
  push('test', 't1_', typedSeq('t1', [], cmd, low, TBAR('the saved line (the ERP page)', 'typing')));
  addScene('test_end', page(termHtml([cmdLine(cmd)].concat(outL), null), FR.term.top, TBAR('the saved line (the ERP page)', 'the test: the whole path, in a real page'), low, FR.term.mh), 'term');
  SC.test_end.frame = 'term'; SC.test_end.legible = { effective_px: 25, from: 'terminal font 25 px' }; ENT.test.push({ type: 'scene', scene: 'test_end' }); }
['cover', 'limits', 'close'].forEach((c) => { SC['card_' + c] = { file: '../cards/' + c + '.png', rects: {}, turn: [], frame: 'card' }; ENT[c] = [{ type: 'scene', scene: 'card_' + c }]; });
Object.keys(CP.targets).forEach((k) => { const [nm, ix] = k.split(':'), t = CP.targets[k], sc = SC['card_' + t.card]; (sc.rects[nm] = sc.rects[nm] || [])[+ix || 0] = { x: t.x, y: t.y, w: t.w, h: t.h }; });
SC.card_limits.turn.push('card_limits_lines');
const sc1 = (...ids) => ids.map((x) => ({ type: 'scene', scene: x }));
Object.assign(ENT, { refused: sc1('refused_form', 'refused_status'), errors: sc1('errors_tab'), lens: sc1('lens_on', 'refused_again'), arrive: sc1('menu'), checkup: sc1('checkup'), inspect: sc1('inspect'), panel: sc1('lens_panel'), fix: sc1('fix'), retry: sc1('retry') });
const M = (claim, parts, turn) => ({ claim, parts: parts.map(([scene, key]) => ({ scene, key })), turn: !!turn });
const byBeat = (id) => N.EN.find((b) => b.id === id);
Object.assign(MARKS, {
  refused: [M(byBeat('refused').targets[0].claim, [['refused_form', 'product_field']]), M(byBeat('refused').targets[1].claim, [['refused_status', 'status_line']])],
  errors: [M(byBeat('errors').targets[0].claim, [['errors_tab', 'errors_label']])],
  lens: [M(byBeat('lens').targets[0].claim, [['lens_on', 'lens_title']]), M(byBeat('lens').targets[1].claim, [['refused_again', 'status_line']])],
  arrive: [M(byBeat('arrive').targets[0].claim, [['menu', 'leaf_doctor']])],
  checkup: byBeat('checkup').targets.map((t) => M(t.claim, [['checkup', t.target]])),
  inspect: byBeat('inspect').targets.map((t) => M(t.claim, [['inspect', t.target]])),
  panel: byBeat('panel').targets.map((t) => M(t.claim, [['lens_panel', t.target]])),
  fix: byBeat('fix').targets.map((t) => M(t.claim, [['fix', t.target]])),
  retry: [M(byBeat('retry').targets[0].claim, [['retry', 'status_line']])],
  test: [M(byBeat('test').targets[0].claim, [['test_end', 'term_test_line']])],
  limits: [M(byBeat('limits').targets[0].claim, [['card_limits', 'card_limits_lines']], true)] });
// ---- render ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
(async () => {
  const br = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-gpu', '--allow-file-access-from-files', '--window-size=1920,1080'] }), pg = await br.newPage(); await pg.setViewport({ width: 1920, height: 1080 });
  const made = {}, files = {}; let n = 0, tall = 0;
  for (const it of ALL) {
    if (made[it.html]) { files[it.id] = made[it.html]; continue; }
    await pg.setContent(it.html, { waitUntil: 'load' }); const name = (it.inline ? 'x_' + String(n).padStart(4, '0') : it.id) + '.png', dest = path.join(SD, name);
    const m = await pg.evaluate(() => { const o = { rects: {}, over: 0, loaded: Array.from(document.images).every((i) => i.complete && i.naturalWidth > 0) }; document.querySelectorAll('[data-t]').forEach((e) => { const r = e.getBoundingClientRect(), k = e.getAttribute('data-t'); (o.rects[k] = o.rects[k] || []).push({ x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) }); });
      const t = document.querySelector('.top'), kp = document.querySelector('.kp'); o.over = Math.max(t ? t.scrollHeight - t.clientHeight : 0, kp ? kp.scrollHeight - kp.clientHeight : 0); const l = document.querySelector('.top'); o.top = l ? l.scrollWidth - l.clientWidth : 0; return o; });
    if (!m.loaded) throw new Error('a picture of ' + it.id + ' did not load'); if (m.over > 0 || m.top > 0) { tall++; console.log('§SCENE ' + it.id + ' OVERFLOW over=' + m.over + ' wide=' + m.top); }
    await pg.screenshot({ path: dest }); made[it.html] = name; files[it.id] = name; n++;
    if (SC[it.id]) { SC[it.id].file = 'scenes/' + name; Object.keys(m.rects).forEach((k) => { const arr = m.rects[k]; if (k === 'term_code_lines') { const x0 = Math.min(...arr.map((r) => r.x)), y0 = Math.min(...arr.map((r) => r.y)), x1 = Math.max(...arr.map((r) => r.x + r.w)), y1 = Math.max(...arr.map((r) => r.y + r.h)); SC[it.id].rects[k] = [{ x: x0, y: y0, w: x1 - x0, h: y1 - y0 }]; } else SC[it.id].rects[k] = arr; }); }
  }
  await br.close();
  // typed entries: the file each entry names
  Object.keys(ENT).forEach((b) => ENT[b].forEach((e) => { if (e.type === 'typing') e.file = 'scenes/' + files[e.ref]; }));
  // every mark must have a measured rectangle
  let miss = 0; Object.keys(MARKS).forEach((b) => MARKS[b].forEach((mk) => mk.parts.forEach((p) => { const r = SC[p.scene] && SC[p.scene].rects[p.key]; if (!r || !r.length || r.some((x) => !x)) { miss++; console.log('§SCENE MISSING rect beat=' + b + ' scene=' + p.scene + ' key=' + p.key); } })));
  const typed = Object.keys(ENT).reduce((s, b) => s + ENT[b].filter((e) => e.type === 'typing').length, 0), keysN = Object.keys(ENT).reduce((s, b) => s + ENT[b].filter((e) => e.key === 'k').length, 0);
  fs.writeFileSync(path.join(FD, 'scenes.json'), JSON.stringify({ scenes: SC, beats: ENT, marks: MARKS }, null, 1));
  console.log('§SCENES_DONE scenes=' + Object.keys(SC).length + ' files=' + n + ' typing_entries=' + typed + ' typed_chars=' + keysN + ' overflow=' + tall + ' missing_rects=' + miss + ' VERDICT ' + (tall || miss ? 'FAIL' : 'PASS') + ' -> out/film/scenes.json'); process.exit(tall || miss ? 1 : 0);
})().catch((e) => { console.error('§SCENES_FAIL ' + (e && e.stack || e)); process.exit(1); });
