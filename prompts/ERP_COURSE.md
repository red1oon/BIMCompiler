<!-- Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com> · SPDX-License-Identifier: MIT -->
# ⚠ DO NOT REMOVE — ERP COURSE: short lessons with films for the Kernel-ERP, and its printed workshop guide

```
SCOPE: the third course, beside JASAD's (docs/JASADCourse.md) and the Modeller's (prompts/MODELLER_COURSE.md). Made by the film factory
(prompts/FILM_FACTORY.md), not by a second one. Read the log after every run: an exit code is not evidence. Films are never pushed.
```
Owner, 2027-01-01 (verbatim): *"Good and should we have also the step by step and film series similar to what we having for JASAD and Modeller? If so, then plan and use Opus agent to do it. This can strenghten the Beta scoring."*

## 1. Decision: yes
| fact | source |
|---|---|
| The ERP is the one of the three with no course: gate C1 and C2, "ERP: **no owner yet**" | `BETA_LANE.md`, the owner map |
| What it earns: gates **8 (a course for each app) and 9 (the films match the screens)**, both needed to LEAVE Beta. It does not change the 23 task rows that ENTER it | `BETA_LANE.md` §SHORT-SHEET |
| The steps exist and hold on today's page: 24 of 24 | `scripts/erp_guide_shots.js`, 2027-01-01 |
| The factory's engine takes lessons as rows; what is the Modeller's in it is the names table, the page it opens, the title of the index | `scripts/film_factory/engine/` |
| Two older ERP films show the OLD screen (made before legacy's look) or one path only: they do not fill gate 9 by themselves | `BETA_LANE.md` 44 |

**Who it is for:** a person who will USE the ERP, on the demo company first, then on a company of their own. No iDempiere knowledge needed; a person who has it must recognise every screen (twin rule).

## 2. The lessons (one job each, about a minute of film; every number read from the data of the run)
| # | lesson | after it you can | proof there is today |
|---|---|---|---|
| 1 | Find your way | sign in, open a window by its name (Alt+G), move between records, open the lines and come back | walk A0, this file's own test |
| 2 | Order goods | make a purchase order and complete it | walk A |
| 3 | Receive what came | receive 3 of 5 and see what is still due | walk A |
| 4 | The supplier's bill | bill from the receipt, and see it matched | W-CREATEFROM-INVOICE-IW |
| 5 | Sell, ship, invoice | take an order through to the customer's invoice | `ERP_FirstSetup.md` part C, W-FRIENDLY-ROWS |
| 6 | Get paid | take the payment and see the invoice settled | W-FOLD-PAYMENT, W-FOLD-ALLOC; the SCREEN path to be rehearsed |
| 7 | Move stock between shops | send, confirm, find what went missing | walk C |
| 8 | Top up what is low | let the report write the orders, and not run it twice | walk D |
| 9 | See it in the books | open a document's journal, the Trial Balance, who owes you | `ERP_FirstSetup.md` 10, 11, 11b |
| 10 | Your own company | a new company with its own sign-in, and a customer with an address | `ERP_FirstSetup.md` A, B |
| 11 | Your first sale | sell in your own company, and keep a backup (split from 10, 2027-01-01: two jobs) | `ERP_FirstSetup.md` 6b, 13 |

- A lesson that does not pass on the page is dropped or waits for its fix, never reworded to fit. No "not yet" in a film or a page (FILM_FACTORY §4).
- The Friendly plugin gets no lesson of its own in this round: the course teaches the standard way, which is legacy's.
- A fault of the app found on the way goes to the parity desk with its log line. The course agent changes no `erp/` code.

## 3. One lesson, four outputs (as FILM_FACTORY §1)
the test (every step judged) · the page `docs/course/erp/<slug>/` with a picture a step · the exercise in the printed guide `docs/ERPCourse.md` · the film.
- **Engine:** one engine for both apps. A lesson file says `"app": "erp"`; what differs is a row in a table (the page's address and its ready-sign, the names, the index's title and place). The Modeller's four lessons must give the same rehearsal result and the same pages after the change as before (that is the control).
- **New verbs only where a row cannot say it:** signing in, choosing from a list, and a check read from the data (a query with its expected value).
- **The look:** the real page, three bands, F the user and M the colleague, real key sounds, the hand strip with exact input only, the closer, the two BIM engineers' thanks. "SQLite" is spoken S Q Lite.
- **The printed guide** has the JASAD course's form (cover, contents, progress sheet, unit opener, step table, checkpoint, answers). It is generated from the same rows; nobody types a result by hand.
- **Its generator** is the JASAD course's, `scripts/jasad_course/gen_course.js`. What was fixed in it is an argument, and the JASAD course's value is the default: `--pics` (where a step's picture lies, a pattern of `{id}`, `{slug}`, `{nn}`), `--template`, `--films`; the appendix titles in the Contents are read from the template's own headings, so the title of Appendix B has one home. Control: `--render` leaves `docs/JASADCourse.md` byte for byte the same.
- **Its rows** come from `scripts/jasad_course/erp_rows.js`: one unit a lesson. A number in an answer is read from the lesson's log, never typed; a lesson with a `draft` field, or named under `held` in `erp/guide.json`, or without a log that passes, is left out and named in the run's output only. Witness: `scripts/tests/witness_erp_guide.js` (W-ERP-GUIDE).
- **The guide's walk-throughs** (`ERPUserGuide.md`) stay until the lesson pages are published, then shrink to a table of links, so no step is told in two places.

## 4. Order of work
1. Engine: the app's row. Control: the Modeller's lessons unchanged.
2. Rows of all ten lessons, rehearsed until every step passes or the lesson is set aside with its reason. No pictures yet.
3. **ONE pilot to the end: lesson 2, Order goods** (its film, its page). The owner watches it ONCE; his notes go into the engine.
4. The pages of all lessons that pass, and the printed guide.
5. The other films, after his word on the pilot, one at a time.
**Done for gate 8:** the guide generated, its PDF printed and checked, every exercise's answer from a log. **Done for gate 9:** each film's own checks pass on the live version named on its last card. Published only on his word.

## 5. State — ▶ START HERE (closed on the owner's word, 2027-01-01, 15:30; branch `course/erp`, local, never pushed; tree `/tmp/wt-bc-erpcourse`)
Owner, 2027-01-01, after the film of lesson 2: *"Film 02 is good.. proceed"*, and later: *"publish only at session end the whole lot of films and guide together"*. Lesson 2 is posted: https://youtu.be/n-XNumY2ULE (in `films.json`).
App under test: bim-ootb 19b59130b, `/tmp/wt-ootb-guide` (read only). Rows of lessons 1 and 3 were reviewed and accepted; 4 to 11 are NOT reviewed yet.
**Decided by the coordinator, 2027-01-01:** lesson 9 WAITS for legacy's accounting viewer and report tab (the twin rule: a person from iDempiere must recognise every screen) · the split of lesson 10 into 10 and 11 stands · of the faults below, A, B, C and D come first: small, cause named, and lessons 6, 7 and 11 wait for them.
**No film may be made before the rows are reviewed.** `W` = `~/.cache/film_factory/erp_<lesson file's name>/`; the log named lies in it. "Right of judged" = steps with a check; a step of words only has none.
| # | lesson | right of judged | log | page | left |
|---|---|---|---|---|---|
| 1 | Find your way | **11 of 11** | `rehearse.log` | no | stills, page, film |
| 2 | **Order goods** | **13 of 13**, film checks 13 of 13, posted | `take.log`, `checks.log` | made: `W/page` | nothing |
| 3 | Receive what came | **15 of 15**: 3 of 5 received, on hand 50 to 53, 2 still due | `rehearse.log` (two texts reworded since; its rows with the new judging of the tick ran right as the ground of lesson 4) | no | stills, page, film |
| 4 | The supplier's bill | **15 of 15**: billed from the receipt, 3 × 2.70 = 8.10, matched to the receipt's line | `rehearse.log` | no (its stills are of an older text) | stills, page, film |
| 5 | Sell, ship, invoice | **16 of 16**: one On Credit Order makes shipment and invoice, on hand 50 to 48, 6.00 owed | `rehearse.log` (texts reworded since) | no | stills, page, film |
| 6 | Get paid | **DRAFT, set aside: 4 of 12.** Step 5 fails on fault A. With A mended in a scratch tree: 12 of 12 (5.88 paid, 0.12 discount, the invoice paid) | `stills.log`; the scratch run `erp_06_get_paid_probe/stills.log` | no | the app's fix, one rehearsal |
| 7 | Move stock between shops | **DRAFT, set aside: 19 of 33.** Step 21 fails on fault B, fault C waits at step 26. With both mended in scratch: 33 of 33 (10 sent, 9 arrived, 1 written off; 50 and 0 become 40 and 9) | `stills.log`; `erp_07_move_stock_probe/stills.log` | no | the two fixes, one rehearsal; the film would last 133 s, 120 is allowed: shorten its words |
| 8 | Top up what is low | **7 of 7**: 3 draft orders, each line brings its product to its highest level | `stills.log` | made: `W/page` | its film |
| 9 | See it in the books | **10 of 10** by number: the journal 6.00 = 6.00, the Trial Balance and Aging equal to sums over the tables. **HELD:** the journal and the report page do not look like legacy's (faults E, F) and the twin rule asks that they do | `stills.log` | made: `W/page`, for the review only | a decision: wait for the desk, or go on as it is |
| 10 | Your own company | **23 of 23**: company, 311 accounts, 12 periods, its own sign-in, a customer with an address | `rehearse.log` | no (its stills are of an older text) | stills, page, film |
| 11 | Your first sale (NEW: lesson 10 was two jobs, so it was split) | **DRAFT: 14 of 15** judged steps of the sale; step 15 fails on fault D. With D mended in scratch: 15 of 15. Steps 16 to 20 (the backup) are only tried out: step 18, "About / Run it yourself", would be missed by the hand | `stills.log`; `erp_11_your_first_sale_probe/stills.log` | no | the app's fix; the way to Backup written and given checks; its closing words |

**Built (section 4, step 1):** `engine/apps.json` (a row for each app), `engine/names_erp.json` (buttons and places), `engine/erp.js` (the ERP's verbs and checks), `run.js` reads the row. A field is named by the label beside it, so no field stands in a table.
- Verbs: `open` (Alt+G, the name, Enter) · `pick` · `fill` · `tick` · `row` · `cell` · `show` · `click` · `key`. Checks: `data` (SQL on the ERP's own tables, `equals`, `"=price+3"`, `rows`, `as` names a fact) · `field` · `tab` · `front` · `reads` · `shows` · `gone`.
- `button` presses the small button at the end of a field (its own window opens). `fill` and `pick` take `"starts": true` for a text that goes on with a date or a sum.
- A button must carry the name the lesson gives it, or the step fails (found: lesson 6 called Document Action by its dictionary name, Process Payment).
- `"from": "02"` does lesson 2 first, off stage; `"before"` = steps before the picture starts; `"then"` = where the close-up goes for the result; `{price}` in a text = a fact read in the run. Mode `stills` = one picture a step, for the pages.
- **Red control:** lesson 2 with 6 expected where 5 was typed: step 8 FAIL, lesson FAIL.
- **The Modeller's four lessons, before and after, on bim-ootb 19b59130b:** every step line the same (times apart) for 1, 2, 3 and 4.
  Lesson 1 fails the same way on BOTH engines: `§LESSON_STEP error=FAIL Error: nothing to go near: Keep it on this computer` (step 8; the page, not the engine; for the Modeller's session).
  Lesson 3's one failure in 7 (a click one row off) is settled: the list held "Level 1  (52)" until the Project Browser had loaded; `choose` now waits for the exact row (be1f59fa1).
  Logs: `~/.cache/film_factory/erp_logs_2027-01-01/`.
- `row` is judged where the tick is made: the row's own box is ticked and no other of that list. Red control, four cases on two rows: right only for the one asked; refused when another is ticked too, when the press takes the tick away, and when the words stand in a closed list only.
- **A number that depends on the reader's own earlier work is worded so, once, where it first stands** ("here 800003; yours may have another number"; "goes up by 3, here from 50 to 53"). Holds for every lesson.
- All engine files read the app's row. `page.py` ends the ERP's address at `.html` (it wrote `.html/`) and refuses a page that holds `.html/` (red control: the old text gives `§PAGE_FAIL`); the Modeller's four pages: the same bytes before and after.

**Exact next commands, one at a time:**
1. `cd /tmp/wt-bc-erpcourse && bash ~/.cache/film_factory/erp_wip_2027-01-01/r.sh 03 stills` (the run in its capped scope and the queue, 4 processors; prints the log), then `python3 scripts/film_factory/engine/page.py scripts/film_factory/lessons/erp/03_receive_what_came.json ~/.cache/film_factory/erp_03_receive_what_came`. The same for 01, 04, 05, 10. Look at the pictures: `bash ~/.cache/film_factory/erp_wip_2027-01-01/sheet.sh <W>` makes one sheet.
2. The rows of 4 to 11 reviewed; then the films, `bash scripts/film_factory/engine/build.sh erp/<nn> all v1`; then pages to `docs/course/erp/`, `index.py erp`, nav. All published together at the end, on the owner's word.
3. After an app fix: rehearse 6, 7, 11 on a fresh tree of bim-ootb (`OO=` in r.sh).
4. The printed guide: `scripts/jasad_course/gen_course.js` `render()` can take the rows; its picture folder, template, films file and the title of Appendix B are fixed in it and must become arguments (control: `docs/JASADCourse.md` unchanged by `--render`).
5. If these trees are gone: `git worktree add --no-checkout` a sparse one on `course/erp`, and `GIT_LFS_SKIP_SMUDGE=1 git -C ~/bim-ootb worktree add --detach /tmp/wt-ootb-guide origin/main`.

**Kept outside git, `~/.cache/film_factory/erp_wip_2027-01-01/`:** `r.sh`, `sheet.sh`, `sha.js` (which log belongs to today's text), `row_control.js`, `pages.sh` (the Modeller's pages before and after), `lx/` (three probe lessons); and the probes: `app_faults_mended_scratch_only.patch`, `mkoo.sh` (a scratch tree with faults A, B, D mended), `mkpe.sh` (a scratch engine that gives fault C its rows), `pr.sh <nn>`. **A probe says what the rows would do, never that the app is right.**

**App faults for the parity desk** (no `erp/` code touched):
- Home draws five panels that say "Not ported yet": `§DASH-UNPORTED id=50002 name="Views"`, `50004 "Calendar"`, `200018 "KPI1"`, `200019 "KPI2"`, `200002 "Running Jobs"`.
- Material Receipt ▸ Create lines from: with the cursor in Order, the Tool Tip panel's heading is the whole text of the dialog run together ("…Create lines from Shipment/ReceiptOrder*8000…"). Seen in the picture of lesson 3, step 5; no log line of its own.
- The status message after Complete lies under the "Ledger: off" pill at the bottom left. Same picture.
- Purchase Invoice ▸ New: Document No shows `<800004>`, the PURCHASE ORDER's next number, also after AP Invoice is chosen; saved as 10000010, which is the invoice's own. Lesson 4: `§LESSON_STEP 1=PASS … in front: Purchase Invoice and Credit/Debit Note: <800004>` and `§LESSON_STEP 5=PASS … [["DR","10000010"]]`.
- Purchase Invoice: Save with the mandatory Target Document Type empty is taken, and AP Invoice is filled in without a word: `§LESSON_STEP 4=PASS show Target Document Type | Target Document Type says  |` then `§LESSON_STEP 5=PASS click Save | the bill: [["DR","10000010","N"]]` (the draft of lesson 4, 2027-01-01). Not compared with a running iDempiere.
- The result box of Create lines from shows both Close and OK, and the class name of the process.
- **A. Invoice Info finds no invoice by its number, and says nothing (stops lesson 6).** Payment and Receipt ▸ Invoice: type 100001, Tab: the lookup window opens and stays empty. `§INFOWIN-COL-SKIP expr=i.DocumentNo (no such column: i.DocumentNo) → blank, named-deferred` (also i.DueDate, i.Description, i.POReference), and no `§INFOWIN refresh` line after it; `§LESSON_STEP error=FAIL Error: "Invoice" says "null" and not "100001"`.
  Cause: `erp/goal_engine.js:27` (the home page's measures) makes a TEMP view `c_invoice_v` with 20 columns, without documentno; it hides the whole one (`ad_report_views.js`, `callouts/views.js:25`) from every later reader, `ensureView` included. Proved by replacing that one view in a scratch run: the lookup then finds the invoice.
- Payment and Receipt ▸ New: Document No shows 10000007 and the payment is saved as 400001 (the AR Receipt's own number): `§LESSON_STEP 1=PASS … in front: Payment and Receipt: 10000007`, `§LESSON_STEP 7=PASS … [["DR",5.88,"400001"]]`.
- Payment and Receipt: the How To panel prints the mark `<br>` as text. Seen in the picture of lesson 6, step 1.
- A new record opens with the form scrolled down, so its first fields are out of sight (Purchase Invoice, Material Receipt, Payment). Seen in the pictures of step 1 of lessons 3, 4 and 6.
- **B. Inventory Move ▸ Move Line ▸ Locator To offers the places of the warehouse the goods LEAVE (stops lesson 7, step 21).** `§FDLG locator rows=1 warehouse=103` for both buttons, Warehouse To = Store Central (104); `§LESSON_STEP error=FAIL Error: "Locator" says "Default HQ Locator" and not "Default Store Locator"`. Cause: `erp/ad_field_dialogs.js` `locator(o)` reads M_Warehouse_ID for every column; legacy reads M_WarehouseTo_ID for Locator To (`WLocatorEditor.java:461-470`, IDEMPIERE-4882).
- **C. A new Document Type gets no document actions (stops lesson 7 next, step 26).** Copy Record on Material Movement, Save, a move of that type: Document Action opens nothing and says nothing. `§DOCACTION_ACCESS table=M_Movement rec=-30 role=102 doctype=-27 offered=[CO,PR,VO] -> []`. Legacy's `MDocType.afterSave` writes AD_Document_Action_Access for every role of the tenant that is not manual; here nothing does.
- **E. The Posted button opens a page of our own, not legacy's (lesson 9).** Dark, over the whole screen, "Accts Posted", with Share and Verify: `idempiere.html` `_showPosted`. Legacy opens the accounting viewer in a tab. The numbers are right (6.00 = 6.00).
- **F. A report opens in a dark box over the window, not in legacy's report tab (lesson 9).** `#reportPanel`, titled "Trial Balance Report - Copy Record"; it stays over the next window until closed; the tab of the window opened before stays the lit one. The numbers are right.
- Trial Balance ▸ parameters: the Product box runs out of the form to the right (picture of lesson 9, step 5).
- Document Type: as GardenAdmin, the Name of a record of the System tenant (`** New **`, the first of 53) takes typing. Not tried: whether Save takes it.
- **D. A new company taxes its sales at 9 percent (stops lesson 11).** `erp/genesis.js:388` makes the tax Standard with rate 9; legacy makes it with 0 (`MSetup.java:1252`, `new MTax(ctx, "Standard", Env.ZERO, …)`). 2 × 1.00 gives a Grand Total of 2.18: `§LESSON_STEP 15=FAIL click the tick | … the order's status: [["CO",2.18]] asked ["CO",2]`.
- Save with a mandatory field empty (Move Line, Locator and Locator To): no row is made, and the line above the form went on saying "Inserted". `§LESSON_STEP 19=FAIL click Save | … rows=0 asked 1`; seen in its picture, 21 s after the press; not looked at sooner.
- Initial Tenant Setup is a form of our own: name, quick setup, currency, country, administrator, chart of accounts, "Create tenant". Not compared field by field with legacy's process 53161. Lesson 10 stands on it as it is.
- Replenish Report: after Document Type is chosen, the toolbar of the window opened before shows above the report (picture of lesson 8, step 4).
- Demo data: 305 Oak Trees stand reserved at HQ with no open sales order behind them (`patches/ad_seed.db.sql:930`), so the Replenish Report orders 305.
