// ⚠ DO NOT REMOVE — SCOPE: Film 7 "CH 0 · The SQL Doctor" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 7 §LAYOUT + RULE shown-and-highlighted), the SCENES: every picture the film shows, as 1920x1080 stills, and the MEASURED rectangle of every highlight target in FRAME pixels.
//   Frames: the ERP-only frame (top 220 = the page's own log lines for that step, bar 30, the real ERP still 660, the bottom 170 EMPTY for the captions) and the typing frame (top 320 = a typed terminal with the REAL output of the REAL command run now, bar 30, bottom 560 =
//   the real VS Code band or the kernel's own verifier line); cards are out/cards/*.png (cards.js). Nothing is typed by hand: lines come from out/facts.json, out/stills/plan.json (shoot_erp.js), out/vsc/rects.json (vsc_rects.js) and from commands this file RUNS (code-facts doctor / story, diff).
//   Output: out/film/scenes/*.png + out/film/scenes.json {scenes: {id: {file, rects: {key: [{x,y,w,h}]}, turn: [keys drawn in turn]}}, beats: {id: {entries: [...]}}, marks: {beat: [{claim, parts: [{scene, key}]}]}}.  Prints §SCENE lines; READ THE LOG.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const puppeteer = require(process.env.PUPPETEER_PATH || path.join(os.homedir(), 'bim-compiler', 'node_modules', 'puppeteer'));
const OUT = path.join(__dirname, 'out'), FD = path.join(OUT, 'film'), SD = path.join(FD, 'scenes'), OOTB = process.env.OOTB || path.join(os.homedir(), '.cache', 'film_sql_doctor', 'ootb'); fs.mkdirSync(SD, { recursive: true });
const F = JSON.parse(fs.readFileSync(path.join(OUT, 'facts.json'), 'utf8')), SP = JSON.parse(fs.readFileSync(path.join(OUT, 'stills', 'plan.json'), 'utf8')), CP = JSON.parse(fs.readFileSync(path.join(OUT, 'cards', 'plan.json'), 'utf8')), VR = JSON.parse(fs.readFileSync(path.join(OUT, 'vsc', 'rects.json'), 'utf8'));
const SHOOTLOG = fs.readFileSync(path.join(OUT, 'shoot.log'), 'utf8'), N = require('./narr.js'), S = F.page.sections, esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64'), pics = {}, img = (f) => pics[f] || (pics[f] = b64(f)), cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
const BAR = 30, CAP = 170, FR = { erp: { top: 220, mh: 660 }, term: { top: 320, mh: 560 } }, SYS = 'System / System (role ' + S.A.role + ')', GW = 'GardenWorld Admin (role ' + S.B.role + ')';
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
// ---- real command output, run now -------------------------------------------------------------------------------------------------------------------------------------------------------
const run = (args, cwd) => { const r = cp.spawnSync(args[0], args.slice(1), { cwd: cwd || OOTB, encoding: 'utf8', maxBuffer: 1 << 26 }); return { cmd: args.join(' '), out: (r.stdout || '').replace(/\n+$/, ''), code: r.status }; };
const VERB = run(['node', 'devtools/code-facts/code-facts.js', 'doctor', 'erp/ad_seed.db', '--check', 'DOC-TOTALS', '--as-of', '2026-12-03', '--limit', '1']);
const JD = path.join(OUT, 'journal'), STORY_G = run(['node', 'devtools/code-facts/code-facts.js', 'story', path.join(JD, 'good.jsonl')]), STORY_E = run(['node', 'devtools/code-facts/code-facts.js', 'story', path.join(JD, 'edited.jsonl')]);
const DIFF = run(['diff', path.join(JD, 'good.jsonl'), path.join(JD, 'edited.jsonl')]);   // diff exits 1 when the files differ: that IS the finding
console.log('§SCENE verb exit=' + VERB.code + ' lines=' + VERB.out.split('\n').length + ' | story_good exit=' + STORY_G.code + ' | story_edited exit=' + STORY_E.code + ' | diff exit=' + DIFF.code + ' lines=' + DIFF.out.split('\n').length);
const vlines = VERB.out.split('\n').filter((l) => !/^§DOCTOR_VERB |^§DOCTOR_VERB_SUMMARY|^\s*$|^§CMD_EXIT/.test(l)), RULE_LINES = vlines.filter((l) => /^\s*rule: /.test(l)), CODE_LINES = vlines.filter((l) => /^\s*code: /.test(l)), TEXT = (l) => cut(l.replace(/\s+vscode:\/\/\S+$/, '').replace(/\s+$/, ''), 116);
const ruleIx = vlines.findIndex((l) => /rule: MInvoiceLine\.java/.test(l));
// ---- the terminal -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------
const MAXL = 8;   // 320 px / 36 px: the visible lines of the typing frame's terminal
const termHtml = (lines, typing) => { const vis = lines.slice(-(typing ? MAXL - 1 : MAXL)); return vis.map((x) => '<div class="l ' + (x.cls || '') + '"' + (x.t ? ' data-t="' + x.t + '"' : '') + '>' + (x.cmd ? '<span class="cmd"></span>' : '') + esc(x.text) + '</div>').join('') + (typing ? '<div class="l"><span class="cmd"></span>' + esc(typing.text) + (typing.cur ? '<span class="cur"></span>' : '') + '</div>' : ''); };
const outLines = (txt, marks) => txt.split('\n').filter((l) => l.trim()).map((l) => { const m = (marks || []).find((k) => k.re.test(l)); return { cls: 'ans', text: cut(l.replace(/\s+vscode:\/\/\S+$/, ''), 116), t: m && m.t }; });
// ---- scene registry -----------------------------------------------------------------------------------------------------------------------------------------------------------------------
const SC = {}, ENT = {}, MARKS = {}, ALL = [];   // ALL = html to render {id, html, kind, measure}
const addScene = (id, html, rectsFn) => { ALL.push({ id, html, rectsFn }); SC[id] = { file: 'scenes/' + id + '.png', rects: {}, turn: [] }; };
const lowerImg = (rel) => `<img src="${img(path.join(OUT, 'stills', rel))}" style="left:0;top:0;width:1920px;height:660px">`;
const stripLines = (role, lines, sw) => `<div class="${sw ? 'sw' : 'role'}">${esc(role)}</div>` + lines.map((x) => '<div class="ans">' + esc(cut(x, 118)) + '</div>').join('');
const shootRun = (/§SHOOT B run (§DOCTOR-RUN [^\n]*)/.exec(SHOOTLOG) || [0, ''])[1], RUNMS = +(/ms=(\d+)/.exec(shootRun) || [0, 0])[1];
const erpScene = (id, shot, role, lines, step, opts) => { opts = opts || {}; const sh = SP.shots[shot]; if (!sh || sh.verdict !== 'PASS') throw new Error('shoot still ' + shot + ' is not PASS');
  const off = FR.erp.top + BAR; let extra = '';
  if (opts.inset) { const ix = 1920 - 24 - 560, iy = FR.erp.mh - 16 - 60; extra = `<div class="inset" style="left:${ix}px;top:${iy}px;width:560px;height:60px">${esc(SP.inset.text.replace(/\d+\.\d s/, (RUNMS / 1000).toFixed(1) + ' s'))}</div>`; }
  addScene(id, page(stripLines(role.text, lines, role.sw), FR.erp.top, barTxt('the page\'s own log lines', 'the real ERP page, headless, as ' + role.who, step), lowerImg(shot + '.png') + extra, FR.erp.mh), null);
  const R = {}; Object.keys(sh.rects).forEach((k) => { const v = Array.isArray(sh.rects[k]) ? sh.rects[k] : [sh.rects[k]]; R[k] = v.map((r) => ({ x: r.x, y: r.y + off, w: r.w, h: r.h })); });
  if (opts.inset) R.inset = [{ x: 1920 - 24 - 560, y: off + FR.erp.mh - 16 - 60, w: 560, h: 60 }];
  SC[id].rects = R; SC[id].frame = 'erp'; SC[id].legible = { effective_px: sh.effective_px, from: 'shoot_erp.js ' + shot }; };
