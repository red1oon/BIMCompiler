# JASAD: the state and NEXT blocks of 2026-12-30 (session twenty-nine), moved here word for word 2026-12-31
Why: the lane's file held two "next" lists. The one that counts is START HERE in `prompts/CODE_ARCHITECTURE_DESIGN.md`.

**STATE, 2026-12-30 CLOSE (twenty-ninth session).** The state block of sessions twenty to twenty-eight (every merged slice with its PR and witness line, the
owner's answers, what was handed to other lanes) is moved verbatim to `prompts/archive/CODE_ARCHITECTURE_DESIGN_state_2026-12-20_to_2026-12-30.md`.
Parts A, B done; Part F (**Code Facts**: the VS Code add-on + the terminal command) and Part G (the **Code Dictionary**) built; the roadmap's letters A to L,
O, P, R (but R4, R7b), T, V1 / V1b / V2 rows 1 to 4, X's J1 to J3, Y1 + Y3 are built. Guides: `docs/DeveloperGuide.md` (the codebase),
`docs/JASADDeveloperGuide.md` (use the tools), `docs/JASADTechnicalGuide.md` (how they work), `docs/JASADQuickStart.md` (47 steps, each checked by W-QUICKSTART-DOC).

**What this session did (owner: *"resume JASAD, as much has been done by other code work, realign while work on any pending"*).**
- **The nine slices of 2026-12-25 are on main** (bim-ootb #4445 → main `a8f2dd5ef`; issue #4444; 59 files, +3,985 / −443, two of them app files, both JSON lists): B1b a dictionary per checkout · V2 the AD in the editor · T0 `about` · T1 + T2 `@answers` ·
  T4 names that prove nothing · R6 `CF_Port` · R5b a changed table against the code's own CREATE · R3 `code-facts review` · X's J1 to J3, the engine guard
  (the `layer` column of `erp/modules.json`, two gating ratchets). They sat on `feat/jasad-s27-integration` since the twenty-eighth session; main had moved 93
  commits (Y1 + Y3 among them). Two conflicts, both additive. Every line: roadmap STATUS of each letter.
- **Why two witnesses were red at the last close** (and again here): W-AD-EDITOR ran on a dictionary one commit older than the tree. Completion refuses a
  stale dictionary by design; the witness called that FAIL. It now prints INCONCLUSIVE with the cause. W-CODE-DICT-HOME was right: two readers named no tree
  (the witness itself, and the `run` verb that came with main); both fixed.
- **Realign, measured (roadmap letter W3).** The lane's gates over the 98 commits other lanes merged since 2026-12-25: contract 4 / 4 apps PASS, core purity
  PASS, `broken` CLEAN on fields and tables, every changed app file read (111 of 111, 0 parse errors). What moved: the ERP's start-up bytes +94,570, the
  Modeller's +55,266 (told to those lanes, not accepted here). The engine guard's first catch on its first day: `erp/ad_sorttab.js:30` (legacy's own
  `ADSortTab.java:434`), told to the parity lane.
- **The gap for the owner's requirement of 2026-12-25** (carry on the Modeller by hand): `about` found code by its NAME only, and geometry code touches no
  table (of 1,328 functions in the Modeller lane's 39 changed files, 306 have a touch row). **T0b built:** a file's header and the comment above a function
  are rows (`CF_Says`); `about floor hole` now names `stair_geom.js hole` and `bonsai_kernel.js stairHoles`, the code of bim-ootb #4441, which no name finds.
- **The rvt lane's request built (U1):** every tracked `concepts.json` is read into `CF_Concept`; `q @concept room`, `q @concepts-of <file>`; `context` and
  `impact --changed` name the concepts of a file.
- **Two faults found on the way, both fixed in the same merge (roadmap W3, F6):** CI's "JS syntax check" read only the first file of each batch
  (`node --check a.js b.js` reads `a.js`): it now checks each file of `viewer/` and `modeller/`, a script or an ES-module worker
  (`scripts/ci/js_syntax.js`, W-JS-SYNTAX; 1,724 files pass) · `code-facts check` called a module worker a syntax error
  (`modeller/bonsai_kernel_worker.js`, `viewer/rvt_worker.js`): fixed (`ship.js` `syntaxOf`). W-RATCHET is red on main for four reported numbers
  of other lanes' app files: a row of `tests/known_red.json` now, with the values.
- **Guides realigned:** the Quick Start's steps 30 to 38 were out of date (three apps, 19 saved questions, one shared dictionary); corrected, four steps
  added (44 to 47: ask first, the business dictionary, the column hover, run + gate); the two JASAD guides carry every tool above.
  **The docs ARE published** (owner 2026-12-30: *"yes"*): 2026-12-30 05:08 UTC, from master `919c99f56`, gh-pages `f9c6f39d8`; `§GUARD result=PASS`
  live=1367 new=1367, canaries 200, both PDFs equal the checked ones. The guard first ABORTED on ONE page and its seven language copies,
  `JASAD_PROMPT/index.html` 115,378 → 98,886 B: this file, cut short on purpose that day; published with `ALLOW_SHRINK=1 paths=…` naming the eight.
  Fetched back: `/JASADQuickStart/` "in 47 steps" and step 44, `/JASADDeveloperGuide/` §4.6 and §5.7, `/JASADTechnicalGuide/` `CF_Says` and
  `CF_Concept`, `/JASAD_ROADMAP/` letter W3, `/JASAD_PROMPT/` this block. **One leftover:** the Quick Start's menu and tab title said "43 steps"
  (`mkdocs.yml`'s nav line; corrected on master with this line, it shows at the next publish).

**▶ NEXT SESSION, in order** (each a build spec in `prompts/JASAD_ROADMAP.md`; read that letter's STATUS first). Merges are bunched at the close.
1. **Check what the close left:** bim-ootb #4445 MERGED (main `a8f2dd5ef`; all three CI jobs green on its head); BIMCompiler #2243 (the guides) MERGED, and the one that
   carries this line. BIMCompiler #2170 (the twenty-eighth session's hand-over, never merged) is CLOSED: its text is in the archive. On the owner's machine:
   `~/bim-ootb` fast-forwarded to `a8f2dd5ef`, its dictionary rebuilt (now in its own folder under `~/.cache/bim_code_facts/<key>/`), the add-on installed again
   (he reloads the window: *Developer: Reload Window*). The session's worktrees are removed; branches `feat/jasad-s27-integration` and `feat/jasad-t0b-says` are
   merged (the nine slice branches of 2026-12-25 too: all inside the squash). **Proof of the merge:** 65 witnesses of the lane each run once on the merged tree,
   58 PASS, 3 INCONCLUSIVE by their own conditions, 4 red with a known cause each (two = the Check verb on a module worker, fixed and re-run PASS; one = the
   walkthrough before the page was on master, PASS after; W-RATCHET = red on main, a known-red row); the logs are in the lane's session cache
   (`~/.cache/jasad_s27/int/s29/`: `summary.all.txt`, `w/`, `last/`, `main/`).
   **Re-run on main itself, in the owner's checkout (`a8f2dd5ef`):** `§CODE_DICT_HOME … readers_through_one_function=15/15 red=5/5 verdict=PASS` ·
   `§ABOUT_W … says_same=5/5 says_real=1/1 … verdict=PASS` · `§CODE_DICT_CONCEPTS_W files=1 concepts=3 rows=31 … verdict=PASS` ·
   `§JS_SYNTAX_W planted=5/5 real_files=1724 real_modules=2 real_failed=0 red=1/1 verdict=PASS`; and the two answers a person would ask for:
   `code-facts about floor hole` → `says hole modeller/stair_geom.js`, `says stairHoles modeller/bonsai_kernel.js`; `code-facts q @concept room` → 14 rows.
2. **For the owner (ask once each, his words decide):** (a) done: the docs are published (above) · (b) **one prompt for typing**
   (the red1 shell forwards a word family to Code Facts, `code ad C_Order.DocStatus`; it changes the shell, shipped behaviour): asked 2026-12-24, not
   answered · (c) the roadmap's ⛔ list (G1 for `bump.js`, G3 a released add-on, G4, G5, K3) · (d) the films of 2026-12-24 are PROTOTYPES, not for upload
   until he says; `~/.cache/film_jasad_case` (306 MB) waits for his word to delete.
3. **Y2, promises as rows** (`CF_Promise`), and what is left of Y1 (CI checks the `§IMPACT_GATE` line; the count of known reds as a ratchet). With T1's
   facts, T0b's `says` and U1's concepts there are now three tables of "a named thing and its places": decide ONE reader shape before a fourth.
4. **Z, the model layer and the page** (measured 2026-12-25: 977 write calls in 100 files that no SQL string names; 300 undeclared pairs): Z1, then Z2.
   It is the largest hole left in "who writes table X" for the ERP.
5. **For the Modeller by hand:** a comment above the functions that have none (30 % of the Modeller's functions have one): `q @says` shows what is said; a reported
   ratchet on "functions with a comment above" per app is the small next step (not built: measure the noise first) · the typed-array / mesh writes are
   still in no row (honest limit).
6. **V2 rows 5, 6 and V4** (the Java link in a hover; a column named outside SQL: 262 places measured; `context` says which windows a file serves), then
   **lesson 11** ("Keep the old statement, then prove old equals new": a film + its exercise, hand band = exact input only).
7. **Older, small, re-measure first:** W-MANIFEST-ROUNDTRIP's claim C9 run whole reads INCONCLUSIVE (it should skip a file newer than the switch commit; as CI runs it: PASS) · R4, R7b · O3's next cuts (288) · O7b · B5, N3 · M2's findings, N1, N0, N4 · G2b's 15 saves that stay.

**Open with other lanes (told 2026-12-30).** The parity lane: the guard's ratchet names and baselines (`erp_engine_table_literals` 109,
`erp_engine_table_literals_uncited` 109, both gating; `// LEGACY: <Class>.java:<line>` or `// OURS: <why>` on the line classifies it), the first catch
above, `erp/create_from_statement.js` has no layer (a registered per-table form: the enum has no word for it), the start-up bytes · the Modeller lane: its
start-up bytes; T0b and `§JASAD` of `MODELLER_MASTER.md` · the rvt lane: U1 is in.
