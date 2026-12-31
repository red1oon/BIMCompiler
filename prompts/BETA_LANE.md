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

## 2026-12-27 owner: a one-page gauge of the Trilogy for followers (handed over by the Modeller session)
Owner, in the Modeller session, after seeing the scorecard against Revit (`scripts/film_long_march_roadmap/revit_gap_chart.py`): "can u make a similar
graph progress map but for overall Trilogy?", then "Under each Modeller, BIM4/5/6/7D, ERP, Team Integration, UAT, Friendliness.. etc", then, on a first
draft: "Put it to the lane to do the map, (as it knows that we have a course ready, IDE JASAD kit etc) but make it more high level for followers to
have a one page guage."
So this lane owns the map. What is asked: ONE page a follower reads at a glance, higher level than the draft, by app and feature.
**The reference for it is the Modeller's present chart** (owner, same day: "Give the Modeller present graph as reference to it"): "How close to Revit?",
`scripts/film_long_march_roadmap/revit_gap_chart.py` (`python3 revit_gap_chart.py out.png`; `film_card()` draws the same data as a film card). Its form, to follow:
one ROWS block feeds every render · one bar per layer with a weight · blue = built and witnessed, orange = named work on the roadmap, grey = the gap ·
a thin black mark = the score of the last scoring · the headline is one weighted figure (about 59 % now, 67 % when the orange is built, re-scored 2026-12-26) ·
each row names what it rests on and what turns its orange blue · the footer says the scores are estimates. A mark-down there is a stricter judgment,
not lost work (Drawings & sheets 82 to 75): the owner read it as a loss, so show a re-judgment differently from a loss.
What the Modeller session made (drafts, not published, nothing judged by a run):
- `scripts/trilogy_gauge/trilogy_beta_rows.py`: one box per row of the Beta check sheet, 0 of 49 ticked on 2026-12-27. Counts only.
- `scripts/trilogy_gauge/trilogy_layers_draft.py`: ten layers (Viewer, 4D, 5D, 6D, 7D, Modeller, ERP, Team integration, UAT kit, Friendliness) on one
  ladder of five steps: on trial, witnessed on samples, witnessed on every building, done by an outsider, Beta. Each row names what it rests on and
  what the next step needs. Average step 2.7 of 5.
Known faults of the draft, to mend here:
- It was placed from one reading. Four rows came from summaries only (Viewer, 7D, Team integration, Friendliness). It did not know of the course that
  is ready or the JASAD editor kit, so Friendliness and code fitness are likely placed too low; 7D may be too low too (only the offline engine was found).
- It is too detailed for a follower: ten rows with two lines of small text each.
- No percentage is on record for any layer but the Modeller (about 59 % of Revit's ground, an estimate). A percentage for another layer needs a
  yardstick named by the owner first; the ladder was used because a step of proof can be read from a lane's record.
The owner was advised, and did not object, that the gauge stays its own picture and is not laid over the check sheet: the sheet is a gate that reads
zero until a person ticks it, the gauge shows how far each layer has come; they meet at the last step, Beta.
Not decided: the rows of the high-level gauge, whether it shows steps or percentages, and where it is published. One detail at a time.

## 2026-12-31 review of the check sheet (JASAD lane, which the owner gave the oversight of all online documentation that day)
Owner: *"review update and advice which prompts looks into it or respectively own lane. Your lane can be overseeing all online documentation as you are user and developer facing"*.
**Corrected in `docs/BetaCheckSheet.md`** (local branch, NOT published: push stop): nightly section and M7 / T1 to the 28 Dec run (`§ALLWITNESS PASS=138 ENV=10 FAIL=5 SKIP=4 of 157`;
`uat_chain`, `uat_check` PASS) · C1 Modeller: lessons 1 and 2 exist · **C4c's bar**: `verdict=PASS` can be unreachable since bim-ootb #4468 (a change proved only by slow
or known-red witnesses reads `NOT-JUDGED`), so it now says "not BLOCKED, and every NIGHTLY row run by hand". **This changes a bar: the owner may refuse it.**
**Who looks into each part:**
| Part | Owner prompt | Say |
|---|---|---|
| The sheet, the bar, supported / not supported, sign-off, T2 | this file | |
| C1 course | Modeller: `MODELLER_COURSE.md` + `FILM_FACTORY.md` (resume Modeller). Viewer, ERP: **no owner yet** | |
| C2 films | each app's film lane; suite guide films `README_SUITE_LANE.md` (resume readme) | |
| C3a second IFC reader · C3b validation | `BUILDINGSMART_IFC_CERTIFICATION.md` | C3a: **no run owner** |
| C3c spreadsheets | `XLS_LOCAL_EDITOR.md` (resume xls) | |
| C3d against legacy, E1 to E7 | `SQLiteIDEMPIERE.md` (resume parity), `ERP_IDEMPIERE_UX_PARITY.md` | |
| C4 code fitness | `CODE_ARCHITECTURE_DESIGN.md` (resume JASAD) | |
| V1 to V7 | **no lane owns the Viewer's rows as a set**; `AskFirstSteps.md` is the guide | |
| M1 to M6 | `MODELLER_MASTER.md` (resume Modeller) | |
| M7 | bim-ootb `DXF2BIM_FOUNDATION_LANE.md` / `DXF2BIM_MODELLER_LANE.md` (resume 2D); the nightly names each failing test's file | |
| T1 | bim-ootb `UAT_KIT.md` (resume UAT) | |
| Nightly section | `NIGHTLY_RESUME.md` (resume nightly): update the section after each run that changes it | |
**Found, not fixed:** (1) `docs/course/` (lessons 1 and 2) is live but only on the local branch `film/factory`: a docs publish from master would be stopped by the guard, and no
other lane can publish until it is on master. (2) V1 and M1's element counts were not re-checked on screen. (3) The Alpha "Revit path" now has a large film link on the
suite's README (local, unpushed): say Alpha there too, or the sheet and the README disagree.


