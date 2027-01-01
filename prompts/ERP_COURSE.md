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
| 10 | Your own company | a new company, a customer, a product, a first sale, a backup | `ERP_FirstSetup.md` A, B, 13 |

- A lesson that does not pass on the page is dropped or waits for its fix, never reworded to fit. No "not yet" in a film or a page (FILM_FACTORY §4).
- The Friendly plugin gets no lesson of its own in this round: the course teaches the standard way, which is legacy's.
- A fault of the app found on the way goes to the parity desk with its log line. The course agent changes no `erp/` code.

## 3. One lesson, four outputs (as FILM_FACTORY §1)
the test (every step judged) · the page `docs/course/erp/<slug>/` with a picture a step · the exercise in the printed guide `docs/ERPCourse.md` · the film.
- **Engine:** one engine for both apps. A lesson file says `"app": "erp"`; what differs is a row in a table (the page's address and its ready-sign, the names, the index's title and place). The Modeller's four lessons must give the same rehearsal result and the same pages after the change as before (that is the control).
- **New verbs only where a row cannot say it:** signing in, choosing from a list, and a check read from the data (a query with its expected value).
- **The look:** the real page, three bands, F the user and M the colleague, real key sounds, the hand strip with exact input only, the closer, the two BIM engineers' thanks. "SQLite" is spoken S Q Lite.
- **The printed guide** has the JASAD course's form (cover, contents, progress sheet, unit opener, step table, checkpoint, answers). It is generated from the same rows; nobody types a result by hand.
- **The guide's walk-throughs** (`ERPUserGuide.md`) stay until the lesson pages are published, then shrink to a table of links, so no step is told in two places.

## 4. Order of work
1. Engine: the app's row. Control: the Modeller's lessons unchanged.
2. Rows of all ten lessons, rehearsed until every step passes or the lesson is set aside with its reason. No pictures yet.
3. **ONE pilot to the end: lesson 2, Order goods** (its film, its page). The owner watches it ONCE; his notes go into the engine.
4. The pages of all lessons that pass, and the printed guide.
5. The other films, after his word on the pilot, one at a time.
**Done for gate 8:** the guide generated, its PDF printed and checked, every exercise's answer from a log. **Done for gate 9:** each film's own checks pass on the live version named on its last card. Published only on his word.

## 5. State — ▶ START HERE (closed early on the owner's word, 2027-01-01, 13:10; branch `course/erp`, local, tree `/tmp/wt-bc-erpcourse`)
| # | lesson | steps passed of N | left |
|---|---|---|---|
| 1 | Find your way | not written | Home shows five panels "Not ported yet": close-ups must keep off them (the engine fails a step whose picture holds those words) |
| 2 | **Order goods** | **13 of 13**, each judged from the page or the tables: order 800003 drafted then `CO`, line 5 × 2.70 = 13.50, the price equal to the price list's own | its page, its film (no take was begun) |
| 3 | Receive what came | 5 of about 11 (a draft: `"draft"` in the file) | in the lines window: `pick` Order, the blue ReQuery button (name it), `row` Mulch, `cell` Quantity 3, press "Create lines from Shipment/Receipt", OK, Document Action, the tick; then 2 still due on the order line |
| 4 to 10 | | not written | the selectors that worked stand in `scripts/erp_guide_shots.js` (parts C and D = lessons 7 and 8) |

**Built (section 4, step 1):** `engine/apps.json` (a row for each app), `engine/names_erp.json` (buttons and places), `engine/erp.js` (the ERP's verbs and checks), `run.js` reads the row. A field is named by the label beside it, so no field stands in a table.
- Verbs: `open` (Alt+G, the name, Enter) · `pick` · `fill` · `tick` · `row` · `cell` · `show` · `click` · `key`. Checks: `data` (SQL on the ERP's own tables, `equals`, `"=price+3"`, `rows`, `as` names a fact) · `field` · `tab` · `front` · `reads` · `shows` · `gone`.
- `"from": "02"` does lesson 2 first, off stage; `"before"` = steps before the picture starts; `"then"` = where the close-up goes for the result; `{price}` in a text = a fact read in the run. Mode `stills` = one picture a step, for the pages.
- **Red control:** lesson 2 with 6 expected where 5 was typed: step 8 FAIL, lesson FAIL.
- **The Modeller's four lessons, before and after, on bim-ootb 19b59130b:** every step line the same (times apart) for 1, 2, 3 and 4.
  Lesson 1 fails the same way on BOTH engines: `§LESSON_STEP error=FAIL Error: nothing to go near: Keep it on this computer` (step 8; the page, not the engine; for the Modeller's session).
  **One doubt, open:** lesson 3 failed once in its first run on the new engine, at step 2 (`the page never said §PROJECT_BROWSER view=Level 1`), then passed 18 of 18. The click landed 16 px, one row, off: the list moved between the look and the press. That step was then repeated alone, 5 times on each engine, all right; in all: new 6 of 7, old 7 of 7. The verb `choose` was not changed, but the old engine was not seen to do it, so the cause is not proved.
  Logs: `~/.cache/film_factory/erp_logs_2027-01-01/`.
- `page.py`, `index.py`, `cut.py`, `checks.py`, `voice.py`, `build.sh` are NOT changed: they still say "the Modeller" and name the film folder `Modeller_`. So the Modeller's pages are the same bytes, and no ERP page, index, nav line or printed guide exists.

**Next, in order:**
1. Lesson 2 again: `OO=/tmp/wt-ootb-guide jobq systemd-run --user --scope -q -p MemoryMax=4G -p MemorySwapMax=0 node scripts/film_factory/engine/run.js scripts/film_factory/lessons/erp/02_order_goods.json stills <work folder>` (about a minute; `rehearse` = no pictures).
2. Finish lesson 3, then write 4 to 10 and 1.
3. Give the app's row to the other engine files (`apps.json` holds the texts ready: series, guide, thanks, folders). `page.py`: crop to the step's `win`, draw its `box`, fill `{facts}`, read `stills` when there is no `take`. Control: the Modeller's pages byte for byte.
4. The pilot film, lesson 2. 5. Pages, index, nav. 6. The printed guide: `scripts/jasad_course/gen_course.js` `render()` can take the rows; its picture folder, template, films file and the title of Appendix B are fixed in it and must become arguments (control: `docs/JASADCourse.md` unchanged by `--render`).

**App faults for the parity desk** (no `erp/` code touched):
- Home draws five panels that say "Not ported yet": `§DASH-UNPORTED id=50002 name="Views"`, `50004 "Calendar"`, `200018 "KPI1"`, `200019 "KPI2"`, `200002 "Running Jobs"`.
- Material Receipt ▸ Create lines from: with the cursor in Order, the Tool Tip panel's heading is the whole text of the dialog run together ("…Create lines from Shipment/ReceiptOrder*8000…"). Seen in the picture of lesson 3, step 5; no log line of its own.
- The status message after Complete lies under the "Ledger: off" pill at the bottom left. Same picture.
