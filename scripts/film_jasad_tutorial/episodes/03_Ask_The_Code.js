// ⚠ DO NOT REMOVE — JASAD tutorial episode 3 "ask the code" (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES", table row 3; steps: ~/VSCcheatsheet.txt PART 9 steps 32-34).
// The ONE question: which functions write this table, and what does this function touch? Typed: `q @` (the saved names), `q @writers`, the same as a written iDempiere Query, `q @touches`. The editor: Code Facts: Ask a saved question.
'use strict';
const CF = 'node devtools/code-facts/code-facts.js ', QUERY = CF + "q 'new Query(\"CF_TableAccess\",\"TableName=? AND Mode=?\").setParameters(\"element_transforms\",\"W\").setSelectColumns(\"File\",\"Line\",\"FunctionName\").setOrderBy(\"File, Line\").list()' --limit 4";
exports.meta = { n: '03', stem: '03_Ask_The_Code', question: 'Which functions write this table, and what does this function touch?', coverTitle: K => 'JASAD: ' + K.CO + 'ask the code' + K.CE + '<br>by a saved name, or a Query', coverSub: 'Who writes a table · what one function touches · the way an iDempiere developer already thinks' };
exports.guideAnchor = 'a44';
exports.cmds = [{ id: 'list', typed: CF + 'q @' }, { id: 'writers', typed: CF + 'q @writers element_transforms --limit 4' }, { id: 'writers_full', typed: CF + 'q @writers element_transforms --limit 100', hidden: true }, { id: 'query', typed: QUERY }, { id: 'touches', typed: CF + 'q @touches viewer/grid_drag.js onPointerUp --limit 4' }];
exports.beats = (F, W, cap) => { const nm = F.cmds.list.shown.filter(l => /^\s*@/.test(l)).length;
  return [
  { id: 'cover', hold: 5 },
  { id: 'a1', slow: 1.5, text: 'F: What can I ask? | M: Saved questions, by name: ' + W(nm) + ' of them. Each comes with an example.', says: [['saved.names', String(nm), W(nm) + ' of them']] },
  { id: 'a2', slow: 1.5, text: 'F: Which functions write the element positions? | M: Ask by name: ' + W(F.cmds.writers.rows) + ' rows, each with its file and its line.', says: [['writers.rows', String(F.cmds.writers.rows), W(F.cmds.writers.rows) + ' rows']] },
  { id: 'a3', slow: 2, text: 'M: Or write it the way an iDempiere developer would: a Query on a table. The same answer, without the rows that only create the table.', says: [['query.fewer', 'Y', 'without the rows that only create the table']] },
  { id: 'a4', slow: 1.5, text: 'F: And what does one function touch? | M: Its tables, its fields, its tags: ' + W(F.cmds.touches.rows) + ' rows. The editor asks the same list.', says: [['touches.rows', String(F.cmds.touches.rows), W(F.cmds.touches.rows) + ' rows']] },
  { id: 'trial', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'close', hold: 9 }]; };
exports.resolvers = X => ({
  'saved.names': () => String(X.rd('cmd_list.log').split('\n').filter(l => /^\s+@/.test(l)).length),
  'writers.rows': () => X.nrows('cmd_writers.log'),
  'query.fewer': () => { const all = X.rd('cmd_writers_full.log').split('\n'), ddl = all.filter(l => /\bDDL\b/.test(l)).length, w = +X.nrows('cmd_writers_full.log'), q = +X.nrows('cmd_query.log'); return q === w - ddl && ddl > 0 ? 'Y' : 'no: ' + q + ' vs ' + w + ' - ' + ddl; },
  'touches.rows': () => X.nrows('cmd_touches.log') });
exports.checks = X => [{ name: 'the editor\'s list = the command line\'s (writers)', ok: String((X.vshots.v_saved_writers || {}).rows) === X.nrows('cmd_writers.log'), why: 'editor ' + (X.vshots.v_saved_writers || {}).rows },
  { name: 'the editor\'s list = the command line\'s (touches)', ok: String((X.vshots.v_saved_touches || {}).rows) === X.nrows('cmd_touches.log'), why: 'editor ' + (X.vshots.v_saved_touches || {}).rows },
  { name: 'the pick list holds the same count of saved questions', ok: (X.vshots.v_savedlist || {}).questions === X.rd('cmd_list.log').split('\n').filter(l => /^\s+@/.test(l)).length, why: 'editor ' + (X.vshots.v_savedlist || {}).questions }];
exports.last = F => ({ credentials: [], cost: ['A saved question is a line of a JSON file; your own go in ~/.config/code-facts/queries.json', 'The Query class is a subset written for this: a table, a where-clause with ? marks, parameters, order, columns'] });
exports.cards = (K, F, S) => { const { N, C, esc, cut, real, seq, hold, panel, LEG, LEGCSS, CPL, AMB, parseTable } = K, c = {}, s = F.shots, cl = l => cut(l, CPL * 2 - 2), body = x => x.shown.filter(l => !/^\$ /.test(l) && l.trim());
  const t1 = seq([{ cmd: F.cmds.list.typed, ans: body(F.cmds.list).map(cl), low: real('v_savedlist', 400, 36, 900, N, 'Code Facts: Ask a saved question: the same names as a pick list (' + s.v_savedlist.questions + ' questions)', null) }], [], N); c.a1 = t1.stills;
  const t2 = seq([{ cmd: F.cmds.writers.typed, ans: body(F.cmds.writers).map(cl), low: real('v_saved_writers', 560, 36, 820, N, 'the same question asked in the editor: @writers element_transforms, ' + s.v_saved_writers.rows + ' rows, Enter opens one', null) }], t1.lines, N); c.a2 = t2.stills;
  const QCSS = `<style>${LEGCSS} .qq{position:absolute;left:54px;top:118px;font-family:'DejaVu Sans Mono',monospace;font-size:30px;line-height:1.55;color:#e2e8f0;white-space:pre} .qq b{color:${AMB}} .nt{position:absolute;left:54px;right:54px;top:400px;font-size:26px;line-height:1.5;color:#cbd5e1}</style>`;
  const qp = panel(`${QCSS}${LEG('iDempiere', 'Query', 'a table, a where-clause, parameters, order, columns')}<div class="qq">new Query(<b>"CF_TableAccess"</b>, <b>"TableName=? AND Mode=?"</b>)\n  .setParameters(<b>"element_transforms"</b>, <b>"W"</b>)\n  .setSelectColumns("File", "Line", "FunctionName")\n  .setOrderBy("File, Line")\n  .list()</div><div class="nt">Mode <b>W</b> = writes data. The shortcut <b>@writers</b> also lists <b>DDL</b> rows: the statements that only create the table.</div>`, 'the Query as typed above (a panel: the Query is the typed command\'s, the highlight is drawn)');
  const t3 = seq([{ cmd: F.cmds.query.typed, ans: body(F.cmds.query).map(cl), low: real('v_saved_writers', 560, 36, 820, N, 'the shortcut\'s answer, for comparison', null), low2: qp }], t2.lines, N); c.a3 = t3.stills;
  const t4 = seq([{ cmd: F.cmds.touches.typed, ans: body(F.cmds.touches).map(cl), low: qp, low2: real('v_saved_touches', 0, 715, 1300, N, 'the editor asks the same: @touches, ' + s.v_saved_touches.rows + ' rows, listed in the Code Facts output (what the function touches)', null) }], t3.lines, N); c.a4 = t4.stills;
  return c; };
