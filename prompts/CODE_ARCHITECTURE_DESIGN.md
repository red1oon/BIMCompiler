# ⚠ DO NOT REMOVE — SCOPE: JASAD ("JS in AD"), the code-design and developer-tooling lane for bim-ootb: turn implicit structure into declared, generated, checked structure, WITHOUT a build step, TypeScript in the app, a framework or a new runtime dependency, and keeping lazy loading. Spec first, then a witness-led build in small PRs. Read the log after every run: an exit code is not evidence. Honour this block until every part is ✅ or ⛔.

**"resume JASAD" = "resume software" = "resume VSC" land here.** Cut to this short form 2026-12-20 (owner: *"Consolidate it as terse as can"*).
**Nothing was lost:** the file as it stood before the cut (1,999 lines: every build spec, result, verdict line, decision in the owner's words) is
`prompts/archive/CODE_ARCHITECTURE_DESIGN_full_history_2026-11-18_to_2026-12-20.md`. Any name another file cites ("G13 RESULT", "§F.36",
"B4-HASH RESULT", "IMPACT OF A CHANGE", "RESUME 7" …) is a heading there. Earlier cuts: `…_2026-11-13_to_2026-11-14.md`, `…_2026-11-15_to_2026-11-18.md`. The STATE block of 2026-12-20 to 2026-12-30 (sessions twenty to twenty-eight): `prompts/archive/CODE_ARCHITECTURE_DESIGN_state_2026-12-20_to_2026-12-30.md`.
**Which repo a path means:** code paths (`erp/`, `viewer/`, `modeller/`, `devtools/`, `scripts/gen_*`, `witness_kit/`) are **bim-ootb**;
`prompts/`, `docs/`, `scripts/code_arch/`, `scripts/film_*` are **bim-compiler**.

---

## ▶▶ RESUME HERE FIRST

### ▶ 2026-12-31, fifth close: START HERE   (the block before it, word for word: `prompts/archive/CODE_ARCHITECTURE_DESIGN_state_2026-12-31_fourth_close.md`)
Open with the desk (`node ~/.local/share/bim-lanes/lanes.js page` and `… notes`) and **`~/.cache/jasad_beta/close_finish.log`** (a unit that ran on after this close: tests only, it merged and sent nothing; no `end` line = it is still running or was stopped, then start it: `systemd-run --user --unit=jasad-finish --collect bash ~/.cache/jasad_beta/close_finish.sh`). He is hands free; new tasks may go to OPUS at high effort, two agents at a time.
**His words of this evening that bind:** the instrument (vault) release is the session's, when needed, no asking (*"As admin u can release instrument when needed. Need not ask again. Go for easy gaps."*) · easy gaps first · data-centre cabling is specified before it is built, its worksheets are purchase work orders under the Project Order.

**0. THE REVIT DAYS: review the plan, then prepare the stick; his word** (*"When we switch to Revit, can we solve all gaps completely while there? Plan for it then new session review the plan and prepare the USB which I shall plug in."*). The plan is private: `~/rvt_luggage/next_revit_days/PLAN_ALL_GAPS.md` (section 6 = what the reviewer asks; section 4 = what is still to be made at home; section 5 = the stick), beside `STATE.md`, `SPEC_TRIP.md`, `README.md`.
In short: not all gaps close there (new shapes and workshared originals do not, by decision), but the stay WORKS in a loop (Revit's act, our reading, our write, Revit's verdict) in the WSL workspace that has stood there since 12-29, beside the unattended pack. Ready by 2027-01-10. **The review comes before any building; nothing on the stick is deleted or formatted without his yes; item 2's fault is mended before the stick is filled.**
**1. RvtIO #568 is CLOSED by us, with thanks, on his word** (2026-12-31 14:42 UTC). The review was right: our "refusal codes unchanged" was untrue for grouped walls. Nothing of it is in our code (we ship RvtIO 0.11.0 unpatched). Nothing to do there but read an answer, if one comes.
**From now on a fix must QUALIFY before an upstream text is drafted** (*"make a note to qualify a real fix next time in our rvt lane"*): six questions, bim-ootb `prompts/RVT_LANE.md`, QUALIFY.
**2. Release the instrument 0.5.5 with the page** (branch `feat/rvt-pipe-with-fittings`, pushed, no pull request): the length of a straight pipe or duct goes back; an insulated part is refused by name (412 of 412, none wrong). Green: hand-back 7 of 7, door Mark, feedback, properties, table, change file, insulation, pipe move, stretch.
Red on main too: W-RVT-SAVEDB-REOPEN S4.
**HELD by one real failure:** W-RVT-WALK-SAVEBACK on the school file (Revit 2025, the table allows it): 25 fixtures walked, **0 written** (11 on 2026-12-19); no insert ever reaches the instrument (`rel055/walk3.log`). `close_finish.log` says why row by row, and whether main does the same: if main does, the LIVE app has lost this edit, and that comes first.
**Also in that log:** the merge gate and CI's own steps (the module list was mended in 75464f330; run alone, its test still says C9 ok=N for all three apps: judge it as CI runs it). All clear: merge (as red1oon: a bot's merge starts no deploy), check the live files, then the tag `rvt-vault-v0.5.5` on main, then the three archives.
**3. Modeller easy gaps, batch 1: BUILT, not merged**, branch `modeller/easy-gaps-1` (pushed, no pull request; `/tmp/wt-ootb-easy`), its state: bim-ootb `prompts/SPEC_REVIT_LENS.md` §10.6. The nightly red A13 mended · a switch each for the list and the properties · load-bearing walls, floors, columns · an opening of a typed size and place · a door turned over (20 of the 21 library doors state no swing, so Swap hinges refuses them) · measure between two points.
Each has its own test, green, and red with its break. Ribbon: have 17 (was 11), partly 73 (78), none 330 (331) of 427. **To do:** read the 14 older tests in `close_finish.log` (part 3) · look at what the generator changed there (`modules.json`, `?v=` codes), then `bump.js --changed --write`, the gate, CI, my own review of the diff, merge, the live files. Then batch 2 (desk).
**4. Separation of concern** (`JASAD_ROADMAP.md` §SOC): S1 and S2 are MERGED (bim-ootb #4484). Next S4, one copy: `real_placement_resolver` first (one word in a comment differs), `kernel_ops` last.
**5. Beta: 19 of 23.** E3 is closed on the live site (37 of 37 steps). **M5:** P1 to P5 pass, then the Modeller's page is too slow: it draws 0 to 1 frames a second before any other window opens (software drawing under a processor cap). Two guesses were wrong (load of the other pages; a tab over it). One run on a quiet machine with `CPUQuota=1200%`; branch `jasad/beta-m5-second` holds the test. If it passes, take both freezes out. Sheet and docs publish after it (tutorial 17's link is merged, #2274).
**6. Data-centre cabling: SPEC'D, not built:** `prompts/datacentre_cabling.md` START HERE. First step A0: ask the real iDempiere what a part-received service line does. He may ask the BIM engineer for the Revit original and the plant model.
**7. RVT, after the release:** delete of a lone pipe or duct · move and delete of single furniture and fixtures · the 2024 kinds on 2025 / 2026 files. **New, found this night:** our wall move does not look at rooms: the room beside it keeps its stored outline and area, and no line says so. Count such walls on public files, then say it or refuse it; put it on the last Revit trip, with a wall's height before and after (Room Bounding blocks 238 of 335 walls in RvtIO). Then the beam fix 0022 for rvt-rs, ONLY if it passes QUALIFY (public numbers, their test form, their #2605).
**8. Small, open:** the ERP guide's four walk-throughs from old pull request #238 · one log line each time a guard refuses (three hooks in `~/.claude/hooks`) · the 12 or so misspelled links among 30 dead ones in memory, corrected, none removed · branch `jasad/names-viewer-comments` with the next Viewer change · `witness_vsc_operational` red on main (`tests/run_nightly_heavy.js` silent for 30 s) · W-HOST-NOTNULL H3 red on main (parity).
**Live since this evening:** a save left too early asks first; `edit_cli.js` alone; a window Save refuses a duplicate key (#4482, #4483; W-HOST-UNIQUE 68 of 68).
**Learned:** a claim of "unchanged" needs old and new run on data that CAN show the change · read a test's needs (files, folders, helper programs) before starting a set of them: four of eight judged nothing the first time · "the page died" was a 180 s limit of the test's own link · a count beats a guess (M5: frames; joints: real parts taken out and put back) · a commit's committer field can carry a personal address: check both fields before anything goes to another project.

### KEYWORDS (rebuild the context from these before thinking; each names a rule written elsewhere, none is new)

**THE FRAME: RECOGNITION, NOT LEARNING.** For an iDempiere person this codebase is a PORT of a system already known, the Java class cited at
each port. An outside read said so unprompted (DeepSeek on the Developer Guide, owner's paste 2026-12-22; each row below checked against the
code the same day). A session that explains our code as a new framework has drifted.

| iDempiere | Here | KEYWORD |
|---|---|---|
| Application Dictionary (`AD_Window / Tab / Field / Column`) | `erp/ad_parser.js` reads the same rows from SQLite | **DICTIONARY-DRIVEN** |
| one generic window engine | AD-LAYER LAW: a `table === 'c_order'` branch is a defect | **NEVER PER-WINDOW** |
| legacy behaviour, look and feel | the twin rule; the real iDempiere answers a doubt, cited file:line | **ORACLE = LEGACY** |
| `#Date` in the context | `trx.env.date`; core code never asks the machine (W-CORE-PURE; the cost: bim-ootb #2996) | **CLOCK RULE** |
| `org.compiere.model.Query` | `devtools/code-facts/query.js`, read-only, SELECT only, dev-side | **QUERY** |
| the change log | `commitOp(…)` in `kernel_ops.js`: an op-log with a hash chain, replayable | **OP-LOG** |
| Maven / OSGi / server restart | save the file, reload the page; no build step, no bundler, ever | **NO BUILD** |
| JUnit | one witness script, `§` lines read from its log, a red control | **WITNESS** |
| the type system + Find Usages | the Code Dictionary, Code Facts, the provenance hover | **FACTS REPLACE TYPES** |
| hand-written model saves | `DictSave` (`common/dict_save.js`), read by the dictionary | **DICTIONARY SAVE** |
| *Table and Column*, Zoom: the AD read through its own windows | `code-facts ad <Table>.<Column>`, `q @code-of-window`: the tools ASK the AD when asked, they keep no copy | **AD ASKED, NEVER COPIED** |

**TWO REFLEXES THAT FIGHT THE CODE:** CLOCK RULE · NEVER PER-WINDOW.
**THREE REAL FRICTIONS (keep them small with the tools; never hide them with a bundler or TypeScript):** LOAD ORDER is the dependency graph
(`<app>/modules.json`, one list) · ONE OBJECT, TWO SPELLINGS (`A` / `APP`: ask `internal/APP_SURFACE.md` or Code Facts, grep does not find the
writer) · NO STATIC TYPES (the dictionary answers what a type would).
**JASAD'S OWN:** RATCHET (a count that may only fall) · WRITERS CONTRACT (`<app>/questions.json`) · FENCED (film / camera and 4D files: not
touched) · THE TOOLING NEVER GUESSES · MINIMALISM (nothing new reaches the browser).

**What JASAD is (owner, 2026-12-20):** *"a new DSL, a new way of editing JS peculiar to our project … Its objective is to give near AI assistance
without AI"* · *"JASAD = JS in AD"*. Its strengths, in his words: the tooling, the Developer documentation, a tutorial film series of real
screencasts. Honest wording: it is our JavaScript described in an Application Dictionary (a dictionary + a checker + a query language), not a new
language; it becomes a compiler the day a declaration generates the access code (roadmap ⛔ G2, his decision).

**STATE before 2026-12-31** is in the archive, word for word: `…_state_2026-12-30_close.md` (session twenty-nine, what was open with other lanes included) and the two before it. Guides: `docs/DeveloperGuide.md` (the codebase),
`docs/JASADDeveloperGuide.md` (use the tools), `docs/JASADTechnicalGuide.md` (how they work), `docs/JASADQuickStart.md` (47 steps, each checked by W-QUICKSTART-DOC).
**There is ONE list of what is next: ▶ ORDER, above.** At each close START HERE is rewritten and the old one moves to the archive; nothing is stacked.

**Standing rules.**
- **THE CONDUCTOR RULE** (owner, 2026-12-31: *"what it learns or noted is handled in further agents for each lane … they must not be present active in session lanes. If there are,
  merely update their prompts/# and notify them for advice"*, then *"Yes, and hopefully JASAD becomes a main orchestra conductor"*):
  1. ONE documentation sweep, read-only: one row per finding (page · what is wrong · evidence · owning lane). Small fixes (dead link, old count, stale wording) are made here.
  2. The lane has a LIVE session (`ListAgents`; it shows this computer only): no agent. A dated note at the END of its prompt file, nothing else touched there, and a message to
     that session asking its advice. (This replaces "never edit a lane's file while its session is live".)
  3. No live session, and enough rows for a sitting: one Sonnet agent, briefed from that lane's own resume block. "AGENT WORKS HERE since <time>, worktree, branch" goes first on the lane DESK (`lanes.js note`): "resume <key>" shows it at once, a line in a file on a branch would not.
     Live sessions are checked before it starts AND before it commits. It commits locally; this lane reviews, then merges. Two agents at most at a time.
  5. **ONE SESSION** (owner, 2026-12-31: *"I won't maintain more sessions only yours"*; the same day: *"I wrapped them up. Their prompt roadmaps are good enough to let them be hands free under your oversight"*):
     the Modeller and RVT lanes run by agents from their own resume blocks, one bounded item at a time. He opens a lane himself only to shape something by talking.
  4. Money, shipped behaviour, the laws, "Beta": written down as one question for the owner, never decided by an agent.
  7. **A CAP ON AGENTS near the end** (owner, 2026-12-31: *"put a cap to agents as we need to wrap up amicably after context expended"*): once much of the session's context is used, no new agent starts; the running ones get a time limit, commit what is proven, mark what is not, and report; the rest goes on the desk for the next session.
  6. **HANDS FREE** (owner, 2026-12-31: *"i want to go hands free, leaving you to direct, and just observing. I only step in when direction is not right."*): this session picks the next work, decides arising questions,
     says each decision in one line and goes on; it does not stop to ask. My reading, not his words: point 4 stands (money, shipped behaviour, the laws, declaring Beta), and so do the standing rules on vault releases,
     messages to other projects, bakes and the graphics card, and pushes at the close.
- **Memory upkeep at every close** (owner 2026-12-31, on the advice to stop memory rot: *"let's try that"*): `scripts/lanes/memory_check.py` must say PASS (its counts may only fall; roadmap AB5) · one note per subject, the newest word first · old notes and old hand-over blocks go to an archive unchanged ·
  a rule broken twice becomes a tool (`scripts/lanes/tree.sh` makes a bim-compiler work folder, AB6). First pass that day: 50 notes on asking, proving, publishing and git became 4.
- **This lane oversees ALL online documentation** (owner 2026-12-31: *"Your lane can be overseeing all online documentation as you are user and developer
  facing"*): review it against what is true today, correct it or name the owning prompt (the map for the Beta sheet is at the end of `BETA_LANE.md`). **Done = committed locally**
  (owner, same day: *"as long it is committed locally it is considered done"*); push and publish only on his word.
- **A tool for every task, in the editor** (owner, same day): roadmap letter AA. Tutorials are IDE friendly.
- Design questions of this lane: the session decides, says it in one line, records it (owner 2026-12-20: *"keep using your advice on arising
  questions as I am no such expert coder"*; bias: easy for BIM and ERP developers, table-first). Still his: money, shipped behaviour, the laws.
- Push and merge (owner 2026-12-20: *"merge only when fully tested or more done"*): slices of one sitting go up as ONE PR, pushed once; no
  auto-merge at creation; read the whole branch run, every job; then merge and re-run the witness on main.
  **Merges are bunched at the close** (owner 2026-12-22: *"remember our new rule to bunch merges as late in session"*): commit locally through
  the session; at the close merge the session's PRs together, in dependency order, then publish once. A batch that needs an earlier slice on
  main waits for the next session, or is kept local and rebased after the squash merge.
- Before ANY push of a bim-ootb branch: `node scripts/gen_manifest.js --check`, the four
  `devtools/vscode/code-facts/tests/witness_codefacts_{isolation,lens,appdef,core_pure}.js`, `node scripts/gen_app_surface.js` when a
  viewer / modeller / erp line moved.
- FOSS flow: tracker issue first, PR `Fixes #N`. The dev tools are a community FOSS project (owner 2026-12-19): no machine paths in public text.
- **A builder's brief names what it may NOT run: no browser, no GPU, and no witness that writes to the iDempiere pilot** (2026-12-22: a builder
  left three test projects on the oracle while taking a "before" reading).
- Workers on Sonnet; one Opus builder per task group; a code-design problem may go to one well-scoped Fable agent. One heavy job at a time under
  `nice -n 19 ionice -c3`. Headless-browser runs allowed for this lane, one at a time, never beside a bake or GPU work.
- "ERP" = the Kernel ERP JavaScript in `erp/`; legacy iDempiere Java is a read-only oracle (cite file:line, never copy).
- Status goes in this file or the roadmap file, never in `MEMORY.md`. Films are never committed; their scripts and small logs are.

**Traps this lane has paid for.**
- *2026-12-30.* **Build the dictionary AFTER the last commit, and commit nothing while witnesses run.** Completion and `impact --changed` refuse a
  dictionary older than the tree (by design); W-AD-EDITOR read FAIL at two closes for that alone, and a whole session's hand-over called it a
  fault of the merge. When a witness of the tools fails on rows that come back EMPTY, ask the verb itself first (`code-facts complete … --json`
  prints `"stale": true`). A `[skip ci]` hand-over branch with no pull request is invisible to the next session unless its PR for the prompt
  file merges: the nine slices sat five days. Close with the prompt PR MERGED, or say in the memory pointer where the work is. A count in a
  message to another lane is measured the moment it is written (one was wrong by six rows and had to be corrected). An expectation in a new
  witness is a measurement too: `about slab hole` was written as the real case before the code was asked; the code says "floor".
  **`[skip ci]` in ANY commit of a pull request reaches main:** a squash merge writes every commit message into the merge commit's body, and
  GitHub then starts NO workflow for that push: no CI on main, no site deploy, no release note (bim-ootb #4445 → `a8f2dd5ef`, 20 hand-over
  commits said it). Healed the same hour by the repo's own healer (`gh workflow run main-watch.yml`, once main's head is ten minutes old: it
  dispatched CI and the deploy). From now: no `[skip ci]` on a branch that will be squash-merged, or give the merge its own text
  (`gh pr merge --squash --subject … --body …`). A fetch of main in the middle of a witness run changes what "against origin/main" means
  for the witnesses still to run (two read red for that): fetch before, or after. Two runners must never write one log (a duplicate run
  truncated a finished witness's log: run it again alone).
- *2026-12-24.* `devtools/code-facts/tests/witness_cf_query.js` run with `CODE_FACTS_DICT` set OVERWRITES that dictionary with a
  viewer-only one (its `dict --app viewer` case) and fails Q7 / Q12: run it without the variable. A lib that starts the headless
  kernel starts it ONCE per process (a second `load()` registers the validators twice). A witness's hand side that joins values on
  a character the data holds (`|`) reports wrong rows that are its own. A `timeout` around a job that waits on the shared lock
  counts the wait: an empty log may be the queue, not the job. A session cut off by a usage limit: builders are told to commit, push
  `[skip ci]` and report in six lines, then RESUMED (`SendMessage`), not spawned again.
- *2026-12-23.* A builder that continues on a pull request's branch may commit there LOCALLY: before merging, compare
  `git rev-parse origin/<branch>` with the head you reviewed (the lead nearly merged unreviewed commits from a local branch of
  the same name). Work parked at a close goes to a NEW branch, its hand-over in the commit body, pushed with `[skip ci]`.
  `devtools/code-facts/ratchets.json` is a conflict magnet between lanes: resolve by MEASURING the merged tree (`ratchet --accept
  <name> --why …`), never by picking a side. The manifest's `owner` is extracted from the file's header, not typed. The film's
  voice fit takes every core: cap and pin it. An independent reviewer that did not build a film finds what its numeric checks
  pass (FILM 11: nine blocking faults). Under Remote Control, a film goes to the owner's phone with `SendUserFile`.
- *Witnesses.* A witness that reads the tool's own output, or tries one case, is blind: give it an independent side (hand SQL, a plain text read),
  a planted case and a red control that FAILS on the old code. One that reads the database instead of what a ROLE sees is scope-blind (G2 passed
  with windows nobody could open). When a check fails, suspect the instrument first (it was the instrument about half the time).
  A "node" witness may start a browser through a harness it requires (`modeller/tests/e2e_harness.js`): grep the harness too. The IFC
  extractor's tool and five of its witnesses need `NODE_PATH=<bim-compiler>/node_modules` (web-ifc, better-sqlite3): without it they stop
  before they judge anything, and a before / after of exit codes then proves nothing (2026-12-22: 14 of 21 judged nothing).
- *Counting.* Parser, never regex over source; comments and strings are not code. `code-facts q` prints 50 rows unless `--limit`. A glob that
  matches a file twice inflates counts. Measure before quoting (§M).
- *The dictionary.* Since B1b (on main 2026-12-30) each checkout and worktree has its OWN dictionary (`~/.cache/bim_code_facts/<key>/`): a build
  from a worktree no longer replaces the owner's (it had, six times). `CODE_FACTS_DICT` only names a file of your own now. The add-on holds a verbatim COPY of the field index's binding gate (`lib/app_surface_index.js`):
  change both. A devtools file that spells the shared object's access in a string becomes a fake field (W-CODEFACTS-APPDEF catches it).
  eslint-scope does not tie a write inside a function to a top-level `var` of a script: pool those by name.
- *Worktrees.* A bare `/tmp/wt-*` has no `node_modules`: link the shared checkout's, remove the link before regenerating `APP_SURFACE.md`.
  W-CODEFACTS-CLI's `context` case reads the log folder: run it alone. W-CODEFACTS-FRESH copies the generator file by file: add a new
  `scripts/lib/` file to its copy list. Never `git stash` (shared by all worktrees), never `--force` a worktree path; a dirty worktree is "live"
  only if `/proc/*/cwd` says so. The bim-compiler checkout is usually on another branch: read `git show origin/master:…`.
- *Edits and shells.* `node --check` after every scripted edit (a `//` added mid-line swallows the rest). `rm` with a relative glob after a `cd`
  blocks the whole command. `< /dev/null` on every `node` in a loop. bim-ootb's `logs/` ignores `*.log` only: add files by name, never
  `git add -A`. `code-facts ratchet --help` is not a help: it runs the whole measurement (about five minutes).
- *CI and merges.* bim-ootb's bot turns auto-merge back on: hold a PR back as a DRAFT. Every push to an open BIMCompiler PR restarts
  `system-is-real` (~10 min). The docs deploy needs NO `glassbowl_data.db` copy any more (the file left gh-pages; on 2026-12-30 the old
  recipe wrote an EMPTY file into `docs/` and the first dry run died on it). Publish from a docs-only sparse worktree of master: `/docs/`,
  `/mkdocs.yml`, `/overrides/`, `/hooks/`, `/scripts/safe_gh_deploy.sh`, `/scripts/guide/`, the two prompt files; `DRY_RUN=1` first; the
  live address follows the push by one to three minutes, so fetch back after that, not at once.
- *The parity gate* runs the bridge witnesses that read the bumped tree plus the changed file's own witnesses (up to ~16 min); pass
  `--compiler-root` at a current bim-compiler.
- *The installed add-on is a packed copy:* after a pull, `node devtools/vscode/pack.js --install`, then *Developer: Reload Window*.

---

## THE PARTS (design in one line; state; what is left)

The five problems they answer (measured 2026-11-13): P1 dependencies are implicit (script-tag globals, one shared object of ~1,900 fields) · P2 the
same lists kept by hand in several places · P3 side effects mixed into core logic · P4 no app-wide owner list · P5 proof is scattered.

| Part | Design | State | Left |
|---|---|---|---|
| **A** pure core, one Env | core code takes clock / ids / network from one Env object, as iDempiere's `#Date` does | ✅ 2026-11-17, W-CORE-PURE in CI (`forbidden=0`) | none |
| **B** one manifest per app | `<app>/modules.json` is the one list; pages, `sw.js`, `?v=` (content hashes) are written from it | ✅ 2026-11-23 (B0 to B4-HASH; W-MANIFEST-ROUNDTRIP in CI) | B-4's plugin precache step |
| **C** named APP parts | the shared object split into owned parts with typedefs; aliases forward during the move | not started | C-1, C-2 (owner); protected film / camera files keep aliases |
| **D** owner table | question → owner file, a second implementation is red | decided (`<app>/questions.json`, `"extends"` marks); built for TABLE WRITERS as G3 (the writers contract; viewer gated in CI) | Modeller / ERP gates = roadmap B2; W-OWNER-UNIQUE for globals |
| **E** proof map | each witness says what it proves (`// PROVES: <path> [rules]`), verdicts kept in `~/.cache/bim_witness/` | E0 `witness_kit/paths.js` ✅, E1 ✅, 89 of ~1,589 witnesses carry `PROVES:` | joins the dictionary as `CF_Witness` = roadmap A1 |
| **F** the editor tooling | **Code Facts**: answers from the repo's own generated indexes; read-only, no network, no npm dependency | every row that needs no data from C is built (archive "§F index") | the F-1 Fetch-back button; cost ceilings = roadmap C1 |
| **G** the Code Dictionary | the three apps' SQL, fields, steps and calls as `CF_` tables, asked with a read-only port of iDempiere `Query` | ✅ G0 to G14 (below) | the roadmap |

**Order was** A → B → D → E → F → C: A is the only part tied to correctness; B feeds D, E and F; C is long and best done slowly.

## THE TOOLS (bim-ootb `devtools/`; Developer Guide §3 set-up; `docs/JASADDeveloperGuide.md` to use them; `docs/JASADTechnicalGuide.md` how they work)

**Code Facts** has two forms over ONE set of libs: the VS Code add-on (`devtools/vscode/code-facts/`) and the terminal command
`node devtools/code-facts/code-facts.js <verb>` (help in four groups; `q` asks the dictionary, `q @name` a saved question, `dict` builds it,
`contract` checks the writers). In the editor: F12 / hover / references on the shared object's fields and on table names · `§TAG` hover with the
last provable value · the outline of, and who calls, the function under the cursor · the touch panel (three pictures: building, trade cycle, app) ·
Run & Ship, the Bump button with the parity gate · the core-purity warning · snippets `witness` / `slog` / `spec`. Hovers inside the running apps
are a separate overlay (`devtools/hover/README.md`). The owner's hands-on sheet: `~/VSCcheatsheet.txt` (43 steps; roadmap F1 moves it into the repo).

## PART G — what is built (spec, result and verdict line of each: archive, "Gn BUILD SPEC" / "Gn RESULT")

| Slice | What it gives | bim-ootb PR |
|---|---|---|
| G0 | the extractor: every SQL statement of the three apps, judged by SQLite's own EXPLAIN → `CF_Table`, `CF_Function`, `CF_TableAccess` | #4148 |
| G1, G1b | `Query` (read-only port) in the terminal and, on localhost only, in the running page | #4150, #4152 |
| G2 | the dictionary as ERP windows, a generated Ninja bundle, no window code (correction: role access + grid, fixed in the generic staging) | #4154, #4163, #4164 |
| G3, G-4 | the writers contract `<app>/questions.json`; the viewer's is a CI fast check | #4156, #4161 |
| G4 + G5 | Modeller and ERP from the same generator | #4158 |
| G6 | the cockpit: `dict`, `contract`, grouped help, saved questions | #4167 |
| G7 | the dictionary in the add-on: hover + Find All References on a table name | #4169 |
| G8 | the middle: shared-object fields, § tags, module globals (`CF_Touch`, `CF_FunctionKind`) | #4174 |
| G9, G9b | the function outline (`CF_Step`, `q @outline <file> <function>`) + the add-on command | #4178 |
| G10 | where a call lands (`CF_Call`, `q @callers` / `@calls-of`); one call in four is followed | #4182 |
| G11 | the late-binding rule in the field index | #4180 |
| G12 S1 to S3 | the touch panel: rows + the building picture; the ERP picture; only the classes the SQL names light | #4190, #4192, #4194 |
| G13 | the shared object tied per declaration by the parse (wrong-function sites 1,611 → 0) | #4196 |
| G14 | the panel's third picture, "On the app": a field lights the file that sets it | #4199 |

**Honest limits.** SQL built at run time stays `DYNAMIC`. Writes that never pass through SQL (typed arrays, mesh buffers) are not in the
dictionary. The tool gives the map and the question language; forming the hypothesis stays with the person.

**Decisions (owner's words; full text in the archive).** G-0 *"Viewer first"* · G-1 the name Code Dictionary, tables `CF_…` · G-2 `Query` is
dev-only, never in the kernel; on localhost the Developer Tools plugin loads it into the page · G-3 several declared writers on a table are
allowed, only an UNDECLARED one is red · G-4 the viewer contract is a CI check · P-1 the touch panel shows from the dictionary, it does not run
the code · D-1 `<app>/questions.json` · D-2 a shared namespace is allowed when marked `"extends"` · E-1 one `PROVES:` line · E-2 verdicts in
`~/.cache` JSON · B-1 content hashes for `?v=` · F-27 a published installer: not now (now roadmap ⛔ G3).

**The where-used chain (concept; the build spec is roadmap A2).** VS Code follows NAMES; our code is coupled through shared-object fields, lazy
loading and TABLES. One chain of joins over `CF_` rows: App → Module → Function → Table / Field → Panel / Verb → Witness. Read down = what a
function needs; read up = what a change touches and which witnesses prove it.

## RULES (any break = stop that part)

- **Minimalism (owner 2026-11-13):** *"pure SQLite WASM resisting any forks, or TS that can overload its lightweight kernel local first air gapped
  handling"*. Nothing new reaches the browser; no new runtime dependency; generators, manifests, `types/`, `.vscode/` and the add-on are dev-side,
  plain JS. **Lazy loading kept.**
- **Twin rule** and **AD-layer law** (CLAUDE.md): the SQLite ERP stays legacy's twin; behaviour lives in the one generic engine, never per window.
- **No behaviour change without a before / after witness** showing identical results.
- **Protected lane:** film / camera families (`fx_*`, `effects`, `cinema_path_editor`, `maxq_*`, `cinema_maxq`): no structural change unless the
  owner lifts `prompts/SCRIPT_LENGTH_REFACTOR_SEAMS.md` §S59.
- **No bakes, no GPU runs, no paid model calls** without the owner's go.
- **The tooling never guesses:** every answer is a lookup in something the repo generated, or a named reason why there is none. It holds no
  knowledge of the codebase (a feature that must read one file by name needs a generated declaration instead). One implementation per rule.
  Proof in three levels: the lib on a fixture with a red control → the registered provider through the stub → the real editor. Keep it quiet:
  one warning per real rule.
- A witness that judged nothing prints INCONCLUSIVE.

## §M — re-measure before quoting (bim-ootb root)

| Number | Command |
|---|---|
| shared-object fields / phantoms | `node scripts/gen_app_surface.js` → header of `internal/APP_SURFACE.md` |
| module lists per app | `node scripts/gen_manifest.js --check` → `§MANIFEST_*`; witness `node scripts/tests/witness_manifest_roundtrip.js` |
| core purity | `node erp/tests/witness_core_pure.js` → `§CORE_PURE` |
| the dictionary | `scripts/tests/witness_code_dict_{state,outline,calls}.js` · `devtools/vscode/code-facts/tests/witness_codefacts_panel.js` · `node scripts/tests/witness_table_contract.js --app <app>` |
| every entry point of the tooling | W-VSC-OPERATIONAL (archive §F.41), before a PR that adds a page, command or runner |
| dev side vs deployed side | `bash <bim-compiler>/scripts/code_arch/size_stack.sh <bim-ootb tree>` → `§STACK_SIZE` |
| clock / random / network calls | `node <bim-compiler>/scripts/code_arch/clock_probe.js <bim-ootb root> [pathspec …]` |
| live version | `curl -s https://red1oon.github.io/bim-ootb/erp/version.json` and each app's `sw.js` `CACHE_VERSION` |

## Relation to other files

- `prompts/JASAD_ROADMAP.md`: what is next, as build specs. `prompts/FILM_IMMERSIVE_SOFTWARE.md`: the lane's films.
- The guides: `docs/JASADDeveloperGuide.md` (how to use the tools), `docs/JASADTechnicalGuide.md` (tables, contracts, limits, how to extend), `docs/DeveloperGuide.md` (the codebase; live: red1oon.github.io/BIMCompiler/DeveloperGuide/): update the one that owns the text as each part lands; publish only with `scripts/safe_gh_deploy.sh`.
- `prompts/REFACTOR_FOR_READERS.md` (small readability items) · `prompts/EDITOR_MAINTAINABILITY_STUDY.md` (§13 the minimalism guard) ·
  `prompts/BACKEND_SUBSTRATE_LANE.md` (owns determinism; Part A runs under it) · `prompts/WITNESS_INTERFACE_FRAMEWORK.md` + bim-ootb
  `witness_kit/contract.js` (own the witness contract) · `prompts/SCALE_SUSTAIN_RATCHETS.md` (the ratchets, roadmap C1) · `prompts/SQL_DOCTOR.md`
  (the SQL Doctor; its editor stubs: archive §DOCTOR-STUBS) · bim-ootb `prompts/DEV_TOOLKIT_NO_AI.md` (runtime-debugging add-ons, parked).

---

## §CI-WASTE — witness and CI time (2026-12-31, owner: "make our code WITNESS and Github CI more efficient and organised … look out if there are other wasteful ops")

**Done 2026-12-30/31:** bim-ootb CI split into parallel jobs (#4461; 11 min -> 3 min 53 s, run 52756618780) · shared CPU queue `jobq` (`~/.local/share/memtab/`) · session-start list of open CI reds (`~/.claude/hooks/open-ci-reds.py`).

**Measured** (last record per witness on this machine, some under load): 665 recorded · 404 under 10 s · 41 over 120 s = 59% of the time · 509 PASS, 42 FAIL, 29 INCONCLUSIVE, 80 NO-VERDICT · 704 of 2060 files carry `PROVES:`.

### Work, in order
- **W1 — gate diffs from the merge base.** `impact.js changedLines` compared with the base's tip, so the base's own new files counted as the branch's (9 false STALE rows). Witness `devtools/code-facts/tests/witness_changed_base.js` (failed before, PASS after).
- **W2 — every witness gives a clear verdict** (own lane): each FAIL / INCONCLUSIVE / NO-VERDICT is fixed, listed in `tests/known_red.json` with its reason, or retired. Known: `witness_sw_generated` is red on main and in no CI list.
- **W3 — run by cost:** under 10 s on every PR (CI lists 86 of 404) · middle when its files change · over 120 s nightly or split (`witness_lf_toolbarfeat` 24 min).
- **W4 — a pass lasts until its own inputs change** (today an unrelated edit makes a record stale).
- **W5 — one header per witness** (proves, seconds, needs, processors) drives CI, the fast list, bump.js and the gate. `jobq` counts jobs, not processors: a software-rendered browser test used ~9 in one slot.

### Other waste seen (not yet changed)
1. `live-json-editor` runs on EVERY push of every branch, and tests the DEPLOYED site, not the branch.
2. "BIM tools" macOS jobs hang to the 15-minute limit (3 of 3 recent runs failed).
3. bim-compiler CI: one 501 s step with no timings inside; its ERP bundle passes 0 of 39 on a clean runner, every run.
4. bump.js parity gate: ~15 min of legacy witnesses for any byte change (a pure refactor too); with legacy down it runs all six before saying BLOCKED (no preflight).
5. The same witnesses run in bump.js's touch gate, the merge gate and CI.
6. A run cut off by an outer time limit leaves no verdict; three such reruns on 2026-12-30.
