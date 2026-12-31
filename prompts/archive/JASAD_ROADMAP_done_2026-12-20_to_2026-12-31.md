# ⚠ DO NOT REMOVE — SCOPE: history. The finished letters of `prompts/JASAD_ROADMAP.md`, moved here word for word on 2026-12-31. Nothing here is a task; what is open is in that file.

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
**Guide line (JASAD Technical Guide §2 table):** `CF_Witness` / `CF_WitnessProof` | a witness / a file it proves | `WitnessFile`, `File`, `Rules`, `Strength`.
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
**Guide lines:** JASAD Developer Guide §2 table: "what must I re-check if I change this function | terminal / VS Code | `code-facts impact <file> <function>`".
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

## B1b — A dictionary belongs to the checkout it was built from: no command overwrites another tree's   (READY; small; found again 2026-12-24)
**The incident, the fifth of its kind.** 2026-12-24 12:05 local: the owner's shared dictionary (`~/.cache/bim_code_facts/code_facts.db`)
read `root=/tmp/wt-ootb-lf-formfields head=d5c01f26c`: another lane's worktree had built over it (a `dict`, a `ratchet` or
`check --ci` with no private path). Until it was rebuilt, every `q`, hover and completion in the owner's editor answered for
that lane's branch, with only a "stale" line to say so. B1 gave a private path (`CODE_FACTS_DICT`); it depends on every session of
every lane remembering it. A rule that depends on a habit of other lanes is not a rule.
**Decided (session).** The default path is keyed by the tree: `~/.cache/bim_code_facts/<key>/code_facts.db`, `<key>` = a short hash
of the checkout's real path (`git rev-parse --show-toplevel`). The shared checkout keeps reading where it reads today through ONE
compatibility rule: a tree whose key file is missing and whose path is the one recorded in the old file's `CF_Meta.root` adopts
it (moved, not copied). `CODE_FACTS_DICT` still wins when set. Every reader (the verbs, the add-on, `dev.js`, the witnesses'
`dictFile()`) goes through `lib/code_dict.js` `dictFile()`: change that ONE function and grep that nothing else spells the path.
The add-on shows the tree's own dictionary, so a worktree opened in the editor is right too.
**Housekeeping, the disk is small:** a key folder whose tree no longer exists is removed by `code-facts dict` when it runs
(`git worktree list` of the same repository is the list of live trees; a folder of another repository's tree is left alone).
**Witness** `§CODE_DICT_HOME trees=2 own_written=Y other_untouched=Y (bytes and mtime the same) adopted=Y env_wins=Y stale_folder_removed=Y
readers_through_one_function=<n>/<n> red=<n>/<n> verdict=`: two temporary git trees; `dict` in the second leaves the first's file
byte-identical · **red:** the old default (one file) changes it · a reader that spells the path itself is found by a parse of
`devtools/` and `scripts/` (planted: one).
**Guide:** JASAD Technical Guide §1 (where the dictionary lives); the README's `dict` line; the lane's traps lose a line.

**STATUS — B1b ✅ (2026-12-30; built 2026-12-25 by its builder, merged with the nine slices, bim-ootb #4445 → main `a8f2dd5ef`).** The default dictionary is keyed by the checkout, through the one function `lib/code_dict.js` `dictFile(root)`; the old machine-wide file is moved once to the tree it was built from; a build removes the folders of worktrees that are gone. On the merged tree: `§CODE_DICT_HOME trees=2 own_written=Y other_untouched=Y (bytes and mtime the same) adopted=Y env_wins=Y stale_folder_removed=Y packed_copy_same=Y readers_through_one_function=15/15 red=5/5 verdict=PASS`. Two readers named no tree after the merge of main (the witness of V2, and the `run` verb of Y3): the witness found both, both fixed. **The trap "a build from a worktree replaces the owner's dictionary" is closed:** `CODE_FACTS_DICT` is no longer needed for safety, only to name a file of your own.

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
**The 'resume Fable review' task is FOLDED IN HERE (owner 2026-12-20: *"you also examined 'resume Fable review' as overlapping some of
your resume software tasks, have you attended to them?"*).** Its three unowned groups (`SCALE_SUSTAIN_RATCHETS.md` §ASSESSMENT) are
ratchets of this file, each named so none is lost; all static, the 4D fence holds (measure 4D files, change none):
(a) **size and memory ceilings (F-2)**: below · (b) **SCALE**: heap per million vertices, the largest building that loads, geometry
released off screen: each read from a number a saved log or `docs/BrowserScaleBenchmark.md` already states (its command or log path is
the `how`); none is re-run; one with no saved number is `"how": "manual: …"`, `NOT MEASURED` · (c) **SUSTAIN**: *one version per
vendored library* (count of libraries present in more than one version, read from each copy's own header; down) · *files a session
can read whole* (count of app files over the line count the task's measuring step names; if it names none, use the count over 2,000
lines and say so; down) · *files that always change together* (from `git log` over 90 days: the count of file pairs co-changed in more
than half of either's commits; down; report the top 5 pairs). The measuring code for (c) is small functions in `ratchet.js` (no such
command exists yet: say so in STATUS). When C1 is on main: write the pointer in `SCALE_SUSTAIN_RATCHETS.md` §RESULT with the three
groups' first values, so that file is closed.
F-2's size and memory ceilings: take each from the number `code-facts cost` / the bake logs already print; one that needs a browser
or GPU run is listed `"how": "manual: <the command>"` and reported `NOT MEASURED`, never guessed. Static measurement only; the 4D fence holds.
**Witness** `devtools/code-facts/tests/witness_ratchet.js`, `§RATCHET_W ratchets= measured= not_measured= same= better= worse= planted= red= verdict=`:
every `how` runs and yields ONE number (a ratchet whose command prints none is FAIL, not 0) · planted file: a baseline one lower
than now on a "down" ratchet → WORSE, exit 1 (**red**) · `--write` on a WORSE value changes nothing.
**Then:** in `prompts/SCALE_SUSTAIN_RATCHETS.md` §RESULT write the pointer here, and tell the session lead to repoint the
'resume Fable review' trigger (a memory file: not the builder's to edit).
**Not in this item:** the ratchet as a CI check (after a week of local use; own decision).

## C2 — The ratchet in CI: the dictionary may not read LESS after a PR   (READY; needs C1; tell the live sessions once)
**Issue (owner 2026-12-20):** *"JASAD and present vibe coding is compatible but I am worried they may drift apart perhaps some
structural change during code expansion."* Measured state: CI fails an undeclared module, an undeclared table writer, an impure core
file. It does NOT fail code written in a shape the dictionary cannot read: that code merges green and the dictionary just knows less.
It happened once: `viewer/grid_drag.js` bound the shared object late and the field index saw 0 of its 61 sites until G11.
**Decided (session; this replaces C1's line "Not in this item: the ratchet as a CI check"):** the READ-COVERAGE ratchets gate every
PR from the day C1 is on main; the size / memory ratchets (F-2) stay local.
**Build.** (1) In `ratchets.json` mark the coverage ratchets `"gate": true`. They are numbers the generators ALREADY print (extract,
never invent): `§APP_SURFACE phantom=` and `untied=` (down) · `§CODE_DICT parse_errors=` (down) · statements with `Certainty` DYNAMIC
or UNKNOWN (down) · the count of distinct `DbHandle` names in `CF_TableAccess` (down: a new handle NAME is a new shape) ·
`§CODE_DICT_CALLS ambiguous=` (down) · functions with an outline as a share of named functions (up, tolerance 0.5 point) ·
`§TABLE_CONTRACT_ALL` undeclared (down). Read the real line names in the generators before writing a `how`; a number none of them
prints is NOT added. (2) `code-facts ratchet --gate`: runs only the gated ones off ONE private dictionary build, exits 1 on any WORSE,
and for each WORSE prints WHERE: the rows that are new against the base (`--base origin/main`: the new DYNAMIC statements, the new
untied sites, the new handle name, each as `File | Line | Function | What`), then the two ways out in plain words: *write it in a
shape the dictionary reads (see the rows of the same table: `code-facts q @writers <table>`)*, or *accept it:
`code-facts ratchet --accept <name> --why "<reason>"`*, which moves the baseline AND stores `why`, `accepted_at` (commit) on that
line, so the acceptance is a reviewed line of the PR's diff. `--write` still never stores a worse value. (3) `ci.yml` `fast-checks`:
one step "The dictionary reads no less (W-RATCHET-GATE)", same "the verdict line must say PASS" rule as its neighbours. Measure the
step on the runner; over 90 s → build the dictionary once in the job and share the file with the contract step (say which was done).
**Before the merge:** one information-only message to each live local session (as B2): "after this PR, a change that makes the code
dictionary read less (SQL built at run time, a new database handle name, an untied use of the shared object) fails CI with the rows
and the fix; `code-facts ratchet --gate` shows it locally".
**Witness** `devtools/code-facts/tests/witness_ratchet_gate.js`, `§RATCHET_GATE_W gated= measured= worse_caught= where_rows= accepted_with_why=
accept_without_why_refused= planted= red= verdict=`: in a temp copy of a small tree with its own baseline: R1 a planted file with one
run-time-built statement → that ratchet WORSE, exit 1, the WHERE rows name the planted file and line · R2 a planted new handle name
→ caught, named · R3 `--accept` without `--why` refuses; with it the gate passes and the line holds the reason · R4 an unchanged tree
= SAME, exit 0 · **red:** a gate that compares totals but skips the handle count lets R2 through · INCONCLUSIVE when no gated ratchet
could be measured. Then the fast checks.
**Guide:** JASAD Developer Guide §2 table: "did my change make the code harder to read for the tools | terminal | `code-facts ratchet --gate`";
§9 (breakers) one line.

## D1 — The dictionary windows: read-only, plain titles, tabs for steps, calls and fields   (READY)
**State.** `code-facts dict --bundle` stages two windows through Ninja (`CF Table`, `CF Module`); a row can be typed over (it changes
only the ERP copy, never the code); `CF_Step`, `CF_Call`, `CF_FieldAccess.Certainty`, `CF_Function` are not shown.
**AD-LAYER LAW applies in full:** no window code. Everything below is DATA in the generated bundle, handled by the one generic
engine; if the engine cannot do it from data, the fix is in the generic layer with the iDempiere class cited
(`GridTab.isReadOnly`, `AD_Tab.IsReadOnly`, `AD_Table.AccessLevel`), never a `CF_` special case.
**UNBLOCKED and CORRECTED 2026-12-20 (owner, to the builder's ⛔ question on the shipped Ninja engine): *"Yes you may improve the
Ninja that way. But I thought a read only is governed at AD Table level as a View?"*** He is right, and it replaces item (1) below:
read-only comes from the TABLE being a view, as in legacy: `GridTab.java:155` `m_mTable.setReadOnly(m_vo.IsReadOnly || m_vo.IsView)`
(`GridTabVO.java:150-151` reads `AD_Table.IsView`). The `CF_` tables are a view of the code, so the bundle stages them
`AD_Table.IsView = 'Y'`; no per-tab `IsReadOnly`. The mechanism is PORTED into the generic engine: the Ninja staging carries `IsView`
and the window / tab names from the model; the generic grid (`erp/ad_gridtab.js`, today `isReadOnly: !!tab.isReadOnly` and no
`IsView`) takes read-only = `IsReadOnly || the table's IsView`. **Denominator from the dictionary:** `erp/ad_seed.db` holds 158 of
1,004 `AD_Table` rows with `IsView='Y'` (measured 2026-12-20): the witness states X of N view-backed tabs refuse edit / New / Delete
for the role, N from the seed, plus the staged `CF_` windows; **red:** a view-backed tab that still offers New. An existing window
whose behaviour changes is named in STATUS (the twin rule at work). Shipped ERP files change: bump + the ERP parity gate, the live
sessions told once, its own bim-ootb PR.
**Build.** In the bundle generator: (1) ~~every tab `IsReadOnly = Y`, `IsInsertRecord = N`, no delete~~ the `CF_` tables staged as views (above); (2) window and tab names in
plain words: *Code: Tables* (tabs *Table* → *Read and written at*) · *Code: Files* (tabs *File* → *Tables it touches* →
*Functions* → *Steps* / *Calls* / *Fields it uses*) · a third window *Code: Functions* only if the tab depth of the engine
forbids the chain (measure; say which); (3) `Certainty` shown as a list column on the field and call tabs; (4) Zoom from a
table name on a tab to *Code: Tables*.
**Witness** (extend `witness_code_dict_window.js` and its `_live` companion, the G2 witnesses that judge what a ROLE sees, not what the database holds; find them with `git ls-files | grep witness_code_dict_window`): for the GardenAdmin role, X of N
staged windows open, each tab lists its rows with the parent id on every row, switching tabs without Save keeps the parent;
`readonly=` every field of every tab refuses an edit and no New / Delete is offered (**red:** one tab staged `IsReadOnly = N` is
caught); the row counts per tab equal hand SQL on the dictionary. Headless browser allowed for this item, one run at a time,
never beside a bake.
**Guide:** JASAD Developer Guide §4.3 "the windows" paragraph and cheat sheet step 39 (new names).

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
**Guide:** JASAD Developer Guide §5.3 "Start something new from a row"; a tutorial episode after the owner has seen it.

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

## I — JASAD WRITES WITH YOU: help while you type, fed only by the dictionary   (owner 2026-12-20: "Yes do that")

**Owner, 2026-12-20:** *"Does the roadmap also lay out how JASAD can be a writer or code assistant?"* It did only in part (E1 starts a
skeleton; A2 / A3 say what a change touches). This letter is the part that works WHILE the developer types. **No AI, no network, no
guess:** every suggestion is a row of the dictionary or a pattern COPIED from code that already exists (the project's prime rule:
extract, copy patterns you find, never invent); where the dictionary has no row the tool offers nothing and says why.
**One implementation:** the logic of each item is ONE lib under `devtools/code-facts/` that takes (file text, cursor, dictionary) and
returns ROWS; the VS Code add-on and a terminal verb both call it (the terminal verb is also how the witness judges it). The add-on
stays plain JS with no dependency (`§CODEFACTS_ISOLATION deps=0`). Nothing a deployed page loads changes.
**Keep it quiet (the lane's rule):** a WARNING only where CI would fail the same thing; everything else is a suggestion that appears
when asked for (the completion list) or a grey hint. A setting `codeFacts.assist` (`on` / `hints-off` / `off`) turns it down.
**Order: I1 → I2 → I3.** One bim-ootb PR per item (each is useful alone), one BIMCompiler PR per item for status + guide + cheat sheet step.

### I1 — Completions from the dictionary   (READY)
**Build.** `devtools/code-facts/complete.js` `complete({ file, text, offset, dict })` → rows `Label | Kind | Detail | Insert | From`;
the verb `code-facts complete <file> <line> <col> [--json]`; in the add-on ONE `registerCompletionItemProvider` for JavaScript that
maps the rows to items. What is offered, each only in its own place (found by the PARSER, `lib/js_facts.js` / espree: inside which
string literal, after which token; never a regex over the line):
| Where the cursor is | Offered | From |
|---|---|---|
| in a SQL string, after `FROM` / `JOIN` / `INTO` / `UPDATE` / `TABLE` | table names of THIS app's databases, most-used first; Detail = "N writers, M readers" | `CF_Table`, `CF_TableAccess` |
| in a SQL string, where a column fits and the statement's table is known | that table's columns | `CF_Table.Columns` |
| after the shared object's name and a dot (the name TIED in this file, G13) | its fields, Detail = the file that sets it | `CF_Field`, `CF_FieldAccess` |
| in a string that starts with `§` | the § tags this file or its module already prints, then the app's | `CF_Tag`, `CF_TagSite` |
| after a published global's name and a dot (`ModelLayer.`, `Bonsai.` …) | the members other files use | `CF_Global`, `CF_GlobalUse` |
Nothing is offered in comments, in a string that is not SQL (judged as G0 judges: the text parses as a statement prefix), or when the
dictionary is stale for this file (the status bar says "dictionary is older than this file: run Build").
**Witness** `devtools/code-facts/tests/witness_complete.js`, `§COMPLETE_W places= cases= same_as_hand_sql= offered_in_comment= offered_in_plain_string=
stale_said= addon_same= planted= red= verdict=`: population = 40 real cursor places taken from the dictionary (10 table places from
`CF_TableAccess` lines, 10 field places, 10 tag places, 10 global places): the offered set equals a hand-SQL list written apart ·
planted file: a cursor in a comment and in a plain string offer nothing (**red:** a line-regex version offers there) · the add-on
provider (through the shared vscode stub) returns the same labels as the verb · INCONCLUSIVE with an empty dictionary.
**Guide:** JASAD Developer Guide §3.2 list of what the add-on does; cheat sheet / Quick Start: one step "type FROM and pick a table".

### I2 — Warnings as you type: the rules CI will apply, before you push   (READY; B2 is merged)
**Build.** `devtools/code-facts/advise.js` `advise({ file, text, dict, questions })` → rows `Line | Col | Rule | Severity | Message | Fix`;
the verb `code-facts advise <file>`; in the add-on ONE diagnostic collection `code-facts-advise` refreshed on save (not on every key).
| Rule | Fires when | Severity | Quick fix (a code action) |
|---|---|---|---|
| `undeclared-writer` | this file writes a table and is not on that table's line in `<app>/questions.json` (the SAME function W-TABLE-CONTRACT uses: import it, do not rewrite it) | Warning (CI fails it) | add this file to that line (`gen_code_dict --declare`'s own writer) |
| `unknown-table` | a SQL literal names a table no database of this app has | Information | the three nearest names |
| `unknown-column` | a column the named table does not have | Information | the nearest names |
| `run-time-sql` | a statement whose table name is built while the program runs, where every piece is a literal in the same function | Hint | none: the message names C2's ratchet |
| `new-field` | the first write anywhere of a field of the shared object | Hint | "declare its owner: `code-facts new field …`" (text only until E1 is on main) |
| `untied` | a use of the shared object the index cannot tie (G13's `untied`) | Hint | none |
Existing collections (`code-facts-core-pure`, `-catalog`, `-bump`) are not touched and nothing is reported twice.
**Witness** `devtools/code-facts/tests/witness_advise.js`, `§ADVISE_W rules= clean_files= false_alarms= planted= caught= contract_same= fix_applied= red= verdict=`:
V1 on main, for all three apps: `undeclared-writer` rows = W-TABLE-CONTRACT's undeclared list (0 today) and `false_alarms` on the
Warning rule = 0 over every file · V2 the Information / Hint rules counted over the whole tree and the count STATED (a rule that
fires on more than 3 % of files is too loud: lower it to off-by-default and say so) · V3 planted file per rule → caught at the right
line · V4 the `undeclared-writer` quick fix makes the contract pass · **red:** a writer rule that ignores `questions.json` flags every
writer · INCONCLUSIVE with no dictionary.
**Guide:** JASAD Developer Guide §5.1; Developer Guide §5 (change flow) one line: "the editor shows what CI will say".

### I3 — Insert the house pattern: a read or a write of a table, copied from how this app already does it   (READY)
**Why.** The fastest way to keep new code in the shape the dictionary reads is to hand the developer that shape.
**Build.** `devtools/code-facts/pattern.js` `pattern({ app, file, table, mode, dict })` → rows `Rank | Uses | Handle | SqlText | ExampleFile | ExampleLine`:
the statements of `CF_TableAccess` for that table and mode in that app, grouped by their SHAPE (the SQL text with literals and
parameter values replaced by `?`), most used first; the handle offered is the one THIS file already uses most (else the app's most
used for that table). The verb `code-facts pattern <table> --mode R|W [--file <file>]`; the add-on command *Code Facts: Insert a read /
write of a table…* (pick the table, pick a ranked row, it inserts the statement at the cursor with the handle and `?` parameters and a
comment naming the example it was copied from). It inserts TEXT a person completes; it never writes a file by itself, and for a write
it reminds of `undeclared-writer` (I2 shows it on save). A table with no statement of that mode in the app: "no example in this app",
nothing invented.
**Witness** `devtools/code-facts/tests/witness_pattern.js`, `§PATTERN_W tables= shapes= rank_same= inserted_parses= inserted_is_read_by_dict=
no_example_said= planted= red= verdict=`: for the 20 most-written tables the top shape and its count equal hand SQL · the inserted text,
put into a scratch file and run through `gen_code_dict`, yields the SAME table, mode and `Certainty=EXACT` (the pattern is one the
dictionary reads: the point of the item) · a table with no writer says so · **red:** a version that offers the most recent statement
instead of the most used fails `rank_same`.
**Guide:** JASAD Developer Guide §5.2 one paragraph "copy how the app already does it"; a course exercise (the course builder adds a row to lesson 4).

### For the owner, not built here: the rule for AI sessions
The three lines proposed for `~/bim-compiler/CLAUDE.md` (use `context` / `impact` before a change, start code with `new`, no new shape
without its dictionary rule) are the owner's to approve; the session lead holds the draft.

### STATUS — C2 and I (the builder appends here)
- **C2 ✅ PR #4216 (bim-ootb #4215).** `ratchet --gate` + `--accept <name> --why`, 8 gated READ-COVERAGE ratchets (phantom, untied, parse_errors, dynamic, handles, ambiguous calls, outline share, undeclared), the CI step "The dictionary reads no less (W-RATCHET-GATE)". On the runner: `§RATCHET_GATE ratchets=8 measured=8 … same=8 … verdict=PASS (exit=0 seconds=100)`. Local: `§RATCHET_GATE_W gated=8 measured=8 worse_caught=2/2 where_rows=2 accepted_with_why=Y accept_without_why_refused=Y planted=4/4 red=1/1 verdict=PASS` · `§RATCHET_W ratchets=22 measured=20 not_measured=2 same=20 … planted=2/2 red=4/4 verdict=PASS`. Also in #4216: the SCALE / SUSTAIN lines the owner added to C1 (local, not gated; first values in `SCALE_SUSTAIN_RATCHETS.md` §RESULT). **Against the spec:** UNKNOWN statements are not gated (their count depends on which building DBs a machine has: a laptop and the runner differ); `handles=` is a new field on the `§CODE_DICT` line (the count of the `DbHandle` names the dictionary already holds); the step takes 100 s on the runner (> 90 s): the build is NOT yet shared with the contract step (next session: build once in the job, `--out` to a file both read). **Merged → main `259146a28`; re-run on main: `§RATCHET_GATE_W gated=8 measured=8 worse_caught=2/2 where_rows=2 accepted_with_why=Y accept_without_why_refused=Y planted=4/4 red=1/1 verdict=PASS`.**
- **E1 — built, NOT pushed as a PR** (owner at close: "Go easy on PRs"): branch `feat/jasad-e-new` @ `ec94ceb5e` (bim-ootb issue #4208 open). `devtools/code-facts/new.js` + the verb `new` + *Code Facts: New …*; kinds writer / field / witness / question; `gen_code_dict.js` `questionsText()` (the ONE writer of `questions.json`, `--declare` uses it). Local before the last merge of main: `§NEW_W kinds=4/4 wrote=6 contract_pass=Y index_has=Y never_overwrote=Y dry_wrote_nothing=Y red=2/2 verdict=PASS`. **Left:** merge origin/main (C2 changes `code-facts.js`: keep both verbs), re-run W-NEW + W-CF-QUERY + W-CODEFACTS-CLI + the fast checks, remove "lands with the roadmap" for `new` in `devtools/code-facts/README.md` point 4, push once, PR `Fixes #4208`. **Against the spec:** `new witness` keeps today's stub, which FAILs (empty population, `§W-EMPTY-POP`) until filled, rather than INCONCLUSIVE.
- **F2 — built, NOT pushed as a PR:** branch `feat/jasad-f-starter` @ `17358126c` (issue #4209 open). `devtools/code-facts/starter/duplex_meta.sql` (238,161 bytes < the 300 KB gate; `elements_meta` only: the Duplex DB has no storeys table, the storey is a column) from `make_starter.js`; `q … --db starter`. `§STARTER_W bytes=238161 limit=307200 rows=1193 classes_same=Y doors=14 hand=14 cli=Y same_as_script=Y red=1/1 verdict=PASS`. **Left:** merge main, the fast checks, push once, PR `Fixes #4209`.
- **F1 — written, NOT run, NOT pushed as a PR:** BIMCompiler branch `docs/jasad-f1-quickstart` @ `664a180f5`: `docs/JASADQuickStart.md` (the 43 steps as DO / EXPECT / IF NOT tables, no machine path, "about N", text to search for instead of line numbers, `<!-- check … -->` / `<!-- find … -->` markers), the mkdocs nav line under the Developer Guide, `scripts/tests/witness_quickstart_doc.js` (W-QUICKSTART-DOC). **Left:** needs F2 on main (step 36 is `--db starter`), then run the witness against a current bim-ootb (`--ootb <dir>`), fix every "about N" it reports, the owner's playlist link (marked `PLAYLIST` on the page: one question to him), then the docs publish with `scripts/safe_gh_deploy.sh`.
- **I1 (superseded by the 2026-12-21 line below) — started, NOT finished:** branch `feat/jasad-i1-complete` @ `b7a968dba`: `devtools/code-facts/complete.js`, the verb `complete`, the add-on's ONE completion provider + the `codeFacts.assist` setting, the stub's `registerCompletionItemProvider`, `witness_complete.js` written; NOTHING run yet. **Left:** build a private dictionary, run W-COMPLETE, fix, the fast checks, then the PR.
- **I2 ✅ bim-ootb #4240** (issue #4237 → main `a4f078944`; the Opus builder, 2026-12-21). `code-facts advise <file>` + the add-on's `code-facts-advise` collection (on save, a child process, about 1.2 to 1.6 s a file). Re-run on main by the lead: `§ADVISE_W rules=6 (on_by_default=5) clean_files=933/961 false_alarms=0 writer_pairs=375 per_file_same=109/109 planted=6 caught=6/6 contract_same=3/3 fix_applied=Y addon_same=Y no_dict_said=Y red=1/1 seconds=215 verdict=PASS`.
  - How often each rule fires, over 961 files: undeclared-writer 0 · unknown-table 91 (9.47 %, so **off by default**) · unknown-column 27 (2.81 %) · run-time-sql 1 · new-field 0 · untied 0 (= `§APP_SURFACE untied=0`).
  - Reuse: the contract's judge became `gen_code_dict.js` `judgeWriters`, shared by W-TABLE-CONTRACT and the rule; `addOwner()` is the one edit of a `writes <table>` line (`--declare`, `new writer`, the quick fix; the copy in `new.js` is gone).
  - **Against the spec:** one file's facts come from `build()` over a copy tree holding only that file (new options `ddl` and `surfaceEnv`, not `only:`; one file = the full build for 109/109 writer files) · `APP_SITES.json` lists the untied writes too · `new-field` / `untied` read `CF_Field.Kind` · `new-field`'s quick fix runs *Code Facts: New field* · `run-time-sql` fires only when every run-time piece is a declared name holding string literals. Found, not changed: W-CODEFACTS-ACTIVATE crashes at its definition step on main before any I2 code.
- **I3 ✅ bim-ootb #4242** (issue #4241 → main `b199e6f7b`). `code-facts pattern <table> --mode R|W [--file f] [--insert N]` + *Code Facts: Insert a read / write of a table…*. Re-run on main by the lead: `§PATTERN_W tables=20 shapes=139 rank_same=20/20 inserted_parses=20/20 inserted_is_read_by_dict=19/19 not_checkable_here=1 no_example_said=Y planted=3/3 addon_same=Y no_dict_said=Y red=1/1 seconds=39 verdict=PASS`.
  - **Against the spec:** the handle offered is the one the file uses most for the SAME mode (else `_scalar` was offered for a DELETE) · `erp:ad_message` is in no reference database here, so its read-back is UNKNOWN and `pattern` says so (19/19 of the checkable ones are EXACT) · run-time table names are not shapes · parameters are inserted as `[/* the N values, in order */]`.
- **D1 ✅** (see the 2026-12-21 line below).
- **2026-12-21 (nineteenth session, Opus; it took the unfinished builder branches through to merged).**
  - **E1 ✅ #4227** (→ main `83271cc9c`). Fixes on the way: the C2 merge (both verbs kept), and W-NEW printed the planted field in a string, so the phantom ratchet rose 137 → 138 (reworded). Re-run on main: `§NEW_W kinds=4/4 wrote=6 … red=2/2 verdict=PASS`.
  - **F2 ✅ #4229** (→ `4dbb86ce3`). On main: `§STARTER_W bytes=238161 limit=307200 rows=1193 … red=1/1 verdict=PASS`.
  - **I1 ✅ #4231** (→ `b393ba1b4`). Its first run FAILED (39/40, planted 2/3), so two rules were fixed:
    - a § tag is offered right after a `§` anywhere in a string, as the dictionary counts tag sites (spec said: a string that starts with one);
    - "SQL" = the extractor's START with an UPPER-case first keyword. Measured: 1,390 of the code's SQL strings start so; the one that does not is the prose "Select design to open:".
    Witness: `§COMPLETE_W places=40 cases=43 same_as_hand_sql=40/40 offered_in_comment=0 offered_in_plain_string=0 stale_said=Y addon_same=Y planted=3/3 red=1/1 verdict=PASS`.
  - **F1 ✅ BIMCompiler #2090, published** (`/JASADQuickStart/`, fetched back). Steps 27-28 now use W-CORE-PURE: the per-file clock scan moved there in bim-ootb #3180, and step 28's red was tried there. Step 33 is about 26 rows. Witness: `§QUICKSTART_W steps=15 run=12 matched=12 skipped_browser=3 finds=6/6 machine_paths=0 red=1/1 ootb=4dbb86ce3 verdict=PASS`. The playlist link is still the owner's (an HTML comment marks it).
  - **D1 ✅ #4234** (→ `3353a458d`; issue #4233; erp sw v1250).
    - `erp/ad_gridtab.js`: read-only = `AD_Tab.IsReadOnly || AD_Table.IsView` (port of `GridTab.java:155`).
    - Ninja sheets gain optional `IsView` / `WindowName` / `TabName`.
    - Windows *Code: Tables* (Table › Read and written at) and *Code: Files* (File › Tables it touches · Functions · Calls · Fields it uses).
    - **Twin rule at work:** 12 seed tabs on views lost New / Delete (Unposted Documents, Unprocessed Documents ×2, Active Session, All Tenants / Users / Roles / User Roles), as in legacy.
    - **Decided:** no Steps tab (231,998 rows = 85 MB of a 120 MB bundle; `q @outline` answers it); Calls / Fields hang under the File (1,005 calls and 57 field uses are top-level code); the bundle no longer carries the standard columns per row. Result: 19.2 MB, 96,257 rows, 169 MB page heap.
    - Witnesses on main: `§GT_VIEW_RO windows=17 tabs=62 view_tabs=23 refuse=23/23 changed=12 plain_same=39/39 hand_same=62/62 red=detected verdict=PASS` (on the old file: `refuse=11/23 … FAIL`) · `§CODE_DICT_WINDOW_RO tabs=7/7 readonly=7/7 names=7/7 lists=2 red=detected verdict=PASS` · `§CODE_DICT_WINDOW windows=2/2 tabs=7/7 parents=4297/4297 rows=94843/94843 … red=4/4 verdict=PASS`. Live (branch): `§CODE_DICT_WINDOW_LIVE … readonly_windows=2/2 tab_labels=2/2 rows=96257/96257 … verdict=PASS`; with the old `ad_gridtab.js` the page showed New / Copy / Delete ENABLED → `readonly_windows=0/2 … FAIL`.
    - Gates: `§BUMP_PARITY … new=[] verdict=PASS` · `§BUMP_TOUCH witnesses=18 new_fail=[] pre_fail=[witness_ninja_exec,witness_udp_order] verdict=PASS`.
    - Also: W-NEW's fixture spelled `APP.zzOld`, which W-CODEFACTS-APPDEF only saw once `APP_SURFACE.md` was regenerated; and the live witness writes `code_dictionary.bundle.mjs` into the tree, where `gen_app_surface` then reads it: delete it before regenerating.
  - **H4 ✅ #4236** (→ `351339c1a`; issue #4235). `§DRILL_W seeds=50 picked=50 in_rule=50/50 answer_same=50/50 same_seed_same=50/50 cli=Y tree_clean=Y red=1/1 verdict=PASS`. Rule additions against the spec: no touch named only at run time (`${}`), and the function's name used once in its file. Developer Guide §4.5 row added. **Left:** the course's daily-drill row (one row in `scripts/jasad_course/exercises.json`, then regenerate the book: `gen_course.js` runs every step and takes the VS Code pictures, so it is a course-builder job).
- **I2 + I3 ✅** (the builder; lines above). Guide: §4.1 advise, §5 one line, §4.4 "copy how the app already does it".
- **Next:** the course's daily-drill row (course builder) · J4's three owner questions · the ⛔ owner items G1 to G5.

---

## J — THE FABLE REVIEW, FINISHED: the SCALE and SUSTAIN ratchets, the scorecard, three levers   (owner 2026-12-20)

**Owner, 2026-12-20:** *"Finish off Fable review as more detailed implementation specs, so a resume JASAD will handle them."*
**What this is.** `prompts/SCALE_SUSTAIN_RATCHETS.md` ▶ TASK (never run as written) asked for: measure → scorecard → ONE baseline file +
checker → three levers → close. Its checker exists (C1, bim-ootb #4207: `code-facts ratchet`, `devtools/code-facts/ratchets.json`, 13
lines on 2026-12-20; C2 gates the read-coverage ones). This letter is everything of that task still open, as build specs. When J is ✅
the Fable review is DONE and its file is closed with a pointer here. **A "resume JASAD" session picks J up after the roadmap builder's
list (E1, D1, I1 to I3, F1, F2), or sooner on the owner's word.** Static measurement only; the 4D fence holds (measure `schedule_*`,
`support_sweep`, `cpm_schedule`, `rates`, `tm_*`; change none; what is found there goes under "→ 4D lane" in STATUS).
**Measured by the session that wrote this, bim-ootb main 2026-12-20 (re-measure before quoting; each number has its command below):**
22 app `.js` files over 2,000 lines, of which 4 are vendored copies (`web-ifc-api-iife.js` ×3 at 73,617 lines, `pdfkit.standalone.js`
53,498), so **18 of the project's own**; the longest own files: `viewer/streaming.js` 4,915 · `viewer/cinema_path_editor.js` 4,461
(protected lane) · `viewer/scene.js` 4,004 · `viewer/schedule_author.js` 3,825 (4D fence) · **vendored copies:** `sql-wasm.js` 4 copies
/ 1 distinct, `sql-wasm.wasm` 4 / 1, `web-ifc-api-iife.js` 3 / 1, `sql-wasm-fts5.js` 2 / 1, **`three.core.min.js` 2 copies / 2 distinct,
`three.module.min.js` 2 / 2 (the Viewer and the Modeller ship different three.js builds)** · **90 days of `git log origin/main`,
no merges:** 2,407 commits; files per commit median 5, p90 15; **1,211 commits (50 %) touch a `sw.js`**; 16 pairs of app files
co-changed in more than half of either's commits (at least 5 times), top: `common/door/red1.js` + `words_core.js` (19) ·
`modeller/dxf_export_ui.js` + `viewer/wing_2d.js` (17) · `common/comm/comm_roster.js` + `comm_store.js` (16); churn: `viewer/main.js`
132 commits, `modeller/dxf2bim_import.js` 67, `modeller/dxf_import_ui.js` 67, `viewer/scene.js` 63.

**Order: J1 → J2 → J3 → J4 → J5.** J1 + J2 + J3 = ONE bim-ootb PR (dev-side only) and ONE BIMCompiler PR; J4 is three owner questions.

### J1 — the SUSTAIN ratchets   (READY)
**Build.** `devtools/code-facts/sustain.js` (one lib, plain node, `git` and `fs` only; no dictionary needed) with one function per
number, each returning `{ value, rows }` (the rows are what a person reads when the number is worse); a verb
`code-facts sustain [<name>] [--json]` prints `Name | Value | Top rows`; one line per number in `ratchets.json`, `how` =
`node devtools/code-facts/code-facts.js sustain <name> --value` (prints ONE number). None is gated in CI in this item (Decided below).
| `name` | Definition (exact) | Direction | Expect about |
|---|---|---|---|
| `own_files_over_2000_lines` | tracked `*.js` under `viewer/ modeller/ erp/ common/ capex/`, not under a `tests/` or `lib/` folder, not `*.min.js`, not a file a `lib/` copy of exists for (vendored: decided by `vendored()` below), with more than 2,000 lines (`\n` count) | down | 18 |
| `longest_own_file_lines` | the largest of that population | down | 4,915 |
| `vendored_names_with_two_versions` | `vendored()` = tracked files under any `lib/`, `sqljs/`, `pdfwriter/` folder (not `node_modules`, not `sandbox/`), grouped by base name; the count of names with two or more copies whose sha256 differ | down | 2 |
| `vendored_duplicate_bytes` | for names whose copies are byte-identical: bytes × (copies − 1), summed | down | measure |
| `cochanged_pairs` | over `git log --since="90 days ago" --no-merges --name-only origin/main`: pairs of own app files (population of row 1, any length; commits touching more than 30 such files skipped; `sw.js` excluded) changed together at least 5 times AND in more than half of EACH file's commits | down | 16 |
| `files_per_commit_p90` | the same log, all files: the 90th percentile of files per commit | down, tolerance 2 | 15 |
| `sw_commit_share_pct` | the same log: commits touching any `sw.js` ÷ commits, in percent, rounded | down, tolerance 3 | 50 |
The 90-day numbers move with the calendar: store `measured_at` and the window's two dates; `ratchet` compares them with their tolerance.
**Witness** `devtools/code-facts/tests/witness_sustain.js`, `§SUSTAIN_W numbers= measured= same_as_hand= planted= red= verdict=`:
each number equals an independent count written apart (a shell pipeline: `git ls-files | xargs wc -l`, `sha256sum`, `git log` +
`sort | uniq -c`), on the real tree · planted temp repo: one file of 2,001 lines → 1; two copies of `lib/x.js` differing by a byte →
1; two files committed together 5 times out of 6 → 1 pair · **red:** a count that includes `tests/` · a pair rule that needs only ONE
file's half · INCONCLUSIVE in a tree with no git history (a shallow CI checkout: `fetch-depth` is 1; the witness says so, it does not
print 0).
**Decided (session):** *not gated in CI.* A long file grows while a lane works in it; a gate would stop work to make a point. The
numbers are shown by `code-facts ratchet` and by the scorecard; C2's `--accept --why` path is kept for the day the owner wants a gate.

### J2 — the SCALE ratchets, read from what was already run   (READY; nothing is run in a browser)
**State.** `ratchets.json` has `f2_heap_per_million_vertices` and `f2_init_ms` as `manual:` with no value. CLAUDE.md §PERF BUDGET and
`docs/BrowserScaleBenchmark.md` state: heap ≈ 0.17 GB per million vertices; the largest reference model about 22 million vertices,
peak 3.4 to 3.8 GB.
**Build.** `devtools/code-facts/scale.js`: a HARVESTER, not a measurer. It reads saved logs only: the folders `witness_kit/paths.js`
knows plus `~/.cache/bim4d/*/witness.log` and the bake logs (find the real places first: `grep -rl "performance.memory\|§MEM_LEDGER\|§MEM_PROBE"`
over the viewer source names the `§` lines that carry heap and vertex counts; list them in STATUS). For each building found in a log:
`Building | Vertices | HeapPeakBytes | HeapPerMillionVerts | Log | LoggedAt | CodeStamp`. Numbers: `heap_gb_per_million_vertices` (the
median over the buildings with both values; down, tolerance 0.02) · `largest_model_loaded_vertices` (up) ·
`geometry_released_off_screen` (bytes or meshes disposed, from the `§` line that reports a dispose; up; `NOT MEASURED` when no log holds
one, which is the expected first answer: CLAUDE.md says nothing is disposed today). A log older than 60 days or with no code stamp is
shown `STALE`, its number reported and not stored. Building names are printed as the logs give them in the terminal; in any committed
file use "reference building 1, 2, 3" (no client name).
**Witness** `devtools/code-facts/tests/witness_scale.js`, `§SCALE_W logs= buildings= with_both= stale= harvested_same= planted= red= verdict=`:
a planted log folder with two buildings' lines → the two rows and the median by hand · a log with heap and no vertex count → not
in the median, listed · **red:** a harvester that takes the LAST heap line instead of the peak · INCONCLUSIVE when no log is found
(a CI runner), never 0.
**Lever it opens (not built here):** a bake that prints one closing `§SCALE_SUMMARY building= verts= heap_peak= disposed=` line makes
this exact; that touches the bake code: hand it to the lane that owns the bake, as information.

### J3 — the scorecard   (READY; needs J1, J2)
`code-facts ratchet --scorecard [--md]`: ONE table of every line of `ratchets.json`:
`Metric | Scalable or Sustainable | Baseline | At commit | How it is measured | Gated in CI | Now | Verdict`. `--md` prints the Markdown that
is pasted into `prompts/SCALE_SUSTAIN_RATCHETS.md` §RESULT (the task's deliverable), with the date and commit. Witness: in W-RATCHET,
`scorecard_rows = ratchets` and every `NOT MEASURED` shown as such (**red:** a row printed with value 0 for a number never measured).
Developer Guide §9 (what breaks): one paragraph "the numbers that must not get worse", linking the scorecard command.

### J4 — the three levers (each changes what users load or how a deploy works: the OWNER's, one question each)
- **⛔ L1 one three.js for the Viewer and the Modeller.** Measured: `viewer/lib/three.core.min.js` and `modeller/lib/three.core.min.js`
  differ in bytes (also `three.module.min.js`). Before asking: read each copy's version from its own header (the release number) and
  state both. *Question:* "The Viewer and the Modeller ship two different three.js builds (rN and rM). Move both to one, with the
  render witnesses of both apps re-run, or keep them apart?" Proposal: one, the newer, as its own PR with both apps' witness suites.
- **⛔ L2 one copy of each identical library.** Measured: `sql-wasm.js` + `.wasm` ×4 and `web-ifc-api-iife.js` ×3 are byte-identical
  copies in different app folders. Each app precaches its own. *Question:* "Serve one shared copy from `common/lib/` (a manifest
  change in three `modules.json`, new precache paths, a bump of all three apps), saving about N MB of repeated download for a user of
  two apps (N = `vendored_duplicate_bytes`, J1), or leave the apps self-contained?" Proposal: measure N first; do it only if N is
  above 5 MB, because self-contained apps are simpler to move.
- **⛔ L3 `sw.js` out of the commit stream.** Measured: half of all commits in 90 days touch a `sw.js`; CLAUDE.md calls it "the conflict
  magnet". Part B already writes `sw.js` from `modules.json` with content hashes. Before asking: measure the share for commits AFTER
  2026-11-23 (B4-HASH) alone. *Question:* "Write `sw.js` at deploy time only (not committed), so parallel sessions stop colliding on
  it?" Cost: the deploy workflow changes and a local run needs one generate step (`scripts/dev.js` can do it). Proposal: yes if the
  share after B4-HASH is still above 25 %.
The long files are NOT a lever here: splitting them is `prompts/REFACTOR_FOR_READERS.md`'s job and two of the four longest are fenced
(film / camera, 4D). The ratchet only stops the count from growing unseen.

### J6 — THE OWNER'S "yes 1-3" (2026-12-21): L3, then L2, then G3, as build specs   (READY; one builder, in this order)
Owner, 2026-12-21, to the lead's advice (1 = `sw.js` written at deploy, 2 = one shared copy of identical libraries, 3 = the add-on as a
released install file): *"yes 1-3"*. Each item is its own bim-ootb PR. **L3 and L2 change what users load: a mistake breaks the offline app
for every user.** So each of them ends with the live `sw.js` of every app fetched back from the deployed site, and the offline / service-worker
witnesses passing on it, before it counts as done.

#### J6-L3 — `sw.js` written at deploy time, not committed   (first)
**Measured (2026-12-21, bim-ootb main `b199e6f7b`).**
- Six tracked `sw.js` (viewer, modeller, erp, pdf, xls, oplogpic).
- Since B4-HASH (2026-11-24), 374 of 766 commits (49 %) touch one: viewer 175, modeller 129, erp 110, pdf 16, xls 1.
- Pages publishes from the workflow only (`gh api …/pages`: `build_type=workflow`), so a file generated in `deploy-pages.yml` is what users get. A raw branch publish can no longer overwrite it; the old warning in that file's comments predates the switch.
- 133 tracked files mention `sw.js`: 84 tests and 49 others. Among the others: pages that register it, `deploy-pages.yml` (reads `erp/sw.js` CACHE_VERSION for `erp/version.json`), `gen_manifest.js` / `manifest_source.js` / `bump.js` (write its PRECACHE_ASSETS `?v=` codes and CACHE_VERSION), Code Facts' `ship.js` / `deploy_cost.js` / `ratchets.json`.

**Design (decided by the lead; the builder may refine and says so).** Only the VOLATILE parts leave git; the service worker's own logic stays reviewed source.
- The committed file becomes `<app>/sw.src.js`: today's `sw.js` with its PRECACHE_ASSETS entries and its CACHE_VERSION literal left as the generator's slots.
- `<app>/sw.js` is generated by ONE function (in `gen_manifest.js` / `manifest_source.js`, the existing writer of those slots) and is gitignored.
- CACHE_VERSION is derived, never incremented by hand: `'v' + the first 8 hex of the SHA-256 of the app's precache list with its codes`. First check every reader of CACHE_VERSION that compares it as a NUMBER (the update toast, `version.json`, witnesses) and change those to an equality test. If one cannot change, say so and keep `vNNN` taken from the commit count instead.
- The deploy job runs the generator before the minify step.
- `scripts/dev.js` runs it at start (a local run, and every Agent worktree, has a fresh `sw.js`).
- CI runs it before the tests that read `sw.js`.
- `bump.js` stops writing `sw.js` (it still writes page `?v=` codes). `gen_manifest.js --check` checks `sw.src.js` and the generator's output instead.
- The CLAUDE.md lines about the `sw.js` conflict magnet become a short note pointing at this item: hand the text to the lead; it is not a builder's file.

**Witness** `scripts/tests/witness_sw_generated.js`, verdict line `§SW_GEN_W apps= same_as_committed= derived_version= tests_reading= deploy_step= live_fetch= red= verdict=`:
- For each of the six apps, the generated `sw.js` equals today's committed `sw.js` except the CACHE_VERSION literal (diff by text).
- Two runs give the same bytes. A changed precache file changes the version; an unrelated file does not.
- Every test that read `sw.js` still passes. Run `code-facts check --ci` and the offline / PWA witnesses (`38-offline-pwa.spec.js`, `audit_sw_precache.js`), and list any you cannot run.
- **red:** a generator that drops one PRECACHE entry is caught.
- **After the merge:** the deployed `viewer/sw.js`, `erp/sw.js` and `modeller/sw.js` fetched back equal the generator's output at the merged commit (`live_fetch=6/6`).

#### J6-L2 — one shared copy of each byte-identical vendored library   (after L3)
**Measured:** `sustain_vendored_duplicate_bytes` = 19,372,397. The copies:
- `web-ifc-api-iife.js` ×3, 12.2 MB repeated;
- `web-ifc.wasm` ×3, 2.6 MB;
- `sql-wasm.wasm` ×4, 1.9 MB;
- `sql-wasm-fts5.wasm` ×2, 1.2 MB;
- `planegcs` ×3, 1.0 MB;
- `sql-wasm.js` ×4;
- others: `code-facts sustain vendored_duplicate_bytes --json` lists them.

`common/lib/` already holds a copy of most.

**Build.**
- Each app loads the `common/lib/` copy. The page tags, loader strings and `modules.json` entries become `../common/lib/<file>`.
- Each app's service worker precaches the shared path. A worker may cache any same-origin URL; read B3-OUT rule 5 in `gen_manifest.js` ("no service worker serves a file outside its folder"), extend it for `common/lib/` only, and say why in its comment.
- The app's own copy is deleted.
- An app whose copy is NOT identical keeps its own: three.js is L1, not this item.
- Bump all three apps.

**Witness** `scripts/tests/witness_shared_libs.js`, verdict line `§SHARED_LIBS_W names= moved= bytes_saved= pages_load= precached= red= verdict=`:
- `sustain_vendored_duplicate_bytes` falls by the measured amount (the ratchet `--write` moves it in).
- Every page that loaded a moved file now names the shared path, and the file exists there.
- Every service worker precaches it.
- The viewer, modeller and ERP boot in a headless page with no 404: the existing boot witnesses (`boot_weight`, the ERP smoke).
- **red:** a page still naming a deleted copy is caught.
- **After the merge:** fetch back one moved file from the live site and its precache entry from each live `sw.js`.

#### J6-G3 — the add-on as a released install file   (last; small)
**Build.**
- A workflow step (in `release-please.yml`, on `release_created`, or a new `release-vsix.yml` on `release: published`) runs `node devtools/vscode/pack.js` and attaches `devtools/vscode/dist/code-facts-<version>.vsix` to that GitHub release.
- The add-on's version comes from its `package.json`.
- The Developer Guide §3 install step (lead's file: hand the text) and `devtools/code-facts/README.md` say: download the `.vsix` from the latest release, then `code --install-extension <file>`.

**Witness** `devtools/vscode/tests/witness_vsix_release.js`, verdict line `§VSIX_REL_W packed= zip_ok= manifest_version= workflow_step= red= verdict=`:
- The packed file is a valid zip holding `extension/package.json` at the version stated.
- The workflow YAML has the step, and it uploads that path.
- **red:** a pack with no `extension/` folder is refused.
- **After the next release:** `gh release view --json assets` lists the `.vsix`. If no release is cut in the sitting, the line says WAITING, not PASS.

#### STATUS — J6 (the Opus builder, 2026-12-21; checked by the lead: PRs merged, live files fetched)
- **L3 ✅** issue #4243, PR #4245 → `ac2d6156e`, then P0 fix #4247 → `dcdd55174`. `viewer|erp|modeller/sw.js` are generated from `<app>/sw.src.js` by `node scripts/gen_manifest.js --sw` (deploy, CI, `scripts/dev.js`), gitignored; CACHE_VERSION is derived. Live on 2026-12-21: viewer `v4c31358e`, erp `v22325776` (= `erp/version.json` build), modeller `v915cb8fa`. Witness on main against the live site: `§SW_GEN_W apps=6 same_as_committed=6/6 derived_version=3/3 tests_reading=9/9 deploy_step=Y live_fetch=6/6 red=4/4 verdict=PASS`. **P0 found and fixed forward:** the first deploy wrote the workers AFTER the agent-zip rebuild (node 20 packs other bytes), so the live erp version could not be reproduced from the commit (`live_fetch=5/6`; nothing broke for users); #4247 writes them first. **Against the spec:** the version hashes every file the worker can serve (its folder's tracked files except tests/ .md .db, the outside files it names, its own source), not only the precache list: it also closes the old gap that the viewer worker caches `../erp/*.js` without moving its version · pdf / xls / oplogpic stay committed (no version to derive) · the one numeric reader (`viewer/scene.js` "Check for update") is now an equality test · `bump.js --write` rewrites a local `sw.js` only if one exists. Not run: `38-offline-pwa.spec.js` (its `/dev/` URL is gone), the browser offline witnesses, realvsc. Already red on main, not this work: `poc_precache_trim` A, `witness_core_untouched` CU4, `test_s283` 4.1/5.36/11.2, roundtrip C9, `witness_one_lib_folder`. **CLAUDE.md** updated 2026-12-21 (owner: *"Yes"*): the conflict-magnet lines replaced by "`sw.js` is no longer committed"; two memory notes that said to bump `CACHE_VERSION` marked superseded for viewer / erp / modeller.
- **L2 ⛔ stopped, nothing built (the spec's premise was wrong, the lead's).** The 19.4 MB is copies in the REPO, not repeated downloads: the viewer and the modeller already load the one `common/lib/` copy of all six shared libraries; `viewer/lib` / `modeller/lib` copies are mirrors kept on purpose (W-ONE-LIB-FOLDER, D1); `viewer/lib/sql-wasm-fts5.*` is loaded by nothing. The only real double download is `erp/sqljs/sql-wasm.{js,wasm}`, 681,075 bytes, for a user of a second app (`nl/index.html`, `reports/nl_*.html` load the viewer mirror). **Owner question:** "Delete the mirrors and `erp/sqljs` (repo clean-up; ~150 test / dev files change; old mirror links 404), make only the ERP and the nl / reports pages load `common/lib`'s sql-wasm (0.68 MB, copies kept), or close L2 as already done for users?" Lead's advice: the second (small, user-visible gain, nothing breaks).
  - **Owner, 2026-12-21: *"Yes"* to the lead's advice → J6-L2b (READY, the same builder).** Build:
    - the ERP's pages and loaders, `nl/index.html` and `reports/nl_*.html` load `../common/lib/sql-wasm.{js,wasm}` (byte-identical to `erp/sqljs/` and `viewer/lib/`; check the sha first);
    - `erp/modules.json` and `erp/sw.src.js` precache the shared path (B3-OUT rule 5 in `gen_manifest.js`: extend it for `common/lib/` only, and say why in its comment);
    - the copies stay in the repo (`erp/sqljs/`, the mirrors), so nothing 404s;
    - bump plus the ERP parity gate (shipped ERP files).
    Witness `scripts/tests/witness_shared_sqljs.js`, `§SHARED_SQLJS_W pages= loaders= same_sha= precached= double_download_bytes= red= verdict=`:
    - every page / loader of those three places names the shared path;
    - the bytes a user of the viewer plus the ERP downloads twice fall from 681,075 to 0 (counted from the two apps' load lists, not guessed);
    - the ERP boots in node with the shared file (the existing ERP smoke / parity witnesses);
    - **red:** a page still naming `erp/sqljs/` is caught.
    After the merge, fetch back the live `erp/sw.js` and check it names the shared path.
    No browser while the owner works in Chrome (2026-12-21).
  - **L2b ✅** issue #4250, PR #4251 → `eb016c082`, witness fix #4253 → `6df32f058`.
    - Witness on main: `§SHARED_SQLJS_W pages=7 loaders=5 same_sha=Y precached=3/3 double_download_bytes=681075->0 red=3/3 verdict=PASS`.
    - Live (checked by the lead too): `erp/sw.js` `v27b3fc22` precaches `../common/lib/sql-wasm.{js,wasm}`; `erp/sqljs/sql-wasm.js` still answers 200. `§SW_GEN_W … live_fetch=6/6 … verdict=PASS`.
    - **Against the spec:** `capex/dash.js`, `common/comm/comm_phone.html`, `comm_poc.html` and a second path in `glassbowl.html` also named `erp/sqljs/` and were moved; no shipped page names it now. Rule 5 is extended in its comment only (the viewer and modeller workers already precache files outside their folder).
    - **Open:** the ERP parity gate could not judge it: nothing listens on 127.0.0.1:8097 (all three bridge verdicts are connection errors); it was run with `BUMP_PARITY=warn`. With the legacy server up, run `node scripts/bump.js --changed --check` to put it on record.
- **G3 ✅** issue #4248, PR #4249 → `cf120b6c5`. One implementation `pack.js --attach <tag>`, called from BOTH workflows that cut a release (`release-please.yml`, `auto-publish-release.yml`; a release made by `GITHUB_TOKEN` starts no other workflow, so a `release: published` workflow would never run). `§VSIX_REL_W packed=Y zip_ok=Y manifest_version=0.1.0 workflow_step=Y red=4/4 release=WAITING(latest v1.99.3 published 2026-12-18, before the step) verdict=WAITING`. After the next release: `node devtools/vscode/tests/witness_vsix_release.js --release`. Developer Guide §3 has the download step.

### J5 — close the Fable review   (after J1 to J3; J4's questions asked)
In `prompts/SCALE_SUSTAIN_RATCHETS.md`: §RESULT = the J3 scorecard + "what this adds over the code-design parts" (three lines) + the
three ⛔ questions with the owner's answers or "open" + `cites=N ok=N` from a script that checks every `file:line` this letter and
§RESULT cite at the commit measured (the task's step 6); first line of the file: "DONE <date>: see §RESULT; live numbers:
`code-facts ratchet --scorecard`". Tell the session lead to retire the 'resume Fable review' memory trigger (a memory file: not a
builder's to edit).

### STATUS — J (appended by whoever builds it)
- **J1 + J2 + J3 ✅ bim-ootb #4239** (issue #4238 → main `2b9612aa6`).
  - J1 `devtools/code-facts/sustain.js` + `code-facts sustain`: seven lines, replacing ratchet.js's three looser `--measure` numbers. On main: own files over 2,000 lines 17 · longest 4,921 · vendored in two versions 3 (the three three.js builds) · identical vendored bytes 19,372,397 · co-changed pairs 16 · files per commit p90 15 · sw.js share 50 %. `§SUSTAIN_W numbers=7 measured=7 same_as_hand=7/7 planted=3/3 red=2/2 shallow=Y verdict=PASS`.
  - J2 `devtools/code-facts/scale.js` + `code-facts scale`: 69 logs, 7 buildings with a heap peak. **No saved log prints a model's vertex count**, so the three numbers are NOT MEASURED, each with its reason. The `§` lines found: the bake header `sw=v<N> db=<building>` and `§NIGHT_MEM_WITNESS heapMB=`; `§VERT_WELD_IMPORT` / `§STAFFAGE_CAR_MESH` / `§DUCT_SILHOUETTE` count part-meshes only. → **bake lane (information):** one closing `§SCALE_SUMMARY building= verts= heap_peak= disposed=` line per bake makes all three exact. `§SCALE_W logs=4 buildings=4 with_both=3 stale=1 harvested_same=7/7 planted=Y red=1/1 empty=Y real_logs=69 verdict=PASS`.
  - J3 `code-facts ratchet --scorecard [--md]`: `§RATCHET_SCORECARD rows=26 ratchets=26 scalable=9 sustainable=17 gated=8 not_measured=4 zero_for_unmeasured=0` · `§RATCHET_W ratchets=26 measured=22 not_measured=4 … scorecard_rows=26 red=5/5 verdict=PASS`.
  - **Against the spec:** vendored libraries are named by their path under the vendor folder, and docs files are not libraries (base names alone counted 7). The 90-day window uses local dates. `ratchet.js` reads a command's `NOT MEASURED: <why>` as NOT MEASURED. The doc-fitted 0.173 and 21.96 M stay as baselines.
  - → 4D lane: nothing (no 4D file measured or changed).
- **J4 ⛔ (measured, asked):** L1 Viewer r186 / Modeller r184 · L2 19.4 MB repeated (> 5 MB) · L3 49 % of commits after B4-HASH (> 25 %). The questions and proposals are in `SCALE_SUSTAIN_RATCHETS.md` §RESULT.
- **J5 ✅** `SCALE_SUSTAIN_RATCHETS.md`: the DONE line, §RESULT = the scorecard + three lines + the three questions + `§CITES cites=6 ok=6 bad=0 verdict=PASS` (`scripts/code_arch/check_cites.js`, new; red: a planted bad file and a line past the end, both caught). The 'resume Fable review' memory trigger should now point at that §RESULT (a memory file, the lead's housekeeping).

---

## K — CI root fixes (owner 2026-12-20)
**Issue (bim-ootb #4222, measured 2026-12-20 by the lead).** P1: a merge made by the CI bot (`ci.yml`'s last step, `gh pr merge --auto --squash` with `GITHUB_TOKEN`) starts no CI and no
deploy on main, because events caused by that token start no workflow: main head `259146a28` sat un-checked and un-deployed until a person's merge. P2: a branch went red on a node-only
check (W-MANIFEST-ROUNDTRIP, about a minute) that was not on the hand list of five that sessions ran before a push, while `fast-checks` has 27 steps.
Both are fixed in ONE bim-ootb PR (#4223, merged `26e693d17`, issue #4222); this section is the record.

### K1 — the Main watch heals a head that a bot merge left un-run   ✅
**Build.** `ci.yml` gains `workflow_dispatch` (a dispatch at main behaves as a push to main). `scripts/ci/main_heal.sh <repo> <branch> <workflow…>`: dispatch a workflow only when the head
commit has NO run of it in ANY state (queued, in progress, completed) AND is older than 10 minutes; prints `§MAIN_HEAL workflow= head= age_min= action=DISPATCHED|NONE|WOULD_DISPATCH`
and `§MAIN_HEAL_VERDICT … verdict=PASS|INCONCLUSIVE` (exit 2 when the head cannot be read). It cannot loop (a dispatched run is a run on the head). `main-watch.yml`: a second step runs it for
`red1oon/bim-ootb main ci.yml deploy-pages.yml` only (another repo's workflows cannot be started with this token), `actions: write`, hourly (`23 * * * *`). `main_watch.sh` stays read-only.
**Witness** `scripts/ci/tests/witness_main_heal.sh` (read-only; `MAIN_HEAL_DRY=1` always; red control = a completed-only counter dispatches over an in-progress run):
`§MAIN_HEAL_W cases=11 would_dispatch=3 none_has_run=4 none_too_fresh=3 red=1/1 failed=0 not_judged="real-in-progress(none exists now)" verdict=PASS`.
**Limits, said plainly.** No run was in progress on main at test time, so the in-progress case against GitHub itself is NOT-JUDGED (the fake-`gh` cases judge the script's logic). The one real manual
"Main watch" run after the merge (run 50636529918, 16 s, success) found the head with its runs: `§MAIN_HEAL workflow=ci.yml head=26e693d17 age_min=0 action=NONE reason=has_run runs=1`, the same for
`deploy-pages.yml`, `§MAIN_HEAL_VERDICT … judged=2 dispatched=0 verdict=PASS`. A real `action=DISPATCHED` has NOT been seen yet: it needs a bot-merged head older than 10 minutes (the next one).
`main_watch.sh`'s "head has no run" warning counts only COMPLETED runs, so it also fires while the head's runs are still in progress (seen in that same run); the heal does not.
**STATUS ✅** bim-ootb #4223.

### K2 — `code-facts check --ci`: CI's own fast checks, locally   ✅
**Build.** `scripts/ci/fast_local.js` reads job `fast-checks` from `.github/workflows/ci.yml` at run time (js-yaml, installed by `npm ci`; no new dependency) and runs each step's script with `bash -e`
under `nice -n 19`, output to `logs/ci_local/<nn>_<slug>.log`, so the local list cannot drift from CI's. Skipped by rule, each with its reason: `uses:`; a `run:` with apt-get / sudo / npm i, install, ci /
gh pr merge / git push; an `if:` on the ref or event that is false here (an `if:` it cannot evaluate is skipped, said). Two runner conditions are reproduced: `CI=true` and an EMPTY witness-result cache
(`BIM_WITNESS_CACHE`; found on the first real run: W-CI-TIER's `committed_equals_generated` is NOT-JUDGED on a runner and DIFFERS against a developer's cache, so the job was always red locally; `--own-cache` keeps yours).
One guard: `git fetch --depth=N` in a step loses its depth flag (measured: in a full clone it makes the clone, and every worktree of it, shallow; the ratchet step does that fetch). Options `--list`, `--only`, `--from`.
`node devtools/code-facts/code-facts.js check --ci` forwards to it (one implementation); `check` without the flag is unchanged; README §"The JASAD rule" point 2 says: before a push run `code-facts check --ci`.
**Witness** `scripts/ci/tests/witness_fast_local.js` (python yaml + a text count as the independent readers; planted `exit 3` step; red = a tool with a frozen step list never sees it):
`§CI_LOCAL_W steps_in_yml=27 steps_listed=27 same_names=Y skipped_by_rule=4+1planted planted_fail_caught=Y new_step_seen=Y if_rule=Y list_quiet=Y depth_guard=Y empty_cache=Y red=2/2 failed=0 verdict=PASS`.
**The real job, once, on main `81a22dc84` + the PR:** `§CI_LOCAL steps=27 ran=23 passed=23 failed=0 skipped=4 not_selected=0 seconds=342.8 verdict=PASS` (slowest: ratchet gate 116 s, manifest roundtrip 82 s, table contract 69 s).
On the runner the PR's `fast-checks` took 4 min 37 s. **Found, not fixed (the lead's call):** CI's step "JS syntax check" is `find viewer modeller -name '*.js' ! -path '*/lib/*' -exec node --check {} +`;
`node --check a.js b.js` checks only the FIRST file (measured: a syntax error in the second file exits 0), so that step checks one file of 1,670 and runs in 0.1 s.
**STATUS ✅** bim-ootb #4223.

---

## L — DATA BY NAME: which file writes, DROPS and reads a property set (owner 2026-12-21: *"yes if it is a good catch"*)
**The catch it comes from (measured, bim-ootb prompts/RVT_LANE.md §RVT-REFUSE-STANDIN):** the .rvt reader tags every element's body
(`RvtElementRecordGeometry` / `BodySource`, `SavedMeshRefusal`); the Viewer's import dropped that set by a plain JS filter
(`viewer/import_worker.js` `_psName !== 'RvtSavedParameters'`, line 1093 before #4257), so no app ever read it and 105 / 37 / 1 / 215 box
stand-ins were drawn as the elements. The Code Dictionary, asked the same day, could not show it: `q @tables-of viewer/import_worker.js` =
**0 rows** (the worker builds rows, `import_db_builder.js:232` writes them), and "who reads `BodySource`" is a VALUE inside `element_psets`,
not a table or a column, so no saved question reaches it.
### L1 — `CF_DataName` + `q @pset-flow <name>`   (READY)
- **Rows:** one per place a property-set or property NAME appears as a string literal in a data role: SQL (`pset = 'X'`, `name IN ('A','B')`),
  a JS comparison or list used as a filter (`=== 'X'`, `!== 'X'`, `indexOf(...)` over a literal list), a writer's literal (`IFCPROPERTYSET(... 'X'`,
  `[guid, 'X', name, value]`). Columns: `Name, Kind (pset|prop), File, Line, Function, Role (WRITE | READ | KEEP | DROP | TEST), Certainty`
  (`EXACT` = the literal is in the statement; `PARTIAL` = in a filter whose sense the parse could not tie; never guessed).
- **Question:** `q @pset-flow RvtElementRecordGeometry` lists it source → import (KEEP / DROP with the line) → table → readers, and prints
  `UNREAD` when a set is written or kept but no file reads it.
- **Witness W-CF-PSET-FLOW (names the issue it proves):** on bim-ootb at the commit BEFORE #4257 it must print `DROP viewer/import_worker.js:1093`
  and `UNREAD` for `RvtElementRecordGeometry` (RED: the defect is visible); at #4257 it prints `KEEP` and readers `viewer/streaming.js`,
  `modeller/arc_editable.js`; `RvtSavedParameters` reads the same on both (control). VACUOUS when no name is found → INCONCLUSIVE.
- **Cost:** dictionary build time and file size stated in the § line (budget: < +10 % of today's `dict`).

### STATUS — L (the builder appends here)
- **L1 ✅ `CF_DataName` + `q @pset-flow`** (bim-ootb #4259, PR #4260, merged: main `008c4c315`, witness re-run there with the same verdict). Witness (two `git archive` trees, the real `code-facts q` verb): BEFORE #4257 (`d6313e40e`) `DROP viewer/import_worker.js:1093` + `UNREAD`; AT #4257 (`a11cc6c46`) `KEEP viewer/import_worker.js:1093`, readers `viewer/streaming.js:507` and `modeller/arc_editable.js:271`; control `RvtSavedParameters` the same on both. `§CF_PSET_FLOW checks=24 passed=24 red=2 planted=14 verdict=PASS`. Cost: `§CF_DATANAME_COST rows=31 names=20 gates=4 generator_ms=18040 in_data_names_ms=266 (1.47 % of the build) table_bytes=12288 of 39362560 (0.03 %) budget=10 %`; the full `dict` took 33.1 s against 34.6 s before and the file is 59,809,792 B against 59,797,504 B. Developer Guide §4.4, *Ask by name*, carries the real case.
  **Decided (the spec left these open):** (1) a JS filter row is always `PARTIAL`; only SQL and `IFCPROPERTYSET` literals are `EXACT`. (2) A DROP for a name no file mentions is derived at ask time from a *closed* filter (a `KEEP` row with `Gate = 1`: `skip = … && name !== 'A' && name !== 'B'`, or a keep-list such as `_psOnly`) at the line of that statement; a name the code never spells gets `DROP` from every closed pset filter, and `NOT FOUND` only when the tree holds no such filter. (3) A list of names that is the branch of a `?:` whose test names a set is the property list OF that set (`Of`), so `q @pset-flow BodySource` says KEEP and READ with the set it belongs to. (4) The sense of a comparison is read from the name of the variable it is assigned to (`skip`, `drop` … / `only`, `keep` …), from an `if` whose body is `continue` / `return` / `break`, and never from the test of a `?:` (that is `TEST`). A bare `ps` is not a pset-like name.
  **Limit, stated:** a helper call such as `pset(db, guid, 'RvtElementRecordGeometry', 'BodySource')` (`modeller/rvt_delta.js:46`, before and after) is not one of the spec's forms, so `UNREAD` means "no SQL or filter reads it", and the output says so. Names built at run time are not followed. **Found, not mine:** `gen_code_dict.js` writeDb fails (`no such column: TableName`) on a tree whose apps hold no SQL statement at all (an empty `CF_TableAccess` has no column list in `EMPTY_COLS`); the witness's planted tree holds one statement for that reason.

## G2a — THE DICTIONARY SAVE: one generic save function, pilot on one table   (owner's go 2026-12-22; bim-ootb #4261)

**Owner, 2026-12-22:** asked *"May I spec and build the G2 pilot: one generic save function in the Viewer, driven by the declaration row,
proven on one single-writer table with identical saved rows?"* he answered ***"Yes"***. That answers ⛔ G2 for the PILOT only; widening
it to more tables is his next decision, taken on this section's RESULT.

**Now / Ours.** Now: a save is a hand-written SQL string in a JS file; the dictionary reads it afterwards. Ours: the call names the table
and gives a row; ONE builder makes the SQL; the dictionary reads the call through the SAME builder. Measured on bim-ootb main `008c4c315`
(a private dictionary of the three apps, tests left out): hand-written save statements viewer **225** over 47 tables in 36 files ·
modeller **100** over 48 tables in 21 files · erp **678** over 71 tables in 59 files; reads 4,195 (free-form, NOT in scope). The ERP
already has one generic save path (`erp/ws_kernel.js` `applier`, :146-152); the Viewer and the Modeller have none. 27 of the Viewer's 47
written tables have exactly one writer file.

### Decided (session, under the owner's standing line; do not re-open)
1. **ONE engine file, `common/dict_save.js`**: pure, dual-mode (browser global `DictSave`, node `module.exports`), no DOM, no state, no
   fetch. Verbs: `insert(db, table, row)` · `replace(db, table, row)` (INSERT OR REPLACE) · `remove(db, table, where)` (equality on every
   key of `where`; at least one key, else a named error) · `clear(db, table)` (every row: its own verb, so an empty `where` can never
   empty a table). `sqlOf(verb, table, cols)` returns the SQL text: the ONE builder. `VERBS` is the exported list. No UPDATE verb until
   a table needs one (nothing is added untested).
2. **Names.** A table or column name must match `^[A-Za-z_][A-Za-z0-9_]*$`, else a named error BEFORE any SQL runs; names are written
   unquoted (a double-quoted unknown name can silently become a string in SQLite; unquoted, SQLite itself says "no such column").
   Values are always bound (`?`). Column order = the row's own key order.
3. **How the dictionary reads it.** `scripts/gen_code_dict.js` `scanFile`: a call `DictSave.<verb>(…, '<literal table>', {literal keys})`
   becomes a statement unit whose text is `sqlOf(…)` (the extractor `require`s the engine: no second builder, no second verb list); from
   there the existing path judges it (tokenizer + SQLite's EXPLAIN on the reference schema) → `EXACT`, or `UNKNOWN no_column` for a
   wrong column name: the typo is caught at dictionary build, before the push. A row that is not an object literal keeps the table and
   the writer (columns at run time); a table that is not a literal is `DYNAMIC`, as any run-time table name.
4. **The declaration.** `<app>/questions.json` is unchanged and keeps its meaning: the line says WHO may save the table; CI's writers
   contract judges it as today, because the dictionary still names the calling file as the writer. **Honest wording:** the row decides
   who; the SQL comes from the engine + the names in the call; SQLite's schema judges the names. Nothing new is fetched at run time (a
   run-time read of `questions.json` would cost a boot fetch or make a synchronous save asynchronous: measured against the boot-weight
   ratchet, not taken).
5. **The pilot table = `saved_sections`**, writer `viewer/grid_overlay.js` (not a fenced film / camera / 4D file): six save statements,
   four shapes (main `008c4c315` lines 797 clear · 801 replace of 7 columns · 848 insert of 6 · 874 remove by id · 1178 and 1195 insert
   of 5). The table's `CREATE` / `ALTER`, every read and `last_insert_rowid()` stay as they are.
6. **Loading.** `common/dict_save.js` is a boot module of the Viewer (its first caller is a boot module): one `viewer/modules.json`
   row; pages and `sw.js` written by `gen_manifest.js`; the file's bytes and the boot-weight line are stated in RESULT.
7. **Relation to the ERP.** `erp/ws_kernel.js` `applier` stays the ERP's save (it carries ids, stamps and the journal). The two are not
   merged in the pilot; whether Viewer saves should become journal ops is a later question, noted here so that nobody builds a third.

### Witness W-DICT-SAVE (`common/tests/witness_dict_save.js`; node + sql.js; no browser)
`§DICT_SAVE_W verbs= shapes= same_rows= sites= site_binding_same= hand_writes_left= dict_exact= writer_kept= contract= planted= red= verdict=`
- **A, the engine against the old SQL (the independent side = the six old statements copied as text into the witness):** per shape, two
  fresh databases with the table's real schema (its `CREATE` + `ALTER` read from the BEFORE file), the old statement on one and the
  `DictSave` call on the other with the same values, in a sequence that exercises replace-over-existing and remove; the full dumps are
  equal (`same_rows=6/6`).
- **B, the real file before and after (parse, no run: the file needs a page):** BEFORE = `git show origin/main:viewer/grid_overlay.js`,
  AFTER = the tree. For each of the six sites, in order: the column → value-expression pairing of the old statement (column list × the
  argument array, by position) equals the pairing of the new call (key → value expression), compared as source text
  (`site_binding_same=6/6`); AFTER holds no SQL literal that writes the table (`hand_writes_left=0`).
- **C, the dictionary:** built from the tree → six rows `viewer/grid_overlay.js` × `saved_sections`, mode W, `EXACT`; the table's writer
  list is unchanged; `witness_table_contract.js --app viewer` PASS.
- **Planted:** a scratch file with a `DictSave.insert` of a column the table does not have → the dictionary says `UNKNOWN no_column`;
  a scratch file writing the table through `DictSave` without a declaration line → the contract says `undeclared=1`.
- **Red:** an engine that drops the last column fails A · a swapped pair of values at one site fails B · the extractor without the
  call rule fails C (the writer is lost). **INCONCLUSIVE** when no shape or no site was judged.
- Then the lane's gate before the ONE push: `gen_manifest.js --check`, the four `witness_codefacts_*`, `gen_app_surface.js`,
  `code-facts check --ci`, the three dictionary witnesses, `witness_table_contract.js` ×3, `code-facts ratchet`.

**Deletion budget.** The PR states lines + / − ; the six hand statements go.
**Guide:** JASAD Developer Guide §6 "Saving through the dictionary" (Now / Ours, the four verbs, what the dictionary shows) and JASAD Technical Guide §8 (the engine).

### STATUS — G2a (the builder appends here)
- **G2a ✅ MERGED AND LIVE (2026-12-22; bim-ootb PR #4262 → main `355986291`).** The whole branch run read: `fast-checks` 32 steps, `live-json-editor`,
  `e2e-tests`: 0 failed, 0 skipped; in its log `§RATCHET_GATE … worse=0 … verdict=PASS`, `§TABLE_CONTRACT_CI apps=3 verdict=PASS`,
  `§BOOT_WEIGHT_VERDICT PASS within 1% of baseline 4293506` (eager 4,302,155: + 8,649 bytes). Re-run on main: the same `§DICT_SAVE_W … verdict=PASS`
  line as below. Fetched back from the live site after the deploy: `viewer/grid_overlay.js` holds 6 `DictSave` calls (1 clear, 1 replace, 3 insert,
  1 remove) and 0 hand-written saves of the table; `viewer.html` tags `../common/dict_save.js?v=f43b80dc`; `sw.js` (`CACHE_VERSION v98a2acbb`) lists
  it; `§DICT_SAVE_LIVE sqlOf_same=4/4 verbs=insert,replace,remove,clear bytes_live=1569` (the served, minified engine gives the source's SQL text).
- **G2a BUILT, PR OPEN (2026-12-22; bim-ootb #4261, PR #4262, branch `feat/jasad-g2-dict-save` `c85ad2c4b`, over main `008c4c315`).**
  `§DICT_SAVE_W verbs=4 shapes=5 sites=6 steps=10 same_rows=6/6 site_binding_same=6/6 text_same=6/6 frozen_same_as_before=6/6 hand_writes_left=0 dict_exact=6/6 writer_kept=Y contract=PASS(undeclared=0) page_loads_engine=Y engine_bytes=3721 planted=4/4 red=4/4 verdict=PASS`
  Local gate: `code-facts check --ci` `§CI_LOCAL steps=28 ran=24 passed=23 failed=1` on the first run, the one fail = the ratchet below; after the accept
  `§RATCHET_GATE ratchets=8 measured=8 … same=7 better=1 worse=0 … verdict=PASS`. `§TABLE_CONTRACT_ALL apps=3/3 … verdict=PASS`; the three dictionary
  witnesses PASS; `§MANIFEST_CHECK … identical=72/72 … verdict=PASS`; the four `witness_codefacts_*` PASS; eslint clean. The dictionary's totals are
  unchanged (4,662 statements, exact 3,756): six hand statements out, six engine statements in.
  **Lines:** +276 / −30 in all; `viewer/grid_overlay.js` +14 / −21.
  **Against the spec.** (1) Witness B's BEFORE side is the six old statements and their argument expressions kept AS TEXT in the witness, checked
  against `git show 008c4c315:viewer/grid_overlay.js` when that commit is in the clone (`frozen_same_as_before=6/6`): a `git show origin/main:` side
  would judge nothing the day after the merge. (2) A third measure, `text_same=6/6`: the engine's SQL text equals the old text but for one space
  after `VALUES`. (3) Four planted cases, not two (a row and a table known only at run time are kept, not guessed: `UNKNOWN syntax` with the table
  named, and `DYNAMIC`). (4) The red for C is "the six save rows read 0", not "the contract says stale" (next line).
  **Found.** The writers contract counts a table's `CREATE` as a write (`writersOf`: mode W or DDL), so by itself it does NOT notice a file's saves
  going missing while its `CREATE` stays; the witness's `dict_exact` does. `common/` is outside the dictionary's three apps (an existing limit): the
  engine's own three text builders are not rows, the calls are.
  **Ratchet.** `code_dict_handles` 240 → 244, accepted through `code-facts ratchet --accept` with its reason in `ratchets.json`: the four verbs are
  four handle names by design; a table moved later adds no further name.
  **Not a CI step.** The witness runs in 19 s (over the fast tier's 10 s); it carries a `PROVES:` line for the three files, so the bump touch gate
  runs it when one of them changes. CI's own steps 20 (writers contract) and 21 (ratchet gate) guard the tree.
  **Found, not mine.** `types/globals.gen.d.ts` is stale on main (`--check stale=1`; a regeneration adds 40 globals) · `tests/test_grid_modules.js`
  reads paths that no longer exist (every T1 fails on main) · `code-facts ratchet` on main: `sustain_longest_own_file_lines` 4921 → 4938 WORSE (not
  in the gate's eight) · the SHARED dictionary `~/.cache/bim_code_facts/code_facts.db` was last built from a worktree of another lane and holds
  the Viewer only (the B1 trap again: a `dict` run there without `CODE_FACTS_DICT`).
  **Next (owner):** ⛔ G2, widen or not. Candidates measured: 27 Viewer tables with one writer file; the UPDATE verb is the first thing a wider
  move needs (57 Viewer UPDATE statements; the pilot table has none).

---

## G2b — WIDEN THE DICTIONARY SAVE: every row save of the Viewer, then the Modeller   (owner 2026-12-22; READY, one Opus builder, batch by batch)

**Owner, 2026-12-22**, asked whether to widen the save engine beyond the pilot table: ***"As SDK it's ok to be truly comprehensive right?"***
Read by the session as his go to widen (said back to him in one line; he did not stop it). This closes ⛔ G2.

**What "comprehensive" can honestly mean, measured 2026-12-22 on bim-ootb main `355986291`** (the dictionary's W rows, tests left out; the
classifier is a text shape test over `CF_TableAccess.SqlText`, re-measure with the builder's own parse before quoting):

| Shape of the hand-written save | Viewer, open files | Viewer, fenced files | Modeller | What it needs |
|---|---|---|---|---|
| insert / replace / remove / clear, columns named | 25 | 22 | 16 | nothing: the four verbs |
| insert with NO column list (`INSERT INTO t VALUES (?,…)`) | 30 | 12 | 44 | the call must name the columns: taken from the table's own `CREATE`, proved by the same-rows check |
| update, `SET a=?, b=? WHERE k=?` | 32 | 10 | 4 | a fifth verb, `update(db, table, set, where)` |
| insert-or-ignore | 4 | 1 | 6 | a sixth verb, `insertIgnore` |
| a save that COMPUTES in SQL (an expression, a sub-select, an upsert, a where that is not `=`) | 52 | 23 | 25 | **stays hand-written.** It is not a row save; the engine does not grow into a second SQL |
| the table's name is known only at run time | 8 | 0 | 5 | stays; the dictionary already lists it as `DYNAMIC` |
| already through the engine | 6 | 0 | 0 | done (G2a) |
| **all** | **157** | **68** | **100** | |
So the reachable part is 91 of the Viewer's 151 remaining open statements and 70 of the Modeller's 100; the rest stay, COUNTED and LISTED, never
quietly dropped. **Fenced = not touched** without the owner lifting the fence: the film / camera families (`fx_*`, `effects*`, `cinema_path_editor*`,
`maxq_*`, `cinema_maxq*`) and the 4D files (`schedule_gate`, `schedule_author`, `support_sweep`, `cpm_schedule`, `rates`, `tm_*`). About half the
statements go through `db.prepare(…)` and a loop (the import writes thousands of rows): the engine needs a prepared form, or the import gets slower.

### Decided (session; do not re-open)
1. **The engine grows by exactly what the table above names:** `update(db, table, set, where)` (both objects must have a key; `where` is equality
   joined by AND, as `remove`) · `insertIgnore(db, table, row)` · `prepare(db, verb, table, cols)` → the database's own prepared statement for
   `sqlOf(verb, table, cols)` (the caller binds and frees it as it does today; a loop of thousands of rows keeps ONE statement). `sqlOf` stays the
   one builder; `VERBS` lists every verb; the dictionary's call rule reads `DictSave.prepare(db, '<verb>', '<table>', ['a','b'])` the same way.
2. **A site moves only when its proof passes; a site that cannot be said identically stays as it is**, with a row in the list of unmoved sites
   (file, line, reason). No verb is invented to move one awkward site.
3. **The proof is one table-driven witness, X of N.** `common/tests/dict_save_sites.json` holds, per moved site, the OLD statement text and its
   argument expressions, written ONCE by a script from the tree BEFORE the move (`scripts/dict_save_freeze.js`, a parse; never hand-typed) and
   committed with the batch. W-DICT-SAVE reads it: per site `same_rows` (old statement against the engine on a real SQLite database with the
   table's schema), `binding_same` (old column → value pairing against the call's), `dict_exact`; N = the sites in the file, and a second N =
   every engine call the dictionary finds (a call with no frozen row = FAIL: nothing moves unproved). The G2a six become the file's first rows.
4. **A ratchet says how far it has gone:** `hand_written_row_saves` (viewer, modeller: the W rows of the four movable shapes whose handle is not
   `DictSave.*`), direction down, in `ratchets.json`; it falls with each batch and can never rise unseen.
5. **Batches, each ONE bim-ootb PR, read whole before merge, the live site fetched back after:**
   B1 the engine's two verbs + `prepare` + the freeze script + the table-driven witness, and the Viewer's open single-writer tables ·
   B2 the Viewer's open tables with several writers · B3 the Modeller · B4 (owner) the fenced files, only if he lifts the fence.
   The import path (`viewer/import_db_builder.js`, `import_worker.js`) is timed before and after on one real import (`§IMPORT` time in the log,
   stated in STATUS); slower by more than 3 % = that file is not moved.
6. **Loading.** The Modeller loads `common/dict_save.js` as the Viewer does (one `modeller/modules.json` row) in B3, not before.

### B2b — BUILD SPEC (2026-12-22, twenty-second session; small, built by the lead; ONE bim-ootb PR)

**Measured first (bim-ootb main `b6a17c340`).** W-DICT-SAVE takes 27 s (the fast tier's limit is 10 s). 12 Viewer files call the engine; **0**
declare it in `viewer/modules.json`, because the dependency tool (`scripts/gen_deps_candidates.js`) reads a publish as `window.N =`, a top-level
declaration, or an IIFE PARAMETER bound to the global object, and `common/dict_save.js` publishes through a LOCAL alias (`var ROOT = window or
self`; `ROOT.DictSave = API`). So the order check was blind to the engine: three files read it WHEN THEY LOAD (`viewer/blue_fold.js:20`,
`viewer/vertex_weld.js:7`, `viewer/find_erp_push.js:51`), nine at call time.

1. **The engine's publish is one the order check reads.** `common/dict_save.js` takes the global object as its IIFE parameter (the shape the tool
   already reads); same object, same behaviour. Then `viewer/modules.json`: `deps` for the three load-time readers, `uses` for the nine, the
   review line. Witness: `§DEPS_CAND … to=common/dict_save.js` 12 rows · `§MANIFEST_SOURCE app=viewer … order_errors=0 unreviewed=0
   review_sha=same` · W-DICT-SAVE unchanged. Red (run by hand, both sides recorded): the engine's tag moved after `blue_fold.js`: the old tree
   says `order_errors=0` (blind), the new one names the page and the file.
   **Not in this slice (measured, its own item below, "B5"):** the general rule (a local variable set once to the global object) finds 17 more
   publishers in the Viewer: +134 candidate edges, 28 of them order-forcing (ERP +4, Modeller 0). Each forcing edge needs a read; too many for B2b.
2. **A save written new has a row too.** `node scripts/dict_save_freeze.js --new <file>:<line>` writes, by parse of the ENGINE CALL on that line,
   one row `{ file, line, commit, fn, table, verb, via, cols, where }` into a third list, `new`, of `common/tests/dict_save_sites.json`
   ("there was no old statement"). It REFUSES:
   - **a move said to be new:** the same function at the base (`git merge-base HEAD origin/main`, else `HEAD`) holds a hand-written row save of
     that table which the tree no longer holds → *freeze the old statement first* (`--rev <base> <file>:<line>`). Decision 3 stands: nothing
     moves unproved.
   - a call that has a frozen row, unless `--changed` is given (the save was changed on purpose after its move: the frozen row is dropped, the
     call is kept as a new save; the diff of the list shows it to the reviewer).
   - a line with no engine call · a call already declared.
   `--drop <file>` removes that file's rows (moved or new) whose call is gone from the tree (a deleted save). `--new` also drops the file's
   `new` rows that no call matches any more (a new save whose columns changed is declared again).
   **Pairing is ONE function** (`pairUp`, moved into the freeze script, read by the witness): `new` rows first, by file · function · table · verb ·
   the call's own column names; then the moved rows, the n-th of the same file · function · table · verb, as before.
3. **W-DICT-SAVE judges a new row by what can be judged without an old statement:** `runs` (the engine against the witness's OWN hand-written
   text for that verb, on a real SQLite database with the table's schema, the same steps as a moved site; a step must change the table, so a
   save that can never succeed, such as a NOT NULL column left out, is not proved) and `dict_exact`. Every engine call has a row (moved or new);
   no row is without its call (`gone=0`). Each FAIL line prints the command that cures it. The verdict line gains
   `new= new_proved=X/N gone= new_fixtures=`; with no new save in the tree the new-row judge is proved on fixtures only, and the line says so.
   Planted: a new save and its row · one that leaves out a NOT NULL column · a new row whose call changed its columns (`gone=1`, one call
   without a row) · `--new` on a move REFUSED · `--new` on a frozen call REFUSED, and retired with `--changed` · `--drop`. Red: an engine that
   drops the last column fails the new row's `runs`.
4. **W-DICT-SAVE in CI, its own step** in `ci.yml` `fast-checks` (as W-TABLE-CONTRACT: the FAIL lines, the verdict line, and the cure in the
   error text). `code-facts check --ci` reads the step from `ci.yml`, so the local pre-push check runs it without another list.
5. **The guide:** JASAD Developer Guide §5 (write a save): one sentence + the command; Technical Guide: the `new` list beside `sites` / `stays`.

**B5 (new, READY, NOT small; a person reads each edge): the order check sees a local alias of the global object.** `gen_deps_candidates.js`:
a local variable with ONE write, its initializer, that is the global object (`window`, `self`, `globalThis`, top-level `this`, or a `?:` / `||` of
them) is an alias, as an IIFE parameter is. Measured with the rule tried and taken out again (main `b6a17c340`): Viewer candidates 910 → 1,044,
order-forcing 99 → 127, published names 960 → 977; ERP order-forcing 239 → 243; Modeller 38 → 38. The 32 forcing edges are reviewed one by one
(file:line each, B1-Q3), the call-time ones are recorded by `--write`. Until then the order check is scope-blind for those 17 publishers.
Also seen, the Modeller's and not this item's: `§MANIFEST_SOURCE app=modeller … unrecorded_uses=3` on main (`modeller/arc_editable.js` →
`viewer/standin_box.js`, `modeller/rvt_params.js` → `common/rvt_affirm.js`, `viewer/proj_order_state.js` → `viewer/rates.js`).

### B3 — THE BUILDER'S BRIEF (written 2026-12-22; NOT dispatched: B3 needs B2b on main, and merges are bunched at a session's close. First item of the next session: hand this text, as it stands, to ONE Opus builder)

You are the builder of ONE batch of an existing, specified lane. Do not redesign it. Work it to the end, or stop with the one question.

#### Read first (in this order; these are the spec, not background)
1. `git -C ~/bim-compiler fetch origin && git -C ~/bim-compiler show origin/master:prompts/JASAD_ROADMAP.md` — the section **"G2b — WIDEN THE DICTIONARY SAVE"** whole: "Decided" 1 to 6, "B2b — BUILD SPEC", and "STATUS — G2b" (B2b, B2, B1). Also "RULES FOR THE BUILDER" at the top of that file. (The checkout `~/bim-compiler` itself is on another branch: always read through `git show origin/master:…`.)
2. In bim-ootb: `devtools/code-facts/README.md` section "The JASAD rule"; the header of `scripts/dict_save_freeze.js`; the header of `common/tests/witness_dict_save.js`; `common/dict_save.js`.

#### Goal (roadmap G2b, Decided 5 "B3" and 6)
- The Modeller loads `common/dict_save.js` as the Viewer does (one `modeller/modules.json` row; the tag before every file that reads `DictSave` when it loads; precached), written with the manifest tools, never by hand in the page.
- Every hand-written ROW save of the Modeller that can be proved moves to the engine; each one that cannot stays, listed with `--stays "<reason>"`.
- The 20 Viewer saves that stayed in B2 only because the Modeller loads their files (`viewer/proj_fold.js` 14, `viewer/proj_order_state.js` 5, `viewer/vo_fold.js` 1) move too; their `stays` rows are removed with `node scripts/dict_save_freeze.js --drop <file>`.
- W-DICT-SAVE covers the Modeller (its "the page loads the engine" check, its PROVES line).
- The ratchet `hand_written_row_saves` falls to the new count and gets `"gate": true` (its `why` of "reported, not gating" goes). The lead tells the live lanes; you do not.

#### Method (fixed by the spec)
- Issue first in red1oon/bim-ootb, PR `Fixes #N`.
- `git -C ~/bim-ootb worktree list` first. Work in `/tmp/wt-ootb-jasad-g2b-b3` (create it from `origin/main` after `git -C ~/bim-ootb fetch origin`; branch `feat/jasad-g2b-b3`). Never edit `~/bim-ootb`. Never `git stash`. Never `--force` a worktree. Link the shared `node_modules` into the worktree (`ln -s ~/bim-ootb/node_modules node_modules`); remove the link before regenerating `internal/APP_SURFACE.md`.
- `origin/main` must already hold B2b (the commit whose title starts "JASAD G2b B2b"). If it does not, stop and say so.
- MEASURE FIRST with a PRIVATE dictionary (`CODE_FACTS_DICT=<a path under your worktree's logs/>`; never the shared `~/.cache/bim_code_facts/code_facts.db`): the Modeller's hand-written row saves by file and table, and which have a schema to prove against (the rule is `schemaOf` in the witness: the table's CREATE in the same file · else the ONE CREATE in the app's files · else `erp/ad_seed.db`; never a building database). Put that table in your report.
- Freeze each site from a commit ON MAIN: `node scripts/dict_save_freeze.js --rev <main sha> <file>:<line> …`, BEFORE editing it. Then move it. A site that cannot be said identically stays as it is (`--stays "<reason>"`). No new verb, no change to `common/dict_save.js`.
- A file the Modeller AND the Viewer both load must find the engine on EVERY page that loads it. Print that table in your report: each file that now calls `DictSave` × each page that loads it → the engine's tag is before it (or the file is lazy and the engine is a boot tag). This is the check that caught a real fault in B2.
- After the moves: `node scripts/bump.js --changed --write`, `node scripts/gen_manifest.js --write modeller` (and `viewer` if its lists move), `node scripts/gen_manifest.js --check` must say `verdict=PASS` with `unreviewed=0` (a new order-forcing edge is put into `deps` and named in `depsReview.by`, as B2b did for the Viewer); `node scripts/gen_app_surface.js` if a line of a file that touches the shared object moved; `<app>/questions.json` if the contract asks.

#### Files you do NOT touch (leave their saves; list them as stays with the reason "its lane has not said yes")
- Fenced: film / camera families (`fx_*`, `effects*`, `cinema_path_editor*`, `maxq_*`, `cinema_maxq*`) and the 4D files (`schedule_gate`, `schedule_author`, `support_sweep`, `cpm_schedule`, `rates`, `tm_*`); `devtools/code-facts/fences.json` is the list.
- A live session works on the Revit lane: `viewer/import*.js`, `viewer/rvt_*.js`, `viewer/standin_box.js`, `viewer/streaming.js`, `modeller/rvt_*.js`, anything under `tools/rvt-*`.
- `viewer/whatif.js`, `viewer/schedule_inject.js`, `viewer/foreign_schedule.js` (4D lane).
- Before moving saves in any other Modeller file: `git -C ~/bim-ootb log origin/main --since=2.days --oneline -- <file>` and `gh pr list --repo red1oon/bim-ootb --state open --json headRefName,files`. If an OPEN pull request touches the file, leave that file out and say so.
- `erp/` is out of scope.

#### What you may NOT run
- No browser, no GPU, no puppeteer / playwright witness (grep a witness for `puppeteer|playwright|chromium` before you run it).
- **No witness that writes to the iDempiere pilot** (anything that talks to `:8088` or the legacy web services; for example `capex/tests/witness_viewer_push_legacy.js`, `viewer/tests/witness_legacy_project_note.js`, the `scripts/bridge` runners). The last builder left test projects on it; do not repeat that.
- No paid model calls. No `git push --force`. No auto-merge.

#### What you may run (one heavy job at a time, each as `nice -n 19 ionice -c3 … < /dev/null > logs/<name>.log 2>&1`, then READ the log)
- `node common/tests/witness_dict_save.js --log logs/dict_save.log`
- `node scripts/gen_manifest.js --check`, `node scripts/tests/witness_table_contract.js --app modeller` (and `viewer`)
- `node devtools/code-facts/code-facts.js broken` (must say `lost_writer=0`)
- `node devtools/code-facts/code-facts.js check --ci` (CI's own fast checks, about 10 minutes; must end `verdict=PASS`) — once, at the end, before the one push
- node-only witnesses of the changed files (`code-facts q @proofs-of <file>`), after the grep above.

#### Done means
- ONE pull request, opened as a **DRAFT** (the repository's bot turns auto-merge on otherwise), pushed ONCE after all of the above pass locally. Do not merge it.
- Your final report (plain text, no praise, no summary of method): the issue and PR numbers; the `§DICT_SAVE_W`, `§MANIFEST_CHECK`, `§BROKEN`, `§CI_LOCAL` lines copied whole; moved X of N by table; every site that stays with its reason; the page × file table; the ratchet's old and new value; anything that failed BEFORE your change too (name it, do not fix it); anything you were unsure of. If something in this brief contradicts the roadmap section, the roadmap wins: say where.
- Append your status to nothing: the lead writes the roadmap's STATUS from your report.

### B3b — BUILD SPEC (2026-12-22, twenty-fourth session; by the lead; ONE bim-ootb PR)

**Measured first (bim-ootb main `4b6862718`; a scratch parse of the two files and a private dictionary, neither kept).** The 27 saves that
stayed "only for the one-by-one form" are 25 in `modeller/dxf2bim/ifc_extract_core.js` and 2 on line 93 of `modeller/tools/extract_ifc2db.js`.
Each is `const st = db.prepare('<text>')`, set once, never used but by `st.run(…)`.

| How the statement is run | Statements | Can be paired by the parse |
|---|---|---|
| once, its values as plain arguments (`st.run(a, b)`) | 23 (21 extractor, 2 tool) | yes |
| from several places, each run as plain arguments (`project_metadata` 6 runs, `spatial_structure` 2, `rel_aggregates` 2) | 3 | yes, run by run |
| once, a spread among the values (`wbStmt.run(w.guid, ...w.b)`, `element_world_bbox`) | 1 | **no**: six of its seven values are not written at the call. It stays, with that reason |
So **26 can move, not 27.** Schema: each of the extractor's 24 tables has its `CREATE` in the same file; the tool's two read the app's ONE
`CREATE` (the extractor's). The extractor holds no engine call today and looks up no global for it; its node callers (the command-line tool,
about twenty witnesses) have no `DictSave` global. The handle it writes to takes values one by one (better-sqlite3 under node; in the page
`sqljsDb()` of the same file wraps sql.js into that shape), so the form of a run is part of what a move must keep.

1. **The freeze script reads every run of a prepared statement** (`scripts/dict_save_freeze.js` `runOf`, the ONE reader, used for the old
   statement and for the engine call alike).
   - A run is in one of two forms: ONE array literal (as today), or **two or more plain arguments, none a spread** (`each`). One argument
     that is not an array literal stays REFUSED (a value, or an array of values: the parse cannot tell, and the tooling never guesses).
   - A statement may be run from several places. Every run has the same form and as many values as the statement has `?`; else REFUSED,
     naming the run's line.
   - The row: `args` = the first run (as today) · `each: true` when the values come one by one · `more: [[…], …]` = the later runs, in
     source order. A row of the old shape is written byte for byte as before (the 91 frozen rows must still read `frozen_same_as_commit=91/91`).
2. **W-DICT-SAVE judges what was added.** `binding_same` also needs the same form and every later run pairing the same names with the same
   values. Fixtures (through the three judges, as the five there): a one-by-one statement run once; one run from two places.
   Planted: a single non-array argument REFUSED · a spread REFUSED · two runs of different forms REFUSED · a run with too few values REFUSED,
   its line named. Red: the SECOND run of the two-run fixture with two values swapped fails its pairing (a judge that reads the first run
   only is scope-blind) · a move that turns `run(a, b)` into `run([a, b])` fails its pairing (on the extractor's handle that binds one value).
   The worker check gains: a file the IFC-open worker imports that calls the engine at CALL time needs the engine among the imports (today
   only a load-time reader is checked); red: the import taken out.
3. **The extractor takes the engine at call time**, by the chain `extractToDb` already uses for `GeorefFrame`: the global object's
   `DictSave`, else under node `require('../../common/dict_save.js')`; a named error when there is none. **No load order changes:** the
   Modeller page tags the engine at boot and the IFC-open worker imports it (both B3, live), before any message can run the extractor. The
   command-line tool requires it for its own two saves. *(Decided: call time, not load time as its siblings: the worker imports the
   extractor BEFORE the engine today; a load-time read would need that order changed and would fail on a cached old worker.)*
4. **The moves.** Freeze the 26 from main with `--rev 4b6862718`, then move each to `DictSave.prepare(db, '<verb>', '<table>', [columns])`,
   the columns of an insert that named none taken from the table's `CREATE` (the witness's `text_same` and `same_rows` prove the list);
   every `st.run(…)` stays as written. `--drop` the two files' `stays` rows that moved; `element_world_bbox` is listed again with its true
   reason. Not touched: `ifc_grid_axis` (2, no schema), `rel_fills_host` (a fixed value in the SQL: not a row save).
   Ratchet `hand_written_row_saves` 121 → 95.
5. **The end of the chain, W-EXTRACT-SAME** (bim-compiler `scripts/code_arch/extract_same_probe.js <root before> <root after> <file.ifc> …`;
   node only): each IFC is extracted by each tree's own command-line tool into a fresh database; every table's rows are compared through
   `quote()`, and each table's `CREATE` text; the one clock value (`project_metadata.import_date`) is compared by presence. One more pair of
   runs with `--federate` reaches the tool's own two saves. **Which moved saves were exercised** is counted from the rows the files
   actually produced (a table left empty by every file proves nothing for its save: named, and it rests on W-DICT-SAVE alone). Time: the
   two trees run in turn, N times, the best of each (Decided 5: slower by more than 3 % = the file is not moved).
   `§EXTRACT_SAME files= tables= rows= same_tables=X/N schema_same=X/N saves_exercised=X/26 unexercised=[…] ms_before= ms_after= delta_pct=
   red= verdict=`. Red: the after-tree copied to a scratch folder with two column names of one moved call swapped → that table differs.
   INCONCLUSIVE when no file was read or no moved save was exercised.
6. **Before the one push:** `gen_manifest.js --check` (`unreviewed=0`; the engine goes into `modeller/modules.json` `uses` of the extractor
   if the order tool asks), `code-facts broken` (`lost_writer=0`), the Modeller's writers contract, `code-facts check --ci`, and the node
   witnesses that name the extractor, before and after (a failure there before too is named, not fixed). No browser witness is run by a
   builder; the lead may run the page probe once at the close.

### STATUS — G2b (the builder appends here)
- **B3b ✅ MERGED AND LIVE (2026-12-22, twenty-fourth session, by the lead; bim-ootb #4293, PR #4296 → main `79351262c`; ONE PR with O7,
  +327 / −200 in 15 files for both; spec above).** *The tool.* `scripts/dict_save_freeze.js` `runOf` reads every run of a prepared statement: one array literal, or
  two or more plain values one by one (`each: true`); a statement run from several places keeps its later runs (`more`). `--stays` said
  again for a statement replaces its row (a reason changed). With the tool alone, on the unmoved tree: `§DICT_SAVE_W sites=91 …
  moved_proved=91/91 … frozen_same_as_commit=91/91 … verdict=PASS` (no old row reads differently).
  *The moves.* **26 of the 27** (24 in `modeller/dxf2bim/ifc_extract_core.js`, 2 in `modeller/tools/extract_ifc2db.js`), frozen from main
  with `--rev 4b6862718`, written by a scratch script from the rows (columns of an insert that named none: the table's `CREATE`). The
  extractor takes the engine at call time (`globalThis.DictSave`, else `require` under node; a named error when there is none): no load
  order changed. `§DICT_SAVE_W sites=117 files=26 tables=49 moved_proved=117/117 same_rows=117/117 binding_same=117/117 text_same=117/117
  dict_exact=117/117 … calls_with_row=117/117 calls_in_dictionary=117/117 frozen_same_as_commit=117/117 hand_writes_left=0 stays=15
  stays_in_tree=15 contract=PASS(undeclared=0 lost=0) page_loads_engine=Y(viewer,modeller,ifc_open_worker) fixtures=7/7 verbs_proved=6/6
  engine_bytes=5249 planted=19/19 red=12/12 verdict=PASS`. New red controls: two values swapped at the SECOND run of a two-run statement ·
  `run(a, b)` turned into `run([a, b])` · a worker that imports a caller of the engine and never the engine.
  **THE END OF THE CHAIN, W-EXTRACT-SAME** (bim-compiler `scripts/code_arch/extract_same_probe.js`; main's own tool against the branch's,
  three tracked IFC files and one federate run): `§EXTRACT_SAME files=3 pairs=4 tables=93 rows=33916 same_tables=93/93 schema_same=93/93
  saves_exercised=21/26 unexercised=[core:insertIgnore:schedules, core:insertIgnore:tasks, core:insertIgnore:task_sequences,
  core:insertIgnore:task_elements, core:insertIgnore:element_dxf2bim] ms_before=1607 ms_after=1614 delta_pct=0.47 runs=5 red=1/1
  verdict=PASS`. **Five moved saves no file here exercises** (no tracked IFC states a schedule; none carries the DXF2BIM evidence set):
  they rest on W-DICT-SAVE alone. **The extractor's own witnesses, read honestly:** the 21 node witnesses that name it give the same
  exit code and verdict line before and after, but 14 of the 21 judge nothing on this machine (5 stop at `Cannot find module 'web-ifc'`,
  5 want a browser that is not installed, 4 lack an input): that comparison alone proves little. With the module path
  (`NODE_PATH=<bim-compiler>/node_modules`) and the base tree `e0d1bc237` (the two files are the same there as on main):
  `witness_dxf_fullcircle` (`SUMMARY fail=0`) and `witness_sheet_grade` pass with the same log on both trees; three more stop for a
  missing input on both. `witness_space_record_open` on two files, the worker's own path in node: `judged=7 fail=0` both.
  **THE REAL PAGE, THE REAL WORKER (W-DICT-SAVE-PAGE gained P6; `scripts/code_arch/dict_save_page_probe.js <bim-ootb root>`, headless, software
  GL, one run per tree, before the push):** the Modeller's own IFC-open worker is posted `IFC/Duplex_ARC.ifc` as the page posts a dropped
  file; a counter on the worker's `DictSave.prepare` names the tables; the database it returns is counted in the page by plain SQL. Branch:
  `PASS P6 … {"type":"done","total":289,"kept":218 … "elements_meta":218,"element_transforms":215 … "project_metadata":10 …}
  "prepares_through_engine":25,"tables":24` · `§DICT_SAVE_PAGE page_engine=Y rows_read_back=Y through_engine=Y chain_and_red=Y worker_engine=Y
  worker_opens_ifc=Y worker_prepares=25 worker_tables=24 page_errors=0 judged=6 failed=0 verdict=PASS`. **Red, main `4b6862718` (B3 without
  B3b):** the same answer and the same row counts, `"prepares_through_engine":2,"tables":2` (only `source_shape.js`) → `worker_opens_ifc=N …
  verdict=FAIL`. 289 / 218 is also what the node path of the same open logs (`§IFC-OPEN-X elements=289 kept=218`).
  **Stay, 15:** `element_world_bbox` (a spread among its values: the freeze cannot pair six of seven) · `ifc_grid_axis` 2 (no schema) ·
  `viewer/proj_fold.js:348` and `viewer/find_erp_push.js:496` (columns added at run time) · 3 whose values are in a variable · 7 left to
  their lanes (`streaming` 3, `whatif` 2, `schedule_inject` 1, `foreign_schedule` 1). Ratchet `hand_written_row_saves` 121 → **95**
  (the rest are the fenced files' and the saves that compute in SQL; G2b's open part is now B4, the owner's).
  `§MANIFEST_CHECK … order_check=PASS deps_declared=328 unreviewed=0 … verdict=PASS` (the extractor's `uses` gained the engine) ·
  `§TABLE_CONTRACT app=modeller … declared=67/67 … undeclared=0 … verdict=PASS` · `§BROKEN … lost_writer=0 … verdict=CLEAN`. +111 / −73 in 9 files.
  **Merged and proved at the end of the chain.** Before the one push, on the branch merged with main: `§CI_LOCAL steps=29 ran=25 passed=25
  failed=0 skipped=4 … verdict=PASS`. The PR's CI run read whole (three jobs, 0 steps failed; on the runner `§DICT_SAVE_W sites=117 …
  moved_proved=117/117 … verdict=PASS`, `§RATCHET_GATE ratchets=9 … same=9 better=0 worse=0 … verdict=PASS`, `§CI_TIER_RESULT listed=45
  green=45 red=0 … verdict=PASS`). Re-run on main `79351262c`: W-DICT-SAVE `117/117 … frozen_same_as_commit=117/117 … planted=19/19
  red=12/12 verdict=PASS`. The Pages deploy ran for `79351262`; fetched back: `erp/version.json` `"sha":"79351262","pr":4296`; the live
  `modeller/dxf2bim/ifc_extract_core.js` holds 24 `DictSave.prepare(` calls and the engine's call-time lookup, its four hand-written
  prepares left are the ones listed to stay (`ifc_grid_axis`, `element_world_bbox`, `rel_fills_host`, the run-time table of `mergeElements`);
  the live `modeller/viewer_db_export.js` names it as `ifc_extract_core.js?v=d4bc87ba` = the file's own hash.
  **The docs, published and fetched back (2026-12-22 12:07 UTC, master `7483f3bdd`, gh-pages `521156c00`):** `§GUARD result=PASS`
  live=1329 new=1329, canaries 200; `/JASADTechnicalGuide/` holds "The runs of a prepared statement" and "117 saves of 26 files"
  (recorded 2026-12-23 from the twenty-fourth session's close note: it came after that session's last PR).
  **THE DEPLOYED PAGE** (the probe now takes a site: `dict_save_page_probe.js https://red1oon.github.io/bim-ootb`; a visitor's load, nothing
  written): `§DICT_SAVE_PAGE_START … head=79351262 pr=4296 page_ready=Y` · `PASS P6 … "total":289,"kept":218 …
  "prepares_through_engine":25,"tables":24` · `§DICT_SAVE_PAGE page_engine=Y rows_read_back=Y through_engine=Y chain_and_red=Y worker_engine=Y
  worker_opens_ifc=Y worker_prepares=25 worker_tables=24 page_errors=0 judged=6 failed=0 verdict=PASS`.
- **B3 ✅ MERGED AND LIVE (2026-12-22, twenty-third session; bim-ootb #4285, PR #4289 → main `727b424be`; branch `feat/jasad-g2b-b3` `97124c733` over main `e0d1bc237`; one
  Opus builder, stopped once by the lead for a machine-side reason and resumed in the same worktree; +230 / −148 in 28 files). CHECKED BY THE
  LEAD:** W-DICT-SAVE re-run on the branch, `§DICT_SAVE_W sites=91 files=24 tables=32 moved_proved=91/91 same_rows=91/91 binding_same=91/91
  text_same=91/91 dict_exact=91/91 … calls_with_row=91/91 calls_in_dictionary=91/91 frozen_same_as_commit=91/91 hand_writes_left=0 stays=41
  stays_in_tree=41 contract=PASS(undeclared=0 lost=0) page_loads_engine=Y(viewer,modeller,ifc_open_worker) fixtures=5/5 verbs_proved=6/6
  engine_bytes=5249 planted=17/17 red=9/9 verdict=PASS` · the builder's `§MANIFEST_CHECK … order_check=PASS deps_declared=328 unreviewed=0 …
  verdict=PASS` · `§BROKEN … lost_writer=0 … verdict=CLEAN` · `§CI_LOCAL steps=29 ran=25 passed=25 failed=0 skipped=4 … verdict=PASS` ·
  `§RATCHET_GATE ratchets=9 … same=8 better=1 worse=0 … verdict=PASS`.
  **Moved 56 of 90:** the Modeller 37 of 70 (`kernel_ops` 6 of 6, the `drawn_*` tables, `geom_assets`, `source_shape_line`,
  `element_source_shape`, `project_metadata` 3 of 4 …) and 19 of the 20 Viewer saves that had waited for the Modeller (`c_projectphase` 6,
  `c_projectline` 4, `c_order` 3, `c_project` 3, `c_orderline` 2, `c_projecttask` 1 of 2). The Modeller's page AND its IFC-open worker load
  the engine. Ratchet `hand_written_row_saves` 177 → **121**, `gate: true`; the three live sessions (Revit, parity, one more) were told once
  by the lead before the merge.
  **Stay, 34, each a row with its reason:** 27 only because the freeze script pairs ONE array of values and these prepared statements get
  theirs one by one, `run(a, b)` (25 in the shared IFC extractor `modeller/dxf2bim/ifc_extract_core.js`, 2 in `modeller/tools/extract_ifc2db.js`)
  · 2 on `ifc_grid_axis` (its CREATE is text in `common/ifc_grid_read.js`: no schema to prove against) · 3 whose values are in a variable ·
  `viewer/proj_fold.js:348` (columns added at run time) · `modeller/tools/mine_storey_floor.js:27` (a line of a generated SQL patch file, not
  a database call: the ratchet counts it, the freeze script rightly refuses it).
  **The lead's own check:** the three tool changes read line by line (the freeze script's `<file>:<line>#2` for a line with two saves; the
  witness's schema rule skips an ALTER of a column the CREATE already has, the only error it swallows, with a planted case: all the
  `kernel_ops` moves rest on it; the page check now covers both pages and the worker, with a red). The op-log writes of
  `modeller/kernel_ops.js` (insert, the two hash-chain updates, the import insert, the delete) name the same columns as before. Page × file,
  X of N by a script of the lead's: 20 of 21 (file, page) pairs have the engine before the file; the one without is the root `index.html` →
  `viewer/vertex_weld.js`, known since B2 (that page never calls `weldDb`). `erp/write_capture.js` wraps the handle's `run` / `prepare`, which
  the engine calls: W-POST-FOLD on the branch and on main, `§WITNESS_POST_FOLD pass=6 fail=0 inconclusive=0 verdict=PASS` both.
  **⚠ The builder's mistake, repaired:** one `gen_code_dict.js --app modeller` without `CODE_FACTS_DICT` replaced the SHARED dictionary with a
  Modeller-only one read from its worktree (`CF_Meta root=/tmp/wt-ootb-jasad-g2b-b3`, 182 modules). Rebuilt by the lead from the shared
  checkout: `§CODE_DICT app=viewer+modeller+erp files=961 …`, `root=<the shared checkout>`. The trap is already in the resume block; a
  builder's brief now says it in the "may NOT run" list, not only in Method.
  **Not proved beyond W-DICT-SAVE (no browser was run):** the saves of `viewer_db_export.js`, `lod/lod_ui.js` and `storeRealGeometry`; the
  worker by its import order, not by running it. 16 node witnesses fail on main and the same after (listed in the PR).
  **Merged and proved at the end of the chain.** The PR's CI run read whole (three jobs, 0 steps failed; on the runner `§DICT_SAVE_W sites=91
  … verdict=PASS`, `§RATCHET_GATE ratchets=9 … same=8 better=1 worse=0 … verdict=PASS`, `§CI_TIER_RESULT listed=45 green=45 red=0 …
  verdict=PASS`). The Pages deploy ran for `727b424b`; fetched back: the live `modeller/modeller.html` tags `dict_save.js?v=aebb7e3f` before
  `kernel_ops.js`, the live `modeller/kernel_ops.js` holds 5 engine calls and no hand-written `INSERT INTO kernel_ops`, the live worker
  imports `'../common/dict_save.js', 'source_shape.js'`, `erp/version.json` says `"sha":"727b424b","pr":4289`. Re-run on main `4b6862718`:
  the same `§DICT_SAVE_W … 91/91 … verdict=PASS`.
  **THE REAL PAGE (new, W-DICT-SAVE-PAGE; bim-compiler `scripts/code_arch/dict_save_page_probe.js <bim-ootb root>`, headless, software GL,
  one run):** the Modeller page of merged main commits two ops through `KernelOps.commitOp`, they are read back by plain SQL, a counter put
  on `DictSave` itself sees 2 inserts and the seal's 2 updates, the chain verifies, a row changed behind the log is caught, and the
  IFC-open worker, asked inside itself, holds the engine: `§DICT_SAVE_PAGE page_engine=Y rows_read_back=Y through_engine=Y chain_and_red=Y
  worker_engine=Y page_errors=0 judged=5 failed=0 verdict=PASS`. Red, the same probe on the tree before B3 (`e0d1bc237`): `page_engine=N …
  worker_engine=N … verdict=FAIL`. This closes "the worker was checked by its import order" for the worker's LOAD; `viewer_db_export.js`,
  `lod/lod_ui.js` and `storeRealGeometry` are still proved by W-DICT-SAVE alone.
  **NEXT in G2b, B3b (READY, small tool change first):** the freeze script reads a prepared statement whose values are given one by one
  (`stmt.run(a, b)`); then the 27 sites, with the import timed before and after (Decided 5: slower by more than 3 % = not moved).
- **B2b ✅ MERGED AND LIVE (bim-ootb #4280 → main `93551534f`; main's CI and the Pages deploy green on it; fetched back: the live
  `common/dict_save.js` is `(function(ROOT){…` (the deploy minifies it), the live Viewer page loads `dict_save.js?v=aebb7e3f`). The PR's CI run read whole: `fast-checks`, `live-json-editor`, `e2e-tests` green; on the runner
  `§DICT_SAVE_W … new_fixtures=3/3 gone=0 … frozen_same_as_commit=0/0(35 not in this clone) …`, `§RATCHET_GATE ratchets=8 … worse=0 verdict=PASS`,
  `§CI_TIER_RESULT listed=45 green=45 red=0 … verdict=PASS`** (2026-12-22, twenty-second session, by the lead; bim-ootb #4278, PR #4280, branch `feat/jasad-g2b-b2b` `c65cf62ef`; +165 / −38 in 7 files).**
  (1) *The engine is in the order check.* `common/dict_save.js` takes the global object as its IIFE parameter (in a `window`, a `self` and a bare
  context and under `require`: the same API). `§DEPS_CAND … to=common/dict_save.js` 12 rows (3 `load-guarded`, 9 call-time); `viewer/modules.json`
  3 `deps` + 9 `uses`, the review line. `§MANIFEST_CHECK … order_check=PASS deps_declared=318 unreviewed=0 … verdict=PASS` (was 315). Red, by
  hand, the engine's tag moved after `blue_fold.js`: old tree `order_errors=0` (blind); new tree `§MANIFEST_FAIL order: viewer/viewer.html:
  common/dict_save.js loads after viewer/blue_fold.js, which depends on it` · `order_errors=1 … verdict=FAIL`.
  (2) *A save written new has a row.* `scripts/dict_save_freeze.js --new <file>:<line>` [`--changed`] and `--drop <file>`; the pairing is the
  freeze script's `pairUp`, read by the witness. (3) W-DICT-SAVE judges a new row by `runs` + `dict_exact`:
  `§DICT_SAVE_W sites=35 files=12 tables=14 moved_proved=35/35 same_rows=35/35 binding_same=35/35 text_same=35/35 dict_exact=35/35 new=0
  new_proved=0/0(none in the tree: judged on fixtures only) new_fixtures=3/3 gone=0 … calls_with_row=35/35 … stays=28 stays_in_tree=28 … planted=15/15 red=8/8 verdict=PASS` ·
  `§CI_LOCAL steps=29 ran=25 passed=25 failed=0 skipped=4 … verdict=PASS`. `--drop <file>` also removes a `stays` row whose hand-written
  statement is gone (B3 needs it for the 20 that stayed for the Modeller's sake); such a row left in the list now FAILS the witness.
  **Tried on the real tree through the real commands, then put back** (the tree holds no new save, so the fixtures alone would be a vacuous
  proof): a scratch `DictSave.update` in `viewer/helpers.js` → `FAIL an engine call with no row … Written new: node scripts/dict_save_freeze.js
  --new viewer/helpers.js:515` · the command → `new=1 new_proved=1/1 … verdict=PASS` · its columns changed → `gone=1`, one call without a row,
  `--new` again replaces the row · the line deleted → `gone=1`, `--drop` → the list byte-identical to main's · a `stays` save of
  `viewer/proj_fold.js` turned into an engine call and said to be new → `REFUSED … a move, not a new save: at the base, _legacyProjectRules
  held 1 hand-written save(s) of C_ProjectLine; the tree holds 0` · a frozen call said to be new → `REFUSED … add --changed`.
  **That real run found a fault in the witness's own planted case** (it counted calls without the `new` rows, so one real new save made it
  fail): fixed. (4) W-DICT-SAVE is its own step of `fast-checks` (27 s; `code-facts check --ci --list`: 29 steps, the step `WOULD RUN`).
  (5) The guides: JASAD Developer Guide §5 (four rows: your change, the command, what is proved), Technical Guide (the three lists, the pairing,
  the move guard; "What it is not" brought up to date); `§DOC_XREF_W … links_ok=276/276 sections_ok=125/125 verbs_ok=283/283 broken=0 verdict=PASS`.
  **Not built here: B5** (the order check and a local alias of the global object; spec above).
- **B2 ✅ MERGED (2026-12-22; bim-ootb #4274, PR #4276 → main `5efbc5705`; one Opus builder, checked by the lead).** Measured 51, not 50
  (`schedules` has 2). **Moved 23:** `elements_meta` 9 of 10 · `element_transforms` 5 of 6 · `kernel_ops` 2 · `c_project` 2 of 6 · one each of
  `c_projectphase` `c_projectline` `c_order` `c_orderline` `component_geometries`. The first real uses of `update` and `insertIgnore`.
  `§DICT_SAVE_W sites=35 files=12 tables=14 moved_proved=35/35 same_rows=35/35 binding_same=35/35 text_same=35/35 dict_exact=35/35 … stays=28
  stays_in_tree=28 contract=PASS(undeclared=0 lost=0) … planted=9/9 red=7/7 verdict=PASS` · `§BROKEN … lost_writer=0 … verdict=CLEAN` ·
  `§CI_LOCAL steps=28 ran=24 passed=24 failed=0 verdict=PASS`. Ratchet `hand_written_row_saves` 200 → **177** (`gate` still false).
  **Stay, 28:** 20 in `viewer/proj_fold.js`, `proj_order_state.js`, `vo_fold.js`: **the Modeller loads those files too and has no engine before
  B3** (a good catch: moving them would have broken its Project Order) · 1 with no schema (`viewer/find_erp_push.js:496` writes a column added at
  run time) · 7 left out for their lanes (`streaming` 3, `whatif` 2, `schedule_inject` 1, `foreign_schedule` 1). The freeze script gained
  `--stays "<reason>"`: the unmoved saves are rows too.
  **The lead's check, X of N:** each of the 12 files that now calls the engine against every page that loads it: in `viewer/viewer.html` the
  engine's tag (line 1088) comes before `blue_fold.js` (1135) and `vertex_weld.js` (1157), `find_erp_push.js` is lazy; the root `index.html`
  loads `vertex_weld.js` WITHOUT the engine and never calls `weldDb` (its two callers: `viewer/scene.js`, `scripts/weld_db.js`);
  `modeller/modeller.html` loads its OWN `routewalker.js`. **W-DICT-SAVE is NOT in CI:** the builder had listed it in `tests/ci_fast_tier.json`;
  the lead took it out, because it fails on any engine call with no frozen row and a developer writing a brand-new save has no old statement to
  freeze. **B2b (small, before B3):** a "new save" row in the freeze script, then the witness into CI · the three files that take the engine
  from the page declare it in `<app>/modules.json` (`uses`), so the order check sees it.
  **⚠ The builder's mistake, for the owner:** for a "before" reading it ran `capex/tests/witness_viewer_push_legacy.js` and
  `viewer/tests/witness_legacy_project_note.js`, which WRITE to the local iDempiere pilot (`:8088`). Left there: `C_Project` 1000033, 1000034,
  1000035 (the last probably incomplete), with their phases, tasks and lines. Nothing was deleted (those witnesses never clean up; removing rows
  from the oracle is the owner's call). Neither run is evidence. **Every later brief names the pilot beside the browser: no witness that writes to it.**
  **Found, other lanes':** `witness_find_cents` 1095648.02 against 1054482.08 · `witness_zoom_linkback_node` a SyntaxError · `test_doc_canvas`,
  `test_grid_modules`, `test_bom_phases` name files that no longer exist · `test_s268_recompose` needs `better-sqlite3` (all fail the same before and after).
- **B1 ✅ MERGED AND LIVE (2026-12-22, twenty-first session; bim-ootb #4267 → main `fb5a95bf5`).** The lead's list below, done: (1) the ratchet
  `hand_written_row_saves` is `gate: false` until B3; (2) the `cinema_path` / `scene_state` / `light_field_cache` sites read against their own
  `CREATE` (29, 12 and 7 columns, same order; each table is dropped and rebuilt, or created with that one shape); only `viewer/viewer.html` loads
  `scene.js` / `helpers.js`, and `dict_save.js` loads before `main.js` calls `setupScene`; (3) the three changed witnesses only hand `DictSave` to
  the slice they run, no check loosened. Re-run on the branch and on main: `§DICT_SAVE_W sites=12 … moved_proved=12/12 same_rows=12/12
  binding_same=12/12 dict_exact=12/12 … planted=8/8 red=7/7 verdict=PASS` · `§CI_LOCAL steps=28 ran=24 passed=24 failed=0 skipped=4 verdict=PASS` ·
  the dictionary: `handles=245 hand_row_saves=200`. CI run read whole (three jobs green; `§RATCHET_GATE ratchets=8 … worse=0 verdict=PASS`).
  **Live, fetched back:** `viewer/scene.js` 5 `DictSave.prepare` calls (cinema_path 1, scene_state 1, light_field_cache 3), 0 old inserts;
  `viewer/helpers.js` 1 `DictSave.insert` on `issue_snags`; `viewer.html` carries `scene.js?v=eb80a97f helpers.js?v=3487b30b dict_save.js?v=fdb7987f`.
  **Not in CI yet:** W-DICT-SAVE runs by hand; B2 adds it to the fast tier.
- **B2, MEASURED FOR ITS BRIEF (2026-12-22, a private dictionary of `fb5a95bf5`; not dispatched):** 200 hand-written row saves are left: Viewer
  open 57 (7 on single-writer tables, the B1 leftovers; **50 on 12 several-writer tables**), Viewer fenced 48, Viewer held 25, Modeller 70. The 50:
  `elements_meta` 10 · `c_projectphase` 9 · `c_project` 6 · `element_transforms` 6 · `c_projectline` 5 · `c_order` 4 · `c_orderline` 3 ·
  `kernel_ops` 2 · `c_projecttask` 2 · `schedules` 1 · `element_instances` 1 · `component_geometries` 1, in `routewalker` · `wizard_classify` ·
  `wizard_storeys` · `blue_fold` · `proj_fold` · `proj_order_state` · `find_erp_push` · `grid_drag` · `grid_overlay` · `grid_recompose` · `vo_fold` ·
  `doc_canvas` · `vertex_weld` (+ the three below). No open PR, remote branch or dirty worktree touches these files today.
  **Decided for B2:** the schema to prove against, in order: the table's `CREATE` in the same file · else the ONE `CREATE` of it in the app's files
  (two that differ = no schema, the site stays) · else, for a table the Viewer never creates (the ERP tables it folds into), its definition in the
  tracked `erp/ad_seed.db`. A building database is never the schema (CI has none). **Left out, one line to the owning lane first:**
  `viewer/streaming.js` (3 sites; the Revit lane has three live branches on it) · `viewer/whatif.js`, `viewer/schedule_inject.js` and
  `viewer/foreign_schedule.js` (4D lane). Freeze the sites from a commit ON MAIN. The brief names the witnesses the builder may run.
- **B1 BUILT, DRAFT PR OPEN, NOT YET CHECKED BY THE LEAD (2026-12-22; bim-ootb #4265, PR #4267, branch `feat/jasad-g2b-b1` `b88240eca`, over main
  `355986291`; worktree `/tmp/wt-ootb-jasad-g2b`, logs under its `logs/`). THE BUILDER'S REPORT, not re-run by the lead:** the engine has `update`,
  `insertIgnore` and `prepare` (5,134 bytes, was 3,721); `scripts/dict_save_freeze.js` keeps each old statement by parse; W-DICT-SAVE is
  table-driven: `§DICT_SAVE_W sites=12 files=3 tables=5 moved_proved=12/12 same_rows=12/12 binding_same=12/12 text_same=12/12 dict_exact=12/12 steps=54
  calls_with_row=12/12 calls_in_dictionary=12/12 frozen_same_as_commit=12/12 hand_writes_left=0 contract=PASS(undeclared=0 lost=0) page_loads_engine=Y
  fixtures=5/5 verbs_proved=6/6 engine_bytes=5134 planted=8/8 red=7/7 verdict=PASS`; `§CI_LOCAL steps=28 ran=24 passed=24 failed=0 skipped=4 … verdict=PASS`.
  **Moved 6 of 23 candidates** (`issue_snags` in `viewer/helpers.js`; `cinema_path`, `scene_state`, `light_field_cache` ×3 in `viewer/scene.js`);
  17 stay, each listed in the PR with its reason (no `CREATE` in the Viewer to prove against · a fixed value written in the SQL · values in a
  variable · a `LIKE` where · insert from a select · columns at run time · a command-line tool on another SQLite library). No moved site uses
  `update` or `insertIgnore` yet (proved on five fixtures): B2 is their first real use. +413 / −240.
  **FOR THE LEAD BEFORE A MERGE (decided, or to decide):**
  (1) the new ratchet `hand_written_row_saves` (206 → 200) arrives with `gate: true`: CI would fail any NEW hand-written row save in the Viewer or the
  Modeller. **Decided by the lead: set `gate: false` in B1** (reported, not gating) and turn it on in B3, when the Modeller can load the engine;
  tell the live lanes then, once. (2) `viewer/scene.js` saves `cinema_path`: the file is not on the fence list, but it is film-adjacent
  (`prompts/CINEMA_PATH_EDITOR.md`): read those three sites yourself before the merge. (3) Three existing witnesses were changed to hand `DictSave`
  to the slices of `scene.js` they run: read each diff (a witness changed to pass is the thing to distrust). (4) Two provable sites in
  `viewer/foreign_schedule.js` were backed out because the manifest then re-stamps that file's `?v=` code inside the fenced
  `viewer/tm_gantt_edit.js`. **Decided: a generated `?v=` code changing inside a fenced file is not an edit of that file's logic, but it does
  re-publish it; leave those two sites out until the 4D lane says yes** (one line to that lane, not a question for the owner).
  (5) Freeze B2's sites from a commit ON MAIN (a row frozen on a branch commit cannot be re-read after a squash merge). (6) The builder ran two
  browser witnesses by mistake while taking a "before" reading (`witness_phone_axe.js`, `witness/witness_cpe_path_portable.js`), stopped them, and
  uses neither as evidence: a later builder's brief names the witnesses it may run instead of "no browser" alone.
  **Then:** re-run `node common/tests/witness_dict_save.js` and `code-facts check --ci` on the branch, read the PR's whole CI run, merge, re-run on
  main, fetch `viewer/scene.js` and `viewer/helpers.js` back from the live site, write the RESULT here.
  **Found, not this lane's:** `witness_film_path_vis.js` fails on main (fail=8) · `witness_tm_p6_interop_fold.js` stops because `viewer/sw.js` is no
  longer in the tree (L3 moved it to deploy time).
- (earlier the same day: B1 was dispatched to one Opus builder; its brief left out the fenced files, the import path and the Revit files
  `viewer/import*.js`, `viewer/rvt_*.js`, `viewer/standin_box.js` (a live session works there), `modeller/`, `erp/`, and CI wiring.)

---

## O — NAMES: a standard nomenclature, and the comb   (owner 2026-12-22)

**Owner, 2026-12-22, in order:** *"the A.app dictionary area. That can gives a clue to comb for redundancy. Ie standardised nomenclature"* ·
*"Proceed to clean such, there maybe impact, breakages but that's how we gonna aim for to clean thru. In Java Eclipses we can see compile errors
right away. Can we also note from here? Then it's easy for you to measure before doing."* · *"Rope them into the JASAD toolkit document if useful
when devs attempt the same in future?"* · *"Yes that is a good button to push in VSC after a long holiday."* · *"It be good if you learn from any
other developer tools from their scars that make sense."*

**Why here.** ONE OBJECT, TWO SPELLINGS: a field is a name on a plain object, so nothing says who reads it. The field index already holds every
write and read site (`scripts/gen_app_surface.js`, `APPSURF_SITES=1`); the names and the unread ones were never counted.

**Measured 2026-12-22** (bim-ootb main `fb5a95bf5`; parse, not text):

| Clue | Count | Reading |
|---|---|---|
| **set, read by no app code** | **334** over the whole tree, pages and dev scripts included (`code-facts unread`); 94 of them read by a test. (402 in the dictionary's three-app view, which sees fewer readers) | the biggest clue: a value kept for nobody |
| a FUNCTION of the object defined in more than one file of one app | 9 (+1 false match, `onclick`) | `toggleTheme` (grid_overlay / tools) · `flyTo` (city / streaming) · `filterByGuids` · `openShareSheet` · `downloadSitePhoto` · `markDirty` ×3 · `_openRvtFiles` · `_flyToClash` · `_revealClashes`: the last one loaded wins |
| the same name but for the underscore or the case | 4 | `_citySQL / citySQL` · `_speedZones / speedZones` · `_wlog / wlog` · `STREAM_STEP / _streamStep` |
| the same thing under two verbs of one meaning | 2 | `_applyGroundTexture / setGroundTexture` · `applySectionAxis / setSectionAxis` |
| leading underscore | 1,120 of 1,957; 397 of those used in more than one file | it does not mean "private" |
| a yes / no state, by its last word | `…On` 21 · `…Active` 19 · `…Enabled` 6 · `is…` 3 | one idea, four spellings; all four in ONE save (`viewer/scene.js` `_writeSceneStateTable`) |
| "finished", by its last word | `…Loaded` 4 · `…Ready` 3 · `…Done` 2 | one idea, three spellings |
| functions by first word | 923 functions, 241 first words; **690 start with a FEATURE's name** (`flythru` 41 · `civil` 35 · `clash` 25 · `escape` 24 · `city` 23 · `film` 17 · `cpe` 16 · `sun` 15) | Part C's part names are already written, as prefixes: C-1 can be READ from the code |
| verbs of one meaning | make it exist: `build` 16 `prepare` 7 `init` 4 `ensure` 3 … · put on screen: `open` 16 `show` 13 `render` 5 `draw` 5 · change: `toggle` 30 `set` 11 `apply` 11 `update` 9 | no rule today |

**Honest reading.** Exact twins are FEW (2 + 4 + 9). The redundancy is values nobody reads, and one idea under several words.

### Decided (session, under the owner's standing line; data decides: the most used word wins)
1. **The naming standard binds NEW names only; no mass rename.** State ends `…On` · finished ends `…Ready` · verbs `ensure` / `show` / `hide` /
   `load` / `save` / `set` / `toggle` · a new function starts with its feature's name · no new leading underscore.
2. **The comb cuts by rule, never by judgement.** A field is CUT only when no test reads it, every write is a whole statement setting a plain
   value, its name appears nowhere else (as `.name` or quoted, this repo and bim-compiler), and its file is outside the fences. Everything else is
   LISTED with its one reason. The proof of a cut is `code-facts broken` (`lost_writer=0`), then CI.
3. **The fences are a declared file** (`devtools/code-facts/fences.json`: film / camera, 4D), read by the comb and by `drill`.

### What other tools paid for, taken or left (recalled from those tools' own behaviour, not re-read today)
| Their scar | Tool | Ours |
|---|---|---|
| a delete must first search strings and non-code files, and show them | IDE "safe delete" | TAKEN: the `named elsewhere` / `named in another repo` classes |
| safe fixes and unsafe fixes are separate switches | linters with autofix | TAKEN: CUT (safe by rule) against LISTED |
| a dead-code list is useless until false alarms can be silenced WITH a reason, at the site | unused-code finders, `allow(dead_code)` marks | **O5, next:** a `// KEEP: <why>` mark on the line (a console probe, a hook for a film script); `unread` then lists it as kept, with the reason |
| static search cannot see a name built at run time, or a person at the console | every dead-code finder | TAKEN as a stated limit; **O6, an idea:** a "tombstone" on localhost only (the Developer Tools plugin logs `§TOMBSTONE field=` when a listed field is read), run before cutting a function |
| a count that may only fall keeps a cleaned thing clean | baseline / ratchet files | **O1b, next:** ratchets `app_fields_set_never_read` (316, down) and `app_functions_defined_twice` (9, down), reported first |
| errors belong in the editor's own Problems list, at the line | the incremental compiler of a Java IDE | **O4, next:** the button |
| removing a field can leave the local behind it unused | linters' unused-variable rule | **O5b, next:** after a cut, the linter's unused check on the changed files only (tried by hand 2026-12-22: the run gave no usable count, NOT MEASURED) |
| a leading underscore means "meant to be unused" in other tools | linter conventions | LEFT: ours means nothing (397 cross-file); decision 1 stops new ones |

### O1 ✅ — `code-facts broken` · `code-facts unread`   (bim-ootb #4268, PR #4269, merged)
`devtools/code-facts/fields.js`: the field index of the base commit (built once per commit from `git archive`, kept beside the dictionary, keyed
on the commit and the generator's text) against the working tree. Each read of a field that had a writer and has none now is a row
`file:line: error: APP.x is read here; nothing sets it now (it was set at …)`; a read only in a test is a warning. `devtools/code-facts/comb.js`:
`unread --reasons [path]` (each field's class) and `unread --cut --write` (decision 2). About 15 s; the first run on a commit builds the base (+14 s).

### O3 — the comb, first cut ✅ (same PR)
`§COMB set_never_read=334 cut_fields=18 statements=20 files=10 stay=316 (named elsewhere in this repo=127 · read by a test=94 · named in another
repo=37 · a function nobody calls=25 · fenced=20 · the value comes from a call=5 · a write the index does not tie exactly=4 · skipped (--skip)=3 ·
set in a page or a module file=1) written=10 lines_removed=13` · `§BROKEN base=fb5a95bf5 fields=2115->2097 gone=18 lost_writer=0 new_no_writer=0
read_sites=0 (app=0 tests=0) set_never_read=334->316 … verdict=CLEAN` · `§APP_SURFACE … fields=2097 … phantom=136` (unchanged).
The 18: `city.js` 4 · `cpe_resource_panel.js` 5 · `road_standards.js` 2 · one each in `gi_still` `measure` `nlp` `sky_portal` `still_fault` `tools` `walk`.
**Next cuts, in this order:** (a) the 25 functions nobody calls (a person reads each: some are console helpers; O5's mark first) · (b) the 127
"named elsewhere": ~~most are a same-named member of ANOTHER object, so the text rule is too wide; tie them by the parse~~ **WITHDRAWN, measured: section O3b below** · (c) the 94 a test reads:
the test is the reader, decide per test · (d) the 9 functions defined twice, each with its owning lane told first · (e) the 20 fenced: listed only.

### O4 ✅ — the button (the owner's "good button to push in VSC after a long holiday"; see STATUS)
The add-on command **Code Facts: What did my change break?** runs `fields.js broken` against `origin/main` (or HEAD) and puts each row in the
editor's Problems list at its line (collection `code-facts-broken`: error for app code, warning for a test), with the `§BROKEN` line in the status
bar; a second command lists `unread` for the open file. Proof in the lane's three levels: the lib (W-BROKEN, done) → the registered command
through the stub (W-CODEFACTS-ACTIVATE's way) → the real editor. Then `node devtools/vscode/pack.js --install`.

### O2 — the guides ✅ merged and live (BIMCompiler #2104, one Opus agent; published 2026-12-22, `§GUARD result=PASS`, the live pages fetched back)
JASAD Developer Guide §5.5 "What did my change break" and §5.6 "Clean a field nobody reads"; Technical Guide §7.1; and a checker of the guides'
cross-references `scripts/code_arch/doc_xref.js`: before `§DOC_XREF_W files=5 links=256 … sections=103 sections_ok=101 … broken=2 verdict=FAIL`,
after `… links=271 links_ok=271 sections=115 sections_ok=115 verbs=279 verbs_ok=279 broken=0 verdict=PASS` · `§DOC_XREF_RED planted=5 caught=5`.
It also corrected the guides where they still described the save as one table and four verbs.
**Its list, not fixed (for N0, the guide's numbers from the tools):** shared-object fields 1,676 (Developer Guide §0) against 2,097 · `§` tags
about 9,300 against `CF_Tag` 4,733 · witness files 1,350 / 1,403 against `CF_Witness` 1,916 · the tool's help footer and README say "read-only
except bump" while `new --write`, `advise --fix`, `ratchet --accept`, `dict --declare`, `unread --cut --write` write · `docs/JASADCourse.md` is
generated and its printed help is older than the tool.

### O5 + O1b — BUILD SPEC (2026-12-22, twenty-second session; small; ONE bim-ootb PR; nothing a page loads changes)

**O5, the `// KEEP: <why>` mark.** ISSUE: `unread` lists a field that is set on purpose for nobody in the code (a console probe, a hook a film
script reads) beside the real leftovers, every time; a list with standing false alarms stops being read.
- **The mark** is a comment on the SAME line as the write, after the statement: `// KEEP: <why>`, the reason not empty. One marked write keeps
  the field (all its writes). It is read by `devtools/code-facts/comb.js` from the file's text at the line the index gives for the write: no new
  index, no new file.
- `unread --reasons`: the field's class is **`kept`**, its Detail the reason; a kept field is never CUT, whatever else holds. `KEEP:` with no
  reason is not a mark: the field's class is `KEEP with no reason`: it stays in the count, and it is not cut either (decided while building).
- `§COMB … kept=<n>` and `§UNREAD … kept=<n>` (the plain list and its `--json` carry a `Kept` column). The add-on's hint for the open file leaves
  kept fields out.
- No field is marked in this PR (which of the 25 functions nobody calls is a console helper is a person's read: O3 next cut (a)).
- Witness, W-BROKEN's comb cases gain: a planted field with the mark → class `kept` with its reason, not CUT, `--cut --write` leaves its line ·
  the same field without the mark → CUT (red: the mark is what kept it) · `KEEP:` with an empty reason → not kept · a mark on another line's
  comment does not keep this line's field.

**O1b, two ratchets, reported first (`gate: false`).** `app_fields_set_never_read` (down): `§UNREAD set_never_read=` minus `kept=`, so a field
kept WITH its reason leaves the count and a new unexplained one raises it. `app_functions_defined_twice` (down): a function of the shared object
defined in more than one file of one app, counted by the field index's own write sites (a write whose value is a function; two files of one
app), printed as `§UNREAD … defined_twice=<n>`; event-handler names of DOM objects (`onclick` and the like on something that is not the shared
object) are not fields and are not counted. Baselines are measured on the PR's tree and written with `ratchet --write`; the gate is turned on
later, with one notice to the live lanes. Guide: JASAD Developer Guide §5.6 (one sentence on the mark), Technical Guide §7 (the two ratchets).

### O6 — BUILD SPEC (2026-12-22, twenty-third session; small, by the lead; ONE bim-ootb PR, dev-side only)

**Measured first (bim-ootb main `e0d1bc237`, a fresh worktree).** `§CODEFACTS_ACTIVATE … checks_failed=5 verdict=FAIL` and W-CODEFACTS-SHIP
`real_check=N … verdict=FAIL`. Read one by one (suspect the instrument first):
- **One is the tool's fault.** The add-on's **2 · Check** (`lib/ship.js` `check`, step 2) runs `tests/audit_sw_precache.js`, which opens
  `<app>/sw.js`; since J6-L3 (bim-ootb #4243) that file is written at deploy and is not in git, so on a fresh checkout the step ends
  `§SHIP_AUDIT verdict=FAIL exit=1` (`ENOENT … viewer/sw.js`). CI writes the workers first (`node scripts/gen_manifest.js --sw`); the add-on did not.
- **Four are the witness's own.** `(reg.actions).length === 1` and `reg.saves === 5` are fixed counts gone stale (the add-on registers 2 code-action
  providers and more save listeners since letter I); the two "unstamped log" red controls look for `hostedTotal=7`, which also matches a REAL stamped
  value `hostedTotal=725` from the 4D cache, and they assume no stamped log anywhere holds that tag.

1. **Check writes the workers as CI does.** Step 2 of `check`: when an app's worker is generated (`apps()` already says `generated`) and the repo has
   `scripts/gen_manifest.js`, run it with `--sw` first; it must print `§MANIFEST_SW_DONE … verdict=PASS`, else `§SHIP_SW verdict=FAIL` and
   `stopped_at=sw`. On success one line, `§SHIP_SW verdict=PASS written=<n>`, then the audit as before. The written files are git-ignored. No new
   knowledge in the tool: the generator and the audit are the repo's own.
2. **The witness counts from the source, not from a number typed once.** Code-action providers and save listeners: the count the stub saw = the
   count of `registerCodeActionsProvider(` / `onDidSaveTextDocument(` call sites in the add-on's `extension.js`, by a parse (a call site that did not
   run is named). The bump quick fix is found by what it answers, not by position.
3. **The red control owns its value.** The probe writes a value no real log can hold (a number made from the run's own time); the unstamped control
   asserts that THIS value is in no lens and no hover. When another stamped log holds the tag the hover may show that log's value: then the line says
   so (`other_stamped_log=Y`) and the "names a reason" half is INCONCLUSIVE-counted, not failed.
Witness lines wanted: `§CODEFACTS_ACTIVATE … checks_failed=0 verdict=PASS` · `§SHIP_PANEL … real_check=Y … verdict=PASS` · red, by hand, both sides
recorded: the old `ship.js` on the same tree gives `stopped_at=audit`.

### O3b — "named elsewhere", MEASURED: the plan to tie them by the parse is WITHDRAWN (2026-12-22, twenty-third session; build spec, same PR as O6)

**Measured (bim-ootb main `e0d1bc237`; every mention of each of the 127 fields read with the parser, a scratch script, not kept).** The note under
O3 said "most are a same-named member of ANOTHER object, so the text rule is too wide; tie them by the parse". The data says otherwise:
- **54** are named only in a test's baseline (`viewer/tests/baselines/split_surface_*.json`, the recorded surface a split must keep);
- **about 40** only by a test the field index does not tie (a witness reads `A.x` inside a page, `F.x`, `AP.x`);
- **8** only in a comment (5 in app code: `loadCityManual`, `cityClear`, `roomTitleBandSize`, `goBackStep`, `resetToStart`);
- **the rest (about 25)** in app code, and of the ones read here EVERY "member of another object" was a REAL read of the shared object under another
  name: `a.dayCounterLiveStart` (`viewer/cinema_path_editor.js:2935`, a local `a`), `A2.drawnServicesApply` (`viewer/maxq_start.js:2750`),
  `A()._lastPickCenter` (`viewer/precision_cam.js:110`). **Tying by the parse would have cut live film code.** The text rule is the guard that works.
**What this also shows (a limit of the field index, NOT fixed here; its own item, "O7" below):** `unread` and `broken` do not see a read made through
a local name of the shared object that the index cannot tie (`a`, `A2`, a function that returns it). So `app_fields_set_never_read` 316 counts some
fields that ARE read, and `code-facts broken` would not list those readers if the writer went.

**Built instead: the comb says the true reason, by the parse.**
1. A naming that sits wholly inside a COMMENT of a `.js` file (the parser's own comment ranges) is not a reader: such a field goes on to the cut checks.
2. A field whose every other naming is in a test or a test's baseline is class **`named only by a test or a test's baseline`** (it joins cut (c):
   decide per test). `fields.js` `isProd` is the one rule for what a test file is.
3. `named elsewhere in this repo` is left for a naming in APP code or in a page / data file: the ones a person must read.
No cut is written in this PR. W-BROKEN gains three planted fields (a comment only, a baseline only, a local name of the shared object in app code)
and a red: the comment-only field under the old rule is kept.

**O7 (new, READY, NOT small): the field index ties a local name of the shared object.** `scripts/lib/shared_object_binding.js`: a parameter or a
local that only ever receives the shared object (`setup(A)` → `function setup(a)`, `var A2 = A`, a zero-argument function that returns it). Measure
first: how many of the 316 never-read fields gain a reader, and how many `broken` rows appear for a planted lost writer in the film files. The
fenced files are READ by the index, never edited.

### O7 — MEASURED, then BUILD SPEC (2026-12-22, twenty-fourth session; by the lead; the same bim-ootb PR as G2b B3b)

**Measured first (bim-ootb main `4b6862718`; a scratch script: the binding lib opened to any name, over the 1,004 app files, all parsed; not kept).**
A site is a member `X.f` where `X` is a name OTHER than `A` / `APP` / `app` that the parse judges to be the shared object, or a call with no
argument of a same-file function whose every return is the object (`A().f`).

| | |
|---|---|
| reads through such a name, judged EXACT | **455** (Viewer 451, ERP 4); writes 28 |
| by form | a local 410 · a call 43 · a parameter that every call in the file gives the object 2 |
| by name | `a` 288 · `A2` 99 · `A()` 42 · `_A` 11 · `_a` 7 · `_app` 5 · `_a2` 2 · `_A()` 1 |
| by file | `viewer/cinema_path_editor.js` 255 · `viewer/maxq_hud_layers.js` 79 · `viewer/cpe_walk.js` 22 · `viewer/precision_cam.js` 22 · `viewer/cpe_xr.js` 15 … |
| reads of a field the index already knows | 442, of 92 distinct fields |
| of the 316 set-never-read fields, those that gain a reader | **29** (65 reads; 63 of them in the fenced film / 4D files) |
| PROBABLE under another name (tied by a member's NAME only) | 75 reads, **not to be tied**: read one, `A2 = first.A` in `modeller/dxf2beams.js:72` is a point of a beam |

So `unread` calls 29 fields dead that the films read, and `broken` is blind to 455 readers, most of them in the files where a lost writer
costs a bake. Worth building.

1. **`scripts/lib/shared_object_binding.js`: `aliasSites()`** on what `analyse()` returns: every member site, EXACT only, in two forms.
   (L) the object is a name other than `A` / `APP` / `app` whose declaration is judged EXACT by the rule the lib already has (`var a =
   window.APP`, `var A2 = A` inside a module, a holder then the object). (C) the object is a call with no argument of a same-file function
   whose every return is EXACT. `A` / `APP` / `app` stay with rules R1 to R13 (no site is listed twice). **Not built:** the parameter form
   (2 reads; a parameter's callers may be in another file) · any PROBABLE under another name.
2. **`scripts/gen_app_surface.js`, rule R14.** A file that names the object at all is parsed (today: only one that holds `A.` or `app.`);
   its alias sites are placed as EXACT, `as` = the local name as written (`a`, `A2`, `A()`). The `§APP_SURFACE` line gains
   `alias=<sites>`. `APPSURF_NO_ALIAS=1` gives the index as it was (the falsifier). Nothing else of the sites file changes (v2).
3. **W-APP-SURFACE gains C1 to C4.** C1 planted, one file: `var a = window.APP` read and written EXACT · `G().f` through `function G() {
   return window.APP || window.A; }` EXACT · a holder then the object under another name EXACT · `var p = first.A; p.f` NOT a site ·
   a name given the object and something else NOT a site · the same `a.f` inside a comment NOT a site. C1-RED: with `APPSURF_NO_ALIAS=1`
   none of the planted sites is there. C2 real tree: every site of the index without the rule is still in the index with it (nothing lost),
   and `alias>0`. C3 real tree: `viewer/cinema_path_editor.js` gains read sites; a named field of the 29 has a reader now and had none.
   C4 the committed `internal/APP_SURFACE.md` is the one this rule writes.
4. **W-BROKEN.** Its planted "local name of the shared object in app code" field (O3b: class `named elsewhere in this repo`) is now READ: it
   leaves the never-read list. New planted case: the writer of a field read only through `a.` is removed → `broken` lists that reader;
   red: with `APPSURF_NO_ALIAS=1` it lists none.
5. **Numbers that move, each measured and written:** ratchets `app_fields_set_never_read` (316 → expected 287) and `app_surface_phantom`
   (a write through a local name gives a phantom its writer); `internal/APP_SURFACE.md` regenerated. Any witness with a typed count of fields
   or sites is read before it is changed (a count typed once is the thing to distrust).
6. **Not in this slice (O7b):** F12 / hover on `a.x` in the editor (the add-on's own gate reads one line of text, not a parse).

### STATUS — O (the builder appends here)
- **O7 ✅ MERGED (2026-12-22, twenty-fourth session, by the lead; bim-ootb #4294, PR #4296 → main `79351262c`, the same PR as G2b B3b; spec
  above; the PR's CI run read whole, three jobs green; re-run on main: `§APP_SURFACE_W ALL PASS` with the committed index unchanged by
  the run, `§BROKEN_W cases=6 … alias_reader_red=Y … verdict=PASS`). Dev-side only: nothing a page loads changed.**
  `scripts/lib/shared_object_binding.js` `aliasSites()` and rule R14 of `scripts/gen_app_surface.js`: a member reached through another
  local name of the object, EXACT only, is a site (`as` = the name as written). Real tree: `§APP_SURFACE files=4336 fields=2105
  alias_only=1854 phantom=133 untied=0 binding=parse parsed=2402 unparsed=26 alias=648 exact=20670 probable=1509 text=189 …`; against the
  same tree with `APPSURF_NO_ALIAS=1` (`fields=2097 … phantom=136 … parsed=1127 unparsed=5 alias=0`, byte for byte the committed index but
  for its stale file count): **0 sites lost, 675 gained (648 reads, 27 writes), 8 fields that were in no index** (set and read only as
  `A2.` in `viewer/maxq_hud_layers.js`). By place: Viewer 503, ERP 70 (`App = window.APP || {}` in `erp/idempiere.html`), tests and
  probes the rest. **A gap the planted case found while building:** a file that names the object only as `window.APP` was not parsed at
  all (the first pre-test refused a name after a dot): 605 → 648 sites once fixed.
  `§APP_SURFACE_W … ALL PASS` (36 checks; C1 planted, C1-RED `APPSURF_NO_ALIAS=1`, C2 `lost 0 … alias=648 · fields 2097→2105 · phantom
  136→133`, C3 `viewer/cinema_path_editor.js read sites 1→173; 18 field(s) whose only "reads" were their own writes have a reader now`, C4).
  `§BROKEN_W cases=6 same_lines=6/6 verdicts=6/6 unread_planted=Y alias_reader_red=Y … comb_classes=11/11 … verdict=PASS` (new case: the
  writer of a field read only as `q.` after `var q = window.APP` is removed → `broken` lists that reader; red: without the rule the field
  reads as never read and the lost writer reports nothing). **Against the spec:** W-BROKEN's older planted "aliased" field is a
  PARAMETER (`function go(a) { return a.aliased; }`), the form this slice does not tie: it stays `named elsewhere in this repo`, rightly.
  **The numbers that moved:** `§O7_UNREAD without_rule=316 with_rule=288 left_the_list=29 joined_the_list=1` (the 29 are the ones measured
  first; the one that joined, `__cease3DProbe`, is set as `A2.` and read by nobody: it was invisible) · `§COMB set_never_read=288 …
  named elsewhere in this repo=6` (was 17) · ratchets `app_fields_set_never_read` 316 → 288, `app_surface_phantom` 137 → 133.
  The dictionary reads the same index: `§CODE_DICT_STATE_W … same_as_surface=Y … verdict=PASS` · `§CODEFACTS_PANEL … verdict=PASS`.
  The add-on's reader of the index shows a field's local spelling as written (`A2._hudRegAlpha`), not `APP.`.
  **Not built (O7b, READY, small each):** F12 / hover on `a.x` in the editor (its gate reads one line of text) · a parameter that every
  call in the file hands the object (2 reads measured; `function go(a)`): the comb's text rule still guards those.
- **O6 + O3b ✅ MERGED (2026-12-22, twenty-third session, by the lead; bim-ootb #4288, PR #4290 → main `4b6862718`; +216 / −19 in 6 files, all dev-side; specs above; the PR's CI run read whole: three jobs, 0 steps failed; `§CI_LOCAL steps=29 ran=25 passed=25 failed=0 verdict=PASS` before the one push; the four witnesses re-run on main: W-BROKEN, W-CODEFACTS-ACTIVATE, W-CODEFACTS-SHIP PASS as below).**
  *O6.* `lib/ship.js` `check` writes the workers with the repo's own writer before the audit. Before, on a fresh tree: `§SHIP_CHECK verdict=FAIL
  stopped_at=audit` (`ENOENT … viewer/sw.js`), `§CODEFACTS_ACTIVATE … checks_failed=5 verdict=FAIL`, `§SHIP_PANEL … real_check=N … verdict=FAIL`.
  After: `§SHIP_SW verdict=PASS apps=3 written=3 fails=0` · `§SHIP_AUDIT verdict=PASS §SW_AUDIT_SUMMARY 343 found, 0 missing` · `§SHIP_PANEL …
  sw_written=Y sw_red=Y real_run=Y real_check=Y real_live=not_run verdict=PASS` (planted: a stand-in writer that says PASS, FAIL, nothing) ·
  `§CODEFACTS_ACTIVATE definition=2 hover=4 commands=25 fresh=Y checks_failed=0 inconclusive=1 verdict=PASS-WITH-INCONCLUSIVE` (the one
  INCONCLUSIVE: "the hover names a reason when no stamped log holds the tag" cannot be judged while a real stamped log, the 4D cache's, holds
  it). **This was a stranger's first failure:** the JASAD Quick Start's step 6 tells a new developer to press Check and expect `verdict PASS`;
  W-QUICKSTART never ran that step (`steps=15 run=12`).
  *O3b.* The comb's reasons by the parse; W-BROKEN `comb_classes=11/11 … verdict=PASS`, and with the old `comb.js` `comb_classes=9/11
  verdict=FAIL`. The real tree (main `e0d1bc237`, `--also` bim-compiler `origin/master`): `§COMB set_never_read=316 cut_fields=2 … (named only
  by a test or a test's baseline=105 · read by a test=94 · named in another repo=42 · a function nobody calls=26 · fenced=20 · named elsewhere
  in this repo=17 · the value comes from a call=5 · a write the index does not tie exactly=4 · set in a page or a module file=1)`. The 2 that
  can be cut (`_mepSpecificTrade`, `_mepProxyDisc`) are in `viewer/streaming.js`, the Revit lane's file: NOT cut. The 17 are the list to read;
  11 of them are film / CPE reads through a local name (O7). **No app file changed.** Guides: Technical Guide §7 (the two rows), Developer
  Guide (Check).
- **O5 + O1b ✅ MERGED (2026-12-22, twenty-second session, by the lead; bim-ootb #4279, PR #4282 → main `698ff4ac0`; +66 / −13 in 7 files, all
  dev-side; `§CI_LOCAL steps=29 ran=25 passed=25 failed=0 … verdict=PASS` over the new main, the PR's three CI jobs green, `§RATCHET_GATE … worse=0 verdict=PASS`).**
  `devtools/code-facts/fields.js` `markKept` reads the mark with the parser (a line comment on the line of a write); `comb.js` gives the class
  `kept` first of all, and `definedTwice`; `unread` prints `kept=` `unexplained=` `defined_twice=`, and `--twice` lists them; the add-on's hint
  leaves kept fields out. **Decided while building:** a `KEEP:` with no reason is its own class, `KEEP with no reason`: not kept, and NOT cut
  (a person flagged the line; the tool does not remove what somebody marked).
  `§BROKEN_W cases=5 same_lines=5/5 verdicts=5/5 … comb_classes=8/8 comb_cut_clean=Y wrong_cut_caught=Y keep_classes=5/5 keep_mark=Y keep_red=Y
  defined_twice_planted=Y cli_path_narrows=Y addon_problems=2/2 addon_cleared=Y … verdict=PASS` (planted: the mark keeps a plain value and a
  function, with the reason; an empty mark, a mark on the line above, and `// KEEP:` inside a string do not; red: the same field without the mark is CUT).
  **The real tree (main `b6a17c340`):** `§UNREAD fields=2097 set_never_read=316 of_those_read_by_a_test=94 kept=0 unexplained=316 defined_twice=6`.
  The six: `_openRvtFiles` (rvt_open / scene) · `filterByGuids` (panels / parts_view) · `flyTo` (city / streaming) · `markDirty` (fx_still_refine /
  main) · `openShareSheet` (import / share) · `toggleTheme` (grid_overlay / tools). **The hand count of the morning said 9:** the rule does not
  count `_flyToClash` and `_revealClashes` (`viewer/find_talk.js` wraps the one `viewer/measure.js` defines: a wrapper, not a second definition)
  nor `downloadSitePhoto` (`viewer/task_mission.js:349`, a chained assignment that swaps it for one mission and puts it back). Why the rule
  leaves each out was read in the source, not traced through the index: NOT MEASURED.
  Ratchets `app_fields_set_never_read` 316 and `app_functions_defined_twice` 6, both `gate: false`; read back through the ratchet lib: `SAME`, `SAME`.
  No field is marked in this PR. Guides: Developer Guide §5.6 "Keep one on purpose", Technical Guide §7.1 (two classes, the two counts);
  `§DOC_XREF_W … verbs_ok=284/284 broken=0 verdict=PASS`.
  **Next cuts, unchanged:** (a) a person reads the 25 functions nobody calls and marks the console helpers `KEEP` · (b) the 127 "named
  elsewhere" tied by the parse · (c) (d) (e) as listed under O3.
- **O4 ✅ the VS Code button, MERGED 2026-12-22 (bim-ootb #4272, PR #4275 → main `43fa3cb7c`).** Commands **Code Facts: What did my change
  break?** (rows into the Problems list: error for app code, warning for a test; empty once put back; setting `codeFacts.brokenBase`) and **Code
  Facts: Fields this file sets that no app code reads** (hints). `broken` / `unread` gained `--json`. `§BROKEN_W … cli_path_narrows=Y
  addon_problems=2/2 addon_cleared=Y addon_unread_hints=1 … verdict=PASS` · `§VSC_OPERATIONAL entry_points=44 … gaps=0 red=5/5 verdict=PASS` ·
  declared commands 25 = registered 25. **Not proven:** the third level, the real editor. **To use:** `node devtools/vscode/pack.js --install`,
  then *Developer: Reload Window*. **W-CODEFACTS-ACTIVATE** (not a CI check) threw on main; it runs again (its stub document has a uri; its
  command check reads the add-on's declared list), and four of its checks still fail as before: a quick-fix count, `reg.saves === 5`, the Ship
  check (`stopped_at=syntax`), the unstamped-log red control: one small job, not done.
- **O1 + O3 first cut: BUILT, bim-ootb PR #4269 (#4268), branch `feat/jasad-o1-names` `f1814792f`, 2026-12-22.** `§BROKEN_W cases=5 same_lines=5/5
  verdicts=5/5 unread_planted=Y real_field=BARE_METAL_PBR real_sites=3/3 comb_classes=8/8 comb_cut_clean=Y wrong_cut_caught=Y cli_path_narrows=Y
  blind_compare_sees=0:Y verdict=PASS` · `§CI_LOCAL steps=28 ran=24 passed=24 failed=0 skipped=4 verdict=PASS` · `§MANIFEST_CHECK … verdict=PASS` ·
  the ten Viewer files bumped (`scripts/bump.js --changed --write`). +504 / −186. A bug the docs agent found before the push: the flag was
  `--why`, which the terminal command already treats as taking a value (`ratchet --accept … --why`), so a folder after it was dropped and the
  comb would have run over the whole tree; renamed `--reasons`, with a planted case (`cli_path_narrows`). **MERGED 2026-12-22 → main `f904b89cd`** (the CI run read whole: three jobs green, `§RATCHET_GATE … worse=0 verdict=PASS`). Re-run on main: the same `§BROKEN_W … verdict=PASS` · `§UNREAD fields=2097 set_never_read=316 of_those_read_by_a_test=94`.

---

## P — THE ONLINE DOCUMENTATION, REVIEWED   (owner 2026-12-22: *"Let the documentation agent follow thru to full online documentation, may need review or take note if anything stale of left dangling but important"* · *"Then it should make 2nd pass to make them more readable and accurate"*)

**Done by one Opus agent, BIMCompiler #2108 → master `2ac87e6b4`, published.** A checker for the whole site, `scripts/code_arch/doc_xref.js`
(pages from `mkdocs.yml`'s nav + every `docs/*.md`): before `§DOC_SITE_W pages=123 in_nav=106 orphan=17 orphan_on_purpose=8 links=1387
links_ok=1378 images=500 images_ok=494 broken=15 verdict=FAIL`, after `… links=1389 links_ok=1389 images=500 images_ok=500 broken=0 verdict=PASS` ·
`§DOC_SITE_RED planted=4 caught=4` · the guides `§DOC_XREF_W … broken=0 verdict=PASS` · `§QUICKSTART_W steps=15 run=12 matched=12 … verdict=PASS`.
The second pass (its own commit) on the four developer pages: about 76 statements corrected against their sources, long paragraphs made into
tables and steps, every command, tag and number kept (the split witness now proves that: `rewritten_facts=104 facts_gone=0`).

**The four things that matter (the first is fixed in the pages; the rest are OPEN):**
1. **Fixed:** six pages still told a developer to raise `CACHE_VERSION` in `sw.js` by hand; since bim-ootb #4243 the worker is written at deploy.
2. **HANDED TO THE RELEASE LANE (2026-12-22, twenty-third session):** a self-hosted ZIP now has no service worker (same cause). The offline guide
   names the command that writes them. Advice given to the owner (not yet answered): cut the release ZIP after the same "Write the service
   workers" step the deploy runs. One dated section in `prompts/OFFLINE_GITHUB_RELEASE_BUNDLE.md`; not this lane's to build.
3. **✅ FIXED, MERGED AND LIVE (2026-12-22, twenty-third session; bim-ootb #4286, PR #4287 → main `5e1d45a68`; the live `modeller/dxf2bim_import.js` holds one `dxf2bim_import:stair` and one `dxf2bim_import:stair-mark`):** the Modeller hover index did not build on main: `§DXF_HOVER_INDEX
   REFUSED a key at more than one line: dxf2bim_import:stair` (`modeller/dxf2bim_import.js:789` and `:803`). The NEWER site (`:789`, the stair at
   an `@STAIR` mark, added 2026-12-14) now has its own key, `dxf2bim_import:stair-mark`; no witness or file read either key. `§DXF_HOVER_INDEX
   keys=33 defaults=106` · `§DXF_TRACE_W VERDICT PASS bodies=512 keys=12 fail=0` (T1 identical=Y, T3 stamp_sites=33; on a marked shed set found
   under `/tmp`, the usual one under `~/Videos` is gone: without `SHED_MARKED` the witness SKIPS, it judges nothing) · `§DEVS-CHECK
   key=DEV2-index-and-server OK` · `§CI_LOCAL steps=29 ran=25 passed=25 failed=0 verdict=PASS`; the PR's three CI jobs green. The browser witness
   W-DXF-HOVER was not run.
4. **✅ FIXED (2026-12-22, twenty-third session; spec and result `prompts/DOCS_I18N.md` §6h):** pictures were missing on all 7 language sites: 6
   English pages carry raw HTML paths that gave a 404 under every `/<lang>/`. Measured on the BUILT site: 967 of 7,282 paths (the checker's 137
   per language, less the six translated front pages, plus two print files). `hooks/i18n_pages.py` rule 4 rewrites such a path to the same file
   of the English site. W-DOCS-I18N gained claim I12: before `broken=967 on_pages=43`, after `broken=0` (`reach_a_built_file=7268
   print_file_made_at_deploy=14`), planted `broken=1`; the two builds differ in 43 files, all under a language folder. **Found, not this
   item's:** W-DOCS-I18N I11 fails before and after (`USER_GUIDE`'s translations: `en=110 tr=107 at line 86`).
   **Published, fetched back (2026-12-22 09:57 UTC, master `ae312c520`):** `§GUARD result=PASS` live=1329 new=1329, canaries 200;
   `/ms/CLASH_DETECTION/` points at `../../assets/images/…` → 200 (the old path 404), `/ja/JASADCourse/` 121 pictures and its PDF 200, the
   English page unchanged.

**Noted, not edited (each needs its owner or its lane; the full table is in the PR's body):** 4 published pages no page names
(`AbuDhabiResearchOpenings.html`, `grislab_proof_run.html`, `tm_competitive_brief.html`, `NinjaExcelReport_UserManual_designer_section.md`) ·
`WhatsNew` stops at 2026-12-06 (release v1.99.4 is 2026-12-21) · the landing page's map has no row for the PDF page, `/xls`, the NL page, BIM Tools
or the JASAD guides (any edit marks 6 translations out of date) · `CLAUDE.md` points to `docs/ERP.md`, the file is `docs/internal/ERP.md` ·
`OdooMigration` §7 says "Planned" where `MigrationGuide` says tested · `ERPUserGuide` §7 / §12 "5 of 476 handlers" (65 files in
`erp/processes/` today) · the course: exercise 3.5 teaches a failure that now passes, Appendix B prints an older help (regenerate:
`node scripts/jasad_course/gen_course.js --root <checkout> --write`, it also rewrites rows and pictures) · "29 functions over 400 lines" has no
recorded counting rule (N4) · the tool's help and README still say "read-only except bump".
**Not read end to end:** the pages beyond the four developer pages and the nav's top level (searched for "planned / not yet / TODO" only).

---

## Q — THE REVIEW OF 2026-12-23: do the recent changes keep to the frame?   (owner 2026-12-23; twenty-fifth session; a review, nothing built)

**Owner, 2026-12-23:** *"review recent code changes, if they may deviate from JASAD framework to edit them easily and extend further in
VSC. Look at how VSC can have better tooling to makes coding more intuitive without AI assistance. But look at JASAD roadmap first in
case it is already planned. Also look at making a follow up film that showcase JASAD best capability more closely. Pick a tough topic
that JASAD coursework might refer to later"* · the same day: *"If u think the vibe assisted coding sessions should heed some
guidelines, do propose"*. This letter is the review; letter R the tooling; letter S the guidelines; the film is FILM 11 in
`prompts/FILM_IMMERSIVE_SOFTWARE.md`.

**What was read.** bim-ootb main since the last JASAD close: `79351262c..335ae5921`, 10 commits of other lanes (RVT reader pin,
ERP parity: Doc_Order / cost history / Matching form / routing overlay, the IFC grid reader, Modeller 2D: `model_views`), 75 files
outside `prompts/` and `logs/`, +1,164 / −511. Read twice: with the lane's own tools on the shared checkout at that main, and by hand (every app-code hunk).
The logs are not kept in a repo (a review's scratch); every line below is the tool's own. The two probes written for the day are
kept: `scripts/code_arch/common_sql_probe.js`, `global_alias_probe.js` (bim-compiler).

| Check | Line read | Says |
|---|---|---|
| `code-facts dict` | `§CODE_DICT app=viewer+modeller+erp files=963 parse_errors=0 … same_as_sqlite=3858/3858 … diff=0 dynamic=360 unknown=461 (… no_table=295 …) … handles=245 hand_row_saves=95` | the dictionary still reads all of it; `unknown` 448 → 461 (F5) |
| `code-facts broken --base 79351262c` | `§BROKEN … fields=2105->2106 gone=0 lost_writer=0 new_no_writer=1 read_sites=1 (app=0 tests=1) set_never_read=288->288 … verdict=TESTS-ONLY` | no app line reads a field nothing sets; the one row is not code (F6) |
| `code-facts contract` | `§TABLE_CONTRACT_ALL apps=3/3 viewer=PASS modeller=PASS erp=PASS` (108/108 · 67/67 · 203/203) | every writer the dictionary SEES is declared (F1 is what it does not see) |
| `code-facts pure` | `§CORE_PURE files=132 parse_fail=0 forbidden=0 red_control=detected verdict=PASS` | CLOCK RULE kept |
| `code-facts advise <file> --rules all`, the 20 changed app files | warning=0 · information=27 (all `unknown-table`, F5) · hint=0 · 2 files answered *"is not a file of viewer / modeller / erp"* | nothing CI would fail; two files it cannot judge (F1) |
| `code-facts unread --twice` | `§UNREAD fields=2106 set_never_read=288 … defined_twice=6` | both reported ratchets unchanged |
| W-DICT-SAVE | `§DICT_SAVE_W sites=117 … moved_proved=117/117 … text_same=117/117 … new=2 new_proved=2/2 … stays=15 … planted=19/19 red=12/12 verdict=PASS` | the two new saves of `model_views` are declared and proved |
| `code-facts ratchet` (all 29, not only the gate) | `§RATCHET ratchets=29 measured=25 not_measured=4 same=18 better=3 worse=4 … verdict=FAIL` | four WORSE, none gated (F7) |
| `code-facts cost 79351262c` | `§DEPLOY_COST app=erp … boot_delta=+24502 … new_boot=1` (`erp/ad_mfg_routing_overlay.js`) · modeller `boot_delta=0` · viewer `boot_delta=-108` | the range's own start-up cost: one new ERP boot file |

**Verdict by change (by hand).**
- **ERP parity (`model_post.js` `Doc_Order` + `updateProductPOOrder`, `model_cost.js` `histRows`, `model_banktransfer.js`, `model_order.js`,
  the Matching form line in `idempiere.html`): in the frame.** Each hunk cites its Java `file:line`, reads and writes through `trx`,
  takes no clock; `DOC.c_order` is legacy's own Doc factory keyed by table, not a per-window branch. Nothing to do.
- **`erp/ad_mfg_routing_overlay.js` (new): in the frame**, declared on its two lines of `erp/questions.json`. Its 13 statements are
  `UNKNOWN no_table` in the dictionary (F5).
- **Modeller 2D (`viewer/grid_overlay.js`, `grid_views.js`, `grid_config.js`, new `common/model_views.js`): the direction is the
  frame's own** (seven presets and a door-counting rule in code became ROWS of a table: the three viewer files +139 / −283, the new shared file
  +117; the save goes through
  `DictSave`, declared with `dict_save_freeze.js --new`, the writer is on its `questions.json` line). **Two deviations, both forced by
  ONE hole in the tooling (F1):** a second, hand-written save of the table in the shared file, and the table's CREATE restated in the viewer.
- **RVT pin, IFC grid reader, witnesses:** no dictionary-visible change.

**Findings (each becomes an item of letter R; none is a defect of behaviour: no witness was red).**
- **F1. `common/` is in no app, so the dictionary, the contract, `advise` and the save ratchet never see it.** Known as "an existing
  limit" (G2a STATUS) and never specced. MEASURED today with the dictionary's own reader pointed at the folder (`build({app:'common'})`
  over the three apps' reference schemas; `scripts/code_arch/common_sql_probe.js <bim-ootb root>`): `§COMMON_SQL files_scanned=89 files_with_sql=22 access_rows=430 … stats statements=379
  static=302 dynamic=58` · `§COMMON_SQL_WRITES rows=66 tables=29`. Ten of the 22 files are loaded by a page (`viewer/modules.json` lists
  all ten, `modeller/modules.json` three of them); the other twelve are on no app's manifest (ten door / comm files, a tool, a witness). What it has already cost:
  (a) `common/model_views.js` says it is "the ONE owner" of `model_views`, and holds a second, hand-written save of it (`writeRows`: a
  column list joined at run time; `writeRaw` into `rvt_x_view`) that no app file calls, beside the `DictSave` one in
  `viewer/grid_overlay.js`; (b) the table's CREATE is restated in `viewer/grid_overlay.js:66` "so the Code Dictionary knows the columns"
  (a witness, W-MODEL-VIEWS V5, guards the two texts), as `viewer/import_db_builder.js` restates `ifc_grid_axis`; (c) 2 of the 15 saves
  that stay hand-written stay for this reason alone ("the table's CREATE is `common/ifc_grid_read.js`'s text"); (d)
  `common/room_outline.js` writes `spatial_structure` and `rel_contained_in_space`, `common/storey_raster_build.js` writes
  `storey_walkable_raster`, on no contract line. → **R1**.
- **F2. The dictionary ties a local name to a module global by a FILE-WIDE NAME MATCH, and guesses.** Found through the editor's own
  answer: `code-facts complete` after `DictSave.` offers `loadStack`, `openBuildingRules`, `walkLive`, `summarize` (members of
  `modeller/tools/walk_node.js`, which since B3 sets `global.DictSave = require(…)` and is therefore read as the PUBLISHER of
  `DictSave`). Wider: `gen_code_dict.js` `scanFile` marks a variable as "stands for a global" when the first 400 characters of its
  initialiser MENTION `<root>.Name` or a `require('./…')` (a regex over source text), and keeps that by NAME for the whole file.
  MEASURED by an independent probe (the declarator's AST shape, per function; `scripts/code_arch/global_alias_probe.js <bim-ootb
  root>`): `§ALIAS_PROBE2 global_use_rows=4228
  via_a_local_name=3196 right=707 wrong=1401 (of which a_parameter=82) not_judged=1088 … globals_with_a_wrong_member=118`. Examples:
  `r = A.db.exec(…)` counted 86 times as `SurfaceR10` (`viewer/streaming.js`), `res = SA.materializeZones(…)` 50 times as
  `ScheduleGate`, `g = new window.THREE.Group()` 33 times as `Bonsai`, `d = window.BimDecoder.decode(q, ctx)` (the RESULT) 22 times as
  `BimDecoder`. It feeds the completion list after a global's name, `CF_GlobalUse`, and the calls the dictionary follows through a
  module. **The probe's own doubt, said:** 1,088 rows it does not judge (the name is bound in an enclosing function), and at least one
  group of 24 it calls wrong is right (a guarded `globalThis.DictSave || require(…)` beside a second declarator of the name): read the
  count as "well over a thousand"; R2's witness settles every row. This is G13's defect (the shared object tied by name, 1,611 wrong
  sites → 0) left standing for module globals. **The
  tooling never guesses: this is the lane's own rule broken, and the lane's own B3 line exposed it.** → **R2**.
- **F3. The review itself was hand work.** Four verbs, one loop over the changed files, two scripts written for the day. The
  questions are the same at every review. → **R3**.
- **F4. Where the frame held, the session had to know the ritual** (freeze `--new`, the `questions.json` line, the restated CREATE):
  nothing in the editor says "this is a save, write it this way" while the line is typed. → **R4**.
- **F5. `unknown` rose 448 → 461 and nothing gates it**: the ERP's reference schema is the bare seed, so the routing overlay's 13
  statements on `ad_workflow` / `ad_wf_node` (and 282 older ones: `ad_message`, `m_costdetail`, `ad_sysconfig`, `c_cash` …) read "no
  such table". The code plainly uses these tables at run time; where each is created (a patch, an overlay, the boot) is R9b's first
  measurement, not a claim of this review. → **R9b** (measure first).
- **F6. The field index walks the folder, not git's list**: an ignored Playwright report from May (`test-results/index.html`) is read
  as code; `broken` printed `verdict=TESTS-ONLY` where the true answer is CLEAN (a fresh worktree of the same main reads `fields=2105`,
  and its gate `app_surface_phantom 133 133 SAME`). → **R9a**.
- **F7. The reported ratchets move and nobody is told.** The full `ratchet` (about five minutes) is in no gate and no review. Today,
  against baselines of 2026-12-20 / 21: `app_surface_phantom` 133 → 134 (it IS gated, and CI reads 133: the extra one is F6's ignored
  file, so on a developer's machine the gate can fail for a file git does not hold) · `f2_boot_bytes_erp` 6,304,373 → 6,376,490
  (+1.14 %, over its 1 % margin; +24,502 of it in this range, the rest before) · `f2_boot_bytes_modeller` 2,136,747 → 2,160,692
  (+1.12 %, all before this range) · `sustain_longest_own_file_lines` 4,921 → 4,938 (`viewer/streaming.js`, 2026-12-21, before this
  range). Better: `witnesses_with_proves` 33 → 48, `functions_outlined` 20,217 → 20,335, `sustain_cochanged_pairs` 16 → 15.
  The baselines were NOT moved by this review (a worse number is accepted with a why, by its lane). → **R3** (its `ratchet` rows);
  the three numbers are on the resume block's "handed to other lanes as information" list: RVT (`streaming.js`), ERP / Mfg (the
  routing overlay is 24.5 KB at every ERP start for 13 rows), the Modeller's start-up bytes.

**STATUS — Q.** ✅ review done 2026-12-23 (this section). The fixes are letter R's items; the two lanes whose files F1 names
(Modeller 2D: `common/model_views.js`, `viewer/grid_overlay.js`; the room walker: `common/room_outline.js`) are told when R1's builder
starts, not before: nothing of theirs is wrong today.

---

## T — WHO ELSE ANSWERS THIS? Facts, their producers, and names that point at nothing   (owner 2026-12-23; specs, nothing built)

**Owner, 2026-12-23, to the Modeller 2D session** (relayed with five blind spots, A to E; its text:
`MODELLER_MASTER.md` §MODELLER-2D, the third block of that day): *"If such obvious info is missed, then we have to plant pointers
in key model classes. Inform JASAD session of such blindspot that it has to close and coordinate or pass to it to close them."*
**To this session, the same hour:** *"Think about how to resolve this elegantly perhaps as remarks or annotations similar to javadocs
where the dev/AI can be informed likely corelation instead of possible reinventing or wasting time looking"*.
**What was missed.** A fix to the 2D plans' storey floors (bim-ootb #4307) was written without knowing that the Find panel's room
routine already writes each storey's floor. "A storey's floor level" is computed or stated in FIVE places, none naming the others
(the 2D session's list: `viewer/section_cut.js` `detectStoreys` · `viewer/schedule_author.js` `_chooseStoreyDatum` and its two
helpers · `viewer/lib/room_walker.js` `stZ` → `spatial_structure` rows `STC_*` · the table `storey_elevation`, three writers ·
`viewer/lib/level_deriver.js` `buildGrid`). It found one by searching a table's name and one not at all. **The dictionary answers
"who writes table X"; nothing answers "who computes FACT Z".** This is Part D of the lane (the owner table: question → owner,
a second implementation is red), built so far only for the question "writes <table>".

**The five, and where each goes.** A → **T1** · B (one column, two meanings: `spatial_structure.center_z` on compiled storey rows is
wall mid-height in shipped patches and mean wall base from the current walker) → **T2** for the class; the data is the room walker
lane's · C (`common/` unseen; W-DICT-SAVE's `schemaOf` reads a CREATE from the caller's own folder only) = letter Q's F1 → **R1**,
being built, with the `schemaOf` rule added to it · D (a witness that serves a building under an alias never gets its patch) →
**T3** · E (witness names in headers with no witness file; five node tests that stop at a missing file, in no CI step) → **T4**.
**Also coordinated:** W-DICT-SAVE's pilot leaves `saved_sections` / `viewer/grid_overlay.js` (the 2D lane's next step deletes that
code): moved inside R1's pull request to a quiet Viewer save; deleting the old saves then costs that lane
`dict_save_freeze.js --drop viewer/grid_overlay.js`.

### T0 — ASK FIRST: `code-facts about <word>`, and three places that tip a person off without being asked   (READY; before T1: it needs no tag)
**Owner, 2026-12-23:** *"How can that be missed? When that session says there is no storey, how will a search be done first that can
be triggered by some practice or habit by devs? To get that instituted or tipped off?"*
**How it was missed, measured the same hour (three causes, each closed by an item).**
1. **The search was by a name in the text.** The room routine's storey floors are not under a name that says so: rows of the general
   table `spatial_structure` (`guid` like `STC_*`), written through `viewer/nf_tree_lens.js` `_ensureRoomsCore`. A search for a
   storey TABLE finds `storey_elevation` and stops. → this item.
2. **Its producer sits in a folder the tools skip.** `viewer/lib/room_walker.js` and `viewer/lib/level_deriver.js` (two of the five
   producers) are our own code in a `lib/` folder; the dictionary's file list drops every `lib/` path as vendored
   (`gen_code_dict.js` `listFiles`): `CF_Module` holds 0 files under any `lib/`, so `§STOREY_DATUM_FLOOR` is no tag row and `stZ`'s
   function no function row. A dictionary search would NOT have found it either. → **R1b**.
3. **The absence looked real.** The witnessed page is served under an alias and never gets the building's patch, so its log said
   `datum=INFERRED:NO_DECLARED_STOREYS` where the live building has storey rows. → **T3**.
**Decided (session).** A habit holds only when one short thing does the looking and when the tool speaks first at the moments a
person decides "there is none". So: ONE verb, and three tip-offs that need no habit.
**Build — the verb.** `devtools/code-facts/about.js` `about({ words, app, dict })` → rows `Kind | Name | File | Line | Why | Uses`,
a search of the DICTIONARY, not of the text (measured on "storey" today: 3 tables, 103 functions in 44 files, 87 § tags: the text
has thousands of hits, the dictionary has rows that can be ranked). Words are matched on the pieces of a name (`storey_elevation`,
`detectStoreys`, `§STOREY_DATUM_FLOOR` all hold "storey"; singular and plural as written in the dictionary, nothing guessed);
two words narrow (`about storey floor`). Order: facts (T1) → tables and columns → **the functions that WRITE those tables, whatever
their own name** (this is the row that names `_ensureRoomsCore`) → the § tags and the function that prints each → functions by
name → the witnesses that name them. The last line counts what was not shown. `code-facts about <word> [<word>]`; in the editor
*Code Facts: What do we already have about…* (the word under the cursor is offered).
**Build — the tip-offs (each a Hint or an Information line; never a warning: none is a rule CI applies).**
- **At the absence.** The § tag hover and `code-facts tag` gain a last line when the printing function answers a fact (T1) or its
  tag shares a word pair with other producers: "before you read this as *none*: also produced by …". A § line is where a person
  or a session concludes that something does not exist.
- **At the write.** `advise` rule `ask-first`, on save: a function that is NEW against the base commit and whose name shares a word
  pair with names in three or more OTHER files gets "N functions and M tables are already about *storey floor*: `about storey
  floor`". Off for a file under `tests/`. Its noise is measured before it ships (I2's rule: over 3 % of files → off by default).
- **At the review.** R3's rows gain kind `about`: the same line for each new function of the branch, so the reviewer sees it even
  when the author's editor was closed.
- **At the start.** `code-facts context <file>` ends with "Related by name", the five nearest rows of `about` for the file's own
  main words. The JASAD rule's step 1 gains one line: *before you compute a thing, or write what to do when it is missing, ask
  `about <the noun>`*.
**Witness** `devtools/code-facts/tests/witness_about.js`, `§ABOUT_W words= rows= same_as_hand_sql= writers_of_named_tables= ranked=
tipoffs= noise_pct= planted= red= verdict=`: for five word pairs the rows equal hand SQL on the `CF_` tables · **the real case, on a
scratch copy of the tree before #4307 with R1b in:** `about storey floor` lists `_ensureRoomsCore` (a writer of a table the words
never name) and `§STOREY_DATUM_FLOOR` within its first twenty rows, and the `ask-first` hint fires on a planted new
`storeyFloorFromSlab` · the hint does not fire on a function with a unique name · **red:** a search of function names only (no
"writers of the tables found") misses `_ensureRoomsCore`.
**Guide:** JASAD Developer Guide §3, first verb of the "Ask the code" group; Quick Start step 1; a course exercise in unit 1.

### T1 — `@answers`: a fact names its producers   (READY; the tag's shape is FIXED today: the 2D lane plants the first five with it)
**Decided (session, under the owner's standing line and his "similar to javadocs"; do not re-open).**
1. **The remark is ONE tag in the doc block above the function, and it lists nobody.** The code already writes doc blocks (about
   2,100 `/**` openers in 673 app files, a text count). Five functions that each list the other four rot the day a sixth appears,
   and every such edit changes five shipped files. The function says only what IT does; the tool joins the rest.
   ```js
   /** The storeys of the model, lowest first, each with its floor level.
    *  @answers {asks} storey floor level — the file's stated levels first, else the lowest element centre */
   ```
2. **Grammar:** `@answers {ROLE} <fact>[ — <note>]`. The fact's name: plain lower-case words, the same string in every tag.
   ROLE, one of four: `{owner}` the one implementation others should call · `{asks}` takes the owner's answer (calls it, or reads
   what it wrote) and uses its own rule only when the owner has none · `{states}` holds the value the source file states (read, not
   computed) · `{derives}` computes the fact on its own, and the note says WHY it cannot ask the owner. Exactly one `{owner}` per
   fact; none yet = the fact is listed "owner undecided", which is the finding, not an error.
3. **ONE row per fact, in the owner table that exists** (`<app>/questions.json`, decision D-1; a fact several apps answer sits in
   `common/questions.json`, R1): `{"question":"answers storey floor level","means":"<one sentence, with unit and frame>",
   "owner":"<file> <function>","owners":["<file>", …],"data":[{"column":"storey_elevation.elevation","means":"…"},
   {"column":"spatial_structure.center_z","where":"guid LIKE 'STC_%'","means":"…"}],"spec":"<prompt file and section>"}`.
   The row is where a person reads what the fact IS; `spec` points at the prose that argued it (for 4D facts,
   `4D_MODEL_INTEGRITY.md` §I, whose ownership table seeds the first rows: read it, do not re-derive it).
4. **The contract is the writers' contract, one more question kind:** a function tagged `@answers X` in a file not on X's line is
   UNDECLARED, CI red, and the message names the owner ("already answered by <file> <function>: call it, or add this file to
   the line with its role"). `{derives}` rows are a reported ratchet, `facts_derived_independently`, that may only fall.
5. **The correlation reaches a reader from every side they come from** (this is the owner's "informed likely corelation"):
   | Coming from | What is shown | Certainty |
   |---|---|---|
   | the function (editor) | a lens line above it: "answers: storey floor level · 4 other producers · owner `<file>` `<function>`"; Enter lists them, each a jump | tagged |
   | a TABLE or column that carries the fact (hover, `q @writers`, `q @readers`, the completion's detail) | "carries the fact *storey floor level*: owner …, N producers" and the column's `means` | from the row's `data` |
   | the file (`code-facts context <file>`: step 1 of the JASAD rule, which sessions run) | an ANSWERS block: each fact its functions answer, with the other producers | tagged |
   | a question (`q @answers <fact>`, `q @facts`, `q @facts-of <table>`) | the producers as rows: Fact, Role, File, Line, Function, Note | tagged |
   | writing new code (`advise`, on save) | Hint on an UNTAGGED function that reads or writes a fact's `data`: "likely related to *storey floor level* (owner …): ask it, or tag this function" | LIKELY: said as likely, never as fact |
   | `impact` | a fact's producers are rows of each other's impact ("answers the same fact") | tagged |
6. **Nothing is generated into source files.** No "see also" block written by a tool: it would change shipped files (version
   codes, caches) whenever a producer is added, and fenced files could not take it.
**Build.** The parser's comment list (`espree`, `comment: true`), a doc block tied to the function it directly precedes →
`CF_Answer` (`Fact | Role | Note | File | Line | FunctionName`) and `CF_Fact` (the rows of the four `questions.json`); the contract
judge gains the question kind (the SAME `judgeWriters` path, not a second one); `devtools/code-facts/facts.js` (ONE lib: rows for
the lens, the hover, `context`, `advise`'s `likely-answer` and `second-answer` rules, `impact`); saved questions `@answers`,
`@facts`, `@facts-of`; the add-on's lens and hover call the lib; `new answer --fact "<name>" --file <f> --function <fn> --role
<role>` writes the tag and the row (dry unless `--write`). Completion of a fact's name after `@answers {…} `.
**Seed (in the same PR, a declaration of what is, reviewed as a list):** the five storey-floor producers as the 2D lane tagged them ·
the rows of `4D_MODEL_INTEGRITY.md` §I whose owner function exists today (each checked by the parser: the function is there) ·
nothing else: a fact enters when someone meets it, not by a sweep.
**Witness** `scripts/tests/witness_code_dict_facts.js`, `§CODE_DICT_FACTS facts= tagged= owners= undecided= derives= same_as_hand=
undeclared_caught= likely_rows= likely_false= lens_same= context_same= planted= red= verdict=`: the `CF_Answer` rows of the seed equal a
hand list (file, line, role read from the text) · planted: a tag in a string or in a comment that precedes no function is no row; a
second `{owner}` is refused; a tagged function in an undeclared file is caught and the message names the owner · `likely` judged on
a fixed population: every function the dictionary shows touching `storey_elevation` is either tagged or gets the hint, and a
function touching none of a fact's data gets none (`likely_false=0`) · the lens rows equal `q @answers` · **red:** a reader that takes
tags by a regex over the whole text takes the one in the string; a contract that ignores the question kind passes the undeclared file.
**The end of the chain, stated as the test:** on a scratch copy of the tree BEFORE #4307, `code-facts context viewer/section_cut.js`
and the hover on `storey_elevation` both name `room_walker.js` `stZ`. That is the information the session lacked.
**Guide:** JASAD Developer Guide §4 "Who else answers this?"; the JASAD rule gains one line: *a function that produces a fact other
code also needs carries `@answers`; before writing one, ask `q @facts-of <table>`*. A course exercise (unit 1): find the five.

### T2 — What a column MEANS, and when that changed   (READY; rides T1's row)
**Why.** Blind spot B: `spatial_structure.center_z` on compiled storey rows means two things (measured by the 2D lane: Duplex patch
`STC_Level_1` = 1.622 against a mean wall base of 0.473), and no row says which. The class: a column whose meaning changed with no
marker.
**Build.** The fact's `data` entries carry `means` (T1 point 3) and, when the meaning changed, `"was": [{"until":"<producer
version>","means":"…"}]`; the table hover and `q @facts-of` show both; `advise` hints on a reader of such a column ("this column
meant <was> in data made before <until>: is your data stamped?"). **Not built here:** a check of the DATA (rows stamped with a
producer version newer than the one that computed them; `rooms_meta` stamped for patch rows; 'v2' in `scripts/compile_rooms.py`
against 'v3' in the JS): that is the room walker lane's, as a rule of the SQL Doctor on a building file. Listed for that lane.
**Witness:** in W-CODE-DICT-FACTS: a planted row with a `was` → the hover and the hint carry it; a column with none gets no hint.

### T3 — A witnessed building is served under its REAL name   (READY; witness kit; tell the witness lane once)
**Why.** Blind spot D: witnesses that serve a database as `/buildings/__w.db` never receive `buildings/patches/<dbfile>.sql`
(the loader asks by the file's own name, `viewer/scene.js` `A._applyPendingPatch`), so for a patched building (Duplex, Hospital,
HHS, Terminal, Clinic) the page a witness judges is not the page a user gets. Measured by the 2D lane: the witnessed Duplex logs
`§SC_STOREYS … datum=INFERRED:NO_DECLARED_STOREYS` while the live Duplex gets its storey rows from the patch. A green witness there
is scope-blind (PRIMAL LAW 4).
**Build.** `witness_kit/serve.js` `serveBuilding(dbPath, { as })`: the default serves the file under its own name, patch and all;
an alias is allowed only with `{ patch: true }` (the kit serves the building's patch under the alias too) or `{ patch: false,
why: "<reason>" }` printed in the log. A count first, then the moves: `§SERVE_ALIAS witnesses= alias= of_a_patched_building=
moved= left=`; the left ones a reported ratchet that may only fall. The witnesses themselves are their lanes' files: this item
moves the ones that are JASAD's or the kit's, and LISTS the rest per lane.
**Witness:** the kit's own: a served patched building, real name → the page's log shows the patch applied; alias without patch →
the kit's line says so · **red:** today's alias serving shows no patch line. One headless page load, alone, under the lane's rule.

### T4 — A name in a header resolves, and a test can start   (READY; small)
**Why.** Blind spot E: `W-GRID-OVERLAY`, `W-DOOR-ARCS` (and `W-GRID-VIEWS` until #4306) are named in file headers and no witness
file carries the name; five node tests under `tests/` stop at a missing file since their targets moved under `viewer/`, and no CI
step runs them. A reader trusts a name that proves nothing.
**Build.** In the proof map (`CF_Witness`, roadmap A1): `CF_WitnessName` (`Name | CitedIn | CitedLine | ResolvesTo`): every `W-…`
name in an app file's header, resolved to the witness file whose own header declares it; and for every file under a `tests/`
folder, each relative `require('…')` resolved by the parser. Two reported ratchets that may only fall: `witness_names_unresolved`,
`tests_that_cannot_start`. `q @unproven` lists both. No test is deleted or repaired here: each is listed for its lane.
**Witness:** the three names and five tests above are the first population (re-measured: a name fixed since is not counted);
planted: a name in a string is not a citation; a `require` inside a `try` is still resolved · **red:** a text search for "W-"
counts prose.

### T0b — `about` reads what the code SAYS: a file's header line and the comment above a function   (MEASURED 2026-12-30, twenty-ninth session; READY; small; one bim-ootb PR, dev-side only)
**Why (the owner's requirement of 2026-12-25: the tools must let him carry on the Modeller by hand).** `code-facts about` (T0) finds a thing by its NAME.
Asked the day after "a stair cuts its opening in the floor above" was merged (bim-ootb #4441), `about floor hole` answered no function at all and `about grid wing`
two witnesses: the functions are called `stairHoles`, `hole`, `swbWingSpec`. What the code does is written in its comments, and the dictionary drops them.
Of the functions the Modeller's own lane changed since 2026-12-25 (39 files, 1,328 functions) only 306 have a touch row (a table, a shared field, a § tag,
a module member): geometry leaves no row, so for authoring code the name and the comment are most of what there is to ask.
**Measured on the merged tree (bim-ootb main `5b853fc4f` + the nine slices; by the parser's comment list, licence lines left out; probe `t0b_measure.js`, log beside it in the lane's session cache):**
| App | Files with a header line | Functions | With a comment directly above (the probe's loose rule) | As built (the strict tie rule of R6) |
|---|---|---|---|---|
| viewer | 316 of 341 | 8,414 | 3,237 (38.5 %) | 2,813 (33.4 %) |
| modeller | 178 of 187 | 4,655 | 1,907 (41.0 %) | 1,397 (30.0 %) |
| erp | 394 of 406 | 7,947 | 3,920 (49.3 %) | 3,093 of 8,851 (34.9 %) |
| common | 78 of 92 | 2,019 | 746 (36.9 %) | 535 (26.5 %) |
Nine phrases a person would type, every word in ONE comment: `slab hole` 0 by name → 5 places · `stair hole` → `modeller/bonsai_kernel.js stairHoles` first · `grid wing` 8 · `pitched roof` 2 (`dxf2shell.js gableRoof`) · `column section` 13 · `lost room` 3 (`modeller/edit_rooms.js`, its header) · `stated height` 8 · `export wing` 3 · `beam column centre` 2 (one of them noise: a lighting function whose comment holds the three words).
**Build.**
- `scripts/lib/code_says.js` (one reader, called by `gen_code_dict.js` beside the `@answers` reader, from the SAME parsed comment list): for each file its header (the first comment, not the licence, with the comment lines that follow it directly, six lines at most) and for each function of `CF_Function` the block of comments that ends on the line above it, or the comment at the end of a one-line function (R6's tie rule, `scripts/lib/ports.js` `ties`: one implementation). A comment inside a string is not a comment: the parser says so.
- Table `CF_Says` (`CF_Module_ID | File | Line | FunctionName | FunctionLine | Kind` file / function `| Text`, the whole comment as one line: a cut would lose a word late in a long comment; 2.8 MB in all). Nothing else is kept: a comment in the middle of a function is not read (it belongs to a step; `q @outline` shows the step).
- `about`: a new kind `says`, after `function`: a place whose comment holds EVERY word (pieces as for names, the same singular / plural rule) and that no row above already names. `Why` = the comment, cut around the first word found. Order: headers first, then functions; inside each by how many of the words stand in the first 80 characters. Shown 8 by default, `--all` for the rest. The add-on's command and `context`'s "Related by name" get it through the one lib.
- Saved question `q @says <word>` (the plain rows, for a person who wants them all).
**Not built here:** no stemming beyond T0's rule, no synonyms, no ranking by meaning (the tooling never guesses) · comments of tests · a hint while typing.
**Witness (W-ABOUT, extended):** hand side = an independent read of the same files (the parser's comments and function places, this witness's own rule and word test) for five phrases, places equal · `about floor hole` names `modeller/bonsai_kernel.js` (`stairHoles`), which no name finds · a function found by name is not listed twice (`about stair hole`) · planted: a word inside a string, a licence line, a comment in the middle of a function, one beside a variable and one over a blank line give no row; a header, a block above a function and a comment beside a one-line function give one each · **red:** the dictionary with `CF_Says` emptied answers `floor hole` with 0 `says` rows.

### STATUS — T (the builder appends here)
- **2026-12-30: T0, T1 + T2, T4 ✅ merged (bim-ootb #4445 → main `a8f2dd5ef`); built 2026-12-25, verified on the merged tree.**
  **T0 `code-facts about`**: `§ABOUT_W words=storey+floor,storey+elevation,cost+rate,bom+line,kernel+op rows=1946 same_as_hand_sql=5/5 writers_of_named_tables=94 ranked=Y tipoffs=2/2 noise_pct=5.5 planted=4/4 red=1/1 says_same=5/5 says_rows=17 says_real=1/1 once=Y says_planted=5/5 says_red=1/1 verdict=PASS`. `ask-first` stays off (noise above the 3 % rule).
  **T1 + T2 `@answers`** (`CF_Answer`, `CF_Fact`, `CF_FactData`; `q @answers`, `@facts`, `@facts-of`; the ANSWERS block of `context`, the lens, the table hover): `§CODE_DICT_FACTS facts=15 tagged=5 owners=15 undecided=0 derives=2 same_as_hand=5/5 undeclared_caught=Y lens_same=Y context_same=Y planted=6/6 red=4/4 verdict=PASS`. 15 facts, 5 tagged producers (the storey floor), 19 producers a fact row names that carry no tag (4D files: their lane's).
  **T4** (`CF_WitnessName`, `CF_TestNeed`, `q @unproven`; two reported ratchets): `§CODE_DICT_NAMES_W names=499 resolved=373 unresolved=126 tests_judged=1869/2622 cannot_start=30 not_judged=4421 same_as_hand=27/27 stated_pairs=66/66 planted=9/9 red=3/3 verdict=PASS`. Now `witness_names_unresolved` 126, `tests_that_cannot_start` 30.
- **2026-12-30: T0b ✅ built and merged (bim-ootb #4445 → main `a8f2dd5ef`), twenty-ninth session.** `scripts/lib/code_says.js` → `CF_Says` (8,866 rows: 1,028 headers, 7,838 comments above a function, 32.7 % of the functions; 2.8 MB of text); `about` gains the kind `says`; `q @says`. The same W-ABOUT line above carries it: `says_same=5/5` (the lib = a hand read of the files, for five phrases), `says_real=1/1` (`about floor hole`: 0 rows by a name, `modeller/bonsai_kernel.js stairHoles` and `modeller/stair_geom.js hole` by what the code says), `once=Y`, `says_planted=5/5`, `says_red=1/1`.
  **Against the spec:** the tie rule is R6's (`ports.js` `ties`, now exported: one implementation), stricter than the probe's, so 32.7 % of the functions have a row, not 41 % · the text is kept whole, not cut at 400 characters · the real case is `floor hole`, not `slab hole` (the code says "floor"; `slab hole` finds three functions of the DXF route, rightly).
  **Open:** a reported ratchet "functions with a comment above" per app (measure the noise first) · the tip-off at the tag hover · comments of tests are not read.
- 2026-12-23: specced. The tag's shape (T1 points 1 and 2) was given to the Modeller 2D session the same hour; it plants the five
  storey-floor tags in its next pull request. R1's pull request carries the `schemaOf` rule and the pilot's move.
- 2026-12-23, later: **the first five tags are planted** by the Modeller 2D session (bim-ootb branch `chore/m2d-storey-floor-answers`,
  comments only; merged at that session's close: T1's seed reads them from main, it does not re-plant). Roles as that lane knows
  them: `{owner}` `viewer/schedule_author.js` `_chooseStoreyDatum` (as `4D_MODEL_INTEGRITY.md` §I names it; `_storeyDatumCandidates`
  is its reader, not tagged) · `{asks}` `viewer/section_cut.js` `detectStoreys` · `{derives}` `viewer/lib/room_walker.js`
  `compileRooms` · `{derives}` `viewer/lib/level_deriver.js` `buildGrid` · `{states}` `viewer/ifc_declared_storeys.js` `read`.
  Not tagged, rightly: `viewer/import_db_builder.js` `buildImportDBs` (it stores what `read()` returns; the dictionary lists it as
  a writer of `storey_elevation`) and `tools/ifc_storeys_patch.py` (not JavaScript: T1's fact row may name it under `owners` as a
  file, with no tag to read). Two `{derives}` with no reason yet after the dash is the first finding the ratchet will show.
  For T2: a third place states the old meaning of the compiled `STC_` rows, `viewer/lib/level_deriver.js` line 104 ("mid-wall,
  not a floor line"), beside the HHS patch header and a comment in `section_cut.js` that the same branch corrects.

---

## W — THE REVIEW OF 2026-12-24: do Parity's and Modeller 2D's recent changes break our code insights?   (owner 2026-12-24; twenty-sixth session; a review)

**Owner, 2026-12-24:** *"check recent Parity and Modeller 2D work if they breaking our code insights"*.
**What was read.** bim-ootb main since letter Q's range: `335ae5921..3e7721fd7`, the six commits of those two lanes: Parity
`408c77f75` (#4310), `b70642dc2` (#4323), `323674080` (#4326); Modeller 2D `489190223` (#4307), `cd29a22be` (#4311),
`b22f01fd8` (#4315): 35 app files. And the OPEN Modeller 2D draft #4321 (`feat/m2d-rosetta`, +1,037 / −192), as a local scratch
merge with today's main (never pushed). With the lane's own tools on the shared checkout, and by hand. Logs:
`~/.cache/jasad_ad/review_2026-12-24/` on the owner's machine (a review's scratch, not in a repo).

| Check | Line read | Says |
|---|---|---|
| `code-facts contract` | `§TABLE_CONTRACT_ALL apps=4/4 viewer=PASS modeller=PASS erp=PASS common=PASS verdict=PASS` | every writer is declared |
| `code-facts pure` | `§CORE_PURE files=132 parse_fail=0 forbidden=0 red_control=detected verdict=PASS` | CLOCK RULE kept |
| `code-facts broken --base 335ae5921 --tables` | `§BROKEN … fields=2105->2105 gone=0 lost_writer=0 new_no_writer=0 … set_never_read=288->288 … verdict=CLEAN` · `§BROKEN_TABLES … statements=5063->5153 prepared_at_base=4169 refused_now=0 … already_unknown=476 new_unknown=48 ddl_changed=6 … verdict=CLEAN` | nothing that worked is broken; 48 NEW statements cannot be judged (F1) |
| `code-facts unread --twice` | `§UNREAD fields=2105 set_never_read=288 … defined_twice=6` | unchanged |
| W-DICT-SAVE | `§DICT_SAVE_W sites=117 … moved_proved=117/117 … new=2 new_proved=2/2 … stays=22 … red=13/13 verdict=PASS` | no save moved or lost |
| W-ERP-HOVER (page part off) | `E1 kind=callout registered=17 indexed=17 · process 62/62 · model 61/61 · validator 72/72` · `E2 fields=12214 … wrong_line=0 unresolved=0 … false_unported=0` · `VERDICT PASS` | every registration Parity added is found at its line |
| W-AD-REF (on main, the same day) | `§AD_REF_W … same_as_hand_sql=9971/9971 … verdict=PASS` | the AD answers |
| `code-facts advise --rules all`, the 35 files | warning=0 · information=92 (`unknown-table` 90, `unknown-column` 1) · hint=0 | nothing CI would fail; 90 lines of noise (F1) |
| `code-facts cost 335ae5921` | `§DEPLOY_COST app=erp … boot_delta=+102555 … new_boot=7` · modeller `+3674` · viewer `+4204` | the ERP's start-up grew by 102 KB in three commits (F2) |
| `code-facts ratchet` (all 30, not only the gate) | `§RATCHET ratchets=30 measured=26 not_measured=4 same=20 better=3 worse=3 failed=0 … verdict=FAIL` | three WORSE, none gated, the same three as letter Q's F7: `f2_boot_bytes_erp` 6,304,373 → 6,479,045 (+2.8 %, F2) · `f2_boot_bytes_modeller` 2,136,747 → 2,164,366 (+1.3 %) · `sustain_longest_own_file_lines` 4,921 → 4,938 (`viewer/streaming.js`, the RVT lane). Better: `witnesses_with_proves` 33 → 55, `functions_outlined` 20,217 → 22,399 |
| the open draft #4321 merged with main | `§MANIFEST_CHECK … verdict=PASS` · `§DICT_SAVE_W sites=117 … verdict=PASS` · `§TABLE_CONTRACT_ALL apps=4/4 … verdict=PASS` · `§RATCHET_GATE ratchets=9 … same=9 … worse=0 … verdict=PASS` · `advise` on its 10 files: warning=0, information=2 | it will pass the lane's gates as it stands |

**Verdict by change (by hand).**
- **Parity, the look-and-feel shell (`erp/desktop_frame.js`, `ad_form_layout.js`, `ad_shell_overlay.js`, `ad_message_overlay.js`,
  the hunks of `idempiere.html`, `crud_overlay.js`): in the frame.** Each file cites its Java `file:line` (`HeaderPanel.java:78-138`,
  `ADTabpanel.java:543-997`, `GridTab.java:3506-3523`, `DefaultDesktop.doCreatePart:225-340`); `desktop_frame.js` says of itself
  "no window, tab or menu entry is named here" and the text agrees; the form layout is a PURE function; no added line compares a
  table or a window name with a literal (a text count over the three commits: 0). The two `Date.now()` of `ad_seed_equal_overlay.js`
  time a boot step and are outside the core list (W-CORE-PURE PASS).
- **Parity, the model rules (`model_invoice.js`, `model_ctor.js`, `model_order.js`, `model_post.js`, `ad_modelval.js`): in the frame**;
  the validators they register are all indexed (72 / 72).
- **Modeller 2D (`section_cut.js`, `grid_overlay.js`, `nf_tree_lens.js`, `lib/room_walker.js`): in the frame and ahead of it:** every
  hunk names its spec and its witness, prints a `§` line that says WHY it did nothing (`§M2D_FLOORS ask=no:<reason>`), and the five
  producers of a storey's floor carry their `@answers` tag (the first tags of roadmap T1, which is not built: nothing reads them yet).

**Findings.**
- **F1. The lanes do not break the insights; the TOOL is falling behind them.** Statements the dictionary cannot judge: 461
  (2026-12-23) → 524. The new ones are on tables the running app HAS and the seed file lacks (`ad_message` 51 statements in one
  file, `ad_fieldgroup`, `ad_tree_favorite`, `ad_searchdefinition`, `pa_dashboardpreference`): `277` of the `400` rows refused for
  want of a table name a table of the booted kernel (897 tables against the seed file's 402). → **V1b** (roadmap letter V), a
  build spec; handed to a builder the same day.
- **F2. The ERP's start-up grew by 102,555 bytes in three commits** (7 new start-up files; the largest: `desktop_frame.js`
  35 KB, `ad_message_overlay.js` 26 KB, `ad_shell_rows.js` 14 KB of generated ROWS, `ad_form_layout.js` 10 KB). The same remark
  as letter Q's F7 for `ad_mfg_routing_overlay.js`: rows shipped as a start-up script cost every start; a row patch costs none.
  Information for the Parity lane; no gate says so.
- **F3. `@answers` tags are planted and unread.** T1 (the tag's reader) is the next dictionary item after V1b: until then the
  five tags inform a person who opens the file, and no tool.
- **F4. Nothing was found in the open 2D draft.** One thing to know when it merges: it edits `viewer/grid_overlay.js`, whose six
  `saved_sections` saves are frozen rows of W-DICT-SAVE; on today's main the witness passes with the draft as it stands.

### STATUS — W
- 2026-12-24: the review made; F1 → V1b specced and dispatched; F2 told to the Parity lane. The Modeller 2D session had closed before its verdict could be sent: this letter is its record.

---

## W2 — THE REVIEW OF 2026-12-25: do the changes merged since letter W keep to the frame, and do they break our code insights?   (owner 2026-12-25, "expedite any review"; twenty-seventh session; a review, nothing built; written as "letter Y" that day and pasted here on 2026-12-30 as W2, because Y was given to the change gate on 2026-12-27)

**What was read.** bim-ootb `2867c7134..8732e49ea`, seven commits: Parity `f2103f63e` (#4339), `292899eba` (#4340), `4a026901e` (#4341), `614df9c1e` (#4342); RVT / import `1a011e449` (#4336), `e63d75c3f` (#4343); `8732e49ea` (#4344, prompts only). With the lane's own tools and a private four-app dictionary, and by hand (app hunks sampled by search, not every line read).
**Where it ran.** The reviewer's worktree `/tmp/wt-ootb-jasad-review` was gone after a pause. The read-only verbs ran in the shared checkout, on `main` at `8732e49ea` (same HEAD and same `git status --porcelain` before and after; it holds 10 untracked entries, among them `.claude/` and prompts files). Logs: `~/.cache/jasad_s27/review/` on the owner's machine.

| Check | Line read | Says |
|---|---|---|
| `code-facts dict` | `§CODE_DICT app=viewer+modeller+erp+common files=1071 parse_errors=0 … same_as_sqlite=4565/4565 (exact=4450 partial=115) diff=0 dynamic=426 unknown=281 (no_column=36 no_table=106 syntax=126 …) … handles=257 hand_row_saves=102` | it still reads all of it |
| `code-facts contract` | `§TABLE_CONTRACT_ALL apps=4/4 viewer=PASS modeller=PASS erp=PASS common=PASS verdict=PASS` | every writer the dictionary sees is declared (F3 is what it does not see) |
| `code-facts pure` | `§CORE_PURE files=133 parse_fail=0 forbidden=0 red_control=detected verdict=PASS` | CLOCK RULE kept in the core list |
| `code-facts broken --base 2867c7134 --tables` | `§BROKEN … fields=2105->2107 gone=0 lost_writer=0 new_no_writer=0 … set_never_read=288->288 … verdict=CLEAN` · `§BROKEN_TABLES … statements=5179->5272 prepared_at_base=4478 refused_now=0 … already_unknown=278 new_unknown=3 ddl_changed=4 not_judged=0 parse_errors=0 … verdict=CLEAN` | nothing that worked is broken |
| `code-facts unread --twice` | `§UNREAD fields=2107 set_never_read=288 … defined_twice=6` | unchanged |
| W-DICT-SAVE | `§DICT_SAVE_W sites=117 … moved_proved=117/117 … new=2 new_proved=2/2 … stays=22 … red=13/13 verdict=PASS` | no save moved or lost |
| W-ERP-HOVER (page part off) | `E1 callout 17/17 · process 63/63 · model 67/67 · validator 72/72` · `E2 fields=12215 … wrong_line=0 unresolved=0` · `E2b false_unported=0` · `VERDICT PASS fail=0` | every registration is found at its line |
| W-AD-REF | `§AD_REF_W … same_as_hand_sql=9971/9971 … failed=0 not_judged=0 verdict=PASS` | the AD answers |
| `code-facts advise --rules all`, 47 changed app `.js` / `.html` | 47 `§ADVISE` lines: warning=0 information=2 hint=0 (`.html` pages answer "not a file the dictionary reads", rules_on=0) | the 2 lines (`erp/report_overlay.js:936`, `viewer/wh_walk.js:132`) date from June, not from this range |
| `code-facts cost 2867c7134` | `§DEPLOY_COST app=erp … boot_bytes=6730684 boot_delta=+177605 … new_boot=6` · modeller `boot_delta=0` · viewer `boot_delta=+386` | the ERP's start-up grew by 177,605 bytes in this range (F1) |
| `code-facts ratchet` (all 30) | `§RATCHET ratchets=30 measured=26 not_measured=4 same=19 better=3 worse=4 failed=0 no_baseline=0 verdict=FAIL` | WORSE: `f2_boot_bytes_erp` 6,304,373 → 6,730,684 · `f2_boot_bytes_modeller` 2,136,747 → 2,164,527 · `sustain_own_files_over_2000_lines` 17 → 18 · `sustain_longest_own_file_lines` 4,921 → 4,938. Only the first moved in this range (F1); the 18th file is `viewer/grid_overlay.js` (1,933 at the ratchet's base, already 2,008 at `2867c7134`). All 9 gated ratchets are SAME against today's ceilings. Better: `witnesses_with_proves` 33 → 69, `functions_outlined` 20,217 → 22,722, `sustain_cochanged_pairs` 16 → 15 |
| statements the dictionary cannot judge | letter V1b: `unknown` 288 · now 281 | 3 statements are new, all built with `${}`: `erp/ad_shell_overlay.js:13` and `:18` (`ad_system`, column list joined), `erp/model_master.js:594` (`ad_workflow`, `IN ${}`) |

**Verdict by change (by hand).**
- **`f2103f63e` (toolbar states, kernel gaps, G11): the dictionary holds, one ceiling was raised.** `code_dict_dynamic` 422 → 426 was re-accepted in this commit with its why (the Ninja stage writes every dictionary table through one writer; the NOT NULL step takes its tables from legacy's list). `erp/model_master.js` cites Java on 11 added lines, `ad_toolbar.js` 3, `ninja_stage.js` 4, `PaymentTermValidate.js` its class and lines. Table literals added: `common/door/erp_cli.js:258-259` (`t === 'ad_field'`, `t === 'ad_column'`), the command line, not the window engine. New clock read outside the core list: `erp/ninja_stage.js:50` `stamp()` uses `new Date()` when the caller passes no time (`:65`, Created / Updated of staged rows).
- **`292899eba` (Doc_Order whole): in the frame.** `erp/model_post.js` +134 with 14 added lines citing Java; no table literal comparison added; W-CORE-PURE PASS.
- **`4a026901e` (form buttons, role access): in the frame, with a model-file exception to note.** `erp/model_post.js:1324` and `:1326` compare `table === 'm_inout'` / `'c_invoice'` in `manualPosting`, a port that cites `acct/Doc.java:261-330` above it (a model file under letter X's layers, not the window engine). `erp/ad_docfsm.js:208` gains one entry (727, `M_InOutConfirm`) in a map keyed by table id. `erp/ad_role_access_overlay.js` writes six access tables, all six declared, and its contract lines pass.
- **`614df9c1e` (desktop shell): in the frame.** `desktop_user.js`, `ad_userdef.js`, `desktop_frame.js`, `idempiere.html`, `idmp_session.js` cite their Java classes and lines; no added comparison of a table or window name with a literal in the engine files searched; both new files are read by the dictionary (11 and 4 accesses, all EXACT).
- **`1a011e449` (RVT reader, spline profiles): no dictionary-visible app change** (patches, the wasm, witnesses).
- **`e63d75c3f` (import: alarms and controllers drawn): in the frame** (`viewer/import.js`, `import_worker.js`; advise and the checks above say nothing).
- **`8732e49ea`: prompts only.**
The literal count is a text search over added lines (`==`, `===`, `!==` against a table-shaped literal; tests, JSON, patches and `_rows.js` left out): it would not see a regex or a list of names.

**The five shape changes of letter X's notes.**
1. **`erp/model_post.js`, a list of facts per schema: not read as a shape.** `Fact.prototype.next` (`:70`) is a function row; no `CF_` table describes the list. `commitmenttype` is read off a row object (`:471-473`), and no `CF_TableAccess` row of the file names `c_acctschema`: the file's 57 rows are all mode R through `trx.q` / `t.q`. A tool would need to read the model layer's `trx.get / find / insert / update` calls (F3).
2. **`erp/ad_role_access_overlay.js`, the map of literal statements: read** (6 W and 6 R rows, EXACT). The 6 writes sit at `(top level)` with no handle: the dictionary does not tie them to `ensure`, which runs them. A tool would need to follow a statement held in a map to the call that runs it.
   **`erp/boot_overlays.js` `arrival` / `arrived`: not read.** `CF_Call` of the file holds only its `log` calls; `e.of().ensure(db)` is computed, and no caller of `AdRoleAccessOverlay.ensure` is listed. The dependency is in `erp/modules.json` `uses`. A tool would need to read a list of `{ file, of, arrival }` rows as calls.
   **`updateAccessRecords` workflow kind: read, not judged** (`model_master.js:594`, `IN ${}`).
3. **One dialog code for Document Action (`_docActionOk`): not read.** `CF_Function` holds no `_docActionOk` / `_sqlRows` / `buildDocActionBar`: the dictionary does not read `erp/idempiere.html`'s inline scripts (no `CF_Module` row for the page). A tool would need those scripts as modules (`erp/modules.json` already names them `idempiere.html#inlineN`).
4. **`erp/desktop_user.js`, `erp/ad_userdef.js` through `q(sql)`: read** (EXACT, handle `q`). The note's question stands: the page's `_sqlRows` is not a handle the dictionary knows, for the reason in 3.
5. **`lf/toolbar-report-label`: not in the range** (held, not shipped): not judged.

**Findings.**
- **F1. The ERP's start-up grew by 177,605 bytes in this range** (6 new start-up files: `ad_notnull_rows.js` 34,285 bytes of generated rows, `desktop_user.js` 19,929, `ad_role_access_overlay.js` 7,095, `boot_overlays.js` 7,320, `ad_userdef.js` 5,593, `processes/PaymentTermValidate.js` 1,673; grown: `idempiere.html` +25,919, `ad_message_overlay.js` +22,351, `desktop_frame.js` +10,403). The same remark as letter W's F2: rows shipped as a start-up script (`ad_notnull_rows.js`, `ad_message_overlay.js`, `ad_shell_rows.js`) cost every start. No gate says so. **Information for the Parity lane.**
- **F2. Two table-name branches were added in a model port** (`erp/model_post.js:1324`, `:1326`). Letter X's J ratchet is not built, so nothing classifies them yet: under its `layer` split a model file keeps them with their Java citation. **Information for the Parity lane and for X's J1 – J3.**
- **F3. The dictionary does not see the model layer's row calls** (older than this range): a text count in `erp/*.js`, `erp/processes/`, `erp/callouts/` finds 376 `trx.insert / update / delete(` in 42 files of the first two, and 1,241 `trx.find / row / byId / get(`; none is a `CF_TableAccess` row. So `"writes fact_acct"` in `erp/questions.json` names four files and not `model_post.js`, and `code-facts broken --tables` cannot judge those calls. **Information for the JASAD lane.**
- **F4. Letter X's notes, shapes 2 (arrival) and 3 (page inline scripts) are invisible to the dictionary** (above). **Information for the JASAD lane; the Parity lane's question in note 4 is answered: `_sqlRows` is not known because the page is not read.**

### STATUS — W2
- 2026-12-25: the review made; no check of the lane's gates fails (`§TABLE_CONTRACT_ALL … verdict=PASS`, `§CORE_PURE … verdict=PASS`, `§BROKEN_TABLES … verdict=CLEAN`), the full ratchet reads `worse=4` (none of them a dictionary number); F1, F2 are information for the Parity lane, F3, F4 for JASAD.

---

## W3 — THE REVIEW OF 2026-12-30: what other lanes merged while this lane was paused, read with its own tools   (owner 2026-12-30: *"as much has been done by other code work, realign"*; twenty-ninth session)

**What was read.** bim-ootb `8732e49ea..5b853fc4f`, 98 commits: the Modeller (Move Grid on the building's own lines and its old engine removed, a column and a beam by section, pitched roofs over L / U / T outlines, a stair and its opening in the floor above, small elements drawn together), the Viewer (the document canvas and the hidden grid drag removed, merged Revit files keep their rooms), the ERP (toolbar Report / Label, the return cycle, the signed backup, the offline guarantee, the ERP as tools for an AI), the rvt lane, and this lane's own Y1 + Y3. Read on the merged tree (main + the nine slices), with a private four-app dictionary; logs in the lane's session cache (`jasad_s27/int/s29/review/`).

| Check | Line read | Says |
|---|---|---|
| `code-facts dict` | `§CODE_DICT app=viewer+modeller+erp+common files=1086 parse_errors=0 … same_as_sqlite=4631/4631 (exact=4516 partial=115) diff=0 dynamic=430 unknown=281 … handles=257 hand_row_saves=102` | it still reads all of it; `unknown` is where it was on 2026-12-25 (281) |
| every changed app file is read | 111 of 111 changed `.js` files of the four apps are rows of `CF_Module` (modeller 39, viewer 26, common 6, erp 40) | no new file fell outside the dictionary |
| `code-facts contract` | `§TABLE_CONTRACT_ALL apps=4/4 viewer=PASS modeller=PASS erp=PASS common=PASS verdict=PASS` (the ERP: `stale=1`, one declared owner no longer writes its table: listed, not a fail) | every writer is declared |
| `code-facts pure` | `§CORE_PURE files=133 parse_fail=0 forbidden=0 red_control=detected verdict=PASS` | CLOCK RULE kept |
| `code-facts broken --base 8732e49ea --tables` | `§BROKEN … fields=2107->2105 gone=6 lost_writer=0 new_no_writer=0 read_sites=0 … set_never_read=288->288 … verdict=CLEAN` · `§BROKEN_TABLES … statements=5272->5342 prepared_at_base=4565 refused_now=0 … already_unknown=277 new_unknown=4 ddl_changed=3 … verdict=CLEAN` | nothing that worked is broken; the two removals (document canvas, grid drag) left no reader behind |
| `code-facts unread --twice` | `§UNREAD fields=2105 set_never_read=288 … defined_twice=6` | unchanged |
| `code-facts cost 8732e49ea` | erp `boot_delta=+94570 new_boot=7` · modeller `boot_delta=+55266 new_boot=3` · viewer `boot_delta=+5294 new_boot=2` | start-up bytes grew in the ERP and the Modeller (F2) |
| `code-facts ratchet` (all 35) | `§RATCHET ratchets=35 measured=31 not_measured=4 same=18 better=7 worse=6 … verdict=FAIL` | WORSE, none a dictionary number of other lanes' making: `f2_boot_bytes_erp` 6,304,373 → 6,825,254 · `f2_boot_bytes_modeller` 2,136,747 → 2,219,793 · `sustain_longest_own_file_lines` 4,921 → 4,937 · `sustain_cochanged_pairs` 16 → 18 · and the engine guard's two (its own first measure: STATUS — X). BETTER: `witnesses_with_proves` 33 → 129, `functions_outlined` 20,217 → 22,962, `code_dict_calls_ambiguous` 381 → 376, `code_dict_dynamic` 431 → 430, `sustain_sw_commit_share_pct` 50 → 45, `witness_names_unresolved` 127 → 126, `tests_that_cannot_start` 32 → 30 |
| `code-facts ratchet --gate` (the 11 gated) | `§RATCHET_GATE ratchets=11 measured=11 not_measured=0 same=7 better=2 worse=2 …`: the two WORSE are the engine guard's new lines at their first measure (108 → 109, set to 109) | no gated number of the dictionary moved against other lanes' work |

**Findings.**
- **F1. For authoring code the dictionary knows a function by its name, outline and calls, and by nothing else.** Of the 1,328 functions in the 39 files the Modeller lane changed, 306 have a touch row (a table, a shared field, a § tag, a module member); geometry leaves none. `code-facts about` searched names only: `about floor hole` found no function the day after bim-ootb #4441. This is the gap for the owner's requirement of 2026-12-25 (the tools must let him carry on the Modeller by hand). **Closed for what the code SAYS by T0b, built the same day** (STATUS — T). Still open: typed-array and mesh writes are in no row (the honest limit of PART G).
- **F2. Start-up bytes: the ERP +94,570, the Modeller +55,266 since 2026-12-25** (reported ratchets, no gate). The same remark as letters W and W2 for the ERP: rows shipped as a start-up script cost every start. **Information for the Parity and Modeller lanes** (told 2026-12-30).
- **F3. The guides had fallen behind main, not the code.** The Quick Start said three apps, 19 saved questions, one shared dictionary and "about 25 verbs" (steps 30 to 33, 37, 38); main has had four apps since bim-ootb #4316. **Corrected, and four steps added (44 to 47)**; W-QUICKSTART-DOC runs every checked step against the merged tree. The walkthrough in the add-on is generated from the page again.
- **F4. A witness of this lane called a stale dictionary a fault of the code** (W-AD-EDITOR, red at two closes): STATUS — V.
- **F5. `impact --changed --gate` judges nothing for a change of the tools themselves** (`changed_files=0 … verdict=NOT-JUDGED` on this lane's own merge: 53 files, two of them app files, both JSON lists, `erp/modules.json` and `viewer/questions.json`): its tree is "the changed files with a named function of the dictionary", and the dictionary does not read `devtools/` or `scripts/`. Known since Y1 ("Left of Y1"); here it is measured on a real pull request. The lane's own witnesses were run by hand, all of them.
- **F6. CI's "JS syntax check" read one file of each batch, and the add-on's Check called a module worker a syntax error.** Found because two of this lane's witnesses went red the moment main's newest Modeller commit entered the comparison (it changes `modeller/bonsai_kernel_worker.js`). Two faults behind it. (a) The CI step was `find viewer modeller -name '*.js' ! -path '*/lib/*' -exec node --check {} +`: `node --check a.js b.js` reads `a.js` only, so the step was green whatever stood in every other file of a batch (measured on Node 18.19: a file holding `var b = ;` as the second argument, exit 0; CI runs Node 20). (b) `code-facts check` (the add-on's *Check*, Quick Start step 6) ran `node --check <file>` on each changed file, which reads a `.js` file as a script: it stopped at "syntax" on any change that held one of the two ES-module workers (`modeller/bonsai_kernel_worker.js`, `viewer/rvt_worker.js`; 2 of 1,043 app files). **Fixed the same day:** `scripts/ci/js_syntax.js` checks each file alone, a script, else an ES module, by the one rule of `ship.js` `syntaxOf`; the CI step calls it (4 s for 1,722 files: the parser of the running node first, the whole rule in a child process for the 17 it refuses). No file of the tree fails today. The live sessions were told once: a syntax error in `viewer/` or `modeller/` now fails CI, as the step's name always said.
- **F7. W-RATCHET is red on main**, on its row "none is WORSE on this tree": four REPORTED ratchets moved by app files of other lanes (F2's two, `sustain_longest_own_file_lines` 4,921 → 4,937, `sustain_cochanged_pairs` 16 → 18; the same four measured on main `3ad2590cc`). Every other row of the witness passes. It is a row of `tests/known_red.json` now, with the four numbers as its reason (4 rows of 4 allowed), until each lane lowers or accepts its own.

### STATUS — W3
- 2026-12-30: the review made on the merged tree; no gate of the lane fails on other lanes' work; F1 answered by T0b, F3 by the guide corrections, F4 by the witness fix, F6 by the syntax check made real (`§JS_SYNTAX_W planted=5/5 real_files=1722 real_modules=2 real_failed=0 red=1/1 verdict=PASS`; `§SHIP_PANEL … module_worker_read=Y module_red=Y … verdict=PASS`); F2 and F7 told; F5 stays with Y1's list.

---
