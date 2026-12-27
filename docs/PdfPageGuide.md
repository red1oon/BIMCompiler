# The PDF page: your own PDF, changed where it stands, checked, organised, and into the books

**▶ Watch:** [PDF editing with history](https://youtu.be/s5vebdFe3qw) (2:00) · [Editing basics](https://youtu.be/xexZGmV5i8s) (1:58)

*For anyone who works from PDFs and spreadsheets: an owner, a bookkeeper, a site clerk. Nothing to install, nothing uploaded.*

The PDF page opens a PDF in your browser and lets you change it **right on the page**: a figure, a word. Where the page understood a table, its totals follow your change, as in a spreadsheet. You can put the pages in order, take the file away as a PDF or a spreadsheet, and, if you keep books in our ERP, drop the file onto it to make a draft document. Every page here says it itself: **nothing you open is uploaded**; the file stays on your device. These are open-source prototypes.

| To do this | Go to |
|---|---|
| Open a PDF, change it on the page, organise its pages, take it away as a PDF or a spreadsheet | **PDF**: [red1oon.github.io/bim-ootb/pdf](https://red1oon.github.io/bim-ootb/pdf/) |
| Give any spreadsheet a memory: who changed what, go back, merge two copies | **Sheet history**: [red1oon.github.io/bim-ootb/history](https://red1oon.github.io/bim-ootb/history/) |
| Turn a marked PDF or spreadsheet, or an e-invoice, into a draft document in the books | **The ERP**: drag the file onto it (section 7) |

## Before you start: what you need

- **A current web browser:** Chrome, Edge, Firefox or Safari.
- **A spreadsheet program, to open the `.xlsx` the page gives you:** Microsoft Excel, LibreOffice **Calc** or WPS Spreadsheets. On Linux, check that LibreOffice includes Calc: some installs carry only Writer, which cannot open a spreadsheet (on Ubuntu or Debian: `sudo apt install libreoffice-calc`). Checked so far in LibreOffice Calc 24.2: the figures, the recalculated formulas and the hidden tabs all come through. Excel and WPS have not been checked yet.
- **For a password-locked PDF, its password.**

## 1. Open a PDF

![The PDF page before a file is open: both samples in the middle, Guide and README at the right of the bar](img/pdf_guide/start.png)

1. **Open a PDF** (or drop one on the page). No file to hand? Press **Try a sample report** or **Try a sample invoice**: both are in the middle of the empty page.
2. The page is drawn exactly as the file has it, page by page. **Find text** shows how often a word appears and where; an outline, if the PDF has one, jumps to a page.
3. **A password-locked PDF** asks for its password in the page (Cancel lets the file go). It is shown and read, but not changed: saving an edit would remove its protection, so an edit is refused in those words. *Download PDF* of an unchanged locked file gives back exactly the file you opened.
4. **Guide** and **README** sit at the right end of the bar. **✕ Close file** returns to the empty page; if you have changes not yet downloaded, it asks first: "Close without saving? Your edits are kept only in a download." Every panel has its own **✕** (and **Escape**) that puts the page back as it was.

## 2. Change a word or a number where it stands

**The page you see is the page you change.** Double-click a word or a number (on a touch screen, tap it), type the change, press **Enter**; **Escape** cancels. Only that spot is rewritten, inside the same PDF; pictures, logos and the rest of the file stay as they were. A number is printed the way its column prints numbers: the same decimals and thousands commas, and in the same style as the document (`1,234.56` or `1.234,56`; a figure with a currency mark such as `RM 12.34` keeps its mark).

**Locked** spots say why when you point at or tap them. The reasons you will meet:

| You see | Why |
|---|---|
| **Thai text** (and the other shaped scripts) | the page cannot write these letters back; they can be read, found and taken to a spreadsheet |
| **A picture** | its pixels are kept exactly as they are |
| **The hidden text of a scan** | it is not drawn, so changing it would not change what the page shows |
| **Rotated or skewed text** | it is not offered for changing |
| **Text drawn from a shared block** | the same block is used in several places, so it is not changed in one |

**The red "font not same" box.** A PDF often carries only the letters it printed. If your new figure needs one the file's font does not have, the page writes it in the closest font it can find and draws a red box saying so (you can see one in section 3's first picture). *Accept* keeps it; *Undo* puts the old text back. The box is only on your screen, never in the PDF.

**Undo and Redo:** **Ctrl+Z** / **Ctrl+Shift+Z** (**Cmd** on a Mac) or the buttons. One Undo takes back a change and everything that followed it.

## 3. Totals follow, as in a spreadsheet

Where the page understood a table, a total **is a formula**: change a figure and the cells that depend on it follow, in one step, and are lit for a moment.

![The sample invoice: the quantity changed from 2 to 3; the line amount, the subtotal and the total followed](img/pdf_guide/recompute_invoice.png)

- **On an invoice:** change a **quantity** or a **price**, and the line amount (quantity × price), the subtotal and the total follow. Change a **line amount**, and the subtotal and the total follow.
- **On a report:** change a figure, and its row total and its column total follow.

![The sample report: one figure changed; its row and column totals followed and are lit](img/pdf_guide/recompute_report.png)

- The arithmetic is exact (no rounding drift), and a figure is rounded only where the document itself rounds it.
- **A total that was already wrong is never repaired.** It stays as printed and is marked in red with the gap (for example `rows 40,393.44, gap 1.00`). A green mark means the total equals its rows.
- **Typing over a total** is allowed: it stops being a formula, and the history records that you typed over one.
- Click a total to see its formula; with a mouse, drag across figures to see their sum and count.

## 4. The grid

**Show grid** lays the table of the page you are looking at beside it, every figure in its cell. Point at a cell to light its place on the page; change a number there and the page follows. It says, in words, whether the page **adds up**, **does NOT add up** (naming the cell and both figures), or **was not judged** (no total to check). **Download .xlsx** gives the same table as a spreadsheet with its formulas.

## 5. Organise the pages

![Organise: a grid of the pages, the tools above, every step said in words](img/pdf_guide/organise.png)

Press **Organise**. The pages appear as a grid (a **− / +** control or Ctrl+wheel sets their size).

- **Pick pages:** click; Shift-click a run; Ctrl/Cmd-click to add or drop one; Ctrl+A for all. On a phone, tap.
- **Move pages:** drag them (a bar shows where they land); on a phone, long-press and drag; with the keyboard, **Alt+Left / Alt+Right**.
- **On each page:** rotate left, rotate right, delete. **Insert blank page** adds a page the size of its neighbour.
- **Extract** makes a new PDF of the picked pages; **Split...** cuts the file by ranges (`1-3, 5, 8-`), every N pages, or every page, and gives one `.zip`; **Add PDF** brings another file's pages in to merge.
- Every step says what it did ("Rotated page 2 right. 3 pages."); **Undo / Redo** work here too. Nothing is written until **Download**; **Done** returns to the page view, where you can still change the result and read it as a table.
- **An e-invoice stays an e-invoice:** rotating, moving or deleting pages keeps the invoice data inside the file ("The attached invoice data still lists every line."). Extract, Split and Merge make new files without it, and say so. Bookmarks or links between pages that cannot come along are also said, never dropped silently.

## 6. Codes on the page (a concept)

![The Codes panel: a MyInvois code read on the device, with the portal link shown, not opened](img/pdf_guide/codes.png)

If a page carries an invoice QR code, the **Codes** panel reads it on your device and says what it holds: a **MyInvois** validation link (Malaysia, with the invoice's UUID and a *Verify on the MyInvois portal* link), a **ZATCA** code (Saudi Arabia: seller, VAT number, time, total, VAT), a Swiss **QR-bill** or an **EPC** payment code. If the code and the printed page disagree, it says so: "The QR code says the total is 199.50; the page prints 189.50." It never says an invoice is "valid": only the authority's portal can, so it gives you the link.

**This is a concept.** It was never tried on a real MyInvois or ZATCA invoice, it does not check validity or cancellation, and India's GST code is not read. A QR code holds no lines: it checks the header and the total only.

### Point at any code: see where it goes before anything opens

![A made delivery letter: the pointer rests on its QR code and the bubble, opened below the code clear of the letter's text, shows the whole address - plain http, a bare IP number, a user name before "@" - with the link opened only by a click](img/pdf_guide/code_bubble.png)

A QR code in a PDF is a link you cannot read with your eyes, and a phone opens it in one tap. On this page, **rest the pointer on any code** (or tap it on a phone) and a bubble says what it holds **before anything opens**:

- **A web address:** the whole address and the site it really goes to, with plain facts a lure tends to hide: *plain http, not https*; *a bare IP number, not a name*; *a user name before "@", so the site is not what it seems*; *letters from another alphabet that look like familiar ones* (it shows how the name reads).
- **A payment code** (DuitNow and the EMVCo family): who gets the money, the amount, and whether the code's check digits match. A code whose amount was changed says *"the code was damaged or altered"*.
- **A Wi-Fi code:** the network name; the password stays hidden until you press **Show**.
- **A contact card, an e-mail, a phone number, a text message, a map point, plain text:** what it holds, in words.
- **Anything else:** *"a code this page does not know"*, with its raw text to copy.

Pointing opens nothing and sends nothing: a link opens only when you **click** it. The bubble states facts, not a verdict on a site; it does not check who owns a bank account (your bank app shows the real account holder before you pay), and it does not catch every lure.

## 7. Into the books: drop the file on the ERP

![A PDF carrying its own invoice data, dropped on the ERP: a draft supplier invoice, In Progress, nothing posted](img/pdf_guide/erp_draft.png)

The ERP is a browser twin of iDempiere. A file dropped on it becomes a **draft** document in the standard window, the file attached; **nothing is posted** until you press Complete yourself, as with any document typed by hand.

- **An e-invoice that carries its own data** (Factur-X / ZUGFeRD, the European standard) drafts from that data: supplier, number, date, every line. Nothing to mark. A supplier invoice keeps the tax printed on it when your books hold that rate; otherwise it is refused in words: "Your books have no tax at 19 %: add it in the Tax window, then drop the file again."
- **Any other PDF or a spreadsheet** is first **marked** on the PDF page: press **Mark for the ERP**, press a role (customer or supplier, date, number, the lines...), then the printed text it belongs to. The last line says "Ready for the ERP" or what is missing. An invoice that runs over several pages is marked page by page: choose the page in the panel ("You are marking page ..."), press the columns on the page where the lines start, then press **This page continues the table** on each later page - the page finds the same columns there by where they sit. A first page that holds only the header can be marked too. Download it, then drop the downloaded file on the ERP.
- **If a QR code is on the page,** the drop checks it against the draft (section 6): a code that contradicts the total is refused.
- **The older File it page** (in the bar) still files the sample invoice workbook into the books; it is being retired in favour of the drop.
- **Refusals are in plain words**: an invoice that does not add up, one between two parties neither of which is your organisation, a new supplier the books cannot make without its country, and so on. Nothing is written when a drop is refused.

## 8. Run it with no internet

![The README panel: how to run the pages offline, what you need, links, prior art and credits](img/pdf_guide/readme.png)

Open the PDF page once while you are online and it keeps working with the network switched off. For a computer that is never online, download the files once, start a small web server (Python or Node), and open `http://127.0.0.1:8000/pdf/`. The **README** button on the page has the steps for Windows, macOS and Linux, the important links (including iDempiere itself), the libraries and their licences, and what is still a concept. The same text is the [README on GitHub](https://github.com/red1oon/bim-ootb/blob/main/pdf/README.md).

## 9. The history inside your file

Every change is recorded: the cell, the value before, the value after, and when. An undo is recorded too.

- **On the PDF page:** under *History*, type a cell (for example `D10`) and press *Story*, or click a cell, to see every value it has had.
- **It travels inside the file.** The PDF you download carries its history inside it; the `.xlsx` carries it in a hidden sheet. Open either one again later, on any device, and the history continues.
- **Tampering is named.** If the history was edited by hand, or a figure in the PDF was changed without being recorded, the page names the entry or the cell, and both figures.

<a id="6-sheet-history-any-spreadsheet-gets-a-memory"></a>

## 10. Sheet history: any spreadsheet gets a memory

Works on any `.xlsx`, from Excel, WPS or the PDF page. No add-in needed.

1. **Open a workbook (.xlsx)** and type **your name** (or press *Try a sample workbook*). It is a typed name, not a signature.
2. **Stamp** records what changed since the last stamp, inside the workbook; *Download the workbook* keeps it.
3. **Go back** to any step; **the story of a cell** shows every value it has had, who stamped it and when.
4. **Merge another copy:** edits on different cells are combined; where both changed the same cell you see both and choose.

## 11. A report printed by the ERP

The ERP's **Excel Report** pill runs a report (two Thai samples are built in) and prints it as a PDF. That PDF opens on the PDF page like any other and can be changed there. In the printed report, `####` means a number too wide for its column; a long text runs into the empty cells beside it, as in a spreadsheet.

## Limits (stated plainly)

- **Totals follow** on documents where the page understood the table; on many real PDFs it finds no table it can prove, and then nothing follows.
- **Marks for the ERP** can be made on any page and a table can continue over later pages (all pages must print their figures in one style, 1,234.56 or 1.234,56). The marks over several pages travel in the PDF; Download .xlsx carries none. This was tested on invoices made for the purpose and on 90 public invoices: none of those 90 reaches "Ready" beyond the 2 it reached before, because most print the quantity with a unit ("20 Stk"), which the page cannot yet read as a quantity. Pre-filled marks are proved on the sample invoice, not on real ones.
- **Codes on the page** are a concept (section 6). The bubble was tested on codes made for the purpose and on public sample documents, not yet on real lures; on a long document the Codes line counts the pages as it searches ("page 12 of 70"), and each code's bubble works as soon as that code is found. The bubble opens beside the code where that covers no text of the page, else below or above it.
- **Not yet checked:** Excel and WPS opening the saved `.xlsx`; a real drag of a file from your file manager onto the ERP; marking on a phone; dropping a PDF on the ERP with the network off.
- **A digital signature** in a PDF is broken by any change: the edited file is a revision, not the signed original.
- **The ERP runs on demo books** with one fixed demo login.
- No claim is made about many users at once, about very large files, or about e-invoice compliance.

*Built with pdf.js (Apache-2.0), pdf-lib (MIT), jsQR (Apache-2.0) and SheetJS, used unmodified; report PDFs are written with PDFKit (MIT) and open-source fonts (SIL OFL). The README lists each with its licence.*
