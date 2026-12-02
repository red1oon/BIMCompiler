// ⚠ DO NOT REMOVE — film "PDF and Excel are killer apps — ONE PAGE" (prompts/FILM_KILLER_FRONT_DOOR.md, FILM v2; English only): the beats and their narration text (F asks, M answers; plain short English, no jargon, no other product named).
// NO novelty word anywhere (new, first, unique, only): no prior-art search has been done. "a spreadsheet file", never "in Excel" (real Excel has not been run); "an emulated phone", never a real one; "caught"/"names", never "cannot be tampered".
// Every figure in the voice is SPELLED in words from out/facts.json (this file reads it), and guard.js checks each `says` entry against facts.json and that nothing on the not-said list is spoken. READ out/guard_voice.log.
// "Nothing is uploaded" is spoken only because the take measured it (facts d.noUpload: no request that is not a plain download, none to another host, no page error, over the PDF-page sessions).
'use strict';
const fs = require('fs'), path = require('path');
const F = JSON.parse(fs.readFileSync(path.join(__dirname, process.env.OUTD || 'out', 'facts.json'), 'utf8')), d = F.d;
const ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'], TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
const words = (n) => { n = Math.round(n); if (n < 20) return ONES[n]; if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : ''); if (n < 1000) return ONES[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + words(n % 100) : ''); return words(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + words(n % 1000) : ''); };
const secs = (ms) => { const s = (ms / 1000).toFixed(2).split('.'); return words(+s[0]) + ' point ' + s[1].split('').map(c => ONES[+c]).join(' '); };   // 1554 -> "one point five five" (two decimals of what the build measured)
exports.words = words; exports.secs = secs;
const upload = d.noUpload ? ' Nothing is uploaded.' : '';
// FILM=1 selects FILM 1 (the PDF handler alone: no ERP beats, no chapter card); unset = the combined film of rc1/rc2. Film 2 will add its own list here.
const FILM = process.env.FILM || 'all', erp = (fn) => FILM === '1' ? null : fn();
const film1 = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'b1', text: 'F: I open the page, and choose a report. | M: It is a table of ' + words(d.cells) + ' cells, and the totals add up.' + upload,
    says: [['d.cells', String(d.cells), words(d.cells)], ['d.addsUp', 'true', 'totals add up']].concat(d.noUpload ? [['d.noUpload', 'true', 'nothing is uploaded']] : []) },
  { id: 'b2a', text: 'M: Change a figure, and its ' + words(d.followed) + ' totals follow, like a spreadsheet.', says: [['d.followed', String(d.followed), words(d.followed)], ['d.followOk', 'true', 'totals follow'], ['d.litCells', String(d.litCells), words(d.followed)]] },
  { id: 'b2a2', text: 'M: One undo takes it all back.', says: [['d.undoAllBack', 'true', 'undo']] },
  { id: 'b2b', text: 'M: Change a word the same way. A letter the font lacks gets a red box.', says: [['d.wordEdited', 'true', 'change a word'], ['d.fontBox', 'true', 'red box']] },
  { id: 'b2c', text: 'M: Undo takes it back.', says: [['d.undoClears', 'true', 'undo']] },
  { id: 'b3', text: 'F: And the picture? | M: The letterhead is a picture, so it is locked. After the edit it is the same, byte for byte. No pixel outside the word changed, and ' + words(d.objectsIdentical) + ' of the ' + words(d.objectsInOriginal) + ' parts of the file are the same.',
    says: [['d.bannerShown', 'true', 'letterhead'], ['d.pictureLocked', 'true', 'it is locked'], ['d.imageSame', 'true', 'byte for byte'], ['d.rasterOutside', '0', 'no pixel'], ['d.objectsIdentical', String(d.objectsIdentical), words(d.objectsIdentical)], ['d.objectsInOriginal', String(d.objectsInOriginal), words(d.objectsInOriginal)], ['d.integrity', 'true', 'same'], ['d.changedAreCatalogAndPage', 'true', 'same']] },
  { id: 'b4', text: 'M: The same PDF came back, and the page gives a spreadsheet file too, with real sums. Open it again: the history is inside both.', says: [['d.sumFormulas', String(d.sumFormulas), 'real sums'], ['d.historyInBoth', 'true', 'inside both'], ['d.historyOnSheetPage', 'true', 'open it again'], ['d.noDoorText', 'true', 'spreadsheet file']] },
  { id: 'b5', text: 'F: What happened to that cell? | M: Its story: every value it had, who changed it, and when.', says: [['d.storyOk', 'true', 'every value']] },
  FILM === '1' ? null : { id: 'choice', hold: 3.6 },
  erp(() => ({ id: 'b6', text: 'F: Can the ERP print a report like this? | M: Yes. Open it here, change a figure, and the page names the totals that no longer agree.', says: [['d.erpReportReady', 'true', 'print a report'], ['d.erpPdfOnePage', 'true', 'print a report'], ['d.erpAddsUp', 'true', 'open it here'], ['d.erpEditNames', 'true', 'names the totals']] })),
  erp(() => ({ id: 'b6u', text: 'M: Undo, and it adds up again.', says: [['d.erpUndoAdds', 'true', 'adds up again']] })),
  erp(() => ({ id: 'b7a', text: 'M: File an invoice for ' + words(d.invoiceDollars) + ' dollars ' + words(d.invoiceCents) + '. It is saved as a draft, and nothing is posted yet.', says: [['d.filedDraft', 'true', 'draft'], ['d.sentNoDocAction', 'true', 'nothing is posted'], ['d.invoiceDollars', String(d.invoiceDollars), words(d.invoiceDollars)], ['d.invoiceCents', String(d.invoiceCents), words(d.invoiceCents)]] })),
  erp(() => ({ id: 'b7b', text: 'M: Open it in the ERP. A person presses Complete, and then the entries are made. Debit equals credit.', says: [['d.erpDraft', 'true', 'open it in the erp'], ['d.completed', 'true', 'presses complete'], ['d.refreshPosted', 'true', 'entries are made'], ['d.erpOnce', 'true', 'open it in the erp'], ['d.postedBalanced', 'true', 'debit equals credit']] })),
  { id: 'b8', text: 'M: The same page, on an emulated phone. A file of ' + words(d.longPages) + ' pages shows page one in ' + secs(d.longFirstMs) + ' seconds. The page is ' + words(Math.round(d.firstVisitBytes / 1000)) + ' kilobytes, and it works with the network switched off.', says: [['d.firstVisitBytes', String(d.firstVisitBytes), words(Math.round(d.firstVisitBytes / 1000))], ['d.offlineOk', 'true', 'network switched off'], ['d.phoneTapOk', 'true', 'emulated phone'], ['d.longPages', String(d.longPages), words(d.longPages)], ['d.longFirstMs', String(d.longFirstMs), secs(d.longFirstMs)], ['d.longOk', 'true', 'page one']] },
  { id: 'close', text: 'M: ERP is now a utility, no longer a luxury. It is granted free.', says: [] },   // the owner's line, verbatim
  { id: 'prior', hold: 5.5 }   // the final silent "Prior art / credentials" card; its lines come from out/credits.json (credits.js)
].filter(Boolean);

