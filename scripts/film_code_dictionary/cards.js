// ⚠ DO NOT REMOVE — film 9 "CH 0 · When the AI stops, ask the code" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 9): the stills (1920x1080 PNG, headless Chrome on the CPU, --disable-gpu).
// HOUSE STYLE (prompts/FILM_NARRATION.md): a TYPED terminal strip ABOVE (every line typed character by character, real key sounds; the real output lines from out/cmd_*.log, cut with "…" where
// too long; ONE font for the whole film) · a caption bar · the REAL thing BELOW (a still of the real ERP page from shoot.js, or a plain panel that says it is a panel) · the bottom 210 px stay
// empty for the captions. Every line, picture and number is read from out/; nothing is typed in by hand. Writes out/cards/plan.json; prints §CARD / §CARDS_DONE. READ THE LOG.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const puppeteer = require(process.env.PUPPETEER_PATH || path.join(os.homedir(), 'bim-compiler', 'node_modules', 'puppeteer'));
const OUT = path.join(__dirname, 'out'), out = path.resolve(process.argv[2] || 'out/cards'); fs.mkdirSync(out, { recursive: true });
const F = JSON.parse(fs.readFileSync(path.join(OUT, 'facts.json'), 'utf8')), SH = fs.readFileSync(path.join(OUT, 'shots.log'), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'), pics = {}, img = f => pics[f] || (pics[f] = 'data:image/png;base64,' + fs.readFileSync(f).toString('base64'));
const TERM = '#4ade80', APP = '#38bdf8', AMB = '#fbbf24', RED = '#FF6B78';
const TH = 300, BAR = 30, LY = TH + BAR, LH = 540, FS = 20, CPL = Math.floor((1920 - 76) / (0.602 * FS)), ROWS = Math.floor((TH - 28) / (FS * 1.36));
const CSS = `*{box-sizing:border-box;margin:0;padding:0} body{width:1920px;height:1080px;background:#0f172a;color:#F3EEE8;font-family:'DejaVu Sans',sans-serif;overflow:hidden;position:relative}
.term{position:absolute;left:0;top:0;width:1920px;height:${TH}px;background:#0b0f17;padding:10px 34px;font-family:'DejaVu Sans Mono',monospace;font-size:${FS}px;line-height:1.36;overflow:hidden;border:4px solid ${TERM}}
.tag-t{position:absolute;right:10px;top:8px;background:${TERM};color:#04120a;font-weight:700;font-size:17px;padding:2px 10px;z-index:6}
.cmd{white-space:pre-wrap;word-break:break-all;color:#F3EEE8} .cmd:before{content:'$ ';color:${TERM}} .ans{white-space:pre-wrap;word-break:break-all;color:${AMB}} .bad{color:#f87171;font-weight:700} .good{color:#4ade80;font-weight:700}
.cur{display:inline-block;width:11px;height:20px;background:${TERM};vertical-align:-4px;margin-left:2px}
.bar{position:absolute;left:0;right:0;top:${TH}px;height:${BAR}px;background:#1e293b;color:#94a3b8;font-size:18px;line-height:${BAR}px;padding:0 28px;letter-spacing:1px;white-space:nowrap;overflow:hidden} .bar b{color:#7dd3fc}
.low{position:absolute;left:0;top:${LY}px;width:1920px;height:${LH}px;overflow:hidden;background:#10161f} .low img{position:absolute;left:0;width:1920px}
.fr{position:absolute;left:0;top:${LY}px;width:1920px;height:${LH}px;border:4px solid ${APP};z-index:5;pointer-events:none} .tag-a{position:absolute;right:10px;top:${LY + 8}px;background:${APP};color:#04121f;font-weight:700;font-size:17px;padding:2px 10px;z-index:6}
.pan{padding:44px 90px;font-size:34px;line-height:1.5;color:#e2e8f0} .pan h3{color:#94a3b8;font-size:22px;letter-spacing:3px;text-transform:uppercase;margin-bottom:20px;font-weight:400} .pan b{color:${AMB}} .pan .big{font-size:54px;font-weight:700;margin-bottom:10px} .pan .m{font-family:'DejaVu Sans Mono',monospace;font-size:25px;line-height:1.5;white-space:pre-wrap;color:#cbd5e1}
.pan .hl{background:#3b2f0a;color:${AMB}} .pan .rm{color:#f87171} .pan .ad{color:#4ade80}`;
const colorize = s => esc(s).replace(/verdict=PASS/g, 'verdict=<span class="good">PASS</span>').replace(/verdict=FAIL/g, 'verdict=<span class="bad">FAIL</span>').replace(/(UNDECLARED writer)/g, '<span class="bad">$1</span>');
const rowsOf = l => Math.max(1, Math.ceil((l.s.length + (l.t === 'cmd' ? 2 : 0)) / CPL));
const termHtml = (lines, typing) => { const all = lines.concat(typing != null ? [{ t: 'cmd', s: typing.s, cur: true }] : []); let keep = [], n = 0;
  for (let i = all.length - 1; i >= 0; i--) { const r = rowsOf(all[i]); if (n + r > ROWS) break; n += r; keep.unshift(all[i]); }
  return `<div class="term" data-rows="${n}">` + keep.map(l => l.t === 'ans' ? `<div class="ans">${colorize(l.s)}</div>` : `<div class="cmd">${esc(l.s)}${l.cur ? '<span class="cur"></span>' : ''}</div>`).join('') + '</div><div class="tag-t">IN THE TERMINAL</div>'; };
const frame = (termH, barTxt, lowH) => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${termH}<div class="bar">${barTxt}</div>${lowH}</body></html>`;
const pan = (h, inner) => ({ html: `<div class="low"><div class="pan"><h3>${esc(h)}</h3>${inner}</div></div>`, bar: '▲ <b>terminal</b>, typed in the downloaded folder &nbsp;·&nbsp; ▼ ' + esc(h) });
const dims = f => { const b = fs.readFileSync(f); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) }; };
// the real ERP page: a band of the still shown 1920 px wide; y = 'top' | 'bottom' | a number of displayed px. Sky frame + tag = the REAL PAGE cue.
const app = (still, y, label) => { const f = path.join(OUT, 'stills', still + '.png'), d = dims(f), sc = 1920 / d.w, hh = d.h * sc, top = y === 'bottom' ? Math.max(0, Math.round(hh - LH)) : y === 'top' ? 0 : y;
  return { html: `<div class="low"><img src="${img(f)}" style="top:-${top}px"></div><div class="fr"></div><div class="tag-a">THE REAL E.R.P. PAGE</div>`, bar: '▲ <b>terminal</b> &nbsp;·&nbsp; ▼ <b>' + esc(label) + '</b>, the real page, headless on the CPU', still }; };
const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
const tail = (s, n) => (s.length > n ? '…' + s.slice(s.length - n + 1) : s);   // the end of a long line: where the added name is
// a typed sequence: steps = [{ cmd, ans:[lines], low, low2 }]; 2 characters per still; a middle step's answer holds 28 frames, the last step's answers take the rest of the beat (low2 may be an array: the flex stills share it)
const seq = (steps, pre) => { const s = [], lines = (pre || []).slice(); steps.forEach((p, si) => { const last = si === steps.length - 1, mk = (typing, low) => ({ html: frame(termHtml(lines, typing), low.bar, low.html) });
    s.push(Object.assign(mk({ s: '' }, p.low), { frames: si === 0 ? 14 : 4 }));
    for (let k = 2; k < p.cmd.length; k += 2) s.push(Object.assign(mk({ s: p.cmd.slice(0, k) }, p.low), { frames: 1, key: 'k' }));
    s.push(Object.assign(mk({ s: p.cmd }, p.low), { frames: 1, key: 'k' })); s.push(Object.assign(mk({ s: p.cmd }, p.low), { frames: 8, key: 'r' }));
    lines.push({ t: 'cmd', s: p.cmd }); p.ans.forEach(a => lines.push({ t: 'ans', s: a }));
    const lows = [].concat(p.low2 || p.low);
    if (last) lows.forEach(l => s.push({ html: frame(termHtml(lines, null), l.bar, l.html), frames: null })); else s.push({ html: frame(termHtml(lines, null), lows[0].bar, lows[0].html), frames: 28 }); });
  return { stills: s, lines }; };
const hold = (lines, lows) => lows.map(l => ({ html: frame(termHtml(lines, null), l.bar, l.html), frames: null }));
const CH = `*{box-sizing:border-box;margin:0;padding:0} body{width:1920px;height:1080px;background:#0b0f17;color:#F3EEE8;font-family:'DejaVu Sans',sans-serif;overflow:hidden;position:relative} .ch{text-align:center;margin-top:250px}
.k{font-size:34px;color:${RED};letter-spacing:6px} .t1{font-size:88px;font-weight:700;margin-top:24px;line-height:1.15} .s{font-size:38px;color:#cbd5e1;margin-top:34px} .c{font-size:24px;color:#94a3b8;margin-top:60px}`;
const full = inner => `<!doctype html><html><head><meta charset="utf-8"><style>${CH}</style></head><body>${inner}</body></html>`, CO = `<span style="color:${RED}">`, CE = '</span>';
const shotOf = n => { const l = SH.split('\n').filter(x => x.startsWith('§FILM_SHOT name=' + n + ' ')).pop(); return JSON.parse(l.slice(('§FILM_SHOT name=' + n + ' ').length)); };
const nf = n => Number(n).toLocaleString('en-US'), cards = {};
// ---------------------------------------------------------------- the beats (SCRIPT v4)
cards.cover = [{ html: full('<div class="ch"><div class="k">IMMERSIVE SOFTWARE &nbsp;·&nbsp; CH 0</div><div class="t1">When the AI stops,<br>' + CO + 'ask the code' + CE + '</div><div class="s">The codebase as tables, asked the way an iDempiere developer already thinks</div><div class="c">Every line typed, every number read from a log · English</div></div>'), frames: null }];
const G = F.gen, QY = F.query, B = F.building, C = F.contract, V = F.vsc, STG = F.stage;
const QUEST = pan('the question', '<div class="big">Who writes the element positions?</div>The assistant is gone. ' + nf(G.files) + ' files of code are still here.');
const READ = pan('the code, read as tables (a panel, not the app)', '<div class="big"><b>' + nf(G.files) + '</b> files</div><b>' + nf(G.statements) + '</b> database statements found · <b>' + nf(G.judged) + '</b> confirmed by SQLite itself · the rest are listed, never guessed');
const b1 = seq([{ cmd: G.typed, ans: [cut(G.total, CPL * 3 - 2)], low: QUEST, low2: READ }]); cards.b1 = b1.stills;
// ---- the Query, LARGE, staying on screen; lines drawn from each part to what it makes (owner: "Leave the Query script on screen … draw lines among them … iDempiere legend title … promo style")
const qAns = QY.shown.filter(l => !/^\$ /.test(l)), qHead = qAns[0].trim().split(/\s{2,}/), qRows = qAns.slice(1).filter(l => !/row\(s\)/.test(l)).map(l => l.trim().split(/\s{2,}/));
const LEG = (a, b, tag) => `<div class="leg"><span class="lg1">${a}</span> <span class="lg2">${b}</span><span class="lgt">${tag}</span></div>`;
const LEGCSS = `.leg{position:absolute;left:54px;top:18px;white-space:nowrap} .lg1{font-size:54px;font-weight:800;color:#F3EEE8;letter-spacing:1px} .lg2{font-size:54px;font-weight:800;color:${RED};letter-spacing:1px} .lgt{font-size:20px;color:#94a3b8;margin-left:22px;letter-spacing:2px;text-transform:uppercase}`;
const QCSS = `<style>${LEGCSS}
.q{position:absolute;left:54px;top:112px;font-family:'DejaVu Sans Mono',monospace;font-size:28px;line-height:1.72;color:#cbd5e1;white-space:pre} .q span{padding:1px 5px;border-radius:5px} .q .dim{color:#64748b}
.qans{position:absolute;left:1120px;top:150px;font-family:'DejaVu Sans Mono',monospace;font-size:23px;color:#e2e8f0;border-collapse:collapse} .qans th{color:#94a3b8;text-align:left;padding:4px 22px 8px 8px;font-weight:700;border-bottom:2px solid #334155} .qans td{padding:4px 22px 4px 8px} .qans .cnt{color:${AMB};font-weight:700;padding-top:12px}
.chip{position:absolute;font-size:21px;color:#0b0f17;font-weight:700;padding:3px 12px;border-radius:14px;white-space:nowrap} .on1{background:#7dd3fc;color:#04121f} .on2{background:#fbbf24;color:#1a1200} .on3{background:#86efac;color:#04120a} .on4{background:#f9a8d4;color:#2a0718}
.t1x{outline:3px solid #7dd3fc} .t2x{outline:3px solid #fbbf24} .t3x{outline:3px solid #86efac} .t4x{outline:3px solid #f9a8d4} svg.ln{position:absolute;left:0;top:0;width:1920px;height:${LH}px;pointer-events:none}</style>`;
// the script that draws the lines INSIDE the rendered panel, from the boxes the browser laid out (so a line always ends on the word it names)
const LINES = links => `<svg class="ln" id="ln"></svg><script>(function(){var L=${JSON.stringify(links)},svg=document.getElementById('ln'),low=svg.parentElement.getBoundingClientRect();
function box(id){var e=document.getElementById(id);if(!e)return null;var r=e.getBoundingClientRect();return{l:r.left-low.left,r:r.right-low.left,t:r.top-low.top,b:r.bottom-low.top,cx:(r.left+r.right)/2-low.left,cy:(r.top+r.bottom)/2-low.top};}
L.forEach(function(k){var a=box(k[0]),b=box(k[1]);if(!a||!b)return;var x1,y1,x2,y2,d;if(k[3]==='top'){x1=a.r+3;y1=a.cy;x2=b.cx;y2=b.t-4;d='M'+x1+','+y1+' C'+(x1+90)+','+y1+' '+x2+','+(y2-70)+' '+x2+','+y2;}else if(k[3]==='down'){x1=a.cx;y1=a.b+2;x2=b.cx;y2=b.t-2;d='M'+x1+','+y1+' C'+x1+','+(y1+22)+' '+x2+','+(y2-22)+' '+x2+','+y2;}else{x1=a.r+3;y1=a.cy;x2=b.l-3;y2=b.cy;var m=(x1+x2)/2;d='M'+x1+','+y1+' C'+m+','+y1+' '+m+','+y2+' '+x2+','+y2;}
svg.innerHTML+='<path d="'+d+'" fill="none" stroke="'+k[2]+'" stroke-width="'+(k[4]?2:4)+'" stroke-opacity="'+(k[4]?0.35:1)+'" stroke-linecap="round"/><circle cx="'+x1+'" cy="'+y1+'" r="'+(k[4]?4:6)+'" fill="'+k[2]+'" fill-opacity="'+(k[4]?0.35:1)+'"/><circle cx="'+x2+'" cy="'+y2+'" r="'+(k[4]?4:6)+'" fill="'+k[2]+'" fill-opacity="'+(k[4]?0.35:1)+'"/>';});document.body.setAttribute('data-lines',svg.querySelectorAll('path').length);})();</script>`;
const QCOL = ['#7dd3fc', '#fbbf24', '#86efac', '#f9a8d4'];
const GROUPS = [   // [from, to, direction] per reading step
  [['q-table', 'chip1', 'right']],
  [['q-w1', 'q-p1', 'down'], ['q-w2', 'q-p2', 'down']],
  [['q-c1', 'a-h0', 'top'], ['q-c2', 'a-h1', 'top'], ['q-c3', 'a-h2', 'top'], ['q-ob', 'chip3', 'right']],
  [['q-list', 'a-cnt', 'right']]
];
const queryPanel = stage => {   // stage 0 = the Query and its answer, no line yet; stage n = the lines of step n drawn strong, the earlier ones faint
  const on = (n, id, txt) => `<span id="${id}"${stage === n ? ` class="t${n}x"` : ''}>${esc(txt)}</span>`, links = [];
  for (let g = 1; g <= stage; g++) GROUPS[g - 1].forEach(l => links.push([l[0], l[1], QCOL[g - 1], l[2], g < stage ? 1 : 0]));
  const q = `<div class="q"><span class="dim">new</span> Query(${on(1, 'q-table', '"CF_TableAccess"')}, "${on(2, 'q-w1', 'TableName=?')} AND ${on(2, 'q-w2', 'Mode=?')}")\n   .setParameters(${on(2, 'q-p1', '"element_transforms"')}, ${on(2, 'q-p2', '"W"')})\n   .setSelectColumns(${on(3, 'q-c1', '"Module"')}, ${on(3, 'q-c2', '"Line"')}, ${on(3, 'q-c3', '"FunctionName"')})\n   .setOrderBy(${on(3, 'q-ob', '"Module, Line"')})\n   .${on(4, 'q-list', 'list()')}</div>`;
  const ans = '<table class="qans"><tr>' + qHead.map((h, i) => `<th id="a-h${i}">${esc(h)}</th>`).join('') + '</tr>' + qRows.map(r => '<tr>' + r.map(c => `<td>${esc(c)}</td>`).join('') + '</tr>').join('') + `<tr><td colspan="3" class="cnt"><span id="a-cnt">${QY.rows} places</span> write this table</td></tr></table>`;
  const chips = (stage >= 1 ? `<div class="chip on1" id="chip1" style="left:790px;top:74px">the table: one row per place that touches a table</div>` : '') + (stage >= 3 ? `<div class="chip on3" id="chip3" style="left:1120px;top:${150 + 46 + qRows.length * 37 + 64}px">sorted by Module, then Line</div>` : '');
  return { html: `<div class="low">${QCSS}${LEG('iDempiere', 'Query', 'the class you already know · read-only here')}${q}${ans}${chips}${LINES(links)}</div>`, bar: '▲ <b>terminal</b>: the line as typed, and its answer &nbsp;·&nbsp; ▼ the same Query, written large (a panel: the lines are drawn, the words and the rows are the command\'s own)' };
};
const QP = [0, 1, 2, 3, 4].map(queryPanel);
const b2 = seq([{ cmd: QY.typed, ans: qAns, low: READ, low2: QP[0] }]); cards.b2 = b2.stills;
['q1', 'q2', 'q3', 'q4'].forEach((id, i) => { cards[id] = hold(b2.lines, [QP[i + 1]]); });
// ---- "how is that one": the window is DESCRIBED, not programmed (owner: "slow down explain how it can reuse AD UI here")
const ACSS = `<style>${LEGCSS} .bx{position:absolute;top:118px;height:${LH - 150}px;width:420px;border:3px solid #334155;border-radius:14px;padding:18px 20px;background:#0b1220} .bx h4{font-size:20px;letter-spacing:2px;text-transform:uppercase;color:#94a3b8;font-weight:400;margin-bottom:6px} .bx .hd{font-size:29px;font-weight:700;color:#F3EEE8;margin-bottom:12px;line-height:1.2}
.bx .m{font-family:'DejaVu Sans Mono',monospace;font-size:19px;line-height:1.55;color:#cbd5e1;white-space:pre-wrap} .bx .n{font-size:24px;line-height:1.5;color:#e2e8f0} .bx b{color:${AMB}} .bx.now{border-color:${AMB};box-shadow:0 0 22px rgba(251,191,36,.35)} .ar{position:absolute;top:${118 + (LH - 150) / 2 - 22}px;font-size:44px;color:${AMB};font-weight:700}</style>`;
const SHT = F.sheet, det = SHT.filter(t => t.master);
const ABOX = [
  ['1 · generated', 'Five plain tables', '<div class="m">' + SHT.map(t => esc(t.name)).join('\n') + '</div><div class="n" style="margin-top:12px">made by the command you just typed</div>'],
  ['2 · a Ninja sheet', 'Table · master · columns', '<div class="m">' + SHT.slice(0, 3).map(t => esc(cut(t.name + ' · ' + (t.master || '—') + ' · ' + t.own.slice(0, 3).join(', ') + '…', 44))).join('\n') + '\n…</div><div class="n" style="margin-top:12px"><b>' + SHT.length + '</b> lines; <b>' + det.length + '</b> name a master</div>'],
  ['3 · the dictionary', 'Rows, not code', '<div class="n">AD_Table &nbsp;<b>' + STG.tables + '</b><br>AD_Window &nbsp;<b>' + STG.windows + '</b><br>AD_Tab &nbsp;<b>' + STG.tabs + '</b><br>AD_Field &nbsp;<b>' + STG.fields + '</b></div><div class="n" style="margin-top:10px;font-size:20px;color:#94a3b8">written by Ninja, as for any module</div>'],
  ['4 · one engine', 'Draws every window', '<div class="n">The same code that draws <b>Sales Order</b>:<br>toolbar · tabs · grid · form · Zoom</div><div class="n" style="margin-top:12px">window code written for this: <b>0</b> lines</div>']
];
const adPanel = stage => ({ html: `<div class="low">${ACSS}${LEG('iDempiere', 'Application Dictionary', 'a window is described, not programmed')}` + ABOX.slice(0, stage).map((b, i) => `<div class="bx${i === stage - 1 ? ' now' : ''}" style="left:${40 + i * 470}px"><h4>${b[0]}</h4><div class="hd">${b[1]}</div>${b[2]}</div>` + (i < stage - 1 ? `<div class="ar" style="left:${40 + i * 470 + 428}px">→</div>` : '')).join('') + '</div>',
  bar: '▲ <b>terminal</b> &nbsp;·&nbsp; ▼ how the window is made (a panel; the counts are the staging\'s own: ' + STG.windows + ' windows, ' + STG.tabs + ' tabs, ' + STG.fields + ' fields)' });
['a1', 'a2', 'a3', 'a4'].forEach((id, i) => { cards[id] = hold(b2.lines, [adPanel(i + 1)]); });
const tS = shotOf('s_table'), aS = shotOf('s_access'), mS = shotOf('s_module'), mtS = shotOf('s_module_tables'), mfS = shotOf('s_module_functions');
cards.b3 = hold(b2.lines, [app('s_table', 'bottom', 'window CF Table, the record element_transforms'), app('s_access', 150, 'its Access tab: one row per place')]);
cards.b4 = hold(b2.lines, [app('s_module', 'bottom', 'window CF Module, the record ' + ((mS.fields.find(x => /^name=/.test(x)) || '').slice(5))), app('s_module_functions', 150, 'its functions'), app('s_module_tables', 150, 'the tables it touches: ' + mtS.rows + ' rows')]);
// ---- the VS Code version: the REAL editor (a private display, a throwaway profile); each picture's facts are the editor's own answers (out/shots_vsc.log)
const vsc = (still, frac, label) => { const a = app(still, 0, label), f = path.join(OUT, 'stills', still + '.png'), d = dims(f), hh = d.h * 1920 / d.w, top = Math.max(0, Math.min(Math.round(hh - LH), Math.round(hh * frac)));
  return { html: a.html.replace('top:-0px', 'top:-' + top + 'px').replace('THE REAL E.R.P. PAGE', 'THE REAL VS CODE'), bar: '▲ <b>terminal</b> &nbsp;·&nbsp; ▼ <b>' + esc(label) + '</b>, the real editor with the Code Facts add-on (private display, throwaway profile)' }; };
cards.v1 = hold(b2.lines, [vsc('v_code', 0.30, V.file + ', line ' + V.line + ': the SQL that writes the positions'), vsc('v_hover', 0.085, 'the hover on element_transforms: ' + V.writers + ' writing, ' + V.readers + ' reading places')]);
cards.v2 = hold(b2.lines, [vsc('v_refs', 0.22, 'Find All References: ' + V.places + ' places in ' + V.files + ' files')]);
cards.v3 = hold(b2.lines, [vsc('v_savedlist', 0.0, 'Ask a saved question: ' + V.questions + ' in the starter list'), vsc('v_saved', 0.0, '@writers element_transforms: ' + V.savedRows + ' places, Enter opens one')]);
const BLD = pan('a building, the same sentence (a panel, not the app)', '<div class="big"><b>' + B.doors + '</b> doors</div><span style="font-family:\'DejaVu Sans Mono\',monospace">buildings/Duplex_extracted.db</span> · table <span style="font-family:\'DejaVu Sans Mono\',monospace">elements_meta</span>');
const b5 = seq([{ cmd: B.typed, ans: [String(B.doors)], low: QP[4], low2: BLD }]); cards.b5 = b5.stills;
const CODE = pan('one file added: ' + C.demoFile + ' (the real file, shown as text)', '<div class="m">' + C.demoSrc.trimEnd().split('\n').map(l => /UPDATE tasks/.test(l) ? '<span class="hl">' + esc(l) + '</span>' : esc(l)).join('\n') + '</div>');
const fix = (/add ("[^"]+") to the owners of (\{[^}]+\})/.exec(C.redLine) || []), REFUSED = pan('refused, with the line to add (a panel, not the app)', '<div class="big"><span class="rm">not declared</span></div>add <b>' + esc(fix[1] || '?') + '</b><br>to <span style="font-family:\'DejaVu Sans Mono\',monospace">' + esc(fix[2] || '?') + '</span> in viewer/questions.json');
const b6 = seq([{ cmd: C.typed, ans: [cut(C.redLine.trim(), CPL * 3 - 2), cut(C.red, CPL * 2 - 2)], low: CODE, low2: REFUSED }]); cards.b6 = b6.stills;
const DIFF = pan('viewer/questions.json: the one changed line (git diff)', '<div class="m"><span class="rm">- ' + esc(tail(C.minus, 100)) + '</span>\n<span class="ad">+ ' + esc(tail(C.plus, 100)) + '</span></div>');
const dn = (/declared=(\S+)/.exec(C.green) || [])[1], PASSED = pan('the check passes (a panel, not the app)', '<div class="big"><span class="ad">declared ' + esc(dn || '?') + '</span></div>The new writer is on the table\'s line. That line is what a reviewer reads.');
const b7 = seq([{ cmd: C.declareTyped, ans: [cut(C.declare, CPL * 2 - 2)], low: REFUSED, low2: DIFF }, { cmd: C.typed, ans: [cut(C.green, CPL * 2 - 2)], low: DIFF, low2: PASSED }]); cards.b7 = b7.stills;
cards.recap = [{ html: full('<div style="margin:96px 130px 0"><h1 style="font-size:52px">What you saw, ' + CO + 'in order' + CE + '</h1><div style="display:grid;grid-template-columns:300px 1fr;gap:16px 30px;margin-top:40px;font-size:30px;line-height:1.35">' +
  [['Build', 'code-facts dict'], ['Ask', 'code-facts q \'new Query("Table","where")…\'   ·   q @writers <table>'], ['Window', 'Plugins pill > Install the generated bundle, reload'], ['VS Code', 'hover a table name · Shift+F12 · Ask a saved question'], ['Contract', 'code-facts contract']].map(r => '<div style="color:' + AMB + ';font-weight:700">' + r[0] + '</div><div style="font-family:\'DejaVu Sans Mono\',monospace;font-size:26px;color:#cbd5e1">' + esc(r[1]) + '</div>').join('') +
  '</div><div style="margin-top:50px;font-size:28px;color:#e2e8f0">The guide, step by step:</div><div style="margin-top:10px;font-size:25px;color:#7dd3fc;font-family:\'DejaVu Sans Mono\',monospace">' + esc(F.guide.url) + '</div></div>'), frames: null }];
cards.trial = [{ html: full('<div class="ch" style="margin-top:330px"><div class="t1" style="font-size:72px">Still on trial. ' + CO + 'Testers are welcome.' + CE + '</div><div class="s">Please contact red1org@gmail.com</div></div>'), frames: null }];
{ const W = F.witness || {}, col = (h, li) => '<div><h2>' + h + '</h2><ul>' + li.map(x => '<li>' + x + '</li>').join('') + '</ul></div>';
  const css = '<style>.lc{margin:50px 70px 0} .lc h1{font-size:40px} .cols{display:grid;grid-template-columns:1fr 1fr 1fr;gap:34px;margin-top:24px} .cols h2{font-size:20px;color:#94a3b8;letter-spacing:3px;text-transform:uppercase;font-weight:400;margin-bottom:10px} .cols li{font-size:20px;line-height:1.34;margin:0 0 8px 20px;color:#e2e8f0} .cols code{font-family:"DejaVu Sans Mono",monospace;font-size:17px;color:#cbd5e1} .cr{position:absolute;left:70px;right:70px;bottom:70px;font-size:17px;color:#94a3b8;line-height:1.4}</style>';
  const prior = ['iDempiere <code>Query.java</code> (buildSQL :842): the Query class, ported read-only', 'iDempiere <code>TabCreateFields.java</code> :99-199 and <code>MWindow.java</code> :238-246: which columns a new window\'s grid shows, and who may open it', 'Ninja (red1\'s model maker; here <code>erp/ninja_stage.js</code>): the windows are a Ninja model, no window code', 'SQLite <code>EXPLAIN</code>: the judge of which tables a statement touches', 'VS Code\'s own hover and Find All References: the add-on only answers them'];
  const cred = ['bim-ootb pull requests #4148 to #4170 (the Code Dictionary, the cockpit, the add-on)', '<code>' + esc(W.dict || '?') + '</code>', '<code>' + esc(W.query || '?') + '</code>', '<code>' + esc(W.window || '?') + '</code>', '<code>' + esc(W.contract || '?') + '</code>', '<code>' + esc(W.vsc || '?') + '</code>'];
  const inst = /§FILM_INSTALL state=ACTIVE ms=(\d+)/.exec(SH) || [], heap = /§FILM_HEAP mb=(\d+)/.exec(SH) || [];
  const cost = ['Build the dictionary: <b>' + (G.ms / 1000).toFixed(1) + ' s</b> on this laptop, measured', 'Install the windows in the page: <b>' + (inst[1] / 1000).toFixed(1) + ' s</b>; page memory with them: <b>' + heap[1] + ' MB</b>, measured', 'Nothing reaches a user: generated on the developer\'s machine, never stored in the repository', 'Not seen by it: SQL built while the program runs (listed, not guessed)', 'Guide: <code>' + esc(F.guide.url.replace('https://', '')) + '</code>', 'MIT licence · github.com/red1oon/bim-ootb · red1org@gmail.com'];
  cards.close = [{ html: full(css + '<div class="lc"><h1>What it learned from, ' + CO + 'what proves it' + CE + ', what it costs</h1><div class="cols">' + col('prior art · read for this work', prior) + col('credentials · from the build\'s logs', cred) + col('cost · limits · licence', cost) +
    '</div><div class="cr">Key sounds: eklee and qubodup, OpenGameArt "Single Key Press Sounds", CC BY 3.0 · pictures: the real E.R.P. page and the real VS Code (headless or on a private display, on the CPU) and the commands\' own output; panels are marked as panels, and the lines on them are drawn · voice: Kokoro, on this machine</div></div>'), frames: null }]; }
// ---------------------------------------------------------------- render
(async () => {
  const br = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-gpu', '--allow-file-access-from-files', '--window-size=1920,1080'] }), pg = await br.newPage(); await pg.setViewport({ width: 1920, height: 1080 });
  const planOut = {}, made = {}; let n = 0, tall = 0, keys = 0, rets = 0, lineCards = 0, lineTotal = 0;
  for (const id of Object.keys(cards)) { planOut[id] = []; let worst = 0;
    for (const c of cards[id]) { let name = made[c.html];
      if (!name) { name = id + '_' + String(n).padStart(4, '0') + '.png'; await pg.setContent(c.html, { waitUntil: 'load' });
        const m = await pg.evaluate(() => { const imgs = [...document.images]; const t = document.querySelector('.term'); let over = 0; if (t) over = Math.max(over, t.scrollHeight - t.clientHeight);
          document.querySelectorAll('.pan, .lc, .ch').forEach(e => { const r = e.getBoundingClientRect(), lim = e.classList.contains('pan') ? e.parentElement.getBoundingClientRect().bottom : 1080; over = Math.max(over, r.bottom - lim, e.scrollWidth - e.clientWidth); });
          return { loaded: imgs.every(i => i.complete && i.naturalWidth > 0), over, lines: document.body.getAttribute('data-lines') }; });
        if (m.lines != null) { lineCards++; lineTotal += +m.lines; }
        if (!m.loaded) throw new Error('a picture of ' + id + ' did not load'); worst = Math.max(worst, m.over); await pg.screenshot({ path: path.join(out, name) }); made[c.html] = name; n++; }
      const e = { file: name }; if (c.frames != null) e.frames = c.frames; if (c.key) { e.key = c.key; c.key === 'k' ? keys++ : rets++; } planOut[id].push(e); }
    if (worst > 0) tall++; console.log('§CARD beat=' + id + ' entries=' + cards[id].length + ' overflow_px=' + Math.max(0, Math.round(worst)) + (worst > 0 ? ' TOO-TALL' : '')); }
  await br.close(); fs.writeFileSync(path.join(out, 'plan.json'), JSON.stringify(planOut, null, 1));
  console.log('§CARDS_DONE beats=' + Object.keys(planOut).length + ' stills=' + n + ' too_tall=' + tall + ' key_cues=' + keys + ' return_cues=' + rets + ' chars_per_line=' + CPL + ' rows=' + ROWS + ' font_px=' + FS + ' (one font for the whole film) query_panels_with_lines=' + lineCards + ' lines_drawn=' + lineTotal);
})().catch(e => { console.error('§CARDS_FAIL ' + (e && e.stack || e)); process.exit(1); });
