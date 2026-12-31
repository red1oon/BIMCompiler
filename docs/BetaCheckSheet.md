# Beta check sheet: the Trilogy

**Viewer, Modeller and ERP** are the main line, and the only apps being checked for **Beta**. Everything else in the suite
(PDF, spreadsheet, CAPEX, e-Invois, readiness, HR, teams, standards, the Revit path and other tools) is **Alpha**.

**Status today: none of the three is Beta yet.** 18 of the 23 tasks below pass an automatic check on the live site. None has been run on a tagged version yet, and that is what counts.

**What Beta means here,** as in most open-source projects: the main tasks work on a **tagged version**, the known limits are written down, there is a place to report faults, and the release is
marked as a pre-release. People outside the project try it **during** Beta; what they find decides when it leaves Beta. Only the owner declares it.

## To enter Beta
| # | Gate | State, 31 December 2026 |
|:--|:--|:--|
| 1 | The 23 tasks pass, by their automatic check, on the tagged version | 18 pass on the live site; no tagged version has been checked |
| 2 | Work saved on the release before opens unchanged (T2) | passes: from 1.99.5 to the live site of 31 December, in all three apps |
| 3 | Supported, not supported and known limits are listed for each app | not written as one list; the [ERP guide](ERPUserGuide.md) has its limits in section 12, the [Modeller guide](ModellerGuide.md) beside each tool, the Viewer none |
| 4 | A place to report a fault, linked from each app | the [issues page](https://github.com/red1oon/bim-ootb/issues); links inside the apps not checked |
| 5 | Independent checks, each with a kept log (below) | two done on one public file each, one partly done, one not run |
| 6 | The code is fit to be changed by hand: `code-facts check --ci` and `code-facts ratchet --gate` pass | to be run on the tagged version |

## To leave Beta
| # | Gate | State, 31 December 2026 |
|:--|:--|:--|
| 7 | Someone who did not build the app does its tasks with the guide alone. The [CAPEX acceptance test](CapexUATGuide.md), once signed, is the first such evidence | in progress |
| 8 | A course for each app: exercises in order, each with its expected result | Modeller: [four lessons](https://red1oon.github.io/BIMCompiler/course/); Viewer and ERP: none |
| 9 | The films of the main tasks match today's screens | not confirmed |
| 10 | The blackout drill: the owner makes one small change to each app with the guides and tools only, no AI and no network | not run |
| 11 | No open fault that loses work or shows a wrong figure | – |

## The 23 tasks
**Do** the task, **confirm** you see what is stated. The last column is what the automatic check found on the **live site on 31 December 2026** (commit `b8f90f923`; M1, M6, V2, V4 and the independent checks the same day at `07135a8ff`). *Partly* says what the check does not cover.

### Viewer ([first steps](AskFirstSteps.md))
| # | Do | Confirm | Live site |
|:--|:--|:--|:--|
| V1 | Open the Terminal building | status reads `48,384 elements` | not judged. It is run only when a change touches loading or drawing |
| V2 | Press F, Ask, cost of materials for MEP | an answer card with a total | **pass**, on the HHS office building (6,996 elements) |
| V3 | Ask for clashes, ARC against MEP | a card with the clash count | **pass** |
| V4 | Ask for the path to exit | a route with length and doors | **pass**, on the HHS office building |
| V5 | Ask for the 4D schedule | elements, days, trades | **pass** |
| V6 | Save .xlsx and open it | one row per answer | **pass**, partly: the workbook is made and read back; the Save button is not pressed |
| V7 | Drop an IFC file of your own | it opens and can be searched | **pass** |

### Modeller ([first steps](ModellerFirstSteps.md))
| # | Do | Confirm | Live site |
|:--|:--|:--|:--|
| M1 | Open Duplex, Fit | the whole house, 215 parts | **pass**: every part of the file that has a shape is on the screen, 215 of 215 |
| M2 | Move a wall, press Ctrl+Z | it moves, then returns | **pass** |
| M3 | Save | `Saved`, with a version number | **pass** |
| M4 | Stretch a wall and hover it | the change in material cost | **pass**, partly: on a wall without a door |
| M5 | Generate a Project Order | an order number and amount; it opens in the ERP | not judged: nine of ten steps pass; in the tenth the Viewer asks whether to send the order again, and the check did not answer. It does now, and has not finished a run yet |
| M6 | Walk plumbing on Duplex | the fixtures appear, and the screen says why no pipe is drawn: a house whose file holds no pipes gets none invented | **pass**: 18 fixtures, *no runs drawn*, undone and redone in one step each (commit `07135a8ff`) |
| M7 | Convert 2D drawings | a model from the sheets | no live check. 28 December, test copy: 138 of 157 tests passed, 5 failed, 14 could not run or were skipped |

### ERP ([first setup](ERP_FirstSetup.md))
| # | Do | Confirm | Live site |
|:--|:--|:--|:--|
| E1 | Open and sign in | tenant, user, role and organisation | **pass** |
| E2 | Create a company | it has a calendar, accounts and document types | **pass** |
| E3 | Add a customer, a vendor and a product | each shows once in its list | **not yet**: customer and vendor pass. The product step found a fault: a record is lost when the page is left within about a second of Save. Mended 31 December, not live yet. Open: a second product with the same Search Key is accepted, where iDempiere refuses it |
| E4 | Complete a sales order | status `CO`, and it survives a reload | **pass** |
| E5 | Complete a purchase order | status `CO` | **pass** |
| E6 | Open an invoice's journal and the Trial Balance | debits equal credits | **pass**: the Trial Balance equals the ledger, row for row |
| E7 | Back up, clear the browser, restore | your changes return, including a company you created | **pass** |

The same run checks the whole [first setup](ERP_FirstSetup.md), 36 steps from an empty browser to a till order that makes its own shipment and invoice: 36 of 36 pass. The product step above is the 37th.

### Across all three
| # | Do | Confirm | Live site |
|:--|:--|:--|:--|
| T1 | Run the [CAPEX acceptance test](CapexUATGuide.md), building to ERP | the checker says PASS | not run on the live site. Passed on the test copy, 28 December |
| T2 | Save work, take the next release, open it | it opens as it was | **pass**: a moved wall, an imported model, a company with its 311 accounts |

## The independent checks
The judge is something we did not write, and its own log is kept.

| Check | Judge | For | State |
|:--|:--|:--|:--|
| What we show matches the file | a second IFC reader (IfcOpenShell) | Viewer | **pass** on one public house, 31 December: 215 of 215 parts the same in class, name, storey and size. No file with services checked yet |
| The IFC we write is valid | [buildingSMART Validation Service](https://validate.buildingsmart.org/), public samples only | Modeller | not run |
| Exported spreadsheets hold the same values | LibreOffice, run without a window | Viewer, ERP | Viewer: **pass**, 31 December, 7,760 cells of one saved workbook the same. ERP: not run |
| Books, stock and documents match | legacy iDempiere | ERP | partly: on 23 December 13 of 31 document types completed equal to it, and 12 of the 15 core accounting tables were judged equal |

## How a result is recorded
- A task is ticked by its check's log, with the **version** written beside it: tool, version, verdict, date. Anyone can run it again.
- **A missing tool is a failure**, never a quiet skip. A check that judged nothing says so; it does not say "pass".
- A person's own run belongs to gate 7. The person's name is shown only with their consent.

Found something wrong? [Report it here](https://github.com/red1oon/bim-ootb/issues).
