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
const f = F || { gen: {}, query: {}, building: {}, contract: {}, vsc: {}, stage: {} };
// SCRIPT v4 (prompts/FILM_IMMERSIVE_SOFTWARE.md "FILM 9 v4"): the owner's review of v3. The Query stays on screen and is read slowly, one part per beat (q1-q4), lines drawn from each
// part to what it makes; a slow "how is that one" explainer (a1-a4) before the real window; the VS Code version (v1-v3). `slow: n` = seconds of extra hold after the voice.
const EN = [
  { id: 'cover', hold: 4.2 },
  { id: 'b1', text: 'F: The assistant has stopped. Who writes the element positions? | M: Ask the code itself. One command reads every database statement in the three apps: ' + W(f.gen.files) + ' files.',
    says: [['gen.files', String(f.gen.files), W(f.gen.files) + ' files']] },
  { id: 'b2', slow: 1.5, text: 'F: And how do I ask? | M: The way an iDempiere developer already thinks: a Query on a table. It stays on screen. Read it with me, slowly.', says: [] },
  { id: 'q1', slow: 1.5, text: 'M: First, the table to ask. It holds one row for every place in the code that touches a table.', says: [] },
  { id: 'q2', slow: 1.5, text: 'M: Then the condition, with its question marks, and the values that fill them: the name of the table, and W, for writes.', says: [] },
  { id: 'q3', slow: 1.5, text: 'M: Then the columns to show, and the order. Follow the lines: each one becomes a column of the answer.', says: [] },
  { id: 'q4', slow: 2, text: 'M: And list runs it. ' + cap(W(f.query.rows)) + ' places write that table, each with its file and its line.',
    says: [['query.rows', String(f.query.rows), W(f.query.rows) + ' places']] },
  { id: 'a1', slow: 1.2, text: 'F: Can I see it as a window? | M: Yes. But first, how. A window in this E. R. P. is not programmed. It is described, in a dictionary.', says: [] },
  { id: 'a2', slow: 1.5, text: 'M: So the generator writes a short Ninja sheet: each table, its master, its columns.', says: [] },
  { id: 'a3', slow: 1.5, text: 'M: Ninja turns the sheet into dictionary rows: windows, tabs, and ' + W(f.stage.fields) + ' fields.',
    says: [['stage.fields', String(f.stage.fields), W(f.stage.fields) + ' fields']] },
  { id: 'a4', slow: 2, text: 'M: And the one engine that draws Sales Order draws these too. Same toolbar, same tabs. Nobody programmed this window.', says: [] },
  { id: 'b3', slow: 2, text: 'F: Show me. | M: The record of the table. And its tab: every function that reads or writes it, with its file and line.',
    says: [['shot.table.name', 'element_transforms', 'The record of the table'], ['shot.access.rows', '>0', 'every function that reads or writes it']] },
  { id: 'b4', slow: 1, text: 'F: And the other way round? | M: A second window, by file: its functions, and the tables it touches.',
    says: [['shot.module.tabs', '3', 'its functions, and the tables it touches']] },
  { id: 'v1', slow: 2, text: 'F: And where I read the code? | M: The same dictionary, inside VS Code. Point at a table name in the code: who writes it, who reads it.',
    says: [['vsc.hover', 'Y', 'who writes it, who reads it']] },
  { id: 'v2', slow: 2, text: 'M: Shift F twelve lists every place: ' + W(f.vsc.places) + ', each one on its line.',
    says: [['vsc.places', String(f.vsc.places), W(f.vsc.places)]] },
  { id: 'v3', slow: 1.5, text: 'M: And the questions you ask often have names. Pick one, press Enter, and you are on the line.',
    says: [['vsc.saved', 'Y', 'the questions you ask often have names']] },
  { id: 'b5', text: 'F: Is it only for code? | M: No. The same sentence asks a building: ' + W(f.building.doors) + ' doors.',
    says: [['building.doors', String(f.building.doors), W(f.building.doors) + ' doors']] },
  { id: 'b6', text: 'F: And if someone adds a second writer by mistake? | M: Each table has a list of the files allowed to write it. A new writer is refused, with the one line to add.',
    says: [['contract.red', 'FAIL', 'A new writer is refused'], ['contract.red_names_line', 'Y', 'with the one line to add']] },
  { id: 'b7', text: 'F: And then? | M: Add the line, and the check passes. The reviewer sees that line.',
    says: [['contract.green', 'PASS', 'the check passes']] },
  { id: 'recap', hold: 7 },
  { id: 'trial', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'close', hold: 11 }
];
exports.lang = 'en'; exports.beats = EN; exports.W = W;
