# JASAD course: student exercise guide

<div class="uat-noprint" markdown="0"><a class="md-button md-button--primary" href="../JASADCourse.pdf" download>⬇ Download the PDF</a> <button type="button" class="md-button" onclick="window.print()">🖨 Print from the browser</button>
<span style="margin-left:.6em;font-size:.8em">The PDF is made from this page each time it is published, and checked: each unit and each exercise on a new page, no step row split or cut off, at most four steps to a page. Print it and tick the boxes by hand.</span></div>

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

<div class="uat-cover" markdown="1">

**Document control**

| | |
|---|---|
| Document | JASAD course: student exercise guide |
| Purpose | A hands-on lab workbook. You learn to read, trust and change the BIM OOTB code the way its own tools see it: by asking the Code Dictionary, not by searching text |
| For | A developer who knows tables and business logic and is new to this JavaScript. No AI assistant is needed |
| Revision | **{{REVISION}}** |
| Status | Issued. Every answer in it was produced by running the command on the code below; the exercises that change files were applied in a scratch worktree and undone |
| Prepared and issued by | Redhuan D. Oon |
| Measured on | bim-ootb commit `{{COMMIT}}` ({{DATE}}) |
| The latest copy | Page: [red1oon.github.io/BIMCompiler/JASADCourse](https://red1oon.github.io/BIMCompiler/JASADCourse/) · PDF: [JASADCourse.pdf](https://red1oon.github.io/BIMCompiler/JASADCourse.pdf) |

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

**Who it is for.** A developer who knows tables, queries and business logic (iDempiere, SQL, COBOL-style records) and is new to this JavaScript code base. No AI assistant is needed: the course uses only the repository's own terminal command and, in one exercise, VS Code.

**What you need before you start.** The code on your machine and the dev tools set up, as the [Developer Guide](DeveloperGuide.md) section 3 says (a download is enough; `node scripts/setup.js` checks it). Exercises in units 1 and 2 only read. Unit 3 writes, so it needs a git copy: a clone made with `GIT_LFS_SKIP_SMUDGE=1 git clone https://github.com/red1oon/bim-ootb.git`, and your own worktree of it.

**How long.** About {{TOTAL_TIME}} of hands-on work in all: {{UNIT_TIMES}}.

**The learning path.** Take the units in order. Each unit starts where the one before stops.

{{LEARNING_PATH}}

**The method.** For every exercise, answer from memory first and only then check. Read the step, say what you expect, then type it. Repeat the daily drill (exercise 1.8) on a new file every day. A unit is finished when its row on the progress sheet is ticked **without** opening the answer key in Appendix A.

<div class="uat-keep uat-keep-small" markdown="1">

## The films of this course {#films}

Short films show the same tools at work, one topic each. Where a film shows what an exercise asks, the exercise says **Watch first**. The course does not need them: every step is in this book. {{PLAYLIST}}

{{FILMS}}

</div>

## How to read this book {#how-to-read}

Every exercise is a table of single steps. The step is on the left, the picture of that step is on the right, and anything that is only a hint sits under the picture. This is one real step, so you see each convention once.

{{EXAMPLE_STEP}}

- **Text you type** is in the grey box with a blue bar. Type it exactly, then press Enter. Everywhere the book says `cf` it means `node devtools/code-facts/code-facts.js`, typed from the root folder of your checkout. To type it short, once per terminal: `alias cf='node devtools/code-facts/code-facts.js'`.
- **You should see** says what appears. A number marked "about" moves with the code: yours may differ by a little, and the method is still right. A line number is never an answer; the text to search for is.
- **The box on a picture.** The red box marks the words the step is about.
- **The pictures are real.** A terminal picture is a faithful drawing of the output this command really printed on the day of the measurement (the saved text is kept with the book); lines wider than the window are cut with "…". The editor pictures are of the real VS Code.
- **Side notes** are grey boxes under the picture, in four kinds: **Note** (a fact), **Tip** (a shortcut), **Why** (the reason), **If it goes wrong** (the fix). A step reads correctly with every note covered.
- **The tick box** before each step number is for you: tick it on paper when the step is done.

<div class="uat-sheet" markdown="1">

## Progress sheet {#progress}

Tick *Done* when you have finished the exercise, write the date, and tick the last box only if you did it without opening the answer key.

{{SHEET}}

</div>

{{UNITS}}

## Appendix A. Answer key {#appx-a}

Do not open this until you have written your own answer. The review answers first, then every value the steps measured.

{{APPX_A}}

## Appendix B. Command reference {#appx-b}

Every verb of the terminal command and every saved question, exactly as `cf help` and `cf q @` print them on the measured commit.

{{APPX_B}}

## Appendix C. Troubleshooting {#appx-c}

Sorted by what you see.

{{APPX_C}}

## Appendix D. Glossary {#appx-d}

| Word | Meaning |
|---|---|
| Code Dictionary | The SQL statements, shared-object fields, § tags, functions and calls of the three apps (Viewer, Modeller, ERP), stored as tables in one SQLite file that `cf dict` builds from your folder. It is a pure function of the tree: never edited, only rebuilt |
| Saved question | A named `Query` on the dictionary, asked as `cf q @name <arguments>`. `cf q @` lists them. Your own go in a file of yours |
| Query | The read-only way of asking a SQLite file a question: a table, a where-clause, a list. The same shape as iDempiere's `Query` |
| Witness | A script that proves one claim and prints one verdict line: PASS, FAIL or INCONCLUSIVE. It must be able to say that nothing was judged. You read its log, not its exit code |
| Contract | The list of files allowed to write each table, kept in `<app>/questions.json`. A new writer that is not on the list fails the contract check |
| Shared object | The one object (`APP` or `A`) that the files of a page hang their fields on. `cf q @field-writers <field>` says who sets one |
| § line | A log line that starts with `§` and carries named values. A witness reads these lines; a person finds who prints one with `cf q @who-prints` |
| Worktree | Your own working copy of the checkout, made with `git worktree add`, that git can undo. Every exercise that changes a file is done in one |
| Impact | The list of what to re-check if you change one function: what it writes, who reads that, who calls it, which witnesses prove those files |
