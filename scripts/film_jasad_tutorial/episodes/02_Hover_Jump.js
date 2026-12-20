// ⚠ DO NOT REMOVE — JASAD tutorial episode 2 "hover and jump" (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES", table row 2; steps: ~/VSCcheatsheet.txt PART 1 steps 1-3 and PART 3 step 25).
// The ONE question: where is this field of the shared object set, and who else uses it? The strip types the command-line twin (`where`), the editor shows the hover, F12, Shift+F12 and the PHANTOM hover.
'use strict';
exports.meta = { n: '02', stem: '02_Hover_Jump', question: 'Where is this field set, and who else uses it?', coverTitle: K => 'JASAD: ' + K.CO + 'hover and jump' + K.CE + '<br>on a field of the shared object', coverSub: 'Hover shows the one write and the many reads · F12 goes there · Shift+F12 lists every place' };
exports.guideAnchor = 'a44';
const CF = 'node devtools/code-facts/code-facts.js ';
exports.cmds = [{ id: 'where_db', typed: CF + 'where db' }, { id: 'where_ph', typed: CF + 'where _applyViewFilter' }];
exports.beats = (F, W, cap) => { const h = F.shots.h_hover, m = /(\d+) writes · (\d+) reads/.exec(h.hover) || [], r = F.shots.h_refs;
  return [
  { id: 'cover', hold: 5 },
  { id: 'h1', slow: 1.5, text: 'F: Where is this field set? | M: Hover it. Written in one place, read in many: ' + W(+m[1]) + ' writes.', says: [['hover.writes', m[1], W(+m[1]) + ' writes']] },
  { id: 'h2', slow: 1.5, text: 'M: F12 takes you to the write. The code writes it as A dot db, and reads it as APP dot db: a plain search finds nothing.', says: [['def.landed', 'Y', 'F12 takes you to the write']] },
  { id: 'h3', slow: 2, text: 'M: Alt left brings you back. Shift F12 lists every place, under any spelling: ' + W(r.places) + ' places.', says: [['refs.places', String(r.places), W(r.places) + ' places']] },
  { id: 'h4', slow: 2, text: 'F: And a field nothing sets? | M: The hover says phantom: read, never written. Do not build on it.', says: [['phantom', 'Y', 'phantom']] },
  { id: 'trial', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'close', hold: 9 }]; };
exports.resolvers = X => ({
  'hover.writes': () => { const a = (/(\d+) writes/.exec((X.vshots.h_hover || {}).hover || '') || [])[1], b = (/(\d+) writes/.exec(X.rd('cmd_where_db.log')) || [])[1]; return a === b ? a : 'hover ' + a + ' vs command ' + b; },
  'def.landed': () => { const d = X.vshots.h_def || {}, w = /written at (\S+):(\d+)/.exec(X.rd('cmd_where_db.log')) || []; return d.landed && d.landed.file === w[1] && String(d.landed.line) === w[2] && d.provider && d.provider.line === d.landed.line && /\bA\.db\s*=/.test(d.landed.text) ? 'Y' : 'N'; },
  'refs.places': () => String((X.vshots.h_refs || {}).places),
  'phantom': () => (X.vshots.h_phantom || {}).phantom && /PHANTOM/.test(X.rd('cmd_where_ph.log')) ? 'Y' : 'N' });
exports.checks = X => [{ name: 'the cursor stood on the field in the file the sheet names', ok: (X.vshots.h_hover || {}).file === 'viewer/cost_panel.js' && /APP\.db/.test((X.vshots.h_hover || {}).text || ''), why: '' }, { name: 'Alt+Left came back to cost_panel.js', ok: (X.vshots.h_back || {}).file === 'viewer/cost_panel.js', why: '' }];
exports.last = F => ({ credentials: [], cost: ['The index behind the hover is built from the repo\'s own files in the background; a stale one says so (the hover reads "index stale - hover again in a few seconds")', 'The hover is a provider of VS Code\'s own: the same numbers by command line as in the editor'] });
exports.cards = (K, F, S) => { const { N, C, esc, cut, real, seq, hold, CPL } = K, c = {}, s = F.shots;
  const t1 = seq([{ cmd: F.cmds.where_db.typed, ans: F.cmds.where_db.shown.map(l => cut(l, CPL * 2 - 2)), low: real('h_hover', 200, 440, 1100, N, 'hover on db in APP.db, viewer/cost_panel.js: the same answer from the same index', null) }], [], N); c.h1 = t1.stills;
  c.h2 = hold(t1.lines, [real('h_def', 0, 190, 1400, N, 'press F12 on the same db: viewer/city.js opens at ' + s.h_def.landed.file + ':' + s.h_def.landed.line + ' (the write; spelled A.db there)', null)], N);
  c.h3 = hold(t1.lines, [real('h_refs', 0, 360, 1920, C, 'Alt+Left back, then Shift+F12 on db: every place the field is written and read, under any spelling (' + s.h_refs.places + ' places in ' + s.h_refs.files + ' files)', null)], C);
  const t4 = seq([{ cmd: F.cmds.where_ph.typed, ans: F.cmds.where_ph.shown.map(l => cut(l, CPL * 2 - 2)), low: real('h_phantom', 250, 430, 1100, N, 'hover on _applyViewFilter, viewer/panels.js: PHANTOM, read and never written (F12 does nothing, on purpose)', null) }], t1.lines, N); c.h4 = t4.stills;
  return c; };
