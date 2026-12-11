# ⚠ DO NOT REMOVE — BROWSER BOOT WEIGHT: what every page open loads, and loading the rest on first use
Scope: `bim-ootb` `modeller/modeller.html` and `viewer/viewer.html` (ERP later). Measure first, then move scripts that a page open does not need to load-on-first-use, one at a time, each with a witness. **Read the log after every run.** Honour this block until the file is marked DONE.

**Why this file exists (owner, 2026-11-08):** *"recall related prompts/# on such sharding that keeps mem hog away from user browser, to see if it notes so for all tis scripts to also not hog browser … so we can assign a new session to that prompt."* Searched 2026-11-08: no prompt owns JS load weight. Neighbours, read but not duplicated:
| File | What it owns | What it does not |
|---|---|---|
| `docs/BrowserScaleBenchmark.md` | DATA memory: heap per million vertices, sql.js opening a whole DB, httpvfs range reads, evict-behind and chainage tiles as the growth path | scripts loaded at open |
| CLAUDE.md §PERF BUDGET | vertices, buffers, deltas, a `§` heap line after heavy passes | scripts |
| `prompts/VIEWER_FILE_SPLIT_PLAN.md`, `prompts/SCRIPT_LENGTH_REFACTOR_SEAMS.md` | splitting long files for maintainability; notes `navigate_find.js` is already lazy | load timing |
| `prompts/NEURO_SYMBOLIC_ORDER_CONTRACT.md` §14.6 | the case that started this: `bay_add.js` had been made eager by mistake and was put back to first use | anything wider |

## ▶ START HERE — measured 2026-11-08 at bim-ootb `origin/main` (static count of `<script src>` tags; nothing run in a browser)
| Page | Eager script tags | Own code | Libraries | The HTML page |
|---|---|---|---|---|
| `modeller/modeller.html` | 61 | 21,859 lines, 1,580 KB | 6,071 KB | 8,034 lines, 660 KB |
| `viewer/viewer.html` | 248 | 144,342 lines, 9,298 KB | 376 KB | 1,278 lines, 90 KB |
**Heaviest eager, Modeller:** `common/lib/web-ifc-api-iife.js` **5,941 KB** (the IFC parser), `disc_walker.js` 230, `dxf_import_ui.js` 135, `str_walker_outliner.js` 84, `viewer/lib/room_walker.js` 80, `routewalker.js` 77 KB.
**Heaviest eager, Viewer:** `cinema_path_editor.js` 300, `streaming.js` 292, `scene.js` 233, `schedule_author.js` 232, `maxq_start.js` 224, `fx_cinema_path_plan.js` 205, `tools.js` 205, `lib/chart.umd.min.js` 200, `sourced_light.js` 200, `panels.js` 172 KB.
**Loaders that already exist:** these files contain a `createElement('script')` loader, so each already loads *something* on first use. What each one loads was not checked, except two: `dxf_import_ui.js` loads the DXF2BIM modules (and `bay_add.js` for "Add a bay"), and `modeller.html` loads `bay_add.js` on the first block shift. Modeller: `dxf_import_ui.js`, `dxf_export_ui.js`, `dxf_meta_editor.js`, `edit_delta_ui.js`, `proj_order_ui.js`, `reg_report_ui.js`, `teams_embed.js`, `viewer_db_export.js`, `modeller.html`. Viewer: `find_ask.js`, `import.js`, `loader.js`, `main.js`, `nf_tree_lens.js`, `tm_gantt_edit.js`, `wh_walk.js`, `wing_2d.js`, `viewer.html`. `VIEWER_FILE_SPLIT_PLAN.md` records `navigate_find.js` as lazy. **Copy one of these, do not invent a second loader.**
**Not measured yet, do these first:** heap and parse time at open (`performance.memory`, a `§BOOT_WEIGHT` line); which eager scripts are *called* before the first user action; whether `web-ifc` is used at open at all.

