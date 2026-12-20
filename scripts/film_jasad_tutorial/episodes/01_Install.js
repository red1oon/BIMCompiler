// ⚠ DO NOT REMOVE — JASAD tutorial episode 1 "install and open" (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES", table row 1; steps: ~/VSCcheatsheet.txt PART 0 and PART 9 step 31).
// The ONE question: how do I get it, and what do I open? Commands typed: pack, install (run for real into a throwaway profile by shoot_vsc.sh), dict. The editor shows the Extensions view, the folder, the palette.
'use strict';
exports.meta = { n: '01', stem: '01_Install', question: 'How do I get it, and what do I open?', coverTitle: K => 'JASAD: ' + K.CO + 'JS in AD' + K.CE + '<br>install and open', coverSub: 'Our JavaScript, described in an Application Dictionary: a way of reading and editing it' };
exports.guideAnchor = 'a44';
exports.cmds = [{ id: 'dict', typed: 'node devtools/code-facts/code-facts.js dict' }];
exports.facts = (F, X) => { const rd = f => X.fs.readFileSync(X.path.join(X.OUT, f), 'utf8'); const t = (/§CODE_DICT app=viewer\+modeller\+erp files=(\d+)/.exec(rd('cmd_dict.log')) || [])[1]; F.dict = { files: +t };
  F.pack = { line: rd('cmd_pack.log').split('\n').find(l => /^§CODEFACTS_PACK/.test(l)) || '' }; F.install = { lines: rd('cmd_install.log').split('\n').filter(l => l.trim() && !/^\$ /.test(l) && !/^§EXIT/.test(l)) }; };
exports.beats = (F, W, cap) => [
  { id: 'cover', hold: 5 },
  { id: 'i0', slow: 1.5, text: 'F: What is JASAD? | M: JASAD: J S in A D. Our JavaScript, described in an Application Dictionary. A way of reading and editing it. No assistant inside: a dictionary, a checker, and questions.', says: [] },
  { id: 'i1', slow: 1, text: 'F: How do I get it? | M: Pack the add-on from the repository.', says: [] },
  { id: 'i2', slow: 1.5, text: 'M: Install it. VS Code lists it: BIM DevTools: Code Facts.', says: [['ext.listed', 'Y', 'BIM DevTools: Code Facts']] },
  { id: 'i3', slow: 1.5, text: 'F: And what do I open? | M: The bim-ootb folder, the project root, with devtools in it. Any file of the viewer, the modeller or the E. R. P. will do.', says: [] },
  { id: 'i4', slow: 1.5, text: 'M: Then build the dictionary, once. It reads ' + W(F.dict.files) + ' files.', says: [['dict.files', String(F.dict.files), W(F.dict.files) + ' files']] },
  { id: 'i5', slow: 2, text: 'F: And then? | M: Every command starts with Code Facts, in the palette. ' + (cap ? cap(W(F.shots.e_palette.commands)) : W(F.shots.e_palette.commands)) + ' commands. The next episodes use them in turn.', says: [['ext.commands', String(F.shots.e_palette.commands), cap(W(F.shots.e_palette.commands)) + ' commands']] },
  { id: 'trial', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'close', hold: 9 }
];
exports.resolvers = X => ({
  'ext.listed': () => { const e = X.vshots.e_ext || {}; return /successfully installed/i.test(X.rd('cmd_install.log')) && /Code Facts/.test((e.rows || []).join('|')) && /ext\d*\/bim-devtools\.code-facts/.test(e.from || '') ? 'Y' : 'N'; },
  'dict.files': () => (/§CODE_DICT app=viewer\+modeller\+erp files=(\d+)/.exec(X.rd('cmd_dict.log')) || [])[1],
  'ext.commands': () => String((X.vshots.e_palette || {}).commands)
});
exports.checks = X => [{ name: 'the add-on ran from the INSTALLED copy, not from the repo', ok: /ext\/bim-devtools\.code-facts/.test(X.rd('shots_vsc.log')) || /vscode01\/ext/.test(X.rd('shots_vsc.log')), why: 'FILM_CODEFACTS from=' },
  { name: 'the pack line is there', ok: /§CODEFACTS_PACK/.test(X.rd('cmd_pack.log')), why: '' }];
