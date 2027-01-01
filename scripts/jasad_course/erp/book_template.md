# ERP course: step-by-step guide

<div class="uat-noprint" markdown="0"><a class="md-button md-button--primary" href="../ERPCourse.pdf" download>⬇ Download the PDF</a> <button type="button" class="md-button" onclick="window.print()">🖨 Print from the browser</button>
<span style="margin-left:.6em;font-size:.8em">Print it, and tick the boxes by hand as you go.</span></div>

<style>
.md-typeset .uat-h { font-size: 1.5625em; font-weight: 300; letter-spacing: -.01em; line-height: 1.4; margin: 1.6em 0 .64em; }
@media print {
  .md-header, .md-tabs, .md-sidebar, .md-footer, .md-top, .md-source, .uat-noprint, .md-content__button, .headerlink { display: none !important; }
  .md-main__inner, .md-content, .md-content__inner, .md-grid { margin: 0 !important; padding: 0 !important; max-width: none !important; }
  .md-typeset { font-size: 10.5pt; }
  .md-typeset table:not([class]) { display: table; width: 100%; font-size: 9pt; }
  .md-typeset table:not([class]) th, .md-typeset table:not([class]) td { border: 1px solid #555; padding: 3pt 5pt; }
  .md-typeset tr, .md-typeset img, .md-typeset figure { break-inside: avoid; page-break-inside: avoid; }
  .md-typeset table:not([class]) { break-inside: avoid; page-break-inside: avoid; }
  .md-typeset table:not([class]) thead { display: table-header-group; }
  .md-typeset h2, .md-typeset h3, .md-typeset h4, .md-typeset p:has(+ .md-typeset__scrollwrap), .md-typeset p:has(+ table) { break-after: avoid; page-break-after: avoid; }
  .md-typeset__scrollwrap, .md-typeset__table { overflow: visible !important; }
  .uat-toc ul { margin-top: 2pt; } .uat-toc li { margin: 1pt 0; }
  .md-typeset h2 { break-before: page; page-break-before: always; }
  .md-typeset h3 { break-after: avoid; break-before: page; page-break-before: always; }
  .md-typeset h2 + h3, .uat-sheet h3, .uat-cover h3 { break-before: auto; page-break-before: auto; }
  .uat-keep { break-inside: avoid; page-break-inside: avoid; }
  .uat-keep > p { break-inside: avoid; page-break-inside: avoid; }   /* a block's lead-in is never split across pages (it left 3 lines alone on a page, owner 2026-11-25) */
  .uat-flow table:not([class]) { break-inside: auto; page-break-inside: auto; }   /* a table longer than a page flows from under its lead-in (rows still never split); kept whole it left a one-line page */   /* DOCS_DEPLOY_GUARD.md SPEC (3), W-GUIDE-PRINT P12: a lead-in stays with its table */
  .uat-keep-small table:not([class]) { font-size: 8.5pt; }
  .uat-cover { break-after: page; page-break-after: always; border: 1.5px solid #333; }
  .uat-revhist { break-after: page; page-break-after: always; }   /* the revision history on its own page after the cover: on the cover it grew past page 1 and left page 2 with the footer only (owner 2026-11-25) */
  .uat-revhist table:not([class]) { font-size: 8pt; }
  .md-typeset h1 { margin-top: 18mm; }
  .md-typeset img { max-width: 100%; max-height: 105mm; }
  a[href]::after { content: none !important; }
  @page { margin: 14mm 12mm; }
  .uat-sheet { break-before: page; page-break-before: always; break-after: page; page-break-after: always; font-size: 9pt; }
  .uat-sheet table:not([class]) { font-size: 8pt; }
  .uat-sheet table:not([class]) th, .uat-sheet table:not([class]) td { padding: 1.5pt 4pt; }
  .uat-sheet p { margin: 3pt 0; }
  .uat-sheet h2 { break-before: auto; page-break-before: auto; }
  /* the cover's tables as the sheet's (DOCS_DEPLOY_GUARD P6): each revision adds a row, and the cover must stay one page (P6 failed three times, 2026-11-21/22) */
  .uat-cover table:not([class]) { font-size: 8pt; }
  .uat-cover table:not([class]) th, .uat-cover table:not([class]) td { padding: 1.5pt 4pt; }
}
</style>
<style>.uat-cover { border: 1px solid #888; border-radius: 4px; padding: .4em 1em .8em; margin: 1em 0 1.6em; } .uat-cover table:not([class]) { width: 100%; }</style>


<style>
.md-typeset .lab-strip { border-top: 3px solid #0f62fe; padding-top: .5em; color: #333; font-size: .85em; }
.md-typeset .lab-watch { font-size: .85em; margin: .2em 0 .4em; }
.md-typeset .lab-why { margin: .6em 0 1em; }
.md-typeset table.lab-steps { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; font-size: 10pt; }
.md-typeset table.lab-steps td { vertical-align: top; border: 0; border-top: 1px solid #c6c6c6; padding: 8pt 6pt; }
.md-typeset table.lab-steps td.lab-step { width: 38%; }
.md-typeset table.lab-steps td.lab-pic { width: 62%; }
.lab-n { color: #0f62fe; font-weight: 700; margin-bottom: 2pt; }
.lab-step p { margin: 2pt 0; }
.md-typeset pre.lab-type { margin: 4pt 0; padding: 4pt 6pt; background: #f4f4f4; border-left: 3px solid #0f62fe; font-family: monospace; font-size: 9pt; white-space: pre-wrap; word-break: break-all; }
.lab-see { font-size: 9.5pt; }
.lab-pic img { width: 100%; max-height: 60mm; object-fit: contain; object-position: left top; border: 1px solid #8d8d8d; display: block; }
.lab-cap { font-size: 8pt; color: #525252; margin: 1pt 0 3pt; }
.lab-note { font-size: 8.5pt; background: #f4f4f4; border-left: 3px solid #8d8d8d; padding: 3pt 6pt; margin: 3pt 0; color: #393939; }
.lab-note b { color: #0f62fe; }
.lab-box { border: 1px solid #0f62fe; border-radius: 2px; padding: 0 3pt; margin-right: 3pt; }
.lab-foot { margin-top: 1em; border-top: 3px solid #0f62fe; padding-top: .4em; }
.lab-check { border: 1.5px solid #0f62fe; padding: 4pt 8pt; margin: 4pt 0; }
.md-typeset pre.lab-ref { font-size: 6.5pt; white-space: pre-wrap; word-break: break-all; }
details.lab-ans { margin: 2pt 0 4pt 12pt; }
@media (max-width: 700px) { .md-typeset table.lab-steps, .md-typeset table.lab-steps tbody, .md-typeset table.lab-steps tr, .md-typeset table.lab-steps td { display: block; width: 100% !important; } }
@media print { .md-typeset table.lab-steps td { height: 62mm; } .lab-why { break-after: avoid; page-break-after: avoid; } details.lab-ans { display: none; } .md-typeset table.lab-steps tr { break-inside: avoid; page-break-inside: avoid; } .md-typeset { font-size: 10.5pt; } .lab-pic img { max-height: 60mm; } .lab-unit-open li { margin: 3pt 0; } }
</style>
<style>.uat-cover { border: 1px solid #888; border-radius: 4px; padding: .4em 1em .8em; margin: 1em 0 1.6em; } .uat-cover table:not([class]) { width: 100%; }</style>
<style>.md-typeset table.lab-steps tr.lab-words td { height: auto; } @media print { .lab-foot { break-inside: avoid; page-break-inside: avoid; } }</style>

<div class="uat-cover" markdown="1">

**About this document**

| | |
|---|---|
| Document | ERP course: step-by-step guide |
| Purpose | Learn to use the ERP by doing real work in it: you order goods, receive them, pay for them and sell them |
| For | Anyone who will use the ERP. You need no knowledge of programs or of bookkeeping |
| Revision | **{{REVISION}}** |
| How it was checked | Every step was done on the real screens, and every number in the answers was read from the record of that work |
| Prepared and issued by | Redhuan D. Oon |
| Checked on | The ERP, version `{{COMMIT}}` ({{DATE}}) |
| The latest copy | Page: [red1oon.github.io/BIMCompiler/ERPCourse](https://red1oon.github.io/BIMCompiler/ERPCourse/) · PDF: [ERPCourse.pdf](https://red1oon.github.io/BIMCompiler/ERPCourse.pdf) |

</div>

<div class="uat-revhist" markdown="1">

**Revision history**

| Revision | What changed |
|---|---|
{{REVISIONS}}

</div>

## Contents {#contents}

<div class="uat-toc" markdown="1">

{{TOC}}

</div>

## About this course {#about}

**Who it is for.** A person who will use the ERP: first on the demo company, GardenWorld, then in a company of your own. If you know iDempiere, you will recognise every screen.

**What you need before you start.** A computer with a browser and a keyboard. Open [red1oon.github.io/bim-ootb/erp/idempiere.html](https://red1oon.github.io/bim-ootb/erp/idempiere.html). There is no password and nothing to install. What you type stays in your own browser.

**The learning path.** Take the lessons in order: most of them use what you made in an earlier one.

{{LEARNING_PATH}}

**The method.** Read a step, do it, and compare your screen with the picture. Then answer the review questions on paper before you look at Appendix A. A lesson is finished when you can do it again without the book.

<div class="uat-keep uat-keep-small" markdown="1">

## The films of this course {#films}

Where a lesson has a film, the lesson says **Watch first**. You do not need the films: every step is in this book.

{{FILMS}}

</div>

## How to read this book {#how-to-read}

Every lesson is a table of single steps. What you do is on the left, and the picture of your screen after it is on the right. This is one real step:

{{EXAMPLE_STEP}}

- **Words in bold** are the names you see on the screen, or what you type or press.
- **You should see** says what appears when the step went well.
- **The red box on a picture** marks the place the step is about.
- **Keys written together**, such as Alt+G, are pressed together: hold the first and press the second.
- **Numbers of documents** go up by themselves. Where the book says "here", your own number may be another one, because it depends on what you did before.
- **A grey box under a picture** says what to do when your screen looks different.
- **The tick box** before each step is for you: tick it on paper when the step is done.

<div class="uat-sheet" markdown="1">

## Progress sheet {#progress}

Tick *Done* when you have finished the lesson, write the date, and tick the last box when you answered the questions without opening the answer key.

{{SHEET}}

</div>

{{UNITS}}

## Appendix A. Answer key {#appx-a}

Write your own answer first, then look here. The answers to the questions come first, then the values read while the steps were done.

{{APPX_A}}

## Appendix B. Windows and keys {#appx-b}

{{APPX_B}}

## Appendix C. Words {#appx-c}

| Word | Meaning |
|---|---|
| Business partner | Anyone you trade with: a customer, a supplier, or both |
| Complete | To finish a document. Its effect is then real: goods are on order, stock goes up or down, money is owed |
| Document | One piece of business on paper: an order, a receipt, a shipment, an invoice |
| Draft | A document that is saved and can still be changed. It has no effect until you complete it |
| Field | One box on a form, with its name beside it |
| GardenWorld | The demo company. You can try anything in it |
| Line | One product on a document, with its quantity and its price |
| Organization | A part of the company, such as head office (HQ) or a store |
| Record | One entry in a window: one customer, one product, one order |
| Tenant | A company with its own books |
| Warehouse | A place where goods are kept |
| Window | The page of the ERP for one kind of record, such as Purchase Order |
