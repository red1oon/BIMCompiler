# ⚠ DO NOT REMOVE — SCOPE: JASAD ("JS in AD"), the code-design and developer-tooling lane for bim-ootb: turn implicit structure into declared, generated, checked structure, WITHOUT a build step, TypeScript in the app, a framework or a new runtime dependency, and keeping lazy loading. Spec first, then a witness-led build in small PRs. Read the log after every run: an exit code is not evidence. Honour this block until every part is ✅ or ⛔.

**"resume JASAD" = "resume software" = "resume VSC" land here.** Cut to this short form 2026-12-20 (owner: *"Consolidate it as terse as can"*).
**Nothing was lost:** the file as it stood before the cut (1,999 lines: every build spec, result, verdict line, decision in the owner's words) is
`prompts/archive/CODE_ARCHITECTURE_DESIGN_full_history_2026-11-18_to_2026-12-20.md`. Any name another file cites ("G13 RESULT", "§F.36",
"B4-HASH RESULT", "IMPACT OF A CHANGE", "RESUME 7" …) is a heading there. Earlier cuts: `…_2026-11-13_to_2026-11-14.md`, `…_2026-11-15_to_2026-11-18.md`. The STATE block of 2026-12-20 to 2026-12-30 (sessions twenty to twenty-eight): `prompts/archive/CODE_ARCHITECTURE_DESIGN_state_2026-12-20_to_2026-12-30.md`.
**Which repo a path means:** code paths (`erp/`, `viewer/`, `modeller/`, `devtools/`, `scripts/gen_*`, `witness_kit/`) are **bim-ootb**;
`prompts/`, `docs/`, `scripts/code_arch/`, `scripts/film_*` are **bim-compiler**.

---

## ▶▶ RESUME HERE FIRST

### ▶ 2027-01-02, eleventh close: START HERE   (the block before it, word for word: `prompts/archive/CODE_ARCHITECTURE_DESIGN_state_2027-01-01_tenth_close.md`)
**One session again for JASAD, the ERP course, cabling and its film, and the lanes' agents.** Builders this session: five Opus (printed guide, cabling faults, refused save and About, the iDempiere tenant, the log file) and two Sonnet (film wording, the Cabling Film), three to four at a time, heavy jobs through `~/.cache/jasad_2027c/one.sh`. The machine held: load 4 to 9. My reading, not the owner's words: the next session starts at two builders and measures first.

**The owner's words of this session (each is decided: do not ask again):**
| Verbatim | What it decides |
|---|---|
| *"You may publish the whole list doc"* | the docs publish of 2027-01-02 06:29 (done, below) |
| *"Let the v2 stay"* | ERP film 10 on YouTube is its cut v2 (11 s without a word near the end) |
| *"Go ahead with kernel_erp log as advised"* | `prompts/SQL_DOCTOR.md` §D12.5 is to be built |
| *"Make the iDempiere tenant a full working company"* | `prompts/MIGRATE_INSTALL_TENANT.md` §TENANT-COMPANY; it also answers that lane's open point on the masters route, for this tenant |
| *"Use std public rates by the locale you have set. This is a demo, so any sample will do"* | the Cabling Film's rates and contractor |
| *"At least do film in 2 parts. The BIM and ERP"* | two Cabling films |
| *"Yes"* (asked: may scenes 1 to 4 be taken on the graphics card now) | that take only; a later take on the card needs his word again |

**LIVE, each read back:**
| What a person gets | Where |
|---|---|
| The ERP, step by step: ten lessons, each with its pictures and its film (ten links, each read back from YouTube); the printed workshop guide with its PDF (74 pages); the ERP guide's four walk-throughs | BIMCompiler #2288 (closed #238), published 2027-01-02 06:29: `course/erp/`, `ERPCourse/`; lessons right 10 of 10 on the live site |
| ERP: a refused save says so, as legacy does (status line in error style, legacy's message, the focus on the first field at fault); swept over the dictionary: said 236 of 236 refused (was 226); the About tab has its content | bim-ootb #4515 (issue #4514), live, checked on the live page in Firefox |
| ERP, Viewer, Dashboard: the faults of the cabling film's second rehearsal | bim-ootb #4513 (issue #4512), live |
| `witness_seam_w3_viewercache` has a verdict again (its own stand-in lacked `_erpParams` since #3386) | bim-ootb #4511 |
| JASAD course book: exercise 1.1 step 4 follows today's code; W-JASAD-COURSE 35 of 35, the book PASS | BIMCompiler #2289, on master; **NOT published yet: it goes with the next docs publish** |

**IN FLIGHT when this was written (check each first: `git -C ~/bim-ootb branch -r`, the open pull requests, `~/.cache/jasad_2027d/`):**
1. **The iDempiere tenant** (bim-ootb branch `erp/idempiere-tenant-full`, tree `/tmp/wt-jf-tenant13`): built and proven on the branch (`§TCO_VERDICT PASS pass=10 fail=0 judged=574`: every Organization offers a Warehouse 8 of 8, the trade cycle to its end, 160 of 160 tables equal to the source, GardenWorld unchanged). Main is taken in, the two ratchets re-measured (`code_dict_dynamic` 442, `cross_app_files` 231, every reason kept in the row). Its parity gate, fast checks and gate were running: logs `~/.cache/jasad_2027d/tenantgate/`. Then: issue, pull request, merge, `gh workflow run deploy-pages.yml --ref main`, read back, and the owner's own case on the live page (sign in to the tenant "iDempiere", Sales Order, New: a Warehouse is offered).
2. **The kernel_erp log** (spec §D12.5; bim-ootb branch `erp/kernel-erp-log`, tree `/tmp/wt-jf-saverefusal`): one Opus builder, started 10:03. Its witness W-LOG-FILE judges Chromium AND Firefox. Its report is checked against the branch before a pull request.
3. **The Cabling Film, two drafts with the owner** (`prompts/datacentre_cabling.md`, START HERE, FILM). When he has watched them: his notes, then he posts them. Their scripts: local branch `film/cabling-part-one` (push and merge it).
4. **The pilot iDempiere and postgres are UP** (started 06:44 for the parity gates; the tenant builder started postgres to read its source). Stop both when the last gate is done: the pilot first, then `docker stop postgres`.
5. **The next docs publish** (JASADCourse after #2289, and the prompt files of this close): `scripts/safe_gh_deploy.sh` from a docs-only sparse tree of master, `DRY_RUN=1` first. **The sparse tree needs `/prompts/CODE_ARCHITECTURE_DESIGN.md` and `/prompts/JASAD_ROADMAP.md` too: two pages of `docs/` are links to them**, and the site build stops without them.

**The work after that, in this order:**
1. **W-PROPOSER-GUIDE is red on main, two rows, by time** (rows G5 and G6; lane desk [3814283]): run it with more processors or raise its protocol time limit. Not touched this session: the films needed a calm machine.
2. **The Credits tab of the About box** is empty. Legacy's is a page with twelve pictures, mostly company logos; the repository's licence note does not cover them. ⛔ Asked of the owner 2027-01-02, not answered: the same names as plain text, without the logos?
3. **The walk-throughs of `docs/ERPUserGuide.md` shrink to a table of links** to the lessons, now that the pages are published (`prompts/ERP_COURSE.md` section 5, "Left").
4. **ERP lesson 9** waits for legacy's accounting viewer and report tab (parity desk [9f16435]).
5. **The other migrated tenants** (Odoo, SAP Flights, Oracle Scott, Dynamics Cronus) have no warehouse either and no AD_ClientInfo row: the same fault as the iDempiere tenant had; the owner asked for that one only. Migration desk [04885df].
6. **Desk notes left this session:** security [63cd325] (the plugin console may stay writable after System logs out: read in code, not tested) · parity [0b8cb1c] (a new Sales Order takes the Organization's warehouse, not the sign-in's), [bb64527] (two reds on main, three refusals read in code, defaults missing at New).
7. **Paused, each commit says what is next** (unchanged from the tenth close): `modeller/room-click` · `rvt/box-wall-angle`, `rvt/wall-length-once`, `rvt/wall-height-instrument` · `docs/modeller-guide-easy-gaps` · `prune/parity-file`.

**Learned this session (each cost time):**
- **A tree rebuilt after `/tmp` was cleared is THIN.** Three runs stopped on files my sparse list lacked, none on the work: the film's cut (`/scripts/film_author_on_the_fly/`), the publish's dry run (the two linked prompt files), W-JASAD-COURSE (the whole `docs/` for its small site; `docs/img/jasad_course/` for its pictures). Before believing a red from a new tree, read its first error: "no such file" is the tree.
- **A bot merge starts no deploy** (known), and I let one sit unpublished for 100 minutes while a long builder ran: after every merge, start the deploy and read back before turning to anything else.
- **A time in a desk note is read from the clock** (`date`), never typed: two notes carried typed times and were replaced.
- **An owner's report is reproduced before it is explained.** His "no Warehouse for any Organization" was not Firefox and not the sign-in: it was the tenant "iDempiere". A sweep over ALL tenants on the sign-in card found it; the first two probes looked at GardenWorld only.
- **`code-facts run` records NO-VERDICT** for a witness whose last line is "§X VERDICT PASS" (errors_tab, save_refusal_status, kanban_field): it wants `_VERDICT` or `verdict=`. New witnesses write the second form; the three old ones are still to mend (roadmap AB).
- **`impact --changed --gate` after a merge of main asks for the base first** (`behind_base=Y`); a record made before the merge is STALE: run the gate's witnesses again after the last commit.
- **Two branches that each accept the same ratchet** (`cross_app_files`) collide in the row: take main's row, measure after the merge (a dictionary build), write the measured value, and keep every reason in the text.
- **The film listener** mishears a short order that ends in "it" or in a field's name alone; a spoken line plays before its step and lengthens the film by its whole length (`prompts/ERP_COURSE.md` section 5).
- **Open reds seen, not this session's:** `witness_notable_message.js` (1 of 5) and `witness_views_overlay.js` (6 of 7) on main, the same rows on a branch · W-SCHEDULE-EDIT E6 once in nine (tenth close) · the SQL Doctor Checkup prints nothing in its witnesses on d8c971224 (doctor_vr52100, checkup_inspect).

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
  5. **ONE SESSION FOR THE MODELLER AND RVT LANES, this one** (cabling has its own, START HERE) (owner, 2026-12-31: *"I won't maintain more sessions only yours"*; the same day: *"I wrapped them up. Their prompt roadmaps are good enough to let them be hands free under your oversight"*):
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
