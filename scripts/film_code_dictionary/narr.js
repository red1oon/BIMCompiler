// ⚠ DO NOT REMOVE — film 9 "CH 0 · When the AI stops, ask the code" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 9), ENGLISH: the beats, their narration (F asks, M answers) and the fact each
// beat speaks. At most ONE number per beat (owner 2026-12-14); it is built from out/facts.json, never typed here. Each `says` entry is [fact key, the value, the words the voice uses];
// guard.js resolves every key on its own from the raw logs (out/cmd_*.log, out/shots.log) and FAILS the build when one is not as stated. READ out/guard.log.
'use strict';
const fs = require('fs'), path = require('path');
let F = null; try { F = JSON.parse(fs.readFileSync(path.join(__dirname, 'out', 'facts.json'), 'utf8')); } catch (e) { /* guard fails when facts.json is missing */ }
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const W = n => { n = Math.round(n); if (n < 20) return ONES[n]; if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''); if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + W(n % 100) : '');
  return W(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + W(n % 1000) : ''); };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const f = F || { gen: {}, query: {}, building: {}, contract: {} };
const EN = [
  { id: 'cover', hold: 4.2 },
  { id: 'b1', text: 'F: The assistant has stopped. Who writes the element positions? | M: Ask the code itself. One command reads every database statement in the three apps: ' + W(f.gen.files) + ' files.',
    says: [['gen.files', String(f.gen.files), W(f.gen.files) + ' files']] },
  { id: 'b2', text: 'F: And how do I ask? | M: The way an iDempiere developer already thinks: a Query on a table. ' + cap(W(f.query.rows)) + ' places write that table, each with its file and its line.',
    says: [['query.rows', String(f.query.rows), W(f.query.rows) + ' places']] },
  { id: 'b3', text: 'F: Can I see it as a window? | M: Yes. The E. R. P. opens its own code: one record per table, and a tab with every function that reads or writes it. Nobody programmed this window. It is a Ninja model.',
    says: [['shot.table.name', 'element_transforms', 'one record per table'], ['shot.access.rows', '>0', 'a tab with every function']] },
  { id: 'b4', text: 'F: And the other way round? | M: A second window, by file: its functions, and the tables it touches. Each row points back to the first window.',
    says: [['shot.module.tabs', '3', 'its functions, and the tables it touches']] },
  { id: 'b5', text: 'F: Is it only for code? | M: No. The same sentence asks a building: ' + W(f.building.doors) + ' doors.',
    says: [['building.doors', String(f.building.doors), W(f.building.doors) + ' doors']] },
  { id: 'b6', text: 'F: And if someone adds a second writer by mistake? | M: Each table has a list of the files allowed to write it. A new writer is refused, with the one line to add.',
    says: [['contract.red', 'FAIL', 'A new writer is refused'], ['contract.red_names_line', 'Y', 'with the one line to add']] },
  { id: 'b7', text: 'F: And then? | M: Add the line, and the check passes. The reviewer sees that line.',
    says: [['contract.green', 'PASS', 'the check passes']] },
  { id: 'recap', hold: 6.5 },
  { id: 'trial', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'close', hold: 11 }
];
exports.lang = 'en'; exports.beats = EN; exports.W = W;
