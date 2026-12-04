// ⚠ DO NOT REMOVE — SCOPE: Film 7 v2 "The Flying Doctor" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 7 v2 SCRIPT; v1's §LAYOUT + RULE shown-and-highlighted): the SCENES, every picture as a 1920x1080 still, with the MEASURED rectangle of every highlight target in FRAME pixels.
//   v1's frames, terminal, typing and render code are reused unchanged; the scene LIST and the MARKS are v2's. Nothing typed by hand: the terminal lines are the REAL commands and outputs the shoot ran (out/cmd_*.log), the ERP pictures out/stills (shoot_v2.js),
//   the editor out/vsc (vsc_suite.js + vsc_rects.js), the cards out/cards (cards.js). Output: out/film/scenes/*.png + out/film/scenes.json. Prints §SCENE lines; READ THE LOG.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const puppeteer = require(process.env.PUPPETEER_PATH || path.join(os.homedir(), 'bim-compiler', 'node_modules', 'puppeteer'));
const OUT = path.join(__dirname, 'out'), FD = path.join(OUT, 'film'), SD = path.join(FD, 'scenes'); fs.mkdirSync(SD, { recursive: true });
const SP = JSON.parse(fs.readFileSync(path.join(OUT, 'stills', 'plan.json'), 'utf8')), CP = JSON.parse(fs.readFileSync(path.join(OUT, 'cards', 'plan.json'), 'utf8')), VR = JSON.parse(fs.readFileSync(path.join(OUT, 'vsc', 'rects.json'), 'utf8'));
const PB = JSON.parse(fs.readFileSync(path.join(OUT, 'page_before.json'), 'utf8')), PA = JSON.parse(fs.readFileSync(path.join(OUT, 'page_after.json'), 'utf8')), N = require('./narr.js'), esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64'), pics = {}, img = (f) => pics[f] || (pics[f] = b64(f)), cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
// the typed commands, each EXACTLY as it ran (the first line of its log) and its real output
const CL = (id) => { const t = fs.readFileSync(path.join(OUT, 'cmd_' + id + '.log'), 'utf8').split('\n'), cmd = t[0].replace(/^\$ /, ''), out = t.slice(1).filter((l) => l.trim() && !/^§CMD_EXIT/.test(l)); if (/§CMD_EXIT (?!0)/.test(t.join('\n'))) throw new Error('command ' + id + ' did not exit 0'); return { cmd, out }; };
const CMD = { grep: CL('grep'), diff: CL('diff'), test: CL('test'), commit: CL('commit') };
const VLOG = fs.readFileSync(path.join(OUT, 'vsc.log'), 'utf8'), GOTO = 'code --goto erp/model_invoice.js:' + N.f.line;
if (!/§VSC_GOTO via=code-cli exit=0 file=model_invoice\.js line=47 active_ok=true/.test(VLOG) || !/§VSC_FIX applied=true saved=true/.test(VLOG)) throw new Error('the editor log does not show the goto + the saved fix');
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
  SC[id].rects = R; SC[id].frame = 'erp'; SC[id].legible = { effective_px: sh.effective_px, from: 'shoot_v2.js ' + shot }; };
const tl = (l) => cut(String(l || '').replace(/ baseBytes=\d+/, ''), 118);
erpScene('menu', 'menu', ['§ the menu, filtered on the name: SQL Doctor, SQL Doctor Blame, SQL Doctor Prove (System Admin > General Rules)'], 'how the user arrives: the menu');
erpScene('dialog', 'dialog', ['§ the process dialog of SQL Doctor: the check to run, then Run'], 'how the user arrives: the dialog');
erpScene('checked', 'checked', [tl(PB.run)], 'how it knows: every total checked, and where the rule comes from');
erpScene('invoice', 'invoice', ['§ ' + (PB.zoom || '').replace(/ from=proc-log$/, '') + '   (the finding\'s link)'], 'the invoice the finding names: its Total Lines');
erpScene('invoice_line', 'invoice_line', ['§ the Invoice Line tab of invoice ' + ((PB.open || {}).docno || '') + ': its one line'], 'its line: Line Amount');
erpScene('find', 'find', [tl(PB.run), '§ the bug is in the code: line 47 adds 10 to the total (planted for this film)'], 'the finding, with its Blame link');
erpScene('blame', 'blame', [tl(PB.blame)], 'Blame: the save that made it');
erpScene('control', 'control', [tl(PB.prove)], 'Prove, before the fix');
erpScene('prove', 'prove', ['§ reloaded: the page now runs the file VS Code saved', tl(PA.prove)], 'Prove, after the fix');
const typedSeq = (id, base, cmd, lowerHtml, bar) => { const mk = (txt, cur) => page(termHtml(base, { text: txt, cur }), FR.term.top, bar, lowerHtml, FR.term.mh), seq = [{ html: mk('', true), frames: 14 }];
  for (let k = 1; k <= cmd.length; k++) seq.push({ html: mk(cmd.slice(0, k), true), frames: 1, key: 'k' }); seq.push({ html: mk(cmd, false), frames: 8, key: 'r' }); return seq; };