## Rules
1. **Measure, then move one script per PR.** No batch moves: each move is its own witness and its own revert.
2. **A script stays eager if anything calls it before the first user action.** Prove that from a run (a `§` call log or a stub that throws if called early), never from reading names.
3. **Offline must keep working.** A lazy script must still be in `sw.js` `PRECACHE_ASSETS`, with `CACHE_VERSION` bumped in the same commit (`feedback_sw_version.md`).
4. **First use pays once and says so:** a `§…loaded on first use` line, and a loading status if the wait is noticeable.
5. **Tests are callers too.** A witness that reads a global right after Open will break; fix it to trigger the first use, as W-BLOCK-SHIFT Z1–Z2 do.
6. **Count it, do not guess it:** state lines and KB moved, and heap at open before and after (§PERF BUDGET).

## Witness to write first — W-BOOT-WEIGHT
Real Open of a resident in each page, no user action. Print `§BOOT_WEIGHT page= scripts= ownKB= libKB= heapMB= parseMs= calledBeforeFirstAction=[…]`. Each claim names its issue:
| Claim | Proves or disproves |
|---|---|
| The tag count and KB equal a static recount of the HTML | The census is wrong |
| Heap at open is printed, and is not null | "Lighter" is claimed without a number |
| Each lazy script is absent until its first use, then present, and the first use works | A lazy move broke the feature, or did not happen |
| Every lazy script is in `PRECACHE_ASSETS` | Offline broke |
| Falsifier: a lazy script restored to a tag must fail the absent-until-first-use claim | The witness cannot fail |

## Candidates, in the order to look (unverified until W-BOOT-WEIGHT says who is called at open)
1. **Modeller `web-ifc-api-iife.js`, 5.9 MB.** If only IFC import and export use it, it is most of the Modeller's open weight.
2. **Modeller walkers** (`disc_walker.js`, `routewalker.js`, `viewer/lib/room_walker.js`): needed only when a walk runs?
3. **Viewer film and cinema** (`cinema_path_editor.js`, `maxq_start.js`, `fx_cinema_path_plan.js`, `sourced_light.js`): needed only when a film or bake starts?
4. **Viewer `schedule_author.js` and `chart.umd.min.js`:** needed only when 4D or a chart opens?
5. ~~The edit report~~: owner chose first use, 2026-11-08. The two files (13.6 KB) load on the first committed grid move; the 46 lines of glue stay inline (NEURO_SYMBOLIC_ORDER_CONTRACT §15.2).

## Landmines
- `bim-ootb` Pages serves tracked files from `main`: what is committed is what users load (`AGENT_QUEUE.md` §PAGES-SERVES-THE-BRANCH).
- `sw.js` is the merge-conflict magnet: keep both precache additions, take the higher `CACHE_VERSION`.
- Work in a `/tmp/wt-*` worktree; the shared checkout is hook-blocked.
- Viewer witness fleet: check `prompts/WITNESS_INTERFACE_FRAMEWORK.md` §CRISIS before trusting a green run.

## Census 2026-11-08b — what each URL downloads at open, ERP pages added (static, bim-ootb `origin/main` @ `4a070856`)
Method: every `<script src>` and stylesheet in the page (HTML comments stripped), read with `git show`, plus the page itself; "network" = each file gzip -6, which is roughly what Pages sends. Nothing run in a browser, so this is what is **loaded**, not what is **called**.
| Page | Files | Code as stored | Network (gzip) | Data fetched at open |
|---|---|---|---|---|
| `erp/idempiere.html` | 204 | 4.49 MB | 1.37 MB | **`ad_seed.db` 25.9 MB (6.8 MB gzip)**, `sqljs/sql-wasm.wasm` 0.6 MB |
| `viewer/viewer.html` | 250 | 9.54 MB | 3.21 MB | the building's DB (not counted) |
| `modeller/modeller.html` | 60 | 8.11 MB | 1.25 MB | — (5.9 MB of the code is `web-ifc-api-iife.js`) |
| `erp/glassbowl.html` | 20 | 1.08 MB | 0.31 MB | |
| `erp/genesis.html` | 14 | 0.74 MB | 0.20 MB | |
| `erp/erp.html` | 13 | 0.30 MB | 0.10 MB | |
| `erp/till.html` | 19 | 0.26 MB | 0.09 MB | |
| `index.html` | 13 | 0.24 MB | 0.08 MB | |
| `erp/kitchen.html` | 5 | 0.03 MB | 0.01 MB | |
Lens pages (`kanban_lens`, `pivot_lens`, `chat_lens`, `borrower`, `branch_admin`) are 2–9 scripts, under 0.15 MB each.

