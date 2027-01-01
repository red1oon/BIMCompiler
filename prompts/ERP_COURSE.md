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

## 5. State
2027-01-01: planned; the agent starts with 1 to 4 (films: the pilot only).