const WAIT = '<div class="kp" style="top:0;height:560px"><div class="dim">the editor opens when the line is followed</div></div>';
const VSCLOW = (name, rectKey) => { const r = VR[name], s = 1920 / r.win.w, ch = Math.round(560 / s), cy = Math.max(0, Math.min(r.win.h - ch, Math.round(r.y + r.h / 2 - ch / 2))); return { html: `<img src="${img(path.join(OUT, 'vsc', name + '.png'))}" style="left:0;top:${-Math.round(cy * s)}px;width:1920px">`, rect: { x: Math.round(r.x * s), y: Math.round((r.y - cy) * s) + FR.term.top + BAR, w: Math.round(r.w * s), h: Math.round(r.h * s) }, effective_px: Math.round(16 * Math.pow(1.2, 1.8) * s * 10) / 10 }; };
const cmdLine = (c) => ({ cmd: true, text: c, cls: 'l' });
const TBAR = (down, step) => barTxt('a terminal: the real command, run now', down, step);
const push = (beat, prefix, seq) => { let n = 0; seq.forEach((x) => { const id = prefix + (n++); ALL.push({ id, html: x.html, inline: true }); ENT[beat].push({ type: 'typing', ref: id, frames: x.frames, key: x.key }); }); };
// line: type the search; its ONE output line; type `code --goto`; VS Code on that line
ENT.line = [];
{ const grepOut = CMD.grep.out.map((l) => ({ cls: 'ans', text: cut(l, 116), t: 'term_grep_line' })), base1 = [cmdLine(CMD.grep.cmd)].concat(grepOut);
  push('line', 'ln1_', typedSeq('ln1', [], CMD.grep.cmd, WAIT, TBAR('the real VS Code', 'typing')));
  ALL.push({ id: 'ln1_out', html: page(termHtml(base1, null), FR.term.top, TBAR('the real VS Code', 'the output: one line'), WAIT, FR.term.mh), inline: true }); ENT.line.push({ type: 'typing', ref: 'ln1_out', frames: 48 });
  push('line', 'ln2_', typedSeq('ln2', base1, GOTO, WAIT, TBAR('the real VS Code', 'typing')));
  const v = VSCLOW('line', 'editor_bug'); addScene('line_end', page(termHtml(base1.concat([cmdLine(GOTO)]), null), FR.term.top, TBAR('the real VS Code, opened at that line (erp/model_invoice.js:47)', 'the planted bug'), v.html, FR.term.mh), 'term');
  SC.line_end.frame = 'term'; SC.line_end.legible = { effective_px: v.effective_px, from: 'vsc font 16 x zoom 1.2^1.8 x ' + (1920 / VR.line.win.w).toFixed(3) }; SC.line_end.rects = { editor_bug: [v.rect] }; ENT.line.push({ type: 'scene', scene: 'line_end' });
  const w = VSCLOW('fix', 'editor_fix'); addScene('fix_end', page(termHtml(base1.concat([cmdLine(GOTO)]), null), FR.term.top, TBAR('the real VS Code: the edit, then File > Save', 'the fix, saved to disk'), w.html, FR.term.mh), 'term');
  SC.fix_end.frame = 'term'; SC.fix_end.legible = { effective_px: w.effective_px, from: 'vsc font 16 x zoom 1.2^1.8 x ' + (1920 / VR.fix.win.w).toFixed(3) }; SC.fix_end.rects = { editor_fix: [w.rect] }; ENT.fix = [{ type: 'scene', scene: 'fix_end' }]; }
// git: type the diff; its output; type the test; its line; type the commit; its line. The lower panel: the fixed line as VS Code saved it.
ENT.git = [];
{ const low = VSCLOW('fix', 'editor_fix').html, dOut = CMD.diff.out.map((l) => ({ cls: 'ans', text: cut(l, 116), t: /^[-+] /.test(l) ? 'term_diff_lines' : null })), tOut = CMD.test.out.map((l) => ({ cls: 'ans', text: cut(l, 116), t: 'term_test_line' })), cOut = CMD.commit.out.map((l) => ({ cls: 'ans', text: cut(l, 116), t: 'term_commit_line' }));
  const b1 = [cmdLine(CMD.diff.cmd)].concat(dOut), b2 = b1.concat([cmdLine(CMD.test.cmd)]).concat(tOut), b3 = b2.concat([cmdLine(CMD.commit.cmd)]).concat(cOut);
  push('git', 'g1_', typedSeq('g1', [], CMD.diff.cmd, low, TBAR('the fixed file, as VS Code saved it', 'typing')));
  ALL.push({ id: 'g1_out', html: page(termHtml(b1, null), FR.term.top, TBAR('the fixed file, as VS Code saved it', 'the diff: one line'), low, FR.term.mh), inline: true }); ENT.git.push({ type: 'typing', ref: 'g1_out', frames: 40 });
  push('git', 'g2_', typedSeq('g2', b1, CMD.test.cmd, low, TBAR('the fixed file, as VS Code saved it', 'typing')));
  ALL.push({ id: 'g2_out', html: page(termHtml(b2, null), FR.term.top, TBAR('the fixed file, as VS Code saved it', 'the test'), low, FR.term.mh), inline: true }); ENT.git.push({ type: 'typing', ref: 'g2_out', frames: 40 });
  push('git', 'g3_', typedSeq('g3', b2, CMD.commit.cmd, low, TBAR('the fixed file, as VS Code saved it', 'typing')));
  addScene('git_end', page(termHtml(b3, null), FR.term.top, TBAR('the fixed file, as VS Code saved it', 'the commit (local, in the film\'s copy)'), low, FR.term.mh), 'term'); SC.git_end.frame = 'term'; SC.git_end.legible = { effective_px: 25, from: 'terminal font 25 px, 1:1' }; ENT.git.push({ type: 'scene', scene: 'git_end' }); }
