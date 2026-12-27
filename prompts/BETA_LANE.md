# ⚠ DO NOT REMOVE — scope: the Beta lane: which app may be called Beta, on what evidence. Read the log after every run.

Opened 2026-12-27 (owner: "Can we also begin to declare Beta on certain aspects or look at the right prompts/# for a Beta Lane?").
No earlier lane owned this. Beta is declared **per app**, never for the suite, and only by the owner. **Nothing is declared yet.**

## The bar (proposed, waits for the owner)
| # | Gate | Evidence that counts |
|---|---|---|
| B1 | Main tasks pass on the released version | the named witnesses, run against the live build; no FAIL, no INCONCLUSIVE |
| B2 | Someone other than the owner completed those tasks with the guide alone | a UAT result file (bim-ootb `prompts/UAT_KIT.md`) |
| B3 | Saved work still opens after an update | a witness: save on the previous release, open on the current one |
| B4 | Known limits are listed, and there is a place to report bugs | a section in the app's guide; the issues page |

## Where each app stands (2026-12-27)
No app has been measured against the bar. Leads only:
| App | Why it is a candidate or not | Next step |
|---|---|---|
| Viewer | most used, has a guide and first steps | name its main tasks and their witnesses (B1) |
| PDF page, /xls | small, one job each, each has a guide | same |
| Modeller | `modeller_runner` FAIL in the last nightly (2026-12-22-15-00) | clear it first (`prompts/NIGHTLY_RESUME.md`) |
| ERP | twin parity runner exists; UAT items INCONCLUSIVE in that nightly | clear, then B1 |
| Revit path | alpha proof of concept on one public sample | stays Alpha |
| HR | demonstrator, marked not official | stays Alpha |

## Label, once an app passes
A `Status` column in the bim-ootb README catalogue; the Alpha banner stays while any app is Alpha.
