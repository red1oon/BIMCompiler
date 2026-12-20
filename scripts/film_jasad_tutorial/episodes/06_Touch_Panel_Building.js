// ⚠ DO NOT REMOVE — JASAD tutorial episode 6 "the touch panel: the building picture" (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES", table row 6; steps: ~/VSCcheatsheet.txt PART 9 step 42; the card code is Film 10's, scripts/film_touch_panel/cards.js).
// The ONE question: what would this function touch on a building? The command typed into the palette (the strip), the real panel beside the code, the cursor moved into a writer, a reader and a function that touches nothing. Nothing is run.
'use strict';
const cp = require('child_process'), path = require('path');
exports.meta = { n: '06', stem: '06_Touch_Panel_Building', question: 'What would this function touch on a building?', coverTitle: K => 'JASAD: ' + K.CO + 'the touch panel' + K.CE + '<br>the building picture', coverSub: 'Orange: it writes · blue: it reads · nothing lit: it touches nothing the picture knows · nothing is run' };
exports.guideAnchor = 'a45';
exports.cmds = [{ id: 'touches_up', typed: 'node devtools/code-facts/code-facts.js q @touches viewer/grid_drag.js onPointerUp --limit 100', hidden: true }];
exports.facts = (F, X) => { F.panel = { up: F.shots.p_up, casc: F.shots.p_casc, strat: F.shots.p_strat, off: F.shots.p_off, palette: F.shots.p_palette }; };
exports.beats = (F, W, cap) => { const P = F.panel;
  return [
  { id: 'cover', hold: 5 },
  { id: 'p1', slow: 2, text: 'F: What would this function touch on a building? | M: One command, from the palette. A panel opens beside the code, and follows the cursor.', says: [['vsc.palette', 'Y', 'One command, from the palette']] },
  { id: 'p2', lay: 'c', slow: 3, text: 'M: Orange means writes. The one table written, element transforms, lights ' + W(P.up.litWrites) + ' tiles: it moves every kind of element.', says: [['panel.up.lit', String(P.up.litWrites), W(P.up.litWrites) + ' tiles']] },
  { id: 'p3', lay: 'c', slow: 2.5, text: 'F: And a function that only reads? | M: Cursor in cascade elements: blue. It reads ' + W(P.casc.tableRows) + ' tables, and writes none.', says: [['panel.casc.tables', String(P.casc.tableRows), W(P.casc.tableRows) + ' tables']] },
  { id: 'p4', lay: 'c', slow: 2.5, text: 'F: And one that touches nothing? | M: Nothing lights. The panel says so, and offers its ' + W(P.strat.steps) + ' steps.', says: [['panel.strat.steps', String(P.strat.steps), W(P.strat.steps) + ' steps']] },
  { id: 'p5', lay: 'c', slow: 3, text: 'F: What has no tile? | M: A shared field, a log line: they cannot be drawn. They are listed, never dropped: ' + W(P.up.off) + ' rows. And nothing is run: the panel shows what the code would touch.', says: [['panel.up.off', String(P.up.off), W(P.up.off) + ' rows']] },
  { id: 'trial', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'close', hold: 9 }]; };
exports.resolvers = X => ({
  'vsc.palette': () => /Show what this function touches/.test((X.vshots.p_palette || {}).top_item || '') ? 'Y' : 'N',
  'panel.up.lit': () => { const u = X.vshots.p_up || {}; return u.fn === 'onPointerUp' && u.litWrites > 0 && u.litReads === 0 && u.tableRows === 1 ? String(u.litWrites) : 'not writes-only'; },
  'panel.casc.tables': () => { const c = X.vshots.p_casc || {}; return c.fn === 'cascadeElements' && c.litReads > 0 && c.litWrites === 0 ? String(c.tableRows) : 'not reads-only'; },
  'panel.strat.steps': () => { const c = X.vshots.p_strat || {}; return c.fn === 'applyStrategy' && c.lit === 0 && /touches no table/.test(c.msg || '') ? String(c.steps) : 'something is lit or no message'; },
  'panel.up.off': () => { const u = X.vshots.p_up || {}, o = X.vshots.p_off || {}; return u.off === o.off && u.off + u.tableRows === u.rows ? String(u.off) : 'off + table rows != rows'; } });