// cards
['cover', 'rule', 'speed', 'limits', 'close'].forEach((c) => { SC['card_' + c] = { file: '../cards/' + c + '.png', rects: {}, turn: [], frame: 'card' }; ENT[c] = [{ type: 'scene', scene: 'card_' + c }]; });
Object.keys(CP.targets).forEach((k) => { const [nm, ix] = k.split(':'), t = CP.targets[k], sc = SC['card_' + t.card]; (sc.rects[nm] = sc.rects[nm] || [])[+ix || 0] = { x: t.x, y: t.y, w: t.w, h: t.h }; });
SC.card_limits.turn.push('card_limits_lines');
const sc1 = (...ids) => ids.map((x) => ({ type: 'scene', scene: x }));
delete ENT.rule; Object.assign(ENT, { arrive: sc1('menu', 'dialog'), how: sc1('checked', 'card_rule'), find: sc1('find'), open: sc1('invoice', 'invoice_line', 'find'), blame: sc1('blame'), control: sc1('blame', 'control'), prove: sc1('prove') });
const M = (claim, parts, turn) => ({ claim, parts: parts.map(([scene, key]) => ({ scene, key })), turn: !!turn });
Object.assign(MARKS, {
  how: [M('every total in the books: ' + N.W(N.f.judged) + ' here', [['checked', 'judged_row']]), M('it adds up the lines and compares them with the total', [['card_rule', 'rule_formula']]), M('That is iDempiere\'s own rule', [['card_rule', 'rule_source']])],
  find: [M(N.cap(N.W(N.f.found)) + ' do not match', [['find', 'finding_rows']]), M('This invoice is one of them', [['find', 'finding_row']]), M('Click it', [['find', 'finding_row']])],
  open: [M('The total says ' + N.dec(N.f.total), [['invoice', 'inv_total']]), M(N.dec(N.f.lineAmt), [['invoice_line', 'line_amount']]), M(N.W(N.f.diff) + ' too high', [['find', 'finding_row']]), M('click Blame', [['find', 'blame_link']])],
  blame: [M('names the save: a new invoice line', [['blame', 'culprit_row']]), M('That same save wrote the invoice total', [['blame', 'changed_row']])],
  arrive: [M('In the menu, open SQL Doctor', [['menu', 'leaf_doctor']]), M('Choose the totals check', [['dialog', 'param_check']]), M('press Run', [['dialog', 'run_button']])],
  control: [M('Press Prove', [['blame', 'prove_link']]), M('still there', [['control', 'control_row']])],
  line: [M(N.cap(N.W(N.f.hits)) + ' line: line ' + N.W(N.f.line), [['line_end', 'term_grep_line']]), M('It adds ' + N.W(N.f.adds), [['line_end', 'editor_bug']])],
  fix: [M('Take out the ' + N.W(N.f.adds) + '. Save the file', [['fix_end', 'editor_fix']])],
  prove: [M('with the fixed code', [['prove', 'prove_changed']]), M('Gone', [['prove', 'prove_gone']]), M('Nothing new', [['prove', 'prove_new']]), M('Your books were not touched', [['prove', 'prove_ok']])],
  git: [M('Then the usual', [['git_end', 'term_diff_lines']]), M('The test passes', [['git_end', 'term_test_line']]), M('Commit', [['git_end', 'term_commit_line']])],
  speed: [M(N.blameWords, [['card_speed', 'card_speed_lines']]), M(N.proveWords, [['card_speed', 'card_speed_lines']])],
  limits: [M('Prove replays saves made in a window ... Prove says so', [['card_limits', 'card_limits_lines']], true)] });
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
  fs.writeFileSync(path.join(FD, 'scenes.json'), JSON.stringify({ scenes: SC, beats: ENT, marks: MARKS, commands: { grep: CMD.grep, goto: GOTO, diff: CMD.diff, test: CMD.test, commit: CMD.commit } }, null, 1));
  console.log('§SCENES_DONE scenes=' + Object.keys(SC).length + ' files=' + n + ' typing_entries=' + typed + ' typed_chars=' + keysN + ' overflow=' + tall + ' missing_rects=' + miss + ' VERDICT ' + (tall || miss ? 'FAIL' : 'PASS') + ' -> out/film/scenes.json'); process.exit(tall || miss ? 1 : 0);
})().catch((e) => { console.error('§SCENES_FAIL ' + (e && e.stack || e)); process.exit(1); });
