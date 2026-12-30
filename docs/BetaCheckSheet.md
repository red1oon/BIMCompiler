# Beta check sheet: the Trilogy

**Viewer, Modeller and ERP** are the main line, and the only apps being checked for **Beta**. Everything else in the suite
(PDF, spreadsheet, CAPEX, e-Invois, readiness, HR, teams, standards, the Revit path and other tools) is **Alpha**.

**Status today: none of the three is Beta yet.** An app is declared Beta only when every row below passes on the live
version, a person has ticked it using the guide alone, the nightly run holds it there, and its **course workshop guide**
and **film demos** are confirmed. An **independent check** (C3) and **code fitness** (C4) must pass too.

How to use it: **do** the task, **confirm** you see what is stated, **tick**. A step that only a script can do is a defect.
"Nightly" is the automatic check; *not yet* means none runs for that row.

## Where it stands (31 December 2026)
Compiled from the work logs and saved test records; nothing was run again for this page.

**Not ready. No row is ticked (0 of 23), and we found no saved test pass that ran against the live site: the passes below are from test copies.**

| | Viewer | Modeller | ERP |
|:--|:--|:--|:--|
| Rows with a passing automatic check on a test copy | 5 of 7 (V2 to V6, several only in part) | 2 of 7 (M1, M3) | 4 of 7 (E2; E3, E4, E7 in part) |
| Rows without a passing check | V1, V7 | M2, M4, M5, M6, M7 | E1, E5, E6 |
| Known fault open on the live app | none found in the logs read | M4: a wall with a door takes its new length in the record, not on screen | 17 password fields show as plain text in 14 windows (parity notes; not re-checked) |
| Course | none | started (lessons 1 and 2) | none |
| Films confirmed | no | no | no |
| Independent check (C3) | not run | one reader check on the exported IFC | partly: compared with legacy, not finished |
| Blackout drill (C4) | not run | not run | not run |

**What stands between here and Beta:** pass the rows against the live version; an outside person does them with the guide alone;
show that work saved on one release opens on the next; list what is and is not supported; and say what "the released
version" means (the live site already carries work newer than the last numbered release, 1.99.5 of 27 December).

## Each app is its own UAT
The sheet reuses the user acceptance test (UAT) already built for the [CAPEX chain](CapexUATGuide.md). For each of the three:

| Part | What it is | Built for CAPEX | For the Trilogy |
|:--|:--|:--|:--|
| Guide | do, confirm, tick, sign off by chapter | yes | the rows below, to be written out as steps |
| Reference pack | the input files and the expected values | yes | to build |
| Checker page | you give your results, it says pass or fail | yes | reuse, one set of checks per app |
| Dry run | a script does the guide's steps as a person would, nightly | yes | to build |
| Hands-on film | the steps, shown | yes | being made |

A signed report is not re-issued. A later change that matters goes into a dated appendix.

## To pass: course and films confirmed
"Confirmed" means a person followed or watched it against the live version and it still matches what is on screen.

