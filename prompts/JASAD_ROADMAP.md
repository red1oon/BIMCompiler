# ⚠ DO NOT REMOVE — SCOPE: the JASAD roadmap as build specs, one item per section, for an agent to implement.
# JASAD = "JS in AD" (owner 2026-12-20): our JavaScript described in an Application Dictionary. Read the log after EVERY run:
# an exit code is not evidence. This file holds ONLY the roadmap items; the lane's history and resume block stay in
# `prompts/CODE_ARCHITECTURE_DESIGN.md` (▶▶ RESUME HERE FIRST, PART G). A builder working an item updates ITS section here.

Owner, 2026-12-20: *"Triage out the roadmap in complete specs in the prompts/# for agent to implement."*
Written by the seventeenth software-lane session after G13 / G14 (bim-ootb main `241a51d3c`). Every number below was measured
that day on that tree; re-measure before quoting (`CODE_ARCHITECTURE_DESIGN.md` §M).

## TRIAGE (work top to bottom; WORK-TO-ZERO: an item ends ✅ with its witness line, or ⛔ with one question)

| # | Item | Stage | State | Needs |
|---|---|---|---|---|
| A1 | `CF_Witness`: which witness proves which file | 2 Trust | ✅ #4201 | nothing |
| A2 | `code-facts impact`: the where-used chain | 2 Trust | ✅ #4201 | A1 |
| A3 | `impact --changed`: the witnesses a change should run (report only) | 2 Trust | ✅ #4201 | A2 |
| B1 | `code-facts dict` honours a private output path | 4 One door | READY | nothing |
| B2 | Modeller and ERP writers contracts in CI | 2 Trust | READY | tell live sessions once |
| C1 | `code-facts ratchet` + one baseline file | 2 Trust | READY | nothing |
| D1 | The dictionary windows: read-only, plain titles, tabs for steps / calls / fields | 4 One door | READY | nothing |
| D2 | `scripts/dev.js` builds the dictionary | 4 One door | READY | B1 |
| E1 | `code-facts new`: a row in, a stub + its declaration + its witness out | 3 Write | READY | A1 |
| F1 | The cheat sheet as a guide page in the repo | 5 Community | READY | nothing |
| F2 | Starter data: a stranger's first `q --db` works | 5 Community | READY (size gate inside) | nothing |
| ⛔ G1 | The commit gate RUNS the impact's witnesses | 2 Trust | OWNER | "May the bump gate run the witnesses of files that read what a changed file writes, within the 10-minute budget?" |
| ⛔ G2 | A declaration GENERATES the access code that runs | 3 Write | OWNER | "May a row in the dictionary generate code a user's browser runs (today it only checks)?" |
| ⛔ G3 | The add-on as a released install file | 5 Community | OWNER | "Publish `code-facts-<version>.vsix` as a GitHub release of bim-ootb?" |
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
- Add the guide line: each item names its Developer Guide (§4.4 / §4.5) sentence; publish docs only with
  `scripts/safe_gh_deploy.sh` (it aborts on `glassbowl_data.db`, live but untracked: copy the live file's bytes into `docs/` for
  the run, `git show origin/gh-pages:glassbowl_data.db > docs/glassbowl_data.db`, and remove it after).

---

## A1 — `CF_Witness`: which witness proves which file   (READY)
**Issue.** The dictionary knows code, tables, fields and calls; it does not know PROOF. `scripts/gen_proof_map.js` (Part E) already
reads it for one app as a report; nothing can JOIN it. Measured: 1,589 files named `witness_*` in the test folders; 89 carry a
`// PROVES:` line.
**Build.** In `scripts/gen_code_dict.js`, two tables, filled with the SAME functions the proof map uses (`witness_kit/proves.js`
`provesOf`, `scripts/lib/manifest_source.js` `witnessesOf`): no second reader of `PROVES:`.
- `CF_Witness`: `CF_Witness_ID`, `Name` (the witness file), `App`, `ProvesLines` (count), `InFastTier` (Y/N from `tests/ci_fast_tier.json`).
- `CF_WitnessProof`: `CF_WitnessProof_ID`, `CF_Witness_ID`, `CF_Module_ID`, `Name`, `WitnessFile`, `File` (the proven file), `Rules`
  (the words after the path), `Strength` (`PROVES` = its header says so · `NAMES` = its text names the file in a string).