// FILM 2 (a file dragged into the ERP: a REVIEW cut for the owner, exactly what is live): numbers spelled in words from the build's own facts (d2.*); no novelty word in the voice (the page's own dialog words are quoted on screen only)
const f2 = F.f2 || {};
const film2 = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'e1', text: 'F: Where are we? | M: The ERP, logged in as the demo administrator, under the HQ organisation. Unprocessed documents: ' + words(f2.u0) + '.', says: [['d.f2LoginHq', 'true', 'hq organisation'], ['f2.u0', String(f2.u0), words(f2.u0)]] },
  { id: 'e2', text: 'M: A spreadsheet file, with its invoice cells marked. I drag it onto the ERP.', says: [['d.f2FileMarked', 'true', 'marked']] },
  { id: 'e3', text: 'M: Everything in it is known, so one draft appears: In Progress, nothing posted, and the file is attached. Unprocessed documents: ' + words(f2.u1) + '.', says: [['d.f2DraftOne', 'true', 'one draft'], ['d.f2Attached', 'true', 'attached'], ['f2.u1', String(f2.u1), words(f2.u1)]] },
  { id: 'e4a', text: 'F: And if the partner is not in the books? | M: It asks before anything is written. Cancel writes nothing.', says: [['d.f2AskOk', 'true', 'it asks'], ['d.f2CancelNothing', 'true', 'writes nothing']] },
  { id: 'e4b', text: 'M: Drop it again and press OK. The partner and the ' + words(f2.nProducts) + ' products are made, then the draft, on that partner.', says: [['d.f2Created', 'true', 'partner'], ['f2.nProducts', String(f2.nProducts), words(f2.nProducts)], ['d.f2DraftOnPartner', 'true', 'draft']] },
  { id: 'e5', text: 'M: The window\'s own Complete posts that draft, and its entries are made. ' + ((f2.complete || {}).refreshMismatch ? 'After Refresh the row still says Not Posted here, and says Posted when the record is opened again. ' : 'After Refresh the row says Posted, and debit equals credit. ') + 'Unprocessed documents: ' + words(f2.u3) + '.', says: [['d.f2Completed', 'true', 'complete'], ['d.f2Balanced', 'true', 'entries'], ['f2.u3', String(f2.u3), words(f2.u3)]].concat((f2.complete || {}).refreshMismatch ? [['d.f2RefreshMismatchShown', 'true', 'still says not posted']] : [['d.f2RefreshPosted', 'true', 'says posted'], ['d.f2Balanced', 'true', 'debit equals credit']]) },
  { id: 'e6', text: 'M: Refusals are in plain words, and nothing is written: no organisation, no marks, the same number again.', says: [['d.f2Refusals', 'true', 'plain words']] },
  { id: 'close', text: 'M: ERP is now a utility, no longer a luxury. It is granted free.', says: [] },
  { id: 'prior', hold: 5.5 }
];
// FILM 3 (Organise + the invoice inside): every figure in words from the build's own facts (f3.*, d.f3*); no novelty word, no compliance word, no "e-invoice" (the guard's not-said list)
const f3 = F.f3 || {}, n3 = f3.numbers || {};
const film3 = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'o1', text: 'F: What is in this file? | M: An invoice of ' + words((f3.o1 || {}).pages || 0) + ' pages. Page two was printed sideways, and the last page is blank.', says: [['f3.o1.pages', '3', 'three'], ['d.f3Open', 'true', 'sideways']] },
  { id: 'o2', text: 'M: Organise shows a grid. Select page two and turn it right. Select the blank page and delete it. Undo brings it back, redo removes it.', says: [['d.f3Says', 'true', 'turn it right'], ['d.f3Rotate', 'true', 'turn it right'], ['d.f3Delete', 'true', 'delete'], ['d.f3UndoRedo', 'true', 'undo']] },
  { id: 'o3', text: 'M: The keyboard works too. Alt and the left arrow moves page two to the front, Alt and the right arrow puts it back.', says: [['d.f3Keys', 'true', 'keyboard']] },
  { id: 'o4', text: 'M: Download. The file has ' + words(((f3.o4 || {}).result || {}).pages || 0) + ' pages, the page says the invoice data inside still lists every line, and the history records what was done.', says: [['f3.o4.result.pages', '2', 'two'], ['d.f3InvoiceKept', 'true', 'still lists every line'], ['d.f3Downloaded', 'true', 'download'], ['d.f3History', 'true', 'history']] },
  { id: 'o5', text: 'M: Extract is different. Page one becomes its own file, and the page says the invoice data was not kept.', says: [['d.f3ExtractLoss', 'true', 'not kept']] },
  { id: 'e1', text: 'F: And in the books? | M: The ERP, logged in at HQ. I drag the organised file onto it. It reads the invoice data inside, and drafts a supplier invoice with its ' + words(((f3.erp || {}).draft || {}).lines ? f3.erp.draft.lines.length : 0) + ' lines. The total is ' + words(d.f3Dollars || 0) + ' dollars ' + words(d.f3Cents || 0) + ', the same as the paper. In progress, nothing posted.', says: [['f3.erp.session.org', '11', 'hq'], ['d.f3Drafted', 'true', 'drafts'], ['d.f3DraftEqualsData', 'true', 'lines'], ['d.f3Dollars', String(d.f3Dollars), words(d.f3Dollars || 0)], ['d.f3Cents', String(d.f3Cents), words(d.f3Cents || 0)], ['d.f3InvoiceValid', 'true', 'same as the paper']] },
  { id: 'e2', text: 'M: The same invoice, with its total changed by another tool, is refused. The page names the rule that fails, and nothing is written.', says: [['d.f3Refused', 'true', 'refused']] },
  { id: 'numbers', text: 'M: Of the real public invoices, ' + words(n3.carry || 0) + ' carry their data and ' + words(n3.drafted || 0) + ' were drafted, equal to it except the books\' tax. Organise was right on ' + words(n3.organiseFiles || 0) + ' real files.', says: [['f3.numbers.carry', String(n3.carry), words(n3.carry || 0)], ['f3.numbers.drafted', String(n3.drafted), words(n3.drafted || 0)], ['f3.numbers.organiseFiles', String(n3.organiseFiles), words(n3.organiseFiles || 0)], ['d.f3NumbersOk', 'true', 'real']] },
  { id: 'close', text: 'M: ERP is now a utility, no longer a luxury. It is granted free.', says: [] },
  { id: 'prior', hold: 5.5 }
];
// FILM 4 (CONCEPT: a code on the page is data) and FILM 5 (IT RECOMPUTES): figures in words from the build's own facts (f4.*, f5.*, d.f4*, d.f5*); the guard's not-said list applies (no "e-invoice", no compliance, no novelty word)
const f4 = F.f4 || {}, f5 = F.f5 || {};
const film4 = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'q1', text: 'F: What is this square on an invoice? | M: A code. The page reads it on this device and says what it is: a MyInvois link with its identifier. The link is shown, and it is not opened. The invoice is made for this film.', says: [['d.f4Found', 'true', 'reads it'], ['d.f4LinkShown', 'true', 'not opened']] },
  { id: 'q2', text: 'M: When the printed total is not the total in the code, the page says so in words.', says: [['d.f4Disagrees', 'true', 'says so']] },
  { id: 'q3', text: 'F: And in the books? | M: The ERP, logged in at HQ. I drag the invoice onto it. It is drafted, in progress, nothing posted, and the draft carries the code\'s identifier and the portal link. It does not claim the code is valid.', says: [['f4.erp.session.org', '11', 'hq'], ['d.f4Drafted', 'true', 'drafted'], ['d.f4CodeWords', 'true', 'portal link'], ['d.f4NotValid', 'true', 'not claim']] },
  { id: 'q4', text: 'M: A code that contradicts the invoice data is refused. The code says ' + words(d.f4CodeDollars || 0) + ' dollars ' + words(d.f4CodeCents || 0) + ', the invoice says ' + words(d.f4Dollars || 0) + ' dollars ' + words(d.f4Cents || 0) + ', and nothing is written.', says: [['d.f4Refused', 'true', 'refused'], ['d.f4CodeDollars', '199', words(d.f4CodeDollars || 0)], ['d.f4CodeCents', '50', words(d.f4CodeCents || 0)], ['d.f4Dollars', '189', words(d.f4Dollars || 0)], ['d.f4Cents', '50', words(d.f4Cents || 0)]] },
  { id: 'q5', text: 'M: The formats are rows in one table, and a country is one more row. The checks run on the live site judged ' + words(d.f4Judged || 0) + ' claims. India is not read.', says: [['d.f4Formats', 'true', 'one table'], ['d.f4Judged', String(d.f4Judged), words(d.f4Judged || 0)]] },
  { id: 'close', text: 'M: ERP is now a utility, no longer a luxury. It is granted free.', says: [] },
  { id: 'prior', hold: 13.0, text: 'M: This is a concept. It was shown on made invoices and public examples, not on real invoices, and not in production.', says: [['d.f4Concept', 'true', 'concept']] }
];
const film5 = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'r1', text: 'F: Where do I start? | M: The start panel offers both samples side by side. I open the sample invoice.', says: [['d.f5Start', 'true', 'both samples'], ['d.f5Open', 'true', 'sample invoice']] },
  { id: 'r2', text: 'M: I change a quantity. The line amount, the subtotal and the total follow, and the page lights them. The total is now ' + words(d.f5Dollars || 0) + ' dollars ' + words(d.f5Cents || 0) + '.', says: [['d.f5Qty', 'true', 'follow'], ['d.f5Dollars', String(d.f5Dollars), words(d.f5Dollars || 0)], ['d.f5Cents', String(d.f5Cents), words(d.f5Cents || 0)]] },
  { id: 'r3', text: 'M: I change the amount per unit, and they follow again. The total is ' + words(d.f5Dollars2 || 0) + ' dollars.', says: [['d.f5Price', 'true', 'follow'], ['d.f5Dollars2', String(d.f5Dollars2), words(d.f5Dollars2 || 0)]] },
  { id: 'r4', text: 'M: One undo takes that change back.', says: [['d.f5Undo', 'true', 'undo']] },
  { id: 'r5', text: 'M: The cross closes the file. It asks before it closes, because the edits are not saved. Then it is back at the start.', says: [['d.f5Close', 'true', 'asks before']] },
  { id: 'r6', text: 'M: Now the sample report. I change one figure, and its row and column totals follow.', says: [['d.f5ReportFollows', 'true', 'totals follow']] },
  { id: 'r7', text: 'M: The cross again, back to the start.', says: [] },
  { id: 'close', text: 'M: ERP is now a utility, no longer a luxury. It is granted free.', says: [] },
  { id: 'prior', hold: 10.0, text: 'M: Recompute is shown on the two samples, not on real invoices.', says: [['d.f5Concept', 'true', 'samples']] }   // owner 2026-11-30: "Concept does not arise on Recompute" - the concept sentence cut
];
// FILM 7 (ANTI PHISHING QR SCANNER, SHEET_FRONT_DOOR §49): every figure in words from the build's own facts (f7.*, d.f7*). The page states FACTS: the voice never says "safe", "unsafe", "scam detected", "blocked" (guard.js, FILM 7 list);
//   no novelty word. "Pointing opens nothing" rests on d.f7NoRequests (0 requests and 0 tabs while pointing at all six codes). The close is the owner's own line, verbatim.
const CLOSE7 = 'M: We protect you with not just open source code, but anti scam scanning.';
exports.CLOSE7 = CLOSE7;
const film7 = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'p1', text: 'F: A letter says, scan to pay the re-delivery fee. | M: Point at the code. Before anything opens, the page shows the whole address. It is plain http, it goes to a bare number, and the name before the at sign is not where it goes. Pointing opens nothing.',
    says: [['d.f7P1', 'true', 'whole address'], ['d.f7NoRequests', 'true', 'pointing opens nothing'], ['d.f7Requests', '0', 'opens nothing']] },
  { id: 'p2', text: 'F: And a login letter? | M: This address is written in another alphabet. The page shows how it reads, and says that such letters can look like familiar ones.', says: [['d.f7P2', 'true', 'another alphabet']] },
  { id: 'p3a', text: 'M: An invoice with a payment code. The page reads who gets paid, the city, and the amount: ' + words(d.f7Ringgit || 0) + ' ringgit. Its check digits match.', says: [['d.f7P3', 'true', 'check digits match'], ['d.f7Ringgit', '10', words(d.f7Ringgit || 0) + ' ringgit']] },
  { id: 'p3b', text: 'M: The same code, with its amount changed to ' + words(d.f7RinggitChanged || 0) + '. The check digits no longer match, and the page says the code was damaged or altered.', says: [['d.f7P3b', 'true', 'no longer match'], ['d.f7RinggitChanged', '90', words(d.f7RinggitChanged || 0)]] },
  { id: 'p4', text: 'F: And a cafe flyer? | M: A Wi-Fi code. The page shows the network name, and keeps the password hidden until you ask. A network\'s name says nothing about who runs it.', says: [['d.f7P4', 'true', 'password hidden']] },
  { id: 'p5', text: 'M: A code the page does not know is shown as plain text, as written. This one says, reply yes to claim your prize. Nothing is opened from it.', says: [['d.f7P5', 'true', 'does not know'], ['d.f7NoRequests', 'true', 'nothing is opened']] },
  { id: 'close', text: CLOSE7, says: [] },
  { id: 'invite', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'prior', hold: 11.0, text: 'M: It shows what a code holds. It does not judge the code, it does not check a payee with a bank, and it does not catch every lure.', says: [['d.f7Witness', 'true', 'what a code holds']] }
];
// FILM 8 (EDITING BASICS, PDF_EDITING_BASICS E1-E4): every figure spelled from the build's facts; no "perfect", no "just like Word", no "legal signature" in OUR words (guard.js FILM 8 list); "nothing is uploaded" only because d.noUpload was measured.
const CLOSE8 = 'M: Add text. Move a picture. Add a picture of a signature. Fill a form. Nothing is uploaded.';
exports.CLOSE8 = CLOSE8;
const film8 = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'g1', text: 'F: A ledger of ' + words(d.f8Pages || 0) + ' pages. I go to page two, and change a figure. | M: The total on that page follows. The other pages stay as they were. Of ' + words(d.f8CorpusMulti || 0) + ' public files with more than one page, ' + words(d.f8CorpusEditable || 0) + ' can now be edited past page one.',
    says: [['d.f8Pages', '3', words(d.f8Pages || 0) + ' pages'], ['d.f8PageTwo', 'true', 'page two'], ['d.f8E1Edit', 'true', 'change a figure'], ['d.f8E1Follow', 'true', 'total on that page follows'], ['d.f8E1Others', 'true', 'other pages stay as they were'], ['d.f8CorpusMulti', '64', words(d.f8CorpusMulti || 0)], ['d.f8CorpusEditable', '63', words(d.f8CorpusEditable || 0)]] },
  { id: 'g2', text: 'F: Can I add words of my own? | M: Click where the text should start, and type a word. It is drawn on the page, in a standard font.', says: [['d.f8E2Add', 'true', 'standard font'], ['d.f8E2Word', 'true', 'a word']] },
  { id: 'g3', text: 'M: One undo takes it back, byte for byte.', says: [['d.f8UndoByteSame', 'true', 'byte for byte']] },
  { id: 'g4', text: 'F: And a picture? | M: Click it, and drag it.', says: [['d.f8E3Move', 'true', 'drag it']] },
  { id: 'g5', text: 'M: A picture of a signature can be added, with its white made see-through, and kept on this device.', says: [['d.f8E3bAdd', 'true', 'see-through'], ['d.f8E3bKeep', 'true', 'kept on this device']] },
  { id: 'g6', text: 'F: And a form? | M: Type in a field, tick a box, choose a visit. Three steps, and three undos bring the form back.', says: [['d.f8E4Fill', 'true', 'tick a box'], ['d.f8E4Undo', 'true', 'three undos']] },
  { id: 'close', text: CLOSE8, says: [['d.f8NoUpload', 'true', 'nothing is uploaded']] },
  { id: 'invite', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'prior', hold: 10.0, text: 'M: It is not a word processor: it keeps your file\'s own text and fonts. The limits are on the card.', says: [['d.f8Witnesses', 'true', 'not a word processor']] }
];
// FILM 11 (XLS, XLS_LOCAL_EDITOR X6): every figure spelled from the build's facts; no "perfect", "guarantee", "secure", "safe", "tamper-proof", "authentic", "genuine", "unrecoverable", no "digital signature" in OUR words (guard.js FILM 8 + FILM 11 lists); no product named in the voice (the cards name the readers);
// "nothing is uploaded" only because d.noUpload was measured; the page is never called offline in the voice (the cover and the last card say it, behind the XLSOFF verdict line).
const CLOSE11 = 'M: Your spreadsheet, edited where it stands. Nothing is uploaded.';
exports.CLOSE11 = CLOSE11;
const film11 = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'b1', text: 'F: I change one number in my budget. | M: The cells that depend on it follow. The page names the parts it changed, and what it kept as it was: the chart, the table, the conditional format.',
    says: [['d.f11EditOk', 'true', 'change one number'], ['d.f11Dependents', 'true', 'depend on it'], ['d.f11Changed', 'true', 'names the parts'], ['d.f11Kept', 'true', 'chart']] },
  { id: 'b2', text: 'F: Is it still my file? | M: I download it and read it with other tools. ' + words(d.f11RawIdentical || 0) + ' of ' + words(d.f11RawTotal || 0) + ' parts are byte for byte the same, and two readers show the typed number and the totals. The usual way loses the chart and the table, or the stored results.',
    says: [['d.f11RawEq', 'true', 'byte for byte'], ['d.f11RawIdentical', String(d.f11RawIdentical), words(d.f11RawIdentical || 0)], ['d.f11RawTotal', String(d.f11RawTotal), words(d.f11RawTotal || 0)], ['d.f11Readers', 'true', 'two readers'], ['d.f11Usual', 'true', 'usual way']] },
  { id: 'b3', text: 'F: Who changed what? | M: Editing adds a hidden sheet inside the file: its history. Each entry has the cell, before and after, the name I typed, and the time. Rewind adds a step, nothing is cut. A checkpoint squashes old steps within a size budget. A clean copy has no history.',
    says: [['d.f11HistHidden', 'true', 'hidden sheet'], ['d.f11HistWho', 'true', 'name i typed'], ['d.f11HistStory', 'true', 'before and after'], ['d.f11Rewind', 'true', 'adds a step'], ['d.f11Checkpoint', 'true', 'size budget'], ['d.f11Clean', 'true', 'no history']] },
  { id: 'b4', text: 'M: It is light: about ' + words(d.f11OpenMsPerMBr || 0) + ' milliseconds a megabyte to open, ' + words(d.f11EditMsPerMBr || 0) + ' to edit. It works with the server stopped. On public workbooks, ' + words(d.f11CorpusOpened || 0) + ' opened, ' + words(d.f11CorpusEdited || 0) + ' edited, undo gave the original back each time.',
    says: [['d.f11Budget', 'true', 'light'], ['d.f11OpenMsPerMBr', String(d.f11OpenMsPerMBr), words(d.f11OpenMsPerMBr || 0)], ['d.f11EditMsPerMBr', String(d.f11EditMsPerMBr), words(d.f11EditMsPerMBr || 0)], ['d.f11Offline', 'true', 'server stopped'], ['d.f11CorpusOpened', String(d.f11CorpusOpened), words(d.f11CorpusOpened || 0)], ['d.f11CorpusEdited', String(d.f11CorpusEdited), words(d.f11CorpusEdited || 0)], ['d.f11Corpus', 'true', 'undo gave the original back']] },
  { id: 'close', text: CLOSE11, says: [['d.f11NoUpload', 'true', 'nothing is uploaded']] },
  { id: 'invite', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'prior', hold: 8.0, text: 'M: Spreadsheet apps exist. What is here is where it runs. The limits are on the card.', says: [['d.f11Witnesses', 'true', 'limits are on the card']] }
];
// FILM 10 (REDACTION, PDF_EDITING_BASICS F1): every figure spelled from the build's facts; no "perfect", no "guarantee", no "secure" / "safe", no "digital signature" in OUR words (guard.js FILM 8 + FILM 10 lists); "nothing is uploaded" only because d.noUpload was measured.
const CLOSE10 = 'M: Delete is not redact. Redact it for real, and look inside. Nothing is uploaded.';
exports.CLOSE10 = CLOSE10;
const film10 = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'b1', text: 'F: I type another word over an old one. | M: The page shows it, and three readers cannot find the old word. But the file still holds it, in its own history: ' + words(d.f10HistEntries || 0) + ' entries.',
    says: [['d.f10EditOk', 'true', 'type another word'], ['d.f10Leak', 'true', 'still holds it'], ['d.f10HistEntries', String(d.f10HistEntries), words(d.f10HistEntries || 0)]] },
  { id: 'b2', text: 'F: So I take it out for real. | M: I type a word, draw a box over a figure, and press Redact. The page says what it removed, page by page. The saved copy has a name that says redacted. The old word, the removed word and the figure are in no place of the file. Every kept word stayed where it was, and the history starts again with one line.',
    says: [['d.f10Counted', 'true', 'draw a box'], ['d.f10SaysRemoved', 'true', 'what it removed'], ['d.f10Named', 'true', 'name that says redacted'], ['d.f10Removed', 'true', 'in no place of the file'], ['d.f10Kept0', 'true', 'stayed where it was'], ['d.f10NewChain', 'true', 'history starts again']] },
  { id: 'b3', text: 'F: What else does a file carry? | M: Look inside. Information fields, a metadata block, an attached file, a comment, a link, an older save. One press removes what can be removed, and the words on the page do not change.',
    says: [['d.f10AuditKinds', 'true', 'attached file'], ['d.f10AuditNone', 'true', 'removes what can be removed'], ['d.f10TextSame', 'true', 'words on the page do not change']] },
  { id: 'b4', text: 'M: On public files, ' + words(d.f10CorpusRedacted || 0) + ' of ' + words(d.f10CorpusWithText || 0) + ' with text were redacted and read back, and ' + words(d.f10CorpusInfo || 0) + ' of ' + words(d.f10CorpusFiles || 0) + ' carry information fields.',
    says: [['d.f10CorpusRedacted', String(d.f10CorpusRedacted), words(d.f10CorpusRedacted || 0)], ['d.f10CorpusWithText', String(d.f10CorpusWithText), words(d.f10CorpusWithText || 0)], ['d.f10CorpusInfo', String(d.f10CorpusInfo), words(d.f10CorpusInfo || 0)], ['d.f10CorpusFiles', String(d.f10CorpusFiles), words(d.f10CorpusFiles || 0)]] },
  { id: 'close', text: CLOSE10, says: [['d.f10NoUpload', 'true', 'nothing is uploaded']] },
  { id: 'invite', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'prior', hold: 10.0, text: 'M: Redaction exists in other tools. What is here is where it runs. The limits are on the card.', says: [['d.f10Witnesses', 'true', 'limits are on the card']] }
];
// FILM 9 (HISTORY, PDF_EDITING_BASICS F2 / F3 / F4): every figure spelled from the build's facts; the voice makes no promise (no "guarantee", "secure", "safe", "tamper-proof", "authentic", "genuine", "unrecoverable": guard.js FILM 9 list) and says no "digital signature" (FILM 8 list);
// "nothing is uploaded" only because d.f9NoUpload was measured; Verify is said to show "the file against its own record, not who made it" (the page's own sentence).
const CLOSE9 = 'M: Your PDF remembers every step. Nothing is uploaded.';
exports.CLOSE9 = CLOSE9;
const film9 = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'b1', text: 'F: I changed a figure. | M: Every save is a tick. Click one: what changed, before and after. Drag back: the file as it was. Restore adds a step; nothing is cut. Undo takes it back.',
    says: [['d.f9Edit', 'true', 'changed a figure'], ['d.f9TickClick', 'true', 'before and after'], ['d.f9Drag', 'true', 'as it was'], ['d.f9Restore', 'true', 'restore adds a step'], ['d.f9Undo', 'true', 'undo takes it back']] },
  { id: 'b2', text: 'F: Is this my file? | M: Verify this file: its record is linked, ' + words(d.f9VerifyEntries || 0) + ' entries, the printed figures match. A plain PDF gets its S H A number. This shows the file against its own record, not who made it.',
    says: [['d.f9VerifyHist', 'true', 'record is linked'], ['d.f9VerifyEntries', String(d.f9VerifyEntries), words(d.f9VerifyEntries || 0)], ['d.f9VerifyPlain', 'true', 'plain pdf gets']] },
  { id: 'b3', text: 'F: Two people edited one file. | M: Load the other copy. The page lists what each side changed. Merge: both figures are in, and three readers agree.',
    says: [['d.f9MergePlan', 'true', 'lists what each side changed'], ['d.f9Merged', 'true', 'both figures are in'], ['d.f9MergeRead', 'true', 'three readers agree']] },
  { id: 'b4', text: 'F: Where is this total from? | M: Click it: the sum, row by row, each figure boxed. It covers the totals it can work out: ' + words(d.f9ExExplained || 0) + ' of ' + words(d.f9ExFigures || 0) + ' figures.',
    says: [['d.f9Explain', 'true', 'row by row'], ['d.f9ExExplained', String(d.f9ExExplained), words(d.f9ExExplained || 0)], ['d.f9ExFigures', String(d.f9ExFigures), words(d.f9ExFigures || 0)]] },
  { id: 'b5', text: 'M: On public files: ' + words(d.f9HsScrubbed || 0) + ' steps, none disagreed; ' + words(d.f9McMerged || 0) + ' copies merged, ' + words(d.f9McAgree || 0) + ' read back the same.',
    says: [['d.f9HsScrubbed', String(d.f9HsScrubbed), words(d.f9HsScrubbed || 0)], ['d.f9Corpus', 'true', 'none disagreed'], ['d.f9McMerged', String(d.f9McMerged), words(d.f9McMerged || 0)], ['d.f9McAgree', String(d.f9McAgree), words(d.f9McAgree || 0)]] },
  { id: 'close', text: CLOSE9, says: [['d.f9NoUpload', 'true', 'nothing is uploaded']] },
  { id: 'invite', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'prior', hold: 8.5, text: 'M: Other tools keep versions and comments. What is here is where it runs. The limits are on the card.', says: [['d.f9Witnesses', 'true', 'limits are on the card']] }
];
// FILM "Malaysian E-Invoice Integration" CH 0 (FILM=ei0; bim-compiler prompts/EINVOICE_MY.md §7): figures in words from the build's own facts (ei0.*, d.ei0*). "e-invoice" IS this film's subject (the guard allows it for ei0 only);
//   no compliance word, no novelty word, no "only"/"new"/"first" (the guard's lists). LHDN's rules are said as LHDN's own words, read from the lane file that cites LHDN's PDFs.
const ei = F.ei0 || {}, eir = ei.rules || {};
const filmEi0 = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'r0', text: 'F: Who has to issue e-invoices? | M: LHDN\'s own guideline. Below ' + words(d.ei0ExemptMillions || 0) + ' million ringgit a year, nobody has to. Up to ' + words(d.ei0MustToM || 0) + ' million, since January twenty twenty-six. And until the end of twenty twenty-seven, one combined e-invoice a month is enough, within ' + words(d.ei0MonthlyDays || 0) + ' days.',
    says: [['d.ei0Rules', 'true', 'own guideline'], ['d.ei0ExemptMillions', '3', words(d.ei0ExemptMillions || 0) + ' million'], ['d.ei0MustToM', '5', words(d.ei0MustToM || 0) + ' million'], ['d.ei0SinceYear', '2026', 'twenty twenty-six'], ['d.ei0RelaxYear', '2027', 'twenty twenty-seven'], ['d.ei0MonthlyDays', '7', words(d.ei0MonthlyDays || 0) + ' days']] },
  { id: 'm1', text: 'F: A supplier sends me a validated e-invoice. | M: Drag the file onto the ERP. It asks before it adds the supplier. Then a draft purchase invoice appears, for ' + words(d.ei0Ringgit || 0) + ' ringgit ' + words(d.ei0Sen || 0) + ', in progress, nothing posted. It keeps LHDN\'s identifier and the validation link.',
    says: [['d.ei0Setup', 'true', 'erp'], ['d.ei0Asked', 'true', 'it asks'], ['d.ei0Drafted', 'true', 'nothing posted'], ['d.ei0Ringgit', '361', words(d.ei0Ringgit || 0) + ' ringgit'], ['d.ei0Sen', '50', words(d.ei0Sen || 0)], ['d.ei0TotalEqual', 'true', 'ringgit'], ['d.ei0UuidKept', 'true', 'validation link']] },
  { id: 'm2', text: 'M: One that LHDN shows as cancelled is refused, and nothing is written.', says: [['d.ei0CancelRefused', 'true', 'refused']] },
  { id: 'm3', text: 'F: And for my own sales? | M: That is the e-Invoice plugin. The system administrator starts it. Nothing is loaded yet, and no table is made.', says: [['d.ei0Installed', 'true', 'system administrator'], ['d.ei0Starting', 'true', 'no table is made']] },
  { id: 'm4', text: 'M: Open its window from the menu. That is when its ' + words(d.ei0TablesMade || 0) + ' tables are made. A sale can go into one e-invoice at most: the database refuses a second.',
    says: [['d.ei0Leaf', 'true', 'from the menu'], ['d.ei0TablesOnOpen', 'true', 'tables are made'], ['d.ei0TablesMade', '2', words(d.ei0TablesMade || 0) + ' tables'], ['d.ei0Window', 'true', 'its window'], ['d.ei0Unique', 'true', 'refuses a second']] },
  { id: 'part2', text: 'M: Part two is next, not built yet. Last month\'s sales, sorted. One combined e-invoice for the receipts. And the file the MyInvois portal takes, made on your own computer.', says: [] },
  { id: 'close', text: 'M: ERP is now a utility, no longer a luxury. It is granted free.', says: [] },
  { id: 'prior', hold: 9.0 }
];
// FILM "When do I need E-Invoice?" CH 0 (FILM=ei1; bim-compiler prompts/EINVOICE_MY.md §18): the "Do I have to?" page answered for three businesses, then the monthly loop in the ERP. Figures in words from
//   d.ei1* (facts.json). The portal step is a MOCK-UP and the voice says so ("drawn, not filmed"); no "upload" word (the guard ties that word to a measurement of the PDF page only); no compliance word.
const filmEi1 = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'w1', text: 'F: When do I need e-invoice? | M: Ask the page. A stall selling under ' + words(d.ei1ExemptMillions || 0) + ' million ringgit a year does not have to issue. It still receives e-invoices from bigger suppliers, and LHDN reviews this from time to time.',
    says: [['d.ei1Page', 'true', 'ask the page'], ['d.ei1Stall', 'true', 'does not have to issue'], ['d.ei1ExemptMillions', '3', words(d.ei1ExemptMillions || 0) + ' million']] },
  { id: 'w2', text: 'F: And a shop selling a bit more, up to five million? | M: Then it must, since January twenty twenty-six. But until the end of twenty twenty-seven, one combined e-invoice a month is enough.',
    says: [['d.ei1Small', 'true', 'one combined e-invoice a month'], ['d.ei1SmallYear', '2026', 'twenty twenty-six'], ['d.ei1RelaxYear', '2027', 'twenty twenty-seven']] },
  { id: 'w3', text: 'M: Bigger firms, since July twenty twenty-five. And a sale above ' + words(d.ei1PerSale ? d.ei1PerSale / 1000 : 0) + ' thousand ringgit gets its own e-invoice.',
    says: [['d.ei1Bigger', 'true', 'bigger firms'], ['d.ei1BiggerYear', '2025', 'twenty twenty-five'], ['d.ei1PerSale', '10000', words(d.ei1PerSale ? d.ei1PerSale / 1000 : 0) + ' thousand']] },
  { id: 'loop', text: 'F: So how do I do it easily? | M: From your own books, one file a month.', says: [] },
  { id: 'n1', text: 'M: Sell as usual in the ERP. When you complete a sale, it is filed for LHDN in the same save. The buyer with a tax number gets its own e-invoice. The cash sales go into the month\'s combined one.',
    says: [['d.ei1Filed', 'true', 'in the same save'], ['d.ei1Sales', '3', 'sale']] },
  { id: 'n2', text: 'M: After the month ends, one press makes the file the MyInvois portal takes. ' + words(d.ei1FileDocs || 0).replace(/^./, (c) => c.toUpperCase()) + ' e-invoices, one file.',
    says: [['d.ei1Made', 'true', 'one press'], ['d.ei1FileDocs', '2', words(d.ei1FileDocs || 0) + ' e-invoices']] },
  { id: 'mock', text: 'F: And then? | M: You hand it to LHDN yourself, on the MyInvois portal, with your own login. This step is drawn here, not filmed.', says: [] },
  { id: 'n3', text: 'M: Bring LHDN\'s answer back. Drop its file on the ERP window, and both e-invoices are valid, each with LHDN\'s identifier.',
    says: [['d.ei1Answer', 'true', 'answer back'], ['d.ei1Valid', '2', 'both']] },
  { id: 'n4', text: 'M: Print the invoice. LHDN\'s QR code is on your own invoice, and it reads back to the validation link.',
    says: [['d.ei1Qr', 'true', 'reads back to the validation link'], ['d.ei1NoErrors', 'true', 'print']] },
  { id: 'close', text: 'M: ERP is now a utility, no longer a luxury. It is granted free.', says: [] },
  { id: 'invite', text: 'M: Still on trial. Testers are welcome.', says: [] },
  { id: 'vs', hold: 15.0, text: 'M: And here is what each step takes, elsewhere and here. One step is still yours: handing the file to LHDN.', says: [] },
  { id: 'prior', hold: 9.0 }
];
// Malay cut (FILM_LANG=ms, owner 2026-12-01: "Do a Malay version"): the same beats and facts, the voice in Malay (Edge ms-MY, film_narration_fit_edge.py), numbers spelled in Malay from the facts.
//   Translated by the build session, not reviewed by a native speaker (said on the last card). "ERP" stays written ERP (the voice spells it, voice.js). LHDN's own word: e-Invois.
const MS1 = ['kosong', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'lapan', 'sembilan'];
const kata = (n) => { n = Math.round(n); if (n < 10) return MS1[n]; if (n === 10) return 'sepuluh'; if (n === 11) return 'sebelas'; if (n < 20) return MS1[n - 10] + ' belas';
  if (n < 100) return MS1[Math.floor(n / 10)] + ' puluh' + (n % 10 ? ' ' + MS1[n % 10] : ''); if (n < 1000) return (n < 200 ? 'seratus' : MS1[Math.floor(n / 100)] + ' ratus') + (n % 100 ? ' ' + kata(n % 100) : '');
  return (n < 2000 ? 'seribu' : kata(Math.floor(n / 1000)) + ' ribu') + (n % 1000 ? ' ' + kata(n % 1000) : ''); };