**Findings:**
1. **The small ERP pages are already split well:** each URL loads only its own scripts. Owner, 2026-11-08: still OK, leave it.
2. **`erp/idempiere.html`: the weight is data, not code.** Every open reads the whole `ad_seed.db` into sql.js memory (`erp/idempiere.html:1139`; first visit from the network, later visits from IndexedDB `erp_cache`, still opened whole). Its code is 203 tags with no `defer`/`async`: `erp/` 112 files 3,002 KB, `erp/processes/` 52 files 458 KB, `erp/callouts/` 28 files 358 KB. Processes and callouts run only when a user starts that process or edits that field, so they are the first-use group if this is ever picked up. `plugin_registry.js` already loads on first use, so copy it.
3. **Modeller `web-ifc-api-iife.js` (candidate 1), read from code, not proved by a run:** every main-page caller uses it inside an action: export (`modeller/bonsai_ifc.js:76` `_init`), regulatory report (`reg_report_ui.js:108`), DXF export, viewer-DB export. Opening an IFC file does not need the page tag (`modeller.html:254`), because `ifc_open_worker.js:7` loads its own copy with `importScripts`. Already in `modeller/sw.js:31` precache. Caller that would break: `modeller/tests/witness_ifc_export_seed.js:48` reads `window.WebIFC` straight after Open (Rule 5).

## STATUS
2026-11-08: file written, census above. Nothing moved beyond `bay_add.js`. W-BOOT-WEIGHT not written.
2026-11-08b: ERP pages counted (§Census 2026-11-08b). Owner: findings recorded, work left as it is for now. Nothing moved.

## §MEASURED 2026-12-12 — Modeller, a real page run (first run of this file's census; owner: "check again, how heavy the code can get on the browser")
Probe `~/.cache/author_feas/boot/boot_probe.js` (bim-ootb main `f27d8028`, headless, harness server = no gzip, so sizes are decoded bytes;
gzip from the static count). Logs `~/.cache/author_feas/boot/{Duplex,Terminal}.log`.
| | JS files | JS | wasm (page) | JS heap (GC'd) | script time |
|---|---|---|---|---|---|
| bare page open | 73 | 8.66 MB (static count 7.9 MB, **1.16 MB gzip**) | sql-wasm 0.6 MB | **11.2 MB** | 52–645 ms (two runs) |
| + open Duplex | +5 lazy (kernel worker + `lib/kernel` glue, 152 KB) | | OCCT loads inside the worker, on first geometry use | 15.9 MB | — |
| + open Terminal | +0 | | (no worker op) | **177 MB** (geometry data, not code) | 3.9 s open |
| one GEOM_MOVE | | | | | Duplex 21 ms · Terminal 372 ms |
- **Code is not what makes an edit slow:** code + framework ≈ 11 MB of heap; Terminal's 177 MB is model data. Terminal's 372 ms per edit is
  the per-commit listeners + op-list re-read (MODELLER_MASTER START HERE 2026-12-12, item 1), not code size.
- **Already lazy:** the OCCT kernel (worker + `occt-wasm.wasm` **21.5 MB**) starts on first geometry use; DXF2BIM modules via `dxf_import_ui.js`;
  `bay_add.js`. **But `modeller/sw.js` PRECACHES `occt-wasm.wasm`** (and web-ifc), so a first visit downloads ~30 MB in the background.
- **Still eager, used only inside actions:** `web-ifc-api-iife.js` 5.9 MB (68% of eager JS; export / reg report / DXF export / viewer-DB
  export — §Census finding 3, caller to fix first: `witness_ifc_export_seed.js:48`), walkers `disc_walker.js` 301 KB + `routewalker.js`
  77 + `room_walker.js` 81 (only when a walk runs), `dxf_import_ui.js` 138 KB.
- **Proposed order (one PR each, witness first, nothing moved yet):** (1) `web-ifc-api-iife.js` to load-on-first-use → eager JS 8.7 → ~2.7 MB
  [E]; (2) walkers to load-on-first-use; (3) OCCT/web-ifc from PRECACHE to cache-on-first-use (first visit ~30 MB → ~1.2 MB gzip [E]);
  (4) rule for new Modeller features: a feature module is lazy unless the page open needs it (copy an existing loader, `dxf_import_ui.js`).