// ---- ERP-only scenes (top strip lines are the page's own, read from the facts) ----------------------------------------------------------------------------------------------------------------
const sysRole = { text: 'signed in as  ' + SYS, who: 'System' }, gwRole = { text: 'signed in as  ' + GW, who: 'GardenWorld Admin' };
const A = S.A, B = S.B, C = S.C;
erpScene('before', 'before_row', sysRole, ['§ registry   ' + A.before[0].id + '   state=' + A.before[0].state + '   version=' + A.before[0].version, '§ menu leaf "SQL Doctor":  ' + (A.leafBefore ? A.leafBefore.text : 'none')], 'the SQL Doctor row, installed');
erpScene('after_start', 'after_start', sysRole, ['§ registry   ' + A.before[0].id + '   state=' + A.after[0] + '   (after Start, persisted)'], 'Start pressed: the row turns ACTIVE');
erpScene('after_leaf', 'after_leaf', sysRole, A.menu.map((m) => '§ menu   folder ' + m.parent + '   seqno ' + m.seqno + '   ' + m.name).concat(['§ the leaf after reload: ' + (A.leafAfter ? A.leafAfter.text : 'none')]), 'the leaf is in the menu, in the same folder as Sequence Check');
erpScene('after_role', 'after_role', { text: 'SWITCH:  signed out of System  ·  signed in as ' + GW, sw: true, who: 'GardenWorld Admin' }, ['§ role=' + B.role + '   the SQL Doctor leaf: ' + (B.leaf ? B.leaf.text : 'none')], 'the second login, shown as a cut');
erpScene('run_dialog', 'run_dialog', gwRole, ['§ the process dialog of the SQL Doctor leaf (read-only System Admin process)'], 'the process dialog');
erpScene('run_result', 'run_result', gwRole, [shootRun], 'Run pressed: the result', { inset: true });
const insetText = SP.inset.text.replace(/\d+\.\d s/, (RUNMS / 1000).toFixed(1) + ' s');
erpScene('finding_row', 'finding_row', gwRole, ['§ the process log: ' + B.rows + ' lines, ' + B.linked + ' with a zoom link'], 'the finding, one line of the log');
erpScene('finding_open', 'finding_open', gwRole, [B.zoom], 'the finding\'s link opened the order');
erpScene('finding_record', 'finding_record', gwRole, [B.zoom], 'the order\'s Total Lines field');
erpScene('honest', 'honest', gwRole, [shootRun.replace(/ms=\d+ asOf=\S+ /, '')], 'the rules that had nothing to look at');
erpScene('fix_row', 'fix_row', gwRole, [shootRun, '§ ops=0: no write operation was logged by the run'], 'the repair named, not done');
erpScene('event_before', 'event_before', gwRole, ['§ page database, c_order ' + C.target.id + ':  TotalLines ' + C.target.hdr + '   lines sum ' + C.target.sum + '   (consistent)'], 'one check, before the planted mistake');
erpScene('event_planted', 'event_planted', gwRole, ['§ PLANTED on a copy, c_order ' + C.target.id + ':  TotalLines + 7  (page database only)', '§ ' + C.planted.replace(/\. Nothing.*/, '')], 'the same check, after');
// ---- the typing scenes --------------------------------------------------------------------------------------------------------------------------------------------------------------------
const CMD1 = VERB.cmd.replace(OOTB + '/', ''), GOTO1 = 'code --goto ~' + (/vscode:\/\/file\/home\/red1(\/\S*MInvoiceLine\.java:\d+)/.exec(VERB.out) || [0, ''])[1], GOTO2 = 'code --goto ~' + (/code: c_order: validator MOrder\.issotrxFromWindow \S+\s+vscode:\/\/file\/home\/red1(\/\S+:\d+)/.exec(VERB.out) || [0, ''])[1];
if (!/MInvoiceLine\.java:1053$/.test(GOTO1) || !/ad_modelval\.js:272$/.test(GOTO2)) throw new Error('goto targets not found in the verb output: ' + GOTO1 + ' | ' + GOTO2);
const term = (lines, typing) => page(termHtml(lines, typing), FR.term.top, barTxt('a terminal: the real command, run now', 'the real VS Code, opened at that line', typing ? 'typing' : 'the output'), '<div class="kp" style="top:0;height:560px"><div class="dim">the editor opens when the line is followed</div></div>', FR.term.mh);
const typedSeq = (id, base, cmd, lowerHtml, bar) => { const mk = (txt, cur) => page(termHtml(base, { text: txt, cur }), FR.term.top, bar, lowerHtml, FR.term.mh), seq = [{ html: mk('', true), frames: 14 }];
  for (let k = 1; k <= cmd.length; k++) seq.push({ html: mk(cmd.slice(0, k), true), frames: 1, key: 'k' }); seq.push({ html: mk(cmd, false), frames: 8, key: 'r' }); return seq; };
