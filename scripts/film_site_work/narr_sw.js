// ⚠ DO NOT REMOVE — FILM "Site work" narration: one row per scene, the final English dialogue (F asks what a newcomer would ask, M answers in one or two plain sentences).
// bim-compiler prompts/FILM_M2_SITE_MISSIONS.md, REVISION 2026-11-29 (b), scene table. `{n}` = a number read from the scene's recorded log by the builder (words made here, never typed).
// A scene whose evidence line is missing in the take's log is DROPPED with its row. Scene 0 and the last card are silent.
'use strict';
const words = n => { const d = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  if (d[n] != null) return d[n]; const t = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']; if (n < 100) return t[Math.floor(n / 10)] + (n % 10 ? ' ' + d[n % 10] : '');
  if (n < 1000) return d[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + words(n % 100) : ''); return String(n); };
// f = facts from the take logs { n (the opened pair's list total), side (true when the take's §GO_THERE line has side= non-empty: the voice names a side only when the sentence on screen has one) }
function beats(f) { f = f || {}; return [
  { id: 'cover', scene: 0, card: 'cover', hold: 3.6, zoom: true },
  { id: 's1', scene: 1, text: 'F: Where do the problems on site come from? | M: The office finds them. Here two trades cross, ' + (f.n != null ? words(f.n) + ' times' : '{n} times') + '.' },
  { id: 's2', scene: 2, text: 'F: And who fixes it? | M: I send it to a person. One address, and it is theirs.' },
  { id: 's3', scene: 3, text: 'F: Does anything else happen? | M: Yes. At the same moment a Request opens in the ERP, in that person\'s name. Nobody typed it.' },
  { id: 's4', scene: 4, text: 'F: What does the worker need installed? | M: Nothing. The link opens the model right at the clash.' },
  { id: 's5', scene: 5, text: 'F: But where is that in the real building? | M: It says it in words. The floor, the room, which door to use, ' + (f.side === false ? 'and how far.' : 'how far, and which side.') },
  { id: 's6', scene: 6, text: 'F: Can the worker answer from there? | M: Yes. A photo and a line, saved in their own ERP on the phone. No signal needed.' },
  { id: 's7', scene: 7, text: 'F: And the office? | M: The team relay carries it. The thread has the answer, with no server in between.' },
  { id: 'last', scene: 8, card: 'last', hold: 10.0 },
]; }
module.exports = { beats, words };
