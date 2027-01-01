# ⚠ DO NOT REMOVE — SCOPE: the JASAD roadmap as build specs, one item per section, for an agent to implement.
# JASAD = "JS in AD" (owner 2026-12-20): our JavaScript described in an Application Dictionary. Read the log after EVERY run:
# an exit code is not evidence. This file holds ONLY the roadmap items; the lane's history and resume block stay in
# `prompts/CODE_ARCHITECTURE_DESIGN.md` (▶▶ RESUME HERE FIRST, PART G). A builder working an item updates ITS section here.

Owner, 2026-12-20: *"Triage out the roadmap in complete specs in the prompts/# for agent to implement."*
Written by the seventeenth software-lane session after G13 / G14 (bim-ootb main `241a51d3c`). Every number below was measured
that day on that tree; re-measure before quoting (`CODE_ARCHITECTURE_DESIGN.md` §M).

**RESUMED BY THE OWNER, 2026-12-30** (*"resume JASAD, as much has been done by other code work, realign while work on any pending"*; paused 2026-12-24 to 2026-12-30). Of the order he was given for the return, B1b, V2 (rows 1 to 4), T0 and T1 + T2 are on main; one prompt for typing waits for his yes; lesson 11 is not made. The explanation of each, and the three hovers told apart: `prompts/CODE_ARCHITECTURE_DESIGN.md`, the block above "▶ NEXT SESSION".

## TRIAGE (work top to bottom; WORK-TO-ZERO: an item ends ✅ with its witness line, or ⛔ with one question)

