// ⚠ DO NOT REMOVE — film "Financials ERP, fully web based: a glimpse of the back and the front" (prompts/FILM_FINANCIALS_BACK_FRONT.md §3): the beats and the ONE spoken sentence of each (FAST DOCUMENTARY: what and why, never the clicks).
// `text` is the VOICE (acronyms spelled for Kokoro: E R P, S Q Lite, i Dempiere); `cap` is the caption as written. Every figure is written from out/facts.json through words(); guard.js re-checks each `says` entry against facts.json,
// that no other number word is spoken, and that nothing on the not-said list is. A beat's `id` is its recorded step in script.json (rec.py). English only (local Kokoro, CPU). READ out/guard.log.
'use strict';
const fs = require('fs'), path = require('path');
const F = JSON.parse(fs.readFileSync(path.join(__dirname, process.env.OUTD || 'out', 'facts.json'), 'utf8'));
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function words(n) {   // 0..999,999, English, as spoken
  if (n < 20) return ONES[n]; if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' and ' + words(n % 100) : '');
  return words(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? (n % 1000 < 100 ? ' and ' : ' ') + words(n % 1000) : '');
}
const S = (p, v, word) => [p, String(v), word], get = (p) => p.split('.').reduce((o, k) => (o == null ? undefined : o[k]), F);
const dict = words(F.dict.n), ten = words(F.tenants.n), got = words(F.match.I.got), all = words(F.match.I.all), demo = words(F.demo.n);
const B = (id, text, says, cap) => ({ id, text, cap: cap || text, says: says || [] });
const EN = [
  Object.assign(B('cover', 'Financials E R P, fully web based. A glimpse of the back, and the front.', [], 'Financials ERP, fully web based. A glimpse of the back, and the front.'), { hold: 5.5 }),
  B('files', 'The whole E R P is one web page and one S Q Lite file. No application server, no database server in this recording.', [], 'The whole ERP is one web page and one SQLite file. No application server, no database server in this recording.'),
  B('dict', 'Behind it sits i Dempiere\'s own dictionary, ' + dict + ' tables, read by one generic engine.', [S('dict.n', F.dict.n, dict + ' tables')], 'Behind it sits iDempiere\'s own dictionary, ' + dict + ' tables, read by one generic engine.'),
  B('tenants', 'In this check ' + ten + ' companies share the file, and each one sees only its own books.', [S('tenants.n', F.tenants.n, ten + ' companies')]),
  B('match', 'The matching form now lists only your company\'s documents, ' + got + ' invoices here, not the ' + all + ' in the whole file, as i Dempiere does.', [S('match.I.got', F.match.I.got, got + ' invoices'), S('match.I.all', F.match.I.all, 'the ' + all + ' in')], 'The matching form now lists only your company\'s documents, ' + got + ' invoices here, not the ' + all + ' in the whole file, as iDempiere does.'),
  B('period', 'Whether a document may be reversed follows your company\'s own calendar, not another company\'s closed month.'),
  B('reqpost', 'A completed requisition is now posted, as i Dempiere posts it.', [], 'A completed requisition is now posted, as iDempiere posts it.'),
  B('kanban', 'On the task board a card moves between priorities, and a completed document refuses to move, with i Dempiere\'s own message.', [], 'On the task board a card moves between priorities, and a completed document refuses to move, with iDempiere\'s own message.'),
  B('parity', 'Before any change ships, it is run beside the real i Dempiere, and no new difference is allowed.', [], 'Before any change ships, it is run beside the real iDempiere, and no new difference is allowed.'),
  B('honest', 'Not yet: commitment posting for orders, one comparison that still fails in its own harness, and ' + demo + ' demo companies with no accounting setup of their own.', [S('demo.n', F.demo.n, demo + ' demo companies')]),
  B('invite', 'Still on trial. Testers are welcome.'),
  Object.assign(B('end', 'The link is on the screen.'), { hold: 14 })
];
exports.lang = 'en'; exports.beats = EN; exports.words = words; exports.get = get;
