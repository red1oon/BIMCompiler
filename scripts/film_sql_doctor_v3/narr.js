// ⚠ DO NOT REMOVE — film 8 "The Doctor on Call" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 8 SCRIPT; v1's RULE shown-and-highlighted, ROLES, house style), ENGLISH ONLY: the beats, what the voice says (F asks, M answers)
//   and, for each claim, (a) the FACT it speaks: `says: [fact key, value, the words the voice uses]` and (b) the TARGET highlighted while it is spoken. Every figure is read from the SHOOT's own file
//   (out/page.json, written by shoot_v3.js from what the page printed), never typed here; guard.js resolves every `says` INDEPENDENTLY from the raw rows and FAILS the build if one is not as stated or a
//   number in the voice is not covered. A REAL refusal from missing data (owner, 2026-12-05: "Real missing data"): nothing is planted, and the voice never says it was.
'use strict';
const fs = require('fs'), path = require('path'), OUT = path.join(__dirname, 'out');
const J = (f) => { try { return JSON.parse(fs.readFileSync(path.join(OUT, f), 'utf8')); } catch (e) { return {}; } };
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const W = (n) => { n = Math.round(n); if (n < 20) return ONES[n]; if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''); return String(n); };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1), num = (re, s) => { const m = re.exec(s || ''); return m ? Number(m[1]) : NaN; };
const P = J('page.json'), IN = String(P.inspect || '');
const f = { errors: num(/^Errors \((\d+)\)$/, (P.about || {}).label), ops: num(/len=(\d+)/, (P.checkupTags || []).find((t) => /§DOCTOR-KERNEL-LOG/.test(t))), n: num(/statements=(\d+)/, IN), norow: num(/norow=(\d+)/, IN),
  rec: /Record (\d+) of (\d+)/.exec((P.retry || {}).text || '') || [0, 0, 0] };
