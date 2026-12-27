# The /xls page: change a number in your own spreadsheet, where it stands

**▶ Watch:** [Excel files edited in the browser](https://youtu.be/mYgU-SNeZn4) (1:57)

*For anyone who keeps figures in a spreadsheet: an owner, a bookkeeper, a site clerk. Nothing to install, nothing uploaded.*

The **/xls** page ("Spreadsheet, light") opens an Excel workbook (`.xlsx`) in your browser. You change a number, a word or a formula in the cell where it stands. The cells that use that number are worked out again where the page can do it, and the page says plainly which ones it could not. Every change goes on a list inside the file (who, what, when) that you can go back through. You download the workbook and open it in your usual spreadsheet program.

It is **light on purpose**: it does the few things most workbooks need, and for anything else it tells you in one sentence what the file has and which kind of program to open it in. It is not a replacement for Excel or LibreOffice. The page is an open-source prototype.

| To do this | Go to |
|---|---|
| Change a number, a word or a formula in a workbook, see what the change did, go back, keep a list of changes | **/xls**: [red1oon.github.io/bim-ootb/xls](https://red1oon.github.io/bim-ootb/xls/) |
| Change a PDF where it stands, and take its table away as a spreadsheet | **/pdf**: see the [PDF page guide](PdfPageGuide.md) |

## Before you start: what you need

- **A current web browser.** The page was tested in Chromium (the engine of Chrome and Edge). Firefox and Safari were not tested.
- **A spreadsheet program, to open the `.xlsx` the page gives you:** Microsoft Excel, LibreOffice **Calc** or WPS Spreadsheets. On Linux, check that LibreOffice includes Calc: some installs carry only Writer, which cannot open a spreadsheet (on Ubuntu or Debian: `sudo apt install libreoffice-calc`). The page's output was checked in LibreOffice Calc 24.2 and read with openpyxl and zip tools. **Excel and WPS were not run** (section 5).
- **A workbook in `.xlsx` form.** There is no sample button: use a copy of one of your own files. Work on a copy while you learn the page.

## 1. Open a workbook

![The page before a file is open: the drop box in the middle, the buttons and the Guide link in the bar](img/xls_guide/start.png)

1. Press **Open .xlsx**, or drop the file on the page. Only the first sheet that is visible is shown at first; the other sheets are tabs under the grid. The workbook's hidden sheets are not shown.
2. Type **Your name** in the bar if you want it on the list of changes (section 4). The page remembers the name on this device.
3. The page says "Opened (file name). Click a cell to see its value; type to change it." and, under the grid, **"No changes yet. Your file is exactly as you opened it."**
4. If the file holds things this page does not edit (charts, pictures, pivot tables, tables, comments, conditional formats, validations, merged ranges), a line says **"Kept as is (this page does not edit them): 1 chart, ..."**. They stay in the file exactly as they were.

![A made four-line quotation, opened: Qty, Price and Amount with formulas, and a second tab](img/xls_guide/opened.png)

**What it says when it cannot open a file.** A red panel opens with "Not opened here." and one sentence about your file, then what to do, then "Your file has not been changed." The file is never touched by a refusal. The ones you may meet:

| Your file | What the page says | What to do |
|---|---|---|
| **Macro-enabled** (`.xlsm`) | "this workbook carries macros (.xlsm); editing it is outside the light tier." | "Open it in a full spreadsheet app." |
| **Old Excel** (`.xls`) | "this is an old binary .xls file, not an .xlsx." | "Save it as .xlsx in a full spreadsheet app first." |
| **Binary workbook** (`.xlsb`) | "this is a binary .xlsb workbook, not an .xlsx." | "Save it as .xlsx in a full spreadsheet app first." |
| **Password-locked** | "this workbook is password-protected (encrypted); its cells cannot be read without the password." | "Open it in a full spreadsheet app, remove the password, then bring it back." |
| **Not a workbook** | "this file is not an .xlsx package (not a zip)." (or "this zip is not an Excel workbook") | "Open it with the app that made it." |
| **Too big** | it names the size and says "the light tier takes up to 32 MB" | "Open it in a full spreadsheet app." |
| **First sheet is a chart sheet**, or the sheet already reaches the last row Excel allows | one sentence saying which | "Open it in a full spreadsheet app." |

A **protected sheet** is refused when you try to change a cell: "Not changed. this sheet is protected. Unprotect it in a full spreadsheet app." A few cells are refused one by one with their own sentence and the same "Not changed": a cell inside an array formula, a cell inside a pivot table, a cell hidden under a merged range, the header of an Excel table, and a formula that other cells share.

## 2. Change a number, a word or a formula where it stands

Click a cell. The line above the grid shows its address, its **formula** (if it has one) and its **value**. Then:

- **Type** to replace the cell, or press **Enter**, **F2** or double-click to change what is there. The box opens over the cell.
- **Enter** keeps the change and moves down. **Tab** keeps it and moves right (**Shift+Tab** left). **Esc** cancels: "Cancelled. Nothing was changed." Clicking another cell also keeps the change.
- **Arrow keys**, **Home**, **PageUp** and **PageDown** move around. **Delete** (or Backspace) empties the cell; the row stays where it is.
- **To add a line, type in the empty row under your data.** There is no insert or delete of rows (section 7).

What you type becomes:

| You type | The cell holds |
|---|---|
| `20` or `0.6` | a number |
| `=SUM(D2:D5)` | a formula (it must start with `=`) |
| `true` or `false` | a true/false value |
| `'007` | the text `007` (a leading `'` makes it text, so it stays a word) |
| `2026-12-31` in a cell that is already formatted as a date | a date (the cell's format is not changed) |
| anything else | text |

**Undo and Redo:** the buttons, or **Ctrl+Z** and **Ctrl+Y** (**Cmd** on a Mac; **Ctrl+Shift+Z** also redoes). Undo gives back the file exactly as it was before the change. The page keeps the file after each change in your browser's memory, up to 192 MB in all; beyond that the oldest are let go.

## 3. What the page tells you after a change

![One quantity changed from 10 to 20; the formulas that use it followed; one formula is tinted as stale; the two lines under the grid say what changed](img/xls_guide/edit.png)

Two lines appear under the grid.

**1. What changed in the cells.** For example: "Changed 1 cell and refreshed 4 formulas that depend on it." The page works out the formulas that use the cell, one after another, and writes the new figure into them. In the picture, the line amount, the total, the tax and the total with tax followed the quantity.

**2. What changed in your file.** For example: **"Changed in your file: [Content_Types].xml, workbook.xml.rels, workbook.xml, sheet1.xml (5 cells), the hidden history sheet. Everything else (2 of 7 parts) is byte-for-byte yours."** An `.xlsx` file is a box of parts (one per sheet, one for styles, and so on). The page compares your file as you opened it with the file as it is now, part by part, and names every part that differs. The count in brackets includes the formulas that were refreshed (here: the 1 cell you changed and 4 refreshed). The first change in a file names more parts than later ones, because it adds the history sheet (section 4). If the file has a chart, a picture or a pivot table, those parts are in "everything else".

**Formulas the page can work out.** It works out: numbers, text in quotes, TRUE and FALSE, cells and ranges **on the same sheet**, `+ - * / ^ & %`, the comparisons `= <> < > <= >=`, brackets, and these functions: **SUM, AVERAGE, MIN, MAX, COUNT, IF, ROUND, ABS**. A range is accepted only inside SUM, AVERAGE, MIN, MAX or COUNT.

**Formulas it cannot work out ("stale").** Any formula that uses something else is **not** recalculated. It keeps the value the file already had, and the page tints it and says so:

- cells on **another sheet** (the picture's SUBTOTAL cell is one; the second tab's `=Quotation!D6` is another);
- **names** you defined, **table** references, whole-column and whole-row references;
- **array** formulas;
- any other function, for example **SUBTOTAL, VLOOKUP, TEXT, ROW, CONCATENATE, INDIRECT**;
- a formula that depends on one of the above.

For these the page says, after the change: **"2 formulas could not be recalculated here: they keep the file's old value and are marked stale until a full app recalculates (the file is set to recalculate when opened)."** Click a stale cell and the line above the grid says **"stale: this formula needs a full app to recalculate"** with a short reason in brackets. The workbook is marked to recalculate when it is opened, so the program you open it in works out every formula itself; until then the stale cells show the old figure.

**A formula you type that uses something outside the list** is stored as you typed it, but the value line above the grid shows **(empty)** and the cell is marked stale, because the page has no figure to put there.

How much this covers, measured on a public set of test workbooks (real files made by other tools, for testing; 445 could be read): of the 21,257 formula cells in them the page can work out 11,034 (52 of every 100). It can work out every formula in 25 of the 105 files that have formulas, and none in 56 of them. So treat "stale" as normal: it is the page telling you which figures to trust only after a full program has recalculated.

## 4. History: who changed what, and when

![The History panel: two entries, the second selected, its cell shown as before and after; Rewind and Checkpoint buttons](img/xls_guide/history.png)

Every change you make is added to a list **inside the workbook**, in a hidden sheet named `_door_history`. Each entry holds only the cells that changed (the value before, the value after), not a copy of the file, so the list stays small.

Press **History** (it shows how many entries there are) to open the panel:

- **Who and when, as recorded.** Each entry shows the name typed in **Your name** (blank becomes "unknown") and the time. **The time is what your computer's clock said when you made the change. It is not proof of when it happened**, and the name is whatever was typed. Whoever can edit the file can edit its history too: it is a convenience, not proof.
- **The page checks the list** when it opens a file that already has one, and says "verified". If an entry does not match its neighbours it says which entry and why: "The history carried in this file does not verify... It is left as it is; edits are not recorded in it." Your edits are still made; they are just not added to that list. **Save a clean copy** (below) starts a fresh one.
- **Click an entry** to see its cells, before and after. With a cell selected, **"Story of C4"** under the buttons lists every recorded value that cell has had, by whom, and "(typed over a formula)" where you typed a number over a formula.
- **Rewind to after this entry** puts every cell changed since then back as it was at that point. It is made as **a new entry at the end**: nothing is deleted, the earlier entries stay, and Ctrl+Z undoes it. (An entry that was squashed into a checkpoint, below, cannot be rewound to.)
- **Size line.** "Size: 0.9 KiB of 512 KiB, 2 of 1000 lines." A single-cell change costs about 450 bytes on this list (measured: 100 single-cell changes made 44,974 bytes), so the limit is roughly 1,000 changes. Over the limit, the page says so and offers a checkpoint. It never shrinks the list on its own.
- **Checkpoint up to this entry** squashes the entries up to the chosen one into **one** entry that holds their net change. Newer entries are kept as they are. What is lost, and the page says so: going back to a point inside the squashed range, and each squashed entry's own name and time. Ctrl+Z undoes it.
- **Save a clean copy** downloads `(name)_clean.xlsx`: the workbook **without** the history sheet, and with every piece of text no cell uses any more emptied (for example the old word an edit replaced). Use it before you share a file with someone who should not see the earlier figures, **because the list keeps the old values**: deleting a number from a cell does not remove it from the history. Your open page is unchanged, and the next change starts a new list. What the clean copy does **not** claim: that no other part of the file mentions an old value (document properties, chart caches, comments and printer settings were not searched).

## 5. Download, and open it in Excel, LibreOffice Calc or WPS

Press **Download .xlsx**. The file is named `(name)_edited.xlsx` (or the original name if nothing changed). Once there are changes the page says it is downloaded **"with its history inside"** and reminds you "To share without the history, use Save a clean copy."

- Open it as you would any workbook: double-click it, or open it from Excel, LibreOffice Calc or WPS Spreadsheets.
- **What was checked:** LibreOffice Calc 24.2 opens the downloaded files, and its own recalculation agrees with the page's figures on the formulas the page works out; openpyxl and python zip tools read the files back, find the same cell values and the history sheet marked very hidden, and find every part the page did not name byte-for-byte equal to your original.
- **What was not checked: Microsoft Excel and WPS Spreadsheets were never run on these files.** Open one in your program and look at the figures that matter before you rely on it.
- A changed sheet is stored less tightly than the program that made the file would store it. On 27 larger test sheets the changed sheet part was about 1.4 times the size. The figures are the same; the file can be somewhat bigger.

Measured on the public test set (479 files, mostly written by Excel; 404 opened here, the rest refused with the reasons in section 1): on the **389** files that took changes, every part the page did not name was byte-for-byte unchanged, undo returned the original exactly, and the history verified. These are small test files; they are not a sample of large business workbooks.

## 6. It works offline, and nothing is uploaded

- **Nothing leaves your device.** Your workbook is read by the page on your computer and handed back by the download. In the test, the page made 12 requests, all of them fetching its own files from its own address, and none to anywhere else; its code contains no code that sends a file. There is no account.
- **Offline:** open the page once while you are online. After that it keeps working with the network off. Tested: after the first load every file the page needs was stored, the web server was then stopped, and the page reloaded, opened a workbook and took a change with its history.
- The **Guide** link at the right end of the bar opens this guide in a new tab. That is a normal link: it goes to the internet only when you click it.

## 7. Limits, in plain words

- **No inserting or deleting of rows or columns.** Doing that means rewriting every formula that points past it; it was left for a full spreadsheet program. To add a line, type under your data.
- **No formatting, no charts, no pivot tables.** You cannot change colours, fonts, widths, number formats, merges, validations or conditional formats here, and cannot create a chart or pivot table. What the file already has stays exactly as it is (the "Kept as is" line). The grid shows the values as stored, and dates as year-month-day; the file's colours and column widths are not drawn. There is no copy and paste, fill or selecting a range of cells.
- **A formula the page cannot work out is marked stale** (section 3), and a recalculation by a full program is still needed.
- **Big files are refused** with a hand-off: the file, or its first sheet, may be at most 32 MB. On a made sheet of 60,000 rows by 8 columns (16 MB of sheet), one change took about 1.2 seconds. A phone was not measured.
- **Excel and WPS were not run.** The checks used LibreOffice Calc, openpyxl and zip tools (section 5). A few of the 479 test files could not be loaded by LibreOffice even before any change, and in one file with a pivot table LibreOffice showed different content at the new row; that one was not explained.
- **The history is a convenience.** The time is your computer's clock, the name is typed, and anyone who can edit the file can edit the list. It is not proof of who or when.
- **Macros, old `.xls`, `.xlsb` and password-locked files are not opened** (section 1).
- The test files are small test workbooks, mostly written by Excel. No claim is made about many users at once, about very large workbooks, or about files this page has not seen.
