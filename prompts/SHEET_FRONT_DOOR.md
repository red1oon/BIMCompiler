# ⚠ DO NOT REMOVE — SHEET FRONT DOOR ('resume killer'): the user's own PDF or spreadsheet is the way in to the ERP
# Scope: TWO products that meet through a FILE - (1) the PDF handler (one browser page: read, check, edit in place, remember; with Sheet history beside it) and
# (2) the ERP drop-in (a qualified PDF / spreadsheet dragged onto the Kernel ERP becomes a DRAFT iDempiere document by legacy's own rules). The File it page and
# the menus' File it action are being retired. Spec first (a numbered section here BEFORE code), witness first, EXTRACT ONLY.
# READ THE LOG after every run (§-tagged lines); the exit code is not evidence.
# Code: bim-ootb `pdf/`, `erp/overlay/door_drop.js`, `erp/sheet_door.js`, `erp/sheet_history.js`, `erp/sheet_addin/`. This file: the resume block, then dated spec + results sections.

## ▶▶ RESUME HERE — call sign **'resume killer'** (CONSOLIDATED 2026-12-02: the stale parts of the earlier block are archived verbatim in `prompts/archive/SHEET_FRONT_DOOR_resume_block_2026-12-02.md`; read this block, then the sections it names)

### State in one paragraph (what is live on https://red1oon.github.io/bim-ootb/, 2026-12-02)
The PDF page (`/pdf`) edits text and numbers where they stand, totals follow, undo, phone layout, Organise (merge / split / rotate), **a bubble on any QR code that says what it holds (§49)**, and **"Mark for the ERP" on ANY page with a table that continues over later pages (§50)**; Download PDF / .xlsx. Sheet history (`/history`). The ERP drop: a marked PDF or workbook, a PDF that carries its own invoice data (§40) or a MyInvois file (§48) becomes ONE draft invoice (In Progress, nothing posted), the file attached. The e-invoice lane has its own file (`prompts/EINVOICE_MY.md`, 'resume e-invoice'). Films 1-5 and 7 (EN + MS) are accepted, in `~/Videos`, never pushed. The File it page and menus' File it action still exist and are to be DELETED after the file's identity is on the attachment.
**Key measured facts to carry:** the work-to-zero list of 2026-12-01 (code bubble progress / placement / title / wording, the prior-art search §49.6, the sweep of this machine's PDFs §49.8) is DONE; marks on any page is built and live but **Ready stays 2 of 70 public invoices** (§50.8) - page count was not the binding gate; **a quantity printed with a unit is NOT shown to be real demand through marks** (0 of 7 here; the 36 German files that print it already draft from their XML, §50.9-50.10).

### ▶ 2026-12-02 LATER: NEXT items 1 and 2 are DONE (§53.3: file identity on the attachment, W-DOOR-DROP P11; the offline promise FAILED and is fixed, W-DOOR-OFFLINE; bim-ootb PR `feat/door-file-identity`). Item 3 is ⛔ BLOCKED on one question (§53.3). Still undone from item 1: updating a draft from an edited copy (slice B), then deleting the File it page. The list below is the earlier ranking, kept for its text.
### ▶ NEXT (ranked by the coordinator 2026-12-02; the owner picks) - note: sources for "what users value" are in §51
1. **The same file dropped twice makes two drafts** (a PDF with no printed document number): put the file's identity on the attachment - same file again = "already drafted", an edited copy = update, a completed document = refused (§25, §29.1, §33.4). A known live defect, small. Unblocks deleting the File it page.
2. **Verify the offline promise:** a PDF drop on the ERP with the network OFF (the lazy PDF reader files are not precached - listed "not tested" below). Offline / air-gap is what we sell; check first, fix only if it fails.
3. **A layout remembered per supplier** (§33 "later"): today every invoice is marked from scratch. Ask a real user first whether the tedium is real.
Lower: real Excel / WPS / LibreOffice reading the saved .xlsx (never run) · scanned PDFs (no text is refused; OCR clashes with "no AI inside" - ask the owner before touching) · a second document kind (the generic engine of §33, only when asked) · deleting the File it page (after item 1).
4. **EDITING LIMITATIONS - the gap users name most (§51: 81% put it in their top 3 PDF frustrations); the full list and a proposed order are §52.** The biggest: the editor covers **page 1 only**. This is an OWNER decision (it is the mainstream basics list); nothing is started.
**PARKED by measurement (§50.9-50.10):** quantity with a unit, and marking a PART of a cell (number inside a longer cell 64/70, country 65/70) - both counted on files that already draft from their XML. Build them when a real invoice PDF WITHOUT XML needs them (the owner's own supplier invoices, counted by number only); the cheap design is known (read the number, keep the unit word - the extraction tools do the same; the draft PR #3558 holds a unit table).
**Owner decisions - AWAITING A SPONSOR (owner 2026-12-02: "the last decisions await sponsor as what we done is good basis"); do not chase them, do not build the editing basics until a sponsor decides:** a row for the 6 real QR codes of a kind the page does not know (§49.8; the kind is not named, §17) · an optional FILM 7 rc2 so the film matches the live bubble · the mainstream wants that are NOT ours today - e-sign, compress, fill forms, PDF-to-Word (§51) and the editing basics of §52 (edit beyond page 1, add text, move / resize / insert pictures): do we stay a niche tool or add the basics, and in what order?

### What this lane is
**Two products that meet through a FILE** (§27, §29). (1) **The PDF handler** - one page, alone, light, works with the network off: open a PDF, edit its
text where it stands, totals follow like a spreadsheet, history travels inside the file; it SAVES, and it never talks to the ERP. (2) **The ERP drop-in** -
a file MARKED on that page and DRAGGED onto the Kernel ERP becomes a DRAFT document in the standard iDempiere window, the file attached. The ERP stays the
legacy twin and gains no viewer; the drop is an overlay. The selling point is *"fast ... light, easy, air-gap ops"*, never a novelty claim.
**The vision was reviewed cold (§33): SOUND, with four changes** - the overlay may change only the STAGED import row; the engine goes generic (legacy's import
table + process, `AD_ImpFormat`) when a SECOND document kind is asked for; Factur-X is a later INPUT, not our format; a partner printed by NAME gets "Use
<Name>" (built). Do not re-open the review; build on it.


### Where it stands (each line has its RESULT section)
| Piece | Does today | Sections |
|---|---|---|
| **PDF page** `/pdf` | edit text and numbers on the page; totals follow; locked text says why; PDF 1.5+ files editable; undo; phone layout; Organise; **QR code bubble**; **Mark for the ERP on any page, a table over several pages**; Download PDF / .xlsx; sample invoice | §18, §20-22, §26, §28, §30, §34, §41, §43, §49, **§50** |
| **Sheet history** `/history` | any .xlsx gets a memory: stamp, a cell's story, rewind, merge | §14, §16 |
| **ERP drop** (`erp/overlay/door_drop.js`) | a marked workbook or PDF (marks on any page), a PDF carrying invoice data, a MyInvois file -> one draft invoice (In Progress), the window by the dictionary, the file attached; OK dialog before a new partner / products; "Use <Name>"; refusals in plain words | §29, §34.3, §40, §48, **§50.3** |
| **File it** `/file-it` + the menus' File it | still live, stops at a draft (§24); **to be DELETED** (about 1,900 lines, §29.4) AFTER the file's identity is on the attachment (§33.4) | §24, §29.1 |
| Guide · README | PdfPageGuide (marking incl. pages, the code bubble, limits) and `pdf/README.md` are current as of 2026-12-02 | §16, §44, §49, §50 |
| Films (`~/Videos`, never pushed) | 1-5 and 7 (EN + MS) accepted; plan `prompts/FILM_KILLER_FRONT_DOOR.md`; FILM 7 predates the bubble placement fix | §28, §47, §49.3 |

### ⚠ LIMITS of what is live (read before claiming anything; detail §34.4, §50.8)
- **Pre-fill proved on the MADE sample invoice only.** This machine holds 164 unique PDFs, only 18 commercial (§36); `DoorMarks.suggest` pre-fills 0 real files. **Hand-marking to "Ready" on the 90 public invoices: 2 of 70** (before and after marks on any page, §37.1, §50.8); the stops are the reader's, not the page count.
- **Invoices only** (customer or supplier side). **Marks over several pages** work on made invoices (W-MARKS-PAGES, W-MARKS-PAGES-PAGE, W-DOOR-DROP P10), travel in the PDF only (a .xlsx carries none), and need ONE number style (1,234.56 or 1.234,56) across the pages. A hand-made WORKBOOK with 1.234,56 is still MISREAD by the engine's `dec()` (`erp/sheet_door.js`).
- **The page cannot tell quantity from price** (symmetric): it pre-fills only the subtotal, the amount column and the line rows, and asks for the rest. **A quantity printed with a unit ("20 Stk") is read as text**, so it cannot be marked as a Quantity (editable as text; totals do not follow it).
- **Dates are stricter than legacy**: a day that does not exist, text beyond the pattern, and a two-digit year are refused in words (legacy's `ImpFormatRow.parseDate` is lenient and rolls over). It is the door's own pre-check; nothing of legacy's import was changed.
- **Unmarked currency = the default price list's currency**, without a word. Price and Amount are optional; the verdict then says "Not checked".
- **A marked PDF with no history is accepted** (the page is read again anyway); a broken or mismatched history is refused.
- **A PDF with no printed document number can be drafted twice** until the file's identity is on the attachment (NEXT item 1).
- **The code bubble** states what a code holds, never "valid" or a verdict on a site; tested on made pages, public documents and this machine's PDFs (6 real codes, all of a kind no row knows), NOT on real lures; a real BarcodeDetector was not exercised (headless has none).
- **Live witness runs are clean**: W-DOOR-DROP live (incl. P10), W-MARKS-PAGES-PAGE live PASS 5, W-CODE-BUBBLE live PASS 20.
- **Not tested:** a real drag from a file manager; real Excel / WPS / LibreOffice reading the saved .xlsx; marking on a phone; a PDF drop with the network off (the lazy PDF files are not precached); password-locked PDFs.

### Owner rulings that bind (dated, verbatim where short)
- Two stages: standalone first, the ERP when the user chooses (2026-11-27). History belongs in the file. Clean-room: never read KillerPDF's (GPLv3) source; never copy anything of iLovePDF's. **The yardstick is iLovePDF's 33
  public tools** (owner 2026-11-29: *"The free iLovePDF is the one i was referring to as KillerPDF"*; table and our count in `PDF_EDITOR.md` §2).
- One page, edit where understood, keep the original around it; a missing glyph takes the closest font with a red "font not same" box and Ctrl-Z (2026-11-28).
- **No novelty claim** until a prior-art search is done; a first look is §29.9 (drop-to-draft, Factur-X and zonal OCR all exist). Sell fast / light / easy / offline.
- **Totals behave like Excel** (2026-11-28, §30): *"it is intelligent in predicting and knowing what formulas are behind"*.
- **File it stops at a draft** (2026-11-28): what comes through the door is an unposted source document, by the same rules as a user in the window.
- **No scaffolding** (2026-11-28, §27): the PDF page is the door; a qualified file may be dropped on the ERP and becomes our UI shape at once; otherwise the
  ERP opens `/pdf` to sanitize it; *"save instead of file it. Then in iDempiere just drag the file into it"*. The menus' File it action goes too.
- **Master data on the fly, after a dialog** (2026-11-28, §29.6). **The legacy comparison for it is NOT required** (2026-11-29: *"need not have legacy check
  because prior we are sure our Kernel ERP docs are parity with legacy"*) - it stays printed as not judged, never PASS.
- **The file knows its ERP state: 'ERP drafted', 'ERP posted'; Unlock = the ERP voids the linked document**, started from the ERP or from the file after the
  notice "Unlock will mark document as void" (§25). Not specced.
- **"Just the PDF editor save as PDF or xlsx when dropped into Kernel ERP browser will open as normal respective document"** (2026-11-29) - built, §34; the films are not redone.
- **No Donate advert in the Kernel ERP** (2026-11-29). **Films:** two films; "ERP" is spoken as its letters; no still may crop through a line at its top edge;
  the lightbulb need not be shown; the install line sits below the prior-art credentials on the last card.
- Privacy: the owner's PDFs on this machine are measured by NUMBER only; no name, path or content in any commit, log, PR, film or card (§17).


### Open (carried from the earlier block; each line is still true unless a section above says otherwise)
- **With the owner:** §25 Unlock with the network off - wait, or free with a void pending (coordinator: wait) · §26.5 (2)-(5) for a Request on the draft
  (type, next-action date, close on Complete, port the Calendar) · the films' cover lines ("ONE PAGE / Editable where text is." · "INTO THE ERP / Drag the file in.").
- **From §34.4:** `§DOORDROP-NET pageRequestsToOtherHosts=15` in the full local run, not looked at; W-LOCAL-INSTALL has no mutant for a missing `pdf/` beside `erp/`; `witness_ci_tier.js` is red on main (before this work).
- **Seen, not looked at (§29.11):** the invoice line grid wider than its window; the attachment size shown vs stored; the login card defaulting to
  organisation `*` (a drop is then refused first). **Latent (§31.1):** two copies of "which accounting schemas does this client have" (`model_post.js` lacks
  two of legacy's conditions). A followed total may show a red font box when its bold subset lacks a digit (§30.4; kept: hiding a font change is worse).
- **Not understood:** one real hybrid PDF is refused ("object stream 2652 is missing", §26.3); U6 fails on two real multi-page files in `witness_pdf_mobile.js`
  with a list ("page 3 on screen, Read as sheet read page 2"); the Thai title of the sample report draws clipped at its top.
- **Older pending list, still true where not replaced above (OL-n = the 2026-11-28 morning list):** P3 free organise and sign (merge / split / fill, pdf-lib);
  P4 File it weight and offline (moot when the page is deleted; the ERP's own offline install remains); P5 an open file across pages; P6 real Excel never run, a
  WPS build that loads add-ins, LibreOffice; P8 the full prior-art search; P9 history internals (entry time outside the hash, one verifier, merge base, noisy
  formula results, `_door_break`, emoji); P10 ERP side (Account Viewer parity gaps, two workbooks into one set of books, demo books only); P11 none of this
  lane's witnesses runs in CI; P12 history-page grid limits; P14 WPS writes the OS user name into files.


### How this lane is run (what the two sessions learned - keep doing it)
- **Fable keeps the judgment** (review, design, the spec section); **Sonnet agents build** one bounded slice each (owner: "assign well scoped Sonnet agents").
  Spec section here BEFORE code; results under it; the coordinator RE-RUNS every witness itself (local, then the LIVE site) before a merge.
- **bim-ootb's bot auto-merges any green NON-draft PR**: builders open DRAFT PRs (`gh pr create --draft`), the coordinator marks them ready. bim-compiler has no
  auto-merge: `gh pr merge --squash`.
- A builder's brief must say: **run every step of the CI `fast-checks` job locally** (`.github/workflows/ci.yml`; the manifest round-trip runs as
  `node scripts/tests/witness_manifest_roundtrip.js --skip-c7 --skip-c9`); changed `erp/` runtime JS needs `node scripts/bump.js --changed --write` (a parity gate
  runs first) and `node scripts/gen_manifest.js --check`; `pdf/` is network-first (no bump). Worktrees: one per agent under `/tmp/wt-*`, deps by symlink
  (`ln -sfn ~/bim-ootb/node_modules node_modules; ln -sfn ~/bim-ootb/tests/node_modules tests/node_modules`; puppeteer in `~/bim-compiler/node_modules`), browser
  runs headless with `env -u DBUS_SESSION_BUS_ADDRESS`, never `git worktree remove --force`.
- **Made fixtures lie; real files do not.** Twice a green witness shipped a defect only REAL PDFs showed (a hybrid file written without its header; word gaps
  closing up). Before trusting an engine change: run it over the PDFs on this machine by COUNT only (the baseline engine pinned to a COMMIT, not `origin/main`),
  edit one thing per newly reachable file, and read the result with poppler and ghostscript (the probes are in the session scratchpad; rebuild them from §26.2).
- **A witness must be able to fail for the thing it names**: a guard needs a check timed to the await it protects (§20.7); "the form is there" is true under
  a stray panel (§31); a verdict with a not-judged claim says so (PASS-PARTIAL / INCONCLUSIVE). Mutants in child runs; a crash is not a kill.
- **Films:** the same `onepage/` pipeline; checks INK (a page still holds ink), BANNER, LIT, WIN (an ERP still holds its record), TOP, Z, T, K2, keys, links,
  credits, the white-sheet scan, `LIVE_EQ_MAIN` at both ends, `§VOICE_ERP`. The coordinator scans the finished file for blank sheets and looks at two frames.
  A film agent dies of a full context after about five builds: start a fresh one with a handover naming the worktree. Never kill by pattern.
- **Witness commands** (bim-ootb worktree): node `pdf/tests/witness_pdf_write.js` (`PDFWR_MUTANTS=1`), `witness_sheet_reader.js`, `witness_pdfed_p0.js`,
  `witness_pdf_history.js`, `witness_local_install.js`; browser `pdf/tests/witness_pdf_marks.js` (mutants on by default; the marked sample for other witnesses: `require('pdf/tests/marks_fixture.js').make()`), `pdf/tests/witness_edit_sheet.js` (`EDSHEET_MUTANTS=1`, `EDSHEET_URL=<live>`),
  `witness_pdfed_page.js`, `witness_pdf_write_page.js`, `witness_pdf_history_page.js`, `witness_pdf_mobile.js` (`PDFM_LIST=<file>` for local PDFs, numbers only);
  `erp/tests/witness_door_drop.js` (`DOORDROP_MUTANTS=1`, `DOORDROP_BASE=<live>`), `witness_sheet_door.js`, `witness_import_invoice.js`, `witness_file_it.js`,
  `witness_door_erp.js`, `witness_killer_usability.js`, `witness_acct_viewer.js`, `witness_ninja_pdf.js`; since 2026-12-02 also `pdf/tests/witness_code_bubble.js` (`CODEBUB_MUTANTS=1`, `CODEBUB_URL=<live>`), `witness_marks_pages.js` (node, `MARKPAGES_MUTANTS=1`), `witness_marks_pages_page.js` (real page, `MARKPAGESP_MUTANTS=1`, `MARKPAGESP_URL=<live>`), `witness_hand_marks_oracle.js` (`HM_CORPUS=<dir>` of the public corpus - re-fetchable from `pdf/tests/corpus_public_manifest.json` - and `HM_PAGES=0` for the single-page baseline); `erp/tests/witness_door_drop.js` case P10 (`DOORDROP_ONLY=P10`). Read the log, not the exit code.
- Docs publish only with `scripts/safe_gh_deploy.sh` (a fresh checkout first needs `git show origin/gh-pages:glassbowl_data.db > docs/glassbowl_data.db`).
  Independent PDF readers here: poppler (`pdftotext -raw`), ghostscript; no tool here writes PDF 1.5 files (the witness has its own converter).
- **Section map:** §0-§19 the first build (door engine, history, reader, menus, pages, phone, one-page editor, report engine) · §20 the code review · §21
  number cells · §22 + §26 PDF 1.5+ and real files · §23 / §25 / §27 owner direction · §24 File it at a draft · §28 no blank flash · §29 the ERP drop (29.4
  what the read found, 29.5 / 29.8 build specs, 29.7 / 29.10 results, 29.9 prior art, 29.11 the review film's findings) · §30 totals follow (30.3 the other
  formulas) · §31 the window host · §32 Donate · §33 the vision review · §34 marks on the PDF page + the ERP reads a dropped PDF (34.4 result and open list). · §35 the live P8 instrument · §36 reader levers measured (they stop) · §37 hand-marking reach · §38 the page as a standalone product · §39-§47 overflow rule, data inside a PDF, Organise, supplier tax, QR codes as a concept, README, recompute, Film 5 · §48 MyInvois drop (lane moved to `prompts/EINVOICE_MY.md`) · §49 the code bubble (49.1-49.9) · §50 marks on any page (50.1-50.10) · §51 what users value in PDF editing.

## 0. Why (owner, 2026-11-27)
The owner wants a harmless "Trojan horse": users start from what they already use, their own Excel or PDF, with a simple
promise like *Prepare an Invoice*, not from an ERP window. Owner: *"the entry point as simple as their own Excel, and they
install a script from us that extends their menu to begin work"* · *"Even to work on Libre Office or the Chinese clone of
MS Office. Even the Excel Ninja will be just a menu action bar."* · *"The AI extract info part can be a narrow OCR that feeds
such info into our ready template."* · *"Go with your best idea/s."*

Market read (sources in the 2026-11-27 session): free invoice makers (Zoho Invoice, Wave, Invoice Ninja), the free LHDN
MyInvois portal / e-POS, bill readers (Dext, AutoEntry, Hubdoc) and progress-claim tools (Payapps, Siteline) each own ONE
document and hand off. None ties the document to stock, purchasing, project and building in one user-owned file. In
Malaysia "prepare an invoice" alone is not a hook (MyInvois is free); the hook is *your own layout, offline, linked*.

## 1. Architecture (decided 2026-11-27, owner delegated the choice)
**The workbook is the contract. The engine is ONE program. Each spreadsheet host gets a THIN menu.**
- **Workbook:** the user's own sheets, plus hidden sheets `_door_tags` (the template: which cell is what, JSON) and
  `_door_ledger` (the signed op groups this workbook filed). Every host keeps hidden sheets, `.xlsx` and `.ods` alike.
- **Engine** (`erp/sheet_door.js`, browser + node, UMD): input = the template + the VALUES of the tagged cells only
  (`{ "B3": "JoeBlock", ... }`); output = `{ ok, verdict, reason, writes: [{cell, value}], checks, invoice }`. The engine
  never parses a file format and never touches a cell the template does not name. **The ledger is the host's:** after the
  commit it appends the kernel's signed journal entry (`ws_kernel` journalOf: hash-chained, digest-checked, `replay`-able) as one
  line to `_door_ledger` (the uncommitted op group is not the ledger: the commit assigns the record keys, §5).
- **Thin menu per host** does three things only: read the tagged cells, apply `writes`, show the verdict.

| Host | Menu mechanism | Engine runs |
|---|---|---|
| Microsoft Excel (Win/Mac/web) | Office web add-in (manifest + ribbon commands) | inside the add-in's web pane |
| WPS Office | WPSJS add-in (Chromium/CEF pane, `ribbon.xml` in Office customUI schema) | inside its web pane |
| LibreOffice | `.oxt` extension, menu in `Addons.xcu`, shim in LibreOffice's own bundled Python | **option (a):** the `.oxt` carries the engine's web files, its Python serves them on localhost, File it opens a browser tab, the result comes back as `writes` |
| Google Sheets | Apps Script add-on, HTML sidebar | inside the sidebar |

Rejected: VBA `.xlam` (Office blocks macros from the internet by default on Windows; cannot run the JS kernel);
a Python re-write of the engine for LibreOffice (a second implementation; one owner per responsibility).

**Twin + AD-layer law:** the door adds NO invoice logic. It fills `I_Invoice` rows and runs iDempiere's own
**Import Invoice** (AD_Process 207, `erp/processes/ImportInvoice.js`, verbatim port, W-IMPORT-INVOICE). Orders the same way
through Import Order (206). A template is data; a new layout is a new `_door_tags` entry, never code.

**Known limits (facts, not guesses):** Office on Windows runs add-ins on the old IE11 engine unless Office ≥ 16.0.13530 AND
the WebView2 runtime is installed; our kernel will not run there (fallback: open the workbook in the browser engine page).
How many Malaysian SMEs run such old Office is UNKNOWN — to be measured before any claim. MyInvois stays behind its research gate
(`RESUME_POS_KITCHEN_EINVOICE_OPS_PANELS.md` Thread 3); the door makes no e-invoice compliance claim.

## 2. Template format (`_door_tags`, JSON) — S1
```
{ "kind": "invoice", "docAction": "CO",
  "fixed":  { "issotrx": "Y", "doctypename": "AR Invoice", "iso_code": "USD" },      // constants of this template
  "header": { "partner": "B3", "date": "F3", "docno": "F2", "subtotal": "F20", "grandtotal": "F22", "status": "F24" },
  "lines":  { "from": 8, "to": 18, "cols": { "product": "B", "charge": "C", "description": "D", "qty": "E", "price": "F", "amount": "G" } } }
```
- `partner` → `I_Invoice.BPartnerValue`; `date` → DateInvoiced + DateAcct; `docno` → DocumentNo (blank = legacy mints one);
  line `product` → ProductValue, `charge` → ChargeName, `qty` → QtyOrdered, `price` → PriceActual (blank = the process prices
  it from the price list, legacy `line.setPrice()`), `description` → Description. A line row with no product and no charge is empty.
- `subtotal`: printed sum of the line amounts (pre-tax). `grandtotal`: printed total after tax. `status`: where the verdict goes.
- Write-back cells: `docno` (the filed DocumentNo) and `status` only.

## 3. Slice S1 — the engine (witness W-SHEET-DOOR, `erp/tests/witness_sheet_door.js`, node over the shipped seed)
Claims, written before code; each names the issue it exposes and can fail:

| ID | Claim | Issue it exposes | Falsifier |
|----|-------|------------------|-----------|
| D1 EQUIV | An invoice filed through the door gives the SAME C_Invoice + lines + Fact_Acct fingerprint (ids/timestamps stripped) as the same rows declared straight into I_Invoice and imported by AD_Process 207 | the door adds or loses invoice logic (twin breach) | mutant: swap qty/price columns |
| D2 LAYOUT | The same invoice in two different layouts (two templates, cells in other places) gives an identical fingerprint | the engine depends on a layout (template is not data) | mutant: one cell address hardcoded |
| D3 SUBTOTAL | Printed subtotal ≠ Σ line amounts (or a line's qty × price ≠ its printed amount) → refused, zero journal entries, the verdict names both numbers | a wrong sheet is filed silently | mutant: subtotal check skipped |
| D4 GRANDTOTAL | Printed grand total ≠ the ERP's computed grand total (tax by the twin) → refused, the transaction dropped, both numbers named | the sheet's tax and the books' tax disagree, unseen | mutant: grand total check skipped |
| D5 WRITE-BACK | `writes` touches only the `docno` and `status` cells; docno value == the filed C_Invoice.DocumentNo; a blank docno gets the minted one back | the door writes outside its tags or returns a wrong number | mutant: write docno to the wrong cell |
| D6 VACUOUS | No filled line rows → INCONCLUSIVE, no invoice, no journal | an empty sheet "passes" | — |
| D7 LEGACY ERROR | A partner that does not exist → no invoice, the status cell carries legacy's own I_ErrorMsg text | errors are swallowed or reworded | — |
| D8 FOREIGN ROWS | Pending I_Invoice rows not made by this filing exist → refused and named (legacy Import Invoice would sweep them in) | the door files someone else's import | — |
| D9 LEDGER | A filing is ONE signed journal entry; that entry as a workbook ledger line verifies, replays into a fresh kernel to the same fingerprint, and a hand-edited line is refused | the workbook cannot rebuild (or be trusted to rebuild) its books | tamper one field |

Verdict line per case: `§SDOOR-<case> verdict=PASS|FAIL|INCONCLUSIVE judged=N failed=M`. Mutants (`SDOOR_MUTANTS=1`) must
turn their named check FAIL in a child run; a crash is not a kill.

## 4. Later slices (specced, not built)
- **S2 LEDGER IN THE WORKBOOK:** `_door_ledger` holds the op groups; opening the workbook folds them into a fresh seed DB and
  reproduces the same C_Invoice fingerprint (claim: replay == original; falsifier: drop one op). The workbook becomes the project file.
- **S3 EXCEL SHIM:** Office web add-in manifest + ribbon (Mark my invoice / File it / Register / Run report). Witness: the shim
  only reads tagged cells and applies `writes` (a fake Office.js host in node), no other cell touched.
- **S4 WPS SHIM:** WPSJS ribbon; same fake-host witness. Note the reported ToggleButton argument-order difference.
- **S5 LIBREOFFICE SHIM:** `.oxt`, `Addons.xcu`, Python serves the engine page on localhost; same `writes` contract.
- **S6 NINJAEXCEL AS A MENU ACTION:** "Run report" runs the existing NinjaExcel engine and returns its figures as `writes`.
- **S7 MARK MY INVOICE:** the user clicks their own cells once to build `_door_tags` (no code per layout).
- **S8 NARROW READER (supplier bills):** known layouts only; each field carries its source box; the bill's printed
  sums must agree (same rule as D3/D4); for a purchase the price comes from the PO line (iDempiere CreateFromInvoice copies
  price, only qty is free), a differing printed price is flagged. Fixed text reader, no generative model at runtime.

## 5. RESULTS — S1 (2026-11-27, bim-ootb `feat/sheet-door`)
Command: `SDOOR_MUTANTS=1 node erp/tests/witness_sheet_door.js` (GardenWorld seed via `ws_kernel.load`, a fresh kernel per scenario).
Invoice used: customer C&W, Oak 2 x 61.75 = 123.50, Elm 3 x 10.00 = 30.00, subtotal 153.50; the oracle path (rows straight into
I_Invoice + AD_Process 207) filed it CO with grand total 153.5 (`§SDOOR-ORACLE direct ok=true journal=1`).
```
§SDOOR-D1 PASS 3/3 · D2 PASS 2/2 · D3 PASS 3/3 · D4 PASS 1/1 · D5 PASS 4/4 · D6 PASS 1/1 · D7 PASS 1/1 · D8 PASS 1/1 · D9 PASS 5/5
§SDOOR-MUTANTS killed=5/5   (M1 qty/price swapped→D1, M2 line start hardcoded→D2, M3 subtotal skipped→D3, M4 grand total skipped→D4, M5 docno to wrong cell→D5)
§SDOOR-VERDICT PASS judged=21 failed=0
```
Shipped log samples: `§SHEET_DOOR verdict=FILED ok=true writes=["F2","G24"]` · layout B `writes=["C4","A60"]` ·
`reason="subtotal: lines 153.50 != printed 153.51"` · `reason="grandtotal: filed 153.5 != printed 153.51"` ·
`reason="Import Invoice:  ERR=Invalid Country, ERR=No BPartner, "` (legacy's own texts reach the status cell).

**Findings (each found by a failing check, fixed on the door side, legacy cited):**
1. **Blank document number split the invoice.** Declaring the rows with the model save (= `PO.saveNew`) minted a DocumentNo
   for EACH I_Invoice row (`PO.java:3563-3584`), so legacy Import Invoice broke the sheet into one invoice per line
   (`ImportInvoice.java:674-680`). Legacy's spreadsheet path is the **Import Loader**, `ImpFormat.updateDB`
   (`ImpFormat.java:640-680`): a raw INSERT of the standard fields + UPDATE of the mapped columns, no `PO.saveNew`, DocumentNo
   stays NULL, all lines group into ONE invoice that `MInvoice` numbers. The door now inserts rows the Import Loader's way
   (`trx.insert`). Check D5 `minted-one` holds it.
2. **The ledger is the committed journal entry, not the op group.** The commit assigns `i_invoice_id` / `_uu` into the op
   fields, so the engine's pre-commit group differed from what was journalled. The engine no longer returns a ledger; the host
   keeps the signed journal entry. D9 proves that entry verifies, replays to the same books in a fresh kernel, and that a
   one-field hand edit is refused (`journal payload ... does not match its digest`).
3. **Witness blind spot caught by its own mutant:** M2 (line start hardcoded to row 8) first SURVIVED because layout B's range
   covered row 8. Fixed by moving layout B to rows 30-45 and putting a decoy cell just above every line range.

**Not yet:** no host menu exists (S3-S5), so `sheet_door.js` is not loaded by any page and has no sw.js entry yet; wiring
comes with the first shim. The status text is legacy's raw `ERR=` text; a plain-language wrapper must still show legacy's text
(twin L&F) — decide with S3. Old-Office share in Malaysian SMEs still unmeasured (§1).

## 6. Slice S9 — HISTORY: the spreadsheet's memory (spec 2026-11-27, before code)

### 6.1 Prior art (searched 2026-11-27; sources in that session's reply)
| Who | What it does | Where it stops |
|---|---|---|
| Excel **Show Changes** (365) | per-cell edits, who / when / before | **cloud-saved files only**; Microsoft says 365 days (older pages: 60); gaps in the timeline; not formats / charts / pivots / filters; edits by VBA or Office Scripts not logged; a reset on the web clears it for everyone; "save a copy" / replace the file empties it |
| Excel **Version History** | whole-file snapshots | cloud only, file-level, no per-cell story, no merge |
| Legacy **Track Changes / Shared Workbook** | old review mode | retired in favour of co-authoring |
| **Google Sheets** "Show edit history" (2019) | per-cell prior values back to creation | online only; skips added/deleted rows and columns, format changes and **changes made by formulas** |
| **LibreOffice** Track Changes | records value edits with an auto comment | **turning recording off accepts and erases them**; no formats; cannot be printed or exported to PDF |
| Spreadsheet Compare (Office Pro Plus), xlCompare, SheetDelta | diff two files | two files at a time, no running history, no proof |
| xltrail, "Git for Excel" | git-backed workbook versions | needs git / a server, developer audience |
| ClusterSeven-class EUC control platforms | enterprise spreadsheet change monitoring | regulated-enterprise products, server-side |

**The gap no one fills:** a history that lives **inside the file**, works **offline in every spreadsheet program**, cannot be
edited unnoticed (hash chain), can **replay the sheet to any moment**, and **merges two emailed copies** showing conflicts instead
of overwriting.

### 6.2 Design (decided 2026-11-27, owner delegated)
- **Snapshot diff, not keystroke events.** The host gives the engine the sheet's cells (value + formula) at each recording point
  (save, close, or the user's "Stamp" button); the engine diffs against the last recorded state. Every host can read its cells;
  event APIs differ per host. A diff also catches changes made by macros, paste and formulas (the blind spots in 6.1).
  Cost: edits between two recording points fold into one step (stated limit). A host with good events (Excel) may record more
  often; the entry format is the same.
- **One entry format with the ERP journal.** Each entry = the kernel journal shape (`seq, actor, at, meta, ops, opsDigest,
  prev, hash, payload.ops`), hashed the same way, so the kernel's own `verifyJournal` verifies a sheet history. Ops are
  `CELL_SET { sheet, cell, before:{v,f}|null, after:{v,f}|null }`. Kept in the hidden sheet `_door_history` (separate from
  `_door_ledger`, which only the ERP replays).
- **Entry 1 = the genesis snapshot** (every non-empty cell), so any moment can be rebuilt from the file alone.
- **Who:** the name the host reports. Not a signed identity until the kernel's signing (W-SIGN) is wired. Stated, not claimed.

### 6.3 Claims (W-SHEET-HISTORY, `erp/tests/witness_sheet_history.js`, real workbook `erp/ninja_sample.xlsx`)
| ID | Claim | Issue it exposes | Falsifier |
|----|-------|------------------|-----------|
| H1 RECORD | An entry lists exactly the changed cells (value or formula, added, cleared) with before/after; unchanged cells absent; no change → NO-OP, no entry | history misses or invents edits | mutant: cleared cells dropped |
| H2 FORMAT | Every history line passes the kernel's own `verifyJournal` (one verifier for ERP + sheet history) | a second, divergent log format | — |
| H3 TAMPER | A hand-edited before/after is caught (payload digest); a deleted entry is caught (chain) | history can be rewritten unseen | mutant: digest check skipped |
| H4 AS-OF | Replaying the first N entries gives exactly the sheet as it was at step N, for every N | time travel is wrong | mutant: off by one |
| H5 CELL STORY | A cell's story lists every value it had, in order, with who and when | per-cell history incomplete | — |
| H6 MERGE | Two copies forked from one history: edits on different cells combine; the same cell changed differently on both sides is a CONFLICT showing both values, neither overwritten; the same change on both sides is not a conflict | version chaos, silent overwrite | mutant: side B wins silently |
| H7 TYPED-OVER | A formula replaced by a typed number is flagged (`typedOverFormula`) — the most common "sheet doesn't add up" cause | the checker misses hardcoded overrides | mutant: diff ignores formulas |
| H8 COST | Genesis and per-step time and history bytes are logged (§ line) on the real workbook | unmeasured weight (PERF BUDGET) | — |

### 6.4 RESULTS — S9 (2026-11-27, bim-ootb `feat/sheet-history`)
Command: `SHIST_MUTANTS=1 node erp/tests/witness_sheet_history.js` on the real `erp/ninja_sample.xlsx` (3 sheets, 114 cells,
BACKUP!B9 = SUM(B5:B8) = 541.02), read with the ERP's own SheetJS build.
```
§SHIST-H1 PASS 5/5 · H2 PASS 2/2 · H3 PASS 3/3 · H4 PASS 1/1 · H5 PASS 2/2 · H6 PASS 5/5 · H7 PASS 1/1 · H8 PASS 1/1
§SHIST-MUTANTS killed=5/5  (cleared cells dropped→H1, digest unchecked→H3, as-of off by one→H4, side B wins→H6, formulas ignored→H7)
§SHIST-COST cells=114 genesisMs=5 stepMs=[0,0,0] historyBytes=15579 genesisBytes=14084 fileBytes=24938 heapMB=7
§SHIST-VERDICT PASS judged=20 failed=0
```
- H2: the kernel's own `ws_kernel.verifyJournal` verifies the sheet history: ONE verifier for ERP journal and sheet history.
- H3: a changed before-value, a removed entry and a changed "who" are each caught at the exact entry.
- H6: two copies of one history merged: C5 (copy A) + C6 (copy B) combined, B8 changed to the same value on both = no
  conflict, B7 changed to 11 vs 22 = ONE conflict showing both, merged sheet keeps the base value; unrelated files refused.
- H7: the one formula overwritten by a typed number (B9: =SUM → 600) is flagged, nothing else.
- Witness slip found and fixed (not an engine defect): the first run's "add a note in D2" was wrong, D2 already held a date;
  the engine reported it truthfully. Moved to F2 (outside the used range) with a check that it was empty.

**Cost and the host limits it implies (for S3-S5):** ~123 bytes per cell for the genesis entry (14,084 B / 114 cells), so a
100,000-cell sheet's genesis is in the order of 12 MB (extrapolated, NOT measured). An Excel cell holds at most 32,767
characters, so the `_door_history` writer must split one entry across cells (one entry per row, chunks across columns) — a
shim-side requirement, to be witnessed with the first host. A step costs only its changed cells (3 steps here: 1.5 KB total).

## 7. Slice S10 — REPORT READER: a PDF report becomes a checked sheet (spec 2026-11-27, before code)
Build-order step (1) of the ▶▶ block, together with `PDF_EDITOR.md` §4.1 (P0). Code: bim-ootb `pdf/report_reader.js`, witness
`pdf/tests/witness_sheet_reader.js` (W-SHEET-READER).

### 7.1 Measured before the design (2026-11-27)
- **The proof file** is the NinjaExcel trial balance: `parity_tb.xlsx` run by the report engine on the GardenWorld twin for
  2003-01-01..2003-12-31 and printed by `ninja_pdf.js` (PDFKit). That engine lives on bim-compiler `origin/ninja-xtab2` and bim-ootb
  `origin/feat/ninja-template-pill`; **neither is merged**, so the "one-page PDF" download the user manual describes is not on
  bim-ootb `main` today (finding, not fixed in this slice). Re-run this session: `§TB_DEMO accounts=21 totalDebit=40392.44
  totalCredit=40392.44 proofDrMinusCr=0.00 · §PDF_CONTENT cells=144 missingFromPdf=0`. One page, 681 x 526.5 pt, 74,945 bytes.
- **The oracle** is the sheet that printed the PDF, dumped from that same run: 144 cells (address, type, value, printed text,
  formula), no merged cells, blank rows 4, 27, 29. Kept beside the PDF as `pdf/corpus/trial_balance_th.cells.json`.
- **What pdf.js (3.11.174, already shipped at `modeller/lib/pdfjs/`) gives for it:** 302 text items. One printed cell arrives as
  several items (Thai and Latin runs are separate, with baselines up to 2.2 pt apart inside one row); the gap between two cells
  arrives as a space item as wide as the gap (39 to 190 pt), a real space is 2.8 to 3.9 pt. Row pitch 12.75 pt; a blank sheet row
  shows as a double pitch.

### 7.2 Design
Pure function, host-neutral, no file format inside: `read(pages) -> { ok, verdict, reason, sheet, map, checks, stats }`, where
`pages` = the text items of each page in page points, y down (the page's own reader hands them in; the engine never calls pdf.js).
1. **Lines:** items whose baselines differ by at most 0.3 of the smaller font height are one line.
2. **Cells:** in a line, neighbours closer than 0.6 of the font height are one cell (stated limit: a report whose columns sit
   closer than that merges cells; the adds-up check then fails loudly, it does not pass).
3. **Columns:** from the lines that hold 3 or more cells (the table), the vertical bands no cell crosses are the gutters. A cell
   of any other line goes to the column its left edge falls in.
4. **Rows:** lines top to bottom; a gap of about two pitches (median pitch of the table lines) is one blank row, so the read
   sheet keeps the source's row numbers.
5. **Types, as printed:** a column whose cells share a right edge is a number column; there `1,373.65` is a number,
   `(1,466.15)` is negative and a lone `-` is 0. A left-aligned column stays text (an account code `11100` is not a number).
6. **Does it add up (the S1 rule, found not declared):** the first row after the block of number rows is tried as a total: per
   number column, printed vs sum of the block. Half or more columns agree → it IS a total row and every column is reported
   (`SUM`, cell, range, printed, computed, ok). Across the block, a row rule with coefficients -1/0/+1 over the other number
   columns that holds on EVERY row (and on 3 or more rows with two non-zero terms) is reported (`ROW`, e.g. F = C + D - E).
   Verdict `ADDS_UP` | `DOES_NOT_ADD_UP` (cell and both numbers named) | `INCONCLUSIVE` (no text, no table, or no total found:
   never PASS on nothing judged).
7. **Source map:** every cell carries `{ page, box:[x0,y0,x1,y1] }` in page points, y down: the box the numbers-only
   write-back (build-order step 2) will rewrite.
8. **Out:** the sheet as SheetJS cells (values; a proven total carries its `SUM` formula) and as an S9 snapshot
   (`{ sheet: { A1: { v, f } } }`) so the history engine records it with no adapter.

### 7.3 Claims (each names the issue it exposes; verdict line `§SREAD-<case> verdict=PASS|FAIL|INCONCLUSIVE judged=N failed=M`)
| ID | Claim | Issue it exposes | Falsifier |
|----|-------|------------------|-----------|
| R1 CELLS | All 144 oracle cells are read at the SAME address with the same text (outer spaces trimmed); no extra cell | cells lost, merged, split or shifted when a report is read | mutant: blank rows dropped |
| R2 NUMBERS | Every oracle number equals the read value within 0.005; brackets are negative; a dash is 0; codes in the text column stay text | wrong signs, codes turned into numbers | mutant: brackets not negative |
| R3 ADDS UP | Row 28 is found as the total by arithmetic, 4 of 4 columns agree (debit = credit = 40,392.44), the row rule holds on 21 of 21 rows, verdict ADDS_UP. With ONE printed digit changed in the input the verdict is DOES_NOT_ADD_UP and names the cell and both numbers | a report that does not add up is accepted | mutant: sums not compared |
| R4 SOURCE MAP | Against poppler `pdftotext -bbox` (independent reader): every word's centre lies inside exactly one cell box and that cell's text holds the word; every cell box holds a word | the box a later write-back would rewrite is the wrong place | mutant: boxes shifted one row |
| R5 VACUOUS | A page with no text → INCONCLUSIVE, no sheet. Text with no table → INCONCLUSIVE, named | an empty or prose page "passes" | — |
| R6 XLSX | The sheet written by the ERP's own SheetJS build and read back: same values at the same addresses; the four total cells carry SUM formulas | the hand-off file differs from what was read | mutant: one column dropped on write |
| R7 HISTORY | The read sheet as an S9 genesis entry passes the kernel's `verifyJournal`; one later edit records exactly one CELL_SET | the reader needs an adapter to the shared history (two cores) | — |
| R8 COST | read ms, cells, items, heap logged (`§SREAD-COST`) | unmeasured weight | — |

Not claimed: any PDF other than this one (a second report layout is the next denominator step), scans (P6), multi-page tables.

### 7.4 RESULTS — S10 (2026-11-27, bim-ootb `feat/pdf-p0-reader`, PR #3470)
Command: `SREAD_MUTANTS=1 node pdf/tests/witness_sheet_reader.js` (pdf.js 3.11.174 in node; oracle = `pdf/corpus/trial_balance_th.cells.json`).
```
§SHEET_READER verdict=ADDS_UP ok=true page=1 items=152 lines=27 cols=6 cells=144 blankRows=3 boxesTrimmed=18 collisions=0 checks=5
§SREAD-R1 PASS 4/4 · R2 PASS 4/4 · R3 PASS 7/7 · R4 PASS 4/4 · R5 PASS 2/2 · R6 PASS 3/3 · R7 PASS 3/3 · R8 PASS 1/1
§SREAD-MUTANTS killed=5/5  (blank rows dropped→R1, brackets not negative→R2, sums not compared→R3, boxes shifted a row→R4, column dropped on write→R6)
§SREAD-COST items=152 lines=27 cells=144 readMs=5 pdfBytes=74945 heapMB=16
§SREAD-VERDICT PASS judged=29 failed=0
```
- R1: 144 of 144 oracle cells at the SAME address with the same text, no extra cell, blank rows 4/27/29 kept.
- R3: total row 28 found by arithmetic, `D28 = SUM(D6:D26) = 40,392.44 = E28`; row rule `F = C + D - E` on 21 of 21 rows. One printed
  digit changed (D10 498.09 → 499.09): `verdict=DOES_NOT_ADD_UP reason="D28: printed 40392.44 != rows sum 40393.44"`.
- R4: 188 poppler word centres, each inside exactly one cell box whose text holds the word; every one of the 144 boxes holds a word.
- R6: the `.xlsx` re-reads to the same 144 cells; the four totals carry `SUM` formulas; the hidden sheet `_door_source` lists cell, page, box.
- R7: the read sheet is one S9 genesis entry the kernel's own `verifyJournal` accepts; one later edit = one `CELL_SET`. No adapter.

**Findings (each from a failing check):**
1. **A tall title's box reached into the row under it** (R4 first run FAIL: the centres of `บริษัท`, `:` and `GardenWorld` lay in two
   boxes; A2 and B2 held no word of their own). Font boxes of neighbouring lines really overlap (poppler's do too). Fixed in the
   engine: where two neighbouring lines' boxes overlap, both stop at the middle of the overlap (`boxesTrimmed=18` on this file).
   This matters for step (2): a write-back into an overlapping box would have painted over the neighbour.
2. **The report PDF engine is not on `main`** (§7.1): the trial balance PDF had to be made from bim-compiler `origin/ninja-xtab2`.
   Not fixed here; it is the missing half of "print it back in a new layout" in the ▶▶ block.

**Not yet (stated, not hidden):** ONE layout is proven (denominator 1 of 1). The cell-gap and pitch rules (§7.2 items 2 and 4) are
measured on this file only; a second and third report layout must be judged before any general claim. No multi-page table, no
scan. `Read as sheet` reads the page on screen, one page at a time. The witnesses are not wired into CI (same as S1 and S9).

### 7.5 More layouts (2026-11-27, bim-ootb `feat/reader-more-layouts`, PR #3472)
**How this was done (stated plainly):** four more PDFs were made with the same report engine and judged against the sheets that
printed them BEFORE any rule changed. The failures below are the spec for the changes; each change is held by a check and a mutant.

| Layout (corpus file) | First run, §7.2 rules as built | Cause |
|---|---|---|
| Sales register, 1,444 rows (not in git, 1.1 MB) | 4,331 of 5,777 cells at their address | the customer header stands to the right of every customer name: its own column band, 5 columns for a 4-column sheet |
| Sales register, 1 row (`sales_register_th.pdf`) | "no table" | only 2 lines hold 3+ cells; row pitch taken from too few gaps; a total over ONE row not tried |
| Cross-tab (`crosstab.pdf`) | "no table" | 2 table lines; signed figures in 2-cell columns not typed as numbers |
| Geometry fixture (`geometry_fixture.pdf`) | "no table" | cells 3.5 pt apart at 9 pt merged into one |
| Showcase (`showcase.pdf`) | 1 of 41 | merged, centred and wrapped cells; an empty first column |

**Rules added to §7.2** (same numbering): (2b) inside a cell, a gap of 0.35 of the font height or more where the next run starts on,
or the last run ends on, a cell edge that ANOTHER line shows → the cell is split there. (3) a table is 2 or more lines of 3+ cells;
when there are more bands than any line has cells, the band the fewest lines use joins the neighbour it never shares a line with.
(4) row pitch = the gap two or more neighbouring table lines agree on; with fewer, the smallest gap beside a table line.
(5) a column is typed from ALL its cells (shared right edge or centre); outside a number column only a figure printed AS a figure
(decimals, separators, sign, brackets) is a number, bare digits stay a code. (6) a total over one row is tried.

**Claim R9 LAYOUTS** (issue: one layout passes, the next silently breaks):
```
§SREAD-LAYOUT file=sales_register_th cells=17 sameAddressAndText=16 differsAsThePdfItselfReads=1 extra=0 cols=4 bandsMerged=2 verdict=ADDS_UP
§SREAD-LAYOUT file=crosstab cells=12 sameOrder=12 sameAddress=1 read=12 verdict=INCONCLUSIVE
§SREAD-LIMIT file=showcase (merged, centred, wrapped cells) cells=41 sameOrder=7 sameAddress=1 read=36 collisions=6 verdict=INCONCLUSIVE
§SREAD-LIMIT file=geometry_fixture (columns that nearly touch, a merged cell, a wrapped cell) cells=18 sameOrder=14 sameAddress=12 read=19 edgeSplits=2 verdict=INCONCLUSIVE
§SREAD-R9 verdict=PASS judged=8 failed=0
§SREAD-MUTANTS killed=7/7   (+ M6 apart header not joined→R9, M7 touching columns not split→R9)
§SREAD-VERDICT PASS judged=37 failed=0          (trial balance unchanged: 144 of 144, R1-R8 as §7.4)
```
- **Denominator: 3 of 5 layouts rebuilt.** Trial balance: same address, 144 of 144. Sales register: same address 17 of 17, total
  `D8 = SUM(D6:D6) = 228.85`. Cross-tab: same ORDER 12 of 12, `-1,023.98` and `-633.41` read as numbers, verdict INCONCLUSIVE (it has no total).
- The 1,444-row register (measured this session, file not in git): 5,776 of 5,777 at their address, `D1448 = SUM` agrees, read in 83-145 ms.
- **Two LIMIT layouts are measured, not passed** (a floor check only stops them getting worse unseen; neither is reported as ADDS_UP).

**Findings:**
1. **The PDF carries one Thai word differently from the sheet:** the sheet's `จำนวน` is in the PDF as `จำานวน` (an extra `า` after
   SARA AM). poppler reads the same, so it is the PDF maker (`ninja_pdf.js` / PDFKit text mapping), not the reader. Counted as "differs as
   the PDF itself reads", never hidden. A defect to fix where that engine lives (`origin/ninja-xtab2`).
2. **An empty sheet column leaves no trace on the page** (cross-tab column B): cells to its right shift one column. Order is kept;
   the address is not recoverable from text alone.
3. **Witness slip caught by its own check:** `crosstab-minus` first FAILED: a 2-cell column (header + figure) cannot be typed by
   alignment. Fixed by rule (5) above.

**Not yet / Next:** merged, centred and wrapped cells (showcase 7 of 41 in order) and overflowing text beside touching columns (a
204-column stress sheet: 585 of 796) need more than text positions. The page's own **ruling lines and cell fills** are the missing
evidence (`modeller/pdf2dxf/pdf_reader.js` already reads paths); that is the next reader step, with these two files as its denominator.

### 7.6 A stale row is named (2026-11-27, bim-ootb `fix/reader-row-rule-names-the-row`, PR #3479)
**Found by the write-back slice** (`PDF_EDITOR.md` §4.4 finding 2), a FALSE PASS: debit D10 and its total D28 changed together, the
row's closing balance F10 left as printed → the four sums agree, the row rule F = C + D - E fails on one row, and §7.2 item 6 ("holds
on EVERY row") made the reader stop reporting the rule: verdict ADDS_UP.
**Rule changed (§7.2 item 6):** a row rule may fail on a few rows and still be the rule (one row in a block of 5 or more, at most 5%);
each failing row is a check of its own (`ROWCELL`, cell, printed, computed, ok=false) and the verdict is DOES_NOT_ADD_UP.
```
§SHEET_READER verdict=DOES_NOT_ADD_UP ... reason="F10: printed 1018.16 != F = C + D - E gives 1019.16"
§SREAD-CHECK case=R3 key=stale-row OK   (rule still reported on 20 of 21 rows; D28's own SUM check ok)
§SREAD-MUTANTS killed=8/8  (+ M8 stale row passed over→R3)      §SREAD-VERDICT PASS judged=38 failed=0
§PDFWR-VERDICT PASS judged=67 failed=0 (mutants 6/6) · §PDFWP-VERDICT PASS judged=22 failed=0
```
Six write-back checks had RECORDED the false verdict (W1, W10, W11, page total / download / re-read); they now expect F10 named.

## 8. Slice S3 — the Excel menu (spec 2026-11-27, before code)
Build-order step (3). Code: bim-ootb `erp/sheet_addin/` (`host_shim.js`, `excel_host.js`, `taskpane.html`, `taskpane.js`, `manifest.xml`) + a small pure
`SheetDoor.tagCells(tpl)` added to `erp/sheet_door.js` (the engine owns which cells it reads; the menu must not guess). Witness
`erp/tests/witness_sheet_addin.js` (W-SHEET-ADDIN). §1 stands: the menu does three things only (read the tagged cells, apply `writes`, show the verdict).

### 8.1 Design
- **Host interface** (what a host must give the shim; all async): `readCells(sheet, addrs) -> {addr: value}` · `writeCells(sheet, [{cell,value}])` ·
  `readSheetValues(sheet) -> {addr:{v,f}}` (used range, snapshots) · `getHidden(name) -> rows` · `setHidden(name, rows)` (rows = arrays of strings; creates the
  sheet very-hidden) · `userName()`. Three additions the actions need, stated: `activeSheet()`, `visibleSheets()`, `selectedCell() -> {sheet, cell}`.
  A WPS / LibreOffice / Sheets host (S4, S5) implements the same interface; the shim does not change.
- **Shim** (`host_shim.js`, UMD): four actions. **File it** = read `_door_tags` (row 1, chunks joined) -> `SheetDoor.tagCells` -> `readCells` of exactly those ->
  `runner.file(tpl, cells, ledgerLines)` -> append the returned signed journal entry as ONE ROW of `_door_ledger` -> `writeCells` of the engine's `writes` only ->
  verdict text. **Stamp** = snapshot every visible sheet -> `SheetHistory.record` -> append one row of `_door_history`. **History of this cell** = the cell's story.
  **Check history** = `SheetHistory.verify` over `_door_history` AND `_door_ledger` (the kernel journal and the sheet history share one entry format, §6.2, so one
  verifier reads both). No invoice vocabulary and no cell address in the shim; a new layout is a new `_door_tags` entry.
- **The runner** is injected: `runner.file(tpl, cells, ledgerLines) -> { result, ledgerLine }` = "one Trx through the kernel, commit, hand back the journal entry".
  In node it is `ws_kernel.inTrx` over `SheetDoor.file` (what S1 D9 does). **Finding already known before code:** `ws_kernel.js` is node-only (`fs`, `require`);
  no browser build of the signed journal exists (the page commits through `erp_kernel` `commitGroup`, another format). So the task pane cannot run File it yet:
  it says so in plain words when no runner is present. Stamp / History / Check need no kernel (WebCrypto only) and work in the pane. Browser runner = slice S3b.
- **Cell limit (§6.4):** an Excel cell holds at most 32,767 characters. Every `_door_*` row is ONE journal entry; it is cut into chunks of at most 32,767 UTF-16
  units across columns, never between the two halves of a surrogate pair, and re-joined on read. Applies to `_door_ledger` too (a filing entry holds the books' rows).
- **Excel layer** (`excel_host.js`, Office.js, `Excel.run`): ranges are loaded before read; hidden sheets use `visibility = "VeryHidden"` (ExcelApi 1.2 to set);
  hidden rows are written with number format `@` first so a chunk that looks like a number or starts with `=` stays text; engine input: a date-formatted number
  cell is turned into an ISO day (Excel hands out serials), a number is rounded to Excel's own 15 significant digits (a formula's float noise must not reach the
  books); a written text that starts with `=` gets a leading apostrophe. Who = the name kept in the workbook settings (ExcelApi 1.4) — Office.js has no user-identity
  call without sign-in; stated, not claimed (§6.2).
- **Office.js names used (checked on Microsoft Learn 2026-11-27):** `Excel.run`; `workbook.worksheets` `.getItem` / `.getItemOrNullObject` (1.4) / `.add` / `.getActiveWorksheet`
  / `.load("items/name,items/visibility")`; `worksheet.visibility` (read 1.1, set 1.2; values Visible | Hidden | VeryHidden), `.getRange`, `.getRangeByIndexes`,
  `.getUsedRangeOrNullObject(valuesOnly)` (1.4); `range.address / values / formulas / numberFormat / rowIndex / columnIndex / rowCount / columnCount` (1.1), `range.clear()`;
  `workbook.getSelectedRange()` (1.1, throws on a multi-area selection); `workbook.settings.getItemOrNullObject / add` (1.4). Pages: learn.microsoft.com
  /javascript/api/excel/excel.worksheet, .workbook, .worksheetcollection, .range; /office/dev/add-ins/develop/create-addin-commands (manifest).
- **Manifest** (add-in only XML, VersionOverridesV1_0): one custom ribbon tab "Sheet Door", four buttons (File it, Stamp, Cell history, Check history), each
  `ShowTaskpane` to `https://red1oon.github.io/bim-ootb/erp/sheet_addin/taskpane.html?action=<id>`; the pane also carries the four buttons, so a second click needs no reload.
  Not yet verified on a real Excel (§8.3).

### 8.2 Claims (W-SHEET-ADDIN; verdict line `§SADDIN-<case> verdict=PASS|FAIL|INCONCLUSIVE judged=N failed=M`; fake host = in-memory workbook that RECORDS every read and write)
| ID | Claim | Issue it exposes | Falsifier (mutant) |
|----|-------|------------------|--------------------|
| A1 READSET | File it reads on the visible sheet exactly the cells the template names (header: partner, date, docno, subtotal, grandtotal; lines: product, description, qty, price, amount x rows from..to; set built in the witness, not by `tagCells`); a decoy in every neighbour cell is never read; no used-range read | the menu reads more than it was told (privacy, layout creep) | M1 shim reads the whole sheet |
| A2 WRITESET | The writes applied == the engine's `writes` == {docno, status}; the whole workbook, compared cell by cell before and after, differs in exactly those cells | the menu writes outside its tags | M2 shim writes one extra cell |
| A3 EQUIV | Fingerprint (C_Invoice + lines + Fact_Acct, ids stripped) of the invoice filed through the shim == the engine called directly on the same cell values; `host_shim.js` holds no invoice word and no cell address | invoice logic (or a layout) hides in the menu (twin breach) | M6 shim rounds numeric cells |
| A4 REFUSED | Subtotal wrong: writes only the status cell ("Not filed: ..."), `_door_ledger` gains NO line, the kernel journal is unchanged | a refused sheet leaves a ledger trace or a docno | M4 ledger line added on refusal |
| A5 LEDGER | One filing = exactly one ledger row; it verifies (`SheetHistory.verify` and `ws_kernel.verifyJournal`); replays into a fresh kernel to the same fingerprint; one edited chunk is refused by Check history and by replay; after "reopen" (fresh kernel + replay of the ledger) a second filing chains: 2 rows verify, replay gives both invoices | the workbook cannot rebuild its books, or cannot be trusted to | M4 |
| A6 STAMP | An entry longer than 32,767 characters is split: every stored cell <= 32,767, re-joined it equals the entry byte for byte (an astral character at a cut point survives) and passes `ws_kernel.verifyJournal`; a second Stamp with no change is NO-OP and writes nothing; one edit then Stamp = one new row with exactly one CELL_SET; Stamp on a tampered history refuses and writes nothing | a long entry is truncated silently (Excel), a no-change Stamp grows the file, a broken history keeps growing | M3 no split; M5 NO-OP still writes |
| A7 STORY/CHECK | History of this cell lists every value with who and when; Check history: intact -> OK (history and ledger), one changed character in the LAST chunk of a split entry -> not OK, names the entry | the per-cell story is incomplete; tamper in a split entry slips through | — |
| A8 EXCEL | The same shim through `excel_host.js` on a fake Office.js (loaded-before-read enforced, writes queued until `sync`) gives the same verdict, same writes, same fingerprint as through the plain fake host; hidden sheets are VeryHidden; a date serial reaches the engine as its ISO day; 123.50000000000001 reaches it as 123.5; a text `=x` is written as text; no stored cell > 32,767 | the Excel layer adds, loses or reformats something | M7 hidden sheet left visible; M8 date conversion dropped |
| A9 MANIFEST | `manifest.xml` parses as XML (independent parser: python3 `xml.etree`); its ribbon action ids == the action ids in the code (both ways); every resid resolves; SourceLocation under the stated https URL; ids unique | a button that does nothing, or code no button reaches | M9 one action renamed in the manifest |
| A10 VACUOUS | No `_door_tags` sheet -> File it INCONCLUSIVE, no visible cell read, nothing written; Stamp on a workbook with no cells -> INCONCLUSIVE, nothing written | an empty workbook "passes" | — |

Not claimed (stated up front): real Excel (none on this machine; the witness proves the contract against a FAKE host and a FAKE Office.js written from Microsoft's
public API pages); Office on the IE11 engine (cannot run it, §1); the ribbon rendering and the `?action=` hand-over; a browser runner for File it (S3b); multi-user
co-authoring; sheet protection (a user can unhide a very-hidden sheet through the VBA editor, tampering is detected by the chain, not prevented).

### 8.3 RESULTS — S3 (2026-11-27, bim-ootb `feat/sheet-addin-excel`, PR #3475)
Command: `SADDIN_MUTANTS=1 node erp/tests/witness_sheet_addin.js` (GardenWorld seed via `ws_kernel.load`, one fresh kernel per scenario; a FAKE workbook that records
every cell read and write; a FAKE Office.js over the same workbook, written from the Microsoft pages named in §8.1, strict about load-before-read and about
queued writes). **REAL EXCEL WAS NOT RUN (no Excel on this machine). This proves the contract on a fake host only.**
```
§SADDIN-ORACLE direct ok=true verdict=FILED grandtotal=153.5 fingerprintBytes=660
§SADDIN-A1 PASS 5/5 · A2 PASS 4/4 · A3 PASS 2/2 · A4 PASS 3/3 · A5 PASS 8/8 · A6 PASS 7/7 · A7 PASS 7/7 · A8 PASS 14/14 · A9 PASS 7/7 · A10 PASS 2/2
§SADDIN-COST ledgerRowChars=11596 chunks=1 (one filing of 2 lines)
§SADDIN-COST stampGenesisChars=90979 cells=453 chunks=3 maxStoredCell=32767 bytesPerCell=201
§SADDIN-MUTANTS killed=11/11  (reads whole sheet→A1, extra cell written→A2, no split→A6, ledger line on refusal→A4, no-op stamp writes→A6, shim rounds numbers→A3,
   hidden sheet visible→A8, date conversion dropped→A8, ribbon action renamed→A9, Check skips ledger→A5, story first only→A7)
§SADDIN-VERDICT PASS judged=59 failed=0 (fake host + fake Office.js only; real Excel NOT run)
```
- A1/A2: the visible-sheet read set is exactly the 60 template cells (each read once, no decoy, no used-range read); the writes are exactly {F2, G24}; a cell-by-cell
  diff of the whole workbook shows only G24 changed. A3: fingerprint of the invoice filed through the shim == the engine called directly; `host_shim.js` (comments
  stripped) holds no invoice word and no cell address. A4: a wrong subtotal writes only the status cell, adds no ledger row, the kernel journal does not move.
- A5: one filing = one ledger row, verified by `SheetHistory.verify` AND `ws_kernel.verifyJournal`, replayed into a fresh kernel to the same books; "reopen" (fresh kernel
  replays the ledger, user changes the docno, files again) chains: 2 rows, seq 1 then 2, row 2 prev == row 1 hash, both replay; one edited field is caught by Check
  history (entry 1, payload) and refused by the kernel replay (digest).
- A6/A7: a 90,979-character history entry (453 cells, 201 bytes per cell) is stored as 3 chunks, none over 32,767, re-joined byte for byte (emoji cells included), accepted
  by `ws_kernel.verifyJournal`; a second Stamp is NO-OP with zero writes; one edit = one row with one CELL_SET; a one-character edit in the LAST chunk of the split entry
  is caught, and a broken history refuses Stamp and shows no story. A8: the same filing through `excel_host.js` on the fake Office.js gives the same writes, the same
  fingerprint, the same read set; the date arrives as a serial and is converted; 123.50000000000001 reaches the engine as 123.5; hidden sheets are VeryHidden and text-formatted.
- A9: `manifest.xml` parses with an independent parser (python3 `xml.etree`); 4 ShowTaskpane buttons whose action ids equal `SheetAddin.ACTIONS` both ways and each has its
  button in `taskpane.html` and a function in the shim; every resid resolves; ids unique; every URL https under the site.

**Findings (each from a failing check or a measurement):**
1. **No browser kernel for File it.** `ws_kernel.js` is node-only (`fs`, `require`); the signed journal exists nowhere in the browser (the page commits through
   `erp_kernel` `commitGroup`, another entry format). So the task pane cannot run File it today; it reports "books engine not loaded" in plain words (verdict `NOT-WIRED`).
   Stamp, Cell history and Check history need only WebCrypto and work in the pane. **Slice S3b = a browser runner** (`runner.file(tpl, cells, ledgerLines)`): load the
   ERP engine scripts + sql.js + `ad_seed.db` in the pane and give it the same one-Trx commit + journal entry. The shim and the Excel layer do not change.
2. **Excel hands out numbers, not the printed text.** A subtotal cell holding 153.5 reaches the engine as `153.5`, so the refusal text says "153.5 but the subtotal prints
   153.51", not "153.50" (S1's string cells did). The comparison is unchanged (exact decimals, trailing zeros irrelevant); only the wording loses a trailing zero. First run
   of A4 FAILed on exactly this expectation; the claim now names 153.5.
3. **Four things the Excel layer must do that the engine cannot know:** a date cell is a serial (converted by its date number format; M8 kills the version without it), a
   formula's float noise is cut to Excel's own 15 significant digits, hidden chunks are written text-formatted first (a digit-only or `=`-leading chunk would otherwise be
   coerced), and a written text that starts with `=` gets an apostrophe. Each is witnessed against a fake that coerces the way Excel does; none against real Excel.
4. **Witness defect found by its own mutant run:** a mutant whose damage cascaded into another case made a check THROW there; the first sweep counted that as a kill
   (M3). The sweep now counts a throw in the named case as CRASHED, not a kill, and a later check in a case reads the state defensively.
5. **A cell limit costs rows, not just cells:** one filing of two lines is already 11,596 characters of ledger; a 40-line invoice will pass 32,767 and splits across
   columns, which is why the ledger uses the same row-of-chunks writer as the history.
6. **Manifest governance:** the task pane's script tags made `erp/sheet_addin/taskpane.html` an owned erp page, so CI's W-MANIFEST-ROUNDTRIP (C10) failed on the first push
   (309 modules listed, 315 read). The page is now registered in `erp/modules.json` (6 modules + 1 page, all `precache:false`, marker pair + `?v=` codes written by
   `gen_manifest.js --write erp`); `sw.js` and `idempiere.html` are untouched (the tool's CACHE_VERSION step was reverted, nothing precaches these files). Any edit to those
   five scripts needs `node scripts/gen_manifest.js --write erp` again for the `?v=` codes. `--write` also showed two unrelated `uses` drifts in the list; not touched.

**Not yet (stated, not hidden):** real Excel (desktop Windows/Mac, Excel on the web); the ribbon rendering and whether the four buttons sharing one `TaskpaneId` re-navigate the
pane to the clicked `?action=` (the in-pane buttons cover it); the SourceLocation is not yet deployed (nothing is served from `https://red1oon.github.io/bim-ootb/erp/sheet_addin/`
until the next docs/site deploy; no sideload was attempted); a browser runner for File it (S3b, finding 1); who = a name typed in the pane and kept in the workbook settings
(Office.js has no user identity without sign-in); Stamp is on demand only (no save/close trigger yet: Excel `onChanged` events could record more often); a very large sheet's
Stamp reads the whole used range once (cost measured only at 453 cells); WPS / LibreOffice / Google Sheets hosts (S4, S5) implement the same host interface; the old-Office
IE11 limit stands (§1, stated in the pane); the witnesses are not wired into CI (same as S1, S9, S10).

## 9. Slice S3b — a browser runner for the filing path (spec 2026-11-27, before code)
"Next (a)" of the ▶▶ block and §8.3 finding 1. Code: bim-ootb `erp/ws_kernel.js` (restructured, ONE implementation), `erp/ws_kernel_web.js` (the browser shell),
`erp/sheet_addin/runner.js`, `erp/sheet_addin/xlsx_host.js`, `erp/sheet_addin/file_it.html` + `file_it.js`, `taskpane.html` / `taskpane.js` (wired).
Witness `erp/tests/witness_file_it.js` (W-FILE-IT). Laws that bind it: TWIN (same books as the node kernel), AD-LAYER rule 5 (one kernel, one journal
format, no per-window code), DB policy (no binary; `ad_seed.db` is the file the ERP page already serves), PERF BUDGET (boot ms, heap, bytes logged).

### 9.1 Measured before the design (2026-11-27)
- What makes `ws_kernel.js` node-only is its SHELL, not its logic: `fs` (seed, patch, the `processes/` folder), `require(...)` of sql.js and of its modules,
  node `crypto` (`createHash('sha256')`, `randomUUID`), `os`, `Date.now`. `build(db)` itself is plain JS over a sql.js database.
- A require trace of ONE filing through the node kernel (seed boot + `SheetDoor.file` + Import Invoice + complete + post): **44 files** of `erp/` are loaded when the
  only process is `processes/ImportInvoice.js` (108 with every process). Every one of the 44 is already UMD and already loaded by `erp/idempiere.html` as a script tag.
- The journal hash is computed synchronously inside `commit` (`journalOf`). WebCrypto is async only; making `commit` async would change every caller of the kernel
  (`ws_server`, `ws_adinterface`, 70+ witnesses). So the browser shell brings a synchronous SHA-256 (plain JS); the kernel keeps ONE code path and calls the shell.
- The ERP page uses its own sql.js build (`erp/lib/sql-wasm-fts5.js`); node witnesses use `tests/node_modules/sql.js`. Two SQLite builds: parity must be measured, not assumed.

### 9.2 Design
- **One kernel, two thin shells.** `ws_kernel.js` becomes UMD. Everything it did through node (`require`, `fs`, `crypto`, clock) goes through a SHELL object with
  the same few calls on both sides: `need(name)` (a module's API), `load(names)` / `processes()` (side-effect modules), `sha256(text)`, `uuid()`, `nowMs()`, `perfMs()`,
  and for the boot `sqljs()`, `seed()`, `patch()`, `extra(files)`. The node shell (inside `ws_kernel.js`) is today's `require` / `fs` / `crypto` lines moved, nothing
  else. The browser shell (`ws_kernel_web.js`) fetches `ad_seed.db` + `patches/ad_seed.db.sql`, loads the kernel's scripts from ONE ordered list (the 44 files, in the
  ERP page's own order, added lazily so a page that never files pays nothing), and gives the sync SHA-256. `load()`, `build(db)`, `commit`, `journalOf`, `replay`,
  `verifyJournal` are the SAME lines for both. No second kernel, no second journal format. `K.shell(over)` lets a witness fix the clock and the ids (both sides).
- **Shard, not the whole (owner ruling):** the browser gets the kernel's own model list and exactly ONE process (Import Invoice). No ERP window, no `erp_kernel`,
  no service worker change, `idempiere.html` untouched.
- **The runner** (`runner.js`, UMD, node + browser): `file(tpl, cells, ledgerLines) -> { result, ledgerLine, facts }` = one `kernel.inTrx` over `SheetDoor.file`
  (what S1 D9 and S3 A5 do in their witnesses). The workbook is the book: when the workbook's ledger is not the journal of the kernel in memory, a fresh kernel is
  booted and the ledger replayed first. `facts` = the filed document read back from the kernel DB (never from the sheet): DocumentNo, status, date, partner name,
  lines (product name, qty, price, net), totals, and the accounting entries (`Fact_Acct` rows: account, debit, credit). Session = the GardenWorld demo login the
  S1/S3 witnesses use (client 11, org 11, user 100, role 102); choosing a tenant/login is not in this slice.
- **`file_it.html`** (no Excel): the user opens their own `.xlsx` (File API; SheetJS `erp/xlsx.mini.min.js`); `xlsx_host.js` is the S3 HOST INTERFACE over that
  workbook in memory, so the SAME `host_shim.js` File it runs (read tagged cells, append the ledger row, apply `writes`); the page shows the verdict in plain words,
  the document and its books, and hands the workbook back as a download. Nothing is uploaded: the only requests are the page's own files. A "sample invoice"
  button builds a tagged workbook in the browser (the S1 witness invoice), since S7 "Mark my invoice" is not built.
- **Task pane:** `taskpane.js` makes the same runner (lazy: the engine and the 27 MB seed load on the first File it, not on Stamp); the NOT-WIRED text goes.

### 9.3 Claims (W-FILE-IT; headless Chromium on the real `file_it.html` over a local static server, real file chooser; verdict line
`§FILEIT-<case> verdict=PASS|FAIL|INCONCLUSIVE judged=N failed=M`; INCONCLUSIVE when nothing was judged; a mutant that crashes is not a kill)
| ID | Claim | Issue it exposes | Falsifier (mutant) |
|----|-------|------------------|--------------------|
| F1 PARITY | The same workbook filed (a) in node through `runner.js` + the node kernel and (b) in the browser page gives the same verdict, the same writes and the same C_Invoice + lines + Fact_Acct fingerprint (ids stripped), and both equal the S1 oracle path (rows straight into I_Invoice + AD_Process 207) | the browser kernel is a different kernel (twin breach) | M6 date conversion dropped in the workbook host |
| F2 CROSS | The browser's ledger line verifies in node (`verifyJournal`) and replays into a fresh node kernel to the same fingerprint; the node line verifies in the browser and replays into a fresh browser kernel to the same fingerprint | two journal formats / two hashes | M1 browser SHA-256 differs |
| F3 SAME BYTES | With the shell's clock and ids fixed to the same values on both sides, the journal line of the same filing is the SAME STRING in node and in the browser; the browser's SHA-256 equals node `crypto` on the line's own hashed texts and on test strings (empty, ASCII, astral, 1 MB) | hashing or serialising differs by host | M1 |
| F4 REFUSED | A workbook whose subtotal is 0.01 high: the page shows "Not filed" with BOTH numbers; no document block; the kernel journal is empty; no C_Invoice; the offered workbook has NO `_door_ledger` row and only the status cell differs | a refused sheet leaves a ledger trace | M2 ledger line on refusal |
| F5 BOOKS | The document and books on screen are read from the page's DB: every shown entry row equals an independent SQL read of `Fact_Acct` in the page's DB (witness's own query), debits = credits > 0, the shown rows equal the node kernel's; the page shows the partner NAME and product NAMES (the sheet holds search keys) and the price the price list gave for a line whose price cell is blank | figures echoed from the sheet pass as "the books" | M3 document echoed from the sheet |
| F6 DOWNLOAD | The downloaded workbook re-read in node: exactly ONE new `_door_ledger` row that verifies and replays to the same fingerprint; docno + status cells written; every other cell of the visible sheet has the same value and formula; `_door_*` sheets very hidden. Reopened in a reloaded page with a new docno: 2 rows, chained, both replay. A different workbook opened after it starts its OWN chain (seq 1) | the workbook cannot rebuild its books; one workbook's chain leaks into another | M4 ledger not replayed on reopen; M5 one extra cell written; M7 kernel kept across workbooks |
| F7 OFFLINE | After the engine has booted, with the network OFF a filing still succeeds and no request is attempted. A page RELOAD offline is measured and reported, not claimed | "nothing is uploaded" / works offline is unproven | — |
| F8 COST | `§KRN-BROWSER-COST` scripts, bytes fetched, boot ms (fetch / seed+patch / build), file ms, JS heap MB | unmeasured weight (PERF BUDGET) | — |
| F9 VACUOUS | A workbook with no `_door_tags` → INCONCLUSIVE in plain words, nothing filed, no download offered | an untagged workbook "passes" | — |
| F10 PANE | In the real `taskpane.html` (Office.js request answered by a stub that only makes the page boot) the pane's own runner files the same cells: verdict FILED, same fingerprint; File it through the shim is no longer NOT-WIRED | the pane wiring is claimed, not run | M8 pane runner not created |
| F11 OLD WITNESSES | W-SHEET-DOOR (21), W-SHEET-ADDIN (59), W-SHEET-HISTORY (20) pass unchanged on the restructured kernel, and a named set of the existing `ws_kernel` witnesses gives the same verdict lines before and after | the restructure broke the node kernel | — |

Not claimed (stated up front): real Excel (the pane is run in Chromium with an Office.js stub; the Excel layer itself was proven only on S3's fake Office.js);
any tenant other than the GardenWorld demo seed; multi-user; a page reload offline; the workbook's cell STYLES surviving the download (SheetJS community build
writes values, formulas and number formats, not fonts / fills / widths — measured and reported in 9.x, not hidden).

### 9.4 Owner addition 2026-11-27: the filed document in the REAL ERP window (claim F12, specced before any code)
Owner: *"yes, show the document in the real ERP window too."* After a sheet is filed from `file_it.html`, the SAME invoice must open in the real ERP page
(`erp/idempiere.html`, its own Invoice window, through the generic AD engine, no per-window code) with its posting visible.

| ID | Claim | Issue it exposes | Falsifier |
|----|-------|------------------|-----------|
| F12 ERP WINDOW | After File it in `file_it.html`, the real `idempiere.html` (GardenWorld login) holds the same invoice: DocumentNo, grand total and the `Fact_Acct` rows read in the ERP page's DB equal those of the filing (and of the oracle), and the Invoice window's grid shows that row (grid rows + the record id per row, the AD-LAYER way); a reload keeps exactly one copy; a tampered ledger line is refused and nothing is added | the "document in the books" exists only inside the filing page | ledger applied twice; a tampered line accepted; the row in the DB but absent from the grid |

**Design to be built (ONE implementation):** the workbook's `_door_ledger` line is the hand-over. The ERP page takes the line(s) and runs the kernel's own
`verifyJournal` + `replay` on its database: no second apply, no second format. Rejected: writing the filing page's whole database over the ERP page's resident
cache (it would wipe what the user has in the ERP); feeding the ops through the page's op log (`crud_overlay` `applyOpGroup` + `commitGroup`: another entry
format and another id law, negative ids; the ledger's own record ids and its `Fact_Acct.Record_ID` links would not survive).
**Gate (coordinator's rule for this slice):** build it here only if `idempiere.html` needs no more than a minimal hook; otherwise specify the next slice exactly.

### 9.5 RESULTS — S3b (2026-11-27, bim-ootb `feat/file-it-browser`, PR #3483, merged `f2b4587a`)
Command: `env -u DBUS_SESSION_BUS_ADDRESS FILEIT_MUTANTS=1 node erp/tests/witness_file_it.js` (headless Chromium, puppeteer 24, on the REAL `erp/sheet_addin/file_it.html`
served by a local static server from the tree; real file chooser, real download; node side = the same `runner.js` over the node kernel).
**REAL EXCEL WAS NOT RUN.** The task pane was run in Chromium with an Office.js stub that only lets the page boot.
```
§FILEIT-ORACLE direct ok=true invoice={"grandtotal":153.5,"totallines":153.5,"docstatus":"CO"} fingerprintBytes=661
§FILEIT-NODE verdict=FILED text="Filed FILEIT-0001 (CO)" writes=[F2, G24] ledgerLineChars=11594
§FILEIT-F1 PASS 5/5 · F8 PASS 1/1 · F5 PASS 5/5 · F6 PASS 7/7 · F2 PASS 4/4 · F3 PASS 4/4 · F4 PASS 3/3 · F9 PASS 1/1 · F7 PASS 2/2 · F10 PASS 5/5 · F11 PASS 3/3
§KRN-BROWSER-COST scripts=45 kernelFiles=44 requests=58 bytesServed=33679065 seedAndPatchBytes=30440402 scriptsMs=69 bootMs=948 pageReadyMs=1112 fileMs=90 jsHeapMBAfterBoot=125 jsHeapMBAfterFiling=41
§FILEIT-OFFLINE-RELOAD (measured, not a claim) page reloaded with the network off: engine ready=N engineText="(no page)"
§FILEIT-OLD witness_sheet_door.js -> §SDOOR-VERDICT PASS judged=21 failed=0 · witness_sheet_addin.js -> §SADDIN-VERDICT PASS judged=59 failed=0 · witness_sheet_history.js -> §SHIST-VERDICT PASS judged=20 failed=0
§FILEIT-MUTANTS killed=9/9  (browser SHA differs→F3, ledger line on refusal→F4, document echoed from the sheet→F5, ledger not replayed on reopen→F6, one extra cell written→F6,
   date conversion dropped→F1, kernel kept across workbooks→F6, pane runner not created→F10, workbook sent out→F7; every child `threw=0`)
§FILEIT-VERDICT PASS judged=40 failed=0 (headless Chromium on the real page; real Excel NOT run)
```
- **One kernel (AD-LAYER rule 5).** `ws_kernel.js` +38 / −17: its body keeps its lines; `require` inside it is now the shell's module lookup, and `fs` / `crypto` / `Date.now`
  go through the shell. Deleted from the body: the direct `fs`, `path`, `os`, `crypto` use (4 hash calls, 2 uuid calls, the `processes/` folder listing, the seed and patch
  reads); they are the node shell now. No kernel logic was copied: `ws_kernel_web.js` (129 lines) holds fetch, the script list and a SHA-256, nothing else.
- F1/F2: the browser page's C_Invoice + lines + Fact_Acct fingerprint == node == the S1 oracle; each side's ledger line verifies and replays on the other side.
- **F3: with clock and ids fixed, the journal line of the same filing is the SAME 11,594-character string in node and in Chromium** (seq, actor, at, opsDigest, prev, hash and
  every op with its ids, stamps and uuids), across two different SQLite builds (node `sql.js`, the page's `sql-wasm-fts5`). Browser SHA-256 == node `crypto` on 9 texts incl. 1 MB.
- F4: subtotal 153.51 against lines 153.5: "Not filed" with both numbers, no document, journal empty, no `_door_ledger` row, only G24 differs in the workbook handed back.
- F5: the 6 entry rows on screen (two sets of books: 12110 Accounts Receivable debit 153.50 / 41000 Trade Revenue credits 123.50 + 30.00, and the second schema 130.48 /
  104.98 + 25.50) equal the witness's own SQL read of the page DB and the node kernel's rows; debits = credits; the page shows `C&W Construction`, `Oak Tree`, `Elm Tree`
  (the sheet holds `C&W`, `Oak`, `Elm`) and, for a blank price cell, the price-list price read from the DB.
- F6: the downloaded workbook has exactly one ledger row (the page kernel's line), 27 cells compared and only G24 differs, `_door_*` sheets very hidden; reopened in a
  reloaded page with a new number: 2 rows, chained, both replay in node; a different workbook starts its own chain at seq 1.
- F7: engine booted, network off: FILED, zero requests. Over the whole run the server saw only GETs and no request left for another host.
  **A page RELOAD offline does not come back** (no service worker covers these pages; nothing here is precached).
- F10: in the real `taskpane.html` the kernel is not loaded until File it; File it through the shim with the pane's own runner is FILED (not NOT-WIRED), oracle fingerprint.
- **Existing kernel witnesses:** all 67 test files that load `ws_kernel.js` (erp/tests, pdf/tests, capex/tests, devtools) were run on `origin/main` and on this branch;
  65 print the same last verdict line and exit code; the other 2 (`witness_docno`, `witness_help_peek`) timed out on the baseline run under machine load and PASS on the
  branch. 11 of the 67 exit non-zero on BOTH sides with identical lines (not caused here, not investigated). `gen_manifest --check` PASS; eslint clean; CI green.

**Findings (each from a failing check or a measurement):**
1. **Import Invoice has a dependency no `require` shows.** First browser run: `Not filed:` with an empty reason; the page log said `Cannot read properties of undefined
   (reading 'docgen')`. `processes/ImportInvoice.js` reaches `processes/support_docgen.js` through `AdProcess.PSUP.docgen`; node gets it only because the kernel lists the
   whole folder. The browser list is therefore 44 kernel files, not the 43 of the require trace.
2. **Four existing witnesses pin the SPELLING of `ws_kernel.js`** (`require('./ad_import_tables.js').ensure(db)`, `db_export_safe.js').registerCoreUdfs(db, A)`): the first
   restructure (calls renamed to a shell method) turned W-EXPORTSAFE, W-IMPORT-ORDER, W-IMPORT-GLJOURNAL and W-IMPORT-BANKSTATEMENT red. Fixed on my side, not theirs: the
   kernel body keeps `require(...)`, which inside the file is now the shell's lookup. The diff got smaller for it.
3. **Every `build(db)` adds its model-validation save hooks and never removes them** (`ad_modelval.registerValidator` pushes; the hooks close over that kernel's database).
   A later kernel in the same process still runs the earlier kernels' hooks against the earlier database. Found when the runner closed the previous database on opening
   another workbook: the next filing failed with `hook threw: out of memory` (a closed sql.js database). This is in the node kernel too (every witness that boots several
   kernels in one process). NOT fixed here: the runner leaves the earlier database open, so a page that opens K different workbooks holds K databases (~33 MB JS heap each
   before collection, measured 123 → 158 → 190 MB). Fix belongs in the kernel: hooks must read through the transaction in flight, or `build` must own and remove its hooks.
4. **`verifyJournal` in a browser needed a booted kernel** (the shell was installed only by `boot()`); now it is installed when the scripts load. Check F10 `verify-without-boot`.
5. **The task pane must not name the runner at load time:** the manifest tool counted `SheetRunner` / `WsKernelWeb` at top level as two new load-order edges that need an
   owner review; the pane now makes its runner inside its boot function. `--write` again proposed two unrelated `uses` drifts and a `CACHE_VERSION` step; not taken
   (nothing precached changed; `sw.js` and `idempiere.html` untouched). `xlsx.mini.min.js` is now a `boot` module in `erp/modules.json` because a page has it as a script tag.
6. **Three other hand-written SHA-256 copies already exist** (`teams/connectors.js`, `oplogpic/app.js`, `modeller/dxf2bim_import.js`), none exported for reuse; this slice adds
   a fourth in the browser shell (the kernel hashes synchronously, WebCrypto cannot). One shared file is a clean-up candidate.

**Not yet (stated, not hidden):** REAL EXCEL (desktop or web) is still not run; the Excel layer under the pane stands on S3's fake Office.js only. The books are the GardenWorld
demo seed with one fixed login (client 11, GardenAdmin): no tenant or user choice. Cell STYLES are not kept in the downloaded workbook (SheetJS community build writes values,
formulas and number formats; fonts, fills and widths are lost: not measured beyond values and formulas, 27 cells). A page reload offline fails. First load is 33.7 MB
(27.2 MB seed + 3.2 MB patch + scripts) and 125 MB of JS heap at boot; a phone was not tried. The seed is fetched again for each fresh kernel (HTTP cache), not kept in
memory. Stamp / history in `file_it.html` is not offered (File it only). W-FILE-IT is not wired into CI (same as S1, S3, S9).

**Deployed and fetched back (2026-11-27):** `https://red1oon.github.io/bim-ootb/erp/sheet_addin/file_it.html` is byte-identical to the merged file (sha256 `0d78a8c6fa51`);
the JS beside it is the deploy's minified build of the merged files. The live page was then run headless (sample invoice, File it):
```
§FILEIT-LIVE readyMs=2548 verdict=FILED text="Filed. AR Invoice 100001 for C&W Construction is in the books (Completed)." grand=153.5 status=CO
   fact=[[518,153.5,0],[758,0,123.5],[758,0,30],[518,130.48,0],[758,0,104.98],[758,0,25.5]] ledger line verifies; bootMs=1927 bytes=30440402 pageErrors=0
   requests elsewhere or not GET: 1 = the browser's own GET https://red1oon.github.io/favicon.ico
```
The six entries are the oracle's. One live run, not a witness in the tree.

### 9.6 F12 (the document in the real ERP window) — NOT BUILT in this slice; what the next slice needs
Gate result: it cannot be done with a minimal hook in `idempiere.html`. Measured first (probe, not shipped; `§PROBE` lines of this session): a ledger line made by the
node kernel was taken into the REAL `idempiere.html` in headless Chromium through `window.__idmpDb`.
```
§PROBE erp-page before: invoices=20 fact_acct=600 max c_invoice_id=1300109 i_invoice table present; verifyJournal ok entries=1
§PROBE erp-page applied: 12 inserts + 2 updates (c_invoice, c_invoiceline, c_invoicetax, fact_acct, c_bpartner, c_acctschema); 4 i_invoice updates failed in the probe's own apply
§PROBE erp-page after: c_invoice PROBE-1 153.5 CO posted=Y; Fact_Acct 6 rows 153.5/0, 0/123.5, 0/30, 130.48/0, 0/104.98, 0/25.5 == the filing's rows
```
So the data side works: the ERP page's database takes the ledger's rows at the ledger's own ids (1300110 was free) and reads back the same invoice and the same six entries.
The window grid was NOT judged. What stands between this and F12, each a decision or a piece of work the next slice must do:
1. **A replay that does not need `build(db)`.** `replay` lives inside `build`, and `build` on the ERP page's database would add a second set of save hooks to the live page
   (finding 3). The kernel needs a hook-free `replayInto(db, text)` (verify, digest check, apply) factored out of `build`: ONE implementation, used by `build` too.
2. **The hand-over.** Both pages are same-origin: `file_it.html` can leave the ledger lines in browser storage and link to
   `idempiere.html?window=<Invoice window>&record=<C_Invoice_ID>` (the page already has `?window=` / `?record=` deep links, lines 1296-1297, 1595-1599).
3. **The hook in `idempiere.html`:** two script tags (`ws_kernel.js` + the SHA-256), a few lines after the boot overlays (near line 1266), and therefore two `sw.js`
   precache entries and a `CACHE_VERSION` step (every `idempiere.html` script is precached). Small in lines, but it is the production page and the conflict magnet.
4. **Idempotence and persistence (owner-level decision):** the page writes its whole database to its resident cache (`_persistBundle`) on installs; a ledger replayed at
   every boot would meet its own rows. Options: mark applied entry hashes in a table, or treat the ledger as an install (apply once, persist, like `installShard`).
5. **Two id laws:** rows the ERP page makes itself get negative ids through its op log; the ledger's rows are positive base rows. They do not collide, but the page's
   history / undo / team sync see the ledger's rows as base data, not as ops. Acceptable for "show it", to be stated; a real two-way bridge is a larger design.
6. **The witness:** GardenWorld login in the real page, the Invoice window opened by deep link, grid rows + record id per row counted, the posting view read, a reload,
   a tampered line refused; mutants: applied twice, tamper accepted, row in the DB but not in the grid.

## 10. Slice S3c — the filed document in the real ERP window (spec 2026-11-27, before code)
Claim F12 of §9.4, built on the list of §9.6. Owner, 2026-11-27, verbatim: *"yes, show the document in the real ERP window too."* On the open questions of §9.6 the
owner said: *"decide for me"*. **Decision taken for this slice:** the hand-over is IDEMPOTENT BY ENTRY HASH. The ERP page records which ledger entry hashes it has
applied and applies each entry at most once; re-opening the same workbook or reloading the page never files twice. (Not a one-time install.)
Code: bim-ootb `erp/ws_kernel.js` (`replayInto`, `dispose`), `erp/ws_kernel_web.js` (shell without a boot), `erp/door_handover.js` (new, both pages),
`erp/sheet_addin/file_it.html` + `file_it.js` + `runner.js` (the link), `erp/idempiere.html` (the hook), `erp/sw.js`, `erp/modules.json`.
Witness `erp/tests/witness_door_erp.js` (W-DOOR-ERP). Laws that bind it: TWIN, AD-LAYER (the window shows the document through the ONE generic engine: no
per-window code, no table-name branch, no second master-detail engine), DB policy (no binary), PERF BUDGET (cost logged), `sw.js` conflict rule.

### 10.1 Measured before the design (2026-11-27)
- One filing of the sample invoice is ONE journal entry of 18 ops: 2 `i_invoice` creates, 1 `c_invoice`, 2 `c_invoiceline`, 1 `c_invoicetax`, 6 `fact_acct`, 2 updates
  that carry the value they started from (`c_acctschema.c_period_id` old 200104, `c_bpartner` credit used / open balance old 161.12 → new 314.62), 4 `i_invoice` updates.
  Record ids come from the filing kernel (`c_invoice` 1300110, `fact_acct` 2300300-305, `i_invoice` 1000001-2): every workbook starts from the same seed, so two
  DIFFERENT workbooks mint the SAME ids.
- The seed's tables have NO primary key (`CREATE TABLE "C_Invoice" ("C_Invoice_ID" NUMERIC, ...)`): a second insert of the same row does not fail, it DUPLICATES.
  So "apply once" cannot lean on the database; it must be decided before the insert.
- `ad_table` gives the window of a document the way legacy zoom does: `C_Invoice` → `AD_Window_ID` 167 (Invoice (Customer)), `PO_Window_ID` 183 when `IsSOTrx='N'`.
- The ERP page's Posted button already reads `Fact_Acct` of the record (`_factPostings`, first accounting schema, with a note when more schemas posted); the grid row
  carries `data-ad-table` + `data-ad-record`; `?window=&record=` is a zoom to that record after login. Nothing in the window layer needs to change.
- The door files invoices only today (`sheet_door.js` refuses any template that is not `kind: "invoice"`; the browser kernel loads ONE process, Import Invoice).

### 10.2 Design
1. **`replayInto(db, text, opts)` in `ws_kernel.js`, outside `build`** (ONE implementation; `build`'s `replay` calls it): verify the chain (`verifyJournal`), check every
   payload against its digest, then apply the op groups in order with the kernel's one `apply` (moved out of `build` unchanged; `build` passes its own id counters and
   composite undo). It needs a database and the shell's hash only: no model layer, no save hooks, no kernel. Options used by the ERP page:
   `skip(entry)` (entries already applied), `guard: true` (below), `atomic: true` (one SQL transaction: all new entries of the text or none).
   **Guard (needed because the target is not a fresh seed):** before an entry is applied (a) every record key it creates (`<table>_id`, else `<table>_uu`) must be
   FREE, (b) every row it updates must exist and still hold the `old` value the entry recorded, where it recorded one. Otherwise the entry is refused with the table,
   the key and both values, and nothing of that text is applied. No table is named in the code: the rule reads the op.
2. **Finding 3 of §9.5 (save hooks never removed):** `build` remembers the validators it registered and the kernel gets `dispose()` that removes exactly those.
   `runner.js` disposes the kernel it leaves and closes its database (it could not before). Opt-in: nothing changes for a caller that never calls `dispose()`.
3. **Hand-over (`erp/door_handover.js`, one file for both pages, no table name in it).** `offer(name, lines)`: the page that filed verifies the workbook's whole
   ledger (`verifyJournal`) and keeps it in same-origin `localStorage` (`door_handover_v1`, one record per workbook chain, keyed by the hash of its first entry).
   `take(db, env)`: the ERP page verifies each kept ledger, runs `replayInto` with `skip` = "hash already in `door_ledger_applied`", `guard` and `atomic`, writes the
   applied hashes into the table `door_ledger_applied (hash, book, seq, ops, applied)` INSIDE the same database and the same transaction, and persists the database
   the page's own way (`_persistBundle`, as `installShard` does). The kept record is NOT deleted: it is the hand-over; the table decides. Nothing leaves the device.
   Log: `§DOOR-HANDOVER applied=N skipped=M refused=K`, one `§DOOR-HANDOVER-REFUSED book=... why="..."` per refusal, `§DOOR-HANDOVER-COST`.
   A refusal is also shown to the user in plain words in the page's status line and on the login card.
4. **The link.** After a filing `file_it.html` shows "Open in the ERP": `../idempiere.html?window=<W>&record=<id>`, W read from `ad_table` in the filing kernel's
   dictionary by legacy's zoom rule (PO window when the record's `IsSOTrx` is `N`), id = the filed record. The click calls `offer` first. No login is put in the link.
5. **The hook in `idempiere.html`:** one block after the boot overlays and before the login: if `localStorage` holds a hand-over, load `door_handover.js` (which loads
   `ws_kernel.js` + `ws_kernel_web.js` for the verifier, nothing else) and call `take`. A page with no hand-over loads no script and runs no query.
6. **How these rows relate to the page's own op log and id law (§9.6 item 5), stated:** they are BASE rows at the ledger's own positive ids, like seed rows; they are
   not ops in the page's signed op log. The page's own history, undo and Team sync do not see them as changes; a later edit of such a row by the user is an ordinary
   op on a base row. They live in the page's resident database (IndexedDB bundle), so they survive what the bundle survives and are lost when it is reset: then the
   kept hand-over applies again at the next boot.

### 10.3 Claims (W-DOOR-ERP; headless Chromium on the real `file_it.html` and the real `idempiere.html` over a local static server, real file chooser, the page's own
login card; verdict line `§DOORERP-<case> verdict=PASS|FAIL|INCONCLUSIVE judged=N failed=M threw=T`; INCONCLUSIVE when nothing was judged; a mutant that crashes is not a kill)
| ID | Claim | Issue it exposes | Falsifier (mutant) |
|----|-------|------------------|--------------------|
| E1 BOOKS | The sample invoice filed on `file_it.html`, then the page's own "Open in the ERP" link followed: after login the ERP page's DB holds that invoice once: DocumentNo, partner, grand total, DocStatus, posted and the `Fact_Acct` rows equal the filing page's (and the fingerprint equals the node oracle's); debits = credits > 0; the page logged `§DOOR-HANDOVER applied=1 skipped=0 refused=0` | the document exists only inside the filing page | M1 hand-over not offered by the link |
| E2 WINDOW | What the user sees: the link lands in the Invoice window (window id from the dictionary) on that record: grid rows counted, record id per row == the filed id, DocumentNo / partner / total cells as in the DB; the Invoice Line tab shows the 2 lines WITHOUT Save; the Posted view shows the `Fact_Acct` rows of the page DB for that record, balanced; back on the parent tab the same row is there. The same window opened from the MENU (no zoom) lists the record exactly once | the row is in the DB but the window does not show it | M2 grid row faked without the DB row (the witness reads both) |
| E3 GENERIC | A ledger entry of ANOTHER document kind (a Sales Order saved through the node kernel's model layer) handed over the same way is applied by the SAME hook with zero new code and opens in ITS window (id from the dictionary) with its line; `door_handover.js` and the hook hold no table name; the existing W-WINDOW-SWEEP (X of N AD windows) gives the same lines before and after, also on a page that took a hand-over | the hook is per-document code | M3 hook applies only one table |
| E4 ONCE | Reload the ERP page: `applied=0 skipped=1`, still exactly one invoice, 6 `Fact_Acct` rows. The same workbook filed again with a new number (2 ledger entries, chained) and its link followed: `applied=1 skipped=1`, exactly one invoice of each number | a reload or a re-open files twice (no primary key stops it) | M4 applied hash not recorded |
| E5 REFUSED | (a) one character changed in a kept ledger line, (b) a line that is not a journal entry, (c) a different workbook whose record ids are already used in these books, (d) a ledger whose updated row no longer holds the value it started from: each REFUSED, named in the log and in plain words on the page, and the DB is unchanged (row counts of every touched table) | a tampered or colliding line is applied, or half applied | M5 tampered line applied; M6 used ids not checked |
| E6 KEPT | After the page's own persist and a reload the boot reads the resident bundle (`db=idb_cache`) and the invoice with its posting is there (`applied=0 skipped=1`); after a normal save made in the page (a new record through the toolbar) and another reload both are there | the hand-over lives in memory only | M7 no persist after applying |
| E7 HOOKS | The hand-over adds no save hook: `AdModelVal.registeredCount()` on a page that took a hand-over == on a page that took none (same steps, > 0). Node: `replayInto` on a bare seed database == `build().replay` (same fingerprint), `replay` still passes its old witnesses, and `dispose()` returns the validator count to what it was before `build` | a second set of save hooks on the live page | M8 hand-over installs save hooks |
| E8 COST | `§DOOR-HANDOVER-COST` ms (scripts / verify / apply / persist), entries, ops applied, bundle bytes; and a page with NO hand-over requests none of the door's scripts | unmeasured weight; every user pays for the door | — |
| E9 NOTHING LEAVES | Across the run every request is a GET to the page's own server | the ledger is sent somewhere | — |
| E10 OLD | W-FILE-IT 40, W-SHEET-ADDIN 59, W-SHEET-DOOR 21, W-SHEET-HISTORY 20 print their verdict lines unchanged; W-MANIFEST-ROUNDTRIP as on main; a named set of the witnesses that load `ws_kernel.js` gives the same last verdict line before and after | the kernel restructure broke something | — |

Not claimed (stated up front): real Excel; any tenant other than the GardenWorld demo; two different workbooks in ONE ERP book (they mint the same record ids:
the second is refused, E5c, not merged); a hand-over into books the user has since changed in the same rows (refused, E5d); the page's own op-log edits of the
same rows (tip-shadowed, not judged); undo / history / Team sync of handed-over rows (they are base rows, §10.2 item 6); the Posted view showing more than the first
accounting schema (it is the page's existing behaviour).

### 10.4 RESULTS — S3c (2026-11-27, bim-ootb `feat/door-handover-erp`, PR #3484, merged `c848fdec`)
Command: `env -u DBUS_SESSION_BUS_ADDRESS DOORERP_MUTANTS=1 node erp/tests/witness_door_erp.js` (headless Chromium, puppeteer 24, `--no-sandbox --disable-gpu`, on the REAL
`erp/sheet_addin/file_it.html` and `erp/idempiere.html` served from the tree; real file chooser, real download, the ERP page's own login card: GardenWorld, GardenAdmin;
one browser context per scenario; the page's service worker left on). **REAL EXCEL WAS NOT RUN.**
```
§DOORERP-ORACLE direct ok=true fingerprintBytes=662 node door verdict=FILED sameFingerprint=true ledgerLineChars=11603
§DOORERP-E1 PASS 8/8 · E2 PASS 6/6 · E4 PASS 5/5 · E6 PASS 2/2 · E3 PASS 4/4 · E5 PASS 10/10 · E7 PASS 4/4 · E8 PASS 2/2 · E9 PASS 2/2 · E10 PASS 4/4     (every case threw=0)
  page: §DOOR-HANDOVER applied=1 skipped=0 refused=0 books=1 ops=18 persisted=Y          (first visit through the link; §IDEMPIERE boot db=network)
  page: §DOOR-HANDOVER-COST ms=24 scriptsMs=4 applyMs=5 persistMs=14 entries=1 ops=18 saveHooks=6->6      §PROJ-SNAPSHOT ... bytes=32841728
  page: §POSTED-FACTS table=C_Invoice rec=1300110 schema=101 lines=3 schemas=2 dr=153.5 cr=153.5 balanced=true
  page: §DOOR-HANDOVER applied=0 skipped=1 refused=0 books=1 ops=0 persisted=-           (reload; boot db=idb_cache)
  page: §DOOR-HANDOVER applied=1 skipped=1 refused=0 books=1 ops=17 persisted=Y          (the workbook filed again: 2 chained entries)
  page: §DOOR-HANDOVER applied=0 skipped=2 refused=0 books=1 ops=0 persisted=-           (after a normal save in the page and a reload; boot db=idb_cache)
  page: §DOOR-HANDOVER applied=1 skipped=0 refused=0 books=1 ops=15 persisted=Y          (the Sales Order's entry)
  page: §DOOR-HANDOVER applied=0 skipped=0 refused=3 books=3 ops=0 persisted=-
  page: §DOOR-HANDOVER-REFUSED book="payload-changed.xlsx" why="journal payload of seq 1 does not match its digest"
  page: §DOOR-HANDOVER-REFUSED book="header-changed.xlsx" why="journal does not verify: broken at line 1 (content)"
  page: §DOOR-HANDOVER-REFUSED book="not-a-ledger.xlsx" why="journal does not verify: broken at line 1 (unparseable)"
  page: §DOOR-HANDOVER applied=0 skipped=1 refused=3 books=4 ops=0 persisted=-
  page: §DOOR-HANDOVER-REFUSED book="other-workbook.xlsx" why="entry 1: i_invoice 1000001 is already in these books"
  page: §DOOR-HANDOVER-REFUSED book="moved-on.xlsx" why="entry 1: c_bpartner 117 so_creditused is 314.62 in these books, the ledger started from 161.12"
  page: §DOOR-HANDOVER-REFUSED book="two-entries.xlsx" why="entry 2: c_bpartner 117 so_creditused is 314.62 in these books, the ledger started from 161.12"
§DOORERP-NET serverRequests=5006 notGET=0 pageRequestsToOtherHosts=1 ["GET https://www.idempiere.org/short-donate/"]
§DOORERP-OLD witness_sheet_door.js -> §SDOOR-VERDICT PASS judged=21 failed=0 · witness_sheet_addin.js -> §SADDIN-VERDICT PASS judged=59 failed=0 ·
   witness_sheet_history.js -> §SHIST-VERDICT PASS judged=20 failed=0 · witness_file_it.js -> §FILEIT-VERDICT PASS judged=40 failed=0   (W-FILE-IT run alone with its mutants: 9/9)
§DOORERP-MUTANTS killed=13/13
§DOORERP-VERDICT PASS judged=47 failed=0 (headless Chromium on the real file_it.html and idempiere.html; real Excel NOT run)
```
- **E1 / E2.** The link the filing page offers is `../idempiere.html?window=167&record=1300110`: 167 is what the ERP page's own `AD_Table` gives for `C_Invoice`. After it is
  followed the ERP page DB holds the invoice once: id, DocumentNo, partner, 153.50, CO, posted, and the 6 `Fact_Acct` rows equal the filing page's row for row; fingerprint ==
  the node oracle's; a page that took no hand-over holds none. The window shows it through the generic engine: the dictionary's 5 tabs, form on Record 1 of 1, grid 1 row with
  `data-ad-record` 1300110 and the partner by name, "Invoice Line" 2 rows (their ids the DB's, parent of each == the invoice) with no save on the page, the Posted button's view
  = the 3 rows of accounting schema 101 (12110 debit 153.50, 41000 credits 123.50 + 30.00, balanced) with its note that 1 more schema posted, back to the parent row intact; from
  the MENU the window lists the record once (legacy's only-current-rows filter leaves the 20 seed invoices out, so it is the only row).
- **E3.** The door files invoices only today. A Sales Order made by iDempiere's Import Order (206) in the node kernel (one entry, 15 ops: `c_order`, 2 `c_orderline`,
  `c_ordertax`, 2 storage reservations, `i_order`) went through the SAME hook: `applied=1`, the order and its 2 lines equal the node kernel's, window 143 (the dictionary's)
  shows 1 row and "Order Line" 2 rows. `door_handover.js` and the 3-line hook name none of the dictionary's 1,004 tables.
- **E4 / E6.** Reload: `applied=0 skipped=1`, one invoice, 2 lines, 1 tax row, 6 entries, and the boot read the resident bundle (`db=idb_cache`): the page kept it, it was not
  applied again. The downloaded workbook filed again with a new number (2 chained entries): `applied=1 skipped=1`, one invoice of each number, 12 entries, the customer's open
  balance equal to the filing page's. Then a new Greeting saved through the toolbar (the page's own op log, record id -3) and another reload: `applied=0 skipped=2`, both
  invoices with the oracle fingerprint, the Greeting in its window, the Invoice window listing both.
- **E5.** The door's own offer refuses a ledger with a broken chain. Six refusals on the ERP page, each named in the log and in plain words on the page ("Not taken into these books: ... Nothing was changed."): a changed payload character, a changed
  header, a non-entry (the books then equal a page that took no hand-over: 8 table counts, the customer's balances, the schema's period, no applied-hash table); a different
  workbook (same record ids), an update of a row that moved on, and a 2-entry ledger whose second entry is refused (its first entry's record is NOT left behind): the books stay
  exactly as after the first, good, ledger.
- **E7 / E8.** Validators registered on the live page: 6 with a hand-over, 6 without, 6 -> 6 across it. A page with no hand-over loads none of the door's scripts (265 script
  elements, no `DoorHandover`, no `WsKernel`); one with a hand-over loads exactly `door_handover.js`, `ws_kernel_web.js`, `ws_kernel.js`. Cost of one hand-over: 24-41 ms
  (scripts 3-6, apply 5-12, persist 14-24), the persisted bundle is 32.8 MB (it is the page's whole database, as for `installShard`).
- **Mutants (each a rewritten served file, a child run, threw=0 required):** link does not hand over→E1 · grid row faked without the DB row→E2 · row in the DB not in the
  grid→E2 · hook applies one table only→E3 · entry applied twice→E4 · applied hash not recorded→E4 · tampered line applied→E5 · used ids not checked→E5 · moved-on row
  overwritten→E5 · refusal not atomic→E5 · no persist after applying→E6 · hand-over installs save hooks→E7 · every page loads the door→E8.

**Lines (AD-LAYER rule 4, stated).** `erp/idempiere.html` +4 / −0: one hook block in the boot, before the login. The window layer (grid, tabs, master-detail, Posted) got 0
lines: no per-window code, no table-name branch, no second master-detail engine; nothing there was a special case to delete. `erp/ws_kernel.js` +88 / −40: `replay`'s body
(14 lines) is deleted from `build` in favour of the one `replayInto`; `apply` moved out of `build` (same lines). `runner.js`: the "leave the database open" workaround of §9.5
finding 3 is deleted. Whole PR: 11 files, +770 / −59 (witness 521, `door_handover.js` 101).

**Other runs, before (origin/main `f2b4587a`) and after:**
- *X of N windows.* The dictionary-wide engine sweeps give identical §-lines before and after: W-GRIDTAB-CONTRACT `windows=130 tabs=282 PASS 265 INCONCLUSIVE 17` (287 lines),
  W-GRID-COLS `PASS 1126/1126 tabs` (1,131 lines), W-WINDOW-LENS `PASS judged=8` over every active window (13 lines).
- *W-WINDOW-SWEEP (`poc_window_sweep_live.js`, the live page, playwright).* A full run (332 windows with a menu leaf) is not feasible here: on `main` one window took 12 to 20
  minutes (User 739 s, Business Partner about 20 min) and many tabs come back `NOFORM` (INCONCLUSIVE). Run on 9 trade-cycle windows instead (143 Sales Order,
  162, 167 Sales Invoice, 168, 169, 170, 178, 181, 183), three ways (5 more were cut off by the time limit and judge nothing):
  before == after, line for line, all 9 (`windows_ok 1 of 3 · tabs form-complete 6 of 12 · dictionary fields missing 0 of 101` on 143 / 167 / 178; the other 6 the same
  GAP / INCONCLUSIVE lines as `main`); on a page that had TAKEN a hand-over 8 of the 9 lines are again the same and the Invoice window gets MORE tabs judged
  (form-complete 3 of 5 instead of 1 of 5, since its line and schedule tabs now have a parent row; dictionary fields missing 0 of 131).
- *Kernel witnesses.* The 69 test files that load `ws_kernel.js` (erp/tests, pdf/tests, capex/tests, devtools; W-FILE-IT and this witness apart): 66 print the same exit code and
  last verdict line on both sides (9 of them non-zero on BOTH sides with identical lines: not caused here, not investigated). The other 3 (`witness_branch_day_close`,
  `witness_idempiere_open`, `witness_sapbc_open`) FAIL on the baseline and PASS on the branch for a reason of the baseline, not of the change: the baseline ran from a file copy
  of `origin/main` with no git, and these three compare files with `origin/main` through git (re-run on the copy: same failure).
- W-MANIFEST-ROUNDTRIP (CI flags `--skip-c7 --skip-c9`): `claims=47/47 red=31/31 verdict=PASS`; `gen_manifest --check` PASS; eslint clean; CI green (fast-checks, e2e-tests, live-json-editor).

**Findings (each from a failing check or a measurement):**
1. **The seed's tables have no primary key**, so applying an entry twice does not fail, it duplicates (mutant M5: 2 invoices). "Once" is decided before the insert: the applied
   hashes are rows of `door_ledger_applied` in the same database and the same SQL transaction as the entry's rows, and the guard refuses a key that is already there.
2. **Two different workbooks cannot share one ERP book today.** Each workbook's books start from the same seed, so the second mints the same record ids (`c_invoice` 1300110,
   `i_invoice` 1000001); it is refused, named, nothing applied. One workbook, any number of filings, works. Merging two needs the ids re-banded (as a born tenant's are): a larger design.
3. **A ledger's updates are absolute values** (the customer's credit used: old 161.12, new 314.62). Applied to books that have moved on they would overwrite; the guard compares
   the recorded `old` value and refuses (mutant M9: the balance became 999).
4. **§9.5 finding 3 fixed at its root, opt-in.** `build()` remembers the validators it registered; `dispose()` removes exactly those; the runner disposes and closes the kernel
   it leaves. Measured in `file_it.html` over 5 different workbooks: validators 71 / 137 / 203 / 269 / 335 and JS heap 39 / 158 / 190 / 224 / 257 MB before; 71 every time and at
   most 125 MB after. Nothing changes for a caller that never calls `dispose()`: this witness's own node process held 533 validators after 8 kernels (shown by E7).
5. **The offer checks the chain, the ERP page checks the payload too.** `verifyJournal` does not read payloads, so `offer` keeps a ledger whose payload was edited; the ERP page's
   replay refuses it (digest). And a hash chain proves the ledger was not edited, not WHO wrote it: any page of this origin can write a hand-over (as it can write the bundle
   itself). Signing (W-SIGN) is still not wired (§6.2).
6. **Three witness defects found by its own failing checks:** puppeteer's `request` event does not report what the service worker answers and the resource-timing buffer stops at
   250 entries (the "exactly these 3 scripts" check now reads the document's script elements); the "no table named" check fired on `.test(` because the dictionary has a table
   named `Test` (the code lost its `.test(`, the check stayed strict); E10 first took W-FILE-IT's first verdict line, which is a child's.
7. **The Posted view shows the first accounting schema only** (3 of the 6 entries, with a note). It is the page's existing behaviour, not touched; legacy's Account Viewer lets
   the user pick the schema: a look-and-feel gap for the ERP UX lane.
8. **One request to another host in the whole run:** an ERP page asked for `GET https://www.idempiere.org/short-donate/` (no body; the URL is in the dictionary's context help rows,
   not in the door's code); blocked by the witness, reported, not traced further.
9. **Governance:** `gen_manifest --write` sees a new file only once it is added to git; a lazy list must be an array literal for the manifest reader; `ws_kernel.js` and
   `ws_kernel_web.js` are now precached (the ERP page may load them). The tool again proposed unrelated `uses` drift (2 modules) and a second `CACHE_VERSION` step; not taken (v1151, one step).

**Deployed and fetched back (2026-11-27):** `erp/idempiere.html` and `erp/sheet_addin/file_it.html` on `https://red1oon.github.io/bim-ootb/` are byte-identical to the merged
files (sha256 `391218a9b33e`, `0147f5f616ec`); the JS is the deploy's minified build; the live `sw.js` carries `v1151` and `door_handover.js`. The hand-over was run once on the LIVE site, headless:
```
§DOORLIVE-FILED readyMs=2896 text="Filed. AR Invoice 100001 for C&W Construction is in the books (Completed)." link=../idempiere.html?window=167&record=1300110 id=1300110
  live page: §DOOR-HANDOVER applied=1 skipped=0 refused=0 books=1 ops=19 persisted=Y
  live page: §DOOR-HANDOVER-COST ms=24 scriptsMs=2 applyMs=7 persistMs=15 entries=1 ops=19 saveHooks=6->6
§DOORLIVE-DB invoice=[[1300110,"100001",153.5,"CO","Y"]] fact=[[518,153.5,0],[758,0,123.5],[758,0,30],[518,130.48,0],[758,0,104.98],[758,0,25.5]] factEqualsFilingPage=true
  live page: §ZOOM window=167 C_Invoice.C_Invoice_ID=1300110 rows=1 landed=true from=deeplink
§DOORLIVE-WINDOW gridRows=[["C_Invoice","1300110","100001"]] pageErrors=0 requestsElsewhereOrNotGET=1 ["GET https://red1oon.github.io/favicon.ico"]
§DOORLIVE-VERDICT PASS (one live run, not a witness in the tree)
```
(19 ops: the page's sample has a blank number, so the entry also moves the document sequence; the guard checked that row too.)

**Not yet (stated, not hidden):** REAL EXCEL is still not run. The books are the GardenWorld demo with the page's own login; no tenant choice in the door. Two different workbooks
in one ERP book (finding 2). A hand-over into books changed in the same rows is refused, not merged (finding 3); the page's OWN op-log edits of those rows are tip-shadowed over
the base rows and were not judged. Handed-over rows are base rows: the page's history, undo and Team sync do not see them as changes (§10.2 item 6). A workbook reopened
WITHOUT filing offers no link (the link appears after a filing). The kept hand-over is never pruned from `localStorage` (about 12 KB per filing; a full store is said in words,
not witnessed). The note on the page is English only. The door files invoices only; the order path was shown at the hook, not at the door. W-WINDOW-SWEEP was run on
9 of 332 windows. W-DOOR-ERP is not wired into CI (same as S1, S3, S3b, S9). A phone was not tried.

## 11. Slice S4 — WPS: the menu on it, the file with it, and mobile (spec 2026-11-27, before code)
Owner, 2026-11-27: *"Make it work on or with WPS, the Chinese clone of MSExcel. In mobile can it work with the mobile version? Or we just use it as now as served by our URLs?"*
Three answers, each proven as far as this machine can: (1) **ON** WPS desktop = a WPSJS add-in on the same host interface (§8.1); (2) **WITH** WPS on any device = the
no-add-in path of §9 (a workbook WPS saves, opened in `file_it.html`; the PDF page's `.xlsx` opened back in WPS); (3) **mobile** = what the sources say, with UNKNOWN where
they are silent. **WPS is NOT installed here (only LibreOffice at `/usr/bin/soffice`) and no software is installed for this slice: real WPS is NOT run.** Everything
under (1) is proven against a FAKE WPS object model written only from the API names cited below, exactly as S3 did for Excel; (2) uses LibreOffice as a STAND-IN for
"saved by another office suite" (WPS's own writer is NOT run); (3) uses headless Chromium device emulation, which is not a phone.
Code (bim-ootb): `erp/sheet_addin/wps_host.js`, `erp/sheet_addin/wps/{ribbon.xml, index.html, main.js, ribbon.js, jsplugins.xml, images/}`, `taskpane.js`/`taskpane.html`
(host chosen by what exists), `excel_host.js` (two helpers exported, no change of behaviour). Witnesses `erp/tests/witness_sheet_wps.js` (node, W-SHEET-WPS) and
`erp/tests/witness_sheet_wps_page.js` (headless Chromium, W-SHEET-WPS-PAGE); the fake WPS object model is `erp/tests/fake_wps.js`.

### 11.1 Sources (EXTRACT, never invent; every WPS name used must be on this list, read 2026-11-27)
**Finding 0 (stated first): the WPS developer documentation site is not readable by a fetch tool.** `open.wps.cn/documents/...` is a client-rendered single-page app: the
server returns an empty shell (`<div id="root">`, 609 bytes); `solution.wps.cn/docs/client/api/...` is the WPS *WebOffice* (server/web SDK) product, a different object model, NOT used.
What WAS read are WPS's own published toolkit packages on npm (same maintainer account for both; the scaffold of one depends on the other), which are the add-in's real
file layout and the ET object model as typings. Where the doc site would say more, this section says UNKNOWN.
- **[S-A] `wpsjs` 2.2.3** (WPS add-in toolkit; npmjs.com/package/wpsjs; tarball registry.npmjs.org/wpsjs/-/wpsjs-2.2.3.tgz). Its spreadsheet scaffold `packages/@wps-jsapi/et/`
  is the layout a WPSJS spreadsheet add-in has: `ribbon.xml` (`<customUI xmlns="http://schemas.microsoft.com/office/2006/01/customui" onLoad="OnAddinLoad">`, `ribbon/tabs/tab/group/button`,
  callbacks `onAction`, `getImage`, `getLabel`, `getEnabled`, `getVisible`), `index.html` (comment: the add-in's entry file, WPS loads it at startup; it loads `main.js`), `main.js`
  (`document.write` of `js/ribbon.js`), `js/ribbon.js` (global functions `OnAddinLoad(ribbonUI)`, `OnAction(control)` with `control.Id`, `GetImage(control)`; calls
  `window.Application.ActiveWorkbook`, `.PluginStorage.setItem/getItem`, `.CreateTaskPane(url)` -> `.ID` / `.Visible`, `.GetTaskPane(id)`, `.ShowDialog(url, title, w, h, modal)`),
  `js/taskpane.js` (a pane page reads `window.Application.ActiveSheet.Cells.Item(1, 1).Formula`: Item is 1-based), `manifest.xml` (only for custom functions, not needed here).
  **Install / deploy** from `src/lib/publish.js`, `debug_xmlplugin.js`, `debug_publish.js`: *online mode* = a server directory whose `ribbon.xml` is reachable (the tool says the
  address must end with `/` and `<address>ribbon.xml` must open as text starting `<customUI`); the user's WPS learns of it from `<jsplugins><jspluginonline name type url .../></jsplugins>` with
  `type` = `et` for a spreadsheet add-in (`debug_xmlplugin.js`: `addonType ... "et"`); `publish.xml` lives at `%APPDATA%/kingsoft/wps/jsaddons/publish.xml` (Windows),
  `~/Library/Containers/com.kingsoft.wpsoffice.mac/Data/.kingsoft/wps/jsaddons/publish.xml` (macOS), `~/.local/share/Kingsoft/wps/jsaddons/publish.xml` (Linux) (`debug_publish.js GetPublistXmlPath`);
  the user-facing install page (`res/publish.html`) talks to a local service of the desktop client, `http://localhost:58890/deployaddons/runParams` (HTTP 58890, HTTPS 58891).
  **Platform evidence in the same package** (README release notes): "v1.4.6 fixes debug failing under linux", "v1.4.10 ... error on linux" , "v2.1.8 added PC HarmonyOS (鸿蒙) adaptation code",
  "v2.2.0 added Mac adaptation code"; its platform branches are `win32`, `darwin`, else Linux; **no Android or iOS branch anywhere**.
- **[S-B] `et-jsapi-declare` 2.5.0** (npmjs.com/package/et-jsapi-declare; the scaffold's `devDependencies`; file header "Copyright @ 2012-2019, Kingsoft office"; its licence forbids
  modification or sale, so NOTHING of it is copied into the repo: names only). `index.d.ts`: `window.Application` is the recommended global; **`EtApplication` is marked `@deprecated`**
  ("use the global Application object") — so the task's `wps.EtApplication()` is not used; `CreateTaskPane(url, title?)` (comment: set `Visible = true` to show), `GetTaskPane(id)`,
  `CustomTaskpane { Delete(), DockPosition, ID, Visible, Navigate(url), Width... }`, `PluginStorage { setItem(key, number|boolean|string), getItem(key): string }` (not persisted, shared between the
  pages of one add-in), `RibbonUi { Invalidate, InvalidateControl, ... }`. `lib.et.d.ts`: `Application { ActiveSheet, ActiveWorkbook, ActiveCell: Range, UserName: string, Workbooks }`;
  `Workbook { Name, Worksheets: Sheets, Sheets, ActiveSheet, Save() }`; `Sheets { Add(Before?, After?, Count?, Type?): Worksheet, Count, Item(Index: string|number) }`;
  `Worksheet { Name, Visible: XlSheetVisibility, Cells: Range, Range(Cell1, Cell2?), UsedRange: Range, Activate(), Delete() }`; `enum XlSheetVisibility { xlSheetVisible = -1, xlSheetHidden = 0,
  xlSheetVeryHidden = 2 }`; `Range { Value2: string|Array, Formula: string, NumberFormat: string, Row, Column, Rows, Columns, Count, Cells, Item(RowIndex, ColumnIndex?), Worksheet, Clear(), Address(...) }`.
  **These are typings: they give names and shapes, not behaviour** (what a date cell's `Value2` holds, whether a missing sheet's `Item` throws, 0 or 1 based `Sheets.Item`, whether `Sheets.Add`
  activates the new sheet): all UNKNOWN until real WPS runs, and each is a stated assumption in 11.2.
- **[S-C]** `forum.wps.cn/topic/86364` (WPS developer forum, 2026-04-25; WPS staff reply 2026-04-29): in a `toggleButton`, `onAction` receives `(pressed, control)` in WPS but `(control, pressed)` in the
  VBA ribbon standard; WPS replied it will consider compatibility, no date. **Our ribbon uses `button` only** (`onAction(control)`, as the scaffold does), so the difference does not touch this slice.
  `forum.wps.cn/topic/47510` (2024-12-26): on macOS the in-app install did not work for the poster (the 58890 connection failed); a hand-edited `publish.xml` did.
- **[S-D] Microsoft** `learn.microsoft.com/en-us/office/dev/add-ins/overview/office-add-in-availability` (`ms.date` 2026-08-13): the Excel rows are Office on the web, Windows (365, 2021 retail, 2024 / 2021
  volume), Mac, and **Office on iPad (Microsoft 365)** (task pane and content add-ins, ExcelApi 1.1 to 1.21). Excel on iPhone and Excel on Android are **not in the table** (the phone footnotes there belong to Outlook).
- **[S-E] discounted:** `bbs.wps.cn/topic/82371` (a community post, 2026-02-11, titled as a DeepSeek comparison) claims WPS add-ins cover "Win/Mac/Linux/Android/iOS/Web"; its author's own comment says it is "mainly based on
  the situation in 2021", it cites nothing, and it contradicts [S-A]. Not relied on.

### 11.2 Design
- **`wps_host.js`** = the SAME host interface as §8.1 (`readCells`, `writeCells`, `readSheetValues`, `getHidden`, `setHidden`, `userName`, `activeSheet`, `visibleSheets`, `selectedCell`), over the WPS
  `Application` object. `create(app, deps)`; `deps.ex` = the Excel layer's two value rules (`engineValue`: a date-formatted number as its ISO day, 15 significant digits; `textForCell`: a written text
  starting `=` gets an apostrophe) — ONE rule, not a copy (AD-LAYER rule 5); `host_shim.js` does not change; the host holds no invoice word, no cell address, no logic. Mapping, every name from [S-B]:
  sheet by name = walk `Workbook.Worksheets` with `Count` and `Item(i)` (1-based, as `Cells.Item` is in [S-A]) comparing `.Name`; a cell = `Worksheet.Range("B3")` then `.Value2`, `.NumberFormat`; **never a
  multi-cell `Value2`** (the shape of an array result is UNKNOWN): a used range is walked cell by cell with `UsedRange.Row/Column/Rows.Count/Columns.Count` and `Cells.Item(r, c)`; formula = `.Formula`
  starting `=`; a hidden sheet = `Sheets.Add()`, `.Name = n`, `.Visible = 2` (xlSheetVeryHidden), then the previously active sheet `.Activate()`d again (assumption: `Add` activates, as Excel's does); its cells
  are written one by one with `NumberFormat = "@"` BEFORE `Value2` (a chunk of digits, or one starting `=`, stays text; assumption: WPS honours `@` as Excel does); rewrite = `UsedRange.Clear()`;
  who = `Application.UserName` (WPS's own user name, unlike Excel's workbook-setting; the pane's name box is therefore read-only there); selected cell = `ActiveCell` with `.Worksheet.Name`, `.Row`, `.Column`.
- **The add-in files** `erp/sheet_addin/wps/`, laid out as [S-A]'s scaffold: `ribbon.xml` (one tab "Sheet Door", one group, four `button`s: `btnFileIt`, `btnStamp`, `btnCellHistory`, `btnCheckHistory`),
  `index.html` -> `main.js` -> `ribbon.js` (`OnAddinLoad`, `OnAction`, `GetImage`; an id -> action table `{btnFileIt: fileit, ...}`, nothing else), `images/door.svg`, and `jsplugins.xml`
  (`<jspluginonline name="SheetDoor" type="et" url="https://red1oon.github.io/bim-ootb/erp/sheet_addin/wps/"/>`, the attributes the tool itself writes for an online add-in). `OnAction` opens the pane:
  first click `CreateTaskPane(<taskpane.html?action=..>)`, `.Visible = true`, its `ID` kept in `PluginStorage`; later clicks `GetTaskPane(id)`, `.Navigate(<url>)`, `.Visible = true` (a pane that no longer
  exists: create anew). The pane URL is resolved from the entry page's own address (`../taskpane.html`, the scaffold's `GetUrlPath()` way), so a debug copy works too.
- **ONE pane, not two.** `taskpane.html` / `taskpane.js` / `runner.js` are reused; `taskpane.js` picks the host by what exists (`window.Application.PluginStorage` -> WPS host; else Office.js -> Excel host). Two changes
  follow from WPS: the Office.js `<script>` is written only when no WPS `Application` exists (a pane in WPS must not wait on a Microsoft CDN), and the name box is read-only when the host cannot set a name.
  **Whether a pane served from a remote https address receives `window.Application` at all is UNKNOWN** ([S-A]'s pane is a local file and calls it directly): if it does not, the pane says so in words and the
  four actions stay on the page route (§9). This is the first thing a real-WPS run must settle.
- **WITH (no add-in):** §9's `file_it.html` + the PDF page's `.xlsx`. What is measured here: a workbook re-saved by LibreOffice (stand-in) and what it loses; both pages at a phone viewport.

### 11.3 Claims (W-SHEET-WPS `§SWPS-<case> verdict=PASS|FAIL|INCONCLUSIVE judged=N failed=M`; W-SHEET-WPS-PAGE `§SWPP-<case> ...`; INCONCLUSIVE when nothing was judged; a mutant that crashes is not a kill)
| ID | Claim | Issue it exposes | Falsifier (mutant) |
|----|-------|------------------|--------------------|
| P1 SAME | The one shim, driven through `wps_host.js` on the fake WPS object model, gives the same verdict, the same writes, the same read set (exactly the template's cells, built by hand in the witness), the same C_Invoice + lines + Fact_Acct fingerprint, and (clock and ids fixed) the same ledger line BYTE FOR BYTE as through the plain fake host and through `excel_host.js` on the fake Office.js; no decoy cell is read or written | the WPS layer adds, loses or reformats something (twin breach) | M1 host reads the whole sheet; M6 date conversion dropped |
| P2 WRITESET | Visible writes == the engine's `writes` == {docno, status}; a cell-by-cell diff of the whole workbook shows only the status cell changed; a wrong subtotal (153.51) writes only the status cell ("Not filed: ..."), adds no ledger row, the kernel journal does not move | the menu writes outside its tags; a refusal leaves a trace | M2 host writes one extra cell |
| P3 LONG | A history entry of >32,767 characters (453 cells incl. emoji) is split across chunks, none truncated by the fake (it truncates like the real limit), re-joined byte for byte, `ws_kernel.verifyJournal` accepts it; a second Stamp is NO-OP and writes nothing; one edit then Stamp = one row, one CELL_SET; one character changed in the LAST chunk is caught by Check history, a broken history refuses Stamp | a long entry is truncated silently; tamper in a split entry slips through | M7 text format skipped (a digit-only chunk is coerced) |
| P4 HIDDEN | `_door_*` sheets are created `Visible = 2`; rows written come back identical (digit-only, `=`-leading, padded text, ragged rows); a rewrite leaves no stale cell; the user's active sheet is the same after the sheet was added | a hidden sheet shows, or its text is coerced by the host | M5 hidden sheet left visible; M7 |
| P5 VALUES | A date serial with a date `NumberFormat` reaches the engine as its ISO day; 123.50000000000001 as 123.5; blank as null; text stays text; a written `=1+1` stays text; `ActiveCell` on a quoted sheet name parses to {sheet, cell}; the user's name is `Application.UserName` | the engine is fed WPS's raw values | M6 |
| P6 CITED | The fake WPS object model THROWS on any member not in its cited list (each name carries its [S-x] in the fake's source); every member name `wps_host.js` and `ribbon.js` use is on that list or is a plain JS name; a name off the list fails | an API name invented, not extracted | M10 host uses a name not on the list |
| P7 RIBBON | `ribbon.xml` parses with an independent parser (python3 `xml.etree`) and is `<customUI>` in the Office customUI namespace; its button ids == the `OnAction` table's ids both ways; every callback it names (`onLoad`, `onAction`, `getImage`) is a global function in `ribbon.js`; the table's actions == `SheetAddin.ACTIONS` both ways; every `getImage` target exists; `index.html` loads `main.js` and `main.js` loads `ribbon.js`; the pane URL resolved from the entry address is `taskpane.html` under `https://red1oon.github.io/bim-ootb/erp/sheet_addin/`, and so is `jsplugins.xml`'s url (ends `/`); ids unique; no `toggleButton` (the [S-C] difference) | a button that does nothing, or code no button reaches | M3 a ribbon button without a handler; M9 a handler id renamed |
| Q1 PANE | The REAL `taskpane.html`, with a fake WPS `Application` injected before the page loads and no Office.js: it chooses the WPS host; Stamp RECORDED (cells from the fake workbook); File it FILED with the oracle fingerprint through the pane's own runner; the name box is read-only and shows `UserName`; no request goes to a Microsoft host | the pane is Excel-only, or waits on a CDN | M12 pane always picks the Excel host |
| Q2 RESAVE | The lane's sample workbook, filed (one `_door_ledger` row), stamped (a history entry > 32,767 chars) and re-saved through LibreOffice headless (`soffice --convert-to xlsx`; STAND-IN, WPS's writer not run): measured per attribute (the `_door_*` hidden state, ledger and history chunk text byte for byte, formulas, date number format, cell values), then opened in the real `file_it.html`: `_door_tags` read, FILED, the ledger line replays (2 rows chained), same fingerprint as the original; the `.xlsx` of the PDF page (its history sheets) through the same re-save; any `_door_*` sheet visible after the re-save fails the claim | the file does not survive another suite; the loss is unmeasured | M4 the re-save step makes `_door_tags` visible (not detected = FAIL) |
| Q3 MOBILE | `file_it.html` and `pdf/index.html` at 390 x 844 (device pixel ratio 3, mobile and touch emulation): `scrollWidth <= innerWidth` (no horizontal scroll) on load and after a result is shown; the file control accepts a file; a sample invoice files (FILED) and a PDF opens (`§PDFED-OPEN ok=true`); logged `§DOOR-MOBILE` = first-load bytes, boot ms, JS heap MB after boot and after filing | the pages only work on a desktop width; the phone cost is unmeasured | M13 the page forced wide |
**Not claimed (up front):** real WPS (desktop, any OS) and WPS mobile; whether a remote https pane receives `window.Application`; WPS's real `Value2` / `Sheets.Item` / `Sheets.Add` / `@`-format behaviour
(all assumptions above); the ribbon's rendering; the install flow (`publish.xml`, port 58890) — written from the tool's source, not run; WPS's own xlsx writer (LibreOffice is only a stand-in); a real phone
(Chromium emulation sets viewport, pixel ratio, touch and user agent, not the phone's memory, CPU or WebView); WPS mobile and Excel mobile add-ins; CI wiring.

### 11.4 RESULTS — S4 (2026-11-27, bim-ootb `feat/sheet-addin-wps`, PR #3486)
Commands: `SWPS_MUTANTS=1 node erp/tests/witness_sheet_wps.js` and `env -u DBUS_SESSION_BUS_ADDRESS SWPP_MUTANTS=1 node erp/tests/witness_sheet_wps_page.js`. **REAL WPS WAS NOT RUN** (not installed here, nothing installed for this slice):
every WPS claim below is against the FAKE object model `erp/tests/fake_wps.js`, which is built only from the names in §11.1 and THROWS on any other (its 9 behavioural assumptions are printed as `§SWPS-FAKE-ASSUMES`).
```
§SWPS-P1 PASS 8/8 · P2 PASS 6/6 · P3 PASS 11/11 · P4 PASS 6/6 · P5 PASS 6/6 · P6 PASS 5/5 · P7 PASS 13/13
§SWPS-CITED wps_host.js uses 23 WPS names: Activate ActiveCell ActiveSheet ActiveWorkbook Add Cells Clear Column Columns Count Formula Item Name NumberFormat Range Row Rows UsedRange UserName Value2 Visible Worksheet Worksheets
§SWPS-COST stampGenesisChars=90979 cells=453 chunks=3
§SWPS-MUTANTS killed=8/8  (reads whole sheet→P1, extra cell written→P2, hidden sheet left visible→P4, date conversion dropped→P5, text format skipped→P4, a name off the list→P6, ribbon button without handler→P7, handler id renamed→P7)
§SWPS-VERDICT PASS judged=55 failed=0 cases=["PASS","PASS","PASS","PASS","PASS","PASS","PASS"] (fake WPS object model; real WPS NOT run)
§SWPP-Q1 PASS 4/4 · Q2 PASS 15/15 · Q3 PASS 8/8
§SWPP-MUTANTS killed=3/3  (pane always picks the Excel host→Q1, page forced wide→Q3, the re-save un-hides the _door_ sheets→Q2)
§SWPP-VERDICT PASS judged=27 failed=0 cases=["PASS","PASS","PASS"] (headless Chromium; fake WPS Application; openpyxl stand-in for the re-save; device emulation; real WPS NOT run)
```
Old witnesses on the touched files: W-SHEET-ADDIN still `PASS judged=59`, mutants 11/11 (its fake hosts moved to `erp/tests/sheet_fakes.js`: that file −136 lines, the shared module +146, `fake_wps.js` and the two new witnesses are additions);
W-FILE-IT `PASS judged=40`, mutants 9/9 (its pane case F10 and mutant M8 run against the changed `taskpane.js`); W-SHEET-DOOR 21 and W-SHEET-HISTORY 20 unchanged. `gen_manifest --check` PASS; eslint clean on everything touched.
- **P1 SAME:** the one shim through `wps_host.js` on the fake WPS gives the same verdict, writes, read set (exactly the 60 template cells, each once, no decoy), C_Invoice + lines + Fact_Acct fingerprint and — clock and ids fixed — the same
  11,594-character ledger line byte for byte as the plain host and `excel_host.js` on the fake Office.js. P2: writes == {docno, status}; a wrong subtotal writes only the status cell, no ledger row, journal unmoved. P3: a 90,979-character history
  entry (453 cells) stored as 3 chunks, re-joined byte for byte, `verifyJournal` accepts it; NO-OP stamp writes nothing; one edit = one CELL_SET; a changed character in the LAST chunk is caught and refuses Stamp. P4: hidden sheets created
  `Visible = 2`, digit-only / `=`-leading / padded rows come back identical, the user's active sheet unchanged. P5: date serial -> ISO day, 15 digits, blank -> null, `=1+1` written as text, `ActiveCell` and `UserName`.
  P7: `ribbon.xml` parses (python `xml.etree`), 4 plain `button`s (no `toggleButton`), ids == the `OnAction` table both ways, actions == `SheetAddin.ACTIONS`, every callback is a global function, and `ribbon.js` RUN on the fake WPS creates the pane once, then
  `Navigate`s it to `…/erp/sheet_addin/taskpane.html?action=<id>` for each button; `jsplugins.xml` is the https base ending `/`, type `et`.
- **Q1 PANE:** the real `taskpane.html` with the fake `window.Application` injected and no Office.js: Stamp RECORDED through the WPS host into a very hidden sheet; File it FILED with the engine's own fingerprint; the name box is read-only and shows `UserName`;
  no request to a Microsoft host. **Q2** and **Q3** below.

**Q2 — the file re-saved by another writer (stand-in). LibreOffice CALC IS NOT INSTALLED here** (deviation from §11.3: `soffice` exists but with Writer / Math / Base only; `§SWPP-STANDIN soffice=/usr/bin/soffice converts_csv_to_xlsx=NO said="... Error: source file could not be loaded"`).
The stand-in is **openpyxl 3.1.5** (an independent xlsx reader + writer in Python, not an office suite and not WPS). What the re-save of a filed + stamped workbook (one ledger row, a 93,556-character history entry in 3 chunks, 451 text cells) measured:
```
§SWPP-LOSS hidden-state (SheetJS Hidden: 0 visible, 1 hidden, 2 very hidden): _door_tags hidden 2->2 | _door_ledger hidden 2->2 | _door_history hidden 2->2
§SWPP-LOSS chunks _door_ledger: rows 1->1 joined lines 1->1 chars 11567->11567 · _door_history chars 93556->93556 cells per row [3]->[3] · _door_tags 308->308
§SWPP-LIMIT formula-cells ["G8","G9","G20"]: after the re-save our reader (SheetJS) sees 3 of them as EMPTY cells; the saved file still holds the formulas for openpyxl itself: {"G8":"=D8*E8","G9":"=D9*E9","G20":"=SUM(G8:G18)"}
§SWPP-LIMIT add-up-check subtotal cell G20 reaches the engine as null and amount G8 as null after this re-save: with a blank printed subtotal the engine runs NO adds-up check, so the file is filed unchecked
§SWPP-LIMIT astral-character original=[... 1f600 ...] after-resave-read-by-SheetJS=[... f600 ...] after-resave-read-by-openpyxl=[... 1f600 ...]
§SWPP-LIMIT pdf-page formula-cells ["C28","D28","E28","F28"] (the totals): empty after the re-save for the same reason; the other 140 report cells are unchanged
```
Kept (judged): every `_door_*` sheet still hidden (very hidden stayed very hidden; the mutant that un-hides them is killed); the ledger and history lines byte for byte, and both still verify (`SheetHistory.verify` and `ws_kernel.verifyJournal`); the 28 - 3 plain cells of the sheet and the 451 text cells
(accents, a CJK character); the date cell still reaches the engine as `2026-11-20`. The re-saved workbook opened in the REAL `file_it.html` is FILED, its ledger replays, the chain is 2 entries (seq 1, 2, the second linked to the first) and the new invoice has the fingerprint the ORIGINAL file gives
in node. The PDF page's own `.xlsx` (Report + hidden `_door_source` + very hidden `_door_history`): hidden flags kept, history line identical and verifying, 140 of 144 report cells unchanged.
**Two findings from the loss table (neither fixed here; both are the READER's):** (1) a writer that does not calculate (openpyxl) saves a formula with no cached result; `erp/xlsx.mini.min.js` then yields NO cell, so the amount cells and the printed subtotal vanish and File it files with its
adds-up check silently off (the S1 rule: a blank subtotal is not checked). Excel, WPS and LibreOffice are expected to keep cached results (UNKNOWN until WPS runs); the hazard is a workbook whose formula results are missing, which the engine cannot tell from one that never printed a subtotal.
(2) a character beyond U+FFFF (an emoji) stored by another writer as an INLINE string is read by the vendored SheetJS as U+F600 (the writer is right: openpyxl reads its own file back as U+1F600; SheetJS reads its OWN shared-string files right). A cell of the user's text holding an emoji would
then make the next Check history report the sheet history as edited. Excel and LibreOffice write shared strings; WPS UNKNOWN. A fix belongs in the vendored reader or a pre-pass, a separate slice.

**Q3 — both pages at a phone viewport (headless Chromium EMULATION: 390 x 844, pixel ratio 3, mobile flag, touch events; no user agent was set; NOT a phone: no phone memory, CPU or WebView):**
```
§DOOR-MOBILE page=file_it.html viewport=390x844 dpr=3 touch=true emulated=true requests=59 firstLoadBytes=33695207 (to the engine ready; the page alone was 2041322) bootMs=887 fileMs=126 jsHeapMBAfterBoot=123 jsHeapMBAfterFiling=42 scrollW=390 innerW=390 (device emulation, not a phone)
§DOOR-MOBILE page=pdf/index.html viewport=390x844 dpr=3 touch=true emulated=true requests=9 firstLoadBytes=753851 openMs=276 jsHeapMBAfterLoad=4 jsHeapMBAfterRead=6 scrollW=390 innerW=390 (device emulation, not a phone)
```
Both pages: `scrollWidth == innerWidth` (no horizontal scroll) on load and with the document, its books (file_it) or the read-as-sheet grid (PDF page) on screen; the file control opened a file by TAP through a real chooser; the workbook filed (FILED) and the trial-balance PDF opened and read (ADDS_UP, 144 cells).
Weight: file_it.html is 33.7 MB to first use (the seed) and 123 MB of JS heap at boot on desktop Chromium; whether a phone tab survives that is UNKNOWN (§9.5; the PERF BUDGET puts a phone near 0.6 GB per tab, unverified). The PDF page is 0.75 MB and 6 MB of heap.

**The mobile answer, from sources (§11.1):**
1. **WPS mobile (Android / iOS) running WPSJS add-ins: UNKNOWN.** No WPS page that says so was readable (the docs site is a script-rendered page that returns an empty shell); the official toolkit `wpsjs` 2.2.3 has install and debug branches for Windows, macOS, Linux and PC HarmonyOS and none for Android or iOS, and its install page talks to a local service of the
   desktop client on port 58890; one uncited community post (self-described as 2021 information) claims all platforms and is not relied on. **Excel mobile running Office add-ins:** Microsoft's availability table (`ms.date` 2026-08-13) lists Excel on **iPad** (Microsoft 365, task pane) and does not list Excel on iPhone or Android.
2. **Recommendation that follows:** desktop = the menu inside the app (Excel add-in, WPS add-in); phones = our URLs with the user's own file, no add-in: `file_it.html` and the PDF page fit a 390-px width and work by touch in emulation, with the 33.7 MB first load of `file_it.html` as the open cost; a user on an iPad with Microsoft 365 could also load the Excel add-in (not tried).
3. **What this does NOT settle:** a real phone, WPS mobile's own capabilities, and whether a WPS-saved workbook behaves as the stand-in did (WPS's writer was not run).

**Findings (each from a check or a measurement):**
0. **The WPS docs site cannot be read by a fetch tool; the add-in layout and the object-model names came from WPS's own published packages `wpsjs` and `et-jsapi-declare`** (names and shapes, not behaviour). 1. **`EtApplication` is `@deprecated`** in those typings in favour of the global `Application`; the task's `wps.EtApplication()` is not used.
2. **`CustomTaskpane.Navigate(url)` exists**: the Excel add-in's open question (does a second button re-navigate the pane to its `?action=`) has a documented WPS answer on paper: `GetTaskPane(id).Navigate(url)` (P7 runs it on the fake). 3. **The shim did not change; the Excel layer exported two helpers** (`textForCell`, `strRow`) so the WPS layer reuses one value rule.
4. **Pane choice by what exists:** `taskpane.js` picks the WPS host when `window.Application.PluginStorage` exists and writes the Office.js `<script>` only otherwise (a WPS pane must not wait on a Microsoft CDN); the manifest tool needed `wps_host.js` and `wps/main.js` registered, its Office.js tag entry removed, and wrote a `CACHE_VERSION` bump in `erp/sw.js` and an unrelated `uses` change that were both reverted
   (`sw.js`, `idempiere.html`, `ws_kernel.js` untouched). 5. **Witness defects found by running it:** the first page run showed LibreOffice cannot load a spreadsheet here (a would-be PASS never ran); a P7 check failed after the manifest tool added `?v=` to `index.html`'s script tag (the check now accepts it).

**Not yet (stated, not hidden):** REAL WPS (desktop on Windows / Linux / macOS) and WPS mobile are not run. In particular UNKNOWN until WPS runs: whether a pane served from `https://red1oon.github.io/…` receives `window.Application` at all (the scaffold's pane is a local file); a date cell's `Value2`; whether `Sheets.Item` is 1-based and
`Sheets.Add()` activates the new sheet; whether the `@` text format is honoured; the ribbon rendering; the install flow (`publish.xml`, port 58890 — written from the tool's source, not run; the macOS in-app install is reported broken by one forum poster, §11.1 [S-C]); WPS's own xlsx writer (openpyxl only); a real phone; the two reader findings above (cached formula results, astral inline strings) are open;
the witnesses are not wired into CI.

**Merged and deployed (2026-11-27):** bim-ootb PR #3486 merged as `9561b7ce` (CI fast-checks, e2e-tests, live-json-editor green; the deploy to GitHub Pages ran on that commit). Fetched back: `https://red1oon.github.io/bim-ootb/erp/sheet_addin/wps/ribbon.xml` 200, byte-identical to the merged file (825 bytes, `<customUI ...>`), so is `wps/jsplugins.xml` (134 bytes);
`wps/index.html`, `wps/main.js`, `wps/ribbon.js` (the deploy's minified build, the global handler names `OnAddinLoad`, `OnAction`, `GetImage` and the table `ACTION_OF` intact), `wps_host.js` and `taskpane.html` all 200. Nothing was installed into a WPS (none here): the URL WPS would be given is `https://red1oon.github.io/bim-ootb/erp/sheet_addin/wps/`.

## 12. A check that cannot run must say so (fix) — spec 2026-11-27, before code
**Defect (found by the WPS slice, §11.5 findings 1 and 2).** A workbook re-saved by a writer that stores NO cached result for a formula (openpyxl stand-in) is read with
those cells EMPTY. `G8`/`G9` (line amounts) and `G20` (subtotal) of the sample invoice reached the engine as blank, so "File it" filed the invoice with D3's adds-up check silently
OFF: a blank subtotal is "not checked" (§2), and the engine could not tell "no subtotal printed" from "a subtotal whose result is missing". Same class on the PDF page's `.xlsx`
totals (`C28`-`F28`) if they were ever read back. A check that silently does not run is a false pass. Second, smaller defect: a character beyond U+FFFF stored as an INLINE string
is read by the vendored SheetJS as U+F600, so Check history would report an untouched history as edited (the entry's payload digest no longer matches).

**Rule 1 — formula without a value is not blank (D10 NO-SAVED-RESULT).** A tagged cell the engine READS that holds a formula but no saved result is refused, never treated as empty.
- Which cells: every header cell the engine reads (`partner`, `date`, `docno`, `subtotal`, `grandtotal`) and, for a row that is filled (a product or charge printed, or the
  product/charge cell itself is a formula without a result), every line column. The unfilled rows of the range are not read (§2: a row with no product and no charge is empty).
- Verdict `REFUSED`, nothing declared, zero ledger lines, the status cell says (cells named: header cells first, then the rows in order):
  *"Not filed: cell G20 holds a formula with no saved result; open and save the file in your spreadsheet program, or type the figure"* (several: *"cells G20, G8 and G9 hold formulas with no saved result; ...or type the figures"*).
- Option (b), the engine computing the formula itself, is REJECTED: the engine never parses formulas (it would be a second spreadsheet), and a SUM over tagged cells is exactly the
  case where being wrong files a wrong invoice. The user's own program computes it; one open-and-save fixes the file.
- How the engine knows: the engine never parses a file format (§1), so the HOST says it. Host interface, ONE optional addition: `noSavedResult(sheet, addrs) -> [addrs]` = the
  addresses among `addrs` that hold a formula and no saved result. `host_shim.js` asks it right after `readCells` (when the host has it) and hands the list to the runner as a 4th
  argument `file(tpl, cells, ledgerLines, noSavedResult)`, which hands it to the engine as `opts.noSavedResult`. `xlsx_host.js` implements it: the workbook must be read with
  `sheetStubs: true` (added to `READ`) because without it SheetJS DROPS a formula cell that has no `<v>` (measured: `r.xlsx` G8 `undefined`; with stubs `{t:'z', f:'D8*E8'}`),
  so the formula is not even visible. Excel and WPS live hosts: a formula cell ALWAYS has a value (the program calculates), so they have no such method and the list is empty.

**Rule 2 — a blank is blank, and the verdict says which checks ran (D11 CHECKS-RAN).** A tagged `subtotal` / `grandtotal` whose cell is truly EMPTY (no value, no formula) still means
"the sheet prints none": the check is not made and the filing proceeds. It is no longer silent. Every verdict carries `ran` and `checksLine`:
`checks: line=ran subtotal=ran grandtotal=absent linenet=ran`. States: `ran` (compared), `absent` (nothing printed to compare: cell empty, or the template does not tag it),
`no-saved-result` (Rule 1 refused on it), `not-reached` (an earlier refusal stopped first). `line` = qty x price == printed amount; `linenet` = printed amount == the filed line net after the import.
It is in the `§SHEET_DOOR` log line, the shim result, the pane and `file_it.html`. When a check is `absent` although the template TAGS its cell (the user may believe it ran), the status
cell adds *"; not checked: subtotal (none printed)"*; a template that never tagged it adds nothing there. The TWIN rule holds: no invoice logic is added, only the door's own sheet checks.

**Rule 3 — no astral character in a hidden cell (H-ASTRAL).** The loss is in the VENDORED reader (inline string, 4-byte UTF-8); `erp/xlsx.mini.min.js` is not patched. The class is removed
at the writer: every line the shim appends to `_door_history` / `_door_ledger` is ASCII-escaped for characters beyond U+FFFF (`😀`; a JSON string, so `JSON.parse` returns the SAME text and
every digest is computed on parsed values, never on the line text). Old workbooks (raw astral characters in a line) verify unchanged and are normalised to the escaped form the next time a
line is appended. Limit that stays: an emoji typed into a VISIBLE cell and re-saved by an inline-string writer is read back as U+F600 by this reader (Stamp would record a change);
it is a reader limit named here, not fixed. Check history on an already damaged history says "edited" as before (a hint on lone surrogate / private-use characters was considered and NOT built: it would name a cause it cannot prove).

**Claims.** Each names the issue it exposes and can fail:
| ID | Claim | Issue exposed | Falsifier (mutant) |
|----|-------|---------------|--------------------|
| D10 | the openpyxl re-saved sample (G8, G9, G20 without results) is REFUSED, the reason names those cells and says why, status cell the same, zero `_door_ledger` rows, zero journal entries | the adds-up check silently off | formula-without-value treated as blank |
| D10b | the engine alone: `opts.noSavedResult` naming a header total / a filled line amount refuses; naming an unfilled row's amount does not | the rule over-refuses or under-refuses | unfilled-row exemption dropped; flagged list ignored |
| D11 | a normal workbook files as before (same invoice fingerprint) and says `checks: line=ran subtotal=ran grandtotal=ran linenet=ran`; a template without `subtotal` files and says `subtotal=absent`; a tagged but empty subtotal says `subtotal=absent` and the status cell adds the not-checked note | a check that does not run is invisible | the checks list not reported |
| H-ASTRAL | a history entry holding U+1F600 survives the openpyxl re-save and verifies; the stored text holds no character beyond U+FFFF; an old (raw) workbook verifies and is normalised on the next append | Check history calls an untouched history edited | escape dropped |
| HOST | a re-saved file read WITHOUT `sheetStubs` cannot see the formula (so `READ` must carry it) | the host silently loses the fact | `sheetStubs` dropped from READ |

**PDF page side.** Answered by reading the code, recorded in RESULTS below.

### 12.1 RESULTS (2026-11-27, bim-ootb `fix/door-check-must-run`, PR #3488)
Built as specified; logs read (`§SDOOR-*`, `§SADDIN-*`, `§FILEIT-*`, `§SWPP-*`). Verdict lines:
```
§SDOOR-VERDICT PASS judged=33 failed=0 (D10 7, D11 5)        §SDOOR-MUTANTS killed=11/11
§SADDIN-VERDICT PASS judged=63 failed=0 (A11 4, A6/A8 re-stated) §SADDIN-MUTANTS killed=14/14
§FILEIT-VERDICT PASS judged=53 failed=0 (F12 9, F13 4)       §FILEIT-MUTANTS killed=9/9  §FILEIT-NODE-MUTANTS killed=6/6
§DOORERP-VERDICT PASS judged=47 failed=0                     §DOORERP-MUTANTS killed=13/13
§SWPS-VERDICT PASS judged=55 failed=0                        §SWPS-MUTANTS killed=8/8
§SWPP-VERDICT PASS judged=28 failed=0 (was 27; +page-refuses)  §SWPP-MUTANTS killed=3/3
§SHIST-VERDICT PASS judged=20 failed=0                       §SHIST-MUTANTS killed=5/5
§NOSAVED (F12) verdict=REFUSED text="Not filed: cells G20, G8 and G9 hold formulas with no saved result; open and save the file in your spreadsheet program, or type the figures" checks: line=no-saved-result subtotal=no-saved-result grandtotal=not-reached linenet=no-saved-result
```
Existing counts moved only where I added checks (door 21 to 33, addin 59 to 63, file_it 40 to 53, wps page 27 to 28); the three witnesses that quote them (W-FILE-IT F11, W-DOOR-ERP E10) were updated to the new numbers.
- **D10.** The openpyxl re-saved sample is REFUSED naming G20, G8, G9; zero ledger rows, zero journal entries, no invoice, only G24 written. The remedy the message offers works: the same file with the three figures typed is FILED, every check ran. An unfilled row's flagged amount (G12) does not refuse (mutant: exemption dropped, killed).
- **Reader fact (measured).** SheetJS 1.2.1 as vendored DROPS a formula cell that has no `<v>` unless read with `sheetStubs: true`; then it is `{t:'z', f:'D8*E8', v:0}`. The `v:0` is NOT a saved result: `xlsx_host.js` treats `t:'z'` as no value (mutant N3 reads it as 0, killed; mutant N1 drops `sheetStubs` from READ, killed).
- **D11.** Normal workbook: same invoice fingerprint as the oracle, `checks: line=ran subtotal=ran grandtotal=ran linenet=ran`, status cell unchanged. A template without a subtotal tag: FILED, `subtotal=absent`, status unchanged. A tagged but empty subtotal: FILED, `subtotal=absent`, status `...; not checked: subtotal (none printed)`.
- **H-ASTRAL.** The misread is in the vendored reader (inline string, openpyxl's writer). After the fix a stamped history holding U+1F600 is stored as `\ud83d\ude00`, survives the openpyxl re-save and `Check history` says OK; an old workbook with a raw emoji line verifies, and the next Stamp normalises it (mutants: escape dropped N5, old lines not normalised N6, both killed). Still open, a reader limit not fixed: an emoji typed into a VISIBLE cell and re-saved by an inline-string writer reads back as U+F600, so a later Stamp would record a change in that cell; and an already damaged history still says "edited" (no hint added: the escape removes the class for new entries, and a heuristic on private-use characters would claim a cause it cannot prove).
- **WPS page witness (27 to 28).** Its Q2 used to open the re-saved workbook in the real `file_it.html` and expect FILED: that was the false pass. It now expects REFUSED naming the cells, then FILED with the figures typed in (ledger replays, chain of 2, same books). Its `§SWPP-LIMIT` lines were reworded to say the door now refuses.
- **PDF page (item 5).** `pdf/` only WRITES an `.xlsx` (`pdf_history.js` `xlsxBytes`, `report_reader.js` `toWorkbook`); no code in it reads one back. The only path that reads an `.xlsx` back is `xlsx_host.js` (File it / Stamp), now covered; the PDF page's total cells `C28`-`F28`, if tagged by a template, are refused the same way.
- **Not done / stated:** real Excel and WPS not run (a live formula cell always has a value, so `noSavedResult` is absent there; unverified on WPS until it runs); `READ` must carry `sheetStubs` for any other caller that reads a workbook file for the door (only `file_it.js` does).

## 13. Real WPS on this machine: its writer judged, its menu impossible here (spec + results)
Owner brief 2026-11-27: run the REAL WPS Spreadsheets that is installed here against the front-door workbooks, replacing the §11.4 stand-in (openpyxl) with WPS's own xlsx writer.
Code (bim-ootb): `erp/tests/witness_sheet_wps_real.js` (node, W-SHEET-WPS-REAL); it is the §11.3 Q2 judgement re-run with the real writer. Spec written before the code (this block); results are appended below under 13.4.

### 13.1 Facts the brief started from (verified 2026-11-27, before any run)
WPS = snap `wps-office 10.1.0.6757` (launchers `/snap/bin/wps-office.et` Spreadsheets, `.wps`, `.wpp`); `xvfb-run`, `Xvfb`, `xdotool`, `xprop` exist. Every WPS launch is inside its own Xvfb display, `env -u DBUS_SESSION_BUS_ADDRESS`,
`LIBGL_ALWAYS_SOFTWARE=1`, killed at the end (only the PIDs the witness started); the owner's real screen is never used. The snap sandbox cannot read `/tmp`: fixtures live in a non-hidden directory under `$HOME`, made and deleted by the witness.

### 13.2 Claims (verdict lines `§WPSR-<case> verdict=PASS|FINDINGS|FAIL|INCONCLUSIVE judged=N findings=M failed=K`)
A FINDING = a measured difference between the WPS-saved file and the file WPS was given: reported, never patched here. FAIL = the harness itself is wrong (a control not detected). INCONCLUSIVE = WPS, Xvfb or xdotool missing, or WPS did not write the file (nothing to judge).
| ID | Claim | Issue it exposes | Falsifier (red control) |
|----|-------|------------------|-------------------------|
| W1 WROTE | WPS opened the lane's filed + stamped sample invoice workbook (hidden `_door_tags` / `_door_ledger` / `_door_history`, a >32,767-char history entry in chunks, one emoji, accents, one CJK cell) and the PDF page's trial-balance `.xlsx`, saved each as .xlsx with its own writer: output bytes differ from input, and the file carries a WPS signature (the `www.wps.cn` namespace in its sheet XML). `§WPS-RESAVE file= app="..." bytesIn= bytesOut= ms=` | a "re-save" that never happened passes every later check | C1: the same launch with the save step skipped must read NOT-WRITTEN (bytes equal, no signature); C2: the un-saved original must not carry the signature |
| W2 KEEP | Per attribute, WPS-saved vs given: each `_door_*` sheet's hidden state (0 visible / 1 hidden / 2 very hidden); ledger, history and tags chunk text byte for byte and still verifying (`SheetHistory.verify`, `ws_kernel.verifyJournal`); formulas G8 G9 G20 and their cached values as the vendored SheetJS reads them; the date cell as the engine sees it; the plain cells; the emoji cell; the 450 text cells; PDF page: hidden flags, history, formula cells C28-F28 and the other 140 | a writer that drops the hidden state, a chunk character, a cached result or an astral character | measured, not mutated: each attribute prints given and got |
| W3 FILE | The WPS-saved invoice workbook opened in the real `file_it.html` (headless Chromium, `--no-sandbox --disable-gpu`): the verdict, the chain (2 entries, the second linked to the first) and the C_Invoice + lines + Fact_Acct fingerprint equal the original file's in node | the front door files differently (or not at all) a workbook WPS saved | the original's fingerprint is computed in node by the same code |
| W4 MENU | Whether the WPSJS menu can run in this build: static evidence (the add-in runtime files the toolkit expects, strings of the add-in manager) and, opt-in `WPSR_MENU_PROBE=1`, a registration probe (a `publish.xml` and `jsplugins.xml` pointing at a local server in the snap's own data dir, removed afterwards; a request for `ribbon.xml` would mean the add-in was loaded). Stated as evidence, never as a verdict on WPS in general | the menu slice (§11) assumed WPS could host it | none: a probe; the witness prints what it saw |
Verdict line ends: `(real WPS <version> writer under Xvfb; the WPS menu NOT run: this build has no JS add-in runtime)`.
**Not claimed:** WPS on Windows / macOS / mobile; WPS's menu (W4 is only about this build); that a differing attribute is "wrong" (it is reported as a FINDING for the owner of the reader / writer).
Privacy: a WPS-saved file carries WPS's own user name in `docProps` (checked, redacted in logs); no WPS-saved workbook is committed.

### 13.3 Method notes (what the driving needed; all text evidence, no screenshot is evidence)
Open: `/snap/bin/wps-office.et <file>` in a private `Xvfb`; the document window title ends `Spreadsheets` (`xdotool search --name`). A modal **"System Check"** window (WPS's own font check: "Problems below are detected in the system ... Do not report again ... Close") appears a few seconds later on every launch; it is closed by a click on its Close button at the dialog's lower right corner (no account, EULA or login dialog appeared at any point; the snap had been run before, first-run state existed). Save: focus the window, click a cell, `Ctrl+S`: **no "keep format" dialog** appeared (title goes `x.xlsx * - Spreadsheets` -> `x.xlsx - Spreadsheets`, a window titled `Form` (a cloud-save notice) opens and is ignored); the output file's bytes change in place. Close: `Ctrl+Q`, then SIGTERM/SIGKILL of the PIDs this run started. Windows seen are logged as titles.
Two dead ends, stated: `strace` cannot wrap the snap (`snap-confine ... cap_dac_override not found`), and running the snap's wrapper outside confinement fails on its own environment, so file-open events of WPS could not be traced; the menu evidence is therefore static strings plus a registration probe (13.4, W4).

### 13.4 RESULTS (2026-11-27, bim-ootb `test/wps-real-writer`, PR #3487; WPS 10.1.0.6757, three launches per run, ~13-16 s each)
Commands: `env -u DBUS_SESSION_BUS_ADDRESS node erp/tests/witness_sheet_wps_real.js` (add `WPSR_MENU_PROBE=1` for the W4 registration probe). Log read, not the exit code. **REAL WPS RAN; its writer is no longer UNKNOWN.**
```
§WPS-RESAVE file=wps_filed_stamped.xlsx app="SheetJS" bytesIn=37365 bytesOut=24278 ms=13030 wpsNamespace=true zipDates=["2012-07-02"] customProps=true lastModifiedBy=<local OS user: redacted> appGiven="SheetJS" handled=["System Check: Close clicked"]
§WPS-RESAVE file=pdf_page.xlsx app="SheetJS" bytesIn=32255 bytesOut=19877 ms=16232 wpsNamespace=true ... appGiven="SheetJS"
§WPS-RESAVE file=control_nosave.xlsx(save skipped) bytesIn=37365 bytesOut=37365 wpsNamespace=false verdict=NOT-WRITTEN          <- red control C1
§WPSR-W1 FINDINGS judged=7 findings=3 · §WPSR-W2 FINDINGS judged=18 findings=1 · §WPSR-W3 PASS judged=3 · §WPSR-W4 PASS judged=2 (probe on)
§WPSR-VERDICT FINDINGS judged=30 findings=4 failed=0 (real WPS 10.1.0.6757 writer under Xvfb; the WPS menu NOT run: this build has no JS add-in runtime)
```
**What WPS's writer KEPT (each judged, same checks as the openpyxl stand-in in §11.4):**
- All three `_door_*` sheets keep their hidden state: `_door_tags`, `_door_ledger`, `_door_history` very hidden 2 -> 2 (the stand-in also kept it); the PDF page's `_door_source` hidden 1 -> 1 and `_door_history` 2 -> 2.
- Ledger (11,567 chars), tags (308), history (93,658 chars in 3 chunks of one row): byte for byte; `SheetHistory.verify` and `ws_kernel.verifyJournal` accept the saved history AND ledger. The 32,767-character cell limit did not truncate anything (WPS wrote 3 cells per row as given).
- **Formulas WITH their cached results** (the stand-in dropped the result, §11.4 finding 1): G8 `D8*E8` = 123.5, G9 = 30, G20 `SUM(G8:G18)` = 153.5 read by the vendored SheetJS; the engine reads G20, G8, G9 and the date F3 (`2026-11-20`) identically from the WPS-saved file, so the add-up check still runs. The §11.4 "formula with no saved result" hazard does not arise from WPS.
- The 25 non-formula cells of the Invoice sheet, the 451 text cells of `Data` (accents, a CJK character), and **the emoji cell U+1F600 intact** through the vendored reader (the stand-in's inline-string writer broke it to U+F600; WPS writes shared strings, §11.4 finding 2 does not arise from WPS). PDF page: the 140 non-formula report cells unchanged, history line identical and verifying.
- **W3: the WPS-saved invoice workbook FILED in the real `file_it.html`**: verdict FILED ("Filed. AR Invoice WPS-0002 ... (Completed)"), chain of 2 (seq 1, 2; second linked to first), and the C_Invoice + lines + Fact_Acct fingerprint (658 bytes) is identical to the original file's second filing in node.
**What it CHANGED or LEFT (findings 1-3 are the witness's 4 FINDING check lines: app x2 files, user name, residue; item 4 is a note; none patched here):**
1. **Producer metadata does not name WPS.** `docProps/app.xml` `<Application>` is the GIVEN file's own ("SheetJS") on both files; WPS keeps it. A reader cannot tell a WPS-saved file from that field. What does show it: the `www.wps.cn/officeDocument/2017/etCustomData` namespace declared in every sheet's XML, a `docProps/custom.xml` part, and every zip entry dated 2012-07-02 (the witness uses the namespace as the signature).
2. **WPS writes the local OS user name into `docProps/core.xml` `<cp:lastModifiedBy>`** of both files (`creator` is the given file's). A workbook that is filed or sent on carries that name. A reader-side or export-side scrub is a separate slice.
3. **WPS recalculates on load and stores its own cached results**: on the PDF page's trial-balance workbook the totals C28 and F28 were saved as `4.76528538850829e-15` and `2.41234116016287e-13` where the page had written `0` (D28, E28 = 40392.44 identical). The formulas are kept; only float residue differs, but a check that compares a printed total to exactly 0 (or to the page's rounded sums) sees a difference after a WPS re-save. The Invoice sheet (G8, G9, G20) showed no residue.
4. Number format of the date cell F3: `yyyy-mm-dd` -> `yyyy\-mm\-dd` (same display, escaped text); the engine still reads `2026-11-20`. (Printed in `§WPSR-LOSS ... number-format-diffs`; not a check line.)
**Compared with the stand-in:** the stand-in lost the cached formula results and the emoji; WPS keeps both and adds the residue and the user-name finding. The stand-in's "very hidden stays very hidden" and "chunks byte for byte" hold for WPS too.

**W4 - the WPS menu cannot run in this build (evidence, stated as such):**
- Static: `office6/` has 131 files and none is named jsapi / jsplugin / jsaddon / cef / wpsjs / v8 / chromium; the add-ons dir holds `docpermission, homepage, kfeedback, kfeedbackcmds, kwpsartstyleborder, officespace, qing` only; the web stack shipped is QtWebKit 4.9 on Qt 4.7. **Correction to the brief's premise:** `libkso.so` DOES contain the client-side classes `KJSPlugin` / `KJSPluginManager` (download, cache-load) and the strings `jsplugins.xml`, `/wps/jsaddons/` and `PluginStorage`; so "no trace of an add-in manager" is false, "no add-in runtime files" is true.
- Dynamic (`WPSR_MENU_PROBE=1`, the only non-passive step, reversible): `publish.xml` and `jsplugins.xml` naming an online add-in (`type="et"`, the §11.1 format) at a local http server were placed in the snap's own `~/snap/wps-office/1/.local/share/Kingsoft/wps/jsaddons/` (the Linux path of §11.1 [S-A] under the snap's HOME), WPS was opened on a workbook and watched for 50 s: **0 requests reached the server** (so no `ribbon.xml` fetch), the window titles show no add-in window, and the directory was removed afterwards (it did not exist before). A different path the manager might read cannot be excluded: it is NOT a proof for all WPS builds.
So the §11 WPSJS menu is still proven only against the fake object model; the question "does a remote https pane receive `window.Application`" stays UNKNOWN and needs a WPS build that loads the registration (Windows/macOS desktop). The no-add-in route (this section: WPS-saved file -> `file_it.html`) is now proven with the real writer.

**Not claimed:** WPS on Windows / macOS / mobile; any WPS version other than 10.1.0.6757; that the residue (finding 3) breaks the PDF page's own checks (not run: the page's reader of an uploaded workbook is not part of this slice); anything about the ribbon. No WPS-saved workbook is committed (they carry the local user name); the witness regenerates them in a run directory under `$HOME` and deletes it. Cleanup after each run is logged (`§WPSR-CLEANUP ... stillRunning=none`).

## 14. The history page — any spreadsheet file gets a memory, no add-in (spec)
Spec 2026-11-28, before code. Owner, 2026-11-27: *"history is lacking in Excel. It is a missing killer... Proceed."* Owner, 2026-11-28:
*"Film 2 poated. So next can be 3rd film with history feature also?"*
**The hole this closes.** The history ENGINE (§6) is witnessed: record, verify, as-of replay, cell story, merge of two copies. A user reaches
only part of it: the PDF page shows entries and a cell's story; Stamp / Cell history exist only in the Excel / WPS menus, which have never
run in a real app (§8.3, §13 W4); **as-of (rewind) and merge have no screen at all**. Stage 1 (▶▶ block: standalone, no ERP in sight).

### 14.1 Design
- **One plain page**, bim-ootb `erp/sheet_addin/history.html` + `history.js`: the user opens their own `.xlsx` with the browser's file
  control (File API; nothing is uploaded), and gets the workbook back by download. Model: `file_it.html` (§9).
- **One implementation per responsibility.** Entries are made, verified, replayed, storied and merged by `erp/sheet_history.js`; they are
  stored by `host_shim.js` (one entry = one row of chunks in the very hidden sheet `_door_history`, ASCII-escaped, §8 / §12); the workbook
  file is read and written through `xlsx_host.js`. Stamp IS the shim's `stamp()`, the story IS the shim's `cellHistory()`. The page holds
  no hashing, no diff, no chunking and no merge rule of its own. Two small additions to shared code, each the inverse of something already
  there: `xlsx_host.writeSheetValues(sheet, cells)` (the inverse of `readSheetValues`: a rewound or merged sheet put back into the
  workbook) and `shim.history` (`lines()`, `append(line)`, `keep(n)`: the shim's own private row writer, exposed, so no second chunk writer exists).
- **No kernel, no seed.** The page loads SheetJS, the history engine, the shim, the file host and its own script. Verification on the
  page is the engine's own `verify` (WebCrypto); the kernel's `verifyJournal` is NOT loaded there. The witness runs `verifyJournal` in node
  on every downloaded file, so the "one format with the ERP journal" claim (H2) is still judged on what the page writes.
- **Open.** No `_door_history` → the page says so and offers Stamp (genesis = every non-empty cell of the visible sheets). History present
  → verified, then BOUND to the cells now in the file (replay to the last entry, `diff` against the sheet):
  `intact` · `changes since the last stamp` (each cell listed with before → now; this is not an error, it is exactly what the next Stamp
  records) · `edited history` (the entry named, with the engine's reason).
- **Who.** A name the user types. It is written into every entry they stamp, so it is kept in the workbook; the field is pre-filled from the
  name this browser last used, else from the workbook's last entry (said next to the field, so a copy received from someone else does
  not silently stamp under the sender's name). The page says in words that it is a typed name, **not a signature**.
- **Stamp** = one entry for all changes since the last stamp, `typedOverFormula` shown per cell, NO-OP when nothing changed (nothing written).
- **A broken history: Stamp REFUSES (decided).** The shim's `stamp()` already refuses a history that does not verify; the page keeps that
  one behaviour rather than add the PDF page's "new history that records the break" (`PDF_EDITOR.md` §4.6), because here the user still
  holds the file and can go back to an untampered copy. On a broken history the page shows the named entry and nothing else: no story, no
  rewind, no merge, no download of a "stamped" file.
- **Cell story.** Click (or tap) a cell in a plain grid of the sheet: every value it had, who, when.
- **Rewind.** Pick an entry N → the grid shows the sheet as recorded after entry N (`asOf`), the cells that entry changed are marked.
  "Download this version" = a separate file `<name>_as_of_step_N.xlsx`: the visible sheets hold the step-N cells, `_door_history` holds
  entries 1..N only (it re-opens as intact at step N). A sheet that did not exist at step N is left in the file, empty.
- **Merge two copies.** Open a second `.xlsx`. Refused in words when: it has no history; its history does not verify (entry named); it shares
  no first entry with the open file; either copy holds changes that were never stamped (cells named: stamp that copy first, the merge works
  on recorded history only). Otherwise the engine's `merge` gives `applied` and `conflicts`; each conflict is shown with BOTH values and who
  made each (the last entry of each side that set the cell) plus the value before both; nothing is written until every conflict has a
  pick (mine / theirs / the value before both).
- **How a merged history is stored (engine extension, minimal).** The engine could not express a persisted merge: `merge` returns a
  snapshot, not an entry. New `SheetHistory.mergeEntry(a, b, picks, actor, at)` → ONE entry appended to the open file's own chain:
  its `ops` are the cells that change in the open file (the other copy's edits plus the picks), `meta.merge = { fork, other, otherEntries,
  picks }` where `other` is the other copy's head hash (meta is inside the entry hash, so the merge is tamper-evident), and
  `payload.theirs` = the other copy's entries after the fork, carried whole. `verify` checks a merge entry's carried entries: the shared
  prefix + `theirs` must itself verify and end at `meta.merge.other`. `cellStory` shows the carried entries (who and when on the other
  side) before the merge entry's own line. The chain stays linear, so the kernel's `verifyJournal`, `asOf`, Stamp and the Excel shim read
  a merged history with no change. A copy already merged (its head is some entry's `meta.merge.other`) is a NO-OP.
- **Limits said on the page:** cell styles (colours, widths, borders) are not kept in the downloaded file (SheetJS community build, §9.5);
  edits between two stamps fold into one step (§6.2); a removed `_door_history` is not noticed (needs signing).
- Grid: at most 200 rows x 40 columns of a sheet are drawn (said when cut); history and merge always work on every cell.
- Logs `§SHIST-PAGE-OPEN / -BIND / -STAMP / -STORY / -REWIND / -MERGE / -DOWNLOAD / -COST` (cost: requests, bytes, ms, heap).

### 14.2 Claims (W-HISTORY-PAGE `erp/tests/witness_history_page.js`; verdict line `§HPAGE-<case> verdict=PASS|FAIL|INCONCLUSIVE judged=N failed=M threw=K`)
Headless Chromium on the real page over a local static server, real file chooser, real downloads; every downloaded file re-read in node.
What is judged on the page is what the user SEES (the DOM), compared with the engine run in node on the same file. A mutant that makes its
case throw is CRASHED, not a kill. No browser → the browser cases judge nothing → INCONCLUSIVE.
| ID | Claim | Issue it exposes | Mutant |
|----|-------|------------------|--------|
| P1 DAY | Real `erp/ninja_sample.xlsx`: no history → said, Stamp writes genesis (every non-empty cell). The file edited OUTSIDE (node, as another program would: B6 changed, a note added, 600 typed over the SUM in B9), reopened: the page lists exactly those cells as "changes since the last stamp". Stamp → entry 2 holds exactly those cells, B9 flagged `typedOverFormula`. Stamp again → NO-OP, `_door_history` cell text unchanged | outside edits missed or invented; an empty stamp grows the file | outside changes not listed; NO-OP writes an entry |
| P2 FILE | Every downloaded workbook re-read in node: `SheetHistory.verify` AND the kernel's `verifyJournal` accept it; visible cells and formulas equal the input except the cells the user changed; `_door_history` very hidden; the Excel shim's own reader (`host_shim` Check history / Cell history) reads the same entries | a second format; the page damages the user's sheet | a stray cell written on download |
| P3 STORY | The story shown for a clicked cell equals the engine's `cellStory` (every value, who, when, formula typed over), for a cell with 3 values, a cell never changed and an empty cell | a partial or wrong per-cell history | story of the wrong cell |
| P4 REWIND | For EVERY step N the grid equals `asOf(N)` cell for cell and the marked cells equal entry N's cells; "Download this version" re-opens (page and node) as exactly that state with N entries that verify | time travel wrong; a rewound file that lies about its past | rewind off by one; rewound file keeps the full history |
| P5 MERGE | Two copies forked from one stamped file, each stamped by another name: different cells combine; the same cell set to 11 and 22 is ONE conflict showing both values and both names, and until picked nothing is written (Finish disabled, the workbook unchanged); same value on both sides is not a conflict; after the pick the merged file verifies (engine + kernel), holds the picked value and both sides' other edits, and its story names both people. Refused in words: an unrelated file; a copy with a hand-edited history (entry named); a copy with unstamped changes (cells named) | silent overwrite; a merge nobody can check afterwards | side B wins silently; unstamped copy merged anyway |
| P6 TAMPER | One recorded value edited inside `_door_history`: the page names that entry; Stamp is refused and the file's history is left as it was; no story, no rewind | an edited history accepted and built upon | tampered entry accepted |
| P7 LIGHT | The page loads no kernel and no seed: requests and bytes counted by the server, **ceiling 8 requests and 400,000 bytes** (the vendored SheetJS is 250,826 of them); no request other than GET, none leaving the origin, through open, stamp, merge and download | "nothing is uploaded" unproven; the ERP's 30 MB dragged in | kernel loaded |
| P8 PHONE | 390 x 844, touch: `scrollWidth <= innerWidth` on load, after open, after a stamp, with the story open and with a conflict shown; a Stamp made by tap records | the page is unusable on a phone | — |
| P9 WPS | A stamped workbook saved by the real WPS writer (§13 method; no WPS → INCONCLUSIVE for this case only): the history verifies, the page lists what WPS itself changed (if anything) as changes since the last stamp, and a Stamp after a further edit chains on | the history dies in the first real program | — |
| P10 COST | `§SHIST-PAGE-COST` requests, bytes, ms to ready, open ms, stamp ms, heap | unmeasured weight | — |
| E1 MERGE-ENTRY | Engine, node: `mergeEntry` refuses while a conflict has no pick; the entry it makes verifies (engine + kernel), `asOf` of it equals merged + picks; an edit inside the carried entries is caught at the merge entry; `cellStory` shows the other side's name; merging the same copy again is a NO-OP; W-SHEET-HISTORY (20 checks) unchanged | a merge that cannot be audited; a second merge logic in the page | carried entries not verified; picks ignored |
**Not claimed:** real Excel (NOT RUN: the page needs no Excel, and what Excel's own writer does to `_door_history` is unmeasured; WPS's is,
§13); cell styles in the download; a signed identity; rows / columns inserted (seen as many cell changes, §6.1 blind spot shared with a
snapshot diff); a real phone (device emulation only); files beyond what a browser tab holds.

### 14.3 RESULTS (2026-11-28, bim-ootb `feat/sheet-history-page`, PR #3489, merged `9c9578dd`)
Command: `HPAGE_MUTANTS=1 env -u DBUS_SESSION_BUS_ADDRESS node erp/tests/witness_history_page.js` (headless Chromium on the real page, real file
chooser, real downloads, real WPS 10.1.0.6757 writer for P9). Log read, not the exit code. **REAL EXCEL NOT RUN.**
```
§HPAGE-FIXTURE workbook=ninja_sample.xlsx sheets=3 cells=114 BACKUP!B9={"v":541.02,"f":"SUM(B5:B8)"} B6=100.7 B7=161.12 real=true
§HPAGE-P1 PASS 13 · P2 PASS 18 · P3 PASS 6 · P4 PASS 10 · P5 PASS 17 · P6 PASS 4 · P7 PASS 5 · P8 PASS 5 · P10 PASS 1 · P9 PASS 3 · E1 PASS 9   (threw=0 on every case)
§HPAGE-LOADED requests=6 bytes=313465 files=[history.html, xlsx.mini.min.js, sheet_history.js, host_shim.js, xlsx_host.js, history.js]
  page: §SHIST-PAGE-COST requests=6 bytes=313465 readyMs=50 heapMB=2 kernelLoaded=false scripts=5
  page: §SHIST-PAGE-STAMP verdict=RECORDED entry=1 cells=114 chunks=1 typedOverFormula=[] lineChars=14084 ms=3 heapMB=3
  page: §SHIST-PAGE-STAMP verdict=RECORDED entry=2 cells=3 chunks=1 typedOverFormula=["BACKUP!B9"] lineChars=706 ms=2 heapMB=4
  page: §SHIST-PAGE-MERGE verdict=CONFLICTS other=copy_b_edit.xlsx fork=1 mine=1 theirs=1 applied=["BACKUP!C5:a","BACKUP!C6:b","BACKUP!B8:both"] conflicts=["BACKUP!B7"]
  page: §SHIST-PAGE-MERGE verdict=RECORDED entry=3 ops=1 fork=1 otherEntries=1 otherHead=f06a6bdd51e9 picks=["BACKUP!B7:a"] lineChars=1285
§HPAGE-PHONE viewport=390x844 dpr=3 touch=true emulated=true load 390/390 open 390/390 stamp 390/390 story 390/390 rewind 390/390 conflict 390/390 merged 390/390 (device emulation, not a phone)
§HPAGE-COST pageRequests=6 pageBytes=313465 fileBytes: source=24938 stamped1=19533 stamped3=20385 merged=20790 historyChars: genesis=14084 all3=15356
§HPAGE-WPS-RESAVE wps=10.1.0.6757 ok=true bytesIn=19987 bytesOut=14025 ms=13206 wpsNamespace=true handled=["System Check: Close clicked"]
§HPAGE-WPS-BIND state=pending changedByWps=["Process!A2: =CONCATENATE(\"@\",C2,\"@\",B2) (@STALE_MOVED_ROW@99) → =CONCATENATE(\"@\",C2,\"@\",B2) (@i.documentno@2)"]
§HPAGE-NOTE openpyxl re-save (no formula results stored): history verifies=true hidden=2 page state=pending listed=20 of which formula cells whose value is gone=20 (formula cells in the workbook=20)
§HPAGE-NOTE the kernel's verifyJournal on the forged carried entry: ok=true (it checks the chain; the carried entries are the engine's verify to check)
§HPAGE-MUTANTS killed=15/15
§HPAGE-VERDICT PASS judged=91 failed=0 cases=[P1,P2,P3,P4,P5,P6,P7,P8,P10,P9,E1] all PASS (headless Chromium on the real page; P9 real WPS 10.1.0.6757 writer RAN; real Excel NOT run)
```
Mutants (12 served to the browser, 3 engine copies in node; a crash is not a kill, all `threw=0`): outside changes not listed→P1, NO-OP writes an
entry→P1, a stray cell on download→P2, story of the wrong cell→P3, rewind off by one→P4, rewound file keeps the full history→P4, conflict resolved
silently (side B wins)→P5, unstamped copy merged anyway→P5, Finish allowed before a pick→P5, tampered entry accepted→P6, kernel loaded→P7, page
forced wide→P8, carried entries not verified→E1, picks ignored→E1, merge entry made with a conflict open→E1.
Older witnesses re-run and read, unchanged: W-SHEET-HISTORY 20 (5/5), W-SHEET-ADDIN 63 (14/14), W-SHEET-DOOR 33, W-FILE-IT 53 (9/9 + 6/6),
W-SHEET-WPS 55 (8/8), W-SHEET-WPS-PAGE 28 (3/3), W-DOOR-ERP 47, W-PDF-HISTORY 57 (10/10) + page 19, W-SHEET-WPS-REAL FINDINGS judged=29 findings=4
failed=0 (the same four findings as §13.4; its WPS driver now lives in `erp/tests/wps_driver.js`, shared with P9: that witness +5 / −56 lines).
`gen_manifest --check` verdict=PASS; `erp/sw.js` CACHE_VERSION not bumped (the page is not precached). Diff: +1097 / −68.

**What was shown**
- **P1** a day on the real sample: no history → said; Stamp = 114 cells; the file edited by another writer (B6 100.7→200.7, a note in F2, 600 typed over
  `=SUM(B5:B8)`); reopened: exactly `F2, B6, B9` listed as changes since the last stamp and marked in the grid; Stamp = exactly those, B9 flagged; a
  further Stamp = NO-OP with the stored rows byte for byte unchanged. A Stamp with no name typed records nothing and asks for the name.
- **P2** each download: engine `verify` AND kernel `verifyJournal` pass; 0 of 114-115 visible cells differ from the file given; `_door_history` very hidden; the
  Excel shim's Check history / Cell history read the same entries (one format).
- **P4** 343 cells judged over 3 steps x 3 sheets: grid = `asOf(N)`; each "Download this version" holds that state and entries 1..N, and re-opens as intact.
- **P5** C6 (Ben) combined, B7 11-vs-22 ONE conflict with both values, both names and the earlier value; no choice pre-selected, Finish disabled, workbook
  unchanged; after the pick: 3 entries, verifies, B7 = 11, C5 + C6 present, B7's story names both people; the other direction (taking theirs) gives the
  same visible cells; refusals worded: unrelated, no history, hand-edited (entry 2 of 2), unstamped copy (BACKUP!D5), own unstamped change (BACKUP!D6),
  same copy twice.
- **How a merged history is stored** (E1): one entry on the open copy's linear chain; `ops` = what changes in the open copy; `meta.merge = { fork, other
  (the other copy's head hash, inside the entry hash), otherEntries, picks }`; `payload.theirs` = the other copy's entries after the fork. Engine `verify`
  re-verifies shared start + carried entries up to that head hash (a forged value or name inside them, two merges deep too, breaks at the merge entry).
- **P7** 6 requests, 313,465 bytes (ceiling 8 / 400,000), no kernel / SQL / seed; the server saw no request after a page was ready; only GETs.

**Findings**
1. **The time of an entry is not protected.** The shared entry hash covers `seq, actor, meta, opsDigest`, not `at` (measured: `at` edited → `verify` ok).
   Same in the ERP journal. Consequence also measured: the same cells stamped under the same name at two different times give the SAME genesis hash, so
   two such files count as copies of one sheet. Not changed here (one format with the kernel).
2. **The kernel's `verifyJournal` does not look inside a merge entry's carried entries** (forged carried value → kernel ok, engine broken at the entry). The
   page uses the engine's `verify`; a kernel-side reader of a merged sheet history would need the same check.
3. **Real WPS recalculates on open:** one formula cell whose saved result was stale in the sample (`Process!A2`) came back with a new value; the page
   lists it as a change since the last stamp and the next Stamp records it (as designed; the history itself survived byte for byte, very hidden).
4. **A writer that stores no formula results (openpyxl):** all 20 formula cells read as changed (value gone). True, but noisy: a user would stamp 20
   "changes" nobody made. The §12 hazard seen from the history side.
5. Witness slips fixed, not product defects: a tamper text `"v":22` also matched `228.85` in the genesis entry; on a too-wide phone page the browser shrinks
   the page instead of scrolling (window reads 1216 wide), so the fit check also requires the window to stay 390.
6. A second merge with the same other copy after more stamps re-opens earlier conflicts where the pick was "mine" (the fork stays the shared start).

**Not yet:** real Excel (not run: neither the page beside Excel's own writer nor the menus); a real phone; styles in the download; signing (a typed name;
a removed `_door_history` unnoticed; finding 1); merge-base tracking (finding 6); inserted rows / columns as such; grids beyond 200 x 40 drawn; three-way
merge of more than two copies in one step; W-HISTORY-PAGE is not wired into CI (like the lane's other witnesses).

**Merged and deployed (2026-11-28):** bim-ootb PR #3489 merged as `9c9578dd`; CI, release-please and "Deploy to GitHub Pages" all success on that commit.
Fetched back: `https://red1oon.github.io/bim-ootb/erp/sheet_addin/history.html` 200, 8,307 bytes, byte-identical to the merged file (the deploy serves the
scripts minified: `history.js` 20,115 bytes live vs 26,007 in the tree). One stamp + one merge against the LIVE page, headless
(`HPAGE_URL=<that url> node erp/tests/witness_history_page.js`), log read:
```
  §HPAGE-CHECK case=LIVE key=loaded OK  ({"requests":6,"bytes":95489,"readyMs":370,"heapMB":2,"kernel":false})      <- 95 KB on the wire (compressed), 6 requests, no kernel
  §HPAGE-CHECK case=LIVE key=stamp OK     a Stamp on the live page records the genesis (114 cells) and the downloaded file verifies (engine + kernel)
  §HPAGE-CHECK case=LIVE key=conflict OK  ONE conflict on BACKUP!B7 with both values (11, 22) and both names, Finish disabled
  §HPAGE-CHECK case=LIVE key=merge OK     the merged file verifies (engine + kernel), is 3 entries, keeps B7 = 11 and holds C5 and C6
  §HPAGE-CHECK case=LIVE key=nothing-sent OK  every request of the live run was a GET to the page's own origin
  page: §SHIST-PAGE-MERGE verdict=RECORDED entry=3 ops=1 fork=1 otherEntries=1 otherHead=b542f851d59e picks=["BACKUP!B7:a"] lineChars=1176
§HPAGE-VERDICT PASS judged=5 failed=0 cases=["LIVE"] (headless Chromium on the DEPLOYED page; real Excel NOT run)
```

## 15. Short addresses and one way round the three pages (spec 2026-11-28, before code)
Owner, 2026-11-28, verbatim: *"resume killer. Make apps URLs relatable for user easy usage continuity. Update user guide,"* (the guide part is OPEN LIST item 6).

### 15.1 Measured before the design
- The three stage-1 pages live at `red1oon.github.io/bim-ootb/pdf/`, `.../erp/sheet_addin/history.html`, `.../erp/sheet_addin/file_it.html`. Only the first is a
  name a person can say; the other two carry the repo's folder layout (`erp/sheet_addin/`) and a file suffix.
- None of the three links to the others (grep of `pdf/index.html`, `history.html`, `file_it.html` for each other's names: 0 hits). `file_it.html` links one
  page only: "Open in the ERP" (`../idempiere.html`). A user who downloads the `.xlsx` from the PDF page has no way on to the history page except typing its address.
- No `history/` or `file-it/` folder exists at the bim-ootb root (no clash). The old addresses are printed on Film 1-3 cards and used by the Excel/WPS hand-over
  (`taskpane.js`, `door_handover.js`), the witnesses and `PDF_EDITOR.md`: they must keep working.
- `pdf/sw.js` is network-first (no version to bump for an `index.html` change); `erp/sw.js` does not cover `erp/sheet_addin/` (OPEN LIST item 29, unchanged here).

### 15.2 Design (owner delegated the shape: "relatable")
1. **Short addresses, one word each:** `/bim-ootb/pdf/` (as it is), `/bim-ootb/history/`, `/bim-ootb/file-it/`. Each new one is a ONE-file door
   (`history/index.html`, `file-it/index.html`) that forwards to the real page with `location.replace`, carrying `?query` and `#hash` unchanged; a
   `<meta http-equiv="refresh">` and a plain link cover a browser without script. The real pages do NOT move: one implementation each, every old address still works.
2. **One way round:** each of the three pages carries the same small row **PDF · Sheet history · File it**; the page you are on is marked (`aria-current="page"`),
   not linked; the other two link the real pages directly (no forwarding hop). Each link says in its title what you would take there
   (PDF → the report; history → the `.xlsx`; File it → an invoice workbook), because the file does not travel by itself.
3. **Not in this slice (stated):** carrying the OPEN file from one page to the next without re-opening it. That keeps a copy of the user's file in this
   origin's browser storage: a privacy line the pages now promise against in words ("not uploaded anywhere" stays true, but "nothing kept" would change). Owner's call.
4. **Guide:** `docs/PdfPageGuide.md` (URL kept: it is live) becomes the guide of all three pages: the short addresses first, then change a number + Download PDF,
   the history inside the file, the history page, File it, Open in the ERP, and the WPS user-name note (OPEN LIST item 17). Every fact taken from §7-§14 and
   `PDF_EDITOR.md` §4.2-§4.6 results, nothing new claimed.

### 15.3 Claims (W-DOOR-URLS, `erp/tests/witness_door_urls.js`, node; verdict `§DOORURL-VERDICT PASS|FAIL|INCONCLUSIVE judged=N failed=M`)
- **U1 the doors forward right:** each door's script, run in a `vm` with a stand-in `location` (`?a=1#b`), calls `replace` exactly once with its target plus
  `?a=1#b`; the target file exists in the tree; the meta refresh and the fallback link name the same target. Exposes: a door to a moved/missing page, a
  door that drops the query or hash (a hand-over or deep link lost).
- **U2 one way round:** each of the 3 pages has exactly one row; it names all 3 pages in the same order; the current one is `aria-current` and not a link;
  each of the other two hrefs resolves, relative to the page, to an existing file that is the right page. Exposes: a dead link, a page that links itself.
- **U3 denominator:** the pages judged = the pages named in the row (3) and the doors judged = 2; zero found prints INCONCLUSIVE, never PASS.
- **Mutants (`DOORURL_MUTANTS=1`):** a door that drops the hash → U1; a door to a missing page → U1; a row link to a missing file → U2; the current page
  linked → U2. Each must be killed.
- **Live, after deploy:** the two short addresses return 200 and name their target; read back, not assumed.

### 15.4 RESULTS (2026-11-28, bim-ootb PR #3493 `feat/killer-urls`, merged as `ac9243c1`; guide published by `scripts/safe_gh_deploy.sh`)
Code: `history/index.html`, `file-it/index.html` (new, 15 lines each), the row in `pdf/index.html` (it replaces the bare "PDF" title), `history.html`, `file_it.html`
(+2 lines each); witnesses `erp/tests/witness_door_urls.js` (node) and `erp/tests/witness_door_urls_page.js` (headless Chromium, local tree or `DOORURL_URL=` live).
bim-ootb diff: 7 files, +206 / −1 (witnesses +170). Add-only by nature: no special case superseded.
```
§DOORURL-U1 door=/history/ target=erp/sheet_addin/history.html PASS · door=/file-it/ target=erp/sheet_addin/file_it.html PASS
§DOORURL-U2 page=pdf/index.html items=3 PASS · erp/sheet_addin/history.html items=3 PASS · erp/sheet_addin/file_it.html items=3 PASS
§DOORURL-U3 doorsJudged+pagesJudged=5 of 5
§DOORURL-MUTANT "door drops the hash" KILLED by U1 · "door to a missing page" KILLED by U1 · "row link to a missing file" KILLED by U2 · "current page linked" KILLED by U2
§DOORURL-VERDICT PASS judged=5 failed=0 mutants=4/4
§DOORURL-BROWSER-SITE https://red1oon.github.io/bim-ootb/                                    (after the Pages deploy of ac9243c1)
§DOORURL-BROWSER-BASE historyLength of a direct visit=2 (a door that adds no Back entry reads the same)
§DOORURL-BROWSER typed=/bim-ootb/history/?a=1#b landed=/bim-ootb/erp/sheet_addin/history.html?a=1#b current="Sheet history" historyLength=2 PASS
§DOORURL-BROWSER typed=/bim-ootb/file-it landed=/bim-ootb/erp/sheet_addin/file_it.html current="File it" historyLength=2 PASS
§DOORURL-BROWSER typed=/bim-ootb/pdf/ landed=/bim-ootb/pdf/ current="PDF" historyLength=2 PASS
§DOORURL-BROWSER-ROW clicked="Sheet history" PASS · clicked="File it" PASS · clicked="PDF" PASS
§DOORURL-BROWSER-VERDICT PASS judged=6 failed=0 site=LIVE
```
- Live by curl: `/history/` and `/file-it/` 200 and byte-identical to the merged files; `/history` and `/file-it` (no slash) answer 301 to the slash form.
- Regression, same tree before merge: `§PDFPG-VERDICT PASS judged=19` · `§PDFWP-VERDICT PASS judged=22` · `§PDFHP-VERDICT PASS judged=19` · `§FILEIT-VERDICT PASS judged=53` ·
  `§HPAGE-VERDICT PASS judged=91` (P9 real WPS writer ran) · eslint on both witnesses exit 0. CI on #3493: fast-checks, e2e-tests, live-json-editor pass.
  `node scripts/gen_manifest.js --check` did NOT run here (`§NEED_DEPS espree is not installed`); no script tag was touched.
- **Guide:** `docs/PdfPageGuide.md` now covers the three pages (short addresses table, the row, change a number + Download PDF, history inside the file, Sheet
  history, File it + Open in the ERP, the WPS user-name note); every fact taken from §7-§14 / `PDF_EDITOR.md` §4.2-§4.6, the refusal wording from `pdf/pdf_write.js`
  (`too-many-decimals`: "more decimals than the column prints"). Nav label renamed in `mkdocs.yml`. Seatbelt: `§GUARD result=PASS` live=999 new=999, `§STEP6 all
  canaries 200`. Read back live: `https://red1oon.github.io/BIMCompiler/PdfPageGuide/` 200, 67,233 bytes, title "PDF, Sheet history and File it: your own files",
  all three short addresses present. `docs/glassbowl_data.db` restored from `origin/gh-pages` first (the trap of item 6, still without a permanent home).
- **Witness slip, fixed before the claim:** the browser leg first expected `history.length` 1; a fresh tab starts at `about:blank`, so a direct visit reads 2. The
  check now compares the door against a direct visit of the real page.

**Not done (stated):** the open file does not travel between pages (§15.2 point 3, owner's call); the Excel/WPS menus do not show the row (they are panes,
not these pages); W-DOOR-URLS is not wired into CI (OPEN LIST 33, like the lane's other witnesses); the film cards still print the long addresses (OPEN LIST 7, waits on A).

## 16. Usability of the three pages, judged as a newcomer on the LIVE site (spec 2026-11-28, before code)
Owner, 2026-11-28, verbatim: *"Films has delivered the idea. Focus on its usability. If it checks out, suggest what is pending."* Group A of the OPEN LIST
(film covers, licence line, Film 2 redo, Film 3 release) is therefore CLOSED by the owner: the films stand as made.

**Question:** can a person with no help, starting from a short address, do each page's job and go on to the next page with what it handed them?
Every existing page witness judges ONE page from a fixture the witness supplies; none walks the user's path ACROSS pages, none starts with no file, none at phone width.

**Witness W-KILLER-USE** (`erp/tests/witness_killer_usability.js`, headless Chromium; `USE_URL=` the deployed site, default the local tree). Verdict line
`§USE-VERDICT PASS|FAIL|INCONCLUSIVE judged=N failed=M`; each claim prints `§USE-<id> PASS|FAIL <measured>`. Two viewports: desktop 1280x800 and phone
390x844 touch. A FAIL here is a usability finding to fix or to state, not a witness error.
- **N1 a newcomer with no file can try it:** on first visit each page offers a way to try it without a file of one's own (a sample), reachable in one press.
  Exposes: an empty page whose only action needs a file the visitor does not have.
- **N2 the first screen says what to do:** the page's main action (open / sample) is inside the first screen (no scroll) at both viewports.
- **N3 phone fit:** no sideways scroll at 390 px (document width ≤ window width); every button/link/input at least 24 x 24 CSS px (WCAG 2.2 target size, AA).
- **J1 PDF job:** open the trial balance (the page's own corpus file) → Read as sheet → "adds up" → change D10 → "does NOT add up", naming D28 →
  change D28 to match → "adds up" → Download PDF and Download .xlsx both arrive as files.
- **J2 on to Sheet history with what PDF gave:** follow the row link, open the downloaded `.xlsx`: the page recognises the history it carries (entries > 0,
  verified), a cell's story of D10 shows both values, Stamp is possible after a name is typed.
- **J3 on to File it with that same file:** File it refuses a workbook without marked invoice cells IN WORDS that say what to do (no stuck page, no
  console error); then the sample files, and "Open in the ERP" appears.
- **J4 messages are words:** a non-PDF given to the PDF page and a non-workbook given to the other two are refused in a sentence, not a stack trace.
- **C cost:** bytes on the wire and ms to ready per page, at first visit (from the CDP network log). Stated, not judged.
Denominator: 3 pages x the claims above; a claim whose control was not found prints FAIL with "not found", never PASS.

### 16.1 First run on the LIVE site (before any fix) and the fixes decided (2026-11-28)
`USE_URL=https://red1oon.github.io/bim-ootb/ node erp/tests/witness_killer_usability.js`: **the jobs work end to end at both widths** (J1 read → edit bites →
consistent edits add up → both downloads; J2 the row → the .xlsx recognised, D10's story 2 values; J3 refused in words → the sample FILED, Open in the ERP; J4;
0 page errors). Cost at first visit: PDF 238 KB / 1.6 s, Sheet history 98 KB / 1.2 s, File it **11.3 MB / 2.9 s** (on this machine's line). Findings:
1. **N1:** PDF and Sheet history offer nothing to a visitor without a file (File it has its sample).
2. **N3:** on the phone the row's links are 20-21 px high (under 24 x 24) on all three pages; no page scrolls sideways.
3. **J2-no-phantom (added after the first run showed "2 cells have changed"):** the .xlsx the PDF page hands over, opened on Sheet history straight away, lists
   `Report!D28: 40393.44 → =SUM(D6:D26)` and `F28` as changes nobody made. Cause (`pdf/index.html` `download()`): the export takes each total's formula from the
   LATEST re-read of the PDF (`report_reader.js:149` sets `f` when the column adds up), while the history inside the same file records the user's typed total
   with `f: null` (`pdf_write.js` `record`). Two owners of one cell's state. The other direction exists too: a total left alone while a row changes keeps `f` in the
   history and loses it in the export.
4. **J3:** File it given a workbook without marked cells answers "this workbook has no _door_tags sheet (no template to read)": true, but in the code's words, and
   it does not say what the user can do (marking one's own layout, S7, is not built).

**Fixes (owner delegated "focus on its usability"):**
- F1 PDF page: a **Try a sample report** button that opens the page's own proof file (`pdf/corpus/trial_balance_th.pdf`, already served).
- F2 Sheet history: a **Try a sample workbook** button: a small workbook built in the page with three stamps by two names (so steps, a cell's story and
  rewind show at once); nothing is uploaded, nothing new is loaded (XLSX + the page's own stamp path).
- F3 the row: each link padded to at least 24 px high.
- F4 **one owner:** when the file carries a history, the .xlsx export writes each cell's formula AS THE HISTORY HOLDS IT (the history is the record of what was
  done; a typed total is a number, an untouched total stays a SUM). Claim J2-no-phantom: 0 listed changes on arrival.
- F5 File it: on opening a workbook without marked cells, say it in plain words at once (what is missing, that marking one's own layout is not built yet, and
  to try the sample). The engine's own verdict text is not changed (the Excel/WPS menus share it).

### 16.2 F4 refined after the regression run: the history records what the re-read sees (2026-11-28)
F4 as first written (the export follows the history) made a corrected total a plain number in the .xlsx: W-PDF-WRITE-PAGE `xlsx-after` FAILED, rightly — it
asks for D28 = 40393.44 WITH `=SUM(D6:D26)`, and the guide promises "where the report printed a total, the file holds a real sum formula". The phantom
had two sides; both are now closed with ONE owner (the history) that agrees with the reader:
- **Record (`pdf/index.html` applyEdit → `pdf_write.js` record):** an edited cell is recorded with the formula the RE-READ still finds there. A typed total that
  still adds up its column stays a SUM and is NOT flagged typed-over; a typed total that breaks its sum is recorded as a number and flagged (S9 H7, node W8).
- **Export (`download()`):** each cell's formula is the one the history holds (so a total left alone keeps its SUM when a row changes).
Witness expectations changed with it, each naming this section: W-PDF-WRITE-PAGE `history-2` (D28 now `typedOverFormula=false`) and W-PDF-HISTORY-PAGE
`story-clicked` (D28's story no longer marked "typed over a total"). The log tag is `§PDFXLSX-FORMULAS` (the first name, `§PDFHIST-XLSX-F`, was caught by a
witness waiting on the prefix `§PDFHIST-XLSX`).
Not witnessed on the page: a typed total that BREAKS its sum (flag set) — node W8 and S9 H7 cover the rule.

### 16.3 RESULTS (2026-11-28, bim-ootb PR #3494 `feat/killer-usability`, merged as `1b7a91eb`, deployed; guide republished)
bim-ootb diff: 11 files, +227 / −11 (W-KILLER-USE 150 lines; shipped code ~45 lines; `erp/sw.js` + `modules.json` by `scripts/bump.js`, parity gate run, PASS).
```
§USE-SITE https://red1oon.github.io/bim-ootb/ (LIVE)                                       (after the Pages deploy of 1b7a91eb)
§USE-N1 / N1-works  desktop+phone  PDF "Try a sample report" → "Page 1 adds up: 4 totals agree with their rows."   PASS
§USE-N1 / N1-works  desktop+phone  Sheet history "Try a sample workbook" → steps=4, D5 story 3 values, visitorNameKept=true   PASS
§USE-N3-targets phone PDF 0 of 10 · Sheet history 0 of 6 · File it 0 of 5 controls under 24x24   PASS (was 2 each)
§USE-J1 read · edit bites (names D28, F10) · consistent edits add up · both downloads   desktop (double-click) + phone (tap)   PASS
§USE-J2-no-phantom desktop+phone: opened straight from the PDF page, 0 changes nobody made   PASS (was 2: D28, F28)
§USE-J3-refused-in-words: "... Its invoice cells are not marked, so this page cannot file it yet: marking your own layout is not built yet. To see filing work,
   press Get a sample invoice."   PASS ; J3-sample-files FILED + Open in the ERP   PASS ; J4 "This file is not a PDF."   PASS ; pageErrors=0 both widths
§USE-COST desktop PDF 314,250 B / 1.1 s · Sheet history 98,464 B / 1.1 s · File it 11,330,012 B / 3.2 s (first visit, this line; phone run reused the cache)
§USE-VERDICT PASS judged=44 failed=0
```
Regression before merge (same tree): PDFWR 67 (mutants 6/6), PDFHIST 57 (10/10), SREAD 38, SHIST 20, SADDIN 63, DOORURL 5 (4/4) + browser 6, PDFPG 19,
PDFWP 22, PDFHP 19, FILEIT 53, HPAGE 91 (real WPS writer ran); `gen_manifest --check` PASS; eslint 0. CI on #3494: `live-json-editor` (the viewer's settings
panel, no file of this PR) timed out once at 180 s and passed on re-run (1 m 46 s) — a flaky job, recorded, not this lane's.
Guide: the samples, "a corrected total stays a live sum formula", File it on unmarked workbooks; republished by the seatbelt.

### 16.4 What is pending, ordered by what a USER meets first (2026-11-28; replaces the group order of the ▶ OPEN LIST for the next session)
1. **File it files only the sample.** A person's own invoice cannot be filed: marking the cells of one's own layout (S7 "Mark my invoice", §4) is not built.
   This is now the first wall a real user hits; the page says so in words (§16.1 F5). Biggest usability gap.
2. **File it weighs 11.3 MB on first visit** (3.2 s here) and does not come back on an offline reload (OPEN LIST 29); never run on a real phone (19).
3. **The open file does not follow you between pages** (§15.2 point 3): owner's call, it keeps a copy in browser storage.
4. **Real Excel never run** (15): the menu, File it, Stamp in Excel itself; needs a machine with Excel or Excel on the web.
5. **Words a user should not need:** an edit that falls back to another face says "written in LiberationSans because the font LiberationSans-Bold in this PDF
   has no "5"" (font names); File it's engine verdict still says "_door_tags". Plain-words pass over the messages.
6. **Correctness under the hood (C, 9-14):** an entry's time outside its hash; one verifier (kernel vs SheetHistory); merge base; noisy formula results from
   writers that store none; emoji in an inline string.
7. **CI (33):** none of the lane's witnesses run in CI; the node ones are cheap; W-KILLER-USE needs a browser (the CI already installs puppeteer for others).
8. **Depth (21-23, 25-28, 30-32, 34):** reader grid evidence, NinjaExcel layout OUT + Thai SARA AM, write-back limits, Account Viewer parity, two workbooks into
   one books, signing, tenant/user choice, the outside request, red ERP witnesses, one SHA-256, history-page grid limits.

## 17. The PDF page on a phone, with the PDFs found on this machine (spec 2026-11-28, before code)
Owner, 2026-11-28, verbatim: *"Proceed with any PDF sample in this machine. Emulate a mobile phone to see its perf, and better UI for user experience."*
**Privacy:** the PDFs are the owner's own files (client sets among them). They are read locally in a headless browser; nothing leaves the machine. No file name,
path or content goes into a commit, log kept in git, PR or this file: each PDF is named by a number and its measured traits only (bytes, pages, text or scan,
money-figure count on page 1, locked or not). The list lives in the session scratchpad only.

**Sample (measured 2026-11-28):** 227 PDF files over 10 KB under the home folder (not caches/node_modules/.git/snap), 158 distinct by size, all readable by
poppler: 35 under 100 KB, 63 under 1 MB, 48 under 10 MB, 12 over 10 MB; 12 scans (no text on page 1), 16 with a table of money figures on page 1 (≥ 10 numbers
like `1,234.56`), 3 locked, 20 over 50 pages. Judged set: those 16 tables + 2 scans + the 3 largest + the 2 longest + the 3 locked + 2 ordinary (≈ 28).

**Phone emulation:** 390 x 844 CSS px, DPR 3, touch, mobile user agent; CPU slowed 4x (the Lighthouse mobile setting); the FIRST page load on "slow 4G"
(150 ms RTT, 1.6 Mbit/s down). Witness `pdf/tests/witness_pdf_mobile.js` (W-PDF-MOBILE; `PDFM_LIST=<file of paths>`, default the page's own corpus so it
runs anywhere). Verdict `§PDFM-VERDICT PASS|FAIL|INCONCLUSIVE judged=N failed=M`; one `§PDFM-FILE n=<k> ...` line per PDF with its numbers.
- **M1 first page fast:** from choosing the file to page 1 painted, ≤ 3 s at 4x CPU for files ≤ 10 MB (stated for bigger). Exposes: open work that grows with
  the whole file before anything is shown.
- **M2 memory bounded:** canvases alive ≤ 6 right after open AND after scrolling to the end; peak JS heap stated. Exposes: drawing every page at once on a
  phone (PERF BUDGET: release what is off screen).
- **M3 read as sheet:** the time and verdict per table PDF (stated; FAIL only on a page error).
- **M4 first visit:** bytes and ms until the page can open a file, on slow 4G (stated).
- **U1 the document is what you see:** after open, the page 1 canvas covers ≥ 50% of the first screen.
- **U2 the toolbar stays small:** the header is ≤ 2 rows (≤ 100 px) before and after a file is open.
- **U3 the verdict is seen:** after Read as sheet, the verdict line is on screen without scrolling.
- **U4 nothing wider than the phone:** document width ≤ 390; every control ≥ 24 x 24.
- **U5 no page errors, refusals in words** (scan: "no text"; locked: asks a password).
A FAIL is a finding: the fixes are specced in §17.1 after the first run, with the numbers.

### 17.1 First run (before any fix) and the fixes decided (2026-11-28)
Run: `PDFM_LIST=<scratchpad list> node pdf/tests/witness_pdf_mobile.js` on the local tree = main `1b7a91eb` (25 of the owner's PDFs, phone emulation of §17).
`§PDFM-VERDICT FAIL judged=135 failed=76`. First visit on slow 4G: 763,201 bytes, usable after 4.2 s. Per file (n, bytes, pages → open ms / page 1 painted ms
/ canvases alive / peak JS heap):
```
small, 1-4 pages (n 1-9, 13, 15, 22, 25)   open 160-490 ms, page 1 painted 0.24-2.9 s, canvases = pages, heap 3-65 MB          M1 PASS
n=11  430 KB    38 p   open   368 ms   page 1  1.97 s   canvases   38   heap  11 MB
n=12  1.2 MB    69 p   open   902 ms   page 1  5.72 s   canvases   69   heap 135 MB                                        M1 FAIL
n=14  2.0 MB   126 p   open 1,356 ms   page 1  9.47 s   canvases  126   heap 200 MB                                        M1 FAIL
n=16  6.3 MB     4 p   open   818 ms   page 1  8.14 s   canvases    4   heap 106 MB   (image-heavy pages; 50 long tasks)    M1 FAIL
n=23  8.3 MB    79 p   open   601 ms   page 1  3.50 s   canvases   79                                                    M1 FAIL
n=19  79 MB     80 p   open 6,494 ms   page 1  7.74 s   canvases   80
n=20  60 MB  2,464 p   open 7,776 ms   page 1 19.58 s   canvases 2,464  heap 267 MB
n=21  47 MB  2,499 p   open 9,199 ms   page 1 21.89 s   canvases 2,499  heap 261 MB
n=17 not a PDF → "This file is not a PDF." · n=18 scan → "11 pages, no text (a scan)" · n=22-24 locked (owner password only) open normally.
```
**Findings (code read, file:line in `pdf/index.html` at `1b7a91eb`):**
1. **M2 every page drawn on a phone.** `layout()` observes the pages with `root: #pages`. At ≤ 760 px `main` is `height: auto`, so `#pages` never scrolls:
   it is as tall as the whole document and every page "intersects" → `draw()` for all pages at once (2,499 canvases). The window scrolls instead.
2. **Read as sheet reads the MIDDLE page on a phone.** `track()` takes `#pages.scrollTop + clientHeight / 2`; with `#pages` full height that is the middle of the
   document: page 7 of 12, 20 of 38, 35 of 69, 1233 of 2464 were read, never the page on screen. `go()` (outline, Find hits) sets `#pages.scrollTop`: on a phone
   it moves nothing. Correctness, not only comfort.
3. **M1 page 1 waits for the whole file.** `PdfOpen.open` (`pdf/pdf_open.js:44`) reads every page's text before it returns (7.8-9.2 s for 2,500 pages), and
   page 1 then competes with every other page's drawing (finding 1).
4. **U2** the toolbar wraps to 205 px (9 controls + the status line). **U1** the outline / found / history panel (30 vh) sits ABOVE the document: page 1
   covers 18-44%. **U3** after Read as sheet the verdict is below every page (top at 814-824 px of 844, or further).

**Fixes:**
- F1 the pages are observed against the viewport when `#pages` does not scroll itself (phone), against `#pages` when it does (desktop); `track()` and `go()`
  work from the pages' positions on screen (`getBoundingClientRect`, `scrollIntoView`), so both layouts read and jump to the page on screen.
- F2 open in two steps: `PdfOpen.open(..., { textLater: true })` returns after the page sizes; page 1 is laid out and drawn; then the text is read (progress
  in the status line). Find, Read as sheet and the history check wait for it; `§PDFED-OPEN` is still printed once everything is read (no witness changes).
  Without the option the opener is unchanged (node witnesses).
- F3 phone layout: the document first, then the sheet / outline / history; Read as sheet SHOWS the sheet in place of the pages (verdict at the top), Close goes
  back; the toolbar uses short labels on a phone (Open · Sheet · .xlsx · PDF) and Find behind a button; the sample button hides once a file is open.
- **U1 restated (a fact of geometry, not a loosening):** a landscape page cannot cover half a portrait screen at full width; U1 passes when page 1 covers
  ≥ 50% of the first screen OR is wholly on it.
- **U6 new:** scrolled so page k is in the middle of the screen, Read as sheet reads page k (finding 2).

### 17.2 Found while fixing (2026-11-28, before the after-run)
- **The toolbar scrolled away on a phone.** `html, body { height: 100% }` makes body one screen tall; a `position: sticky` header cannot stick past its
  parent, so after one screen of scrolling the toolbar was gone: a user on page 3 had to scroll back to the top to reach *Sheet*, which moved the page that
  is read. Fix: on a phone `html, body { height: auto; min-height: 100% }`. **Claim U7 (new):** scrolled to the end of a multi-page file, the Sheet button
  is on screen and is the element under its own centre.
- **Witness slip:** `page.tap()` scrolls its target into view before tapping (it moved the window under the sticky toolbar: page 3 → 2). The witness taps
  the screen where the button IS (`touchscreen.tap(x, y)`), as a thumb does.
- Toolbar measured 101 px with 6 px padding → 5 px: 99 px.

### 17.3 RESULTS (2026-11-28, bim-ootb PR #3498 `feat/pdf-mobile`, merged as `ef08a10e`, deployed)
Code: `pdf/index.html` (two-step open, observer against what scrolls, `track()`/`go()` from the screen, one page drawn at a time, phone layout + short labels +
Find button, sheet in place of the pages, toolbar that stays), `pdf/pdf_open.js` (`textLater`, opt-in), `pdf/tests/witness_pdf_mobile.js` (new).
The 25 PDFs, phone emulation, **against the LIVE page**: `§PDFM-VERDICT PASS judged=162 failed=0` (before, local main `1b7a91eb`: judged=135 failed=76).
```
§PDFM-FIRSTVISIT bytes=235719 msToUsable=1692 net=slow4G cpu=4x        (live, minified; the local tree serves 769 KB unminified, 4.1 s)
page 1 painted, before → after (local, same machine; A/B back to back for n=9,10,16):
  2,499 p 21.9 s → 1.3 s · 2,464 p 19.6 s → 1.5 s · 126 p 9.5 s → 0.4 s · 69 p 5.7 s → 0.4 s · image-heavy 4 p 8.3 s → 2.4 s · 1-page files 0.24-0.5 s, unchanged
canvases alive: every page (up to 2,499) → at most 5 · peak JS heap 2,464 p: 267 MB → 74 MB · toolbar 205 → 99 px · U6 the page on screen is read · U7 toolbar stays
all text read (Find / Read as sheet ready): 2,499 p 10.2 s, 126 p 1.9 s, ≤ 12 p under 0.5 s; the status line counts the pages meanwhile
```
Regression, same tree: PDFPG 19, PDFWP 22, PDFHP 19, W-KILLER-USE 44, SWPP 28 (WPS phone page), PDFWR 67 (6/6), PDFHIST 57 (10/10), SREAD 38 (8/8), PDFED 13 (3/3);
eslint 0; CI pass. Privacy: the diff was checked against the 25 file names (only generic words like "Report" matched); no path, no name in any commit.
**What the run also showed (not fixed here, the reader's own lane, OPEN LIST 21):** of the 16 table PDFs, the reader JUDGED few. Ours (the trial balance) and one
outside file add up; 3 outside files "do NOT add up" (not checked whether the misread is ours or a real difference: two print `360.00` against a rows sum
`885.00`, which looks like a misread); 9 are "not judged: no total row found". The core promise works on our layout and seldom yet on other people's.

### 17.4 Where it sits for a user, against KillerPDF (the C# desktop program studied first, §2 of PDF_EDITOR.md) and Adobe Acrobat (2026-11-28)
**Superseded 2026-11-29: the yardstick is now iLovePDF's 33 tools (PDF_EDITOR.md §2: 0 at parity, 2 in part). Kept below as history.**
Against KillerPDF's 14 public feature groups (PDF_EDITOR §2, the denominator): ours covers **G1 in part** (view, find, outline, password; no view modes, tabs,
split panes), a **narrow slice of G4** (numbers only, not text), a **narrow slice of G10** (.xlsx only). **0 of the other 11 groups** (organise, annotate, images,
forms, redaction, OCR, compare, security, signing, quality, automation). KillerPDF is a Windows desktop program by its own list (Windows certificate store,
TWAIN scanning, installed Office); nothing in our record of it runs in a phone browser.
Adobe Acrobat on a phone, by Adobe's own help pages (read 2026-11-28): free = view, comment, fill, sign, share; editing text, OCR, export, organising pages need
a paid mobile subscription (Reader Plus / Premium); its online converters upload the file to Adobe's cloud, have a free quota and a 100 MB cap.
Ours that neither gives as measured here: free, no install, no upload, offline after one visit, on any phone browser; a report read back as a sheet WITH an
"adds up" check; a number changed in place in the same PDF; the history inside the file. NOT measured: KillerPDF's or Acrobat's speed on the same 25 files, or
Acrobat's PDF→Excel accuracy on them. Sources: helpx.adobe.com/acrobat/mobile/subscription-refunds/about-subscriptions.html ·
helpx.adobe.com/document-cloud/faq/free-online-pdf.html · adobe.com/acrobat/online/pdf-to-excel.

### 17.5 The users' wish list out there, weighed (web read 2026-11-28; vendor and review pages, no formal survey found — anecdotal, said so)
| Wish (theme, source kind) | Ours today | Weight for this lane |
|---|---|---|
| Basic tasks truly free, no "pay after you edited" (complaint sites, Trustpilot, Product Hunt) | free, no account | HIGH: keep it, say it on the page |
| Do not upload my documents (iLovePDF app-review analysis, free-editor roundups) | nothing leaves the device | HIGH: our strongest edge, already said |
| Edit existing TEXT offline (free-editor roundups: PDFgear, PDF-XChange, PDF24 recommended for it) | numbers only | MEDIUM-HIGH: P4 wide (G4) |
| Merge / split / reorder / sign without a paywall (Product Hunt, complaint sites) | none | HIGH and CHEAP: P1 organise + fill/sign (pdf-lib already chosen, §3) |
| Bank statements / reports → Excel that is RIGHT: columns not merged, running balance, totals reconciled to the printed balances (accounting vendor pages) | our adds-up check IS that reconciliation, but it judges few outside layouts (§17.3) | HIGHEST fit: widen the reader (running-balance column, multi-page, ruling lines = OPEN LIST 21) on real statements |
| Scans (OCR) | refused in words | MEDIUM: 12 of 158 PDFs on this machine are scans; G8 |
Sources: sikayetvar.com (PDF Guru complaint) · trustpilot.com/review/pdf.net · kimola.com iLovePDF feedback report · producthunt.com/products/desidocs ·
techrepublic.com best free PDF editors 2026 · dev.to / hashnode bank-statement converter articles · cpapracticeadvisor.com 2024-02-28.

## 18. "Edit as a sheet": the report becomes OUR editable page, exported back to PDF or Excel (spec 2026-11-28, before code)
Owner, 2026-11-28, verbatim: *"since we are in our own browser and we already load a PDF content, what is stopping us of swapping it outright to our own editor
that can then export back to PDF or Excel?"* — then, on the two-mode proposal (sheet by default where a table is found, the original otherwise): *"Go with you"*.
Earlier the same day: *"Can we merge Excel table features right into our PDF space instead of it opening as a separate panel?"* — this section answers both.

### 18.0 THE CURRENT SPEC (consolidated 2026-11-28 from 18.2, 18.3, 18.5, 18.6 — read this; those sections are kept as the record of how it got here)
**One page. Edit where we understand; keep the original everywhere else.**
- **The page:** the ORIGINAL PDF page is drawn by pdf.js as the base — images, drawings, every font, untouched. On top sits an **edit layer**, only over runs
  we can write back. Tap / double-click a word or number to edit it where it stands; nothing else on the page moves (the old run's box is masked on screen).
- **Table features on the page, no side panel:** totals the reader found are live `SUM`s, recomputed on every edit and marked on the page (adds up / does not,
  with the gap); drag across numbers → sum and count; tap a total → its formula and its rows lit. The old side grid stays behind a **Show grid** button.
- **Fonts, in this order:** (1) the run's own embedded font when it holds every glyph; (2) another face of the same family in the file; (3) the closest
  standard PDF font (Helvetica / Times / Courier ± bold / italic) from the font's own description, best width fit. Any substitution shows a **red on-screen
  box "font not same: <from> → <to>"** until the user accepts it or undoes it; the box is never written into the PDF; the export lists every substitution.
  **Locked** only what no font can show (e.g. Thai: the standard fonts have no Thai glyphs; an embedded font comes in slice B), images, vector art, and text
  that is part of a picture — a tap says why.
- **Undo / redo:** Ctrl-Z / Cmd-Z, Ctrl-Shift-Z, and Undo / Redo buttons for phones. An undo is its own history entry (the inverse edit), so the history in the
  file stays true and verifying.
- **Export:** PDF = **the original file with only the edited runs changed**, by the one in-place engine (`pdf/pdf_write.js`, widened from numbers to any text
  run); every other object byte-identical, image streams never re-encoded. `.xlsx` as before (SUM formulas, the history sheet). No second PDF writer.
- **Still true, said plainly:** any change breaks a digital signature; adding / deleting rows and sorting re-lay a table's region (slice B: that region is
  redrawn by us, the rest stays original); several pages in one sheet, embedded fonts and OCR come later.
- **Claims (W-EDIT-SHEET, `pdf/tests/witness_edit_sheet.js`, verdict `§EDSHEET-VERDICT`):** **H1** the edit layer covers every writable run of page 1 and no
  locked one, each locked run names why · **H2** text and number edits round-trip (our reader and poppler read the new text at the same boxes; the old text is
  gone) · **H3 integrity:** every object not holding an edited run byte-identical, every image stream byte-identical, a poppler raster changes 0 pixels outside
  the edited boxes · **H4/H5** a missing glyph → substituted by the order above with the red box and a `§EDSHEET-FONT` line, or locked — never written wrong;
  the box absent from the exported PDF · **H6** edit → undo → the export equals the original run, all else byte-identical; redo re-applies; the history verifies
  · **H7** accept removes the box, keeps the substitution · **E3** live totals (D10 +1 → its total marked with gap 1.00; consistent edits → adds up), one S9
  entry per edit · **E5** the .xlsx re-reads to the same cells with SUM formulas and a verifying history · **E7** phone: fits 390 px, a cell tap edits without
  scrolling the page, W-PDF-MOBILE still all PASS on the corpus and on the owner's PDFs. **Mutants:** a run dropped from the layer → H1; total not recomputed →
  E3; an untouched object rewritten → H3; the red box written into the PDF → H5; undo not recorded → H6.

### 18.1 Novelty, stated honestly (the owner asked "my idea is novel isn't it?")
The GENERAL idea is not new: Microsoft Word has opened a PDF as an editable copy and saved it back as PDF since Word 2013 ("PDF Reflow", a converter that makes
a copy; complex layouts break; scans are not editable — support.microsoft.com/word/opening-pdfs-in-word, microsoft.com/en-us/microsoft-365/blog/?p=836);
Acrobat exports PDF to Excel/Word. What MAY be new is the combination: in the browser with nothing uploaded; the rebuilt table is CHECKED against the page's own
printed totals before it is trusted; every cell is traced to its box on the original page; the history travels inside the file; two modes chosen per document;
the result can be filed into the ERP. **No claim of novelty is made until a prior-art search is done** (OPEN LIST 24).

### 18.2 Design (owner delegated: "Go with you") — SUPERSEDED by 18.0 (two modes and a fresh PDF writer were dropped, 18.5)
- **Two modes, one page.** After the text is read, the reader looks at page 1. A table found (cells ≥ 12 in ≥ 3 columns, any verdict) → the file opens in
  **Edit as a sheet**; otherwise in **Keep the original** (today's viewer + numbers-only in-place write-back, unchanged). A switch at the top flips between them;
  the choice and why are said in the status line ("Opened as a sheet: a table of 144 cells was found on page 1").
- **Our page (Edit as a sheet):** the page is drawn FROM OUR MODEL, not by pdf.js: every word at its box (`pdf_open.js` items), the ruling lines and boxes
  (`modeller/pdf2dxf/pdf_reader.js` paths — one reader, reused, not a second one), scaled to the screen width. Any word is editable where it stands (tap / double-click);
  table cells behave like a spreadsheet: totals the reader found are live `SUM`s, recomputed on every edit, each total marked on the page (adds up / does not +
  the gap); drag across numbers → sum and count; tap a total → its formula and rows lit. This IS the "Excel features in the PDF space": no separate panel.
- **Export:** `.xlsx` (existing `ReportReader.toWorkbook` + the history sheet) and **a fresh PDF in the same layout**, written by OUR writer in the browser:
  words at their boxes, lines and rectangles, standard PDF fonts (Helvetica family, WinAnsi). Text the standard fonts cannot show (Thai, CJK, ...) is REFUSED by
  name in slice A, not silently dropped (an embedded font is slice B). The PDF Keep-the-original writes is untouched.
- **History:** every edit is an S9 entry (`SheetHistory`), carried inside both exports as today.
- **Not in slice A (stated):** images, shading, annotations, forms, signatures on the page (said on screen: "this page has N images that the sheet copy leaves
  out" — counted from the page, never silently lost); add / delete rows, sort (slice B); more than one page in the sheet (slice B); embedded fonts (slice B);
  scans (OCR, later).

### 18.3 Claims for slice A — SUPERSEDED in part by 18.0 (E1, E2, E4, E6 replaced by H1-H7) (W-EDIT-SHEET, `pdf/tests/witness_edit_sheet.js`; verdict `§EDSHEET-VERDICT PASS|FAIL|INCONCLUSIVE judged=N failed=M`)
- **E1 mode chosen right:** the trial balance opens as a sheet ("144 cells"); a text-only corpus PDF (market report, page 1) opens as the original; the switch flips both ways.
- **E2 our page is faithful:** every word of page 1 is drawn, at its box within 0.5 pt (from the model); every ruling line pdf_reader finds is drawn. Exposes: dropped words.
- **E3 edit anywhere:** a text cell (an account name) and a number cell changed in place; the totals recompute; D10 +1 → its total marked "does not add up" with
  the gap 1.00; the consistent edits → "adds up". Each edit one S9 entry.
- **E4 PDF round trip:** the exported PDF, re-read by OUR reader → the same sheet (all cells at the same addresses, the edited values); poppler `pdftotext -raw`
  contains every word of the model; `pdfinfo` clean. Exposes: an export that looks right but reads back wrong.
- **E5 Excel export** re-reads to the same cells with SUM formulas on the totals and the history verifying (existing checks reused).
- **E6 refused in words:** a Thai word in the model makes the PDF export refuse with the word named (slice A has no embedded font); the .xlsx still exports.
- **E7 phone:** at 390 px, CPU 4x: the sheet page fits the width, a cell tap opens its editor without scrolling the page, W-PDF-MOBILE still 162/162 on the
  owner's PDFs (`PDFM_LIST`, names never printed) and on the corpus.
- **Mutants (`EDSHEET_MUTANTS=1`):** a word dropped from the drawn page → E2; total not recomputed → E3; a cell written at the wrong box in the PDF → E4;
  a Thai word silently dropped → E6. Each must be killed.

### 18.5 AMENDMENT (owner's design, 2026-11-28, supersedes the two-mode split and the "fresh PDF" writer of 18.2/18.3 for slice A)
Owner, verbatim: *"So it kinda two in one mode? Where there is common font text and table, they appear as editable such? Where there are images and special
font text we stay out and retain its integrity while edit can happen all around it?"* — adopted: **one page, edit where understood, the original kept everywhere else.**
- **The page:** the ORIGINAL page is drawn by pdf.js as the base (images, drawings, every font). On top, an edit layer over the runs we can write back: text in a
  font whose embedded glyphs cover the new text, or that takes a stated standard-font substitution (WinAnsi); table cells get the spreadsheet behaviour (live
  totals marked on the page, drag-sum, a total's formula). **Locked, never touched:** images, vector art, text in a font we cannot write (Thai in a subset that lacks
  the glyphs, symbol fonts, ...): a tap says why it is locked. Text that is part of a picture is pixels: not editable, said so.
- **On edit:** the screen masks the old run's box and shows the new text in place; nothing else on the page moves.
- **Export PDF = the original file with only the edited runs changed** — the in-place engine of `pdf/pdf_write.js` (§4.3-4.4 of PDF_EDITOR.md) widened from
  numbers to any text run: same font where its glyphs exist, else a standard font added to the page's resources and STATED per cell. Every object not edited
  stays byte-identical; image streams are never decoded or re-encoded. One engine: no second PDF writer is added in slice A.
- **Excel export** as before. The old side grid stays behind a **Show grid** button (owner agreed the page is the main place to work, earlier the same day).
- **Still true:** any change breaks a digital signature (the file is a new revision); adding rows / sorting a table re-lays that table's region (slice B: the region is
  redrawn by us, the rest stays original).
- **Claims replacing 18.3 E1/E2/E4/E6 (W-EDIT-SHEET):** **H1** the edit layer covers every writable run of page 1 and no locked one; each locked run names why.
  **H2** text and number edits round-trip: our reader and poppler read the new text at the same boxes, the old text is gone. **H3 integrity:** every PDF object
  not holding an edited run is byte-identical to the original; every image stream byte-identical; a poppler raster changes 0 pixels outside the edited boxes.
  **H4** a font without the needed glyph → the run is either substituted (stated) or locked, never written wrong. E3 (live totals), E5 (Excel), E7 (phone) and the
  mutants stand; add mutant "an untouched object rewritten" → H3.

### 18.6 AMENDMENT (owner, 2026-11-28): closest font, a red "font not same" box, and undo (refines H4)
Owner, verbatim: *"And we prompt the user when we can swap a closest font or display a red box warning 'font not same' where user can ctl-z undo. This gives our
editor more cleaner space control?"* — adopted: **substitute and FLAG instead of lock**, the user decides.
- **Closest font, in order:** (1) the run's own embedded font when it holds every glyph; (2) another face of the SAME family embedded in the file (today's
  regular-for-bold rule); (3) the closest standard PDF font by the font's own description (FontDescriptor flags serif / fixed-pitch / italic, weight from the
  name or `/FontWeight`) → Helvetica / Times / Courier, regular / bold / italic; among those, the one whose widths fit the run's box best. The choice is logged
  `§EDSHEET-FONT cell=.. from=.. to=.. why=..`.
- **On screen:** a substituted run gets a red box with "font not same: <from> → <to>" until the user accepts it (box goes away) or undoes it. The red box is on
  the screen only, NEVER written into the PDF; the export summary lists every substituted run.
- **Undo:** Ctrl-Z (Cmd-Z on a Mac) and an Undo button (phones have no keyboard) reverse the last edit, repeatedly; Ctrl-Shift-Z / Redo re-applies. An undo is a
  history entry of its own (the inverse edit, actor "you", marked undo): the history inside the file stays a true record and keeps verifying; the PDF and the
  sheet return to the earlier text; the integrity claim H3 holds after any undo sequence.
- **Locked only when no font can show it** (e.g. Thai: the standard PDF fonts have no Thai glyphs) — said in words; an embedded font is slice B.
- **Claims added (W-EDIT-SHEET):** **H5** a run whose font lacks a glyph → substituted by the order above, red box shown with both names, logged, absent from the
  exported PDF's drawing; **H6** edit → undo → the exported PDF's edited-run text equals the original and every other object is byte-identical; redo re-applies;
  the history verifies with the undo entries; **H7** accept removes the red box and keeps the substitution. Mutants: red box written into the PDF → H5;
  undo not recorded in history → H6.

### 18.4 RESULTS — slice A (2026-11-28, bim-ootb PR #3500 `feat/edit-as-sheet`, merged as `4a38ab58`, deployed)
**The scope changed mid-build, per §18.5 then §18.6.** The build started on the two-mode design of 18.2/18.3. Only measurements and the standard-font width tables
had been written when §18.5 arrived, and no "fresh PDF" writer was ever written. The tables went into the one engine for the §18.6 closest-font step. What
shipped is §18.0. The 18.3 claims E1, E2, E4 and E6 are superseded, so they were not judged; H1-H7, E3, E5 and E7 were.
Code (bim-ootb): `pdf/edit_layer.js` (new, 135 lines: the targets, the totals marked on the page, the formula with its rows lit, a mouse drag giving sum and
count, the red box, the editor). `pdf/pdf_write.js` (+`rewriteText` = the same in-place engine for any text run; one-byte TrueType/Type1 fonts through ToUnicode
or WinAnsi; `lockOf` = the one owner of "writable"; the closest standard font from the FontDescriptor flags plus a width fit, added to the page's `/Font`
dictionary). `pdf/index.html` (the layer is built on open, edits are made on the page, Undo/Redo by Ctrl/Cmd+Z and buttons, "Show grid" = the old side grid,
the export lists substitutions). `modeller/pdf2dxf/pdf_reader.js` (`pagePaths` also returns `imageBoxes`; `read()` output is byte-identical to main on 7 PDFs).
`pdf/sw.js` ASSETS (+2). `pdf/tests/witness_edit_sheet.js` (new). `witness_pdf_mobile.js` (+1 stated line `§PDFM-LAYER`). Diff: 7 files, +759 / −47.
Command: `EDSHEET_MUTANTS=1 env -u DBUS_SESSION_BUS_ADDRESS node pdf/tests/witness_edit_sheet.js` (`EDSHEET_URL=<live page>` runs it against the deployed page,
without mutants).
```
§EDSHEET-H1 PASS judged=5 failed=0 writableRuns=139 lockedRuns=46 writableTargets=139 lockedTargets=46 uncovered=0 wronglyOffered=0   (+ picture page: the image locked, "Locked: a picture ...")
§EDSHEET-E3 PASS judged=8 failed=0 D28 gap=1 computed=40393.44 lit=21 entries=6 marksOk=4/4   (D10 +1 -> D28 "rows 40,393.44, gap 1.00"; the consistent four -> all marks add up; drag D6..D9 = sum, count 4)
§EDSHEET-H2 PASS judged=10 failed=0 cells=144 B10dx=0.000 D10dr=0.000 verdict=ADDS_UP   (text B10, B12, a run inside the mixed cell A1, numbers; poppler agrees; the 12-page report's one-byte font)
§EDSHEET-H3 PASS judged=5 failed=0 changed=5,6 added=32 of 31 objects; raster inside=696 outside=0   (picture page: the image object byte-identical, raster 149 inside / 0 outside)
§EDSHEET-H4 PASS judged=2 failed=0 thai:script-not-supported · arrow:glyph-missing ("the standard PDF fonts cannot show "→""), bytes unchanged both times
§EDSHEET-H5 PASS judged=5 failed=0 cell=B12 from=LiberationSans to=Helvetica standard=true why="no face of LiberationSans in this file holds them; closest standard PDF font: described as sans-serif, old text width 1.00 of the original"
§EDSHEET-H6 PASS judged=4 failed=0 undo=byte-identical redo=byte-identical entries=5 verify=true actors=report-reader|you|you (undo)|you (redo)|you (undo)
§EDSHEET-H7 PASS judged=1 failed=0 redBoxes=0, "Quiz Zebra" still drawn in Helvetica
§EDSHEET-E5 PASS judged=3 failed=0 cells=144 sums=4 history=OK/9   (host_shim.js's own reader)
§EDSHEET-E7 PASS judged=3 failed=0 layerMs=407 doc=390px header=99px scrolled=0 input=16px
§EDSHEET-MUTANTS killed=7/7   (target dropped->H1, totals stale->E3, wrong place->H2, Thai dropped->H4, untouched object rewritten->H3, red box written->H5, undo not recorded->H6)
§EDSHEET-VERDICT PASS judged=46 failed=0 mutants=7/7            LIVE (deployed page): §EDSHEET-VERDICT PASS judged=46 failed=0
§EDSHEET-COST layerBuilds=19 layerMsMax=29 (trial balance, desktop) · phone 4x CPU: 56-65 ms · the owner's PDFs: 24-2,228 ms (the slowest are files refused at file level)
§PDFM-VERDICT PASS judged=162 failed=0 (the owner's 25 PDFs, names withheld; local)   · corpus §PDFM-VERDICT PASS judged=36 failed=0   · LIVE: §PDFM-VERDICT PASS judged=162 failed=0, §PDFM-FIRSTVISIT bytes=253744 msToUsable=1714 (was 235,719 / 1,692 in §17.3)
```
Regression on the same tree: §PDFWR 67 (6/6) · §PDFHIST 57 (10/10) · §SREAD 38 (8/8) · §PDFED 13 (3/3) · §PDFPG 19 · §PDFWP 22 · §PDFHP 19 · §USE 44 · §SWPP 28 ·
§DOORURL 5 · `eslint pdf` exit 0 · CI pass. **No existing witness expectation was changed.**

**Findings:**
1. **18.3 E6 / E4 were wrong for the proof file (dated 2026-11-28, before §18.5 superseded them).** The trial balance is not Latin-only: 46 of its 185 runs on page 1 are
   Thai (13 words: title, header row, "รวม", the difference row). E6 ("a Thai word in the model makes the PDF export refuse") would have fired on the unedited
   file, so E4's round trip could not have been judged on it. §18.5's "export = the original file with only the edited runs changed" removes the problem: the Thai
   runs stay untouched and locked.
2. **Thai arrives in pieces.** The 13 Thai words are 46 runs, split at the glyph clusters, and the vowel marks are runs of ZERO width (e.g. at x = 70.90). A cell that
   mixes Thai and Latin (A1 "งบทดลอง (Trial Balance)") offers its Latin run alone; the Thai runs are locked with the reason "Thai text: its letters are shaped by
   the font ...". Two geometry rules were needed, found by H1's own failing checks. (a) A run's box is drawn in by 0.6 pt at each side, so a zero-width mark touching
   " : " does not fall into it. (b) The box handed to the writer is the run's baseline band (±0.3 pt), not its glyph box: the glyph box of a 10 pt run reached the
   14 pt title's baseline on the line above, and the engine would have refused the edit.
3. **The PDFKit title already overflows its own clip.** "(Trial Balance)" is clipped to 63 pt but is wider than that. A WIDER new text is refused `does-not-fit`
   (named, as §4.3 wants); a text no wider than the old is written. The witness edits it to "(Trial 2003)".
4. **Outside files: the file structure decides, not the fonts.** On the owner's 24 openable PDFs (phone run, counts only), page 1 of **9 has writable text**.
   Refused at file level: **8 by cross-reference streams (PDF 1.5+)** and 1 encrypted. Also 4 turned pages (`/Rotate`), 1 with all its text inside a form XObject,
   and 1 scan. Each is locked with its reason. The biggest next lever for "edit any PDF" is cross-reference streams (8 of 24), then turned pages (4).
   Rotation was found in this run: the first owner run said "rotated-text" on every run of those 4 files (true in the writer's unturned frame, but misleading to a
   user who sees upright text). It now says "this page is turned (/Rotate 90)".
5. **A finger's tap closed its own editor.** After a touch the browser moves the focus, which blurred the new field at once (E7's first run: editor logged, field
   gone). The editor now opens on `touchend` with `preventDefault`. Measured after: scrollY 0 → 0, a 16 px field on screen.
6. **Undo is exact.** It puts back the earlier bytes, so after edit → undo the PDF is the original byte for byte, and the downloaded copy differs only in the history
   objects (1 changed, 2 added). Each undo or redo is an S9 entry ("you (undo)" / "you (redo)"; S9 fixes `meta`, so the mark is in the hashed actor), and the history verifies.
7. **One reader of page 1 per purpose.** The layer reads page 1 when a file opens. That read is kept apart from the grid's `S.read`, so the P0 page witness's
   "opening another file clears the previous sheet" holds unchanged. Download .xlsx uses the grid's sheet when it is open, else the page's own.

**Not done (stated):**
- The layer is on **page 1 only** (as §18.3 scoped).
- Cross-reference streams, turned pages and text inside form XObjects are locked, not edited.
- Drag-sum works with a mouse only; a finger scrolls.
- "Masks the old run's box on screen" is done by redrawing the page from the rewritten bytes (pixels outside the edited boxes unchanged, H3). There is no separate mask.
- Substitution judged on the page: sans regular → Helvetica only. The Times and Courier, bold and italic choices are coded, not witnessed. The same-family step
  is judged by the engine (W7), not on the page.
- Edits outside a table are recorded under the sheet `_door_text` (cell `A<run>`). The open-time binding check skips `_door_` sheets, so a file whose prose was
  changed outside the editor is not detected.
- The Modeller's W-PD2 witness was not run (it needs an outside oracle, VACUOUS without it). The `read()` equivalence on 7 PDFs stands in for it.
- Real Excel, Acrobat and Preview were not run. The new witness is not wired into CI.
- Privacy: the diff was checked against the 25 file names before the PR. One stem matched, and it is treated as the generic word that §17.3 found. It was not
  inspected further, because the list may be used only through the mobile witness.

## 19. The report engine in the live app: "a report printed by our ERP" (spec 2026-11-28, before code)
Owner, 2026-11-28: agreed to merge the NinjaExcel report PDF engine first (OPEN LIST 22) so the new film (FILM_KILLER_FRONT_DOOR "FILM v2") can show a report
printed by our ERP, edited on the one page and filed back. Owner, verbatim: *"Go with your suggestions."*
**Measured before the design:** the engine is NOT on bim-ootb main. bim-ootb `origin/feat/ninja-template-pill` (last `cdf7ec8c`, sw v845; main is at v1154) adds
`erp/ninja_template.js`, `ninja_template_xlsx.js`, `ninja_report.js`, pill changes, vendored `erp/vendor/pdfkit.standalone.js` (~53k lines, MIT) + `exceljs.min.js`
(MIT), two sample workbooks; bim-compiler `origin/ninja-xtab2` holds `build/erp/ninja_pdf.js` (134 lines, own sheet → PDF renderer, pdfkit injected) and
the lane file `prompts/NINJAEXCEL_TEMPLATE_ENGINE.md`, whose RESUME blocks list an open ⛔ ("re-home the pill port into `erp/overlay/ninja/`") and the unopened
PRs. Known defect: Thai SARA AM printed wrong (`จำนวน` → `จำานวน`, §7.5). The ERP's own toolbar **Print** (`idempiere.html` ~2070, `__report.printRecord`)
folds a receipt from the record; it is not AD_PrintFormat-driven and writes no PDF file itself — not in scope here.
**Design:** bring the engine to bim-ootb main by the NINJAEXCEL lane's OWN plan (its RESUME blocks, its ⛔ respected: if re-homing needs an owner ruling, stop
and say so); ONE copy of the engine (fold the two copies the lane names); pdfkit is the one PDF writer for NEW pages we draw (it embeds TTF fonts — the
same mechanism slice B of §18 will use for Thai, no second writer); the user reaches it from the NinjaExcel pill ("Run report" → "Download PDF") as the
manual describes. Fix SARA AM in the engine, not in the font.
**Claims (W-NINJA-PDF; verdict `§NINJAPDF-VERDICT ...`):** **N1** the trial-balance sample prints a PDF in the browser that OUR reader (`pdf/report_reader.js`)
reads back to the same cells and "adds up" (the round trip this film beat needs); **N2** the Thai labels extract with poppler `pdftotext -raw` equal to the source
strings (SARA AM right: `จำนวน`); **N3** that PDF opens on the one page (§18) and a number edit round-trips (H2/H3); **N4** the lane's existing witnesses
(W40/W41/W42, W44 Xtab2, W47 replay — as its file names them) stay green; **N5** cost logged (bytes added to the first visit of the ERP page; pdfkit loads only when
a PDF is asked for). Mutants: SARA AM fix removed → N2; a cell dropped from the PDF → N1.

### 19.1 RESULTS (2026-11-28; bim-compiler #1375 merge `614583fe`, bim-ootb #3501 merge `03f67130`, witness follow-up #3502 merge `8537a5be`)
**How it was done:** the NINJAEXCEL lane's own plan, step 1 ("re-home the pill port into `erp/overlay/ninja/`, open the bim-ootb PR, merge `ninja-xtab2`"). Its ⛔ needed
no owner ruling: the law's rules are written (ERP_DEPTH_FILM.md §EXTENSION-LAYER LAW), and "ask the #2009 session before touching `overlay/boot.js`" did not arise -
boot.js is not touched (other sessions have edited it since, #2431 #2592; editing it now would also change its `?v=` code in `idempiere.html` and break CU2).
- **bim-compiler #1375** (`ninja-xtab2` + 4 commits, master merged in: PROGRESS.md master's, the NinjaExcel manual the branch's wording): `build/erp` stays the one
  source of truth. `ninja_pdf.js` SARA AM fix; `ninja_report.js` = the pill-sync host (pre-flight, SELECT-only guard, SQL timing) + `opts.paths` + `opts.pdf=false`/`toPdf()`;
  `ninja_pill.js` back to master (the report flow is the overlay's now); W40/W41/W48/run_usecases/probe_uc1/run_all.sh follow the bim-ootb layout.
- **bim-ootb #3501** - NO core file changed (W-CORE-UNTOUCHED: "core files differing ... none"): `erp/overlay/ninja/` = 6 byte copies of `build/erp` + `report_pill.js`
  (wraps `NinjaPill.open`/`handleBuffer`: two sample report links, a workbook with Input+Process+Output+BACKUP goes to the report flow, any other to the core unchanged)
  + `samples/` (the lane's two templates, 7.8 + 7.5 KB, copied: its generator is Java/POI `MakeParityTB/Reg.java` + `Xls2Xlsx`, main had no equivalent);
  `erp/overlay/pills.js` +3 lines loads it; the old core `crud_overlay.js withTipDb` edit is replaced by the published `__crud.withTipQuery` (the raw connection is used
  inside it); `common/pdfwriter/` = PDFKit 0.15.2 standalone (MIT) + 6 OFL fonts, the one writer for new pages (§18 slice B can load the same; not `common/lib`, that is
  W-ONE-LIB-FOLDER's mirrored set: putting it there added 4 L3 MISSING lines); ExcelJS = the existing `viewer/lib/exceljs.min.js` (byte-identical, no second copy).
  The pill shows "Run report" -> preview + `.xlsx` + **Download PDF** (the PDF is drawn on that click), as the manual describes.
- **SARA AM, in the engine:** the font (Noto Sans Thai, OpenType ccmp) draws ำ as NIKHAHIT + SARA AA; the AA glyph is shared with every real า, and a ToUnicode entry
  belongs to a glyph, so readers got an extra า. A glyph remap cannot cure it (an empty entry reads as U+0002 in pdf.js and as a space in poppler - both measured).
  Cure: a cluster holding SARA AM (Thai U+0E33 / Lao U+0EB3) is DRAWN as its shaped outlines and WRITTEN as transparent text shaped without ccmp (the font's own
  single ำ glyph); fontkit's glyph cache is primed so a decomposed AA never poisons a real one (found: the first fix turned `เอกสาร` into `เอกส ร`). Drawing unchanged:
  600 dpi cross-correlation old vs new best offset 0 px. Before/after, `pdftotext -raw` of the sales-register PDF: **`จำานวนเอกสาร (ใบ) 1`** -> **`จำนวนเอกสาร (ใบ) 4`**
  (also `น้ำ ต่ำ`, `กำไร` exact, both PDFKit builds; Lao ຳ needed nothing - its font does not decompose).
```
§NINJAPDF-N1 PASS   read=144 sameAddressAndText=144 extra=0 verdict=ADDS_UP reason="4 totals agree with their rows"   (trial balance 2003, from the pill, real download)
§NINJAPDF-N2 PASS   trial-balance Thai cells 11/11, sales-register 9/9, poppler -raw and pdf.js; saraAmLine="จำนวนเอกสาร (ใบ) 4"
§NINJAPDF-N3 PASS   pdf/index.html (§18, #3500): C6 273.80 -> 274.80 typed, §EDSHEET-EDIT ok=true, reader C6="274.80" othersChanged=0 rightEdgeMoved=0.000pt,
                    poppler new=1 old 2->1, verdict=DOES_NOT_ADD_UP reason="C28: printed 0.00 != rows sum 1.00; F6: printed 273.80 != F = C + D - E gives 274.80"
§NINJAPDF-N4 PASS   run_all.sh gatesOk=54 (W40 B2_browser_run, W41 B2_pill_end_to_end 21 accounts debit=credit=40,392.44, W42 R_register_*, W44 X_xtab2 cells=12 diffs=0,
                    W47 R_replay_MOES_sofp 49/49 152/152 + cashflow, W48 W_pill_preflight 8/8, every negative control FAIL as it must)
§NINJAPDF-N5 PASS   first visit: one new request, report_pill.js; bytesAdded=12,152 (11,609 + pills.js 543); Run report fetches ExcelJS + engine 1,025,580 B and NOT the
                    writer; the first Download PDF fetches PDFKit + ninja_pdf.js + 6 fonts 3,667,677 B (fonts 964,452); a second report fetches nothing again
§NINJAPDF-N6 PASS   erp/overlay/ninja engine files == bim-compiler origin/master:build/erp (6 of 6)
§NINJAPDF-MUTANTS killed=2/2   M1 SARA AM fix removed -> N2 FAIL (register 8 of 9); M2 a cell dropped -> N1 FAIL (143 of 144)
§NINJAPDF-VERDICT PASS N1=PASS N2=PASS N3=PASS N4=PASS N5=PASS N6=PASS judged=23 failed=0
LIVE (https://red1oon.github.io/bim-ootb/, after the Pages deploy of 03f67130): §NINJAPDF-VERDICT PASS ... judged=23 failed=0 (N1 144 of 144 ADDS_UP)
```
**Regression (logs read):** W-FILE-IT PASS 53/0 · W-DOOR-ERP PASS 48/0 · W-HISTORY-PAGE PASS 91/0 · W-KILLER-USE PASS 44/0 · W-SHEET-DOOR PASS 33/0 · W-SHEET-ADDIN PASS
63/0 · gen_manifest --check verdict=PASS · bump.js --changed: nothing to bump (no changed file is loaded with `?v=`) · eslint clean on the touched files.
**Findings:**
1. **W41 had been red since bim-ootb #2083** (the Excel Report pill became a plugin bundle): its server sent `.mjs` as octet-stream, the bundle never loaded, `#pill-ninja`
   never appeared. Fixed in W41 (serve `.mjs` as JavaScript, wait for the pill).
2. **`U_usecases` is BAD on pristine bim-ootb main too** (`scripts/erp_usecases` UC-1 POS sale: `[data-doc-action="CO"]` never appears; probe run on a `git archive` of
   origin/main, no NinjaExcel code involved). The DEPTH-lane gestures it borrows have drifted. Not N4's list; named, not fixed here.
3. **W-CORE-UNTOUCHED CU4 fails on main itself since #3373:** `erp/modules.json` names `erp/overlay/boot.js` (the manifest owns the seam's `?v=` code). The law's owner
   decides whether the manifest counts as a reference; CU1-CU3 pass for this work.
4. The witness's first LIVE run FAILED N1-N3 for its own reason (a slower sample fetch let it press the previous Run button; Chrome's same-name download overwrote the
   first PDF) - fixed in #3502, live then 6/6. A green local run had not exercised that timing.
**Not done:** the overlay's report files are not precached (offline report run not claimed - adding them to `PRECACHE_ASSETS` would edit core `sw.js` beyond
CACHE_VERSION, CU3); the slow-statement guard is still not called by the pill host; `ninja_excel.js` (old scalar binder) and the template engine are still two engines
(AD-LAYER LAW 5, lane item 4); the manual's "designer section" draft is not merged into the live manual; the film beat itself is not recorded.
**The `ninja-xtab2` branch** is fully contained in master (#1375 squashed it with the 4 commits above); it holds nothing master lacks and can be deleted.

## 20. Review of the 2026-11-28 code: what it found, the fixes (spec 2026-11-28, before code)
The ▶ FIRST task of the resume block. The code was read cold (not the results prose); each finding below was reproduced before it was believed
(`§REVIEW-R1..R4`, a throw-away script over hand-built PDFs; numbers quoted are from its log). Scope of this section's fixes: bim-ootb `pdf/`.
Findings of the two parallel reads (§19 report engine; #3493 / #3494 / #3498 pages and witnesses) are in §20.6-20.7.

### 20.1 Findings in the one-page editor (`pdf/pdf_write.js`, `pdf/edit_layer.js`, `pdf/index.html`, `pdf/pdf_open.js`)
| # | Finding (file:line at bim-ootb `a3faf543`) | Reproduced | Kind |
|---|---|---|---|
| R1 | **Invisible text is offered and "edited".** The interpreter (`pdf_write.js:256-321`) never reads the `Tr` operator, so the hidden text layer of a scan (render mode 3) is a writable run. The edit succeeds and the page looks exactly as before: the picture on top is untouched. | `lock=null rewriteOk=true` | correctness |
| R2 | **A glyph the subset does not hold is written at width 0.** A one-byte font read through WinAnsiEncoding (`pdf_write.js:235`) is given EVERY WinAnsi character as "carried", whatever `/Widths` says. `/Widths [278 0 556 556 556 556 0 0]` from code 46: typing a `7` (beyond LastChar) or a `4` (width 0, how a subsetter marks an unused code) is accepted with no substitution, the number comes out 6.68 pt narrower (36.70 -> 30.02). | `ok=true fontSub=null` twice | correctness |
| R3 | **Offered, then refused.** `listRuns` (`pdf_write.js:559-568`) and `rewriteNumbers` (`:418-429`) each build "this page's runs" on their own; only the writer knows `shared-content` (two pages, one content stream) and the page's rotation is checked a third time in `index.html:311`. The layer offers a run the writer refuses. | `offeredLock=null refused=shared-content` | one owner (§18.5 H1) |
| R4 | **Every edit, undo and redo re-reads the text of EVERY page.** `swapTo` (`index.html:298`) reopens without `textLater`. 600 pages: 1,288 ms per edit against 64 ms for the sizes and 20 ms for the rewrite itself. | measured | perf budget |
| R5 | **Undo keeps one whole copy of the file per edit**, without limit (`index.html:306`, `before` / `after`). 2.5 MB each on the 600-page file; a 50 MB PDF and ten edits is 550 MB, above a phone tab. | by reading (N+1 buffers for N edits) | perf budget |
| R6 | "Is this run in that box" is written three times: `pdf_write.js:361` (plan), `:479` (applyToItems), `edit_layer.js:20` with its own copy of the 0.5 pt tolerance and the comment "the writer's own rule". | by reading | one owner |
| R7 | A mouse drag that ends outside the page leaves the sum-box on the page and the next click is taken as the end of that drag (`edit_layer.js:96-106`: no `pointercancel` / leave). | by reading | correctness, small |
Reviewed, no change needed: the lexer and object reader; the full rewrite (`build`) and its cross-reference table; the kerning arithmetic of `plan` (lead / tail keep
the pen); font substitution choice and the red box staying on screen; `embedFile`; `formatLike` / `alignOf`; the open flow's `S.opens` guards in the edit path.
`witness_edit_sheet.js` and `witness_pdf_write.js` can fail (7/7 and their own mutants; W13 sweeps every number cell of the corpus, not a picked one).
Their blind spot is the corpus: no scan, no one-byte subset font, no shared content stream, one page - which is why R1-R4 passed green.

### 20.2 The fixes (each in the generic place, none per file or per PDF)
- **R1** `interpret` keeps the text render mode (`Tr`, part of the graphics state, so `q`/`Q` restore it); `lockOf` locks mode 3 and 7 by name:
  `invisible-text` - "this text is not drawn (the hidden text of a scanned page): changing it would not change what the page shows".
- **R2** a one-byte font carries a character only if its code has a `/Widths` entry above 0. Anything else is "missing" and takes the path already there:
  another face of the family, else the closest standard font with the red box (owner ruling 2026-11-28), else a named refusal.
- **R3** ONE function turns a page into `{ lock, runs, fonts, streams }` and both `listRuns` and `rewriteNumbers` call it. A page-level refusal (turned page,
  shared content) reaches the layer as `runs.pageLock`; `index.html` drops its own rotation check. `runs.rotate` stays (the phone witness counts it).
- **R4** `PdfOpen.reopen(pdfjsLib, bytes, prev, page)`: sizes for all pages, the text of `page` only, every other page's text and runs carried over from `prev`
  (an edit touches one page). Falls back to a full read when the page count differs. `swapTo` uses it; a `§PDFED-REOPEN pagesRead= of= ms=` line states the cost.
- **R5** the undo stack holds at most `UNDO_BYTES` of earlier copies (128 MB: a fifth of the ~0.6 GB a phone tab has, CLAUDE.md PERF BUDGET; a bound chosen here,
  not measured). Beyond it the OLDEST steps lose their bytes, never their record (the font list of the export stays whole); undo then stops there and says so.
  `§EDSHEET-UNDO-MEM steps= heldMB= dropped=` after every push.
- **R6** `PdfWrite.inBox(cx, y, box)` is the one rule; `plan`, `applyToItems` and the layer call it. `edit_layer.js` loses its copy and its tolerance.
- **R7** a drag is ended by `pointercancel` and by the pointer leaving the layer: the box is removed, nothing is summed.
Deletion budget: stated with the results (lines + / −).

### 20.3 Witness (the corpus gap is closed in the witness, with PDFs made in it - no new binary in git)
W-PDF-WRITE gains case **W14 REVIEW** over four PDFs built in the witness itself (poppler must open each: an invalid fixture judges nothing):
- `invisible` a mode-3 run: `listRuns` locks it `invisible-text`; `rewriteText` refuses by the same name; bytes unchanged. A visible run on the same page stays writable.
- `subset` the `/Widths` font above: `7` and `4` are written in a standard font, `fontSub` stated, and the new text is as wide as that font says (not narrower
  by a glyph); `5` (carried) is written in the font itself with no substitution.
- `shared` two pages on one content stream: `listRuns(…).pageLock.reason === 'shared-content'` and the writer refuses by the same name (offered == writable).
- `reopen` 40 pages, one edit on page 7: `reopen` reads 1 page; its text and runs for ALL 40 pages equal a full fresh open of the new bytes; the edited
  page shows the new text. (The equality is the point: a carried page that was in fact changed would fail it.)
Mutants (each must turn W14 FAIL): `MUT-TR` (the lock for mode 3 dropped), `MUT-WIDTHS` (the width rule dropped), `MUT-PAGELOCK` (listRuns ignores the page lock),
`MUT-CARRY` (reopen carries the edited page too). W-EDIT-SHEET (browser) gains H8: with the budget set to one file's size, three edits leave one step with
bytes, `§EDSHEET-UNDO-MEM dropped=2`, one undo works byte-identically and the next says it cannot; and R7: a drag released outside the page leaves no box.
Every existing case of W-PDF-WRITE, W-EDIT-SHEET, W-PDF-HISTORY, W-PDFED-P0 and the page witnesses stays green.

### 20.4 Found by the new witness itself (added to the fix list before it could pass)
- **R8** a mouse drag that leaves the page starts a browser TEXT SELECTION; the next drag on the page is then a native drag-and-drop (`pointercancel`), so the
  sum-box never comes. Measured in the headless page (`pointerdown` then `pointercancel`, no `§EDSHEET-SELECT`). Fix: the layer is `user-select: none`
  (the editor's input keeps `text`). H8 `drag-left-the-page` asserts the drag AFTER the escaped one sums 4 cells.

### 20.5 The pages around the editor (#3493 / #3494 / #3498): findings of the second read, each reproduced on the local page
| # | Finding (`pdf/index.html` at `a3faf543`) | Reproduced |
|---|---|---|
| D1 | **Two opens that overlap leave one file's bytes with the other file's document.** `o = S.opens` is taken after `await PdfOpen.open` (`:136`), so neither call backs off; the loser's document is never destroyed. A drop during a slow open, or a double tap on the sample. An edit from there writes one file's boxes into the other's bytes. | `S.name` = the 1-page file, `S.info` = the 12-page one |
| D2 | **No resize / rotation handling.** `layout()` runs once per open: widths are fixed px and the observer root is chosen once. Phone landscape -> portrait: 12 of 12 canvases alive, page 580 px in 390. The §17 "every page drawn" defect back through a rotate. | canvases 1 -> 12 |
| D3 | **A prose edit still makes Sheet history list changes nobody made.** An edit outside a table skips `startPage`, so the history's only sheet is `_door_text`, which the .xlsx does not carry: "37 cells have changed since the last stamp". #3494's fix, defeated by #3500. `witness_killer_usability.js` J2 edits number cells only and cannot see it. | pending = 37 |
| D4 | A failed open after a good one keeps `body.open`: the sample button stays hidden, Undo stays visible, under a message that says to open a PDF. | `bodyOpen=true` |
Fixes: **D1** the open's own number is taken right after `closeDoc()` and checked after EVERY await of `openBytes`; a document that lost is destroyed. **D2** one
debounced `resize` listener: when the panel's width or "which element scrolls" changed, the observer is dropped, `layout()` runs again, the page that was on
screen is brought back and the edit layer re-mounted. **D3** ONE rule at the export: the workbook and its history hold the SAME sheets. (1) A history that never saw this page's sheet gets it at Download
.xlsx, as first read. (2) Every other sheet the history holds - another page read as a sheet, the texts changed outside a table (`_door_text`) - goes into
the workbook as the history holds it. These sheets are VISIBLE: the Sheet history page compares the visible sheets only (`history.js:34`), a hidden one would
again read as cleared. (A hidden `_door_text` needs the reader to read history-named hidden sheets, in `erp/`, three hosts: not done here.)
**D4** `closeDoc()` removes `body.open`.
Witness: W-EDIT-SHEET **H9** - (a) the 12-page report and the trial balance opened without waiting: bytes, document and page count are all the LAST file's;
(b) after a good file, a non-PDF: `body.open` is gone; (c) the 12-page report at 844 px wide then 390: canvases alive <= 6 and every page <= the window's width;
(d) a prose edit beside a table, Download .xlsx, read by `SheetHistory`: 0 pending changes. Mutants: `MUT-OPENRACE` (the check after the open dropped),
`MUT-NORESIZE` (the listener does nothing), `MUT-ONESHEET` (the workbook carries its own page only). Plausible, not reproduced, left as notes: a page that leaves during `getPage` keeps its canvas until it returns;
a text read that fails on the open file leaves "Reading ..." with no words; `go()` on a phone lands under the sticky header; the history sample restores
the visitor's name without try/finally. Owned three or four times, not merged here (P7-sized, listed in the resume block): the link row markup + CSS (three
pages), the download-a-blob helper (four), the 760 px breakpoint (CSS and `phone()`); `witness_pdf_mobile.js` rests M2 / U6 / U7 on the one multi-page corpus file.

### 20.6 The report engine in the live app (§19, #3501 / #3502): findings of the third read
Engine files are bim-compiler `build/erp` first, copied out (N6 byte-identity). Reproduced in node (pdfkit + poppler):
| # | Finding | Reproduced |
|---|---|---|
| C1 | **A number wider than its column prints as a different, smaller number**: right-aligned then clipped (`ninja_pdf.js:157-159`), only the tail digits show. Poppler still extracts the whole number, so N1 / N2 cannot see it. | 1234567.89 in a 5-char column: text starts 34 pt left of its clip |
| C2 | **The font is parsed again on every `doc.font(bytes)`** (`ninja_pdf.js:145-149,162`), ~3.3 times per cell. | 1,800 cells: 8,583 ms against 118 ms with each font registered once |
| C3 | **No page break**: one page as tall as the sheet (`:90-91`). PDF's limit is 14,400 pt, about 1,100 default rows. | 5,000 rows: one page of 63,894 pt |
| C4 | **Text in a script with no font here is dropped without a word** (`runsOf :31` sends everything not Thai / Lao to Liberation Sans). | Chinese, Arabic, the rupee sign: absent from the PDF, no log line |
| C5 | N2 judges SARA AM on ONE word; the tone-mark branch (`:45`), AM at a run's start and Lao are never judged (the code is right: 10 of 11 variants exact through poppler). | a mutant deleting `:45` would survive |
| C6 | Dead: `hasLao` (`ninja_pdf.js:27`), `_fonts` (`ninja_report.js:10,44,48`), N3's `git log | grep` gate (INCONCLUSIVE on a shallow clone). | by reading |
| P-R1 | A second "Download PDF" click while the first runs gives two downloads (`report_pill.js:76-83`); a PDF failure wipes the finished report (`:82` -> `fail()` sets `innerHTML`). | by reading |
| P-R3 | The printed-text rule (`numFmt || z || 'General'` through SSF) is written three times, the third in the witness: N1 compares the PDF with a copy of the rule. | by reading |
| P-R4 | The verdict word is PASS while a claim is INCONCLUSIVE (the recorded LIVE run: N4 not judged, "PASS"); N3 skips four checks when its bytes are null. | by reading |
Fixes (one bounded builder task, spec = this table): **C2** each font registered once per document, used by name. **C1** a number that does not fit prints as
`#` fill, as Excel does, counted in `§NINJA_PDF overflowNumbers=`. **C3** pages: the sheet is cut at ROW boundaries so no page is taller than 14,400 pt (the
header row is not repeated: no evidence for it in the template). **C4** code points no loaded font holds are counted, returned as `missingGlyphs`, logged in
`§NINJA_REPORT_PDF`, and said in one line on the pill. **C6** deleted. **P-R1** one in-flight promise per result; the error goes in its own node. **P-R3** one
exported `cellText(c, styles, fmt)`, used by the renderer, the pill and the witness. **P-R4** the verdict word is `PASS` only when every claim is judged, else
`PASS-PARTIAL notJudged=...`. **C5** witness N2b (node only): the word list through the renderer and poppler; mutant M3 on the tone-mark loop. Each of C1-C4
gets a node case that fails before and passes after; `renderMs` and `heapMB` join `§NINJA_REPORT_PDF`.
**⛔ Not fixed, needs one fact:** the report takes the LOWEST `ad_client_id > 0` (`ninja_report.js:76-78`) and the pill passes no client; `ad_seed.db` holds six
clients. Whether the live page's database can hold more than one tenant at once decides if this is a defect (other overlays take the client from the session).

### 20.7 RESULTS (2026-11-28) - bim-ootb #3509 (`fix/killer-review-20`), the editor and the pages (§20.1-20.5)
All of R1-R8 and D1-D4 fixed as specified, with two changes of plan found while building, both stated in §20.4 / §20.5 before the code:
R8 (the text selection) was found by the new drag check itself; D3 became ONE rule at the export, and its sheets are visible.
| Witness (logs read, local tree) | Verdict |
|---|---|
| W-PDF-WRITE (node) | `§PDFWR-VERDICT PASS judged=77 failed=0`, `§PDFWR-MUTANTS killed=10/10` (W14: 10 checks; M7-M10 new) |
| W-EDIT-SHEET (browser) | `§EDSHEET-VERDICT PASS judged=55 failed=0`, mutants 12/12 (H8: 5 checks, H9: 4; five new mutants) |
| W-PDFED-P0 12 · W-SHEET-READER 37 · W-PDF-HISTORY 56 · PDFPG 19 · PDFWP 22 · PDFHP 19 · phone PDFM 36 · usability USE 44 | all PASS, 0 failed |
Evidence lines: `§REVIEW-R1 lock=null rewriteOk=true` -> `lock=invisible-text rewriteOk=false`; `§REVIEW-R2 ... fontSub=null widthAfter=30.02` ->
`fontSub Arial -> Helvetica, widthAfter=36.70`; W14 `reopen pages=40 pagesRead=1 pagesDifferentFromFreshOpen=[]`; `§EDSHEET-UNDO-MEM steps=3 withBytes=1
heldMB=0.07 budgetMB=0.07 dropped=1`; `§PDFED-RELAYOUT width=580->366 phone=true page=1 pages=12` (3 canvases alive, widest page 366 of 390 px);
`§PDFXLSX-SHEETS page="Report" alsoFromHistory=["_door_text:1"]` then on the history page `§SHIST-PAGE-BIND state=intact entries=2 cells=37 pending=0`
(was 37 pending); with the `open-race` mutant the overlap check reads `name=small1.pdf pages=12` - the defect itself.
A lesson for the witness: the first overlap check (two opens in one tick) could NOT fail on the missing guard after the read - the mutant survived (11/12).
The check now also asks for the second file 4 ms into the first one's read; then the mutant dies. A guard needs a check timed to the await it protects.
Lines: `pdf_write.js` +41 −24, `index.html` +58 −15, `pdf_open.js` +17 −2, `edit_layer.js` +5 −3; witnesses +148 −9. Deleted: the second "page -> runs"
(listRuns' own copy), the page's own rotation check, two copies of the in-box rule and one of its tolerance.
**Not done / stated limits:** the undo budget (128 MB) is a bound chosen, not measured on a phone; a `_door_text` tab is visible in the .xlsx (hiding it
needs the Sheet-history reader, `erp/`, three hosts); the "plausible" items of §20.5 are not reproduced and not fixed; the copies named at the end of §20.5
(link row, download helper, breakpoint) are not merged; the editor still covers page 1 only.
**LIVE (2026-11-28, after #3509 `a16077a4` reached GitHub Pages):** `EDSHEET_URL=https://red1oon.github.io/bim-ootb/pdf/` ->
`§EDSHEET-H8 PASS judged=5`, `§EDSHEET-H9 PASS judged=4 ... opens=small1.pdf/1p · turned alive=3 widest=366/390 · prose 0 pending`, `§EDSHEET-VERDICT PASS judged=55 failed=0`.

### 20.8 RESULTS (2026-11-28) - the report engine (§20.6): bim-compiler #1386 `c9ae739e`, bim-ootb #3510 `bd635644`
Built by a Sonnet builder from §20.6; its witness re-run by the coordinator before the merge (log read), then on the LIVE site.
| Run | Verdict |
|---|---|
| local, mutants, with the lane's `run_all.sh` log | `§NINJAPDF-VERDICT PASS N1..N7, N2b, C1..C4, P3 = PASS judged=50 failed=0`, `§NINJAPDF-MUTANTS killed=7/7` (M3-M7 new) |
| the new cases against the OLD engine | `C1=FAIL C2=FAIL C3=FAIL C4=FAIL P3=FAIL judged=18 failed=12` (N2b passes: that code was right) |
| LIVE `NINJAPDF_LIVE=https://red1oon.github.io/bim-ootb/` | `§NINJAPDF-VERDICT PASS-PARTIAL notJudged=N4 ... judged=48 failed=0` (N4 is local only, and now SAYS so) |
Facts: C1 `cellA1 word="####" x=38.00..60.25 cellBounds=36.00..63.00 overflowNumbers=1` (before: `1,234,567.89` from x=1.86, clipped); C2 `cells=1800
fontParses=3 ms=128` (before 6,001 parses, 7,300 ms); C3 `rows=2500 pdfinfoPages=3 tallest=14398.5pt rowsOnPage1=1118`, a merge over a cut moves whole to
the next page; C4 `{"count":7,"distinct":6,"cells":2}`, on the pill "2 characters in 1 cell (中文) have no font in this PDF and are left blank."; N7 three
clicks = 1 PDF run, a failed PDF keeps the finished report; `§NINJA_REPORT_PDF ... renderMs=77 heapMB=64.7 overflowNumbers=0 missingGlyphs=0` on the live page.
Lines: `ninja_pdf.js` +63 −16, `ninja_report.js` +11 −8, `report_pill.js` +13 −13, witness +192 −19. Deleted: `hasLao`, `_fonts`, N3's `git log | grep` gate,
two copies of the printed-text rule.
**Where §20.6 was wrong, found by the builder:** poppler cannot see the tone-mark mutant (the hidden text is the same, the DRAWING differs): N2b judges the
glyph clusters too, and only that kills M3. **Changes of behaviour to know:** `cellText` lives in `ninja_pdf.js`, so that file (16 KB) now loads at Run report,
not at Download PDF (PDFKit and the fonts still load only at Download PDF; N5 reworded); a NUMBER cell never wraps now; `#` fill is for numbers only.
**Not done:** the ⛔ tenant question; no header row repeated on later pages; a merge taller than a page is still split; N7 has no "fails before" run;
N4 still trusts any `run_all.sh` log it is handed (needs `OOTB_WT` set, or W40 / W41 read as missing).

## 21. A number cell on the page takes a number only (owner 2026-11-28: "Yes"; spec before code)
Found while the guide was checked against the page: the GRID refuses a non-number typed into a number cell ("is not a number"), the PAGE wrote it as text
(`index.html` `layerEdit`: `else if (f.reason !== 'not-a-number') return refuse(...)`). The common case is a slip (`12O.50` with a letter O): the column's total
then stops adding up or is no longer judged. **Rule: one answer for both ways of working - a cell the reader holds as a number takes a number; anything else is
refused in words, the bytes unchanged.** A cell that is text stays freely editable; a dash for zero is still written where the column prints dashes (`formatLike`).
Witness: W-EDIT-SHEET H4 gains `number-cell-takes-number`: `12O.50` typed into D10 on the page -> `§EDSHEET-EDIT ... ok=false reason=not-a-number`, the status says
`D10 was not changed: "12O.50" is not a number.`, bytes identical. Mutant `text-into-number` (the old exemption back) must turn H4 FAIL.
**RESULT (2026-11-28):** bim-ootb #3516. `§EDSHEET-CHECK case=H4 key=number-cell-takes-number OK`, `§EDSHEET-VERDICT PASS judged=56 failed=0`; with the mutant
`text-into-number` the page writes `new="12O.50"` and H4 is FAIL. Also the same day: #3515 plain words (no "slice B" / "in this cut" / "phase P7" in any message
the page shows; W-PDF-WRITE W14 `plain-words`, 15 found before, 0 after, 78 judged) and the guide rewritten for the one-page editor and the ERP print
(bim-compiler #1390, live): FILM v2's third prerequisite is met. Guide corrected after the film builder's check: the sample's total is `SUM(D6:D26)`.

## 22. Files with a cross-reference STREAM become writable (PDF 1.5+) - spec 2026-11-28, before code (owner: "yes")
**Why first:** of the owner's 24 openable PDFs 9 are writable on page 1 and 8 of the other 15 fail for this one reason (§18.4). It is the largest single unlock;
a designer feature (move a picture, shift a page, move a column - §24) is no use on a file the page cannot write back.
**Today:** `pdf_write.js` `PdfFile.load` throws `xref-stream` when `startxref` points at an object, and when a classic trailer has `/XRefStm` (hybrid).
**ISO 32000-2:** §7.5.8 cross-reference streams (`/Type /XRef`, `/W [a b c]`, `/Index`, `/Prev`; entry type 0 free, 1 = offset + generation, 2 = object stream
number + index in it), §7.5.7 object streams (`/Type /ObjStm`, `/N`, `/First`; no stream object and no generation other than 0 inside one), §7.5.8.4 hybrid
files, §7.4.4.4 predictors (PNG predictors 10-15 are the usual filter of an xref stream: `/DecodeParms << /Predictor 12 /Columns n >>`).
### 22.1 Read
- `load` becomes async (one more await for its callers): it follows `startxref` through classic tables AND xref streams (any mix, `/Prev`, `/XRefStm`), newest
  entry wins as today. Flate with PNG predictors 10-15 (and none) is decoded for xref and object streams; any other predictor is a named refusal.
- Every object stream that a live type-2 entry names is decoded once at load; `obj(n)` stays synchronous and answers from it. An object inside an object stream
  is parsed from the decoded bytes; its raw bytes are kept (22.2).
- Still refused, by name: encrypted files; an object stream that extends another (`/Extends`, rare) if it cannot be followed.
### 22.2 Write: the file keeps its own structure (decided here)
**Every object that need not change keeps its bytes, object streams included.** The output is: the original bytes of every live type-1 object, in place order
(as today); the object streams UNTOUCHED; each replaced or new object as an ordinary object (`n g obj ... endobj`), also when its old copy lives inside an
object stream (that copy is then dead data inside the untouched stream - never page content, which cannot be in an object stream); then ONE new cross-reference:
a classic table when the file has no type-2 entry left to describe, else ONE xref stream (`/W [1 4 2]`, no predictor, Flate) holding types 0, 1 and 2, with the
trailer keys (`/Root /Info /ID /Size`, never `/Prev`, `/XRefStm`). Not done: unpacking object streams into ordinary objects (the file would grow and every packed
object would lose its place); writing new object streams.
`lockOf`, `pageOf`, `plan`, the font and content code do not change: they sit above `PdfFile`.
### 22.3 Witness - W-PDF-WRITE case W15 (node), fixtures MADE IN THE WITNESS by code that is not the engine
No tool here writes such files (no qpdf, mutool, pikepdf): the witness holds its own small converter (its own xref / object reading, node zlib): a corpus PDF ->
the same objects with the non-stream ones packed in object streams and an xref stream with Predictor 12. If this machine's ghostscript writes xref streams at
`-dCompatibilityLevel=1.7`, that file is a second, independent fixture (else that is stated, not skipped silently).
- `fixture-valid` poppler (`pdfinfo`, `pdftotext`), pdf.js and ghostscript open each converted file and read the same text as the original. An invalid fixture judges nothing.
- `reads` `listRuns` on the converted file equals `listRuns` on the original (same runs, boxes, locks) for every corpus file.
- `sweep` the W13 sweep on the converted corpus: every number cell round-trips in both readers or is refused by name with the bytes unchanged, 0 wrong, and
  the SAME count of round-trips as on the classic corpus (the unlock must not be a weaker engine).
- `structure` after an edit: every object stream byte-identical; every untouched type-1 object byte-identical; exactly one cross-reference, a stream; poppler,
  pdf.js and ghostscript open the result without a message; `/Length` and every offset exact (the witness's own reader).
- `hybrid` a classic table with `/XRefStm`: read and written.
- `history` `embedFile` on a converted file: the history is inside, read back by pdf.js, replaced in place on a second save.
- `refused` a predictor this cut does not know, an encrypted xref-stream file: named, bytes unchanged.
Mutants (each turns W15 FAIL): the predictor not undone; type-2 entries read as type 1; an object stream rewritten; the new xref stream's offsets not updated.
W-EDIT-SHEET gains one browser check: a converted trial balance opens with `§EDSHEET-LAYER ... file=writable`, an edit applies, undo is byte-identical.
Cost: `§PDF_WRITE` gains `xref=table|stream objStreams=n decodedKB=` (PERF BUDGET: decoded object streams are held once, released with the file).
**The measure that matters, taken by the coordinator after the merge:** writable PDFs among the owner's 24 (by number only, §17 privacy), against 9 today.

## 23. Owner direction 2026-11-28: how a PDF feeds the ERP, and what the page may become (ideas recorded, NOT specced, nothing built)
Verbatim: *"That if it is fast, is novel enough. Been light, easy, air-gap ops."* · *"Editable where text is."* · *"Offline File it can be so - when we provide user
option to install it somehow."* · *"Can we drag any images in it around? Readjust margins, column borders etc. I reckon if it gets heavy then some sort of lazy
load or an 'advanced' button for designer overlay can come on and shed of when off. Playing with ideas."* · on the ERP: *"it can only do so as an unposted source
doc ie as Create or Update them. It follows same rules as if user is doing so in Kernel ERP proper. It can appear in the unprocessed items under the Activity
panel of the opening screen. And even as a Request on Calendar so user login in formally is made aware and can be tracked to avoid confusion. This way, is a
convenient way user begins with a given PDF from customer/supplier and semi-OCR in a way without more steps. Such convenience killers is what attracts me."*
What follows from it (the coordinator's reading, to be confirmed one detail at a time before any spec):
- **Selling point = measured speed, lightness, ease, network off** - not novelty. The film carries it as numbers (§P of FILM_KILLER_FRONT_DOOR).
- **The page's rule:** an edit changes a number already in the file (a text, a place, a size), never re-lays the page. Inside the rule: move / resize a picture;
  shift a page's content or its box; move a table column with its lines. Outside it: re-wrapping text to a margin or a column width. A "Design" button loads
  that overlay on demand and drops it when off. Order after §22: picture, page, column.
- **Into the ERP = an UNPOSTED source document, created or updated by the same generic rules as a user in the window** (AD-layer law: no door-only logic), seen
  under Activity (unprocessed items) and as a Request (R_Request is core) on the calendar. **This differs from File it today, which COMPLETES the invoice through
  Import Invoice** - the one question to settle first (below). "Semi-OCR" = P1 "Mark my invoice": mark the fields once per supplier layout, the next PDF from
  that supplier fills itself.
- **Install for offline File it** = P4 (a service worker + install prompt over the books engine).

## 24. File it stops at an UNPOSTED document; the ERP tells its user (owner 2026-11-28: "Yes agree"; spec before code)
**Rule (owner, §23):** what comes through the door is an unposted source document, created or updated by the same rules as a user in the ERP window; a
logged-in user is made aware of it and can track it. A document that arrives from a file gets a human look before it reaches the ledger.
**Today:** `erp/sheet_door.js:170` runs Import Invoice (AD_Process 207) with `DocAction: tpl.docAction || 'CO'` - the door's OWN override: the invoice is
completed and posted in one press. iDempiere's own default for that parameter is `PR` (Prepare; `ImportInvoice.js:40,62`, AD_Process_Para default): the twin
of what a user gets when running Import Invoice from the menu.
### 24.1 Part A - the door stops overriding (small)
The door passes NO DocAction of its own: the process takes its dictionary default (PR): the invoice is prepared (In Progress), not completed, not posted.
A template may no longer ask for `CO` (a `docAction` in `_door_tags` other than empty / `PR` is refused in words: "this page files a document for review; complete
it in the ERP"). The page's words change from "Filed ... (Completed)" to the document's real status, and "Open in the ERP" lands on the invoice where the user
presses Complete. The signed ledger line in the workbook, replay and "never filed twice" are unchanged in kind (they record what was done: a prepared invoice).
Completing in the ERP afterwards is the ERP's own action, by its own rules - not the door's.
### 24.2 Part B - the user is made aware (needs a READ of the ERP first; no design is fixed here)
To be answered from the code and from real iDempiere (the oracle: `~/idempiere-dev-setup/idempiere/`, the `idempiere` postgres DB) BEFORE any build:
(1) what legacy shows under the home screen's Activities for an In-Progress invoice (PA_DocumentStatus "unprocessed documents"?), and whether our ERP's home
shows the same from the same dictionary rows - if it already does, Part B(1) is a witness, not code; (2) how a Request tied to a record is created by a user
(R_Request with AD_Table_ID / Record_ID, RequestType, SalesRep, DateNextAction) and how it reaches the Calendar; whether one generic kernel call can create it
exactly as the window would (AD-layer law: no door-only logic, no `if table===`). The door then asks for that Request through the generic path; nothing is
invented. Each answer cites file:line (legacy and ours).
### 24.3 Witness
W-FILE-IT / W-SHEET-DOOR / W-DOOR-ERP re-stated: after File it the invoice's DocStatus is the one legacy gives for PR, `posted` is not set, no Fact_Acct row
exists for it; Open in the ERP shows it; pressing Complete there (the window's own button) completes and posts it, the same entries as before this change;
a `CO` template is refused in words; replay and file-twice are unchanged. Part B: the home screen's unprocessed count rises by one after File it and falls
after Complete; the Request exists, points at the invoice, and is on the calendar - each read from the page a user sees, not from a table alone. Mutant: the
door passes `CO` again -> FAIL. The parallel run (`scripts/bridge/run_all.sh`) stays green: this REMOVES a divergence (the door's own DocAction), it adds none.

## 25. Owner direction 2026-11-28 (later): the file knows its ERP state - 'ERP drafted', 'ERP posted' (idea recorded, NOT specced, nothing built)
Verbatim: *"We can even pass the history to Request-Update/History model and mark as 'ERP drafted' on the PDF/Excel side, so that users do not overwrite event
consequence other than formatting. THus we have to segregate and isolate 'event' info to be locked when in ERP. And unlock will synch back a draft. A processed
document cannot be edited and marked as 'posted to ERP'"* · then, on the name: *"or 'ERP posted' to be consistent"* -> the two marks are **ERP drafted** and **ERP posted**.
The coordinator's reading (put to the owner, not yet confirmed):
| State on the file | Event fields (partner, date, lines, amounts) | Formatting | Ends by |
|---|---|---|---|
| free | editable | editable | File it -> ERP drafted |
| **ERP drafted** | locked | editable | Unlock -> the edits go back as an UPDATE of the same draft |
| **ERP posted** | locked for good | editable | never |
Already there: the event / formatting split is the template (`_door_tags` names the event cells); the mark can ride on the signed ledger line; a processed
document refuses changes by the ERP's own rules; the Request has its own update log (one summary entry per sync, not one per cell). Limits to state plainly:
a file is a copy - "locked" means locked in our pages, a change made elsewhere is DETECTED (the history's binding check), not prevented; an offline file learns
"ERP posted" only when it next meets the ERP. Proposed first rule: the ERP is the authority when file and ERP disagree.
**✅ Answered by the owner (2026-11-28, verbatim): *"it can be unlocked if its link to ERP is marked inactive or void as rules permit"*.** So the unlock is
governed from the ERP side, by the ERP's own rules: when the linked document is voided or made inactive (where its status and the rules allow it), the file's
event fields are free again and it can be filed anew. Nobody unlocks from the file alone. This replaces the coordinator's recommendation ("anyone holding the
file") and narrows the table above: from **ERP drafted** the way out is the ERP voiding / inactivating the link, not an Unlock button on the page; whether an
edit of a still-linked draft may go back as an UPDATE (the owner's earlier "unlock will synch back a draft") is the next detail to confirm. A file that is
offline learns of the void, as of "ERP posted", when it next meets the ERP.
**Owner, a moment later (2026-11-28, verbatim): *"it can be from paper side, if notified 'Unlock will mark document as void'"*.** So there IS an Unlock on the
file side, and it is the same act: pressing it tells the user, in those words, that the linked ERP document will be marked void, and on a yes asks the ERP to
void it by the ERP's own rules; when the ERP has done so the event fields are free. The two readings join: the unlock always goes THROUGH the ERP's void (or
inactive) - it may be started from the ERP window or from the file. Still to confirm, one at a time: (1) with the network off, does Unlock wait until the file
meets the ERP, or free the file at once and carry a pending void? (2) is Unlock offered only on **ERP drafted** (the owner: a processed document "cannot be
edited")? (3) may an edit of a still-linked draft go back as an UPDATE without a void?

## 26. RESULTS 2026-11-28 (late): §22 PDF 1.5+, two defects only REAL files showed, §24 Part A, FILM v2 rc1
### 26.1 §22 cross-reference streams - bim-ootb #3518 `8924c4d8` (Sonnet builder; **merged by the repo's auto-merge bot before the coordinator's hold**)
Coordinator's re-run: `§PDFWR-VERDICT PASS judged=88 failed=0`, `§PDFWR-MUTANTS killed=14/14` (W15: 10 checks, M11-M14). Builder's logs: W15 on the old engine
`verdict=FAIL judged=10 failed=9`; W-EDIT-SHEET 59 judged, 13/13 mutants (H10: a converted file opens `file=writable`, edit, undo byte-identical). Ghostscript
10.02.1 here writes a classic table at 1.7: **every fixture came from the witness's own converter - no independent writer.** That gap is what 26.2 is about.
### 26.2 The measure on REAL files (counts only; no name, path or content printed) - and what it found
128 PDFs under the home folder, each read by the engine before #3518 and after: **32 had a cross-reference stream; 18 are now writable (67 -> 85 of 128), 12 are
turned pages, 2 encrypted.** Other locks in the 128: 13 with no writable text, 7 turned (classic), 1 filter, 7 not PDFs. **Turned pages (19 of 128) are now the
largest single lock.** A second set (139 PDFs from program folders): 31 with a stream -> 17 writable, 12 turned, 1 no text, 1 refused (below).
Each newly writable file then had ONE word shortened by a letter and was read by poppler and ghostscript. **Two defects, neither visible to any made fixture:**
- **A real hybrid file was written WITHOUT its header and without 13,844 packed objects** (`§REAL-WRONG ... popplerErr="May not be a PDF file" gs="Error ... in obj"`).
  Its shape: ONE table listing all 18,712 objects, 15,988 of them FREE (generation 65535, a free list), and an `/XRefStm` that is a FULL index (type 2 for the
  packed ones, plus 273 rows "type 1 at offset 0"). The engine let the table's free entry win, and took offset 0 for an object boundary. The builder's hybrid
  fixture had the packed objects ABSENT from the table - a shape poppler accepts but real writers do not use.
- **Word gaps drawn as spacing closed up** (pre-existing, any file): a justified run `[(Hello) -300 (big) ...] TJ` with no space glyph read as ONE word, and a
  rewrite wrote one string - the words ran together (poppler text 4 and 2 letters shorter for a 1-letter edit).
**A flaw in the coordinator's own first measure, stated:** the "old engine" was read from `origin/main` AFTER the bot had merged #3518, so new was compared with
new and showed "no change"; the first sample of 40 files held no stream file at all. Redone against `8924c4d8^`. A comparison must pin the commit of its baseline.
### 26.3 The fixes - bim-ootb #3521 `fix/pdf-real-files`, #3523 `fix/pdf-word-gaps`
- §22.4 (#3521): in a hybrid section a table entry marked FREE yields to the stream's live entry; a type-1 row at offset 0 is no object and no boundary; `sound()`
  - the last word before a file is handed back - refuses a file that does not begin byte for byte as the input does. W15 `zero-offset-rows`,
  `hybrid-free-in-table`; mutants M15, M16; `§PDFWR-VERDICT PASS judged=90`, 16/16. The real hybrid is now REFUSED by name ("object stream 2652 is missing"),
  not written wrong - why its object stream is not found is not understood (open).
- §22.5 (#3523): a move right of at least half the font's space (150/1000 em when it has none - a bound chosen here) between two glyphs reads as a space; a
  space typed into such a run is written as the run's own gap (median). W14 `word-gaps-kept` (`[<48656c6c6f> -300 <6e6577> -300 <776f726c64> 520] TJ`, poppler
  "Hello new world"), mutant M17; `judged=92`, 17/17; W-EDIT-SHEET 59, pages 22 / 19, history 56, reader 37.
- Real files after both: second set `edited=12 popplerOpensSamePages=12 popplerTextOneLetterShorter=12 ghostscriptNoNewMessage=12 wrong=0`; home set 12 / 12 / 11 / 12,
  the one flag being the check's own artifact (the removed letter's place reads as a space: same length).
- **Not done:** the `hybrid-free-in-table` fixture's INPUT is refused by poppler and ghostscript (the real free list was not reproduced), so only the engine's
  output is judged there; no witness in git holds a real hybrid; the pre-existing U6 failure on two real multi-page files ("page 3 on screen, Read as sheet
  read page 2") seen in `witness_pdf_mobile.js` with a list, on old and new alike, is NOT investigated.
### 26.4 §24 Part A, File it stops at an unposted document - bim-ootb #3520 `9280770f` (Sonnet builder), live
Coordinator's re-run: `§SDOOR-VERDICT PASS judged=44`, `§SDOOR-MUTANTS killed=14/14`; `§FILEIT-VERDICT PASS judged=57`; `§DOORERP-VERDICT PASS judged=51`
(`§DOORERP-ORACLE direct(default DocAction) ... status={"docstatus":"IP","posted":"N"} ... oldOnePress(CO) factRows=6 sameFingerprint=true`). The door sends no
DocAction: Import Invoice takes its dictionary default PR (legacy `ImportInvoice.java:53`, `MInvoice.java:1811-1814` -> In Progress), nothing is posted, the
window's own Complete posts the same 6 entries as the old one-press flow. A `CO` template is refused: "this page files a document for review; complete it in the ERP".
Known after it: a workbook saved from the OLD sample carries `docAction:"CO"` and is now refused; right after Complete the row still says "Not Posted" until
Refresh (the window's behaviour, twin L&F not checked); `door_handover.js:72` still says "is now in these books"; the bridge `run_all.sh` was not run (only the
bump's scoped gate).
### 26.5 §24 Part B - investigated, NOT built. What the read found (file:line in the builder's report, scratchpad `door/`)
- **Activities already works from the dictionary:** legacy `PA_DocumentStatus` 200005 "Unprocessed Documents" (`RV_Unprocessed`, DocStatus not CO/CL/VO/RE,
  `CreatedBy=@#AD_User_ID@`); ours shows the same from the same rows (`erp/overlay/dashboard_docstatus.js`, `home.js:149`). **Blocker: the door files as user 100
  (SuperUser) and the ERP login is GardenAdmin 101, so the count stays 0** (probe: filed by 101 -> 0 before, 1 after).
- **A Request tied to the record can be made by ONE generic call** (`ML.save` on `r_request`, as `request_email.js:250-262` does; the model rules are ported).
  **Not ported: the Calendar gadget (`DPCalendar`, `§DASH-UNPORTED id=50004`) and the window's "Requests" toolbar button.**
- **⛔ Decisions for the owner before a spec:** (1) which user the door acts as - the page asks, or the demo identity becomes GardenAdmin; (2) which request type
  (GardenWorld has Request for Quotation, Service Request, Warranty; a "Document review" type is a dictionary patch); (3) DateNextAction today or empty; (4) does
  the Request close when the invoice is completed (legacy does nothing); (5) is porting the Calendar in this lane.
### 26.6 FILM v2 "ONE PAGE" rc1 - bim-compiler #1402; file `~/Videos/PDF_and_Excel_are_killer_apps_ONE_PAGE_EN_rc1.mp4` (2:36, never pushed)
All build checks PASS (facts 55, voice guard 38, card guard 370, K2, keys 367/367, Z 22 steps, links, film check 17 beats); result section in
`FILM_KILLER_FRONT_DOOR.md`. Cover "ONE PAGE / Editable where text is." (owner confirms). Light / fast / easy / network off as measured facts (257,309 bytes;
an edit in 6 ms; `§FILM_OFFLINE reloadOk=true openOk=true editOk=true`, PDF page only). **To re-shoot: beat 7 (it shows the one-press filing, gone since #3520).**
The phone time is load-sensitive (median 1,896 ms of five; 1,554 ms in an earlier run). The live site changed DURING the shoot (#3518 deployed 07:27 UTC, the
last live stage ended 07:29): the phone beat does not edit, so no fact is affected, but the build's `LIVE_EQ_MAIN` was taken at its start only.

## 27. Owner direction 2026-11-28 (after watching FILM v2 rc1): no scaffolding - the user sees the PDF sheet or the iDempiere model (ideas, NOT specced)
Verbatim, in order: *"Also the ERP side, reflect how to make it more seamless or transparent its shape, ie at 1.44, such UI may demand some learning curve, so that
user is dealing it as i did for Ninja Excel, without needing to see any scaffolding. It only sees PDF sheet or iDempiere model. May need to brainstorm a bit"* ·
(to the coordinator's "two doors" idea) *"Are we importing a PDF or Excel into iDempiere? I don't see the question of door to ERP which is to remain as legacy twin.
PDF is to be only door inside. Or i missing something?"* · *"If we are to drop a qualified PDF/Excel sheet in ie sanitized to be our ERP doc model, then it can be so
too but right away converted to our UI shape."*
At 1:44 the film shows the **File it page**: a third page with steps, "Books engine ready: 45 program files and 29.0 MB", a Result panel, a signed ledger line -
the machinery, shown. The coordinator's reading (put to the owner, to be confirmed one detail at a time):
- **Two places only: the document (the PDF page, with its sheet view) and the ERP window. Filing is an action, not a place.** The File it page retires; its
  engine talk, result panel and ledger text are not shown (the ledger line and history stay inside the file, seen under History on request).
- **The PDF page is the door.** Any file - a supplier's PDF, a workbook - is read, checked and made to fit our ERP document model THERE (the one teaching step:
  point once at the number, date, partner, lines of a new layout). "Send to ERP" hands the event data to the ERP's own import; a draft appears (§24).
- **The ERP stays the legacy twin.** It gains no viewer and no foreign screen. A file may be dropped on the ERP ONLY when it is already QUALIFIED - sanitized to
  our document model - and then it is converted at once to our own UI shape: the standard window with the draft record, nothing else on screen.
- **To settle first: what "qualified" means.** Proposed: the file carries our marks (which field is which), every required field is present, its totals add up,
  and its history verifies - all judged by the PDF page's own checks, so a file can only become qualified by passing through that page (or by being printed
  by our ERP in the first place).
Also from the owner on rc1: *"from 0:37 sec onwards the sheet seems blank"* (confirmed: two stills taken before the page redrew; the live page measured never
blank) and *"The first sec doesn't show how it arrived or load the PDF excel"* - both in the rc2 brief, with a new INK check on every PDF-page still.

## 28. The sheet is never shown blank after an edit, undo or redo (found by the owner in FILM v2 rc1; spec + result 2026-11-28)
The film's cause, found by its builder: after an edit or undo `swapTo` removed the page's canvas and drew again; a still taken in that gap showed a white sheet
(0:37-0:47 of rc1; the coordinator's frame scan: 21 of 313 samples). Measured on the live page frame by frame: **60-78 ms of white after each edit and undo.**
Fix (bim-ootb #3527): the old canvas is marked stale and STAYS until the changed page is fully drawn off screen, then it is swapped. W-EDIT-SHEET H11 watches
every frame through an edit, an undo and a redo: `§EDSHEET-BLANK frames=186 edit: notShownMs=0 undo: 0 redo: 0`; mutant `blank-flash`: 6 frames, FAIL. 62 judged.
FILM v2 **rc2** (bim-compiler #1407; `~/Videos/..._ONE_PAGE_EN_rc2.mp4`, 2:51): new INK check on every PDF-page still (`§INK_VERDICT PASS stills=18 bad=0`; run
over rc1 it reports 7 blank), the arrival shown in beat 1 and beat 4, beat 7 on the draft flow, `LIVE_EQ_MAIN` taken at both ends. Coordinator's own scan of
rc2: 0 blank sheets but the deliberate empty browser at 0:04. **Beat 7 is to be shot again when §29 exists (owner: "Yes reshoot that").**

## 29. SAVE on the PDF page, DRAG INTO iDempiere: the File it page retires (owner 2026-11-28; spec before code - READ-FIRST investigation, then build)
Owner, verbatim, in order: *"Otherwise it opens the / pdf URL for it to handle to get it sanitized"* · *"or it can remain separate ie save instead of file it. Then
in iDempiere just drag the file into it. Give your take. This way it is more hassle free in learning curve as it gets intuitive"* · *"Yes reshoot that. It allows
the PDF handler to spin off as a killer on its own with the ERP drop in as another killer method. While in PDF handling it already has ERP sanitizing handling
behind it"*. With §27: two products that meet through a FILE - the PDF handler (alone, light, network off) and the ERP drop-in.
### 29.1 The shape (decided by the owner; the coordinator's additions marked †)
- **The PDF page never talks to the ERP.** It reads, checks, marks, edits and SAVES. What it saves is a QUALIFIED file: sanitized to our ERP document model.
- **The ERP has one gesture: a file dragged onto it.** Qualified -> a DRAFT in the standard window, at once, by the same rules as a user entering it (§24: the
  import's own default, nothing posted; AD-layer law: generic, the template names the table and columns, no `if table===`). Not qualified -> the ERP opens
  `/pdf` with that file, to be sanitized there; save; drag again.
- **File it and "Send to ERP" do not exist.** `erp/sheet_addin/file_it.*`, `/file-it`, the Result panel, the engine talk and the hand-over between tabs are
  deleted (deletion budget) once the drop covers their witnesses.
- † **The dropped file is attached to the draft record** (iDempiere's own Attachment) as its evidence. With it the ERP answers §25 at the drop: the same file
  again -> "already drafted as <DocumentNo>", never twice; an edited copy of a still-unprocessed draft -> offered as an UPDATE of that draft; a completed
  document -> refused. The ERP is the authority; the file needs no lock of its own.
- † **Qualified** = the file carries our marks (which field is which), every required field is present, its totals add up, its history verifies - the PDF
  page's own checks, run again by the ERP on the drop (never trusted from the file's say-so).
- The drop is an add-on OVER the ERP (an overlay, like the report pill); the windows stay the legacy twin and gain no viewer.
### 29.2 To be READ and answered with file:line before any build (legacy source and ours)
(1) What does a PDF hold today that could carry the marks? (the workbook has `_door_tags`; a PDF has the embedded-file slot used for its history, §PDF_EDITOR 4.5)
- propose the ONE format for both. (2) Where can an overlay receive a file drop over `erp/idempiere.html` without host code (how `report_pill.js` and the
other overlays mount), and how does it know the window / table in front? (3) How does legacy attach a file to a record (AD_Attachment, MAttachment, the
toolbar's Attachment dialog incl. its drag-and-drop) and is that ported here (model, storage in the SQLite books, the toolbar button)? (4) Can `sheet_door.js`
run unchanged on values read from a qualified PDF (it takes values of tagged cells, never a file format)? (5) What of `witness_file_it.js` /
`witness_door_erp*.js` / `witness_sheet_door.js` carries over to the drop, and what dies with the page. (6) "Mark my invoice" on the PDF page (P1): the
smallest marking UI that makes ONE supplier layout qualified - click a text, pick the field from the window's own field list. Each answer ends with a
proposed slice order; nothing is built until the coordinator has put the open choices to the owner.
### 29.3 Witness (shape; details with the build spec)
Seen from the user's side only: a qualified sample saved by the PDF page, dropped on the ERP -> the standard window holds ONE new draft with those values, the
file attached, nothing posted; the same file dropped again -> no second draft; an unqualified file dropped -> the PDF page opens with it; an edited copy of the
draft's file -> update offered; after Complete -> refused. Sweep: every window a template exists for, not one hand-picked route. Mutants for each.

### 29.4 What the read found (2026-11-28; the investigator's report with file:line is in the session scratchpad `drop/`; a real headless probe on `erp/idempiere.html`)
- **The whole path already works inside the ERP page, with no host code** (probe): `window.__crud.withModelTrx` -> `SheetDoor.file(...)` UNCHANGED -> FILED,
  In Progress, one group of 11 ops -> `__crud.applyOpGroup` `committed=true verifyChain=ok`; `docstatus=IP posted=N`, 0 Fact_Acct rows, 2 lines. The same path
  as the page's own Import menu entry (`idempiere.html:5310-5320`).
- **Attachment IS ported** (`erp/ad_attachment.js`, W-ATTACH; toolbar button wired; seam `window.__idmpAttach`; 16 MB in the books, the OPFS store beyond):
  an overlay attaches with zero host code (probe: saved, read back). Not ported: the dialog's own drag-and-drop (legacy `WAttachment.java:264-266`) - a twin gap.
- **Overlays mount from one list** (`erp/overlay/boot.js:37-48`); nothing in the host handles `dragover` / `drop`; the six existing drop zones are element-local
  and call `preventDefault`, so a window-level listener guarded by `!e.defaultPrevented` cannot break them.
- **The session's user files the draft** (`createdby=101`), so Activities' "Unprocessed Documents" will count it: §26.5 decision (1) is gone.
- **To handle:** org `*` at login -> legacy's own `ERR=Invalid Org` (HQ files); a duplicate DocumentNo is refused by legacy's unique index with an EMPTY reason
  (the words are only in `§IMPORT_INVOICE_COLLISION`); with no printed DocumentNo the same lines file twice - the file needs an identity (the first hash of its
  history chain, kept on the attachment); the engine is invoice-only today (`sheet_door.js:24,112,181,186`), so "every window a template exists for" is ONE
  window until it is generalised (legacy's generic form: `AD_ImpFormat` / `AD_ImpFormat_Row`).
- **For a PDF:** marks need page BOXES, not cell addresses (addresses shift with the line count); the mark carries the date format and the decimal style
  (legacy `ImpFormatRow`); Import Invoice matches a partner by Value, a PDF prints a name; the grand total with tax can only be judged by the books (at the
  drop); a saved PDF has no history unless one is forced at Save; "open /pdf with the file" needs same-origin storage and a popup from a drop may be blocked
  (not testable headless).
### 29.5 BUILD SPEC, slice 1 + 2 (spec before code): a tagged workbook dropped on the ERP becomes a draft with the file attached
**Slice 1 - `erp/overlay/door_drop.js`** (one overlay, one line in `boot.js`'s list, its `modules.json` entry; NO host code):
- A `window` listener for `dragover` / `drop` in the bubble phase, acting only when the event is not already handled and carries files; it stays out while
  the Attachment dialog is open. Everything it needs is loaded on the first drop, nothing before (a page with no drop loads none of it).
- For each dropped `.xlsx` that carries `_door_tags`: read the tagged cells (the existing `xlsx_host` / `host_shim` readers), run `SheetDoor.file` inside
  `__crud.withModelTrx`, commit with `__crud.applyOpGroup`, attach the file's bytes to the new record through `__idmpAttach`, then show the record in its
  standard window (`IdmpHost.zoom`). One line of plain words tells the result ("Drafted: AR Invoice <DocumentNo>, In Progress. Open it and press Complete.").
- Refusals, each in plain words and with NOTHING committed (no ops, no attachment): not logged in ("Log in first, then drop the file"); organisation `*`
  ("Choose an organisation at login: a document cannot be filed under *" - the twin's own rule, said in words); the engine's own refusals (does not add up,
  unknown partner / product, a `CO` template); a duplicate DocumentNo (the words taken from the collision line); a file with no marks ("This file is not
  marked for the ERP yet" - the hand-off to `/pdf` is slice 6). Several files = each judged on its own.
- No per-window code: the table, the window to show and the key come from the template and the dictionary.
**Slice 2 - engine hygiene** (`erp/sheet_door.js`): the pure checks become one callable `check(tpl, cells)` (moved, not rewritten) so the PDF page and the ERP
judge by the same code; a duplicate's reason is no longer empty. W-SHEET-DOOR D1-D12 unchanged.
**Witness W-DOOR-DROP** (headless, the REAL `erp/idempiere.html`, a synthetic `DragEvent` carrying a File; legacy facts cited where a rule is legacy's):
D1 one draft: after the drop the books hold ONE new invoice, In Progress, not posted, 0 Fact_Acct rows, its lines and totals equal the node oracle's
fingerprint; D2 the window: the standard Invoice window is in front on that record (grid row + record id read from the page, not a table alone), its line tab
shows the lines WITHOUT Save, the window's own Complete completes and posts the same entries as §24's oracle; D3 the file is attached (the Attachment dialog's
own list names it; bytes read back equal the dropped bytes); D4 refusals: each of the cases above -> its words on screen, 0 ops, 0 attachment, books
unchanged; D5 nothing loaded before a drop (requests recorded), and what a first drop costs (bytes, ms, heap in a `§` line); D6 the six existing drop zones
still work with the overlay listening (each exercised); D7 reload: the draft and its attachment are still there; D8 Activities: "Unprocessed Documents" on
the home screen rises by one after the drop and falls after Complete (read from the page). A claim with nothing judged says INCONCLUSIVE. Mutants: the drop
does nothing; a second draft per drop; the draft completed by the drop; the attachment skipped; a refusal that commits.
**Not in this slice:** PDFs (slices 3-4), same-file-again / update / completed-refused (5), the `/pdf` hand-off (6), deleting the File it page (7), the
Attachment dialog's own drag-and-drop, the Request.
**Owner, 2026-11-28 (to "does the Excel / WPS menu's File it action go too?" - coordinator: remove it): *"Yes if you agree"*.** So at the deletion slice the menus
keep HISTORY only; the one way into the ERP is a file dragged onto it. Deleted with the File it page: the menus' File it action, `runner.js`, `ws_kernel_web.js`,
the `taskpane` filing parts and `host_shim.js`'s fileIt / ledger parts (about 400 lines, on top of the ~1,500 of §29.4's list), and W-SHEET-DOOR D9 (the signed
ledger line in the workbook) unless the drop keeps a ledger of its own. `sample_invoice.js` stays (it builds the tagged sample).

### 29.6 Owner direction 2026-11-28: the file is sanitized twice; missing master data is created at the drop, after an OK (recorded; slice NOT yet specced in full)
Verbatim: *"But in such separation, it still gets 'sanitized' by our ERP?"* · *"It can also create those data on the fly during drop, ie new BPartner, Product
(Std Category)"* · *"perhaps a dialog box to OK that"*.
- **Sanitized twice, by the same rules.** On the PDF page before Save, with a small extract the page carries (the window's own field list, ~1 KB from the
  dictionary, and the engine's `check()`): required fields marked and present, lines = subtotal, the history verifies. In the ERP at the drop, again and never
  on the file's say-so, plus what only the books can judge (partner / product exist, grand total with tax, the document number, the organisation). The extract
  is GENERATED from the dictionary and a witness fails when the two drift.
- **Master data on the fly = legacy's own rules, nothing invented.** A partner that does not exist: legacy's Import Invoice creates it with its location and
  contact (`ImportInvoice.java:512-626`); our port names that branch as NOT ported (`erp/processes/ImportInvoice.js` header (1)-(3)), which is why the drop says
  "No BPartner" today. Porting it closes a twin gap. A product that does not exist: legacy's Import Invoice refuses it (`:462` "Invalid Product"); legacy's way
  is its Import Product process (ported: `erp/processes/ImportProduct.js`; the default product category and unit when none is given, `ImportProduct.java:215-226,
  307-315`) - run at the drop BEFORE Import Invoice for the unknown items.
- **A dialog first (owner).** The drop pauses before anything is written: "This document needs 1 new Business Partner (<name>) and 2 new Products (...).
  Create them and draft the invoice?" OK -> created by the two imports, then the draft; Cancel -> NOTHING written (no partner, no product, no draft, no
  attachment). Nothing new needed -> no dialog. The dialog is the overlay's, the windows stay the twin.
- Coordinator's additions, to confirm: the result line names what was created; next after it, the dialog offers "use existing: <closest name>" beside
  "create new" (a PDF's spelling becomes master data: "Acme Sdn Bhd" / "ACME Sdn. Bhd." would be two partners); a supplier layout's mark may pin the partner.
- Slice order with this: 1+2 the tagged workbook (built, §29.7 when merged); **2b master data at the drop with its dialog**; 3 PDF marks; 4 the ERP reads a
  dropped PDF; 5 same file again / update / completed; 6 unqualified -> `/pdf`; 7 deletion (File it page, the hand-over, the menus' File it action).

### 29.7 RESULT 2026-11-28 - slice 1 + 2 LIVE: a tagged workbook dropped on the ERP becomes a draft with the file attached (bim-ootb #3530, Sonnet builder)
`erp/overlay/door_drop.js` (+153, one overlay, no host code, no per-window branch, nothing loaded before a drop) and the engine's `check()` + a duplicate's words.
| Run (coordinator's own, logs read) | Verdict |
|---|---|
| local, mutants | `§DOORDROP-VERDICT PASS judged=30 failed=0`, `§DOORDROP-MUTANTS killed=5/5` |
| **LIVE** `https://red1oon.github.io/bim-ootb/` | `§DOORDROP-VERDICT PASS judged=27 failed=0` (D1-D8; the regression claim D9 is local) |
| overlay line taken out of `boot.js`'s list (builder) | `§DOORDROP-D1 verdict=FAIL judged=4 failed=4` - the browser would open the file instead |
D1 one draft, In Progress, not posted, 0 Fact_Acct, the node oracle's fingerprint, filed by the session's user · D2 the standard window on that record, its
lines without Save, the window's own Complete posts the §24 oracle's 6 entries · D3 the Attachment dialog lists the file, bytes equal · D4 eight refusals in
words, 0 ops, 0 attachment ("Log in first, then drop the file." / "Choose an organisation at login: a document cannot be filed under *." / "This file is not
marked for the ERP yet." / "Not filed: the lines add up to 153.5 but the subtotal prints 153.51." / "Not filed: Invalid Country, No BPartner." / the `CO`
template / "Not filed: document number DROP-0001 already exists for this business partner and document type.") · D5 nothing loaded before a drop; first drop
`requests=37 bytes=332227 ms=1875 heapMB=62` on the live site (31 of the requests are the window's toolbar icons) · D6 three existing drop zones still take
their own drops · D7 reload keeps the draft and its attachment · D8 home "Unprocessed Documents" 0 -> 1 -> 0 after Complete.
**What the gate caught:** CI's `witness_manifest_roundtrip.js` failed (`§MANIFEST_C10_MISS module=erp/overlay/door_drop.js`): the builder had not run the CI
job's steps; one line in `erp/modules.json` (`lazyGroup` = the file that really loads it). A builder's brief must name "every step of the CI job, locally".
A real bug the builder found in its own first cut: a session-created record has a NEGATIVE id, and legacy's `MAttachment.get` then looks it up by `Record_UU` -
saved by id alone, the window's Attachment button showed 0 entries.
**Not verified / open:** a real drag from a file manager (the witness uses a synthetic `DragEvent` with a real File); the witness has no live switch (the live
run used a temporary copy with its base address changed - add `DOORDROP_BASE`); two drop zones not exercised (the plugin engine's, System Administrator only;
the kanban's); an unknown partner still reads legacy's raw "Invalid Country, No BPartner" until slice 2b; the stale `poc_erp_picker` waits on a `#pill-migrate`
that no longer exists. **Next: slice 2b (§29.6, master data at the drop after an OK), then 3 (PDF marks).**

### 29.8 BUILD SPEC, slice 2b (owner 2026-11-28: "Proceed"): missing master data is created at the drop, after an OK - by legacy's own imports
**Rule:** nothing is invented. A partner is created exactly as legacy's Import Invoice creates one; a product exactly as legacy's Import Product does.
1. **Port the unported branch of Import Invoice** (`erp/processes/ImportInvoice.js` header (1)-(3) = `ImportInvoice.java:512-626`): the new Business Partner
   (`new MBPartner` with its constructor / `beforeSave` defaults read from `MBPartner.java` - group, price list, payment rule, the rest - each cited), its
   Location / BP Location, its Contact. The `§PROC-UNPORTED` lines for these three go; the port is the twin's, usable from the Import menu too, not the drop's.
2. **Products:** for a product the books do not hold, the drop stages `I_Product` rows and runs legacy's Import Product (`erp/processes/ImportProduct.js`) in the
   SAME transaction, BEFORE Import Invoice: default product category and unit as `ImportProduct.java:215-226, 307-315` give them. What a product row needs
   beyond what the file holds (name = the printed description, value = the printed code) is taken from that process's own defaults, never typed in the overlay.
3. **The dialog (owner: "perhaps a dialog box to OK that").** Before anything is written the drop finds what would be NEW - by the SAME lookups the two
   processes use (a partner by the keys Import Invoice matches on; a product by Import Product's) - and, if there is any, shows ONE dialog in plain words:
   "This document needs 1 new Business Partner (<name>) and 2 new Products (<a>, <b>). Create them and draft the invoice?" **OK** -> one transaction: the
   products, the partner, the draft, the attachment; the result line names what was created. **Cancel** -> nothing at all is written and the line says so.
   Nothing new -> no dialog (slice 1's behaviour, unchanged). Several files: one dialog per file that needs one, each on its own.
4. No per-window code; the dialog is the overlay's (the windows stay the twin). Not in this slice: "use existing: <closest name>" in the dialog (next), PDFs.
**Witness** (W-DOOR-DROP gains D10-D13; W-IMPORT-INVOICE gains the ported branch; each rule cites legacy file:line):
D10 an unknown partner and two unknown products: the dialog is shown BEFORE any op (0 groups while it is open) and names all three; D11 Cancel: 0 ops, no
partner, no product, no draft, no attachment, the books' counts and op-log size unchanged, the line says nothing was created; D12 OK: ONE signed group holds
the products, the partner with its location and contact, the draft and the attachment; each created row's fields equal what legacy gives (the defaults from the
source, and where the local legacy iDempiere can be driven - `scripts/bridge` / the pilot's WebServices - the same import run THERE and compared field by
field; if it cannot be driven say INCONCLUSIVE for that comparison, never PASS); the standard windows show the new partner and products; the draft is
In Progress, not posted; D13 all known: no dialog, slice 1's fingerprint unchanged. Mutants: the dialog skipped (created without asking); Cancel still
writes; a default invented in the overlay (a field differs from legacy's); the product import skipped. Every step of the CI job run locally before the PR.

### 29.9 Prior art, first look (owner 2026-11-28: "Any prior art on this?") - three searches, NOT the full P8 search; no novelty claim follows from it
- **"Drop a document on the ERP, get a draft" is established.** Odoo: vendor bills are dragged onto the purchase journal; OCR digitization fills a draft
  (odoo.com/documentation/18.0/.../invoice_digitization.html). Dynamics 365 Business Central: Incoming Documents send a PDF to an OCR service and convert the
  result to a purchase invoice, with text-to-account mapping; missing master data comes back as an ERROR, and automatic vendor creation was NOT found in its docs
  (learn.microsoft.com/.../across-how-use-ocr-pdf-images-files, .../across-income-documents).
- **"A PDF that carries its own structured data" is a standard:** Factur-X / ZUGFeRD (a PDF with the invoice as embedded XML). Odoo add-ons read it on upload
  and create a draft bill "for your AP clerk to review and post, with the original file attached", matching the vendor by VAT then name and products by code
  (OCA `account_invoice_import`; apps.odoo.com `einvoice_inbound_facturx`). **This is the closest prior art to our "qualified file": our marks are an
  embedded file too. Reading and writing Factur-X is a path to weigh before inventing a format of our own (§29.4 Q1).**
- **"Teach a layout once by pointing at fields" is zonal OCR / template capture** (Docparser, ABBYY FlexiCapture, Kofax / Tungsten: draw a box per field, anchors
  for layouts that shift); the vendors themselves call it fragile across suppliers (abbyy.com/glossary/what-is-zonal-ocr, docparser.com/blog/zonal-ocr).
- **What these do not show together (a hypothesis, not a finding):** no upload and no OCR service (the text is read from the PDF itself, on the device);
  the ERP in the same browser, working with the network off; the file's own history sealed inside it; the same checks run on the page and again at the drop.

## 30. A total the page understood is a FORMULA: change a figure and its totals follow, as in Excel (owner 2026-11-28; spec before code)
Owner, verbatim: *"in film 1, what does it means when change a figure it turns red? How will a user change its contents then?"* · *"What should be the case? Or
just behave outright similar to Excel?"* · (to the coordinator's rule below) *"Yes, and that be a good feature as it is intelligent in predicting and knowing
what formulas are behind. SUM() will be something we can easily smell out. What other formulas usually in such tables? I think numbering increment when
inserting rows/cols"*.
**Today:** a changed figure leaves its printed totals as they were; they turn red ("rows 40,393.44, gap 1.00") and the user must type each one (four edits for
one figure on the sample). The film's beat "change it, red, put it back" read as "you cannot change it".
### 30.1 The rule
- **A check that HELD when the page was read is a formula.** `ReportReader.read` already finds them: `SUM` (a total = the rows above it) and `ROWCELL` (a row's
  cell from its neighbours, e.g. `F = C + D − E`). When an edit changes a cell such a formula reads, the formula's cell is rewritten too - in the SAME step,
  transitively (a figure -> its row's balance -> that column's total; a figure -> its own column's total), each to the value the formula gives.
- **Exact decimals, no float** (the lane's rule): the new value is the old printed value plus the change, in decimal-string arithmetic, then printed the way
  its column prints (`formatLike`).
- **One step:** ONE call of the writer with all the edits (all or nothing): if any followed total cannot be written (does not fit, a refusal of the writer), the
  whole edit is refused with that reason and nothing changes. A font substitution in a followed total shows its red "font not same" box like any other.
- **One Undo** takes the figure and every followed cell back (bytes identical); the history gets ONE entry with one op per cell, the followed ones carrying
  their formula (never flagged "typed over a formula").
- **A check that did NOT hold when the page was read is never repaired:** that total stays as printed and red. The page keeps a consistent document
  consistent; it does not fix someone else's arithmetic.
- **Typing over a total** is allowed as today: it stops being a formula for this page (typed over a formula, flagged in the history) and is red if it
  disagrees. It does not push a change back into its rows.
- The grid ("Show grid") follows the same rule through the same code (one owner); the status line says what followed ("D10 is now 499.09; D28, F10 and F28
  followed.") and the followed cells are lit for a moment.
### 30.2 Witness (W-EDIT-SHEET E3 re-stated + a node case; spec'd before code)
E3: on the sample, D10 498.09 -> 499.09 typed on the page: D28, F10 and F28 follow; every mark is green; our reader AND poppler read the four new figures at
their places and every other cell unchanged; ONE history entry with 4 ops, 3 of them carrying their formula, none typed-over; one Undo -> the original bytes;
Redo -> the edited bytes. A total made wrong BEFORE (a fixture whose printed total is off by 1.00): an edit above it changes that figure only, the wrong total
stays as printed and red. A followed total that cannot be written (a fixture where the new total is one digit wider than its clipped box): the edit is refused
by name, bytes unchanged. Typing over D28: only D28 changes, flagged typed-over, red. The same four through the grid. Exactness: 0.10 + 0.20 style values
(a fixture of cents that floats get wrong) come out exact. Mutants: follow switched off (the old behaviour); a broken total repaired; float arithmetic;
the followed cells written in a second step (a refusal leaves a half-updated page).
### 30.3 Other formulas such tables usually hold (the owner asked; to be SMELLED the same way - a relation is claimed only when it holds exactly on every row)
In the order they matter for the lane (invoices and statements feed the ERP drop):
1. **Line amount = quantity × unit price** (invoice lines; the engine already checks it at filing).
2. **Subtotal, tax, grand total:** tax = rate × subtotal (per line or on the total - the rounding differs and must be read from the document), total = subtotal
   + tax − discount.
3. **Running balance** (bank and account statements): each row's balance = the row above + in − out (P2 already names it as the reader's widest gap).
4. **Group subtotals and a grand total of subtotals** (nested sums), and **cross-footing** (the sum of the row totals = the sum of the column totals).
5. **Carried forward / brought forward** across pages (a page's total is the next page's first line).
6. **Sequence numbers** (1, 2, 3 or 10, 20, 30) - the owner's: they matter when a row is INSERTED or removed; inserting a row moves everything below it, which
   is the designer overlay's work (§23), so this comes with it.
7. Less often: variance = actual − budget and % of total; averages; a due date = the invoice date + the terms.
Each is one more relation for `ReportReader` to test and one more formula kind for §30.1 to follow; none needs a different mechanism.

### 29.10 RESULT 2026-11-28 - slice 2b LIVE: missing partner / products are created at the drop after an OK (bim-ootb #3534, Sonnet builder)
| Run (coordinator's own, logs read) | Verdict |
|---|---|
| local, mutants | `§DOORDROP-VERDICT PASS judged=40 failed=0`, `§DOORDROP-MUTANTS killed=9/9` (M6 dialog skipped, M7 Cancel still writes, M8 a default invented, M9 product import skipped) |
| **LIVE** (`DOORDROP_BASE=https://red1oon.github.io/bim-ootb/`) | `§DOORDROP-VERDICT PASS judged=37 failed=0` (D10-D13 PASS) |
| W-IMPORT-INVOICE (the ported branch, P9: 63 partner columns against the source) | `§IINV-RESULT verdict=PASS judged=64 failed=0` |
| the SAME import run in legacy and compared (D12L) | **INCONCLUSIVE** - the local pilot has no WebService type for I_Invoice / I_Product / the two imports; adding one is a write to its database (not done). The source citations stand in. |
The dialog: "This document needs 1 new Business Partner (MD New Partner Sdn Bhd) and 2 new Products (MD-PRD-1, MD-PRD-2). Create them and draft the invoice?";
focus starts on Cancel, Escape = Cancel ("Cancelled: nothing was created.", 0 groups, counts and op-log unchanged); OK creates and the line names what was made.
**Where legacy overruled §29.8 (kept as legacy has it):**
1. **Not one transaction.** Legacy commits the products (`ImportProduct.java:435,652`), then the partner / location / contact (`ImportInvoice.java:649`), then makes
   the invoice (its tax lookup reads them committed). The drop writes in that order: 4 signed groups (3 with no new product, 2 with nothing new). Cancel still
   writes nothing. If the invoice step fails after OK, the masters exist and the line says "Created before this stopped: ...".
2. **A new partner needs a COUNTRY** (`ERR=Invalid Country`, then `No BPartner`); with regions, a region or the country's default. New optional header cells:
   `partnername`, `countrycode`, `address1`, `address2`, `city`, `postal`, `regionname`, `contactname`, `email`, `phone` - only `countrycode` is required, and a
   layout's mark may fix it. **This is a requirement on the PDF marks (slice 3).**
3. A row whose e-mail or unique contact name matches an existing contact goes to THAT partner (`ImportInvoice.java:323-341`): no duplicate from a known e-mail.
4. A region given for a non-default country is dropped (a legacy quirk in the order of two setters; proven for Canada, kept).
5. A known partner never gets a second location from a second address.
Created by ONE implementation (`erp/model_master.js`, the window's own initial defaults; `ImportInvoice.js`; `sheet_door.js` stages Value and Name only): the
partner from the client's cash-trx template partner + group defaults (`MBPartner.java:261-304, 402-440, 892-908, 959-1002`), location, BP location, contact
(`MLocation`, `MBPartnerLocation`, `MUser` cited in the code); products with the client's default category and unit, type Item.
**Not done / open:** D12L above (needs the owner's leave to add a WebService type on the pilot, or another way to drive those imports in legacy); two files
in ONE drop that each need a dialog (sequential by design, not tested); "use existing: <closest name>" in the dialog; C_City (not in the bundle, named
`§MASTER-NOT-PORTED NP-4`); the e-mail check is a stand-in for `javax.mail`'s; three stale mutants of W-IMPORT-INVOICE (M14, M16, M18 NOT-APPLIED on main too)
make its sweep print FAIL; `witness_master_save_rules` fails 2 of 21 on main too; the bridge `run_all.sh` shows DD / CTX / FA FAIL and M3 HARNESS-FAIL on main
too (pre-existing, for the parallel-run lane); the witness's overall word is PASS while D12L is INCONCLUSIVE (it should say PASS-PARTIAL).
FILM 1 (the PDF handler alone) rc1: bim-compiler #1418, `~/Videos/..._ONE_PAGE_FILM1_EN_rc1.mp4` (2:04), a generated letterhead banner for the picture beat
(`§BANNER_VERDICT PASS stills=4`), coordinator's scan 0 blank sheets; beat 2a to be re-shot when §30 is live.

### 30.4 RESULT 2026-11-28 - totals follow an edit, LIVE (bim-ootb #3535, Sonnet builder)
ONE owner: `PdfWrite.figureEdits(R, cell, typed)` (`pdf/pdf_write.js`), called by the page edit and the grid edit; their two copies of "column texts /
formatLike / alignOf" are gone. BigInt decimals; only checks that held; a loop of formulas refused by name (`formulas-loop`).
| Run (coordinator's own, logs read) | Verdict |
|---|---|
| W-PDF-WRITE, mutants | `§PDFWR-VERDICT PASS judged=99 failed=0`, `§PDFWR-MUTANTS killed=20/20` (W16: 7 checks; M18 follow off, M19 a broken total repaired, M20 float arithmetic) |
| W-EDIT-SHEET, local | `§EDSHEET-VERDICT PASS judged=72 failed=0` (builder's sweep: 18/18 mutants) |
| W-EDIT-SHEET, **LIVE** | `§EDSHEET-E3 PASS judged=12 ... followed=D28,F10,F28 ops=4 lit=3`, `E3F PASS wrong total stays 321.60 · too-wide refused=true · cents B7=320.70`, `E3G PASS ops=4 sameBytes=true`, `§EDSHEET-VERDICT PASS judged=72 failed=0` |
| the new E3 against untouched main (builder) | `§EDSHEET-VERDICT FAIL judged=67 failed=14` |
On the sample: D10 498.09 -> 499.09 and D28, F10, F28 follow in ONE writer call; one history entry, 4 ops, 3 carrying a formula; one Undo = the original bytes.
The fixture of cents that a float gets wrong (320.60 + 0.10 = 320.70000000000005) comes out 320.70. The page and the grid give byte-identical files.
What changed that a reader of old claims should know: a red total is now reached only by typing over the total (or by a document wrong as printed), so
E3 / H3 / H5 / H7, the two page witnesses and W-KILLER-USE J1 were RE-STATED (none deleted; the builder's report lists each old rule -> new rule).
The `ROW` check now carries its rows and terms (it held only a summary); the reader gives a formula only to SUM totals, so typing over a row total in a fresh
file is not flagged until a figure has fed it (open).
**The measure on REAL files (counts only, 128 PDFs): 48 have a table on page 1, only 6 ADD UP as printed; of those 6, three had a figure changed and their
totals followed, re-read "adds up" with only those cells changed and poppler opening them (wrong=0), three are turned pages.** So the feature is sound where it
applies, and it applies to FEW real documents: the reader judges 6 of 48 real tables. **Widening the reader (P2, and §30.3's formulas - running balance first)
is what makes this feature reach real files; that is the next lever, ahead of more editor features.**
Not done: followed cells lit on a touch screen and the 3 s timing not checked on a phone; §30.3 not built.

### 29.11 What FILM 2's review cut found in the ERP (2026-11-29; "Looks wrong" list of its builder - each from a log line, none yet investigated or fixed)
FILM 2 rc1 (bim-compiler #1427; `~/Videos/PDF_and_Excel_are_killer_apps_INTO_THE_ERP_FILM2_EN_rc1.mp4`, 1:56; all build checks PASS, new checks WIN = each
ERP still holds the record its facts name, and TOP = no still crops through a line at its top edge, owner: "its sheet got a bit cut off at the top").
1. **Opening the Invoice window a second time on the same record shows the "Lookup Record" panel over the form** (4 of 4 attempts: `formVisible=true
   lookupVisible=1`, `logs_film2_rc1/lookup_state_excerpt.log`). The film completes in the window already open to avoid it. Not the drop's code: the window's.
2. The Invoice Line grid is wider than the window: Price and Line Net are off screen until scrolled.
3. Complete logs `facts=6` for a 3-line invoice: GardenWorld has TWO accounting schemas and the second holds another amount (25.5 / 25.5 against 30 / 30); the
   Posted view shows one schema's 3 lines. A bookkeeper may question it; legacy's behaviour for a second schema is to be read before calling it right or wrong.
4. The Attachment dialog says 18.24 KB for the 18,679-byte file while `§DOOR-DROP-ATTACH` logs bytes=4262 (the zip legacy stores, most likely; unconfirmed).
5. The login card defaults to organisation `*`, so a user who logs in and drops meets the refusal first (the refusal is the twin's own rule).
Also for the lane: the films' last card now carries "Run it on your own computer" (bim-ootb `pdf/README.md`, #3540, proven from a clean download: PDF page,
Sheet history and the ERP with the drop all run on 127.0.0.1 with other hosts blocked; `§LOCAL-VERDICT PASS judged=17`); a lightbulb on the PDF page's bar and
on Sheet history opens the guide (#3539); the README sends users to the File it page for a sample invoice - give the sample another home before that page is deleted.

## 31. The ERP window host after a zoom: a stale Find panel and a dropped zoom filter (found by FILM 2; investigated 2026-11-29; spec before code)
§29.11 item 1 ("Lookup Record over the form on re-open") and item 3 ("six entries") were read against legacy by an investigator (read-only; probes and the
dictionary sweep in the session scratchpad `erp2/`). **Item 3 is CORRECT twin behaviour; item 1 is a DEFECT of the generic window host, wider than first seen.**
### 31.1 Item 3 - six entries for a three-line invoice: correct, no change
GardenWorld has two accounting schemas in legacy and in ours, identically: 101 "US/A/US Dollar" (primary) and 200000 "Second Schema GardenWorld Euro"; legacy
posts every document to each (`DocManager.java:407-412`, `MAcctSchema.java:132-185`); the Euro schema converts at the active Spot rate 0.85 (30 x 0.85 = 25.50;
`FactLine.java:870-905`); legacy's own Account Viewer opens on the primary schema with a selector and no "all" entry (`WAcctViewer.java:634-638`), as ours does.
A legacy invoice (103) shows the same two-schema rows, with legacy's -0.01 currency balancing line, which our poster also ports. **For the films: say "two
accounting schemas; the second is in Euro at 0.85", never "six entries" alone.** Latent gap seen on the way (no effect on this data, NOT in this fix):
`erp/model_post.js:21-25 schemas()` is a second copy of `getClientAcctSchema` that lacks legacy's GL / Default EXISTS filter and drops an inactive primary;
the viewer's `accts_posted.js:68-82` has it right - one shared function should serve both (AD-layer law 5).
### 31.2 Item 1 - the defect (bim-ootb `erp/idempiere.html` at `2ed59c05`)
The panel is the **Find panel of an EARLIER window, left on screen**. Two generic faults:
- **(a) `initialQuery` stays armed after a zoom** (set `:1759`, cleared only inside an `if` that a zoom skips, `:2980-2981`). The next plain render of that
  window - a click on its own window tab (`:1826`), or the fallback when another window is closed (`:1808-1809`) - runs the initial decision as if the window
  had just been opened: a high-volume window raises Find over the zoomed record; a transaction window flips to only-current-rows and AutoNew.
- **(b) the Find panel has no owner**: `#idmp-find-ov` / `#idmp-find-mask` hang on `#idmp-main`, removed only by Find itself; closing or switching the window
  leaves them floating over whatever comes next.
- **(c) same root: the zoom filter is ONE global**, reset on window activation (`:1751`) and on close (`:1807`), so re-activating a zoomed window silently
  re-queries unfiltered.
**Sweep over the dictionary (the claim is X of N, AD-layer law 2): 373 windows with a header tab; 202 zoomed (the role can open them and they hold a row).**
First zoom clean: 202 of 202. After a click on the window's own tab: **26 of 202 raise Find over the record** (the high-volume ones: Business Partner, Product,
User, Currency ...); in **26 of 26 the panel survives closing its window**; of 177 that landed on "Record 1 of 1", **130 change on re-activation** (16 raise
Find, 114 silently widen to the whole table, 19 transaction windows flip to only-current - Invoice becomes "0 records" and AutoNew).
**Legacy:** the initial decision happens ONCE, at construction (`AbstractADWindowContent.initPanel :379`, called from `ADWindow.java:146`; `initialQuery
:749-762`, returning at once under a zoom query `:902-906`; with a result `m_onlyCurrentRows = false; gTab.setQuery(result)` `:775-779`); the Find window is
embedded under its own window's component and dies with it (`:947-955`); each ADWindow keeps its query for its life (`AEnv.java:537-550`). No LEGACY-QUIRK.
Why no witness saw it: W-DOOR-DROP D2 and the film judged "the form is there" (`#idmp-inline-mount input[data-col]`), which is true under a stale overlay.
### 31.3 The fix (generic, no per-window branch; deletion stated with the result)
1. `initialQuery` is consumed on the first render WHATEVER the path; under a zoom for that window it sets `onlyCurrentRows = false` (legacy `:775-779`).
2. The Find panel belongs to the window that opened it: removed when that window closes; hidden with its window and shown again with it (legacy keeps it
   under the window's component), never over another window.
3. The zoom filter lives on the window entry for the window's life; the two global resets go.
### 31.4 Witness W-ZOOM-REOPEN (headless, the real `erp/idempiere.html`; N from the dictionary, never a hand-picked route)
For EVERY window of `AD_Window` the role can open that holds a row: (i) zoom -> click its own window tab: 0 Find panels (`#idmp-find-ov` count, not visible
text), no initial-decision line, the status still "Record 1 of 1" and the same record id; (ii) zoom A, zoom B, close B, close A, zoom A again: 0 Find panels at
every step; (iii) a high-volume window opened from the MENU (no zoom) still raises its Find first, once - legacy's own behaviour must survive the fix; (iv) a
transaction window opened from the menu still starts only-current-rows. Verdict lines print X of N; N = 0 is INCONCLUSIVE. Before: (i) fails on 26 of 202 for
Find and 130 of 177 for the record set, (ii) on 26 of 26. Mutants: the flag re-armed under a zoom; the panel left on close; the filter cleared on activation;
the menu-open Find suppressed (iii must then fail). W-DOOR-DROP D2 and the film's window check gain "no Find panel over the form".

## 32. The "Donate" panel leaves the Kernel ERP's home (owner 2026-11-29, verbatim: "Remove donate page from our Kernel ERP"; spec before code)
**Today:** the ERP home shows a "Donate" gadget, a dashboard-content row of the seed that embeds `https://www.idempiere.org/short-donate/` (the one request
the local-install proof found leaving 127.0.0.1; §29.11, `pdf/README.md` "What works with no internet").
**Rule:** it goes by DATA, the way an administrator of legacy would do it - the dashboard content row is made inactive (`PA_DashboardContent.IsActive = 'N'`)
- not by code that hides it: no `if name === 'Donate'` in the home overlay, no row deleted (AD-layer law; a difference from the stock seed that exists in
the owner's own words above, which is what the twin rule requires for one). It ships as a small SQL patch with the loader that applies it to books already
on a user's device (CLAUDE.md "DB changes = migration script + self-heal loader"), never as a rebuilt database file.
**Witness:** on a fresh profile AND on a profile that already holds the old books: the home shows no Donate gadget (count of gadgets of that name = 0, read
from the page), the other gadgets and their order unchanged (the dictionary's active rows, in order), 0 requests to idempiere.org from the ERP home, the row
is still in the table with IsActive N. W-LOCAL-INSTALL's allowed outside request is removed (0 other hosts for the ERP too) and the README's sentence about
the Donate panel goes. Mutant: the patch not applied -> the gadget is back and the witness fails. Any parity witness that expected the gadget is re-stated
with the owner's words, not deleted.

## 33. The vision, read cold (2026-11-29, the review the owner asked a new session for): "a file dropped on the ERP triggers a new document"
**Verdict: SOUND, WITH FOUR CHANGES.** Each answer: the reason, then where it bites.
1. **Against the two laws - sound, on one condition.** The drop runs legacy's OWN Import Invoice / Import Product through the published seams and then shows
   the standard window; it holds no document logic. Bites where the overlay DECIDES something (the OK dialog, "use existing"): rule from here on - the overlay
   may change only the STAGED import row (what a user does in legacy's Import Invoice window before pressing the process), never a document or a master row.
2. **Invoice-only is a ceiling, not a dead end.** `sheet_door.js` names I_Invoice and process 207; legacy's generic form is an import table + its import
   process, laid out by `AD_ImpFormat` / `AD_ImpFormat_Row`. Change 1: when a SECOND document kind is asked for (an order), the template becomes
   {import table, process, role -> import column} read from the dictionary, and the arithmetic checks stay generic. Not before: one kind does not show the shape.
3. **Factur-X is not our format; it is a later INPUT.** As a format it needs the whole PDF to conform to PDF/A-3 (an editor that keeps a stranger's file
   as it stands cannot promise that), it is invoice-only, and it makes the embedded VALUES the truth - against our rule that the ERP reads the printed page
   again. Change 2: a real Factur-X PDF dropped on the ERP is read into the same staged row, as its own slice. Our marks stay small: which printed text is which.
4. **What goes with the File it page and the signed line:** the file's own proof that it was filed, and "never twice" for a file with no printed number.
   The attachment replaces the first. Change 3: slice 5 (the file's identity on the attachment) lands BEFORE the File it page is deleted; until then a PDF
   with no document number can be drafted twice (said here, not hidden).
5. **Master data from a file's spelling with only an OK - not acceptable for PDFs as it stands.** Legacy finds a partner by its search key; a supplier's PDF
   prints a NAME. Every first PDF from a known supplier would offer a duplicate partner. Change 4: with the PDF slice, when the printed name equals the Name
   of exactly one partner in the books, the dialog offers "Use <Name>" first (exact name only, no "closest" guess). In §34.
6. **Two people, two devices, one file:** "the ERP is the authority" holds when both drop into the SAME books. With books on each device, each drafts its own
   and they meet at the sync, where only a printed document number stops the second. Bites in the relay lane, not solved here.
7. **Unproven:** a real drag from a file manager (the witness makes the drop event itself); a popup from a drop; and REACH - the reader finds a table that
   adds up in 6 of 48 real PDFs, so most real invoices will not qualify until the reader is widened (§30.3). After §34 is built this is measured again by count.

## 34. BUILD SPEC (owner 2026-11-29, verbatim: "Just the PDF editor save as PDF or xlsx when dropped into Kernel ERP browser will open as normal respective document"; the films are not redone)
**Now -> Ours.** Now: the PDF page saves a PDF or an .xlsx that the ERP refuses ("This file is not marked for the ERP yet"). Ours: on the PDF page the user
says once which printed text is the partner, the date, the number, the lines; Download PDF and Download .xlsx then hand back a file that, dragged onto the
ERP, opens as its document - a DRAFT in the standard window, the file attached. The PDF page still never talks to the ERP.
### 34.1 The marks (ONE format for both files; a template is DATA)
The existing `_door_tags` template of `sheet_door.js`, unchanged in shape: `{ kind, sheet, fixed, header:{role: cell}, lines:{from, to, cols}, formats }`.
Cell addresses are the reader's own (`ReportReader.read` of that page; `sheet` = `Report` / `Report pN`). In an .xlsx it is the hidden sheet `_door_tags`
(as today); in a PDF it is ONE embedded file `_door_tags.json` (`PdfWrite.embedFile`, beside `_door_history.jsonl`). New key `formats.date` (a legacy
`AD_ImpFormat_Row.DataFormat` pattern such as `dd/MM/yyyy`): ONE normaliser in `sheet_door.js` turns a printed date into the ISO day the engine already
takes; a date that does not fit the pattern is a refusal in words. Numbers: the reader's own exact decimal string (`parseNum().d`); only the style the reader
reads today (1,234.56) - another style is "not a number" in words, not guessed.
### 34.2 Slice A - the PDF page: "Mark for the ERP", then Download PDF / Download .xlsx (bim-ootb `pdf/`)
- New pure module `pdf/door_marks.js` (UMD, node + browser, no PDF and no hashing code): the role list (GENERATED from the dictionary by a script, with a
  witness that fails when it drifts: the I_Invoice columns the engine stages, the two invoice document types by their dictionary names); `template(picks, R)`;
  `cells(tpl, R)` = the engine's values from the reader's sheet; `judge(SheetDoor, tpl, R)` = `SheetDoor.check` on them, in plain words.
- The page: a button **Mark for the ERP** opens a small panel: document (a customer invoice we send / a supplier invoice we receive), then one row per role
  (Partner, Date + its format, Number, Country - needed only for a new partner, Subtotal, Total; line columns Item, Description, Quantity, Price, Amount).
  Press a role, then press the text on the page (or the grid cell): the role shows the printed value. A line column is marked by pressing any cell of it;
  the line rows are the table body the reader found. What the reader's arithmetic already PROVED is pre-filled and said so (quantity x price = amount gives
  three columns; a sum gives the subtotal); nothing else is suggested. The panel's last line is the verdict in plain words ("Ready for the ERP: drag the
  saved file onto it." / what is missing or does not add up). The panel is loaded on first use; a page that never marks loads none of it.
- Marking is a recorded change: it starts or continues the file's history, so a marked file always carries one. Download PDF embeds the marks; Download .xlsx
  adds `_door_tags`. A file opened WITH marks shows them again; an edit that moves the table re-judges and says so. Marks stay off a locked or turned page.
- A sample: "Try a sample invoice" (a PDF made by the repo's own writer, the S1 invoice: C&W, Oak 2 x 61.75, Elm 3 x 10.00) - the sample's new home (§29.11).
- **Witness W-PDF-MARKS** (node + the real page headless): M1 the role list equals the dictionary's (drift -> FAIL); M2 on the sample: marks made by presses on
  the page, the verdict line, Download PDF -> reopened, the marks are there, the history verifies and matches; `pdftotext` still reads the page as before
  and ghostscript opens it; M3 Download .xlsx -> `SheetDoor.check` on it with the EXISTING workbook readers passes with the same fingerprint as the node
  oracle; M4 a wrong mark (the total on a text, a date that does not fit its format, lines that do not add up) -> the words, and the saved file is NOT
  called ready; M5 nothing of the panel is requested before first use (bytes in a `§` line); M6 unmarked Download PDF / .xlsx are byte-identical to before
  this change. Mutants: marks not embedded; the verdict says ready on a wrong total; the date format ignored. INCONCLUSIVE when nothing was judged.
### 34.3 Slice B - the ERP reads a dropped PDF; the .xlsx of slice A needs no new code (bim-ootb `erp/overlay/door_drop.js`)
- A dropped file that starts `%PDF-`: on that first PDF drop only, load the SAME reader files the PDF page uses (pdf.js, `pdf_open.js`, `report_reader.js`,
  `pdf_history.js`, `sheet_history.js`, `door_marks.js` - no second copy). No `_door_tags.json` -> "This file is not marked for the ERP yet." A carried history
  that does not verify or does not match the printed page -> refused in words ("changed outside the PDF page: open it there and save again"). Else the ERP
  READS THE PRINTED PAGE AGAIN, takes the marked cells, and runs the same `runner.file` as a workbook: same checks, same dialog, same draft, the PDF attached,
  the standard window in front (customer invoice -> the sales window, supplier invoice -> the purchase window, from the dictionary as today).
- **"Use <Name>" (§33 change 4):** when the document's partner is not found by search key and its printed name equals (trimmed, case-insensitive) the Name
  of EXACTLY ONE active partner, the dialog says so and offers **Use <Name>** (focus) / Create new / Cancel; "Use" sets the staged row's partner key to
  that partner's and nothing is created. Two or more equal names -> no offer (said in words). The import itself is unchanged.
- No per-window code; nothing loaded before a drop; a workbook drop loads no PDF code and a PDF drop no workbook code beyond the engine.
- **Witness W-DOOR-DROP gains P1-P8** (headless, the real `erp/idempiere.html`): P1 slice A's saved sample PDF dropped -> ONE draft, In Progress, not
  posted, 0 Fact_Acct, the same fingerprint as the marked workbook's (D1); P2 the standard window on it, lines without Save, Complete posts the same
  entries; P3 the PDF is attached, bytes equal; P4 slice A's saved .xlsx dropped -> the same draft fingerprint, with NO change to the workbook path; P5
  refusals with 0 ops: an unmarked PDF, a marked PDF with one printed figure changed by another tool, a damaged PDF, organisation `*`; P6 a supplier
  invoice -> the purchase window; P7 "Use <Name>": offered for exactly one equal name, 0 partners created, the draft on that partner; not offered for two;
  P8 cost of the first PDF drop (requests, bytes, ms, heap) and 0 PDF requests before it. Mutants: the printed page not read again (the values taken from
  the file's say-so); the history check skipped; "Use" still creating a partner; the PDF not attached. Then LIVE with `DOORDROP_BASE`, and by COUNT over the
  PDFs of this machine: how many can be marked and judged ready (numbers only, §17).
**Not in this slice:** another document kind (§33.2), Factur-X (§33.3), the same file again / update (slice 5), a layout remembered for the next PDF of
the same supplier, lines over more than one page, the guide and the films.

### 34.4 RESULT 2026-11-29 - LIVE: a PDF or .xlsx saved by the PDF page opens as its document when dropped on the ERP (bim-ootb #3546 slice A, #3548 slice B; Sonnet builders)
**The screen.** PDF page: "Mark for the ERP" (left column; on a phone below the document) opens a panel - press a role, then the printed text or its grid
cell; the last line says "Ready for the ERP: drag the saved file onto it." or what is missing. Download PDF carries the marks as `_door_tags.json`,
Download .xlsx as the hidden sheet `_door_tags`. "Try a sample invoice" is the sample's new home. ERP: the dropped marked PDF is read from its PRINTED PAGE
again and becomes a draft in the standard window (sales or purchase, by the dictionary), the PDF attached; the marked .xlsx goes through the workbook path
with no new code.
| Run (coordinator's own, logs read) | Verdict |
|---|---|
| W-PDF-MARKS, local, mutants (`pdf/tests/witness_pdf_marks.js`) | `§PDFMARKS-VERDICT PASS judged=54 failed=0`, 4 of 4 mutants killed (builder B's later run with the Currency role: 55) |
| W-DOOR-DROP, local, mutants | `§DOORDROP-VERDICT PASS judged=69 failed=0`, `§DOORDROP-MUTANTS killed=13/13` (M10 the printed page not read again, M11 history check skipped, M12 Use still creates, M13 PDF not attached) |
| W-DOOR-DROP, **LIVE** (`DOORDROP_BASE=https://red1oon.github.io/bim-ootb/`) | **`§DOORDROP-VERDICT FAIL judged=66 failed=1`: P1-P7, P9 and D1-D13 PASS; P8 `cost` FAILS - a WITNESS fault, not the page's** (below) |
| builders' runs, not re-run by the coordinator | W-SHEET-DOOR 44/0, W-IMPORT-INVOICE 64/0, W-LOCAL-INSTALL 18/0 (now drops a marked PDF on the ERP from the clean download), the PDF page set, CI fast-checks |
First PDF drop, live: `requests=41 bytes=820142 ms=1789 heapMB=51` (pdf.js, its worker, the page's own reader files; 31 are toolbar icons); nothing before a drop.
**P8 on the live site:** the check counts PDF-file requests from the LOCAL server's log (the ERP's service worker hides script requests from the browser's
events), so live it reads 0 and `reqsAfter >= 5` fails; by the same cause P8 `lazy`'s request count is VACUOUS live (only the page's globals judge it there).
To fix in the witness: resource timing on the live site, and INCONCLUSIVE for a count it cannot take (`erp/tests/witness_door_drop.js:560-565`).
**REACH on real files (numbers only, 220 PDFs on this machine): 90 have a table on page 1; 0 have a line table the page can PROVE (subtotal + amount
column); the 6 that add up are reports, not invoices.** So no real PDF here gets a pre-fill; whether hand-marking alone reaches "Ready" on real invoices was
NOT measured. The feature is proven on the made sample only ("made fixtures lie"): **widening the reader (§30.3) is now the first lever for this feature.**
**Where the code overruled §34 (kept):** quantity x price is proved by the engine's line check, and the page cannot tell quantity from price (symmetric) - it
asks; dates are STRICTER than legacy's lenient `ImpFormatRow.parseDate` (`ImpFormatRow.java:436-465`): a day that does not exist, text beyond the pattern
and `yy` are refused in words (the door's own pre-check; nothing is rolled over); the marks are also recorded in the file's history (sheet `_door_tags`,
A1); a marked PDF with NO history is accepted (the page is read again anyway), one with a broken or mismatched history is refused; "Use <Name>" is offered
also where legacy refuses with "No BPartner" (no printed country - the usual known-supplier case); Currency is an optional role (unmarked = the default
price list's currency, as before); Price and Amount are optional and the verdict then says "Not checked".
**Open:** the P8 witness fix; a real drag from a file manager; real Excel / WPS / LibreOffice reading the saved .xlsx; marking on a phone; a PDF drop with
the network off (the lazy files are not precached); password-locked PDFs; marks on page 2+; a workbook number printed as 1.234,56 is still misread by the
engine's `dec()` when dropped by hand; W-LOCAL-INSTALL has no mutant for a missing `pdf/` beside `erp/`; the guide does not cover marking or the drop;
`§DOORDROP-NET pageRequestsToOtherHosts=15` in the full local run, not looked at; `witness_ci_tier.js` red on main before this work.

## 35. Two witnesses that cannot judge the live site (build order 3; spec 2026-11-29, before code)
**The defect (§34.4).** (a) W-DOOR-DROP P8 on `DOORDROP_BASE=<live>`: `cost` FAILS and `lazy`'s request count is VACUOUS. Live, `pdfFiles()`
(`erp/tests/witness_door_drop.js:495`) reads the page's own resource timing and gets 0 PDF files after a drop that the page's own `§DOOR-DROP-COST-PDF` line says
fetched 41. Why it reads 0 is NOT known yet (candidates to rule in or out by measurement, not by guess: the resource-timing buffer is full - 250 entries by
default, the ERP loads more before a drop; the files come through a service worker or a `fetch` + eval path that timing does not list). (b) W-PDF-MARKS has no
live switch at all: it only judges a page it serves itself.
**The rule.** A count the witness cannot take is `INCONCLUSIVE`, never a 0 that PASSes `lazy` or FAILs `cost`. The fix is in the WITNESS (the instrument), not
the page, unless the measurement shows the page really did not fetch the files.
**Build.** (1) Measure why live timing reads 0 and print it as a `§DOORDROP-NET-INSTRUMENT` line (buffer size and entry count before/after, whether the
page has a controlling service worker, how the PDF files arrived). (2) Make the live count real (e.g. `performance.setResourceTimingBufferSize` set from
`evaluateOnNewDocument` before the page loads, or CDP `Network` events on the page AND its service-worker target) - whichever the measurement shows works.
(3) If after (2) a count still cannot be taken, P8 `lazy` and `cost` print `INCONCLUSIVE <why>` and the verdict line says `PASS-PARTIAL` (not `PASS`).
(4) W-PDF-MARKS: `PDFMARKS_URL=<site url>` judges the live `pdf/` page with the same claims; claims that need the local server (M6 byte-identity to the
commit `BASE`, mutants) are printed `not judged live`, and the verdict says so.
**Witness of the witness.** Live P8: `lazy` judged with a real count (the PDF files requested before the first drop = 0, after >= 5), `cost` PASS, the verdict
`PASS judged=N failed=0`, or `PASS-PARTIAL` with the one named reason. Mutant (local): a page that loads `pdf_open.js` at boot (before any drop) -> `lazy`
FAILS on BOTH the local and the timing instrument (proves the live instrument can see a request). W-PDF-MARKS live: the same M1-M5 claims PASS on the live
page; with a wrong URL it says it could not open the page (no PASS).

## 36. Widen the reader - first MEASURE why real tables are not proved (build order 4; measured 2026-11-29, spec before code)
**The probe** (coordinator's; numbers only, no name / path / content printed or kept; the reader pinned to bim-ootb `7cbfcccd`; the repo's own made PDFs and
`/tmp` excluded; **duplicates removed by content hash**). Rebuild it from this section: open each PDF with `pdf_open.js`, `ReportReader.read` page 1, then
count per table the verdict, the number columns, the number STYLES of cells the reader typed as text (digits and letters masked to `9` / `a`), and which
relations hold anywhere (a column = x × y on the rows; a running balance; z = x ± y in the last four figures of a column; a total = all figures above it).
| Fact | Count |
|---|---|
| PDFs on this machine, **unique by content** (§34.4's 220 counted copies) | **164** (10 do not open, 20 have no text on page 1) |
| page 1 names a commercial document (invoice, receipt, quotation, statement, order, credit/debit note, amount due, (sub/grand) total) | **18** |
| ... of those with a table on page 1 / that ADD UP today / INCONCLUSIVE "no total row found" | 13 / **4** / 9 |
| ... tables with NO number column at all / figures printed with a currency mark (`RM 12.34`) / two figures merged in one cell (`12.50 25.00`) | 7 / 3 / 4 |
| a column = quantity × price, on any table of the 164 | **0** |
| the other 134 (drawings, reports, forms): tables / add up / running balance / merged-figure tables (328 cells) / currency-marked tables | 67 / 6 / 4 / 28 / 22 |
**What it says.** (1) **This machine holds about 18 commercial documents, not 220** - reach on invoices cannot be proved here; a REAL invoice corpus not
made by us is needed (below). (2) On the real tables the reader most often fails BEFORE any formula: it finds **no number column** (a figure with a currency
mark is text; two figures that collide become one text cell; a column of bare quantities is read as codes). Formulas (§30.3) come after the reader can see
the numbers. (3) Quantity × price held on 0 tables - not because the rule is wrong but because the figures were never typed as numbers.
**Levers, in this order (each measured by COUNT before and after, the baseline pinned to a commit; one builder slice each):**
- **R-A number styles:** a figure printed with a currency mark before or after (`RM`, `USD`, `$`, `€`, ... ; `RM 1,234.56`, `1,234.56 MYR`) is a number; the
  mark is kept per cell (it feeds the Currency role of §34). `1.234,56` stays REFUSED by name (one style per document is a later rule, not a guess).
- **R-B merged figures:** a text cell made only of two or more figures separated by spaces (`12.50 25.00`) is split back at the column bands it spans
  (`grid[a].text += ' ' + c.text` at `report_reader.js` "place cells" is where they merge); a split that does not land each figure in its own band is not made.
- **R-C totals not right under their rows:** a total row separated from its rows by text lines, and the subtotal / tax / grand total stack (z = x + y,
  z = x - y) in the amount column.
- **R-D quantity × price** on the line rows (the engine already checks it at filing; the reader learns it as a ROW formula with a product term).
- **R-E running balance** (statements; 4 tables of the 164).
**Corpus.** (a) the 18 commercial PDFs on this machine (count only, §17 privacy); (b) a PUBLIC set of real invoices not made by us, downloaded into its own
empty folder, read as untrusted data, license checked and recorded before use (candidates: the official Factur-X / ZUGFeRD sample invoices; the test PDFs of
an open-source invoice extraction project). (b) may be named in a commit; (a) never.
**Witness (per lever):** the count table above before and after on (a) and (b) - tables with a number column, ADD_UP, and for invoices the §34 marks
`DoorMarks.suggest` pre-fill proved; no lever may turn a table that ADDED UP into one that does not, or change a cell of a file it does not newly reach
(the reach probe compares every page-1 sheet byte for byte against the pinned baseline); W-PDF-WRITE, W-EDIT-SHEET, W-SHEET-READER, W-PDF-MARKS stay green.
A lever that moves no count is reported as NO-OP, not merged.

### 35.1 RESULT 2026-11-29 - both witnesses judge the live site (bim-ootb #3551, Sonnet builder; coordinator re-ran every line below)
**Cause, measured** (`§DOORDROP-NET-INSTRUMENT`, default buffer, live): `getEntries=250 ... bufferFullEvents=49` - the resource-timing buffer was FULL before the
drop, so the page listed 0 of the 8 PDF files it fetched; 7 of 8 came through the ERP's service worker, as script tags; CDP page events saw 1 of 8 (not an
instrument). Fix in the witness only: a `PerformanceObserver` + `setResourceTimingBufferSize(100000)` installed by `evaluateOnNewDocument`. P8 is now `lazy`
(globals), `lazy-server`, `lazy-timing`, `cost`, `cost-requests`; a count it cannot take prints `INCONCLUSIVE <why>` and the verdict PASS-PARTIAL.
| Run (coordinator's) | Verdict |
|---|---|
| W-DOOR-DROP live | `§DOORDROP-VERDICT PASS judged=68 failed=0` (after-drop `observedPdf=9 bufferFullEvents=0`) |
| W-DOOR-DROP local, mutants | `§DOORDROP-VERDICT PASS judged=72 failed=0`, `§DOORDROP-MUTANTS killed=14/14` (new M14: `pdf_open.js` at boot -> `lazy`, `lazy-server`, `lazy-timing` all FAIL) |
| W-PDF-MARKS local | `§PDFMARKS-VERDICT PASS judged=55 failed=0` |
| W-PDF-MARKS live (`PDFMARKS_URL=https://red1oon.github.io/bim-ootb/pdf/`) | `§PDFMARKS-VERDICT PASS-PARTIAL judged=47 failed=0` (M6 + mutants `not judged live`; new M1 claim: the site's `door_roles.js` == the tree's) |
| W-PDF-MARKS, wrong URL | `INCONCLUSIVE could not open the page ... (status 404): nothing was judged`, exit 2 |
Open: `witness_ci_tier.js` still red on main (compares against the local witness cache; not this work).

### 36.1 RESULT 2026-11-29 - R-A: a figure with a currency mark is a number (bim-ootb #3552, Sonnet builder; coordinator re-ran the witnesses and the guard)
`pdf/report_reader.js` `parseNum`: RM, Rp, S$, US$, `$ € £ ¥ ₹ ฿` and the ISO 4217 codes, before or after, with sign or brackets either side; the cell keeps
`cur` as printed (only when a mark is there, so unmarked sheets are byte-identical); `1.234,56` still refused by name. `pdf/pdf_write.js` `withMark`: a typed
figure and every followed total keep the mark the cell printed (without it the mark was silently dropped - found by the builder, not in this spec).
**Public corpus (b), recorded in `pdf/tests/corpus_public_manifest.json` (URL, pinned commit, sha256, license; no PDF committed):** invoice2data (MIT, 13),
akretion/factur-x (BSD-3, 1), ZUGFeRD/mustangproject (Apache-2.0, 77, the FeRD samples) - 90 unique, mostly German / Dutch.
| Count (coordinator's run, `pdf/tests/reach_probe.js` + `reach_compare.js`, baseline the reader at `7cbfcccd`) | (a) this machine, 164 | (b) public, 90 |
|---|---|---|
| tables with a number column | 22 -> 24 | 3 -> 8 |
| ADD UP (all / commercial documents) | 6 -> 8 / 4 -> 6 (of 13) | 0 -> 2 / 0 -> 2 (of 39) |
| `DoorMarks.suggest` pre-fill proved | 0 -> 0 | 0 -> 0 |
| guard: added up before, not now / sheet changed where not reached / unmarked cell changed in a reached file | 0 / 0 / 0 | 0 / 0 / 0 |
Witnesses (coordinator's): `§SREAD-VERDICT PASS judged=52` `killed=10/10` (M9 rule off, M10 mark not kept); `§PDFWR-VERDICT PASS judged=105` `killed=21/21`
(M21 mark dropped on write); `§PDFED-VERDICT PASS judged=12`; `§PDFHIST-VERDICT PASS judged=56`; `§PDFMARKS-VERDICT PASS judged=55`. Builder: a real edit on
two public invoices keeps the mark, re-reads ADDS_UP, poppler shows exactly the changed lines.
**Decisions where §36 was silent (kept):** a mark makes a figure a number even outside a number column (`$5`); English-word ISO codes (ALL, TOP, PEN, CUP,
SOS, MAD, TRY) count only beside a figure with a decimal point; `cur` is as printed (RM -> MYR for the Currency role is a later step); the user types a plain
figure (`RM 0.20` typed is refused); a negative is written with the sign outside the mark unless the cell printed it inside.
**What the measure says next (re-orders §36's levers):** on the public set 42 of 51 tables still hold no number - mostly `1.234,56` / `9,99 €`, the comma
style §36 refused. **Next lever = R-A2, ONE number style per DOCUMENT** (decided from the document's own figures: if every figure that parses one way also
fails the other, that is the style; a mixed document is refused by name), then R-B merged figures (the two newly-adding public tables have `1.00 kg`
quantities, R-B + R-D). Pre-fill is still proved on the made sample only.
**Seen, not this work:** `witness_edit_sheet.js` mutant `one-sheet-only` is STALE on main - its text left `pdf/index.html` with #3546 (present at `17933c2e`,
absent at `9c59b16e`), so `EDSHEET_MUTANTS=1` prints 17/18; `formatLike` reads a typed `0,20` as 20; a column of single-digit figures is not a number column.

### 32.1 RESULT 2026-11-29 - the Donate gadget is off BY DATA on every device (bim-ootb #3553 `b9f6c0b6`, Sonnet builder; coordinator re-ran the witnesses)
**Where the code overruled §32 (kept, verified by the coordinator):** NOT a line of `erp/patches/ad_seed.db.sql` - that file is hashed into the Team BASE
(`erp/team_sync.js:173` `hashBase`: the seed's sha256 + each patch's text), and a line there turns every already-paired team `base-mismatch`; the same finding
moved the Site Task rows out (#3522, `erp/ad_site_task_overlay.js`). Instead a boot overlay `erp/ad_dashboard_overlay.js` (37 lines): `UPDATE
pa_dashboardcontent SET isactive='N'` for row 200005 matched on id AND UU, idempotent, run on every boot after the seed patch (`erp/idempiere.html` ~1266) on
whichever books were loaded - a fresh seed or the copy already in IndexedDB. The row and its html stay; no code names the gadget; the Home's own selection
(`erp/overlay/dashboard_home.js` 30/32/36) already keeps only IsActive='Y'. The difference from the stock seed is cited in the owner's words in the file.
| Run (coordinator's) | Verdict |
|---|---|
| W-DONATE-OUT (`erp/tests/witness_donate_out.js`, fresh profile + stored old books) | `§DONATE-VERDICT PASS judged=9`, M1 patch-not-applied KILLED (DO1-DO4 red: the gadget and the idempiere.org frame come back), M2 row-deleted KILLED |
| W-DASH-SELECT (DS4 re-stated: absent while inactive, back at its place when set Y) | `§DS-VERDICT PASS judged=7 failed=0` |
| W-MF-LENS (`MFL_NO_MUT=1`; MFL5 / MFL8 re-stated: absent, row N, 0 requests to idempiere.org) | `§MFL_ARMS red=none judged=9` |
| W-LOCAL-INSTALL (the Donate exception removed; README sentence gone) | `§LOCAL-VERDICT PASS judged=18 failed=0`, `§LOCAL-NET tag=erp requests=288 otherHosts=[] failed=[]` |
Open: `witness_mf_seed.js` B2 red on main before this work (mutant sweep not run for it); `witness_ci_tier.js` red on main (local cache).

### 36.2 RESULT 2026-11-29 - R-A2: ONE number style per document (bim-ootb #3555 `9c560f27`, Sonnet builder; coordinator re-ran the witnesses and the guard)
`pdf/report_reader.js` decides the page's style ONCE (`style=dot|comma|mixed-refused|undecided` in `§SHEET_READER`) from number-column cells and marked
figures only; ambiguous `1,234` / `1.234` never vote and follow the decided style; a page with both styles is INCONCLUSIVE with an empty sheet and its reason
("two number styles on one page ...: not read, nothing guessed"); undecided reads as dot, as before. `pdf/pdf_write.js` writes a typed figure and every
followed total in the page's style (`1.325,60`, `10,20 MYR`); a figure typed in the other style is refused by name `wrong-style` (a typed `0,20` on a dot page
was silently 20 - now refused). `pdf/door_marks.js` hands the engine `1000.25`, never `1.000,25`. `erp/sheet_door.js` `dec()` untouched (§34.4 still open).
| Count (coordinator's run; baseline the reader at `45f837eb`) | (a) this machine, 164 | (b) public, 90 |
|---|---|---|
| pages read as comma style / mixed-refused | 0 / 0 | 23 / 0 |
| tables with a number column | 24 -> 24 (NO-OP: no comma page here) | 8 -> 25 |
| ADD UP (all / commercial documents) | 8 -> 8 / 6 -> 6 | 2 -> 9 / 2 -> 6 |
| `DoorMarks.suggest` pre-fill proved | 0 -> 0 | 0 -> 0 |
| guard: added up before, not now / sheet changed where not reached / unmarked cell changed in a reached file | 0 / 0 / 0 | 0 / 0 / 0 |
Witnesses (coordinator's, branch): `§SREAD-VERDICT PASS judged=64` `killed=13/13` (M11 style off, M12 mixed not refused, M13 ambiguous read as dot);
`§PDFWR-VERDICT PASS judged=114` `killed=23/23` (M22 dot written in a comma document, M23 typed comma read on a dot page); `§PDFED` 12, `§PDFHIST` 56,
`§PDFMARKS` 55 all PASS; after the merge on main `9c560f27`: SREAD 63, PDFWR 113, PDFMARKS 55 PASS (the mutant sweep is the one extra claim). Builder: a
real edit on 3 public German invoices - the figure and its followed total in comma style with the euro sign kept, re-read ADDS_UP, poppler shows exactly the
2 changed lines.
**Decisions where the rule was silent (kept):** only number-column cells and marked figures vote; thousands groups must be exactly 3 digits for a typed
figure (`1,2,3` now refused); `0.123` on a comma page is not grouping (`0,123` on a dot page still reads 123 - an asymmetry kept for byte-identity); space
and apostrophe groups (`1 234,56`, `1'234.56`) NOT handled; the mixed rule never fired on a real file (its false-refusal rate is unmeasured).
**Seen:** `witness_edit_sheet.js` mutant `open-race` is RACE-DEPENDENT on main too (alone: killed 3/3 on the branch, 2/3 on the baseline `45f837eb`), so
`EDSHEET_MUTANTS=1` prints 16-17/18 by timing; with the stale `one-sheet-only` (§36.1) that witness's mutant sweep needs repair - not this lane's code.
**Still 0 pre-fill on real files.** What blocks it next on the public set (builder's reading): quantities printed with a unit (`1.00 kg`, `2 Stk`) and two
figures merged in one cell - lever R-B (+ R-D quantity x price).

### 36.3 SPEC 2026-11-29 - R-B: merged figures and quantities with a unit (before code; extends §36 R-B by what §36.1 / §36.2 measured)
**(i) Merged figures.** A text cell made ONLY of two or more figures in the page's style separated by spaces (`12.50 25.00`, `-9.9 9.9`) is split back into
the column bands its runs span (the runs are still known where `report_reader.js` "place cells" joins them: `grid[a].text += ' ' + c.text`). The split is
made only when each figure lands in its OWN band; otherwise the cell stays text and the count of such cells is printed (`mergedKept=n`).
**(ii) A quantity with a unit.** A figure followed by a unit word in the same cell (`1.00 kg`, `2 Stk`, `3 pcs`, `10 m2`, `1 h`) is a number in a number
column, the unit kept per cell (`unit`), exactly as R-A keeps a currency mark (the writer puts it back on a typed figure). The unit list is DATA (a short
table in the reader: the UN/ECE Rec 20 common codes and their usual printed words, cited), not a regex that takes any letters: `2 Stk` yes, `A-1.2b` no.
A unit never makes a figure a number OUTSIDE a number column (drawing labels stay text).
**Measure + witness:** as §36 (both corpora, pinned baseline = main `9c560f27`, the same guard, NO-OP is a valid result) plus the pre-fill count; claims in
`witness_sheet_reader.js` (merged split, a split refused when two figures fall in one band, a unit kept, a drawing label not read) and `witness_pdf_write.js`
(a typed quantity keeps its unit; a followed amount); a mutant per rule.

### 31.5 RESULT 2026-11-29 - the window host keeps a zoom's query and its Find panel per window, LIVE (bim-ootb #3544 `25561b77`, two Sonnet builders; coordinator re-ran)
`erp/idempiere.html` +34/-28: `initialQuery` consumed on the first render whatever the path, a zoom sets `onlyCurrentRows=false` (legacy
`AbstractADWindowContent` :775-779, initPanel :379 once); the Find panel is owned by its window (`_openWins[w].find`, re-hosted on activation, removed with
the window - legacy :947-955, `tabFindWindowHashMap`); the zoom filter lives on the window entry. Deleted: the global `_zoomFilter` and its two resets,
`keepZoom`, two `!(_zoomFilter && ...)` guards, the single-panel remove. The witness's own fault (a stale form id on windows with no inline form) was fixed in
the witness, not the host. `erp/sw.js` v1165.
| W-ZOOM-REOPEN, N from the dictionary (373 windows with a header tab; 178 zoomable; 21 high-volume, 42 transaction menu windows) | before (main page) | after |
|---|---|---|
| i find / initial / record (builder, full sweep) | 161 / 0 / 50 of 178 | 178 / 178 / 178 |
| ii steps / again / owned (builder, full sweep) | 161 / 178 of 178, 0 of 21 | 178 / 178 of 178, 21 of 21 |
| iii menu Find first, once / iv only current rows (legacy behaviour, unchanged) | 21/21, 42/42 | 21/21, 42/42 |
| coordinator, every 5th window after the last merge | | i 36/36/36, ii 36/36 + owned 5/5, iii 5/5, iv 9/9 - all PASS |
Mutants (coordinator's): `§ZOOMREOPEN-MUTANTS killed=4/4`; W-DOOR-DROP `killed=14/14`, `PASS judged=72` (D2 now also asserts no Find panel over the form).
Regressions (builder, each red re-run on main): 10 witnesses red the SAME way on main (not this change - e.g. `poc_zoom_across_hba` 5/17 both,
`witness_udp3_find_engine` better-sqlite3 missing); `witness_udp4_initial_query` read 61/62 once on the branch - coordinator re-ran: **62/62 twice on the
branch and on main** (a live count drift); `poc_window_sweep_live` and `witness_toolbar_requests` time out at 600 s on both (not judged).
Design notes kept (state them if a parity run differs): (a) a menu click on an already-open ZOOMED window keeps its zoom (legacy opens a second, unfiltered
window); (b) an unanswered initial Find of a window switched away and back stays over its rendered grid; (c) re-zoom drops that window's pending Find.

### 36.4 RESULT 2026-11-29 - R-B (merged figures + units) is a NO-OP on the commercial documents: NOT merged (bim-ootb #3558 stays DRAFT; Sonnet builder)
| Count (builder; baseline main `9c560f27`) | (a) this machine, 164 | (b) public, 90 |
|---|---|---|
| tables with a number column (all / commercial) | 24 -> 32 / unchanged (the 8 are reports and drawings) | 25 -> 25 |
| ADD UP (all / commercial) | **8 -> 7** / 6 -> 6 | 9 -> 9 / 6 -> 6 |
| pre-fill proved | 0 -> 0 | 0 -> 0 |
| figures split / units kept / merged kept as text | 423 / 1 / 18 | 4 / 4 / 18 |
**Why not merged (§36's own rule):** no headline count moved, and a table that added up stopped (two copies of one statement: its old ADD_UP rested on a
one-row SUM in ONE of three number columns; the split makes it three columns and the half-columns rule drops it to INCONCLUSIVE - the old verdict was
scope-blind, which is R-C's to fix, not a reason to hide the split). Witnesses were green (`§SREAD-VERDICT PASS judged=80` `killed=19/19`, `§PDFWR PASS
judged=120` `killed=24/24`); the branch is kept for R-C / R-D to reuse: the band cut (all-or-nothing per band), the unit table (case-exact), and **a unit must
agree between a column's rows and its total** (found by the builder: a German invoice's "1 Stk" equal to its bare "1,00" net total made a false "total wrong"
and a spurious pre-fill).
**Found (writer, pre-existing, open):** editing one of two same-width cells in a CENTRED column (`20 Stk` -> `3 Stk`) writes the line correctly but `alignOf`
breaks the tie to the right, the new text sits ~2 pt off centre and the column stops reading as numbers on the next read.
**What blocks pre-fill (builder's count, commercial tables on page 1; (a) 13, (b) 39):** no number column 5 / 22; a number column but no total 2 / 11;
**a PROVED total but no quantity x price 6 / 6** - of those 12, none has two other fully numeric columns in the summed rows: the quantities are read as codes
(bare digits outside a number column) and a column of single digits is never a number column (equal left and right edges). That is the nearest lever.

### 36.5 SPEC 2026-11-29 - R-D: quantity x price PROVES the quantity and price columns (before code)
**Rule (arithmetic, not alignment):** in the rows of a block whose total is PROVED (a SUM that held), a column of bare figures (digits, the page's style,
optionally a unit) that the reader typed as codes or that failed the alignment test becomes a number column when, together with ONE other column, its
product equals the summed (amount) column on EVERY row of the block where all three are printed, to the amount's decimals (half-up), on >= 2 rows, with no
factor equal to 1 on every row (a column of 1s proves nothing). Symmetric: the page still does not say which is quantity and which is price (the marks ask).
The relation is a ROW formula with a PRODUCT term (`E = C x D`), followed by §30's totals-follow: editing a quantity moves its line amount, then the subtotal
and the total, in ONE writer call, exact decimals. A block where the product fails on any row is not proved (no repair). Nothing changes in a block with no
proved total.
**Measure + witness:** as §36 (both corpora, baseline = main at the time, the guard: no ADD_UP lost, no sheet changed where not reached, no unmarked cell
changed by page POSITION) with the **pre-fill count as the headline** - R-D is judged by whether `DoorMarks.suggest` proves a real file. Claims: a
single-digit quantity column proved by the product; a product that fails on one row proves nothing; a column of 1s proves nothing; a quantity edit follows to
the amount, subtotal and total (poppler reads all four); a mutant per rule. NO-OP is reported, not merged.

### 36.6 RESULT 2026-11-29 - R-D (quantity x price) is a NO-OP on both corpora: NOT merged (bim-ootb #3559 stays DRAFT); THE READER LEVERS STOP HERE
Built and witnessed (`§SREAD-VERDICT PASS judged=77` `killed=20/20`; `§PDFWR-VERDICT PASS judged=121` `killed=25/25`: a quantity edit 2 -> 4 moves the line
amount and the total in one writer call, poppler reads both, half-up rounding, a product that did not hold is never followed). Positive control on made
invoices: pre-fill 0 -> 2. **On the real corpora: pre-fill 0 -> 0, proved products 0, every other count unchanged, the guard all zero.**
**§36.4's premise was WRONG (the coordinator's reading, retracted):** quantities are not "read as codes" on these files. Of the 12 commercial tables with a
proved total: 3 + 2 prove only the subtotal / tax stack (fewer than 2 line rows), 3 + 4 have no second figure column in the summed rows. Asked without the
proved-block rule at all - does ANY column pair multiply to a third on all figure rows - it holds on **0 of 13** commercial tables here and **1 of 39** public.
**What this says (coordinator):** arithmetic alone will not pre-fill real invoices on this evidence - R-C (a SUM over line rows split by description rows)
could at most reach the 5 subtotal-stack tables, and R-D after it ~1 file. The lane's promise does not rest on pre-fill: the owner's ruling (§34) is that
the user MARKS the file and the ERP opens it as its document. So the real question is the one never measured: **does marking by hand reach "Ready" on real
invoices, and is the draft then right?** -> §37. Kept on the drafts for later use: R-B's unit table + unit agreement (#3558), R-D's `PROD` formula and
`decMulRound` follow (#3559). Open (writer, both builders): `alignOf` breaks a tie to the right, so a CENTRED column of equal-width cells is rewritten
right-aligned and stops reading as numbers; a proved quantity column with no decimals refuses a typed `2.5`.

## 37. Does MARKING BY HAND reach "Ready" on real invoices, and is the ERP draft right? (spec 2026-11-29, before code; build order 2)
**The oracle (EXTRACT, not invented):** a ZUGFeRD / Factur-X PDF carries its own invoice as XML inside the file (CII: seller / buyer name, invoice number,
issue date, currency, each line's name, quantity, unit price, line amount; the totals). 77 of the 90 public files (§36.1) are such files. For each, the
witness reads the XML (the attachment inside the PDF, via the PDF reader the page already has - no new library unless the page lacks one), finds the PRINTED
cell of each XML value on page 1 (same value in the page's style, §36.2), and presses the marks the way a user would (role, then that cell) through the
page's own `DoorMarks` API - the IDEAL hand-marking. Values it cannot find printed are counted by role, never guessed.
**Counts (per file, by the first reason it stops):** XML not found / a role's value not printed on page 1 / lines on more than one page / the page's verdict
names a problem (its own words, grouped) / **Ready**. For the Ready ones: the marked PDF dropped on the ERP (as `witness_door_drop.js` does, local) ->
drafted or refused (the refusal's words); for each draft, its header (partner name, number, date, currency, grand total) and lines (quantity, price,
amount) compared field by field against the XML -> **draft equals the file's own XML** count. The 13 other public files and this machine's PDFs have no
oracle and are not counted here (no invented marks).
**Witness:** `pdf/tests/witness_hand_marks_oracle.js` (W-HAND-MARKS): the counts above as § lines; a control (a made ZUGFeRD-style file whose XML and page
agree -> Ready, drafted, equal) and two mutants (a mark pressed on the wrong cell -> not equal; the XML's total changed -> the draft is NOT reported equal).
It changes no product code; any product fault it finds is reported with its count, fixed only in a separate slice with its own spec section.

### 37.1 RESULT 2026-11-29 - hand-marking reaches "Ready" on 2 of 70 real invoices (bim-ootb #3560 `29d9af8d`, W-HAND-MARKS; Sonnet builder; coordinator re-ran: identical)
`pdf/tests/witness_hand_marks_oracle.js` reads the XML inside each public file with the page's own `pdf_open.js` (pdf.js `getAttachments()`; CII incl.
ZUGFeRD 1.0, and UBL), marks every value that a WHOLE cell of page 1 prints through the page's own `DoorMarks`, drops the Ready ones on the local ERP and
compares the draft with the XML. `§HANDMARKS-VERDICT PASS judged=78`; control drafted and equal; `§HANDMARKS-MUTANTS killed=4/4` (quantity and price pressed
on each other's column, number pressed on the date, the XML total changed, the XML currency changed). ~70 s, headless, 0 requests to other hosts.
| 90 public files: 20 carry no XML (no oracle); **70 do** (69 CII, 1 UBL). First stop of the 70: | files |
|---|---|
| page 1 holds no table the reader reads (the lines are on a later page) | 37 |
| lines on more than one page | 16 |
| the XML has no line items (MINIMUM / BASIC-WL profile) | 4 |
| date not its own cell (3 inside a longer cell, 1 two-digit year) / partner not one cell (2 split over two cells, 1 inside a longer cell) | 4 / 3 |
| quantity merged with other figures / quantity with a unit (`20 Stk`) / no line row found | 2 / 1 / 1 |
| **Ready** | **2** (both one-line EUR 1.00 test invoices) |
Not printed as their own cell (optional roles, of 70): **number 28** (e.g. "Nr. 471102 vom 15.11.2024"), **country 28** (always inside an address line),
subtotal 25, total 26, currency 6. **ERP, the 2 Ready files:** as they are -> both REFUSED "Invalid Country, No BPartner" (the country is never a cell, so a
new partner cannot be made from a real invoice; the products were created before the stop - §29.10's legacy order, said in the refusal); with the partner
already in the books -> both drafted In Progress, **equal to the XML on every marked field, 2 of 2; on every field 0 of 2** (the number was inside a longer
cell, unmarked, so the ERP minted its own). Tax, several lines and discounts were never reached on a real file. The page's own verdict never named a problem
(all stops came before it). Partner as buyer (`HM_KIND=customer`): the same 2 Ready.
**What it says - the build order by COUNT (coordinator):**
1. ✅ DONE 2026-12-02 (§50, slices A-C; bim-ootb #3588 #3589): **Marks on page 2+** (and lines that run across pages) - built and live, but §50.8 MEASURED that it does not move Ready (still 2 of 70): the next wall is the quantity with a unit (38 of the 50 it unblocked). 53 of 70 stopped there - by far the largest gate.
2. **Mark a PART of a cell** (press a value inside a longer printed line): unblocks the number (28 - else no draft ever equals its file), the country (28 -
   else no new partner from a real invoice), and date / partner (4).
3. Quantity with a unit / merged figures (R-B's parts on #3558 are reusable): 3 on page 1, 18 more once later pages are marked.
4. Small: a partner split over two cells (2), a two-digit year (1).
**An observation for the owner (not decided, §33 said "Factur-X is a later INPUT"):** 70 of these 90 real invoices already carry the whole invoice as XML
inside the PDF - the drop could draft from that XML with NO marking, and §37's comparison would then be exact by construction. Whether to move that ahead
of 1-2 above is the owner's call (Malaysia's MyInvois is its own e-invoice format; the public set is German).

## 38. The PDF page as a STANDALONE product: fix what it claims, test what a user meets (owner 2026-11-29: "Yes proceed"; spec before code)
The owner asked what is pending for the PDF editor to stand alone; the coordinator's answer (from §30.4, §36.4, §36.6, §26.3, the Open list): (1) faults in
what the page already claims, (2) what a user meets that was never tested, then (3) organise / fill / sign (P3) and (4) the guide. This section is (1) + (2),
four slices, each its own builder, worktree and DRAFT PR; (3) and (4) get their own sections after.
**Slice A - two writer faults (`pdf/pdf_write.js`, `pdf/report_reader.js` if the cause is there).**
- A1 **centred column:** a column whose cells share a CENTRE (and not an edge) is centred; an edited cell is written centred on its old centre, so the next
  read finds the same column numeric. Today `alignOf` breaks the tie of equal-width cells to the RIGHT (§36.4: `20 Stk` -> `3 Stk` sits ~2 pt off and the
  column stops reading as numbers). Decide alignment from the column's cells of DIFFERENT widths where any exist; a column of equal-width cells is centred
  only if the reader's band says so (its centres agree within the band tolerance and its edges do not); otherwise today's rule, stated in the log.
- A2 **more decimals than the column prints:** a typed `2.5` in a column that prints `2` is written as typed (`2.5`), as a spreadsheet shows what was
  typed; a followed total whose EXACT value needs more decimals than its own column prints is refused by name (`needs-more-decimals`: "B10 would be 12.375;
  its column prints 2 decimals") - never rounded silently. The red "font not same" box on a followed total (§30.4) stays: hiding a font change is worse.
- Witness: claims in `witness_pdf_write.js` (+ the page witness `witness_edit_sheet.js` for A1 through the real page), poppler re-read, a mutant per rule.
**Slice B - three real-file faults not yet understood (investigate FIRST, the cause stated in a § line before any fix).** B1 one real hybrid PDF refused
"object stream 2652 is missing" (§26.3); B2 `witness_pdf_mobile.js` U6 on two real multi-page files: "page 3 on screen, Read as sheet read page 2"; B3 the
Thai title of the sample report draws clipped at its top. B1/B2 use the owner's PDFs by COUNT only (`PDFM_LIST`, §17) - never a name or content in git. Each:
cause, fix, the old engine pinned to a commit vs the new over every PDF on this machine by count (no file newly refused, no edit changed elsewhere), poppler
and ghostscript read the result.
**Slice C - the lane's checks can fail for what they name, and run in CI.** C1 `witness_edit_sheet.js` mutant sweep: `one-sheet-only` points at text that
left `pdf/index.html` with #3546 (re-point it at the code that now owns that rule); `open-race` is killed only by timing (make the race deterministic in the
witness - a held response, not a sleep) -> 18/18 on three runs in a row. C2 the node-only witnesses of this lane (`witness_sheet_reader.js`,
`witness_pdf_write.js`, `witness_pdfed_p0.js`, `witness_pdf_history.js`) join the CI fast tier the way the existing 40 do (`CI-TIER` list), with their run
time stated; a planted red proves CI goes red.
**Slice D - what a standalone user meets, never tested.** D1 **password-locked PDFs:** the page asks for the password (pdf.js), shows and reads the file;
an EDIT of an encrypted file is refused by name ("this PDF is password-protected: saving an edit would remove its protection") - our writer writes no
encryption (PDF_EDITOR.md §3, G11). Fixtures made by a real tool on this machine (LibreOffice's PDF export with an open password), not hand-made bytes.
D2 **the saved .xlsx in a real spreadsheet program:** LibreOffice is installed here (`soffice`): a Download .xlsx of the sample and of a marked file opened
headless (`soffice --headless --convert-to csv` per sheet, or its macro), the figures, the formulas' results and the hidden sheets' presence compared with
the page; WPS (`/snap/bin/wps-office.et`) only if it can run headless (else stated, not faked). D3 **marking on a phone:** the marks panel driven through a
phone viewport with touch events (as `witness_pdf_mobile.js` does), the sample marked to "Ready", the download carries the same marks as on a desktop.
**Done = each slice's witness green locally AND on the live site where it has a live switch, re-run by the coordinator, results under this section.**

### 38.1 RESULTS 2026-11-29 - slices B, C, D merged (coordinator re-ran each; slice A still building)
**C - the lane's checks can fail for what they name, and run in CI (bim-ootb #3561 `da264ae4`).** `one-sheet-only` re-pointed at `pdf/index.html` ~479 (the
`_door_tags` clause #3546 added); `open-race` made deterministic (the big file's read held on a controlled promise, released late; new check `H9
late-read-superseded`): coordinator `§EDSHEET-MUTANTS killed=18/18`, `§EDSHEET-VERDICT PASS judged=73`. The four node witnesses joined `tests/ci_fast_tier.json`
(appended, not regenerated - a regeneration would add ~95 unprobed witnesses and DROP `witness_pdf_write.js`, which is over the 10 s cutoff and listed by
hand: a pin mechanism in `scripts/gen_ci_tier.js` is open). CI run 46251982165: `§CI_TIER_RESULT listed=44 green=44`, the four at 0.5 / 14.5 / 0.7 / 2.2 s; a
planted red turns the tier red. **Found only on the real runner:** its ghostscript 10.06 writes xref STREAMS by default, so two witnesses' gs-made copies
crashed (`-dCompatibilityLevel=1.4` added); a `ci.yml` step installs poppler + ghostscript if missing.
**B - three real-file faults (bim-ootb #3563 `ea9e451e`; twin bim-compiler #1470).** B1 CAUSE: a stale `/XRefStm` whose 15,681 type-2 rows name 32 object
streams the file does not hold (their own rows are free), only `/StructTreeRoot` points in; FIX `pdf/pdf_write.js` `load()` `/*MUT-DEADSTM*/` - rows of a
dead stream read as null, a LIVE unreadable stream still refused. Old (`29d9af8d`) vs new over 293 distinct PDFs on this machine (counts only): writable
after a one-word edit 200 -> 201, newly refused 0, page / sheet / run changed 0, all 200 old outputs byte-identical; poppler / ghostscript read the new one
silently. Coordinator: `§PDFWR-VERDICT PASS judged=116` `killed=24/24`. B2 CAUSE: `track()` took the middle of `#pages` clipped to the screen, ignoring the
sticky toolbar (99 px), so on 3 landscape pages at 390 px wide the middle fell in the gap above page 3; FIX `pdf/index.html` `track()` `/*MUT-TRACKHDR*/`;
the three real files: old U6 fails 3 of 3, new 0 (coordinator, same list); a made 3-landscape file now always runs, mutant killed. B3 CAUSE: pdfkit puts a
run's baseline at y + THAT font's ascender; Noto Sans Thai (1061/1000 em) vs Liberation Sans (905) put Thai runs 2.2 pt low at 14 pt - the clip cut the
FOOT (not the top, as §38 said); FIX `erp/overlay/ninja/ninja_pdf.js` + its bim-compiler twin `build/erp/ninja_pdf.js` (#1470): each run lifted onto the
Latin baseline (`runsOnLatinBaseline=` in `§NINJA_PDF`). Coordinator: `§NINJAPDF-C5 PASS` (Thai ink kept 0.996, was 0.735; baseline difference 0 pt),
N6 ONE ENGINE PASS against #1470, `killed=8/8`.
**Pre-existing, re-checked on main `29d9af8d` by the coordinator (NOT this work):** `witness_ninja_pdf` N3 FAIL judged=7 failed=3 identical on main (older
than §30 totals-follow); `witness_pdf_mobile` M1 (first page painted within 3 s on a phone) fails on the big real files on the OLD page too (3.3-5.1 s).
**Open from B:** the committed sample `pdf/corpus/trial_balance_th.pdf` was NOT regenerated (a binary; writer / reader witnesses pin its positions) - the
live sample keeps the old Thai baseline until the owner says to replace it; "(Trial Balance)", the Latin half of the sample title, is clipped by its column
(Excel would overflow it into the empty neighbour cells).
**D - what a standalone user meets (bim-ootb #3562 `ee9e3c19`).** New `pdf/tests/witness_pdf_standalone.js`; coordinator: `§PDFSTANDALONE-VERDICT PASS
judged=30 failed=0`, `killed=7/7`. D1: the page asks for the password in the page (Cancel lets the file go, a wrong one is said), shows it, "Read as
sheet" equals its unlocked twin, an EDIT is refused in §38's words, Download of an unedited locked file returns its exact bytes (still encrypted); an
owner-password-only file too; fixtures made by LibreOffice Writer's PDF export at test time. D2: the saved .xlsx (sample report with formulas, sample
invoice, marked invoice) read by LibreOffice 24.2.7.2: figures, texts and RECALCULATED formula results equal the page's sheet; `_door_source`,
`_door_history`, `_door_tags` present and hidden; the history re-joined verifies. D3: 390x844 touch-only phone marks the sample to Ready; its marks are
byte-equal to the desktop run's. WPS: not judged (no headless mode here). **This machine has LibreOffice Writer + Math but NOT Calc** (the lane's earlier
note "not installed" was right for Calc): D2 runs on a private Calc overlay in `/tmp/lo_calc_overlay` made by `pdf/tests/lo_calc_overlay.sh` (same 24.2.7
packages, no root) - not durable; the permanent fix is `sudo apt install libreoffice-calc` (the owner's machine). Without Calc D2 prints INCONCLUSIVE.

### 38.2 RESULT 2026-11-29 - slice A merged, LIVE; §38 (1)+(2) DONE (bim-ootb #3564 `294a3538`; coordinator re-ran, local and live)
A1 CAUSE: `alignOf` (`pdf/pdf_write.js`) judged only a column's NUMBER cells; cells of one width share left, right and centre, so the tie went right. FIX:
when the number cells cannot decide, the whole band decides (centre only if more cells share a centre than either edge, strictly); a tie keeps today's
rule and is logged `§PDF_WRITE-ALIGN ... basis=cells|band|tie`. A2 CAUSE: `printLike` refused any figure with more decimals than its column. FIX (narrowed
by the builder, kept by the coordinator): a TYPED figure in a column that prints NO decimals is written as typed (`2.5`); a column that prints 2 still refuses
a typed `1.234` (never rounded - `witness_pdf_write_page.js` `refuse-decimals` stays); a followed total needing more decimals is refused
`needs-more-decimals` ("B7 would be 50.5; its column prints no decimals"), bytes unchanged.
Coordinator, after merging main: `§PDFWR-VERDICT PASS judged=126` `killed=29/29` (A's band mutant renumbered M29 - B had taken M24); `§EDSHEET-VERDICT PASS
judged=75 mutants=19/19` (E3H: centre 210.00 -> 210.00, right 250.00 -> 250.00); `§SREAD` 64 13/13; `§PDFWP` 22; `§PDFSTANDALONE` 30; `§PDFMARKS` 55.
**LIVE** (`EDSHEET_URL=https://red1oon.github.io/bim-ootb/pdf/`): `§EDSHEET-VERDICT PASS judged=75`, E3H PASS. Real files (builder): reader counts
unchanged on both corpora, guard all zero; on this machine 94 cells in 11 files now judged centred, 14 editable - the new engine keeps the centre on 14 of
14, the old on 0. **Slice D LIVE:** `§PDFSTANDALONE-VERDICT PASS-PARTIAL judged=30 failed=0` (mutants local-only).
**Deploy note (cost 20 min today):** bim-ootb's bot auto-merge is a `GITHUB_TOKEN` push, which starts NO workflow - so #3562, #3563, #3564 were merged but not
deployed until `gh workflow run deploy-pages.yml --ref main` (the workflow's own comment says so). After a bot merge, dispatch the deploy, then judge live.

## 39. Owner answers 2026-11-29 + the Excel overflow rule for the report engine (spec before code)
Owner, verbatim, to the four questions of §38.2: *"1. Note in user guide as part of pre-requisite. Here /tmp is fine. 2. Need not regenerate. 3. Follow
Excel convention. 4. Explain what embedded XML is about. Follow your advice."* So: (1) the guide lists a spreadsheet program as a prerequisite (LibreOffice
Calc, not Writer alone, opens the .xlsx) and this machine keeps its `/tmp` Calc overlay; (2) `pdf/corpus/trial_balance_th.pdf` stays as committed; (3) this
section; (4) §40.
**Rule (Excel's own convention, for the report engine `erp/overlay/ninja/ninja_pdf.js` + its twin bim-compiler `build/erp/ninja_pdf.js`):** a TEXT cell
whose text is wider than its cell runs into the neighbouring cells while they are EMPTY (no value at all; a cell holding an empty string or a space is not
empty and stops it): left-aligned (and general-aligned text) runs to the right, right-aligned to the left, centred to both sides equally (it stops at the
first non-empty cell on either side and is then clipped there). It never runs past the sheet's printed range or a page edge. NUMBERS never overflow (they
keep today's `overflowNumbers` rule); wrap-text, merged, fill and justify cells keep today's behaviour. Borders and fills of the neighbours are drawn as
before; only the text runs over. `§NINJA_PDF` gains `textOverflow=N` (cells that ran over).
**Witness (`erp/tests/witness_ninja_pdf.js`):** the sample report's title prints whole - poppler reads "(Trial Balance)" and the ink of the title lies
inside the row; a text next to a non-empty cell is still clipped at its own cell; right-aligned runs left; centred runs both ways; a number never runs
over; N1 (144 cells, same address, ADDS_UP), N2, N6 ONE ENGINE and C5 stay green; a mutant per rule. The committed sample PDF is NOT regenerated (owner).

## 40. A PDF that carries its own invoice data: draft from it (owner 2026-11-29: "Follow your advice"; spec before code)
**What it is (for the owner):** an e-invoice in the European format (Factur-X in France, ZUGFeRD in Germany, both the EN 16931 standard) is a normal PDF
with a second file tucked inside it - a small data file (XML) that lists the same invoice for a computer: seller, buyer, number, date, currency, every line
(item, quantity, price, amount), tax and totals. A person sees only the page; the data file rides along invisibly. In those countries the data file IS the
invoice by law. 70 of the 90 public invoices (§37.1) carry one. **Advice (coordinator, now the rule):** when a dropped PDF carries such a data file, the ERP
drafts from THE DATA, not from marks - nothing to mark, no guessing, the exact numbers; marks stay the way for the PDFs that carry none. (Malaysia's
MyInvois is different: an invoice is SUBMITTED to LHDN as UBL XML or JSON and the PDF a customer receives carries a QR code to it, usually not the data
inside; a dropped MyInvois UBL file is a later slice, not this one.)
**Rules.** (1) The drop looks for an embedded CII (Factur-X / ZUGFeRD 1 and 2) or UBL invoice (`pdf_open.js` attachments, as W-HAND-MARKS reads them).
(2) A profile with no lines (MINIMUM, BASIC WL) is refused in words: "This invoice's data has no lines; mark it on the PDF page." (3) The data must add up by
its OWN arithmetic (each line = quantity x price within its rounding; lines = net total; net + tax = grand total, as EN 16931's business rules state) -
otherwise refused naming the first rule that fails; the printed page is not re-read for the numbers (the data is the invoice), but its file is attached.
(4) Which side: if the BUYER's name or VAT id is our client / organisation's -> a supplier (purchase) invoice; if the SELLER's -> a customer (sales) invoice;
if neither -> refused in words ("This invoice is between <seller> and <buyer>; neither is <our org>"). The window is the dictionary's for that kind, as today.
(5) The partner, the invoice number, the date, the currency, each line and the country of a NEW partner come from the data (this is what blocked the 2
Ready files in §37.1: the country and the number were never cells); master data on the fly keeps its OK dialog (§29.6). (6) A file with marks AND data: the
data wins; any marked field that disagrees with it is refused by name. (7) Everything else as the PDF drop today: a draft, In Progress, nothing posted.
**Witness `erp/tests/witness_xml_drop.js` (W-XML-DROP):** over the 70 public files with data (`/tmp/wt-reader-ra/corpus_public/`; the 90-file manifest
re-downloads it): counts of drafted / refused by reason; for each draft, header and lines compared field by field with the data ("draft equals data" count,
differing fields named). Controls: a made Factur-X file -> drafted, equal. Mutants: the data's grand total changed (arithmetic refused), seller and buyer
swapped (the other side, or refused), a line dropped (not equal), the side rule off. The coordinator re-runs it local and live.

### 39.1 RESULT 2026-11-29 - the report engine follows Excel's overflow convention, LIVE (bim-ootb #3565 `1f472831`, twin bim-compiler #1476; Sonnet builder; coordinator re-ran)
`erp/overlay/ninja/ninja_pdf.js` (== `build/erp/ninja_pdf.js`, byte-identical): a text cell wider than its box runs into EMPTY neighbours on its row (left /
general -> right, right-aligned -> left, centred -> both, each side stopping at the first non-empty cell; an empty string, a space, a merged cell or a
hidden column holding a value stop it; never past the printed range); numbers keep `#`; wrap / merged / fill / justify / distributed / centerContinuous
unchanged; `§NINJA_PDF textOverflow=N`. Sources: Microsoft Learn "Format Cells" (alignment kinds); the spill-until-non-empty rule only in Microsoft Q&A
volunteer answers; "centred spills both ways" is §39's wording (no Microsoft page found) - stated, not claimed as Microsoft's.
Coordinator: `§NINJAPDF-MUTANTS killed=19/19` (M9-M19 one per rule), O1-O9 PASS, N1 (144 cells; poppler reads "งบทดลอง (Trial Balance)"; "Read as sheet"
144 cells, no phantom), N6 against #1476 PASS; LIVE N1 PASS; N6 on merged main PASS (`NINJAPDF_NODE_ONLY=1`, after fetching bim-compiler - a stale local
`origin/master` made it FAIL once: fetch before judging N6). N3 FAIL / N4 INCONCLUSIVE pre-existing (§38.1). The committed sample PDF NOT regenerated (owner).

### 40.1 RESULT 2026-11-30 - a PDF carrying its own invoice data is drafted from it (bim-ootb #3567 `67e128e7`; Sonnet builder; coordinator re-ran)
ONE reader `pdf/invoice_xml.js` (CII 2.x, ZUGFeRD 1.0, UBL; lifted from W-HAND-MARKS, whose copy is deleted - a claim proves one `xmlTree` in pdf/ + erp/);
`pdf/door_xml.js` the rules; `erp/overlay/door_drop.js` looks for the data first, then the SAME runner, OK dialog, Import Invoice and draft.
| 90 public files: 70 carry data (69 CII, 1 UBL). The data's own verdict (EN 16931) | files |
|---|---|
| sound | 47 |
| refused in words: no lines 4 · a negative total 5 · line allowance / charge 5 · document allowance / charge 5 · line net != qty x price (BT-131) 3 · no net price 1 | 23 |
| the 47 sound ones dropped on the demo org as it is -> "This invoice is between X and Y; neither is GardenWorld (HQ)." | 47 / 47 |
| with our org set to the buyer (purchase) / the seller (sales), through the ERP's own save path, per file: drafted | 44 / 44 (3 refused per side: 2 files whose two parties share one VAT id, 1 taxi invoice of 6.5 km that legacy's unit rounds to 7) |
| **draft equals the data on every field judged, except the tax total** | **44 / 44 per side** |
| ... and the grand total too | 8 / 44 (the other 36: the draft carries the BOOKS' tax - legacy computes it from its tax rules; the draft says so in words) |
Every draft In Progress, Posted N, 0 Fact_Acct, the file attached. A NEW partner in a country with regions (DE, AT, ES, US) is refused by legacy's own
"Invalid Region" (`ImportInvoice.java:394-403`) unless the data carries the region (BT-39) - mirrored, not softened (twin rule); with the partner already
in the books: 42 / 43 and 44 / 45 drafted. Side rule: the buyer's or seller's name or VAT id against `AD_Client.Name`, `AD_Org.Name`, `AD_OrgInfo.TaxID`.
Coordinator: `§XMLDROP-VERDICT PASS judged=57` `killed=8/8` (data not used, arithmetic off, side rule off, a line dropped, marks not compared, number,
currency, country not taken); data mutants: total changed -> refused naming BR-CO-15, seller / buyer swapped -> the other side, a line dropped -> BR-CO-10;
W-DOOR-DROP `PASS judged=72` `killed=14/14`; W-HAND-MARKS `PASS judged=78` 4/4 (it now replaces the data file in its marked page, else the data wins);
W-SHEET-DOOR 44, W-IMPORT-INVOICE 64 PASS. **EN 16931 rule ids** were written by the builder from memory; the coordinator checked BR-CO-10 / -13 / -15 / -16
against Peppol's published rule pages (docs.peppol.eu, BR-CO-10, BR-CO-13; the Peppol Japan rule set for -15 / -16) - they agree; the base CEN text
itself was not read. **Open:** allowances / charges are refused, not carried (10 of 70); unit-of-measure mapping (1); a dropped bare UBL / MyInvois file;
the books' tax vs the data's (a supplier invoice's tax should probably be the DATA's - needs the owner or the parallel-run oracle before changing).
**LIVE (coordinator, after the deploy of `67e128e7`):** `XD_BASE=https://red1oon.github.io/bim-ootb/ XD_PAR=1 XD_LIMIT=6` -> `§XMLDROP-VERDICT PASS
judged=57 failed=0`, purchase 2 / 2 and sales 2 / 2 drafted and equal to the data except the books' tax, `requestsToOtherHosts=0`. **Run live
witnesses ONE ERP at a time:** the first live run with the default parallelism booted several ERPs at once (~550 requests each) and GitHub Pages answered
`429 Too Many Requests` for minutes - the drops then failed "pdf.min.js could not be loaded" (the limit, not the page).

## 41. ORGANISE on the PDF page - industry convention (owner 2026-11-30: "Proceed with organise tools after these land - follow industry practive / convention"; spec before code)
The 8 Organize / Edit tools of the yardstick (`PDF_EDITOR.md` §2, iLovePDF): Merge, Split, Remove pages, Extract pages, Organize (reorder, delete, add),
Rotate, Crop, Add page numbers. **Convention** = what iLovePDF, Adobe Acrobat's "Organize Pages" and PDF Arranger all do (their PUBLIC behaviour only - copy
no code or artwork, PDF_EDITOR §1). Two slices: **41-A** (this order, one builder): organise mode + reorder / rotate / delete / insert blank / extract / split
/ merge; **41-B** (after A lands): crop + page numbers.
**The screen (convention).** An **Organise** button in the page's bar opens a GRID of page thumbnails (rendered by pdf.js on demand, released off screen -
CLAUDE.md perf budget); the editor view comes back with **Done**. Select a page by click; **Shift**-click a range; **Ctrl/Cmd**-click to add or remove one;
**Ctrl/Cmd+A** all; on touch, tap to select and long-press to drag. Each thumbnail on hover / focus shows **Rotate left**, **Rotate right**, **Delete**; the
bar above the grid acts on the selection: Rotate left / right, Delete, **Extract** (the selected pages become a new PDF), **Split...**, **Add PDF** (merge),
**Insert blank page** (the size of its neighbour), Undo / Redo (Ctrl+Z / Ctrl+Y, shared with the page's own undo), **Download**. **Drag** a thumbnail (or a
selection) to reorder, with an insertion bar where it will land; the KEYBOARD does the same (focus a page, **Alt+Left / Alt+Right** moves it) - nothing is
mouse-only. Page numbers under each thumbnail, the count in the bar ("12 pages, 3 selected").
**Split... (convention):** three ways, as iLovePDF / Acrobat offer: by RANGES typed as `1-3, 5, 8-` (validated in words: "Page 14 does not exist; this PDF
has 12"), EVERY N pages, or EVERY page; the parts download as ONE `.zip` (`<name>_split.zip`, parts `<name>_pages_1-3.pdf`), or a single part as its PDF.
**Add PDF (merge):** other PDFs are added as more thumbnails (each file's pages in a coloured group, its name on the group), reordered like any page; one
Download gives `<name>_merged.pdf`. Extract gives `<name>_pages_<ranges>.pdf`; organise alone `<name>_organised.pdf`. Nothing is written until Download.
**How it writes (PDF_EDITOR §3, decided 2026-11-27):** **pdf-lib (MIT)**, vendored as its own UNMODIFIED file with its licence beside it, loaded only when
Organise is first used (the page stays light; lazy, then cached for offline by `pdf/sw.js`). Rotation = the page's `/Rotate` (+90 / -90, never re-drawn),
delete / reorder / extract / merge = page copies into the new document; a blank page = an empty page of the neighbour's MediaBox. A password-locked file is
refused in words, as §38 D1 (the page cannot write encryption). The page's own engine (`pdf_write.js`) must be able to EDIT the result again (pdf-lib's
output saved with or without object streams - whichever `pdf_write.js` and poppler both read; measured, stated).
**History and the editor (ours, not in the yardstick):** the history inside the file (`pdf_history.js`) travels to the result and gets ONE entry per
Download naming what was done (pages moved, rotated, removed, inserted, the merged files by their hash, the source pages of an extract / split part); a
part of a split carries the source's history plus its own entry. After organising, the in-place editor and "Read as sheet" work on the result as on any
PDF (its page 1 is the new first page). What pdf-lib cannot carry (the outline / bookmarks, links to other pages, form fields across a merge) is MEASURED
on real files and SAID in the status line when it happens ("The bookmarks of this file were not kept."), never silently lost.
**Witness `pdf/tests/witness_pdf_organise.js` (W-PDF-ORGANISE), through the real page in a headless browser + node checks of the bytes:** per tool, the
result re-read by poppler (`pdfinfo` page count, `pdftotext -f N -l N` per page) equals the arithmetic of the operation against the SOURCE pages' text
(reorder = permutation, rotate = `/Rotate` and poppler's page rotation, delete / extract / split / merge = the named pages in order); ghostscript renders
every page silently; the result opens in `pdf_open.js` and takes an in-place edit (`pdf_write.js`) read back by poppler; history entry present and
verifying; Undo restores the previous page list exactly; keyboard reorder and touch drag do what a mouse drag does; Split's three modes and its range
words; the zip opens (`unzip -t`) with the named parts. Real files: over the PDFs on this machine (COUNT only, §17 privacy) and the public corpus, rotate
one page / extract page 1 / split every page / merge two files -> counts of results that poppler reads with the right page count and text, that ghostscript
renders, that take an edit, and of what was lost (outline, links, fields) - by count, the losses said in words. Mutants: a rotation written as a redraw,
a page dropped silently from a merge, Undo off by one, the range words skipped, the history entry not written, a loss not said. Lazy: before Organise is
pressed the page requests no pdf-lib (resource timing, as §35.1).

### 41.1 SPEC 2026-11-30 - what Organise does with a file's ATTACHMENTS (before merging #3568; owner: "Proceed here till 3rd film")
Found by the builder's real-file run: 71 of the 90 public files lost their attached file through Organise - for an e-invoice that file IS the invoice data
§40 drafts from. **Rule (coordinator):** (1) an Organise that keeps the SAME document - rotate, reorder, delete, insert blank, in any mix, one source file -
writes the result by changing the source in place (pdf-lib on the loaded source, not page copies into a new document), so the document's catalog stays:
its embedded files (`/Names /EmbeddedFiles`), their `/AF` relationship, its XMP `/Metadata`, its outline as far as pdf-lib keeps it; a ZUGFeRD / Factur-X
file stays one (the §40 drop drafts from the organised file - witnessed). (2) Extract, Split and Merge make NEW documents: the attachments are not carried
and the status line says it in words ("The invoice data attached to this file was not kept: it describes the whole document."). (3) Deleting pages of an
e-invoice keeps its data (it is still that invoice) and says so ("The attached invoice data still lists every line."). Witness additions in
W-PDF-ORGANISE: a rotate / reorder / delete of a public ZUGFeRD file keeps its attachment byte for byte and `invoice_xml.js` reads the same invoice; the
organised file dropped on the local ERP drafts the same as the original (W-XML-DROP's comparison); extract / split / merge say the loss; mutant: the
same-document path switched to page copies -> the attachment lost -> FAIL.

### 41.2 RESULT 2026-11-30 - ORGANISE (41-A) merged, LIVE (bim-ootb #3568 `bc9c2f76`; Sonnet builder; coordinator re-ran each step, local + live)
**What the user gets:** Organise in the page's bar -> a grid of page thumbnails with a SIZE control (slider, - / +, Ctrl+wheel, Ctrl+= / Ctrl+- / Ctrl+0;
the default fits the window: 5 per row at 1400 px, 2 on a phone); select (click, Shift, Ctrl/Cmd, Ctrl+A, Space, tap); reorder by drag, Alt+Left/Right, or
long-press; rotate (`/Rotate`, never redrawn), delete, insert blank (the neighbour's size); Extract; Split (ranges `1-3, 5, 8-` with the range words /
every N / every page -> ONE store-only .zip of our own, ~30 lines, CRC-32 per PKWARE APPNOTE); Add PDF (merge); Undo / Redo (Organise's own stack); every
step SAYS what it did ("Rotated page 2 right. 3 pages.", "Undone: removed page 3."); Download; Done. pdf-lib 1.17.1 (MIT) vendored UNMODIFIED at
`pdf/lib/pdf-lib/` (sha256 `0f9a5cad...694f`; the coordinator re-downloaded the npm tarball: integrity and file hash equal), loaded only on the first
press, not precached (lazy kept; offline after one press witnessed); saved with `useObjectStreams:false`.
**§41.1 attachments:** same-document steps change the loaded source in place (`assembleInPlace`), so the attached invoice data, `/AF`, XMP and the outline
stay - 71 of 71 public e-invoices keep their data byte for byte, the organised file drafts in the ERP the same as the original; extract / split / merge
are page copies and say the loss in §41.1's words. **A pdf-lib 1.17.1 defect found and worked around in OUR code:** reading a stream whose `/Length` is an
indirect number, it trims the end-of-line before `endstream` and takes the stream's last data byte with it when that byte is 0x0D - the flate data then
fails its checksum (ghostscript: "ignoring zlib error: incorrect data check"); `repairStreams` puts the byte back from the source; real-file noise 14 -> 0.
| Coordinator's runs | Verdict |
|---|---|
| W-PDF-ORGANISE local, mutants | `§PDFORG-VERDICT PASS-PARTIAL judged=103 failed=0`, `§PDFORG-MUTANTS killed=15/15` (redraw, dropmerge, undooff, norange, nohistory, nosaid, keydead, touchdead, zipcrc, emptysheet, copies, noinvsay, nostatus, zoomdead, eager) |
| W-PDF-ORGANISE `PDFORG_REAL=1` (public 91 + this machine 153 readable, counts only) | `§PDFORG-VERDICT PASS judged=104 failed=0`; rotate / extract / split (757 parts) / merge (137): pages and words right on every result, ghostscript silent, 0 edits lost, 6 owner-password files refused in words |
| engine (node, in the CI tier) | `§PDFORGE-VERDICT PASS judged=27`, `killed=5/5` |
| **LIVE** (`PDFORG_URL`, after the deploy; live `organise.js` == main) | `§PDFORG-VERDICT PASS-PARTIAL judged=100 failed=0` (mutants and O9's ERP half local-only) |
| keep-green | W-PDF-STANDALONE 30 (7/7), W-PDF-MARKS 55, W-EDIT-SHEET 75 (19/19), W-PDF-WRITE 126 (29/29), W-PDFED-PAGE 20, W-PDF-MOBILE 50, W-LOCAL-INSTALL 18, W-XML-DROP node 39 |
**What it lost on real files (page-copy path, said in words):** bookmarks 7 public / 65 machine files, links to other pages 0 / 12 files (356 links),
form fields 0 / 0. **Witness lesson:** the first machine-run "noise" was a 79 MB merge whose ghostscript render outlived the 120 s limit - not a PDF defect;
the pairs now follow the content hash (the same on every run) and a render past 300 s is counted TIMED OUT, never a message. **Next: 41-B crop + page
numbers** (the yardstick's last 2 of these 8 tools). Seen by the film builder, not this slice: the drafted invoice's header Description takes the first
line's text (the import's single Description column feeds header and line - legacy's own staging; parity point, not changed).

## 42. A supplier invoice keeps the TAX printed on it (owner 2026-11-30: "Don't wait on me. Give your advice."; coordinator's advice, now the rule; spec before code)
**Today (§40.1):** a draft from a PDF's own invoice data carries the BOOKS' tax (the import computes it from the books' tax rules), so its grand total equals
the paper on 8 of 44 real e-invoices. **Legacy has the mechanism already** (`ImportInvoice.java`): each staged row may name its tax by `TaxIndicator`
(-> `C_Tax`, :480-488) and carry `TaxAmt`, which then OVERRIDES the computed line tax (`line.setTaxAmt(imp.getTaxAmt())`, :770-772). So no divergence from
legacy: the door fills two columns legacy's own import already reads.
**Rule.** (1) Each line's VAT category and rate from the data (EN 16931 BT-151 / BT-152) choose the books' `C_Tax` with that rate (and, where the books mark it,
that category); exactly one match is required - none: refused in words ("Your books have no tax at 19 %: add it in the Tax window, then drop the file again.");
two or more: refused naming them. (2) Each line's `TaxAmt` = line net x rate, rounded per the currency; the cents the invoice's per-rate VAT total (BG-23,
BT-117) differs from the sum of its lines go on that rate's LAST line, so the draft's tax per rate equals BT-117 and its grand total equals BT-112 exactly.
(3) Sales invoices (ours, issued) are NOT changed by this section - our own tax rules made them. (4) The marks path (no data) is unchanged.
**Witness:** W-XML-DROP's comparison judges the tax and the grand total too ("draft equals data on EVERY field" - today 8 of 44 per side, the purchase side
must reach every sound file whose rates the books hold; the rest refused in the rule's words, counted by reason); a made invoice with two rates and a cent
of breakdown rounding; mutants: TaxAmt not staged (books' tax again), the rounding cent dropped, a missing rate taken as another tax, a sales invoice
changed. The parallel-run oracle (`scripts/bridge/run_all.sh`) judges the same staged rows in legacy when its pilot can run Import Invoice (§29.10 D12L).

## 43. CONCEPT - "a code on the page is data": invoice QR codes (owner 2026-11-30: "Can we also handle the QR code as user may have to when posting such PDF? Is there such a use case? If so, this can be concept feature to prove it versatility for anything else similar."; spec before code)
**The use case (sourced 2026-11-30, see the session's search):** a validated Malaysian e-invoice (MyInvois) carries a QR code whose content is the
portal's validation link `{envbaseurl}/<UUID>/share/<longId>` (LHDN SDK "Get Document" page; EY tax alert 2/2024: the QR validates "the existence and status
of the e-Invoice via the MyInvois Portal"). A buyer posting the supplier's PDF needs that UUID as the validated e-invoice's reference, and should confirm it on
the portal (a QR on paper is not proof by itself; a cancelled invoice gets a new UUID). Elsewhere the QR carries the data ITSELF, readable offline: Saudi
ZATCA (TLV in Base64: seller, VAT no., time, total, VAT), India GST e-invoice (the IRP's signed payload: GSTINs, number, date, total, line count, IRN),
Swiss QR-bill (SIX Implementation Guidelines v2.4: the payment slip), EPC "GiroCode" (a SEPA payment).
**The concept (the same rule as §40):** a code printed on the page is data - read it ON THE DEVICE, check it against the printed page, use it.
(1) **ONE table of formats** (`pdf/code_formats.js`, data rows: name, how to recognise the payload, its parser, the facts it yields, the words to show) - a
new country is a new ROW, no `if (country)` branch; rows at first: MyInvois link, ZATCA TLV, India signed QR (payload decoded, signature NOT verified -
said), Swiss QR-bill, EPC. (2) **PDF page:** every QR code on the page is found (the page drawn by pdf.js, decoded locally - a vendored unmodified
Apache-2.0 / MIT decoder, lazy, or the browser's `BarcodeDetector` where present; no network) and shown in plain words beside it ("MyInvois e-invoice ·
UUID ... · Verify on the MyInvois portal"); a fact that disagrees with the printed page is said ("The QR code says the total is 189.50; the page prints
199.50."). (3) **ERP drop:** the code's facts are used like the embedded data's - the supplier matched by its tax number, the total checked (a mismatch
refused in words); a MyInvois UUID and its verify link go with the draft in the drop's own words and the attached file - NO new column in the books (twin
rule: legacy has none; a Malaysian localisation field is the owner's call later). (4) **Limits, said, never claimed:** validity / cancellation (MyInvois)
and India's signature need an online check - the page offers the link, it does not say "valid"; a QR has no line items, so it checks the header and
total, it does not draft the lines (lines still come from the embedded data or the marks).
**Corpus + witness `pdf/tests/witness_invoice_codes.js` (W-INVOICE-CODES):** PUBLIC sample files of each format (ZATCA's published samples, SIX's QR-bill
examples, the GST portal's samples, LHDN's sample visual representation if published - licence recorded per file, as §36.1's manifest); a MADE file only where
no public one exists, said so. Claims per format: found on the page, decoded, facts equal the format's own example values, the disagreement words on a page
whose print differs, the ERP drop's check and words; the lazy check (no decoder before a page has a code); mutants: a row removed from the table (its code
now "unknown", said), a mismatch not said, the ERP accepting a total the QR contradicts, the page claiming "valid".
**Order:** after §42 (supplier tax) merges - both touch the ERP drop.

## 44. A README button: offline install, the important links, prior art and credentials (owner 2026-11-30: "Put a README button that also gives how to install for fully offline use and links to important usage such as installing iDempiere. Also prior art credentials."; spec before code)
**Where:** a **README** button in the shared bar of the PDF page and Sheet history (beside the lightbulb that opens the guide). NOT in the ERP's own window:
the Kernel ERP is the legacy twin in look and feel (CLAUDE.md TWIN CARDINAL RULE) - the README links to the ERP instead. It opens an in-page panel (Escape /
Close), works with the network OFF, and its text is ONE source: `pdf/README.md` rendered in the page by a small renderer of our own (headings, lists,
links, code) - the same file GitHub shows; no second copy of the words.
**What it says (each part from a source in the tree or a link that answers; nothing invented):**
1. **What this is** - one paragraph: the PDF page, Sheet history, the Kernel ERP; nothing uploaded.
2. **Use it with no internet** - (a) after ONE online visit the pages keep working offline (their service workers; "Install app" in the browser's menu
   where the browser offers it); (b) **fully offline / air-gapped**: download the files once (ZIP or `git clone --depth 1`), start a small local web server
   (Python or Node, the existing steps), open `http://127.0.0.1:8000/pdf/` - what works and what does not (the existing sections), proven by W-LOCAL-INSTALL.
3. **What you need** - a current browser; a spreadsheet program for the `.xlsx` (Excel, LibreOffice Calc - not Writer alone - or WPS), as the guide says.
4. **Important links** - the guide (PdfPageGuide), the ERP user guide, the live pages, and **iDempiere itself**: the Kernel ERP is a browser twin of
   iDempiere; to run the real iDempiere server, its official site (idempiere.org) and its own installation documentation (the iDempiere wiki /
   its source repository) - each link checked by the witness the way a browser reaches it; a link that does not answer is not shown.
5. **Prior art and credentials** - the libraries, each with the licence its OWN file in the tree states (pdf.js, pdf-lib, SheetJS, PDFKit, the fonts, the
   QR decoder once §43 lands); the yardsticks (iLovePDF's public tool list; KillerPDF studied first - no code read); the standards followed (ISO 32000-2,
   EN 16931 / Factur-X / ZUGFeRD; the QR formats' publishers); the public test sets and their licences (the corpus manifest); what others already do
   (drop-to-draft and e-invoice import exist - Odoo add-ons, DATEV - §29.9, §40.1: NO novelty claim); earlier work, dated (the Spatial Compilation
   paper's priority date, read from its page); "No AI inside" (docs/USER_GUIDE.md); and **what is still CONCEPT, not production-tested** (the QR codes of
   §43; marks beyond page 1; a real drag from a file manager; real Excel / WPS), kept in step with the lane's LIMITS block.
**Witness `pdf/tests/witness_readme.js` (W-README):** the button on both pages, the panel opens and closes (keyboard too) with the network OFF; the panel's
text equals `pdf/README.md` rendered (one source); every link answers (status recorded); every library named has its licence file in the tree and the
licence named matches it; no novelty word ("first", "only", "unique", "revolutionary") in the panel; the concept list present; the ERP page has NO README
button (the twin rule); W-LOCAL-INSTALL still follows the README's steps from a clean download. Mutants: a library's licence misnamed, a dead link shown,
a novelty word, the panel needing the network, a README button injected into the ERP.

## 45. The sample invoice must recompute like Excel (found by the owner on the LIVE site 2026-11-30: "can edit but it does not compute again"; spec before code)
**Measured on main `bc9c2f76`, the page's own sample invoice (`pdf/corpus/make_sample_invoice.js`), the shipped engine:** the reader proves ONE formula
(`SUM:E11`); editing quantity C8 2 -> 3 changes C8 only; price D8 changes D8 only; amount E8 changes E8 and E11 but NOT the total E12. The sample REPORT
follows (W-EDIT-SHEET E3 LIVE `PASS judged=12 followed=D28,F10,F28`), so the owner met the invoice. **Two relations missing:** quantity x price (R-D, built
and witnessed on DRAFT #3559, held in §36.6 only because it moved no REACH count - wrong for the user: on a document where the product holds, an edit
must recompute like Excel) and **total = subtotal (+ tax - discount)** (§30.3 item 2, R-C, never built).
**Rule.** (1) Revive R-D from #3559 onto main (its `PROD` formula, `decMulRound`, the follow in `figureEdits`; rounding half-up to the amount's decimals).
(2) R-C, the smallest correct form: below a proved SUM, a figure in the SAME column that equals that SUM (total = subtotal), or that equals the SUM plus /
minus figures printed between them in that column (tax, discount: z = x + y, z = x - y - read from the page's own figures, exact decimals), is a formula
of them - only when it holds as printed. (3) Then on the sample invoice: C8 or D8 edited -> E8, E11, E12 follow in ONE writer call; E8 edited -> E11, E12;
typing over E12 stays "typed over a formula" (red if it disagrees), as §30.1. (4) The same §30 guarantees: one Undo, one history entry, a check that did not
hold is never repaired, exact decimals.
**Witness:** W-PDF-WRITE + W-EDIT-SHEET claims on the SAMPLE INVOICE through the real page (the three edits above, poppler reads every followed figure,
Undo bytes-identical), local AND LIVE; the reach guard of §36 over both corpora (no ADD_UP lost, no sheet changed where not reached - R-D's guard was all
zero); mutants: product off, total-equals-subtotal off, a tax line ignored, a non-holding relation followed. Also (owner, same test): the lightbulb in the
bar gets the WORD "Guide" beside it (an icon alone was missed), as the README button carries its word (§44).

## 46. A clean bar, both samples in the big panel, an ✕ that returns to the previous state (owner 2026-11-30, verbatim: "put the Sample Report same place in the big panel. Keep the menu bar clean. Also there should be 'x' exit or close buttons to return to previous state."; spec before code; built with §44 by the same builder)
**Today (live probe 2026-11-30):** "Try a sample report" sits in the BAR, "Try a sample invoice" in the big empty panel. **Rule.** (1) Both samples are in the
big panel, side by side, the same size and words ("Try a sample report" · "Try a sample invoice"); the bar holds only what works on an open file plus
Guide and README at its right end (§44/§45). (2) The bar shows no control that does nothing in the current state (e.g. no edit tools before a file is open)
- hidden, not greyed, where the convention allows; nothing is removed, only moved. (3) **Close (✕)** - convention of web apps: every panel and mode has an
✕ at its top right and Escape: the marks panel, the grid ("Show grid"), Organise (= its Done, with the same words), the README panel, the password prompt
(= its Cancel), Split's dialog; and the open FILE has an ✕ that returns to the empty start page (if there are unsaved edits it asks first in the page's own
words: "Close without saving? Your edits are kept only in a download."). Each ✕ returns to EXACTLY the state before that panel or file was opened (the
page, its scroll, its selection). **Witness (W-README extended + W-PDF-STANDALONE):** both samples in the panel (positions measured), the bar's controls in
each state (no file / a file open) listed and judged; each ✕ and Escape returns the page to the state recorded before (DOM + scroll + the open file's
bytes hash); the unsaved-edits question appears only when there are edits; mutants: a sample left in the bar, an ✕ that leaves the panel's state behind,
Close without the question when edits exist.

## 47. FILM 5 - "IT RECOMPUTES" (owner 2026-11-30: "If no such film before to show recompute, then do a new one, showing so with the sample invoice first then sample report.")
No earlier film shows the sample INVOICE recomputing (Film 1 showed totals following on the sample REPORT only; the invoice did not recompute until §45).
After §45 and §46 are merged and LIVE: one short film, the Film 3 film agent resumed (no new agent): (a) the sample invoice from the big panel - change a
quantity: the line amount, the subtotal and the total follow, lit; change a price; Undo; (b) the sample report from the big panel - change a figure: its
row and column totals follow; (c) close each with ✕ back to the start. House rules as Films 1-4; output
`~/Videos/PDF_and_Excel_are_killer_apps_RECOMPUTE_FILM5_EN_rc1.mp4`, never pushed; last card: prior art / credentials + what is still concept (§44's list).

### 42.1-46.1 RESULTS 2026-11-30 - supplier tax, QR codes, README, invoice recompute: all merged and LIVE (coordinator re-ran each; live files == main `662a2604`)
**§42 supplier tax (bim-ootb #3569 `617cb3da`).** A supplier invoice drafted from a PDF's own data keeps its printed tax via legacy's `C_Tax_ID` + `TaxAmt`
(`ImportInvoice.java:479-488, :763-772`; `MInvoiceLine.java:945-946` a purchase line's TaxAmt is kept; `MInvoiceTax.java:338-339`). Found and fixed:
`erp/model_invoice.js` recomputed every line's tax and dropped the manual purchase TaxAmt legacy keeps (`MInvoiceTax.calculateTaxFromLines` ported; claim P3T).
Coordinator's full run: `§XMLDROP-VERDICT PASS judged=81` `killed=13/13`; purchase, demo books as they are: 10 drafted, 10/10 equal on EVERY field, the rest
refused "Your books have no tax at 19 %: add it in the Tax window, then drop the file again."; with a 19 % tax made through the Tax window: 44 drafted, 44/44
equal on every field (tax per rate, tax total, grand total); sales unchanged (44/44 but tax, 8/44 with it); W-IMPORT-INVOICE 65.
**§43 QR codes - CONCEPT (bim-ootb #3570 `f4ddb36a`).** ONE table `pdf/code_formats.js`: MyInvois link (LHDN SDK), ZATCA TLV (Security Features Standard
v1.2 §4.1), Swiss QR-bill (SIX IG v2.4 §4.2.2), EPC (EPC069-12 v3.0 §2.2); **India: NO row** (its field names are published only on the NIC sandbox, which
refused the connection - not guessed; such a code is "unknown"). Decoder: the browser's `BarcodeDetector` where present, else jsQR 1.4.0 (Apache-2.0,
vendored unmodified, registry integrity verified), lazy. The Codes panel says each code in words, the disagreement with the print, the verify link - never
"valid"; the ERP drop checks total / currency / seller tax number (a contradiction refused), matches a supplier by tax number, keeps a MyInvois UUID + link
in the drop's words and `AD_Attachment.TextMsg` (no new column). Coordinator: `§INVCODES-VERDICT PASS judged=40` `killed=8/8` (after merging §42 the made
controls needed VAT lines - the witness fixed, not the product); LIVE `PASS judged=40` (`INVCODES_URL` = the site ROOT). Public codes read: SIX's 8
QR-bills, EPC's 3; MADE: the MyInvois and ZATCA pages (no public sample found; hasil.gov.my answers an anti-bot page). **Concept, not proven:** never a real
MyInvois / ZATCA invoice; MyInvois validity / cancellation not checked; ZATCA hash / signature and India not verified; a real `BarcodeDetector` never run
(headless has none); a QR checks header + total, never lines.
**§45 the sample invoice recomputes (bim-ootb #3571 `0be41abe`).** R-D ported from #3559 (`PROD`, `decMulRound`) + R-C `provedStacks` (a figure below a
proved SUM equal to it, or to it +/- the figures between = `TOTAL`, exact BigInt, ambiguity never guessed). Sample invoice: C8 2->3 -> `E8=185.25, E11=215.25,
E12=215.25`; D8 -> E8, E11, E12; E8 -> E11, E12; one writer call, one history entry, Undo bytes-identical. Coordinator: `§SREAD PASS judged=90` 24/24, `§PDFWR
PASS judged=145` 34/34, `§EDSHEET PASS judged=86` 24/24 (E3I through the real "Try a sample invoice"); **LIVE** `§EDSHEET-E3I PASS judged=11`. Reach guard:
0 ADD_UP lost, 0 sheets changed where not reached; TOTAL formulas on 6 + 4 real tables. **Differs from §45:** typing over E12 is flagged "typed over a
formula" in the history but not drawn red (needs the page to carry the previous formula into the marks - open).
**§44 + §46 README, Guide, clean bar, ✕ (bim-ootb #3572 `662a2604`).** README panel from ONE source `pdf/README.md` (offline: precached; Sheet history has no
service worker, so the panel keeps the text in Cache Storage); Guide (lightbulb + word) and README the LAST two items at the bar's right end on both pages
(owner); words from 1260 px, icon + aria-label below; both samples side by side in the start panel; edit tools hidden until a file is open; ✕ + Escape on
README, grid, marks, Organise, Split, password prompt; "✕ Close file" asks "Close without saving? Your edits are kept only in a download." only with unsaved
edits. 29 links checked (all 200; wiki.idempiere.org refuses scripts -> the iDempiere install docs page docs.idempiere.org is linked instead). Credits each
from its source file; **SheetJS has NO licence file in the tree** (the README says so - a real gap to fill). Coordinator: `§README-VERDICT PASS judged=48`
`killed=11/11` (R8 re-stated when QR landed: the concept list says what QR is not proven on). Found: puppeteer `setOfflineMode` does NOT cut a service
worker's fetches - an "offline" check can pass with nothing precached; W-README cuts the server instead; `witness_pdf_history_page.js`'s offline claim may be
blind the same way (not changed - open).

### 30.5 Prior art for "totals follow" (owner 2026-11-30: "Even recompute, i see no mention of any prior art"; a FIRST look, one search - not the full search)
**Exists:** recalculated totals in a PDF are old and common in FILLABLE FORMS - Acrobat's form-field calculations ("value is the sum of", custom scripts,
the calculation order), PDF Studio (Qoppa) form-field calculations, WPS's PDF tools - each only where the form's AUTHOR set the fields and their formulas.
The usual advice for a static (non-form) PDF is to rebuild it as a form, or recompute in a spreadsheet and export again. **Not found in that search:** a tool
that INFERS the formulas from a plain printed table (no form fields) and makes the totals follow an edit in the same PDF. **Not yet searched:** the research
literature on inferring spreadsheet formulas / table semantics. So: no novelty claim; describe it as "totals follow, as in Excel, on a plain PDF".
Sources: Adobe Community threads on Acrobat calculated fields; qoppa.com PDF Studio guide "Form Field Calculations"; wps.com PDF troubleshooting pages on form calculations.

### 30.6 + 43.2 Prior art, searched (owner 2026-11-30: "search on both"; four searches, sources below - still not an exhaustive search, so still NO novelty claim)
**Recompute / formulas inferred from a table (§30):** (a) RESEARCH exists - TaCLe (KU Leuven, constraint-based: learns SUM / MAX / MIN / AVERAGE / PRODUCT
/ COUNT constraints that hold over blocks of a table and proposes a "smart import" that replaces values by formulas - the closest match to what the reader
does); SpreadsheetCoder (Google, ICML 2021: predicts a formula from the surrounding cells); FORTAP, Auto-Formula, SHEETPT (formula-aware table models).
(b) PRODUCTS: fillable PDF FORMS recompute totals where the author set them (Acrobat, PDF Studio, WPS - §30.5); PDF-to-Excel converters (Adobe says its export
keeps formulas in a PDF made from a spreadsheet; Able2Extract converts values - formulas rebuilt by hand). **Not found:** a product that infers the formulas
on a PLAIN printed PDF and makes the totals follow an edit IN THE SAME PDF. The method has research prior art (TaCLe) - cite it, do not present the idea as new.
**QR codes on invoices (§43):** Saudi ZATCA - the authority's own free verification (scan, see seller, VAT, status), free readers that decode Phase 1 and
check Phase 2 stamps on the device (Wafeq; Zoho's E-invoice QR Reader); Swiss QR-bill - bank apps read a QR-bill PDF to pay it (PostFinance "Upload invoice",
e-finance drag-and-drop), Business Central's Swiss localisation scans a QR-bill into an incoming document, Bexio records it, a PDF-to-JSON reader (Apify).
MyInvois and India's GST QR were not covered by these searches. **Not found:** one offline page that reads several countries' invoice codes from ONE table and
checks them against both the printed page and an ERP draft - again a combination, not a first.
Sources: lirias.kuleuven.be (TaCLe paper); arxiv.org/abs/2106.15339 (SpreadsheetCoder); arxiv.org/pdf/2109.07323 (FORTAP); arxiv.org/abs/2404.12608
(Auto-Formula); ojs.aaai.org (SHEETPT); adobe.com PDF-to-Excel; investintech.com (Able2Extract); zatca.gov.sa "Verify the Validity of the e-invoice";
wafeq.com QR scanner; help.zoho.com E-invoice QR Reader (KSA); postfinance.ch "How to pay QR-bills"; learn.microsoft.com Business Central QR-Bill
Management; bexio.com QR invoice; apify.com Swiss QR-bill Reader.

## 48. MyInvois: a dropped MyInvois document drafts; fetch-by-UUID is a CONCEPT with a sandbox MOCK only (owner 2026-11-30; spec before code)
Owner, verbatim: *"note that we can do the concept code without doing actual pulling. It is only with a real sponsor we do it. Code earnest effort with
sandbox mock testing."* - and asked whether fetching from LHDN is important and how it is done otherwise.
**How it is done today (searched 2026-11-30):** the MyInvois PORTAL lets the supplier AND the buyer retrieve a validated e-invoice as XML / JSON (or
metadata, a grid, a PDF); LHDN's own Q&A says a company may download it there for bookkeeping. Accounting packages with an API link pull "received
e-invoices" (QNE AI Cloud Accounting: a per-month sync of supplier e-invoices); the API's Get Recent Documents returns only the last 31 days; Get Document
returns the source XML / JSON with LHDN's metadata. Many small firms still type the invoice from the emailed PDF. **So fetching is useful, not essential:
the buyer can already download the file from the portal.**
**Slice A - REAL, no login (build first):** a MyInvois document file the buyer downloaded from the portal (UBL 2.1 XML or the JSON form, LHDN's own
structure per the SDK's document-type pages) is DROPPED on the ERP and drafts like §40's embedded data: the same reader table (`pdf/invoice_xml.js` gains
the MyInvois UBL / JSON rows; one reader, no second copy), the same EN 16931-style arithmetic check where the fields exist, the same side rule (buyer /
supplier vs our org by name or TIN), §42's tax rule (the document's tax kept for a supplier invoice when the books hold the rate), the UUID + validation
link kept in the drop's words and the attachment note (no new column). Test files: LHDN's published SDK SAMPLE documents (licence / terms recorded), plus
made ones only where none is published - said so.
**Slice B - CONCEPT, MOCK ONLY (no real LHDN call, ever, until a sponsor):** "Fetch by UUID" (from a §43 MyInvois QR code) through an adapter whose ONE
transport is a local sandbox mock: a small local server that answers the SDK's Get Document / Get Recent Documents shapes (paths, fields, errors, the
31-day limit, a cancelled document, a wrong UUID) from the SDK's published samples. The adapter is written against the SDK's documented API (login
flow, headers, endpoints cited), but its live transport is DISABLED in code and the page says so ("Fetching from LHDN is not connected: this is a
concept tested against a local mock."). With a real sponsor: their taxpayer / intermediary credentials, LHDN's sandbox first, then production - a
separate, owner-approved slice.
**Witness:** W-MYINVOIS (slice A: the SDK samples drafted, equal field by field; refusals in words; mutants) and W-MYINVOIS-MOCK (slice B: every mock
answer handled - document, cancelled, not found, outside 31 days, login refused - and a check that NO request leaves 127.0.0.1; mutant: the live transport
switched on -> FAIL). Both say CONCEPT where they are one.
Sources: hasil.gov.my LHDNM e-Invoice general FAQs + IRBM e-Invoice Guideline; sdk.myinvois.hasil.gov.my (e-Invoice APIs, Get Document, document types);
qnemy.freshdesk.com "Download and Manage Supplier e-Invoices in QNE AI Cloud Accounting (Received e-Invoice Feature)".

### 48.1 Owner direction 2026-11-30: an e-Invoice PLUGIN, and the long-tail DIY loop (ideas recorded + order; each slice gets its own spec before code)
Owner, verbatim: *"Should that be one via an e-Invoice plugin proper? But if random users merely wana place their invoice, submit then retrieve then this
can be a killer for long tail DIY?"*
**Plugin (coordinator, by CLAUDE.md AD-LAYER LAW 6: core = trade cycle + accounting; everything else via Ninja / plugins):** MyInvois is a COUNTRY
compliance module -> an "e-Invoice Malaysia" plugin: C_Invoice -> LHDN's document (UBL 2.1 / JSON per the SDK), submission, retrieval, the validation
QR stamped on our printed invoice. What stays in the core door: the ONE table of readable formats (§40 / §43 / §48 slice A rows) - a plugin adds its rows
and its flows, never a second reader. It is also the real-world proof of "Ninja / plugin is the ONE core extension enabler".
**The long-tail DIY loop - REAL, no API credentials, no intermediary, no sponsor (searched 2026-11-30):** LHDN's free MyInvois portal has a BATCH UPLOAD of
a pre-defined Excel template (up to 100 documents per file, 25 MB), meant for businesses whose software has no MyInvois integration; portal login is via
MyTax; portal and API may both be used "as long as there is no duplication". Loop: (1) the seller makes / marks the invoice on the PDF page or in the ERP,
offline, their own layout; (2) the plugin writes LHDN's batch-upload Excel from it (fields from HASiL's OWN template and guideline - never a third-party
copy); (3) the seller uploads it in the portal themselves; (4) they download the validated XML / JSON and drop it back: the ERP records the UUID +
validation link (§48 slice A), and the PDF page can stamp the QR on their PDF. **Value:** free, offline, own layout, books in step - strong for micro
businesses; **not unique** (Malaysian packages - SQL, AutoCount, QNE and others - submit, usually paid): no novelty claim.
**API submission / fetch-by-UUID** stays §48 slice B: a concept against a local MOCK; real LHDN calls only with a real sponsor (owner). Open to verify:
whether a taxpayer's own ERP credentials (the portal's ERP-system profile) could let a browser app call the API directly (CORS, terms) - not assumed.
**Order:** §48 slice A (dropped portal file drafts) -> the DIY loop's batch-upload Excel (plugin) -> QR stamp on the PDF -> slice B mock.
Sources: hasil.gov.my MyInvois Portal pages + IRBM e-Invoice Guideline + LHDNM e-Invoice general FAQs; cleartax.com/my MyInvois Portal user guide;
newpages.asia "E-Invoice - Batch upload (An overview)"; support.qashier.com "How to export an e-invoice Excel file".

### 48.2 Owner direction 2026-11-30: the mockup has a REAL settings panel for the user's own LHDN credentials (spec before code; slice B of §48)
Owner, verbatim: *"Then mockup have actual setting where user put their LHDN credential to test out"*.
**Settings panel (in the e-Invoice Malaysia plugin):** the user's OWN Client ID, Client Secret and TIN (issued for their ERP-system profile in the
MyInvois portal) + **Environment**: **Mock** (DEFAULT; the local sandbox mock of §48 slice B; our own tests use ONLY this) · **LHDN sandbox (preprod)**
(the user's own test, with their own credentials) · **Production** (shown, DISABLED, words: "Connects only with a real sponsor." - owner rule 2026-11-30).
**Credentials:** kept in that browser on that device only; the secret masked in the field; NEVER written to a log line, a file, the history, a download,
a witness log, git or a film; sent only to the selected LHDN host; a **Clear** button removes them. The panel says in plain words where they are kept and
that this is a concept.
**To verify before building (not assumed):** whether LHDN's preprod API answers a browser page on another origin (CORS) and its login flow (the SDK's
"Login as Taxpayer System" / intermediary pages). If a browser call is refused, the panel says so in words and offers the LOCAL HELPER: a small proxy
script in the download that runs on the user's own machine (127.0.0.1 only) and forwards to the selected LHDN host - never a server of ours.
**Witness W-MYINVOIS-SETTINGS:** the default is Mock; with Mock, 0 requests leave 127.0.0.1; Production cannot be selected; a planted secret never appears
in any log line, download, history entry or the page's storage dump outside its one key; Clear removes it; the sandbox path is judged ONLY against the
mock standing in for preprod (our tests never hold real credentials) - a real preprod call is the user's own test, said as not witnessed by us.
Mutants: secret written to a log; production selectable; mock default off; a request leaving 127.0.0.1 in Mock mode.

### 48.3 BUILD SPEC 2026-11-30 - slice A: a MyInvois file dropped on the ERP (spec before code; coordinator = this Sonnet session, no builder agent)
**Measured first (baseline, `origin/main` 662a2604, LHDN's 44 SDK samples = 22 XML + 22 JSON from sdk.myinvois.hasil.gov.my/sample/):** the ONE reader
`pdf/invoice_xml.js` reads the 22 XML as UBL but every one stops at BR-25 "no item name" (MyInvois names an item in `cac:Item/cbc:Description`, not `cbc:Name`);
the 22 JSON are "not XML"; no party carries a tax id (MyInvois puts the TIN in `cac:PartyIdentification/cbc:ID schemeID="TIN"`, not `PartyTaxScheme`); no
line carries a tax (MyInvois puts it in `cac:InvoiceLine/cac:TaxTotal/cac:TaxSubtotal`, the rate in `TaxSubtotal/cbc:Percent`); and a bare .xml / .json
dropped on the ERP is "not marked for the ERP yet" (only PDF and .xlsx are read).
**The SDK samples are STRUCTURE samples, not sums:** e.g. 1.0-Invoice-Sample has quantity 1 x price 17 = line 1436.50 and every total 1436.50;
1.1-Invoice-ForeignCurrency has PayableAmount "abc". So the witness can NOT claim "the samples drafted". It claims: every sample READ, XML and JSON of the
same sample read to the SAME invoice field by field, and judged in the data's own words (most refused by the first failing rule - counted by rule). A draft
is proved on MADE files (said so): a MyInvois-shaped invoice whose sums hold, in XML and in JSON. **Licence:** the SDK pages say only "Copyright 2024 -
Lembaga Hasil Dalam Negeri Malaysia" - no licence to redistribute, so the samples are NOT committed: a manifest (URL + sha256) re-downloads them, like
`pdf/tests/corpus_public_manifest.json`.
**Rules.**
(1) ONE reader. `invoice_xml.js` `parse` takes UBL 2.1 XML (as today) AND LHDN's JSON form of the same document (`{"_D": <ns>, "_A", "_B", "Invoice": [ {...} ]}`:
each element an array of objects, `"_"` the text, other plain keys the attributes - per the SDK's JSON samples) by turning the JSON into the SAME tree the XML
reader makes, then the SAME `parseUBL`. No second UBL reader.
(2) What MyInvois puts elsewhere than EN 16931's UBL, read generically (a UBL file of either kind benefits): item name = `Item/Name`, else `Item/Description`;
line tax = `Item/ClassifiedTaxCategory`, else `InvoiceLine/TaxTotal/TaxSubtotal` (category `TaxCategory/ID`, rate `TaxCategory/Percent` else
`TaxSubtotal/Percent`); the header breakdown's rate the same way; a party's `PartyIdentification/ID` with `schemeID="TIN"` is a tax id (scheme TIN), with
`schemeID="BRN"` its legal id; an address without `StreetName` takes its `AddressLine/Line`s (first -> address1, the rest joined -> address2). Nothing
else is guessed; "NA" ids stay as given (the side rule's normTax already ignores ids under 4 characters).
(3) MyInvois document types are LHDN's own list (sdk.myinvois.hasil.gov.my/codes/e-invoice-types/): 01 Invoice, 02 Credit Note, 03 Debit Note, 04 Refund
Note, 11 Self-billed Invoice, 12 Self-billed Credit Note, 13 Self-billed Debit Note, 14 Self-billed Refund Note. The reader marks a UBL invoice whose
`InvoiceTypeCode` is one of these codes `scheme: 'MyInvois'` (UNTDID 1001's codes are 3 digits except 81 / 83, which are not in this list - no collision).
Only 01 and 11 are drafted; the others are refused naming LHDN's own name ("This is a MyInvois Credit Note (type 02); the ERP drafts invoices from data,
not credit notes, debit notes or refund notes.").
(4) **The SDK's Get Document answer** (sdk.myinvois.hasil.gov.my/einvoicingapi/07-get-document/: `uuid`, `longId`, `status`, `typeName`, `document` = the
original submitted XML or JSON string) dropped as a .json file: its `document` is read by (1); `uuid`, `longId`, `status` and `dateTimeValidated` are kept
as `inv.myinvois`. A status other than **Valid** is refused in words ("LHDN's status of this e-invoice is Cancelled; only a Valid e-invoice is drafted.").
The validation link is built as the SDK says, `{envbaseurl}/{uuid}/share/{longId}` - the file does not say which portal it came from, so the words give the
production portal's link and say so. A bare UBL file carries no UUID (the portal mints it after submission): the words say "This file does not carry its
MyInvois UUID; the QR code on its PDF does." Both go into the drop's words and the attachment's text note (§43's channel, no new column).
(5) **Country:** MyInvois writes ISO 3166 alpha-3 (`MYS`); legacy's Import Invoice matches `I_Invoice.CountryCode` against `C_Country.CountryCode`
(alpha-2). The books themselves hold `C_Country.ISOCountryCodeAlpha3` (249 of 249 rows in the seed, `MY`/`MYS`), so the overlay turns a 3-letter code into
the books' 2-letter code BY THE BOOKS before staging; a code the books do not hold is refused in words. Malaysia has no regions in the books (HasRegion N).
(6) **The tax of a supplier invoice (§42):** MyInvois tax types are LHDN's (codes/tax-types/): 01 Sales Tax, 02 Service Tax, 03 Tourism Tax, 04 High-Value
Goods Tax, 05 Sales Tax on Low Value Goods, 06 Not Applicable, E Tax exemption. `E` and `06` prefer a books' tax marked exempt (as UNTDID E / O do).
(7) **The drop:** a dropped file that is not PDF / zip and whose text starts `<` or `{` is read by (1) - only `SheetDoor`, `DoorRoles`, `DoorMarks`,
`InvoiceXml`, `DoorXml` are loaded (the PDF_LOAD entries, no second literal) - and goes through the SAME `readData` as a PDF's embedded data: the data's own
arithmetic, the side, the tax, the plan, the runner, the OK dialog, the draft In Progress, the file attached. Something else: refused in words as today.
**Witness `erp/tests/witness_myinvois.js` (W-MYINVOIS):**
N1 the 44 samples by the manifest's sha256 (none downloaded -> INCONCLUSIVE, never PASS) · N2 every sample read (0 "not XML") · N3 XML == JSON for each of
the 22 pairs, field by field (differing fields named; the samples' own differences, e.g. the number "XML-INV12345" vs "JSON-INV12345", are LISTED, not hidden)
· N4 the type-code table (01 / 11 judged, the rest refused by LHDN's name) · N5 the verdict count by rule over the samples · N6 one reader (no second
`xmlTree`/UBL parser in pdf/ erp/) · N7 the Get Document wrapper: uuid / longId / status read; Cancelled refused; the link built.
Browser (fresh ERP per case, the books set like W-XML-DROP: the org's Name / AD_OrgInfo.TaxID made the buyer or seller through the ERP's own save path):
C1 a MADE MyInvois XML (2 lines, sums hold, MYS, TIN) as a supplier invoice -> drafted, In Progress, nothing posted, attached, new partner country MY, equal
to the data on every field incl. tax (books get a tax at the data's rate) · C2 the same as JSON -> the same draft · C3 the Get Document wrapper -> drafted,
words and attachment note carry the UUID and link · C4 wrapper with status Cancelled -> refused, books unchanged · C5 a credit note (02) -> refused by name ·
C6 an SDK sample dropped -> refused in the data's own words (no draft), books unchanged · C7 a .txt / random bytes -> "not marked" as before.
Mutants (MI_MUTANTS=1, child runs, each must FAIL the claim it names): MM1 Description not read as the name · MM2 the JSON form not read · MM3 the TIN not
read (side by tax id fails) · MM4 MyInvois type codes not refused · MM5 the alpha-3 country not turned into the books' alpha-2 · MM6 a Cancelled status
drafted · MM7 the bare-file route off.

### 48.4 RESULT 2026-11-30 - slice A built (bim-ootb #3573; coordinator = this Sonnet session, no builder agent)
**What a user gets:** a MyInvois e-invoice file - the UBL XML or JSON the buyer downloads from the portal, or the SDK's Get Document answer - dragged onto
the Kernel ERP becomes a draft supplier (or customer) invoice in the standard window, In Progress, nothing posted, the file attached; the words name the
MyInvois UUID, its status and the validation link when the file carries them, and say so when it does not.
**Measured (W-MYINVOIS `erp/tests/witness_myinvois.js`, local, `logs/myinvois_full2.log` in the worktree):** `§MYINV-VERDICT PASS judged=18 failed=0`,
`§MYINV-MUTANTS killed=8/8`, `requestsToOtherHosts=0`. LHDN's 44 SDK samples (22 XML + 22 JSON - not 52 as first written) all READ (baseline: 22 JSON
unreadable, 22 XML stopped at BR-25); XML == JSON on all 22 pairs, every difference the samples' own (`number` 22, `buyer.phone` 20, ... each value found
in its own source text). The samples' own verdicts: not an invoice by LHDN's type 24, BT-131 12, BR-CO-14 4, **sound 4** (the Consolidated pair, both
versions). C1-C8 all OK: a made XML and the same JSON drafted equal on EVERY field incl. tax per type (8 % service 24.00 + exempt 0.00) and grand total
361.50, partner country MY from MYS; Get Document -> UUID + link in the words AND the attachment note; Cancelled, a Credit Note (02), LHDN's
1.1-Invoice-Sample (1 x 17 != 1436.50) and a non-invoice XML refused in words with nothing written; **LHDN's own 1.1-Invoice-Consolidated-Sample
drafted equal to its data on every field** (books given a 10 % tax and a MYR purchase price list through their own save paths). W-XML-DROP regression
`PASS judged=76` (its shared harness gained `setMutant`, `o.priceLists`, `o.after` and rule 6b in `compare`).
**Two things the first run found (read from the log, fixed):** the shared `readData` read `window.PdfOpen.MARKS`, which a bare-file drop never loads;
and LHDN's header tax breakdown has NO rate (by tax type only) - §42's "one breakdown row per category + rate" would have refused every real MyInvois
supplier invoice; `taxFor` now lets a rate-less row cover every line of its type (spec rule 6b), the cents still on the last line.
**Limits (say these, never hide them):** no REAL MyInvois e-invoice was dropped - drafts are proved on MADE files and one LHDN sample; the demo books
hold no MYR price list and no 8 % / 10 % tax (legacy refuses "No PriceList" / the door "no tax at 8 %" until the books have them - a Malaysian user's
books would); the link is built for the production portal (the file does not say which portal); a per-unit tax (LHDN's PerUnitAmount, no Percent) is
refused naming BT-152; allowances / charges stay refused as §40. `witness_ci_tier.js` is red on untouched main here (machine-local cache, §34.4) - not
this change. **LIVE (coordinator, 2026-11-30, after `gh workflow run deploy-pages.yml` - the bot's merge started no deploy, as CODE_ARCHITECTURE_DESIGN §F.29 says):**
`MI_BASE=https://red1oon.github.io/bim-ootb/` -> `§MYINV-VERDICT PASS judged=18 failed=0`, C1-C8 OK on the live site, `requestsToOtherHosts=0`. **Next (§48.1 order, now owned by
`prompts/EINVOICE_MY.md`):** the e-Invoice Malaysia plugin's batch-upload Excel for the DIY loop -> the QR stamp on the PDF -> slice B mock.

## 49. CONCEPT - point at ANY code on the page and a bubble says what it holds (owner 2026-12-01; spec before code; NOT built)
Owner, verbatim: *"So what we did so far on PDF to recognise and check an e-invoice QR code is sufficient? Should we make QR read more general where a hover it will give a bubble giving its contents?
Just a killer idea to wrap up for the pdf editor prompt"*.
**Measured first (bim-ootb `pdf/index.html` showCodes, `pdf/code_scan.js`, `pdf/code_formats.js`, as merged with §43):** every code on a page is found and decoded ON THE DEVICE; a KNOWN format
(MyInvois link, ZATCA TLV, Swiss QR-bill, EPC) is explained in a SIDE LIST by page number, with its links and the printed-total check; an UNKNOWN code says only "Unknown code" (its content is not
shown); the scanner knows each code's box (jsQR `location`, used to blank it before looking for the next) but does not RETURN it, so nothing can be drawn on the code itself.
**For e-invoices §43 is enough** (found, explained, LHDN's verify link, the total cross-checked). This section makes the SAME reading general and puts it where the eye already is.
1. **Where:** the scanner returns each code's box (page coordinates); the page lays a transparent target over it. Pointing at it (hover; a TAP on a phone) opens a bubble; the side list stays and the
   two select each other. Nothing is decoded twice (the scan's result is the bubble's).
2. **What the bubble says - EVERY code, in plain words, nothing hidden:** a known format = its §43 words + links + checks; a GENERAL code = new ROWS of the ONE table (no `if`), each read from its
   publisher: a web address (the FULL address and its host shown plainly; never opened by pointing, only by a click on the shown link), plain text, a Wi-Fi join code (network name; the password
   masked until asked), a contact card (vCard / MECARD), mail / phone / SMS, a map point; a payment code (EMVCo merchant-presented QR - DuitNow's family; the row is written only from PayNet's / EMVCo's
   published specification, read first, never guessed); anything else = "a code this page does not know" + its raw text (shortened, copyable).
3. **Why it matters (the honest case):** a QR in a PDF is a link you cannot read with your eyes; phone scanners open it in one tap. The bubble shows WHERE it goes BEFORE anything opens - the safety
   gain (QR phishing in documents is a known lure; the page states facts, it does not judge "safe"). Second, convenience: copy a Wi-Fi password, a contact, an account number off a page.
4. **Limits, said:** a bubble shows what the code CONTAINS, not whether it is genuine (validity stays the issuer's: LHDN's link, a bank's app); no network call; no code is followed by pointing.
5. **Witness W-CODE-BUBBLE (when built):** a MADE PDF with one code of each new row + an unknown one + the §43 corpus -> each target sits on its code's box (± 2 px), the bubble's words equal the row's
   parse of the same bytes, the unknown code's raw text shown, 0 requests on pointing, a web address never opened by pointing; mutants: a row removed (its code now "does not know" + raw), the box
   not returned (no target drawn), a link opened on hover.
**Order:** after the e-invoice lane's E3b (owner 2026-12-01: finish the ERP loop first); small: the decoder, table and side list exist - this adds the box, the bubble and the rows.
**Owner 2026-12-01 (later): built now in a separate session; then a FILM "Anti Phishing QR scanner" - "We protect you with not just open source code, but anti scam scanning" (plan in FILM_KILLER_FRONT_DOOR.md).**

### 49.1 BUILD SPEC (2026-12-01, the 'resume killer' session the owner spawned for §49; spec before code)
**Sources read this session (a row is written ONLY from a source read; none is guessed):**
| Row | Publisher read | Status |
|---|---|---|
| `emvco` payment code (DuitNow and its EMVCo family) | PayNet DuitNow QR, Merchant-Presented Mode V1.5 (docs.developer.paynet.my .../merchant-presented-mode/qr-data-object, /overview, /example): root IDs 00 "02" first, 01 11 static / 12 dynamic, 26 (00 AID, 01 acquirer, 02 QR id, 03 descriptor, 04 mobile), 52 MCC, 53 ISO 4217 numeric (458 = MYR), 54 amount (digits and "."), 58 country, 59 name, 60 city, 61 postal, 62 (01 bill no., 05 reference, 07 terminal, 08 purpose, 10 merchant tax id), 63 CRC last: ISO/IEC 13239 poly 1021 init FFFF over everything incl. "6304"; ID 2 chars + length 2 digits | written. **Self-check: the example's CRC recomputed = 343F, PayNet prints 343F** |
| `url` web address | WHATWG URL Standard (the browser's own `URL` parser) - http / https only | written |
| `mailto` / `tel` / `sms` / `geo` | RFC 6068 / RFC 3966 / RFC 5724 / RFC 5870 | written |
| `wifi` join code | ZXing wiki "Barcode Contents" (WIFI: T / S / P / H, E / A / I / PH2 for EAP; `\` escapes `\ ; , " :`; order free). IANA's `wifi` registration points to WPA3 spec §7 - that file is a login-walled download, NOT read | written from ZXing; the WPA3 text not read - said in the row |
| `vcard` contact card | RFC 6350 (BEGIN:VCARD ... END:VCARD, FN / N / ORG / TEL / EMAIL / ADR / URL, line folding) | written |
| `text` plain text | - (UTF-8 text with no `scheme:` prefix) | written |
| MECARD, SMSTO, MATMSG | NTT DoCoMo's page is gone (404; the archive could not be fetched); SMSTO has no spec (ZXing says so) | **NO row**: such a code is "a code this page does not know" + its raw text |
**Facts of the general rows never use the invoice vocabulary** (`total`, `currency`, `sellerTaxId`): the payment row says `amount`, `ccy`, `merchantTaxId`. So `erpCheck`, `codeHint` and the ERP drop's total check are UNCHANGED by these rows (no `erp/` code is touched; a general code dropped with a file is only SAID in the drop's note, in its own words). A general row's address is in `opens`, not `links` (the ERP's note reads `links[0]` as the portal link).
**Changes (bim-ootb, `pdf/` only):**
1. `code_scan.js`: each code carries `box` = { x, y, w, h } as FRACTIONS of the page (0..1, top-left origin), from jsQR's `location` corners or BarcodeDetector's `cornerPoints`; `§PDFCODES-BOX page= box=`.
2. `code_formats.js`: the rows above, after the invoice rows (an invoice row still wins). `decode()` also returns `raw` (the full text, or "(binary, n bytes)") and `rows` (label, value pairs for the bubble; a secret - the Wi-Fi password - flagged `secret`).
   A web address shows: the FULL address, the host, and facts said plainly (not a verdict): the host is an IP number; the host is punycode (`xn--`) and how it reads; the address carries a user name before `@`; it is `http` (not encrypted); the visible text is longer than 200 characters.
3. `index.html`: per code a transparent target (`.codehit`, % of the page box, so a relayout keeps it on the code) laid over its page; hover / focus / tap opens ONE bubble (`#code-bubble`) with the side list's words + the rows + the raw text (copyable) + the links (opened only by a CLICK, `rel=noopener noreferrer`); the Wi-Fi password masked until "Show" is pressed; Esc / ✕ / a tap elsewhere closes it. The side list entry and the target select each other (`.sel`). `§CODE-BUBBLE page= format= words=` on each open.
4. Nothing new is fetched: pointing makes no request; no link is followed by pointing.
**Witness W-CODE-BUBBLE `pdf/tests/witness_code_bubble.js`** (node + headless browser; THE ISSUES: the bubble sits on the code, says what the code holds, follows nothing):
N1 each new row decodes the publisher's example (PayNet example 1 -> merchant QRCSDNBHD, BANGI, MYR 10.00, CRC ok; a bad CRC said) · N2 a MECARD and a `javascript:` code are "does not know" + raw, no link · N3 URL facts (IP host, punycode, user@, http) said ·
B1 a MADE page with 6 codes (url, wifi, vcard, emvco, text, MECARD) at known places: each target's box within ONE MODULE (at least 2 px) of the drawn code (amended after the first run: jsQR places corners to about one module - 4.25 px measured with 6 px modules; ±2 px was tighter than the decoder) · B2 the bubble's words equal `decode()` of the same bytes · B3 the unknown code's raw text shown · B4 0 network requests while pointing at every target · B5 no new tab/navigation by pointing; a link only on click · B6 the Wi-Fi password not in the bubble's text until Show.
Mutants (`CODEBUB_MUTANTS=1`): M1 the `url` row removed (B2 fails: the code becomes "does not know") · M2 the box not returned (B1: no target) · M3 the link opened on hover (B5) · M4 the password shown unmasked (B6).

### 49.2 RESULT (2026-12-01; bim-ootb #3580, branch `feat/code-bubble`; logs read, numbers from them)
**Built as §49.1:** a target over each code (box from the scanner, fractions of the page, kept through a relayout), ONE bubble (hover / focus / tap), the general rows
(payment code from PayNet DuitNow V1.5, web address, mailto / tel / sms / geo, Wi-Fi, vCard, plain text); MECARD / SMSTO stay "does not know" + raw. No `erp/` file touched.
**Two scanner defects found by the work, both fixed in `pdf/code_scan.js` (both predate §49; §49 would have made them visible):**
1. **Several codes on one page:** jsQR reads one code a call and pairs finder patterns of DIFFERENT codes - a MADE page with 6 codes gave 2. A second pass over overlapping tiles
   (half the page's short side) now reads them: 7 of 7 on the made 2-page file. It runs ONLY on a page that already held a code: tiling every page took SIX's 70-page
   guideline from 29 s to 110 s and read 6 empty "codes" out of drawings; restricted, SIX gives exactly main's 8 Swiss QR-bills again.
2. **Phantom codes from drawings (on main today):** 7 of the 91 PUBLIC invoices (`pdf/tests/corpus_public_manifest.json`) showed an EMPTY "code" from the whole-page pass.
   Every pass (whole page, tiles, BarcodeDetector) now drops a read that holds nothing or is not square (aspect 0.8-1.25). After: **0 of 91**; the codes found on the
   corpus are otherwise identical file for file to main (count-only probe, old scanner pinned to `origin/main`'s file).
**Witnesses (local, run alone - four parallel browser runs gave CRASHED children that were kills when re-run alone):**
- **W-CODE-BUBBLE** (new, `pdf/tests/witness_code_bubble.js`): `PASS judged=13`, mutants **5/5** (M1 url row removed -> B2, M2 no box -> B1, M3 link on hover -> B5,
  M4 password unmasked -> B6, M5 empty read accepted -> B7). B1 bound AMENDED to one module (jsQR's corner precision; max error 4.25 px with 6 px modules, 2.47 px after relayout).
  B4: 0 requests while pointing at 7 targets; B5: 0 tabs, no navigation. N1: the witness's own CRC of PayNet's Example 1 = 343F = PayNet's print.
- **W-INVOICE-CODES**: `PASS judged=40`, mutants 8/8. U1, P3, Y1b, Y2b RESTATED for the general rows (a plain URL is now a "Web address" with its own address as the one link,
  never a portal link; a MyInvois-shaped link on another host is NOT MyInvois; cut ZATCA Base64 is plain text, no invoice check).
- pdfed_p0 12/12, pdfed_page 20/20, readme 48/48, pdf_marks 55/55, pdf_write_page 22/22. CI fast-checks steps all pass locally except `witness_ci_tier.js`
  committed=DIFFERS - the local results cache, not this change (the generated list adds hundreds of unrelated witnesses; already red on main, §34.4).
**NOT done / limits:** the PDFs on this machine were NOT probed (the sweep of the home folder was refused by the session's permission check; the owner decides) -
public corpus + made files only. BarcodeDetector's path is not exercised by W-CODE-BUBBLE (headless Linux has none; W-INVOICE-CODES B1 stubs it). The bubble does not say
"safe"; it does not check a payee with a bank; the payment row names DuitNow's AID only (other EMVCo schemes show as "scheme <AID>").

### 49.3 FILM 7's findings, and a fix: a code missed at one render size (2026-12-01; bim-ootb #3582)
FILM 7 "Anti Phishing QR scanner" rc1 was built and recorded LIVE (bim-compiler #1527; RESULT in FILM_KILLER_FRONT_DOOR.md; media in ~/Videos only). Its builder reported product
defects, not filmed around. The first one is FIXED here; the rest are OPEN.
**FIXED - a vector-drawn code got no bubble.** Reproduced with made letters: 2 of 5 placements of one vector QR were not read. Measured in the browser with the page's own pdf.js +
jsQR: missed at 1800 px across (the scanner's only size), read at 1500 / 1200 / 900 / 600 px. Fix (`pdf/code_scan.js`): a page that could hold a code but gave none is drawn
ONCE more at 1200 px and read again (`§PDFCODES-RETRY`). After: 5 of 5; **SIX's guideline 10 codes (was 8)** - pages 42 and 50 are real QR-bills, each read independently with poppler
+ jsQR (page 50 at 100 / 120 / 200 / 300 dpi); 91 public invoices identical, 0 phantoms; SIX scan 35.7 s -> 48.1 s (alone, back to back; the scan runs behind the page).
W-CODE-BUBBLE B8 + mutant M6: PASS 14/14, mutants 6/6. W-INVOICE-CODES P2a restated to the 10 pages (P2a / P2b / P2c PASS).
**OPEN (from the film, in the order a user meets them):**
1. **The bubble covers the letter's text** when the code sits at the right of the page (it opens to the left). Place it above / below the code when the side would cover text.
2. **The payment bubble reads small** in a 1080p frame (13 px, tall) and its title wraps ("page / 1").
3. **The guide does not describe the bubble** (PdfPageGuide §6, `pdf/README.md`): the film's guide link was dropped for it. Close before the film is posted.
4. A code no row knows is logged `p1:unknown:unreadable` in `§PDFCODES-READ` (unknown is never `ok`); the bubble itself is right. Log wording only.
5. The web-address bubble's limit line contains the word "safe" ("It does not say the site is safe or genuine") - accurate, but the film avoids the word; owner's call.
6. Headless capture shows no mouse arrow (the code's blue hover frame marks it; the close card says so).
**Still not done:** the PDFs on this machine (refused by the session's permission check - the owner decides); BarcodeDetector's path in W-CODE-BUBBLE.

### 49.4 BUILD SPEC (2026-12-01, the WORK-TO-ZERO list items 1-6; spec before code; one bim-ootb branch `fix/code-bubble-zero`, `pdf/` only)
Facts read this session: `pdf/index.html` scanCodes awaits `PdfCodes.scan` and draws nothing until it returns; `code_scan.js` already calls `opts.onCode(code)` for every code it keeps (a kept code is never
removed later); the bubble's place is "right of the target, else left of it" (bubbleOpen), with no look at the page's text; `pdf_open.js` items = the page's text runs in page points, y down `{ x0, x1, top, bot }`.
1. **Scan progress + early bubbles.** `scan()` gains `opts.onPage(p, n)` (called before page p is looked at). The page's Codes line reads `Looking for codes: page p of n` (+ `, k found so far` once k > 0)
   while the scan runs; each code from `onCode` is decoded at once and gets its side-list card and its target AT ONCE (added, not a redraw: an open bubble stays open while later codes arrive).
   When the scan ends the line says what it says today. `§PDFCODES-PROGRESS page= of= found=` per page; `§PDFCODES-EARLY i= page= format=` per code as it is added.
   Witness (W-CODE-BUBBLE B9): a MADE 30-page PDF, a code on page 1 and every page carrying a picture (so every page is drawn): the line was seen counting up (at least 3 distinct "page p of 30" values,
   increasing), and the page-1 code's bubble OPENED before `§PDFCODES-READ` (the scan's end). Mutant M7: the early add removed (codes appear only at the end) -> B9 FAILS.
2. **The bubble must not cover the page's text.** Places tried in order: right of the code, left, below, above; each clamped into the window; the first that overlaps NO text run of the code's page
   (the runs mapped to the screen from page points) and does not cover the code wins; if none is clear, the one with the least covered text area. `§CODE-BUBBLE-PLACE i= side= overlapPx2= tried=`.
   Witness (B10): the FILM 7 letters (made again here exactly as `film7.js` makes them: text at the left, a 150 pt code at x 395 / y 625) in a window where the right side has no room
   (the case the film met): the bubble's box overlaps 0 px² of the page's text runs. The witness gets the runs ITSELF (its own `getTextContent` through the page's pdf.js, mapped with its own
   viewport), independent of the placement code.
   Mutant M8: the old "right else left" placement -> B10 FAILS.
3. **The payment bubble's title fits one line and reads at a normal size.** Bubble text 14 px (was 13), the title `name` and `· page n` kept together (no break inside "page n"); the bubble is as wide
   as the title needs up to the window's limit. Witness (B11): for every bubble opened in B2 the title is ONE line (its height <= 1.6 x its line height) and the computed font size >= 14 px.
   Mutant M9: the title allowed to break (`white-space: normal`, 13 px) -> B11 FAILS on the payment code.
4. **Log wording.** `§PDFCODES-READ` writes `p1:unknown` for a code no row knows; `:unreadable` only for a KNOWN row whose parse failed. Witness (B3 extended): the made page's MECARD logs `:unknown`
   with no `:unreadable`; N1b's changed-byte payment code (a known row) is still unreadable in decode() (node).
5. **"safe" leaves the limit lines.** The web address: "This shows where the code points BEFORE anything opens. It states facts about the address, not a verdict on the site; it opens only if you click
   the link." The general rows: "This bubble shows what the code CONTAINS - facts, not a verdict on who made it; nothing is opened, joined, called or paid by pointing at it." Witness (N6): no row's
   `limits` nor any decode() words of the made codes contain safe / unsafe / genuine-as-verdict (`/\b(safe|unsafe)\b/i`), and each limit still says it opens nothing by pointing.
6. **BarcodeDetector's path in W-CODE-BUBBLE.** As W-INVOICE-CODES B1: a STUB `BarcodeDetector` injected by the witness that returns the made page's codes WITH `cornerPoints` (the stub's corners = the
   witness's own symbol boxes in canvas pixels, scaled by the canvas size it is handed). Claim B12: every code read `via=BarcodeDetector`, jsQR NOT fetched (0 requests for `jsQR.js`), each target within
   one module of its code, the bubble's words = decode(). Said in the log: a stub, so only our use of the detector's answer is judged, not a real detector. Mutant M10: the detector's `cornerPoints`
   ignored (box null) -> B12 FAILS.
Not in this slice: item 7 (the prior-art search: its own section), item 8 (the owner's question).

### 49.5 RESULT (2026-12-01; bim-ootb #3587, branch `fix/code-bubble-zero`; every number from a log read in this session)
**Built as §49.4, items 1-6.** `pdf/code_scan.js` +onPage; `pdf/index.html` early cards / targets / bubbles + `placeBubble` + one-line title; `pdf/code_formats.js` two limit lines; `pdf/README.md` the bubble + its sources.
- **(1) progress + early bubbles:** a 30-page made file: the Codes line read page 1 ... 30 (30 distinct, increasing), 30 `§PDFCODES-PROGRESS` lines, the page-1 code's bubble opened at log line 23, the
  search ended at line 136, the bubble still open after it, 0 closes. Found on the way: an edit DURING a search would have wiped the early cards (showCodes returned before drawing them) - fixed.
- **(2) placement:** FILM 7's three letters (url, payment, Wi-Fi) at 1400 px: right of the code never fits; LEFT would cover 19,905 / 6,705 / 5,048 px² of text; the page now opens the bubble BELOW
  (0 px² of text, 0 of the code) - `§CODE-BUBBLE-PLACE ... tried=right:nofit,left:19905,below:0,above:nofit`. The witness measures text with the runs IT drew, not the page's reader.
- **(3) title:** all 7 bubbles one line (title height 19.6 px = one line), 14 px, name not cut - the payment code's "Payment code (EMVCo merchant QR, e.g. DuitNow) · page 1" included.
- **(4)** `§PDFCODES-READ ... p1:unknown` (no `:unreadable`). **(5)** no limit / words / note of 12 decoded codes says safe or unsafe; the web / mail / phone / map / unknown limits still say nothing opens by pointing.
- **(6)** a STUB BarcodeDetector with corner points: 7 of 7 codes via BarcodeDetector, 0 requests for jsQR.js, 7 targets within one module (error 0.02-0.03 px), 7 bubbles' words = decode().
**Witnesses (local, run one after another):** W-CODE-BUBBLE `PASS judged=20`, mutants **10/10** (M7 no early cards -> B9, M8 old place -> B10, M9 old title -> B11, M10 corners ignored -> B12, + M1-M6).
W-INVOICE-CODES PASS 40 · pdfed_p0 PASS 12 · pdfed_page PASS 20 · pdf_marks PASS 55 · pdf_write_page PASS 22 · pdf_organise PASS-PARTIAL 103/103 (O8 = this machine's PDFs, item 8) ·
readme 47/48 (R5: odoo.com's digitization page answers 503 today, a link already on main - outside, not this change). CI fast-check steps (precache, script tags, spec paths, boot weight,
manifest round-trip, proof map) PASS locally.
**Guide:** PdfPageGuide §6 text (no "safe"; the long-file and placement lines) and its picture captured again from this branch (the old one showed the bubble over the letter's text and the
old limit line).
**LIVE (2026-12-01):** #3587 merged `6b7f9152` (bot, checks green), Pages deployed by hand (run 46660983276, success); live `pdf/index.html`, `code_scan.js`, `code_formats.js` byte-equal to `6b7f9152`;
W-CODE-BUBBLE `CODEBUB_URL=<live>` **PASS judged=20** - the same placement numbers (below, 0 px²), early bubble at log line 24 before the end at 137, 7/7 via the stub detector.
**Still open from §49.3:** item 6 (headless capture shows no mouse arrow - film-only). Item 8 of the list waits on the owner.

### 49.6 PRIOR ART - the whole suite (WORK-TO-ZERO item 7 = the P8 search; 2026-12-01, one Sonnet research agent, web only; read by the coordinator before filing)
**Owner rule unchanged: NO public "novel" claim.** What the search allows to be SAID, as facts: each of the five pieces alone has prior art; for the five COMBINATIONS no source was found in 39 searches (keyword patent search only, not a claim-by-claim review - a patent attorney's search is the next step before any claim). The selling line stays fast / light / easy / offline.

Scope: web search only (39 searches, 8 page fetches, of which 4 failed). Every row cites the page that says it.
"Not confirmed" means the source did not say it. Rows are summarised from the search tool's reading of each page.
Only the pages listed as fetched were opened directly. KillerPDF source was not read. iLovePDF is only named.

#### Piece 1 - Edit PDF text in place (keep the file, closest-font fallback, flag)

| Product/patent | What it does | Offline/in-browser? | Source URL |
|---|---|---|---|
| Apryse WebViewer (content edit, since 10.3) | Edits text and images directly in a PDF, in the browser. The engine is the C++ SDK built to WebAssembly. Paid add-on. | In-browser (WASM). Vendor says document content never goes to Apryse and air-gapped use works. A fully offline run after first load is not confirmed. | https://docs.apryse.com/web/guides/edit/text-edit , https://docs.apryse.com/web/guides/overview |
| BentoPDF (AGPL-3.0) | Browser toolkit with an "Edit PDF Text" tool. Each text block gets an outline and a format sidebar. | Client-side, self-hostable. Full offline not confirmed. | https://itsfoss.com/bentopdf/ , https://github.com/fivor/bentopdf |
| FVJohnny/pdf-editor (open source) | Click any text to select and replace it. Replaces with Helvetica, so formatting may shift. | Runs from a local Node server, not a static page. | https://github.com/FVJohnny/pdf-editor |
| Aerialist2 (Chrome extension) | Claims true content-stream text editing. | Says it works offline after first load. Open source not confirmed. | https://chromewebstore.google.com/detail/eolpdeagjjcofgdnpjoohmolfpchggbo |
| RevPDF (desktop) | Inline text editing. | Offline desktop app, not browser. | https://www.neowin.net/software/revpdf-450/ |
| Acrobat, Foxit, PDF-XChange, Sejda, iLovePDF, Stirling-PDF | Desktop or web PDF text editors (from the first look). | Mixed. | (first look; not re-checked here) |
| Qoppa PDF Studio, FlexiPDF, Acrobat | Warn when an embedded subset font lacks a typed glyph. FlexiPDF lets you substitute a font or ignore it. Acrobat errors with "No available system font". | Desktop. | https://kbpdfstudio.qoppa.com/text-content-editing-with-subsetted-fonts/ , https://help.softmaker.com/flexipdf2019/en/FontProblems.html , https://helpx.adobe.com/acrobat/kb/error-no-available-system-font.html |

Fact: in-place PDF text editing in the browser, client-side, is clearly prior art (Apryse, BentoPDF). Missing-glyph warning plus substitution is prior art in desktop editors.

#### Piece 2 - "Totals follow" (edit a printed number, dependent totals recompute, formulas inferred)

| Product/patent/paper | What it does | Offline/in-browser? | Source URL |
|---|---|---|---|
| Fillable PDF forms (AcroForm calculated fields) | Totals recompute, but only when an author has set up form fields and their calculation order. Not inferred. | Any PDF viewer with forms. | https://www.wps.com/office-quick-solution/pdf-troubleshooting/how-to-fix-incorrect-pdf-form-totals-by-setting-calculation-order/ |
| Flat-PDF editors (Flipsnack, Sejda guides) | Edit text, but update totals by hand. "PDF editors do not automatically recalculate". | Mixed. | https://blog.flipsnack.com/how-to-edit-a-pdf-invoice-without-redoing-it-from-scratch/ |
| ReflowPDF | Adding an invoice row moves subtotal/tax/total down. Says positions recalculate. Recomputing values is not confirmed. | Web. | https://reflowpdf.com/use-cases/invoice |
| US 5,469,538 (1995) | Document editor keeps a dependency graph of expressions. Editing one recalculates the dependent ones. Expressions are declared, not inferred, and it is not a PDF. | n/a | https://patents.google.com/patent/US5469538A/en |
| US 8,032,822 | A new value in a document's data container propagates to dependent sections. | n/a | https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8032822 |
| US 2008/0154854 | A value entered in one field determines another field. The rule is stored with the document. | n/a | https://insight.rpxcorp.com/pat/US20080154854A1 |
| US 11,210,506 | OCR of invoice images. Uses an expression to compute total from sub-totals to check OCR results. A check, not an edit. | n/a | https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11210506 |
| Rossum AP Checks Extension | Rule checks such as "total equals sum of line totals" and "tax = base x rate" on extracted invoice data. Rules are configured, not inferred. | Cloud. | https://knowledge-base.rossum.ai/docs/accounts-payable-checks-extension |
| Kolb et al., "Learning constraints from spreadsheet data" (Machine Learning, 2017); KU Leuven CIKM | Discovers formulas and constraints from plain values without prior formula info. Proposes a "smart import" that replaces values with formulas. | Research code. | https://link.springer.com/article/10.1007/s10994-017-5640-x/fulltext.html , https://lirias.kuleuven.be/bitstream/123456789/591414/1//cikm_template.pdf |
| TaFor (Luo et al. 2021), SpreadsheetCoder (2021), FORTAP (2021), Auto-Formula (2024) | Predict or recognise formulas among table cells, mostly from headers/context. | Research. | https://ping-luo.github.io/files/2021_Numerical%20Formula%20Recognition%20from%20Tables.pdf , https://arxiv.org/abs/2106.15339 , https://arxiv.org/pdf/2109.07323 , https://arxiv.org/html/2404.12608v1 |

Fact: inferring formulas from plain values is prior art in research. Recompute-on-edit is prior art in forms and document editors. No source found that infers the formulas from a flat printed PDF and recomputes on an in-place edit.

#### Piece 3 - History travels inside the file (stamp, cell story, rewind, merge)

| Product/patent/spec | What it does | Offline/in-browser? | Source URL |
|---|---|---|---|
| PDF incremental updates (ISO 32000) | Each save appends a revision. Earlier states stay in the file and can be rebuilt. Fewer tools still save this way. | Format feature. | https://pdfa.org/presentation/in-defense-of-the-incremental-save/ , https://libpdf.documenso.com/docs/concepts/incremental-saves |
| revpdf (Python CLI) | Inspects incremental revisions inside a PDF and extracts the file as of any earlier revision (rewind). | Local CLI, not browser. | https://pypi.org/project/revpdf/ (fetched) |
| IronPDF revision history (C#) | Saves and signs revisions in the PDF. Lists branching from an earlier version as a use case. | Server/desktop library. | https://ironpdf.com/how-to/revision-history |
| KhervePDF (Windows, open source) | Per-document Git repository; view, compare, roll back. History location on disk not stated; optional GitHub sync. Not inside the PDF. Annotations, not text edit. | Desktop. | https://sourceforge.net/projects/khervepdf/ (fetched, listing only) |
| Univer PDF | Undo/redo while editing. "Cannot retrieve versions from previous sessions". | Browser SDK. Not in the file. | https://docs.univer.ai/guides/pdfs/features/edit-history (fetched) |
| Excel legacy Track Changes / revision log parts (MS-XLSX `rcc`) | Cell-level old/new values stored inside the workbook. 30-day default; lost when turned off or on Save As. | Desktop Excel. | https://learn.microsoft.com/en-us/openspecs/office_file_formats/ms-xlsb/821e3fa4-3683-480a-add9-17e887af5a92 , https://www.icaew.com/technical/technology/excel-community/excel-community-articles/2023/excel-tips-and-tricks-475 |
| Excel "Show Changes" (M365) | Per-cell change list (who, old/new) for about 60 days. Cloud file only. | Cloud. | https://www.sfmagazine.com/articles/2021/august/excel-show-changes-debuts |
| US 8,209,308 | Retrieves revision history from the electronic document and animates how it changed. | n/a | https://uspto.report/patent/grant/8209308 |
| US 8,566,301 | Replay a document's revision history with a slider. | n/a | https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8566301 |
| US 9,372,833 / US 8,533,593 | Store edit events tied to parts of a document; present them. | n/a | https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9372833 , https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8533593 |

Fact: history inside the file, rewind, and per-cell history are prior art (PDF format, revpdf, Excel revision log, patents). Merge of two in-file histories: no source found.

#### Piece 4 - Mark fields, drag the PDF/.xlsx onto a browser ERP, get a DRAFT invoice with the file attached

| Product | What it does | Offline/in-browser? | Source URL |
|---|---|---|---|
| Odoo Accounting (digitization) | Drop PDFs on a purchase journal, Odoo reads them and creates a draft vendor bill for review before posting. | Web ERP. Extraction is an Odoo service; offline not confirmed. Page fetch failed (503), from search summary. | https://www.odoo.com/documentation/18.0/applications/finance/accounting/vendor_bills/invoice_digitization.html |
| OCA `account_invoice_import` / `invoice2data` | Creates a draft supplier invoice and attaches the PDF. invoice2data uses per-vendor YAML templates (a field template, not drawn on screen). | Server module. | https://apps.odoo.com/apps/modules/18.0/account_invoice_import , https://www.GitHub.com/OCA/edi/blob/14.0/account_invoice_import_invoice2data |
| Odoo "AI/OCR Invoice & Bill Digitization" | PDF/image to draft; local Tesseract OCR option; nothing created until user confirms. | Server module; local OCR possible. | https://apps.odoo.com/apps/modules/18.0/account_ai_ocr |
| Eagle Doc (Odoo), Prilk (ERPNext) | Draft invoice / draft Purchase Invoice with the original attached. | Cloud. | https://www.cybrosys.com/odoo-erp-integration/eagle-doc/ , https://prilk.frappe.cloud/solutions/intelligent-doc |
| Business Central Payables Agent / Inbound E-Documents | PDF attachment becomes an inbound e-document and a purchase document draft. | Cloud, preview. | https://learn.microsoft.com/en-us/dynamics365/business-central/payables-agent |
| Ramp Bill Pay | Drag-and-drop creates draft bills and syncs the PDF to the ERP. | Cloud. | https://support.ramp.com/hc/en-us/articles/27542443251987-Creating-draft-bills-on-Bill-Pay |
| Docparser, Parseur | Zonal templates: user draws boxes on a sample document; data pushed to an ERP by webhook/API. | Cloud. | https://docparser.com/blog/zonal-ocr , https://parseur.com/zonal-ocr |
| DocHub | Saves edited documents into Odoo Invoicing (storage, not drafting). | Cloud. | https://www.dochub.com/en/integrations/billing/save-documents-to-odoo-invoicing-using-dochub-integration-easy-to-set-up-and-run |
| iDempiere | No public plugin found for PDF-to-draft-invoice. | - | (search 18, no hit) |

Fact: drop-to-draft-with-attachment and user-drawn field zones are clearly prior art. Every hit is server/cloud. No source found doing it fully client-side, offline, into an iDempiere-style window.

#### Piece 5 - "Code bubble": point at a QR in a PDF, see what it holds before anything opens

| Product/patent | What it does | Offline/in-browser? | Source URL |
|---|---|---|---|
| QReaderX (Chrome) | Hover a QR on a web page to see its content; warns if unsafe. PDFs not mentioned. | Extension. How "unsafe" is decided not confirmed (store page fetch failed). | https://chrome.google.com/webstore/detail/qreaderx-qr-code-reader/ehldnpongcmddeadpnmoikamdpjmfjph |
| Firefox "QRDecoder" add-on | Hover shows the text in a QR. No PDF or phishing mention. | Extension. | https://addons.mozilla.org/en-US/firefox/addon/qrdecoder/ |
| PhiShark (Chromium, v1.0.0, ~30 users) | Says it checks websites, email links, QR codes and PDFs for phishing. Discloses collecting web history and site content. | Extension; analysis method not confirmed local. | https://chromewebstore.google.com/detail/phishark-browser-phishing/mfegmmnkbalapbgilfchfdmkleopddhl , https://s4e.io/research-hub/phishark |
| Kod (Chrome), "QR Code Scanner" (Chrome) | Read QR codes in PDFs open in Chrome and list them by page. No phishing checks mentioned. | Extension. | https://chromewebstore.google.com/detail/hiimmlknfpjhehchmgphddapoddiphmg , https://chromewebstore.google.com/detail/opeaigbglpojgmplbcglfilnhnekpkfn |
| sniffQR | Shows QR contents before you act; entry and final URL of redirects. | Extension (Firefox/Chrome/Edge). | https://addons.mozilla.org/firefox/addon/sniffqr/ |
| MalwareTips "Quishing scanner · client-side" | Title says client-side quishing scanner. Page refused fetch (403); PDF support and host checks not confirmed. | Web, client-side per title. | https://tools.malwaretips.com/qr-scan |
| Media Atelier QR-Code Validator | Validates Swiss QR-bill; "all data is processed exclusively in your browser". | In-browser. Offline not confirmed. | https://www.mediaatelier.com/en/Tools/QRValidator/ |
| smartive swiss-qr-bill-decoder, swiss_qr_bill gem | Read Swiss QR-bill from image or PDF and decode. | Local CLI/library. | https://awesome.ecosyste.ms/projects/github.com%2Fsmartive%2Fswiss-qr-bill-decoder , https://www.rubydoc.info/gems/swiss_qr_bill/file/README.md |
| EMVCo parsers: emvco-qr-sdk (browser, CRC-16 check), emvqr-parser, mcp-qris (QRIS, CRC, no network) | Parse merchant payment QR fields and check CRC. No DuitNow/PayNow-specific tool found. | Libraries; browser for emvco-qr-sdk. | https://socket.dev/npm/package/emvco-qr-sdk , https://npmjs.com/package/emvqr-parser , https://mcpservers.org/servers/ezkielynagroup/mcp-qris |
| ZATCA QR libs (@talha7k/zatca-qr browser-first; @axenda/zatca) | Encode (and helpers for) ZATCA TLV/Base64 QR. Decoder page not found. | Libraries. | https://www.pkgstats.com/pkg:@talha7k/zatca-qr , https://github.com/axenda/zatca |
| MyInvois | Validated e-invoice carries a QR link to the IRBM portal. No offline decoder tool found. | - | https://sdk.myinvois.hasil.gov.my/einvoicingapi/11-qr-code/ |
| pdf-qr.js, pdf-image-qr-scanner | Libraries: render PDF pages with pdf.js, decode QR with jsQR. | Browser libraries. | https://awesome.ecosyste.ms/projects/github.com%2Frexshijaku%2Fpdf-qr.js , https://www.npmjs.com/package/@openhealthnz-credentials/pdf-image-qr-scanner |
| Email gateways: Proofpoint, Mimecast (URL Protect, attachment QR scan Aug 2025), Microsoft Defender for O365, Kaspersky SMG, Check Point (PDFGuard) | Extract QR codes from PDF attachments and analyse the URL before delivery. | Cloud/server, network lookup. Not a viewer. | https://www.proofpoint.com/us/blog/email-and-cloud-threats/malicious-qr-code-detection-takes-giant-leap-forward , https://mimecastsupport.zendesk.com/hc/en-us/articles/43099658664211-URL-Protect-Enhanced-Attachment-Scanning-for-QR-Codes-Aug-2025 , https://techcommunity.microsoft.com/t5/microsoft-defender-for-office/protect-your-organizations-against-qr-code-phishing-with/ba-p/4007041 , https://www.kaspersky.co.uk/blog/qr-phishing-protection-technology/28775 , https://blog.checkpoint.com/research/pdfguard-ai-engine-against-growing-threats-in-pdfs/ |
| Abnormal | Blog on QR under PDF annotations; detection method not described. | Cloud. | https://abnormal.ai/blog/pdf-annotations-mask-malicious-qr-codes (fetched) |
| US 8,632,013 / US 9,117,000 | Parse an electronic document, decode a QR image in it, add a link element to the decoded address, display the referenced info. No warning step seen in excerpts. | n/a | https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/8632013 , https://uspto.report/patent/grant/9,117,000 |
| Acrobat, Foxit, Okular, Chrome/Firefox/Edge built-in viewers | No QR decode found. Acrobat warns on internet links (not QR). Foxit 2026.1 "PDF Action Inspector" scans JavaScript, not QR. Okular and Firefox have open wish/idea requests for it. | - | https://helpx.adobe.com/acrobat/current/allow-or-block-links-internet.html , https://www.helpnetsecurity.com/2026/03/31/foxit-pdf-action-inspector-windows-macos/ , https://bugs.kde.org/show_bug.cgi?id=453079 , https://connect.mozilla.org/t5/ideas/qr-code-decode-firefox/idi-p/105653 |

Fact: decoding QR codes inside PDFs is prior art (extensions, libraries, gateways, a patent). Hover-to-preview QR content is prior art on web pages (QReaderX, QRDecoder). Payment/e-invoice QR parsers with CRC exist, one scheme each.

#### Combinations

| Combination | Closest found | Gap (what it does NOT do) | Source |
|---|---|---|---|
| (a) In-place PDF edit + totals recompute | AcroForm calculated fields; ReflowPDF row reflow; US 5,469,538 live recalculation | Forms need author-built fields. ReflowPDF moves positions; value recompute not confirmed. Patent is not PDF and formulas are declared, not inferred from print. | wps.com (above); https://reflowpdf.com/use-cases/invoice ; https://patents.google.com/patent/US5469538A/en |
| (b) In-place PDF edit + history inside the file | PDF incremental save (Acrobat-style), revpdf rewind, IronPDF revisions | revpdf does not edit text. IronPDF is a code library. No browser editor found that shows a per-value story or merges histories. | https://pdfa.org/presentation/in-defense-of-the-incremental-save/ ; https://pypi.org/project/revpdf/ ; https://ironpdf.com/how-to/revision-history |
| (c) PDF editor hands off to ERP as a draft | DocHub to Odoo (stores document); Odoo/BC/Ramp drop-to-draft (no editor); Docparser zones to ERP by webhook | No source where the same tool edits the PDF and then drops it as a draft into a browser ERP window. All cloud. | dochub.com (above); odoo.com (above); docparser.com (above) |
| (d) QR preview inside a PDF viewer/editor (anti-quishing) | PhiShark (QR + PDF phishing, extension); Kod (QR in Chrome PDFs, no safety); email gateways (server) | No mainstream viewer (Acrobat, Foxit, PDF-XChange, Okular, browser built-ins) found doing it. Extensions found are not confirmed on-device, or have no safety facts. None found parsing payment/e-invoice QR with CRC in the PDF. | chromewebstore PhiShark; Kod; vendor pages above |
| (e) One product doing 3+ of the 5 | None found. Apryse/Nutrient SDKs offer edit + version control (Nutrient: "full version control and audit logs", app-level, not in the file) | No QR inspection, no total inference, no ERP draft in the same product. | https://www.nutrient.io/sdk/solutions/editing/ ; https://docs.apryse.com/web/guides/overview |

#### Verdict, stated as facts

- Each of the 5 pieces, taken alone, has clear prior art. In-browser in-place PDF text edit: Apryse WebViewer, BentoPDF. Formula inference from values: Kolb et al. 2017 and later papers. Recompute on edit: AcroForm, US 5,469,538. History inside the file with rewind: PDF incremental updates, revpdf, Excel revision log. Drop-to-draft with attachment and drawn field zones: Odoo, OCA, Business Central, Ramp, Docparser, Parseur. QR in PDF decode: Kod, PhiShark, pdf-qr.js, email gateways, US 8,632,013. Hover QR preview: QReaderX (web pages).
- Most prior art for pieces 4 and 5 is cloud or server. Client-side or offline examples exist for piece 1 (Apryse, BentoPDF) and for single-scheme QR parsing (Media Atelier, emvco-qr-sdk). No source was found that does pieces 4 or 5 fully on-device and offline.
- For combination (a), inferring formulas from a flat printed PDF and recomputing after an in-place edit: no source found in 39 searches.
- For (b), a browser PDF editor whose history lives in the file, with a per-value story and merge: no source found in 39 searches.
- For (c), one tool that edits the PDF and hands it to an ERP as a draft with the file attached: no source found in 39 searches.
- For (d), on-device QR preview inside a PDF viewer showing host facts and payment/e-invoice parsing with CRC: no source found in 39 searches. Nearest are PhiShark (method not confirmed local) and the email gateways (server-side).
- For (e), one product doing 3 or more of the 5, offline in a static page: no source found in 39 searches.
- Limits: web search only. Patent search was by keyword, not by classification or claim-by-claim review. Several Chrome Web Store pages and the Odoo doc page could not be fetched. "No source found" is not proof that none exists.

Search queries used (39):
1. edit PDF invoice number totals recalculate automatically
2. PDF viewer preview QR code URL before opening quishing
3. edit history embedded inside PDF file audit trail incremental update rewind
4. open source browser PDF editor edit existing text in place client-side offline
5. email security scan QR codes in PDF attachments quishing Proofpoint Mimecast Abnormal Check Point
6. Adobe Acrobat QR code detection warning in PDF link preview
7. inferring spreadsheet formulas from printed table numbers infer arithmetic relations document
8. patent editing value in a document image automatically recalculating dependent totals invoice
9. xlsx embedded cell change history audit trail stored inside workbook custom XML part
10. EMVCo merchant QR CRC decoder DuitNow PayNow QR parser offline web tool
11. Foxit PDF editor QR code phishing detection scan QR in document
12. browser extension decode QR code in PDF hover show URL anti-phishing
13. Abnormal Security QR code PDF attachment decode detection; Mimecast QR code attachment scanning; Check Point Harmony Email QR code PDF
14. Swiss QR-bill decoder validate in browser offline; ZATCA QR TLV decoder online; MyInvois QR validation link
15. drag and drop PDF invoice into ERP creates draft vendor bill attachment Odoo Business Central e-documents
16. PDF editor "recalculate" totals when line item edited flat PDF invoice spreadsheet-like (extended)
17. patent QR code in electronic document viewer decode display destination URL before navigation warning
18. iDempiere import PDF invoice attachment create draft invoice OCR plugin
19. in-browser template zonal extraction draw boxes on PDF fields client-side no upload invoice data
20. PDF text editing substitute missing glyph closest font warning flag edit text without embedded font
21. Chrome Edge Firefox built-in PDF viewer detect QR code show contents
22. Okular OR "PDF-XChange" barcode QR recognition read QR code in PDF
23. PDF editor send document to ERP create draft invoice integration plugin Acrobat Foxit SAP Dynamics
24. patent document change history stored within the document file itself replay edits rewind embedded revision log
25. Factur-X ZUGFeRD editor in browser client-side edit invoice data visual PDF
26. Apryse WebViewer content editing edit PDF text in browser WebAssembly offline
27. Microsoft Defender for Office 365 QR code detection PDF attachment
28. ZATCA e-invoice QR code TLV base64 decoder tool open source browser
29. infer formulas from spreadsheet values without formulas recover relationships sum detection tool
30. Excel cell history add-in track every change per cell stored in workbook
31. Mimecast QR code detection attachments PDF
32. Check Point Harmony Email QR code inside PDF attachment detection
33. PDF editor built-in QR code scanner shows QR content inside document
34. MyInvois validated e-invoice QR code link format myinvois.hasil.gov.my share verify
35. PDF editor with embedded version history branch merge edits travel with file
36. invoice extraction validation line items sum equals total check Rossum Nanonets math validation
37. pdf.js QR code detection feature request decode QR in viewer
38. PhiShark browser extension QR codes PDFs phishing protection
39. patent modifying a numeric value in a PDF document automatically updating dependent computed values inferred relationships among numbers in the page (extended)

Pages fetched: Univer edit-history doc, revpdf (PyPI), KhervePDF (SourceForge listing only), Abnormal blog. Fetch failed: QReaderX and PhiShark Chrome Web Store pages (consent redirect), MalwareTips QR scanner (403), Odoo 18 digitization doc (503).

### 49.7 SPEC (2026-12-02) - item 8: the QR reader over the PDFs on this machine, by COUNT only (owner 2026-12-02, verbatim: *"yes u may"*)
**Privacy (§17):** numbers only. No file name, path, content or decoded payload is printed, logged to git, put in a PR, a film or a card; the page's own § lines (which carry the file name) are read in memory and dropped.
**The set:** the same as W-PDF-ORGANISE O8 `machineFiles()`: every `*.pdf` under `$HOME` (not node_modules / .git / .cache / .npm / .claude / test corpora), one per distinct content (sha1).
**The probe** (scratchpad, not committed; the page served from a bim-ootb worktree at `origin/main`): each file opened in the real `/pdf` page in headless Chromium (jsQR path - headless has no BarcodeDetector), twice:
NEW = `pdf/code_scan.js` as live (§49.1-§49.4) and OLD = the scanner before §49 (`662a2604`), the rest of the page the same. Counted per engine: files opened / refused (password, broken) / timed out (180 s);
files that could hold a code; files and codes found, by format; empty or stretched reads REJECTED (phantoms); retry renders and what they found; scan time (sum, max). NEW only: every code's bubble
opened by pointing - its place (`§CODE-BUBBLE-PLACE` side) and how much page text it covers (the page's own number, overlapPx2); codes with no target.
**Issues it exposes:** a real file that crashes or hangs the scanner; a code OLD found and NEW lost (or the reverse, said); a phantom on a real file; a bubble that must cover text on a real layout.
It is a measurement, not a witness: no PASS is claimed; the numbers go in §49.8.

### 49.8 RESULT (2026-12-02) - item 8 DONE: the QR reader over the 167 PDFs on this machine, count only (probe in the session scratchpad; page at bim-ootb `origin/main` = live `6b7f9152`)
| | NEW (live, §49.1-§49.4) | OLD (before §49, `662a2604`) |
|---|---|---|
| files (distinct by content) | 167 | 167 |
| opened / refused (password, broken) / timed out at 180 s | 153 / 10 / 4 | 154 / 10 / 3 |
| crashes, page errors | 0, 0 | 0, 0 |
| files with a page that could hold a code | 121 | 122 |
| files with codes / codes said | **1 / 6** | 10 / 18 |
| of those: EMPTY reads shown as a code (phantoms) | **0** | **12** (in 9 files) |
| reads rejected as empty or stretched | 13 | (no filter) |
| smaller retry renders / codes they found | 1,834 / 0 | - |
| scan time, sum / max | 1,282 s / 138 s | 1,063 s / 164 s |
**What it shows:** (1) **No real code was lost.** OLD's 18 = 12 empty phantoms + 6 real codes; NEW shows the same 6 (each 63 printable characters, one file) and none of the 12 phantoms - the §49.1 filter is
right on real files, not only on the public corpus. (2) **The 6 real codes are a kind no row knows**: "a code this page does not know" + raw text, by design. Whether that kind deserves a row is the owner's
call (the owner can open the file; its kind is not named here, §17). (3) **Bubbles on real codes:** 6 of 6 opened, each placed ABOVE its code, covering 0 px² of page text; 0 codes without a target.
(4) **Cost found - measured and CLOSED in §49.9 (keep as is):** the §49.3 smaller retry render ran on 1,834 pages here and found NOTHING; scan time +21 % (sum) and one more file over the 180 s limit (4 vs 3). It earned its place on
made letters and SIX's guideline (2 real QR-bills). Next lever, MEASURE first: are SIX pages 42 / 50 vector (paths) or pictures? If vector, retry only pages whose `paths >= PATHS`; if not, cap the retry by page
count or time. Not changed in this session.
**Not covered:** the 10 refused files (password / broken - the page refuses them before any scan); the 4 timeouts were not scanned to the end; BarcodeDetector's real behaviour (headless has none).

### 49.9 RESULT (2026-12-02) - the retry render, measured: KEEP it as it is; the limit proposed in §49.8 (4) is REFUTED (owner "Go"; no code changed, so no witness)
**Spec (measure first, §49.8 (4)):** which pages does the §49.3 retry render rescue, and are they drawn as shapes or as pictures? If shapes, retry only pages with many paths.
**Measured** (probe in the session scratchpad over SIX's 70-page QR-bill guideline, the page at live `6b7f9152`): 69 pages might carry a code; 10 gave a code on the first look; the retry ran on 61 pages and rescued **2** (pages 42 and 50);
tiles rescued 0. **Both rescued pages hold exactly ONE PICTURE** (`images=1`; `paths` 274 and 195) - they are picture QR codes, not shapes. Of the 61 retried pages, 41 had no picture (paths only: drawn table lines) and the retry found 0 there;
20 had a picture and found 2.
**So:** (1) "retry only pages with many paths" would have LOST both real QR-bills - the opposite of the cost it was meant to cut. (2) The cost is small per page: SIX 35.7 s -> 48.1 s (§49.3) for 61 retries = 0.2 s each; on this machine
0.12 s each (1,834 retries, +219 s over 154 files); the older scanner's slowest file (164 s) was slower than the new one's (138 s), so the extra 180-s timeout in §49.8 is not shown to be the retry's. The scan runs behind the page, which is already usable.
(3) The only lever left that would not lose recall is a square-picture test (retry a picture page only if some picture is about square and QR-sized, from the operator list's transform), worth about 0.1 s a page. **Decision: no change** - a recall risk for a saving
nobody feels. Reopen only if a real file's scan time becomes the complaint; then measure picture shapes on this machine's 154 files before any limit.

## 50. MARKS ON ANY PAGE, AND LINES ACROSS PAGES (build order 1; owner 2026-12-02: *"Go"*; spec before code)
**Why, by count (§37.1):** 53 of the 70 real invoices that carry their own XML stop at the one-page rule (37 have no line table on page 1, 16 have lines over several pages). **Caveat said honestly:** since §40.1 a file that carries its XML drafts
WITHOUT marks, so those 70 are the yardstick for what the MARKS can express, not the whole demand; the demand is a printed invoice with NO XML whose lines run to page 2+ (this machine holds 18 commercial PDFs, so the count of that case here is small).
**Facts read this session (file:line):** a template names ONE page - `tpl.sheet` is `Report` or `Report pN` (`pdf/pdf_history.js:16-17` `sheetOf/pageOf`); the drop reads exactly that page (`erp/overlay/door_drop.js:249-250`); `DoorMarks.cells/judge/template`
take ONE reader result `R` (`pdf/door_marks.js:50,68,78`); the engine treats a cell address as an OPAQUE key into the values it is handed - only line cells are built as `cols[role] + row` over `from..to` (`erp/sheet_door.js:99,105,120-121`).
**So the engine needs no change.** The new work is in `pdf/door_marks.js` (pure), the panel, the drop's page reads.
### 50.1 The data (all keys optional; a template without them is byte-for-byte today's)
- a header address may carry its page: `"p2!C5"` = page 2, cell C5; unqualified = the page of `tpl.sheet`.
- `lines.page` = the page of `lines.from..to` and `lines.cols` (default: the page of `tpl.sheet`);
- `lines.more` = `[{ page, from, to, cols }]` = the table CONTINUES on those pages, in this order; `cols` = that page's own column letters for the same roles (the reader letters each page by itself).
### 50.2 The model (pure, `pdf/door_marks.js`)
`assemble(tpl, rd)`: `rd` = one reader result (the page of `tpl.sheet`; the old call) OR a function `page -> reader result`. No page key in the template -> returns `{ tpl, R: rd }` UNCHANGED (identity: same objects, M6 byte-identical stays true). Otherwise returns the engine's
view: header cells copied from their pages under their qualified key; the line blocks laid into ONE virtual run of rows (block 1 rows, then each `more` block's rows, re-keyed to block 1's column letters, row numbers 1..N); the template given to the engine has `lines:{from:1,to:N,cols: block 1's letters}`.
A page that cannot be read, or a block whose role has no column -> a problem in words (page number named), never a guess. **One number style per use:** the pages a template reads must share the reader's style (1,234.56 vs 1.234,56) - else refused in words naming both pages.
`cells`, `judge`, `value`, `template`, `picksOf` take `rd` and call `assemble` first; messages that name a row name `page n, row m` when the template spans pages.
`continueBlock(R1, block1cols, R2)`: for a continuation page, each role's column is found BY POSITION - the column of page 2 whose x-centre (from the reader's own `map[cell].box`) is nearest the x-centre of the role's column on block 1, within half a column width; a role with no such column is
reported (the user presses it); the result is written into the template as explicit `cols` (data, not a rule applied later). `bodyRows` runs on the continuation page for its from..to.
**Found by the first run of the witness (spec amended before the fix, 2026-12-02):** (a) every header cell of the assembled view is stored under its PAGE-QUALIFIED key (`p1!B3`), also on the base page - an unqualified `B3` collided with the virtual line cell `B3` and the engine read an item as the date;
(b) the assembled template carries `__assembled` so assembling it again (the ERP's XML-agreement check does) changes nothing; (c) a single-page template given a reader FUNCTION is asked for its one page.
### 50.2b A page with NO table still gives its text as cells (opt-in) - found necessary by the same run
`ReportReader.read` returns an EMPTY sheet for a page with fewer than two lines of three or more cells (`pdf/report_reader.js:150`). A cover page that holds only the header block (customer, number, date) therefore cannot be marked at all - which is exactly the
37-of-70 first stop of §37.1 ("page 1 holds no table"). **Rule:** `read(pages, { page, textCells: true })`: on such a page, the page's printed lines become cells, one row per line in reading order, the cells of a line lettered left to right (A, B, ...), numbers typed by the
rule used outside a number column (only a figure printed AS a figure); the verdict stays INCONCLUSIVE, no total is looked for, `stats.textPage = true`. **Opt-in:** the default read is untouched (every witness and every marked file reads as before); a page WITH a table reads identically either way.
The marks panel and the drop read with the option on. Nothing is added to what the page prints.
### 50.3 The drop (`erp/overlay/door_drop.js`)
`DoorMarks.pagesOf(tpl)` = the pages the marks name (sorted, unique). The drop refuses with the existing words if any page is above `r.pages` ("The marks name a page this PDF does not have (...)"), reads every named page again (`ReportReader.read(r.items, {page})`),
passes `rd(page)` to `judge` / `cells`. History check, code check and the rest are unchanged (the carried history already binds each page's snapshot, `pdf_history.js:33-35`).
### 50.4 Witness W-MARKS-PAGES (`pdf/tests/witness_marks_pages.js`, node over the REAL reader on MADE multi-page PDFs written with the repo's own writer; every claim names its issue)
G1 IDENTITY: no page key -> `assemble` returns the same objects; `cells`/`judge` equal today's on the made sample (the single-page path is untouched).
G2 HEADER p1, LINES p2: ready; the staged cells equal the SAME invoice made on ONE page (two layouts, identical engine input - W-SHEET-DOOR D2's idea); the issue: marks tied to page 1 only.
G3 LINES OVER 3 PAGES: rows in order across pages, quantity x price proved on every page, subtotal (printed on the last page) = the sum of ALL pages; one amount altered on page 2 -> refused, the words say `page 2, row n`; the issue: a continuation silently dropped.
G4 COLUMNS BY POSITION: page 2 has a column page 1 lacks (the reader's letters shift) -> roles still land on the right columns; a role with no column at that x -> said in words, nothing guessed.
G5 STYLE: page 2 prints 1.234,56 and page 1 1,234.56 -> refused in words naming both pages.
G6 A template naming page 5 of a 3-page file -> not ready, words naming page 5 (the drop's own pre-check is W-DOOR-DROP P10).
G7 The reader's opt-in text cells: a page with no table -> default read EMPTY, opt-in read its text as cells (still INCONCLUSIVE); a page WITH a table -> identical either way (sheet, boxes, style, verdict).
Mutants (`MARKPAGES_MUTANTS=1`, a CHILD run must print FAIL for the named claim; a crash is not a kill): only block 1 read (G3), every address read from page 1 (G2), columns matched by letter not position (G4), style check off (G5), the opt-in text cells ignored (G7). INCONCLUSIVE when nothing was judged.
**W-DOOR-DROP P10 (local, the real ERP page):** a MADE 3-page invoice (header + 2 lines on page 1, 2 on each of pages 2-3, totals on page 3; marks over all three pages, made the way a person marks it - `marks_fixture.makeMulti`) dropped -> ONE draft with all 6 lines equal to the oracle's (the same rows declared straight into I_Invoice, AD_Process 207); a figure on page 3 changed by another tool (line 6 and the totals together) -> refused naming `Page 3, row 3`, 0 groups; marks naming page 5 -> refused in words, 0 groups. Mutant M15: only the first page read (P10).
### 50.5 Slices (each: spec above, witness, live check)
**A (this):** 50.1-50.4 + the drop (W-DOOR-DROP gains a made 3-page marked PDF -> ONE draft, all lines, equal to the made invoice; page 3 changed outside -> refused). **B:** the panel - pressing marks on any page (a role's value shows its page), "the table continues on this page"
(calls `continueBlock`), the verdict names pages; W-PDF-MARKS gains the made 3-page invoice marked by presses. **C:** W-HAND-MARKS re-run over the 70 public XML files: the Ready count (was 2) and draft-equals-XML, by first stop; numbers only.
Out of scope here: marks over a part of a cell (build order 2), a table that does not repeat its columns by position (said in words, user presses).

### 50.6 RESULT slice A (2026-12-02; bim-ootb #3588 `0be8860d`, CI fast-checks pass; logs read, numbers from them)
Built as §50.1-50.4: `door_marks.js` (assemble / engine / pagesOf / continueBlock, page-qualified keys, identity for a template with no page key), `report_reader.js` opt-in `textCells`, `door_drop.js` reads every named page (+ the repo's version bump, CACHE_VERSION v1176).
**Three things the first run of the witness found, fixed and written into §50 above:** unqualified header keys collided with the virtual line cells (`B2` was both the partner and a line cell: the engine read an item as the date); the assembled template had to be idempotent; and a cover page with NO table gave an
EMPTY reader sheet, so its header could not be marked at all (§50.2b - the 37-of-70 stop of §37.1). **Witnesses:** W-MARKS-PAGES `PASS judged=7` (G1 identity ... G7 text cells), mutants 5/5; W-DOOR-DROP `PASS judged=75` incl. **P10** (a made 3-page invoice -> ONE draft, 6 lines, equal to the oracle; a figure changed on page 3 -> `Page 3, row 3: quantity x price is 50.00, but the page prints 55.00`, 0 groups;
marks naming page 5 -> refused in words, 0 groups), mutants M10 and M15 killed; W-SHEET-READER PASS 89, W-PDF-MARKS PASS 55, W-SHEET-DOOR PASS 44, W-HAND-MARKS PASS 78 (unchanged: 2), pdfed_page 20, pdfed_p0 12, pdf_write_page 22.

### 50.7 RESULT slice B (2026-12-02; bim-ootb #3589)
The panel: a page selector ("You are marking page n"), a press records its page, "This page continues the table" (columns by position), each continuation listed and removable, text cells make a table-less page pressable; Download .xlsx says marks over several pages travel in the PDF only and carries none.
**W-MARKS-PAGES-PAGE** (new; the real page, real clicks and downloads) `PASS judged=5`, mutants 3/3: A a 3-page invoice marked by presses - with the subtotal pressed and only page 1's lines it says `Not ready: The lines add up to 153.50, but the subtotal prints 490.50.`, after "This page continues the table" on pages 2 and 3 it says `Ready for the ERP`, and the marks equal the node fixture's;
B a cover page with only the header + lines on pages 2-3 -> READY, lines page recorded as 2; C the saved PDF carries `_door_tags.json` (poppler), an independent node read judges it READY, reopened it shows the marks; D the .xlsx says so, no `_door_tags` sheet. (A mutant that crashed instead of failing a claim was made to FAIL: a witness scenario now reports a press that cannot be made as FAIL.)

**LIVE (2026-12-02):** #3588 `0be8860d` and #3589 `6dc925a2` merged by the bot (checks green), Pages deployed by hand (run 46752394501, success; the live `erp/overlay/door_drop.js` is the deploy's minified build of the merged source and contains the new code). W-MARKS-PAGES-PAGE `MARKPAGESP_URL=<live>` **PASS judged=5**; W-DOOR-DROP `DOORDROP_BASE=<live> DOORDROP_ONLY=P10` **PASS judged=3** (one draft with 6 lines equal to the oracle; page 3 changed -> refused by name; page 5 named -> refused). The guide (PdfPageGuide marking line + limits) says it, with the 90-file result.

### 50.8 RESULT slice C - the ideal marker over several pages, measured on the 90 public invoices (2026-12-02; W-HAND-MARKS `HM_PAGES` on, `HM_PAGES=0` = the §37.1 baseline)
**Baseline reproduced first** (corpus re-downloaded from `corpus_public_manifest.json`, 90 of 91 files, sha-checked): Ready **2** of 70, `page1-no-table` 37, `lines-more-than-one-page` 16. **With multi-page marking** (header on the page that prints it, lines on the first page that prints lines, the later pages by the product's own `continueBlock`, totals after the last line):
**Ready is still 2 of 70.** The 53 files moved on one step: `multi:no-line-table` 25, `multi:lines-not-all-printed` 25, the page's own verdict (Subtotal) 3; the rest as before (date 4, partner 3, quantity merged 2, with unit 1 on page 1, no line row 1, XML without lines 4).
**What still stops those 50 (by count):** **38** have EVERY line located (the amount or price is printed on a row) but the **quantity is printed with a unit** ("20 Stk"-style) - not a plain cell; 8 are not located on any page; 3 only some; 1 other. And **the number is inside a longer cell in 64 of 70, the country in 65 of 70** (build order 2).
**What it says:** the one-page rule was a gate but NOT the binding one - removing it moves 53 files one step and every one stops at the same next wall. **By count the next lever is build order 3 (quantity with a unit): ~38 of 70.** It was a no-op on the commercial documents (§36.4) but it is the wall on this public set; the unit table of #3558 (draft) is reusable.
Then build order 2 (mark a PART of a cell: number 64, country 65) - needed for "draft equals XML on every field" and for a new partner. The ERP half (drafting the 2 Ready) is unchanged: both refused "Invalid Country" as they are, drafted with the partner in the books, equal on every marked field.

### 50.9 How common is "a quantity printed with a unit"? (owner 2026-12-02: *"how often ... on real docs?"*, *"yes run it, and research if it is a factual issue"*; counts only, §17)
**Probe** (scratchpad `unit_probe.js`, the reader of bim-ootb `origin/main`; not committed): a quantity row is PROVED, never guessed - a cell whose leading figure q (a plain cell, or "q + a short word") times a numeric cell p equals another numeric cell a on the same row, q != 1.
| Set | Files opened | With a readable table | Files with a PROVED quantity row | printing it WITH a unit | plain |
|---|---|---|---|---|---|
| this machine's PDFs (167 distinct) | 157 | 117 | **7** | **0** | 7 |
| public e-invoice samples (90; the German Factur-X / ZUGFeRD set) | 90 | 88 | 36 | **36** (units: Stk 85 rows, m² 15, kg 2) | 0 |
| of which with their own XML inside / without | 70 / 20 | | 36 / 0 | 36 / 0 | |
**What it says:** (1) on THIS machine, of the 7 files that have any provable quantity column, 0 print a unit (50 files hold "number + word" cells - dates, page counts - none is a proved quantity). The sample is thin (7). (2) In the German test set every file with a provable quantity prints a unit ("Stk") -
but **all 36 carry their own XML, which the ERP already drafts from WITHOUT marks (§40)**. So the 38 "unit" stops of §50.8 are files the marks path is not needed for; §50.8's yardstick measures what MARKS can express, not demand. The demand for quantity-with-a-unit through MARKS is a PDF with NO XML that prints one: **measured 0 of 7 here, 0 among the 20 no-XML public files** (none has a provable quantity at all).
**Research (the unit in the DATA vs on the PAGE):** the unit is mandatory per line in the data of EU / Peppol e-invoices (EN 16931 BT-130, rule BR-23, a UN/ECE Recommendation 20 code with the Rec 21 extension; Peppol BIS example `C62`) and in Peppol PINT Malaysia (IBT-130, cardinality 1..1, rule IBR-CL-23).
The MyInvois SDK's own mandatory/optional status for the line unit was NOT confirmed (its page could not be read; the IRBM consolidated-e-invoice guideline lists "Measurement" as optional). Nothing found makes a unit PRINTED on the human page mandatory; no UK per-line rule found (shipping guidance only).
Sources: docs.peppol.eu (BR-23, BT-130, PINT-MY ibt-130), sdk.myinvois.hasil.gov.my/codes, the Deloitte summary of the IRBM guideline (hasil.gov.my). Web search only, snippets, not the standards' own text.
**Decision (coordinator):** quantity-with-a-unit via marks is DEMOTED - build order 3 waits for evidence of a no-XML PDF that prints one (more real invoice PDFs, or the owner's). The same caveat holds for build order 2 (a part of a cell: number 64 / country 65 of 70 are XML-carrying files too). The yardstick's 70 files all have XML; a fair next yardstick is real invoice PDFs WITHOUT XML.

### 50.10 The unit count on public invoice PDFs WITHOUT XML (owner 2026-12-02: *"run the count on public invoice PDFs without XML then"*; counts only; the files are not committed)
**Sources found:** public real no-XML invoice PDFs are scarce. Used: invoice2data's own test PDFs (`invoice-x/invoice2data`, MIT; 13 files: AWS, Azure, Flipkart ... - SaaS and e-commerce invoices) and a 120-file sample of `AyoubChLin/CompanyDocuments` `invoices/` (Hugging Face, Apache-2.0) - **synthetic**: order ids 10248+ are the Northwind sample database, each a 4 KB templated page. Real supplier invoices with units are private.
**Two probes, because each alone failed on one set** (`unit_probe2.js` = a quantity row PROVED by q x price = amount on a row; `unit_probe3.js` = the column TITLED Quantity / Qty / Menge / Jumlah ..., cells with a unit word vs plain). The proof probe finds nothing where no per-line amount is printed (the Northwind pages print Quantity and Unit Price, no line amount); the header probe misses the German files (it found only 3 of the 36 that print "Stk": their column heads are not in its word list).
| Set | proof probe: quantity rows proved (plain / with unit) | header probe: files with a Quantity-titled column (plain / with unit) |
|---|---|---|
| invoice2data, real, no XML (13) | 0 / 0 (12 have a table) | 2 / 0 |
| Northwind-synthetic, no XML (120) | 0 / 0 (no line amount printed) | 120 / 0 (plain integers) |
| public German e-invoice set (90; 70 with XML) | 0 plain / 36 files with a unit (all with XML) | 3 / 0 (misses the rest) |
| this machine (167) | 7 files plain / 0 with a unit | 0 / 0 |
**What it says:** among public invoice PDFs WITHOUT XML there are **2 real files with a quantity column, both plain**, and a synthetic set of plain integers: **no evidence of a no-XML PDF printing a quantity with a unit - and almost no evidence either way**. The only place a unit is printed is the German set that carries its XML. Public data cannot answer the question; the quantity-with-a-unit
decision of §50.9 stands (demoted). To decide it, real invoice PDFs from the owner's own suppliers (a handful, counted by number only) are the one source that would.

## 51. What users value in PDF editing (research 2026-12-02; owner: *"Research first what users value in PDF editing"*; web search only, SOURCES ARE MOSTLY VENDORS - directional, not a ranking; no neutral survey found)
**What the sources say**
- **Pain (Smallpdf survey of U.S. workers, a vendor's own):** 81% rank *editing limitations* in their top 3 PDF frustrations, form filling 57%, conversion / formatting failures 50%. Usage on Smallpdf's own base: compression 34%, e-signing 19%, PDF-to-Word 16%. Adobe (finance professionals): 61% regularly edit a PDF, 64% regularly sign one.
- **Valued features (Capterra reviewers; G2; Foxit's blog):** annotation and comments, e-signature, full-text search, merge / append, rearranging, deleting and rotating pages; EASE OF USE first (G2, Foxit); then OCR for scans, password protection, mobile viewing. Complaints on G2: missing features in free versions, hard-to-find advanced tools.
- **Complaints about editing itself (vendor guides, indicative):** an edit becomes a NEW text box in the editor's own font, so it stands out; fixed text boxes make one extra word push a line over and the layout has to be repaired by hand; missing font data garbles characters.
- **Upload and cost:** browser tools send the file to a server (some guides tell you to check how long they keep it); Acrobat Pro lists at $19.99 a month; alternatives sell lifetime licences; some are Windows-only (PDF24, EaseUS) or online-only (DocHub). Nothing found on privacy concern as a measured share of users.
**How we line up (coordinator's reading, not a finding):**
- **Match:** editing text where it stands with a flagged substitute font (the top-listed pain); offline and no upload; free; Organise (merge, split, rotate); a one-page tool is easy to learn.
- **Not available to a user who wants the basics:** e-signature, compression, filling forms, annotation / comments, OCR for scans, password protection (a locked file is read and saved as it came, never edited), PDF-to-Word. These are what the sources most often name.
- **Our headline features appear in NONE of the sources' value lists:** totals that follow an edit, the drop onto the ERP, history inside the file, the QR-code bubble. They serve people whose PDFs feed accounting - a niche, which is the stated product (§27), but not what general PDF users ask for.
**So:** "users want but not available" = the basics list above. Whether to add any (e-sign and fill-forms are the two the sources name with a number) or stay the niche tool is the OWNER's call (NEXT, owner decisions). Before building one: a clean-room spec, `PDF_EDITOR.md` §2's iLovePDF yardstick, and a user to ask.
**Sources:** [Smallpdf: the hidden PDF tax on the American workforce](https://smallpdf.com/blog/hidden-pdf-tax-on-american-workforce) · [Smallpdf PDF statistics](https://smallpdf.com/pdf-statistics) · [Capterra: PDF editor software](https://www.capterra.com/pdf-editor-software/) · [G2: Foxit PDF Editor reviews](https://www.g2.com/products/foxit-pdf-editor/details) · [Foxit: considerations for choosing PDF software](https://foxit.com/blog/the-most-important-considerations-for-choosing-pdf-software) · [Adobe: financial professionals and PDFs](https://business.adobe.com/blog/more-financial-professionals-trust-acrobat) · [UPDF editor page (vendor)](https://updf.com/edit-pdfs/pdf-editor/) · [DocHub: how PDF text editing works](https://www.dochub.com/blog/how-pdf-text-editing-and-addition-work/) · [TechRadar: Acrobat alternatives](https://www.techradar.com/best/adobe-acrobat-alternatives) · [Xodo: Acrobat pricing explained](https://xodo.com/blog/adobe-acrobat-pricing-explained)

## 52. The editing-limitations gap in OUR editor, and the image need (owner 2026-12-02: *"What remains the gap in ours on 'editing limitations'? update together with the image need. Need not measure our PDFs. We talking in general."*; read from this file and the code, nothing measured)
**What our editor does (§18.0, §26, §38):** edits an existing word or number WHERE IT STANDS, in the file's own font (a missing glyph takes the closest standard font with a red "font not same" box and Ctrl-Z); totals follow; the original file is kept around the edit (every other object byte-identical); PDF 1.5+ files; undo; a phone layout. That answers the sources' top complaint (§51: an edit that becomes a new text box in another font).
**What is still missing, in the order a user meets it (coordinator's proposed order; the owner decides):**
1. **Only page 1 can be edited.** The edit layer is built for page 1 (`buildLayer`, `p = 1`; §18.3 "page 1 only"; §38.2 "the editor still covers page 1 only"). A multi-page document is read and organised but its pages 2+ cannot be edited. The foundational gap: everything below inherits it.
2. **Existing text only: no NEW text.** There is no "add a text box anywhere", no shapes, no drawing, no highlight / comment annotations (PDF_EDITOR.md P2 ANNOTATE + FORMS, not built).
3. **Pictures are locked** (the edit layer lists each image as locked: "its pixels are kept exactly as they are"): they cannot be moved, resized, replaced, cropped or inserted - a logo, a photo, a **signature or company stamp**. (The image need, below.) Vector art and text that is part of a picture are locked too; **a scanned PDF (no text) is refused** - no OCR.
4. **One run (a line) at a time; no reflow.** A wider replacement that does not fit its slot is refused (`does-not-fit`); a paragraph is not re-wrapped; adding or deleting a table row and sorting re-lay a table's region are listed as a later slice. Changing a run's font, size or colour is not offered (not in the spec).
5. **Fonts:** a glyph no standard font can show (Thai is the named case) is locked until embedded-font writing exists ("slice B", not built).
6. **Files it will not or cannot edit:** password-protected (read and saved as it came, never edited), turned pages and shared content streams (a page-level refusal, said in words), one real hybrid-xref file refused ("object stream 2652 is missing", §26.3); any edit breaks a digital signature (said plainly).
7. **Forms:** filling form fields is not built (listed P2); the sources rank it second among pains (57%).
**The image need, in general - first of all to ADJUST AN EXISTING picture in a PDF (owner 2026-12-02: "add the need to adjust existing image in PDF"): move it, resize it (keeping its proportions), crop it, rotate it, replace it with another, delete it; then to INSERT a new one. A signature or company stamp is ONE case of it:**
- **Is it a need?** Reasonable but thinly evidenced: no source counts picture moving separately; e-signing is among the most-used PDF tasks (Smallpdf 19%, Adobe 64% of finance professionals sign regularly - vendor figures); a company stamp or signature on an invoice, quotation or delivery order is my belief, not measured.
- **Adjusting an existing picture is the core of the need** (a logo that sits wrong, a photo that must be smaller, a stamp to move); inserting comes second. Crop = a clip rectangle added around the placement (the pixels stay in the file, only what shows changes - say so on the page: a cropped-out part is still inside the file); rotate and flip = the same six-number matrix; replace = a new image object placed in the old one's matrix; delete = remove the placement (the image object may stay unused in the file - say so).
- **How it fits our style:** a picture is placed by "draw this image with this position and size" (a six-number matrix before the `Do` operator); moving or resizing = rewriting those numbers IN PLACE with the writer we already have (its content-stream tokenizer already skips inline images and counts `Do`); inserting = embed the image (pdf-lib is already vendored, Organise uses it) + one placement; undo and the history inside the file already cover an edit. The old position then shows whatever lies underneath (usually blank).
- **What users need to be EASY (the pain in other tools, vendor guides):** the white box around a photographed signature (a brightness cut-off that makes the white see-through is deterministic); drag to place; resize keeping proportions (no squashing); nudge afterwards; **keep the signature on the device** for the next document (nothing uploaded - which fits the offline promise).
- **Where it is hard:** pictures inside nested form XObjects or shared across pages; masks and clipping; a full-page scan (moving exposes blank paper); text drawn over a picture; inline images. **First slice (when asked):** pictures placed directly in the page's content and used once - move + resize with locked proportions; every other picture stays locked WITH its reason, as today.
- **Not the same as a legal digital signature** (a certificate, PDF_EDITOR.md P7): a picture of a signature is not verifiable; say so in the page.
**Proposed order if the owner says "add the basics" (each: a spec section first, a witness that an independent reader sees the change, the original kept):** (1) edit on ANY page (the foundation) -> (2) add text -> (3) pictures: move / resize / insert, signature + stamp as the first use (the local "keep my signature") -> (4) fill form fields -> (5) OCR for scans (clashes with "no AI inside": ask first) -> (6) paragraph reflow last (hard, and the sources' own complaint about fixed boxes). Not before the owner decides niche versus basics (§51).

## 53. THE FILE'S IDENTITY ON THE ATTACHMENT (NEXT item 1; owner 2026-12-02: *"Proceed to next items"*; spec before code)
**Issue it exposes:** a PDF with no printed document number dropped twice makes TWO drafts (legacy's unique index `c_invoice_documentno_target` only catches a printed number, and its refusal has an empty reason, §29.5). Unblocks deleting the File it page (§29.4, §33.4).
### 53.1 Rule (decided by §29.1 and §33.4; nothing new decided here)
- **Identity** = what the ERP can compute from the dropped file alone: `sha256` of its bytes (always), and, when the file carries a history that VERIFIES, the **history root** (the hash of its FIRST entry: it survives edits, the head does not).
- **Kept on the attachment's own text note** (`AD_Attachment.TextMsg`, the channel §43 already uses; NO new column): `File identity: sha256 <64 hex>; history root <hash>.` (root only when carried).
- **At the drop, BEFORE any engine run or dialog**, the ERP looks the identity up in `ad_attachment.textmsg`, then reads the linked record's `DocStatus` through the dictionary (`ad_table` -> key column; no per-table code):
| Found | Words | Commits |
|---|---|---|
| same sha256, record In Progress / Drafted | `Already drafted as <doctype> <DocumentNo> (In Progress). Nothing new was made.` | 0 ops |
| same sha256, record Completed / Closed | `Already filed as <doctype> <DocumentNo> and it is <status>: a completed document is not changed by a file.` | 0 ops |
| same sha256, record Voided / Reversed, or the record is gone | free again (the owner's rule: unlock goes through the ERP's void, §25) - files as new | normal |
| same history root, other bytes (an edited copy) | slice A: `An earlier copy of this file became <doctype> <DocumentNo> (In Progress). Updating a draft from an edited copy is not built yet: void or delete that draft, then drop this file again.` Slice B (separate): the UPDATE of that draft. | 0 ops (A) |
- A refusal commits nothing and leaves no attachment. The ERP is the authority; the file needs no lock (§29.1).
### 53.2 Witness (W-DOOR-DROP, case P11; each claim names its issue)
(1) a PDF with NO printed number dropped twice -> 1 draft, 2nd drop says "Already drafted as ...", op-log size unchanged on the 2nd drop [issue: two drafts]. (2) the attachment note holds the identity [issue: nothing to look up]. (3) after the draft is Completed, the same file -> "completed" words, 0 ops [issue: re-filing a posted document]. (4) after the draft is voided (DocAction VO) the same file files again [issue: a file locked for ever]. (5) an edited copy with the same history root -> the edited-copy words, 0 ops [issue: silent duplicate]. (6) a DIFFERENT file -> drafts normally [issue: the check refuses everything]. Mutants: identity not written; lookup skipped; status ignored (voided still refused); root ignored.
### 53.3 RESULTS 2026-12-02 (bim-ootb branch `feat/door-file-identity`)
**Item 1 - built.** `erp/overlay/door_drop.js`: identity = sha256 of the dropped bytes (+ the verified history's first-entry hash when carried); written as the first words of the attachment's text note (`File identity: sha256 <hex>[; history root <hash>].`); looked up in `ad_attachment.textmsg` BEFORE the engine runs; the record's `DocStatus` read through the dictionary. W-DOOR-DROP **P11** PASS judged=6 (note, twice, different, edited-copy, completed, voided), mutants **M16-M20 killed 20/20 of the whole sweep**. Facts the witness showed: a drop of a no-history file leaves `root=-` (sha only); a VOIDED draft frees the identity but a file that PRINTS the same DocumentNo is then refused by legacy's own unique index ("document number INV-2026-0070 already exists for this business partner and document type") - the ERP's rule, not ours, and in the twin by design; only a file with no printed number re-files. **Not built:** the UPDATE of a draft from an edited copy (slice B; today it is refused in words).
**Item 2 - the offline promise FAILED, fixed.** Measured with the server really stopped (page-level offline emulation does not reach the service worker's own fetches - a first probe said 200 for everything and was discarded): **16 of the 17 files a first file drop loads answered 503** (the engine, readers, pdf.js and its worker are lazy and were not precached; a user who had dropped one file online was fine, a first drop offline was not). Fix: the 16 are listed in `erp/sw.js` `LOCAL_LIBS` (~1.8 MB, 1.5 MB of it pdf.js; fetched by the worker at install, so no page request before a drop - P8/D5 still hold); CACHE_VERSION v1177 by `scripts/bump.js` (parity gate PASS, known M3 HARNESS-FAIL only). They carry no `?v=` (no manifest site), so **a change to any of those files needs CACHE_VERSION raised by hand**. New witness **W-DOOR-OFFLINE** (`erp/tests/witness_door_offline.js`): file list READ from `door_drop.js`, negative control (a never-fetched file must not answer 200, else INCONCLUSIVE); PASS judged=17; mutant (one entry removed) -> FAIL missing=1.
**Item 3 - ⛔ BLOCKED: <the one question> Does a real user filing invoices from the same supplier find marking each one from scratch a real pain?** §33 says to ask a real user before building; nothing here can extract that fact, so nothing was built. (Cheap design if yes: remember the marks on the /pdf page keyed by the printed labels of the first page.)

## 54. DELETING THE FILE IT CHAIN - the inventory, read from the code (2026-12-02; owner rulings 2026-11-28 §29.1 + §29.5 *"Yes if you agree"*; unblocked by §53)
**Why a plan and not a delete:** the chain is not one page. Read from the tree at bim-ootb `1f5ee52b` + #3591 (greps of `file_it|file-it|ws_kernel_web|door_handover|sheet_addin/runner`); nothing deleted yet.
**Core fact that shapes the order: the NEW drop still runs through it.** `erp/overlay/door_drop.js` loads `sheet_addin/host_shim.js` and calls `SheetAddin.create(host, {SheetDoor, runner}).fileIt()` for a workbook drop (door_drop.js LOAD list + the `shim.fileIt()` line). So `host_shim.js` and `xlsx_host.js` STAY (they are the workbook reader of the drop) - §29.5's "host_shim fileIt / ledger parts" means REFACTOR, not delete; do that last, behind W-DOOR-DROP P4.
| Piece | Lines | Used by | Dies when |
|---|---|---|---|
| `file-it/index.html` (short URL), `erp/sheet_addin/file_it.html`, `file_it.js` | 15+87+121 | nav links of `pdf/index.html` and `history.html`; `erp/modules.json` (3 entries); `erp/sw.js` precache | slice D1 |
| nav "File it" link + the menus' File it button (`taskpane.html`) | few | `witness_door_urls.js` / `_page.js` (the three-page nav), `witness_killer_usability.js`, `pdf/tests/witness_local_install.js` L2, `pdf/README.md` L79 | D1 (witnesses edited to TWO pages: PDF, Sheet history) |
| `erp/sheet_addin/runner.js` (filing runner over the browser kernel) | 77 | `file_it.html`, `taskpane`, `witness_file_it.js`, `witness_sheet_wps_page.js`, `witness_sheet_wps_real.js` (node shim path), `witness_door_erp.js` | D2, after the WPS witnesses stop filing |
| `erp/ws_kernel_web.js` | 132 | `taskpane.html`, `file_it.html`, `witness_history_page.js` (mutant M11 swaps it in as "kernel loaded": history page must NOT load it), comments in `ws_kernel.js`, `ad_site_task_overlay.js` | D2 (mutant text re-pointed at `runner.js`/another kernel file) |
| `erp/door_handover.js` + the boot block in `idempiere.html` (`door_handover_v1`, "SHEET DOOR HAND-OVER" §10) + `modules.json`/`sw.js` | 101 + ~4 | a ledger a sheet filed on this device; `witness_door_erp.js` | D3 (the drop keeps NO ledger of its own: the draft is a normal signed op group) |
| W-FILE-IT `erp/tests/witness_file_it.js` | 530 | itself | D1 |
| W-DOOR-ERP `erp/tests/witness_door_erp.js` (incl. D9 signed ledger line) | 570 | itself | D3 (its draft-in-window claims are W-DOOR-DROP D1/D2 already) |
| `host_shim.js` ledger parts | ~? | the drop's xlsx path | D4, refactor only |
**Slices (each: PR, witness green BEFORE and AFTER, lines +/-, run `bump.js`):** D1 the page and its links (+ W-FILE-IT) -> D2 `runner.js` + `ws_kernel_web.js` (the add-in keeps Stamp / Cell history / Check history, which need neither) -> D3 hand-over + W-DOOR-ERP -> D4 `host_shim` ledger refactor. Deletion budget stated per PR (§AD-LAYER rule 4). **Gates:** W-DOOR-DROP full (P4 = the workbook drop), W-HISTORY-PAGE, W-SHEET-WPS (page + real), W-DOOR-URLS(+page), W-KILLER-USABILITY, W-LOCAL-INSTALL L2, `gen_manifest.js --check`, `tests/audit_sw_precache.js`.
**Not decided here (owner's words needed before D2):** the Excel / WPS add-in menus lose File it (ruled yes, 2026-11-28) - the add-in's own manifest text and any published store listing still say "File it": check `erp/sheet_addin/manifest.xml` and `wps/` before D2.

### 54.1 RESULTS 2026-12-02 (bim-ootb #3593 D1 merged; #3594 D2+D3)
**D1 (#3593):** deleted `file-it/`, `file_it.html/js`, W-FILE-IT; the nav is two pages; the three witnesses that filed through the page lost those claims (W-SHEET-WPS page Q2/Q3, real W3, W-KILLER-USE J3) and W-DOOR-ERP was deleted (its claims are W-DOOR-DROP D1/D2). +22 / -1,431 lines of the two commits.
**D2 + D3 together (#3594):** `ws_kernel_web.js` is loaded by `door_handover.js`, so they cannot go apart. Deleted: the pane's File it button, the Excel manifest and WPS ribbon File it entries, `ws_kernel_web.js`, `door_handover.js` and the `idempiere.html` boot block, their manifest/sw entries; `runner.js` MOVED to `erp/tests/sheet_runner.js` (the two WPS witnesses build their filed-and-ledgered workbook with it; not shipped). +31 / -352. Gates: sheet_addin 63, sheet_wps 55, sheet_door 44, wps_page 20, wps_real FINDINGS 0 failed, history_page 91 (mutant M11 re-pointed at `ws_kernel.js`, killed), door_drop D1/D4/D5/P4/P8/P11, ROUNDTRIP 5/5, parity PASS.
**D4 - NOT done, on purpose:** the drop's runner returns `ledgerLine: null` (door_drop.js), so the ledger arguments of `host_shim.fileIt` are inert; removing them saves a few lines and would retire W-SHEET-ADDIN A-claims about the signed ledger that still judge real code. Kept. Mistake to avoid next time: a shell `git rm a b` removes NOTHING when one path is already gone; read the output.