- NOT stored: the last verdict (it changes without the code changing; the dictionary must be a pure function of the tree).
  `code-facts` reads it live from `witness_kit/results.js` when it prints.
- Saved questions in `devtools/code-facts/queries.json`: `@proofs-of <file>` (witnesses of a file, PROVES first) and `@proves <witness>`.
**Witness** `scripts/tests/witness_code_dict_witness.js`, line `§CODE_DICT_WITNESS_W witnesses= proofs= proves= names= bad_path= same_as_proof_map= planted= red= verdict=`:
W1 every `PROVES` row's `File` exists and stands in that witness's header (plain text read) · W2 for the modeller, the rows equal
`gen_proof_map.js`'s (the independent run) · W3 planted tree: a witness with `// PROVES: a.js R1, b.js` → two rows with rules; a
`PROVES:` in the BODY → no row (**red**) · W4 a path that does not exist is counted `bad_path`, not a row. INCONCLUSIVE with 0 witnesses.
**Guide line (§4.4 table):** `CF_Witness` / `CF_WitnessProof` | a witness / a file it proves | `WitnessFile`, `File`, `Rules`, `Strength`.
**Done when:** the three dictionary witnesses of PART G still pass, W-CODE-DICT-WITNESS passes, `q @proofs-of viewer/grid_drag.js` answers.

## A2 — `code-facts impact <file> <function>`: the where-used chain   (READY; needs A1)
**Issue (owner 2026-12-19):** *"VSC must has its own dependency or impact of a code but are there better tooling or we can have
specially for ours?"* Editors follow NAMES. Ours is coupled through tables, the shared object's fields and lazy loading
(`CODE_ARCHITECTURE_DESIGN.md` PART G "IMPACT OF A CHANGE"). All the rows now exist; nothing chains them.
**Build.** `devtools/code-facts/impact.js` (ONE lib; `st.Query` only) + the verb `impact` in the "Ship safely" group + the add-on
command *Code Facts: Impact of the function under the cursor* (a pick list; Enter opens the place). Rows, in this order:

| `Level` | `Kind` | What the row is | From |
|---|---|---|---|
| 0 | `function` | the function asked | `CF_Function` |
| 1 | `writes table` / `sets field` | what it changes | `CF_TableAccess` Mode ≠ R · `CF_FieldAccess` Mode W |
| 2 | `reads that table` / `reads that field` | every OTHER function that reads a level-1 name (file, function, line) | the same tables, Mode R |
| 2 | `called by` | every proven caller | `CF_Call` (target = the function) |
| 3 | `proved by` | the witnesses of the function's file and of every level-2 file, `PROVES` before `NAMES`, with the last verdict read live | `CF_WitnessProof` + `witness_kit/results.js` |
| 3 | `reaches users as` | how the file loads (boot / lazy / offline) | `CF_Module.LoadMode` |