| # | Item | Stage | State | Needs |
|---|---|---|---|---|
| A1 | `CF_Witness`: which witness proves which file | 2 Trust | ✅ #4201 | nothing |
| A2 | `code-facts impact`: the where-used chain | 2 Trust | ✅ #4201 | A1 |
| A3 | `impact --changed`: the witnesses a change should run (report only) | 2 Trust | ✅ #4201 | A2 |
| B1 | `code-facts dict` honours a private output path | 4 One door | ✅ #4205 | nothing |
| B2 | Modeller and ERP writers contracts in CI | 2 Trust | ✅ #4205 | tell live sessions once |
| B1b | A dictionary belongs to the checkout it was built from: a build in one tree cannot overwrite another tree's (the shared one was overwritten again on 2026-12-24, by another lane's worktree) | 4 One door | ✅ bim-ootb #4445 | nothing |
| C1 | `code-facts ratchet` + one baseline file | 2 Trust | ✅ #4207 | nothing |
| C2 | The ratchet in CI: the dictionary may not read less after a PR | 2 Trust | ✅ #4216 | C1; tell live sessions once |
| D1 | The dictionary windows: read-only (the tables staged as views, legacy `GridTab.java:155`), plain titles, tabs for steps / calls / fields | 4 One door | ✅ bim-ootb #4234 | tell live sessions once |
| D2 | `scripts/dev.js` builds the dictionary | 4 One door | ✅ #4211 | B1 |
| E1 | `code-facts new`: a row in, a stub + its declaration + its witness out | 3 Write | ✅ #4227 | A1 |
| F1 | The cheat sheet as a guide page in the repo | 5 Community | ✅ BIMCompiler #2090, live | nothing |
| F2 | Starter data: a stranger's first `q --db` works | 5 Community | ✅ #4229 | nothing |
| H1 | The course: exercises as rows, the page generated, self-checking | 5 Community | READY (its own builder) | nothing |
| H2 | Course lessons 1 "Read" and 2 "Trust a change" | 5 Community | READY | H1; letter A (merged) |
| H3 | Course lesson 3 "Change the code and put it back" | 5 Community | READY | H1; B1 for one row |
| H4 | `code-facts drill`: the tool sets a new exercise each day | 5 Community | ✅ #4236 | nothing |
| H5 | Course lesson 4 "Start something new" | 5 Community | WAITS | E1 |
| H6 | The course as a BOOK: a student exercise guide, a picture beside every step, printable PDF | 5 Community | READY (binding on H1 to H3) | H1 |
| I1 | Completions from the dictionary (tables, columns, shared fields, § tags, global members) | 3 Write | ✅ #4231 | nothing |
| I2 | Warnings as you type: what CI will say, before the push | 3 Write | ✅ #4240 | B2 (merged) |
| I3 | Insert the house pattern: a read / write of a table copied from how the app already does it | 3 Write | ✅ #4242 | nothing |
| J1 | The SUSTAIN ratchets (long files, vendored versions, co-changed pairs, files per commit, `sw.js` share) | 2 Trust | ✅ #4239 | C1 (merged) |
| J2 | The SCALE ratchets, harvested from saved logs (heap per million vertices, largest model, geometry released) | 2 Trust | ✅ #4239 (the three numbers NOT MEASURED: no log prints a vertex count) | C1 (merged) |
| J3 | The scorecard (`ratchet --scorecard`), the Fable review's deliverable | 2 Trust | ✅ #4239 | J1, J2 |
| ⛔ J4 | Three levers: one three.js, one copy of identical libraries, `sw.js` written at deploy | 2 Trust | L3 ✅ #4245/#4247 · L2b ✅ #4251/#4253 · L1 open (owner) | three questions, each measured first |
| J5 | Close `SCALE_SUSTAIN_RATCHETS.md` (the Fable review DONE) | 2 Trust | ✅ 2026-12-21 (J4 open) | J1 to J3 |
| K1 | The Main watch heals a head that a bot merge left un-run (dispatches `ci.yml` / `deploy-pages.yml`) | 2 Trust | ✅ bim-ootb #4223 | nothing |
| K2 | `code-facts check --ci`: CI's own fast checks, run locally from `ci.yml` itself | 2 Trust | ✅ bim-ootb #4223 | nothing |
| L1 | `CF_DataName` + `q @pset-flow <name>`: follow a property-set NAME (found on the .rvt stand-in bug) | 1 Read | ✅ bim-ootb #4260 | nothing |
| ⛔ G1 | The commit gate RUNS the impact's witnesses | 2 Trust | OWNER | "May the bump gate run the witnesses of files that read what a changed file writes, within the 10-minute budget?" |
| G2a | The dictionary save: ONE generic save function (`common/dict_save.js`), pilot on `saved_sections` | 3 Write | ✅ bim-ootb #4262, live (owner's "Yes" 2026-12-22; W-DICT-SAVE PASS) | nothing |
| G2b | Widen the dictionary save: every ROW save of the Viewer (open files), then the Modeller; two more verbs + a prepared form | 3 Write | B1 ✅ #4267 live · B2 ✅ #4276 (23 moved, 177 left) · B2b ✅ #4280 live (a new save's row, W-DICT-SAVE in CI, the engine in the order check) · **next B3: the builder's brief is in section G2b** · READY (owner 2026-12-22: "As SDK it's ok to be truly comprehensive right?"), one Opus builder, batches B1 to B3 · **B3 ✅ #4289** (the Modeller: 91 saves through the engine, 121 hand-written left, the ratchet GATES) · **B3b ✅ #4296 live** (the shared IFC extractor: 26 more, 117 through the engine, 95 hand-written left; the live worker opens an IFC through it) · what is left is B4, the owner's (the fenced files) | G2a (merged) |
| M | The JASAD SDK = the repository itself + the add-on file + the guides, LINKED from each release; no separate zip (owner 2026-12-22) | 5 Community | M2 ✅ #4290 (W-SDK-FRESH PASS; a fresh copy judges 45 fewer Viewer statements: no reference databases) · ⛔ M3 the release's JASAD section: the owner reads the README text first | the owner's read of the draft |
| N0 N1 N3 N4 | The debt list of an outside review, fact-checked: guide numbers from the tools · witnesses through `paths.js` (609 hard-code a home path) · no fifth duplicate global · long functions counted by one rule | 2 Trust | READY (owner 2026-12-22), after G2b B1; N1 rides M2 | nothing |
| N2 | Phantom fields down (136): the owner's own first job with the tools, one field per commit | 3 Write | READY, not for a builder first | the owner's time |
| N5 | The 506 old copies under `build/scriptor/*/_kw_old/` in BIMCompiler: DELETED | 2 Trust | ✅ 2026-12-22 (owner: "Ok proceed delete stale") | "Delete them (after a check that no script reads them)? `deploy/live/` stays." |
| O | NAMES and the comb: `code-facts broken` (what did my change break, as an editor lists compile errors) · `code-facts unread` (fields set for nobody) · a naming standard for NEW names | 1 Read / 3 Write | O1 ✅ O3 first cut ✅ (18 fields) · O2 guides ✅ · O4 the VS Code button ✅ · O5 the KEEP mark + O1b two ratchets ✅ #4282 · **next: the next cuts (O3 a to e)** · O6 ✅ + O3b ✅ #4290 (Check on a fresh checkout; the comb's reasons by the parse; the "tie by the parse" cut WITHDRAWN) · **O7 ✅ #4296** (the index ties a local name of the shared object: 648 sites, never-read 316 → 288) · O7b READY, small (F12 on `a.x`; a parameter handed the object) | nothing |
| P | The online documentation reviewed by a script and a reader: a site-wide link checker, a second pass on the four developer pages | 5 Community | ✅ BIMCompiler #2108, published · the 3 open items closed 2026-12-22: the hover index ✅ bim-ootb #4287 · the language sites' pictures ✅ (`DOCS_I18N.md` §6h) · the ZIP without a service worker handed to the release lane | their owners |
| Q | THE REVIEW of 2026-12-23: the 10 commits of other lanes since the last close, read with the lane's tools and by hand | 2 Trust | ✅ 2026-12-23 (section Q): behaviour in the frame; 7 findings, each an item of R | nothing |
| R1 | `common/` in the dictionary: the fourth app (379 statements, 66 writes on 29 tables that no check saw) | 2 Trust | ✅ built, draft PR bim-ootb #4316, CI green; merges at the close | tell live sessions once |
| R1b | Our own code under a `lib/` folder is read by the dictionary (`viewer/lib/room_walker.js`, `level_deriver.js`: 0 rows today) | 1 Read | ✅ bim-ootb #4328 → `7a17b8f19` (the room routine is read: 58 functions, 11 § tags, 7 writes) | owners named in the manifest |
| R2 | A module global's local name tied by its declaration (well over a thousand of 3,196 alias-tied rows are wrong by an independent probe; the completion offers members that do not exist) | 1 Read | ✅ bim-ootb #4328 → `7a17b8f19` (W-CODE-DICT-GLOBALS: 0 wrong of 1,617 tied through a local name) | nothing |
| R3 | `code-facts review`: the review of a branch as rows + the button *Review my branch* | 2 Trust | ✅ bim-ootb #4445 | R1 for the common rows |
| R4 | The dictionary save in the editor: offered, checked, and *Move this save into the dictionary save* | 3 Write | READY | nothing |
| R5 | `broken --tables`: the statements a table change broke, listed as compile errors | 2 Trust | ✅ built, draft PR bim-ootb #4317, CI green · R5b READY (a changed table judged against the code's own CREATE: 94 of 181 cannot be judged today) | nothing |
| R6 | The legacy citation as a link and a table (`CF_Port`, `q @ports-of <JavaClass>`) | 1 Read | ✅ bim-ootb #4445 | nothing |
| R7 | Run the witnesses of my change from the editor (fast tier only; gates nothing) | 2 Trust | ✅ bim-ootb #4325 (W-RUN-WITNESSES PASS) · R7b READY (the fast tier holds almost no Viewer witness) | nothing |
| R8 | The Quick Start as the editor's own walkthrough, generated from the page | 5 Community | ✅ bim-ootb #4325 (W-CODEFACTS-WALKTHROUGH PASS, a CI step) | nothing |
| R9 | Small repairs: R9a the field index reads git's list ✅ · R9d the stale version code in the editor ✅ (both draft PR bim-ootb #4317) · R9c the freeze names `--rev HEAD` (dictionary lane, building) · R9b the ERP reference schema (measure first) | 2 Trust | a ✅ d ✅ · c building · b READY | nothing |
| T0 | ASK FIRST: `code-facts about <word>` (one search of the dictionary, writers of the found tables included) + tip-offs at the absence, at the write, at the review, at the start | 1 Read | ✅ bim-ootb #4445; T0b ✅ too | R1b for the room routine |
| T1 | `@answers`: a Javadoc-style tag on a function that produces a FACT; the tool names the other producers from every side (lens, table hover, `context`, `q @answers`, a "likely related" hint) | 1 Read / 3 Write | ✅ bim-ootb #4445 (the tag's shape fixed 2026-12-23; the 2D lane plants the first five) | R1 for `common/questions.json` |
| T2 | What a column MEANS and when that changed, on the fact's row | 1 Read | ✅ bim-ootb #4445 | T1 |
| T3 | A witnessed building is served under its real name, so its patch reaches it (witness kit) | 2 Trust | ✅ bim-ootb #4325 (W-SERVE-BUILDING PASS; 6 witnesses still serve a patched building under an alias: their lanes) | tell the witness lane once |
| T4 | A `W-` name in a header resolves to a witness file; a test that cannot start is listed | 2 Trust | ✅ bim-ootb #4445 | nothing |
| U | THINKING AHEAD: the map of an rvt / IFC twin (READ · HELD · IFC HOME · WRITE-BACK as rows; the SQL editor's twin summary; rvt-only names in the editor) | 1 Read | U1 ✅ (`CF_Concept`, 2026-12-30) · the rest ADVICE, not READY | the rvt lane's overlay rows on main; its inventory kept as rows |
| Y | PROMISES: what another layer or an outsider relies on, as rows · the change gate blocks on a witness it could not run · one runner for every witness | 2 Trust | Y1 ✅ #4393 (CI step left) · Y2 READY · Y3 ✅ #4393 | Y1: nothing · Y2: A1, A3 · tell live sessions once |
| V0 | THE AD ANSWERS, measured first: the app's AD against the seed file · list literals by the statement's own aliases · the cost of one ask | 1 Read | ✅ measured 2026-12-23 (STATUS — V); V0c (columns named outside SQL) rides V2 | nothing |
| V1 | The AD asked live, NEVER COPIED: `code-facts ad`, `q @column`, `@columns`, `@list`, `@windows-of`, `@code-of-window`, `@window-of`, `@unported`; one reader (`stackFor`); a staged module answers with nothing rebuilt | 1 Read | ✅ bim-ootb #4327 → `6c85f7e43` (W-AD-REF PASS, 9,971 / 9,971 columns = hand SQL) | nothing |
| V2 | The AD in the editor: hover on a column (the AD's row + the code that runs on it), list values offered, F12 to a reference's table | 1 Read / 3 Write | rows 1 to 4 ✅ bim-ootb #4445 · rows 5, 6 READY | V1; R2 and R7 / R8 on main |
| V3 | Two Information rules: a list value the AD does not hold · a mandatory column an INSERT leaves out | 2 Trust | WAITS: V0b found 0 wrong of 104 in SQL text; build only if V0c's population shows one | V0c, V2 |
| V4 | Functional insight: `context` says which windows a file serves · `about` finds by a screen's word · the touch panel asks the AD (the generated copy deleted) | 1 Read | READY after V1 | T0 for the `about` rows |
| S | Six lines for the JASAD rule (how an AI-assisted session writes here) | 3 Write | ✅ in R1's PR (owner 2026-12-23: "Agree with it mostly") | nothing |
| ⛔ G3 | The add-on as a released install file | 5 Community | ✅ #4249 (WAITING for the next release to carry the file) | "Publish `code-facts-<version>.vsix` as a GitHub release of bim-ootb?" |
| ⛔ G4 | One loader for the viewer / modeller in place of the bookmarks | 4 One door | OWNER | changes shipped plugin files; "Do it now, or after the windows (D1) are in use?" |
| ⛔ G5 | Tutorial languages | 5 Community | OWNER | "Which languages after English?" |

**PR grouping (owner 2026-12-20: push once, merge only when fully tested, more done per merge):** ONE bim-ootb PR per letter
(A1+A2+A3 together; B1+B2; C1; D1+D2; E1) and ONE BIMCompiler PR per letter for this file's status + the Developer Guide lines
(F1, F2's guide page ride with their letter). No auto-merge at PR creation: read the whole branch run, every job, then merge.

## RULES FOR THE BUILDER (binding; the reasons are in `~/bim-compiler/CLAUDE.md` and the lane's resume block)
- Dev-side only. Nothing in this file may change a file a deployed page loads, except where an item says so. No TypeScript, no new npm
  dependency, lazy loading kept (§13 minimalism guard).
- ONE implementation per responsibility: a verb's logic lives in ONE lib that the terminal command AND the VS Code add-on call.
  The dictionary is asked through `st.Query` (the read-only port of iDempiere `Query`), never through a second SQL path.
- Table-first (the owner's bias): every answer is ROWS with named columns before it is anything else.
- A witness must be able to say NO-OP, VACUOUS and WRONG: `INCONCLUSIVE`, never `PASS`, when nothing was judged; every witness has
  a planted case and a red control; its independent side is hand SQL or a plain text read, written apart from the code it judges.
- Never suppress the `§` log. Never ask anyone to look at a screen.
- bim-ootb: issue first, PR `Fixes #N`; work in `/tmp/wt-*` (`git worktree list` first; never edit `~/bim-ootb`; never `--force`
  remove; never `git stash`). Before the ONE push: `node scripts/gen_manifest.js --check`, the four
  `devtools/vscode/code-facts/tests/witness_codefacts_{isolation,lens,appdef,core_pure}.js`, `node scripts/gen_app_surface.js` when
  a viewer / modeller / erp line moved, plus every witness the item names. `code-facts q` prints 50 rows unless `--limit`.
- Workers on Sonnet or Opus as launched; no paid model calls; one heavy job at a time under `nice -n 19 ionice -c3`.
- Add the guide line: each item names its sentence in the JASAD Developer Guide (`docs/JASADDeveloperGuide.md`: §2 the cockpit table, §3 Code Facts, §4 the dictionary, §5 check and write; split out of the Developer Guide §4.1 / §4.4 / §4.5 on 2026-12-22) or, for a table, a coded value, a ratchet or a limit, the JASAD Technical Guide (`docs/JASADTechnicalGuide.md`); publish docs only with
  `scripts/safe_gh_deploy.sh` (it aborts on `glassbowl_data.db`, live but untracked: copy the live file's bytes into `docs/` for
  the run, `git show origin/gh-pages:glassbowl_data.db > docs/glassbowl_data.db`, and remove it after).

---

## A1 — `CF_Witness`: which witness proves which file   (READY)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## A2 — `code-facts impact <file> <function>`: the where-used chain   (READY; needs A1)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## A3 — `impact --changed`: the witnesses a change should run, as a list   (READY; needs A2)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## B1 — `code-facts dict` honours a private output path   (READY)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## B2 — Modeller and ERP writers contracts in CI   (READY; tell the live sessions once, before the merge)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## B1b — A dictionary belongs to the checkout it was built from: no command overwrites another tree's   (READY; small; found again 2026-12-24)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## C1 — `code-facts ratchet` + ONE baseline file   (READY)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## C2 — The ratchet in CI: the dictionary may not read LESS after a PR   (READY; needs C1; tell the live sessions once)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## D1 — The dictionary windows: read-only, plain titles, tabs for steps, calls and fields   (READY)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## D2 — `scripts/dev.js` builds the dictionary   (READY; needs B1)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## E1 — `code-facts new`: a row in, a stub with its declaration and its witness out   (READY; needs A1)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## F1 — The cheat sheet as a guide page in the repo   (READY)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## F2 — Starter data: a stranger's first `q --db` works   (READY, with a size gate)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## H — THE JASAD COURSE: exercises that build coding memory   (owner 2026-12-20; a SEPARATE builder from letters A to F)

**Owner, 2026-12-20:** *"can you go to some exercises that I can follow?"* · *"Ie some developer course to exercise and build up coding
memory"* · *"Triage specs for the course fully so a sonnet agent can build it."*
**What it is.** The cheat sheet / Quick Start (F1) is a TOUR: do this, expect that. The course is PRACTICE: a QUESTION first, the
learner types the command from memory and writes an answer down, THEN opens the hidden answer. Same tool, no new verb except H4.
**The seed.** `scripts/jasad_course/seed_lesson1.txt` (in this PR's tree: the lesson set the session wrote and ran by hand on bim-ootb
`241a51d3c`; the owner has it as his local sheet). Its 12 exercises are lesson 1's starting rows; re-run every one, trust none.

**Order: H1 → H2 → H3, all in the form H6 sets (read H6 before H1) → H4. H5 waits on E1.** One BIMCompiler PR for H1 + H2 + H3; H4 is one bim-ootb PR + one BIMCompiler PR.
All RULES FOR THE BUILDER above bind. The course builder writes its status under "STATUS — H" at the end of this section, nowhere else.

### Decided (session, under the owner's standing line; do not re-open)
1. **Exercises are ROWS, the page is generated.** ONE file `scripts/jasad_course/exercises.json`; ONE generator
   `scripts/jasad_course/gen_course.js` writes `docs/JASADCourse.md`. Nobody types an answer into the page: the generator RUNS each
   exercise's command and writes what came back. (Table-first; and the film builder found hand-typed counts stale after five weeks.)
2. **Answers are hidden until opened**: `??? note "HOW"` and `??? success "CHECK"` (collapsed blocks; `pymdownx.details` is already on
   in `mkdocs.yml`). The QUESTION is never collapsed.
3. **An answer is stated so that it survives drift**: where a count moves with the code the page says "about N (measured on
   `<short commit>`)" and the check allows the row's `tolerance`; a file or function name is exact; a line number is NEVER the answer
   (the text to search for is).
4. **No machine path, no private name** (the dev tools are a community FOSS project): "your checkout", never `~/bim-ootb` or `/home/`.
   The short form `cf` is explained once at the top as `node devtools/code-facts/code-facts.js`.
5. **A change exercise always carries its UNDO**, and is done in the learner's own worktree (the page's first block tells how to make one,
   taken from Quick Start PART 0 when F1 exists, else from `docs/DeveloperGuide.md` §3).
6. **A lesson the builder could not make behave as written is DROPPED with the measured reason in STATUS**, never reworded to look right.
7. Page in the nav directly under the Developer Guide line (`mkdocs.yml` line "Developer Guide (read first …)"), title "JASAD course:
   exercises". If F1's `JASADQuickStart.md` is already in the nav, the course goes right after it. `git merge origin/master` before the
   push: another builder edits `mkdocs.yml` and this file's other sections.

### H1 — the exercise table and the generator   (READY)
**Build.** `scripts/jasad_course/exercises.json`, one row per exercise:
`{ "id": "A2", "lesson": 1, "part": "Start from a table", "question": "…", "how": "cf q @writers tasks --limit 300",
  "check": { "kind": "rows" | "count" | "last_row" | "contains" | "exit" | "none", "value": …, "tolerance": 0 },
  "then": "… what to do by hand after (optional)", "lesson_learned": "… (optional)", "undo": "… (change exercises only)",
  "needs": "dictionary" | "building:Duplex" | "worktree" | "vscode" }`
- `kind` meanings: `rows` = the number in the tool's last line `N row(s)` · `count` = the single number printed · `last_row` = the last
  data row holds these words · `contains` = the output holds this text · `exit` = the exit code · `none` = an open exercise (read and
  reason; no number), said as such on the page.
- `gen_course.js --root <bim-ootb checkout> [--write]`: expands `cf`, RUNS every row whose `needs` the machine has, fills `value` from
  the run when `--write`, writes `docs/JASADCourse.md` (the header names the commit measured and the date). Without `--write` it is the
  CHECK mode: it re-runs and prints one line per row `SAME | DRIFT (was, now) | NOT RUN (why)` and
  `§JASAD_COURSE exercises= run= same= drift= not_run= verdict=`. `vscode` rows are never run (said as "by hand" on the page).
- The dictionary it asks is a PRIVATE one (`CODE_FACTS_DICT=<tmp>`, built as the witnesses do:
  `gen.writeDb(await gen.buildAll({ root }), file)`); it never runs `code-facts dict` into the shared file.
**Witness** `scripts/tests/witness_jasad_course.js` (bim-compiler), `§JASAD_COURSE_W exercises= run= matched= not_run= page_same=
no_machine_path= hidden= planted= red= verdict=`:
C1 every runnable row re-run, its answer on the PAGE (read as plain text from `docs/JASADCourse.md`, not from the json) equals the
run within tolerance · C2 `page_same`: the committed page equals what the generator writes now from the json · C3 the page holds no
`/home/`, no `~/bim-ootb`, no private name (use the repo's existing name guard if one exists: `git grep -n "private" scripts | head`) ·
C4 `hidden`: every HOW and CHECK is inside a collapsed block, every QUESTION is not · C5 planted: a copy of the json with one wrong
`value` → that row is named DRIFT and the verdict is FAIL (**red**) · INCONCLUSIVE when no bim-ootb checkout is found or 0 rows ran.
bim-ootb is found by `--root`, else `$BIM_OOTB_ROOT`, else the sibling folder `../bim-ootb`; never a hard-coded home path.
**Done when:** the witness passes with `run ≥ 10`, and its red control fails.

### H2 — Lesson 1 "Read" and Lesson 2 "Trust a change"   (READY; lesson 2 needs letter A on bim-ootb main: it is, #4201)
**Lesson 1 (read; nothing is written).** The seed's parts, as rows: A start from a table (`@most-written`, `@writers`, `@readers`) ·
B start from a file never opened (`@functions-of`, `@touches`, `@callers` with its 0-row lesson "no row = not proven by the text",
`@outline` as an open exercise) · C the shared object and § lines (`@field-writers`, `@who-prints`) · D write the question yourself
(`new Query(…)` on the dictionary and on a building; a saved question of your own). Add, each tried first: `@shared` (where the apps
meet), `@kinds <file>`, `@calls-of`, `cf tag <§TAG>`, `cf loaded <file>`. Target 16 to 20 rows. Then **the daily drill** as its own
block (pick any file never opened: `@functions-of` → one function → `@touches` → `@outline` → `@callers`; one sentence; open and check).
**Lesson 2 (trust a change; still nothing written).** 6 to 8 rows on what letter A built: `cf impact <file> <function>` (question:
"if I change this function, name two other functions that must be re-checked"), reading `Level` / `Kind` / `Why`, a function that
writes nothing (the one-line answer), `cf q @proofs-of <file>` (which witness proves a file; `PROVES` vs `NAMES`), `@proves <witness>`.
Read `cf help impact` and the A1 / A2 / A3 STATUS lines in this file for the real columns before writing a row.
**Rule for both:** the builder picks the example functions FROM THE DICTIONARY (small, 2 to 6 touches, stable files), not from memory;
no film / camera family file (`fx_*`, `effects`, `cinema_*`, `maxq_*`).

### H3 — Lesson 3 "Change the code and put it back"   (READY; every exercise is TRIED by the builder in a scratch worktree first)
Each row: DO, EXPECT (the exact line the tool prints, copied from the builder's saved log), UNDO, and the check that the tree is clean
again (`git status --short` empty). Candidates, in this order; keep the ones that behave, drop the others under Decided 6:
1. **A § line of your own, found again:** add `console.log('§MY_FIRST_TAG ok');` inside a small viewer function → build a private
   dictionary → `cf q @who-prints §MY_FIRST_TAG` names the file and function. (Needs B1's private path for `dict`; if B1 is not on
   main yet, this row is NOT RUN with that reason and the others go ahead.)
2. **The writers contract goes red, then green:** a scratch file that writes a declared table, `git add`ed → `cf contract` prints the
   `UNDECLARED writer:` line and exits 1 → remove the file → PASS. (B2's own red control; quote the real line.)
3. **Core purity:** `Date.now()` added to a core ERP file → `cf pure` verdict FAIL naming the line → undo → PASS.
4. **A witness from the stub:** `cf` / the add-on's *New witness for this file* → the new witness says INCONCLUSIVE until one check
   is filled → the learner fills ONE check → PASS → delete the file.
5. **The pre-ship checks on a real edit:** a one-word change in a comment of a precached file → `cf check` and `cf bump` (dry run) say
   what a ship would need → `git checkout -- <file>`.
6. **Impact of your own edit:** after row 1 or 5, `cf impact --changed` lists the witnesses to run.
**Witness (added to W-JASAD-COURSE, in a TEMP worktree of the bim-ootb checkout that it creates and removes itself, never `--force`):**
C6 each kept row's DO is applied by the witness, the EXPECT text is found, the UNDO applied, and the tree hash equals the hash before
(`changed_then_clean=N/N`) · **red:** a row whose UNDO is left out is caught by the hash. Heavy: run alone, under `nice -n 19 ionice -c3`.

### H4 — `code-facts drill`: the tool sets the exercise   (READY; a bim-ootb PR; small)
**Why.** A page of fixed exercises is learned by heart in a week. The dictionary can set a new one every day, with no AI.
**Build.** `devtools/code-facts/drill.js` (ONE lib, `st.Query` only) + the verb `drill` in the "Ask the code" group:
`cf drill [--seed N] [--app viewer|modeller|erp]` picks ONE function from the dictionary (rule: 2 to 8 touch rows, at least one write,
not a film / camera family file) and prints ONLY its file and name with five questions: which tables does it write · which does it
read · which shared fields does it set · how many steps · who calls it. `cf drill --answer` (same seed, kept in
`~/.cache/bim_code_facts/drill_last.json`) prints the rows from `@touches`, `@outline` (count) and `@callers`. Same seed = same
function; no seed = the day's date as the seed, so one drill a day. Nothing is written to the tree.
**Witness** `devtools/code-facts/tests/witness_drill.js`, `§DRILL_W seeds= picked= in_rule= answer_same= same_seed_same= red= verdict=`:
for 50 seeds the picked function obeys the rule (hand SQL) · `--answer`'s rows equal `@touches` / `@callers` asked directly ·
the same seed twice gives the same function · **red:** a pick rule that ignores "at least one write" is caught · INCONCLUSIVE with an
empty dictionary. Then the four fast checks and W-CODEFACTS-CLI (the help now lists one more verb: update its expected count).
**Guide:** JASAD Developer Guide §2 table: "give me something to practise on | terminal | `code-facts drill`, then `--answer`"; the course
page's daily drill block names the verb (a one-row edit of `exercises.json`, regenerate).

### H5 — Lesson 4 "Start something new"   (WAITS on E1 `code-facts new`; not READY)
When E1 is on bim-ootb main: 4 to 6 rows (`new writer`, `new field`, `new witness`, `new question`; a dry run, then `--write`, then the
contract passing, then UNDO). Same table, same generator, same witness. Until then the page ends with one line saying it is coming.

### H6 — THE COURSE BOOK: a student exercise guide, printable   (READY; binding on H1 to H3 where it differs; owner 2026-12-20)

**Owner, 2026-12-20:** *"Designed into a well formatted course book same same as CapexUAT guide format but more IBM or highly
professional style of workshop exercise written … Each page is clear, screenshots to one side throughout. Steps one side, notes out
of the way. Outcome explained and learning path strategy for the attendee. It's luxurious with pages, no ambiguous skipping of steps."*
**The name of the form.** A *student exercise guide* (a hands-on lab workbook), as IBM and Red Hat training courses hand to an attendee:
units, each with objectives; exercises as numbered single-action steps with the expected result; checkpoints; an answer key at the
back. (SCORM is a different thing: a packaging standard for a learning-management system. Not built; a later owner question.)
**The model to copy for the mechanics:** `docs/CapexUATGuide.md` (read its `<style>` block, `.uat-cover`, `.uat-revhist`, `.uat-toc`,
`.uat-sheet`, `.uat-keep`) and `prompts/DOCS_DEPLOY_GUARD.md` §"Printable guides" (all its SPEC blocks). A docs page that carries
a print button (the call that opens the browser print dialog) gets ONE PDF made at publish by `scripts/safe_gh_deploy.sh` step 2b and checked by `scripts/guide/print_check.js`
(W-GUIDE-PRINT, P1 to P12). The course book is such a page: `docs/JASADCourse.md` → `/JASADCourse/` and `/JASADCourse.pdf`.
It is GENERATED (H1): the style block and every fixed paragraph live in `scripts/jasad_course/book_template.md` + `exercises.json`;
nobody edits `docs/JASADCourse.md` by hand.

#### The row shape (replaces H1's single `how`)
Per **unit** (`units[]`): `id`, `title`, `objectives[]` ("After this unit you can …", 3 to 5, each a thing the attendee can DO),
`minutes`, `needs[]`, `path_note` (where the unit sits on the learning path).
Per **exercise**: `id`, `unit`, `title`, `why` (one paragraph: the working situation in which you need this), `outcome` (what you
will have or know at the end, one sentence), `minutes`, `steps[]`, `checkpoint` (what must be true now), `review[]` (`q`, `a`: 1 to 3
recall questions; the answers go to Appendix A), `trouble[]` (`symptom`, `cause`, `fix`), `undo` (change exercises).
Per **step**: `do` (ONE action, in words, imperative), `type` (the exact text typed, if any), `expect` (what appears; for a count,
"about N" by Decided 3), `shot` (picture id), `mark` (the text on the picture to box, optional), `note` (optional side note),
`check` (`kind`, `value`, `tolerance`, as H1).
**No skipped step (the owner's rule), made checkable:** every exercise's FIRST step states where you are (which window, which
folder); opening a terminal, changing folder, opening a file, placing the cursor, pressing Enter after a command are each a step or a
lettered sub-step; a step holds exactly one `type` or one click. A `do` with " and then " / " then " in it is split.

#### The book, front to back
1. **Cover** (`.uat-cover`, alone on page 1): title "JASAD course: student exercise guide", document control table (document,
   purpose, audience, revision = date + letter, status, prepared by, the latest copy: page + PDF, the bim-ootb commit every answer
   was measured on), Download / Print buttons as the UAT guide has them.
2. **Revision history** (`.uat-revhist`) and **Contents** (`.uat-toc`), each as the UAT guide does it.
3. **About this course:** who it is for (a developer who knows tables and business logic and is new to this JavaScript; no AI
   needed) · what you need before you start (the Quick Start / Developer Guide §3 set-up, with the link) · total time ·
   **the learning path**: one table, a row per unit: *Unit | You start able to | You finish able to | Time | Then go to*, and one
   paragraph on the method (answer from memory first, then check; repeat the daily drill; a unit is finished when the progress
   sheet row is ticked without opening the answer key).
4. **How to read this book** (the conventions, each shown once as a real example): text you type · what you should see · the box on a
   picture · the four kinds of side note and their labels (**Note**, **Tip**, **Why**, **If it goes wrong**) · the tick box before
   each step · "about N".
5. **Progress sheet** (`.uat-sheet`, one page of its own): a row per exercise: *Unit | Exercise | Time | Done ☐ | Date | Without the
   answer key ☐*.
6. **Units** (`##`, each starts a page): a unit opener page = objectives, time, what you need, its place on the path. Then its
   **exercises** (`###`, each starts a page), each laid out as below. A unit ends with **Unit summary** (what you can now do, as the
   objectives turned into the past tense; the three mistakes people make, from the builder's own failed tries where there were any).
7. **Appendix A answer key** (per exercise, the `review` answers and every step's measured value) · **B command reference** (every
   `cf` verb and saved question the book uses, one line each, generated from `cf help` and `cf q @`) · **C troubleshooting** (all
   `trouble` rows, sorted by symptom) · **D glossary** (plain words: dictionary, saved question, witness, contract, shared object,
   § line, worktree; one sentence each, taken from the Developer Guide's own wording).

#### An exercise page (the layout the owner described)
- Head: `### Exercise 2.3 — <title>` · a one-line strip: *Time 10 min · You need: the dictionary built · Outcome: <outcome>*.
- **Why this matters** (the `why` paragraph), then **the steps as ONE table of two columns** (`class="lab-steps"`):
  **left, about 44 %: the step**: `☐ 3.` the `do` sentence; under it the typed text in a mono box; under it "You should see:" and the
  `expect`. **right, about 56 %: the picture of THAT step** (`shot`), full width of its cell, a thin border, the `mark` boxed in red,
  a one-line caption "Step 3". A step and its picture are one table ROW, so W-GUIDE-PRINT P3 keeps them on one page.
- **Notes out of the way:** a `note` is never inside the step's sentence. It is a small grey labelled box (**Note** / **Tip** / **Why** /
  **If it goes wrong**) UNDER THE PICTURE in the right column, in smaller type. A step reads correctly with every note covered.
- Foot of the exercise: **Checkpoint** (a boxed line: what must be true now) · **Review** (the `review` questions, answers in
  Appendix A; on the web page each answer is also a collapsed block) · **Put it back** (the `undo`, for change exercises).
- **Luxurious with pages:** an exercise starts a page and never shares one; at most 4 step rows to a printed page (set the picture
  height so that holds: about 55 mm); white space is left, not filled. Body 10.5 pt, steps 10 pt, notes 8.5 pt, one accent colour
  (IBM blue `#0f62fe`) for rules, step numbers and the box labels; the red `#da1e28` only for the mark on a picture. Sans-serif body,
  mono for typed text. No emoji in the book except the tick boxes.
- **On a phone** (width under 700 px) the two columns stack: step, then its picture, then its note.

#### The pictures: real, one per step, made by a script
`scripts/jasad_course/shots.js` (+ a shell wrapper modelled on `scripts/film_jasad_tutorial/shoot_vsc.sh`: read it, reuse `kit.js`):
- **Terminal steps:** the REAL command is run in the bim-ootb checkout; its real output (saved as `out/shots/<id>.txt`) is drawn as a
  terminal window by a headless page (dark ground, mono, the prompt line with the typed command, at most the 14 lines around the
  line that matters, "… N more lines" said in grey when cut). It is a faithful rendering of saved output, and the book's conventions
  page says so in one sentence. The `mark` box is placed on the row that holds the `mark` text, found by text search in the saved
  output (a `mark` not found = the shot FAILS, it is not drawn somewhere else).
- **VS Code steps:** the REAL editor on a private virtual display, a throwaway profile, the add-on loaded from the checkout, exactly as
  `shoot_vsc.sh` does (Xvfb on its OWN display number, not `:77` or `:88`; `env -u DBUS_SESSION_BUS_ADDRESS -u WAYLAND_DISPLAY`;
  `--disable-gpu`; nothing appears on anyone's screen). One run at a time under `nice -n 19 ionice -c3`; before it, check that no bake
  or other capture of yours is running. The picture is cropped to the part the step is about (the palette, the panel, the hover),
  never the whole 1920-wide window shrunk to a stamp.
- Pictures go to `docs/img/jasad_course/<id>.png`, each under 150 KB (`pngquant` / 8-bit palette if installed; else crop tighter),
  the whole folder under 6 MB (state the measured total in STATUS). They ARE committed (the UAT guide's `docs/img/uat/` is the
  precedent). A picture is re-shot only when its step's saved output changed.
- This lifts, for H6 only, the "no browser runs" line of the builder's brief: headless page rendering and the Xvfb editor are allowed
  as above. Still no GPU, no bake, never the claude-in-chrome tools.

#### Witness (W-JASAD-COURSE gains these; and W-GUIDE-PRINT must pass on the page)
`§JASAD_BOOK_W units= exercises= steps= pictured= picture_right_of_step= notes_out_of_step= one_action= first_step_places=
blank_pictures= marks_found= review_answers_in_appendix= path_rows= red= verdict=`
B1 every step has a picture file that exists, is not blank (pixel variance above a floor) and is at least 600 px wide ·
B2 on the BUILT page at 1280 px wide, for every step row the picture's left edge is right of the step text's right edge, and at 600 px
wide it is below it (measured rectangles) · B3 every `note` box sits inside the picture cell, none inside the step cell ·
B4 `one_action`: no step has two `type` texts, none has " then " in `do` · B5 every exercise's first step names a window or folder ·
B6 every `mark` text is in its shot's saved output · B7 every `review` question has its answer in Appendix A and NOT within the
exercise's printed page · B8 the learning-path table has one row per unit and every unit has 3 to 5 objectives ·
B9 the printed PDF (run `scripts/guide/print_check.js` on the built page, as step 2b does): all its P checks pass, every exercise
starts a page, no step row is split, at most 4 step rows on any page · **red controls:** a step with its picture removed (B1), a
note moved into the step cell (B3), a `do` joined with " then " (B4), an exercise that shares a page (B9): each must FAIL.
If `print_check.js` needs a small extension to read `lab-steps` rows or the "4 rows" rule, extend IT (one implementation), keep the
UAT guide passing (`§PRINT` lines of both in the log), and say so in STATUS.
**One look by the lead before the publish:** send the lead (SendMessage to "main") the paths of the built PDF and of three page
pictures (the cover, a terminal exercise, a VS Code exercise) and wait for the reply; after that, layout is chased by the witness only.
**Done when:** W-JASAD-COURSE and W-GUIDE-PRINT pass with their red controls failing, the page and the PDF are live and fetched back
(`curl -sI …/JASADCourse.pdf` 200, `pdfinfo` page count stated), and the Developer Guide §4 has its one line pointing at the book.

### Publish (once, after H1 to H3 are merged)
`scripts/safe_gh_deploy.sh` exactly as the RULES say (the `glassbowl_data.db` step; no timeout wrapper), then fetch
`https://red1oon.github.io/BIMCompiler/JASADCourse/` and grep one QUESTION sentence. Add one line to `docs/DeveloperGuide.md` §4
pointing at the course. The owner's local sheet is not the builder's to edit: report the URL so the session lead adds the pointer.

### STATUS — H (the course builder appends here)
- **H1 + H2 + H3 + H6 ✅ the course book** (BIMCompiler PR #2083, merged; bim-ootb read only, measured on `c46d63a97`). `scripts/jasad_course/exercises.json` (3 units, 19 exercises, 120 steps), `gen_course.js` (runs every typed step, fills the values, saves each step's real output, writes `docs/JASADCourse.md` from `book_template.md`), `shots.js` (terminal pictures), `vsc_shots.js` + `shoot_vsc.sh` + `vsc_suite.js` (the real VS Code on display :91), `mini_site.js` (the built page the witness and the lead's look use), `scripts/tests/witness_jasad_course.js`. Last full run:
  `§JASAD_COURSE_W exercises=19 run=31 matched=31/31 not_run=42 page_same=Y no_machine_path=Y planted=Y red=Y changed_then_clean=6/6 worktree_removed=Y verdict=PASS`
  `§JASAD_BOOK_W units=3 exercises=19 steps=120 pictured=120/120 picture_right_of_step=121/121 stacked_below_at_600=121/121 notes_out_of_step=55/55 one_action=120/120 first_step_places=19/19 blank_pictures=0 marks_found=66/66 review_answers_in_appendix=38/38 path_rows=3/3 print=PASS four_rows_rule=Y terminal_type_pt_min=7.1 empty_area_max=59% red=6/6 verdict=PASS`
  The first full run FAILED three claims that were real (a step with " then " in it, two review answers printed outside their collapsed block): fixed. The lead's look then asked for two picture fixes, both now witnessed: terminal pictures drawn at 70 columns so that the type is 7.1 pt on paper (`terminal_type_pt_min`, red: a 160-column picture), and VS Code pictures cropped to what changed (`empty_area_max`, bound 70 %, red: a blank picture with a watermark; the first VS Code picture first measured 82 % and was changed to show the Explorer beside a file). Pictures: 120 files, 0.99 MB in all (largest 56 KB), `docs/img/jasad_course/`; 112 terminal steps drawn from their saved output (`scripts/jasad_course/out/shots/`), 8 VS Code steps shot in the real editor and cropped (no red box on those: the editor gives no text position; the box is optional in H6). The PDF is 70 pages, 3.5 MB (the clean print of the built mini site); `print_check.js` passes (P1 to P13).
  **Against the spec.** (1) The row shape is H6's (units / exercises / steps); `check` may be one object or a list; a `read` step has no `type` and shows the previous output with its own `mark`. (2) The page is H6's book, not H1's collapsed blocks; the answers are in Appendix A and each review answer is a collapsed `<details>` on the web page and hidden in print. (3) Extended `scripts/guide/print_check.js` (ONE implementation): the row/lead/table selectors read `table.lab-steps` too, and a new P13 (at most 4 step rows per page); the UAT guide gives identical P lines before and after (P13: not judged). (4) The Developer Guide §4.5 has the one pointer line; `mkdocs.yml` has the nav line under the Developer Guide. (5) `needs: "hand"` is not in the spec's four values; it marks the exercises nobody can run (none now: the daily drill and "save a question of your own" became steps or were dropped, see below).
  **Dropped (Decided 6).** D4 of the seed "save one question of your own": it writes the learner's own `~/.config` file; no honest picture or check of it. The seed's `@proofs-of viewer/grid_drag.js` row changed meaning: it answers one `NAMES` row, not "0 rows", and became a teaching step (2.2). H3's six candidates all behaved; the witness applies each in a scratch worktree and finds the tree hash unchanged.
  **Published 2026-12-20** with `scripts/safe_gh_deploy.sh` (`§DEPLOY-DONE`; its first attempt ABORTED harmlessly: this roadmap page said the print call literally, so step 2b took it for a printable guide; reworded). Fetched back: `https://red1oon.github.io/BIMCompiler/JASADCourse/` 200 ("Who writes a table" found), `.../JASADCourse.pdf` 200, 70 pages, 3,473,470 bytes (= the checked PDF), `.../DeveloperGuide/` holds the pointer line, a picture URL answers 200. The UAT guide's PDF was re-made and passes (P13 not judged for it).
  **H4 `code-facts drill` stays READY**, not started (owner 2026-12-20: go easy on PRs until the session closes).
- **The course follows the films ✅ (2026-12-24, by the film builder; exercises, films table; not published):** `scripts/jasad_course/films.json` = one row per film (`address` empty until the owner gives it; episodes 1 to 8 and the
  playlist filled from the owner's playlist, each video's title read back from its public page; `shows` = the exercises it shows, `used_in` = the case study step that stands on it). The generator prints *The films of this course* near the front and
  "Watch first" on the exercises a film shows. New exercises **1.10** (ask the business dictionary) and **3.7** (what did my change break?). `gen_course.js` and the witness no longer hand `--db` to `cf q` (the verb reads `CODE_FACTS_DICT` since B1,
  and refuses a question to the Application Dictionary when `--db` is given). After an address is added: `node scripts/jasad_course/gen_course.js --render`.
  Full run on the final page (bim-ootb `5b39c805e`): `§JASAD_COURSE_W exercises=21 run=35 matched=35/35 … changed_then_clean=7/7 … verdict=PASS` · `§JASAD_BOOK_W units=3 exercises=21 steps=137 pictured=137/137 … marks_found=77/77 … print=PASS … red=6/6 verdict=PASS`.
  On this machine the pictures and the witness need `PUPPETEER_EXECUTABLE_PATH` (the bundled Chrome is not installed).
  **Found in the tool, not fixed here.** `cf check` prints `verdict=FAIL` and exits 0. `cf q` ignores `CODE_FACTS_DICT` (it reads `~/.cache` or `--db`), while `cf impact` honours it. The new witness skeleton FAILs on an empty population (the spec said INCONCLUSIVE). `cf contract` with one undeclared writer also prints `FAIL red: a planted undeclared writer ... is caught` (the red control is fooled by the real undeclared one). `cf dict --out <file>` already works on main (`gen_code_dict.js` has `--out`), so the private dictionary needs no B1 for the terminal. The terminal `cf tag` output names `bim-compiler — checkout not found` when no compiler checkout is given.

---

## I — JASAD WRITES WITH YOU: help while you type, fed only by the dictionary   (owner 2026-12-20: "Yes do that")
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings. Parts there: I1 — Completions from the dictionary · I2 — Warnings as you type: the rules CI will apply, before you push · I3 — Insert the house pattern: a read or a write of a table, copied fr · For the owner, not built here: the rule for AI sessions · STATUS — C2 and I (the builder appends here).

## J — THE FABLE REVIEW, FINISHED: the SCALE and SUSTAIN ratchets, the scorecard, three levers   (owner 2026-12-20)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings. **Left:** J4 lever L1 (one three.js) is the owner's. Parts there: J1 — the SUSTAIN ratchets · J2 — the SCALE ratchets, read from what was already run · J3 — the scorecard · J4 — the three levers (each changes what users load or how a deploy wo · J6 — THE OWNER'S "yes 1-3" (2026-12-21): L3, then L2, then G3, as buil · J5 — close the Fable review · STATUS — J (appended by whoever builds it).

## K — CI root fixes (owner 2026-12-20)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings. Parts there: K1 — the Main watch heals a head that a bot merge left un-run   ✅ · K2 — `code-facts check --ci`: CI's own fast checks, locally   ✅.

## L — DATA BY NAME: which file writes, DROPS and reads a property set (owner 2026-12-21: *"yes if it is a good catch"*)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings. Parts there: L1 — `CF_DataName` + `q @pset-flow <name>` · STATUS — L (the builder appends here).

## G2a — THE DICTIONARY SAVE: one generic save function, pilot on one table   (owner's go 2026-12-22; bim-ootb #4261)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings. Parts there: Decided (session, under the owner's standing line; do not re-open) · Witness W-DICT-SAVE (`common/tests/witness_dict_save.js`; node + sql.j · STATUS — G2a (the builder appends here).

## G2b — WIDEN THE DICTIONARY SAVE: every row save of the Viewer, then the Modeller   (owner 2026-12-22; READY, one Opus builder, batch by batch)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings. **Left:** the 15 saves that stay by hand. Parts there: Decided (session; do not re-open) · B2b — BUILD SPEC (2026-12-22, twenty-second session; small, built by t · B3 — THE BUILDER'S BRIEF (written 2026-12-22; NOT dispatched: B3 needs · B3b — BUILD SPEC (2026-12-22, twenty-fourth session; by the lead; ONE · STATUS — G2b (the builder appends here).

## M — THE JASAD SDK: one download for a developer   (owner 2026-12-22: *"Also plan for a JASAD SDK that developers can download. Update DeveloperGuide."*; a PLAN, nothing built)

**▶ REVISED BY THE OWNER, 2026-12-22 (this block wins over M1 and M3 below).** Asked "Attach `jasad-sdk-<version>.zip` to every release?" he
answered: *"Attaching zip? Won't that be heavy? Why not just link? And must all users who wishes local needs it? But as a suggestion with link is
fine, the README in release can explain the vibe coded usage and why I am concerned of AI outage as free as in freedom not dependence."* and, on
the README: *"Yes say free as in freedom begins with ability to change the code to fit what you want etc.."*
- **No separate zip.** Measured, it would have been small (about 2 MB; 5.5 MB with the course PDF), but everything in it already has a home: the
  tools are in the repository, GitHub itself attaches the source to every release, the add-on file is already an asset (G3), the guides and the
  course are on the docs site. **M1 (the pack) is WITHDRAWN.**
- **Nobody who only USES the apps needs it**, local and offline users included: the apps run from the site with nothing installed. The SDK is for
  a person who wants to read or change the code.
- **The SDK is therefore:** the repository at a release tag + ONE set-up command (`node scripts/setup.js`, Developer Guide §3) + the add-on file
  + the JASAD Developer Guide, the JASAD Technical Guide and the course, **linked from each release** under a short JASAD section.
- **M2 stays, revised:** the proof that a FRESH copy of the repository plus that one command gives working tools (below).
- **M3 revised:** the release's JASAD section = the links + the README text on WHY (built with AI help, said openly; no dependence on an AI being
  there; free as in freedom begins with the ability to change the code to fit what you want). It goes out in the owner's name: **he reads the
  final text before it is public.** The draft is in his home folder beside his course sheet (`JASAD_README_draft.md`), shown to him in the
  session of 2026-12-22; it is NOT in this file or any public page until he approves it.

**What it is, in one line.** The way in for a developer who wants to read, check and extend our apps the JASAD way.

**Who it is for (decided by the session, say so if wrong).** First: a developer who works on, or builds an add-on module for, the Viewer /
Modeller / ERP. NOT yet: someone who wants JASAD on a different JavaScript codebase (M5 says what that would take).

**What exists today, measured 2026-12-22 on bim-ootb main `008c4c315`:**
| Piece | Where | Size | State |
|---|---|---|---|
| The VS Code add-on | `devtools/vscode/code-facts/` → `code-facts-0.1.0.vsix` | 82,926 bytes | already attached to release `v1.99.4` (G3) |
| The terminal command | `devtools/code-facts/code-facts.js` | loads 34 of our files, 0.33 MB (traced over ten verbs) | in the repo only |
| Its libraries | `espree`, `acorn`, `acorn-jsx`, `eslint-visitor-keys`, `sql.js` | small, MIT / BSD | from the repo's `node_modules` |
| Starter data | `devtools/code-facts/starter/` | 244 KB | in the repo (F2) |
| The Code Dictionary, built | `code_facts.db`, three apps | 59.8 MB, 14.2 MB gzipped (steps + calls are 50 MB of it) | built per machine, about 30 s |
| The witness kit | `witness_kit/` (`contract.js`, `paths.js`, `results.js`) | small | in the repo |
| The course book | `/JASADCourse/` + PDF | 3.5 MB, 70 pages | live |
| The dictionary save | `common/dict_save.js` | G2a | being built |
The tool names the three apps in five places (`new.js:15`, `pattern.js:45`, `gen_code_dict.js:539`, `sustain.js:29`, the help text) and
finds its libraries through `witness_kit/paths.js` `nodeModule()` (the repo's, then the home checkout's).

### M1 — WITHDRAWN 2026-12-22 (the owner: no separate zip; kept as the record of what was planned) — `devtools/sdk/pack.js` + `devtools/sdk/sdk.json`: the pack, from rows
- `sdk.json` is the ONE list of what goes in (table-first): rows `{ "from": "<repo path or glob>", "to": "<path in the SDK>", "why": "…" }`.
  The command's own files are NOT listed by hand: `pack.js` takes them from a run-time trace of the verbs (the 34 files above came from
  such a trace; a static `require` scan finds only 1, the verbs load their libs late), so a new lib can never be left out.
- Output `devtools/sdk/dist/jasad-sdk-<version>.zip` (the version = the add-on's `package.json`; the source hash from
  `code-facts/lib/build_stamp.js`, the one stamp rule). Layout: `bin/code-facts.js` · `lib/` (our files, same relative paths) ·
  `vendor/` (the five libraries with their licence files) · `addon/code-facts-<version>.vsix` · `starter/` · `witness_kit/` ·
  `common/dict_save.js` · `docs/` (Quick Start, the course book PDF, this README) · `LICENSE` (MIT) · `VERSION`.
- The built dictionary is NOT inside (14 MB gzipped, stale the day after): the README's first command builds it from a clone
  (`code-facts dict --root <clone>`), and `q --db starter/…` answers before that.
- `paths.js` learns ONE more place for a library: the SDK's own `vendor/` (so the SDK needs no `npm install` and no home checkout).
- **Witness W-SDK-PACK** `§SDK_PACK_W files= bytes= traced_all_in= runs_outside_repo= no_install= no_network= no_machine_path=
  no_private_name= licences= planted= red= verdict=`: unpack into an empty folder outside any repository with an empty `HOME`; `help`,
  `q --db starter/…`, `drill --db starter/…` answer; every traced file is in the zip; no `/home/`, no user name, no private project
  name in any packed text (the lane's list); the run opens no socket (`unshare -n` where the kernel allows it, else `strace -e network`
  counted 0, else INCONCLUSIVE for that claim); each vendored library carries its licence. **Planted:** a lib added to a verb and not to
  `sdk.json` is still packed (the trace). **Red:** a pack made from the static scan fails `traced_all_in`.

### M2 — a fresh copy + one command gives working tools   (READY; revised 2026-12-22: no pack to unpack)
`scripts/tests/witness_sdk_fresh.js`, `§SDK_FRESH_W setup= help= dict= contract_same= ratchet_same= addon_packs= no_home_checkout= verdict=`: a fresh
`git clone --depth 1` of bim-ootb into a temp folder with an empty `HOME` (so nothing is borrowed from the developer's own checkout: the
`paths.js` fallback to the home checkout must NOT be what makes it work), then `node scripts/setup.js`, then `code-facts help`, `dict`, `contract`
×3, `ratchet`, `node devtools/vscode/pack.js`: each answers, and `contract` / `ratchet` print the same lines as inside the tree. Network is
allowed for the clone and the set-up only. **Red:** the same run with the set-up step left out fails `dict` by name. The text below is the
earlier form.
From the unpacked SDK, with only a fresh clone of bim-ootb beside it: `dict --root <clone>` builds the three apps' dictionary; `contract`
×3 and `ratchet` print the SAME lines as the same commands run inside the tree (`§SDK_CLONE_W same_lines= verdict=`).

### M3 — the release's JASAD section: links + the README on why   (revised 2026-12-22; needs the owner's read of the draft) — earlier form:
`pack.js --attach <tag>` uploads `jasad-sdk-<version>.zip` next to the `.vsix` (the same step in `release-please.yml` /
`auto-publish-release.yml` that G3 added); `§SDK_RELEASE_W` fetches the asset back and compares the hash.

### M4 — the guide and the course   (rides M1 to M3)
JASAD Developer Guide §8 "Download" (three commands: unpack, install the add-on, first question) and JASAD Technical Guide §11 (the pack); the course book gains a lesson 0
that starts from the download. Until M3 is live the guide says plainly what can be downloaded today (the add-on) and what is planned.

### M5 — JASAD on another JavaScript codebase   (NOT READY; only when an outside developer asks)
The five places that name our apps become rows of one config file (apps, the shared object's name, the database handles' names); the
field index and the late-binding rule assume our one shared object. Measure on one outside repository before promising it.

### For the owner — ANSWERED 2026-12-22 (the revised block at the top of this section); the question as it was asked:
"Attach `jasad-sdk-<version>.zip` to every bim-ootb release, next to the add-on file?" Advice: yes; it is the tutorial's first step as
one download, MIT, built from the tree by a witnessed pack.

### STATUS — M (the builder appends here)
- **M2 ✅ MERGED (2026-12-22, twenty-third session, by the lead; bim-ootb #4288, PR #4290 → main `4b6862718`): `scripts/tests/witness_sdk_fresh.js`, W-SDK-FRESH**
  (local only: `npm ci` needs the network; about ten minutes). A shallow clone of the repository's own objects, `HOME` an empty folder for every
  command: `§SDK_FRESH_W setup=Y help=Y dict=Y contract_same=Y ratchet_same=Y ratchets_not_compared=7 addon_packs=Y no_home_checkout=Y
  red_before_setup=Y judged=8 failed=0 verdict=PASS`. Red, in the same run: before the set-up `dict` fails and names `espree` and every folder
  it tried. **Against the spec:** the clone is made from the tree's own `.git` through the file transport (no network, no LFS download; the
  spec allowed the network), and the ratchets are compared row by row where BOTH sides measured (22 of 22 the same); 7 read the machine
  and are named with both reasons, not compared (3 need 90 days of git history, which a shallow clone has not; 4 read saved bake logs).
  **Two faults of the witness's own, found by its first run and fixed:** it counted the combined `§CODE_DICT` line as a fourth app, and
  its clone had no `origin/main` (it was taken from a feature branch), so the three cost ratchets stopped with "Not a valid object name".
  **Reported, not judged (a stranger's real difference):** `§SDK_FRESH_DICT judged_by_sqlite fresh=3808 tree=3853 unknown fresh=494
  tree=449`: 45 Viewer statements are judged here only because this machine holds reference databases (building files outside git) that a
  fresh copy does not. F2's starter data does not cover them. **Its denominator, N1 (witnesses through `paths.js`), is not started.**
- **M3 ✅ MERGED AND LIVE (2026-12-22; bim-ootb #4263, PR #4264 → main `de11d6222`).** The owner read the draft and answered: *"Approved, the README is
  excellent"*. `JASAD.md` at the top of bim-ootb is the ONE copy of that text (one word changed from the draft he read, said to him: "attached to
  this release" → "attached to each release"); `scripts/release_jasad_note.js <tag>` appends it to a release's notes once; `release-please.yml` and
  `auto-publish-release.yml` run it right after the add-on is attached; the README's Development section links to it.
  `§RELEASE_JASAD_W appended=Y idempotent=Y body_kept=Y text_same=Y workflow_step=2/2 no_machine_path=Y jasad_bytes=1669 red=2/2 verdict=PASS` (re-run on main).
  The whole branch run read: `fast-checks` 32 steps, `live-json-editor`, `e2e-tests`: 0 failed, 0 skipped. Applied by hand to the current release:
  `§RELEASE_JASAD_NOTE tag=v1.99.4 action=appended notes_bytes=351 jasad_bytes=1669 verdict=PASS`, fetched back
  `§RELEASE_LIVE section_same=Y own_notes_kept=Y`; a second run `action=already`. **Not yet seen:** the step running inside a real release cut (the
  next release is its first run: read that run's log for the `§RELEASE_JASAD_NOTE` line).
- **Left in M:** M2 (`witness_sdk_fresh.js`: a fresh copy + `node scripts/setup.js` gives working tools). READY, not started.
- **The plan is written (this section) and the guides are split (2026-12-22; BIMCompiler PR #2100, an Opus builder, checked by the lead).** Owner:
  *"There's already a tutorial exercise guide to kickstart JASAD and decide whether instead DeveloperGuide, a more dedicated JASAD Developer Guide
  as well a JASAD Technical Guide. Developer guide can just link to them."* Decided: three JASAD documents, one job each: the course (learn by
  doing, unchanged) · `docs/JASADDeveloperGuide.md` (use it day to day, 596 lines) · `docs/JASADTechnicalGuide.md` (how it works, how to extend
  it, 412 lines); `docs/DeveloperGuide.md` 1,350 → 876 lines, §4.1 is the pointer (the three old anchors kept: film scripts link to them), §4.4 and
  §4.5 gone, §4.2 / §4.3 / §5 onwards unchanged. MOVED, not copied:
  `§JASAD_GUIDES_SPLIT moved_lines=341 kept_same=949 lost=0 new_pages=2 links_checked=97 links_broken=0 anchors_checked=61 anchors_broken=0 nav=Y machine_paths=0 before=c1d49bd18 judged=957 reworded=8 doubled=0 old_anchors=3/3 red=4/4 verdict=PASS`
  (`scripts/tests/witness_jasad_guides_split.js`; the lead re-ran it). **Its limit:** it treats every cited section number as equal, so a moved
  "§4.x" pointing at the wrong section would pass; those were read, not all of them. **Left with the old section numbers (listed, not edited):**
  bim-ootb `.github/workflows/ci.yml:122` and `devtools/code-facts/README.md:156`; bim-compiler `CLAUDE.md:385` (the old anchors still resolve).
  **A builder updating "the guide" now updates the JASAD Developer Guide or the JASAD Technical Guide, not `DeveloperGuide.md` §4.**
- **2026-12-22, later: the owner revised the plan (top of this section): no zip, a link, a README on why.** M1 withdrawn; M2 READY in its revised
  form; ⛔ M3 waits for his read of the README draft. Nothing built. The JASAD Developer Guide §8 and Technical Guide §11 say the same.

---

## N — THE DEBT LIST, FACT-CHECKED: an outside review of the Developer Guide (owner 2026-12-22: *"Read DeepSeek analysis here and weigh to consolidate into prompt for new session"*)

**What the review said.** An outside model read `docs/DeveloperGuide.md` and listed five debts as "acknowledged, quantified, not systematically fixed":
witnesses that hard-code a home folder · 107 phantom `APP` fields · 329 stale copies of bim-ootb files in this repo · duplicate implementations ·
29 functions of 400+ lines. Its overall reading: the project makes a debt visible and countable first, then clears it one file at a time; the bet is
that the debts stay manageable. **That reading is fair and is the stated policy** (Developer Guide §11). It read the guide as of 2026-11; three of
its five numbers were stale because the GUIDE was stale. Each claim against the code, measured 2026-12-22 (bim-ootb main `de11d6222`, bim-compiler
master `58a530353`):

| # | The review | Measured today | Weighed |
|---|---|---|---|
| 1 | no shared path resolver for witnesses | the resolver EXISTS since 2026-11-18 (`witness_kit/paths.js`, Part E0); of 2,711 test / witness files **27 use it**, **609 hard-code a `/home/<user>/` path**, 824 build a path from the home folder + the repo's name | half out of date: the tool is there, the move is 1 % done. It is the one debt that blocks the SDK's promise (a stranger cannot run the proofs) |
| 2 | 107 phantom fields, cleanup pending | **136** (`§APP_SURFACE … phantom=136`; the index has changed since the 107 was counted); a GATED ratchet holds it (`app_surface_phantom`, baseline 137): it cannot grow unseen | true and not cleaned; the number in the guide was stale |
| 3 | 329 stale copies, hidden not removed | still tracked in this repo: `build/scriptor/` 753 files (**506 under `_kw_old/`**), `deploy/dev/` 417, `deploy/live/` 104, `deploy/sandbox/` 27; the 329 "differ" count NOT re-measured | true. `deploy/live/` is the protected production snapshot (never edited, by rule): not a cleanup target. `_kw_old/` is the real candidate, and deleting it is the owner's call |
| 4 | duplicates named, not retired | **4** globals with more than one publisher (the type generator's `multi_publisher=4`): `Bonsai` ×3, `ERP` ×4, `ERPKernel` ×2 and, not in the review, `CpmSchedule` ×2; `modeller/routewalker.js` and `viewer/routewalker.js` both exist and differ | true, and one more than it lists. Nothing stops a fifth today |
| 5 | 29 functions of 400+ lines, not split | the guide's 29 NOT re-measured by its own rule; the dictionary counts 106 functions of 400+ lines INCLUDING whole-file wrapper functions (not the same count), 31 of them in fenced files; the ratchet `sustain_longest_own_file_lines` reads **4921 → 4938, WORSE**, on main | true, and moving the wrong way by 17 lines; the longest are fenced (film / camera, 4D) |

**What the review could not see (built in 2026-12).** The ratchets (C1, C2, J1): debts 2 and 5 can no longer grow unseen through a merge of the gated
eight. The writers contract in CI. The dictionary save (G2a / G2b), which removes a whole class of hand-written code instead of tidying it.

### Decided (session): what goes into the lane, and in what order. This is NOT a debt sprint; G2b stays first.
- **N0 — the guide's debt numbers come from the tools, not from a hand (READY, small; BIMCompiler only).** The cause of the stale review. The
  Developer Guide's §8 / §9 / §11 rows that carry a count say where the count is read (`code-facts ratchet --scorecard`, J3) and carry the date;
  the three stale rows were corrected by hand on 2026-12-22 (the resolver exists; 136; `CpmSchedule`). Witness: a check that every number in those
  rows equals the scorecard's, `§GUIDE_DEBT_W rows= same= stale= verdict=`; red: one number changed by hand.
- **N1 — witnesses find their files through `witness_kit/paths.js` (READY after G2b B1; bim-ootb; rides M2).** The SDK-blocking one. A codemod
  (parse, not regex) that turns a hard-coded home path into the resolver's call, applied in batches; per batch each moved witness prints the SAME
  verdict line before and after, and the batch's files run in a temp `HOME` (the proof that the path no longer matters). Order: the 87 of the CI
  fast tier, then the witnesses with a `PROVES:` line, then the rest. A ratchet `witness_hard_coded_home` (609, down) so the count is seen
  falling. M2's fresh-copy check then reports "X of N witnesses run on a fresh copy" as its denominator.
- **N2 — phantom fields down (READY; bim-ootb; LOW risk per field; a good first job done WITHOUT an AI).** Advice to the owner: this is the debt
  best suited to his own hands with the JASAD tools (hover says PHANTOM, `q` lists the readers, the gate shows the count fall, one field per
  commit). A course exercise row for it (lesson 3's shape). Not for a builder first.
- **N3 — no fifth duplicate (READY, small; bim-ootb).** A gated ratchet `globals_multi_publisher` (4, down) read from the type generator's own
  line: the Part D item "W-OWNER-UNIQUE for globals" as a number. Retiring the four is NOT in it ("callers may rely on a copy's differences": each
  is its own owned item; `CpmSchedule` is the 4D lane's).
- **N4 — long functions: one count rule, then a ratchet (READY, small).** `CF_Function` gives lines per function; the count must leave out
  whole-file wrapper functions (say the rule in the ratchet's `what`). Splitting stays `prompts/REFACTOR_FOR_READERS.md`'s job with the
  byte-identical method; the fenced ones stay fenced. First: name what added 17 lines to the longest file (`git log` on it) and tell that lane.
- **⛔ N5 — the old copies in this repo (OWNER).** "Delete `build/scriptor/*/_kw_old/` (506 tracked files, old copies of bim-ootb files) from
  BIMCompiler? `deploy/live/` stays as it is." Advice: yes, as its own PR, after a check that no script reads from `_kw_old/`
  (`git grep _kw_old`), because a deletion in git is recoverable and the copies mislead every reader, human or model.

### STATUS — N (the builder appends here)
- **N3 NOT BUILT, the spec does not hold as written (2026-12-22, twenty-second session; read, nothing changed).** The count `multi_publisher=` is
  printed by `scripts/gen_global_types.js` only on a run that REWRITES `types/globals.gen.d.ts` (`--check` prints `stale=` and no count), and the
  generator needs TypeScript, which is neither in `package.json` nor on the CI runner (it finds VS Code's own copy on a developer machine). So a
  GATED ratchet read from that line cannot run in CI today. Two ways, to decide before building: (a) `--check` also prints the count, and the
  ratchet is REPORTED (`gate: false`), measured only where TypeScript is found (as the F-2 cost ratchets are); (b) the count comes from the
  dependency tool instead (`scripts/gen_deps_candidates.js` already prints `published_by_2plus=` per app with no TypeScript: viewer 25, modeller 6,
  erp 5 on main `b6a17c340`; a different, wider count than the type generator's 4), and can gate. Advice: (b), after B5, because B5 changes that
  number (17 more publishers are seen).
- **N5 ✅ the 506 old copies are deleted (2026-12-22; owner: *"Ok proceed delete stale"*; BIMCompiler branch `chore/remove-kw-old-copies`).** They were run
  OUTPUT, not sources: `scripts/witness_terms.js` `kwOldEnv()` builds the folder itself on every run (`git archive 38499773^ common/comm` of
  bim-ootb). Checked before the delete, by git blob hash: `§KW_OLD_REGEN committed=506 same_as_regenerated=506 differ=0 not_regenerated=0
  regenerated_files=23` (22 run folders × the same 23 files, 9.4 MB, 71,104 lines). No script reads a committed copy (`git grep _kw_old`: the
  editor settings, two prompt files, the guide, and that one function, which writes before it reads). `.gitignore` now holds
  `build/scriptor/**/_kw_old/`. `deploy/live/`, `deploy/dev/`, `deploy/sandbox/` untouched. The guide's "329 differ" is marked as not recounted.
- 2026-12-22: the table above measured; Developer Guide rows corrected by hand (N0's first half). Nothing else built.

---

## O — NAMES: a standard nomenclature, and the comb   (owner 2026-12-22)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings. **Left:** O3's next cuts, O7b. Parts there: Decided (session, under the owner's standing line; data decides: the m · What other tools paid for, taken or left (recalled from those tools' o · O1 ✅ — `code-facts broken` · `code-facts unread` · O3 — the comb, first cut ✅ (same PR) · O4 ✅ — the button (the owner's "good button to push in VSC after a lon · O2 — the guides ✅ merged and live (BIMCompiler #2104, one Opus agent; · O5 + O1b — BUILD SPEC (2026-12-22, twenty-second session; small; ONE b · O6 — BUILD SPEC (2026-12-22, twenty-third session; small, by the lead; · O3b — "named elsewhere", MEASURED: the plan to tie them by the parse i · O7 — MEASURED, then BUILD SPEC (2026-12-22, twenty-fourth session; by · STATUS — O (the builder appends here).

## P — THE ONLINE DOCUMENTATION, REVIEWED   (owner 2026-12-22: *"Let the documentation agent follow thru to full online documentation, may need review or take note if anything stale of left dangling but important"* · *"Then it should make 2nd pass to make them more readable and accurate"*)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## Q — THE REVIEW OF 2026-12-23: do the recent changes keep to the frame?   (owner 2026-12-23; twenty-fifth session; a review, nothing built)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings.

## R — THE EDITOR, NEXT: what would make writing here more intuitive without an assistant   (owner 2026-12-23; specs, nothing built)

**Checked against this file first** (the owner's order). Already built, so NOT proposed again: hover / F12 / references on the shared
object's fields and on table names · the § tag lens with the last logged value · outline, callers, impact of the function under the
cursor · the touch panel (three pictures) · completions from the dictionary (I1) · warnings on save (I2) · insert the house pattern
(I3) · `new` (E1) · the *What did my change break?* button (O4) · the drill (H4) · Run and Ship, the Bump button. Already planned:
F12 / hover on a local alias of the shared object (O7b) · the gate runs the impact's witnesses (⛔ G1, the owner's) · one loader for
the browser seat (⛔ G4). **Not in this file before today:** every item below (searched: `common/` as a limit only; no line on a
review verb, on `DictSave` in the editor, on a table-side `broken`, on legacy citations, on running witnesses from the editor, on a
walkthrough).

**The thread.** An assistant is asked four things: *what is this, how do I write it here, what did I break, is it reviewed.* Letters
A to O answer the first and the third for what the dictionary reads. R1 and R2 make what it reads TRUE and WHOLE (an editor that
offers a wrong member teaches distrust faster than an empty list does); R3 to R8 put the remaining answers under the cursor.
**Order: R1 → R2 → R3 → R4; R5 to R9 in any order.** Rules as every letter: dev-side only, ONE lib per verb that the terminal and the
add-on both call, rows first, a witness with an independent side, a planted case and a red control, INCONCLUSIVE on an empty
population, one bim-ootb PR per item, tracker issue first.

### R1 — `common/` in the dictionary: the fourth app   (READY; first; tell the live sessions once, before the merge)
**Why.** Finding F1: 379 statements, 66 writes on 29 tables, outside every check; a shared file cannot be written "through the
dictionary" at all today, so sessions restate DDL and write a second save.
**Decided (session, table-first; do not re-open).** (1) `common` is a fourth `CF_App`: every `common/**/*.js` outside `tests/` and
`lib/` gets its `CF_Module` row and its statements their `CF_TableAccess` rows, judged against the UNION of the three apps'
reference schemas plus the folder's own static DDL. (2) `CF_Module` gains `LoadedBy`: the apps whose `modules.json` lists the file
(the manifest is the one list); empty = a command-line or door file. (3) An app's reference schema takes the static DDL of the
common files its manifest lists, so a table a shared file creates is KNOWN to the app without a restated CREATE. (4) The contract:
a writer is declared ONCE, where it lives: `common/questions.json`, written by `--declare` at the first build (a declaration of what
is, reviewed as a list, not a fix), and `W-TABLE-CONTRACT --app common` is the fourth CI line. (5) `hand_written_row_saves` counts
the common files a Viewer or Modeller manifest lists (the shapes `DictSave` writes); the number RISES by what is found: moved in the
same PR where the freeze script can pair them, else `--stays "<reason>"`, the baseline moved with `--accept … --why`. (6) `advise`,
`pattern`, `complete`, `impact`, `q` work on a common file as on any other. (7) The door and comm files are READ and listed; none is
edited (their lanes).
**Build.** `scripts/gen_code_dict.js`: `APPS` gains `common` (`listFiles` already takes it; line 405's "read for what it publishes"
branch becomes the app itself for G8 and G10: one scan, not two); `defaultRefs('common')` = the union; `LoadedBy` from the three
manifests; `ddlUnits` of an app += its listed common files'. `devtools/code-facts/advise.js`, `ratchet.js` (`isHandRowSave` scope),
`scripts/tests/witness_table_contract.js` (`--app common`), `.github/workflows/ci.yml` (the fourth line, inside the same step).
Then, in the SAME PR, the two things the new sight makes possible: `common/model_views.js` `writeRows` / `writeRaw` go through
`DictSave` (the Modeller 2D lane told first; `ModelViews.writeRows` is called only by W-MODEL-VIEWS today), and the restated CREATE
in `viewer/grid_overlay.js` is removed with W-MODEL-VIEWS V5 kept green (its two texts become one). `ifc_grid_axis` follows only if
its two `stays` rows then freeze cleanly; else they keep a new reason.
**Witness** `scripts/tests/witness_code_dict_common.js`, `§CODE_DICT_COMMON files= with_sql= access_rows= writes= tables= same_as_hand=
loaded_by_same= app_schema_knows= contract= advise_answers= planted= red= verdict=`: C1 the rows of five named files equal a hand list
written apart (file, line, table, mode read from the text: `model_views.js` 7 rows, `room_outline.js`, `storey_raster_build.js`,
`ifc_grid_read.js`, `comm/comm_store.js` first ten) · C2 `LoadedBy` equals a plain read of the three `modules.json` · C3 a Viewer
statement on `model_views` is `EXACT` with the CREATE in `grid_overlay.js` REMOVED in a scratch copy (**red:** on today's generator it
is `UNKNOWN no_table`) · C4 a planted `common/zz_writer.js` (`git add`ed) is `UNDECLARED` for `--app common` · C5 `advise
common/model_views.js` no longer says "not a file of" · INCONCLUSIVE when the folder has no SQL. Before / after: the three apps'
`§CODE_DICT` lines keep `diff=0` and their `exact` may only rise.
**Expect, and say in the PR:** `code_dict_handles` rises (new handle names live in common: `O.db.run`, `pk.run`, `b.run`, `s.run`):
`--accept` with the list as its why; `dynamic` rises by common's 58: the gate compares like with like, so the baseline is re-taken
once for the fourth app with its why. **Guide:** Technical Guide, the apps table and "What the dictionary does not read" (the limit
is withdrawn); Developer Guide §4 one line.

### R1b — Our own code in a `lib/` folder is read   (READY; small; rides R1's change to the file list; found 2026-12-23, letter T0 cause 2)
**Why.** `gen_code_dict.js` `listFiles` drops every path under `lib/` as vendored. `viewer/lib/room_walker.js` (the room
routine, loaded at start-up) and `viewer/lib/level_deriver.js` are ours: `CF_Module` holds 0 files under any `lib/`, so their
tables, § tags and functions are in no row, no contract line, no `about`, no hover.
**Decided.** No guess and no list kept in the tool: a `lib/` file is OURS when its app's `modules.json` entry names an `owner`
(the field exists; `level_deriver.js` and `mp4_mux.js` have one today, `room_walker.js` has `""`). The builder lists the `lib/`
files that look ours (no upstream licence or version in the header, not byte-identical to another copy) with the evidence for
each; the lead names their owners in the manifest in the same PR (the room walker's lane is told). Moving such files out of
`lib/` is their lanes' call, not this item's.
**Witness:** in W-CODE-DICT-COMMON: `viewer/lib/room_walker.js` has module, function and tag rows (`§STOREY_DATUM_FLOOR` among
them) and its writes are judged; a vendored file (`three`, `sql-wasm`) has none · **red:** today's file list gives 0 rows.
**Expect:** the contract may show writers nobody declared: `--declare`, reviewed as a list.

### R2 — A module global's local name, tied by its declaration   (READY; after R1: one scan to change, not two)
**Why.** Finding F2: well over a thousand of 3,196 alias-tied rows are wrong by an independent count (the probe says 1,401, with its
doubt stated in F2); the completion offers members that do not exist. G13 did this for the shared object; module globals were left on the name match.
**Decided.** A local name stands for a global ONLY when the declarator that binds it for that use holds the global itself: `NAME`,
`<root>.NAME`, `require('<path>')` whose file publishes it, or a `&&` / `||` / `?:` of those with null-ish or `typeof` guards, and
nothing else. Bound per scope by the parse (the G13 machinery: `eslint-scope`, with its known pooling for a script's top-level
`var`), never by a slice of source text. A call's RESULT, a member of the global (`window.Bonsai.oplog`), a parameter, a `new`
are NOT the global: no row. A file PUBLISHES a name only when it assigns its OWN object: `<root>.NAME = require('<other file>')`
installs another file's global and publishes nothing (the `walk_node.js` case). A use that was tied before and is not now is not
lost silently: it is counted (`untied_now=`) and the ten largest groups printed, as G13 printed its wrong-function sites.
**Build.** `scripts/gen_code_dict.js` `scanFile` (the `aliases` map becomes per binding; the `rootPubs` rule), the copy of the
binding gate in the add-on if it reads one (`lib/app_surface_index.js` holds G13's; check which the completion reads).
**Witness** `scripts/tests/witness_code_dict_globals.js`, `§CODE_DICT_GLOBALS rows= via_local= right= wrong= not_judged= untied_now=
publishers_that_install=0 complete_same= planted= red= verdict=`: the independent side is THIS review's probe, moved into the witness
as written (`scripts/code_arch/global_alias_probe.js`: the declarator's AST shape per function; it shares no code with the generator): `wrong=0` · planted file: a result,
a member, a parameter, a `new`, an installer, and one true alias of each allowed form → rows for the true ones only · `complete`
after `DictSave.` offers exactly the engine's verbs in use (hand list from `common/dict_save.js`'s export) · **red:** today's
generator fails `wrong=0` by more than a thousand rows and offers `loadStack`. The probe's own false alarm (the guarded `||
require(…)` form beside a second declarator) is fixed in the witness FIRST, with a planted case of it. `not_judged` (bound in an enclosing function) must fall to 0 or be listed.
**Expect:** `CF_GlobalUse` shrinks by about a third; `code_dict_ambiguous_calls` can only fall. **Guide:** Technical Guide "How a
name is tied" gains the module-global rule beside R14.

### R3 — `code-facts review`: the review of a branch as rows, and a button   (READY; needs R1 for the common rows)
**Why.** Finding F3. A reviewer (and the author before the push) asks the same questions every time; today that is four verbs, a
loop and judgement about which ratchet moved why. An assistant would be asked "review my branch": this is that answer from facts.
**Build.** `devtools/code-facts/review.js` `review({ root, base })` → rows `Kind | File | Line | What | Verdict | Do`, from TWO
dictionaries (the base's, built once per commit and cached where `broken` already keeps its base index; the tree's), no new
measurement of its own:
| Kind | Row when | Verdict |
|---|---|---|
| `table` | a table is created, or first written / first read by this change | INFO; DECLARE when the contract lacks the line |
| `writer` | a file writes a table it did not write at the base | OK (declared) / DECLARE |
| `save` | a row save added: through `DictSave` (OK, with its freeze row) or hand-written (MOVE, or its `stays` reason) | OK / MOVE / STAYS |
| `sql` | a statement that is `DYNAMIC`, `UNKNOWN` or `PARTIAL` and was not at the base | LOOK, with SQLite's own message |
| `field` | a shared-object field first set / first read; a read with no writer (`broken`'s rows) | OK / BROKEN / UNREAD |
| `global` | a new published global; a function now defined twice | INFO / TWICE |
| `tag` | a § tag added or no longer printed (who read it: the witnesses that name it) | INFO / LOOK |
| `witness` | a witness added or changed: has it a `PROVES:` line, is it in the fast tier, does it hard-code a home path | OK / LOOK |
| `ratchet` | each gated or reported ratchet whose value differs from the base | BETTER / WORSE with `--where` rows |
| `unseen` | a changed file the dictionary cannot read (not an app's file, a parse error) | LOOK: said, never silent |
The verb `code-facts review [--base origin/main] [--md]` (`--md` = the same rows as a table for a pull request's text); the add-on
command *Code Facts: Review my branch* → the rows in the Problems list (MOVE / DECLARE / BROKEN as warnings, the rest as
information), each with its file and line. It runs nothing but the two dictionary builds; it never edits.
**Witness** `devtools/code-facts/tests/witness_review.js`, `§REVIEW_W kinds= rows= same_as_parts= planted= caught= md_same= addon_same=
quiet_on_main= red= verdict=`: on a temp git repo with one planted change per kind → one row each at the right line · the `field` rows
equal `broken`'s, the `writer` rows equal the contract's undeclared list, the `ratchet` rows equal `ratchet --gate`'s (the parts are
IMPORTED, the witness proves the sum equals them) · on main against itself: 0 rows · the range of THIS review
(`79351262c..335ae5921`) gives at least the rows of letter Q's table (a recorded population: 2 `save` OK in `grid_overlay.js`, 3
`writer` rows, 13 `sql` LOOK in `erp/ad_mfg_routing_overlay.js`, 2 `unseen` before R1) · **red:** a version that diffs file lists only reports nothing for a
changed statement inside an unchanged function name.
**Guide:** JASAD Developer Guide §5 "Before you ask for a review"; bim-ootb `.github/PULL_REQUEST_TEMPLATE.md` gains one line: paste `review --md`.

### R4 — The dictionary save in the editor: offered, checked, moved   (READY)
**Why.** Finding F4. `DictSave` is the house way to save a row and the only shape the editor says nothing about: I1 completes
inside SQL strings, I2 judges SQL literals, the freeze ritual lives in a README.
**Build (three parts, one PR; each part is rows from ONE lib `devtools/code-facts/save_assist.js`).**
- **Offered.** In `DictSave.<verb>(db, '|'` the table names (as I1's `FROM` place: this app's, most written first); in the object
  literal of the values and of the where, the table's columns not yet named, with type and NOT NULL from the reference schema
  (`CF_Table.Columns` holds names only today: the lib asks SQLite `PRAGMA table_info` on the reference, as G0 does).
- **Checked (rule `save-shape` of `advise`, on save).** Warning where CI's W-DICT-SAVE would fail: a `DictSave` call with no row in
  `common/tests/dict_save_sites.json` (quick fix: run `dict_save_freeze.js --new <file>:<line>`, or freeze-first when it is a move);
  Information: a column the table does not have, a NOT NULL column without a default that an `insert` leaves out. Hint on a
  hand-written row save (the ratchet's own `isHandRowSave`): "a row save: *Move it into the dictionary save*".
- **Moved (code action *Code Facts: Move this save into the dictionary save*).** On a hand-written row save: (1) the freeze, dry;
  refused → the reason shown, nothing changes; (2) the freeze written; (3) the statement replaced by the `DictSave` call built from
  the frozen row itself (`verb`, the column list of the SQL paired with the `args` source texts: the same pairing W-DICT-SAVE
  proves); (4) W-DICT-SAVE run for that one site, its line shown. One undo step restores the line; the freeze row is dropped by
  `--drop` if the person undoes. It writes one line of one file and one row of the sites file, after showing both.
**Witness** `devtools/code-facts/tests/witness_save_assist.js`, `§SAVE_ASSIST_W places= offered_same= rules= caught= moves= proved= refused_said=
undo_clean= addon_same= planted= red= verdict=`: offered columns at 20 real `DictSave` places equal `PRAGMA table_info` minus the keys
written · each rule caught on a planted file, 0 warnings on main (`false_alarms=0` over every file) · the move applied in a scratch
copy to every hand-written save the freeze accepts dry (a measured population; `viewer/schedule_author_ui.js:211` is one) → each
`moved_proved`, text same · a refused site (`viewer/scene.js:801`: values not an array literal) changes nothing and says why ·
**red:** a move that builds the call from the SQL alone (not the frozen args) mispairs a statement whose values are reordered.
**Not built here:** moving a fenced file's save for real (B4, the owner's); the action refuses a fenced file with the fence's own why.
**Guide:** JASAD Developer Guide §5.2; the JASAD rule's `DictSave` bullet shrinks to "press the action; it freezes, moves and proves".

### R5 — `code-facts broken --tables`: what did my table change break   (READY)
**Why.** `broken` lists reads of a FIELD nothing sets, "as an editor lists compile errors". The other half of what a type system
would catch here is a table or column changed under its readers. The dictionary already lets SQLite prepare every statement.
**Build.** `devtools/code-facts/broken.js` gains the table side: every statement that was `EXACT` or `PARTIAL` at the base and is
`UNKNOWN` now (no such table, no such column, column count), as `file:line · the statement · SQLite's message · the DDL line that
changed`; and each `DictSave` call whose column is gone. Same exit rule (1 when app code is in the list), same button (O4's command
shows both lists). A statement that was already UNKNOWN is not listed (it is not this change's).
**Witness** in W-BROKEN: a temp repo where a CREATE loses a column three statements name → the three, at their lines; a renamed
table → its readers; a statement fixed in the same change → not listed · **red:** the field-only `broken` reports CLEAN.
**Guide:** JASAD Developer Guide §4 beside `broken`. A course exercise: lesson 3, "rename a column and read the list".

### R6 — The legacy citation as a link and a table: `CF_Port`   (READY)
**Why.** THE FRAME is recognition: an iDempiere person knows `MInvoice.completeIt`, not our file names. The ERP code already
cites its Java source at each port (about 1,100 comment lines in 250 files naming 499 Java files, by a text count: re-measure by
the parser's comment list). Nothing reads those lines: a person cannot ask "where is `Doc_Order.updateProductPO` here?" nor click
a citation.
**Decided.** A citation is a comment the dictionary reads, as `PROVES:` and `// KEEP:` are: `<Class>.java:<line>[-<line>]` (the
path optional) inside a comment, tied to the function it sits in or directly above. `CF_Port`: `File | Line | FunctionName | JavaClass
| JavaLine | JavaEndLine`. Saved questions `q @ports-of <JavaClass>[.<method>]` (the method through the legacy source when
`bimDevtools.legacyRoot` points at a checkout: the line range → the Java method that holds it; without the checkout the class only,
and it says so) and `q @port <file> <function>`. In the editor: the citation is a link (a `DocumentLinkProvider`; with no legacy
checkout the link is absent and the hover says which setting to fill); *Code Facts: Find the port of a Java class…*.
**Witness** `§CODE_DICT_PORTS citations= tied= classes= no_function= links_same= bad_line= planted= red= verdict=`: the rows of 30 citations
equal a hand list · with a legacy checkout, `bad_line` = citations whose line is beyond the Java file's end (a stale citation is a
finding, listed, not failed) · planted: a citation in a string is not one · **red:** a regex over the whole text takes it.
**Guide:** Developer Guide, the KEYWORDS frame: "ask for the Java name".

### R7 — Run the witnesses of my change, from the editor   (READY; it gates nothing: ⛔ G1 stays the owner's)
**Why (measured 2026-12-23, FILM 11's rehearsal).** Two lines changed in one file (`viewer/schedule_author_ui.js`), and `impact
--changed` answers `§IMPACT_CHANGED functions=2 witnesses=96 proves=0 names=96 never_run=90 verdict=LISTED`: ninety-six tests name the
file, none states what it proves, ninety have no recorded run. A list that long is not an instruction. So the rows are RANKED and the
list cut: a `PROVES` row first, then a NAMES row whose last verdict is a recorded PASS, then the fast tier; the rest counted in one
line ("and N more that only name the file"), `--all` prints them.
**Build.** *Code Facts: Run the witnesses of my change*: the rows of `impact --changed`, those that are in
`tests/ci_fast_tier.json` (node only, under its `limit_s` of 10) run one at a time in the terminal under `nice`, each verdict line
(PASS / FAIL / INCONCLUSIVE, read from the § log, never from the exit code alone) written to the Problems list at the witness's
`PROVES` target and to `~/.cache/bim_witness/`; every other row is LISTED with why it was not run (a browser, the pilot, over the
limit). The lens above a function gains "proved by N · last PASS <date>" from `CF_WitnessProof` and that cache.
**Witness:** a temp repo with one passing, one failing, one empty-population witness → three verdicts at the right targets; a
witness outside the fast tier is listed, not run · **red:** a runner that trusts exit codes calls the empty one PASS.

### R8 — The Quick Start as the editor's own walkthrough   (READY; small)
**Build.** `contributes.walkthroughs` in the add-on's `package.json`, GENERATED from `docs/JASADQuickStart.md`'s step tables by a
script (one source: the page), each step completing on the command it names (`onCommand:codeFacts.dictBuild` …). VS Code shows it on
first install: the first hour needs no browser tab. **Witness:** W-QUICKSTART-DOC gains `walkthrough_steps= same_as_page=`; a step
naming a command the add-on does not register FAILS.

### R9 — Two small repairs   (READY; small; one PR)
- **R9a. The field index reads git's list** (tracked + untracked-not-ignored), as the dictionary does: `scripts/gen_app_surface.js`
  walks with `readdirSync` and read an ignored Playwright report (F6). Witness: W-BROKEN on this tree says CLEAN; a planted ignored
  file with `APP.zzz` adds no field · **red:** today's walker adds it.
- **R9b. The ERP's reference schema: measure first.** 295 statements read "no such table" (F5). Count how many prepare against the
  BOOTED database (seed + `erp/patches/*.sql` + the overlays' `ensure`, built headless in node as the parity witnesses boot it). If
  most do: the reference becomes that file, cached per patch hash; `unknown` then joins the gated ratchets (it could not while its
  count depended on the machine). If they do not: say what they are and leave it.

- **R9c. The freeze says the way through** (found by FILM 11's take, 2026-12-23): after ONE save of a file is moved, `node
  scripts/dict_save_freeze.js <file>:<other line>` refuses with "the file has uncommitted edits"; the way through is `--rev HEAD`,
  which the message does not name. The message names it; R4's move action passes it itself. Witness: in W-DICT-SAVE, a planted
  file with one moved save and one to freeze: the refusal's text holds `--rev HEAD`, and with it the freeze is written.
- **R9d. The stale version code in the editor: measure.** In the same take the Problems list showed NO cache-bump warning after
  the file was saved, though `gen_manifest.js --check` named its stale `?v=` code on two lines. The add-on's rule (`lib/ship.js`
  `needsBump`) predates content-hash codes (B4-HASH); read which of the two is right today, then make the editor say what the
  check says. Witness: W-CODEFACTS for the bump diagnostic on a changed boot file: one warning, the check's own line.
- **Noted, no item yet:** `advise`'s "nearest names" for `tasks` come from a reference database whose `tasks` has 7 columns and
  none of the `schedule_*` ones, while W-DICT-SAVE proves the same table from the code's own CREATE and ALTERs: two schema
  sources for one table (R9b's measurement covers the Viewer side too).

### STATUS — R (the builder appends here)
- **2026-12-30: R3, R5b, R6 ✅ merged (bim-ootb #4445 → main `a8f2dd5ef`); built 2026-12-25 (twenty-seventh and twenty-eighth sessions), verified on the merged tree by the twenty-ninth.**
  **R3 `code-facts review`** (the review of a branch as rows Kind / File / Line / What / Verdict / Do, `--md` for the pull request; the add-on's *Review my branch*): `§REVIEW_W kinds=10/10 rows=15 same_as_parts=3/3 planted=24 caught=24/24 md_same=Y addon_same=Y quiet_on_main=Y says_not_judged=Y range=sql:3/3,worse:4/4,broken:0,saves:0,gate_numbers:9_same red=2/2 verdict=PASS`. The JASAD rule's line 5 now names it ("paste `code-facts review --md` and the `§IMPACT_GATE` line").
  **R5b** (a changed table is judged against the code's own CREATE, also when a reference database holds a table of that name): `§BROKEN_W cases=6 same_lines=6/6 verdicts=6/6 unread_planted=Y alias_reader_red=Y real_field=BARE_METAL_PBR real_sites=3/3 comb_classes=11/11 comb_cut_clean=Y wrong_cut_caught=Y keep_classes=5/5 keep_mark=Y keep_red=Y defined_twice_planted=Y cli_path_narrows=Y addon_problems=2/2 addon_cleared=Y addon_unread_hints=1 ignored_file=not_read ignored_file_red=Y table_cases=9/9 table_red_fields_only=CLEAN held_cases=15/15 held_red_old_rule=INCONCLUSIVE:sites=0 addon_tables=4/4 cli_tables=Y blind_compare_sees=0:Y verdict=PASS`.
  **R6 `CF_Port`** (`q @ports-of`, `@port`, `@ported-twice`; a citation in a comment is a link when `bimDevtools.legacyRoot` is set): `§CODE_DICT_PORTS citations=717 tied=493 classes=266 no_function=224 hand=36/36 links_same=Y bad_line=71 planted=Y red=FAILS verdict=PASS`.
  Left of R: R4 (the dictionary save in the editor), R7b.
- 2026-12-23: specced by the review's session.
- **R1 ✅ built, checked by the lead, HELD AS A DRAFT for the close** (bim-ootb issue #4308, draft PR #4316, head `9ab0b033b`; one
  Sonnet builder; CI green on `fast-checks`, `live-json-editor`, `e2e-tests`). `common/` is the fourth app:
  `§CODE_DICT_COMMON files=88 with_sql=22 access_rows=430 writes=66 tables=29 same_as_hand=5/5 loaded_by_same=88/88 app_schema_knows=Y
  contract=PASS advise_answers=Y planted=3/3 red=4/4 verdict=PASS`; on the old generator `files=0 … verdict=FAIL`.
  - The contract has four lines: `§TABLE_CONTRACT app=common written_tables=29 writers=30 declared=30/30 … verdict=PASS`
    (`common/questions.json`, written by `--declare`); the three apps' lines unchanged (108/108 · 67/67 · 203/203).
  - A listed shared file's CREATE is known to the app: Modeller `exact` 492 → 496, `unknown` 37 → 33; Viewer and ERP identical,
    `diff=0` everywhere. Total `files=963 → 1051`, `exact=3762 → 4062`.
  - Baselines moved with their why: `code_dict_dynamic` 360 → 418 (common's 58 run-time table names) · `code_dict_handles` 245 →
    257 (12 handle names only in common) · `hand_written_row_saves` 95 → 99 (`common/model_views.js` 3, `common/room_outline.js`
    1; four `--stays "its lane has not said yes"` rows). `§RATCHET_GATE ratchets=9 … same=9 … verdict=PASS`.
  - **W-DICT-SAVE takes the same rule** (the 2D lane's blind spot C): `gen_code_dict.js` exports `manifests(root).lists(app,
    file)`; the witness's `schemaOf` asks it. **The pilot left `saved_sections`** for `issue_snags` / `viewer/helpers.js`:
    `§DICT_SAVE_W sites=117 … moved_proved=117/117 … stays=19 … planted=20/20 red=13/13 verdict=PASS`. Proved on a scratch copy:
    deleting the SIX `saved_sections` saves of `grid_overlay.js` then `dict_save_freeze.js --drop viewer/grid_overlay.js` →
    `dropped=6 … sites=111 … verdict=PASS`.
  - **Against the spec:** by the lead's ruling `common/model_views.js`, `viewer/grid_overlay.js`, `viewer/import_db_builder.js`,
    `common/door/`, `common/comm/` are NOT edited (the second save and the restated CREATE stay for their lanes) ·
    `common/pdfwriter/` is a bundled library: read for what it publishes, no rows (88 files, not 89) · "listed" = a module key
    or a file named in a `deps` / `uses` list · a common CREATE is applied after the app's own (the app's wins) · W-COMPLETE's
    sampler now takes only places whose SQL starts with an upper-case keyword (I1's own rule; it had picked a lower-case string
    in `common/door/legacy_cli.js`) · `LoadedBy` is not yet a column of the ERP window bundle.
  - **What the fourth app shows (for its lanes; not judged):** tables written from BOTH `common/` and an app: `model_views` ·
    `ad_window` / `ad_tab` / `ad_field` / `ad_table` / `ad_column` / `ad_menu` (`common/door/erp_cli.js` beside
    `erp/ninja_stage.js`) · `kernel_ops` (two door files beside 19 app files; `object_cli.js:220` a hand-written INSERT) ·
    `spatial_structure`, `rel_contained_in_space`, `storey_walkable_raster`, `ifc_grid_axis`. Of the two `stays` rows on
    `ifc_grid_axis`: `ifc_extract_core.js:1220` now freezes clean (its reason is out of date); `extract_ifc2db.js:80` is still
    refused ("the statement ins is set 2x").
  - **Red on untouched main, not R1's:** W-CODEFACTS-CLI `check` verb (`same=9/10`: the server and the command differ by one
    character) · W-RATCHET's three reported numbers (letter Q, F7).
- **R9a + R9d + R5 ✅ built, checked by the lead, HELD AS A DRAFT** (bim-ootb issue #4313, draft PR #4317, head `4818aa5fc`;
  one Opus builder; CI three jobs green; 17 files, +394 / −76, dev-side only).
  - *R9a:* the field index reads git's list (`scripts/lib/tracked_files.js` `workingFiles()`: tracked files on disk + new files
    git does not ignore; rule R15; falsifier `APPSURF_WALK=1`). The shared checkout: `§APP_SURFACE … fields=2106 … phantom=134` →
    `fields=2105 … phantom=133` (the field that left is `APP.type`, from the ignored report); `§BROKEN … fields=2105->2105 …
    verdict=CLEAN`; on a clean checkout the index is byte-identical before and after.
  - *R9d, the cause:* `needsBump` asked only whether an app's `CACHE_VERSION` stayed at the base's value, and since J6-L3 made
    every `sw.js` generated it skipped every app (`if (cur && cur.generated) continue`): it could never warn, and the add-on's
    own Check printed `verdict=PASS … nothing to raise` on a stale `?v=` code. Both now ask the manifest check's own rule
    (`scripts/lib/manifest_source.js` `staleCodes()`, used by `gen_manifest.js --check` too): `§CODEFACTS_BUMP_CODE checks=6
    failed=0 check_lines=2 warnings=1 same_text=Y unedited_quiet=Y check_step=Y quick_fix=Y verdict=PASS`; on main's add-on
    `warnings=0 … verdict=FAIL`.
  - *R5:* `code-facts broken --tables` (lib `devtools/code-facts/broken_tables.js`; the base dictionary built once per commit) and
    the same button: `§BROKEN_W … table_cases=9/9 table_red_fields_only=CLEAN addon_tables=4/4 cli_tables=Y … verdict=PASS`. The
    real tree unchanged: `§BROKEN_TABLES … prepared_at_base=3859 refused_now=0 … verdict=CLEAN`; one column renamed in a scratch
    copy (`element_psets.value`): `refused_now=17 (app=17 …) ddl_changed=1 … verdict=BROKEN`, 17 statements in 9 files (not checked
    against an independent count on the real tree; the planted cases are).
  - **Against the spec:** `--tables` ADDS the table side to the field side (one command, one exit code) · a statement edited in
    the same change and still refused IS listed · every SQLite reason counts (a run-time part turns a lost column into "syntax
    error") · a new verdict INCONCLUSIVE with `not judged` rows · the add-on's Check step was repaired with R9d · the dictionary's
    `listFiles` could not be reused for R9a (tracked only, no `.html`): the rule sits in the repo's one file-list module · the
    real-editor run was not made (its expectation was updated).
  - **R5b, NEW, for the dictionary lane (measured by the builder):** 94 of the 181 tables app code creates are ALSO held by a
    reference database on this machine; SQLite then answers from that copy, so a changed CREATE of those cannot be judged
    (`not judged`, INCONCLUSIVE). The cure: a changed table is judged against the code's own CREATE only. READY after R2.
  - **Findings, not that builder's:** the dictionary reads tracked files only and may stop on a tracked file deleted from disk
    (not run) · W-CODEFACTS-ACTIVATE shows 2 false failures on an uncommitted tree · a `PROVES:` line holding a comma splits
    its file list and nothing says so until W-PROOF-MAP goes red (folded into the tools lane's second set).
  - **Second set started on the same branch and PR:** R8, R7, T3 (T3's own witness may load ONE headless page, software
    rendering, alone).
- **R8 + R7 + T3 BUILT, NOT YET A PULL REQUEST (the session closed on the owner's word; 2026-12-23).** bim-ootb branch
  `feat/jasad-tools-2`, ONE commit `900c51426` on top of `4818aa5fc`, pushed as a backup (`[skip ci]`), issue #4319, worktree
  `/tmp/wt-ootb-jasad-tools1`. **Its commit body is the hand-over** (`git log -1 origin/feat/jasad-tools-2`): state per item,
  design, the next commands in order. Lines read by the builder: R7 `§RUN_WITNESSES_W cases=6/6 … ranked_and_cut=Y … addon=6/6
  lens=Y red_exit_code_says_pass=empty,mute verdict=PASS` (verb `code-facts impact --changed --run`, lib
  `devtools/code-facts/run_witnesses.js`) · T3 `§SERVE_BUILDING_W checks=9 failed=0 kit=PASS count=PASS page=PASS verdict=PASS`
  with the page's own `§PATCH_APPLY Duplex_extracted.db applied …` under its real name and `§PATCH_NONE __w.db (404)` under the
  alias (`witness_kit/serve.js`) · R8 `§CODEFACTS_WALKTHROUGH steps=9 registered=9/9 red=2/2 … verdict=PASS` (generator
  `devtools/vscode/gen_walkthrough.js`; 9 of the page's 45 rows happen inside the editor; read on the terminal, no log kept).
  **Not run:** W-CODEFACTS-CLI, `ratchet --gate`, `check --ci`, `tests/witness_app_surface.js`; nothing seen in a real editor.
  **To continue:** `git rebase --onto origin/main 4818aa5fc feat/jasad-tools-2`; one conflict expected with R1 in
  `devtools/code-facts/code-facts.js` (two neighbouring help rows: keep R1's `dict` row and this branch's `impact` row).
  - **T3's count, for the lanes** (`§SERVE_ALIAS witnesses=27 alias=13 of_a_patched_building=6 moved=0 left=6`): each of these
    serves a PATCHED building under an alias, so it judges a page no user gets: `viewer/tests/witness_elevation_edges.js`,
    `witness_plan_gf_preset.js`, `witness_model_views.js` (Duplex as `__w.db`) · `witness_bbox_ghost_per_bld.js` (Clinic) ·
    `witness_merge_all_buildings.js` · `common/help/tests/witness_hq_guid.js`. A reported ratchet,
    `witnesses_serving_an_alias_of_a_patched_building` = 6.
  - **R7b, NEW (measured by the builder):** on a real change `§WITNESS_RUN witnesses=305 ran=0 … listed_not_run=2
    more_that_only_name_the_file=303 verdict=INCONCLUSIVE`: the fast tier holds 45 witnesses, mostly DXF ones, so an ordinary
    Viewer change runs NOTHING. The rule stays; the lanes' quick node witnesses enter the tier with `scripts/gen_ci_tier.js`.
- **R1b + R2 + R9c BUILT IN PART, NOT YET A PULL REQUEST (same close).** bim-ootb branch `feat/jasad-dict-2`, head `70d68ecc5`,
  pushed as a backup, issue #4318, worktree `/tmp/wt-ootb-jasad-r1`. **Its head commit's body is the hand-over.** Commits on
  top of R1's `9ab0b033b`: `1524a9a96` (a merge of main), `b21fa3980` R9c, `d9484c78e` R1b + R2. **To continue:**
  `git rebase --onto origin/main 1524a9a96 feat/jasad-dict-2`, then the hand-over's seven steps.
  - *R2: built; proved one small edit before the close:* `§CODE_DICT_GLOBALS rows=2717 via_local=1611 right=1611 wrong=0
    direct_wrong=0 not_judged=0 missed=0 untied_now=1862 (wrong_before=1828 right_by_shape=34) publishers_that_install=0
    complete_same=Y planted=2/2 red=4/4 verdict=PASS`; `CF_GlobalUse` 4,387 → 2,765 rows; ambiguous calls 385 → 380;
    `complete` after `DictSave.` now offers `clear, insert, insertIgnore, prepare, remove, replace, update` and nothing else.
    New lib `scripts/lib/global_binding.js` (eslint-scope, G13's loader). The last edit (`typeof window !== 'undefined' ? window
    : this` counts as the root object) is NOT re-proved: run the witness first.
  - *R1b: the rule is built and proved* (`own_lib_files=2 lib_as_manifest=Y … red=5/5 verdict=PASS`), **but
    `viewer/lib/room_walker.js` is still not read:** the manifest's `owner` is EXTRACTED from a file's header comment, a
    hand-typed one is refused (`§MANIFEST_C15_MISS module=viewer/lib/room_walker.js field=owner … extractor=""`; W-MANIFEST-
    ROUNDTRIP would fail at C15). So the owner path goes into that file's HEADER (a file pages load: a comment and its version
    codes), then `gen_manifest --write`, and the same change declares it a writer of `rel_contained_in_space`, `rooms_meta`,
    `spatial_structure` in `viewer/questions.json`. In a scratch copy with an owner named: 58 functions, 11 § tags
    (`§STOREY_DATUM_FLOOR` among them), 7 writes; with none: 0 / 0 / 0. **Next session's decision, the lead's advice:** JASAD makes
    that one-comment change itself with the bump, the room walker lane told first. Also ours by its header and in no manifest
    entry: `viewer/lib/BloomPass.js` (film lane's call).
  - *R9c: built, not proved* (W-DICT-SAVE not run since; `--root <tree>` added to `dict_save_freeze.js` for the planted case).
  - **Found:** `scripts/gen_app_surface.js` skips every `/lib/` path too (line 53), so an owned `lib/` file has no shared-object
    rows; `devtools/code-facts/sustain.js` counts every `lib/` file as vendored (line 14).
- **S ✅ in the same PR** (its own commit): points 5 to 10 are in bim-ootb `devtools/code-facts/README.md` under "The JASAD rule"
  (owner 2026-12-23: *"Agree with it mostly. You have mandate to advice"*).
- **R8 + R7 + T3 ✅ MERGED, 2026-12-24** (bim-ootb PR #4325 → main `601a1c8c0`; issue #4319; 30 files, +717 / −22; one Opus builder,
  resumed; CI three jobs green; the lead read the diff of the runner, the kit and the CI step). On the PR commit: `§RUN_WITNESSES_W
  cases=6/6 … ranked_and_cut=Y … addon=6/6 lens=Y red_exit_code_says_pass=empty,mute verdict=PASS` · `§CODEFACTS_WALKTHROUGH steps=9
  registered=9/9 red=2/2 checks_failed=0 page_part=PASS verdict=PASS` (a CI step now; in CI `page_part=INCONCLUSIVE`: no
  bim-compiler checkout there) · `§SERVE_BUILDING_W checks=8 failed=0 kit=PASS count=PASS page=NOT-JUDGED verdict=PASS`, its page
  part PASS on `9448a4aaf` (the one page load; nothing it loads changed after) · `§PROOF_MAP_W checks=9/9 verdict=PASS` · `§CI_LOCAL
  … failed=0 … verdict=PASS`.
  - `internal/APP_SURFACE.md` is behind main since bim-ootb #4310 and #4323 (10 lines, all `erp/idempiere.html`): left alone, as the
    Technical Guide says; told to the ERP lane as information.
  - **W-CODEFACTS-CLI `same=9/10` was red on main `b70642dc2` too** (the `check` verb). The recorded cause ("one character") was
    WRONG. **Cause found and fixed the same day (bim-ootb #4329, PR #4330 → main `3e7721fd7`):** the check writes the service workers before its
    audit and prints how many it had to write; the witness asks it twice, so the first text says `§SHIP_SW … written=3` and the
    second `written=0`. The witness sets that one count aside, with a red control (another difference on that line still fails):
    `§CODEFACTS_CLI verbs=10 same=10/10 help_rows=28 pure=Y isolated=Y dict_private=Y red=4/4 verdict=PASS`.
  - Not seen in a real editor: the walkthrough and the *Run the witnesses of my change* command (the stub only).
- **R1b + R2 + R9c ✅ MERGED, 2026-12-24** (bim-ootb PR #4328 → main `7a17b8f19`; CI three jobs green on the synced head; issue #4318; 18 files, +386 / −52; one Opus builder, resumed; the lead synced it
  with main after #4325 and re-measured: `§RATCHET_GATE ratchets=9 … same=9 … worse=0 … verdict=PASS`, manifest check PASS).
  - *R2:* `§CODE_DICT_GLOBALS rows=2785 via_local=1617 right=1617 wrong=0 direct_wrong=0 not_judged=0 missed=0 untied_now=1863
    (wrong_before=1829 right_by_shape=34) publishers_that_install=0 complete_same=Y planted=2/2 red=4/4 verdict=PASS`;
    `code_dict_calls_ambiguous` 385 → 380 accepted.
  - *R9c:* `§DICT_SAVE_W sites=117 … moved_proved=117/117 … new=2 new_proved=2/2 … stays=22 … planted=21/21 red=13/13 verdict=PASS`.
  - *R1b, the room routine is read:* `viewer/lib/room_walker.js` names its owner in its header (a comment; the Modeller 2D lane
    agreed first), the manifest extracts it; the built dictionary holds its 58 functions, 11 § tags (`§STOREY_DATUM_FLOOR` among
    them) and 7 writes, all in `writeRooms` (`spatial_structure` 4, `rel_contained_in_space` 2, `rooms_meta` 1), declared in
    `viewer/questions.json`. `§CODE_DICT_COMMON … own_lib_files=3 lib_as_manifest=Y … red=5/5 verdict=PASS`.
    `hand_written_row_saves` 99 → 102 accepted (its three hand-written saves, each a `--stays "its lane has not said yes"` row).
    The manifest writer also recorded a use main had missed: `viewer/section_cut.js` uses `viewer/schedule_author.js`.
  - The whole dictionary set PASS on the branch (STATE, OUTLINE, CALLS, IMPACT, the four contracts 111 / 67 / 207 / 30 declared,
    ADVISE `false_alarms=0`, COMPLETE 40/40, PATTERN 20/20); `§CI_LOCAL steps=29 ran=25 passed=25 failed=0 … verdict=PASS`.
  - **Found:** W-MANIFEST-ROUNDTRIP run WHOLE is INCONCLUSIVE (`claims=50/53`): claim C9 reads nine files at the November switch
    commits that did not exist then; CI runs it with `--skip-c7 --skip-c9` and passes. C9 should skip a file newer than the
    switch commit (small, this lane) · `scripts/gen_app_surface.js:53` and `devtools/code-facts/sustain.js:14` still treat every
    `lib/` path as bundled, the owned ones included (R1b's rule is not in them yet) · `viewer/lib/BloomPass.js` is ours and in no
    manifest entry (the film lane's call).
- **Builders from here: Opus** (owner 2026-12-23: *"Organise Opus 5.6 agents to start doing the stack"*), two lanes, at most two
  at a time: the DICTIONARY lane continues on R1's branch and PR (R1b → R2 → R9c, then T0, T1 + T2, R6, T4: everything that
  changes `gen_code_dict.js`); the TOOLS lane on `feat/jasad-tools-1` (R9a, R9d, R5, then R7, R8, T3). R3 and R4 after both
  (they need R1 on main and both touch the add-on).

---

## S — FOR THE OWNER: lines proposed for the JASAD rule (how an AI-assisted session writes here)   (owner 2026-12-23: *"do propose"*; PROPOSED, not applied)

The rule lives in bim-ootb `devtools/code-facts/README.md` §"The JASAD rule" (one link line in each `CLAUDE.md`). Its four
points stand. Each line below comes from something a session did in the reviewed range or in this lane's last week; none is taste.
On his "yes" they go into that section as points 5 to 10 (one bim-ootb PR), and lines 5 and 6 become checks as R3 lands.

5. **Ask before you write, and paste the answer.** A pull request that changes app code carries the rows of `code-facts review --md`
   (until R3: `broken`, `contract`, `advise` of each changed file). *Why: the reviewed range passed every gate; what it missed was
   in no gate's sight, and nobody was shown that.*
6. **A file the tools cannot read is said, not worked around.** If `advise` answers "not a file of …", or a statement is `UNKNOWN` /
   `DYNAMIC`, the pull request says so in one line and names the roadmap item; it does not restate a CREATE or keep a second save
   to satisfy a tool. *Why: `model_views` (F1).*
7. **One owner, one save.** A table's save is written once. A helper that "also can write" the table is a second implementation
   until something calls it; do not ship it. *Why: `ModelViews.writeRows`, called only by its witness.*
8. **Rules become rows, and the PR counts what it deleted.** When a change replaces cases in code by data (a preset, a per-class
   branch), its text gives lines + / − and names the special cases gone. *Why: the Modeller 2D change did exactly this (its three viewer
   files lost 283 lines and gained 139); it is the standard, said so the next session copies it.*
9. **Cite the oracle at the line, in the form the dictionary will read:** `<Class>.java:<line>` in the comment of the function that
   ports it. *Why: the ERP hunks all did; R6 turns the habit into navigation.*
10. **A tool that surprises you is a finding.** A wrong completion, a hover that names the wrong file, a count that moved for no
    reason: stop and write it in the lane's file with the command that showed it, before working around it. *Why: F2 stood for
    weeks because every session treated the dictionary's answers as given; one odd completion row was the whole lead.*

**For the session that only reads this file:** these are PROPOSED. Until the owner answers, the four points of the README are the rule.

---

## T — WHO ELSE ANSWERS THIS? Facts, their producers, and names that point at nothing   (owner 2026-12-23; specs, nothing built)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings. Parts there: T0 — ASK FIRST: `code-facts about <word>`, and three places that tip a · T1 — `@answers`: a fact names its producers · T2 — What a column MEANS, and when that changed · T3 — A witnessed building is served under its REAL name · T4 — A name in a header resolves, and a test can start · T0b — `about` reads what the code SAYS: a file's header line and the c · STATUS — T (the builder appends here).

## U — THINKING AHEAD: the map of an rvt / IFC twin, in the editor and the SQL editor   (owner 2026-12-23; ADVICE, nothing READY, nothing built)

**Owner, 2026-12-23:** *"The rvt lane is also bringing in rich info that IFC cannot possess, as Revit withheld during export. Wonder
how VSC/SQL editor can map out when we have both rvt/IFC twins, which the rvt lane will eventually unravel. We can think ahead once
that happens, rvt can be a key artifact if not the most important one that we work on"*.
**What exists to stand on (read 2026-12-23; bim-ootb `prompts/RVT_LANE.md`).** The twins: Revit's own IFC of 19 models beside our
read of the same `.rvt` files, scored on the parity board. §RVT-RICH-DATA: an inventory of 13 data sets with a column "IFC4 can hold
it?" (yes / partly / none) and one advised design for what IFC cannot hold: per-element facts as rows of `element_psets` under the
reserved names `Rvt.<Set>`, file-level sets as `project_metadata` keys `rvt.*`, list-shaped definitions as tables `rvt_x_<set>`,
each with provenance (`source`, `file_sha256`, `read_at`, `confidence`), never written over the IFC-derived tables. Already in the
tree: `rvt_x_view` and `model_views` (views as rows), `rvt_write_capability.json`, `rvt_bridge_classes.json`, and in this lane
`CF_DataName` (L1: a property-set NAME followed through the code, with who keeps, drops and gates on it).

**The advice: the map is ONE table, and the tools only have to read it.** Four questions per data set, one row each:
| Column | The question | Where the answer already lives |
|---|---|---|
| READ | does our reader get it from the `.rvt`, and how sure (read / partial / proven against the twin)? | the parity board; the `confidence` of the rows |
| HELD | where is it in the database? | the three name conventions above: no guess, the NAME says it is rvt-borne |
| IFC HOME | can an IFC carry it: yes / partly / none? (= what Revit's export withholds or IFC has no place for) | the inventory's last column |
| WRITE-BACK | can we put it back into a `.rvt`? | `rvt_write_capability.json` |
Today that table is prose in a prompt file. **The one thing worth doing before the rvt lane is further on: keep the inventory as
ROWS in the repo** (a small JSON or SQL file the lane edits as it measures), because every tool below is a reading of it.

**What the tools would then show (each a small reading of rows, none a new mechanism).**
- **The SQL editor, on one building opened from both sides** (SQLite's own `ATTACH`: nothing but SQL): a generated view per shared
  table that pairs the rvt-read row with the twin's row by element (ElementId ↔ GlobalId through `element_source_id`), and one
  summary any person can run: per data set, *in both and the same · in both and different · rvt only · IFC only*. The parity
  board, as a query on the file in front of you. Rows from the overlay names show as "rvt only: IFC has no home" rather than as a
  difference.
- **The editor, on the code:** the hover on a property-set or table name says its origin (IFC-borne / rvt-only / ours, computed)
  and its IFC home; and on save, a hint on a function that READS an rvt-only name: "a model opened from IFC has no such rows:
  what does this do then?" (`CF_DataName` already knows the readers and their gates). That is the question a twin forces on every
  feature, asked at the line that needs it.
- **The touch panel's picture of a function** gains the same split: what it reads that any model has, and what only an rvt-read
  model has.
- **One count that may only fall:** data sets READ but with no HELD row, and data sets HELD but shown nowhere. "Bijective, with no
  fallback blocks" (the owner's objective for that lane) as a number.
**If the `.rvt` becomes the main artifact** (his "if not the most important one"): the roles turn round. The rvt-read database is
the full model and the IFC is one EXPORT of it that loses the rows whose IFC HOME is "none". The dictionary's reference schema is
then the rvt-read one, and IFC HOME becomes the answer to "what will a receiver of our IFC not get", shown before an export.
Nothing in today's tools blocks that turn; it needs the table above and R1 / R1b (the reader code lives partly in `common/` and
`lib/`, which the dictionary does not read yet).
**When.** Not before the rvt lane has its overlay rows on main for more than views. The first build step, when it comes, is the
SQL editor's twin summary: it serves that lane's own measuring at once.

### U1 — The concept rows in the dictionary: `CF_Concept`   (asked by the rvt lane on the owner's word, 2026-12-27; spec 2026-12-30, twenty-ninth session; READY; small; one bim-ootb PR, dev-side only)
**What was asked.** The owner asked the rvt lane for a knowledge graph of rooms, storeys and grids, *"marked by JASAD protocol"*. That lane made the rows
(bim-ootb `tools/rvt-readers/concepts.json`, 31 rows: a concept over six stages, 1 Revit's category · 2 the reader's rule · 3 the IFC class · 4 the Viewer's tables ·
5 a derived layer · 6 the witnesses; its own checker `concept_map.py --check`, W-CONCEPT-MAP; spec and result: bim-ootb `prompts/archive/RVT_LANE_full_2026-12-16_to_27.md`
§RVT-CONCEPT-MAP) and asked this lane for the two readings: the rows as a table of the dictionary, and `impact` naming the concepts of a changed file.
This is the first step of the advice above ("keep the inventory as ROWS in the repo; every tool is a reading of it"): the rows exist now.
**Decided (session; do not re-open).** The dictionary reads EVERY tracked file named `concepts.json` whose shape is `{stages, rows: [{concept, stage, kind, name, where, note}]}`:
a file declares itself by its name and shape, as a witness does by its `PROVES:` line. No path of the rvt lane is written into the tool, and another lane's concept file (a wall
from the DXF route, a posting from the ERP) is read the day it is added. The rows are copied as they are; a table row's writers and readers are NOT copied (they are the
dictionary's own rows, joined when asked). The rvt lane's checker stays its own (CM1 to CM5): one implementation.
**Build.**
- `scripts/lib/code_concepts.js` (one reader, called by `gen_code_dict.js`): → `CF_Concept` (`CF_Module_ID | Concept | Stage | StageName | Kind | ItemName | WhereFile | Note | Source`,
  `Source` = the JSON file). A row without `concept`, `stage`, `kind` or `name` is printed as `§CODE_DICT_CONCEPTS_BAD <file> row=<n> why=`, never dropped in silence. Build line `§CODE_DICT_CONCEPTS files= concepts= rows= bad=`.
- `q @concept <name>`: the chain, stage by stage; under a `table` row, its writers from `CF_TableAccess` (file, line, function), read at the moment of the question.
- `q @concepts-of <file>`: the concepts a file belongs to: a row names it (`WhereFile`), or the dictionary says it writes one of a concept's tables. `code-facts context <file>` ends its facts with that line; `impact --changed` prints one line `§IMPACT_CONCEPTS concepts=… ` for the changed files.
**Not built here:** the twin summary in the SQL editor (the advice above; it waits for the rvt lane's overlay rows) · a hover.
**Witness (W-CODE-DICT-CONCEPTS):** rows = an independent read of the JSON (count by concept and stage) · `@concept room`'s writers = hand SQL on `CF_TableAccess` · `@concepts-of` a file a row names, and a file that only WRITES a concept's table, both answer the concept; a file that does neither answers none · planted: a row without a name is reported bad; a `concepts.json` of another shape is not read and said so · **red:** with the writers join off, the file that only writes the table is missed.
**STATUS — U1 ✅ built and merged (bim-ootb #4445 → main `a8f2dd5ef`), 2026-12-30.** `scripts/lib/code_concepts.js` (the reader) and `devtools/code-facts/concepts.js` (the asking side); `CF_Concept` 31 rows, 3 concepts, from the rvt lane's file. `§CODE_DICT_CONCEPTS_W files=1 concepts=3 rows=31 same_as_json=Y chain_writers_same=4/4 of_file=3/3 planted=5/5 red=2/2 verdict=PASS`. `q @concept room`: 14 rows over six stages, the writers of its 4 tables = hand SQL (41 places). `q @concepts-of viewer/nf_tree_lens.js` → room, storey (a row names it); `common/ifc_grid_read.js` → grid (it only writes `ifc_grid_axis`: found through the dictionary's writers, which the lane's own file cannot say). **Against the spec:** a row of kind `none` (a stage that has nothing for the concept, said in its note) needs no name: the rvt lane's file has one, and it is a row, not a bad one · `q @concept` is a plain Query (the writers of a table row are asked with `@writers`; the lib's `chain()` joins them for `context`) · `StageSeq` is the stage's number (a column name ending in `Seq` is stored as a number). The rvt lane was told.

### U2 — LENSES: the Viewer's layers, turned towards the code   (owner 2026-12-23, a thought, in his words "yet to exist or grasp conceptually … don't stretch yourself"; a NOTE, not a spec)
**Owner:** *"ie the 4D, room, geometric frames, that can bring more layering to our VSC as a developer lens into it. I know that we
turn our Viewer model into many layers such as Clash, Find, Structural, Baking - canvas-centric, but if we can lateral think out a
IDE centric one."*
**The idea in one line.** A Viewer layer decides which ELEMENTS are shown and how they are coloured. A lens does the same to the
CODE: with the 4D lens on, the functions, tables and log lines that belong to the schedule are lit and the rest is dimmed, the
searches answer inside it, and the picture beside the code is that concern's picture.
**It is nearer than it sounds, because a lens is a row and most of its columns exist** (measured 2026-12-23): the touch panel
already draws three pictures from `light_model.json`, which sorts every table into 11 effects (*moves, shapes, schedules, costs,
relates* …); `viewer/modules.json` already groups files by feature (`fourd` 25 files, `grid2d` 18, `section`, `film`, `civil` …);
T1 adds the facts a function answers. A lens = a name + its tables + its facts + its § tag family + its picture. A function is
IN a lens when it touches one of those; nothing is tagged by hand for it.
**The frame lens is the one with teeth.** Every number in this code lives in a frame (the database's metres with z up, the
canvas's y up, a Revit file's feet, the screen's pixels) and nothing in plain JavaScript says which. But the places where the
frame CHANGES are few and named: about 300 calls to `ifc2three` / `three2ifc` and their direction forms, in about 50 files
(the dictionary's call rows, today). So without any new tag the tool can already list every frame boundary, and mark a function
that hands a database value to the canvas with no boundary call on the way. That is the y / z swap, found by reading.
**If it is ever built, the first step is small:** `code-facts lens <name>` listing a lens's functions, tables and log lines from
the rows above (4D first: its files are fenced and its owners are already written down in `4D_MODEL_INTEGRITY.md` §I), then the
frame-boundary list. The editor's dimming and the fourth picture come after people have used the list.
**Not now.** It stands on T1 (facts) and R1 / R1b; it is recorded so the thought is not lost.
**Prior art (owner: *"Any such prior in programming?"*; RECALLED by the session, NOT looked up: check each before it is quoted
anywhere public).** The area-instead-of-a-pointer idea is old and never became everyday: program slicing (Weiser, about 1981: the
part of a program that bears on one value) · concern graphs and ConcernMapper (Robillard, Eclipse, 2000s: code pieces assigned to a
concern, seen across files) · Mylyn (Kersten, Eclipse: the editor dims what is outside the task, from what you touched) · CIDE
(Kästner, about 2008: each feature a background colour, views of one feature) · Code Bubbles (Brown University, 2010: working sets
of fragments side by side) · Doxygen's `@defgroup` / `@ingroup` (a doc tag that gathers functions into one page) · Glamorous
Toolkit ("moldable" views made per domain) · iDempiere's own EntityType (every dictionary row marked with the module it belongs
to). For the frame lens: Apps Hungarian (Simonyi; told again in Spolsky's "Making Wrong Code Look Wrong": a name prefix for the
KIND of a number, window or layout coordinate), units-of-measure types (F#), named frames in robotics (ROS tf). **What ours would
add:** membership is DERIVED from the data a function touches, judged by the database itself; the others are marked by hand, or
follow one variable, or follow the person's clicks.

---

## V — THE AD ANSWERS: the business dictionary asked live, beside the code dictionary   (owner 2026-12-23; V0 measured, V1 to V4 specs, nothing built)

**Owner, 2026-12-23 (twenty-sixth session):** *"i wonder if we can make things more dynamic ie using the AD metadata to be more useful in
giving code assist and functional insight. I know it is used somewhat, but u would know the power of having dynamic reference"*.
**The session's reading (not his words):** "dynamic reference" = the tools ASK the Application Dictionary at the moment of the question,
as an iDempiere window does, instead of reading a copy generated earlier; and the AD's own Reference, List, Validation, Callout and
Process rows are the content of the assist.

**Measured, 2026-12-23** (bim-ootb main `b43ff0492`, `erp/ad_seed.db`, the shared dictionary of that head; python `sqlite3`, read-only).
| What | Count |
|---|---|
| the AD | 1,004 tables · 26,161 columns · 604 references · 1,500 list values · 243 table references · 332 validation rules · 375 windows · 1,135 tabs · 20,988 fields · 476 processes · 1,208 process parameters |
| what a column row states | Help 18,639 · a list or a table reference 4,726 · a validation rule 2,359 · a default 5,580 · mandatory 12,403 · a callout 277 · read-only logic 282 · a process 221 |
| the code on those tables | 3,086 statements (R 2,365 · W 632 · DDL 89) in 235 files, on 287 of the 1,004 tables (`CF_TableAccess` joined to `AD_Table` by name) |
| a literal compared with a List column | 104 places judged, **0 not in the AD's list**, 5 not judged (a run-time or an empty value): V0b, by the statement's own aliases. A first regex on the statement's first table said 252 and 6 doubtful: the instrument's fault (`ImportGLJournal.js:188` `'AC'` is right for the JOINED table) |

**What reads the AD today, and where it stops.**
1. `scripts/gen_code_dict.js:377` opens the seed for its CREATE statements only: `CF_Table.Columns` holds the physical names. None of
   the 26,161 column rows (name, help, reference, list, rule, callout) reaches `complete`, `advise`, `q`, the editor's hover.
2. `scripts/gen_erp_model.js` → `devtools/code-facts/erp_model.gen.json`: a generated COPY of table → window names (373 windows, 710
   tables) for the touch panel. A copy: a module staged after it was written is not in it.
3. `devtools/hover/erp_hover.js` `stackFor(table, column, ctx)`: PURE, reads `AD_Column` + `AD_Reference` + `AD_Val_Rule` live and
   joins them to the registries' index (`devtools/hover/erp_index.json`: 324 registered sites, 188 legacy citations): every layer
   that fires on a field, in order, with file:line and the Java file. **This is the functional insight, already built, and it is
   reachable only by hovering a field on the RUNNING ERP page.** The editor never calls it.
4. `code-facts q --db erp/ad_seed.db 'new Query("AD_Column", …)'` works today, but the AD and the dictionary are two separate asks:
   no join, no saved question.

### Decided (session, under the owner's standing line; do not re-open)
- **ASKED, NEVER COPIED.** No AD row is copied into a `CF_` table or a generated JSON. The AD file is opened read-only when the
  question is asked and joined to the dictionary there. A table, column, list value, window or process staged through Ninja answers
  at the next ask with zero tool code and no rebuild: the AD-LAYER LAW applied to the tooling (NEVER PER-WINDOW → never per-table
  tooling). This is what "dynamic" means here.
- **Which AD.** `--ad <file>` / `$CODE_FACTS_AD` / the add-on setting `codeFacts.adDatabase`; with none, `<root>/erp/ad_seed.db` as
  the app loads it (V0a says whether the patch file must be applied to a cached copy keyed on both files' content). A saved tenant
  file is a valid AD: that is how a staged module is asked about.
- **ONE reader.** `stackFor` is the one function that answers "what is this column, and what runs on it". The verb, the saved
  questions and the editor call it with `ctx.q` over the AD file; what it lacks (Name, Help, the list's values, the reference's
  target table, the windows that show the column) is added THERE, so the in-page hover gains it too. No second SELECT on `AD_Column`
  anywhere under `devtools/`.
- **Never a guess.** A column the AD does not hold says "not in the AD (a BIM or a tool table)"; a column the statement does not
  tie to ONE table says "which table? <a>, <b>" and offers nothing.
- **Quiet.** Everything here is a hover, a completion, or an Information line. Nothing is a Warning: CI applies none of it.
- **Minimalism.** Dev-side only; nothing a page loads changes, except `erp_hover.js`, which no shipped page loads.

### V0 — MEASURE FIRST (the lead; no code shipped; the numbers go into this section)
a. **The AD the app runs against the seed file.** `erp/patches/ad_seed.db.sql` (12,261 lines, 350 naming an AD table) is applied at
   load; `erp/ninja_stage.js` and `common/door/erp_cli.js` write AD rows at run time. Count the rows of `AD_Table / Column / Tab /
   Field / Ref_List / Val_Rule / Process` that differ between the seed and the seed with its patch applied. 0 → read the seed as it
   is. More → the default AD is a cached patched copy, keyed on the content of both files.
b. **The list-literal count by the statement's own aliases**, not a regex on the first table: for each `alias.col <op> 'literal'`
   and each unqualified `col` that ONE table of the statement holds, is the literal in `AD_Ref_List`? Report judged / not judged /
   not in the list, each not-in-the-list read by hand.
c. **Where a column is named outside SQL.** String literals in `erp/` that are a column of a table the same call names (the model
   layer's get / set shapes): count the shapes and the places. It bounds what V2 can light outside SQL strings.
d. **The cost of one ask** (open the AD, one `stackFor`): milliseconds, cold and warm. Over 200 ms warm → the editor keeps the file
   open for the session.

### V1 — `q` joins the two dictionaries: the AD beside `CF_`   (READY after V0; small; ONE bim-ootb PR; by the lead)
**Build.** `devtools/code-facts/ad_ref.js` `open({ root, ad })` → `{ q, file, why }` (the one place that finds and opens the AD) and
`column({ table, column, ctx })` → `stackFor`'s rows as a table `Step | Kind | Name | Owner | At | Legacy | Note`. `code-facts q`
attaches the AD so a `Query` on an `AD_` table and on a `CF_` table can meet in one question; `code-facts ad <table>[.<column>]` is
the short verb. Saved questions (rows, in `devtools/code-facts/queries.json`; each is a join, no JS per question):
| Question | Rows |
|---|---|
| `@column <table> <column>` | the AD's row in plain words (Name · Reference · Mandatory · Default · Help), then every layer that fires on it with file:line and the Java file (`stackFor`) |
| `@columns <table>` | each column: Name · Reference (a List: its values; a Table: its target) · Mandatory · Callout · Rule, AND `Reads` / `Writes` = the statements of `CF_TableAccess` on that table |
| `@list <table> <column>` | Value · Name of the list, and the places in the code that compare or set each value (V0b's rows) |
| `@windows-of <table>` | Menu path › Window › Tab (level, read-only) that show the table: where a user meets it |
| `@code-of-window <window>` | Tab · Table · the functions that read / write it · its callouts and processes · the witnesses that prove those files: from the menu to the code |
| `@window-of <file>` | the reverse: the windows a file serves, through the tables it touches |
| `@unported [kind]` | a callout, process or validator the AD names with no registered JS: X of N per kind, N from the AD (the AD-layer law's invariant × denominator). **First ask the parity lane whether `erp/ad_process.js`'s coverage matrix already answers it: reuse, never a second count.** |
**Witness** `devtools/code-facts/tests/witness_ad_ref.js`, `§AD_REF_W ad= fields= same_as_page_hover= same_as_hand_sql= staged_seen=
copied_rows= no_ad_said= planted= red= verdict=`:
- *one reader:* for every field W-ERP-HOVER judges, the verb's rows equal `stackFor` called as that witness calls it;
- *independent side:* 30 columns' Name / Reference / list values equal hand SQL written apart;
- **dynamic, the point of the letter:** into a scratch COPY of the AD, plain INSERTs add a table, two columns and a three-value list
  (the rows a staged module leaves); with nothing rebuilt, `@columns`, `@list` and `@windows-of` answer for it. **Red:** a reader
  that answers from `erp_model.gen.json` does not see it;
- `copied_rows=0`: no `CF_` table and no file under `devtools/` holds an AD row after the run (a count, not a promise);
- no AD file → every question says so and the verdict is INCONCLUSIVE.
**Deletion budget:** none yet (V4 deletes the generated copy). **Guide:** JASAD Developer Guide §4, "Ask the business dictionary";
Technical Guide: `--ad`, the one reader, what is not in the AD.

### V1b — The Code Dictionary judges ERP statements against the APP'S OWN database, not the seed file   (✅ MERGED, bim-ootb #4338 → `2867c7134`: STATUS — V; found by the review of 2026-12-24, letter W)
**Measured on bim-ootb main `3e7721fd7`** (`~/.cache/jasad_ad/review_2026-12-24/unknown_probe.log`; the probe is
`scripts/code_arch/unknown_probe.js`): `§UNKNOWN_PROBE unknown_rows=648 by_app={"viewer":121,"modeller":39,"erp":466,"common":22}
no_table_rows=400 of_those_table_in_booted_kernel=277 kernel_tables=897 seed_tables=402 kernel_only=495` · the tables most
missed: `ad_message` 64, `ad_wf_node` 26, `ad_sysconfig` 15, `ad_workflow` 15, `c_conversiontype` 7, `ad_searchdefinition` 6.
**The cause.** `scripts/gen_code_dict.js` `build()` takes the ERP's reference schema from the FILE `erp/ad_seed.db`
(`schemaOf(f)`, its `sqlite_master`; `erpRows`, lines 408-413 at that commit). The app never runs on that file alone:
`erp/ws_kernel.js` `load()` applies `erp/patches/ad_seed.db.sql` and the boot overlays, and 495 of the running app's 897 tables
and views exist only after that. A statement on one of them is `UNKNOWN no_table`: no EXPLAIN, no column check, an
`unknown-table` line in the editor for code that is right. Every lane that adds an overlay table grows it (statements the
dictionary cannot judge: 461 on 2026-12-23, 524 on 2026-12-24).
**Decided (session).** Letter V's rule applied to the generator: the app's database has ONE owner, `ws_kernel.js` `load()`; the
generator ASKS it. The ERP reference rows are the `sqlite_master` of the booted kernel's database, read in a CHILD process (the
kernel's modules register things; the generator's process stays clean), printed as JSON. No copy of the patch file's statements
in the generator, no list of overlays. When the kernel cannot start (no seed file, a pointer stub, an error) the generator falls
back to the seed file and SAYS so on its `§CODE_DICT_REF` line (`erp_schema=seed why=…`); it never guesses and never stops.
A table the seed has keeps its `Source` (`db:ad_seed.db`); a table only the boot adds gets a `Source` that says so (the touch
panel's ERP picture asks by `Source`: decide there whether the added tables light, and prove W-CODEFACTS-PANEL either way).
**Build.** `scripts/lib/erp_schema.js` `rows(root)` → `{ rows:[[type,name,sql]], from:'kernel'|'seed', why, kernel_tables,
seed_tables }` (the child process; a cache file keyed on the content of the seed, the patch file and every `erp/ad_*.js` the
kernel requires is allowed if the build's time needs it: measure first, the kernel starts in 2 to 5 s) · `gen_code_dict.js`
uses it where it reads the seed file today · the line `§CODE_DICT_REF file=ad_seed.db … erp_schema=kernel kernel_only=<n>` ·
`W-DICT-SAVE`'s `schemaOf` and `devtools/code-facts/broken_tables.js` take the same rows if they read the seed themselves
(grep; one implementation).
**Witness** `scripts/tests/witness_code_dict_erp_schema.js`, `§CODE_DICT_ERP_SCHEMA kernel_tables= seed_tables= kernel_only=
unknown_before= unknown_after= newly_judged= newly_exact= newly_diff= still_no_table= same_as_kernel_explain= fallback_said=
planted= red= verdict=`: `unknown_before` is measured with the falsifier `CODE_DICT_ERP_SCHEMA=seed` (the old source, kept as
a switch) on the same tree · **independent side:** each newly judged statement is prepared with `EXPLAIN` on the kernel's own
database opened apart from the generator, and the tables SQLite opens equal the row's · `newly_diff` must be 0 and the
dictionary's total `diff=0` holds · the statements STILL `no_table` are listed by table (a table nothing creates is a finding
for its lane, not a failure) · planted: a statement on a table only a boot overlay creates is `EXACT`; with the falsifier it
is `UNKNOWN` (**red**) · a tree with no seed file falls back and says so, INCONCLUSIVE for the kernel part.
**Ratchets and gates (measure, never pick):** the count of statements the dictionary cannot judge falls: accept the new
baselines with their why (`ratchet --accept <name> --why "JASAD V1b: judged against the app's own database"`); a newly judged
statement may show a REAL fault (a column that does not exist): each is listed in STATUS for its lane, none is edited here ·
`code_dict_dynamic`, `code_dict_handles`, `hand_written_row_saves` must not move · the four contracts (the tokenizer's names)
must not move · `advise` on the 35 files of letter W: `unknown-table` 90 → the number left, stated · the whole dictionary set
and `check --ci` before the push · the CI runner must reach the same numbers (it has the seed file: a normal tracked file).
**Guide:** JASAD Technical Guide §4 step 5 ("the ERP seed" → the app's own database) and §9's limits table.

### V2 — The AD in the editor: hover, completion, F12   (READY after V1 AND after both parked branches are on main: it edits `complete.js` and the add-on)
**Build.** In `complete.js` and the add-on's hover provider, each only where the PARSER places the cursor (I1's rule):
| Where | Offered or shown | From |
|---|---|---|
| a column name in a SQL string, its table tied by the statement | hover = `@column`'s rows; the completion's Detail = AD Name · reference | `stackFor` |
| after `<List column> = '` in a SQL string | the list's values, `Value — Name` | `AD_Ref_List` |
| a column whose reference is a Table / Table Direct / Search | F12 goes to the target table's rows (`@columns <target>`) | `AD_Ref_Table`, the `_ID` rule as `stackFor` reads it |
| a table name (G7's hover, already there) | gains one line: the windows that show it | `@windows-of` |
| a callout / process / validator layer in the hover | a link to its file:line, and the Java file when `bimDevtools.legacyRoot` is set | `erp_index.json` (R6 makes the citation a row) |
| V0c's shapes outside SQL, if they are worth it | the same hover | V0c decides |
**Witness** `§AD_EDITOR_W places= hover_same= values_same= f12_same= offered_untied= addon_same= staged_seen= planted= red= verdict=`: 40 real
cursor places from `CF_TableAccess` (10 per row above) · an untied column offers nothing (**red:** a version that takes the
statement's first table offers the wrong list at `ImportGLJournal.js:188`) · the add-on through the stub returns the verb's labels ·
the staged module's column completes with no rebuild.
**Guide:** JASAD Developer Guide §3.2; Quick Start, one step: "hover a column: the AD's row and the code that runs on it".

### V3 — What the AD would have refused: two Information rules   (READY after V2; measure the noise before shipping, I2's 3 % rule)
`advise` rules, both Information, both off for `tests/`: **`unknown-list-value`** (a literal compared with or written to a List
column and not in `AD_Ref_List`; V0b's judged set; quick fix = the list) · **`mandatory-not-set`** (an INSERT into an AD table that
names its columns and leaves out a mandatory one with no default in the AD: legacy `PO.save` refuses that row). Each rule ships
only with its count over the whole tree stated and its rows read by hand first.
**Witness** `§AD_ADVISE_W rules= judged= not_judged= fired= false_alarms= planted= red= verdict=`; `false_alarms` is counted by hand
on every fired row at the first run, and that list is the red control's population.

### V4 — Functional insight where the developer already looks   (READY after V1; `about` rows need T0)
- `code-facts context <file>` ends with **"Serves"**: the windows and processes this file's tables and registrations belong to
  (`@window-of`), so a file opens with its place in the business.
- `code-facts about <word>` (T0) searches window, tab, field and process NAMES and the column Help too: a developer who knows the
  screen's word ("Payment Term") lands on the table, then on the code, without knowing a file name.
- The touch panel's ERP picture asks the AD through `ad_ref.js`. **Deletion:** `scripts/gen_erp_model.js` and
  `devtools/code-facts/erp_model.gen.json` go, with their line in the generators' list (W-CODEFACTS-PANEL re-run: the picture's
  rows identical before and after on the seed, and a staged window appears).
**Witness** rides W-AD-REF (`context_serves_same= about_finds_by_screen_word= panel_same= generated_copy_gone=`).

### V5 — NOTE, not READY: the same for a building
A building has no AD, but its own rows play the part: the IFC classes and property-set names it holds (`CF_DataName`, letter L) and
letter U's twin map. "Asked, never copied" would mean: completion and hover on a property-set name answer from the building file the
developer names with `--db`. Left until V1 to V4 show what the pattern is worth.

### STATUS — V (the builder appends here)
- **2026-12-30: V2 rows 1 to 4 ✅ merged (bim-ootb #4445 → main `a8f2dd5ef`); built 2026-12-25, verified on the merged tree.** `devtools/code-facts/ad_editor.js` (one lib for the verb `complete` and the add-on): hover a column in a SQL string, the list's values after `= '`, F12 to a reference's table, the windows on a table's hover. `§AD_EDITOR_W places=40 hover_same=10/10 values_same=10/10 f12_same=10/10 table_same=10/10 offered_untied=0 addon_same=6/6 staged_seen=6/6 never_waits=Y first_hover_ms=26 planted=3/3 red=2/2 verdict=PASS`. A hover never waits (the dictionary part comes on the second hover); the asking child is killed after 60 s and said. V0c measured: 262 places in 35 files name a column outside SQL (row 6, not built). Row 5: a layer's line is a link; the Java link is not built. No real-editor run.
  **Why this witness read FAIL at two closes (2026-12-25, and first on 2026-12-30):** the dictionary was one commit older than the tree. Completion refuses a stale dictionary by design (`complete.js` `staleFor`), every completion row came back empty, and the witness called it a fault of the code (`addon_same=3/6 staged_seen=3/6 never_waits=N`). It now asks `staleFor` first and prints `verdict=INCONCLUSIVE why="completion answers nothing on this dictionary: the dictionary is older than this tree …"`. Rule for a run: build the dictionary AFTER the last commit, commit nothing while the witnesses run.
- 2026-12-23: the idea measured and specced by the lead (twenty-sixth session). Nothing built.
- **V1b ✅ MERGED, bim-ootb PR #4338 → main `2867c7134`** (CI three jobs green on the synced head; on that tree, after a new Parity commit had raised main's count: `unknown_before=540 unknown_after=288 newly_judged=253 newly_exact=247 newly_partial=6 newly_diff=0 … same_as_kernel_explain=253/253 … red=2/2 verdict=PASS`, contracts 4 / 4, `§RATCHET_GATE … worse=0`; issue #4332; 8 files, +222 / −15, no app file; one Opus builder, cut once by the usage limit
  and resumed). The Code Dictionary judges ERP statements against the STARTED kernel's database (`scripts/lib/erp_schema.js`: the
  kernel in a child process, its `sqlite_master` out; the seed file is the fallback and `§CODE_DICT_REF` says which answered).
  `§CODE_DICT_ERP_SCHEMA kernel_tables=897 seed_tables=402 kernel_only=495 unknown_before=524 unknown_after=288 newly_judged=237
  newly_exact=231 newly_partial=6 newly_diff=0 lost=0 now_other_reason=0 still_no_table=111 still_tables=54
  same_as_kernel_explain=237/237 fallback_said=3/3 planted=4/4 red=2/2 verdict=PASS`.
  - Before / after, four apps: unknown 524 → **288** (`no_table` 335 → 111) · exact 4,099 → 4,330 · partial 108 → 114 · `diff=0`
    both · `dynamic` 422 both. `advise --rules all` on the review's files: `unknown-table` 92 → **2** (both `elements_rtree`,
    Viewer). The gate: 9 of 9 SAME (no ratchet counts "unknown": nothing accepted); the four contracts did not move.
  - **Decided by the builder, kept:** tables the seed has load first, then the code's own CREATEs, then the tables only the start
    adds · a table only the start adds has `Source` `db:ad_seed.db+boot` and lights as an ERP table in the touch panel · the kernel's
    answer is kept with a digest of the 120 files its start read (2 s to ask, 0.05 s kept).
  - **Found on the way:** sql.js keeps stack space for every `exec` that throws, so a process that builds repeatedly runs out
    (176 KB lost per Modeller build on main; 0 now); it may reach the add-on after many saves (inferred, not measured) ·
    W-CODE-DICT-COMMON's hand-pinned lines for `common/model_views.js` went stale when bim-ootb #4321 merged (fixed in the PR; it
    is not a CI step, so nothing said so) · W-CODEFACTS-PANEL's row check did not allow a `common/` file (fixed).
  - **Three faults of app code the list of still-refused statements showed, told to the Parity lane, none edited here:**
    `erp/model_master.js:468` reads `c_paymentschedule` (the table is `C_PaySchedule`; the error is caught, so the check always
    passes) · `erp/callouts/sqlfn.js:32` / `:510` read `M_Product_BOM` and `erp/processes/PackageCreate.js:38` reads
    `X_PackageLineWeight` (the started kernel has neither) · `ws_kernel.load()` does not run the context-help overlay the page runs
    (`ad_ctxhelp`: 12 columns headless, 19 on the page).
  - **Limits:** `broken --tables` judges both sides on the working tree's kernel: a table only the start creates that loses a
    column shows as already unknown, not as broken · 288 is this machine's number; a runner with no building database reads more
    Viewer statements as unknown, so the count is not a gate · the new witness is not a CI step.
- **V0 MEASURED, 2026-12-23** (the lead; python `sqlite3` on a scratch copy; bim-ootb main `b43ff0492`).
  - **V0a, the app's AD against the seed file.** The patch file applied statement by statement (3,839 statements, 3,836 taken,
    3 refused: `ALTER … ADD COLUMN` of a column the seed already has): `AD_Ref_List` 1,500 → 1,546 (+46), `AD_Tab` 1,135 → 1,136
    (+1); `AD_Table / Column / Field / Window / Reference / Ref_Table / Val_Rule / Process / Process_Para / Menu / Element`
    unchanged in count, and 0 rows changed in place on the columns V reads (reference, list, rule, callout, mandatory, default,
    display logic, class name, active). **Decided:** the default AD is the seed with its patch file applied, a cached copy keyed on
    the content of both files (46 list values would otherwise be called unknown). **Not in the default answer, said on its last
    line:** the rows the 15 boot overlays (`erp/ad_*overlay*.js`) and a Ninja stage write when the app starts; a saved tenant
    file holds them (`--ad <file>`). How many rows that is was NOT measured (it needs the app booted): V1's first step.
  - **V0b, list literals:** 5,064 distinct statements read, 104 literals judged against `AD_Ref_List`, **0 not in the list**, 5
    not judged. Still a regex over `SqlText` (aliases from FROM / JOIN / UPDATE / INTO), not SQLite's own resolution; NOT counted:
    `IN (…)` lists, and a value handed as a `?` parameter or set on a JS object (most of the code: V0c). **So V3's
    `unknown-list-value` has nothing to catch in SQL text today: V3 is built only if V0c's population shows a wrong value, or as
    a guard the owner asks for.** The assist (V2: the values OFFERED while typing) does not depend on that.
  - **V0d, the cost of one ask:** `code-facts q --db erp/ad_seed.db` one `Query`: 0.31 to 0.33 s, 131 MB (sql.js reads the 27 MB
    file's bytes). Fine for a verb; the editor opens the AD once per session, as it does the dictionary.
  - **V0c NOT measured** (columns named outside SQL: a parser job): the first step of V2.
- **V1 BUILT IN PART, NOT YET A PULL REQUEST (the session stopped at its usage limit, 2026-12-23).** bim-ootb branch
  `feat/jasad-v1-ad-ref` (worktree `/tmp/wt-ootb-jasad-ad`), pushed as a backup; **its head commit's body is the hand-over.**
  `code-facts ad C_Order.DocStatus` answers: the dictionary's row, its 12 list values, the 5 windows that show it, 16 code layers
  with their lines. W-AD-REF's first run: a staged module answers with nothing rebuilt (8/8), the red controls bite, the window
  to the code and back = hand SQL; two failures, both fixed after it, **the second run's log not read.**
  **Second run, read (bim-ootb `301d3e09d`, the worktree's `logs/w_ad_ref.log`):** `§AD_REF_W … reference_columns=9971
  same_as_hand_sql=9971/9971 staged_seen=8/8 window_to_code=(tabs=5/5 first=C_Order reads=37/37 writes=9/9 … leads_back=Y …)
  copied_rows=0 no_ad_said=Y planted=1/1 red=2/2 failed=0 not_judged=0 verdict=PASS`. Still NOT run: W-ERP-HOVER (`stackFor`
  changed), `witness_cf_query.js`, W-CODEFACTS-CLI, the pre-push set; no issue, no pull request, no guide line.
- **The builders' reports at the stop (both branches pushed, `[skip ci]`, no pull request; rebased on main `9448a4aaf`, main is
  now `b70642dc2`):** `feat/jasad-tools-2` head `4b57a2d86`: R7, R8, T3 PASS on the rebased tree, `ratchet --gate` PASS,
  `check --ci` steps 04 to 21 PASS and 22 to 29 not judged, `witness_proof_map.js` timed out, pre-push set not run ·
  `feat/jasad-dict-2` head `c5b817eba`: R2 PASS (33/33 planted, wrong=0), R9c PASS (W-DICT-SAVE 117 sites), `code_dict_calls_ambiguous`
  385 → 380 accepted; the room walker's header is its own commit `a1683774e`, manifest check PASS, but the four-app dictionary
  build and every dictionary witness were NOT run after it (three ratchets may rise: not measured). Each head commit body lists
  its next commands.
  - **Against the spec, decided:** the default dictionary is the headless kernel's own (`erp/ws_kernel.js` `load()`: seed, patch
    file AND boot overlays, 1.6 s to start, one column's stack in 3 ms), not a cached patched copy · the two databases cannot be
    joined in SQL (the repo's sql.js has no file system, so no ATTACH): a question that needs both sides is one small function in
    `ad_ref.js`, a `Query` on a table that is not `CF_` goes to the AD · `ad_ref.js` reads `AD_Column` for a table's column NAMES
    and for which fields show a column; what a column IS stays `stackFor`'s alone · `q @unported` not built (the parity lane not asked).
- **V1 ✅ MERGED, bim-ootb PR #4327 → main `6c85f7e43` (issue #4324; 8 files, +415 / −13, dev-side only; by the lead, 2026-12-24; CI three jobs green; re-proved on the tree merged with #4325 and #4328 before the push).**
  `§AD_REF_W ad="the app's own (seed + patch file + boot overlays)" reference_columns=9971 same_as_hand_sql=9971/9971 staged_seen=8/8
  window_to_code=(tabs=5/5 first=C_Order reads=37/37 writes=9/9 top_writer=viewer/blue_fold.js registration_leads_to_window=Y
  leads_back=Y unknown_window_empty=Y) copied_rows=0 unported=(callouts 77 of 141, processes 49 of 166) no_ad_said=Y planted=1/1
  red=2/2 failed=0 not_judged=0 verdict=PASS`. Also read: `§ERP_HOVER_W VERDICT PASS fail=0` (`fields=12214 … wrong_line=0`,
  `false_unported=0`; its page part not run, `WEH_PAGE=0`) · `§CF_QUERY … cli=7/7 cockpit=4/4 … verdict=PASS` · W-CODEFACTS-DICT,
  -ISOLATION, -LENS, -APPDEF, -CORE-PURE PASS · `§MANIFEST_CHECK … verdict=PASS` · W-CODEFACTS-CLI `same=9/10` (the `check`
  verb: red on main too, measured by the tools builder on `b70642dc2`).
  - **What it gives:** `code-facts ad <Table>` / `<Table>.<Column>` · `q @column`, `@columns`, `@list`, `@windows-of`,
    `@code-of-window`, `@window-of`, `@unported` · one typed expression may hold a `Query` on an `AD_` table and one on a `CF_`
    table · `--ad <file>` asks a saved tenant.
  - **`@unported` is built on `stackFor`** (the parity lane, asked 2026-12-24: it keeps no dictionary-wide count; W-FA-CHECK
    counts the Fixed Assets surface only). Its callout number equals the engine's own (`erp/ad_callout.js` `coverageScan`): 77 of
    141. N is the dictionary's alone: the parity lane's finding stands, a class that legacy's own jars lack is not "unported"
    (9 of 14 asset processes), so the summary row says "the dictionary names". Its other trap is closed here: `ad_ref.js` loads
    every file of `erp/callouts/` (the kernel alone loads 8 of 28).
  - **Three faults the witness's first runs showed, each named in its header or the code:** the witness joined list values on
    `|`, a character the Operation list holds (3 columns counted wrong: the instrument) · a second `open()` started a second
    kernel and registered the validators twice (51 layers where the page shows 36: real, fixed: one kernel per process) · its
    hand SQL for processes counted 3 classes on columns of no table (the instrument).
  - **Two faults the real outputs showed:** the "top writer" of a table counted its CREATE as a write (now W rows only) · a file
    whose only tie to a table is a registered model hook (`erp/model_order.js`) led to no window (now its registrations lead
    there: Mode `on save` / `on change`).
  - **A trap, for every lane:** `devtools/code-facts/tests/witness_cf_query.js` run with `CODE_FACTS_DICT` set overwrites that
    file with a viewer-only dictionary (its `dict --app viewer` case) and fails Q7 / Q12: run it WITHOUT the variable.
  - **Honest reading of one number:** `@code-of-window "Sales Order"` names `viewer/blue_fold.js` as the file with the most
    writes on `C_Order`: true for statements that NAME the table; the ERP's generic engine saves by a run-time name (`DYNAMIC`).
    A count of the engine's saves per table would need the op-log or the model layer, not the dictionary: not built.
  - **Guides:** JASAD Developer Guide §4.5 "Ask the business dictionary" + three cockpit rows; Technical Guide §7.2 (the parts,
    the reference rule with its legacy line, six limits). Not published.
  - **Left of V1:** nothing. **Next is V2** (the editor: hover, list values offered, F12), after R2 and R7 / R8 are on main; its
    first step is V0c. For the editor the kernel cannot start inside the add-on (`deps=0`): V2 asks the verb as a child process
    and keeps the answers per (table, column) for the session; decide there.
- **The two parked branches** were handed to two Opus builders the same session and told to stop cleanly at the limit: read each
  branch's head commit body (`feat/jasad-dict-2`, `feat/jasad-tools-2`) before anything else. The Modeller 2D lane agreed to the one
  header comment in `viewer/lib/room_walker.js` (it adds: since bim-ootb #4315 that file also exports `stampState`,
  `presentRoomCount`, `STOREY_FLOOR_MARK`).

---

## W — THE REVIEW OF 2026-12-24: do Parity's and Modeller 2D's recent changes break our code insights?   (owner 2026-12-24; twenty-sixth session; a review)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings. Parts there: STATUS — W.

## W2 — THE REVIEW OF 2026-12-25: do the changes merged since letter W keep to the frame, and do they break our code insights?   (owner 2026-12-25, "expedite any review"; twenty-seventh session; a review, nothing built; written as "letter Y" that day and pasted here on 2026-12-30 as W2, because Y was given to the change gate on 2026-12-27)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings. Parts there: STATUS — W2.

## W3 — THE REVIEW OF 2026-12-30: what other lanes merged while this lane was paused, read with its own tools   (owner 2026-12-30: *"as much has been done by other code work, realign"*; twenty-ninth session)
**✅ Done; moved verbatim 2026-12-31** to `archive/JASAD_ROADMAP_done_2026-12-20_to_2026-12-31.md`, same headings. Parts there: STATUS — W3.

## X — THE AD-LAYER LAW AS FACTS: the window engine names no table, checked by the dictionary   (owner 2026-12-25; spec only, nothing built)
Owner, to the parity lane: *"JASAD can institute the design and enforce it for code sanity during VSC work."* The spec is kept ONCE, in `prompts/ERP_IDEMPIERE_UX_PARITY.md` §AD-ALIGN SPEC, rows **J1 – J7**: `layer` as a column of `erp/modules.json`; the fact `engine_table_literals` (cited / ours / uncited); the ratchets `erp_engine_table_literals_uncited` and `legacy_methods_ported_twice`; an `advise` row while typing; `code-facts new hook`; `§ENGINE_DELTA`. Census at the time of writing: 30 comparisons and 4 hand lists, all in `erp/idempiere.html` and `erp/crud_overlay.js`. First slice = J1 – J3 with W-AD-ALIGN-CENSUS.
**Owner's decision on it (2026-12-25, verbatim): *"yes i agree on improving what legacy does not ie custom coded instead of meta-data and reusable pattern that can be abstract for JASAD to align and maintain. Put a note to JASAD in the end any shape changes."*** So legacy's own hardcodes become meta-data or one pattern too (target 0 table literals in the engine), and the parity lane leaves a line here for every shape it changes.
**The owner's bounds (2026-12-25, full words under the CARDINAL RULE of `prompts/SQLiteIDEMPIERE.md`):** legacy is never changed (it is the QC oracle); business rules are ported as they are; the data model stays backward compatible; only the technical boilerplate is made neater. For JASAD this means the `layer` column separates what may be reshaped (`engine`, `overlay`, `dev`) from what is a port and keeps its legacy citation (`model`, `callout`, `process`): a check that proposes to "simplify" a port is wrong by rule.
**NOTES TO JASAD: shape changes (the parity lane appends; newest last).**
- 2026-12-25, bim-ootb #4340 (G5), `erp/model_post.js`: a document's posting now holds a LIST of facts per accounting schema, each balanced alone with its own posting type (legacy `Doc.postLogic`), where `post()` held one fact. The commitment predicate reads `c_acctschema.commitmenttype` through the row reader (`genesis_dict.js` regenerated for it).
- 2026-12-25, bim-ootb #4341 (role access), `erp/ad_role_access_overlay.js`: statements kept as a MAP of literals keyed by table (`INSERT`, `GIVEN`), chosen so the dictionary reads each table; its first cut built the table name at run time and raised `code_dict_dynamic` 426 → 427, caught by W-RATCHET-GATE and rewritten. `erp/boot_overlays.js`: an overlay row may carry `arrival: true` and the list gains `BootOverlays.arrived` (run again when a tenant shard is installed). `erp/model_master.js updateAccessRecords`: gained the workflow kind.
- 2026-12-25, bim-ootb #4341, the form's buttons: one dialog code for Document Action (`_docActionOk`) called by the form's button and the toolbar's Process list; `buildDocActionBar`, `ACTION_LABEL`, `_postedLabel` are gone from `erp/idempiere.html`; tests share `erp/tests/doc_action.js`.
- 2026-12-25, bim-ootb #4342 (desktop shell), `erp/desktop_user.js`, `erp/ad_userdef.js`: two new engine files that read through `q(sql)` over the page host's reader (`F().host().rows`), the handle `desktop_frame.js` uses; a first cut called `H().rows(...)` directly and raised `code_dict_handles` 257 → 258. Asked of JASAD: the page's inline `_sqlRows` (in `erp/idempiere.html`) is not a handle the dictionary knows, because it does not read the page's inline scripts; a session cannot tell that without asking `CF_TableAccess`.
- 2026-12-25, bim-ootb `lf/toolbar-report-label` (local, held, not shipped): `erp/idempiere.html` gains a lazy module map for toolbar features (`_tbMods` / `_tbLoad`), a field `_curQ.noQuery` on the tab's current query, and one more boot overlay (`AdPrintFontOverlay`); three modules were missing from `erp/modules.json` and are declared. Its first cut also built a table name at run time (caught by W-RATCHET-GATE, rewritten as three literal statements).

### STATUS — X (the builder appends here)
- **2026-12-30: J1 to J3 ✅ merged (bim-ootb #4445 → main `a8f2dd5ef`); built 2026-12-25, the `layer` column and the two ratchets applied on the merged tree.** `erp/modules.json`: `layer` on 270 of 367 module rows and on the page's 3 inline rows (engine 47 with those three · model 31 · callout 28 · process 66 · overlay 32 · plugin 68 · dev 1; 97 rows have none: infrastructure, counted `layer_undeclared`). `CF_EngineLiteral`, `q @engine-literals`. Build line: `§CODE_DICT_ENGINE engine_files=45 engine_table_literals=109 legacy_hardcode=0 ours=0 uncited=109 lists=12 layer_undeclared=97`. `§AD_ALIGN_CENSUS engine_files=45 literals=109 by_file=ad_callout.js:19,ad_detailpane.js:1,ad_display.js:2,ad_parser.js:10,ad_rule.js:2,ad_sorttab.js:1,ad_toolbar.js:21,crud_core.js:6,crud_overlay.js:19,idempiere.html:28 lists=12 same_as_second_read=Y classes=uncited:109 planted=7/7 red=1/1 layer_undeclared=97 verdict=PASS`. Two GATING ratchets: `erp_engine_table_literals` 109, `erp_engine_table_literals_uncited` 109.
  **The baseline is 109, not the 108 of 2026-12-25:** the parity lane's eleven new files were given their layer by the same rule (engine: `ad_dialog`, `ad_helpwindow`, `ad_labels`, `ad_messagebox`, `ad_sorttab`, `ad_tab_context`, `ad_treetab`, `create_from` · model: `ad_printformat` · none: `ad_theme_icons`, `create_from_statement`), and one of them holds the guard's first catch: `erp/ad_sorttab.js:30` compares `d.table === 'AD_PrintFormatItem'`, legacy's own hardcode (`ADSortTab.java:434`). The parity lane was told the names, the numbers and the line the same day; it cites the line on its side (the file is theirs) and confirmed the layers.
  **Open:** J4 to J7 · `create_from_statement.js` is a per-table form registered on a hook: the list of layers has no word for it.

## Y — PROMISES: what another layer relies on, as rows; and a change gate that blocks   (owner 2026-12-27: *"How do we elegantly organize all this?"*, then *"Go ahead"*; Y1 and Y3 built, Y2 not: STATUS — Y)
**The incident (Modeller lane, bim-ootb #4387, 2026-12-26, measured).** A change to which grid lines a building gets (Hospital: 30 lines wing by wing, ids `gn…`, in place of 124 page-square ones, ids `gx…` / `gy…`) was merged with `check --ci` 25 / 25, `broken` CLEAN and `contract` PASS. It broke three things no gate asked:
W-GRID-STEP-COST (read `G.xs` on Hospital) · `edit_cli --lines` (called Hospital's lines "app-default") · **the published AI Proposer Guide** (two of its eight commands, G1 and G2, name Hospital's `gx38` and its 124 lines; live, the tool answered "no grid line gx38").
Mended 2026-12-27: `edit_cli` keeps the page-square lines the guide names, `--wings` asks for the others. **And the same run showed an older break nobody had seen:** on the commit BEFORE that change four more of the guide's commands (G3 to G6) already fail on the repo's own files: their numbers went stale when the file's structure became held (the guide prints "6 moved elements against 7362", the tool says 7 against 14,400). W-PROPOSER-GUIDE runs against the live site, on no schedule and in no gate.
The first two were found by running the impact list by hand, the third only after the merge, when the owner asked "is it breaking previous buildings". The owner's words on it: *"Breaking, impact another layer is big concern. How it bypass WITNESS and JASAD markers?"*
**Why every gate was right and blind:**
- The dictionary tracks tables, writers and the shared object's fields. No table, writer or field name changed. What changed was the VALUE a function hands out (which lines, which ids), and who relies on a value is written nowhere.
- `impact --changed --run` (R7) listed 45 witnesses, ran 0 (none in `tests/ci_fast_tier.json`), printed `verdict=INCONCLUSIVE`, and gates nothing (⛔ G1). The two that would have caught it, W-EDIT-CLI and W-PROPOSER-GUIDE, were among "35 more that only name the file".
- CI's fast checks run no browser witness; all three breaks show only in a page.
- A side finding of the same day: started by hand from the wrong folder, three old witnesses answered `Cannot find module 'playwright'` and were first reported to the owner as a missing module. They pass (7 / 0, 7 / 0, 6 / 0) with the repo's own module path (`tests/node_modules`).
**The principle:** a change is safe when everything that relies on the changed value has been asked. A promise to another layer is a ROW with its witness, as a table's writer is a row; the gate reads the rows.

### Y1 — The change gate blocks on what it could not run   (READY; first; small; answers ⛔ G1 for the pull request, not for `bump.js`)
- `impact --changed --run` writes one record per witness it is given a verdict for: `logs/witness_runs/<witness>.json` `{commit, tree, verdict, line, when}`, written by the runner (Y3) whenever a witness is run, by a person too. `tree` = the hash of the changed app files, so a rerun after an unrelated merge of main still counts.
- New verb `impact --changed --gate`: every `PROVES` witness of the change, and every witness of a promise row of a changed owner (Y2), must have a record for this tree with PASS. One missing or not PASS: `verdict=BLOCKED`, exit 1, and the list of commands to run. Browser witnesses are not run by the gate; they are asked for.
- Where it bites: the pull request text must carry the `§IMPACT_GATE` line (the JASAD rule, line 5: "ask before you write, and paste the answer"); CI checks only that the line is there and says PASS for the head tree. CI does not run the browser witnesses.
- A known red is not a block: `tests/known_red.json` `{witness, since, reason}`, each row with a reason, listed in the gate's output every time, and a ratchet on its count (it may only fall).
- **Witness (W-IMPACT-GATE):** a change with an unrun PROVES witness = BLOCKED · the same after the run = PASS · a merge of main that touches none of the change's files keeps PASS · a stale record (the file edited after the run) = BLOCKED · a known red is listed, not hidden. Red: the gate with records switched off must BLOCK.
- Cost, to measure before shipping: the Move Grid change of the incident had 10 PROVES witnesses (6 browser, about 25 minutes two at a time). If a typical change is far above that, the gate asks for PROVES and promise rows only, never for "names the file".

### Y2 — Promises as rows: `CF_Promise`   (READY after Y1; the table of what others rely on)
- One file per app beside `questions.json`: `<app>/promises.json`, rows `{promise, owners: ["file fn", …], relied_on_by: […], witnesses: […], tier: fast | browser | live}`. Read into the dictionary as `CF_Promise`; `q @promises-of <file>` and `q @promise <word>`.
- A promise is a value an outsider or another layer was TOLD: a published command and its numbers, a tool's output shape, the ids of a building's lines, a file format we write. Not every function result: only what is printed in a guide, read by another app, or named in a saved project.
- `impact` joins it: a change to a function in `owners` pulls the row's witnesses into the PROVES list, whatever their header says. `advise` shows the row on save ("3 promises rest on this function"), `about` finds it by a word.
- First rows, the ones this incident names: *a resident's grid line ids and count* (owners `bonsai_grid.js layOwn`, `str_walker_bridge.js swbGridSpec` / `swbWingSpec`; relied on by the AI Proposer Guide, `edit_cli`, W-GRID-STEP-COST; witnesses W-PROPOSER-GUIDE, W-EDIT-CLI) · *`edit_cli`'s JSON shape and exit codes* (relied on by the guide; W-PROPOSER-GUIDE) · *the numbers the guide prints* (owners: the edit report, the gate, structure held; W-PROPOSER-GUIDE).
- A published page that prints a command adds its row in the same pull request; `code-facts new promise` writes the row (letter E's pattern).
- T1's `@answers` is the same idea inside the code (who produces a fact); a promise is its outward face (who was told). One reader for both when T1 is built: decided there, not here.
- **Witness (W-PROMISES):** every row's owners and witnesses exist · a change to an owner lists the row's witnesses · a row whose witness is gone fails · red: the incident replayed on a fixture (an owner changed, its promise witness unrun) is BLOCKED by Y1.

### Y3 — One runner   (READY; small)
- `code-facts run <witness>`: sets the module paths (`tests/node_modules`, the puppeteer the harness uses), the browser, a private dictionary, two browsers at most, reads the witness's own `§` verdict line, writes Y1's record. A witness that dies on a missing module prints `verdict=NOT_STARTED reason=…`, never a FAIL of the code under test.
- **Witness:** the three Playwright witnesses of the side finding start from any folder · a missing module is NOT_STARTED · the record is written.

### STATUS — Y (the builder appends here)
- 2026-12-27: spec written by the Modeller lane's session at the owner's "Go ahead".
- 2026-12-27 **Y1 + Y3 BUILT, bim-ootb #4393 (check it merged)** at the owner's *"proceed as pointed out"* (his answer to the advice "lift the pause for Y1 only, first"). `devtools/code-facts/gate.js`: `impact --changed --gate` (PASS / KNOWN-RED / MISSING / STALE / NOT-PASS, `§IMPACT_GATE … verdict=PASS|BLOCKED|NOT-JUDGED`) and `code-facts run <witness…>` (module folders on NODE_PATH, `WITNESS_GATE=1`, a missing module = NOT-STARTED, the record carries `tree`). Records are `witness_kit/results.js`'s own (`~/.cache/bim_witness`), not a new `logs/witness_runs/`: the store was already there. `tests/known_red.json`, 4 rows, `max` 4.
  W-IMPACT-GATE `pass=10 fail=0 verdict=PASS`. The incident replayed on the repo (one line of `bonsai_grid.js layOwn`): `need=6 pass=0 known_red=1 missing=5 verdict=BLOCKED`.
  **Stale figures (owner 2026-12-27: *"Good if tracking such stale figures can be done by JASAD. If not it's ok."*):** done for the published guide: `witness_proposer_guide.js` carries a PROVES line for the six files its figures come from and a `--local` mode (this checkout in place of the live site; run through the runner: `pass=3 fail=5`, the five known stale ones), so a change to one of those files makes the gate ask for it. It is a row of `known_red.json` until the guide is re-measured.
  **Left of Y1:** CI does not check the `§IMPACT_GATE` line in a pull request (tell the live sessions once, then one step in `ci.yml`) · the count of known reds is checked by the witness against `max`, not by `code-facts ratchet` · `tree` is the changed files with a named function, so a change in a file the dictionary does not read (a test, a page's inline script) has no tree · W-CF-QUERY fails Q7 and Q12 when started with `CODE_FACTS_DICT` set (the same on main; CI's own run passes): the runner should clear it for that witness or the witness should set its own.
  **Left of Y3:** the runner starts one witness at a time; "two browsers at most" is not built. **Y2 (promises as rows): not built**; the PROVES lines above are its stand-in for the guide. The lane is PAUSED by the owner since 2026-12-24; the order for the return is his. Advice: Y1 before B1b, because it would have stopped the merge on its own.

## Z — THE MODEL LAYER AND THE PAGE: the writes the dictionary does not see   (measured 2026-12-25; specs, nothing built)

**The issue.** The Code Dictionary answers "who reads and writes table X" from SQL text. The ERP saves the way `PO.save()` does
(`PO.java:2421` → `saveNew` `:3520` / `saveUpdate` `:3050`): `trx.insert('fact_acct', …)`, `ML.save(trx, 'c_invoice', …)`. No SQL
string holds that table name, so `q @writers fact_acct` does not name `erp/model_post.js`, the file that posts. The page
`erp/idempiere.html` keeps its code in inline scripts, which are not read at all. The writers contract (`<app>/questions.json`, a
CI gate) is green over what it cannot see. Found by review W2 (F3, F4) and by X (`"Found, not mine"`).

**Measured on bim-ootb main `8732e49ea`** (by the parser and the scopes; probes and logs `~/.cache/jasad_s27/z0/`).
| What | Count |
|---|---|
| calls that read or write a table with no SQL text | 2,913 in 144 files: **977 write** (100 files) · 1,907 read · 29 a new record whose save is not tied |
| of the 977 writes, the table is | named 832 (a literal 797 · a variable with one literal, outer scope 30 · a list of literals 5) · a parameter 89 · run-time 56 |
| of the 1,907 reads | named 1,832 · a parameter 49 · run-time 26 |
| the direct calls again, by tokens (the independent side) | `trx.` insert 52 · update 353 · del 43 · get 1,178 · find 504 · committed 7: the same as the parse |
| table → writer-file pairs those writes give | 325 on 171 tables; the dictionary lists 24 of them today |
| not declared in `questions.json` | **300** (293 without the pairs that rest on a document action only): erp 281, viewer 8, common 4; 105 tables need a new line |
| tables with no ERP writer listed today that have one | 97 (`c_payment`, `m_transaction`, `m_costdetail` …) |
| `fact_acct` | today 4 files; missing `erp/model_post.js` (`:1257`, `:1306`), `erp/model_match.js` (`:211`), `erp/model_order.js` (`:306`, `:335`) |
| column names a call carries as a literal | 901 calls judged, 1 name the table lacks (`erp/model_trade.js:262` `m_storageonhand.m_warehouse_id`) |
| pages with inline script, five folders | 23 pages, 87 scripts, 23,785 lines (`modeller.html` 8,664, `idempiere.html` 8,153); 35 declared in a manifest's `inline` |
| SQL in them, judged by the dictionary's own `build()` | 302 statements (exact 245, partial 5, dynamic 39, unknown 13, diff 0); 16 new handle names; 7 undeclared table → page pairs |

The first text count said 376 writes: it looked for `trx.delete`, and the method is `trx.del`. The numbers are a floor: 207 calls hand
a transaction and a table name to a function the probe did not follow; at least 17 of them are saves (`P.PSTK.saveEx`, `PAY.saveRow`, …:
a function under a second name, or `.apply(m, arguments)`).

### Decided (session, under the owner's standing line; do not re-open)
- **(i) The SAME table.** These calls are rows of `CF_TableAccess`, with one new column **`Via`**: `SQL` · `DictSave` · `Model`. The
  question is "who writes C_Payment"; an iDempiere developer does not ask by which road. `q @writers`, `impact`, the hover, Find All
  References, the touch panel, `window-of` and the ERP window read this table already and gain the rows with no code. A table of
  their own would make every one of them ask twice. `Mode` stays `R` / `W`. `DbHandle` is the METHOD (`Trx.insert`, `ModelLayer.save`,
  `PO.get`), not the text as written: 106 spellings become the few methods they are.
- **The text of the row is the engine's.** As G2a: a call becomes a statement unit through `DictSave.sqlOf(…)` (a read: `SELECT * FROM
  <table> WHERE <literal keys>`) and the existing path judges it. So a wrong column name is `UNKNOWN no_column` at build. This is worth
  more here than in SQL, because the layer is quiet: `ws_kernel.js` `applier` drops a field the table lacks, and `Trx.find` catches the
  SQL error and answers no rows.
- **The methods are EXTRACTED, not listed.** A function whose PARAMETER reaches the table argument of `Trx.prototype.insert / update /
  del / get / find / committed`, or the `table` of an op object (`{ op_type: 'CRUD_…', table }`), is itself such a method. Read by that
  rule from three definitions: `erp/model_layer.js` (`Trx`, and `save` `saveEx` `saveReplica` `saveReplicaEx` `remove` `removeReplica`
  `processIt` `runWorkflow` …), `erp/ad_process.js` `PO_HELPERS`, `erp/ad_callout.js` `makePO`. `newRecord` / `po` give a record
  handle: a write only where that handle's `.save()` / `.saveEx()` / `.deleteEx()` is tied, else counted `handles_open=`. The same rule
  inside one file ties its local helpers (`function put(trx, table, f)`: the caller that names the table is the writer, as for `DictSave`).
- **What makes a receiver a transaction** (stated on the row, in `Why`): it is made by `new …Trx(…)`, or a tied call hands it one, or it
  is called `trx`. A model-layer name (`ML.save`) counts when an argument is a transaction. The table is the argument right AFTER it.
  By name because `CF_Call` ties only 9 of these calls: `ML` is mostly a factory parameter, a function (`ML()`) or a
  member (`ctx.docAction` in a plugin).
- **(ii) A run-time table name stays `DYNAMIC`, in two kinds, never guessed.** `Why = parameter`: a helper; its callers are the rows
  (89 writes). `Why = run_time`: the generic engine itself (56 writes: `ws_adinterface.js`, `idempiere.html`, `model_layer.js` …). This is
  the AD-LAYER LAW working, not a fault: the line says `engine_writes=56`, and `q @run-time` lists them. They are NOT in
  `code_dict_dynamic` (that ratchet means hand-written SQL).
- **The old numbers keep their meaning.** `§CODE_DICT` and its ratchets count `Via` `SQL` / `DictSave` only; the model rows have their
  own line `§CODE_DICT_MODEL`. Otherwise `code_dict_dynamic` and `code_dict_handles` turn CI red for work nobody did.
- **A document action is listed, not declared.** `processIt` / `runWorkflow` write the document through its own model class: a `W` row, but
  the contract does not ask the caller to be an owner (7 pairs). As in legacy: a button that completes an invoice is not a writer of `C_Invoice`.
- **(iii) The contract in four steps** (Z3): reported → frozen in ONE commit → judged → the editor's warning. One commit, because
  `erp/questions.json` is in the ERP worker's version key (`manifest_source.js` `SW_KEY_SKIP`, read, not run): every edit makes ERP
  users fetch again once.
- **(iv) An inline script is a module of its page.** `CF_Module.Name` = `erp/idempiere.html#inline4` (the manifest's own name and
  counting), `File` = `erp/idempiere.html`, `Line` = the line in the `.html`. The contract names the PAGE: a block's number moves when a tag is
  added. ONE reader: X's `pieces()` (`scripts/lib/engine_literals.js`) moves to `scripts/lib/page_scripts.js`, and both call it.
- **The hover's index stays what it is.** `devtools/hover/erp_sites.js` / `erp_index.json` hold REGISTRATIONS (338: model 92, validator
  70, process 63, callout 18 + 44 methods + 14 per column, docaction 19, handler 18), not reads or writes. Nothing of it is rebuilt here,
  and no row here says "registered". "What else runs when this file saves C_Order" is a join of the two at the question (Z4).

### Z1 — The model layer's calls are rows   (READY; one PR; no app file)
**Build.** `scripts/lib/model_calls.js` (new): `methods(root)` (the extraction above, one parse per definition file) and `units(ast,
names, methods)` → statement units `{ text, line, pos, fn, call, via:'Model', why }`. `gen_code_dict.js`: `scanFile` appends them;
`stats` kept per `Via`; `Via` in `tablesOf`, `EMPTY_COLS` and the window sheet; the line. `scopes`: take the trap below from
`global_binding.js` if it has it. `queries.json`: `@writers` / `@readers` show `Via`; `@run-time` shows `Why`.
`judgeWriters` skips `Via = Model` for now and says so (`model_not_judged=<pairs>`).
**Line:** `§CODE_DICT_MODEL app= methods= calls= write= read= named= parameter= engine_writes= engine_reads= handles_open=
helpers_followed= not_followed= no_column= model_layer=read|absent`. `not_followed` = a transaction and then a known table name
handed to a function the rule did not tie (207 in the probe, before a builder removes `newPO` and `copyValues`, which write nothing).
**Witness W-CODE-DICT-MODEL** (`scripts/tests/witness_code_dict_model.js`), `§CODE_DICT_MODEL_W direct= same_as_tokens= fact_acct=
extracted_same= columns_judged= no_column= old_numbers_same= planted= red= verdict=`:
- **Issue it proves:** the file that posts is not named as a writer of `fact_acct`. **Independent side:** a TOKEN count of
  `trx . <method> (` per file and method, no scopes, no shared code, equal to the rows (today 2,137); and the three sites of
  `fact_acct` typed from the files by hand.
- `extracted_same`: the extracted `ModelLayer` names against its `return { … }` block: a table-taking export missed is named.
- **Old numbers:** `§CODE_DICT` (statements, dynamic, unknown, handles, hand_row_saves) is identical before and after.
- **Planted:** a literal · a variable with one literal · a list in `forEach` · `a ? 'x' : 'y'` · a local helper that lower-cases its
  parameter · an op object · a run-time name; NOT rows: a comment, a string, `Map.get('c_tax')`. A wrong column → `UNKNOWN no_column`.
- **Red:** without the unit rule `model_post.js` is lost · with the old rule for a script's top-level names (eslint-scope leaves them
  untied) the local helper is lost: the probe's own first version failed exactly there. **INCONCLUSIVE:** `erp/model_layer.js`
  absent, no method extracted, or 0 calls.
**Neighbours to run:** W-ADVISE, W-BROKEN, W-TABLE-CONTRACT, W-CF-QUERY, the `witness_code_dict*` set (the editor's `unknown-column` line
appears at once for `model_trade.js:262`: one Information line). **Ratchets:** none of the existing ones may move. New, reported only: `model_calls_not_followed` (down). `engine_writes` is printed, no ratchet.
**Deletion budget:** nothing to delete; about 150 lines in the new file, 15 in the generator. A hand list of methods is a defect.
**Guide.** Developer Guide §4: *"A save through the model layer (`trx.insert`, `ML.save`) is a row like an SQL statement: `Via` says which
road, and `code-facts q @writers fact_acct` names the file that posts."* Technical Guide §2 (`Via`), §3 (`parameter`, `run_time`), §4 (the step).

### Z2 — The page's inline scripts are read   (READY after X's J1 – J3 are on main; one PR)
**Build.** `scripts/lib/page_scripts.js` (X's `pieces()` moved, its caller changed) · `listFiles` gives the pages of the four apps, `build()`
scans each script with the page's line offset · `CF_Module` one row per script (`LoadMode` `inline`, `IsInManifest` from the
manifest's `inline`) · the ids are keyed by module, the `File` column by page · `broken_tables.js` `wanted()` takes `.html` · the
contract witness's file pattern takes `.html`. `broken --tables` then judges a page's SQL too.
**A trap met in the probe:** a page is full of UI text, and SQLite reads "Select Role" as a column of nothing (`no_column`, 4 of the 13
unknown). A text that names NO table and has no run-time part is not SQL: the rule beside `syntax`, in `build()`, once. It also takes some of
the 6 such rows the `.js` files give today: measure them.
**Witness W-CODE-DICT-PAGE**, `§CODE_DICT_PAGE pages= scripts= statements= lines_same= sqlrows_calls= prose= planted= red= verdict=`.
**Issue:** the ERP page's SQL is invisible. **Independent side:** for each row of a page, the RAW `.html` line holds the statement's
first words (a plain text read: it proves the offset); the count of `_sqlRows(` by tokens (141). **Planted:** a page with two scripts, a JSON
block (`type` not JavaScript), an `INSERT` in the second. **Red:** the offset taken from the block's start, not the page → the lines
differ. **INCONCLUSIVE:** no page read.
**Ratchets (estimates; the builder measures, then accepts each with the why "JASAD Z2: the pages are read"):**
`code_dict_dynamic` 426 → 465 · `code_dict_handles` 257 → 273 · `hand_written_row_saves` 102 → 103 (`viewer/boq_charts.html:1305`) ·
`code_dict_calls_ambiguous` 380 → 383 · `functions_outlined_pct` 95.9 → 96.0 · parse errors 0. Statements 5,272 → 5,574, unknown 281 → 294
less the prose. **7 pairs would be undeclared** (`qto_cache`, `element_transforms`, `t_selection`, `t_selection_infowindow`, `ad_changelog`,
`c_order` twice in the comm demos): they are declared in the SAME PR, by `--declare`, so the gate stays green.
**Deletion budget:** `pieces()` and the page branch in `engine_literals.js` go; net under 60 lines.
**Guide.** Developer Guide §4: *"The scripts written inside a page are read like files: the row names the page and the line in it."*
Technical Guide §9: the sentence "inline scripts are not read" goes, if it is there.

### Z3 — The writers contract judges the model layer   (after Z1 and Z2; three small PRs, days apart)
1. **Reported (with Z1).** The CI log prints `model_not_judged=293`; nothing is red. `node scripts/tests/witness_table_contract.js
   --app erp --model` lists the pairs. **One information-only message to each live local session** (ListAgents), as in B2: "after step 3 a
   new `trx.insert` / `ML.save` of a table needs its line in `<app>/questions.json`; `node scripts/gen_code_dict.js --app <app> --declare` adds it".
2. **Read by the lane that owns them, then frozen in ONE commit.** Each lane gets its own list and answers one question: is a file there
   that should NOT write that table? Parity: model classes 146, processes 58, engine and page 21, and 4 more · Libero 31 · POS / branch 16 ·
   Viewer `mission_processor.js` 8 · the CLI door `common/door/erp_cli.js` 4 · e-invoice 3 · migration plugins 2. A doubt is written down in that
   lane's file, never fixed here. No answer does not hold it up: extract first, then freeze (G3) records what IS. The commit is `--declare`'s
   output, unedited, taken after the lanes' own open branches are in.
3. **Judged.** `judgeWriters` takes `Via = Model` (one condition goes), and CI refuses an undeclared one. Before the merge each open
   branch is listed with the pairs it would add (`git log --all`), and its session is told once more.
**Witness:** W-TABLE-CONTRACT itself, more cases. **Issue:** a second writer of a table slips in through the model layer. **Planted:** a
copy tree with `trx.insert('<declared table>', {})` in a new file → UNDECLARED, named; `processIt` alone → not asked. **Independent side:**
for step 2, `questions.json` parsed by hand against Z1's rows: 0 pairs in one and not the other. **Red:** step 3 without the
condition removed misses the plant. **INCONCLUSIVE:** no model row in an app that has the layer.
**Ratchet:** `table_contract_undeclared` stays 0 in every step. **Deletion budget:** the skip, its flag `--model` and its message go in step 3.
**Guide.** Technical Guide §5: *"A save through the model layer needs its line too. A document action does not: the document's own class writes."*

### Z4 — In the editor   (READY after Z1; small)
`advise` (`unknown-column`) and `broken --tables` read the generator's rows, so they judge the model rows from Z1 on with the code they
have: this slice proves it, and words the message for a save (`m_storageonhand has no column m_warehouse_id: the save drops it`).
`undeclared-writer` follows after Z3 step 3, never before (it calls `judgeWriters`). New: a saved question `@saves-of <table>`: the writers from
`CF_TableAccess` beside what `erp_index.json` says runs on that save (its `model`, `validator`, `docaction` rows; `sitesOf` in
`erp_hover.js` is the reader). **Witness:** new cases in W-ADVISE and W-BROKEN, `§ADVISE_MODEL judged= planted= false_alarms= red= verdict=`.
**Issue:** a wrong column in a save is dropped with no word. **Independent side:** `PRAGMA table_info` on a database started apart.
**Planted:** a wrong column in `trx.insert`; an `ALTER` that drops a column a `trx.update` names. **Red:** `Via = Model` left out finds
neither. **INCONCLUSIVE:** 0 calls with literal names. Quiet: over the tree today it must say ONE thing (`model_trade.js:262`). **Ratchet:**
none moves. **Deletion budget:** no second rule for columns. **Guide.** Developer Guide §5.5: *"A save that names a column the table does not have is listed: the
model layer would drop it without a word."*

### Order
Z1 → Z3 step 1 (inside Z1's PR) → Z2 (after X) → Z3 step 2 → Z4 → Z3 step 3. Z1 and Z2 do not wait for each other.

### Not in this letter
- `capex/` as a fifth app of the dictionary (its scripts and two pages are not read today).
- The op-log (`commitOp`, `commitGroup`): it takes an op TYPE, not a table, and ends in SQL on `kernel_ops` the dictionary already reads.
- A plugin's `ctx.dict.insert` (2 calls with a literal, both in `bim_document.mjs`) and `soda_core.js`'s own writer object: other APIs, listed in RESULT.
- Which function a call through a member lands on in general (`CF_Call`): a rule for `CF_Call`, not for tables.
- `questions.json` out of the ERP worker's version key: a change to what users fetch, the lead's decision.
- Any edit of an app file. Any call moved to another API.
- What a save changes in OTHER tables through its hooks (`afterSave`): Z4 shows the registrations, it does not follow them.

### STATUS — Z (the builder appends here)
- 2026-12-25: measured, spec written (twenty-seventh session); pasted here 2026-12-30. Nothing built. The parity lane was told the contract plan the same day.

## AA — A TOOL FOR EVERY TASK, IN THE EDITOR   (owner 2026-12-31: *"JASAD supposed to add tooling to assist any task"*; with *"all tutorials are as IDE friendly"*)
**The rule:** a step a developer has to type in the terminal is a gap in the tools. A film shows the editor; it never works around a missing command.

### AA1 — The save move in the editor (dev-side add-on only; one PR; spec before code)
Today: keep the old statement, record why one stays and run the save test are terminal commands. Three commands over the SAME scripts (one implementation each):
- **Code Facts: Keep this save before moving it** (cursor on the line): runs `scripts/dict_save_freeze.js <file>:<line>`; its own FROZEN / REFUSED line is shown.
- **Code Facts: Write this save as a dictionary save**: the `DictSave.<verb>(…)` call built from the frozen row, ONLY for `UPDATE … SET c=? … WHERE k=? [AND …]`,
  `INSERT [OR REPLACE|IGNORE] INTO t (cols) VALUES (?…)`, `DELETE FROM t [WHERE k=? …]`; before editing, the engine's `sqlOf` of the new call must equal the frozen
  statement, else it refuses and says why (the tooling never guesses). The edit is one undoable editor edit.
- **Code Facts: Prove the moved saves**: runs `common/tests/witness_dict_save.js`; each FAIL is a Problems row at the line it names; on "left beside a moved one" a
  quick fix **Record why this save stays** (asks the reason, runs the freeze with `--rev HEAD --stays`). The verdict line is shown, never the exit code.
**Witness W-SAVE-MOVE:** the call built from EVERY frozen row of `common/tests/dict_save_sites.json` gives back that row's statement and the call a person
wrote for it (X of N; a row outside the three forms is counted as refused, never guessed) · red: a value written inside the SQL is refused, and no edit is made
with no kept row. End to end = the commands run in the real VS Code by film 11's rehearsal (`§STEP` lines).
**STATUS AA1, 2026-12-31:** ✅ built and proven, bim-ootb #4480 (issue #4479; check that it merged). `§SAVE_MOVE_W pass=6 fail=0` · `rows=111 built=55 refused=56 same_as_the_hand_written_move=55/55`
(refused = prepared statements run in loops) · 29 of 29 witnesses that name a changed file PASS · film 11's take ran all of it in the real VS Code, 38 of 38 steps. Added on the way: a test that stops before
its verdict says why; the message starts with the verdict. **Watch:** once in four editor runs the proof ended with no verdict line, cause not found.

## AB — THE CONDUCTOR'S DESK: every lane on one page, so that no session has to remember the project   (AB1 + AB2 ✅ built 2026-12-31 on the owner's *"yes"*; AB3, AB4 after some days of use)
**Owner:** *"JASAD becomes a main orchestra conductor, as it has to eventually house all in a good working IDE framework … overcome the constraints of context, and disparate session promptings."*
**Measured that day (origin/master):** 854 live prompt files, about 25 touched often in 14 days; 31 resume keywords, each a hand-written pointer; a session-start hook already prints the open CI reds.
**Principle:** the conductor holds a TABLE, not the content. What a check or a hook can enforce is not left to a session's memory.
- **AB1 the register** `prompts/lanes.json`, one row per lane: keyword · prompt file · folders it owns · state (active / parked / closed) · next item · the one question for the owner. A script adds
  what git and gh know (last commit, unmerged branches, open PRs, reds) and prints one page. Typed by hand: only what cannot be measured.
- **AB2 the notes reach the session by themselves.** One notes file, a row per finding (lane · date · from · text · open / done). The existing session-start hook prints the open rows, so
  "resume 2D" shows what others left for 2D without anybody repeating it.
- **AB3 one form for a resume block**, at most 60 lines: state · next · open question · do not touch. A check counts the lanes that do not have it (a ratchet: down only).
- **AB4 in the editor:** *Code Facts: Lanes*: the page as a list; a click opens the prompt file; "who owns this file" from the folders column.
**STATUS AB1 + AB2, 2026-12-31:** `scripts/lanes/lanes.js` + `prompts/lanes.json` (31 public lanes; lanes that name a client: a private register on the owner's machine, never in a repo).
`§LANES_W pass=16 fail=0 lanes=31 file_on_main=30/31 not_on_main=cw verdict=PASS`. Installed by `lanes.js install` to `~/.local/share/bim-lanes/` (a hook must not run from a checkout: its branch changes).
- **The page:** `node ~/.local/share/bim-lanes/lanes.js page`. **A note:** `… note <key> --from <who> "text"`; **done:** `… done <id> --by <who> "what was done"`. The notes file is append-only.
- **Decided while building:** the hook is on the PROMPT (`UserPromptSubmit`), not on the session's start: at the start nobody has said which lane it is. "resume 2D" gets that lane's row and open notes; any
  other prompt gets nothing. The "next item" is NOT typed in the register (it would go stale beside the resume block); measured instead: last change on main, newer work on a branch, open pull requests.
- **First finding:** `resume cw` reads a file that never reached master (branch only). First count of "newer on a branch" said 14; 6 were merges with main's own text; the rule now compares the file: 8.
- **Left:** after a merge that changes `prompts/lanes.json` run `install` again · copy the public notes into the repo at a close (the trail stays open) · a live session is told by a message too.

- **AB5 the memory check** (owner 2026-12-31: *"review your memory or context retention … Recommend changes to avoid rot"*, then *"let's try that"*). **Issue:** memory only grows; nothing says when a note is lost, contradicts or points nowhere. `scripts/lanes/memory_check.py` counts, over the session's
  memory folder: notes · notes no index names (lost) · links to a missing file · `[[links]]` to no note · bytes loaded at every start (index + the two CLAUDE.md) · longest index line. Each number is compared with the last accepted one, kept beside the desk; it may fall, not rise. `--accept` writes lower
  numbers only; `--accept-higher <count> "why"` is the one way up, and its reason is kept. It reads, never edits. Red control: a temporary copy with a planted lost note, dead link and longer line must FAIL. An empty folder = INCONCLUSIVE. Run at every close. Not judged by it: two notes that contradict each other (a reader's work).
- **AB6 the work-folder maker.** **Issue:** the recipe for a sparse bim-compiler folder was a note; read, half followed, and a commit was refused (2026-12-31). `scripts/lanes/tree.sh <name> <new branch> [paths …]` makes `/tmp/wt-bc-<name>` from `origin/master` with the paths asked for, `pom.xml` and every module `pom.xml`
  names. It refuses an existing folder or branch by name, never forces. Witness: a folder made, every module present, removed again.
- **One note per subject:** notes on the same subject are merged into one, the newest word first, with what still holds of the older ones; the old notes move word for word to `memory/archive/`. Nothing is deleted.

**STATUS AB5 + AB6, 2026-12-31:** built. `§MEMORY_W claims=7 failed=0 verdict=PASS` (five planted faults caught, an empty folder not judged) · `§TREE … modules=10 missing=0 … verdict=PASS`, a second folder of the same name REFUSED. First pass: notes 507 to 462, lost 88 to 0.
- **Left:** run it by itself at a close (a line in the desk's page) · the CLAUDE.md split by lane (a shorter draft goes to the owner first) · AB3 for the lanes' own hand-over blocks.

- **AB7 to AB11, from the tenth close (2027-01-01 night; specs of one line each, nothing built; each is a rule that was broken or paid for more than once, so it becomes a tool):**
  - **AB7 a generated file never conflicts.** `internal/APP_SURFACE.md` conflicted on every second pull request of one evening (six times), because every branch regenerates it. A merge driver for the generated files (`APP_SURFACE.md`, the help indexes, `revit_lens.json`, `ratchets.json` by measuring): take the base's copy, run the generator, stage. Witness: two branches that each change a Viewer line merge without a hand.
  - **AB8 a branch that joined a branch that was squashed.** Tell it before the merge: `tree.sh`'s sister for bim-ootb that, given a branch and the head it had joined, sets the branch's own files on a fresh branch from main (`git diff <joined head> <branch head> | git apply --3way`) and lists what is left to regenerate. Done by hand for `modeller/schedule-category` (25 conflicted files became 1).
  - **AB9 the landing in one verb.** Open the pull request, wait for the bot's merge, start the deploy the bot's merge does not start, read a changed file back by a word in it (the site serves files without their comments, so a hash never matches), start `main-watch` when main's head is ten minutes old. A draft pull request is not taken by the bot after "ready". Done by hand seven times in one evening.
  - **AB10 the gate says what it cannot judge.** `impact --changed --gate` answered `changed_files=0 … NOT-JUDGED` for a change under `capex/`: the folders the dictionary does not read are named, with the witnesses that name the changed files. And run records are kept by witness name for the whole machine: a run in another folder turns a PASS here STALE; key them by tree as well.
  - **AB11 one door for heavy jobs, with a queue that is fair.** Each session made its own `one.sh`; with five builders and the directing session a job waited up to 12 minutes for a door while another builder held two. One tool, a slot per job, a limit per builder, the wait told in its log. Also: `flock <lock> <command>` hands the lock to every child (a server started under the pilot lock held it for ever): the door and the pilot scripts use `flock -o`.
  - **From the cabling lane's note [3697812]:** `scripts/split_verify.js` did not see a move-only split put an OLDER function back, because the file was changed outside the split's own list: it must compare every function of the moved files with main's at the split's base, not only the listed ones · `witness_kit/no_drawing.js` (a page test that reads values switches the drawing off: 10 minutes without a verdict became 37 s) is to be the default of the Modeller's page tests that judge no picture.
**Order:** AB1, AB2, AB5, AB6, AB3, AB4. **Does not do:** start sessions, decide for a lane, or replace `AGENT_QUEUE.md` / `INDEX.md` before their open rows have moved in.

## AC — PAGE MARKS: an old page says so itself, and names what to read (owner 2026-12-31)
**Owner:** *"when u go thru old present docs, you may mark some as 'no longer watched since..' or 'read this instead / also' markings. This way, content can also organically evolve."*
**Issue:** 95 pages; those that are history say it in different places and words, or not at all; a reader cannot tell a kept page from a left one.
**Shape:** one table, `hooks/page_marks.yml`, a row per page: `since` (no longer watched since this date = the last day its text was brought up to date, taken from git, never later) · `instead` (pages to read in its place) · `also` (pages to read with it) · `why` (one plain sentence).
`hooks/page_marks.py` puts the mark at the top of the page when the site is built; nothing is typed into the page, nothing is deleted, its address stays. A row for a page that is gone, a target that is gone, a page naming itself, a `since` later than the page's last commit, or a row that says nothing STOPS the build.
A translated page gets the mark in English and the log says so. A page being worked on again loses its row in the same pull request.
**Evolving:** `python3 hooks/page_marks.py --due [days]` lists the unmarked pages whose text has not changed for that long (90): each is read, then brought up to date or marked. The sweep (START HERE, item 6) works from that list.
**Witness** `scripts/tests/witness_page_marks.py` (W-PAGE-MARKS), on the built site: every row's page shows its mark once with working links; no other page shows one; red: five bad rows are each refused.

## ⛔ OWNER ITEMS (specced so that a "yes" starts the work; nothing is built before the answer)
- **G1 the gate runs the impact's witnesses.** Today `scripts/bump.js`'s touch gate runs the changed file's OWN witnesses, new
  failures only, 10-minute budget (§F.33). With A3 it could also run the witnesses of files that READ what the change WRITES.
  Cost: longer bumps for everybody. Proposal: `PROVES` witnesses only, inside the same budget, the rest listed as "not run".
- **G2 — ANSWERED FOR THE PILOT (owner 2026-12-22: "Yes"): section G2a above; widening is the open part.** Original text: a declaration generates the code that runs. E1 writes a skeleton a person finishes. The next step is a declared table
  access (`questions.json` line → the read / write function itself). It ships to users, so it is the owner's; it is also the day
  "DSL" is the plain word for JASAD (`CODE_ARCHITECTURE_DESIGN.md` PART G DECISIONS, "Is this a DSL compiler?").
- **G3 a released add-on.** `node devtools/vscode/pack.js` already makes `code-facts-0.1.0.vsix`. A GitHub release makes
  the tutorial's first episode one download. Outward-facing: needs his go and a version rule.
- **G4 one loader for the browser seat.** In place of the bookmarks; touches shipped plugin files (bump + ERP parity gate).
- **G5 tutorial languages.** The film builder is English only; the narration pipeline has five languages (`prompts/FILM_NARRATION.md`).
- **K3 a personal token for the auto-merge step** (the clean cure of P1; only the owner can create it): a fine-grained token, this repo, contents + pull requests write, saved as a repo secret, then one line in `ci.yml` uses it instead of `GITHUB_TOKEN` for `gh pr merge`, and the heal (K1) becomes a backstop.

## STATUS (the builder appends here: item, ✅ + witness line + PR, or ⛔ + the one question)
- **A1 ✅ `CF_Witness` / `CF_WitnessProof`** (bim-ootb #4200, PR #4201 → main `c46d63a97`). `§CODE_DICT_WITNESS_W witnesses=1895 proofs=3317 proves=51 names=3266 bad_path=0 same_as_proof_map=Y(83/83) planted=4/4 red=2/2 verdict=PASS` (re-run on main). The three dictionary witnesses still PASS (STATE, OUTLINE, CALLS), PANEL / DICT / PROOF_MAP / CF_QUERY / CLI PASS. **Against the spec:** one reader of `PROVES:` = `gen_proof_map.js` now exports `provesIndex()` (the loop it had inline) and the dictionary calls it; `gen_proof_map.build(root, app, { runs: false })` skips the last-run lookup (W2 compares rows only). **Measured:** 29 witness files carry a header `PROVES:` line (45 lines) before this PR; the spec's 89 counted `PROVES:` anywhere in the text (prose such as "THIS PROVES OR DISPROVES:" is not a PROVES line). `q @proofs-of viewer/grid_drag.js` answers 0 rows: no test names that file under the proof map's rule. **Limit:** NAMES rows are per app module (`CF_Module`); a PROVES row may name any existing file (`CF_Module_ID` null outside the three apps).
- **A2 ✅ `code-facts impact <file> <function>`** (#4201). `§CODE_IMPACT_W functions=9/767 rows=1506 backed=1506/1506 dropped=0 summarised=4 planted=3/3 red=4/4 verdict=PASS` (re-run on main). Lib `devtools/code-facts/impact.js`; add-on command `codeFacts.impactHere` posts the same rows as the terminal (I4, 218 rows). **Against the spec:** a ninth column `LastVerdict` (filled on `proved by` rows, read live) · the 40-reader summary applies to a TABLE as well as a field (the same reason: `element_transforms` has 203 reader functions) · the population adds the writer of the most-read table so a summary row is always judged · a table name built at run time stays a level-1 row and is not followed. **Limits:** as the help says (a function passed as a value, an event handler, a run-time table name have no row); two functions of one name in a file: `--line` picks one.
- **A3 ✅ `impact --changed [--base origin/main]`** (#4201, in W-CODE-IMPACT I5): a temp git repo, a line changed inside `f` lists `witness_b.js PROVES no run recorded`; a line in no function gives `§IMPACT_CHANGED functions=0 witnesses=0 … verdict=LISTED`; a change made after the dictionary was built is refused, `stale, run dict`. "Of this tree" = the dictionary's HEAD is HEAD AND it was built after the last change of every changed file. Runs nothing (G1 stays the owner's).
- **Found, not mine:** `devtools/vscode/code-facts/tests/witness_codefacts_activate.js` throws on main `241a51d3c` (`extension.js:91 tiedHere`, a stub document without `uri`, G13 code); not a CI check. Handed to the lane.
- **B1 ✅ `code-facts dict` honours a private output path** (bim-ootb #4202, PR #4205 → main `db78efdb3`). `gen_code_dict.js` writes `lib/code_dict.js` `dictFile()` (`$CODE_FACTS_DICT`, else the shared file) or `--out`; `code-facts q` reads the same file. W-CODEFACTS-CLI: `§CODEFACTS_CLI_DICT_OUT env=Y out_flag=Y q_reads_it=Y (226 rows) shared_unchanged=Y` · `§CODEFACTS_CLI_DICT_OUT_RED default_path_writer_detected=Y` · `§CODEFACTS_CLI verbs=10 same=10/10 help_rows=17 pure=Y isolated=Y dict_private=Y red=3/3 verdict=PASS` (re-run on main `db78efdb3`). **Against the spec:** the red runs a default-path writer under a FAKE home (the old behaviour cannot be run without replacing the real shared file). **Also in #4205:** A had added the live `LastVerdict` to `q --json` rows, which broke W-CF-QUERY Q12 on main `c46d63a97` (not a CI check); the column is now added to the printed table only: on main `db78efdb3` `§CF_QUERY … cockpit=4/4 … verdict=PASS`.
- **B2 ✅ modeller + ERP writers contracts in CI** (#4205). On the runner: `§TABLE_CONTRACT app=viewer … declared=107/107 … verdict=PASS (seconds=20)` · `app=modeller … declared=67/67 … verdict=PASS (seconds=18)` · `app=erp … declared=201/201 … verdict=PASS (seconds=17)` · `§TABLE_CONTRACT_CI apps=3 verdict=PASS`. Red (local): a scratch `modeller/zz_scratch_writer.js` writing `_px_drop`, `git add`ed → `UNDECLARED writer: modeller/zz_scratch_writer.js writes _px_drop …`, `undeclared=1 … verdict=FAIL`, exit 1 (removed after). **Decided:** ERP stays in CI: the 10 s limit of `tests/ci_fast_tier.json` is the fast tier's per-witness rule; the contract has its own step since G-4 and the viewer alone already took 20 s there; the three cost 55 s. The live sessions (RVT, the resume-prompts / CW one) were sent the one notice through the lead before the merge.
- **D1 — the question was answered** (owner 2026-12-20: *"Yes you may improve the Ninja that way. But I thought a read only is governed at AD Table level as a View?"*): read-only comes from `AD_Table.IsView` as in legacy (`GridTab.java:155`); built in the generic engine, its own PR (status follows).
- **C1 ✅ `code-facts ratchet` + ONE baseline file** (bim-ootb #4206, PR #4207 → main `307bd8f6c`). Re-run on main: `§RATCHET ratchets=13 measured=11 not_measured=2 same=11 better=0 worse=0 failed=0 no_baseline=0 verdict=PASS` · `§RATCHET_W ratchets=13 measured=11 not_measured=2 same=11 better=0 worse=0 planted=2/2 red=4/4 verdict=PASS`. Baselines (measured on the PR tree over main `c46d63a97`): phantom 137, untied 0, parse_errors 0, undeclared 0, viewer boot eager 4,245,278 / boot fetch 6,771,145 (pointed at `scripts/boot_weight_baseline.json`: ONE baseline, the one CI's `boot_weight --check` reads), witnesses with a PROVES line 32, functions outlined 20,217, F-2 start-up bytes viewer 6,592,469 · modeller 2,136,747 · erp 6,304,373 (from `code-facts cost`, 1 %: boot_weight's own margin), F-2 heap per million vertices and §INIT time `manual:` → NOT MEASURED. **Against the spec:** a line also carries `read` (the regex that takes the number from the command's output) and `sum` (add every match: the three apps' `undeclared=`); a baseline with no value yet is `NO BASELINE` and the line says INCONCLUSIVE until `--write`. **Limit:** the F-2 cost ratchets need VS Code's TypeScript (`deploy_cost`): on a machine without it the command prints no number and the ratchet FAILS (never 0).
- **D2 ✅ `scripts/dev.js` builds the dictionary** (bim-ootb #4210, PR #4211 → main `18fc1615c`). Step D2b: `dictFile()` built when missing or stale (another HEAD, or a tracked viewer / modeller / erp / common `.js` newer than it): `§DEV_DICT built why=missing|stale-head|stale-files ms=` · `§DEV_DICT skipped=fresh` · `--dry-run`: `would build`; a shared dictionary built from ANOTHER tree is never replaced (`skipped=another-tree` + the fix); `§DEV steps=6`. W-DEV-START with its own `$CODE_FACTS_DICT`: `DEV9-dict-built OK` · `DEV9-dict-fresh OK` · `DEV9-dict-touched OK` · `DEV9-dict-red-deleted OK`; DEV1 / DEV2-urls / DEV3 / DEV4 OK. **Against the spec:** states are `built` / `skipped=fresh` / `skipped=another-tree` (no "skipped=present": a present file is fresh or stale). **Not mine, on main too:** `DEV2-index-and-server` FAILS because `devtools/hover/gen_trace_index.js` refuses `dxf2bim_import:stair@modeller/dxf2bim_import.js:789,…:803` (a key at two lines): handed to the Modeller lane. Not re-run on main (owner: fewer runs at close).
- **CI note (#4201):** `live-json-editor` red on the first branch run (`§LIVE_WAIT ready TIMEOUT ms=180008`, the G14 flake; no viewer file changed), green on `gh run rerun --failed`.

---

## §SOC — SEPARATION OF CONCERN: where maintenance is tangled, and the steps that untangle it   (owner, 2026-12-31: "Sice you have oversight, look at how to instill more separation of concern to cut down entangled maintenance")
Takes in §J6-NEXT below (its three items are S3, S5 and S8 here). Nothing changes at run time in any step; no build step, no framework.

**Measured on bim-ootb main e2d2a1e26** (the code dictionary + git since 2026-11-01, 1,072 changes that touched app code):
| Question | Answer | Reading |
|---|---|---|
| How many app files does one change touch? | median 2, one in ten 7 or more | healthy: most work is already local |
| Shared `APP` fields with one writing file | 1,786 of 1,931 | healthy, not where the trouble is |
| Tables with one writing file | 252 of 325; `kernel_ops` 20 files, `element_transforms` 13, `elements_meta` 10 | three tables are the trouble |
| Files one app takes from another | **216, by S1's own count** (it replaces my estimate here): Viewer 74 (ERP 44, the plugin `hr_bim_asset` 21) · `common/` 40 (ERP 27, Viewer 8, Modeller 5; 35 of them only by command-line tools) · Modeller 37 (Viewer 26) · ERP 22 · capex 22 · `hr_bim_asset` 9 · pdf 7 · nl 4 · sql 1 | no direction: an ERP edit can break the Viewer |
| The same file kept twice | `routewalker.js` (1,292 and 1,482 lines, 288 differ) · `kernel_ops.js` (1,074 and 666) · `team_sync.js` (886 and 470) · `real_placement_resolver.js` (2 lines differ) | a fix made once is half made |
| Code written inside the page | `modeller.html` 8,879 lines · `idempiere.html` 8,389 · `viewer.html` 318 | cannot be loaded, tested or owned alone; the Viewer shows it can be done |
| Whole files inside one function | 51 functions over 800 lines (`setupScene` 3,799) | the tools see "the whole file changed" |
| Edits that are only version codes | 97 of 136 changes of `viewer/main.js`; 156 of 260 page diffs | noise, and the usual merge conflict |
| Tests asked for by a small change | four COMMENTS in the Viewer asked for 8 proving tests (2026-12-31) | the price of the two rows above |

**The rule to instil, one sentence:** an app may use `common/`, never another app; `common/` uses no app; one file writes a table; a page holds markup, not code.

| Step | What | Counted by (may only fall) | Size |
|---|---|---|---|
| **S1** | **The direction ratchet.** The dictionary lists every file one app takes from another; today's list is frozen as rows (`<app>/questions.json`, beside the writers), a NEW one fails the fast checks and prints the line to add or the `common/` home to use | files across apps: today's number, by the tool's own count | small, first: it stops the growth while the rest is worked |
| **S2** | **A change is judged by what changed.** `impact --changed` leaves out a diff that is comments and blank lines only (compared by the parsed code, not by a pattern), and names the innermost function, not the wrapper | proving tests asked for by the four-comment change: 8 to 0 | small |
| **S3** | **Version codes made at deploy** (§J6-NEXT 1). `bump.js` also carries the ERP parity gate and the touch gate: both get their new home FIRST | page diffs that are only codes: 156 of 260 to 0 | middle |
| **S4** | **One copy.** `real_placement_resolver` (2 lines), then `routewalker`, then the shared floor of `kernel_ops` (the ERP's and the Modeller's own operations stay with them), then `team_sync` | files kept twice: 4 to 0 | middle, one pull request each, both apps' tests |
| **S5** | **Shared files go to `common/`** (§J6-NEXT 2), the seven that `common/` takes from an app first, then the 39 the Viewer takes from the ERP, by family (dictionary, documents, ledger) | S1's number | long, a family a sitting |
| **S6** | **Code out of the page**, `modeller.html` first (most changed by hand), one block a time, same order of loading, into a file with an owner and a test | lines of script in the two pages: 17,268 | long |
| **S7** | **One writer for the element tables**: position and box written through one function family, as `common/dict_save.js` does for the saves; walkers and merges call it | files writing `element_transforms`: 13 | long, after S4 |
| **S8** | **Tests by lane** (§J6-NEXT 3): a change inside one app runs that app's tests; `common/` runs all | tests run for a one-app change | after S1 and S5: only true once the direction holds |

**S1, S2: BUILT 2026-12-31**, bim-ootb branch `jasad/soc-s1-s2`. S1: rows `takes <file>` in `<app>/questions.json`, ratchet `cross_app_files` 216, `q @cross-app`, a CI step; the rule stands in bim-ootb `CLAUDE.md`, `AGENTS.md` only points there. S2: the four-comment change asks for 0 tests (was 11 proving, 375 in all).
S2's price, accepted: when an inner function changed, the tests that only the function around it leads to no longer block the merge; they are printed by name. The rule "run every test that names a changed file before a merge" stays with the directing session.
**Order from here:** S4 (one copy), `real_placement_resolver` first (one word in a comment differs), `kernel_ops` last (it writes the signed history).
Next to it, from the talk of that night: one line logged each time a guard or gate refuses something (date, rule, what), so that the rules that are really broken can be seen · the misspelled links among the 30 dead ones in memory corrected, none removed.

**Not worth doing, measured:** a general clean-up of the shared `APP` object (92 % has one writer already) · splitting the film and camera files (fenced) · splitting long functions for their length alone.
**Proof of each step:** the counter named in its row, before and after, by the tool; the touched apps' tests; a red control that plants the fault (S1: a new cross-app file; S2: a one-word code change inside a comment-only diff must still be seen).
**Limits of these counts:** a file taken by a name built at run time is not seen; the ERP's own add-ons count as ERP. S1's own number replaces them.

## §J6-NEXT — separation of concern: version tags generated, shared files in `common/` (recorded 2026-12-31, owner: "can the codebase gain more separation of concern?" · "should this be in JASAD lane?")

Continues J6-L3 (`<app>/sw.js` generated, not committed). NOT STARTED; spec before code.

**Measured (bim-ootb, last 200 first-parent commits of main):** 260 diffs of `viewer.html` / `modeller.html` / `idempiere.html`, **156 only `?v=` codes**. 140 code commits: 47 stayed in one app (+ its tests/scripts), 44 touched two or more apps, 20 one app + shared, 29 shared only.
Files referring into another app (includes comment mentions, so an upper bound): modeller→viewer 14, viewer→erp 12, viewer→modeller 4, erp→viewer 2, modeller→erp 2, erp→modeller 1.

1. **Generate the `?v=` codes at deploy.** ⚠ `scripts/bump.js` also carries the ERP parity gate and the touch gate: both need a new home first (CI or deploy), never dropped.
2. **Move files two apps use into `common/`**, a few at a time.
3. **Then lane selection** (CI and the merge gate): a change inside one app folder runs that app's witnesses; anything shared runs all. CI/witness time items: `CODE_ARCHITECTURE_DESIGN.md` §CI-WASTE.

---

## §CI-NEXT — witness / CI waste still pending (handed to the JASAD lane 2026-12-31, owner: "can those pending be included in JASAD lane? Then we close here and resume there")

Start cold here. Done already and the measurements: `CODE_ARCHITECTURE_DESIGN.md` §CI-WASTE. Order = top to bottom.

1. ✅ **Slow witnesses to the night** (STATUS below the build decisions; owner: *"let nightly do the heavy long work"*). 41 recorded witnesses take over 120 s = 59% of witness time; the nightly's 16 entries run the Modeller suite (`modeller/tests/run_all_witnesses.js`) but **none of the slow ones outside it**. Build both halves together, never the gate half alone: (a) a tracked list in bim-ootb (`tests/nightly_heavy.json`); (b) a nightly entry that runs the non-Modeller ones via `code-facts run`; (c) `devtools/code-facts/gate.js`: a listed PROVES witness with no record on this tree = state `NIGHTLY` (listed, not blocking); a recorded non-PASS on this tree still blocks. Witness: a case in `witness_impact_gate.js` with a red control. Consequence, to say in the PR: such a break is found the next idle night, on main.
   **Build decisions for 1 (session, 2026-12-31, spec before code; bim-ootb #4467):**
   - **D1 the list** = every recorded witness over 120 s whose last run PRINTED a PASS and that `run_all_witnesses.js` does not already run. A witness that
     gives no verdict, or is red or inconclusive, is NOT listed: "left to the night" must mean the night can judge it (those are item 2; the gate keeps asking for them).
   - **D2 the runner** `tests/run_nightly_heavy.js` runs them one at a time through `gate.run`, one line each (`PASS|FAIL|SKIP witness_x`), limit 3 x its recorded
     seconds (at least 15 min). Its records go to a folder of the night's run, never the shared store: a night on main must not overwrite what a session recorded on its branch.
   - **D3 the gate:** a listed PROVES witness with no record on this tree is `NIGHTLY` (MISSING or STALE alike); a record on this tree that is not PASS stays `NOT-PASS`.
   - **D4 the nightly** (`scripts/nightly/`): one `core` + `split` entry; its checkout gets `tests/node_modules` linked beside `node_modules`.
   **STATUS 1, ✅ 2026-12-31:** bim-ootb #4468 → `93d49df0b` (all CI jobs green); the nightly half BIMCompiler #2262.
   `§IMPACT_GATE_W pass=17 fail=0 verdict=PASS` · `§NIGHTLY_SELFTEST PASS 30/30` · the runner on period_status, e2e_cut, red1_post: PASS each.
   **Not yet proven:** the other 20 of 23 have not run through the runner; the first night run is their proof (read `logs/nightly.txt`, ids `heavy:*`).
   Found on the way: the installed nightly had a broken spawn line and a due rule the repo never got (`WITNESS_INTERFACE_FRAMEWORK.md` §NIGHTLY).
2. **Every witness a clear verdict:** of 665 recorded, 42 FAIL, 29 INCONCLUSIVE, 80 NO-VERDICT. Fix, list in `tests/known_red.json` with the reason, or retire. Known: `witness_sw_generated` G1/G2 red on main, in no CI list.
   **Measured again, 2026-12-31 (the older counts took an exit code for a PASS):** 670 recorded: only **288 PRINTED a PASS**; 318 printed no verdict line the
   runner reads (221 of them "PASS" by exit code alone), 22 printed FAIL, 29 INCONCLUSIVE. Static, all tracked: **at least 1,015 of 2,068 print none**.
   **V1 (session decision; bim-ootb #4469):** `scripts/count_witness_verdicts.js` (parser; helpers followed) + gated ratchet `witnesses_without_a_verdict_line`
   (down only; WORSE names the new file). It stops growth; it edits no other lane's witness. Cross-check: of 331 runs that printed a verdict it misses none.
   ✅ V1 merged, bim-ootb #4471 → `b8b1f49e0` (all CI jobs green); Modeller and RVT sessions told.
   **Left of 2:** (a) the silent ones are fixed by their lanes as they touch them (hundreds of files: not this lane's to edit in bulk) · (b) FAIL /
   INCONCLUSIVE rows need one run on current main each before a reason can be written (records predate the merges) · (c) found: `results.js` reads ANY
   `verdict=` line, an app's own log included (`witness_delete_po` was judged by `§CRUD-GATE … verdict=PASS`): a false PASS is possible; make the reader
   take the witness's own line.
3. **Lane selection** (owner: *"need not run every test not in its lane?"*): change inside one app folder (+ its tests) runs that app's witnesses; anything shared runs all. Covers ~1/3 of code commits today (§J6-NEXT raises it).
4. **A pass lasts until the witness's own inputs change**; then **one header per witness** (proves, seconds, needs, processors) feeding CI, the fast list, bump.js and the gate.
5. ✅ **Ratchet step is CI's longest** (~175-200 s of 233 s): time its parts, then speed it.
   **Timed 2026-12-31** (locally, loaded machine): `table_contract_undeclared` 342 s · dictionary build 138 s · `app_surface` 72 + 57 s · verdict count 18 s.
   CI's ratchet step: 262 s (run 52806280127). **Cause:** that ratchet started the whole W-TABLE-CONTRACT witness (four apps, red controls), which CI's
   `table-contract` job runs anyway. **Decision:** the ratchet reads `§CODE_DICT_CONTRACT` from the dictionary build it already makes (`gen_code_dict.js
   contractLines`, the same `judgeWriters`; `code-facts review` uses it too). The job stays the gate with its red controls. Witness W-CONTRACT-LINE.
   ✅ merged, bim-ootb #4474 → `9d1070237`: gate step **262 s → 87 s**, ratchet job **4 min 54 s → 2 min 6 s** (all jobs green; 31 witnesses that name a
   changed file: 30 PASS, the 31st red on main already and fixed right after).
6. Other waste: bump.js parity gate = ~15 min for any byte change and no preflight when legacy is down · "BIM tools" macOS jobs hit the 15 min limit (3 of 3) · bim-compiler CI's 501 s step has no timings, its ERP bundle passes 0/39 on a clean runner every run.
7. Loose ends: `jobq` is advisory and counts jobs, not processors (a software-rendered browser test used ~9) · ✅ the session-start CI-reds hook was seen in a new real session (2026-12-31, the JASAD resume: it named bim-compiler #238) · open reds left for their lanes: bim-compiler #238.
8. Then §J6-NEXT.
