// ⚠ DO NOT REMOVE — FILM "Site work" rc2 narration: one row per scene, the final English dialogue (F asks what a newcomer would ask, M answers in one or two plain sentences; no jargon; never "mock").
// bim-compiler prompts/FILM_M2_SITE_MISSIONS.md, REVISION 2026-11-29 (i) (the owner's scene list). `{n}` = a number read from the take's log by the builder (words made here, never typed).
// A scene whose evidence line is missing in the take's log is DROPPED with its row. The cover, the scene-3 zoom and the last card are silent.
'use strict';
const words = n => { const d = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  if (d[n] != null) return d[n]; const t = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety']; if (n < 100) return t[Math.floor(n / 10)] + (n % 10 ? ' ' + d[n % 10] : '');
  if (n < 1000) return d[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + words(n % 100) : ''); return String(n); };
// f = facts from the take logs { n: the opened pair's list total (§SW_LIST count_line), entrance: §GO_THERE_ROUTE from=entrance is in the take, gps: §CLASH_REPLY … gps=fix is in the take }
function beats(f) { f = f || {}; return [
  { id: 'cover', scene: 0, card: 'cover', hold: 3.6 },
  { id: 's1', scene: 1, text: 'F: Where do the problems on site come from? | M: The office finds them in the model. Here is one of ' + (f.n != null ? words(f.n) : '{n}') + ' for these two trades.' },
  { id: 's2', scene: 2, text: 'F: How does it reach the worker? | M: I share it the usual way. On WhatsApp, to the worker.' },
  { id: 'zoom3', scene: 3, card: 'zoom3', hold: 0.6 },
  { id: 's4', scene: 4, text: 'F: And on the site? | M: The worker taps the link. The model opens right at the clash.' },
  { id: 's5', scene: 5, text: 'F: But where is that, in the real building? | M: It says it in words' + (f.entrance === false ? ', and draws the last steps to the clash.' : ', and shows the way in from the entrance.') },
  { id: 's6', scene: 6, text: 'F: Can the worker answer from there? | M: Yes. A photo and a line' + (f.gps === false ? ', added to the same Request.' : ', and the phone adds where they were.') },
  { id: 's7', scene: 7, text: 'F: How does the office get it? | M: It is saved on the phone first. A copy goes to the team relay, and HQ picks it up.' },
  { id: 's8', scene: 8, text: 'F: And at HQ? | M: The Request has the report, the photo' + (f.gps === false ? '.' : ', and where it was sent from.') },
  { id: 'last', scene: 9, card: 'last', hold: 10.0 },
]; }
module.exports = { beats, words };
