// ⚠ DO NOT REMOVE — FILM-M2 narration: one row per beat, in film order, the script's own dialogue (prompts/FILM_M2_SITE_MISSIONS.md §3, F asks / M answers). `{…}` = a value read from the recording's
// logs by build_m2.js (words, never typed from the script file). A beat that is not in the recording (ok=false: its evidence line is missing) is DROPPED with its row (§CUE_DROPPED).
// The rows for scenes 5 and 7-13 are kept as written so the next cut needs no rewrite; they only reach the film when the recorder produced their evidence.
'use strict';
const words = n => { const d = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  return d[n] != null ? d[n] : String(n); };
const decimal = x => { const [a, b] = String(x).split('.'); return words(Number(a)) + (b ? ' point ' + b.split('').map(c => words(Number(c))).join(' ') : ''); };
// beats(f): f = facts read from the logs { eager_MB, groups:[...], k, d, radius ... }
function beats(f) { f = f || {}; return [
  { id: 'cover', hold: 3.6, card: 'cover' },
  { id: 'ask', scene: 2, text: 'F: A job on site. Where does it start? | M: In the project. It has no requests yet.' },
  { id: 'new', scene: 3, text: 'F: How do I make a task? | M: From the project: Check Requests, then Create New Request. It opens already linked to the project.' },
  { id: 'fill', scene: 3, text: 'F: What goes in it? | M: The type Site Task, a product, and a standard response. Its lines become the checklist.' },
  { id: 'save', scene: 3, text: 'F: And then? | M: Save. The status says New.' },
  { id: 'b2', scene: 4, text: 'F: Another job somewhere else? | M: Same steps, another product. The project now counts one active request.' },
  { id: 'prep', scene: 5, text: 'F: How does it reach the site? | M: Say how close counts as arrived, then Prepare site mission. It tells what it prepared.' },
  { id: 'send', scene: 5, text: 'F: Then? | M: Send to site. Sealed, to the team.' },
  { id: 'light', scene: 6, text: 'M: The phone loads about ' + (f.eager_MB != null ? decimal((Math.round(f.eager_MB * 10) / 10).toFixed(1)) : '{N}') + ' megabytes to open the model. | F: And the rest? | M: The ' + (f.groups_words || '{groups}') + ' tools stay at the office.' },
  { id: 'get', scene: 7, text: 'F: How does the person on site get it? | M: Missions, then Get, then open it. The strip says task one of ' + (f.k != null ? words(f.k) : '{k}') + '.' },
  { id: 'walk', scene: 8, text: 'F: How do I find the spot? | M: The path shows the way. Walk to within ' + (f.d != null ? words(f.d) : '{d}') + ' metres and the card opens by itself. Or tap I\'m here.' },
  { id: 'form', scene: 9, text: 'F: Is the form always the same? | M: Yes. Pick the outcome, say what you found, add material and a photo, tick the list. Done.' },
  { id: 'cant', scene: 10, text: 'F: And if it can\'t be done? | M: Say so, with the reason. The next task comes up by itself.' },
  { id: 'back', scene: 11, text: 'F: And back at the office? | M: Get from team. The report is an update on its request, and the status says Reported. | F: Where is the trail? | M: The Updates tab holds the report, the History tab the status moves. | F: And the other one? | M: It stays open, with its reason.' },
  { id: 'verify', scene: 12, text: 'M: Check it, and Verify closes it. | F: And the project? | M: One request closed, one still active.' },
  { id: 'progress', scene: 13, text: 'F: Can I see it in the model? | M: Show site progress. Verified is light blue, can\'t proceed is red, and the table counts every line. | F: So, one loop? | M: Issued, walked, reported, seen.' },
  { id: 'last', hold: 10.0, card: 'last' },
]; }
module.exports = { beats, words, decimal };