exports.kata = kata;
// FILM 7 MALAY cut (FILM=7 FILM_LANG=ms, owner 2026-12-01): the same beats and facts, the voice and every word of ours in Malay (Edge ms-MY Yasmin / Osman, film_narration_fit_edge.py), numbers spelled in Malay (kata) from the facts.
//   The product page stays English (it has no Malay UI): the strip quotes its words as written. No verdict word (selamat, tidak selamat, penipuan dikesan, disekat, dikesan): guard.js FILM 7 list. The close is the owner's line, translated faithfully.
const CLOSE7MS = 'M: Kami melindungi anda bukan sekadar dengan kod sumber terbuka, tetapi juga dengan imbasan anti penipuan.';
exports.CLOSE7MS = CLOSE7MS;
const film7ms = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'p1', text: 'F: Surat ini berkata, imbas untuk membayar caj penghantaran semula. | M: Halakan penunjuk pada kod. Sebelum apa-apa dibuka, halaman menunjukkan alamat penuhnya. Ia http biasa, ia menuju terus ke satu nombor, dan nama di hadapan tanda a-keong bukan destinasinya. Menunjuk tidak membuka apa-apa.',
    says: [['d.f7P1', 'true', 'alamat penuhnya'], ['d.f7NoRequests', 'true', 'menunjuk tidak membuka apa-apa'], ['d.f7Requests', '0', 'tidak membuka']] },
  { id: 'p2', text: 'F: Dan surat log masuk? | M: Alamat ini ditulis dengan huruf abjad lain. Halaman menunjukkan bagaimana ia dibaca, dan berkata huruf sebegini boleh kelihatan seperti huruf biasa.', says: [['d.f7P2', 'true', 'abjad lain']] },
  { id: 'p3a', text: 'M: Invois dengan kod pembayaran. Halaman membaca siapa yang dibayar, bandarnya, dan jumlahnya: ' + kata(d.f7Ringgit || 0) + ' ringgit. Digit semakannya sepadan.', says: [['d.f7P3', 'true', 'digit semakannya sepadan'], ['d.f7Ringgit', '10', kata(10) + ' ringgit']] },
  { id: 'p3b', text: 'M: Kod yang sama, jumlahnya ditukar kepada ' + kata(d.f7RinggitChanged || 0) + '. Digit semakan tidak lagi sepadan, dan halaman berkata kod itu rosak atau telah diubah.', says: [['d.f7P3b', 'true', 'tidak lagi sepadan'], ['d.f7RinggitChanged', '90', kata(90)]] },
  { id: 'p4', text: 'F: Dan risalah kafe? | M: Kod Wi-Fi. Halaman menunjukkan nama rangkaian, dan menyembunyikan kata laluan sehingga anda memintanya. Nama rangkaian tidak memberitahu siapa yang mengendalikannya.', says: [['d.f7P4', 'true', 'menyembunyikan kata laluan']] },
  { id: 'p5', text: 'M: Kod yang tidak dikenali halaman ditunjukkan sebagai teks biasa, seperti yang tertulis. Yang ini berkata, reply yes untuk menuntut hadiah. Tiada apa yang dibuka daripadanya.', says: [['d.f7P5', 'true', 'tidak dikenali'], ['d.f7NoRequests', 'true', 'tiada apa yang dibuka']] },
  { id: 'close', text: CLOSE7MS, says: [] },
  { id: 'invite', text: 'M: Masih dalam percubaan. Penguji dipelawa.', says: [] },
  { id: 'prior', hold: 10.0, text: 'M: Ia menunjukkan isi sesuatu kod. Ia tidak menilai kod itu, tidak menyemak penerima bayaran dengan bank, dan tidak menangkap setiap umpan.', says: [['d.f7Witness', 'true', 'isi sesuatu kod']] }
];