## 2026-12-31 THE BETA SUB-LANE under JASAD — "resume Beta"   (owner: *"Yes"* to JASAD managing it; *"is it better it be sub linked to JASAD to assign an agent to?"* → yes)

**▶▶ RESUME HERE (Beta).** The lane lives in THIS file; an agent lives only as long as its session. A session starts ONE agent (Sonnet) from this block; JASAD reviews what it
brings back and merges. **Owner of the lane: JASAD** (`CODE_ARCHITECTURE_DESIGN.md`). **Owner of the decision: the owner** (only he declares Beta).

**Aim:** move rows of `docs/BetaCheckSheet.md` from "passed on a test copy" to "passed on the released version".

**The agent does, in this order:**
1. **One automatic check per row against the LIVE site** (V1–V7, M1–M7, E1–E7, T1). Reuse the witness that already covers the row and give it the live address; write one only
   where none exists (V1, V7 have none). Each prints a verdict line and has a `PROVES:` line. Register them in the nightly (bim-ootb `tests/nightly_heavy.json` or
   `scripts/nightly/witnesses.json`).
2. **T2 / B3:** a check that saves on the previous release and opens on the current one (none exists).
3. **B4:** draft "supported / not supported" and known limits per app from the lanes' logs, for the owner to confirm.
4. **After each night:** update the sheet's "Latest record" cells from the logs; tell the owning lane what blocks its row (map: the 2026-12-31 review above).

**The agent does NOT:** fix app faults (they go to the owning lane) · tick a row (a tick is a person's) · publish (owner's word) · write to the iDempiere pilot · start a
browser beside a bake or GPU work · run more than one heavy job at once (`jobq`, capped scope) · re-run what a lane's log already shows.

**Waits for the owner:** the blackout drill (C4c) is his own. (Answered 2026-12-31: what "the released version" is, and the outside
person: §OWNER-ANSWERS.)

## 2026-12-31 §LIVE-CHECKS: which witness covers each row, and whether it can judge the released site (Beta agent, step A)
"Takes live" = file:line in bim-ootb. `LIVE_URL=1` is new (branch `jasad/beta-live-checks`, helper `witness_kit/live.js`: says `§LIVE_VERSION`).
Last record = `~/.cache/bim_witness/` or `logs/nightly.txt` as found before this work. Records from December; "local" = a test copy.

