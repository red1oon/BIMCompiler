// ⚠ DO NOT REMOVE — JASAD tutorial episode 4 "the outline" (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES", table row 4; steps: ~/VSCcheatsheet.txt PART 9 step 40).
// The ONE question: what does this function do, step by step? Typed: `q @outline … --limit 8`, then the same filtered to the step that writes. Editor: Outline of the function under the cursor, arrow keys, Enter.
'use strict';
const CF = 'node devtools/code-facts/code-facts.js ';
exports.meta = { n: '04', stem: '04_Outline', question: 'What does this function do, step by step?', coverTitle: K => 'JASAD: ' + K.CO + 'the outline' + K.CE + '<br>of one function', coverSub: 'Its steps in order: conditions, loops, calls, returns, and what each step touches' };
exports.guideAnchor = 'a44';
exports.cmds = [{ id: 'outline', typed: CF + 'q @outline viewer/grid_drag.js onPointerUp --limit 8' }, { id: 'outline_full', typed: CF + 'q @outline viewer/grid_drag.js onPointerUp --limit 100' },
  { id: 'writes', typed: CF + "q @outline viewer/grid_drag.js onPointerUp --limit 100 | grep 'W table'" }];
exports.beats = (F, W, cap) => { const r = F.cmds.outline.rows;
  return [
  { id: 'cover', hold: 5 },
  { id: 'o1', slow: 1.5, text: 'F: What does on pointer up do, when the mouse is let go? | M: Do not read it all at once. Ask for its steps, in order: ' + W(r) + ' rows.', says: [['outline.rows', String(r), W(r) + ' rows']] },
  { id: 'o2', slow: 3, text: 'M: A dot for each level of depth: a condition, then a loop, then a try. And beside a step, what it touches. This step writes a table.', says: [['outline.writes', 'Y', 'writes a table']] },
  { id: 'o3', slow: 5, text: 'F: And inside the editor? | M: The same rows, under the cursor. Move down to the step that writes, press Enter, and you are on its line.', says: [['pick.same', 'Y', 'The same rows'], ['jump.landed', 'Y', 'you are on its line']] },
  { id: 'trial', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'close', hold: 9 }]; };
exports.resolvers = X => ({
  'outline.rows': () => X.nrows('cmd_outline.log'),
  'outline.writes': () => { const l = X.rd('cmd_writes.log').split('\n').filter(x => /W table element_transforms/.test(x)); return l.length === 1 && /UPDATE element_transforms/.test(l[0]) ? 'Y' : 'N (' + l.length + ')'; },
  'pick.same': () => String((X.vshots.o_pick || {}).rows) === X.nrows('cmd_outline.log') && (X.vshots.o_pick || {}).fn === 'onPointerUp' ? 'Y' : 'N',
  'jump.landed': () => { const j = X.vshots.o_jump || {}, s = X.vshots.o_sel || {}; return j.landed_line === j.expected_line && j.expected_line === +s.line && /UPDATE element_transforms/.test(j.text) ? 'Y' : 'N'; } });
exports.checks = X => [{ name: 'the writing step of the strip is the one the editor selected', ok: new RegExp('^' + (X.vshots.o_sel || {}).line + '\\s').test((X.rd('cmd_writes.log').split('\n').find(l => /^\d+\s/.test(l)) || '')), why: 'line ' + (X.vshots.o_sel || {}).line }];
exports.last = F => ({ credentials: [], cost: ['The outline is built from the file text, never run; a function in no named function (top-level code) says so'] });
exports.cards = (K, F, S) => { const { N, C, esc, cut, real, seq, hold, CPL } = K, c = {}, s = F.shots, cl = l => cut(l, CPL * 2 - 2), body = x => x.shown.filter(l => !/^\$ /.test(l) && l.trim());
  const t1 = seq([{ cmd: F.cmds.outline.typed, ans: body(F.cmds.outline).map(cl), low: real('o_code', 0, 70, 1400, N, 'viewer/grid_drag.js: ' + s.o_code.fn + ', ' + (s.o_code.endLine - s.o_code.line + 1) + ' lines, the real file: read it all, or ask for its steps', null) }], [], N); c.o1 = t1.stills;
  const t2 = seq([{ cmd: F.cmds.writes.typed, ans: body(F.cmds.writes).map(cl), low: real('o_code', 0, 70, 1400, N, 'the one step that writes a table, found by the command line', null) }], t1.lines, N); c.o2 = t2.stills;
  c.o3 = hold(t2.lines, [real('o_pick', 560, 36, 800, N, 'Ctrl+Shift+P, Outline of the function under the cursor: ' + s.o_pick.rows + ' rows, the same', null), real('o_sel', 560, 250, 800, N, 'arrow keys down to the step that writes (line ' + s.o_sel.line + ')', null), real('o_jump', 0, 380, 1500, N, 'Enter: the editor is on line ' + s.o_jump.landed_line + ', the step that writes element_transforms', null)], N);
  return c; };
