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
**One session for JASAD, the ERP course, cabling and its films, and the lanes' agents.** Closed on the owner's word: *"Wrap whole session up, calm down any agents, to resume in new session."* Builders this session: seven Opus and two Sonnet, three to four at a time, heavy jobs through `~/.cache/jasad_2027c/one.sh`; the machine held (load 4 to 9). My reading, not the owner's words: the next session starts at two builders and measures first.

**FIRST, in the new session, in this order:**
1. **Two builders were stopped mid-work at the close. Each left its branch pushed and a hand-over file. Read the file, then resume the work with ONE builder each (or do it here):**
   | Work | bim-ootb branch (pushed, no pull request) | Hand-over | Spec |
   |---|---|---|---|
   | The found joints as a layer of the Viewer's Find panel (slice J); then the cable lit and walked on a phone, and the phone ASKING when its model is old or missing (slice K, K6, K7) | `cabling/joints-in-find`: head 002f14bab, three commits. Proven on the branch: slice J `§W_JOINT_FIND pass=62 fail=0 unsure=0 verdict=PASS` (neutral copy: 669 found + 3 confirmed = 672 rows, Find axis "Joints found (672)"); K1 to K5 `§W_CABLE_PHONE pass=24 fail=0 verdict=PASS`; K6, K7 `§W_LINK_BASE pass=16 fail=0 verdict=PASS`. NOT run on the head: the witnesses again after `viewer/scene.js` and `viewer/main.js` changed, five cache and open-file witnesses, the gate, the contract check, the ratchet, `check --ci`, boot weight. It ASSUMED the link's form (`find=`, `dbhash=` = SHA-256 of the model file by `FileStore.sha256Hex`, `dbname=`, `db=` only for a model on the web): the ERP side writes no identity yet | `~/.cache/jasad_2027d/jointsfind/HANDOVER.md` | `SPEC.md` beside it; `prompts/datacentre_cabling.md` B10 |
   | The day sheet's rows and PDF carry the address of their line's cable, and that address names its model (slice 1); the Dashboard shows work done, in progress, pending, and the Requests (slice 2) | `cabling/sheet-link-dash-status`: head a32b6c661. Proven on the branch: slice 1 `§SHEET_LINK_VERDICT pass=12 fail=0 inconclusive=0 red_controls=5 of 5 verdict=PASS` (legacy makes no link in a report, so the address prints as a QR; on our page and PDF it can also be pressed); slice 2 `§WORK_STATE_VERDICT judged=12 fail=0 inconclusive=0 red=4/4 verdict=PASS`. NOT done: the link naming its model (spec only, end of SPEC_1.md; it must land together with the Viewer side), the dictionary after the last commit, `impact --changed`, `check --ci`; ratchet `cross_app_files` 231 to 232 to accept or refuse. Owed to the pilot, NOT put on it: pack 13.1.4 (scripts only; pack 13.1.1 must go in first: the pilot has no `BIM_ViewerURL` column) and five scripts of Dashboard rows, order in the hand-over | `~/.cache/jasad_2027d/sheetdash/HANDOVER.md` | `SPEC_1.md`, `SPEC_2.md` beside it |
   If `~/.cache/jasad_2027d/` is gone, the branches' own commit messages say what is proven and what is "WIP, NOT PROVEN". Both builders were told: nothing is put on the pilot iDempiere by them.