| Row | Witness (bim-ootb) | Takes live | Last record before today | Missing |
|---|---|---|---|---|
| V1 | `viewer/tests/witness_beta_v1_terminal.js` (NEW) | `LIVE_URL` | none | first run |
| V2 V3 V4 | `viewer/tests/witness_ask_cards.js` (Terminal) | `LIVE_URL` :14; adds row claims + red | PASS 30th, local | Terminal wants a GPU (its header); run in software not yet shown |
| V5 V6 | `viewer/tests/witness_find_ask_answers.js` (Clinic) | `LIVE_URL` :172 | PASS 27th, local | V6: workbook built and parsed, the Save button is not pressed |
| V7 | `viewer/tests/witness_beta_v7_own_ifc.js` (NEW; `witness_import_storey.js` = storeys only) | `LIVE_URL` | none for open-then-search | – |
| M1 M2 M3 | `modeller/tests/witness_first_steps.js` steps 3-4, 7-8, 9 | already, :15 `E2E_URL` (default live) | **30th 9 PASS on the live URL**, version not recorded | M1: the count 196 is not asserted |
| M4 | `modeller/tests/witness_s8_edit_delta.js` | already, :24 (default live) | none saved | wall with a door not in its subject (the open fault) |
| M5 | `modeller/tests/witness_s9_modeller_project.js` | already, :225 (default live) | 27th 10 PASS, **local** (`S9_LOCAL`), no verdict line | live run |
| M6 | `modeller/tests/witness_first_steps_mep.js` | already, :15 (default live) | none saved | lane notes: Duplex plumbing draws no runs |
| M7 | `modeller/tests/run_all_witnesses.js` (nightly `modeller_runner`) | no: converter read from the tree, private sheet sets | 28th 138 PASS 5 FAIL | a public sheet set + a page check that takes an address |
| E1-E7 | `erp/tests/poc_erp_first_setup_live.js` (S02; S03,05-07; S10,11,11b; S16,19,21; S22; S23,24; S26) | `LIVE_URL` :102; prints `§BETA_E<n>` | 27th INCONCLUSIVE on a branch: 24 verified, 7 gap, 5 inconclusive, 11 drift | E3: no product is created by it; E6: live run |
| E7 also | `erp/tests/witness_backup_tenant.js` | `LIVE_URL` :36 | PASS 27th, local | documents inside the company not tried |
| T1 | `capex/tests/witness_uat_chain.js` + `witness_uat_check.js` | chain `LIVE_URL` :74 (new); checker `UAT_CHECK_URL` :32 | nightly 28th PASS, local | private shed set; 25 min; live run |
| T2 | none | – | none | step C |

Corrections to the sheet's "Latest record" column, for the next edit of it:
- **M1-M3:** a saved pass against the live URL exists (30 Dec). The sheet says no saved pass ran against the live site.
- **M2:** "26th failed" is `witness_gesture_undo.js`, a node test of grouped undo, not this row's steps (those passed on the 30th).
- **E6:** "27th a ledger check failed" is `witness_ledger_core.js`, the signed change log, not the journal or Trial Balance.
- **E2 E3 E4:** their passing records (`witness_genesis_access`, `witness_master_save_rules`, `witness_orderpost`) read the tree's seed in node and cannot judge a live address.

## 2026-12-31 §LIVE-CHECKS results, first sitting (T2, E3, E6, E7 and M5 are judged again in §LIVE-CHECKS-2, at the end of this file)
Run by `~/.cache/jasad_beta/run_rows.sh` (one at a time, `CPUQuota=300%`, never raise a time limit).
Code: bim-ootb LOCAL branch `jasad/beta-live-checks` (worktree `/tmp/wt-ootb-beta`); logs `~/.cache/jasad_beta/<name>_live.log`. Nothing pushed, no row ticked.
Live site = v1.99.5 line; it was redeployed during the sitting (076058e49 → 6e321f80f → b8f90f923), so each row carries its commit.

