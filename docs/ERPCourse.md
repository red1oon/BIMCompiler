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
| Revision | **2027-01-01 (a)** |
| How it was checked | Every step was done on the real screens, and every number in the answers was read from the record of that work |
| Prepared and issued by | Redhuan D. Oon |
| Checked on | The ERP, version `676220f0d, 19b59130b, d8c971224` (2027-01-02) |
| The latest copy | Page: [red1oon.github.io/BIMCompiler/ERPCourse](https://red1oon.github.io/BIMCompiler/ERPCourse/) · PDF: [ERPCourse.pdf](https://red1oon.github.io/BIMCompiler/ERPCourse.pdf) |

</div>

<div class="uat-revhist" markdown="1">

**Revision history**

| Revision | What changed |
|---|---|
| 2027-01-01 (a) | First issue |

</div>

## Contents {#contents}

<div class="uat-toc" markdown="1">

- [About this course](#about)
- [The films of this course](#films)
- [How to read this book](#how-to-read)
- [Progress sheet](#progress)
- [Lesson 1. Find your way](#u1)
    - [Exercise 1 — Sign in, open a window by its name, and look around in it](#ex-1)
- [Lesson 2. Order goods](#u2)
    - [Exercise 2 — A purchase order, from an empty form to completed](#ex-2)
- [Lesson 3. Receive what came](#u3)
    - [Exercise 3 — Three of five bags arrive, and the order remembers the rest](#ex-3)
- [Lesson 4. The supplier's bill](#u4)
    - [Exercise 4 — A bill made from the receipt, and matched to it](#ex-4)
- [Lesson 5. Sell, ship, invoice](#u5)
    - [Exercise 5 — One order, and the shipment and the invoice come with it](#ex-5)
- [Lesson 6. Get paid](#u6)
    - [Exercise 6 — Take a customer's payment, and see the invoice settled](#ex-6)
- [Lesson 7. Move stock between shops](#u7)
    - [Exercise 7 — Ten bags leave head office, nine arrive at the store, and the books know it](#ex-7)
- [Lesson 8. Top up what is low](#u8)
    - [Exercise 8 — Let the report find what is low and write the orders](#ex-8)
- [Lesson 10. Your own company](#u10)
    - [Exercise 10 — A new company with its own books, and its first customer](#ex-10)
- [Lesson 11. Your first sale](#u11)
    - [Exercise 11 — An order in your own company, and a backup of it all](#ex-11)
- [Appendix A. Answer key](#appx-a)
- [Appendix B. Windows and keys](#appx-b)
- [Appendix C. Words](#appx-c)

</div>

## About this course {#about}

**Who it is for.** A person who will use the ERP: first on the demo company, GardenWorld, then in a company of your own. If you know iDempiere, you will recognise every screen.

**What you need before you start.** A computer with a browser and a keyboard. Open [red1oon.github.io/bim-ootb/erp/idempiere.html](https://red1oon.github.io/bim-ootb/erp/idempiere.html). There is no password and nothing to install. What you type stays in your own browser.

**The learning path.** Take the lessons in order: most of them use what you made in an earlier one.

| Lesson | You start here | After it you can | Length | Then go to |
|---|---|---|---|---|
| 1. Find your way | It is a demo: there is no password, and what you type stays in your browser. | sign in, open any window by its name, go from record to record, and see what belongs to a record | 11 steps | Lesson 2 |
| 2. Order goods | You are signed in as **GardenAdmin**, as in lesson 1. | make a purchase order: choose the supplier, add a product line, and complete it | 12 steps | Lesson 3 |
| 3. Receive what came | You need the completed order of 5 bags from lesson 2. | book what a supplier really delivered, and see what is still due | 15 steps | Lesson 4 |
| 4. The supplier's bill | You need the completed receipt of 3 bags from lesson 3. | enter a supplier's bill from what you received, and see that the two agree | 15 steps | Lesson 5 |
| 5. Sell, ship, invoice | You are signed in as **GardenAdmin**, as in lesson 1. | take a customer's order, and have its shipment and its invoice made with it | 16 steps | Lesson 6 |
| 6. Get paid | You need the invoice to Joe Block from lesson 5. | take a customer's payment for an invoice, and see that the invoice is paid | 12 steps | Lesson 7 |
| 7. Move stock between shops | You are signed in as **GardenAdmin**, as in lesson 1. | send goods from one warehouse to another, confirm what arrived, and see the difference taken care of | 32 steps | Lesson 8 |
| 8. Top up what is low | You are signed in as **GardenAdmin**, as in lesson 1. | let the ERP find what has run low in a warehouse, and have it write the purchase orders | 8 steps | Lesson 10 |
| 10. Your own company | You start at the sign-in page. To leave GardenWorld, click **Log Out** at the top right. | set up a company of your own, sign in to it, and add a customer with an address | 24 steps | Lesson 11 |
| 11. Your first sale | You need the company and the customer from lesson 10. | sell in your own company, and keep a backup of your work | 20 steps | Your own work |

**The method.** Read a step, do it, and compare your screen with the picture. Then answer the review questions on paper before you look at Appendix A. A lesson is finished when you can do it again without the book.

<div class="uat-keep uat-keep-small" markdown="1">

## The films of this course {#films}

Where a lesson has a film, the lesson says **Watch first**. You do not need the films: every step is in this book.

| Film | Title | What it shows | Length | Used in |
|---|---|---|---|---|
| Film 1 | [Find your way](https://youtu.be/zp2sx6d-ad4) | Sign in, open a window by its name, and look around in it | 1:12 | lesson 1 |
| Film 2 | [Order goods](https://youtu.be/n-XNumY2ULE) | A purchase order, from an empty form to completed | 1:27 | lesson 2 |
| Film 3 | [Receive what came](https://youtu.be/uY0mVGf0oNE) | Three of five bags arrive, and the order remembers the rest | 1:19 | lesson 3 |
| Film 4 | [The supplier's bill](https://youtu.be/Rb1Gse0oTJg) | A bill made from the receipt, and matched to it | 1:25 | lesson 4 |
| Film 5 | [Sell, ship, invoice](https://youtu.be/gIX80gkEwxc) | One order, and the shipment and the invoice come with it | 1:29 | lesson 5 |
| Film 6 | [Get paid](https://youtu.be/ZvVSiHCQCPw) | Take a customer's payment, and see the invoice settled | 1:11 | lesson 6 |
| Film 7 | [Move stock between shops](https://youtu.be/PjFfev9cAWo) | Ten bags leave head office, nine arrive at the store, and the books know it | 2:12 | lesson 7 |
| Film 8 | [Top up what is low](https://youtu.be/1WS7IQGtIlQ) | Let the report find what is low and write the orders | 1:09 | lesson 8 |
| Film 10 | [Your own company](https://youtu.be/L9mPMKK98i8) | A new company with its own books, and its first customer | 1:47 | lesson 10 |
| Film 11 | [Your first sale](https://youtu.be/8UQXXFt27U4) | An order in your own company, and a backup of it all | 1:31 | lesson 11 |

</div>

## How to read this book {#how-to-read}

Every lesson is a table of single steps. What you do is on the left, and the picture of your screen after it is on the right. This is one real step:

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>Step 4.</div><p>Press <strong>Save</strong>, the disk in the toolbar.</p><p class="lab-see"><strong>You should see:</strong> The line above the form says <strong>Record saved</strong>, and your order has its number.</p></td><td class="lab-pic"><img src="../course/erp/order-goods/04.jpg" alt="Step 4 of exercise 2"><p class="lab-cap">Step 4</p></td></tr>
</tbody></table>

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

| Lesson | Exercise | Length | Done ☐ | Date | Without the answer key ☐ |
|---|---|---|---|---|---|
| 1 | 1 Sign in, open a window by its name, and look around in it | 11 steps | ☐ | | ☐ |
| 2 | 2 A purchase order, from an empty form to completed | 12 steps | ☐ | | ☐ |
| 3 | 3 Three of five bags arrive, and the order remembers the rest | 15 steps | ☐ | | ☐ |
| 4 | 4 A bill made from the receipt, and matched to it | 15 steps | ☐ | | ☐ |
| 5 | 5 One order, and the shipment and the invoice come with it | 16 steps | ☐ | | ☐ |
| 6 | 6 Take a customer's payment, and see the invoice settled | 12 steps | ☐ | | ☐ |
| 7 | 7 Ten bags leave head office, nine arrive at the store, and the books know it | 32 steps | ☐ | | ☐ |
| 8 | 8 Let the report find what is low and write the orders | 8 steps | ☐ | | ☐ |
| 10 | 10 A new company with its own books, and its first customer | 24 steps | ☐ | | ☐ |
| 11 | 11 An order in your own company, and a backup of it all | 20 steps | ☐ | | ☐ |

</div>

## Lesson 1. Find your way {#u1}

<p class="lab-strip"><strong>Length</strong> 11 steps · <strong>To start</strong> It is a demo: there is no password, and what you type stays in your browser.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://youtu.be/zp2sx6d-ad4">Film 1, Find your way</a> (1:12)</p>

**After this lesson you can:**

- sign in, open any window by its name, go from record to record, and see what belongs to a record

**Where this sits on the path.** Start here: every other lesson needs it.

### Exercise 1 — Sign in, open a window by its name, and look around in it {#ex-1}

<p class="lab-strip"><strong>Length</strong> 11 steps · <strong>To start</strong> the ERP open in your browser · <strong>Outcome</strong> You can sign in, open any window by its name, go from record to record, and see what belongs to a record.</p>

<p class="lab-why"><strong>The story.</strong> A whole ERP, in my browser?</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>Open the address, and click <strong>GardenWorld</strong>.</p><p class="lab-see"><strong>You should see:</strong> The people who may sign in to this company.</p></td><td class="lab-pic"><img src="../course/erp/find-your-way/01.jpg" alt="Step 1 of exercise 1"><p class="lab-cap">Step 1</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Click <strong>GardenAdmin</strong>.</p><p class="lab-see"><strong>You should see:</strong> The role is filled in for you: <strong>GardenWorld Admin</strong>.</p></td><td class="lab-pic"><img src="../course/erp/find-your-way/02.jpg" alt="Step 2 of exercise 1"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Press <strong>OK</strong>.</p><p class="lab-see"><strong>You should see:</strong> You are in. The search box at the top is where every job starts.</p></td><td class="lab-pic"><img src="../course/erp/find-your-way/03.jpg" alt="Step 3 of exercise 1"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Press <strong>Alt+G</strong>, type <strong>Business Partner</strong> and press <strong>Enter</strong>. Any window opens this way.</p><p class="lab-see"><strong>You should see:</strong> The window first asks which records you want.</p></td><td class="lab-pic"><img src="../course/erp/find-your-way/04.jpg" alt="Step 4 of exercise 1"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>In <strong>Name</strong>, type <strong>%Farm%</strong> and press <strong>Tab</strong>. The % stands for any letters.</p></td><td class="lab-pic"><img src="../course/erp/find-your-way/05.jpg" alt="Step 5 of exercise 1"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Press the green tick.</p><p class="lab-see"><strong>You should see:</strong> <strong>Seed Farm Inc.</strong> On the right above the form, <strong>1/2</strong>: the first of 2.</p></td><td class="lab-pic"><img src="../course/erp/find-your-way/06.jpg" alt="Step 6 of exercise 1"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Press <strong>Alt+Right</strong> for the next record.</p><p class="lab-see"><strong>You should see:</strong> <strong>Tree Farm Inc.</strong>, and <strong>2/2</strong>. <strong>Alt+Left</strong> goes back.</p></td><td class="lab-pic"><img src="../course/erp/find-your-way/07.jpg" alt="Step 7 of exercise 1"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Press <strong>Grid Toggle</strong> in the toolbar.</p><p class="lab-see"><strong>You should see:</strong> All the records you found, in a list. Press it again for the form.</p></td><td class="lab-pic"><img src="../course/erp/find-your-way/08.jpg" alt="Step 8 of exercise 1"><p class="lab-cap">Step 8</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>9.</div><p>Press <strong>Grid Toggle</strong> again.</p><p class="lab-see"><strong>You should see:</strong> The form is back.</p></td><td class="lab-pic"><img src="../course/erp/find-your-way/09.jpg" alt="Step 9 of exercise 1"><p class="lab-cap">Step 9</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>10.</div><p>Press <strong>Alt+Down</strong> to go to what belongs to this record.</p><p class="lab-see"><strong>You should see:</strong> The contact of Tree Farm: <strong>Joe Sales</strong>. The path above the form says where you are.</p></td><td class="lab-pic"><img src="../course/erp/find-your-way/10.jpg" alt="Step 10 of exercise 1"><p class="lab-cap">Step 10</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>11.</div><p>Press <strong>Alt+Up</strong> to come back.</p></td><td class="lab-pic"><img src="../course/erp/find-your-way/11.jpg" alt="Step 11 of exercise 1"><p class="lab-cap">Step 11</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> Press <strong>Alt+Up</strong> to come back. The open tab is <strong>Business Partner</strong>. <strong>Name</strong> says <strong>Tree Farm Inc.</strong> <strong>In one line:</strong> Alt+G and the first letters of a name open any window. Alt+Right and Alt+Left go through its records, Alt+Down and Alt+Up go to the lines and back.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>How many business partners have <strong>farm</strong> in their name, and where on the screen do you read it?<details class="lab-ans"><summary>Answer</summary>2. It is the second number of the path, on the right above the form.</details></li>
</ol>
</div>

## Lesson 2. Order goods {#u2}

<p class="lab-strip"><strong>Length</strong> 12 steps · <strong>To start</strong> You are signed in as <strong>GardenAdmin</strong>, as in lesson 1.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://youtu.be/n-XNumY2ULE">Film 2, Order goods</a> (1:27)</p>

**After this lesson you can:**

- make a purchase order: choose the supplier, add a product line, and complete it

**Where this sits on the path.** It can be done at any time after lesson 1.

### Exercise 2 — A purchase order, from an empty form to completed {#ex-2}

<p class="lab-strip"><strong>Length</strong> 12 steps · <strong>To start</strong> the ERP open in your browser · <strong>Outcome</strong> You can make a purchase order: choose the supplier, add a product line, and complete it.</p>

<p class="lab-why"><strong>The story.</strong> We are running low on mulch. Time to order more.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>Press <strong>Alt+G</strong>, type <strong>Purchase Order</strong> and press <strong>Enter</strong>.</p><p class="lab-see"><strong>You should see:</strong> The window opens on a new, empty order.</p></td><td class="lab-pic"><img src="../course/erp/order-goods/01.jpg" alt="Step 1 of exercise 2"><p class="lab-cap">Step 1</p><div class="lab-note"><b>If it goes wrong.</b> If it shows an order you made before, press <strong>New</strong>.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Click <strong>Organization</strong> and choose <strong>HQ</strong>.</p></td><td class="lab-pic"><img src="../course/erp/order-goods/02.jpg" alt="Step 2 of exercise 2"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>In <strong>Business Partner</strong>, type <strong>Seed</strong> and press <strong>Tab</strong>.</p><p class="lab-see"><strong>You should see:</strong> The name completes itself: <strong>Seed Farm Inc.</strong> The address fills in too.</p></td><td class="lab-pic"><img src="../course/erp/order-goods/03.jpg" alt="Step 3 of exercise 2"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Press <strong>Save</strong>, the disk in the toolbar.</p><p class="lab-see"><strong>You should see:</strong> The line above the form says <strong>Record saved</strong>, and your order has its number.</p></td><td class="lab-pic"><img src="../course/erp/order-goods/04.jpg" alt="Step 4 of exercise 2"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Press <strong>Alt+Down</strong> to go to the lines.</p><p class="lab-see"><strong>You should see:</strong> The path above the form says <strong>Purchase Order &gt; PO Line</strong>, and a new line is waiting.</p></td><td class="lab-pic"><img src="../course/erp/order-goods/05.jpg" alt="Step 5 of exercise 2"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>In <strong>Product</strong>, type <strong>Mulch</strong> and press <strong>Tab</strong>.</p><p class="lab-see"><strong>You should see:</strong> The product is found: <strong>Mulch 10#</strong>.</p></td><td class="lab-pic"><img src="../course/erp/order-goods/06.jpg" alt="Step 6 of exercise 2"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>In <strong>Quantity</strong>, type <strong>5</strong> and press <strong>Tab</strong>.</p></td><td class="lab-pic"><img src="../course/erp/order-goods/07.jpg" alt="Step 7 of exercise 2"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Press <strong>Save</strong>.</p></td><td class="lab-pic"><img src="../course/erp/order-goods/08.jpg" alt="Step 8 of exercise 2"><p class="lab-cap">Step 8</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>9.</div><p>Look at <strong>Price</strong>. You did not type it.</p><p class="lab-see"><strong>You should see:</strong> The price is <strong>2.70</strong>, from the supplier's price list. 5 bags make <strong>13.50</strong>.</p></td><td class="lab-pic"><img src="../course/erp/order-goods/09.jpg" alt="Step 9 of exercise 2"><p class="lab-cap">Step 9</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>10.</div><p>Press <strong>Alt+Up</strong> to go back to the order.</p></td><td class="lab-pic"><img src="../course/erp/order-goods/10.jpg" alt="Step 10 of exercise 2"><p class="lab-cap">Step 10</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>11.</div><p>Press <strong>Document Action</strong>, near the foot of the form.</p><p class="lab-see"><strong>You should see:</strong> A small box opens, with <strong>Complete</strong> chosen.</p></td><td class="lab-pic"><img src="../course/erp/order-goods/11.jpg" alt="Step 11 of exercise 2"><p class="lab-cap">Step 11</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>12.</div><p>Press the tick.</p><p class="lab-see"><strong>You should see:</strong> <strong>Document Status</strong> says <strong>Completed</strong>.</p></td><td class="lab-pic"><img src="../course/erp/order-goods/12.jpg" alt="Step 12 of exercise 2"><p class="lab-cap">Step 12</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> Press the tick. <strong>Document Status</strong> says <strong>Completed</strong>. <strong>In one line:</strong> Open Purchase Order, choose the supplier, add a line for each product, then press Document Action and the tick.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>What does one bag cost, and who typed that price?<details class="lab-ans"><summary>Answer</summary>2.70. Nobody typed it: it comes from the supplier's price list.</details></li>
<li>What does the whole order come to?<details class="lab-ans"><summary>Answer</summary>13.50, for 5 bags.</details></li>
</ol>
</div>

## Lesson 3. Receive what came {#u3}

<p class="lab-strip"><strong>Length</strong> 15 steps · <strong>To start</strong> You need the completed order of 5 bags from lesson 2.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://youtu.be/uY0mVGf0oNE">Film 3, Receive what came</a> (1:19)</p>

**After this lesson you can:**

- book what a supplier really delivered, and see what is still due

**Where this sits on the path.** It goes on from lesson 2.

### Exercise 3 — Three of five bags arrive, and the order remembers the rest {#ex-3}

<p class="lab-strip"><strong>Length</strong> 15 steps · <strong>To start</strong> what you made in lesson 2 · <strong>Outcome</strong> You can book what a supplier really delivered, and see what is still due.</p>

<p class="lab-why"><strong>The story.</strong> Our mulch is here. But only part of it!</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>Press <strong>Alt+G</strong>, type <strong>Material Receipt</strong> and press <strong>Enter</strong>.</p><p class="lab-see"><strong>You should see:</strong> The window opens on a new, empty receipt.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/01.jpg" alt="Step 1 of exercise 3"><p class="lab-cap">Step 1</p><div class="lab-note"><b>If it goes wrong.</b> If it shows another one, press <strong>New</strong>.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Click <strong>Organization</strong> and choose <strong>HQ</strong>.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/02.jpg" alt="Step 2 of exercise 3"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>In <strong>Business Partner</strong>, type <strong>Seed</strong> and press <strong>Tab</strong>.</p><p class="lab-see"><strong>You should see:</strong> The name completes itself: <strong>Seed Farm Inc.</strong>.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/03.jpg" alt="Step 3 of exercise 3"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Press <strong>Save</strong>.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/04.jpg" alt="Step 4 of exercise 3"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Press <strong>Create lines from</strong>, further down the form.</p><p class="lab-see"><strong>You should see:</strong> A window opens over the receipt. It lists nothing before you choose an order.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/05.jpg" alt="Step 5 of exercise 3"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Click <strong>Order</strong> and choose the order you made. Here it is <strong>800003</strong>; yours may have another number.</p><p class="lab-see"><strong>You should see:</strong> The line you ordered: <strong>Mulch 10#</strong>, with the 5 that are still to come.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/06.jpg" alt="Step 6 of exercise 3"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Tick the line.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/07.jpg" alt="Step 7 of exercise 3"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>In <strong>Quantity</strong>, type over the 5: <strong>3</strong>.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/08.jpg" alt="Step 8 of exercise 3"><p class="lab-cap">Step 8</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>9.</div><p>Press <strong>Create lines from Shipment/Receipt</strong>, bottom right.</p><p class="lab-see"><strong>You should see:</strong> A small box gives the result.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/09.jpg" alt="Step 9 of exercise 3"><p class="lab-cap">Step 9</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>10.</div><p>Press <strong>OK</strong>.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/10.jpg" alt="Step 10 of exercise 3"><p class="lab-cap">Step 10</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>11.</div><p>Press <strong>Document Action</strong>.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/11.jpg" alt="Step 11 of exercise 3"><p class="lab-cap">Step 11</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>12.</div><p>Press the tick.</p><p class="lab-see"><strong>You should see:</strong> <strong>Document Status</strong> says <strong>Completed</strong>. Your stock of mulch goes up by 3, here from 50 to 53.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/12.jpg" alt="Step 12 of exercise 3"><p class="lab-cap">Step 12</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>13.</div><p>Open <strong>Purchase Order</strong> again, and go to your order.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/13.jpg" alt="Step 13 of exercise 3"><p class="lab-cap">Step 13</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>14.</div><p>Press <strong>Alt+Down</strong> to see its line.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/14.jpg" alt="Step 14 of exercise 3"><p class="lab-cap">Step 14</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>15.</div><p>Look at <strong>Delivered Quantity</strong>.</p><p class="lab-see"><strong>You should see:</strong> It says <strong>3</strong>. Beside it, <strong>On Order Quantity</strong> says <strong>2</strong>: those are still due, and you receive them the same way when they come.</p></td><td class="lab-pic"><img src="../course/erp/receive-what-came/15.jpg" alt="Step 15 of exercise 3"><p class="lab-cap">Step 15</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> Look at <strong>Delivered Quantity</strong>. It says <strong>3</strong>. Beside it, <strong>On Order Quantity</strong> says <strong>2</strong>: those are still due, and you receive them the same way when they come. <strong>In one line:</strong> Open Material Receipt, name the supplier, save, press Create lines from, tick what arrived and type how many, then complete it.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>How many bags did you book as received, and how many are still due?<details class="lab-ans"><summary>Answer</summary>3 came, and 2 are still due. The order remembers them.</details></li>
<li>What happened to your stock of mulch when you completed the receipt?<details class="lab-ans"><summary>Answer</summary>It went up by 3, here from 50 to 53.</details></li>
</ol>
</div>

## Lesson 4. The supplier's bill {#u4}

<p class="lab-strip"><strong>Length</strong> 15 steps · <strong>To start</strong> You need the completed receipt of 3 bags from lesson 3.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://youtu.be/Rb1Gse0oTJg">Film 4, The supplier's bill</a> (1:25)</p>

**After this lesson you can:**

- enter a supplier's bill from what you received, and see that the two agree

**Where this sits on the path.** It goes on from lesson 3.

### Exercise 4 — A bill made from the receipt, and matched to it {#ex-4}

<p class="lab-strip"><strong>Length</strong> 15 steps · <strong>To start</strong> what you made in lesson 3 · <strong>Outcome</strong> You can enter a supplier's bill from what you received, and see that the two agree.</p>

<p class="lab-why"><strong>The story.</strong> Here is the bill for our mulch.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>Press <strong>Alt+G</strong>, type <strong>Purchase Invoice</strong> and press <strong>Enter</strong>.</p><p class="lab-see"><strong>You should see:</strong> The window <strong>Purchase Invoice and Credit/Debit Note</strong> opens on a new, empty bill.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/01.jpg" alt="Step 1 of exercise 4"><p class="lab-cap">Step 1</p><div class="lab-note"><b>If it goes wrong.</b> If it shows another one, press <strong>New</strong>.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Click <strong>Organization</strong> and choose <strong>HQ</strong>.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/02.jpg" alt="Step 2 of exercise 4"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Click <strong>Target Document Type</strong> and choose <strong>AP Invoice</strong>. AP is short for accounts payable: a bill you have to pay.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/03.jpg" alt="Step 3 of exercise 4"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>In <strong>Business Partner</strong>, type <strong>Seed</strong> and press <strong>Tab</strong>.</p><p class="lab-see"><strong>You should see:</strong> The name completes itself: <strong>Seed Farm Inc.</strong>.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/04.jpg" alt="Step 4 of exercise 4"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Press <strong>Save</strong>.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/05.jpg" alt="Step 5 of exercise 4"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Press <strong>Create lines from</strong>, further down the form.</p><p class="lab-see"><strong>You should see:</strong> The window you know from lesson 3. It now offers your orders and your receipts.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/06.jpg" alt="Step 6 of exercise 4"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Click <strong>Shipment/Receipt</strong> and choose the receipt you made. Here it is <strong>10000511</strong>; yours may have another number.</p><p class="lab-see"><strong>You should see:</strong> The line you received: <strong>Mulch 10#</strong>, with the 3 that came.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/07.jpg" alt="Step 7 of exercise 4"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Tick the line.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/08.jpg" alt="Step 8 of exercise 4"><p class="lab-cap">Step 8</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>9.</div><p>Press <strong>Create lines from Invoice</strong>, bottom right.</p><p class="lab-see"><strong>You should see:</strong> A small box gives the result.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/09.jpg" alt="Step 9 of exercise 4"><p class="lab-cap">Step 9</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>10.</div><p>Press <strong>OK</strong>.</p><p class="lab-see"><strong>You should see:</strong> The bill has its line, below the form: <strong>Mulch 10#</strong>.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/10.jpg" alt="Step 10 of exercise 4"><p class="lab-cap">Step 10</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>11.</div><p>Press <strong>Document Action</strong>.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/11.jpg" alt="Step 11 of exercise 4"><p class="lab-cap">Step 11</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>12.</div><p>Press the tick.</p><p class="lab-see"><strong>You should see:</strong> <strong>Document Status</strong> says <strong>Completed</strong>.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/12.jpg" alt="Step 12 of exercise 4"><p class="lab-cap">Step 12</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>13.</div><p>Look at <strong>Grand Total</strong>.</p><p class="lab-see"><strong>You should see:</strong> <strong>8.10</strong>: 3 bags at 2.70.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/13.jpg" alt="Step 13 of exercise 4"><p class="lab-cap">Step 13</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>14.</div><p>Press <strong>Alt+Down</strong> to go to the bill's line.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/14.jpg" alt="Step 14 of exercise 4"><p class="lab-cap">Step 14</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>15.</div><p>Click the tab <strong>Matched Receipts</strong>, below the form.</p><p class="lab-see"><strong>You should see:</strong> One row: this line of the bill is tied to your receipt, for the 3 bags that came.</p></td><td class="lab-pic"><img src="../course/erp/the-suppliers-bill/15.jpg" alt="Step 15 of exercise 4"><p class="lab-cap">Step 15</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> Click the tab <strong>Matched Receipts</strong>, below the form. One row: this line of the bill is tied to your receipt, for the 3 bags that came. <strong>In one line:</strong> Open Purchase Invoice, name the supplier, save, press Create lines from, choose the receipt, then complete it.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>You ordered five bags. How many do you pay for, and how much?<details class="lab-ans"><summary>Answer</summary>3, because that is what came. At 2.70 a bag you pay 8.10.</details></li>
</ol>
</div>

## Lesson 5. Sell, ship, invoice {#u5}

<p class="lab-strip"><strong>Length</strong> 16 steps · <strong>To start</strong> You are signed in as <strong>GardenAdmin</strong>, as in lesson 1.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://youtu.be/gIX80gkEwxc">Film 5, Sell, ship, invoice</a> (1:29)</p>

**After this lesson you can:**

- take a customer's order, and have its shipment and its invoice made with it

**Where this sits on the path.** It can be done at any time after lesson 1.

### Exercise 5 — One order, and the shipment and the invoice come with it {#ex-5}

<p class="lab-strip"><strong>Length</strong> 16 steps · <strong>To start</strong> the ERP open in your browser · <strong>Outcome</strong> You can take a customer's order, and have its shipment and its invoice made with it.</p>

<p class="lab-why"><strong>The story.</strong> A customer wants two bags of mulch.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>Press <strong>Alt+G</strong>, type <strong>Sales Order</strong> and press <strong>Enter</strong>.</p><p class="lab-see"><strong>You should see:</strong> The window opens on an order that is there already.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/01.jpg" alt="Step 1 of exercise 5"><p class="lab-cap">Step 1</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Press <strong>New</strong>, the white sheet in the toolbar.</p><p class="lab-see"><strong>You should see:</strong> The line above the form says <strong>Inserted</strong>: a new order, with no customer yet.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/02.jpg" alt="Step 2 of exercise 5"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Click <strong>Organization</strong> and choose <strong>HQ</strong>.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/03.jpg" alt="Step 3 of exercise 5"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Click <strong>Target Document Type</strong> and choose <strong>On Credit Order</strong>. With this type, completing the order also makes its shipment and its invoice.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/04.jpg" alt="Step 4 of exercise 5"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>In <strong>Business Partner</strong>, type <strong>Joe</strong> and press <strong>Tab</strong>.</p><p class="lab-see"><strong>You should see:</strong> The name completes itself: <strong>Joe Block</strong>.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/05.jpg" alt="Step 5 of exercise 5"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Press <strong>Save</strong>.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/06.jpg" alt="Step 6 of exercise 5"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Press <strong>Alt+Down</strong> to go to the lines.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/07.jpg" alt="Step 7 of exercise 5"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>In <strong>Product</strong>, type <strong>Mulch</strong> and press <strong>Tab</strong>.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/08.jpg" alt="Step 8 of exercise 5"><p class="lab-cap">Step 8</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>9.</div><p>In <strong>Quantity</strong>, type <strong>2</strong> and press <strong>Tab</strong>.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/09.jpg" alt="Step 9 of exercise 5"><p class="lab-cap">Step 9</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>10.</div><p>Press <strong>Save</strong>.</p><p class="lab-see"><strong>You should see:</strong> The selling price came by itself: <strong>3.00</strong> a bag, <strong>6.00</strong> for the line.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/10.jpg" alt="Step 10 of exercise 5"><p class="lab-cap">Step 10</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>11.</div><p>Press <strong>Alt+Up</strong> to go back to the order.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/11.jpg" alt="Step 11 of exercise 5"><p class="lab-cap">Step 11</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>12.</div><p>Press <strong>Document Action</strong>.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/12.jpg" alt="Step 12 of exercise 5"><p class="lab-cap">Step 12</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>13.</div><p>Press the tick.</p><p class="lab-see"><strong>You should see:</strong> <strong>Document Status</strong> says <strong>Completed</strong>. The shipment and the invoice are made too: you open them next.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/13.jpg" alt="Step 13 of exercise 5"><p class="lab-cap">Step 13</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>14.</div><p>Open <strong>Shipment (Customer)</strong>.</p><p class="lab-see"><strong>You should see:</strong> The shipment for Joe Block, here <strong>600004</strong> (yours may have another number). Your stock of mulch goes down by 2, here from 50 to 48.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/14.jpg" alt="Step 14 of exercise 5"><p class="lab-cap">Step 14</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>15.</div><p>Open <strong>Sales Invoice and Credit/Debit Note</strong>. Typing <strong>Sales Invoice</strong> is enough.</p><p class="lab-see"><strong>You should see:</strong> The invoice for the same customer, here <strong>100001</strong>.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/15.jpg" alt="Step 15 of exercise 5"><p class="lab-cap">Step 15</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>16.</div><p>Look at <strong>Grand Total</strong>, further down.</p><p class="lab-see"><strong>You should see:</strong> <strong>6.00</strong>: what Joe Block owes you.</p></td><td class="lab-pic"><img src="../course/erp/sell-ship-invoice/16.jpg" alt="Step 16 of exercise 5"><p class="lab-cap">Step 16</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> Look at <strong>Grand Total</strong>, further down. <strong>6.00</strong>: what Joe Block owes you. <strong>In one line:</strong> On a sales order choose the document type On Credit Order: completing it makes the shipment and the invoice too.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>You completed one order. Which two other documents were made with it?<details class="lab-ans"><summary>Answer</summary>The shipment, here 600004, and the invoice, here 100001.</details></li>
<li>How much does the customer owe you?<details class="lab-ans"><summary>Answer</summary>6.00: 2 bags at 3.00.</details></li>
</ol>
</div>

## Lesson 6. Get paid {#u6}

<p class="lab-strip"><strong>Length</strong> 12 steps · <strong>To start</strong> You need the invoice to Joe Block from lesson 5.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://youtu.be/ZvVSiHCQCPw">Film 6, Get paid</a> (1:11)</p>

**After this lesson you can:**

- take a customer's payment for an invoice, and see that the invoice is paid

**Where this sits on the path.** It goes on from lesson 5.

### Exercise 6 — Take a customer's payment, and see the invoice settled {#ex-6}

<p class="lab-strip"><strong>Length</strong> 12 steps · <strong>To start</strong> what you made in lesson 5 · <strong>Outcome</strong> You can take a customer's payment for an invoice, and see that the invoice is paid.</p>

<p class="lab-why"><strong>The story.</strong> Joe Block is here, with the money for his mulch.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>Press <strong>Alt+G</strong>, type <strong>Payment and Receipt</strong> and press <strong>Enter</strong>.</p><p class="lab-see"><strong>You should see:</strong> The window opens on a new, empty payment.</p></td><td class="lab-pic"><img src="../course/erp/get-paid/01.jpg" alt="Step 1 of exercise 6"><p class="lab-cap">Step 1</p><div class="lab-note"><b>If it goes wrong.</b> If it shows another one, press <strong>New</strong>.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Click <strong>Organization</strong> and choose <strong>HQ</strong>.</p></td><td class="lab-pic"><img src="../course/erp/get-paid/02.jpg" alt="Step 2 of exercise 6"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Click <strong>Bank Account</strong> and choose <strong>1234</strong>, GardenWorld's account at MoneyBank.</p></td><td class="lab-pic"><img src="../course/erp/get-paid/03.jpg" alt="Step 3 of exercise 6"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Look at <strong>Document Type</strong>.</p><p class="lab-see"><strong>You should see:</strong> It says <strong>AR Receipt</strong>: money coming in. AR is short for accounts receivable.</p></td><td class="lab-pic"><img src="../course/erp/get-paid/04.jpg" alt="Step 4 of exercise 6"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>In <strong>Invoice</strong>, type the number of the invoice and press <strong>Tab</strong>. Here it is <strong>100001</strong>; yours may have another number.</p><p class="lab-see"><strong>You should see:</strong> The customer fills in by itself: <strong>Joe Block</strong>.</p></td><td class="lab-pic"><img src="../course/erp/get-paid/05.jpg" alt="Step 5 of exercise 6"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Look at <strong>Payment amount</strong>, further down.</p><p class="lab-see"><strong>You should see:</strong> <strong>5.88</strong>, and <strong>0.12</strong> in <strong>Discount Amount</strong>. His payment term gives 2 percent off when he pays within 10 days.</p></td><td class="lab-pic"><img src="../course/erp/get-paid/06.jpg" alt="Step 6 of exercise 6"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Press <strong>Save</strong>.</p></td><td class="lab-pic"><img src="../course/erp/get-paid/07.jpg" alt="Step 7 of exercise 6"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Press <strong>Document Action</strong>, at the foot of the form.</p><p class="lab-see"><strong>You should see:</strong> The same small box as on an order, with <strong>Complete</strong> chosen.</p></td><td class="lab-pic"><img src="../course/erp/get-paid/08.jpg" alt="Step 8 of exercise 6"><p class="lab-cap">Step 8</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>9.</div><p>Press the tick.</p><p class="lab-see"><strong>You should see:</strong> <strong>Document Status</strong> says <strong>Completed</strong>.</p></td><td class="lab-pic"><img src="../course/erp/get-paid/09.jpg" alt="Step 9 of exercise 6"><p class="lab-cap">Step 9</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>10.</div><p>Open <strong>Sales Invoice and Credit/Debit Note</strong> again, and go to the invoice.</p></td><td class="lab-pic"><img src="../course/erp/get-paid/10.jpg" alt="Step 10 of exercise 6"><p class="lab-cap">Step 10</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>11.</div><p>Press <strong>ReQuery</strong> in the toolbar, to read it afresh.</p></td><td class="lab-pic"><img src="../course/erp/get-paid/11.jpg" alt="Step 11 of exercise 6"><p class="lab-cap">Step 11</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>12.</div><p>Look at <strong>Paid</strong>, near the foot of the form.</p><p class="lab-see"><strong>You should see:</strong> It is ticked: the payment settled the invoice.</p></td><td class="lab-pic"><img src="../course/erp/get-paid/12.jpg" alt="Step 12 of exercise 6"><p class="lab-cap">Step 12</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> Look at <strong>Paid</strong>, near the foot of the form. It is ticked: the payment settled the invoice. <strong>In one line:</strong> Open Payment and Receipt, choose the bank account, name the invoice, and complete it.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>How much did the customer pay, and why not the whole invoice?<details class="lab-ans"><summary>Answer</summary>5.88. He paid early, so 0.12 was taken off as a discount.</details></li>
</ol>
</div>

## Lesson 7. Move stock between shops {#u7}

<p class="lab-strip"><strong>Length</strong> 32 steps · <strong>To start</strong> You are signed in as <strong>GardenAdmin</strong>, as in lesson 1.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://youtu.be/PjFfev9cAWo">Film 7, Move stock between shops</a> (2:12)</p>

**After this lesson you can:**

- send goods from one warehouse to another, confirm what arrived, and see the difference taken care of

**Where this sits on the path.** It can be done at any time after lesson 1.

### Exercise 7 — Ten bags leave head office, nine arrive at the store, and the books know it {#ex-7}

<p class="lab-strip"><strong>Length</strong> 32 steps · <strong>To start</strong> the ERP open in your browser · <strong>Outcome</strong> You can send goods from one warehouse to another, confirm what arrived, and see the difference taken care of.</p>

<p class="lab-why"><strong>The story.</strong> Our store has no mulch, and head office has plenty.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>This first part you do only once. Press <strong>Alt+G</strong>, type <strong>Document Type</strong> and press <strong>Enter</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/01.jpg" alt="Step 1 of exercise 7"><p class="lab-cap">Step 1</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Press <strong>Find</strong>, the magnifying glass in the toolbar.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/02.jpg" alt="Step 2 of exercise 7"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>In <strong>Name</strong>, type <strong>Material Movement</strong> and press <strong>Tab</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/03.jpg" alt="Step 3 of exercise 7"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Press the green tick.</p><p class="lab-see"><strong>You should see:</strong> <strong>Material Movement</strong>, the type for moves that came with GardenWorld.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/04.jpg" alt="Step 4 of exercise 7"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Press <strong>Copy Record</strong> in the toolbar.</p><p class="lab-see"><strong>You should see:</strong> A copy, for you to change. It is kept when you press <strong>Save</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/05.jpg" alt="Step 5 of exercise 7"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>In <strong>Name</strong>, type <strong>Move in transit</strong> and press <strong>Tab</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/06.jpg" alt="Step 6 of exercise 7"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Tick <strong>In Transit</strong>, further down. A move of this type waits until somebody says what arrived.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/07.jpg" alt="Step 7 of exercise 7"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Press <strong>Save</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/08.jpg" alt="Step 8 of exercise 7"><p class="lab-cap">Step 8</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>9.</div><p>Open <strong>Inventory Move</strong>.</p><p class="lab-see"><strong>You should see:</strong> The window opens on a new, empty move.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/09.jpg" alt="Step 9 of exercise 7"><p class="lab-cap">Step 9</p><div class="lab-note"><b>If it goes wrong.</b> If it shows another one, press <strong>New</strong>.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>10.</div><p>Click <strong>Organization</strong> and choose <strong>HQ</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/10.jpg" alt="Step 10 of exercise 7"><p class="lab-cap">Step 10</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>11.</div><p>Click <strong>Document Type</strong> and choose <strong>Move in transit</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/11.jpg" alt="Step 11 of exercise 7"><p class="lab-cap">Step 11</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>12.</div><p>Click <strong>Warehouse</strong> and choose <strong>HQ Warehouse</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/12.jpg" alt="Step 12 of exercise 7"><p class="lab-cap">Step 12</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>13.</div><p>Click <strong>Warehouse To</strong> and choose <strong>Store Central</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/13.jpg" alt="Step 13 of exercise 7"><p class="lab-cap">Step 13</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>14.</div><p>Press <strong>Save</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/14.jpg" alt="Step 14 of exercise 7"><p class="lab-cap">Step 14</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>15.</div><p>Press <strong>Alt+Down</strong> to go to the lines.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/15.jpg" alt="Step 15 of exercise 7"><p class="lab-cap">Step 15</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>16.</div><p>In <strong>Product</strong>, type <strong>Mulch</strong> and press <strong>Tab</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/16.jpg" alt="Step 16 of exercise 7"><p class="lab-cap">Step 16</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>17.</div><p>Press the small button at the end of <strong>Locator</strong>. A locator is a place in a warehouse.</p><p class="lab-see"><strong>You should see:</strong> A small window with the places of head office.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/17.jpg" alt="Step 17 of exercise 7"><p class="lab-cap">Step 17</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>18.</div><p>Choose <strong>Default HQ Locator</strong> and press the tick.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/18.jpg" alt="Step 18 of exercise 7"><p class="lab-cap">Step 18</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>19.</div><p>Do the same for <strong>Locator To</strong>, and choose <strong>Default Store Locator</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/19.jpg" alt="Step 19 of exercise 7"><p class="lab-cap">Step 19</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>20.</div><p>In <strong>Quantity</strong>, type <strong>10</strong> and press <strong>Tab</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/20.jpg" alt="Step 20 of exercise 7"><p class="lab-cap">Step 20</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>21.</div><p>Press <strong>Save</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/21.jpg" alt="Step 21 of exercise 7"><p class="lab-cap">Step 21</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>22.</div><p>Press <strong>Alt+Up</strong> to go back to the move.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/22.jpg" alt="Step 22 of exercise 7"><p class="lab-cap">Step 22</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>23.</div><p>Press <strong>Document Action</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/23.jpg" alt="Step 23 of exercise 7"><p class="lab-cap">Step 23</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>24.</div><p>Press the tick.</p><p class="lab-see"><strong>You should see:</strong> <strong>Document Status</strong> says <strong>In Progress</strong>: the bags are on the road, and the stock waits for the store's word.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/24.jpg" alt="Step 24 of exercise 7"><p class="lab-cap">Step 24</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>25.</div><p>Open <strong>Move Confirmation</strong>.</p><p class="lab-see"><strong>You should see:</strong> The ERP made one for your move.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/25.jpg" alt="Step 25 of exercise 7"><p class="lab-cap">Step 25</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>26.</div><p>Press <strong>Alt+Down</strong> to go to its line.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/26.jpg" alt="Step 26 of exercise 7"><p class="lab-cap">Step 26</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>27.</div><p>In <strong>Confirmed Quantity</strong>, type what you counted: <strong>9</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/27.jpg" alt="Step 27 of exercise 7"><p class="lab-cap">Step 27</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>28.</div><p>Press <strong>Save</strong>.</p><p class="lab-see"><strong>You should see:</strong> <strong>Difference</strong> says <strong>1</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/28.jpg" alt="Step 28 of exercise 7"><p class="lab-cap">Step 28</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>29.</div><p>Press <strong>Alt+Up</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/29.jpg" alt="Step 29 of exercise 7"><p class="lab-cap">Step 29</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>30.</div><p>Press <strong>Document Action</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/30.jpg" alt="Step 30 of exercise 7"><p class="lab-cap">Step 30</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>31.</div><p>Press the tick.</p><p class="lab-see"><strong>You should see:</strong> <strong>Document Status</strong> says <strong>Completed</strong>.</p></td><td class="lab-pic"><img src="../course/erp/move-stock-between-shops/31.jpg" alt="Step 31 of exercise 7"><p class="lab-cap">Step 31</p></td></tr>
<tr class="lab-words"><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>32.</div><p>The move is completed with it: head office has 10 fewer, here 40, and the store has 9 more, here 9. The bag that did not arrive is written off, in an inventory document of its own. The ERP made and completed it for you.</p></td><td class="lab-pic"></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> Press the tick. <strong>Document Status</strong> says <strong>Completed</strong>. <strong>In one line:</strong> Use a move with In Transit: completing it makes a Move Confirmation, and the stock moves when the store says what arrived.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>How many bags were sent, and how many arrived?<details class="lab-ans"><summary>Answer</summary>10 were sent and 9 arrived.</details></li>
<li>What happened to the bag that did not arrive?<details class="lab-ans"><summary>Answer</summary>It was written off, 1 in all, in an inventory document that the ERP made for you.</details></li>
</ol>
</div>

## Lesson 8. Top up what is low {#u8}

<p class="lab-strip"><strong>Length</strong> 8 steps · <strong>To start</strong> You are signed in as <strong>GardenAdmin</strong>, as in lesson 1.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://youtu.be/1WS7IQGtIlQ">Film 8, Top up what is low</a> (1:09)</p>

**After this lesson you can:**

- let the ERP find what has run low in a warehouse, and have it write the purchase orders

**Where this sits on the path.** It can be done at any time after lesson 1.

### Exercise 8 — Let the report find what is low and write the orders {#ex-8}

<p class="lab-strip"><strong>Length</strong> 8 steps · <strong>To start</strong> the ERP open in your browser · <strong>Outcome</strong> You can let the ERP find what has run low in a warehouse, and have it write the purchase orders.</p>

<p class="lab-why"><strong>The story.</strong> Must I look through all my stock, to see what is low?</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>Press <strong>Alt+G</strong>, type <strong>Replenish Report</strong> and press <strong>Enter</strong>.</p><p class="lab-see"><strong>You should see:</strong> The report asks what it should look at.</p></td><td class="lab-pic"><img src="../course/erp/top-up-what-is-low/01.jpg" alt="Step 1 of exercise 8"><p class="lab-cap">Step 1</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Click <strong>Warehouse</strong> and choose <strong>HQ Warehouse</strong>.</p></td><td class="lab-pic"><img src="../course/erp/top-up-what-is-low/02.jpg" alt="Step 2 of exercise 8"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Click <strong>Create</strong> and choose <strong>Purchase Order</strong>.</p><p class="lab-see"><strong>You should see:</strong> One more box appears: <strong>Document Type</strong>.</p></td><td class="lab-pic"><img src="../course/erp/top-up-what-is-low/03.jpg" alt="Step 3 of exercise 8"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Click <strong>Document Type</strong> and choose <strong>Purchase Order</strong>.</p></td><td class="lab-pic"><img src="../course/erp/top-up-what-is-low/04.jpg" alt="Step 4 of exercise 8"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Press <strong>OK</strong>.</p><p class="lab-see"><strong>You should see:</strong> The orders it made, by their numbers: one order for each supplier, here 3 of them, from 800003; yours may have other numbers. Each brings its products back to the highest level set for them, counting what is on its way already.</p></td><td class="lab-pic"><img src="../course/erp/top-up-what-is-low/05.jpg" alt="Step 5 of exercise 8"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Open <strong>Purchase Order</strong>.</p><p class="lab-see"><strong>You should see:</strong> The new orders, one after the other. They are drafts: you may still change them. An order you made earlier, as in lesson 2, may stand among them.</p></td><td class="lab-pic"><img src="../course/erp/top-up-what-is-low/06.jpg" alt="Step 6 of exercise 8"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Press <strong>Grid Toggle</strong> to see them in a list.</p></td><td class="lab-pic"><img src="../course/erp/top-up-what-is-low/07.jpg" alt="Step 7 of exercise 8"><p class="lab-cap">Step 7</p></td></tr>
<tr class="lab-words"><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Look each order over and complete it, as in lesson 2. Do this before you run the report again: it does not count drafts, so it would order the same goods twice.</p></td><td class="lab-pic"></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> Open <strong>Purchase Order</strong>. The new orders, one after the other. They are drafts: you may still change them. An order you made earlier, as in lesson 2, may stand among them. <strong>In one line:</strong> Replenish Report: choose the warehouse, set Create to Purchase Order, press OK. Complete the drafts before you run it again.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>How many orders did the report write, and why that many?<details class="lab-ans"><summary>Answer</summary>Here 3: one for each supplier. They are drafts until you complete them.</details></li>
</ol>
</div>

## Lesson 10. Your own company {#u10}

<p class="lab-strip"><strong>Length</strong> 24 steps · <strong>To start</strong> You start at the sign-in page. To leave GardenWorld, click <strong>Log Out</strong> at the top right.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://youtu.be/L9mPMKK98i8">Film 10, Your own company</a> (1:47)</p>

**After this lesson you can:**

- set up a company of your own, sign in to it, and add a customer with an address

**Where this sits on the path.** It can be done at any time after lesson 1.

### Exercise 10 — A new company with its own books, and its first customer {#ex-10}

<p class="lab-strip"><strong>Length</strong> 24 steps · <strong>To start</strong> the ERP open in your browser · <strong>Outcome</strong> You can set up a company of your own, sign in to it, and add a customer with an address.</p>

<p class="lab-why"><strong>The story.</strong> I have seen enough. I want my own company in here.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>On the sign-in page, click <strong>System</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/01.jpg" alt="Step 1 of exercise 10"><p class="lab-cap">Step 1</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Click the user <strong>System</strong>.</p><p class="lab-see"><strong>You should see:</strong> The role is <strong>System Administrator</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/02.jpg" alt="Step 2 of exercise 10"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Press <strong>OK</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/03.jpg" alt="Step 3 of exercise 10"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Open <strong>Initial Tenant Setup</strong>. A tenant is a company with its own books.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/04.jpg" alt="Step 4 of exercise 10"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>In <strong>Tenant (Client) name</strong>, type the name of your company, for example <strong>Garden Two</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/05.jpg" alt="Step 5 of exercise 10"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>In <strong>Administrator user</strong>, type the name you will sign in with, for example <strong>owner</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/06.jpg" alt="Step 6 of exercise 10"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Choose your <strong>Currency</strong> and your <strong>Country</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/07.jpg" alt="Step 7 of exercise 10"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Press <strong>Create tenant</strong>.</p><p class="lab-see"><strong>You should see:</strong> Your company is ready, with 311 accounts, the 12 months of this year, a warehouse, a price list and a tax.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/08.jpg" alt="Step 8 of exercise 10"><p class="lab-cap">Step 8</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>9.</div><p>Press <strong>Enter Garden Two</strong>.</p><p class="lab-see"><strong>You should see:</strong> The sign-in page, with your administrator.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/09.jpg" alt="Step 9 of exercise 10"><p class="lab-cap">Step 9</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>10.</div><p>Click <strong>owner</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/10.jpg" alt="Step 10 of exercise 10"><p class="lab-cap">Step 10</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>11.</div><p>Press <strong>OK</strong>.</p><p class="lab-see"><strong>You should see:</strong> The line at the top right says <strong>owner@Garden Two</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/11.jpg" alt="Step 11 of exercise 10"><p class="lab-cap">Step 11</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>12.</div><p>Press <strong>Alt+G</strong>, type <strong>Business Partner</strong> and press <strong>Enter</strong>.</p><p class="lab-see"><strong>You should see:</strong> The window opens on a partner that is there already: <strong>owner</strong>, which is you.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/12.jpg" alt="Step 12 of exercise 10"><p class="lab-cap">Step 12</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>13.</div><p>Press <strong>New</strong>, the white sheet in the toolbar.</p><p class="lab-see"><strong>You should see:</strong> The line above the form says <strong>Inserted</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/13.jpg" alt="Step 13 of exercise 10"><p class="lab-cap">Step 13</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>14.</div><p>In <strong>Search Key</strong>, type a short code of your own, for example <strong>C-001</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/14.jpg" alt="Step 14 of exercise 10"><p class="lab-cap">Step 14</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>15.</div><p>In <strong>Name</strong>, type the customer's name: <strong>Rose Cafe</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/15.jpg" alt="Step 15 of exercise 10"><p class="lab-cap">Step 15</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>16.</div><p>Tick <strong>Customer</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/16.jpg" alt="Step 16 of exercise 10"><p class="lab-cap">Step 16</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>17.</div><p>Press <strong>Save</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/17.jpg" alt="Step 17 of exercise 10"><p class="lab-cap">Step 17</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>18.</div><p>Below the form, click the tab <strong>Location</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/18.jpg" alt="Step 18 of exercise 10"><p class="lab-cap">Step 18</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>19.</div><p>Press <strong>Alt+Down</strong> to go to it.</p><p class="lab-see"><strong>You should see:</strong> A new address is waiting, for <strong>Rose Cafe</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/19.jpg" alt="Step 19 of exercise 10"><p class="lab-cap">Step 19</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>20.</div><p>Press the small button at the end of <strong>Address</strong>.</p><p class="lab-see"><strong>You should see:</strong> The address, in the form your country writes it.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/20.jpg" alt="Step 20 of exercise 10"><p class="lab-cap">Step 20</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>21.</div><p>In <strong>Address 1</strong>, type the street, for example <strong>12 Garden Street</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/21.jpg" alt="Step 21 of exercise 10"><p class="lab-cap">Step 21</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>22.</div><p>In <strong>City</strong>, type <strong>Hartford</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/22.jpg" alt="Step 22 of exercise 10"><p class="lab-cap">Step 22</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>23.</div><p>Press the tick.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/23.jpg" alt="Step 23 of exercise 10"><p class="lab-cap">Step 23</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>24.</div><p>Press <strong>Save</strong>.</p><p class="lab-see"><strong>You should see:</strong> The place has taken the name of its city: <strong>Hartford</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-own-company/24.jpg" alt="Step 24 of exercise 10"><p class="lab-cap">Step 24</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> Press <strong>Save</strong>. The place has taken the name of its city: <strong>Hartford</strong>. <strong>In one line:</strong> Sign in as System, run Initial Tenant Setup, then enter your company as its own administrator.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>How many accounts did your new company get, and for how many months can you work in it?<details class="lab-ans"><summary>Answer</summary>311 accounts, and the 12 months of this year.</details></li>
</ol>
</div>

## Lesson 11. Your first sale {#u11}

<p class="lab-strip"><strong>Length</strong> 20 steps · <strong>To start</strong> You need the company and the customer from lesson 10.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://youtu.be/8UQXXFt27U4">Film 11, Your first sale</a> (1:31)</p>

**After this lesson you can:**

- sell in your own company, and keep a backup of your work

**Where this sits on the path.** It goes on from lesson 10.

### Exercise 11 — An order in your own company, and a backup of it all {#ex-11}

<p class="lab-strip"><strong>Length</strong> 20 steps · <strong>To start</strong> what you made in lesson 10 · <strong>Outcome</strong> You can sell in your own company, and keep a backup of your work.</p>

<p class="lab-why"><strong>The story.</strong> Rose Cafe wants to buy. Can I sell already?</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>Open <strong>Price List</strong>.</p><p class="lab-see"><strong>You should see:</strong> The one that came with your company: <strong>Standard</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/01.jpg" alt="Step 1 of exercise 11"><p class="lab-cap">Step 1</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Tick <strong>Sales Price list</strong>. You do this once.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/02.jpg" alt="Step 2 of exercise 11"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Press <strong>Save</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/03.jpg" alt="Step 3 of exercise 11"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Open <strong>Sales Order</strong>.</p><p class="lab-see"><strong>You should see:</strong> The window opens on a new, empty order.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/04.jpg" alt="Step 4 of exercise 11"><p class="lab-cap">Step 4</p><div class="lab-note"><b>If it goes wrong.</b> If it shows another one, press <strong>New</strong>.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Click <strong>Organization</strong> and choose <strong>Garden Two HQ</strong>, the head office that came with your company.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/05.jpg" alt="Step 5 of exercise 11"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Click <strong>Target Document Type</strong> and choose <strong>Standard Order</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/06.jpg" alt="Step 6 of exercise 11"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>In <strong>Business Partner</strong>, type <strong>Rose</strong> and press <strong>Tab</strong>.</p><p class="lab-see"><strong>You should see:</strong> <strong>Rose Cafe</strong>, and its address.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/07.jpg" alt="Step 7 of exercise 11"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Press <strong>Save</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/08.jpg" alt="Step 8 of exercise 11"><p class="lab-cap">Step 8</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>9.</div><p>Press <strong>Alt+Down</strong> to go to the lines.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/09.jpg" alt="Step 9 of exercise 11"><p class="lab-cap">Step 9</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>10.</div><p>In <strong>Product</strong>, type <strong>Standard</strong> and press <strong>Tab</strong>. It is a product to try with; you add your own in the window <strong>Product</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/10.jpg" alt="Step 10 of exercise 11"><p class="lab-cap">Step 10</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>11.</div><p>In <strong>Quantity</strong>, type <strong>2</strong> and press <strong>Tab</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/11.jpg" alt="Step 11 of exercise 11"><p class="lab-cap">Step 11</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>12.</div><p>Press <strong>Save</strong>.</p><p class="lab-see"><strong>You should see:</strong> The price came by itself: <strong>1.00</strong> each, <strong>2.00</strong> for the line.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/12.jpg" alt="Step 12 of exercise 11"><p class="lab-cap">Step 12</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>13.</div><p>Press <strong>Alt+Up</strong> to go back to the order.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/13.jpg" alt="Step 13 of exercise 11"><p class="lab-cap">Step 13</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>14.</div><p>Press <strong>Document Action</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/14.jpg" alt="Step 14 of exercise 11"><p class="lab-cap">Step 14</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>15.</div><p>Press the tick.</p><p class="lab-see"><strong>You should see:</strong> <strong>Document Status</strong> says <strong>Completed</strong>: your first sale, <strong>2.00</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/15.jpg" alt="Step 15 of exercise 11"><p class="lab-cap">Step 15</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>16.</div><p>Your work is kept in this browser, and nowhere else. So keep a copy of it. Press the three dots, bottom right.</p><p class="lab-see"><strong>You should see:</strong> A column of buttons opens.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/16.jpg" alt="Step 16 of exercise 11"><p class="lab-cap">Step 16</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>17.</div><p>Press the question mark, <strong>Help</strong>.</p><p class="lab-see"><strong>You should see:</strong> At the top of the panel on the right: <strong>About / Run it yourself</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/17.jpg" alt="Step 17 of exercise 11"><p class="lab-cap">Step 17</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>18.</div><p>Click <strong>About / Run it yourself</strong>.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/18.jpg" alt="Step 18 of exercise 11"><p class="lab-cap">Step 18</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>19.</div><p>Click <strong>Run it yourself (DIY)</strong>, at the top of the box.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/19.jpg" alt="Step 19 of exercise 11"><p class="lab-cap">Step 19</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>20.</div><p>Press <strong>Backup (signed)</strong>, further down. Your browser saves a file; its name begins with <strong>erp-backup</strong>.</p><p class="lab-see"><strong>You should see:</strong> <strong>Backed up</strong>, and the name of your company. Keep the file in a safe place, and private: it holds your users too. <strong>Restore</strong>, beside it, brings your work back from the file.</p></td><td class="lab-pic"><img src="../course/erp/your-first-sale/20.jpg" alt="Step 20 of exercise 11"><p class="lab-cap">Step 20</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> Press <strong>Backup (signed)</strong>, further down. Your browser saves a file; its name begins with <strong>erp-backup</strong>. <strong>Backed up</strong>, and the name of your company. Keep the file in a safe place, and private: it holds your users too. <strong>Restore</strong>, beside it, brings your work back from the file. <strong>In one line:</strong> Make the price list a sales price list once, then sell as you did in GardenWorld. Backup keeps all your work in one file.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>What does your first sale come to?<details class="lab-ans"><summary>Answer</summary>2.00: 2 at 1.00.</details></li>
</ol>
</div>

## Appendix A. Answer key {#appx-a}

Write your own answer first, then look here. The answers to the questions come first, then the values read while the steps were done.

| Exercise | Review question | Answer |
|---|---|---|
| 1 | How many business partners have **farm** in their name, and where on the screen do you read it? | 2. It is the second number of the path, on the right above the form. |
| 2 | What does one bag cost, and who typed that price? | 2.70. Nobody typed it: it comes from the supplier's price list. |
| 2 | What does the whole order come to? | 13.50, for 5 bags. |
| 3 | How many bags did you book as received, and how many are still due? | 3 came, and 2 are still due. The order remembers them. |
| 3 | What happened to your stock of mulch when you completed the receipt? | It went up by 3, here from 50 to 53. |
| 4 | You ordered five bags. How many do you pay for, and how much? | 3, because that is what came. At 2.70 a bag you pay 8.10. |
| 5 | You completed one order. Which two other documents were made with it? | The shipment, here 600004, and the invoice, here 100001. |
| 5 | How much does the customer owe you? | 6.00: 2 bags at 3.00. |
| 6 | How much did the customer pay, and why not the whole invoice? | 5.88. He paid early, so 0.12 was taken off as a discount. |
| 7 | How many bags were sent, and how many arrived? | 10 were sent and 9 arrived. |
| 7 | What happened to the bag that did not arrive? | It was written off, 1 in all, in an inventory document that the ERP made for you. |
| 8 | How many orders did the report write, and why that many? | Here 3: one for each supplier. They are drafts until you complete them. |
| 10 | How many accounts did your new company get, and for how many months can you work in it? | 311 accounts, and the 12 months of this year. |
| 11 | What does your first sale come to? | 2.00: 2 at 1.00. |

The values read on the screens and in the data of the ERP while the steps were done:

| Exercise | Step | What stood there |
|---|---|---|
| 1 | 6 | Name: Seed Farm Inc. |
| 1 | 7 | Name: Tree Farm Inc. |
| 1 | 9 | Name: Tree Farm Inc. |
| 1 | 10 | Name: Joe Sales |
| 1 | 11 | Name: Tree Farm Inc. |
| 2 | 3 | Partner Location: Small Village |
| 2 | 4 | the order: Drafted, 800003 |
| 2 | 8 | the line: quantity, price, total: 5, 2.70, 13.50 |
| 2 | 12 | Document Status: Completed |
| 3 | 1 | on hand before: 50 |
| 3 | 10 | the receipt's line: 3 |
| 3 | 12 | Document Status: Completed |
| 3 | 12 | on hand after: 53 |
| 3 | 15 | Delivered Quantity: 3 |
| 3 | 15 | still due: 2 |
| 3 | 15 | On Order Quantity: 2 |
| 4 | 5 | the bill: Drafted, 10000010 |
| 4 | 6 | the receipt's number: 10000511 |
| 4 | 12 | Document Status: Completed |
| 4 | 13 | Grand Total: 8.10 |
| 5 | 1 | on hand before: 50 |
| 5 | 6 | the order: Drafted, 60001 |
| 5 | 10 | the line: quantity, price, total: 2, 3, 6 |
| 5 | 13 | Document Status: Completed |
| 5 | 13 | the shipment: status, quantity: Completed, 2, 600004 |
| 5 | 13 | the invoice: status, total: Completed, 6, 100001 |
| 5 | 14 | Business Partner: Joe Block |
| 5 | 14 | on hand after: 48 |
| 5 | 15 | Business Partner: Joe Block |
| 5 | 16 | Grand Total: 6.00 |
| 6 | 4 | Document Type: AR Receipt |
| 6 | 5 | Business Partner: Joe Block |
| 6 | 6 | the invoice's total, and what its payment term gives off for paying early: 6, 0.12, 5.88, 2, 10 |
| 6 | 6 | Payment amount: 5.88 |
| 6 | 6 | Discount Amount: 0.12 |
| 6 | 7 | the payment: status, amount: Drafted, 5.88, 400001 |
| 6 | 9 | Document Status: Completed |
| 6 | 10 | Business Partner: Joe Block |
| 6 | 12 | Paid: Y |
| 7 | 4 | Name: Material Movement |
| 7 | 9 | mulch at head office, and at the store: 50, 0 |
| 7 | 18 | Locator: Default HQ Locator |
| 7 | 19 | Locator To: Default Store Locator |
| 7 | 21 | the line: quantity, from, to: 10, 101, 102 |
| 7 | 24 | Document Status: In Progress |
| 7 | 28 | sent, arrived, difference: 10, 9, 1 |
| 7 | 28 | Difference: 1 |
| 7 | 31 | Document Status: Completed |
| 7 | 31 | mulch at head office, and at the store: 40, 9 |
| 8 | 6 | Document Status: Drafted |
| 10 | 8 | the company: accounts, months, all of this year, warehouses, price lists, taxes: 311, 12, 1, 1, 1, 1 |
| 10 | 12 | Name: owner |
| 10 | 24 | Name: Hartford |
| 11 | 1 | Name: Standard |
| 11 | 7 | Partner Location: Hartford |
| 11 | 12 | the line: 2, 1, 2 |
| 11 | 15 | Document Status: Completed |

## Appendix B. Windows and keys {#appx-b}

**The keys.**

| Press | What it does | First used in |
|---|---|---|
| Alt+G, the name of a window, Enter | Opens that window | Lesson 1 |
| Alt+Right | The next record | Lesson 1 |
| Alt+Down | Go to what belongs to this record | Lesson 1 |
| Alt+Up | Come back | Lesson 1 |

**The windows.**

| Window | Used in |
|---|---|
| Business Partner | Lesson 1, 10 |
| Document Type | Lesson 7 |
| Initial Tenant Setup | Lesson 10 |
| Inventory Move | Lesson 7 |
| Material Receipt | Lesson 3 |
| Move Confirmation | Lesson 7 |
| Payment and Receipt | Lesson 6 |
| Price List | Lesson 11 |
| Purchase Invoice and Credit/Debit Note | Lesson 4 |
| Purchase Order | Lesson 2, 3, 8 |
| Replenish Report | Lesson 8 |
| Sales Invoice and Credit/Debit Note | Lesson 5, 6 |
| Sales Order | Lesson 5, 11 |
| Shipment (Customer) | Lesson 5 |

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