exports.credentials = F => [];
exports.last = F => ({ credentials: [], cost: ['Pack the add-on: plain JS, no npm, no network (76 KB file)'] });
exports.cards = (K, F, S) => { const { N, C, esc, cut, real, seq, hold, panel, LEG, LEGCSS, CPL, AMB } = K, c = {};
  const PCSS = `<style>${LEGCSS} .st{position:absolute;left:54px;right:54px;top:118px;font-size:34px;line-height:1.5;color:#e2e8f0} .st b{color:${AMB}} .st .m{font-family:'DejaVu Sans Mono',monospace;font-size:25px;color:#cbd5e1;white-space:pre-wrap;margin-top:14px}
   .tri{display:flex;gap:30px;margin-top:20px} .tri div{flex:1;border:3px solid #334155;border-radius:14px;padding:18px 22px;background:#0b1220;font-size:28px;line-height:1.4} .tri h4{font-size:20px;letter-spacing:2px;text-transform:uppercase;color:#94a3b8;font-weight:400;margin-bottom:8px}</style>`;
  const idea = panel(`${PCSS}${LEG('JASAD', 'JS in AD', 'a way of reading and editing our JavaScript')}<div class="st"><div class="tri"><div><h4>1 · the code</h4>plain <b>JavaScript</b>, three apps: the viewer, the modeller, the E. R. P.</div><div><h4>2 · the dictionary</h4>the code described as <b>tables</b>: its statements, its fields, its functions</div><div><h4>3 · questions</h4>asked the iDempiere way: <b>a Query on a table</b>, or a saved name</div></div><div class="m" style="margin-top:26px">No assistant is inside it: a dictionary, a checker and questions.</div></div>`, 'what JASAD is (a panel: the words are the series\' own; nothing here is a measurement)');
  c.i0 = hold([], [idea], N);
  const packAns = [cut(F.pack.line, CPL * 2 - 2)];
  const packPanel = panel(`${PCSS}${LEG('Step', '1 · Pack', 'node devtools/vscode/pack.js')}<div class="st">One file comes out: the add-on, <b>code-facts-0.1.0.vsix</b>.<div class="m">${esc(F.pack.line.replace(/ file=\S*\//, ' file=…/'))}</div></div>`, 'the pack command\'s own line (a panel: the line is the command\'s, the frame is drawn)');
  const s1 = seq([{ cmd: 'node devtools/vscode/pack.js', ans: packAns, low: packPanel }], [], N); c.i1 = s1.stills;
  const inst = F.install.lines.filter(l => !/^\(node:|^\(Use `code/.test(l)).map(l => cut(l, CPL * 2 - 2));
  const s2 = seq([{ cmd: 'code --install-extension devtools/vscode/dist/code-facts-0.1.0.vsix', ans: inst, low: packPanel, low2: real('e_ext', 0, 36, 1000, N, 'the Extensions view, searched @installed Code Facts: ' + (F.shots.e_ext.rows[0] || '').slice(0, 60), null) }], s1.lines, N); c.i2 = s2.stills;
  c.i3 = hold(s2.lines, [real('e_open', 0, 60, 1500, C, 'the folder is open: devtools/vscode/pack.js shown in the Explorer', null)], C);
  const d = F.cmds.dict.shown, dl = d.slice(-4).map(l => cut(l, CPL * 2 - 2));
  const s4 = seq([{ cmd: F.cmds.dict.typed, ans: dl, low: real('e_open', 0, 60, 1300, N, 'the folder is open', null), low2: real('e_open', 0, 60, 1300, N, 'the last lines of the command\'s output (a terminal scrolls: the dictionary build prints about a thousand lines)', null) }], s2.lines, N); c.i4 = s4.stills;
  c.i5 = hold(s4.lines, [real('e_palette', 560, 36, 800, C, 'Ctrl+Shift+P, then Code Facts: the commands of the add-on', null)], C);
  return c; };