2. **Then the Cabling films are cut again, ONE cut each, with EVERY request of the owner's review resolved** (`prompts/datacentre_cabling.md`, START HERE, FILM; memory note `reference_resume_film`, its last section: he called the in-between cut v4 "moot"). The requests, his words in the lane desk notes [dc9686d], [5540008], [5b66847]:
   - Part 1: at 0:32 zoom in close while the joints are made, so one row is seen forming · say what a joint is (a connection between the ends of tray parts, not part of a cable) and show the joints under their Find layer · at 1:47 expand Cabling and click its next-level types so the picture moves during the narration · say where the engineer's 60.0 m comes from (his own cable list) and that the trial cable was chosen because it agrees (over 150 runs: 7,892 m against 6,952 m walked, 7.6 m a run more, then a typical miss of 3.3 m, 49 % within a tenth) · a prior-art last card (Bentley Raceway and Cable Management; Caneco BIM; AutoCT; CYPE Open BIM Cable Routing; Revit's Show Disconnects: each read on its own page 2027-01-02) · the last card says it is an aid for checking containment and turning a cable list into orders, not a cable-design tool.
   - Part 2: the cable on the contractor's phone, opened from the day sheet's PDF link, in a phone frame, the cable lit along its way, the walk with its waypoints, two fingers zooming · the Dashboard's status graphs (done, in progress, pending, Request issues).
   - Both: the last card names Adithya S only (memory note `feedback_film_last_card_two_bim_engineers`, the exception). NOT in the films (his word): the scheme of B9 and B10.
   The film builder is ONE `model: "sonnet"` agent; scripts are on master (`scripts/film_cabling/`, BIMCompiler #2290 if merged: check). A take of the 3D model needs the graphics card and his word for THAT take; the ERP's windows need none.
3. **The next docs publish** holds the JASAD course page (BIMCompiler #2289, on master) and this close's prompt files. Not done at this close: his yes of the morning was for that publish. Ask once, then `scripts/safe_gh_deploy.sh`, `DRY_RUN=1` first, from a docs-only sparse tree of master **that also holds `/prompts/CODE_ARCHITECTURE_DESIGN.md` and `/prompts/JASAD_ROADMAP.md`** (two pages of `docs/` are links to them; the build stops without them).

**The owner's words of this session (each is decided: do not ask again):**
| Verbatim | What it decides |
|---|---|
| *"You may publish the whole list doc"* | the docs publish of 2027-01-02 06:29 (done) |
| *"Let the v2 stay"* | ERP film 10 on YouTube is its cut v2 |
| *"Go ahead with kernel_erp log as advised"* | `prompts/SQL_DOCTOR.md` §D12.5 (built) |
| *"Make the iDempiere tenant a full working company"* | `prompts/MIGRATE_INSTALL_TENANT.md` §TENANT-COMPANY (live) |
| *"Use std public rates by the locale you have set. This is a demo, so any sample will do"* | the Cabling films' rates and contractor |
| *"At least do film in 2 parts. The BIM and ERP"* | two Cabling films |
| *"In last card do not state Syafiee MR as he be showing this to his boss."* | the Cabling films' last card |
| *"YOu done v4 which is moot as the edits asked for are not there. Do not patch as such again."* | one next cut with every request resolved |
| *"Actually there's no segregation when loading. The Viewers already has no editing or modelling tools."* | the Viewer may load and fold anything; the rule is who AUTHORS design (memory note `feedback_modelling_not_in_viewer`) |
| *"Yes and if the mobile has old version it is asked to fetch a new one either thru given URL if the DB is given online, or it has to ask via social media file to save locally first."* | the model on another device: `prompts/datacentre_cabling.md` B10 |
| *"Yes"* (asked: may scenes 1 to 4 be taken on the graphics card now) | that take only |

**LIVE, each read back:**
| What a person gets | Where |
|---|---|
| The ERP, step by step: ten lessons with pictures and films, the printed workshop guide with its PDF (74 pages), the ERP guide's four walk-throughs | BIMCompiler #2288 (closed #238), published 06:29; lessons right 10 of 10 on the live site |
| ERP: a refused save says so, as legacy does (said 236 of 236 refused windows, was 226); the About tab has its content | bim-ootb #4515 (issue #4514); checked on the live page in Firefox |
| ERP, Viewer, Dashboard: the faults of the cabling film's second rehearsal | bim-ootb #4513 (issue #4512) |
| The tenant "iDempiere" is a full working company: every Organization of its Sales Order offers a Warehouse (8 of 8, was 0 of 8), the trade cycle runs to its end on its own data | bim-ootb #4517 (issue #4516); checked on the live page in Firefox |
| The log file `kernel_erp_<date>_<n>.log` behind legacy's "iDempiere Log" button (System only, as legacy); W-LOG-FILE 18 of 18 on Chromium and Firefox | bim-ootb #4519 (issue #4518): merged 11:38, live 11:41 (main 65314ac2a); on the live page in Firefox and Chromium: GardenAdmin sees no such button, System does, and after a refused save its list names `kernel_erp_2027-01-02_0.log`, 213 bytes |
| `witness_seam_w3_viewercache` has a verdict again | bim-ootb #4511 |
| JASAD course book: exercise 1.1 step 4 follows today's code; W-JASAD-COURSE 35 of 35 | BIMCompiler #2289, on master, NOT published |
**With the owner, as drafts, nothing posted:** Cabling Film part 1 `~/Videos/_drafts/Cabling_part_1_BIM_EN_v4/` (174.7 s) and part 2 `~/Videos/_drafts/Cabling_part_2_ERP_EN_v4/` (203.5 s); cuts v1 to v3 of both still carry the name that v4 drops.
**The pilot iDempiere and postgres were stopped at this close** (started 06:44 for five parity gates, all `new=[]`).

**The work after the three items above, in this order:**
1. **The model on another device** (`prompts/datacentre_cabling.md` B9, B10): after P1 to P4 come P5 (the cabling result replayed into the Viewer as entries) and P6 (the task and its progress through the relay), each with a two-device witness. To be run, not assumed: the time to fingerprint a 135 MB file on a phone; a link opened in a chat app's own browser or an iPhone home-screen app (storage is per browser); a full phone.
2. **W-PROPOSER-GUIDE is red on main, two rows, by time** (rows G5 and G6; lane desk [3814283]): run it with more processors or raise its protocol time limit. Not touched this session.
3. **The Credits tab of the About box** is empty. Legacy's is a page with twelve pictures, mostly company logos; the repository's licence note does not cover them. ⛔ Asked of the owner 2027-01-02, not answered: the same names as plain text, without the logos?
4. **The walk-throughs of `docs/ERPUserGuide.md` shrink to a table of links** to the lessons (`prompts/ERP_COURSE.md` section 5, "Left") · **ERP lesson 9** waits for legacy's accounting viewer and report tab (parity desk [9f16435]).
5. **The other migrated tenants** (Odoo, SAP Flights, Oracle Scott, Dynamics Cronus) have no warehouse and no AD_ClientInfo row: the fault the iDempiere tenant had. He asked for that one only.
6. **Cabling, seen in the films' takes, not mended:** the trial cable was accepted at 59.9 m and its saved route reads 49.7 m after the crossing answers, unsaid · the Project Order's "BIM Model" field shows an address that carries the model's file name · the day sheet's report is titled "Work Order Day Sheet - Copy Record" · the Dashboard tile says "0% of ordered" after a receipt · page-load 404s in each take, addresses not captured.
7. **Desk notes left this session:** security [63cd325] (the plugin console may stay writable after System logs out: read in code, not tested) · parity [0b8cb1c] (a new Sales Order takes the Organization's warehouse, not the sign-in's), [bb64527] (two reds on main, three refusals read in code, defaults missing at New).
8. **Paused, each commit says what is next** (unchanged from the tenth close): `modeller/room-click` · `rvt/box-wall-angle`, `rvt/wall-length-once`, `rvt/wall-height-instrument` · `docs/modeller-guide-easy-gaps` · `prune/parity-file`.

**Learned this session (each cost time):**
- **A tree rebuilt after `/tmp` was cleared is THIN.** Three runs stopped on files my sparse list lacked, none on the work: the film's cut (`/scripts/film_author_on_the_fly/`), the publish's dry run (the two linked prompt files), W-JASAD-COURSE (the whole `docs/` for its small site). Before believing a red from a new tree, read its first error: "no such file" is the tree.
- **A bot merge starts no deploy** (known), and I let one sit unpublished for 100 minutes while a long builder ran. Since then: a watcher that waits for the merge, starts `deploy-pages.yml`, reads a changed file back and runs the owner's own case on the live page (`~/.cache/jasad_2027d/ffprobe/`: `con.js`, `probe.js`, `tenants.js`, `logbtn.js`; Playwright is at `~/bim-ootb/tests/node_modules/playwright`, its Firefox is 148).
- **An owner's report is reproduced before it is explained.** His "no Warehouse for any Organization" was not Firefox and not the sign-in: it was the tenant "iDempiere". A sweep over ALL tenants of the sign-in card found it; the first probes looked at GardenWorld only.
- **After a film review, no in-between cut.** I sent v4 with one card changed; he called it moot. Collect every request, build the app work they need, then one cut.
- **I read his rule on the Viewer too widely.** "Modelling is not in the Viewer" is about who authors design. It says nothing against sending something INTO the Viewer; and there is no split by kind on the loading side. A design talk with him goes one detail at a time: state what I understood in two lines, then one question.
- **A builder wrote to the pilot iDempiere against its brief.** It ran two existing Dashboard witnesses without reading them first: `capex/tests/witness_pa_tiles.js` (twice) re-saved 32 CAPEX goals on the PILOT (PA_Goal 1000031 to 1000064: target + 1 and back, actual, last run, performance) and made and deleted temporary goals (36 stand, none left over); `witness_ws_migration.js` made and dropped its own database `capex_ws_mig`. Nothing was put back: the only snapshot, `idempiere_pilot_20270101_225719.dump`, is from BEFORE pack 13.1.3 went in, so restoring it would take the pack out. Not judged after it: run the parity gate once (`new=[]` expected) before the pilot is trusted as the oracle again. **For every brief from now on: "read a witness for database writes before running it; these two write to the pilot: never run them".**
- **A time in a desk note is read from the clock** (`date`), never typed.
- **`code-facts run` records NO-VERDICT** for a witness whose last line is "§X VERDICT PASS" (errors_tab, save_refusal_status, kanban_field): it wants `_VERDICT` or `verdict=`. New witnesses write the second form; the three old ones are still to mend (roadmap AB).
- **`impact --changed --gate` after a merge of main asks for the base first**, and a record made before the merge is STALE: run the gate's witnesses again after the last commit.
- **Two branches that each accept the same ratchet** collide in the row: take main's row, measure after the merge (a dictionary build), write the measured value, keep every reason in the text.
- **The pilot gate** (`bump.js <erp files> --write`, `MEM=10G` in front of the door) needs the pilot UP: `~/idempiere-pilot/start.sh`, then `:8088/webui/` = 200. Five ran today, about 12 minutes each, all `verdicts=5 new=[]`. A press of `capex/` or `viewer/` files alone has rewritten `erp/` codes without the gate: look at `git diff` after every press.
- **Open reds seen, not this session's:** `witness_notable_message.js` (1 of 5) and `witness_views_overlay.js` (6 of 7) on main · the SQL Doctor Checkup prints nothing in its witnesses (doctor_vr52100, checkup_inspect 5 of 8) · the Modeller's `witness_boot_weight.js` 23 of 24 on main (two files loaded before their first use).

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