const filmEi0ms = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'r0', text: 'F: Siapa yang perlu mengeluarkan e-Invois? | M: Menurut garis panduan LHDN sendiri, perniagaan di bawah ' + kata(d.ei0ExemptMillions || 0) + ' juta ringgit setahun tidak perlu. Sehingga ' + kata(d.ei0MustToM || 0) + ' juta, wajib sejak Januari ' + kata(d.ei0SinceYear || 0) + '. Dan sehingga akhir ' + kata(d.ei0RelaxYear || 0) + ', satu e-Invois gabungan sebulan sudah memadai, dalam tempoh ' + kata(d.ei0MonthlyDays || 0) + ' hari.',
    says: [['d.ei0Rules', 'true', 'garis panduan lhdn'], ['d.ei0ExemptMillions', '3', kata(3) + ' juta'], ['d.ei0MustToM', '5', kata(5) + ' juta'], ['d.ei0SinceYear', '2026', kata(2026)], ['d.ei0RelaxYear', '2027', kata(2027)], ['d.ei0MonthlyDays', '7', kata(7) + ' hari']] },
  { id: 'm1', text: 'F: Pembekal menghantar e-Invois yang telah disahkan. | M: Seret fail itu ke dalam ERP. Ia bertanya dahulu sebelum menambah pembekal. Kemudian draf invois belian muncul, ' + kata(d.ei0Ringgit || 0) + ' ringgit ' + kata(d.ei0Sen || 0) + ' sen, masih dalam proses, belum dipos. Pengecam LHDN dan pautan pengesahan disimpan.',
    says: [['d.ei0Setup', 'true', 'erp'], ['d.ei0Asked', 'true', 'bertanya dahulu'], ['d.ei0Drafted', 'true', 'belum dipos'], ['d.ei0Ringgit', '361', kata(361) + ' ringgit'], ['d.ei0Sen', '50', kata(50) + ' sen'], ['d.ei0TotalEqual', 'true', 'ringgit'], ['d.ei0UuidKept', 'true', 'pautan pengesahan']] },
  { id: 'm2', text: 'M: Yang telah dibatalkan di LHDN ditolak, dan tiada apa yang ditulis.', says: [['d.ei0CancelRefused', 'true', 'ditolak']] },
  { id: 'm3', text: 'F: Bagaimana dengan jualan saya sendiri? | M: Itu tugas plugin e-Invois. Pentadbir sistem menghidupkannya. Belum ada yang dimuatkan, dan belum ada jadual dibuat.', says: [['d.ei0Installed', 'true', 'pentadbir sistem'], ['d.ei0Starting', 'true', 'belum ada jadual']] },
  { id: 'm4', text: 'M: Buka tetingkapnya dari menu. Pada saat itulah ' + kata(d.ei0TablesMade || 0) + ' jadualnya dibuat. Satu jualan hanya boleh masuk satu e-Invois: pangkalan data menolak yang kedua.',
    says: [['d.ei0Leaf', 'true', 'dari menu'], ['d.ei0TablesOnOpen', 'true', 'jadualnya dibuat'], ['d.ei0TablesMade', '2', kata(2) + ' jadualnya'], ['d.ei0Window', 'true', 'tetingkapnya'], ['d.ei0Unique', 'true', 'menolak yang kedua']] },
  { id: 'part2', text: 'M: Bahagian kedua akan menyusul, belum dibina. Jualan bulan lepas, disusun. Satu e-Invois gabungan untuk resit. Dan fail yang diterima portal MyInvois, dibuat di komputer anda sendiri.', says: [] },
  { id: 'close', text: 'M: ERP kini satu utiliti, bukan lagi kemewahan. Ia diberi percuma.', says: [] },
  { id: 'invite', text: 'M: Masih dalam percubaan. Penguji dipelawa.', says: [] },
  { id: 'prior', hold: 9.0 }
];
// FILM "When do I need E-Invoice?" CH 0, MALAY cut (FILM=ei1 FILM_LANG=ms, owner 2026-12-02: "Do Malay version"): the same beats and facts, the voice in Malay (Edge ms-MY), numbers spelled in Malay (kata) from the facts,
//   LHDN's own word "e-Invois". The owner is a native Malay speaker: no "not reviewed" line. "ERP" stays written ERP (the voice spells it). The portal step is a MOCK-UP: the voice says "dilukis, tidak dirakam".
const filmEi1ms = () => [
  { id: 'cover', hold: 4.0 },
  { id: 'w1', text: 'F: Bila saya perlu e-Invois? | M: Tanya halaman ini. Gerai yang jualannya di bawah ' + kata(d.ei1ExemptMillions || 0) + ' juta ringgit setahun tidak perlu mengeluarkannya. Ia tetap menerima e-Invois daripada pembekal yang lebih besar, dan LHDN menyemak perkara ini dari semasa ke semasa.',
    says: [['d.ei1Page', 'true', 'tanya halaman'], ['d.ei1Stall', 'true', 'tidak perlu mengeluarkannya'], ['d.ei1ExemptMillions', '3', kata(d.ei1ExemptMillions || 0) + ' juta']] },
  { id: 'w2', text: 'F: Bagaimana dengan kedai yang jualannya lebih sedikit, sehingga lima juta? | M: Maka wajib, sejak Januari ' + kata(d.ei1SmallYear || 0) + '. Tetapi sehingga akhir ' + kata(d.ei1RelaxYear || 0) + ', satu e-Invois gabungan sebulan sudah memadai.',
    says: [['d.ei1Small', 'true', 'satu e-invois gabungan sebulan'], ['d.ei1SmallYear', '2026', kata(2026)], ['d.ei1RelaxYear', '2027', kata(2027)]] },
  { id: 'w3', text: 'M: Firma yang lebih besar, sejak Julai ' + kata(d.ei1BiggerYear || 0) + '. Dan jualan melebihi ' + kata(d.ei1PerSale || 0) + ' ringgit mendapat e-Invois sendiri.',
    says: [['d.ei1Bigger', 'true', 'firma yang lebih besar'], ['d.ei1BiggerYear', '2025', kata(2025)], ['d.ei1PerSale', '10000', kata(10000) + ' ringgit']] },
  { id: 'loop', text: 'F: Jadi bagaimana saya lakukannya dengan mudah? | M: Daripada buku anda sendiri, satu fail sebulan.', says: [] },
  { id: 'n1', text: 'M: Jual seperti biasa dalam ERP. Apabila anda melengkapkan sesuatu jualan, ia difailkan untuk LHDN dalam simpanan yang sama. Pembeli yang ada nombor cukai mendapat e-Invois sendiri. Jualan tunai masuk ke dalam e-Invois gabungan bulan itu.',
    says: [['d.ei1Filed', 'true', 'dalam simpanan yang sama'], ['d.ei1Sales', '3', 'jualan']] },
  { id: 'n2', text: 'M: Selepas bulan berakhir, satu tekanan menghasilkan fail yang diterima portal MyInvois. ' + kata(d.ei1FileDocs || 0).replace(/^./, (c) => c.toUpperCase()) + ' e-Invois, satu fail.',
    says: [['d.ei1Made', 'true', 'satu tekanan'], ['d.ei1FileDocs', '2', kata(d.ei1FileDocs || 0) + ' e-invois']] },
  { id: 'mock', text: 'F: Kemudian? | M: Anda serahkannya kepada LHDN sendiri, di portal MyInvois, dengan log masuk anda sendiri. Langkah ini dilukis di sini, tidak dirakam.', says: [] },
  { id: 'n3', text: 'M: Bawa jawapan LHDN kembali. Seret failnya ke tetingkap ERP, dan kedua-dua e-Invois itu sah, masing-masing dengan pengecam LHDN.',
    says: [['d.ei1Answer', 'true', 'jawapan lhdn kembali'], ['d.ei1Valid', '2', 'kedua-dua']] },
  { id: 'n4', text: 'M: Cetak invois itu. Kod QR LHDN ada pada invois anda sendiri, dan ia dibaca kembali ke pautan pengesahan.',
    says: [['d.ei1Qr', 'true', 'dibaca kembali ke pautan pengesahan'], ['d.ei1NoErrors', 'true', 'cetak']] },
  { id: 'close', text: 'M: ERP kini satu utiliti, bukan lagi kemewahan. Ia diberi percuma.', says: [] },
  { id: 'invite', text: 'M: Masih dalam percubaan. Penguji dipelawa.', says: [] },
  { id: 'vs', hold: 15.0, text: 'M: Dan inilah apa yang setiap langkah perlukan, di tempat lain dan di sini. Satu langkah masih milik anda: menyerahkan fail kepada LHDN.', says: [] },
  { id: 'prior', hold: 9.0 }
];
exports.beats = (FILM === '11' ? film11() : FILM === '9' ? film9() : FILM === '10' ? film10() : FILM === '8' ? film8() : FILM === '7' ? (process.env.FILM_LANG === 'ms' ? film7ms() : film7()) : FILM === 'ei1' ? (process.env.FILM_LANG === 'ms' ? filmEi1ms() : filmEi1()) : FILM === 'ei0' ? (process.env.FILM_LANG === 'ms' ? filmEi0ms() : filmEi0()) : FILM === '5' ? film5() : FILM === '4' ? film4() : FILM === '3' ? film3() : FILM === '2' ? film2() : film1()).filter(Boolean);
exports.lang = process.env.FILM_LANG === 'ms' ? 'ms' : 'en';