| # | Confirm | Viewer | Modeller | ERP |
|:--|:--|:--|:--|:--|
| C1 | A course workshop guide: exercises a class can do in order, each with its expected result | ☐ not written | ☐ started: [lessons 1 and 2](https://red1oon.github.io/BIMCompiler/course/) | ☐ not written |
| C2 | Film demos of the main tasks, on the current screens | ☐ films exist, not confirmed | ☐ films exist, not confirmed; older ones may predate the new tool ribbon | ☐ films exist, not confirmed |

The [JASAD course](JASADCourse.md) is the pattern for C1. A first-steps page is a start, not yet a course.

## To pass: an independent check, with a log
The judge must be something we did not write. Each run leaves a **log**, and the result on this sheet is read from that log.

| # | Check | Judge | Viewer | Modeller | ERP |
|:--|:--|:--|:--|:--|:--|
| C3a | What we show matches the file | a second IFC reader (IfcOpenShell) | ☐ | | |
| C3b | The IFC we write is valid | [buildingSMART Validation Service](https://validate.buildingsmart.org/), public samples only | | ☐ | |
| C3c | Exported spreadsheets hold the same values | LibreOffice, run without a window | ☐ | | ☐ |
| C3d | Books, stock and documents match | legacy iDempiere | | | ☐ |

**State, 31 December:** C3a, C3b and C3c have not been run, except a single reader check on the Modeller's exported IFC (28 December, exit code only).
C3d is partly done: at the last full count (23 December) 13 of 31 document types completed equal to legacy iDempiere, and 12 of the 15
core accounting tables were judged equal.

**The lean measure:** our own `§` witness lines and these tools' logs. No heavy browser test suites are used to pass a row.
A tool that leaves no log we can keep does not count.

## To pass: code fitness, so the owner can carry on without AI
An AI service can black out without warning. [JASAD](JASADDeveloperGuide.md), our JavaScript described as tables, is how
the code stays ours to change. It is fit only if a person can actually pick it up.

| # | Do, with no AI and the network off | Confirm | Viewer | Modeller | ERP |
|:--|:--|:--|:--|:--|:--|
| C4a | Run `code-facts check --ci` | `§CI_LOCAL ... verdict=PASS` | ☐ | ☐ | ☐ |
| C4b | Run `code-facts ratchet --gate` | the code tables read no less than before | ☐ | ☐ | ☐ |
| C4c | The owner makes one small change to the app, using only the guides and `code-facts` | `§IMPACT_GATE` does not say `BLOCKED`, every witness it lists as `NIGHTLY` has been run by hand and passed, and the change works | ☐ | ☐ | ☐ |

C4c is the real test: it is a blackout drill. Note where you got stuck; each such place is a gap in the guide or the tables.
The [course](JASADCourse.md) is where to practise first.

## How a result is recorded
- **Every result line states:** the tool, its version, the input file's fingerprint (SHA-256), pass or fail, and the date.
  Anyone can then repeat it: the verdict and fingerprint must match; times and dates will differ.
- **A missing tool is a failure**, never a quiet skip.
- **One run does the independent checks**: they are to be registered in the nightly runner; none is yet.

## What is supported (to be filled in before Beta)
| | Viewer | Modeller | ERP |
|:--|:--|:--|:--|
| Supported | not yet stated | not yet stated | not yet stated |
| Not supported | not yet stated | not yet stated | not yet stated |

Where to report a problem is linked at the foot of this page. **Known limits** are listed in the
[ERP user guide](ERPUserGuide.md) (section 12); the Modeller guide notes limits beside each tool; the Viewer has no limits section yet.

## Outside sign-off
A person who did not build the app completes its rows using the guide alone. Their name is shown only with their consent.

| App | Name | Date | Result |
|:--|:--|:--|:--|
| Viewer | | | |
| Modeller | | | |
| ERP | | | |

## Viewer ([first steps](AskFirstSteps.md))
| # | Do | Confirm | Latest record (December, test copy) | Tick |
|:--|:--|:--|:--|:--|
| V1 | Open the Terminal building | status reads `48,384 elements` | no automatic check of this; guide re-read on the live site 27th | ☐ |
| V2 | Press F, Ask, cost of materials for MEP | an answer card with a total | 30th passed (the card appears; its figure is not checked) | ☐ |
| V3 | Ask for clashes, ARC against MEP | a card with the clash count | 30th passed, as V2 | ☐ |
| V4 | Ask for the path to exit | a route with length and doors | 30th card passed; the route itself was inconclusive on a second building | ☐ |
| V5 | Ask for the 4D schedule | elements, days, trades | 27th passed on one sample building | ☐ |
| V6 | Save .xlsx and open it | one row per answer | 27th passed on one sample building | ☐ |
| V7 | Drop an IFC file of your own | it opens and can be searched | no check of open-then-search (30th: storeys only) | ☐ |

## Modeller ([first steps](ModellerFirstSteps.md))
| # | Do | Confirm | Latest record (December, test copy) | Tick |
|:--|:--|:--|:--|:--|
| M1 | Open Duplex, Fit | the whole house, 196 elements | 30th: first step passed; the count itself is not checked | ☐ |
| M2 | Move a wall, press Ctrl+Z | it moves, then returns | 26th: **failed** (exit code only) | ☐ |
| M3 | Save | `Saved`, with a version number | 30th passed | ☐ |
| M4 | Stretch a wall and hover it | the change in material cost | no saved result; **open fault:** a wall with a door (fix not yet live) | ☐ |
| M5 | Generate a Project Order | an order number and amount; it opens in the ERP | 27th ran, gave no verdict | ☐ |
| M6 | Walk plumbing on Duplex | fixtures and pipe runs appear | no saved result; the lane notes say Duplex plumbing draws no runs | ☐ |
| M7 | Convert 2D drawings | a model from the sheets | 28th: **5 of 157 tests failed** (138 passed, 10 could not run, 4 skipped) | ☐ |

## ERP ([first setup](ERP_FirstSetup.md))
| # | Do | Confirm | Latest record (December, test copy) | Tick |
|:--|:--|:--|:--|:--|
| E1 | Open and sign in | tenant, user, role and organisation | 27th: the first-setup run was **inconclusive** | ☐ |
| E2 | Create a company | it has a calendar, accounts and document types | 28th passed | ☐ |
| E3 | Add a customer, a vendor and a product | each shows once in its list | 30th passed (save rules); six windows still save a header with no save step | ☐ |
| E4 | Complete a sales order | status `CO`, and it survives a reload | 25th passed (order posting); reload not checked by it | ☐ |
| E5 | Complete a purchase order | status `CO` | only in the first-setup run: **inconclusive** | ☐ |
| E6 | Open an invoice's journal and the Trial Balance | debits equal credits | no saved result for this; 27th a ledger check **failed** | ☐ |
| E7 | Back up, clear the browser, restore | your changes return, including a company you created | 27th passed: the company returns; documents inside it not yet tried | ☐ |

## Across all three
| # | Do | Confirm | Latest record (December, test copy) | Tick |
|:--|:--|:--|:--|:--|
| T1 | Run the [CAPEX UAT](CapexUATGuide.md) chain, building to ERP | the checker says PASS | 28th passed, chain and checker | ☐ |
| T2 | Save work, take the next release, open it | it opens as it was | no check exists yet | ☐ |

## The last nightly run (28 December 2026)
12 checks ran: 10 passed, 1 was inconclusive and 1 failed. In the Modeller's set of 157 tests, 138 passed, 5 failed, 10 could not run on the test
machine and 4 were skipped. The test browser that was missing on 22 December is in place.

Found something wrong? [Report it here](https://github.com/red1oon/bim-ootb/issues).
