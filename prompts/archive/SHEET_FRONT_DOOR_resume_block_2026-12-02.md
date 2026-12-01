# ARCHIVED - the SHEET_FRONT_DOOR.md resume block as it stood before the 2026-12-02 consolidation (kept verbatim; the live block is at the top of prompts/SHEET_FRONT_DOOR.md)

## ▶▶ RESUME HERE — call sign **'resume killer'** (rewritten 2026-11-29 after the THIRD session; read this block, then the sections it names)

### ▶ NEXT SESSION - WORK TO ZERO (owner 2026-12-01: *"Films are ok. Just solve the rest for new session"*)
Films 7 EN + MS are ACCEPTED - no rc2. Work this list top to bottom (spec section first, witness, live check, mark ✅ here); the facts behind each item are in §49.2 / §49.3.
1. ✅ DONE (§49.5, W-CODE-BUBBLE B9) **Scan progress + early bubbles:** while a long PDF is searched, the Codes line says "Looking for codes: page n of m" (it is one fixed line today, `pdf/index.html` scanCodes);
   each code gets its target and bubble AS IT IS FOUND (the scanner's `onCode` exists, the page does not use it). Witness: a long made PDF - the line counts up, a page-1 code's bubble opens before the scan ends.
2. ✅ DONE (§49.5, B10) **The bubble must not cover the page's text:** when the side of the code would cover text, open it above or below the code (§49.3 item 1). Witness: on the FILM 7 letters, the bubble's box overlaps no text run of the page.
3. ✅ DONE (§49.5, B11) **The payment bubble reads small / its title wraps "page / 1"** (§49.3 item 2): fit the title on one line, a readable size.
4. ✅ DONE (§49.5, B3b) **Log wording:** a code no row knows is logged `p1:unknown:unreadable` in `§PDFCODES-READ` - log `unknown`, keep `unreadable` for a known row whose parse failed.
5. ✅ DONE (§49.5, N6) **The word "safe" in the web-address limit line** ("It does not say the site is safe or genuine"): reword without the word (the films avoid it) - same meaning: the bubble states facts, not a verdict.
6. ✅ DONE (§49.5, B12) **BarcodeDetector's path in W-CODE-BUBBLE** (headless Linux has none): stub it as W-INVOICE-CODES B1 does and judge the box + bubble through it.
7. ✅ DONE (§49.6: each piece alone has prior art; no source found for the combinations in 39 searches - still NO novelty claim) **Prior-art search across the WHOLE SUITE** (owner 2026-12-01: *"as a whole system and suite framework we arrange together"* - the novelty is the suite, not one piece): the full P8 search
   (one-page PDF editor + totals that follow + history inside the file + drop-to-ERP draft + code bubble, light and offline) BEFORE any public "novel" claim. Write it as a section here.
8. ✅ DONE (owner 2026-12-02 "yes u may"; §49.7 spec, §49.8 result: 167 PDFs, 0 crashes, no real code lost, 12 old phantoms gone; OPEN: the retry render costs +21 % and found 0 here) ~~BLOCKED - the one question for the owner:~~ the count-only probe of the PDFs on this machine (§17 privacy rules: numbers only) was REFUSED by the session's permission check
   on 2026-12-01. Ask: "May a session scan your home-folder PDFs by count only for the QR reader (no names, paths or content kept)?" - then run it, or skip it.

### What this lane is
**Two products that meet through a FILE** (§27, §29). (1) **The PDF handler** - one page, alone, light, works with the network off: open a PDF, edit its
text where it stands, totals follow like a spreadsheet, history travels inside the file; it SAVES, and it never talks to the ERP. (2) **The ERP drop-in** -
a file MARKED on that page and DRAGGED onto the Kernel ERP becomes a DRAFT document in the standard iDempiere window, the file attached. The ERP stays the
legacy twin and gains no viewer; the drop is an overlay. The selling point is *"fast ... light, easy, air-gap ops"*, never a novelty claim.
**The vision was reviewed cold (§33): SOUND, with four changes** - the overlay may change only the STAGED import row; the engine goes generic (legacy's import
table + process, `AD_ImpFormat`) when a SECOND document kind is asked for; Factur-X is a later INPUT, not our format; a partner printed by NAME gets "Use
<Name>" (built). Do not re-open the review; build on it.

### Where it stands (live on https://red1oon.github.io/bim-ootb/ ; each line has its RESULT section)
| Piece | Does today | Sections |
|---|---|---|
| **PDF page** `/pdf` | edit text and numbers on the page; totals follow an edit; a wrong total is never repaired; locked text says why; PDF 1.5+ files editable; undo; phone layout; **"Mark for the ERP"** (left column; on a phone below the document): press a role, then the printed text; the last line says "Ready for the ERP" or what is missing; Download PDF / Download .xlsx carry the marks; "Try a sample invoice" | §18, §20-22, §26, §28, §30, **§34** |
| **Sheet history** `/history` | any .xlsx gets a memory: stamp, a cell's story, rewind, merge | §14, §16 |
| **ERP drop** (`erp/overlay/door_drop.js`) | a marked WORKBOOK or a marked PDF dropped on the ERP -> one draft invoice (In Progress, nothing posted), the sales or purchase window by the dictionary, the file attached; a PDF is read from its PRINTED PAGE again; an OK dialog before a new partner / products are created by legacy's own imports; "Use <Name>" when exactly one partner has the printed name; refusals in plain words | §29.5-29.10, **§34.3-34.4** |
| **File it** `/file-it` + the menus' File it | still live, stops at a draft (§24); **to be DELETED** (about 1,900 lines, §29.4 list) - but only AFTER the file's identity is on the attachment (§33.4) | §24, §29.1 |
| Guide · README | https://red1oon.github.io/BIMCompiler/PdfPageGuide/ does NOT cover totals-follow, marking, or the ERP drop - update it; `pdf/README.md` proven from a clean download, incl. a marked PDF dropped on the ERP | §16, §29.11 |
| Films (in `~/Videos`, never pushed) | FILM 1 `..._ONE_PAGE_FILM1_EN_rc3.mp4`, FILM 2 `..._INTO_THE_ERP_FILM2_EN_rc2.mp4` - **owner 2026-11-29: "Need not redo film as it is good"**. Pipeline `scripts/film_killer_front_door/onepage/`; plan in `prompts/FILM_KILLER_FRONT_DOOR.md` | §28, §29.11 |

### ⚠ LIMITS of what is live (read before claiming anything; detail §34.4)
- **Pre-fill proved on the MADE sample invoice only.** This machine holds 164 unique PDFs, only 18 commercial (§36); with R-A/R-A2 the reader
  now makes 8 tables add up here and 9 of the 90 public invoices (§36.1-36.2), but `DoorMarks.suggest` pre-fills 0 real files. Hand-marking to "Ready" on real invoices is NOT measured.
- **Invoices only** (customer or supplier side), **lines on one page**; the PDF page reads 1,234.56 or 1.234,56 (one style per document, §36.2), but a
  hand-made WORKBOOK with 1.234,56 is still MISREAD by the engine's `dec()` (`erp/sheet_door.js`).
- **The page cannot tell quantity from price** (symmetric): it pre-fills only the subtotal, the amount column and the line rows, and asks for the rest.
- **Dates are stricter than legacy**: a day that does not exist, text beyond the pattern, and a two-digit year are refused in words (legacy's
  `ImpFormatRow.parseDate` is lenient and rolls over). It is the door's own pre-check; nothing of legacy's import was changed.
- **Unmarked currency = the default price list's currency**, without a word. Price and Amount are optional; the verdict then says "Not checked".
- **A marked PDF with no history is accepted** (the page is read again anyway); a broken or mismatched history is refused.
- **A PDF with no printed document number can be drafted twice** until the file's identity is on the attachment (build order 3).
- **Live witness runs are clean** since §35.1: W-DOOR-DROP live `PASS judged=68`, W-PDF-MARKS live `PASS-PARTIAL judged=47` (M6 + mutants local-only).
- **Not tested:** a real drag from a file manager; real Excel / WPS / LibreOffice reading the saved .xlsx; marking on a phone; a PDF drop with the network
  off (the lazy PDF files are not precached); password-locked PDFs; marks on page 2+.

### In flight - NOT merged (session closed 2026-11-30 by the owner: "Close to resume in new session")
**§48 slice A DONE 2026-11-30 (§48.3 spec, §48.4 result, bim-ootb #3573): a dropped MyInvois XML / JSON / Get Document file drafts. THE E-INVOICE LANE MOVED to its own file
`prompts/EINVOICE_MY.md` ('resume e-invoice', owner 2026-11-30) - it owns (B), (C) and Film 6 below; read it, not this paragraph.** Former order (§48.1):
(A) ✅; (B) the e-Invoice MALAYSIA PLUGIN writes LHDN's batch-upload Excel for the long-tail DIY loop (seller uploads
it in the portal themselves; the validated file dropped back; UUID kept; QR stamped on the PDF); (C) §48.2 the SETTINGS panel (the user's own LHDN
credentials: Mock DEFAULT, LHDN sandbox for the user's own test, Production DISABLED until a real sponsor) + fetch-by-UUID against a local MOCK;
VERIFY CORS / login flow first. Then **FILM 6 "Malaysian E-Invoice Simplest App"** (FILM_KILLER_FRONT_DOOR, planned). Owner rules: real LHDN calls only
with a sponsor (users may test their own sandbox credentials); cut token-wasting agents (one or two builders, owner-asked work only, resume first); do not
redo films not asked for.
**LIVE and verified (2026-11-29/30):** Organise (§41.2), supplier tax (§42.1), QR codes as a concept (§43.1), invoice recompute (§45.1), README + Guide
at the bar's right end + samples in the panel + ✕ (§44.1/§46.1); the PdfPageGuide consolidated with 7 images (bim-compiler #1504, published). Films in
~/Videos, one copy each: Film 1 rc3, 2 rc2, 3 rc1, 4 rc3, 5 rc3 (captures for rebuilds: `/tmp/wt-film45/.../out4`, `out5`; `SKIP_FACTS=1`).
**Also open:** the sample invoice's font subset (Film 5's red box); typing over a total not red (§45.1); SheetJS licence file; a possibly blind offline
check in `witness_pdf_history_page.js`; 41-B crop + page numbers; marks beyond page 1 / part of a cell (§37.1); India GST QR row. Public corpus:
`/tmp/wt-reader-ra/corpus_public/` (re-download from `pdf/tests/corpus_public_manifest.json`).

### DONE 2026-11-29 (third session; every line re-run by the coordinator, results in the named section)
- §32 Donate off by DATA, live (#3553, §32.1: a boot overlay, not the seed patch - the patch is hashed into the Team base). - §31 window host (#3544, §31.5).
- §35 the live P8 instrument + W-PDF-MARKS live switch (#3551, §35.1: the resource-timing buffer was full). - §36 the reader, measured (§36) then widened:
  R-A currency marks (#3552, §36.1), R-A2 one number style per document (#3555, §36.2). **Reach so far, by count: public invoices 0 -> 9 tables add up,
  this machine 6 -> 8; pre-fill on a REAL file still 0** (only 18 commercial PDFs exist on this machine; §34.4's "220" counted copies).

### Build order (each: spec section first, one bounded slice, witness, live check)
1. **Marks on page 2+** and lines across pages (53 of 70 real invoices stop there, §37.1). Spec section first; judged by W-HAND-MARKS's Ready count.
2. **Mark a part of a cell** (number 28, country 28, date / partner 4 of 70). Then quantity with a unit (reuse #3558's unit table). Re-run W-HAND-MARKS
   after each: Ready count, draft equals XML.
3. **The file's identity on the attachment** (same file again -> "already drafted", an
   edited copy -> update, a completed document -> refused; §25, §29.1). 4. An unqualified file opens `/pdf`. 5. **Deletion** of the File it page, the
   hand-over and the menus' File it action (after 3). 6. The guide (marking, the drop, totals follow). Later, by §33: a second document kind (generic engine),
   Factur-X as an input (the public corpus holds 77 ZUGFeRD files), a layout remembered per supplier, the designer overlay (§23).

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

### Open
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
  `witness_door_erp.js`, `witness_killer_usability.js`, `witness_acct_viewer.js`, `witness_ninja_pdf.js`. Read the log, not the exit code.
- Docs publish only with `scripts/safe_gh_deploy.sh` (a fresh checkout first needs `git show origin/gh-pages:glassbowl_data.db > docs/glassbowl_data.db`).
  Independent PDF readers here: poppler (`pdftotext -raw`), ghostscript; no tool here writes PDF 1.5 files (the witness has its own converter).
- **Section map:** §0-§19 the first build (door engine, history, reader, menus, pages, phone, one-page editor, report engine) · §20 the code review · §21
  number cells · §22 + §26 PDF 1.5+ and real files · §23 / §25 / §27 owner direction · §24 File it at a draft · §28 no blank flash · §29 the ERP drop (29.4
  what the read found, 29.5 / 29.8 build specs, 29.7 / 29.10 results, 29.9 prior art, 29.11 the review film's findings) · §30 totals follow (30.3 the other
  formulas) · §31 the window host · §32 Donate · §33 the vision review · §34 marks on the PDF page + the ERP reads a dropped PDF (34.4 result and open list).

**2026-12-01: §49 BUILT (§49.1 spec, §49.2 result, bim-ootb #3580): a bubble on any QR code says what it holds - the anti-phishing case. Two scanner defects fixed on the way (several codes on a page; phantom codes from drawings, 7 of 91 public invoices). Next: FILM 7 "Anti Phishing QR scanner" (FILM_KILLER_FRONT_DOOR). Earlier note, superseded:**
**NEW 2026-12-01 (owner): §49 CONCEPT - point at ANY code on a PDF page, a bubble says what it holds (general QR rows + the code's box; the safety case: see where a link goes before it opens). Spec
only, NOT built; after the e-invoice lane's E3b. For e-invoices §43 already suffices.**