| Row | Verdict on the live site | Commit | Evidence / note |
|---|---|---|---|
| V1 | **not judged** (no verdict line: stopped) | 6e321f80f | Terminal does not finish in software drawing (21 % after 205 s on 7 processors). Needs a graphics card |
| V2 | INCONCLUSIVE | b8f90f923 | Duplex, SampleHouse hold no MEP cost (SampleHouse whole-building total answers). Terminal has it |
| V3 | PASS | b8f90f923 | Duplex ARC/MEP, equal to the engine |
| V4 | INCONCLUSIVE | b8f90f923 | no exit route can be built in Duplex or SampleHouse |
| V5, V6 | PASS | b8f90f923 | V6: workbook built and parsed; the Save button not pressed |
| V7 | PASS | 6e321f80f | dropped IFC: 3 doors in file, 3 listed by Find |
| M1-M3 | PASS 9/9 | b8f90f923 | M1's count 196 still not asserted |
| M4 | PASS 10/10 | b8f90f923 | wall without a door only |
| M5 | **not judged** | b8f90f923 | 4 steps passed, then a browser call timed out under the cap; its log line says FAIL, printed before the verdict fix |
| M6 | **FAIL** (steps 3, 4; run stopped after step 4) | b8f90f923 | Walk PLB on Duplex: 18 fixtures, 0 pipe runs → Modeller lane |
| M7 | not run | | no live address possible as written |
| E1, E2, E4, E5 | PASS | b8f90f923 | E4, E5 in the demo company |
| E3 | FAIL line, cause not established | b8f90f923 | S10: the create persisted, the witness read no record count (`gridIds=[]`). It also creates no product |
| E6 | FAIL line, cause not established | b8f90f923 | S23 preview empty; S24 Trial Balance table not found (`shown=null`) |
| E7 | FAIL line, cause not established | b8f90f923 | S26: ops, tip, partners all return; the witness wanted 0 changes after the wipe, found 24 |
| T1 | not run | | live address wired, unrun (private set, 25 min) |
| T2 | **half done** | | `tests/witness_beta_t2_update.js`: modeller save on v1.99.5 worked; the old Viewer then gave up on main.js (test server too slow). Fixed by unpacking the old release; NOT rerun |

Never run: the live mode of `witness_ask_cards.js`, `witness_backup_tenant.js`, `witness_uat_chain.js`; T2 after its fix; the Modeller harness-failure mapping and V1's new wait (syntax-checked only).
Not done: red controls and `PROVES:` lines on the reused Modeller and ERP witnesses; `code-facts check --ci` / `impact --changed --gate`; B4; nightly registration.
Seen, not a row: `viewer/loader.js:251-253` gives up with "main.js failed to load" after 5 s (seen on v1.99.5 from a slow server); no lane owns the Viewer.
**Questions for the owner:** may the Terminal checks (V1, V2) use the graphics card when no bake or GPU work runs? And (standing) what "the released version" is.

## 2026-12-31 §OWNER-ANSWERS (they rank above every older line of this file)
1. **The Terminal building.** Owner: *"Why do we need to check on Terminal bldg? Isn't that only when code change impacts it?"* So V1 and V2 run on Terminal ONLY when a change touches loading or drawing;
   otherwise its last passing record stands. The everyday live check uses a small building that holds the data the row needs. No graphics card is needed.
2. **What Beta is.** Owner: *"Follow standard convention for FOSS projects on achieving Beta. ATM i mostly self use, test, on friendly projects, with a signed CapexUAT in progress."* So:
   - the released version = a TAGGED version, never the moving live site;
   - Beta = the scope is complete, the main tasks pass, the known limits are listed, there is a place to report faults, and the release is marked as a pre-release;
   - outside users test DURING Beta. So B2 (someone else completed the tasks) and the course (C1) are gates for LEAVING Beta, not for entering it;
   - the signed CAPEX UAT, when it is signed, counts as the first outside evidence.
3. Only the owner declares it. The shortened sheet goes to him BEFORE `docs/BetaCheckSheet.md` is edited.

## 2026-12-31 §SHORT-SHEET — DECIDED by the JASAD session under the owner's hands-free word of the same day (he may turn it back); `docs/BetaCheckSheet.md` rewritten from it 2026-12-31, locally
**To ENTER Beta** (one tagged version, marked pre-release):
| # | Gate | From today's sheet |
|---|---|---|
| 1 | The 23 task rows pass on that tag, by the automatic check | V1-V7, M1-M7, E1-E7, T1, T2 |
| 2 | Work saved on the release before opens on it | T2 (the row is the gate; B3) |
| 3 | Supported / not supported and the known limits are written, one short list per app | "What is supported" (empty today) |
| 4 | A place to report a fault is linked from each app | the issues page |
| 5 | The independent checks have a kept log | C3a to C3d |
| 6 | Code fitness by command | C4a, C4b |

**To LEAVE Beta** (stable):
| # | Gate | From today's sheet |
|---|---|---|
| 7 | Someone who did not build it did the rows with the guide alone; the signed CAPEX UAT is the first | outside sign-off, B2 |
| 8 | A course for each app | C1 |
| 9 | The films match the screens | C2 |
| 10 | The blackout drill | C4c |
| 11 | No fault open that loses work or gives a wrong figure | new; the usual rule of FOSS projects |

