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
| Revision | **2026-12-24 (a)** |
| Status | Issued. Every answer in it was produced by running the command on the code below; the exercises that change files were applied in a scratch worktree and undone |
| Prepared and issued by | Redhuan D. Oon |
| Measured on | bim-ootb commit `d8c971224` (2027-01-01) |
| The latest copy | Page: [red1oon.github.io/BIMCompiler/JASADCourse](https://red1oon.github.io/BIMCompiler/JASADCourse/) · PDF: [JASADCourse.pdf](https://red1oon.github.io/BIMCompiler/JASADCourse.pdf) |

</div>

<div class="uat-revhist" markdown="1">

**Revision history**

| Revision | What changed |
|---|---|
| 2026-12-20 (a) | First issue: three units, 19 exercises |
| 2026-12-24 (a) | Two exercises added: 1.10 (ask the business dictionary) and 3.7 (what did my change break?); the films of the course, with "Watch first" on the exercises they show |

</div>

## Contents {#contents}

<div class="uat-toc" markdown="1">

- [About this course](#about)
- [The films of this course](#films)
- [How to read this book](#how-to-read)
- [Progress sheet](#progress)
- [Unit 1. Read: ask the code what it does](#u1)
    - [Exercise 1.1 — Who writes a table?](#ex-1-1)
    - [Exercise 1.2 — Who reads a table, and where the apps meet](#ex-1-2)
    - [Exercise 1.3 — A file you have never opened](#ex-1-3)
    - [Exercise 1.4 — The steps of a function, and what the tool cannot see](#ex-1-4)
    - [Exercise 1.5 — Follow the calls, and see how a file loads](#ex-1-5)
    - [Exercise 1.6 — The shared object, and the § lines](#ex-1-6)
    - [Exercise 1.7 — Write the question yourself](#ex-1-7)
    - [Exercise 1.8 — The daily drill](#ex-1-8)
    - [Exercise 1.9 — Read it in the editor](#ex-1-9)
    - [Exercise 1.10 — Ask the business dictionary](#ex-1-10)
    - [Unit 1 summary](#u1-summary)
- [Unit 2. Trust a change: what must I re-check?](#u2)
    - [Exercise 2.1 — What must I re-check if I change this function?](#ex-2-1)
    - [Exercise 2.2 — Which witness proves the file?](#ex-2-2)
    - [Exercise 2.3 — A function that nothing is proven to call](#ex-2-3)
    - [Exercise 2.4 — Turn it round: what does a witness prove?](#ex-2-4)
    - [Unit 2 summary](#u2-summary)
- [Unit 3. Change the code and put it back](#u3)
    - [Exercise 3.1 — A § line of your own, found again](#ex-3-1)
    - [Exercise 3.2 — The writers contract goes red, then green](#ex-3-2)
    - [Exercise 3.3 — Core purity: the clock is not the core's to read](#ex-3-3)
    - [Exercise 3.4 — A witness from the stub](#ex-3-4)
    - [Exercise 3.5 — The pre-ship checks on a real edit](#ex-3-5)
    - [Exercise 3.6 — The impact of your own edit](#ex-3-6)
    - [Exercise 3.7 — What did my change break?](#ex-3-7)
    - [Unit 3 summary](#u3-summary)
- [Appendix A. Answer key](#appx-a)
- [Appendix B. Command reference](#appx-b)
- [Appendix C. Troubleshooting](#appx-c)
- [Appendix D. Glossary](#appx-d)

</div>

## About this course {#about}

**Who it is for.** A developer who knows tables, queries and business logic (iDempiere, SQL, COBOL-style records) and is new to this JavaScript code base. No AI assistant is needed: the course uses only the repository's own terminal command and, in one exercise, VS Code.

**What you need before you start.** The code on your machine and the dev tools set up, as the [Developer Guide](DeveloperGuide.md) section 3 says (a download is enough; `node scripts/setup.js` checks it). Exercises in units 1 and 2 only read. Unit 3 writes, so it needs a git copy: a clone made with `GIT_LFS_SKIP_SMUDGE=1 git clone https://github.com/red1oon/bim-ootb.git`, and your own worktree of it.

**How long.** About 4.3 hours of hands-on work in all: unit 1 2 hours, unit 2 46 minutes, unit 3 1.5 hours.

**The learning path.** Take the units in order. Each unit starts where the one before stops.

| Unit | You start able to | You finish able to | Time | Then go to |
|---|---|---|---|---|
| 1. Read: ask the code what it does | type a command in a terminal | ask the dictionary the five questions of the daily drill | 2 hours | Unit 2 |
| 2. Trust a change: what must I re-check? | ask what one function touches | say what to re-check before you change a function | 46 minutes | Unit 3 |
| 3. Change the code and put it back | say what to re-check before a change | make a small change, check it with the tool, and put it back | 1.5 hours | Start something new (it comes when the tool that writes first skeletons lands) |

**The method.** For every exercise, answer from memory first and only then check. Read the step, say what you expect, then type it. Repeat the daily drill (exercise 1.8) on a new file every day. A unit is finished when its row on the progress sheet is ticked **without** opening the answer key in Appendix A.

<div class="uat-keep uat-keep-small" markdown="1">

## The films of this course {#films}

Short films show the same tools at work, one topic each. Where a film shows what an exercise asks, the exercise says **Watch first**. The course does not need them: every step is in this book. All the tutorials that are out are in one playlist: [JASAD](https://www.youtube.com/playlist?list=PLBhFUndvc2q4).

| Film | Title | What it shows | Length | Used in |
|---|---|---|---|---|
| Tutorial 01 | [Install and open](https://www.youtube.com/watch?v=8E6TDQD5vs0&list=PLBhFUndvc2q4) | Get the add-on, open the folder, build the dictionary | 1:27 | unit 1 |
| Tutorial 02 | [Hover and jump on a field](https://www.youtube.com/watch?v=AGCcsFFSlnw&list=PLBhFUndvc2q4) | Where a field of the shared object is set, and who else uses it | 1:04 | exercise [1.6](#ex-1-6); exercise [1.9](#ex-1-9) |
| Tutorial 03 | [Ask the code](https://www.youtube.com/watch?v=RqqDMROh8Zo&list=PLBhFUndvc2q4) | Which functions write a table: a saved question, and your own Query | 1:13 | exercise [1.1](#ex-1-1); exercise [1.7](#ex-1-7); Case study 01, part 1: who depends on it |
| Tutorial 04 | [The outline of one function](https://www.youtube.com/watch?v=X96gSNduMVM&list=PLBhFUndvc2q4) | What a function does, step by step | 1:03 | exercise [1.4](#ex-1-4) |
| Tutorial 05 | [Who calls it, and what it calls](https://www.youtube.com/watch?v=4a6aCRMtxWE&list=PLBhFUndvc2q4) | Callers, calls, and the honest empty answer | 1:12 | exercise [1.4](#ex-1-4); exercise [1.5](#ex-1-5); Case study 01, part 1: who depends on it |
| Tutorial 06 | [The touch panel: the building picture](https://www.youtube.com/watch?v=iJKCNmMsOuM&list=PLBhFUndvc2q4) | What a function would touch, drawn on a building | 1:24 |  |
| Tutorial 07 | [The touch panel: the ERP picture](https://www.youtube.com/watch?v=i50-5o0h2Ls&list=PLBhFUndvc2q4) | What a function would touch, drawn on the trade cycle | 1:16 |  |
| Tutorial 08 | [The writers contract: the safety net](https://www.youtube.com/watch?v=LFW6kDgjl44&list=PLBhFUndvc2q4) | How a second writer of a table is stopped | 1:23 | exercise [3.2](#ex-3-2); Case study 01, part 2: a check that refuses, and says why |
| Tutorial 09 | Ask the business dictionary | From a window, a table or a column you know to the line of code behind it | 2:53 | exercise [1.10](#ex-1-10) |
| Tutorial 10 | [What did my change break?](https://www.youtube.com/watch?v=eCv77iBdSxc&list=PLBhFUndvc2q4) | One column renamed, and every statement that still uses the old name | 2:18 | exercise [3.7](#ex-3-7); Case study 01, part 1: a wrong column name, caught |
| Tutorial 11 | [Keep the old, prove the new](https://youtu.be/BY282TXJHMw) | One hand-written save moved, and shown to save the same, inside VS Code | 2:25 | Case study 01: the Keep and Write steps |
| Tutorial 12 | [I don't know its name](https://youtu.be/taz7Ec2Jwas) | Finding a function by what the code says about it, inside VS Code | 1:43 |  |
| Tutorial 17 | [Where is MInvoice here?](https://youtu.be/nrWNi_xJ8rI) | From an iDempiere Java class or method to our line, with the Java beside it, inside VS Code | 1:32 |  |
| Tutorials 01 to 08 | The complete series in one film | The eight tutorials above, joined | 7:13 |  |
| Case study 01, part 1 | Change it | One save, moved from places to names | 3:13 | exercise [2.1](#ex-2-1) |
| Case study 01, part 2 | Prove it | The same save before and after, proved on the same rows | 3:38 |  |

</div>

## How to read this book {#how-to-read}

Every exercise is a table of single steps. The step is on the left, the picture of that step is on the right, and anything that is only a hint sits under the picture. This is one real step, so you see each convention once.

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>Step 2.</div><p>List your saved questions.</p><pre class="lab-type">cf q @</pre><p class="lab-see"><strong>You should see:</strong> A list of saved questions, each line starting with <code>@</code>, with what it answers and an example.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-1-s2.png" alt="Step 2 of exercise 1.1, boxed: @writers"><p class="lab-cap">Step 2</p><div class="lab-note"><b>Why.</b> This list is your crib sheet. It is always there, so you never have to memorise the names.</div></td></tr>
</tbody></table>

- **Text you type** is in the grey box with a blue bar. Type it exactly, then press Enter. Everywhere the book says `cf` it means `node devtools/code-facts/code-facts.js`, typed from the root folder of your checkout. To type it short, once per terminal: `alias cf='node devtools/code-facts/code-facts.js'`.
- **You should see** says what appears. A number marked "about" moves with the code: yours may differ by a little, and the method is still right. A line number is never an answer; the text to search for is.
- **The box on a picture.** The red box marks the words the step is about.
- **The pictures are real.** A terminal picture is a faithful drawing of the output this command really printed on the day of the measurement (the saved text is kept with the book); lines wider than the window are cut with "…". The editor pictures are of the real VS Code.
- **Side notes** are grey boxes under the picture, in four kinds: **Note** (a fact), **Tip** (a shortcut), **Why** (the reason), **If it goes wrong** (the fix). A step reads correctly with every note covered.
- **The tick box** before each step number is for you: tick it on paper when the step is done.

<div class="uat-sheet" markdown="1">

## Progress sheet {#progress}

Tick *Done* when you have finished the exercise, write the date, and tick the last box only if you did it without opening the answer key.

| Unit | Exercise | Time | Done ☐ | Date | Without the answer key ☐ |
|---|---|---|---|---|---|
| 1 | 1.1 Who writes a table? | 12 min | ☐ | | ☐ |
| 1 | 1.2 Who reads a table, and where the apps meet | 10 min | ☐ | | ☐ |
| 1 | 1.3 A file you have never opened | 12 min | ☐ | | ☐ |
| 1 | 1.4 The steps of a function, and what the tool cannot see | 14 min | ☐ | | ☐ |
| 1 | 1.5 Follow the calls, and see how a file loads | 12 min | ☐ | | ☐ |
| 1 | 1.6 The shared object, and the § lines | 12 min | ☐ | | ☐ |
| 1 | 1.7 Write the question yourself | 14 min | ☐ | | ☐ |
| 1 | 1.8 The daily drill | 10 min | ☐ | | ☐ |
| 1 | 1.9 Read it in the editor | 12 min | ☐ | | ☐ |
| 1 | 1.10 Ask the business dictionary | 14 min | ☐ | | ☐ |
| 2 | 2.1 What must I re-check if I change this function? | 14 min | ☐ | | ☐ |
| 2 | 2.2 Which witness proves the file? | 14 min | ☐ | | ☐ |
| 2 | 2.3 A function that nothing is proven to call | 10 min | ☐ | | ☐ |
| 2 | 2.4 Turn it round: what does a witness prove? | 8 min | ☐ | | ☐ |
| 3 | 3.1 A § line of your own, found again | 14 min | ☐ | | ☐ |
| 3 | 3.2 The writers contract goes red, then green | 14 min | ☐ | | ☐ |
| 3 | 3.3 Core purity: the clock is not the core's to read | 10 min | ☐ | | ☐ |
| 3 | 3.4 A witness from the stub | 14 min | ☐ | | ☐ |
| 3 | 3.5 The pre-ship checks on a real edit | 12 min | ☐ | | ☐ |
| 3 | 3.6 The impact of your own edit | 14 min | ☐ | | ☐ |
| 3 | 3.7 What did my change break? | 14 min | ☐ | | ☐ |

</div>

## Unit 1. Read: ask the code what it does {#u1}

<p class="lab-strip"><strong>Time</strong> 2 hours · <strong>You need</strong> the code on your machine, the dictionary built (<code>cf dict</code>)</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://www.youtube.com/watch?v=8E6TDQD5vs0&amp;list=PLBhFUndvc2q4">Tutorial 01, Install and open</a> (1:27)</p>

**After this unit you can:**

- List every place that writes or reads a table, starting from the table.
- Say what a file you have never opened reads and writes, before you open it.
- Say what the tool cannot see, and find the rest by hand.
- Find who sets a field of the shared object and who prints a § line.
- Write a `Query` of your own, and go from a window you know to the code behind it.

**Where this sits on the path.** The first unit. Nothing is written: you only ask and reason.

### Exercise 1.1 — Who writes a table? {#ex-1-1}

<p class="lab-strip"><strong>Time</strong> 12 min · <strong>You need</strong> the dictionary built (<code>cf dict</code>) · <strong>Outcome</strong> You can list every place that writes a table, and say which tables matter most.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://www.youtube.com/watch?v=RqqDMROh8Zo&amp;list=PLBhFUndvc2q4">Tutorial 03, Ask the code</a> (1:13)</p>

<p class="lab-why"><strong>Why this matters.</strong> Someone asks whether it is safe to change what the <code>tasks</code> table holds. In a file-by-file search you would open dozens of files. Here you start from the table, the way you would in iDempiere, and ask who writes it.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in the root folder of your checkout (the folder that holds <code>devtools</code> and <code>viewer</code>). If you are not, open a terminal there.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-1-s1.png" alt="Step 1 of exercise 1.1"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Tip.</b> In VS Code, Terminal &gt; New Terminal opens one in the right folder.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>List your saved questions.</p><pre class="lab-type">cf q @</pre><p class="lab-see"><strong>You should see:</strong> A list of saved questions, each line starting with <code>@</code>, with what it answers and an example.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-1-s2.png" alt="Step 2 of exercise 1.1, boxed: @writers"><p class="lab-cap">Step 2</p><div class="lab-note"><b>Why.</b> This list is your crib sheet. It is always there, so you never have to memorise the names.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Find the saved question that lists who changes a table.</p><p class="lab-see"><strong>You should see:</strong> The line <code>@writers</code>: every place that writes a table.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-1-s3.png" alt="Step 3 of exercise 1.1, boxed: every place that writes a table"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Ask which three tables the Viewer writes from the most places.</p><pre class="lab-type">cf q @most-written viewer --limit 3</pre><p class="lab-see"><strong>You should see:</strong> A table of three rows, <code>kernel_ops</code> first and <code>tasks</code> second, with the columns <code>Name</code>, <code>Apps</code>, <code>Writers</code> and <code>Readers</code>. The third row changes as the code grows: two tables share that place today.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-1-s4.png" alt="Step 4 of exercise 1.1, boxed: kernel_ops"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Read the <code>Writers</code> column of the first row.</p><p class="lab-see"><strong>You should see:</strong> The number of places that write <code>kernel_ops</code>, the highest of the three.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-1-s5.png" alt="Step 5 of exercise 1.1, boxed: Writers"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>List every place that writes the table <code>tasks</code>.</p><pre class="lab-type">cf q @writers tasks --limit 300</pre><p class="lab-see"><strong>You should see:</strong> A long table, one row per writing place, with <code>File</code>, <code>Line</code>, <code>FunctionName</code>, <code>Mode</code> and <code>Certainty</code>. The last line says about 37 rows.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-1-s6.png" alt="Step 6 of exercise 1.1, boxed: row(s)"><p class="lab-cap">Step 6</p><div class="lab-note"><b>Note.</b> The count moves as the code changes. Yours may differ by a little; the method is the answer.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Read the file and the function in the last data row.</p><p class="lab-see"><strong>You should see:</strong> The file <code>viewer/tm_gantt_edit.js</code> and the function <code>undoLastGanttEdit</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-1-s7.png" alt="Step 7 of exercise 1.1, boxed: undoLastGanttEdit"><p class="lab-cap">Step 7</p><div class="lab-note"><b>Tip.</b> Now open that file in your editor, find the function, and read the five lines around it. Say aloud what the UPDATE changes.</div></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You can name the table the Viewer writes from the most places, say about how many places write <code>tasks</code>, and name the last function in that list.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Which saved question lists every place that writes a table?<details class="lab-ans"><summary>Answer</summary><code>@writers &lt;table&gt;</code>, for example <code>cf q @writers tasks</code>.</details></li>
<li>What does the last line of a result say?<details class="lab-ans"><summary>Answer</summary>How many rows there are, and how many more are not shown (<code>--limit</code> shows more).</details></li>
</ol>
</div>

### Exercise 1.2 — Who reads a table, and where the apps meet {#ex-1-2}

<p class="lab-strip"><strong>Time</strong> 10 min · <strong>You need</strong> the dictionary built (<code>cf dict</code>) · <strong>Outcome</strong> You can list the readers of a table and the tables where the three apps meet.</p>

<p class="lab-why"><strong>Why this matters.</strong> Before you change what a table holds you need the other side too: who depends on it. And you need to know which tables two apps share, because a change there reaches both.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in the root folder of your checkout (the folder that holds <code>devtools</code> and <code>viewer</code>). If you are not, open a terminal there.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-2-s1.png" alt="Step 1 of exercise 1.2"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Tip.</b> In VS Code, Terminal &gt; New Terminal opens one in the right folder.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>List every place that reads the table <code>c_project</code>.</p><pre class="lab-type">cf q @readers c_project --limit 300</pre><p class="lab-see"><strong>You should see:</strong> A table like the last one, without the <code>Mode</code> column. The last line says about 38 rows.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-2-s2.png" alt="Step 2 of exercise 1.2, boxed: row(s)"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>List the tables that more than one app touches: the places where the apps meet.</p><pre class="lab-type">cf q @shared --limit 300</pre><p class="lab-see"><strong>You should see:</strong> A table with <code>Name</code>, <code>Apps</code>, <code>Readers</code> and <code>Writers</code>. The last line says about 110 rows.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-2-s3.png" alt="Step 3 of exercise 1.2, boxed: Apps"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Read the first row: the shared table written from the most places.</p><p class="lab-see"><strong>You should see:</strong> <code>kernel_ops</code>, used by the ERP, the Modeller and the Viewer.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-2-s4.png" alt="Step 4 of exercise 1.2, boxed: kernel_ops"><p class="lab-cap">Step 4</p><div class="lab-note"><b>Why.</b> A table that two apps write is a contract between them. Change it with care.</div></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You know that <code>c_project</code> is read from many places, and you can name the shared table with the most writers.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Which saved question lists the tables more than one app touches?<details class="lab-ans"><summary>Answer</summary><code>@shared</code>.</details></li>
<li>Why does a shared table need more care than a table one app owns?<details class="lab-ans"><summary>Answer</summary>A change reaches every app that touches it, not only the one you are reading.</details></li>
</ol>
</div>

### Exercise 1.3 — A file you have never opened {#ex-1-3}

<p class="lab-strip"><strong>Time</strong> 12 min · <strong>You need</strong> the dictionary built (<code>cf dict</code>) · <strong>Outcome</strong> You can say what a function reads and writes before you open its file.</p>

<p class="lab-why"><strong>Why this matters.</strong> You are handed a file you have never seen and asked what it does. Reading it top to bottom costs half an hour. The dictionary tells you what each function touches in a few seconds, so that you read with a question in mind.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in the root folder of your checkout (the folder that holds <code>devtools</code> and <code>viewer</code>). If you are not, open a terminal there.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-3-s1.png" alt="Step 1 of exercise 1.3"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Tip.</b> In VS Code, Terminal &gt; New Terminal opens one in the right folder.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>List the named functions in <code>viewer/vo_approve.js</code>.</p><pre class="lab-type">cf q @functions-of viewer/vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> Two rows: <code>_scalar</code> and <code>approveVariationOrder</code>, each with its line.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-3-s2.png" alt="Step 2 of exercise 1.3, boxed: approveVariationOrder"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Ask what <code>approveVariationOrder</code> touches.</p><pre class="lab-type">cf q @touches viewer/vo_approve.js approveVariationOrder</pre><p class="lab-see"><strong>You should see:</strong> Four rows: the tables <code>c_order</code> and <code>c_project</code>, each read (<code>R</code>) and written (<code>W</code>).</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-3-s3.png" alt="Step 3 of exercise 1.3, boxed: c_order"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Say in one sentence what the function does to those two tables, before you open the file.</p><p class="lab-see"><strong>You should see:</strong> Your sentence names both tables: the order is changed, and so is the project.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-3-s4.png" alt="Step 4 of exercise 1.3, boxed: c_project"><p class="lab-cap">Step 4</p><div class="lab-note"><b>Tip.</b> Then open the file and read the function. Were you right?</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Ask what kind of function it is.</p><pre class="lab-type">cf q @kinds viewer/vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> One row: <code>approveVariationOrder</code>, kind <code>writes data</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-3-s5.png" alt="Step 5 of exercise 1.3, boxed: writes data"><p class="lab-cap">Step 5</p><div class="lab-note"><b>Note.</b> The kinds are: writes data, reads data, sets shared state, reads shared state, calls other modules, prints only.</div></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You can say that <code>approveVariationOrder</code> reads and writes <code>c_order</code> and <code>c_project</code>, and that it is a function that writes data.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Which saved question tells you what one function reads and writes?<details class="lab-ans"><summary>Answer</summary><code>@touches &lt;file&gt; &lt;function&gt;</code>.</details></li>
<li>Which saved question tells you, in one word, what kind a function is?<details class="lab-ans"><summary>Answer</summary><code>@kinds &lt;file&gt;</code>.</details></li>
</ol>
</div>

### Exercise 1.4 — The steps of a function, and what the tool cannot see {#ex-1-4}

<p class="lab-strip"><strong>Time</strong> 14 min · <strong>You need</strong> the dictionary built (<code>cf dict</code>) · <strong>Outcome</strong> You can read a function as rows of steps, and you know the one limit of the callers list.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://www.youtube.com/watch?v=X96gSNduMVM&amp;list=PLBhFUndvc2q4">Tutorial 04, The outline of one function</a> (1:03) · <a href="https://www.youtube.com/watch?v=4a6aCRMtxWE&amp;list=PLBhFUndvc2q4">Tutorial 05, Who calls it, and what it calls</a> (1:12)</p>

<p class="lab-why"><strong>Why this matters.</strong> You need to know whether a write always happens or only when something is true. And you need to know where the tool stops, so that you never read &quot;no row&quot; as &quot;nobody&quot;.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in the root folder of your checkout (the folder that holds <code>devtools</code> and <code>viewer</code>). If you are not, open a terminal there.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-4-s1.png" alt="Step 1 of exercise 1.4"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Tip.</b> In VS Code, Terminal &gt; New Terminal opens one in the right folder.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Ask for the steps of <code>approveVariationOrder</code>, in order.</p><pre class="lab-type">cf q @outline viewer/vo_approve.js approveVariationOrder</pre><p class="lab-see"><strong>You should see:</strong> One row per step. A dot in front of a step means it sits inside the step above it.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-4-s2.png" alt="Step 2 of exercise 1.4, boxed: Step"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Find the first <code>UPDATE</code>: the one on <code>C_Order</code>.</p><p class="lab-see"><strong>You should see:</strong> It has no dot in front: it runs whenever the checks above it pass.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-4-s3.png" alt="Step 3 of exercise 1.4, boxed: UPDATE C_Order"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Find the second <code>UPDATE</code>: the one on <code>C_Project</code>.</p><p class="lab-see"><strong>You should see:</strong> It has a dot in front: it sits inside the <code>if</code> on the row above it.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-4-s4.png" alt="Step 4 of exercise 1.4, boxed: UPDATE C_Project"><p class="lab-cap">Step 4</p><div class="lab-note"><b>Why.</b> This is the answer to &quot;does the write always happen&quot;: the project is only updated when that <code>if</code> holds.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Ask who calls <code>approveVariationOrder</code>.</p><pre class="lab-type">cf q @callers approveVariationOrder</pre><p class="lab-see"><strong>You should see:</strong> No rows: the last line says <code>0 row(s)</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-4-s5.png" alt="Step 5 of exercise 1.4, boxed: 0 row(s)"><p class="lab-cap">Step 5</p><div class="lab-note"><b>Why.</b> No row means the text does not prove a caller. It does not mean nobody calls it: a function wired to a button, or passed as a value, has no row.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Search the text by hand for the name, as the tool's limit tells you.</p><pre class="lab-type">grep -rn approveVariationOrder viewer --include=*.js</pre><p class="lab-see"><strong>You should see:</strong> Lines that name the function, with the file and the line number. The definition is one of them.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-4-s6.png" alt="Step 6 of exercise 1.4, boxed: viewer/vo_approve.js"><p class="lab-cap">Step 6</p><div class="lab-note"><b>Tip.</b> In VS Code the same search is Ctrl+Shift+F.</div></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You can say which write inside <code>approveVariationOrder</code> is conditional, and why an empty callers list is not proof that nobody calls it.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>What does a dot in front of a step in <code>@outline</code> mean?<details class="lab-ans"><summary>Answer</summary>The step is inside the step above it (inside an <code>if</code>, a loop or a function).</details></li>
<li>The callers list is empty. Does that mean nobody calls the function?<details class="lab-ans"><summary>Answer</summary>No. It means the text does not prove a caller: a call through a button or a passed value has no row. Search the text by hand.</details></li>
</ol>
</div>

### Exercise 1.5 — Follow the calls, and see how a file loads {#ex-1-5}

<p class="lab-strip"><strong>Time</strong> 12 min · <strong>You need</strong> the dictionary built (<code>cf dict</code>) · <strong>Outcome</strong> You can list what a function calls and say when a file reaches the browser.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://www.youtube.com/watch?v=4a6aCRMtxWE&amp;list=PLBhFUndvc2q4">Tutorial 05, Who calls it, and what it calls</a> (1:12)</p>

<p class="lab-why"><strong>Why this matters.</strong> To change a function safely you follow what it calls. And a file that loads only on demand behaves differently from one that loads at start-up, so you ask how it reaches the user.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in the root folder of your checkout (the folder that holds <code>devtools</code> and <code>viewer</code>). If you are not, open a terminal there.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-5-s1.png" alt="Step 1 of exercise 1.5"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Tip.</b> In VS Code, Terminal &gt; New Terminal opens one in the right folder.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>List what <code>foldVariationOrder</code> calls.</p><pre class="lab-type">cf q @calls-of viewer/vo_fold.js foldVariationOrder --limit 100</pre><p class="lab-see"><strong>You should see:</strong> A table of calls, with <code>Callee</code>, <code>How</code>, <code>Certainty</code> and where each call lands. The last line says about 18 rows.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-5-s2.png" alt="Step 2 of exercise 1.5, boxed: Callee"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Find the function it calls most often.</p><p class="lab-see"><strong>You should see:</strong> <code>_scalar</code>: it fills many of the rows.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-5-s3.png" alt="Step 3 of exercise 1.5, boxed: _scalar"><p class="lab-cap">Step 3</p><div class="lab-note"><b>Note.</b> The <code>How</code> and <code>Certainty</code> columns say how the tool knows the call lands there. Only calls the text proves are listed.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Ask how <code>viewer/grid_overlay.js</code> reaches the browser.</p><pre class="lab-type">cf loaded viewer/grid_overlay.js</pre><p class="lab-see"><strong>You should see:</strong> One line ending <code>viewer → offline cache</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-5-s4.png" alt="Step 4 of exercise 1.5, boxed: offline cache"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Ask the same of <code>viewer/vo_approve.js</code>.</p><pre class="lab-type">cf loaded viewer/vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> One line ending <code>viewer → start-up</code>: a different answer.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-5-s5.png" alt="Step 5 of exercise 1.5, boxed: start-up"><p class="lab-cap">Step 5</p><div class="lab-note"><b>Why.</b> Start-up files are in every page load. Others load when needed, or from the offline cache.</div></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You can name the function <code>foldVariationOrder</code> calls most, and you know that two files can reach the browser in different ways.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Which saved question lists what one function calls?<details class="lab-ans"><summary>Answer</summary><code>@calls-of &lt;file&gt; &lt;function&gt;</code>.</details></li>
<li>Which verb tells you when a file reaches the browser?<details class="lab-ans"><summary>Answer</summary><code>cf loaded &lt;file&gt;</code>.</details></li>
</ol>
</div>

### Exercise 1.6 — The shared object, and the § lines {#ex-1-6}

<p class="lab-strip"><strong>Time</strong> 12 min · <strong>You need</strong> the dictionary built (<code>cf dict</code>) · <strong>Outcome</strong> You can find who sets a field of the shared object, and who prints a § tag.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://www.youtube.com/watch?v=AGCcsFFSlnw&amp;list=PLBhFUndvc2q4">Tutorial 02, Hover and jump on a field</a> (1:04)</p>

<p class="lab-why"><strong>Why this matters.</strong> The pages of this code share one object, and a log line that starts with <code>§</code> is what a witness reads. When a value looks wrong you need to know who sets it, and which line of code printed the § line you are looking at.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in the root folder of your checkout (the folder that holds <code>devtools</code> and <code>viewer</code>). If you are not, open a terminal there.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-6-s1.png" alt="Step 1 of exercise 1.6"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Tip.</b> In VS Code, Terminal &gt; New Terminal opens one in the right folder.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>List every place that sets the field <code>camera</code> of the shared object.</p><pre class="lab-type">cf q @field-writers camera --limit 300</pre><p class="lab-see"><strong>You should see:</strong> Three rows: <code>swapCamera</code>, <code>unlockView</code> and <code>setupScene</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-6-s2.png" alt="Step 2 of exercise 1.6, boxed: setupScene"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Ask which function prints the tag <code>§GRID_REPLAY</code>.</p><pre class="lab-type">cf q @who-prints §GRID_REPLAY</pre><p class="lab-see"><strong>You should see:</strong> One row: the file <code>viewer/grid_overlay.js</code>, the function <code>A.replayGridMove</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-6-s3.png" alt="Step 3 of exercise 1.6, boxed: A.replayGridMove"><p class="lab-cap">Step 3</p><div class="lab-note"><b>Tip.</b> No <code>§</code> key? Copy the character from this page.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Ask the same tag the other way round.</p><pre class="lab-type">cf tag §GRID_REPLAY</pre><p class="lab-see"><strong>You should see:</strong> A short report with a <code>printed by:</code> list of the files that print it.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-6-s4.png" alt="Step 4 of exercise 1.6, boxed: printed by"><p class="lab-cap">Step 4</p><div class="lab-note"><b>Note.</b> It also looks for the spec that defines the tag. &quot;No spec found&quot; is an answer too.</div></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You can say who sets <code>camera</code>, and which function prints <code>§GRID_REPLAY</code>.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Which saved question finds who prints a § line?<details class="lab-ans"><summary>Answer</summary><code>@who-prints &lt;§TAG&gt;</code>.</details></li>
<li>Which saved question finds who sets a field of the shared object?<details class="lab-ans"><summary>Answer</summary><code>@field-writers &lt;field&gt;</code>.</details></li>
</ol>
</div>

### Exercise 1.7 — Write the question yourself {#ex-1-7}

<p class="lab-strip"><strong>Time</strong> 14 min · <strong>You need</strong> the dictionary built (<code>cf dict</code>) and the Duplex building file (in your main checkout's <code>buildings</code> folder) · <strong>Outcome</strong> You can write a <code>Query</code> on the dictionary and on a building database, and predict before you run.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://www.youtube.com/watch?v=RqqDMROh8Zo&amp;list=PLBhFUndvc2q4">Tutorial 03, Ask the code</a> (1:13)</p>

<p class="lab-why"><strong>Why this matters.</strong> The saved questions are only named Queries. When none fits you write one, the same habit as iDempiere's <code>Query</code>: a table, a where-clause, a list. The same line works on a real building.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in the root folder of your checkout (the folder that holds <code>devtools</code> and <code>viewer</code>). If you are not, open a terminal there.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-7-s1.png" alt="Step 1 of exercise 1.7"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Tip.</b> In VS Code, Terminal &gt; New Terminal opens one in the right folder.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Ask how many named functions the dictionary holds.</p><pre class="lab-type">cf q 'new Query(&quot;CF_Function&quot;,&quot;1=1&quot;).setOrderBy(&quot;Name&quot;).list()' --limit 1</pre><p class="lab-see"><strong>You should see:</strong> One row and, on the last line, about 23841 rows: every named function.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-7-s2.png" alt="Step 2 of exercise 1.7, boxed: row(s)"><p class="lab-cap">Step 2</p><div class="lab-note"><b>Why.</b> A Query is a table, a where-clause and a list. Nothing else to learn.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Ask the same of a real building: how many <code>IfcWall</code> rows are in the Duplex?</p><pre class="lab-type">cf q 'new Query(&quot;elements_meta&quot;,&quot;ifc_class=?&quot;).setParameters(&quot;IfcWall&quot;).count()' --db &lt;main-checkout&gt;/buildings/Duplex_extracted.db</pre><p class="lab-see"><strong>You should see:</strong> One number: 1.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-7-s3.png" alt="Step 3 of exercise 1.7, boxed: 1"><p class="lab-cap">Step 3</p><div class="lab-note"><b>Tip.</b> Replace <code>&lt;main-checkout&gt;</code> with the folder of your main checkout. A worktree has no building files.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Guess how many <code>IfcDoor</code> rows the Duplex holds. Write your guess on paper.</p><p class="lab-see"><strong>You should see:</strong> A number on paper, before you run anything.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-7-s4.png" alt="Step 4 of exercise 1.7"><p class="lab-cap">Step 4</p><div class="lab-note"><b>Why.</b> Predicting before you ask is what turns a lookup into memory.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Run the same line with <code>IfcDoor</code> in place of <code>IfcWall</code>.</p><pre class="lab-type">cf q 'new Query(&quot;elements_meta&quot;,&quot;ifc_class=?&quot;).setParameters(&quot;IfcDoor&quot;).count()' --db &lt;main-checkout&gt;/buildings/Duplex_extracted.db</pre><p class="lab-see"><strong>You should see:</strong> One number: 14. Compare it with your guess.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-7-s5.png" alt="Step 5 of exercise 1.7, boxed: 14"><p class="lab-cap">Step 5</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You have asked the dictionary and a building the same way, and you have compared one guess with the real number.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>What are the three parts of a <code>Query</code>?<details class="lab-ans"><summary>Answer</summary>A table, a where-clause and what to do with the rows (<code>list()</code> or <code>count()</code>).</details></li>
<li>Why is <code>?</code> used in the where-clause?<details class="lab-ans"><summary>Answer</summary>The value is passed with <code>setParameters</code>, so it is never glued into the text.</details></li>
</ol>
</div>

### Exercise 1.8 — The daily drill {#ex-1-8}

<p class="lab-strip"><strong>Time</strong> 10 min · <strong>You need</strong> the dictionary built (<code>cf dict</code>) · <strong>Outcome</strong> You have done the five-question drill once, and you know what to repeat.</p>

<p class="lab-why"><strong>Why this matters.</strong> Reading skill fades unless you use it. Five minutes a day on a file you have never opened keeps the five questions in your hands. This exercise does it once, on an example file; you repeat it on a new file every day.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in the root folder of your checkout (the folder that holds <code>devtools</code> and <code>viewer</code>). If you are not, open a terminal there.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-8-s1.png" alt="Step 1 of exercise 1.8"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Tip.</b> In VS Code, Terminal &gt; New Terminal opens one in the right folder.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Ask for the functions of <code>viewer/vo_fold.js</code>.</p><pre class="lab-type">cf q @functions-of viewer/vo_fold.js</pre><p class="lab-see"><strong>You should see:</strong> A short list of function names, with their lines.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-8-s2.png" alt="Step 2 of exercise 1.8, boxed: foldVariationOrder"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Ask what <code>foldVariationOrder</code> touches.</p><pre class="lab-type">cf q @touches viewer/vo_fold.js foldVariationOrder</pre><p class="lab-see"><strong>You should see:</strong> Rows with the tables and the § tags that function touches.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-8-s3.png" alt="Step 3 of exercise 1.8, boxed: Mode"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Ask for its steps.</p><pre class="lab-type">cf q @outline viewer/vo_fold.js foldVariationOrder --limit 20</pre><p class="lab-see"><strong>You should see:</strong> The first 20 steps, in order.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-8-s4.png" alt="Step 4 of exercise 1.8, boxed: Step"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Ask who calls it.</p><pre class="lab-type">cf q @callers foldVariationOrder</pre><p class="lab-see"><strong>You should see:</strong> The rows that call it; the last line counts them.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-8-s5.png" alt="Step 5 of exercise 1.8, boxed: row(s)"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Say in one sentence what the function does.</p><p class="lab-see"><strong>You should see:</strong> A sentence of your own. There is no number to match.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-8-s6.png" alt="Step 6 of exercise 1.8"><p class="lab-cap">Step 6</p><div class="lab-note"><b>Tip.</b> One file a day. After two weeks the five questions are in your hands.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Open the file in your editor and check your sentence against it.</p><p class="lab-see"><strong>You should see:</strong> You were right, or you know what you missed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-8-s7.png" alt="Step 7 of exercise 1.8"><p class="lab-cap">Step 7</p><div class="lab-note"><b>Why.</b> Checking yourself is what makes the drill stick.</div></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You asked the five questions of a file in under five minutes, from memory.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Name the four saved questions of the drill, in order.<details class="lab-ans"><summary>Answer</summary><code>@functions-of</code>, <code>@touches</code>, <code>@outline</code>, <code>@callers</code>.</details></li>
<li>How do you know the drill has worked?<details class="lab-ans"><summary>Answer</summary>You type the four without opening this book.</details></li>
</ol>
</div>

### Exercise 1.9 — Read it in the editor {#ex-1-9}

<p class="lab-strip"><strong>Time</strong> 12 min · <strong>You need</strong> VS Code with the Code Facts add-on · <strong>Outcome</strong> You opened a file by name, found a function in it, and read what the dictionary says about a table in its SQL.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://www.youtube.com/watch?v=AGCcsFFSlnw&amp;list=PLBhFUndvc2q4">Tutorial 02, Hover and jump on a field</a> (1:04)</p>

<p class="lab-why"><strong>Why this matters.</strong> The terminal tells you where to look; the editor is where you read. With the Code Facts add-on, the editor answers the same questions when you rest the pointer on a table name.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>VS Code is open, on the root folder of your checkout, with the Code Facts add-on installed.</p><p class="lab-see"><strong>You should see:</strong> The Explorer lists the folders of your checkout, and the editor beside it shows a file.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-9-s1.png" alt="Step 1 of exercise 1.9"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Note.</b> The add-on is installed by <code>node scripts/setup.js --open</code> or <code>--install</code>; the Developer Guide section 3 says how.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Press Ctrl+P.</p><p class="lab-see"><strong>You should see:</strong> A box opens at the top of the window, waiting for a file name.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-9-s2.png" alt="Step 2 of exercise 1.9"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Type the start of the file name: <code>vo_approve</code>.</p><pre class="lab-type">vo_approve</pre><p class="lab-see"><strong>You should see:</strong> The list shows <code>vo_approve.js</code>, with the folder <code>viewer</code> beside it, at the top.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-9-s3.png" alt="Step 3 of exercise 1.9"><p class="lab-cap">Step 3</p><div class="lab-note"><b>Tip.</b> Any part of the name works. Ctrl+P is the fastest way to open a file you can name.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Press Enter.</p><p class="lab-see"><strong>You should see:</strong> The file opens in the editor.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-9-s4.png" alt="Step 4 of exercise 1.9"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Press Ctrl+F and type the function name: <code>approveVariationOrder</code>.</p><pre class="lab-type">approveVariationOrder</pre><p class="lab-see"><strong>You should see:</strong> The search box shows the name, and it counts the matches.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-9-s5.png" alt="Step 5 of exercise 1.9"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Press Escape.</p><p class="lab-see"><strong>You should see:</strong> The cursor stands on the match: the line <code>function approveVariationOrder(…)</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-9-s6.png" alt="Step 6 of exercise 1.9"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Rest the mouse pointer on <code>C_Order</code> in the line <code>var row = db.exec(…)</code>.</p><p class="lab-see"><strong>You should see:</strong> A box opens that names the table <code>c_order</code> and counts the places that write it and read it.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-9-s7.png" alt="Step 7 of exercise 1.9"><p class="lab-cap">Step 7</p><div class="lab-note"><b>Why.</b> It is the same dictionary as <code>cf q @writers c_order</code>, shown where you read.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Read the box.</p><p class="lab-see"><strong>You should see:</strong> It says how many places write the table and how many read it.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-9-s8.png" alt="Step 8 of exercise 1.9"><p class="lab-cap">Step 8</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You opened <code>viewer/vo_approve.js</code> from the keyboard and read the table hover for <code>C_Order</code>.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Which keys open a file by name?<details class="lab-ans"><summary>Answer</summary>Ctrl+P, the quick-open box.</details></li>
<li>Where does the hover on a table name come from?<details class="lab-ans"><summary>Answer</summary>The Code Dictionary, the same answer as <code>cf q @writers &lt;table&gt;</code>.</details></li>
</ol>
</div>

### Exercise 1.10 — Ask the business dictionary {#ex-1-10}

<p class="lab-strip"><strong>Time</strong> 14 min · <strong>You need</strong> the dictionary built (<code>cf dict</code>) · <strong>Outcome</strong> You can start from a window, a table or a column you know and end on the line of code behind it.</p>

<p class="lab-watch"><strong>Watch first:</strong> Tutorial 09, Ask the business dictionary (2:53)</p>

<p class="lab-why"><strong>Why this matters.</strong> You know the business: the window, the column, the list of a status. You do not know the file. The ERP's Application Dictionary knows both ends: ask it about a column and it answers with the dictionary's own record first, then every piece of code that runs on it, with the file and the line.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in the root folder of your checkout (the folder that holds <code>devtools</code> and <code>viewer</code>). If you are not, open a terminal there.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-10-s1.png" alt="Step 1 of exercise 1.10"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Tip.</b> In VS Code, Terminal &gt; New Terminal opens one in the right folder.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Ask what the dictionary knows about one column: the status of an invoice.</p><pre class="lab-type">cf ad C_Invoice.DocStatus</pre><p class="lab-see"><strong>You should see:</strong> About 31 rows. The first is the column's own record: <code>List · mandatory · default DR</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-10-s2.png" alt="Step 2 of exercise 1.10, boxed: C_Invoice.DocStatus"><p class="lab-cap">Step 2</p><div class="lab-note"><b>Why.</b> It is what you would read in Table and Column. The dictionary is asked at that moment; no copy of it is kept.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Read the rows that start with <code>field</code> and <code>value</code>.</p><p class="lab-see"><strong>You should see:</strong> One row for each entry of the list, for example <code>CO</code> and <code>Completed</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-10-s3.png" alt="Step 3 of exercise 1.10, boxed: value            CO"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Read the rows that say <code>shown on</code>.</p><p class="lab-see"><strong>You should see:</strong> The windows and tabs that carry this field, for example <code>Sales Rep Info &gt; Invoices</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-10-s4.png" alt="Step 4 of exercise 1.10, boxed: Sales Rep Info &gt; Invoices"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Find the rule <code>MInvoice.bpDefaults</code> among the rows that start with <code>on save</code>.</p><p class="lab-see"><strong>You should see:</strong> It ends with the file it is written in, <code>erp/ad_modelval.js</code>, and a line number.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-10-s5.png" alt="Step 5 of exercise 1.10, boxed: MInvoice.bpDefaults"><p class="lab-cap">Step 5</p><div class="lab-note"><b>Tip.</b> In the terminal of VS Code, hold Ctrl and click the file name: the editor opens on that line.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Leave the column off, to see the whole table.</p><pre class="lab-type">cf ad C_Invoice --limit 12</pre><p class="lab-see"><strong>You should see:</strong> One row for each column. <code>C_BPartner_ID</code> holds <code>-&gt; C_BPartner</code>: the table it points at.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-10-s6.png" alt="Step 6 of exercise 1.10, boxed: C_BPartner_ID"><p class="lab-cap">Step 6</p><div class="lab-note"><b>Note.</b> The column <code>OnChange</code> names the callout that runs when the field is changed.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Start from a window instead.</p><pre class="lab-type">cf q @code-of-window &quot;Purchase Order&quot;</pre><p class="lab-see"><strong>You should see:</strong> One row for each tab, with the table under it and how many rules run on save.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-10-s7.png" alt="Step 7 of exercise 1.10, boxed: C_OrderLine"><p class="lab-cap">Step 7</p><div class="lab-note"><b>Note.</b> <code>Reads</code> and <code>Writes</code> count statements that name the table. The ERP's own engine gets the table's name only at run time, so its saves are not in them.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Go the other way: from a file to the windows it serves.</p><pre class="lab-type">cf q @window-of erp/ad_modelval.js --limit 12</pre><p class="lab-see"><strong>You should see:</strong> The tables this file has rules on, and the windows and tabs that show them.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex1-10-s8.png" alt="Step 8 of exercise 1.10, boxed: Sales Order"><p class="lab-cap">Step 8</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You can say what <code>C_Invoice.DocStatus</code> is, name one rule that runs when an invoice is saved, and say in which file it is written.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>In the answer for one column, what does a row that starts with <code>on save</code> stand for?<details class="lab-ans"><summary>Answer</summary>One rule that runs when a record of that table is saved. The row ends with the file and the line where the rule is written.</details></li>
<li>In the answer for a whole table, what does an arrow such as <code>-&gt; C_BPartner</code> mean?<details class="lab-ans"><summary>Answer</summary>The column points at that table: it holds the key of one of its records.</details></li>
<li>Which question goes from the name of a window to the code behind it?<details class="lab-ans"><summary>Answer</summary><code>cf q @code-of-window &quot;&lt;window&gt;&quot;</code>. The way back, from a file to its windows, is <code>cf q @window-of &lt;file&gt;</code>.</details></li>
</ol>
</div>

### Unit 1 summary {#u1-summary}

**What you can now do.**

- You started from a table and listed its writers and readers.
- You said what a function touches before you opened its file.
- You found where the tool stops: an empty callers list is not proof.
- You found who sets a shared field and who prints a § tag.
- You wrote your own `Query`, on code and on a building.
- You went from a column and a window to the line of code behind them.

**Three mistakes people make.**

1. Reading "0 rows" as "nobody calls it". It means the text proves no caller.
2. Asking before the dictionary is built, or after the code changed. Run `cf dict` again.
3. Looking at a line number as the answer. The name to search for is the answer; the line moves.

## Unit 2. Trust a change: what must I re-check? {#u2}

<p class="lab-strip"><strong>Time</strong> 46 minutes · <strong>You need</strong> the dictionary built (<code>cf dict</code>), unit 1 finished</p>

**After this unit you can:**

- List what changing a function reaches: tables, readers, callers.
- Tell a witness that PROVES a file from one that only NAMES it.
- Spot a file that no witness proves.
- Say what a quiet function means, and what it does not mean.

**Where this sits on the path.** Still nothing is written. This unit is what you do before every change.

### Exercise 2.1 — What must I re-check if I change this function? {#ex-2-1}

<p class="lab-strip"><strong>Time</strong> 14 min · <strong>You need</strong> the dictionary built (<code>cf dict</code>) · <strong>Outcome</strong> You can list what a change reaches, and name two functions to re-check.</p>

<p class="lab-watch"><strong>Watch first:</strong> Case study 01, part 1, Change it (3:13)</p>

<p class="lab-why"><strong>Why this matters.</strong> You are about to change <code>syncTables</code>. A text search finds its callers, but not the functions that read the tables it writes: they never mention it. <code>cf impact</code> follows the tables, the shared fields and the calls, and lists the witnesses that prove the files on the way.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in the root folder of your checkout (the folder that holds <code>devtools</code> and <code>viewer</code>). If you are not, open a terminal there.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-1-s1.png" alt="Step 1 of exercise 2.1"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Tip.</b> In VS Code, Terminal &gt; New Terminal opens one in the right folder.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Ask what changing <code>syncTables</code> would reach.</p><pre class="lab-type">cf impact modeller/lod/lod_ui.js syncTables --limit 100</pre><p class="lab-see"><strong>You should see:</strong> A long table. The first rows are level 0 and level 1: the function and the two tables it writes.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-1-s2.png" alt="Step 2 of exercise 2.1, boxed: writes table"><p class="lab-cap">Step 2</p><div class="lab-note"><b>Note.</b> The <code>Level</code> column: 0 the function, 1 what it changes, 2 who else depends on it, 3 what proves it and how it reaches a user.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Read level 1: the tables it writes.</p><p class="lab-see"><strong>You should see:</strong> <code>element_parts</code> and <code>upgrade_changes</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-1-s3.png" alt="Step 3 of exercise 2.1, boxed: upgrade_changes"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Read level 2: who else reads those tables, and who calls the function.</p><p class="lab-see"><strong>You should see:</strong> Rows <code>reads that table</code> (other functions) and rows <code>called by</code> (its callers).</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-1-s4.png" alt="Step 4 of exercise 2.1, boxed: reads that table"><p class="lab-cap">Step 4</p><div class="lab-note"><b>Why.</b> Those are the functions that can break when <code>syncTables</code> changes what the tables hold.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Read the last line, the one that starts <code>§IMPACT</code>.</p><p class="lab-see"><strong>You should see:</strong> It counts the rows: <code>writes=6</code>, <code>readers=9</code>, <code>callers=4</code>, with the number of witnesses.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-1-s5.png" alt="Step 5 of exercise 2.1, boxed: §IMPACT"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Name two functions you must re-check, and say why each could break.</p><p class="lab-see"><strong>You should see:</strong> Any two rows of level 2, from the <code>Function</code> column. Your reasons are your own.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-1-s6.png" alt="Step 6 of exercise 2.1, boxed: called by"><p class="lab-cap">Step 6</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You can say that <code>syncTables</code> writes two tables, how many functions read them, and name two of them.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>What does level 2 of the impact list show?<details class="lab-ans"><summary>Answer</summary>The other functions that read what this one writes, and the functions that call it.</details></li>
<li>Why can a text search not give you the readers?<details class="lab-ans"><summary>Answer</summary>They never name the function. They meet it only in the table.</details></li>
</ol>
</div>

### Exercise 2.2 — Which witness proves the file? {#ex-2-2}

<p class="lab-strip"><strong>Time</strong> 14 min · <strong>You need</strong> the dictionary built (<code>cf dict</code>) · <strong>Outcome</strong> You can tell PROVES from NAMES, and you can spot a file that no witness proves.</p>

<p class="lab-why"><strong>Why this matters.</strong> Before you ship a change you want to run the witnesses that prove it. A witness that only mentions the file in its text is a weak guard; one whose header says it proves the file is a strong one. The tool tells the two apart.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in the root folder of your checkout (the folder that holds <code>devtools</code> and <code>viewer</code>). If you are not, open a terminal there.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-2-s1.png" alt="Step 1 of exercise 2.2"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Tip.</b> In VS Code, Terminal &gt; New Terminal opens one in the right folder.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Ask which witnesses prove <code>modeller/clipboard.js</code>.</p><pre class="lab-type">cf q @proofs-of modeller/clipboard.js</pre><p class="lab-see"><strong>You should see:</strong> Two rows: <code>witness_clipboard.js</code> with <code>PROVES</code>, and <code>witness_bay_ride.js</code> with <code>NAMES</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-2-s2.png" alt="Step 2 of exercise 2.2, boxed: PROVES"><p class="lab-cap">Step 2</p><div class="lab-note"><b>Note.</b> The <code>LastVerdict</code> column is read from your own machine's last run. &quot;no run recorded&quot; means you never ran it.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Read the second row.</p><p class="lab-see"><strong>You should see:</strong> <code>NAMES</code>: the witness mentions the file in its text. It does not claim to prove it.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-2-s3.png" alt="Step 3 of exercise 2.2, boxed: NAMES"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Ask the same of <code>viewer/grid_views.js</code>.</p><pre class="lab-type">cf q @proofs-of viewer/grid_views.js</pre><p class="lab-see"><strong>You should see:</strong> One row: <code>witness_2d_rosetta.js</code>, and <code>NAMES</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-2-s4.png" alt="Step 4 of exercise 2.2, boxed: NAMES"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Decide whether <code>viewer/grid_views.js</code> is proven.</p><p class="lab-see"><strong>You should see:</strong> No. Only a witness that names it is there: a gap you could close with a witness of its own.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-2-s5.png" alt="Step 5 of exercise 2.2, boxed: witness_2d_rosetta.js"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Ask the impact of <code>syncTables</code> again, and find the witnesses in level 3.</p><pre class="lab-type">cf impact modeller/lod/lod_ui.js syncTables --limit 100</pre><p class="lab-see"><strong>You should see:</strong> Level 3 rows <code>proved by</code>, the first one <code>witness_arc_editable.js</code>. Its <code>Certainty</code> column, to the right, reads <code>PROVES</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-2-s6.png" alt="Step 6 of exercise 2.2, boxed: witness_arc_editable.js"><p class="lab-cap">Step 6</p><div class="lab-note"><b>Tip.</b> Run the PROVES witnesses first. They are the ones that say they guard the file.</div></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You can say which witness proves <code>modeller/clipboard.js</code>, and that <code>viewer/grid_views.js</code> has none that proves it.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>What is the difference between PROVES and NAMES?<details class="lab-ans"><summary>Answer</summary>PROVES: the witness's own header says it proves that file. NAMES: its text only mentions the file.</details></li>
<li>A file has only NAMES rows. What does that tell you?<details class="lab-ans"><summary>Answer</summary>No witness claims to prove it: it is a gap you could close.</details></li>
</ol>
</div>

### Exercise 2.3 — A function that nothing is proven to call {#ex-2-3}

<p class="lab-strip"><strong>Time</strong> 10 min · <strong>You need</strong> the dictionary built (<code>cf dict</code>) · <strong>Outcome</strong> You can read the one-line answer for a quiet function, and you know why quiet is not the same as safe.</p>

<p class="lab-why"><strong>Why this matters.</strong> The tool sometimes says a function reaches nothing. That is an answer you must not over-trust, and this exercise shows exactly where it stops.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in the root folder of your checkout (the folder that holds <code>devtools</code> and <code>viewer</code>). If you are not, open a terminal there.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-3-s1.png" alt="Step 1 of exercise 2.3"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Tip.</b> In VS Code, Terminal &gt; New Terminal opens one in the right folder.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Ask the impact of <code>build</code> in <code>modeller/clipboard.js</code>.</p><pre class="lab-type">cf impact modeller/clipboard.js build</pre><p class="lab-see"><strong>You should see:</strong> A one-line answer: <code>build</code> writes no table, sets no field, and no call to it is proven.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-3-s2.png" alt="Step 2 of exercise 2.3, boxed: writes no table"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Read the rows under that line.</p><p class="lab-see"><strong>You should see:</strong> Rows <code>proved by</code>: only the witnesses of its own file are listed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-3-s3.png" alt="Step 3 of exercise 2.3, boxed: proved by"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Ask what the tool follows, and what it cannot.</p><pre class="lab-type">cf help impact</pre><p class="lab-see"><strong>You should see:</strong> A paragraph that ends: it follows what the text proves; a function passed as a value, an event handler, a table name built at run time have no row.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-3-s4.png" alt="Step 4 of exercise 2.3, boxed: passed as a value"><p class="lab-cap">Step 4</p><div class="lab-note"><b>Why.</b> Quiet in the dictionary is not safe. It only means the text proves nothing. Search by hand before you decide.</div></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You can say what the tool's one-line answer for a quiet function means, and what it does not mean.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>The tool says a function reaches nothing. Is it safe to change?<details class="lab-ans"><summary>Answer</summary>Not by that alone: a call through a passed value, an event handler or a run-time table name has no row.</details></li>
<li>Where is that limit printed?<details class="lab-ans"><summary>Answer</summary>In <code>cf help impact</code>.</details></li>
</ol>
</div>

### Exercise 2.4 — Turn it round: what does a witness prove? {#ex-2-4}

<p class="lab-strip"><strong>Time</strong> 8 min · <strong>You need</strong> the dictionary built (<code>cf dict</code>) · <strong>Outcome</strong> You can list the files one witness proves.</p>

<p class="lab-why"><strong>Why this matters.</strong> You changed a witness, or you want to know what it guards. The same table answers the other way round.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in the root folder of your checkout (the folder that holds <code>devtools</code> and <code>viewer</code>). If you are not, open a terminal there.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-4-s1.png" alt="Step 1 of exercise 2.4"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Tip.</b> In VS Code, Terminal &gt; New Terminal opens one in the right folder.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Ask which files the witness <code>scripts/tests/witness_code_impact.js</code> proves.</p><pre class="lab-type">cf q @proves scripts/tests/witness_code_impact.js</pre><p class="lab-see"><strong>You should see:</strong> Three rows, each <code>PROVES</code>, among them <code>devtools/code-facts/impact.js</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-4-s2.png" alt="Step 2 of exercise 2.4, boxed: impact.js"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Read the <code>Rules</code> column.</p><p class="lab-see"><strong>You should see:</strong> The words after the file name in the witness's own header: which parts of the file it proves.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex2-4-s3.png" alt="Step 3 of exercise 2.4, boxed: Rules"><p class="lab-cap">Step 3</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You can list the files a witness proves, and say what the <code>Rules</code> column holds.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Which saved question lists the files one witness proves?<details class="lab-ans"><summary>Answer</summary><code>@proves &lt;witness file&gt;</code>.</details></li>
<li>Which lists the witnesses of one file?<details class="lab-ans"><summary>Answer</summary><code>@proofs-of &lt;file&gt;</code>.</details></li>
</ol>
</div>

### Unit 2 summary {#u2-summary}

**What you can now do.**

- You listed the tables a function writes and who reads them.
- You told PROVES from NAMES.
- You found a file that no witness proves.
- You read a quiet function's one-line answer, with its limit.

**Three mistakes people make.**

1. Running only the witnesses that name the file. Run the PROVES ones first.
2. Trusting a quiet function. A passed value or an event handler has no row.
3. Forgetting that the verdict column is read from your own last run, not from the build.

## Unit 3. Change the code and put it back {#u3}

<p class="lab-strip"><strong>Time</strong> 1.5 hours · <strong>You need</strong> a git clone and your own worktree, the dictionary built (<code>cf dict</code>), units 1 and 2 finished</p>

**After this unit you can:**

- Add a § line and find it again with the tool.
- Make the writers contract fail on purpose and repair it.
- Plant a forbidden call and see core purity name it.
- Make a witness from the stub and see it refuse an empty population.
- Say what the pre-ship checks need, which witnesses your edit should run, and what a table change broke.

**Where this sits on the path.** The first unit that writes. Every exercise ends with the tree clean again.

### Exercise 3.1 — A § line of your own, found again {#ex-3-1}

<p class="lab-strip"><strong>Time</strong> 14 min · <strong>You need</strong> your own worktree and the dictionary (<code>cf dict</code>) · <strong>Outcome</strong> You added a § line, found it with the tool, and put the file back.</p>

<p class="lab-why"><strong>Why this matters.</strong> You add a log line to a function and you want to be sure the dictionary can find it, so that a witness could read it later.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in your own worktree (the folder you made with <code>git worktree add</code>), not in your main checkout.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-1-s1.png" alt="Step 1 of exercise 3.1"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Why.</b> Every exercise in this unit changes a file. Your worktree is the copy that git can put back.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-1-s2.png" alt="Step 2 of exercise 3.1"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Add one § line inside <code>approveVariationOrder</code>: type this command (or add the line by hand in your editor, inside the function).</p><pre class="lab-type">sed -i '/function approveVariationOrder(/a\    console.log(&quot;§MY_FIRST_TAG ok&quot;);' viewer/vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-1-s3.png" alt="Step 3 of exercise 3.1"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Look at what you changed.</p><pre class="lab-type">git diff</pre><p class="lab-see"><strong>You should see:</strong> A diff of one added line, <code>console.log(&quot;§MY_FIRST_TAG ok&quot;);</code>, in <code>viewer/vo_approve.js</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-1-s4.png" alt="Step 4 of exercise 3.1, boxed: §MY_FIRST_TAG"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Rebuild the viewer's part of the dictionary.</p><pre class="lab-type">cf dict --app viewer</pre><p class="lab-see"><strong>You should see:</strong> A few <code>§CODE_DICT</code> lines, the last one <code>§CODE_DICT_OUT file=…</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-1-s5.png" alt="Step 5 of exercise 3.1, boxed: §CODE_DICT_OUT"><p class="lab-cap">Step 5</p><div class="lab-note"><b>Why.</b> The dictionary is built from the tree. It is never edited, so you rebuild it after you change code.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Ask who prints your tag.</p><pre class="lab-type">cf q @who-prints §MY_FIRST_TAG</pre><p class="lab-see"><strong>You should see:</strong> One row: <code>viewer/vo_approve.js</code>, function <code>approveVariationOrder</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-1-s6.png" alt="Step 6 of exercise 3.1, boxed: approveVariationOrder"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Put the file back.</p><pre class="lab-type">git checkout -- viewer/vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-1-s7.png" alt="Step 7 of exercise 3.1"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean again.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-1-s8.png" alt="Step 8 of exercise 3.1"><p class="lab-cap">Step 8</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> The dictionary named your function as the one that prints <code>§MY_FIRST_TAG</code>, and <code>git status --short</code> prints nothing.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Why do you run <code>cf dict</code> after you change a file?<details class="lab-ans"><summary>Answer</summary>The dictionary is a pure function of the tree. It does not know about your edit until you rebuild it.</details></li>
<li>What undoes a change to a tracked file?<details class="lab-ans"><summary>Answer</summary><code>git checkout -- &lt;file&gt;</code>.</details></li>
</ol>
<p><strong>Put it back.</strong> Your tree must be clean again: <code>git checkout -- viewer/vo_approve.js</code>. Then <code>git status --short</code> prints nothing.</p>
</div>

### Exercise 3.2 — The writers contract goes red, then green {#ex-3-2}

<p class="lab-strip"><strong>Time</strong> 14 min · <strong>You need</strong> your own worktree and the dictionary (<code>cf dict</code>) · <strong>Outcome</strong> You saw the contract name an undeclared writer, and saw it pass again after the undo.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://www.youtube.com/watch?v=LFW6kDgjl44&amp;list=PLBhFUndvc2q4">Tutorial 08, The writers contract: the safety net</a> (1:23)</p>

<p class="lab-why"><strong>Why this matters.</strong> Only the files named on a table's line may write that table. You add a writer that is not named and watch the check refuse it; then you take it away.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in your own worktree (the folder you made with <code>git worktree add</code>), not in your main checkout.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-2-s1.png" alt="Step 1 of exercise 3.2"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Why.</b> Every exercise in this unit changes a file. Your worktree is the copy that git can put back.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-2-s2.png" alt="Step 2 of exercise 3.2"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Make a new file that writes the table <code>c_invoice</code>, which only <code>viewer/proj_claim.js</code> may write.</p><pre class="lab-type">printf 'function scratch(db) { db.run(&quot;UPDATE c_invoice SET DocStatus = 1&quot;); }\n' &gt; viewer/scratch_writer.js</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-2-s3.png" alt="Step 3 of exercise 3.2"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Add the file to git, so the check can see it.</p><pre class="lab-type">git add viewer/scratch_writer.js</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-2-s4.png" alt="Step 4 of exercise 3.2"><p class="lab-cap">Step 4</p><div class="lab-note"><b>Why.</b> The check reads the files git tracks.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Run the writers contract.</p><pre class="lab-type">cf contract --app viewer</pre><p class="lab-see"><strong>You should see:</strong> A line <code>UNDECLARED writer: viewer/scratch_writer.js writes c_invoice</code>, and a FAIL.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-2-s5.png" alt="Step 5 of exercise 3.2, boxed: UNDECLARED writer"><p class="lab-cap">Step 5</p><div class="lab-note"><b>Note.</b> The same exit code, 1, tells a script it failed. Read the line, not only the code.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Read the check that failed.</p><p class="lab-see"><strong>You should see:</strong> The line <code>FAIL T1 every writer is declared</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-2-s6.png" alt="Step 6 of exercise 3.2, boxed: FAIL T1 every writer is declared"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Remove the file from git and from the disk.</p><pre class="lab-type">git rm -f viewer/scratch_writer.js</pre><p class="lab-see"><strong>You should see:</strong> One line: <code>rm 'viewer/scratch_writer.js'</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-2-s7.png" alt="Step 7 of exercise 3.2"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Run the contract again.</p><pre class="lab-type">cf contract --app viewer</pre><p class="lab-see"><strong>You should see:</strong> Every check passes: <code>PASS T1 every writer is declared</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-2-s8.png" alt="Step 8 of exercise 3.2, boxed: PASS T1 every writer is declared"><p class="lab-cap">Step 8</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>9.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean again.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-2-s9.png" alt="Step 9 of exercise 3.2"><p class="lab-cap">Step 9</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> The contract failed with your file named, and passed again after you took the file away.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>What must you do if a new writer of a table is really needed?<details class="lab-ans"><summary>Answer</summary>Add its file to that table's <code>owners</code> in <code>&lt;app&gt;/questions.json</code>, and say in the pull request why.</details></li>
<li>Why did you <code>git add</code> the file?<details class="lab-ans"><summary>Answer</summary>Because the contract check only sees files that git tracks.</details></li>
</ol>
<p><strong>Put it back.</strong> Your tree must be clean again: <code>git rm -f viewer/scratch_writer.js</code>. Then <code>git status --short</code> prints nothing.</p>
</div>

### Exercise 3.3 — Core purity: the clock is not the core's to read {#ex-3-3}

<p class="lab-strip"><strong>Time</strong> 10 min · <strong>You need</strong> your own worktree and the dictionary (<code>cf dict</code>) · <strong>Outcome</strong> You planted a forbidden call, saw it named, and removed it.</p>

<p class="lab-why"><strong>Why this matters.</strong> Core ERP code must not read the clock itself; it asks the installed edge. A single <code>Date.now()</code> breaks that, and a witness finds it.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in your own worktree (the folder you made with <code>git worktree add</code>), not in your main checkout.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-3-s1.png" alt="Step 1 of exercise 3.3"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Why.</b> Every exercise in this unit changes a file. Your worktree is the copy that git can put back.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-3-s2.png" alt="Step 2 of exercise 3.3"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Put a <code>Date.now()</code> into a core ERP file.</p><pre class="lab-type">sed -i '/InvoiceGenerate.prototype.doIt = function/a\    var stamp = Date.now();' erp/processes/InvoiceGenerate.js</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-3-s3.png" alt="Step 3 of exercise 3.3"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Run the core-purity check.</p><pre class="lab-type">cf pure</pre><p class="lab-see"><strong>You should see:</strong> A <code>§CORE_PURE_HIT</code> line naming the file and <code>call=Date.now()</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-3-s4.png" alt="Step 4 of exercise 3.3, boxed: §CORE_PURE_HIT"><p class="lab-cap">Step 4</p><div class="lab-note"><b>Note.</b> The long list of <code>§CORE_PURE_INFO</code> lines is only information. The HIT line is the finding.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Read the last line.</p><p class="lab-see"><strong>You should see:</strong> It ends <code>verdict=FAIL</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-3-s5.png" alt="Step 5 of exercise 3.3, boxed: FAIL"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Put the file back.</p><pre class="lab-type">git checkout -- erp/processes/InvoiceGenerate.js</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-3-s6.png" alt="Step 6 of exercise 3.3"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Run the check again.</p><pre class="lab-type">cf pure</pre><p class="lab-see"><strong>You should see:</strong> The last line ends <code>verdict=PASS</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-3-s7.png" alt="Step 7 of exercise 3.3, boxed: PASS"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean again.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-3-s8.png" alt="Step 8 of exercise 3.3"><p class="lab-cap">Step 8</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> The check named your <code>Date.now()</code> and then passed, and the tree is clean.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Why is <code>Date.now()</code> forbidden in a core file?<details class="lab-ans"><summary>Answer</summary>Core code must be a pure function of its inputs; the clock belongs to the installed edge.</details></li>
<li>Which line of the output is the finding?<details class="lab-ans"><summary>Answer</summary>The <code>§CORE_PURE_HIT</code> line. The <code>INFO</code> lines are only counts.</details></li>
</ol>
<p><strong>Put it back.</strong> Your tree must be clean again: <code>git checkout -- erp/processes/InvoiceGenerate.js</code>. Then <code>git status --short</code> prints nothing.</p>
</div>

### Exercise 3.4 — A witness from the stub {#ex-3-4}

<p class="lab-strip"><strong>Time</strong> 14 min · <strong>You need</strong> your own worktree and the dictionary (<code>cf dict</code>) · <strong>Outcome</strong> You made a witness skeleton, saw it refuse an empty population, and saw it pass with one row.</p>

<p class="lab-why"><strong>Why this matters.</strong> A new file should come with a witness. The editor makes a skeleton that fails on purpose until you fill it. You make one, watch it fail, fill one thing, and watch it pass.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in your own worktree (the folder you made with <code>git worktree add</code>), not in your main checkout.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-4-s1.png" alt="Step 1 of exercise 3.4"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Why.</b> Every exercise in this unit changes a file. Your worktree is the copy that git can put back.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-4-s2.png" alt="Step 2 of exercise 3.4"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Make the skeleton witness for <code>viewer/vo_approve.js</code> (in VS Code: the command Code Facts: New witness for this file; this line is the same code).</p><pre class="lab-type">node -e &quot;const S=require('./devtools/vscode/code-facts/lib/witness_stub.js'),fs=require('fs');const r=S.make(process.cwd(),'viewer/vo_approve.js',null);fs.writeFileSync(r.path,r.text);console.log(r.path)&quot;</pre><p class="lab-see"><strong>You should see:</strong> It prints the new file's name: <code>viewer/tests/witness_vo_approve.js</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-4-s3.png" alt="Step 3 of exercise 3.4, boxed: witness_vo_approve.js"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Run the skeleton.</p><pre class="lab-type">node viewer/tests/witness_vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> A <code>FAIL population-nonempty</code> line: the witness judged no rows, so it refuses to pass.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-4-s4.png" alt="Step 4 of exercise 3.4, boxed: FAIL population-nonempty"><p class="lab-cap">Step 4</p><div class="lab-note"><b>Why.</b> A witness that judged nothing must never say PASS. An empty population is a failure.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Fill in one thing: give the witness one row to judge (or edit <code>loadRows</code> in your editor).</p><pre class="lab-type">sed -i 's/return \[\];/return [{ id: 1 }];/' viewer/tests/witness_vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-4-s5.png" alt="Step 5 of exercise 3.4"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Run it again.</p><pre class="lab-type">node viewer/tests/witness_vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> Lines <code>PASS population-nonempty (1 rows)</code> and a last line with <code>fail=0</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-4-s6.png" alt="Step 6 of exercise 3.4, boxed: PASS population-nonempty"><p class="lab-cap">Step 6</p><div class="lab-note"><b>Note.</b> One invented row is only a stand-in. A real witness reads its rows from the code or the data, and brings a red control that must fail.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Delete the witness file.</p><pre class="lab-type">rm viewer/tests/witness_vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-4-s7.png" alt="Step 7 of exercise 3.4"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean again.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-4-s8.png" alt="Step 8 of exercise 3.4"><p class="lab-cap">Step 8</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You saw the witness fail on an empty population and pass with a row, and the file is gone.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Why does the skeleton fail when you first run it?<details class="lab-ans"><summary>Answer</summary>Its population is empty, and a witness that judged nothing must not pass.</details></li>
<li>Is one invented row a real witness?<details class="lab-ans"><summary>Answer</summary>No. A real witness takes its rows from the code or the data, and has a red control that must fail.</details></li>
</ol>
<p><strong>Put it back.</strong> Your tree must be clean again: <code>rm viewer/tests/witness_vo_approve.js</code>. Then <code>git status --short</code> prints nothing.</p>
</div>

### Exercise 3.5 — The pre-ship checks on a real edit {#ex-3-5}

<p class="lab-strip"><strong>Time</strong> 12 min · <strong>You need</strong> your own worktree and the dictionary (<code>cf dict</code>) · <strong>Outcome</strong> You saw what the check and the bump say about a tiny edit, and put it back.</p>

<p class="lab-why"><strong>Why this matters.</strong> Even a one-word change in a comment changes a file the browser caches. The pre-ship check tells you what shipping it would need, before you try.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in your own worktree (the folder you made with <code>git worktree add</code>), not in your main checkout.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-5-s1.png" alt="Step 1 of exercise 3.5"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Why.</b> Every exercise in this unit changes a file. Your worktree is the copy that git can put back.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-5-s2.png" alt="Step 2 of exercise 3.5"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Change one word in the comment at the top of a file the browser loads.</p><pre class="lab-type">sed -i '2s/Frictionless BIM/Frictionless BIM!/' viewer/vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-5-s3.png" alt="Step 3 of exercise 3.5"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Look at what you changed.</p><pre class="lab-type">git diff</pre><p class="lab-see"><strong>You should see:</strong> A diff of one line in <code>viewer/vo_approve.js</code>: a <code>-</code> line and a <code>+</code> line that differ by one character.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-5-s4.png" alt="Step 4 of exercise 3.5, boxed: Frictionless BIM!"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Run the pre-ship checks.</p><pre class="lab-type">cf check</pre><p class="lab-see"><strong>You should see:</strong> The checks stop at the bump: <code>§SHIP_CHECK verdict=FAIL stopped_at=bump</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-5-s5.png" alt="Step 5 of exercise 3.5, boxed: §SHIP_CHECK"><p class="lab-cap">Step 5</p><div class="lab-note"><b>Note.</b> The exit code is 0 although the verdict is FAIL. Read the verdict line, never the exit code alone.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Read the line for the viewer.</p><p class="lab-see"><strong>You should see:</strong> It says <code>stale_codes=1</code>: one page still names the old version code of the file you changed, so a browser would keep its cached copy.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-5-s6.png" alt="Step 6 of exercise 3.5, boxed: stale_codes=1"><p class="lab-cap">Step 6</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Ask what the bump would do, without doing it.</p><pre class="lab-type">cf bump viewer/vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> The last lines say <code>mode=dry-run written=0</code>: nothing was written.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-5-s7.png" alt="Step 7 of exercise 3.5, boxed: dry-run"><p class="lab-cap">Step 7</p><div class="lab-note"><b>Tip.</b> Add <code>--write</code> to apply it, when you really ship.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Put the file back.</p><pre class="lab-type">git checkout -- viewer/vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-5-s8.png" alt="Step 8 of exercise 3.5"><p class="lab-cap">Step 8</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>9.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean again.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-5-s9.png" alt="Step 9 of exercise 3.5"><p class="lab-cap">Step 9</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You know that even a comment edit needs the cache version bumped, and that <code>bump</code> without <code>--write</code> only shows.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Why does a comment change need a version bump?<details class="lab-ans"><summary>Answer</summary>The browser caches the file; the cache version is what makes it fetch the new one.</details></li>
<li>Does <code>cf bump</code> change anything without <code>--write</code>?<details class="lab-ans"><summary>Answer</summary>No. It is a dry run and says <code>written=0</code>.</details></li>
</ol>
<p><strong>Put it back.</strong> Your tree must be clean again: <code>git checkout -- viewer/vo_approve.js</code>. Then <code>git status --short</code> prints nothing.</p>
</div>

### Exercise 3.6 — The impact of your own edit {#ex-3-6}

<p class="lab-strip"><strong>Time</strong> 14 min · <strong>You need</strong> your own worktree and the dictionary (<code>cf dict</code>) · <strong>Outcome</strong> You got the list of witnesses your own edit should run.</p>

<p class="lab-why"><strong>Why this matters.</strong> After an edit you want the list of witnesses to run. <code>cf impact --changed</code> takes your uncommitted change and lists them. It runs nothing: it is a list to paste after <code>node</code>.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in your own worktree (the folder you made with <code>git worktree add</code>), not in your main checkout.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-6-s1.png" alt="Step 1 of exercise 3.6"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Why.</b> Every exercise in this unit changes a file. Your worktree is the copy that git can put back.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-6-s2.png" alt="Step 2 of exercise 3.6"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Add one § line inside <code>approveVariationOrder</code>, as in exercise 3.1.</p><pre class="lab-type">sed -i '/function approveVariationOrder(/a\    console.log(&quot;§MY_FIRST_TAG ok&quot;);' viewer/vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-6-s3.png" alt="Step 3 of exercise 3.6"><p class="lab-cap">Step 3</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Rebuild the viewer's part of the dictionary.</p><pre class="lab-type">cf dict --app viewer</pre><p class="lab-see"><strong>You should see:</strong> A few <code>§CODE_DICT</code> lines, the last one <code>§CODE_DICT_OUT file=…</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-6-s4.png" alt="Step 4 of exercise 3.6, boxed: §CODE_DICT_OUT"><p class="lab-cap">Step 4</p><div class="lab-note"><b>Why.</b> The list is asked of the dictionary of the tree you changed. A stale dictionary is refused.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Ask which witnesses your change should run.</p><pre class="lab-type">cf impact --changed</pre><p class="lab-see"><strong>You should see:</strong> A first line: <code>1 changed function(s): viewer/vo_approve.js approveVariationOrder</code>, then a table of witnesses.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-6-s5.png" alt="Step 5 of exercise 3.6, boxed: approveVariationOrder"><p class="lab-cap">Step 5</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Read the table's first column.</p><p class="lab-see"><strong>You should see:</strong> The <code>Witness</code> column: the files to run, the ones that prove before the ones that only name.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-6-s6.png" alt="Step 6 of exercise 3.6, boxed: Witness"><p class="lab-cap">Step 6</p><div class="lab-note"><b>Note.</b> It runs nothing. You paste a name after <code>node</code> to run it, and read its log.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Put the file back.</p><pre class="lab-type">git checkout -- viewer/vo_approve.js</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-6-s7.png" alt="Step 7 of exercise 3.6"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean again.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-6-s8.png" alt="Step 8 of exercise 3.6"><p class="lab-cap">Step 8</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You have the list of witnesses for your edit, and the tree is clean again.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Does <code>impact --changed</code> run the witnesses?<details class="lab-ans"><summary>Answer</summary>No. It lists them; you run them.</details></li>
<li>Why must you rebuild the dictionary first?<details class="lab-ans"><summary>Answer</summary>The list is read from the dictionary of the tree you changed. A stale one is refused.</details></li>
</ol>
<p><strong>Put it back.</strong> Your tree must be clean again: <code>git checkout -- viewer/vo_approve.js</code>. Then <code>git status --short</code> prints nothing.</p>
</div>

### Exercise 3.7 — What did my change break? {#ex-3-7}

<p class="lab-strip"><strong>Time</strong> 14 min · <strong>You need</strong> your own worktree and the dictionary (<code>cf dict</code>) · <strong>Outcome</strong> You can change a table and get the list of statements that no longer fit it, each with its file and line.</p>

<p class="lab-watch"><strong>Watch first:</strong> <a href="https://www.youtube.com/watch?v=eCv77iBdSxc&amp;list=PLBhFUndvc2q4">Tutorial 10, What did my change break?</a> (2:18)</p>

<p class="lab-why"><strong>Why this matters.</strong> You rename a column in the line that creates a table. Every statement that still uses the old name is wrong from that moment, and nothing turns red: to JavaScript an SQL statement is only text. This question gives you the list before a user finds it.</p>

<table class="lab-steps"><tbody>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>1.</div><p>You are in a terminal window, in your own worktree (the folder you made with <code>git worktree add</code>), not in your main checkout.</p><p class="lab-see"><strong>You should see:</strong> A prompt that waits for you to type.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-7-s1.png" alt="Step 1 of exercise 3.7"><p class="lab-cap">Step 1</p><div class="lab-note"><b>Why.</b> Every exercise in this unit changes a file. Your worktree is the copy that git can put back.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>2.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-7-s2.png" alt="Step 2 of exercise 3.7"><p class="lab-cap">Step 2</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>3.</div><p>Rename the column <code>doc_status</code> in the line that creates the table <code>documents</code>.</p><pre class="lab-type">sed -i '/CREATE TABLE IF NOT EXISTS documents/s/doc_status TEXT/docstatus TEXT/' erp/erp_kernel.js</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-7-s3.png" alt="Step 3 of exercise 3.7"><p class="lab-cap">Step 3</p><div class="lab-note"><b>Note.</b> The table is the ERP kernel's list of documents; the column holds DR, CO and so on.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>4.</div><p>Look at your change.</p><pre class="lab-type">git diff --stat</pre><p class="lab-see"><strong>You should see:</strong> One file changed: <code>erp/erp_kernel.js</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-7-s4.png" alt="Step 4 of exercise 3.7, boxed: erp/erp_kernel.js"><p class="lab-cap">Step 4</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>5.</div><p>Ask what your change broke.</p><pre class="lab-type">cf broken --tables</pre><p class="lab-see"><strong>You should see:</strong> One line for each statement SQLite refuses now, with <code>no such column: doc_status</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-7-s5.png" alt="Step 5 of exercise 3.7, boxed: no such column: doc_status"><p class="lab-cap">Step 5</p><div class="lab-note"><b>If it goes wrong.</b> The first run on a commit takes a minute or two: the tool builds the picture of the code before your change, once.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>6.</div><p>Find a line in a file you did not touch.</p><p class="lab-see"><strong>You should see:</strong> <code>erp/kanban_host.js</code>, the Kanban board, and <code>erp/mfg_mrp.js</code>, production planning.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-7-s6.png" alt="Step 6 of exercise 3.7, boxed: erp/kanban_host.js"><p class="lab-cap">Step 6</p><div class="lab-note"><b>Tip.</b> In VS Code: Ctrl+Shift+P, then &quot;What did my change break?&quot;. The same lines come up in the Problems list; click one to go there.</div></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>7.</div><p>Put the file back.</p><pre class="lab-type">git checkout -- erp/erp_kernel.js</pre><p class="lab-see"><strong>You should see:</strong> One line, or nothing: git put the file back.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-7-s7.png" alt="Step 7 of exercise 3.7"><p class="lab-cap">Step 7</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>8.</div><p>Ask again.</p><pre class="lab-type">cf broken --tables</pre><p class="lab-see"><strong>You should see:</strong> The last line ends with <code>verdict=CLEAN</code>.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-7-s8.png" alt="Step 8 of exercise 3.7, boxed: verdict=CLEAN"><p class="lab-cap">Step 8</p></td></tr>
<tr><td class="lab-step"><div class="lab-n"><span class="lab-box">☐</span>9.</div><p>Check that your tree is clean.</p><pre class="lab-type">git status --short</pre><p class="lab-see"><strong>You should see:</strong> Nothing is printed: the tree is clean again.</p></td><td class="lab-pic"><img src="../img/jasad_course/ex3-7-s9.png" alt="Step 9 of exercise 3.7"><p class="lab-cap">Step 9</p></td></tr>
</tbody></table>

<div class="lab-foot">
<div class="lab-check"><strong>Checkpoint.</strong> You saw the statements your rename broke, one of them in a file you did not touch, and you saw the list empty again after the undo.</div>
<p><strong>Review.</strong> Answer on paper first; the answers are in Appendix A.</p><ol>
<li>Why does nothing turn red when you rename the column?<details class="lab-ans"><summary>Answer</summary>To JavaScript an SQL statement is only a piece of text. The error comes when it runs.</details></li>
<li>How does the tool know that a statement is broken?<details class="lab-ans"><summary>Answer</summary>It gives each statement to SQLite twice: against the tables as they were in your last commit, and as they are now. It lists the ones SQLite accepted then and refuses now.</details></li>
</ol>
<p><strong>Put it back.</strong> Your tree must be clean again: <code>git checkout -- erp/erp_kernel.js</code>. Then <code>git status --short</code> prints nothing.</p>
</div>

### Unit 3 summary {#u3-summary}

**What you can now do.**

- You added a § line and found it again.
- You made the contract go red and green.
- You saw core purity name a clock call.
- You made a witness fail, then pass.
- You ran the pre-ship checks and listed the witnesses of your edit.
- You renamed a column and got the list of statements it broke.

**Three mistakes people make.**

1. Skipping the undo. Run `git status --short` at the end of every exercise.
2. Reading the exit code of `cf check` instead of its verdict line.
3. Changing a file in your main checkout instead of your worktree.

## Appendix A. Answer key {#appx-a}

Do not open this until you have written your own answer. The review answers first, then every value the steps measured.

| Exercise | Review question | Answer |
|---|---|---|
| 1.1 | Which saved question lists every place that writes a table? | `@writers <table>`, for example `cf q @writers tasks`. |
| 1.1 | What does the last line of a result say? | How many rows there are, and how many more are not shown (`--limit` shows more). |
| 1.2 | Which saved question lists the tables more than one app touches? | `@shared`. |
| 1.2 | Why does a shared table need more care than a table one app owns? | A change reaches every app that touches it, not only the one you are reading. |
| 1.3 | Which saved question tells you what one function reads and writes? | `@touches <file> <function>`. |
| 1.3 | Which saved question tells you, in one word, what kind a function is? | `@kinds <file>`. |
| 1.4 | What does a dot in front of a step in `@outline` mean? | The step is inside the step above it (inside an `if`, a loop or a function). |
| 1.4 | The callers list is empty. Does that mean nobody calls the function? | No. It means the text does not prove a caller: a call through a button or a passed value has no row. Search the text by hand. |
| 1.5 | Which saved question lists what one function calls? | `@calls-of <file> <function>`. |
| 1.5 | Which verb tells you when a file reaches the browser? | `cf loaded <file>`. |
| 1.6 | Which saved question finds who prints a § line? | `@who-prints <§TAG>`. |
| 1.6 | Which saved question finds who sets a field of the shared object? | `@field-writers <field>`. |
| 1.7 | What are the three parts of a `Query`? | A table, a where-clause and what to do with the rows (`list()` or `count()`). |
| 1.7 | Why is `?` used in the where-clause? | The value is passed with `setParameters`, so it is never glued into the text. |
| 1.8 | Name the four saved questions of the drill, in order. | `@functions-of`, `@touches`, `@outline`, `@callers`. |
| 1.8 | How do you know the drill has worked? | You type the four without opening this book. |
| 1.9 | Which keys open a file by name? | Ctrl+P, the quick-open box. |
| 1.9 | Where does the hover on a table name come from? | The Code Dictionary, the same answer as `cf q @writers <table>`. |
| 1.10 | In the answer for one column, what does a row that starts with `on save` stand for? | One rule that runs when a record of that table is saved. The row ends with the file and the line where the rule is written. |
| 1.10 | In the answer for a whole table, what does an arrow such as `-> C_BPartner` mean? | The column points at that table: it holds the key of one of its records. |
| 1.10 | Which question goes from the name of a window to the code behind it? | `cf q @code-of-window "<window>"`. The way back, from a file to its windows, is `cf q @window-of <file>`. |
| 2.1 | What does level 2 of the impact list show? | The other functions that read what this one writes, and the functions that call it. |
| 2.1 | Why can a text search not give you the readers? | They never name the function. They meet it only in the table. |
| 2.2 | What is the difference between PROVES and NAMES? | PROVES: the witness's own header says it proves that file. NAMES: its text only mentions the file. |
| 2.2 | A file has only NAMES rows. What does that tell you? | No witness claims to prove it: it is a gap you could close. |
| 2.3 | The tool says a function reaches nothing. Is it safe to change? | Not by that alone: a call through a passed value, an event handler or a run-time table name has no row. |
| 2.3 | Where is that limit printed? | In `cf help impact`. |
| 2.4 | Which saved question lists the files one witness proves? | `@proves <witness file>`. |
| 2.4 | Which lists the witnesses of one file? | `@proofs-of <file>`. |
| 3.1 | Why do you run `cf dict` after you change a file? | The dictionary is a pure function of the tree. It does not know about your edit until you rebuild it. |
| 3.1 | What undoes a change to a tracked file? | `git checkout -- <file>`. |
| 3.2 | What must you do if a new writer of a table is really needed? | Add its file to that table's `owners` in `<app>/questions.json`, and say in the pull request why. |
| 3.2 | Why did you `git add` the file? | Because the contract check only sees files that git tracks. |
| 3.3 | Why is `Date.now()` forbidden in a core file? | Core code must be a pure function of its inputs; the clock belongs to the installed edge. |
| 3.3 | Which line of the output is the finding? | The `§CORE_PURE_HIT` line. The `INFO` lines are only counts. |
| 3.4 | Why does the skeleton fail when you first run it? | Its population is empty, and a witness that judged nothing must not pass. |
| 3.4 | Is one invented row a real witness? | No. A real witness takes its rows from the code or the data, and has a red control that must fail. |
| 3.5 | Why does a comment change need a version bump? | The browser caches the file; the cache version is what makes it fetch the new one. |
| 3.5 | Does `cf bump` change anything without `--write`? | No. It is a dry run and says `written=0`. |
| 3.6 | Does `impact --changed` run the witnesses? | No. It lists them; you run them. |
| 3.6 | Why must you rebuild the dictionary first? | The list is read from the dictionary of the tree you changed. A stale one is refused. |
| 3.7 | Why does nothing turn red when you rename the column? | To JavaScript an SQL statement is only a piece of text. The error comes when it runs. |
| 3.7 | How does the tool know that a statement is broken? | It gives each statement to SQLite twice: against the tables as they were in your last commit, and as they are now. It lists the ones SQLite accepted then and refuses now. |

The values every step measured:

| Exercise | Step | What the run measured |
|---|---|---|
| 1.1 | 2 | the output holds: @writers · @readers · @most-written |
| 1.1 | 4 | the output holds: kernel_ops · tasks |
| 1.1 | 6 | about 37 rows |
| 1.1 | 6 | last row: viewer/tm_gantt_edit.js · undoLastGanttEdit |
| 1.2 | 2 | about 38 rows |
| 1.2 | 3 | about 110 rows |
| 1.2 | 3 | the output holds: kernel_ops |
| 1.3 | 2 | 2 rows |
| 1.3 | 2 | the output holds: _scalar · approveVariationOrder |
| 1.3 | 3 | 4 rows |
| 1.3 | 3 | the output holds: c_order · c_project |
| 1.3 | 5 | the output holds: approveVariationOrder · writes data |
| 1.4 | 5 | 0 rows |
| 1.4 | 6 | the output holds: viewer/vo_approve.js |
| 1.5 | 2 | about 18 rows |
| 1.5 | 2 | the output holds: _scalar |
| 1.5 | 4 | the output holds: offline cache |
| 1.5 | 5 | the output holds: start-up |
| 1.6 | 2 | about 3 rows |
| 1.6 | 2 | the output holds: swapCamera · unlockView · setupScene |
| 1.6 | 3 | the output holds: viewer/grid_overlay.js · A.replayGridMove |
| 1.6 | 4 | the output holds: printed by · viewer/grid_overlay.js |
| 1.7 | 2 | about 23841 rows |
| 1.7 | 3 | 1 |
| 1.7 | 5 | 14 |
| 1.8 | 2 | the output holds: foldVariationOrder |
| 1.8 | 3 | exit code 0 |
| 1.8 | 4 | exit code 0 |
| 1.8 | 5 | exit code 0 |
| 1.10 | 2 | about 31 rows |
| 1.10 | 2 | the output holds: C_Invoice.DocStatus · List · mandatory · default DR |
| 1.10 | 6 | the output holds: C_BPartner_ID · -> C_BPartner · CalloutInvoice.bPartner |
| 1.10 | 7 | the output holds: Purchase Order · C_Order · PO Line · C_OrderLine |
| 1.10 | 8 | the output holds: c_order · on save · Sales Order |
| 2.1 | 2 | the output holds: element_parts · upgrade_changes · writes=6 · readers=9 · callers=4 |
| 2.2 | 2 | the output holds: witness_clipboard.js · PROVES · witness_bay_ride.js · NAMES |
| 2.2 | 4 | the output holds: witness_2d_rosetta.js · NAMES |
| 2.2 | 6 | the output holds: witness_arc_editable.js · PROVES |
| 2.3 | 2 | the output holds: writes no table, sets no field |
| 2.3 | 4 | the output holds: Follows what the text proves |
| 2.4 | 2 | 3 rows |
| 2.4 | 2 | the output holds: devtools/code-facts/impact.js |
| 3.1 | 2 | exit code 0 |
| 3.1 | 3 | exit code 0 |
| 3.1 | 4 | the output holds: +++ b/viewer/vo_approve.js · §MY_FIRST_TAG |
| 3.1 | 5 | the output holds: §CODE_DICT_OUT file= |
| 3.1 | 6 | the output holds: viewer/vo_approve.js · approveVariationOrder · 1 row(s) |
| 3.1 | 7 | exit code 0 |
| 3.1 | 8 | exit code 0 |
| 3.2 | 2 | exit code 0 |
| 3.2 | 3 | exit code 0 |
| 3.2 | 4 | exit code 0 |
| 3.2 | 5 | the output holds: UNDECLARED writer: viewer/scratch_writer.js writes c_invoice |
| 3.2 | 7 | the output holds: viewer/scratch_writer.js |
| 3.2 | 8 | the output holds: PASS T1 every writer is declared |
| 3.2 | 9 | exit code 0 |
| 3.3 | 2 | exit code 0 |
| 3.3 | 3 | exit code 0 |
| 3.3 | 4 | the output holds: §CORE_PURE_HIT file=erp/processes/InvoiceGenerate.js · call=Date.now() · verdict=FAIL |
| 3.3 | 6 | exit code 0 |
| 3.3 | 7 | the output holds: verdict=PASS |
| 3.3 | 8 | exit code 0 |
| 3.4 | 2 | exit code 0 |
| 3.4 | 3 | the output holds: viewer/tests/witness_vo_approve.js |
| 3.4 | 4 | the output holds: FAIL population-nonempty |
| 3.4 | 4 | exit code 1 |
| 3.4 | 5 | exit code 0 |
| 3.4 | 6 | the output holds: PASS population-nonempty · fail=0 |
| 3.4 | 6 | exit code 0 |
| 3.4 | 7 | exit code 0 |
| 3.4 | 8 | exit code 0 |
| 3.5 | 2 | exit code 0 |
| 3.5 | 3 | exit code 0 |
| 3.5 | 4 | the output holds: +++ b/viewer/vo_approve.js · Frictionless BIM! |
| 3.5 | 5 | the output holds: §SHIP_BUMP app=viewer verdict=FAIL · §SHIP_CHECK verdict=FAIL stopped_at=bump |
| 3.5 | 5 | exit code 0 |
| 3.5 | 7 | the output holds: mode=dry-run written=0 |
| 3.5 | 7 | exit code 0 |
| 3.5 | 8 | exit code 0 |
| 3.5 | 9 | exit code 0 |
| 3.6 | 2 | exit code 0 |
| 3.6 | 3 | exit code 0 |
| 3.6 | 4 | the output holds: §CODE_DICT_OUT file= |
| 3.6 | 5 | the output holds: 1 changed function(s): viewer/vo_approve.js approveVariationOrder · §IMPACT_CHANGED functions=1 |
| 3.6 | 7 | exit code 0 |
| 3.6 | 8 | exit code 0 |
| 3.7 | 2 | exit code 0 |
| 3.7 | 3 | exit code 0 |
| 3.7 | 4 | the output holds: erp/erp_kernel.js |
| 3.7 | 5 | exit code 1 |
| 3.7 | 5 | the output holds: no such column: doc_status |
| 3.7 | 7 | exit code 0 |
| 3.7 | 8 | exit code 0 |
| 3.7 | 8 | the output holds: verdict=CLEAN |
| 3.7 | 9 | exit code 0 |

## Appendix B. Command reference {#appx-b}

Every verb of the terminal command and every saved question, exactly as `cf help` and `cf q @` print them on the measured commit.

**`cf help`**

<pre class="lab-ref">code-facts: facts about this codebase from its own indexes (the same answers as Code Facts and the code-facts server).
Ask the code
  where      where APP.&lt;field&gt; is written                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         e.g. code-facts where camera
  uses       every write and read of APP.&lt;field&gt;                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  e.g. code-facts uses camera
  tag        what a §TAG means and who prints it                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  e.g. code-facts tag §BUMP
  loaded     how a file reaches a user (start-up, offline, lazy)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  e.g. code-facts loaded viewer/scene.js
  last       the last logged § values of a file                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   e.g. code-facts last viewer/scene.js
  context    everything the indexes say about one file                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            e.g. code-facts context viewer/cost_panel.js
  q          ask a SQLite file the iDempiere Query way, or a saved question: q @writers &lt;table&gt; (q @ lists them; --db &lt;file&gt; for a building or the ERP, --db starter for the Duplex sample's elements_meta, shipped as SQL; read-only)                                                                                                                                                                                                                                                                                                                                                                                                                                                            e.g. code-facts q 'new Query(&quot;CF_TableAccess&quot;,&quot;TableName=? AND Mode=?&quot;).setParameters(&quot;tasks&quot;,&quot;W&quot;).list()'
  ad         ask the Application Dictionary, live (never a copy): ad &lt;Table&gt; lists its columns (name, reference, a list's values or the table pointed at, the code registered on each) and where a user meets it; ad &lt;Table&gt;.&lt;Column&gt; gives that column's dictionary row, then every layer of code that fires on it with its line and Java file. The app's own dictionary is asked (the headless kernel: seed, patch file, boot overlays); --ad &lt;file&gt; asks a saved tenant. Saved questions: q @column, @columns, @list, @windows-of, @code-of-window, @window-of                                                                                                                                 e.g. code-facts ad C_Order.DocStatus
  complete   what the editor would offer at a place: complete &lt;file&gt; &lt;line&gt; &lt;col&gt; (1-based): tables / columns inside SQL, the shared object's fields, § tags, a module's members, each from the Code Dictionary; nothing in a comment or a plain string (--json)                                                                                                                                                                                                                                                                                                                                                                                                                                  e.g. code-facts complete viewer/grid_overlay.js 2002 18
  drill      something to practise on: ONE function of the Code Dictionary (2 to 8 touch rows, one a write) and five questions about it; the same --seed N gives the same function, no seed = today's (one a day); --app viewer|modeller|erp; then drill --answer prints the rows of @touches, @outline (counted) and @callers. Reads only                                                                                                                                                                                                                                                                                                                                                        e.g. code-facts drill
  dict       build the Code Dictionary: the three apps and common/ as tables: SQL statements, shared-object fields, § tags, modules, the steps of every function (about 30 s; --app viewer for one, --bundle for the ERP windows, --declare for the contract). Writes $CODE_FACTS_DICT when set (a worktree's own file), else ~/.cache/bim_code_facts/code_facts.db; --out &lt;file&gt; for another                                                                                                                                                                                                                                                                                                     e.g. code-facts dict
Ship safely
  impact     what must I re-check if I change this function: the tables / fields it writes, every other function that reads them, its callers, the witnesses of those files (with their last verdict), how they load (--all lists a name with more than 40 readers, --json; --changed [--base origin/main] = the witnesses your change should run, those that PROVE a changed file first, the ones that only name it counted; --changed --run runs the ones in tests/ci_fast_tier.json, one at a time, and says why each other one was not run). Follows what the text proves: a function passed as a value, an event handler, a table name built at run time have no row                         e.g. code-facts impact viewer/grid_overlay.js A.replayGridMove
  broken     what did my change break, as an editor lists compile errors: the field index of the base commit against the working tree; each read of a shared-object field that had a writer and has none now, as file:line (and each read of a new name nothing sets). About 15 s; the base index is built once per commit. --tables adds what your table change broke: each SQL statement (and DictSave call) SQLite prepared at the base and refuses now, with its message and the CREATE / ALTER that changed (the base side is built once per commit). Exit 1 when app code is in a list                                                                                                      e.g. code-facts broken --tables --base origin/main
  unread     the fields of the shared object that are set and read by no app code: the cleaning work list, with the tests that still read each (unread &lt;path&gt; for one file or folder; --limit N). --reasons: each field with the one reason it stays, or CUT (safe by rule: a plain value, set in whole statements, named nowhere else; fenced files are listed, never cut; --also &lt;repo&gt;[@ref] searches another repo for the name too, --skip &lt;regex&gt; leaves files out). --cut --write removes the CUT ones. A field set on purpose for nobody: put `// KEEP: &lt;why&gt;` on the line of its write (class kept, never cut). --twice: the functions defined in more than one file of one app           e.g. code-facts unread --reasons viewer/walk.js
  advise     what CI would say about one file, before the push: advise &lt;file&gt;: undeclared-writer (a table written by a file not on its line in &lt;app&gt;/questions.json: CI fails it; --fix adds the file to that line), unknown-table / unknown-column (SQLite on the reference databases), run-time-sql (a table name built from literals: write it in the SQL), new-field (the first write anywhere of a field: declare its owner), untied (a use of the shared object the index cannot tie). Rows Line | Col | Rule | Severity | Message | Fix; --rules all (or a,b) turns on the rules that are off by default; --json                                                                           e.g. code-facts advise viewer/grid_overlay.js
  pattern    how this app already reads or writes a table, to copy: pattern &lt;table&gt; --mode R|W [--file &lt;file&gt; | --app &lt;app&gt;]: the statements of the app on that table grouped by their shape (literals and parameters as ?), most used first, with the handle your file uses most and the example each shape was copied from; --insert &lt;rank&gt; prints the text to insert (a comment naming the example, then the statement); a table the app never reads / writes: &quot;no example in this app&quot;, nothing invented (--json)                                                                                                                                                                             e.g. code-facts pattern tasks --mode W --file viewer/schedule_author.js
  ratchet    --gate: the numbers that say how much of the code the dictionary can read (checked on every PR), with the new rows of any that got worse and the two ways out; --accept &lt;name&gt; --why &quot;&lt;reason&gt;&quot; moves one baseline with its reason. Without --gate: the numbers that may only fall (or only rise): each one a command of this repo prints, against ONE baseline file (devtools/code-facts/ratchets.json): Name | Baseline | Now | Verdict (SAME / BETTER / WORSE); exit 1 on WORSE or a command that printed no number; --write moves a BETTER value in (never a worse one); a manual: line needs a browser run and is NOT MEASURED (a few minutes: it builds the dictionary once)   e.g. code-facts ratchet
  sustain    the SUSTAIN numbers (how hard the code is to keep up), from the tree and 90 days of git: own files over 2,000 lines, the longest, vendored libraries in two versions, bytes of identical vendored copies, file pairs that always change together, files per commit (p90), the share of commits touching a sw.js. sustain &lt;name&gt; --value prints one number (a ratchet's how); --json the rows                                                                                                                                                                                                                                                                                         e.g. code-facts sustain
  scale      the SCALE numbers, HARVESTED from saved bake / witness logs (runs nothing): heap per million vertices, the largest model loaded, geometry released off screen; a table of each building found (heap peak, log, code stamp, STALE when older than 60 days). scale &lt;name&gt; --value prints one number, or NOT MEASURED and why                                                                                                                                                                                                                                                                                                                                                           e.g. code-facts scale
  new        start something new from a row: new writer --file &lt;f&gt; --table &lt;t&gt; --function &lt;fn&gt; (a skeleton + its owner line in &lt;app&gt;/questions.json) · new field --file &lt;f&gt; --name &lt;n&gt; --holds &lt;what&gt; (A.&lt;n&gt; = null in the file's setup function; refused when the object holds it) · new witness --for &lt;file&gt; [--what &lt;what it proves, no comma&gt;] (the New-witness stub + its PROVES: line) · new question --name &lt;n&gt; --query 'new Query(…)…' (your own queries.json). A dry run unless --write; never overwrites; prints the witness to run                                                                                                                                                     e.g. code-facts new writer --file viewer/x.js --table tasks --function saveTask
  cost       what a deploy of your changes would cost users                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       e.g. code-facts cost origin/main
  check      the pre-ship checks, stop at the first failure; --ci = CI's own fast checks, run here (scripts/ci/fast_local.js reads them from .github/workflows/ci.yml; --list, --only &lt;name&gt;, --from &lt;nn&gt;)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        e.g. code-facts check --ci
  pure       the core-purity scan (W-CORE-PURE), its verdict line                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 e.g. code-facts pure
  bump       scripts/bump.js with your arguments (dry run unless --write)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         e.g. code-facts bump modeller/arc_editable.js
  contract   the writers contract: is every file that writes a table on that table's line in &lt;app&gt;/questions.json? (--app viewer for one)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         e.g. code-facts contract --app viewer
Look at data
  story      a record's transactions from a kernel journal file: who, when, before -&gt; after (read-only, no database)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              e.g. code-facts story journal.jsonl --record c_invoice:100001
  doctor     the SQL Doctor on a SQLite file: findings, the legacy line each rule comes from, the repair (read-only)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              e.g. code-facts doctor erp/ad_seed.db --as-of 2026-12-03
This session
  session    one Claude Code session: tokens, PRs, URL load change (last | history [N] | --transcript F)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          e.g. code-facts session last
help &lt;verb&gt; for one verb · read-only except bump · --root &lt;bim-ootb&gt; --compiler-root &lt;bim-compiler&gt;</pre>

**`cf q @`**

<pre class="lab-ref">saved questions (code-facts q @&lt;name&gt; [arguments]):
  @writers          every place that writes a table   e.g. code-facts q @writers element_transforms
  @readers          every place that reads a table   e.g. code-facts q @readers tasks
  @tables-of        the tables one file touches, and how   e.g. code-facts q @tables-of viewer/scene.js
  @functions-of     the named functions of one file   e.g. code-facts q @functions-of viewer/scene.js
  @shared           tables touched by more than one app (where the apps meet)   e.g. code-facts q @shared
  @most-written     the tables with the most writing places in one app   e.g. code-facts q @most-written viewer
  @run-time         statements whose table name is built while the program runs (listed, not guessed)   e.g. code-facts q @run-time modeller
  @field-writers    every place that sets a field of the shared object (APP.x / A.x)   e.g. code-facts q @field-writers camera
  @field-readers    every place that reads a field of the shared object   e.g. code-facts q @field-readers camera
  @who-prints       every place that prints a § tag   e.g. code-facts q @who-prints §GRID_REPLAY
  @uses-of          every place that uses a module (a published global such as ModelLayer, Bonsai, ScheduleGate), with the member it uses   e.g. code-facts q @uses-of ScheduleGate
  @touches          everything one function touches: tables, shared-object fields, § tags, other modules (its profile)   e.g. code-facts q @touches viewer/grid_overlay.js A.replayGridMove
  @kinds            each function of a file and its kind (writes data, reads data, sets shared state …), with what it touches counted   e.g. code-facts q @kinds viewer/grid_overlay.js
  @outline          the steps of one function, in order: conditions, loops, calls, returns, with what each step touches (· marks the depth)   e.g. code-facts q @outline viewer/grid_overlay.js A.replayGridMove
  @steps-of-kind    every step of one kind in a file (if, loop, try, return, throw, call, set, callback, defines …)   e.g. code-facts q @steps-of-kind viewer/grid_overlay.js throw
  @calls-of         what one function calls, and the function each call lands on (only calls the text proves; see How and Certainty)   e.g. code-facts q @calls-of viewer/grid_overlay.js A.replayGridMove
  @callers          who calls a function of this name (TargetFile tells two functions of one name apart)   e.g. code-facts q @callers buildPanel
  @proofs-of        the witnesses of one file: PROVES (its header says so) before NAMES (its text names the file); code-facts adds each one's last verdict   e.g. code-facts q @proofs-of viewer/grid_overlay.js
  @proves           the files one witness proves, and how (PROVES = its header line, NAMES = a string in its text)   e.g. code-facts q @proves scripts/tests/witness_code_dict_calls.js
  @pset-flow        where a property set (or property) NAME is written, kept, dropped by a filter, and read: source, import, readers; UNREAD when nothing reads it   e.g. code-facts q @pset-flow RvtElementRecordGeometry
  @column           one ERP column: what the Application Dictionary says (name, help, reference, list values, the windows that show it), then every layer of code that fires on it, in order, with its line and the Java file   e.g. code-facts q @column C_Order DocStatus
  @columns          every column of an ERP table: its dictionary name, reference, what the reference holds (a list's values, or the table it points at), and the code registered on it   e.g. code-facts q @columns C_Order
  @list             the values of a List column, from the dictionary (never typed from memory)   e.g. code-facts q @list C_Order DocStatus
  @windows-of       where a user meets a table: menu entry, window, tab, tab level   e.g. code-facts q @windows-of C_OrderLine
  @code-of-window   from a window to the code: each tab, its table, the statements on it (reads, writes, files, the file that writes most) and the code registered on its columns   e.g. code-facts q @code-of-window &quot;Sales Order&quot;
  @window-of        from a file to the business: the dictionary tables it touches and the windows and tabs that show them   e.g. code-facts q @window-of erp/model_order.js
  @unported         what the dictionary names and no JavaScript is registered for: callouts and button processes, X of N per kind (N from the dictionary alone), then each unported name with the columns that carry it   e.g. code-facts q @unported
your own: ~/.config/code-facts/queries.json (same shape as devtools/code-facts/queries.json)</pre>

## Appendix C. Troubleshooting {#appx-c}

Sorted by what you see.

| You see | Why | Do this | Exercise |
|---|---|---|---|
| 0 row(s) for a function you know exists | The file name is not exactly as the dictionary holds it, or the function is not a named function. | Ask `cf q @functions-of <file>` first and copy the name from there. | 1.3 |
| No box opens on the table name | The pointer is not on the table name inside the SQL text, or the dictionary has not been built. | Rest the pointer on the name itself, and run `cf dict` if you have not. | 1.9 |
| code-facts ad: no Application Dictionary | The file `erp/ad_seed.db` is missing, or it is a small pointer and not the data. | Follow the set-up in the Developer Guide, section 3, then ask again. | 1.10 |
| code-facts impact: no named function "x" in file | The name is not a named function of that file as the dictionary holds it. | Ask `cf q @functions-of <file>` and copy the name. | 2.1 |
| code-facts q: no database at … | The Code Dictionary has not been built on this machine. | Run `cf dict` (half a minute, once), then ask again. | 1.1 |
| code-facts q: no database at … | The Code Dictionary has not been built on this machine. | Run `cf dict` (half a minute, once), then ask again. | 1.2 |
| code-facts q: no database at … | The Code Dictionary has not been built on this machine. | Run `cf dict` (half a minute, once), then ask again. | 1.3 |
| code-facts q: no database at … | The Code Dictionary has not been built on this machine. | Run `cf dict` (half a minute, once), then ask again. | 1.4 |
| code-facts q: no database at … | The Code Dictionary has not been built on this machine. | Run `cf dict` (half a minute, once), then ask again. | 1.5 |
| code-facts q: no database at … | The Code Dictionary has not been built on this machine. | Run `cf dict` (half a minute, once), then ask again. | 1.6 |
| code-facts q: no database at … | The Code Dictionary has not been built on this machine. | Run `cf dict` (half a minute, once), then ask again. | 1.8 |
| code-facts q: no database at … | The Code Dictionary has not been built on this machine. | Run `cf dict` (half a minute, once), then ask again. | 2.1 |
| code-facts q: no database at … | The Code Dictionary has not been built on this machine. | Run `cf dict` (half a minute, once), then ask again. | 2.2 |
| code-facts q: no database at … | The Code Dictionary has not been built on this machine. | Run `cf dict` (half a minute, once), then ask again. | 2.3 |
| code-facts q: no database at … | The Code Dictionary has not been built on this machine. | Run `cf dict` (half a minute, once), then ask again. | 2.4 |
| code-facts q: no database at … | The dictionary was not built in this step's tree. | Run `cf dict --app viewer` first. | 3.1 |
| code-facts q: no database at … | The dictionary was not built in this step's tree. | Run `cf dict --app viewer` first. | 3.2 |
| code-facts q: no database at … | The dictionary was not built in this step's tree. | Run `cf dict --app viewer` first. | 3.3 |
| code-facts q: no database at … | The dictionary was not built in this step's tree. | Run `cf dict --app viewer` first. | 3.4 |
| code-facts q: no database at … | The dictionary was not built in this step's tree. | Run `cf dict --app viewer` first. | 3.5 |
| code-facts q: no database at … | The dictionary was not built in this step's tree. | Run `cf dict --app viewer` first. | 3.6 |
| code-facts q: no database at …/buildings/Duplex_extracted.db | The path to the building file is wrong, or you are in a worktree, which has no building files. | Use the `buildings` folder of your main checkout. | 1.7 |
| code-facts q: stale: the dictionary was generated at … | The code changed after the dictionary was built. | Run `cf dict` again. | 1.1 |
| code-facts q: stale: the dictionary was generated at … | The code changed after the dictionary was built. | Run `cf dict` again. | 1.2 |
| code-facts q: stale: the dictionary was generated at … | The code changed after the dictionary was built. | Run `cf dict` again. | 1.3 |
| code-facts q: stale: the dictionary was generated at … | The code changed after the dictionary was built. | Run `cf dict` again. | 1.4 |
| code-facts q: stale: the dictionary was generated at … | The code changed after the dictionary was built. | Run `cf dict` again. | 1.5 |
| code-facts q: stale: the dictionary was generated at … | The code changed after the dictionary was built. | Run `cf dict` again. | 1.6 |
| code-facts q: stale: the dictionary was generated at … | The code changed after the dictionary was built. | Run `cf dict` again. | 1.8 |
| code-facts q: stale: the dictionary was generated at … | The code changed after the dictionary was built. | Run `cf dict` again. | 2.1 |
| code-facts q: stale: the dictionary was generated at … | The code changed after the dictionary was built. | Run `cf dict` again. | 2.2 |
| code-facts q: stale: the dictionary was generated at … | The code changed after the dictionary was built. | Run `cf dict` again. | 2.3 |
| code-facts q: stale: the dictionary was generated at … | The code changed after the dictionary was built. | Run `cf dict` again. | 2.4 |
| git status --short prints lines after the undo | A step was skipped, or a file was changed twice. | Run `git status --short`, then undo what it lists: `git checkout -- <file>` for a changed file, `rm <file>` for a new one. | 3.1 |
| git status --short prints lines after the undo | A step was skipped, or a file was changed twice. | Run `git status --short`, then undo what it lists: `git checkout -- <file>` for a changed file, `rm <file>` for a new one. | 3.2 |
| git status --short prints lines after the undo | A step was skipped, or a file was changed twice. | Run `git status --short`, then undo what it lists: `git checkout -- <file>` for a changed file, `rm <file>` for a new one. | 3.3 |
| git status --short prints lines after the undo | A step was skipped, or a file was changed twice. | Run `git status --short`, then undo what it lists: `git checkout -- <file>` for a changed file, `rm <file>` for a new one. | 3.4 |
| git status --short prints lines after the undo | A step was skipped, or a file was changed twice. | Run `git status --short`, then undo what it lists: `git checkout -- <file>` for a changed file, `rm <file>` for a new one. | 3.5 |
| git status --short prints lines after the undo | A step was skipped, or a file was changed twice. | Run `git status --short`, then undo what it lists: `git checkout -- <file>` for a changed file, `rm <file>` for a new one. | 3.6 |
| git status --short prints lines after the undo | A step was skipped, or a file was changed twice. | Run `git status --short`, then undo what it lists: `git checkout -- <file>` for a changed file, `rm <file>` for a new one. | 3.7 |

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
