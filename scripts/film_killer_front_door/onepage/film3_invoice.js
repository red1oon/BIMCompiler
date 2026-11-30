// ⚠ DO NOT REMOVE — FILM 3 (ORGANISE + THE INVOICE INSIDE): the 3-page e-invoice MADE for the film, in memory, byte for byte the same on every run (no binary committed, nothing of a real company, no third party's brand).
// Page 1 = the lane's own sample invoice page (pdf/corpus/make_sample_invoice.js) addressed to the demo client "GardenWorld", from the demo books' own vendor, its Factur-X data (pdf/tests/cii_fixture.js ciiXml, embedded by pdf/pdf_write.js embedFile) agreeing with what the page prints;
// page 2 = a delivery note printed SIDEWAYS (the page's /Rotate is 270: it reads bottom to top, and one Rotate right puts it upright); page 3 = a stray BLANK page. The tax is the demo books' OWN default rate (read from the books by facts.js, 0 % in GardenWorld: §FILM3_INVOICE_VALID prints it).
// make(OOTB, over?) -> Promise<{ bytes, v, printed }>.  over replaces fields of the invoice data (a variant for the refusal: the DATA's grand total changed by "another tool", the printed page untouched, as W-XML-DROP's xmlOnly).
'use strict';
const path = require('path'), fs = require('fs');
// the data of the film's invoice: names are the demo books' own (Wood, Inc is a GardenWorld vendor, Oak / Elm / Azalea Bush are GardenWorld products); the number is made
const BASE = { number: 'ORG-2026-0007', date: '2026-11-20', seller: 'Wood, Inc', buyer: 'GardenWorld', buyerCountry: 'US', sellerCountry: 'US', currency: 'USD',
  lines: [{ name: 'Oak', qty: '2', price: '61.75', amount: '123.50' }, { name: 'Elm', qty: '3', price: '10.00', amount: '30.00' }, { name: 'Azalea Bush', qty: '5', price: '7.20', amount: '36.00' }] };
const DESC = { Oak: 'Oak Tree', Elm: 'Elm Tree', 'Azalea Bush': 'Azalea Bush, potted' };   // the printed description column (the books' own product names)
const dec2 = (n) => (Math.round(n * 100) / 100).toFixed(2);
// the totals follow from the lines and the books' rate (percent): EN 16931 BR-CO-10 / -13 / -15
function totals(v, ratePct) { const sum = v.lines.reduce((s, l) => s + Math.round(parseFloat(l.amount) * 100), 0) / 100, tax = Math.round(sum * ratePct) / 100; return { lineTotal: dec2(sum), taxBasis: dec2(sum), tax: dec2(tax), grand: dec2(sum + tax), taxes: [{ cat: ratePct ? 'S' : 'Z', rate: dec2(ratePct), basis: dec2(sum), amount: dec2(tax) }] }; }   // §42 (main 617cb3da): a supplier invoice keeps its printed tax, so each line carries its VAT category and rate (BT-151 / BT-152) and the breakdown (BG-23)
async function make(OOTB, ratePct, over, xmlOnly, onePage) {
  const CF = require(path.join(OOTB, 'pdf/tests/cii_fixture.js')), MSI = require(path.join(OOTB, 'pdf/corpus/make_sample_invoice.js')), PW = require(path.join(OOTB, 'pdf/pdf_write.js'));
  const PL = require(path.join(OOTB, 'pdf/lib/pdf-lib/pdf-lib.min.js'));
  const v0 = Object.assign({}, BASE, totals(BASE, ratePct || 0)); v0.lines = v0.lines.map(l => Object.assign({}, l, { vat: { cat: ratePct ? 'S' : 'Z', rate: dec2(ratePct || 0) } })); const v = Object.assign({}, v0, over || {});
  const printedOf = (x) => ({ customer: x.buyer, number: x.number, date: x.date.slice(8) + '/' + x.date.slice(5, 7) + '/' + x.date.slice(0, 4), currency: x.currency, country: x.buyerCountry, subtotal: x.lineTotal, total: x.grand, lines: x.lines.map(l => [l.name, DESC[l.name] || l.name, l.qty, l.price, l.amount]) });
  const printed = printedOf(xmlOnly ? v0 : v), page1 = await MSI.make(printed);
  const doc = await PL.PDFDocument.load(page1), font = await doc.embedFont(PL.StandardFonts.Helvetica), bold = await doc.embedFont(PL.StandardFonts.HelveticaBold);
  // the SELLER is printed beside the buyer (coordinator 2026-11-30: a real invoice shows both): drawn on page 1 at the sample page's own text size, right of the Customer row
  const pg1 = doc.getPage(0); pg1.drawText('Seller', { x: 330, y: 842 - 110 - 9, size: 11, font }); pg1.drawText(v0.seller, { x: 410, y: 842 - 110 - 9, size: 11, font });
  if (onePage) { const one = await doc.save({ useObjectStreams: false }), wx = await PW.embedFile(new Uint8Array(one), 'factur-x.xml', new TextEncoder().encode(CF.ciiXml(v))); return { bytes: new Uint8Array(wx.bytes), v, printed }; }   // Film 4: the one-page invoice
  const p2 = doc.addPage([595, 842]); p2.drawText('DELIVERY NOTE', { x: 60, y: 760, size: 20, font: bold }); p2.drawText('For invoice ' + v.number, { x: 60, y: 730, size: 12, font });
  v0.lines.forEach((l, i) => { p2.drawText(l.name + '   delivered: ' + l.qty, { x: 60, y: 690 - i * 22, size: 12, font }); }); p2.drawText('Received by: ______________________', { x: 60, y: 560, size: 12, font });
  p2.setRotation(PL.degrees(270));   // printed sideways: it reads from the bottom to the top; Rotate right puts it upright
  doc.addPage([595, 842]);           // page 3: blank
  const three = await doc.save({ useObjectStreams: false }), withXml = await PW.embedFile(new Uint8Array(three), 'factur-x.xml', new TextEncoder().encode(CF.ciiXml(v)));
  return { bytes: new Uint8Array(withXml.bytes), v, printed };
}
module.exports = { make, BASE, totals };
if (require.main === module) { const OOTB = process.env.OOTB; make(OOTB, +(process.env.RATE || 0)).then(r => { const f = process.argv[2] || 'film3_invoice.pdf'; fs.writeFileSync(f, r.bytes); console.log('§FILM3_INVOICE_MADE file=' + f + ' bytes=' + r.bytes.length + ' total=' + r.v.grand); }); }
