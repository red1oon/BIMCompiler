# The START HERE block of the eighth close, 2027-01-01, word for word

### ▶ 2027-01-01, eighth close: START HERE   (the block before it, word for word: `prompts/archive/CODE_ARCHITECTURE_DESIGN_state_2027-01-01_seventh_close.md`)
Owner, at this close, verbatim: *"wrap up so that new session can assume Modeller lane to as the Cabling session has done Modeller part and is committing"*.
| session | runs | does not touch |
|---|---|---|
| **the new one: "resume Modeller" or "resume JASAD", one and the same** | **the Modeller lane, free again**; then the ERP course, rvt, docs, Beta, the lane desk | `datacentre_cabling.md`, cabling's Viewer and ERP files |
| **"resume cabling"** | its own file and branches | `modeller/`, beyond what it has committed |
**PUSHES WAIT.** Owner, 2027-01-01, in the cabling session: *"CI broke. Can we delay pushing until solved here?"* bim-ootb main is green; the two red runs are cabling's branches. Nothing of this session was pushed, no page published.
**When: at the END of the next session, decided, do not ask again.** Owner at this close, asked whether to push the hand-over now: *"can we push later and close here and resume new session. Can do it then at the end?"* So: work from the local branches; at that close push once, this hand-over branch with the rest; bim-ootb only when cabling's CI is green. The ERP course's pages still go out together with its films.
**Where the unpushed work lies** (second copies: git bundles in `/data/git_private_branches/close_2027-01-01_eighth/`):
| repo | branch | holds |
|---|---|---|
| bim-compiler | `course/erp` | the ERP course, and under it the four walk-throughs of the user guide (`docs/erp-guide-walkthroughs`) |
| bim-ootb | `rvt/wall-size-study` (text only) | a wall's size written back: results, build spec; the box walls: cause, measure, next step |
| bim-ootb | `rvt/w9-2025-2026`, `rvt/w9-wip` · `jasad/heavy-says-start` · `jasad/names-viewer-comments` | as the desk notes say |

**The work, in this order, one piece at a time to its end:**
1. **Modeller: land `modeller/easy-gaps-2`** (f7e9668b3, its gate 25 of 25; holds easy-gaps-1). First cabling's Modeller part is on main (`git log origin/main -- modeller/cable_walker.js` prints a commit; its newest local branch: `cabling/push-legacy` f617f3dcc). **The two were tried together at this close:** three files clash, in GENERATED lines only:
   version codes in `modeller.html`, the `uses` lists of `modules.json`, `internal/APP_SURFACE.md`. So: take either side, then `bump.js --changed --write`, `gen_manifest.js --write modeller`, `--sw`, `gen_app_surface.js`, the dictionary, the gate again, pull request, CI, merge, the live files (after a merge by the bot: `gh workflow run deploy-pages.yml`).
2. **Modeller, next batch:** `MODELLER_MASTER.md` ▶▶ RESUME HERE, NEXT: what SPEC_REVIT_LENS §10.6 (that branch) says comes after it, then copy, paste, mirror for drawn floors, roofs, stairs · a row of copies · a room from one click · the schedule by category. Align, Extend and the stair AFTER the stay in Revit.
3. **The ERP course** (`prompts/ERP_COURSE.md` §5 on `course/erp`; lesson 2 is posted). Rows of 1, 3, 4, 5, 8 and 10 pass; 4 to 11 are not reviewed. In order: review them · pages of 1, 3, 4, 5, 10 · the four small faults of the app that stop 6, 7 and 11, each with its cause and legacy's line (A `goal_engine.js:27`, B `ad_field_dialogs.js`, C the new document type's actions, D `genesis.js:388`) ·
   the films one at a time, he watches each · the printed guide · then ONE publish with the walk-throughs, and #238 closed: *"publish only at session end the whole lot of films and guide together"* (owner, 2027-01-01). **It was not complete at this close, so nothing went out.** Lesson 9 waits for legacy's accounting viewer and report tab (twin rule); the split of lesson 10 into 10 and 11 stands.
4. **rvt** (`RVT_LANE.md` §1 item 0, on `rvt/wall-size-study`): the box walls' patch first: the condition is measured (the wall's line stands at an angle: 10 of 10 nearer to Revit, none lost), one build is 3 minutes, then the gate on 27 models. Then a wall's length written once, the port into `rvt-vault`, W9. The ONE stay in Revit after that.
5. **Upstream, HOLD:** RvtIO #571, our #568 finished by its maintainer, is MERGED (2027-01-01). Two candidates when they qualify: the box walls (rvt-rs), which refusals of the wall height writer Revit's own bytes do not need (RvtIO, after Revit has opened one of our files).

**Left here, after those:** (a) **Beta, 19 of 23:** M5, one run on a quiet machine with `CPUQuota=1200%`, branch `jasad/beta-m5-second` · (b) **Separation of concern, S4** (`JASAD_ROADMAP.md` §SOC): `real_placement_resolver` first, `kernel_ops` last ·
(c) **small:** one log line when a guard refuses (three hooks) · dead links in memory · `witness_vsc_operational` red on main · W-HOST-NOTNULL H3 and `witness_idlaw`: parity's · W-RVT-SAVEDB-REOPEN S4 (Modeller desk 175bade).
**Docs held back, on purpose:** `JASADCourse.md`, `JASADDeveloperGuide.md` and `RvtWriteBack.md` are newer on master than on the live site. Any full publish takes them along: ask him first.
**The machine:** he heard the fans scream at 13:55 (several heavy jobs at once; the fan speed cannot be read here). ONE heavy job at a time for a session and its agent together, `CPUQuota=400%`. The graphics driver is right again since the restart. Disk: 95 GB free; a posted film keeps its phone version only (memory note `reference_data_disk.md`).
**Learned:** a judge that reads a shape must NAME what it cannot read (it was wrong twice in a day, and the second reader was right both times) · a repair that helps the wrong ones can lose right ones: find the condition that parts them, on all of them, before building · a control on twins is only as good as the rule that says what a twin is.