**Changed against his earlier words, put to him the same day:** on 2026-12-27 he made the course and the films *"part of the criteria of passing"*. His answer 2 moves the course; the films (9) and the drill (10) are moved here by the
same reasoning, not by his word: asked, he answered *"i want to go hands free, leaving you to direct"*. Declaring Beta stays his.
**The tick:** a row is ticked by its check's log, with the tag written beside it. A person's tick belongs to gate 7.

## 2026-12-31 §LIVE-CHECKS-2: second sitting, live site at b8f90f923 (v1.99.5 line)
Code: bim-ootb branch `jasad/beta-live-checks` (`df31b58fc`, local); logs `~/.cache/jasad_beta/`.
| Row | Verdict | Evidence, and what the first sitting had got wrong |
|---|---|---|
| T2 | **PASS** 3 of 3 | saved on 1.99.5, opened on today's: a wall moved 0.417 m, an imported model (58 elements), a company with 311 accounts, all the same. First runs: the test read the wrong database handle, then typed after the prefilled company name, so no company existed |
| E3 | **PASS** | records 2 to 3, each shown once. The check read a "N records" text the page no longer has; windows open as legacy opens them (Find first, or a New record) |
| E7 | **PASS** 8 of 8 (`witness_backup_tenant.js`); S26 of the first-setup run: PASS once, then GAP once by a race in the check (one log row written between its reading and the backup; what came back equals the file); mended, run again | the restored company equals the one saved. "Two tables differ" was the core plugin BIM Document, which adds its document type and access rows to a company at the next start: both sides are now compared after a start |
| E6 | **PASS** | journal preview balanced and complete; Trial Balance equals the ledger row for row: 25 rows, 18,401.64 = 18,401.64, the run's own 12 postings included. The check reads the report viewer now; its first oracle had left those postings out |
| M5 | INCONCLUSIVE, 9 of 10 | no failure; the tenth step could not be judged: find out which and why |
| E1 E2 E4 E5 | PASS again | |
**The first-setup run is whole again: 36 of 36 VERIFIED on our copy and on the live site** (`erp_local7.log`, `erp7_live.log`; code `2bfc0e6d0`). Every step that had differed was the check's own fault: texts and places the page no longer has, a wait that ended before the start did,
one set of books judged where the demo company keeps two (euro = dollar x 0.85, the one active rate), an address step that did not know legacy's next rule (no SALES price list until its box is ticked, MOrder.java:910-911). S20: a till order makes one completed shipment and one completed invoice, a standard order none, read from the records.
**E3 saves no product**: write that step. **Left:** M5's tenth step (P4: the Viewer's own planned cost read `undefined`, so "Viewer equals Modeller" was not judged) · M6: judged by the owner's ruling of 2026-11-07 now (`DISC_WALK_DRAWN_MAINS.md` §9: a file with none of the service gets no runs, and the walker says why); the walker was right, the guide and this row were wrong; mended in bim-ootb `3cd825ebe`, live since bim-ootb #4481: PASS 6 of 6 there at `07135a8ff` (`m6b_live.log`) · M7, T1 (private sets) · V2, V4 on a small building that holds the data · red controls and `PROVES:` lines on the reused witnesses · `check --ci` and the gate, then the pull request ·
register them in the nightly · `docs/BetaCheckSheet.md` is rewritten from §SHORT-SHEET (local; its publish waits for the owner's yes).

## 2026-12-31 §SAVE-THEN-LEAVE — SPEC (found by E3's new product step; gate 11: no fault that loses work)
**Issue.** Save accepts a record, `closeForm` clears the typed draft (`erp/crud_overlay.js`, `saveForm`), and the record is written a moment later, under the commit lock. A person who leaves the page in between loses it:
no question, no draft. Seen on the live site at `07135a8ff`: the first save of a product was accepted (`§CRUD validate … ok`), the page was left 1.4 s later on a busy machine, no `§CRUD-PERSIST` followed and the product was not there.
**Rule.** While a write the USER asked for is under way (a record saved or deleted, a document action), leaving the page asks the browser's own question, as an unsaved form does already (W-DIRTY-GATE).
Rows the page writes by itself (session, recent items, preferences) never ask.
**Where.** One counter in `crud_overlay.js`, raised and lowered around the commit lock's own promise; read by the `beforeunload` listener that is already there. No window, table or field is named.
**Not covered, stated:** documents made by a process (Generate Invoices and the like) go through `applyOpGroup`, the same door as the page's own session rows; they need a mark on the call to tell them apart.
**Witness.** W-SAVE-THEN-LEAVE (`erp/tests/witness_save_then_leave.js`): left inside the gap: asked, or kept = PASS; lost without a word = FAIL; the control (left after the write) must be there, else INCONCLUSIVE. It fails on the live site before the fix.

## 2026-12-31 §LIVE-CHECKS-3: third sitting, live site at 07135a8ff ("on the Beta, look for easy marks", the owner)
Code: bim-ootb local branch `jasad/beta-easy` (from main); logs `~/.cache/jasad_beta/`. The sheet: local branch `jasad/docs-beta-2026-12-31`, not published.
| Row | Verdict | Evidence |
|---|---|---|
| V2, V4 | **PASS** | on HHS_Office_Federated, a small building that holds the data: MEP materials 3,115,097; an exit route, equal to the engine's (`ask_hhs_live.log`) |
| M1 | **PASS**, the count too | 215 parts on the screen = 215 with a shape in `modeller/Duplex_ARC.db`; the guide's 196 dated from before the file's own structure was held (19 parts) |
| M5 | INCONCLUSIVE, 9 of 10 | cause found: the order exists already, so the Viewer asks "Push again?" (since `_askPushAgainDom`) and the check did not answer. It answers now; the re-run timed out on a full machine (`m5c`) |
| E3 | open | the new product step S12b found §SAVE-THEN-LEAVE. Its own faults, mended: it read the new id, and the emptied browser of S26, before the page had settled |
| E7 | **PASS** again | 322 of 322 changes back; S26 now waits until the page's own sign-in rows stand still |
| Check 1, a second IFC reader | **PASS**, one file | `viewer/tests/beta_second_reader.py`: IfcOpenShell against the BROWSER's own import of `IFC/Duplex_ARC.ifc`: 215 of 215 the same in class, name, storey, size (0.02 m). Never judge a shipped building file this way: IfcOpenShell made those |
| Check 3, spreadsheets | **PASS**, one workbook | `viewer/tests/beta_second_sheet.py`: LibreOffice, 7,760 cells, 1,015 numbers, 0 different |
**So 18 of 23.** Left: M5 on a quiet machine · E3 once §SAVE-THEN-LEAVE is live · V1 (only when loading or drawing changes) · M7, T1 (private sets) · check 1 on a file with services · check 3 on an ERP sheet.

### M5, the hang at the first press of › ERP: spec (2026-12-31, evening)
**Issue:** three heavy pages share one capped browser; the Viewer's press waits behind the Modeller's page, which goes on drawing although nobody looks at it (`m5f_live.log`: "parts chosen" at 161 s, then no answer).
**Change, in the check only** (`modeller/tests/witness_s9_modeller_project.js`, P4): the Modeller's page is frozen (`Page.setWebLifecycleState` frozen) while the Viewer is judged, and active again before anything is read from it. A person's browser does the same to a page left behind.
**Proof:** `§P4-STAGE` lines go past "sent" to "keys" and P4 to P10 are judged; a line `§P4-FROZEN` says the freeze took (frames counted in the Modeller's page while frozen: 0). No count = the step proves nothing.

### Fourth sitting, 2026-12-31 night, live site at fd903af19 (bim-ootb #4482, #4483)
| Row | Verdict | Evidence |
|---|---|---|
| E1 to E7 | **PASS**, 37 of 37 steps | `~/.cache/jasad_beta/e3n_live.log`. **E3 is closed:** S12b, the same Search Key a second time is refused (`sameKeyAgain={persist:false`), S26 322 of 322 changes back |
| §SAVE-THEN-LEAVE | **PASS** live | `sl2_live.log`: asked=1, lost without a word 0 |
| AI connector's download | **PASS** live, 8 of 8 | `mcp3_live.log` (the run needs NODE_PATH: without it D2 says "puppeteer not found") |
| M5 | INCONCLUSIVE, further than ever | `m5n_live.log`: P1 to P5 PASS, P4 for the first time (the Viewer sees the same order, lines=+0, the same amount). Then the Modeller's own part ran out of time with the Viewer's page still open: the second half freezes that page (branch `jasad/beta-m5-second`) |
**So 19 of 23.** Not proven: that the freeze is what cured P4. The Modeller's page drew 0 frames BEFORE it was frozen (it stood behind another window), and the machine was quieter than in the runs that hung.

