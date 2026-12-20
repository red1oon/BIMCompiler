// ⚠ DO NOT REMOVE — film 10 "CH 0 · Read the function" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 10), ENGLISH: the beats, their narration (F asks, M answers) and the fact each beat speaks.
// At most ONE number per beat (owner 2026-12-14); it is built from out/facts.json, never typed here. Each `says` entry is [fact key, the value, the words the voice uses]; guard.js resolves every key on its
// own from the raw logs (out/cmd_*.log, out/shots_vsc.log, out/light_model*.json) and FAILS the build when one is not as stated. `slow: n` = seconds of extra hold after the voice, for the parts the owner
// asked to be shown slowly. `lay: 'c'` = the compact terminal strip (3 rows) and the taller lower frame, for the beats whose lower picture is the real editor with its panel (Film 7's precedent). READ out/guard.log.
'use strict';
const fs = require('fs'), path = require('path');
let F = null; try { F = JSON.parse(fs.readFileSync(path.join(__dirname, 'out', 'facts.json'), 'utf8')); } catch (e) { /* guard fails when facts.json is missing */ }
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const W = n => { n = Math.round(n); if (n < 20) return ONES[n]; if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''); if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + W(n % 100) : '');
  return W(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + W(n % 1000) : ''); };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const f = F || { outline: {}, callsof: {}, callersCasc: {}, callersUp: {}, model: {}, panel: { up: {}, casc: {}, strat: {} } };
const EN = [
  { id: 'cover', hold: 4.2 },
  { id: 'b1', text: 'F: The assistant has stopped. What does on pointer up do, when the mouse is let go? | M: Do not read it all at once. Ask for its steps, in order: ' + W(f.outline.rows) + ' rows.',
    says: [['outline.rows', String(f.outline.rows), W(f.outline.rows) + ' rows']] },
  { id: 'o1', slow: 1.5, text: 'M: Each row is one step: a condition, a loop, a call. Read down the left column.', says: [] },
  { id: 'o2', slow: 1.5, text: 'M: Beside each step, what it touches. This one writes a table: element transforms.', says: [['outline.writes_table', 'Y', 'writes a table']] },
  { id: 'o3', slow: 1.5, text: 'F: And inside the editor? | M: The same rows, under the cursor. Pick one, and you are on its line.', says: [['vsc.pick_same', 'Y', 'The same rows']] },
  { id: 'c1', slow: 1.5, text: 'F: It calls other functions. Where do they land? | M: Every call, followed to its target: ' + W(f.callsof.rows) + ' rows. This one lands in the same file, on cascade elements.',
    says: [['callsof.rows', String(f.callsof.rows), W(f.callsof.rows) + ' rows']] },
  { id: 'c2', slow: 1.5, text: 'F: And who calls them? | M: ' + cap(W(f.callersCasc.rows)) + ' places call cascade elements. Ask the same of on pointer up: no row.',
    says: [['callers.casc', String(f.callersCasc.rows), cap(W(f.callersCasc.rows)) + ' places'], ['callers.up_empty', 'Y', 'no row']] },
  { id: 'c3', slow: 2, text: 'M: No row means no call the text proves. It does not mean nobody calls it: the mouse is wired to it, here.', says: [['wire.found', 'Y', 'the mouse is wired to it']] },
  { id: 'm1', slow: 1.2, text: 'F: Can I see what it touches? | M: Yes. First, the same rows as before: what the function touches.', says: [['panel.rows_same', 'Y', 'the same rows as before']] },
  { id: 'm2', slow: 1.5, text: 'M: Second, a short list that says what a table means. ' + cap(W(f.model.tables)) + ' lines, kept by hand. Element transforms: moves.',
    says: [['model.tables', String(f.model.tables), cap(W(f.model.tables)) + ' lines'], ['model.moves', 'Y', 'Element transforms: moves']] },
  { id: 'm3', slow: 1.5, text: 'M: Third, a model of a building: one tile for each kind of element in the sample. ' + cap(W(f.model.classes)) + '.', says: [['model.classes', String(f.model.classes), cap(W(f.model.classes)) + '.']] },
  { id: 'm4', slow: 2, text: 'M: And the panel only draws. Nothing is run. It shows what the code would touch.', says: [] },
  { id: 't1', lay: 'c', slow: 1.5, text: 'F: Show me. | M: One command, from the palette. A panel opens beside the code, and follows the cursor.', says: [['vsc.palette', 'Y', 'One command, from the palette']] },
  { id: 't1a', lay: 'c', slow: 1.5, text: 'M: Above, the rows. The same rows the terminal gave.', says: [['panel.rows_same', 'Y', 'The same rows']] },
  { id: 't1b', lay: 'c', slow: 1.5, text: 'M: In the middle, the building: one tile for each kind of element.', says: [] },
  { id: 't1c', lay: 'c', slow: 1.5, text: 'M: Below, the steps of the function.', says: [] },
  { id: 't2', lay: 'c', slow: 2.5, text: 'M: Orange means writes. The one table written, element transforms, moves every kind of element. Follow the line.', says: [['panel.up.writes_only', 'Y', 'Orange means writes']] },
  { id: 't3', lay: 'c', slow: 2, text: 'F: And a function that only reads? | M: Cursor in cascade elements: blue. It reads ' + W(f.panel.casc.tableRows) + ' tables, and writes none.',
    says: [['panel.casc.tables', String(f.panel.casc.tableRows), W(f.panel.casc.tableRows) + ' tables']] },
  { id: 't4', lay: 'c', slow: 2, text: 'F: And one that touches nothing? | M: Nothing lights. It says so, and offers its ' + W(f.panel.strat.steps) + ' steps.',
    says: [['panel.strat.steps', String(f.panel.strat.steps), W(f.panel.strat.steps) + ' steps']] },
  { id: 't5', lay: 'c', slow: 2, text: 'F: What has no tile? | M: A shared field, a log line: they cannot be drawn. They are listed, never dropped: ' + W(f.panel.up.off) + ' rows.',
    says: [['panel.up.off', String(f.panel.up.off), W(f.panel.up.off) + ' rows']] },
  { id: 'recap', hold: 7 },
  { id: 'trial', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'close', hold: 11 }
];
exports.lang = 'en'; exports.beats = EN; exports.W = W;
