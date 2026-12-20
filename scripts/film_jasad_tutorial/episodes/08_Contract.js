// ⚠ DO NOT REMOVE — JASAD tutorial episode 8 "the writers contract" (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES", table row 8; steps: ~/VSCcheatsheet.txt PART 9 step 38; the demo is Film 9's: scripts/film_code_dictionary/facts.js).
// The ONE question: how is a second writer of a table stopped? Typed, and RUN for real in the worktree OOTB (a scratch file added with `git add`, removed again by `git reset --hard` at the end; nothing is committed): the contract PASS, a file that writes the
// tasks table, the contract FAIL naming the one line to add, `gen_code_dict.js --app viewer --declare`, the one word added in viewer/questions.json, the contract PASS. No editor in this episode.
'use strict';
const CF = 'node devtools/code-facts/code-facts.js ', DEMO = 'viewer/zz_second_writer_demo.js', GREP = "grep -E 'UNDECLARED|§TABLE_CONTRACT app'";
exports.meta = { n: '08', stem: '08_Contract', question: 'How is a second writer of a table stopped?', coverTitle: K => 'JASAD: ' + K.CO + 'the writers contract' + K.CE + '<br>the safety net', coverSub: 'Each table lists the files allowed to write it · a new writer is refused, with the one line to add' };
exports.guideAnchor = 'a44';
exports.cmds = [
  { id: 'c0', typed: CF + 'contract --app viewer | ' + GREP.replace('UNDECLARED|', '') },
  { id: 'c1', typed: "printf 'function renameTask(db, id, name) {\\n  db.run(\"UPDATE tasks SET name = ? WHERE task_id = ?\", [name, id]);\\n}\\n' > " + DEMO + ' && git add ' + DEMO + ' && cat ' + DEMO },
  { id: 'c2', typed: CF + 'contract --app viewer | ' + GREP },
  { id: 'c2x', typed: CF + 'contract --app viewer > /dev/null 2>&1; echo "contract exit code: $?"', hidden: true },
  { id: 'c3', typed: 'node scripts/gen_code_dict.js --app viewer --declare | grep DECLARE' },
  { id: 'c4', typed: "git diff -U0 --word-diff=porcelain --word-diff-regex='\"[^\"]+\"' -- viewer/questions.json | grep '^+\"'" },
  { id: 'c5', typed: CF + 'contract --app viewer | ' + GREP.replace('UNDECLARED|', ''), post: 'git reset -q --hard; rm -f ' + DEMO }];
exports.facts = (F, X) => { const g = X.bash('git show HEAD:viewer/questions.json', X.ROOT).stdout.split('\n').find(l => /"writes tasks"/.test(l)) || ''; F.tasksLine = g.trim().replace(/,$/, ''); F.demoSrc = X.fs.readFileSync(X.path.join(X.OUT, 'cmd_c1.log'), 'utf8').split('\n').filter(l => !/^\$ |^§EXIT/.test(l)).join('\n').trim();
  F.clean = X.bash('git status --short | grep -v node_modules | head -3', X.ROOT).stdout.trim(); X.say('§FACT_CLEAN tree after the demo: ' + (F.clean || 'clean (the scratch file and the staged change are gone)')); };
const num = (txt, re) => { const m = re.exec(txt); return m ? m.slice(1) : []; };
exports.beats = (F, W, cap) => { const d = num(F.cmds.c0.shown.join('\n'), /declared=(\d+)\/(\d+)/)[0];
  return [
  { id: 'cover', hold: 5 },
  { id: 'k1', slow: 2, text: 'F: What if someone adds a second writer of a table, by mistake? | M: Each table has a line: the files allowed to write it. Today the check is green: ' + W(+d) + ' writers, all declared.', says: [['contract.declared', d, W(+d) + ' writers']] },
  { id: 'k2', slow: 1.5, text: 'M: Now a new file starts to write the tasks table.', says: [['demo.writes_tasks', 'Y', 'write the tasks table']] },
  { id: 'k3', slow: 2.5, text: 'M: The check refuses it. It names the file, the table, and the one line to add.', says: [['contract.red', 'Y', 'The check refuses it']] },
  { id: 'k4', slow: 2.5, text: 'M: Declare it, and the diff shows the reviewer one thing added: that file, on that table\'s line.', says: [['diff.one', 'Y', 'one thing added']] },
  { id: 'k5', slow: 2, text: 'M: And the check is green again.', says: [['contract.green', 'Y', 'green again']] },
  { id: 'trial', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'close', hold: 9 }]; };
