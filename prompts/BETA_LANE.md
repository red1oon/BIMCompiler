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

## 2026-12-27 owner: the Trilogy first; everything else is Alpha
Owner: "our main be the Trilogy as others are 'pet projects' and lower priority. At least on a scope as the CapexUAT lane,
we been giving stringent even nightly runs. That means outlining a Beta check sheet page and the rest Alpha."
The scope is now Viewer, Modeller, ERP. This replaces the candidate table above (PDF and /xls stay Alpha).
Check sheet: `docs/BetaCheckSheet.md` (rows V1-V7, M1-M7, E1-E7, T1-T2). The CAPEX UAT is the standard of rigour.

Read of nightly run 2026-12-22-15-00: 16 checks = 5 PASS, 9 INCONCLUSIVE, 2 FAIL; `modeller_runner` 103 PASS, 40 FAIL,
14 SKIP; 37 of the 40 are `Could not find Chrome (ver. 147.0.7727.57)`; the other 3: `witness_dxf_load_summary`,
`witness_ifc_open_one`, `witness_reg_report_ui`.

Owner, same day: "We can reuse the UAT concept". So Beta for an app = that app passing its own instance of the UAT KIT
(bim-ootb `prompts/UAT_KIT.md`: guide, reference pack, checker page, dry run, hands-on film). The kit's checker is still
CAPEX-specific (UAT_KIT section 2, "Detail 1", waits for the owner): that comes before a second instance. One detail at a time.

Owner, same day: "and put cofnirmation of Course Workshop Guide and Film demos as part of the criteria of passing".
Gates C1 (course workshop guide per app, pattern `docs/JASADCourse.md`) and C2 (film demos confirmed on current screens).
An existing film does not satisfy C2 until someone has checked it against today's UI.

Owner, same day: "yes, add it as a pass criterion but we have frowned on Playwright as wild, time wasting. WITNESS logging and
now above Tools u put be good if they can produce logs that can be the 'Lean' measure."
Gate C3: an independent check per app (C3a IfcOpenShell as second reader, C3b buildingSMART validation, C3c LibreOffice
headless, C3d legacy iDempiere parity). Evidence = a kept log (the tool's own, or a `§` line quoting its verdict). No
Playwright suite passes a row; new rows are not written as Playwright specs. None of C3a-C3c has been run yet; whether each
tool gives a usable log is to be proven when first wired. Lighthouse stays advisory, not a gate.

Owner, same day, after an outside (DeepSeek) review he pasted: "yes, add those four to the Beta lane and check sheet".
R1 each result line: tool, version, input SHA-256, verdict, date (repeatability = same verdict and fingerprint, not same bytes).
R2 a missing tool is a FAIL, never a skip. R3 independent checks run from `scripts/nightly/witnesses.json`, no new runner.
R4 outside sign-off per app (name with consent, date) and a stated supported / not supported list.
Not taken: a separate BETA.md (the check sheet is it); Lighthouse as a gate; Revit write-back in Beta scope.

Next, in order: (1) give the nightly its test browser and re-run; (2) for each "not yet" row, a dry-run script that does the
step as a person does (rules as in bim-ootb `prompts/UAT_KIT.md`), registered in `scripts/nightly/witnesses.json`;
(3) a row's Nightly cell is filled from the run log only; (4) a person ticks the sheet.

## 2026-12-27 gate C4: code fitness (JASAD)
Owner: "Note also the role of JASAD as sort of it's code fitness as an AI outage can impair me to pick up code again in sudden
blackout." C4a `code-facts check --ci`, C4b `code-facts ratchet --gate`, C4c an owner blackout drill per app (no AI, network
off, guides only), judged by `§IMPACT_GATE`. None run yet. Whether every command works with the network off is part of
the drill, not yet proven. An agent may prepare a drill task but must not do it for the owner.
