// ⚠ DO NOT REMOVE — film "PDF and Excel are killer apps" PART 3: the links on the closing card are shown only if they answer HTTP 200 NOW (§FILM_LINK lines). The guide page must also carry its anchor. Writes out/links.json. READ THE LOG.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), OD = process.env.OUTD || 'out';
const FILM2 = process.env.FILM === '2', FILM3 = process.env.FILM === '3';
const INSTALL_URL = 'https://github.com/red1oon/bim-ootb/blob/main/pdf/README.md';   // ONE constant: the README for running the page on your own computer (owner 2026-11-28: "put a link to install local ... with a README. Put in credentials")
const FILM45 = process.env.FILM === '4' || process.env.FILM === '5';
const L = (process.env.FILM === 'ei1' ? [
  { id: 'perlu', url: 'https://red1oon.github.io/bim-ootb/einvois/', needs: /Perlu ke saya\?|Do I have to\?|e-Invois Mudah/, shown: 'red1oon.github.io/bim-ootb/einvois' },
  { id: 'erp', url: 'https://red1oon.github.io/bim-ootb/erp/idempiere.html', shown: 'red1oon.github.io/bim-ootb/erp/idempiere.html' },
  { id: 'guide', url: 'https://red1oon.github.io/BIMCompiler/EInvoiceMalaysia/', needs: /Do I have to\?[\s\S]*one file a month[\s\S]*Received e-invoices/, shown: 'red1oon.github.io/BIMCompiler/EInvoiceMalaysia/' }
] : process.env.FILM === 'ei0' ? [
  { id: 'erp', url: 'https://red1oon.github.io/bim-ootb/erp/idempiere.html', shown: 'red1oon.github.io/bim-ootb/erp/idempiere.html' },
  { id: 'guide', url: 'https://red1oon.github.io/BIMCompiler/EInvoiceMalaysia/', needs: /Receiving a validated e-invoice[\s\S]*The e-Invoice Malaysia plugin/, shown: 'red1oon.github.io/BIMCompiler/EInvoiceMalaysia/' }
] : process.env.FILM === '9' ? [
  { id: 'pdf', url: 'https://red1oon.github.io/bim-ootb/pdf/', shown: 'red1oon.github.io/bim-ootb/pdf' },
  // the guide is linked only if it describes the history timeline, Verify this file and Merge (house style: a gap is said, not hidden)
  { id: 'guide', url: 'https://red1oon.github.io/BIMCompiler/PdfPageGuide/', needs: /timeline[\s\S]*Verify this file[\s\S]*Merge/i, shown: 'red1oon.github.io/bim-compiler/PdfPageGuide' }
] : process.env.FILM === '11' ? [
  { id: 'xls', url: 'https://red1oon.github.io/bim-ootb/xls/', shown: 'red1oon.github.io/bim-ootb/xls' }
] : process.env.FILM === '10' ? [
  { id: 'pdf', url: 'https://red1oon.github.io/bim-ootb/pdf/', shown: 'red1oon.github.io/bim-ootb/pdf' },
  // the guide is linked only if it describes Redact and the what-is-inside panel (house style: a gap is said, not hidden)
  { id: 'guide', url: 'https://red1oon.github.io/BIMCompiler/PdfPageGuide/', needs: /Redact[\s\S]*What is inside this file/i, shown: 'red1oon.github.io/bim-compiler/PdfPageGuide' }
] : process.env.FILM === '8' ? [
  { id: 'pdf', url: 'https://red1oon.github.io/bim-ootb/pdf/', shown: 'red1oon.github.io/bim-ootb/pdf' },
  // the guide is linked only if it covers adding text, pictures and forms (house style: a gap is said, not hidden)
  { id: 'guide', url: 'https://red1oon.github.io/BIMCompiler/PdfPageGuide/', needs: /Add text[\s\S]*(Add signature|signature)[\s\S]*form field/i, shown: 'red1oon.github.io/BIMCompiler/PdfPageGuide' }
] : process.env.FILM === '7' ? [
  { id: 'pdf', url: 'https://red1oon.github.io/bim-ootb/pdf/', shown: 'red1oon.github.io/bim-ootb/pdf' },
  // the guide is linked only if its codes section describes the BUBBLE this film shows (house style: never link a page that does not cover it; a gap is said, not hidden)
  { id: 'guide', url: 'https://red1oon.github.io/BIMCompiler/PdfPageGuide/', anchor: 'point-at-any-code-see-where-it-goes-before-anything-opens', needs: /bubble/i, shown: 'red1oon.github.io/BIMCompiler/PdfPageGuide/#point-at-any-code-see-where-it-goes-before-anything-opens' }   // §6 subsection added by bim-compiler #1529
] : FILM45 ? [
  { id: 'pdf', url: 'https://red1oon.github.io/bim-ootb/pdf/', shown: 'red1oon.github.io/bim-ootb/pdf' }
].concat(process.env.FILM === '4' ? [{ id: 'erp', url: 'https://red1oon.github.io/bim-ootb/erp/idempiere.html', shown: 'red1oon.github.io/bim-ootb/erp/idempiere.html' }] : []) : FILM3 ? [
  { id: 'pdf', url: 'https://red1oon.github.io/bim-ootb/pdf/', shown: 'red1oon.github.io/bim-ootb/pdf' },
  { id: 'erp', url: 'https://red1oon.github.io/bim-ootb/erp/idempiere.html', shown: 'red1oon.github.io/bim-ootb/erp/idempiere.html' }
] : FILM2 ? [
  { id: 'erp', url: 'https://red1oon.github.io/bim-ootb/erp/idempiere.html', shown: 'red1oon.github.io/bim-ootb/erp/idempiere.html' },
  { id: 'pdf', url: 'https://red1oon.github.io/bim-ootb/pdf/', shown: 'red1oon.github.io/bim-ootb/pdf  (Film 1)' }
] : [
  { id: 'pdf', url: 'https://red1oon.github.io/bim-ootb/pdf/', shown: 'red1oon.github.io/bim-ootb/pdf' },
  ...(process.env.FILM === '1' ? [{ id: 'history', url: 'https://red1oon.github.io/bim-ootb/history/', shown: 'red1oon.github.io/bim-ootb/history' }] : [{ id: 'fileit', url: 'https://red1oon.github.io/bim-ootb/file-it/', shown: 'red1oon.github.io/bim-ootb/file-it' }]),
  // the guide is linked only if it answers 200, carries the anchor of the section the film shows, and its text covers the one-page editor and the ERP report print
  { id: 'guide', url: 'https://red1oon.github.io/BIMCompiler/PdfPageGuide/', anchor: '2-pdf-change-text-or-a-number-right-on-the-page', needs: /font not same[\s\S]*A report printed by the ERP/, shown: 'red1oon.github.io/BIMCompiler/PdfPageGuide' }
]).concat(/^ei[01]$/.test(process.env.FILM || '') || process.env.FILM === '11' ? [] : [{ id: 'install', url: INSTALL_URL, shown: INSTALL_URL }]), out = { links: [], dropped: [] };
const fetchUrl = (u) => { let g, tries = 0; do { g = cp.spawnSync('curl', ['-s', '-L', '-w', '\\n%{http_code}', u], { encoding: 'utf8', maxBuffer: 1 << 27 }); tries++; if (+g.stdout.trim().split('\\n').pop() === 200) break; cp.spawnSync('sleep', ['3']); } while (tries < 3); return g; };   // a transient 5xx (a 503 dropped the install link once, 2026-11-29) is retried: up to 3 tries, 3 s apart; shown only if one answers 200
L.forEach(l => { const g = fetchUrl(l.url), code = +g.stdout.trim().split('\n').pop(), anchor = l.anchor ? new RegExp('id="' + l.anchor + '"').test(g.stdout) : null, covers = l.needs ? l.needs.test(g.stdout.replace(/<[^>]*>/g, ' ')) : null;
  const ok = code === 200 && (l.anchor ? anchor : true) && (l.needs ? covers : true); console.log('§FILM_LINK id=' + l.id + ' url=' + l.url + ' http=' + code + (l.anchor ? ' anchor=' + l.anchor + ' found=' + anchor : '') + (l.needs ? ' page_covers_the_history_page=' + covers : '') + (ok ? ' SHOWN' : ' DROPPED')); (ok ? out.links : out.dropped).push({ id: l.id, url: l.url, shown: l.shown, http: code, anchor: l.anchor ? anchor : undefined }); });
fs.mkdirSync(path.join(__dirname, OD), { recursive: true }); fs.writeFileSync(path.join(__dirname, OD, 'links.json'), JSON.stringify(out, null, 1));
console.log('§FILM_LINK_VERDICT ' + (out.links.length ? 'PASS' : 'INCONCLUSIVE') + ' shown=' + out.links.length + ' dropped=' + out.dropped.length); process.exit(out.links.length ? 0 : 2);