const BRK = process.env.NARR_BREAK || '';   // RED CONTROLS (guard_controls.js): each plants ONE defect the guard must catch
if (BRK === 'count') f.n += 1;
const EN = [
  { id: 'cover', hold: 4.2, text: null },
  { id: 'refused', text: 'F: I sell Lawn Fertilizer on a sales order, and press Save. It is refused: product is not on price list. Why? | M: Let\'s see what the system knows.',
    says: [['refused.product', 'Lawn Fertilizer', 'Lawn Fertilizer'], ['refused.status', 'Y', 'It is refused']],
    targets: [{ key: 'refused.product', claim: 'I sell Lawn Fertilizer on a sales order', target: 'product_field', kind: 'dom', rect: 'the Product field of the new order line' },
      { key: 'refused.status', claim: 'It is refused: product is not on price list', target: 'status_line', kind: 'dom', rect: 'the status line, in red: legacy\'s text' }] },
  { id: 'errors', text: 'M: First, where iDempiere keeps its errors: click the logo, then Errors. ' + cap(W(f.errors)) + '. At the normal log level, iDempiere keeps nothing here either.',
    says: [['errors.count', String(f.errors), cap(W(f.errors))]],
    targets: [{ key: 'errors.count', claim: 'click the logo, then Errors. ' + cap(W(f.errors)), target: 'errors_label', kind: 'dom', rect: 'the Errors (n) tab of the About window' }] },
  { id: 'lens', text: 'M: So the developer switches on the SQL lens, and presses Save again. Same answer. But now every statement the page runs is recorded.',
    says: [['lens.on', 'Y', 'switches on the SQL lens'], ['lens.again', 'Y', 'Same answer']],
    targets: [{ key: 'lens.on', claim: 'switches on the SQL lens', target: 'lens_title', kind: 'dom', rect: 'the title of the SQL lens panel (developer overlay)' },
      { key: 'lens.again', claim: 'Same answer', target: 'status_line', kind: 'dom', rect: 'the status line after the second Save' }] },
  { id: 'arrive', text: 'M: Now open SQL Doctor from the menu, and press Run.',
    says: [], targets: [{ claim: 'open SQL Doctor from the menu', target: 'leaf_doctor', kind: 'dom', rect: 'the SQL Doctor leaf of the filtered menu' }] },
  { id: 'checkup', text: 'M: The kernel log is intact: ' + W(f.ops) + ' signed operations. And here is the error, on an order line that was not saved. Click Inspect.',
    says: [['checkup.ops', String(f.ops), W(f.ops) + ' signed operations'], ['checkup.runtime', 'Y', 'here is the error']],
    targets: [{ key: 'checkup.ops', claim: 'The kernel log is intact: ' + W(f.ops) + ' signed operations', target: 'kernel_row', kind: 'dom', rect: 'the [KERNEL-LOG] row' },
      { key: 'checkup.runtime', claim: 'here is the error, on an order line that was not saved', target: 'runtime_error', kind: 'dom', rect: 'the [RUNTIME] row of the refusal' },
      { claim: 'Click Inspect', target: 'inspect_link', kind: 'dom', rect: 'the Inspect follow-up on the refusal\'s line' }] },
  { id: 'inspect', text: 'F: What did it read? | M: ' + cap(W(f.n)) + ' statements ran for that save. ' + cap(W(f.norow)) + ' found nothing. The first is the price lookup for this product, on the Standard list. No row.',
    says: [['inspect.n', String(f.n), cap(W(f.n)) + ' statements'], ['inspect.norow', String(f.norow), cap(W(f.norow)) + ' found nothing'], ['inspect.first', 'm_productprice', 'the price lookup'], ['inspect.args', '50008,101', 'this product, on the Standard list']],
    targets: [{ key: 'inspect.n', claim: cap(W(f.n)) + ' statements ran for that save', target: 'inspect_summary', kind: 'dom', rect: 'Inspect\'s summary row' },
      { key: 'inspect.norow', claim: cap(W(f.norow)) + ' found nothing', target: 'inspect_summary', kind: 'dom', rect: 'Inspect\'s summary row' },
      { key: 'inspect.first', claim: 'The first is the price lookup', target: 'norow_first', kind: 'dom', rect: 'the NO ROW 1 row' },
      { key: 'inspect.args', claim: 'for this product, on the Standard list. No row', target: 'norow_first', kind: 'dom', rect: 'the NO ROW 1 row: its arguments' }] },
  { id: 'panel', text: 'M: The lens shows the same statement, and the line of code that asked for it.',
    says: [['panel.first', 'Y', 'the same statement']],
    targets: [{ key: 'panel.first', claim: 'The lens shows the same statement', target: 'panel_norow', kind: 'dom', rect: 'rank 1 of the lens panel in Inspect mode' },
      { claim: 'the line of code that asked for it', target: 'panel_link', kind: 'dom', rect: 'its code line (a vscode link)' }] },
  { id: 'fix', text: 'M: So the product needs a price on that list. Open the product, the Price tab, the Standard list, and its prices. Save.',
    says: [['fix.saved', 'Y', 'Save']],
    targets: [{ claim: 'the Standard list', target: 'version_field', kind: 'dom', rect: 'the Price List Version field of the new price' },
      { key: 'fix.saved', claim: 'and its prices. Save', target: 'price_fields', kind: 'dom', rect: 'the three price fields' }] },
  { id: 'retry', text: 'M: Back to the order line, and Save again. Saved: record ' + W(f.rec[1]) + ' of ' + W(f.rec[2]) + '.',
    says: [['retry.record', f.rec[1] + ' of ' + f.rec[2], 'record ' + W(f.rec[1]) + ' of ' + W(f.rec[2])]],
    targets: [{ key: 'retry.record', claim: 'Saved: record ' + W(f.rec[1]) + ' of ' + W(f.rec[2]), target: 'status_line', kind: 'dom', rect: 'the status line after the save: no error' }] },
  { id: 'test', text: 'M: Last, the developer runs the test for this whole path. It passes.',
    says: [['test.pass', 'PASS', 'It passes']],
    targets: [{ key: 'test.pass', claim: 'It passes', target: 'term_test_line', kind: 'terminal', rect: 'the verdict line of the typed test' }] },
  { id: 'limits', text: 'M: Inspect needs the lens to be on when the save runs. The lens is a developer tool, off for users. And the doctor never changes the books.',
    says: [], targets: [{ claim: 'Inspect needs the lens ... never changes the books', target: 'card_limits_lines', kind: 'card', rect: 'each line of the limits card in turn (plan.json)' }] },
  { id: 'close', hold: 14, text: null }
];
if (BRK === 'notarget') EN.find((b) => b.id === 'inspect').targets = [];
if (BRK === 'jargon') EN.find((b) => b.id === 'checkup').text = EN.find((b) => b.id === 'checkup').text.replace('signed operations', 'signed transaction');
if (BRK === 'number') EN.find((b) => b.id === 'limits').text += ' We tested it twelve times.';
if (BRK === 'planted') EN.find((b) => b.id === 'limits').text += ' We planted that bug for this film.';
module.exports = { EN, W, cap, f };
