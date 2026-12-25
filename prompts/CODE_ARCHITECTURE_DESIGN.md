# ⚠ DO NOT REMOVE — SCOPE: JASAD ("JS in AD"), the code-design and developer-tooling lane for bim-ootb: turn implicit structure into declared, generated, checked structure, WITHOUT a build step, TypeScript in the app, a framework or a new runtime dependency, and keeping lazy loading. Spec first, then a witness-led build in small PRs. Read the log after every run: an exit code is not evidence. Honour this block until every part is ✅ or ⛔.

**"resume JASAD" = "resume software" = "resume VSC" land here.** Cut to this short form 2026-12-20 (owner: *"Consolidate it as terse as can"*).
**Nothing was lost:** the file as it stood before the cut (1,999 lines: every build spec, result, verdict line, decision in the owner's words) is
`prompts/archive/CODE_ARCHITECTURE_DESIGN_full_history_2026-11-18_to_2026-12-20.md`. Any name another file cites ("G13 RESULT", "§F.36",
"B4-HASH RESULT", "IMPACT OF A CHANGE", "RESUME 7" …) is a heading there. Earlier cuts: `…_2026-11-13_to_2026-11-14.md`, `…_2026-11-15_to_2026-11-18.md`.
**Which repo a path means:** code paths (`erp/`, `viewer/`, `modeller/`, `devtools/`, `scripts/gen_*`, `witness_kit/`) are **bim-ootb**;
`prompts/`, `docs/`, `scripts/code_arch/`, `scripts/film_*` are **bim-compiler**.

---

## ▶▶▶ 2026-12-25 CLOSE (twenty-eighth session): READ THIS BEFORE THE BLOCK BELOW
The pause of session 27 ended and the nine slices are now ONE branch, bim-ootb **`feat/jasad-s27-integration`** (pushed, head `873429bbf`, `[skip ci]`; worktree `/tmp/wt-ootb-jasad-int`). **No pull request yet; nothing on main.**
- **Done:** R6, R5b, R3 finished and green alone (R6: PORTS in the query witness, a fifth hover; R3: the ratchet kind failed on a BETTER row, gate numbers compared on both sides); T1, T4 read. All merged with main (through #4349); x's layer column applied, its two gating ratchets added (108 / 108: **tell the parity lane these two names when merged**). `about`'s witness now counts T1's facts.
- **FIRST on resume:** (1) two witnesses red on the merged tree only: `witness_codefacts_ad_editor` / `witness_ad_editor` (`addon_same=3/6 staged_seen=3/6 never_waits=N`) and `witness_code_dict_home` (`readers_through_one_function=13/14`). (2) Run the 22 witnesses not reached: list `~/.cache/jasad_s27/int/witnesses.txt`, done `…/summary.txt`, runner `~/.cache/jasad_s27/int_wit.sh`. (3) `check --ci`, `gen_manifest.js --check`, one issue, one PR (its head commit without `[skip ci]`), merge. (4) `witness_ratchet`'s four WORSE are other lanes' app files (boot bytes modeller and ERP, files over 2,000 lines, the longest file): tell those lanes, do not accept them here.
- **Then:** fast-forward `~/bim-ootb`, rebuild the shared dictionary, reinstall the add-on; paste each slice's GUIDE and STATUS blocks (`~/.cache/jasad_s27/<prefix>/RESULT.md`) and letters Y (`review/RESULT.md`) and Z (`z0/SPEC_Z.md`) into the roadmap; drop the "only after it merges" line of `MODELLER_MASTER.md` §JASAD; docs publish on the owner's yes.
- **The owner's new requirement (2026-12-25):** JASAD must cover the Modeller well enough that he can carry on by hand without AI. Checklist: `MODELLER_MASTER.md` §JASAD. Still to study: what the tools miss for Modeller authoring work (mesh buffers and typed arrays are in no dictionary row).
- Still not answered by him: one prompt for typing (red1 shell forwards words to Code Facts).

## ▶▶ RESUME HERE FIRST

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

**STATE, 2026-12-24 CLOSE (twenty-sixth session: the two parked branches finished and merged, and roadmap letter V, the Application Dictionary asked live; the last bullet).** Parts A, B done. Part F (**Code Facts**: the VS Code add-on + terminal command) and Part G (the
**Code Dictionary**) built through G14. The guides are three pages: `docs/DeveloperGuide.md` (the codebase), `docs/JASADDeveloperGuide.md` (use
the tools), `docs/JASADTechnicalGuide.md` (how they work). Films: CH 0 films 1 to 10, the eight-episode tutorial (`prompts/FILM_IMMERSIVE_SOFTWARE.md`).
Every READY item of the roadmap's letters A to L is ✅ (the roadmap's TRIAGE table says which PR).
- **DICTIONARY SAVE:** G2a, **G2b B1 and B2 merged** (bim-ootb #4262, #4267, #4276): `common/dict_save.js`, six verbs + `prepare`, 35 Viewer
  saves through it. **B2b** (bim-ootb #4278; roadmap G2b "B2b"): a save written new is declared (`node scripts/dict_save_freeze.js --new
  <file>:<line>`; `--changed`, `--drop <file>`; a move said to be new is REFUSED), **W-DICT-SAVE is a CI step**, and the engine is in the
  load-order check (12 edges). **B3 the Modeller** (bim-ootb #4289; roadmap STATUS — G2b): the Modeller's page and its IFC-open worker load
  the engine; 56 more saves moved (91 through the engine in all); the ratchet `hand_written_row_saves` is 121 and **GATES** (the live
  sessions were told once). 34 stay with a reason each; 27 of them wait only for B3b. Merged and live (main `727b424be`), and proved on the
  REAL page: `scripts/code_arch/dict_save_page_probe.js <bim-ootb root>` (headless, software GL) → `§DICT_SAVE_PAGE … verdict=PASS`, red on
  the tree before B3.
  **B3b, merged and live** (bim-ootb #4293, PR #4296 → main `79351262c`; roadmap G2b "B3b — BUILD SPEC" and STATUS): the freeze script reads every run of a prepared statement (one
  array literal, or values one by one; a statement run from several places); **26 more saves moved, the shared IFC extractor's** (117
  through the engine; ratchet `hand_written_row_saves` **95**; 15 stay, each with its reason). The extractor takes the engine at CALL
  time. End of the chain: bim-compiler `scripts/code_arch/extract_same_probe.js` (W-EXTRACT-SAME: main's extractor against the branch's
  on tracked IFC files: `same_tables=93/93 … saves_exercised=21/26 … delta_pct=0.47 … verdict=PASS`; the five it names rest on W-DICT-SAVE).
  The page probe gained P6 and a site mode: `dict_save_page_probe.js https://red1oon.github.io/bim-ootb` → the DEPLOYED Modeller's own
  worker opens `IFC/Duplex_ARC.ifc` with its statements prepared through the engine (`worker_opens_ifc=Y worker_prepares=25 … verdict=PASS`;
  red on a tree before B3b: 2).
- **NAMES AND THE COMB (roadmap letter O):** `code-facts broken` (what did my change break, as an editor lists compile errors), `code-facts unread`
  (`--reasons`, `--cut --write`), a first cut of 18 never-read fields (334 → 316), and **the VS Code button** (*Code Facts: What did my change
  break?* → the Problems list). bim-ootb #4269, #4275. W-BROKEN PASS at two levels (the lib; the registered command through the stub).
  **O5 + O1b** (bim-ootb #4279): `// KEEP: <why>` on the line of a write keeps a field (class `kept`, never cut); `unread --twice`; two
  reported ratchets, `app_fields_set_never_read` 316 and `app_functions_defined_twice` 6.
  **O6 + O3b** (bim-ootb #4290, main `4b6862718`): the add-on's **Check** writes the service workers before its audit (it failed on EVERY fresh checkout since
  the workers left git: the Quick Start's step 6); the comb says what keeps a field by the parse (`named only by a test or a test's
  baseline` 105 · `named elsewhere in this repo` 17 · a comment is no reader). **The plan to cut "members of another object" by the parse is
  WITHDRAWN:** each one read was a real read of the shared object under a local name (`a.`, `A2.`, `A()`), which the field index does not
  tie (roadmap O7).
  **O7, merged** (bim-ootb #4294, PR #4296; roadmap "O7 — MEASURED, then BUILD SPEC" and STATUS — O): **the field index ties a local name of the shared
  object** the file itself gives it (`var a = window.APP`, `A2 = A`, `A().x`), EXACT only: rule R14, 648 sites, 0 lost, falsifier
  `APPSURF_NO_ALIAS=1`. Never-read fields 316 → **288** (29 the films read left the list), phantoms → 133, 8 fields that were in no index.
  `broken` now lists those readers. NOT tied: a parameter handed the object (`function go(a)`), a by-name-only tie under another name
  (measured false), the editor's F12 on `a.x` (O7b).
- **THE DOCUMENTATION (letter P):** the guides and the whole site checked by `scripts/code_arch/doc_xref.js` (0 broken links), a second pass on
  the four developer pages; BIMCompiler #2104, #2108, published. Its open items: the Modeller hover index builds again (bim-ootb #4287) · the
  language sites' pictures reach the English site's files (`hooks/i18n_pages.py` rule 4, W-DOCS-I18N I12: 967 broken paths → 0;
  `prompts/DOCS_I18N.md` §6h) · the ZIP without service workers is handed to the release lane (`prompts/OFFLINE_GITHUB_RELEASE_BUNDLE.md`).
- **SDK (letter M):** no separate zip; the repository + the add-on file + the guides linked from each release (`JASAD.md`, bim-ootb #4264).
  **M2 W-SDK-FRESH** (bim-ootb #4290): a fresh clone with an empty home folder + `node scripts/setup.js` gives working tools (8 of 8); a
  stranger's dictionary judges 45 fewer Viewer statements (this machine's reference databases are not in a fresh copy).
- **THE REVIEW OF 2026-12-23** (twenty-fifth session; roadmap letters **Q, R, S**; a review and specs, nothing built). The 10 commits other
  lanes merged since the last close keep to the frame in behaviour: `contract` 3/3 PASS, `pure` PASS, `broken` no app row, W-DICT-SAVE
  117/117 + 2 new. **Two holes in the TOOLING, both measured:** `common/` is in no app (379 statements, 66 writes on 29 tables that no
  check sees; it forced a restated CREATE and a second save of `model_views`) · the dictionary ties a module global's local name by a
  file-wide name match (well over a thousand of 3,196 such rows wrong by an independent probe; `complete` after `DictSave.` offers four
  members that are not the engine's).
  Nine tooling specs (R1 to R9), six lines proposed for the JASAD rule (S, the owner's), **FILM 11** specced and rehearsed
  (`prompts/FILM_IMMERSIVE_SOFTWARE.md`, its last section: JASAD case study 1, *Change it, and prove it*).
- **THE BUILDS OF 2026-12-23 (roadmap STATUS — R and STATUS — T hold every line).** Verified by the lead and put to merge at the
  close: **R1** `common/` is the dictionary's fourth app, with the six lines of S in the JASAD rule and W-DICT-SAVE's pilot moved
  to `issue_snags` (bim-ootb #4316) · **R9a, R9d, R5** the field index reads git's list, the editor warns on a stale version
  code again, `code-facts broken --tables` (bim-ootb #4317). **Parked at that close, finished and MERGED on 2026-12-24 (the next bullet):**
  `feat/jasad-dict-2` (R2 built and proved one edit before the close, R1b's rule built, R9c built; issue #4318) and
  `feat/jasad-tools-2` (R8, R7, T3 built; issue #4319): each branch's head commit BODY is its hand-over. New specs: letter T
  (T0 ask first, T1 `@answers`, T2, T3, T4: the five blind spots the Modeller 2D lane relayed; its five storey-floor tags are on
  main), R1b, R5b, R7b, R9c, R9d, and two notes for later (U the rvt / IFC twin map, U2 lenses). **FILM 11** is built, v2
  accepted by the owner (*"film is ok"*): `~/Videos/JASAD_Case_Study_01_Change_And_Prove_EN_AFTER_2026-12-23_v2.mp4`; its
  learning points are in `prompts/FILM_NARRATION.md` ("THE DEVELOPER'S STEP-THROUGH, ILLUSTRATED").

- **THE BUILDS OF 2026-12-24 (roadmap STATUS — R, STATUS — V).** The two parked branches are MERGED: **R8, R7, T3** (bim-ootb
  #4325 → `601a1c8c0`: the Quick Start as the editor's walkthrough, *Run the witnesses of my change*, a witnessed building served
  under its real name) and **R1b, R2, R9c** (bim-ootb #4328 → `7a17b8f19`: the room routine `viewer/lib/room_walker.js` is read,
  58 functions / 11 § tags / 7 writes; a module's local name tied by its declaration, 0 wrong of 1,617; the freeze names
  `--rev HEAD`). **Letter V, the owner's idea of the day** (*"using the AD metadata to be more useful in giving code assist and
  functional insight … the power of having dynamic reference"*): the tools ASK the ERP's Application Dictionary at the moment of
  the question and never copy it. **V0 measured, V1 built and MERGED** (bim-ootb #4327 → `6c85f7e43`): `code-facts ad C_Order.DocStatus` (the AD's row,
  its list values, the windows that show it, every code layer on it with its line), `q @code-of-window`, `@window-of`,
  `@unported`, `--ad <saved tenant>`; `§AD_REF_W … same_as_hand_sql=9971/9971 staged_seen=8/8 … copied_rows=0 … red=2/2 …
  verdict=PASS`. Guides: JASAD Developer Guide §4.5, Technical Guide §7.2 and two lines of §4.
- **LATER THE SAME DAY (roadmap letter W, V1b, B1b).** The owner asked whether Parity's and Modeller 2D's recent work breaks the
  code insights: **it does not** (letter W: every gate PASS on six commits and on the open 2D draft). What it showed is the TOOL
  falling behind: statements it could not judge 461 → 524 → 540, because it judged ERP statements against the seed file (402
  tables) while the started app has 897. **V1b, merged** (bim-ootb #4338): the dictionary asks the started kernel for its schema;
  unjudged 540 → **288**, `unknown-table` lines in the editor on those lanes' files 92 → 2, three real faults of ERP code told to
  the Parity lane (its G14 to G16). `q @unported`'s parity trap and W-CF-QUERY's trap are in the traps below.

**⏸ THE LANE IS PAUSED BY THE OWNER (2026-12-24, verbatim): *"Note this roadmap in JASAD prompt, we shall come to them in future session
after some more dev finsihign on Modeller and parity."*** Nothing below is started until he says "resume JASAD". A session of another
lane that finds a fault of the tools reports it here (roadmap STATUS), it does not build it.

**THE ROADMAP HE WAS GIVEN, in the order advised (he asked for each to be explained; this is that explanation, kept in his terms).**
| # | Item (spec) | Now | After | Size |
|---|---|---|---|---|
| 1 | **A dictionary per checkout** (roadmap **B1b**) | one dictionary file for the machine: a build from any lane's work folder replaces the owner's, and his editor answers for that lane's branch (five times; the last 2026-12-24 noon) | each work folder has its own, named from its path; nobody's build can touch another's | small |
| 1b | **One prompt for typing** (resume item 2c; HIS YES FIRST: it changes the red1 shell) | two programs typed at a terminal: the **red1 shell** (do it in the ERP / the model) and **Code Facts** (what code is behind it) | the red1 shell forwards a word family to Code Facts (`code ad C_Order.DocStatus`), with its type assist on table and column names; then a few sentence shapes under the NL law | small, then medium |
| 2 | **The AD inside the editor** (roadmap **V2**, then V4) | lesson 9's answers are typed commands in the terminal | hover a column in a SQL string: its AD name, help, list values or the table it points to, the windows that show it, the rules on it · `docstatus = '` offers the list's values · F12 on `C_BPartner_ID` lands on that table. iDempiere's Table and Column with Zoom, in the code editor | several days |
| 3 | **Lesson 11, "Keep the old statement, then prove old equals new"** (a film + its course exercise) | the case study's Keep and Write steps stand on no lesson | the freeze of the old SQL, the save through the dictionary, the witness that runs both on the same rows; in the hand-band format WITH his correction (the band = exact input only) | a day |
| 4 | **Ask first, and the `@answers` reader** (roadmap **T0**, **T1 + T2**) | a search by name misses the code that already does a thing (five producers of "a storey's floor", none found) | `code-facts about <word>`: the tables, the functions that WRITE them whatever their name, the tags, the witnesses · a tag `@answers` on a producer is read: each producer shows the others, a new one gets a hint | small, then medium |

**THREE HOVERS, so they are not confused (he asked 2026-12-24 whether the editor's hover is the one over the canvas and the ERP panel).**
| Hover | Where you point | What it says | Built |
|---|---|---|---|
| the canvas hover (`devtools/hover/dxf_hover.js`) | a body on the Modeller's canvas, in the running page | the line of code that built it and the layers behind it | yes (dev overlay, a bookmark) |
| the ERP field hover (`devtools/hover/erp_hover.js`) | a field of an open ERP window, in the running page | every layer of code on that field, in the order it fires, with file and line | yes (dev overlay, a bookmark) |
| the editor hover (the Code Facts add-on) | a name in the CODE's text, in VS Code | today: a shared-object field, a table, a § tag. **V2 adds a column**, with the ERP field hover's own answer | part; V2 is item 2 |
The ERP field hover and V2's editor hover are ONE reader (`stackFor`) reached from two sides: from the screen to the code, and from the
code to the screen. The canvas hover is a separate thing, for a building's bodies.

**▶ NEXT SESSION, in order** (each is a build spec in `prompts/JASAD_ROADMAP.md`; read that letter's STATUS first). **Merges are bunched at the
close** (owner 2026-12-22; standing rule below): build and commit locally, merge together at the end.
1. **Check first what the close left:** every pull request of the session is MERGED. bim-ootb: #4325, #4328, #4327 (V1), #4330
   (the `check` verb's witness), #4334 (the root `CLAUDE.md`), #4338 (V1b); main `2867c7134`. BIMCompiler: #2149, #2157 (the
   films' scripts and the course), and the one that carries this line. `~/bim-ootb` is fast-forwarded, the shared dictionary
   rebuilt (it was OVERWRITTEN at noon by another lane's worktree: roadmap B1b is the cure), the add-on reinstalled (the owner
   reloads the window).
2. **For the owner.** (a) THE DOCS ARE PUBLISHED, twice that day on his word (the second: *"yes publish"*, 2026-12-24 11:42 UTC,
   master `3c653aedf`; `§GUARD result=PASS` live=1326 new=1343, canaries 200; fetched back: the course's films table, playlist,
   13 "Watch first" lines, exercise 1.10). The guard had ABORTED on ONE picture, `img/jasad_course/ex3-5-s7.png` 11,525 → 9,642 B:
   a real change (the exercise's command prints one line fewer), published with `ALLOW_SHRINK=1 paths="img/jasad_course/ex3-5-s7.png"`.
   (b) THE FILMS OF THE DAY (`prompts/FILM_IMMERSIVE_SOFTWARE.md`, its last sections): `JASAD_Tutorial_09_Ask_The_Business_
   Dictionary…v1`, `JASAD_Tutorial_10_What_Did_My_Change_Break…v2`, the slow recut of case study 1 in two parts (`…Part_1_Change_
   It…v3`, `…Part_2_Prove_It…v4`), all `~/Videos`; he watched ONE combined phone cut (`JASAD_Lessons_09_10_and_Case_Study_01_
   Combined…v2_mobile.mp4`). **His verdict (verbatim): *"it is impressive and a lot to unpack for me … As an iDempiere coder i feel
   at home to pick this up. Good work."* and *"Now is accepted as prototype films."*** PROTOTYPES: not for upload until he says;
   when he uploads, the addresses go into `scripts/jasad_course/films.json` (`address`), then `node scripts/jasad_course/gen_
   course.js --render`. **His correction, binding from the next film:** the top-left hand band holds exact user input ONLY, no word
   of the film (`prompts/FILM_NARRATION.md`, "THE OWNER'S CORRECTION" under the user's-hand house style). Next lesson by the gap
   table: **11 "Keep the old statement, then prove old equals new"**. `~/.cache/film_jasad_case` (306 MB) waits for his word to delete.
   (c) **ONE DOOR FOR TYPING (advice given, he has NOT answered; ask once).** He asked whether Code Facts absorbs the earlier
   CLI: no (no door file names Code Facts; the dictionary reads the door's 24 files). The names confused him until "red1 shell"
   was said: say **red1 shell** for the CLI lane's program and **Code Facts** for this one, never "the CLI". Advice: the red1 shell
   forwards a small word family to Code Facts (`code ad C_Order.DocStatus`), calling the same library, so its type assist and
   "nearest name" work on table and column names; then a few sentence shapes ("what is X", "where is X shown", "what runs when X
   is saved") through the shell's word table, under the NL law. It changes the shell (the CLI lane's file, shipped behaviour):
   his yes first. Proposed place: after B1b, before V2. (d) His advice-given items stand: the 4D saves not moved now · the
   release ZIP with the release lane.
3. **B1b first, small** (roadmap: a dictionary belongs to the checkout it was built from; the shared one was overwritten a fifth time). **Then V2, the AD in the editor** (roadmap letter V; the owner's idea continued): hover on a column in a SQL string, a list's values
   offered after `= '`, F12 to a reference's table. First V0c (where a column is named outside SQL). The kernel cannot start
   inside the add-on: ask the verb as a child process and keep the answers for the session. Then V4 (`context` says which windows
   a file serves; the touch panel asks the AD and the generated `erp_model.gen.json` is deleted); V3 only if V0c shows a wrong value.
3b. **The stack, dictionary lane** (Opus builders for it, owner 2026-12-23; at most two; every heavy job under `flock
   ~/.cache/jasad_heavy.lock nice -n 19 ionice -c3 taskset -c <four cores>`): T0 (`code-facts about`), T1 + T2 (`@answers`), R5b,
   R6, T4. **Tools lane:** R7b. **After both:** R3 (`code-facts review`), R4 (the dictionary save in the editor). The course: unit
   4's two exercises that cite FILM 11 (roadmap H5). **Small, found this session (roadmap STATUS — R):** W-MANIFEST-ROUNDTRIP's claim C9 run whole (it should skip a file
   newer than the switch commit) · `gen_app_surface.js:53` and `sustain.js:14` still call every `lib/` path bundled.
4. **O3 next cuts, now on the true list (288):** (a) a person reads the 39 functions nobody calls and marks the console helpers `// KEEP:
   <why>` · (c) the test-only bucket (105 + 81), per test · (d) the 6 functions defined twice, each with its lane told first · the two
   fields in `viewer/streaming.js` (the Revit lane's file: tell it first) · `__cease3DProbe`, set as `A2.` in `viewer/maxq_start.js` and
   read by nobody (a fenced file: say it to the film lane, do not cut) · the button's third level (the real editor).
5. **O7b** (roadmap STATUS — O, last line; small each): F12 / hover on `a.x` in the editor · a parameter that every call in the file hands
   the object (2 reads measured).
6. **B5** (roadmap G2b, after "B2b"): the order check sees a local alias of the global object; 32 order-forcing edges to read one by one.
   Then **N3** by the dependency tool's count (roadmap STATUS — N says why the specced way cannot gate).
7. **M2's findings** (roadmap STATUS — M) and **N1** (witnesses through `witness_kit/paths.js`); then **N0, N4** (N0 has almost nothing to
   compare until N1 and N4 have their ratchets).
8. **G2b, what is left:** B4 is the owner's (the fenced files). 15 saves stay with a reason each (roadmap STATUS — G2b, B3b). Five moved
   saves have no tracked IFC that exercises them (a file that states a schedule; one with the DXF2BIM evidence set): W-EXTRACT-SAME names
   them; a small tracked file of each kind would close it.
**Open with the owner:** item 2 above. Standing: G1, G4, G5, J4 L1, K3 (roadmap ⛔ list) · N2 (phantom fields: offered as his own first job with the tools).
**The owner's three answers of 2026-12-22, done:** (1) the test projects a builder's "before" run left on the local iDempiere pilot: *"if the
test projects are in use by ops such as CapexUAT, then save as a formal project script. Else may remove."* Checked (no order, invoice,
request, posting or note; no repo file names them) and REMOVED with their own rows: `C_Project` 1000033 to 1000035, then, on his "yes",
1000028 to 1000031 left by the same witnesses on 2026-11-28; CSV backups under `~/.cache/bim_bridge/pilot_removed_2026-12-22/`; the pilot
holds 24 projects. **Root cause NOT fixed:** `capex/tests/witness_viewer_push_legacy.js` and `viewer/tests/witness_legacy_project_note.js`
never clean up, so the pilot fills again each time they run. (2) Letter P's three open items: *"Advice on those."* Two are fixed, one
handed over (above). (3) The button: *"IF it makes life easy for devs"*: installed.
- **Docs deploy trap (2026-12-22):** the folder puppeteer keeps its Chrome in (`~/.cache/puppeteer`) was gone, so `scripts/safe_gh_deploy.sh` stopped
  at its PDF check (`§PRINT_VERDICT INCONCLUSIVE … Could not find Chrome`), before the guard, nothing published. Worked with the browser Playwright
  already has: `PUPPETEER_EXECUTABLE_PATH=$(ls ~/.cache/ms-playwright/chromium-*/*/chrome | tail -1)` in front of the script (both PDF checks PASS).
  The guides split made `DeveloperGuide/index.html` shrink on purpose: that one deploy named the page and its seven language copies with
  `ALLOW_SHRINK=1 paths=…`; later deploys need no such flag.

**Who knows the rule (owner 2026-12-24: *"Are all prompts/# aware or how to make them aware of JASAD's role? … Or it be clutter?"*, then *"yes, again, if it is not noise"*).**
The rule's TEXT is in one place, bim-ootb `devtools/code-facts/README.md` §"The JASAD rule". The POINTER to it is in three files a
session loads, each scoped to "when changing bim-ootb app code": the owner's global instruction file (one bullet, added 2026-12-24) ·
bim-ootb's own `CLAUDE.md` (twelve lines, bim-ootb #4334) · this repo's `CLAUDE.md` (since 2026-12-20). Measured the same day, the
reason for the first two: the shared BIMCompiler checkout sat on a branch 1,839 commits behind master, whose `CLAUDE.md` has no JASAD
line, and bim-ootb had no `CLAUDE.md`: a session could meet the rule nowhere. **Decided: NO JASAD line in the lanes' prompt files**
(11 of 418 here and 3 of 134 in bim-ootb name it; most lanes never touch app code, and 550 copies would drift). A prompt file gets
one only when it holds a JASAD fact of its own (its files are fenced, its tables' owners). The tool speaks at the moment instead:
the gates on failure, and roadmap T0 / R3 before the mistake. CI: a `§LIVE_RETRY … FLAKY` warning on a `live-json-editor` run is the place to read why its 'ready' wait hangs (not yet known).

**Open with the owner.** The ⛔ questions of the roadmap (G1 to G5, J4 L1 to L3) · his review of the eight tutorial episodes and of the combined cut · a tutorial episode for
"On the app" after that · older, not re-checked: Film 4 v4c cut list, film 9 other languages, Part C's two decisions (C-1 part names and owners,
C-2 rename `A` to `APP` while moving: advised yes).

**Open, no owner needed (older, re-measure first).** W-CODEFACTS-ACTIVATE's red-control check fails on main (unstamped log) · eight dev files
hard-require `<root>/node_modules/…` instead of `witness_kit/paths.js` `nodeModule()` (so some witnesses fail in a bare worktree) · 11 `PHANTOM?`
fields (a Part C question) · the F-1 headless Fetch-back button, unbuilt · B-4's own step (7 ERP plugin `.mjs` not precached).
**Handed to other lanes as information (2026-12-23, the review; roadmap letter Q):** three reported ratchets read WORSE against their
baselines of 2026-12-20 / 21 and no gate says so: `viewer/streaming.js` 4,921 → 4,938 lines (RVT lane) · the ERP's start-up bytes
+1.14 %, of which `erp/ad_mfg_routing_overlay.js` is +24,502 at every start for 13 rows (ERP / Mfg lane: a row patch costs no start-up
bytes) · the Modeller's start-up bytes +1.12 %. `common/model_views.js` holds a second save of `model_views` that only its witness
calls, and `viewer/grid_overlay.js:66` restates its CREATE for the dictionary's sake (Modeller 2D lane: nothing to do now; roadmap R1
removes the cause and will tell you before it merges). `impact --changed` on a 4D file lists 96 witnesses, 90 never run (4D lane).
**Handed to other lanes as information (2026-12-22, twenty-third session):** `modeller/tests/witness_dxf_trace.js` is in the CI fast tier
and prints `§SKIP` with exit 0 when its marked shed set is missing (the default folder under `~/Videos` is gone here too; it judged 512
bodies only with `SHED_MARKED` pointed at a copy found under `/tmp`): a green that judges nothing (DXF2BIM lane) · W-DOCS-I18N **I11 fails**
on `USER_GUIDE`'s translations (`en=110 tr=107 at line 86`: an English edit not carried, DOCS_I18N §6g) · the two pilot-writing witnesses
above never clean up (legacy-integration lane).
**Handed to other lanes as information (older):** `viewer/doc_canvas.js:379` a query SQLite rejects (`ambiguous column name: guid`) · `_ensureWideTasks`
in two viewer files (4D lane) · Ninja staging shows key / UU / Created* / Updated* in the form (Ninja lane) · `witness_ninja_exec` fails before and after.

**Standing rules.**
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
- *The dictionary.* `code-facts dict` AND `scripts/gen_code_dict.js` write the SHARED `~/.cache/bim_code_facts/code_facts.db` unless
  `CODE_FACTS_DICT` is set on THAT command: from a worktree it replaces the owner's dictionary (it happened again in B3: one command without
  the variable; repair = `code-facts dict` in the shared checkout; check `CF_Meta` `root`). A builder's brief says it under "may NOT run". The add-on holds a verbatim COPY of the field index's binding gate (`lib/app_surface_index.js`):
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
  `system-is-real` (~10 min). The docs guard aborts on `glassbowl_data.db` (live but untracked): copy the live bytes in for the run
  (`git show origin/gh-pages:glassbowl_data.db > docs/glassbowl_data.db`), remove after.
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
