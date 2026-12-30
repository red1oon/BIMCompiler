# JASAD hands-on: the developer tools in 47 steps

*JASAD = "JS in AD": our JavaScript described in an Application Dictionary. This page is the hands-on sheet of the
[JASAD Developer Guide](JASADDeveloperGuide.md) (set-up and the working habits: [Developer Guide](DeveloperGuide.md) §3, §4.2): each step says what to **do**, what to **expect**, and the usual cause **if not**.
About 45 minutes for Parts 0–4, 15 more for Part 9.*

**How to read it.** Numbers drift as the code grows: a count said "about N" was measured on the day this page was written and checked
again by its witness (`scripts/tests/witness_quickstart_doc.js`, W-QUICKSTART-DOC). A place in a file is given as **text to search for**,
not a line number. "Your checkout" is your own clone of bim-ootb; "your worktree" is the practice copy Part 0 makes beside it.

Keys: Ctrl+P open a file · Ctrl+F find in the file · Ctrl+Shift+P command palette · Ctrl+\` terminal · F12 go to definition · Alt+Left go back.
Short form in the terminal: **`cf`** = `node devtools/code-facts/code-facts.js` (run from the top folder of your worktree).

<!-- PLAYLIST: the tutorial series' playlist link goes here (owner) -->

---

## Part 0 — Your own copy (once, 2 minutes, in a normal terminal)

Your checkout may be in use by other work, so practise in a worktree of it.
*Tutorial episode: (title and link to come)*

| # | Do | Expect | If not |
|---|---|---|---|
| 0a | In your checkout: `git fetch origin` then `git worktree add ../bim-ootb-dryrun -b dryrun/hands-on origin/main`, then `cd ../bim-ootb-dryrun` | a new folder beside your checkout, on a branch of its own | "already exists": pick another folder name |
| 0b | Install the repo's own add-on, Code Facts (plain JS, no npm, no internet): `node devtools/vscode/pack.js`, then `code --install-extension devtools/vscode/dist/code-facts-0.1.0.vsix`, then `code .` | VS Code opens the folder; in Extensions (Ctrl+Shift+X) `@installed Code Facts` shows "BIM DevTools: Code Facts" | Ctrl+Shift+P → "Developer: Reload Window" |

## Part 1 — Find things (read only, nothing can break)

*Tutorial episode: (title and link to come)*

| # | Do | Expect | If not |
|---|---|---|---|
| 1 | Open `viewer/cost_panel.js`, search for `APP.db`, hover the `db` | "written at viewer/city.js:…", with a count of writes and reads (about 14 writes, about 1,100 reads) | the code writes it as `A.db` and reads it as `APP.db`, so a plain search for `APP.db =` finds nothing: this is the missing link the hover gives |
| 2 | F12 on the same `db` | `viewer/city.js` opens at `A.db = A.cityBuildingDbs[archetype].db;` | Alt+Left comes back |
| 3 | Open `viewer/panels.js`, search for `_applyViewFilter`, hover it | **PHANTOM**: read, never written. F12 does nothing, on purpose | that `if` can never be true: do not build on such a field. Where the index cannot be sure it says **PHANTOM?** and names the line to read |
| 4 | Open `viewer/schedule_gate.js`, search for `HOSTED_BEFORE_HOST`, hover the word after the § sign | up to 5 spec places in prompts/ and docs/ (headings first), then "printed by: viewer/schedule_gate.js:…" | "no spec found" = no prompt or doc names that tag; the code that prints it is all there is |
| 5 | Ctrl+Shift+F (search all files) · Ctrl+T `setupScene` (a function by name) · Ctrl+Shift+O (the functions of the open file) | ordinary editor moves; vendored and generated files are hidden | |

## Part 2 — Run and check (still no edits)

*Tutorial episode: (title and link to come)*

| # | Do | Expect | If not |
|---|---|---|---|
| 6 | Explorer side bar (Ctrl+Shift+E), bottom: **Run & Ship** → Check | the "Code Facts" output prints the steps (syntax, precache audit, bump), then `verdict PASS` (your tree equals main) | |
| 7 | Keep any `viewer/*.js` open, look at the status bar, bottom right; then Run & Ship → Cost if deployed | a note like `viewer: start-up · 234 KB`; per app the start-up and offline-cache bytes, your tree against origin/main, a difference of zero with no edits | raw bytes, not minified |
| 8 | Open `devtools/vscode/code-facts/tests/witness_codefacts_appdef.js`, Terminal → Run Task → "Run this witness (full log -> logs/)" | the last lines end in `§CODEFACTS_APPDEF rows=… verdict=PASS` and `exit=0 full log: logs/…`; line 1 of that log is a `LOG_STAMP` naming the commit and `dirty=0` | a grey "last: …" line above a § print shows only when a log proves the value is current; if absent nothing is wrong |
| 9 | (this opens a browser tab: skip it while a bake or GPU job runs) Run & Ship → Run local; then Run and Debug (Ctrl+Shift+D) → "ERP (iDempiere client) in Chrome" → F5 | the "Serve repo" task starts and lists each app's local URL; Chrome opens the ERP with the debugger attached (a breakpoint left of a line number in any `erp/*.js` stops there; Shift+F5 stops) | |

<!-- find viewer/cost_panel.js: APP.db -->
<!-- find viewer/city.js: A.db = A.cityBuildingDbs[archetype].db; -->
<!-- find viewer/panels.js: _applyViewFilter -->
<!-- find viewer/schedule_gate.js: HOSTED_BEFORE_HOST -->
<!-- find viewer/cost_panel.js: function refresh -->
<!-- find erp/processes/ImportOrder.js: ImportOrder -->
<!-- check step=8: node devtools/vscode/code-facts/tests/witness_codefacts_appdef.js => has(/^§CODEFACTS_APPDEF rows=\d+ .*verdict=PASS/) -->

## Part 3 — One small edit by hand, then undo it

*Tutorial episode: (title and link to come)*

| # | Do | Expect | If not |
|---|---|---|---|
| 10 | In `viewer/city.js` above `A.db = A.cityBuildingDbs` add a line `// dry run`, Ctrl+S, then hover `APP.db` in `viewer/cost_panel.js` at once | "index stale - hover again in a few seconds" (F12 does nothing); a few seconds later the write site is one line lower | |
| 11 | Source Control (Ctrl+Shift+G) → click `viewer/city.js` | a side-by-side diff with your one line | |
| 12 | In the terminal `node scripts/bump.js viewer/city.js` | a DRY RUN: a line `§BUMP page=viewer/viewer.html ref=city.js v=…->…` (the page names the file by a code made from its content, and the content changed), then `mode=dry-run written=0`. The cache version itself needs no hand: it is worked out from the files when the service worker is written | do not add `--write` now |
| 13 | Source Control → right-click `viewer/city.js` → Discard Changes (or `git checkout viewer/city.js`), then Check again | `verdict PASS` again | |

## Part 4 — Claude Code inside VS Code (optional, small steps, you approve all)

*Tutorial episode: (title and link to come)*

| # | Do | Expect | If not |
|---|---|---|---|
| 14 | Ctrl+\` and type `claude` | it starts in the terminal panel and connects to the editor | |
| 15 | In `viewer/cost_panel.js` select the function `refresh`, ask: *what does this do, in five lines?* | it answers about your selection; you did not say where it is | |
| 16 | Ask: *plan only, no edits: how would you add one log line that prints the row count in this function?* | a plan and no file change: the cheapest place to say no | |
| 17 | Ask: *do step 1 of that plan only* | the change opens as a diff with accept / reject; read it as if a new colleague wrote it | |
| 18 | Esc twice (or `/rewind`), pick the message before the edit | the file is as it was; Source Control shows no change | |
| 19 | `/cost`, then `/context` (`/usage` is the same screen) | the spend of this session and how full its memory is | |
| 20 | Optional, free, local, read-only: `claude mcp add code-facts --scope local -- node devtools/mcp/code-facts/server.js`, then ask *where is APP.db written? use code-facts* | the same answer as the hover of step 1, from the same index | `claude mcp remove code-facts --scope local` takes it off |

## Part 5 — Writing aids, the file block, the clock rule

*Tutorial episode: (title and link to come)*

| # | Do | Expect | If not |
|---|---|---|---|
| 21 | In any `.js` file, on an empty line type `slog` and press Tab | `console.log('§TAG key=' + value);` with the cursor on TAG; Tab moves on; `spec` + Tab gives the DO NOT REMOVE header | Ctrl+Z undoes it |
| 22 | Open `viewer/cost_panel.js`, Ctrl+Shift+P → "Code Facts: Context for this file" | a markdown page beside the code (and copied): the header, how the file reaches a user, the bump command, the fields it sets, its § tags with their spec and last value | paste it into an assistant question so it starts from facts; Code Facts itself calls no model |
| 23 | Hover `HOSTED_BEFORE_HOST` in `viewer/schedule_gate.js` again | the hover of step 4, ending in "last value not shown: <a named reason>" or the value when a log proves it | |
| 24 | (only after step 20) ask: *use code-facts context_for_file on viewer/city.js* | the block of step 22 for that file | |
| 25 | `viewer/cost_panel.js`, cursor on `db` in `APP.db`, Shift+F12 | every place the field is written and read (about 1,100), under any of its spellings | wait a few seconds after opening the folder: the list is made in the background the first time |
| 26 | Repeat step 10 (a comment line in `viewer/city.js`, Ctrl+S), then in the terminal `node scripts/gen_manifest.js --check \| grep -e 'still says' -e MANIFEST_CHECK` | a line ending "viewer/city.js changed but viewer/viewer.html:… still says ?v=…; run: node scripts/bump.js viewer/city.js --write", then `§MANIFEST_CHECK … verdict=FAIL`: CI refuses a changed file whose code was not written again | undo the line, save and run it again: `verdict=PASS` |
| 27 | `node erp/tests/witness_core_pure.js` | one `§CORE_PURE_INFO file=…` line per core file (about 131), last line `§CORE_PURE files=… forbidden=0 … verdict=PASS` | a parser reads each core file: a clock, random numbers or the network called inside one is a hit |
| 28 | Add `var t = new Date().getTime();` as the last line of `erp/processes/ImportOrder.js`, save, run step 27 again; then undo and run it once more | `§CORE_PURE_HIT file=erp/processes/ImportOrder.js line=… call=new Date()`, a FAIL line and `forbidden=1 … verdict=FAIL`; back to `forbidden=0 … verdict=PASS` after the undo | this is the red control: a check that cannot fail proves nothing |
| 29 | `node erp/tests/witness_env_views.js` | 4 lines `§ENV_VIEWS tz=… same=Y` (UTC and Asia/Kuala_Lumpur, the clock at 00:30 local, two producers), last line `§WITNESS_ENV_VIEWS pass=7 fail=0` | |

<!-- check step=27: node erp/tests/witness_core_pure.js => lines(/^\s*§CORE_PURE_INFO file=/)~131 has(/^§CORE_PURE files=\d+ .*forbidden=0 .*verdict=PASS/) -->
<!-- check step=29: node erp/tests/witness_env_views.js => lines(/^\s*§ENV_VIEWS tz=.* same=Y/)=4 has(/^§WITNESS_ENV_VIEWS pass=7 fail=0/) -->

Seven habits (Developer Guide §4.2): plan first · read every diff · one small task per session on its own branch · make it prove the change
with a log line · select, then say "this" · rules live in CLAUDE.md · rewind, don't argue.

**When you are done:** keep the worktree, or remove it when Source Control shows no change: `git worktree remove ../bim-ootb-dryrun`, then
`git branch -d dryrun/hands-on` (from your checkout). The installed add-on is a copy: after pulling changes to it, repeat step 0b.

## Part 9 — The Code Dictionary and the cockpit (about 15 minutes)

[JASAD Developer Guide](JASADDeveloperGuide.md) §2 and §4. Everything here is typed in a terminal in your worktree; nothing is written except where said.
*Tutorial episode: (title and link to come)*

| # | Do | Expect | If not |
|---|---|---|---|
| 30 | `cf help` | four headings, *Ask the code / Ship safely / Look at data / This session*, about 31 verbs under them | an old checkout: `git pull`, then again |
| 31 | `cf dict`, then read its end (`cf dict \| tail -8`) | a line `§CODE_DICT app=viewer+modeller+erp+common files=…` (four apps: the three, and the shared folder `common/`) with `same_as_sqlite=N/N` (the two numbers equal) and the last line `§CODE_DICT_OUT file=…` (where it was written: each checkout and each worktree has its own dictionary, so a build here never replaces another folder's; `CODE_FACTS_DICT=<file>` names another place) | "Cannot find module": run `node scripts/setup.js` first |
| 32 | `cf q @` | about 38 saved questions, each with an example, from `@writers` to `@concepts-of` (the code's tables and functions first, then the business dictionary's `@column` … `@window-of`, then `@answers`, `@ports-of`, `@says` and `@concept`) | |
| 33 | `cf q @writers element_transforms` | a table File / Line / FunctionName / Mode / Certainty and a last line "about 29 row(s)"; open one File at its Line | a line "stale": run step 31 again |
| 34 | `cf q 'new Query("CF_TableAccess","TableName=? AND Mode=?").setParameters("element_transforms","W").setOrderBy("File, Line").list()'`, then the same with `.getSQL()` in place of `.list()` | the rows of step 33 without the DDL ones; then the statement printed, not run | |
| 35 | `cf q @shared --limit 10` | tables with two or three names under Apps, most-written first | |
| 36 | `cf q 'new Query("elements_meta","ifc_class=?").setParameters("IfcDoor").count()' --db starter`, then `cf q 'new Query("AD_Window","Name LIKE ?").setParameters("Sales%").setOnlyActiveRecords(true).list()' --db erp/ad_seed.db --limit 5` | `14` (the Duplex sample, shipped as SQL in `devtools/code-facts/starter/`); then windows whose name starts with Sales | `--db starter` is new: an older checkout needs a building DB, `--db buildings/Duplex_extracted.db` |
| 37 | (this WRITES a file in your home folder) make `~/.config/code-facts/queries.json` with `{"queries":[{"name":"apps","what":"the apps in the dictionary","query":"new Query(\"CF_App\").setOrderBy(\"Name\").list()"}]}`, then `cf q @apps` | four rows: common, erp, modeller, viewer; `cf q @` lists `@apps` as (yours) | `cf new question --name apps --query '…' --write` writes the same line for you |
| 38 | `cf contract \| grep '§TABLE_CONTRACT'` | four lines `§TABLE_CONTRACT app=… declared=N/N …` and `§TABLE_CONTRACT_ALL apps=4/4 viewer=PASS modeller=PASS erp=PASS common=PASS verdict=PASS` | a pipe hides the exit code: `cf contract` alone exits 1 on a FAIL. "UNDECLARED writer: <file> writes <table>": that file started writing that table; if it should, add it to the table's line in `<app>/questions.json` (or `cf dict --declare`) and say why in the PR |
| 39 | (browser, needs Run local of step 9) `cf dict --bundle`; in the ERP on localhost as System Administrator: Plugins pill › Install › `http://localhost:8000/devtools/code-facts/code_dictionary.bundle.mjs`; reload, log in as GardenAdmin | two menu entries, Code: Tables and Code: Files; Code: Tables on `element_transforms`, tab *Read and written at*: one row per place that reads or writes it; New, Copy and Delete are greyed (the windows are read-only); Stop the bundle and both are gone | no menu entries: you did not reload after the install |
| 40 | `cf q @outline viewer/grid_overlay.js A.replayGridMove`; then in VS Code, cursor inside `A.replayGridMove`, Ctrl+Shift+P → "Outline of the function" | about 22 rows Line / Step / Calls / Touches, a dot (·) per level of depth; the row `DictSave.update(A.db, 'element_transforms', …` with `W table element_transforms`, inside `forEach > function > try`; the same list in VS Code, Enter jumps | "no such table: CF_Step": an old dictionary, run step 31 again · "is in no named function": the cursor is on top-level code |
| 41 | `cf q @callers buildPanel`; `cf q @calls-of viewer/grid_overlay.js A.replayGridMove`; in VS Code inside `buildPanel`: "Who calls the function" | about 9 rows, How = same file, Certainty = EXACT: 8 in `viewer/grid_overlay.js` (`A.toggleGridOverlay` and `A.replayGridMove` among them) and one in `modeller/lod/lod_ui.js`, which has a `buildPanel` of its own (TargetFile tells the two apart); about 12 rows, each naming the function the call lands on (`A.markDirty` has several rows, Certainty = AMBIGUOUS: more than one file sets it); the same places in VS Code | no row means "not proven by the text", not "nobody calls it": a function passed as a value or wired to an event has no row |
| 42 | Pack and install the add-on again (step 0b), Reload Window; in `viewer/grid_overlay.js`, cursor inside `A.replayGridMove`, Ctrl+Shift+P → "Show what this function touches" | a panel beside the code: the rows of step 40's function, 20 tiles (one per kind of element, all lit orange "writes: moves": it writes `element_transforms`), its steps; a click on a row jumps there; the panel follows the cursor | nothing is run; rows with no place on the building are under "Not on the picture" |
| 43 | The panel of step 42, cursor inside `A.replayGridMove` | a third picture, "On the app": one tile per FILE that sets a field this function uses (blue reads, orange sets, green calls), e.g. a tile `city.js` "reads: db" | "(2 by name only)" on a tile: tied by the name `A` alone, not by its declaration; a field no file sets is under "Not on the picture" |
| 44 | `cf about storey floor` (ask BEFORE you write a thing: what do we already have about these words) | rows Kind / Name / File / Line / Why: first five rows `fact  storey floor level`, the five functions that answer it (one `owner`, one `asks`, one `states`, two `derives`); then the tables, every function that WRITES them whatever its own name, the § tags, then rows `says` (a file's header or the comment above a function holds the words: try `cf about floor hole`, which no name answers), the witnesses; last line `§ABOUT words=storey+floor rows=…` | "no row": the words are in no name; try one word, or `--all` |
| 45 | `cf ad C_Order.DocStatus` (the ERP's own Application Dictionary, asked now, never a copy) | a first line `§AD_REF source=…`, then rows Step / Kind / Name / Owner / At: the dictionary's row (`List · mandatory · default DR`), its 12 list values (`CO  Completed` …), the windows that show it (`Sales Order > Order`), and every layer of code that fires on it, each with file and line (`on save  model validator  MOrder.…  erp/ad_modelval.js:…`) | it takes a few seconds: it starts the ERP's kernel without a browser |
| 46 | In VS Code, open `erp/model_order.js`; hover a column name inside a SQL string (any `docstatus`), then hover it a second time; type `docstatus = '` in a SQL string | the first hover shows the code's rows at once and "asking the business dictionary"; the second adds the dictionary's row and the code on it, each line a link; after `= '` the list's values are offered (`CO — Completed`) | nothing of the dictionary: pack and install the add-on again (step 0b) |
| 47 | `cf run erp/tests/witness_core_pure.js`, then `cf impact --changed --gate` | `PASS  erp/tests/witness_core_pure.js (… s) §CORE_PURE … verdict=PASS` and `§WITNESS_RUN_ONE ran=1 pass=1 …`: the run is recorded; then a line `§IMPACT_GATE …` (`verdict=PASS` when every witness that proves a function you changed has a recorded PASS on this state of the files, `BLOCKED` with the commands to run when one has not; nothing to judge on an unchanged worktree) | `NOT-STARTED`: a module the witness needs is missing, it is not a failure of the code |

<!-- check step=30: cf help => lines(/^  [a-z]+ /)~31 has(/^Ask the code$/) has(/^Ship safely$/) has(/^Look at data$/) has(/^This session$/) -->
<!-- check step=31: cf dict => has(/^§CODE_DICT app=viewer\+modeller\+erp\+common .*same_as_sqlite=(\d+)\/\1 /) has(/^§CODE_DICT_OUT file=/) -->
<!-- check step=32: cf q @ => lines(/^  @/)~38 -->
<!-- check step=33: cf q @writers element_transforms => rows~29 -->
<!-- check step=36: cf q 'new Query("elements_meta","ifc_class=?").setParameters("IfcDoor").count()' --db starter => out=14 -->
<!-- check step=38: cf contract => has(/^§TABLE_CONTRACT_ALL apps=4\/4 viewer=PASS modeller=PASS erp=PASS common=PASS verdict=PASS/) -->
<!-- check step=39: browser -->
<!-- check step=40: cf q @outline viewer/grid_overlay.js A.replayGridMove => rows~22 -->
<!-- check step=41: cf q @callers buildPanel => rows~9 has(/A\.toggleGridOverlay/) has(/A\.replayGridMove/) -->
<!-- check step=41: cf q @calls-of viewer/grid_overlay.js A.replayGridMove => rows~12 -->
<!-- check step=42: vscode -->
<!-- check step=43: vscode -->
<!-- check step=44: cf about storey floor => lines(/^fact +storey floor level/)=5 has(/^writes +writeRooms +viewer\/lib\/room_walker\.js/) has(/^§ABOUT words=storey\+floor rows=\d+/) -->
<!-- check step=45: cf ad C_Order.DocStatus => has(/^§AD_REF source=/) lines(/^field +value /)=12 has(/^field +shown on +Sales Order > Order/) has(/^on save +model validator +MOrder\..* erp\/ad_modelval\.js:\d+/) -->
<!-- check step=46: vscode -->
<!-- check step=47: cf run erp/tests/witness_core_pure.js => has(/^PASS +erp\/tests\/witness_core_pure\.js .*verdict=PASS/) has(/^§WITNESS_RUN_ONE ran=1 pass=1 not_pass=0/) -->

**What these tools do not do yet:** Run & Ship does not commit, open a PR or merge. It deploys only when you press "Deploy main now"; that button and
"Fetch back" are the only two that use the network. Newer verbs (`cf impact`, `cf ratchet`, `cf new`, `cf review`, `cf broken`) are in the [JASAD Developer Guide](JASADDeveloperGuide.md), §2 and §5.