exports.resolvers = X => ({
  'contract.declared': () => { const m = /declared=(\d+)\/(\d+).*verdict=PASS/.exec(X.rd('cmd_c0.log')); return m && m[1] === m[2] ? m[1] : 'not all declared'; },
  'demo.writes_tasks': () => /UPDATE tasks SET/.test(X.rd('cmd_c1.log')) ? 'Y' : 'N',
  'contract.red': () => { const t = X.rd('cmd_c2.log'); return new RegExp('UNDECLARED writer: ' + DEMO.replace(/\./g, '\\.') + ' writes tasks').test(t) && /verdict=FAIL/.test(t) && /undeclared=1/.test(t) && /contract exit code: 1/.test(X.rd('cmd_c2x.log')) ? 'Y' : 'N'; },
  'diff.one': () => { const l = X.rd('cmd_c4.log').split('\n').filter(x => /^\+"/.test(x)); return l.length === 1 && l[0] === '+"' + DEMO + '"' ? 'Y' : 'N (' + l.length + ')'; },
  'contract.green': () => { const t = X.rd('cmd_c5.log'), a = /declared=(\d+)\/(\d+)/.exec(t), b = /declared=(\d+)\/(\d+)/.exec(X.rd('cmd_c0.log')); return a && a[1] === a[2] && +a[1] === +b[1] + 1 && /verdict=PASS/.test(t) ? 'Y' : 'N'; } });
exports.checks = X => [{ name: 'the scratch change is gone from the tree after the demo', ok: !(X.F.clean || '').trim(), why: JSON.stringify(X.F.clean || '') }, { name: 'the FAIL is a real failing run (planted file only: 107 before, one undeclared)', ok: /undeclared=1/.test(X.rd('cmd_c2.log')) && /undeclared=0/.test(X.rd('cmd_c0.log')), why: '' }];
exports.last = F => ({ credentials: [], cost: ['The contract check needs no building database and no network; it reads the tree', 'The demo file is added and removed in a throwaway worktree; nothing is committed or pushed'] });
exports.cards = (K, F, S) => { const { N, esc, cut, seq, hold, panel, LEG, LEGCSS, CPL, AMB, RED } = K, c = {}, cl = l => cut(l, CPL * 2 - 2), body = x => x.shown.filter(l => !/^\$ /.test(l) && l.trim());
  const CSS = `<style>${LEGCSS} .jl{position:absolute;left:54px;right:54px;font-family:'DejaVu Sans Mono',monospace;font-size:24px;line-height:1.5;color:#cbd5e1;white-space:pre-wrap;word-break:break-all} .jl b{color:${AMB}} .jl .new{color:#0b0f17;background:${AMB};font-weight:700;padding:0 6px;border-radius:5px} .jl .bad{color:${RED};font-weight:700} .cap{position:absolute;left:54px;right:54px;font-size:26px;line-height:1.5;color:#e2e8f0}</style>`;
  const tl = JSON.parse(F.tasksLine), own = tl.owners.map(o => esc(o)).join('\n  '), newOwn = tl.owners.map(o => esc(o)).concat(['<span class="new">' + esc(DEMO) + '</span>']).join('\n  ');
  const st = [
    panel(`${CSS}${LEG('The', 'Contract', 'viewer/questions.json: one line per table')}<div class="jl" style="top:118px">{"question":"<b>writes ${esc(F.tasksLine.match(/writes (\w+)/)[1])}</b>","owners":[\n  ${own}\n]}</div><div class="cap" style="top:400px">The files allowed to write the table, on its line. A reviewer reads this file.</div>`, 'the real line of viewer/questions.json (a panel: the text is the file\'s own, read at the commit)'),
    panel(`${CSS}${LEG('A new', 'Writer', DEMO)}<div class="jl" style="top:118px">${esc(F.demoSrc.split('\n').slice(0, 3).join('\n'))}</div><div class="cap" style="top:330px">A file that is <b>not</b> on the line above writes the same table. <span class="bad">Refused</span>: the check names the file, the table, and the line to change.</div>`, 'the scratch file the command line made (a panel: the text is the file\'s own)'),
    panel(`${CSS}${LEG('One', 'Line', 'what the reviewer reads in the diff')}<div class="jl" style="top:118px">{"question":"writes tasks","owners":[\n  ${newOwn}\n]}</div><div class="cap" style="top:420px">One word added: the new writer, on the table's line. If it should write the table, say why in the pull request.</div>`, 'the line after --declare (a panel: the highlight is drawn, the words are the file\'s own)')];
  const t0 = seq([{ cmd: F.cmds.c0.typed, ans: body(F.cmds.c0).map(cl), low: st[0] }], [], N); c.k1 = t0.stills;
  const t1 = seq([{ cmd: F.cmds.c1.typed, ans: body(F.cmds.c1).map(cl), low: st[0], low2: st[1] }], t0.lines, N); c.k2 = t1.stills;
  const t2 = seq([{ cmd: F.cmds.c2.typed, ans: body(F.cmds.c2).map(cl), low: st[1] }], t1.lines, N); c.k3 = t2.stills;
  const t3 = seq([{ cmd: F.cmds.c3.typed, ans: body(F.cmds.c3).map(cl), low: st[1], low2: st[1] }, { cmd: F.cmds.c4.typed, ans: body(F.cmds.c4).map(cl), low: st[1], low2: st[2] }], t2.lines, N); c.k4 = t3.stills;
  const t5 = seq([{ cmd: F.cmds.c5.typed, ans: body(F.cmds.c5).map(cl), low: st[2] }], t3.lines, N); c.k5 = t5.stills;
  return c; };
