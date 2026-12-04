// ⚠ DO NOT REMOVE — film 7 v2 "The Flying Doctor" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 7 v2 SCRIPT; v1's RULE shown-and-highlighted, ROLES, house style), ENGLISH ONLY: the beats, what the voice says (F asks, M answers) and, for each claim,
//   (a) the FACT it speaks: `says: [fact key, value, the words the voice uses]` and (b) the TARGET highlighted while it is spoken. Every figure is built from the SHOOT's own files (out/page_before.json, out/page_after.json,
//   out/cmd_*.log, out/vsc.log), never typed here; guard.js resolves every `says` INDEPENDENTLY from those files and FAILS the build if one is not as stated or a number in the voice is not covered.
'use strict';
const fs = require('fs'), path = require('path'), OUT = path.join(__dirname, 'out');
const J = (f) => { try { return JSON.parse(fs.readFileSync(path.join(OUT, f), 'utf8')); } catch (e) { return {}; } }, T = (f) => { try { return fs.readFileSync(path.join(OUT, f), 'utf8'); } catch (e) { return ''; } };
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const W = (n) => { n = Math.round(n); if (n < 20) return ONES[n]; if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''); return String(n); };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1), dec = (x) => { const [a, b] = String(x).split('.'); return W(+a) + (b ? ' point ' + b.split('').map((c) => ONES[+c]).join(' ') : ''); };
const PB = J('page_before.json'), PA = J('page_after.json'), GREP = T('cmd_grep.log'), inv = String(PB.invoice || '');
const fr = ((PB.findRows || []).find((r) => r.indexOf('(c_invoice ' + inv + ')') >= 0) || ''), fm = /TotalLines ([\d.]+) but its c_invoiceline lines sum to ([\d.]+)/.exec(fr) || [0, 0, 0];
const hit = (/^(\d+):.*\.add\(D\((\d+)\)\)/m.exec(GREP) || [0, 0, 0]), ms = (l) => +((/ ms=(\d+)/.exec(l || '') || [0, 0])[1]);
const OPEN = { total: (PB.open || {}).total, line: (PB.openLine || {}).value }, VERD = /FOUND judged=(\d+) found=(\d+)/.exec((PB.findRows || [])[0] || '') || [0, 0, 0];
const f = { judged: +VERD[1], found: +VERD[2], total: OPEN.total, lineAmt: OPEN.line, diff: Math.round((+fm[1] - +fm[2]) * 100) / 100, hits: GREP.split('\n').filter((l) => /^\d+:/.test(l)).length, line: +hit[1], adds: +hit[2], blameMs: ms(PB.blame), proveMs: ms(PA.prove), invoice: inv };
const BRK = process.env.NARR_BREAK || '';   // RED CONTROLS (guard_controls.js): each plants ONE defect the guard must catch
if (BRK === 'line') f.line += 1;
const blameWords = f.blameMs < 1000 ? 'under a second' : 'about ' + W(f.blameMs / 1000) + ' seconds', proveWords = 'about ' + W(f.proveMs / 1000) + ' seconds';
const EN = [
  { id: 'cover', hold: 4.2, text: null },
  { id: 'arrive', text: 'F: Do my books add up? Where do I start? | M: In the menu, open SQL Doctor. Choose the totals check, and press Run.',   // nothing is called wrong before the screen shows it (owner, 2026-12-04)   // v2 edit 1 (owner 2026-12-04): how the user ARRIVES
    says: [], targets: [{ claim: 'In the menu, open SQL Doctor', target: 'leaf_doctor', kind: 'dom', rect: 'the SQL Doctor leaf of the filtered menu' }, { claim: 'Choose the totals check', target: 'param_check', kind: 'dom', rect: 'the Check parameter = DOC-TOTALS' }, { claim: 'press Run', target: 'run_button', kind: 'dom', rect: 'the Run button of the dialog' }] },
  { id: 'how', text: 'F: How does it know? | M: It checks every total in the books: ' + W(f.judged) + ' here. For each one, it adds up the lines and compares them with the total. That is iDempiere\'s own rule.',   // v2 edit 3 (owner 2026-12-04): how the invoice is DETECTED
    says: [['how.judged', String(f.judged), W(f.judged) + ' here']],
    targets: [{ key: 'how.judged', claim: 'every total in the books: ' + W(f.judged) + ' here', target: 'judged_row', kind: 'dom', rect: 'the verdict row "[DOC-TOTALS] FOUND judged=N found=K"' }, { claim: 'it adds up the lines and compares them with the total', target: 'rule_formula', kind: 'card', rect: 'the formula line of the rule card (plan.json)' },
      { claim: 'That is iDempiere\'s own rule', target: 'rule_source', kind: 'card', rect: 'the iDempiere source line of the rule card (plan.json)' }] },
  { id: 'find', text: 'M: ' + cap(W(f.found)) + ' do not match. This invoice is one of them. Click it, and the invoice opens.',
    says: [['how.found', String(f.found), cap(W(f.found)) + ' do not match'], ['find.one', '1', 'one of them']],
    targets: [{ key: 'how.found', claim: cap(W(f.found)) + ' do not match', target: 'finding_rows', kind: 'dom', rect: 'every DOC-TOTALS finding row, together' }, { key: 'find.one', claim: 'This invoice is one of them', target: 'finding_row', kind: 'dom', rect: 'the Draft invoice\'s finding row' }, { claim: 'Click it', target: 'finding_row', kind: 'dom', rect: 'the same row: its text is the link (zoom)' }] },
  { id: 'open', text: 'M: The total says ' + dec(f.total) + '. Now, its line: ' + dec(f.lineAmt) + '. So it is ' + W(f.diff) + ' too high. Back in the doctor, click Blame, to see which save did that.',   // v2 edit 2 (owner 2026-12-04): the wrong total is SHOWN before it is explained
    says: [['open.total', String(f.total), dec(f.total)], ['open.line', String(f.lineAmt), dec(f.lineAmt)], ['find.diff', String(f.diff), W(f.diff) + ' too high']],
    targets: [{ key: 'open.total', claim: 'The total says ' + dec(f.total), target: 'inv_total', kind: 'dom', rect: 'the Total Lines field of the opened invoice' }, { key: 'open.line', claim: dec(f.lineAmt), target: 'line_amount', kind: 'dom', rect: 'the Line Amount field on the Invoice Line tab' },
      { key: 'find.diff', claim: W(f.diff) + ' too high', target: 'finding_row', kind: 'dom', rect: 'the finding row again: TotalLines vs the sum of its lines' }, { claim: 'click Blame', target: 'blame_link', kind: 'dom', rect: 'the Blame follow-up link on that row' }] },
  { id: 'blame', text: 'M: Blame names the save: a new invoice line. That same save wrote the invoice total.',
    says: [['blame.found', 'Y', 'names the save']],
    targets: [{ key: 'blame.found', claim: 'names the save: a new invoice line', target: 'culprit_row', kind: 'dom', rect: 'the "made by transaction" row' }, { claim: 'That same save wrote the invoice total', target: 'changed_row', kind: 'dom', rect: 'the "changed by it: c_invoice" row (totallines)' }] },
  { id: 'control', text: 'F: With the code we run now, is it still wrong? | M: Press Prove. It says: still there.',
    says: [['control.still', 'Y', 'still there']],
    targets: [{ claim: 'Press Prove', target: 'prove_link', kind: 'dom', rect: 'the Prove link on Blame\'s answer (how the user arrives at Prove)' }, { key: 'control.still', claim: 'still there', target: 'control_row', kind: 'dom', rect: 'the "the finding is STILL THERE" row' }] },
  { id: 'line', text: 'F: Which code writes that total? | M: Search for it. ' + cap(W(f.hits)) + ' line: line ' + W(f.line) + '. It adds ' + W(f.adds) + '. We planted that bug for this film.',
    says: [['line.hits', String(f.hits), cap(W(f.hits)) + ' line'], ['line.no', String(f.line), 'line ' + W(f.line)], ['line.adds', String(f.adds), 'It adds ' + W(f.adds)]],
    targets: [{ key: 'line.hits', claim: cap(W(f.hits)) + ' line', target: 'term_grep_line', kind: 'terminal', rect: 'the one output line of the typed search' }, { key: 'line.no', claim: 'line ' + W(f.line), target: 'term_grep_line', kind: 'terminal', rect: 'the same line, its number' }, { key: 'line.adds', claim: 'It adds ' + W(f.adds), target: 'editor_bug', kind: 'editor', rect: 'the planted .add(D(10)) in VS Code (vsc_rects.js)' }] },
  { id: 'fix', text: 'M: Take out the ' + W(f.adds) + '. Save the file.',
    says: [['fix.removed', String(f.adds), 'Take out the ' + W(f.adds)], ['fix.saved', 'Y', 'Save the file']],
    targets: [{ key: 'fix.removed', claim: 'Take out the ' + W(f.adds), target: 'editor_fix', kind: 'editor', rect: 'the fixed totallines: N(total) in VS Code (vsc_rects.js)' }, { key: 'fix.saved', claim: 'Save the file', target: 'editor_fix', kind: 'editor', rect: 'the same, after the save (out/vsc.log §VSC_FIX saved=true)' }] },
  { id: 'prove', text: 'F: Is it really fixed? | M: Reload, and press Prove. It replays that same save on a copy, with the fixed code. Gone. Nothing new. Your books were not touched.',
    says: [['prove.gone', 'Y', 'Gone'], ['prove.new', '0', 'Nothing new'], ['prove.ops', '0', 'Your books were not touched']],
    targets: [{ claim: 'with the fixed code', target: 'prove_changed', kind: 'dom', rect: 'the "what the code changed" row: totallines recorded -> re-derived' }, { key: 'prove.gone', claim: 'Gone', target: 'prove_gone', kind: 'dom', rect: 'the "the finding is GONE" row' }, { key: 'prove.new', claim: 'Nothing new', target: 'prove_new', kind: 'dom', rect: 'the "new findings: 0" row' }, { key: 'prove.ops', claim: 'Your books were not touched', target: 'prove_ok', kind: 'dom', rect: 'the "OK ... nothing was changed" row' }] },
  { id: 'git', text: 'M: Then the usual. The test passes. Commit.',
    says: [['git.test', 'PASS', 'The test passes'], ['git.commit', 'Y', 'Commit']],
    targets: [{ claim: 'Then the usual', target: 'term_diff_lines', kind: 'terminal', rect: 'the one-line diff (- / + lines)' }, { key: 'git.test', claim: 'The test passes', target: 'term_test_line', kind: 'terminal', rect: 'the §PRV verdict=PASS line' }, { key: 'git.commit', claim: 'Commit', target: 'term_commit_line', kind: 'terminal', rect: 'the commit line (hash + message)' }] },
  { id: 'speed', text: 'F: How long did that take? | M: Blame, ' + blameWords + '. Prove, ' + proveWords + '.',
    says: [['speed.blame', String(f.blameMs), blameWords], ['speed.prove', String(f.proveMs), proveWords]],
    targets: [{ key: 'speed.blame', claim: blameWords, target: 'card_speed_lines', kind: 'card', rect: 'the Blame line of the speed card (plan.json)' }, { key: 'speed.prove', claim: proveWords, target: 'card_speed_lines', kind: 'card', rect: 'the Prove line of the speed card (plan.json)' }] },
  { id: 'limits', text: 'M: Prove replays saves made in a window. A process run is not recorded yet, and Prove says so.',
    says: [], targets: [{ claim: 'Prove replays saves made in a window ... Prove says so', target: 'card_limits_lines', kind: 'card', rect: 'each line of the limits card in turn (plan.json)' }] },
  { id: 'close', hold: 14, text: null }
];
if (BRK === 'notarget') EN.find((b) => b.id === 'prove').targets = [];
if (BRK === 'jargon') EN.find((b) => b.id === 'blame').text = EN.find((b) => b.id === 'blame').text.replace('save', 'transaction');
if (BRK === 'number') EN.find((b) => b.id === 'limits').text += ' We tested it twelve times.';
if (BRK === 'unmeasured') EN.find((b) => b.id === 'prove').targets.forEach((t) => { if (t.target === 'prove_gone') t.target = 'prove_gone_unmeasured'; });
module.exports = { EN, W, cap, dec, f, blameWords, proveWords };