exports.checks = X => [{ name: 'the panel on onPointerUp has as many rows as @touches (the editor = the command line)', ok: String((X.vshots.p_up || {}).rows) === X.nrows('cmd_touches_up.log'), why: 'panel ' + (X.vshots.p_up || {}).rows + ' command ' + X.nrows('cmd_touches_up.log') }];
exports.last = F => ({ credentials: [], cost: ['Panel from command to its rows: ' + (/ms_to_rows=(\d+)/.exec(require('fs').readFileSync(path.join(__dirname, '..', 'out', 'ep06', 'shots_vsc.log'), 'utf8')) || [])[1] + ' ms, in the real VS Code, measured', 'Nothing is run: it shows what the code would touch, not what it does to values', 'A table needs a line in the hand-kept list (light_model.json) to light a tile'] });
exports.boxcheck = (K, F) => { const px = (still, x, y) => cp.execFileSync('convert', [path.join(K.OUT, 'stills', still + '.png'), '-format', '%[fx:int(255*p{' + Math.round(x) + ',' + Math.round(y) + '}.r)] %[fx:int(255*p{' + Math.round(x) + ',' + Math.round(y) + '}.b)]', 'info:'], { encoding: 'utf8' }).trim().split(' ').map(Number);
  const inner = b => [b[0] + 6, (b[1] + b[3]) / 2], up = px('p_up', ...inner(K.boxesOf('p_up').litFirst)), ca = px('p_casc', ...inner(K.boxesOf('p_casc').litFirst)), okUp = up[0] > up[1] + 8, okCa = ca[1] > ca[0] + 8;
  return { ok: okUp && okCa, line: '§BOXCHECK p_up first lit tile border pixel r=' + up[0] + ' b=' + up[1] + ' (writes = orange) ' + (okUp ? 'OK' : 'FAIL') + ' · p_casc r=' + ca[0] + ' b=' + ca[1] + ' (reads = blue) ' + (okCa ? 'OK' : 'FAIL') }; };
exports.cards = (K, F, S) => { const { N, C, esc, cut, real, seq, hold, boxesOf, ORG, BLU, AMB } = K, c = {}, P = F.panel, pad = (b, d) => [b[0] - d, b[1] - d, b[2] + d, b[3] + d], TT = 'IN THE COMMAND PALETTE';
  const bUp = boxesOf('p_up'), bOff = boxesOf('p_off'), bCa = boxesOf('p_casc'), bSr = boxesOf('p_strat');
  const t1 = seq([{ cmd: 'Code Facts: Show what this function touches', pal: true, low: real('p_code', 0, 70, 1920, C, 'the editor, cursor in ' + P.up.fn + ' (no panel yet)', null), low2: [real('p_palette', 300, 30, 1320, C, 'Ctrl+Shift+P: the command is the top match', null), real('p_up', 0, 70, 1920, C, 'the panel opens beside the code: ' + P.up.head.replace(/\s+/g, ' '), null)], holdFrames: 24 }], [], C, TT); c.p1 = t1.stills;
  const pl = t1.lines, wrow = bUp.wrow, lit = bUp.lit;
  c.p2 = hold(pl, [real('p_up', 0, 252, 1920, C, 'orange = writes: ' + P.up.litWrites + ' tiles light, because of ONE row: element_transforms, W', [{ box: pad(wrow, 1), c: ORG, label: 'the one table written' }, { box: pad(lit, 2), c: ORG, label: P.up.litWrites + ' tiles: writes · moves' },
    { line: [wrow[2] + 2, (wrow[1] + wrow[3]) / 2, lit[2] - 40, lit[1] - 6, wrow[2] + 28, (wrow[1] + wrow[3]) / 2, lit[2] + 8, lit[1] - 90], c: ORG }])], C, TT);
  c.p3 = hold(pl, [real('p_casc', 610, 100, 1310, C, 'the cursor in cascadeElements: ' + P.casc.litReads + ' tiles light blue (reads), none orange', [{ box: pad(bCa.trows, 2), c: BLU, label: P.casc.tableRows + ' tables read' }, { box: pad(bCa.lit, 2), c: BLU, label: 'reads' },
    { line: [bCa.trows[2] + 2, (bCa.trows[1] + bCa.trows[3]) / 2, bCa.lit[2] - 40, bCa.lit[1] - 6, bCa.trows[2] + 28, (bCa.trows[1] + bCa.trows[3]) / 2, bCa.lit[2] + 8, bCa.lit[1] - 90], c: BLU }])], C, TT);
  c.p4 = hold(pl, [real('p_strat', 610, 60, 1310, C, 'the cursor in applyStrategy: no tile lit, the panel says so, its ' + P.strat.steps + ' steps below', [{ box: pad(bSr.msg, 2), c: AMB, label: 'the panel says so' }, { box: pad(bSr.tiles, 2), c: '#94a3b8', label: 'no tile lit' }])], C, TT);
  c.p5 = hold(pl, [real('p_off', 610, 40, 1310, C, '"Not on the picture": ' + P.up.off + ' rows, listed and never dropped', [{ box: pad(bOff.off, 2), c: '#cbd5e1', label: P.up.off + ' rows: a field, a § line' }])], C, TT);
  return c; };