const WAIT = '<div class="kp" style="top:0;height:560px"><div class="dim">the editor opens when the line is followed</div></div>';
const VSCLOW = (name, rectKey) => { const r = VR[name], s = 1920 / r.win.w, ch = Math.round(560 / s), cy = Math.max(0, Math.min(r.win.h - ch, Math.round(r.y + r.h / 2 - ch / 2))); return { html: `<img src="${img(path.join(OUT, 'vsc', name + '.png'))}" style="left:0;top:${-Math.round(cy * s)}px;width:1920px">`, rect: { x: Math.round(r.x * s), y: Math.round((r.y - cy) * s) + FR.term.top + BAR, w: Math.round(r.w * s), h: Math.round(r.h * s) }, effective_px: Math.round(16 * Math.pow(1.2, 1.8) * s * 10) / 10 }; };
const cmdLine = (c) => ({ cmd: true, text: c, cls: 'l' });
const verbOut = outLines(vlines.join('\n'), [{ re: /rule: MInvoiceLine/, t: 'term_rule_line' }]);
// source: type the command; its output; type the `code --goto`; the editor appears (final scene)
const srcLines0 = [cmdLine(CMD1)].concat(verbOut.filter((x, i) => i < 2 || i === ruleIx || i === ruleIx - 1 || /\(17 registrations/.test(x.text)));
const srcLines1 = srcLines0.concat([cmdLine(GOTO1)]);
ENT.source = [];
{ const t1 = typedSeq('source1', [], CMD1, WAIT, barTxt('a terminal: the real command, run now', 'the real VS Code', 'typing'));
  t1.forEach((x) => { ALL.push({ id: 'src1_' + ENT.source.length, html: x.html, frames: x.frames, key: x.key, inline: true }); ENT.source.push({ type: 'typing', ref: 'src1_' + (ENT.source.length), frames: x.frames, key: x.key }); });
  ALL.push({ id: 'src1_out', html: term(srcLines0, null), inline: true }); ENT.source.push({ type: 'typing', ref: 'src1_out', frames: 48 });
  const t2 = typedSeq('source2', srcLines0, GOTO1, WAIT, barTxt('a terminal: the real command, run now', 'the real VS Code', 'typing')); let n2 = 0;
  t2.forEach((x) => { const id = 'src2_' + (n2++); ALL.push({ id, html: x.html, inline: true }); ENT.source.push({ type: 'typing', ref: id, frames: x.frames, key: x.key }); });
  const v = VSCLOW('source', 'editor_method'); addScene('source_end', page(termHtml(srcLines1, null), FR.term.top, barTxt('a terminal: the real command, run now', 'the real VS Code, opened at that line (' + GOTO1.replace(/^code --goto /, '') + ')', MAXL + ' lines'), v.html, FR.term.mh), 'term');
  SC.source_end.frame = 'term'; SC.source_end.legible = { effective_px: v.effective_px, from: 'vsc font 16 x zoom 1.2^1.8 x ' + (1920 / VR.source.win.w).toFixed(3) }; SC.source_end.rects = { editor_method: [v.rect] }; ENT.source.push({ type: 'scene', scene: 'source_end' }); }
// owner: the terminal scrolls (the same output); type the second `code --goto`; the ERP line appears
ENT.owner = [];
{ const full = [cmdLine(CMD1)].concat(outLines(vlines.join('\n'), [{ re: /^\s*code: /, t: 'term_code_lines' }])), t3 = typedSeq('owner', full, GOTO2, WAIT, barTxt('a terminal: the real command, run now', 'the real VS Code', 'typing')); let n3 = 0;
  t3.forEach((x) => { const id = 'own_' + (n3++); ALL.push({ id, html: x.html, inline: true }); ENT.owner.push({ type: 'typing', ref: id, frames: x.frames, key: x.key }); });
  const v = VSCLOW('owner', 'editor_erp_line'); addScene('owner_end', page(termHtml(full.concat([cmdLine(GOTO2)]), null), FR.term.top, barTxt('a terminal: the real command, run now', 'the real VS Code, opened at that line (' + GOTO2.replace(/^code --goto /, '') + ')', 'the output, scrolled'), v.html, FR.term.mh), 'term');
  SC.owner_end.frame = 'term'; SC.owner_end.legible = { effective_px: v.effective_px, from: 'vsc font 16 x zoom 1.2^1.8 x ' + (1920 / VR.owner.win.w).toFixed(3) }; SC.owner_end.rects = { editor_erp_line: [v.rect] }; ENT.owner.push({ type: 'scene', scene: 'owner_end' }); }
// tamper: type `story good`, then `story edited`; the lower panel = the real diff of the two files + the kernel's own verifier line
const storyShort = (o, hdr) => outLines(o.out, [{ re: /chain=BROKEN/, t: 'term_broken_line' }]).filter((x, i) => i < 3).map((x) => Object.assign({}, x, { text: x.text.replace(/file=\S+$/, 'file=…/' + path.basename((/file=(\S+)/.exec(x.text) || [0, ''])[1])) }));
ENT.tamper = [];
{ const g = [cmdLine(STORY_G.cmd.replace(OOTB + '/', ''))], gOut = g.concat(storyShort(STORY_G)), e1 = [cmdLine(STORY_E.cmd.replace(OOTB + '/', ''))];
  const KP = `<div class="kp" style="top:0;height:560px"><div class="dim">the two files differ in one place (diff, run now):</div>` + DIFF.out.split('\n').filter((l) => /^[0-9]+c[0-9]+$|^[<>]/.test(l)).map((l) => '<div class="ans">' + (/^>/.test(l) ? esc(cut(l, 116)).replace(/(&quot;seq&quot;:|"seq":)(\d+)/, '<span data-t="term_edited_digit">$1$2</span>') : esc(cut(l, 116))) + '</div>').join('') + `<div class="dim"> </div><div class="dim">the ERP kernel's own verifier on the edited file (erp/ws_kernel.js verifyJournal):</div><div class="ans" data-t="term_kernel_line">verifyJournal(edited.jsonl) -&gt; ${esc(F.tamper.kernel)}</div></div>`;
  const WAITT = '<div class="kp" style="top:0;height:560px"><div class="dim">the second file is the same one with a number changed</div></div>';
  let n4 = 0; typedSeq('t1', [], g[0].text, WAITT, barTxt('a terminal: the real command, run now', 'the same journal, edited', 'typing')).forEach((x) => { const id = 'tam1_' + (n4++); ALL.push({ id, html: x.html, inline: true }); ENT.tamper.push({ type: 'typing', ref: id, frames: x.frames, key: x.key }); });
  ALL.push({ id: 'tam1_out', html: page(termHtml(gOut, null), FR.term.top, barTxt('a terminal: the real command, run now', 'the same journal, edited', 'the output: chain=ok'), WAITT, FR.term.mh), inline: true }); ENT.tamper.push({ type: 'typing', ref: 'tam1_out', frames: 48 });
  let n5 = 0; typedSeq('t2', gOut, e1[0].text, WAITT, barTxt('a terminal: the real command, run now', 'the same journal, edited', 'typing')).forEach((x) => { const id = 'tam2_' + (n5++); ALL.push({ id, html: x.html, inline: true }); ENT.tamper.push({ type: 'typing', ref: id, frames: x.frames, key: x.key }); });
  const eOut = gOut.concat(e1).concat(storyShort(STORY_E));
  addScene('tamper_end', page(termHtml(eOut, null), FR.term.top, barTxt('a terminal: the real command, run now', 'the diff and the kernel\'s own verifier, run now', 'the output: chain=BROKEN'), KP, FR.term.mh), 'term'); SC.tamper_end.frame = 'term'; SC.tamper_end.legible = { effective_px: 25, from: 'terminal font 25 px, 1:1' }; ENT.tamper.push({ type: 'scene', scene: 'tamper_end' }); }
// ---- cards (out/cards/*.png, targets measured in out/cards/plan.json) --------------------------------------------------------------------------------------------------------------------
['cover', 'idea', 'proof', 'five', 'roadmap', 'invite', 'close'].forEach((c) => { SC['card_' + c] = { file: '../cards/' + c + '.png', rects: {}, turn: [], frame: 'card' }; ENT[c] = [{ type: 'scene', scene: 'card_' + c }]; });
Object.keys(CP.targets).forEach((k) => { const [nm, ix] = k.split(':'), t = CP.targets[k], sc = SC['card_' + t.card]; (sc.rects[nm] = sc.rects[nm] || [])[+ix || 0] = { x: t.x, y: t.y, w: t.w, h: t.h }; });
['card_idea_boxes', 'card_five_lines', 'card_roadmap_lines', 'card_invite_lines'].forEach((k) => Object.keys(SC).forEach((s) => { if (SC[s].rects[k]) SC[s].turn.push(k); }));
// ---- beat entries for the plain scene beats ------------------------------------------------------------------------------------------------------------------------------------------------
const sc1 = (...ids) => ids.map((s) => ({ type: 'scene', scene: s }));
Object.assign(ENT, { before: sc1('before'), after: sc1('after_start', 'after_leaf', 'after_role'), run: sc1('run_dialog', 'run_result'), finding: sc1('finding_row', 'finding_open', 'finding_record'), honest: sc1('honest'), fix: sc1('fix_row'), event: sc1('event_before', 'event_planted') });
// ---- marks: claim -> the targets drawn while it is spoken (scene, key); `turn` = in turn across the window, otherwise together ------------------------------------------------------------------------
const M = (claim, parts, turn) => ({ claim, parts: parts.map(([scene, key]) => ({ scene, key })), turn: !!turn });
Object.assign(MARKS, {
  before: [M('installed, but switched off', [['before', 'plugins_row_chip']])],
  after: [M('in the same folder as Sequence Check', [['after_leaf', 'leaf_doctor'], ['after_leaf', 'leaf_seqcheck']], true), M('the reference company', [['after_role', 'login_gardenworld']])],
  idea: [M('reads your books against the rules', [['card_idea', 'card_idea_boxes']], true), M('It only reads. Nothing is changed.', [['card_idea', 'card_idea_footnote']])],
  run: [M('about two seconds', [['run_result', 'inset']]), M('thirteen rules', [['run_result', 'result_summary_ran']]), M('fifty-six things', [['run_result', 'result_summary_findings']])],
  finding: [M('a total that is empty, while its lines add up to ' + N.digits(N.f.amount), [['finding_row', 'finding_row']]), M('the order opens', [['finding_open', 'record_open']]), M('No hunting for the number', [['finding_record', 'record_total']])],
  honest: [M('two had nothing to look at', [['honest', 'inconclusive_rows']]), M('It does not call that clean', [['honest', 'inconclusive_note']])],
  source: [M('the file, the method, the line', [['source_end', 'term_rule_line']]), M('you are on that method', [['source_end', 'editor_method']])],
  owner: [M('the code here that owns the table', [['owner_end', 'term_code_lines'], ['owner_end', 'editor_erp_line']], true)],
  proof: [M('eight of eight links land', [['card_proof', 'card_proof_fig1']]), M('sixteen of sixteen code lists', [['card_proof', 'card_proof_fig2']])],
  fix: [M('It names the ERP\'s own repair', [['fix_row', 'repair_row']]), M('It never changes anything', [['fix_row', 'repair_row_tail']])],
  event: [M('One more finding', [['event_before', 'summary_before'], ['event_planted', 'summary_planted']], true), M('only that one', [['event_planted', 'planted_row']])],
  tamper: [M('a number changed', [['tamper_end', 'term_edited_digit']]), M('stops at line four', [['tamper_end', 'term_broken_line']]), M('the ERP\'s own checker agrees', [['tamper_end', 'term_kernel_line']])],
  five: [M('what is wrong ... whether the log was touched', [['card_five', 'card_five_lines']], true)], roadmap: [M('going back ... a history window ... a label ... not built yet', [['card_roadmap', 'card_roadmap_lines']], true)], invite: [M('Still on trial. Testers are welcome.', [['card_invite', 'card_invite_lines']], true)] });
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
  fs.writeFileSync(path.join(FD, 'scenes.json'), JSON.stringify({ scenes: SC, beats: ENT, marks: MARKS, inset: { text: insetText, ms: RUNMS }, commands: { verb: VERB.cmd, goto1: GOTO1, goto2: GOTO2, story_good: STORY_G.cmd, story_edited: STORY_E.cmd } }, null, 1));
  console.log('§SCENES_DONE scenes=' + Object.keys(SC).length + ' files=' + n + ' typing_entries=' + typed + ' typed_chars=' + keysN + ' overflow=' + tall + ' missing_rects=' + miss + ' VERDICT ' + (tall || miss ? 'FAIL' : 'PASS') + ' -> out/film/scenes.json'); process.exit(tall || miss ? 1 : 0);
})().catch((e) => { console.error('§SCENES_FAIL ' + (e && e.stack || e)); process.exit(1); });
