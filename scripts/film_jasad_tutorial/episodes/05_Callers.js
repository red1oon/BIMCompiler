// ⚠ DO NOT REMOVE — JASAD tutorial episode 5 "who calls it, what does it call" (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES", table row 5; steps: ~/VSCcheatsheet.txt PART 9 step 41).
// The ONE question: who calls this, and what does it call? Typed: `q @callers cascadeElements`, `q @calls-of … onPointerUp --limit 3`, `q @callers onPointerUp` and the grep that finds how the mouse is wired to it.
'use strict';
const CF = 'node devtools/code-facts/code-facts.js ';
exports.meta = { n: '05', stem: '05_Callers', question: 'Who calls this function, and what does it call?', coverTitle: K => 'JASAD: ' + K.CO + 'who calls it' + K.CE + '<br>and what it calls', coverSub: 'Every call the text proves, followed to its target · an empty answer is not "nobody"' };
exports.guideAnchor = 'a44';
exports.cmds = [{ id: 'callers', typed: CF + 'q @callers cascadeElements' }, { id: 'callsof', typed: CF + 'q @calls-of viewer/grid_drag.js onPointerUp --limit 3' }, { id: 'callers_up', typed: CF + 'q @callers onPointerUp' },
  { id: 'wire', typed: "grep -n \"addEventListener('pointerup', onPointerUp)\" viewer/grid_drag.js" }];
exports.beats = (F, W, cap) => [
  { id: 'cover', hold: 5 },
  { id: 'k1', slow: 1.5, text: 'F: Who calls cascade elements? | M: Ask for its callers: ' + W(F.cmds.callers.rows) + ' places, each with its file and its line.', says: [['callers.rows', String(F.cmds.callers.rows), W(F.cmds.callers.rows) + ' places']] },
  { id: 'k2', slow: 2, text: 'M: In the editor, the same list, under the cursor. Pick one, and you are on the call.', says: [['pick.same', 'Y', 'the same list'], ['jump.landed', 'Y', 'you are on the call']] },
  { id: 'k3', slow: 2, text: 'F: And what does on pointer up call? | M: Every call, followed to the function it lands on: ' + W(F.cmds.callsof.rows) + ' rows.', says: [['calls.rows', String(F.cmds.callsof.rows), W(F.cmds.callsof.rows) + ' rows']] },
  { id: 'k4', slow: 3, text: 'F: And who calls on pointer up? | M: No row. That does not mean nobody calls it: the mouse is wired to it, here. A function handed over as a value is not a call the text proves.', says: [['callers.up_empty', 'Y', 'No row'], ['wire.found', 'Y', 'the mouse is wired to it']] },
  { id: 'trial', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'close', hold: 9 }];
exports.resolvers = X => ({
  'callers.rows': () => X.nrows('cmd_callers.log'),
  'pick.same': () => String((X.vshots.c_pick || {}).rows) === X.nrows('cmd_callers.log') && (X.vshots.c_pick || {}).fn === 'cascadeElements' ? 'Y' : 'N',
  'jump.landed': () => { const j = X.vshots.c_jump || {}, w = X.rd('cmd_callers.log').split('\n').filter(l => /^viewer\/grid_drag\.js\s+\d+/.test(l)).map(l => l.split(/\s+/)[1]); return j.landed_line === j.expected_line && w.includes(String(j.landed_line)) && /cascadeElements\(/.test(j.text) ? 'Y' : 'N'; },
  'calls.rows': () => X.nrows('cmd_callsof.log'),
  'callers.up_empty': () => X.nrows('cmd_callers_up.log') === '0' && (X.vshots.c_none || {}).rows === 0 ? 'Y' : 'N',
  'wire.found': () => /^\d+:\s*canvas\.addEventListener\('pointerup', onPointerUp\)/m.test(X.rd('cmd_wire.log')) ? 'Y' : 'N' });
exports.checks = X => [{ name: 'the editor\'s wiring line is the grep\'s line', ok: new RegExp('^' + (X.vshots.c_wire || {}).line + ':').test(X.rd('cmd_wire.log').split('\n').find(l => /^\d+:/.test(l)) || ''), why: 'line ' + (X.vshots.c_wire || {}).line }, { name: 'the editor showed its own "no call the text proves" message', ok: /no call to onPointerUp that the text proves/.test((X.vshots.c_none || {}).message || ''), why: JSON.stringify((X.vshots.c_none || {}).message || '').slice(0, 80) }];
exports.last = F => ({ credentials: [], cost: ['Calls are followed only where the text proves the target; a call through a variable, a method of an object or an event is not guessed (the dictionary counts what it could not follow)'] });
exports.cards = (K, F, S) => { const { N, C, esc, cut, real, seq, hold, CPL } = K, c = {}, s = F.shots, cl = l => cut(l, CPL * 2 - 2), body = x => x.shown.filter(l => !/^\$ /.test(l) && l.trim());
  const t1 = seq([{ cmd: F.cmds.callers.typed, ans: body(F.cmds.callers).map(cl), low: real('c_pick', 400, 36, 900, N, 'Ctrl+Shift+P, Who calls the function under the cursor: the cursor is in cascadeElements, ' + s.c_pick.rows + ' rows', null) }], [], N); c.k1 = t1.stills;
  c.k2 = hold(t1.lines, [real('c_pick', 400, 36, 900, N, 'the pick list: ' + s.c_pick.list, null), real('c_jump', 0, 300, 1500, N, 'arrow down, Enter: the editor is on ' + s.c_jump.expected_fn + ', line ' + s.c_jump.landed_line + ', the call', null)], N);
  const t3 = seq([{ cmd: F.cmds.callsof.typed, ans: body(F.cmds.callsof).map(cl), low: real('c_jump', 0, 300, 1500, N, 'onPointerUp calls cascadeElements here: the first row of the answer lands in the same file', null) }], t1.lines, N); c.k3 = t3.stills;
  const t4 = seq([{ cmd: F.cmds.callers_up.typed, ans: body(F.cmds.callers_up).map(cl), low: real('c_none', 1000, 830, 920, N, 'cursor in onPointerUp: the editor says it too (its own message)', null), low2: real('c_none', 1000, 830, 920, N, 'the editor\'s own message: no call to onPointerUp that the text proves', null) },
    { cmd: F.cmds.wire.typed, ans: body(F.cmds.wire).map(cl), low: real('c_wire', 0, 300, 1500, N, 'viewer/grid_drag.js line ' + s.c_wire.line + ': the line that wires the mouse to onPointerUp (the same line the grep found)', null) }], t3.lines, N); c.k4 = t4.stills;
  return c; };