Columns: `Level`, `Kind`, `Name`, `File`, `Line`, `Function`, `Certainty` (the row's own, `EXACT` / `PROBABLE` / `TEXT` / `AMBIGUOUS`), `Why`
(the level-1 name that led here). One hop only: readers of what it writes, not readers of readers (`--depth 2` is a later item).
A function that writes nothing and has no caller says so in one line (as the touch panel does for a quiet function).
`--json` prints the rows; `--limit` as `q`.
**Decided (session, under the owner's standing line):** *read-only tables it only READS are not followed* (the question is "what
breaks if I change this", and a change breaks who depends on what it WRITES or on calling it) · *a field with more than 40
readers is summarised* (`camera`, `db`: one row `reads that field: 659 places in 212 files`, listed with `--all`) so the answer stays a page.
**Witness** `scripts/tests/witness_code_impact.js`, line `§CODE_IMPACT_W functions= rows= backed= dropped= summarised= planted= red= verdict=`:
I1 population = every 100th function that has a write row (N from the dictionary; INCONCLUSIVE if 0): each impact row is a row
of the dictionary found again by hand SQL · I2 nothing dropped: the distinct level-2 reader functions = a hand-SQL count
(written apart) · I3 planted tree (generated in a temp root by `gen_code_dict.buildAll`): `a.js f()` writes table `zz_t`,
`b.js g()` reads `zz_t`, `c.js h()` reads `zz_other`, a witness `PROVES: b.js` → impact(a.js, f) holds `g` and that witness and
NOT `h` (**red**: a version that follows every table of the file, not of the function, lists `h`) · I4 the add-on command
posts the same rows as the terminal (through the shared vscode stub).
**Guide lines:** §4.5 table: "what must I re-check if I change this function | terminal / VS Code | `code-facts impact <file> <function>`".
**Limits to print in the help:** it follows what the text proves; a function passed as a value, an event handler, a table name built
at run time have no row (the same limit as `@callers`).

## A3 — `impact --changed`: the witnesses a change should run, as a list   (READY; needs A2)
**Build.** `code-facts impact --changed [--base origin/main]`: for every named function whose lines the working tree changed
against the base (git diff hunks ∩ `CF_Function` line ranges; the dictionary must be of this tree, else the verb says "stale, run
dict"), the union of its level-3 `proved by` rows: `Witness`, `Strength`, `Because` (the function and the name that led there),
`LastVerdict`, `InFastTier`. Last line: `§IMPACT_CHANGED functions= witnesses= proves= names= never_run= verdict=LISTED`.
It RUNS NOTHING (G1 is the owner's): it is the list to paste after `node`.
**Witness (in W-CODE-IMPACT):** I5 in a temp git repo: change one line inside `f` → the list = I3's witness; change a line in no
function → `functions=0`, said as such (**red**: not the last answer).

## B1 — `code-facts dict` honours a private output path   (READY)
**Issue (measured 2026-12-20, twice):** `code-facts dict` run from a `/tmp/wt-*` worktree with `CODE_FACTS_DICT` set still wrote
`~/.cache/bim_code_facts/code_facts.db`, the ONE dictionary every window of the owner's VS Code reads. A worktree build replaces
his dictionary with another tree's.
**Build.** `dict` writes where `lib/code_dict.js` `dictFile()` says (it already honours `CODE_FACTS_DICT`) and takes `--out <file>`;
`dict --declare` and `--bundle` the same. Its last line keeps naming the file written. Find where the verb resolves its
output today before editing (`devtools/code-facts/code-facts.js` `dict`, `scripts/gen_code_dict.js` CLI).
**Witness:** add to `witness_codefacts_cli.js` (W-CODEFACTS-CLI): with `CODE_FACTS_DICT=<tmp>` the shared file's mtime and bytes
are unchanged and `<tmp>` holds the dictionary; **red:** the old behaviour (env ignored) fails the mtime check. Run it ALONE
(the CLI witness reads the log folder).

## B2 — Modeller and ERP writers contracts in CI   (READY; tell the live sessions once, before the merge)
**State.** `scripts/tests/witness_table_contract.js --app viewer` is a CI fast check (G-4). Modeller and ERP are declared, not gated.
Measured on main: `app=modeller … declared=67/67 … undeclared=0` · `app=erp … declared=201/201 … undeclared=0` ·
`§TABLE_CONTRACT_ALL apps=3/3 … verdict=PASS`.
**Decided (session; G-4's own reasoning, the owner then said "Go with your advice"):** gate both, the same step, the same red
message (it prints the line to add to `<app>/questions.json`).
**Build.** `.github/workflows/ci.yml` `fast-checks`: the viewer step becomes three (or one step over the three apps) with the same
"exit 0 is not a pass: the verdict line must say PASS" rule the Code Facts step uses. Measure the step's time on the runner; if all
three exceed the fast tier's limit, keep ERP local and say so in `tests/ci_fast_tier.json` with the measured reason.
**Before the merge:** one information-only message to each live local session (ListAgents): "after this PR a new table writer in
modeller/ or erp/ needs its line in `<app>/questions.json`; `node scripts/gen_code_dict.js --app <app> --declare` adds it".
**Witness:** the runner's own `§TABLE_CONTRACT app=modeller …` and `app=erp …` lines, both PASS, quoted in the PR; **red** (local):
a scratch file that writes a declared table, `git add`ed, fails with the UNDECLARED line and exit 1 (remove it after).

## C1 — `code-facts ratchet` + ONE baseline file   (READY)
**Source.** `prompts/SCALE_SUSTAIN_RATCHETS.md` §ASSESSMENT 2026-12-19 ("still unowned, and worth doing", three groups) and the
F-2 ceilings promised for 2026-11-30 (`CODE_ARCHITECTURE_DESIGN.md` §F.3). Read both before building.
**Build.** `devtools/code-facts/ratchets.json`: one line per ratchet `{ name, what, how (a command of THIS repo that prints the
number), value, direction ("down" = may only fall, "up" = may only rise), tolerance, measured_at (commit) }`, and
`devtools/code-facts/ratchet.js` + the verb `ratchet` ("Ship safely"): runs each `how`, prints
`Name | Baseline | Now | Verdict (SAME / BETTER / WORSE)`; `--write` moves a BETTER value into the file (never a worse one).
**The first ratchets = numbers a tool of the repo already prints (EXTRACT; never invent a ceiling):** `§APP_SURFACE phantom=` and
`untied=` (down) · `§CODE_DICT parse_errors=` (down) · `§TABLE_CONTRACT_ALL` undeclared (down) · the boot weight per app
(`scripts/boot_weight.js`, its `boot_weight_baseline.json` is absorbed or pointed at: ONE baseline) · witnesses with a `PROVES:` line
(up; 89 today) · functions with an outline (up). The value written is the one measured on the commit of the PR.
F-2's size and memory ceilings: take each from the number `code-facts cost` / the bake logs already print; one that needs a browser
or GPU run is listed `"how": "manual: <the command>"` and reported `NOT MEASURED`, never guessed. Static measurement only; the 4D fence holds.
**Witness** `devtools/code-facts/tests/witness_ratchet.js`, `§RATCHET_W ratchets= measured= not_measured= same= better= worse= planted= red= verdict=`:
every `how` runs and yields ONE number (a ratchet whose command prints none is FAIL, not 0) · planted file: a baseline one lower
than now on a "down" ratchet → WORSE, exit 1 (**red**) · `--write` on a WORSE value changes nothing.
**Then:** in `prompts/SCALE_SUSTAIN_RATCHETS.md` §RESULT write the pointer here, and tell the session lead to repoint the
'resume Fable review' trigger (a memory file: not the builder's to edit).
**Not in this item:** the ratchet as a CI check (after a week of local use; own decision).

## D1 — The dictionary windows: read-only, plain titles, tabs for steps, calls and fields   (READY)
**State.** `code-facts dict --bundle` stages two windows through Ninja (`CF Table`, `CF Module`); a row can be typed over (it changes
only the ERP copy, never the code); `CF_Step`, `CF_Call`, `CF_FieldAccess.Certainty`, `CF_Function` are not shown.
**AD-LAYER LAW applies in full:** no window code. Everything below is DATA in the generated bundle, handled by the one generic
engine; if the engine cannot do it from data, the fix is in the generic layer with the iDempiere class cited
(`GridTab.isReadOnly`, `AD_Tab.IsReadOnly`, `AD_Table.AccessLevel`), never a `CF_` special case.
**Build.** In the bundle generator: (1) every tab `IsReadOnly = Y`, `IsInsertRecord = N`, no delete; (2) window and tab names in
plain words: *Code: Tables* (tabs *Table* → *Read and written at*) · *Code: Files* (tabs *File* → *Tables it touches* →
*Functions* → *Steps* / *Calls* / *Fields it uses*) · a third window *Code: Functions* only if the tab depth of the engine
forbids the chain (measure; say which); (3) `Certainty` shown as a list column on the field and call tabs; (4) Zoom from a
table name on a tab to *Code: Tables*.
**Witness** (extend `witness_code_dict_window.js` and its `_live` companion, the G2 witnesses that judge what a ROLE sees, not what the database holds; find them with `git ls-files | grep witness_code_dict_window`): for the GardenAdmin role, X of N
staged windows open, each tab lists its rows with the parent id on every row, switching tabs without Save keeps the parent;
`readonly=` every field of every tab refuses an edit and no New / Delete is offered (**red:** one tab staged `IsReadOnly = N` is
caught); the row counts per tab equal hand SQL on the dictionary. Headless browser allowed for this item, one run at a time,
never beside a bake.
**Guide:** §4.4 "the windows" paragraph and cheat sheet step 39 (new names).

## D2 — `scripts/dev.js` builds the dictionary   (READY; needs B1)
**Build.** A step D2b after the hover indexes: build the dictionary when the file is missing or stale against `HEAD`
(`lib/code_dict.js` already knows "stale"); `§DEV_DICT built|skipped=present|skipped=fresh ms=`; `--dry-run` changes nothing.
Idempotent, as every step of `dev.js`.
**Witness:** the existing `witness_dev_start.js` gains: first run builds, second run says `skipped=fresh`, a touched source file makes
the next run rebuild; **red:** a deleted dictionary is rebuilt, not reported present.

## E1 — `code-facts new`: a row in, a stub with its declaration and its witness out   (READY; needs A1)
**Why this is the "JS in AD" step.** Today the dictionary DESCRIBES code that exists. Here a ROW starts code: the developer says
what the new thing is, as columns, and gets the skeleton, the line that declares it, and a witness that FAILS until it is filled.
Nothing generated runs in a browser until a person finishes it (that further step is ⛔ G2).
**Build.** `devtools/code-facts/new.js` + the verb `new` ("Ship safely") + the add-on command *Code Facts: New …*. Kinds, each
writing ONLY new lines / new files, never overwriting (`_2`, `_3` as `lib/witness_stub.js` does), dry run unless `--write`:

| `new <kind>` | Asked as columns | Writes |
|---|---|---|
| `writer` | `--file --table --function` | the function skeleton at the end of the file's own module body (or printed, when the file's shape is not one the tool knows: say so), the owner on that table's line in `<app>/questions.json` |
| `field` | `--file --name --holds` | `A.<name> = <null>;` in that file's setup function, with a comment naming the owner; refuses a name the index already holds (prints its owner) |
| `witness` | `--for <file>` | exactly today's *New witness for this file* (`lib/witness_stub.js`), plus its `// PROVES:` line (A1) |
| `question` | `--name --query` | a line in the user's `~/.config/code-facts/queries.json` (cheat sheet step 37) |

Every kind ends by printing the witness to run and `§NEW kind= wrote= declared= witness= verdict=WROTE|DRY`.
The house rule from `§DOCTOR-STUBS` holds: a stub is not done until its planted fault exists; `new witness` leaves the
population empty so the witness says INCONCLUSIVE until a person fills it.
**Decided (session):** *`new verb` and `new module` are NOT in this item* (door verbs and `modules.json` have their own generators
and gates; adding a second writer for them breaks one-implementation) · *no template language*: each kind's text is the
project's existing snippet (`.vscode/witness.code-snippets`) or ten lines in `new.js`.
**Witness** `devtools/code-facts/tests/witness_new.js`, `§NEW_W kinds= wrote= contract_pass= index_has= never_overwrote= dry_wrote_nothing= red= verdict=`:
in a temp copy of a small tree: `new writer --write` → the writers contract passes with the new owner line, and FAILS when that
line is removed (**red**: the generated writer really is a writer) · `new field --write` → `gen_app_surface` lists the field with
that file as its write site · `new field` on an existing name refuses and names the owner · a dry run changes no byte (hash of
the tree) · a second `--write` never overwrites.
**Guide:** a short §4.6 "Starting something new" in the Developer Guide; a tutorial episode after the owner has seen it.

## F1 — The cheat sheet as a guide page in the repo   (READY)
**Source.** `~/VSCcheatsheet.txt` (the owner's hands-on sheet, outside both repos; refreshed 2026-12-20, steps 1-43).
**Build.** `docs/JASADQuickStart.md` in bim-compiler, in the nav under the Developer Guide: the same steps, DO / EXPECT / IF NOT,
as short tables. Community rules (owner 2026-12-19, the dev tools are a community FOSS project): no machine path (`~/bim-ootb`
becomes "your checkout"), no private client name, every EXPECT value re-run on main the day it is written and said as "about N"
where it drifts (the film builder found line numbers and counts stale after five weeks: cite text to search for, not a line).
Link each PART to its tutorial episode by title (the owner holds the playlist URL: leave a marked place for it, ask once).
**Witness** `scripts/tests/witness_quickstart_doc.js` (bim-compiler): every `cf …` / `node …` command of the page that is marked
runnable is RUN against a bim-ootb checkout and its EXPECT number compared (a mismatch names the step) · the page holds no
`/home/`, no `~/bim-ootb` · **red:** a planted wrong count is caught. `§QUICKSTART_W steps= run= matched= skipped_browser= red= verdict=`.
**Then:** the owner's local sheet gets one first line pointing at the page; it is not deleted.

## F2 — Starter data: a stranger's first `q --db` works   (READY, with a size gate)
**Issue.** Cheat sheet step 36 asks a building DB (`buildings/Duplex_extracted.db`) that is not in the repo (DBs are never
committed). A stranger's first data question fails.
**Build (the DB rule: a script and a loader, never a binary).** `devtools/code-facts/starter/duplex_meta.sql`: the tables the
tutorial questions touch (`elements_meta`, storeys; no geometry), generated by a script from the Duplex sample, and
`code-facts q … --db starter` builds an in-memory database from it. **Size gate:** if the SQL text exceeds 300 KB, stop and mark
this item ⛔ with the measured size (do not commit a large file to make a tutorial line work).
**Witness:** `q 'new Query("elements_meta","ifc_class=?").setParameters("IfcDoor").count()' --db starter` = the count hand SQL
gives on the real Duplex DB (14 on 2026-12-20); INCONCLUSIVE when the real DB is not on the machine; **red:** a starter file with
one row removed is caught by the count.

---

## ⛔ OWNER ITEMS (specced so that a "yes" starts the work; nothing is built before the answer)
- **G1 the gate runs the impact's witnesses.** Today `scripts/bump.js`'s touch gate runs the changed file's OWN witnesses, new
  failures only, 10-minute budget (§F.33). With A3 it could also run the witnesses of files that READ what the change WRITES.
  Cost: longer bumps for everybody. Proposal: `PROVES` witnesses only, inside the same budget, the rest listed as "not run".
- **G2 a declaration generates the code that runs.** E1 writes a skeleton a person finishes. The next step is a declared table
  access (`questions.json` line → the read / write function itself). It ships to users, so it is the owner's; it is also the day
  "DSL" is the plain word for JASAD (`CODE_ARCHITECTURE_DESIGN.md` PART G DECISIONS, "Is this a DSL compiler?").
- **G3 a released add-on.** `node devtools/vscode/pack.js` already makes `code-facts-0.1.0.vsix`. A GitHub release makes
  the tutorial's first episode one download. Outward-facing: needs his go and a version rule.
- **G4 one loader for the browser seat.** In place of the bookmarks; touches shipped plugin files (bump + ERP parity gate).
- **G5 tutorial languages.** The film builder is English only; the narration pipeline has five languages (`prompts/FILM_NARRATION.md`).

## STATUS (the builder appends here: item, ✅ + witness line + PR, or ⛔ + the one question)
- **A1 ✅ `CF_Witness` / `CF_WitnessProof`** (bim-ootb #4200, PR #4201 → main `c46d63a97`). `§CODE_DICT_WITNESS_W witnesses=1895 proofs=3317 proves=51 names=3266 bad_path=0 same_as_proof_map=Y(83/83) planted=4/4 red=2/2 verdict=PASS` (re-run on main). The three dictionary witnesses still PASS (STATE, OUTLINE, CALLS), PANEL / DICT / PROOF_MAP / CF_QUERY / CLI PASS. **Against the spec:** one reader of `PROVES:` = `gen_proof_map.js` now exports `provesIndex()` (the loop it had inline) and the dictionary calls it; `gen_proof_map.build(root, app, { runs: false })` skips the last-run lookup (W2 compares rows only). **Measured:** 29 witness files carry a header `PROVES:` line (45 lines) before this PR; the spec's 89 counted `PROVES:` anywhere in the text (prose such as "THIS PROVES OR DISPROVES:" is not a PROVES line). `q @proofs-of viewer/grid_drag.js` answers 0 rows: no test names that file under the proof map's rule. **Limit:** NAMES rows are per app module (`CF_Module`); a PROVES row may name any existing file (`CF_Module_ID` null outside the three apps).
- **A2 ✅ `code-facts impact <file> <function>`** (#4201). `§CODE_IMPACT_W functions=9/767 rows=1506 backed=1506/1506 dropped=0 summarised=4 planted=3/3 red=4/4 verdict=PASS` (re-run on main). Lib `devtools/code-facts/impact.js`; add-on command `codeFacts.impactHere` posts the same rows as the terminal (I4, 218 rows). **Against the spec:** a ninth column `LastVerdict` (filled on `proved by` rows, read live) · the 40-reader summary applies to a TABLE as well as a field (the same reason: `element_transforms` has 203 reader functions) · the population adds the writer of the most-read table so a summary row is always judged · a table name built at run time stays a level-1 row and is not followed. **Limits:** as the help says (a function passed as a value, an event handler, a run-time table name have no row); two functions of one name in a file: `--line` picks one.
- **A3 ✅ `impact --changed [--base origin/main]`** (#4201, in W-CODE-IMPACT I5): a temp git repo, a line changed inside `f` lists `witness_b.js PROVES no run recorded`; a line in no function gives `§IMPACT_CHANGED functions=0 witnesses=0 … verdict=LISTED`; a change made after the dictionary was built is refused, `stale, run dict`. "Of this tree" = the dictionary's HEAD is HEAD AND it was built after the last change of every changed file. Runs nothing (G1 stays the owner's).
- **Found, not mine:** `devtools/vscode/code-facts/tests/witness_codefacts_activate.js` throws on main `241a51d3c` (`extension.js:91 tiedHere`, a stub document without `uri`, G13 code); not a CI check. Handed to the lane.
- **CI note (#4201):** `live-json-editor` red on the first branch run (`§LIVE_WAIT ready TIMEOUT ms=180008`, the G14 flake; no viewer file changed), green on `gh run rerun --failed`.
