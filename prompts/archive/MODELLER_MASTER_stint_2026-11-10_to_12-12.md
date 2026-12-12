<!-- Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com> · SPDX-License-Identifier: MIT -->
# ARCHIVE — MODELLER_MASTER resume blocks, 2026-11-10 → 2026-12-12 (verbatim)

> Moved here VERBATIM on 2026-12-12 when `prompts/MODELLER_MASTER.md` ▶ START HERE was consolidated (owner: *"Consolidate the prompt
> from stale information"*). What still stands is carried in that START HERE; read this file only for history or a detail it points to.
> Blocks, newest first: START HERE 2026-12-12 (+ handoffs 12-12b, 12-12c) · §RESUME 2026-12-11 · §AUTHOR-FEASIBILITY RESULT 2026-12-11 ·
> §DONE 2026-12-11 · §NEXT 2026-12-11 · §RESUME 2026-12-02 · START HERE 2026-11-10.

## ▶ START HERE — §RESUME 2026-12-12 for "resume modeller" (topmost; the 2026-12-11 block below is its history)
**Done 2026-12-11/12 — the edit path is no longer O(history)** (owner: *"Why can't it fold as we understand event sourcing?"* → spec → *"do the rest in this session"*). Spec + every RESULT: bim-ootb `prompts/SPEC_INCREMENTAL_FOLD.md` (§2 V-INCR, §3 F-INCR, §3.5 F0, §3.7 step 4, §5 links, §6 reload). All merged, verified live (modeller sw v380):
| PR | what | witness |
|---|---|---|
| #3940 | re-fold frees removed meshes; back-first clear | W-FOLD-GPU 5/0 (Duplex GPU geometries flat, was +784 / 3 re-folds; Terminal clear 504 → 42 ms) |
| #3944 | a commit checks only new rows; idle full check | W-VERIFY-INCR 17/0 (Terminal verify 2 s → 8 ms) |
| #3943 | edit re-derives only touched host inserts | W-FOLD-INCR-PARITY (per-fid identical to a full replay; red control fails) |
| #3946/#3947 | worker path incremental, seed cache, per-wall cut-move keys; kernel fix `§GTRSF-COPY` (grid stretch of a displayed solid kept the old mesh, pre-existing) | parity vs COLD-cache replay Duplex/SampleCastle 39/0; W-E2E-SEL-TINT-REFOLD 9/0 (was 7/2) |
| #3945/#3948/#3949 | one relation index; host move writes 1 row, doors ride (`ride:'derived'`); `GEOM_LINK`/`GEOM_UNLINK` from copy-into-wall + paste | W-LINKS-INDEX 8/0, W-LINK-RIDE 8/0 (old logs fold identically; red fails), W-LINK-ROWS 13/0 |
| #3950 | reload/import draws the same scene (Duplex cause from #3926; a Clinic empty-scene case from #3943, both fixed); Native .db export carries its meshes (Duplex 180 KB → 2.7 MB) | W-RELOAD-FOLD 6/0 (main 0/5) |
**Measured end to end** (probe `scripts/modeller_probe/author_feasibility_probe.js` lineage; logs `~/.cache/author_feas/final/`), one GEOM_MOVE commit, wall time:
| building | 2026-12-11 morning | now |
|---|---|---|
| Duplex (233 ops) | 1.46–1.63 s | **17 ms** (door slide 4.8 s → 0.24 s; cut a new wall 1.6 s → 20 ms) |
| SampleCastle (3,296) | 1.9–2.0 s | **125 ms** (draw a wall 3.3 s → 125 ms) |
| Terminal (35,553) | 4.7–7.1 s | **0.55–0.59 s** (fold 20 ms) |
**▶ HANDOFF 2026-12-12c — READ THIS FIRST (supersedes 12-12b below for status; 12-12b's notes still stand).**
**Film: "Revit — The Long March"** — script `prompts/FILM_REVIT_LONG_MARCH.md` (opening: PD Commons stills, Laozi line, title, owner's
line 3; teaser on **Hospital**: draw a wall snapping to its outline + slide a wall whose doors ride). Claims must match bim-ootb
`prompts/SPEC_DESIGNER_PARITY.md` §6 (claim list + must-NOT-claim list). Strategy amended (owner): drawing is in scope (§STRATEGY above).
| gate | state |
|---|---|
| (a) Terminal edit ≤ ~0.2 s | ✅ #3969: 95–196 ms per edit (first edit after Open 601 ms: outline rebuild of a big element + ledger first load — named levers in SPEC_INCREMENTAL_FOLD §8.4; film: one warm-up edit off camera) |
| (b) fast first open | ✅ #3965 lazy web-ifc (eager JS 8.7 → 2.7 MB); owner kept walkers eager + "one visit = whole Modeller offline" (BROWSER_BOOT_WEIGHT.md) |
| (c) §1 draw walls (line/polyline/rect/arc) | ✅ #3968 W-WALL-DRAW 23/0 (+ export placement fix X0; doors into drawn walls) |
| (c) §3 change a dimension (`h=3.2` → 1 row, door stays) | ✅ #3970 W-PARAM-EDIT 37/0 |
| (c) §2 floors / ceilings / roofs (GEOM_SLAB / GEOM_ROOF) | 🔨 **PR #3971 OPEN** (CI green, DIRTY vs main at handoff) — builder was merging main; branch `feat/designer-slab`, worktrees `/tmp/wt-ootb-slab*` |
| (c) §4 types (one row, every instance follows) | 🔨 **PR #3972 OPEN**, branch `feat/designer-type`, worktrees `/tmp/wt-ootb-type*` |
| (c) §5 palette from the user's own models (5a extractor half + 5b palette), §6 W-DESIGNER-CHAIN film witness | next |
**First thing next session:** check #3971 / #3972 (`gh pr view <n> -R red1oon/bim-ootb --json state,mergeStateStatus`). If MERGED: verify live + read their RESULT in SPEC_DESIGNER_PARITY.md. If still OPEN and no builder is active (no live process in those worktrees: `for p in /proc/[0-9]*; do readlink -f $p/cwd; done | grep wt-ootb-`), finish them from their branches (merge origin/main, re-run their witnesses, push). Then §5a + §5b (≤ 2 builders), then §6, then record the film.
**Also live today:** delete-host (#3959), nightly triage (1 of 17 ours, fixed #3964; ledger BIMCompiler #1879), Hospital teaser measured (opens 24 s, 7,362 elements, 301 walls hosting 506 doors/windows).
**Film limits found while building:** draw film walls as ONE closed chain (overlapping walls from separate gestures fail Save); no doors in oblique drawn walls; no storey picker (walls at z=0).

**▶ HANDOFF 2026-12-12b (session closed here; read this first):**
- **In flight at close:** §7 DELETE-HOST (owner: *"Go with the crowd"*: deleting a wall deletes its doors/windows + holes, ONE undo,
  toast with counts + Undo, no dialog) — a builder was running on bim-ootb branch `feat/delete-host`. First check its PR
  (`gh pr list -R red1oon/bim-ootb --head feat/delete-host --state all`), verify merged + live + W-DELETE-HOST (RED on main), spec
  `SPEC_INCREMENTAL_FOLD.md` §7.
- **Approved next (owner: "go ahead with the lazy-load moves after that"), one PR each, witness first:** BIMCompiler
  `BROWSER_BOOT_WEIGHT.md` §MEASURED 2026-12-12 (#1870): (1) `web-ifc-api-iife.js` 5.9 MB to load-on-first-use (fix
  `witness_ifc_export_seed.js:48` first); (2) walkers to first use; (3) OCCT 21.5 MB + web-ifc from PRECACHE to cache-on-first-use;
  (4) rule: new Modeller features lazy unless the page open needs them.
- **Parked (owner: "implement later, critical path is the TOP challenge"):** bim-ootb `prompts/SPEC_MODELLER_WORKING_LOD.md` (#3961):
  boxes far away while working, LOD400 where the user works and for every full render (owner's clarified rule, memory
  `feedback_no_cubes_render_gate`); step 0 = measure the Modeller frame time.
- **Estimate vs an installed app at parity** (owner asked; [E] = estimate, no installed app publishes comparable numbers): small/medium
  models (≤ ~5k elements) feel like an installed app now (edits 17–125 ms measured); large (35k) ~0.2 s after item 1 below [E];
  **the real gap is very large models (100k+)**: one tab ≈ 4 GB, the Modeller holds ~0.17 GB / M verts [E, Viewer fit] → trouble
  near ~2× Terminal; closing it = streaming/eviction in the Modeller (perf lane §MODELLER-MEM). Code is not the weight: page open
  8.7 MB JS / 11 MB heap; Terminal open 177 MB heap of model data.
- **Film readiness (owner: "how much more before a good groundbreaking film?")** — see the answer recorded under this block's next item.
**Next, in order:**
1. **Terminal's remaining ~0.59 s** (`§AF-REST`, measured): `bonsai:oplog` listeners 227 ms (Outliner/history repaint on every commit), re-reading all op rows after a commit (`_geomOps` memo dropped) 127 ms, sign+verify+fold+save ~50 ms, ~190 ms not yet attributed. Levers: append new rows to the op cache instead of a full re-read; listeners update only what the commit touched. Measure each listener first.
2. **⛔ Owner question:** deleting a wall now undoes its derived moves, so its doors return to where they were before the wall moved (main: they stayed). Revit deletes hosted doors with the wall. Which?
3. Not yet derived (still write rider rows): slide, grid stretch, room move, bay-add. Types (`GEOM_TYPE_OVERRIDE`, spec §4 B) not built: needs its own spec section first.
4. Pre-existing reds left for their owners: W-E2E-TERMINAL-OPEN 2/5 (headless Open never starts), W-E2E-EXPORT-DB 4/2 (menu now 8 rows; log read too early), W-CLIPBOARD-KEYS K1. Known flake: on a loaded machine an Open can seed 0 ops for minutes (settle on the scene mesh count, not `oplog.length`).
5. **Film gate (owner 2026-12-12):** the film is ready when (a) item 1 lands (Terminal edit ≤ ~0.2 s), (b) lazy-load (1)–(3) land (fast
   first open), (c) TOP's Designer headline gestures exist on OUR terms: wall by line + floor/roof as classed ops exported with their
   IFC class (today every sketched solid exports as IfcWall), and "edit the type, every instance follows" as ONE row (spec §4 B
   GEOM_TYPE_OVERRIDE, needs its own spec first; the owner has not yet ruled §AUTHOR-FEASIBILITY's strategy question — ask before (c)).
   Already film-worthy today: 17 ms edits, doors riding walls, one-row history, signed undo, offline, copy-into-wall, BCF import,
   source-shape export. Film rules: FILM_NARRATION.md PLAYBOOK, split screen + real key sounds.
   **(c) SPEC WRITTEN 2026-12-12** (owner: *"Main excitement is towards a film to declare we have great parity"* = go-ahead): bim-ootb `prompts/SPEC_DESIGNER_PARITY.md` (bim-ootb #3966) — GEOM_WALL / SLAB / ROOF, GEOM_PARAM, types as one row, palette from the user's IFC, film claims F1–F11; one owner question (§8: does (c) amend §STRATEGY's out-of-scope line?).
6. Then the queue below (§IFC-EXPORT-DEPTH, §SLOPE-HANDLES, row-14 rebind); §TOP-PARITY BIG PICTURE says the remaining parity risk is the Modeller canvas memory/draws at 30K+ (perf lane §MODELLER-MEM).

## ▶ §RESUME 2026-12-11 (superseded by 2026-12-12 above) for "resume modeller" (topmost; supersedes the §NEXT 2026-12-11 queue note below, which is DONE)
**Live at close (modeller sw v370, viewer sw v1989), each re-run by the coordinator on main:**
- §EXPORT-SHAPE (#3920): opened elements export with their source shape, openings and fills.
- Slide real walls on Duplex 36/36 (#3926) and SampleCastle (#3928).
- Insert-with-opening, the "Copy into wall" button (#3929).
- BCF import in the Viewer (#3925).
Details: §DONE 2026-12-11 and §EXPORT-SHAPE RESULT below.
**TOP score now:** 16 HAVE / 10 PARTIAL / 1 NONE / 6 NOT-OURS of 33 (was 14/12/1/6). A2 (door into a wall at a picked point) and C3 (BCF) moved to HAVE. Table: §TOP-STUDY RESULT.
**Next, in this order (owner may override):**
0. ✅ **DONE 2026-12-11, read §AUTHOR-FEASIBILITY RESULT below (awaits the owner's ruling).** **§AUTHOR-FEASIBILITY: EXPLORATION, owner 2026-12-11** (*"We are exploring the possibility and see if our PWA can bear"*). Can our PWA carry Designer/Revit-class FROM-SCRATCH authoring: walls (line/rect/arc), floors, ceilings, roofs, types/families with "edit the type, every instance follows"?
   - **WHY (owner, same day):** *"many quarters are making inroads though we got our strategy but that steep wall if we scaled it, we level the field"*. Several players (TOP Designer, Chili3D, others) are moving into browser authoring. From-scratch authoring is the steep wall: if our PWA can get over it, the field is level. So the study measures HOW HIGH the wall is and WHAT it takes to get over it, not only whether it exists.
   - **§STRATEGY-ASSEMBLE-HANDOFF is NOT changed by this.** The study measures and builds nothing; the owner decides after reading the result.
   - **Reference behaviour, clean room only:** TOP Designer (§TOP-STUDY RESULT rows A1–A6), Chili3D (AGPL: public docs and demos only, never its code), Revit authoring.
   - **Measure, in our own code (kernel = OCCT in WASM + planegcs, `modeller/bonsai_kernel_worker.js`):**
     - (a) **Gesture → op inventory:** for each Designer gesture, which GEOM_* ops already exist with a witness, and which are missing. Every row cites file:line.
     - (b) **Regeneration, the likely ceiling:** time of ONE edit's re-fold as a function of op-log length, on Duplex (~200 ops), SampleCastle and Terminal (35,552 ops). Is there any dependency-scoped (incremental) re-fold, or always the whole log? Known warning: a Duplex slide re-folds in about 5.5 s because a GEOM_CUT_MOVE re-keys all 36 cuts. Interactive authoring needs an edit to land in about 0.1 s.
     - (c) **Type/family cost:** change K instances at once (existing ops: library insert of K copies, then one shared edit) and measure the re-fold for K = 10 / 100 / 1,000.
     - (d) **Memory:** read the heap from the perf lane's `§MEM_LEDGER`, the ONE owner (`BROWSER_SCALE_GROWTH.md`); call it, don't re-derive it.
     - (e) **Save cost vs op-log size:** KRN_PERSIST rewrites the whole DB today.
   - **Output:** `§AUTHOR-FEASIBILITY RESULT <date>`, one table per gesture: BEARS / BEARS-WITH-WORK (name the lever) / DOES-NOT-BEAR (name the limit), with the numbers. Then at most three levers, ranked. The owner then rules on the strategy.
0b. **§INCREMENTAL-FOLD: SPEC WRITTEN 2026-12-11** (owner: *"Why must it recall its whole history during an edit? Why can't it fold as we understand event sourcing?"* → *"yes, spec both levers and explore ways to manage ops on canvas"*). Spec: bim-ootb `prompts/SPEC_INCREMENTAL_FOLD.md` (bim-ootb #3935). V-INCR = a commit checks only new rows (full check on open/reload/import/export + idle). F-INCR = each row names the features it touches; an edit re-derives only those; the full replay stays as the parity oracle (W-FOLD-INCR-PARITY). Measured defects riding along: removed meshes never disposed (Duplex +784 GPU geometries after 3 re-folds), front-first group clear (Terminal 504 ms vs 37 ms back-first), 35,552 materials on Terminal (one per mesh). §4 exploration A/B/C: per-feature projection; links as rows (host moves, its doors follow); view state off the meshes (perf lane's). **✅ Owner ruled (B) 2026-12-11: "should be": relations as link rows, rides derived on screen. Spec §5 of the same file (bim-ootb #3936): one relation index (extracted `rel_fills_host` + `GEOM_LINK`/`GEOM_UNLINK` rows), host moves carry `ride:'derived'` so old logs fold unchanged, witnesses L1–L7. Found: pasted/copied door-in-wall relations live only in page memory (`_publishCopies`); L5 measures whether a reload keeps them.** Build order in the spec §3.7: V-INCR first. Probe: `scripts/modeller_probe/incr_fold_prespec_probe.js`.
1. **Queue (b) §IFC-EXPORT-DEPTH:** storeys, Psets and materials in the IFC export. The witness already exists: W-EXPORT-ROUNDTRIP claims C3 (storeys 0 of N), C4 `element_pset_common` (0 of N) and C9c materials. Spec in bim-ootb `prompts/MODELLER_EXPORT_ROUNDTRIP.md`; writer `modeller/bonsai_ifc.js`. Measure first, red control, then code.
2. **Queue (e) §SLOPE-HANDLES**, then (f) row-14 catalog rebind (§STRATEGY queue).
3. **Follow-ups left by today's agents** (§DONE list):
   - re-exporting an imported BCF issue drops its title and comments;
   - the Modeller BCF export writes three.js coordinates;
   - Duplex slide re-fold takes about 5.5 s;
   - reloading or sliding an inserted copy is not covered;
   - grid-stretch hole riders are unverified.
4. **TOP proposals not in this lane** (owner 2026-12-11: *"that is our lane not perf"*: the Modeller lane follows TOP's DESIGNER rows, item 0):
   - 3 (author on every op) belongs to the team-relay security lane (§S11-HANDOFF).
   - 4 (scale): handed to the perf lane on 2026-12-11 (message sent to the live 'resume perf' session; its file `BROWSER_SCALE_GROWTH.md` is the one owner). **Do not start a scale study here.**
   - 5 (IDS in the app) fits after item 1: an IDS checks what we hand off.
**Hard-won how-to (2026-12-11, each cost a rerun):**
- **web-ifc 0.0.77:** the page's bundled build rejects raw `{type,value}` leaves that the node build accepts. Write copied lines through `WebIFC.FromRawLineData[schema][type](ARGS)` + `WriteLine`; it takes the argument list, not the raw line. Text reals become numbers.
- **Copied geometry needs the source's angle unit:** both public sources state DEGREE.
- **A seed op's `outputGuid` is not the element GlobalId:** use `window.__arcGuidByFid` / `__arcFidByGuid`.
- **A new importScripts/import is an order-forcing edge:** `gen_manifest --check` then reads DEPS_REVIEW_STALE until the owner re-confirms (rule B1-Q3, ask in one message, cite file:line). A boot `<script>` tag or a lazy row is not one.
- **The CI lint gate is `npx eslint viewer modeller`:** `common/` already holds about 279 errors on main.
- **The Pages deploy can time out in `syncing_files`:** `gh run rerun <id> --failed` once. Pages serves MINIFIED JS: compare live bytes against `scripts/minify_pages.js` output, or grep for a marker.
- **Parallel builders share one browser lock:** `flock /tmp/claude-1000/s/<session>/scratchpad/browser.lock node <witness>`. Browser witnesses must run alone.

## ▶ §AUTHOR-FEASIBILITY RESULT 2026-12-11 — measured; nothing in the app was changed
**Short answer: drawing BEARS on a small model; editing a 3k+ op model DOES NOT BEAR today. The ceiling is not OCCT: it is three whole-log passes on every edit, each fixable.**
**Method.** Real Open path (bim-ootb `modeller/tests/e2e_harness.js`, headless, swiftshader = CPU), bim-ootb main `8ba2d4ca`. Timers are wrappers around the page's own functions (`KernelOps.commitGroup` = sign, `KernelOps.verifyChain` = verify, `Bonsai.foldChainToScene` = re-fold, `Bonsai._foldChain` = worker round trip, `library.foldInsert`, `oplog._save`); worker internals are not timed. Ranges = 2–3 runs. Probe: `scripts/modeller_probe/author_feasibility_probe.js`; logs: `~/.cache/author_feas/*.log` (`§AF-*` lines). Interactive target: an edit lands in about 0.1 s.

**(b) One edit (GEOM_MOVE on one element), warm:**
| building | ops | edit wall | verify | re-fold | worker part | insert fold | save |
|---|---|---|---|---|---|---|---|
| Duplex | 233 | 1.46–1.63 s | 12–16 ms | 1.37–1.53 s | 1.36–1.51 s | 2–4 ms | 3–5 ms |
| SampleCastle | 3,296 | 1.9–2.0 s | 1.18–1.20 s | 142–188 ms | 1 ms | 25–29 ms | 43–46 ms |
| Terminal | 35,553 | 4.7–7.1 s | 1.75–2.09 s | 2.4–4.1 s | 0 ms (1.8 s once: cold OCCT start) | 100–163 ms | 10–14 ms |
- **The worker cache works:** every warm fold logged `rebuilt=0 tess=0` (all hits). OCCT is not the cost.
- **Re-fold is linear in log length:** warm prefix folds, Terminal 8,888 / 17,776 / 35,552 ops → 723 / 1,171 / 2,402 ms (~65 µs per op); SampleCastle 824 / 1,648 / 3,295 → 46 / 66 / 129 ms. Insert folding is only 100–250 ms of Terminal's 2.4–4.1 s; the rest is clearing and rebuilding every scene mesh (`bonsai_kernel.js:355` "replay = clear then re-fold").
- **Verify is whole-chain on every commit** (`bonsai_oplog.js` `commit` / `commitGesture` call `verifyChain(db)`, which re-hashes every row): 1.2 s of SampleCastle's 2.0 s, 1.75–4.8 s on Terminal.
- **Duplex's 1.4 s is the layered-wall seeds,** by elimination: 18 multi-layer hosts, 2,248 triangles, re-sewn into solids on every fold (`bonsai_kernel_worker.js` seedLayers loop, before the cache lookup at the op loop). A worker call with the seeds and no ops took 5.7 s; a full fold with 0 rebuilt / 0 tessellated still takes 1.4 s; SampleCastle (box seed only) takes 1 ms in the worker.

**Draw a NEW wall** (sketch → `GEOM_EXTRUDE_POLY`, optimistic append, no re-fold): Duplex **39–59 ms (BEARS)**; SampleCastle 3.3–3.7 s (verify 1.5–2.8 s); Terminal 1.8–4.3 s (verify 1.3–3.9 s). Cutting that wall (non-leaf, full re-fold): Duplex 1.6 s, SampleCastle 6.5 s, Terminal 6.6 s.

**(c) "Edit the type" = K instances of one real element (K `GEOM_INSERT` copies, then one gesture of K `GEOM_MOVE`):**
| building | K=10 insert / edit-all | K=100 | K=1000 |
|---|---|---|---|
| Duplex | 1.48 / 1.46 s | 1.65 / 1.67 s | 2.01 / 2.31 s |
| SampleCastle | 1.20 / 1.15 s | 1.26 / 1.13 s | 1.97 / 1.85 s |
| Terminal | 6.4 / 6.7 s | 6.3 / 8.1 s | 7.2 / 9.0 s |
- K itself is cheap (sign ~0.15–0.2 ms per row; verify grows). The per-edit base cost above dominates.
- There is **no type entity**: a type edit writes K rows (1,000 rows per edit at K=1000), and **no instancing**: each copy gets its own vertex buffer (Terminal K=1000: scene vertices 9,653,384 → 10,497,584).

**(d) Memory: BLOCKED on its owner.** The Modeller has no `§MEM_LEDGER` (queued as `BROWSER_SCALE_GROWTH.md` §MODELLER-MEM). The probe's GC'd JS heap (`Runtime.getHeapUsage`) leaves out ArrayBuffer storage, so it does not count geometry: not quoted as memory.

**(e) Save:** a whole-DB export on every commit (`bonsai_oplog.js` `_save` → `db.export()`). Duplex 180 KB, export 1 ms, save 2–5 ms (localStorage); SampleCastle 2.4 MB, 2 ms / 37–46 ms (one 1.49 s outlier); Terminal 25.6 MB, export 25 ms, sync part 10–19 ms, then **IndexedDB** (localStorage quota exceeded, logged). The async IndexedDB write was not timed. Not the ceiling today.

**(a) Gesture → op inventory** (bim-ootb main `8ba2d4ca`):
| Designer gesture | ours today | verdict |
|---|---|---|
| Wall by line (centre line, thickness, height) | none; the sketch draws a closed footprint → `GEOM_EXTRUDE_POLY` (`bonsai_sketch.js:306`) | BEARS-WITH-WORK: line+thickness → footprint, a small op |
| Wall by rectangle | 4-point footprint → `GEOM_EXTRUDE_POLY` (`bonsai_sketch.js:354`); exports as IfcWall (`bonsai_ifc.js:319-328`) | BEARS |
| Wall by arc | `profile.arc` is a closed pie SECTOR, not a curved wall band (`bonsai_kernel_worker.js:54-60`); arc export skipped (`bonsai_ifc.js:321`) | BEARS-WITH-WORK: an annular arc profile + its export |
| Floor / ceiling | same `GEOM_EXTRUDE_POLY`, but EVERY one exports as IfcWall (`bonsai_ifc.js:3`, `:319-328`) | BEARS-WITH-WORK: a class on the op |
| Roof | `GEOM_LOFT` / `GEOM_DRAFT` exist; no roof tool | BEARS-WITH-WORK |
| Door into a wall at a picked point | "Copy into wall", #3929 (`bonsai_itemdrag.js:504`) | BEARS |
| Change a dimension after placing (wall height 3 → 3.2) | none: op rows are immutable and only MOVE/ROTATE/CUT_MOVE/CUT_RESIZE override them; `GEOM_SCALE` on a solid is a no-op (`bonsai_kernel_worker.js:689-697`) | DOES-NOT-BEAR today: needs a "parameter override" op class |
| Edit the type, every instance follows | no type entity; nearest is `GEOM_ARRAY` with formula, B-rep parents only (`bonsai_kernel_worker.js:636-668`) | BEARS-WITH-WORK: one type-override row, not K rows |
| Wall joins / corner clean-up | no op among the 26 GEOM_* names | DOES-NOT-BEAR today |

**Levers, ranked (each names the measured share it removes):**
1. **Verify only the rows added since the last verified tip** (commit / commitGesture); keep the full chain check on open and import. Removes 1.2 of 2.0 s on SampleCastle and 1.3–4.8 s on Terminal; also fixes the slow wall draw.
2. **Scene diff instead of clear-and-rebuild:** keep the mesh of every feature whose op hash and net move did not change (`bonsai_kernel.js:355`). Removes most of Terminal's 2.4–4.1 s (insert folding itself is 0.1–0.25 s).
3. **Cache the layered-wall seeds by content** in the worker, as the ops already are. Removes Duplex's ~1.4 s per fold.
After all three, what is left per edit is O(N) insert folding (≤0.25 s at 35k ops) plus save. A projection, not measured: likely 0.1–0.3 s on Terminal. Then the missing ops in (a), parameter override and type, are modelling work, not a performance wall.
**Owner rules on the strategy (§STRATEGY-ASSEMBLE-HANDOFF unchanged until then).**

**Prior art (owner asked, 2026-12-11: "is there prior art of an authoring modeller done as PWA?"), web search, not exhaustive:** no shipped BIM *authoring* tool was found that is an installable, offline PWA. Browser authoring exists but is cloud-first: Snaptrude, Arcol, Qonic (Qonic also ships a native app); none documents offline editing. Chili3D (AGPL, OCCT in WASM + three.js, alpha) saves to browser storage; no service worker or manifest found. Offline PWAs found are viewers (Bimlyte; Autodesk APS viewer PWA blog, 2019). ModelMaker's web viewer runs offline, but its authoring is server-side IfcOpenShell. Our own `BIM_Modeller_OOTB` page appears in the results.

## ▶ §DONE 2026-12-11 (later the same day; two dedicated Opus agents, owner-allowed, results re-run by the coordinator on main)
All live (modeller sw v370, viewer sw v1989). Specs + results: bim-ootb `prompts/SPEC_DAGEVU_SLIDE.md` §7 / §7b / §8, and `prompts/BCF_IMPORT.md`.
- **(a) Slide real walls on Duplex**, #3926: 36 of 36 openings slideable on 18 hosts. W-SLIDE-REAL-WALL Duplex 9/0/1 (W8 INCONCLUSIVE: empty population), re-run on main. W-E2E-SLIDE-REAL Duplex 8/0, also on the live page.
  - New rule **M6**: all 18 Duplex hosts are multi-layer walls, so the uncut body is sliced into the shipped layer slabs (`slide_host_layers`, 78 rows), never an envelope.
  - Fixed: 7 of 36 windows carried a neighbour's hole (`§SLIDE-OWN-CUT`).
  - Cost: a slide drag re-folds in about 5.5 s (a GEOM_CUT_MOVE re-keys all 36 cuts). Not changed.
- **(a) Slide real walls on SampleCastle**, #3928: W-SLIDE-REAL-WALL 8/0/2 (2 INCONCLUSIVE: empty populations); e2e 8/0, also live.
  - The "5 slideable" figure was 0 under the old generator. New rule **M7**: a shrunk face is allowed only where the wall's own opening reaches it. The generator also no longer crashes on void-consumed hosts.
- **(d) Insert-with-opening**, #3929: select a door/window, click "Copy into wall" (`#b-insopen`), click a wall. That writes GEOM_INSERT copy + GEOM_CUT as ONE gesture.
  - W-INSERT-OPENING 5/0 and W-E2E-INSERT-OPENING 7/0, re-run on main.
  - The export gains +1 IfcOpeningElement / IfcRelVoidsElement / IfcRelFillsElement.
  - Clicking a slab is refused (`target-not-wall`).
- **BCF import** (TOP proposal 2), #3925: Viewer Issues panel → "Import BCF".
  - Round trip 21/21 (Viewer) and 7/7 (Modeller) fields; buildingSMART CC BY-ND test files parse in full, with 0 of 7 foreign GUIDs resolved (correct).
  - 3 of 3 red controls; the real-page arm restores the camera to 0.0003 mm. W-BCF-IMPORT 15/0, re-run on main.
  - Also fixed the Viewer's BCF EXPORT, which wrote three.js coordinates under an IFC "up" (other tools would have misplaced the camera).
- **The generator** `scripts/gen_slide_host_patch.py` gains M6/M7 and the crash fix in this same PR. The script that wrote the shipped patch is byte-identical to the committed one, and all 132 generated rows are present in bim-ootb `modeller/patches/Duplex_ARC.db.sql`.
**Open follow-ups (from the agents, not done):**
- A grid stretch's 18 hole riders landing on their doors: unverified.
- Reloading or sliding an inserted copy: out of scope, written in §8.
- Re-exporting an imported BCF issue loses its title and comments.
- BCF clipping planes and colouring are not read.
- The Modeller's BCF export still writes three.js coordinates; W-E2E-BCF B4 asserts that today.
- `witness_modeller_pill_verbs.js` and `witness_arc_editable_smoke.js` need `playwright` (not installed).
**Next from §TOP-STUDY, owner to pick:** proposal 3 (author on every op → the team-relay security lane), 4 (scale measurement), 5 (IDS in the app). Queue (b) §IFC-EXPORT-DEPTH (storeys, Psets, materials) is still open, and its witness exists.

## §NEXT 2026-12-11 — DONE the same day (kept for its queue reasoning; the START HERE block above supersedes it)
**Done 2026-12-11:** §EXPORT-SHAPE built and LIVE (bim-ootb #3920, modeller sw v367; source bytes fetched back and matched). §TOP-STUDY done (§TOP-STUDY RESULT below).
**Owner's pick (2026-12-11), from the study's proposals:** insert a door/window WITH its opening in one step (§STRATEGY queue item (d)), then BCF import.
**But the queue puts (a) first, checked on bim-ootb main the same day:**
- (a) §SLIDE-REAL-WALLS Phase B is DONE for SampleHouse only (#1793, 2 of 7 slideable after the M5 check). **Duplex (36 slideable, M5-clean) and SampleCastle (5) were never built**: `modeller/patches/Duplex_ARC.db.sql` holds 0 slide rows. Method: `archive/MODELLER_MASTER_resume_history_2026-09_to_11.md` §SESSION 2026-09-30b (regenerate with `gen_slide_host_patch.py`, M5 included, append to `Duplex_ARC.db.sql`, extend W-SLIDE-REAL-WALL / W-E2E-SLIDE-REAL per building).
- (b) §IFC-EXPORT-DEPTH: openings, voids and fills reach the file since #3920. Storeys (C3 0 of N), Psets (C4 0) and materials are still GAP in W-EXPORT-ROUNDTRIP.
- (c) IN-check: DONE 2026-11-02 (P-X).
**Recommended order:** (a) Duplex → (a) SampleCastle → (d) insert-with-opening, which reuses the slide's cut-and-ride code → BCF import. (b) stays queued; its witness already exists.
- (e) **§MODELLER-MEM — QUEUED FOR LATER (owner 2026-12-11: "update the prompt of Modeller for later").** The viewer's memory work
  (heap 1,600 → 949 MB on Hospital) does NOT reach the Modeller: it has its own loader and loads neither `viewer/streaming.js` nor
  `viewer/scene.js`. Spec, leads and order live in bim-compiler `prompts/BROWSER_SCALE_GROWTH.md` §MODELLER-MEM (that file owns all
  browser-memory work). First step there = a Modeller `§MEM_LEDGER`, measured on a real building, before any change.

## §RESUME 2026-12-02 — superseded as the entry point by §RESUME 2026-12-11 above (its VERIFIED / HOW notes still stand)
**Added 2026-12-11 (owner assigned):** §EXPORT-SHAPE (below, before §EXPORT-ROUNDTRIP) — **BUILT same day, bim-ootb #3920** (C10 0 → 196/215 Duplex, 0 → 44/58 SampleHouse; every paired element 100%). Waits on ONE owner item: re-confirm `depsReview` for the new edge `ifc_open_worker.js:8 importScripts('source_shape.js')` (B1-Q3). See §EXPORT-SHAPE RESULT. **§TOP-STUDY DONE same day** (14 HAVE / 12 PARTIAL / 1 NONE / 6 NOT-OURS of 33; five ranked proposals await the owner; see §TOP-STUDY RESULT).
> Written at the close of a long session that shipped the §S10-§S12 lane (below). red1 asked that a fresh session pick up the advice given there. **Read "VERIFIED" and "NOT RE-VERIFIED" separately: only the first was checked on 2026-12-02.**

**VERIFIED 2026-12-02 (bim-ootb main a4886d12, deployed modeller sw v339; BIMCompiler master):**
- **§S10 change ledger, §S11 sealed Variation Order, §S12 productivity line: all MERGED + live.** One line above the history bar: `Walk generated G (F fixtures · R runs and fittings) · flagged K for review · you edited E (k of the generated) · material Δ · labour-days (finish date not re-solved) · gate RED/ORANGE`; click opens the S9 panel on the edited parts; a VO sent from there carries a tamper-evident seal. Spec + results: `TM_4D5D_VARIANCE_LANE.md` §S10, §S11 (+§S11-HANDOFF), §S12. Code: `viewer/change_ledger.js`, `viewer/vo_seal.js`, the ledger block in `modeller/proj_order_ui.js`. Witnesses (all PASS locally AND on the deployed page): `viewer/tests/witness_s{10,11,12}_pure.js`, `modeller/tests/witness_s10_ledger.js` (K0-K6), `witness_s12_walk.js` (W0-W4), `witness_s10_scale.js` (Terminal 35,552 parts: refresh 219-829 ms).
- `W-S9-MODELLER-PROJECT` is **10/0** again (oracle fixed, #3615). `W-MEP-OPENPATH Duplex` exit 0: `§PRODUCTIVITY generated=211 (fixtures 177 + runs 31 + fittings 3) flaggedForReview=29` — engine-test mode (`__dwKeepPatternStubs`).
- **A real user Walk on Duplex = 177 fixtures / 0 runs / 29 flagged** (§WALK-MAINS: no pattern routing on ACMV/FP/PLB). 177 vs 211 is by design: do not "fix" either.
- The 11-10 NEXT #1 (§12d R1 `device.kind`) was **never built** (no commit mentions it since 2026-11-10); `MODELLER_MASTER.md` itself has not changed since.

**NOT RE-VERIFIED (carried, treat as stale until re-run):** the whole 2026-11-10 NEXT list items 2-5; the "reds on main, untraced" list (W-E2E-ZOOMSEL K5/K7, W-SCHED-SOURCE 35/1, W-BAND-NO-HOST P3, `test_json_to_schema`, W-MEP-OPENPATH M5/M7, W-DISC-DENSITY D3); the 09-26b items (retarget W-ROUTE-PATTERN-BRIDGE, pattern rows into IFCtoERP.java, HospitalGarage grid). The DXF2BIM lane (§L41-§L51, German Einfamilienhaus, to 2026-11-25) moved on in `DXF2BIM_*` files — its own state is NOT summarised here.

**ADVICE given to red1 on the open items (2026-12-02; red1's ruling in bold):**
1. **Keys / signing / relay → NOT this lane.** *"Another session is doing team relay security, relegate related there while here focus on main direction."* Recorded as §S11-HANDOFF. Do not touch `common/comm/team_keys.js`, `comm_*`, the relay or the trust list. The seal is tamper-evident only (demo signer); the word is "sealed", never "certified". If that session wants an authenticated seal: reuse `team_keys.js` (`publish` role, `cosigs`), sign over `VoSeal.canonical(...)`, add a sixth verify outcome.
2. **Sealing progress claims: only after item 1 is decided** (sign once, the same way); cheap then — copy the §S11 pattern (`proj_claim.progressClaim` is phase-granular). **W-EAC and W-COCKPIT-LOOP: stay parked** (spec'd 2026-06, never built, drift toward the scheduler the spec itself calls a trap) until a real use asks.
3. **No `AD_Column` for the seal on `C_Order`: declined** — the ERP kernel mirrors iDempiere's dictionary and twin extras are to be resolved, not added. The suffix on `Description` works (lookups use `LIKE 'BIM VO:%'`). ERP-side display, if ever wanted, goes in a plugin layer.
4. **Live coverage of the `cannot-check` outcome (a fresh session, same persisted ERP store):** low priority; pure case 5 covers the logic; the S9 witness already has a 3-page pattern to copy.

**NEXT, in this order (my recommendation; red1 decides):**
1. **Re-verify before building:** run, ALONE and in this order, `witness_s8_pure`, `witness_s9_pure`, `witness_s10_pure/11/12`, then live `witness_s10_ledger.js`, `witness_s12_walk.js`, `witness_mep_openpath.js Duplex`, `witness_s9_modeller_project.js`; then the "reds" list above, to learn which still fail on main.
2. **S12's one gap — persist `_dw.clash` on the op** so "flagged" survives a reload (today a dash). A `disc_walker.js` change: spec it in `TM_4D5D_VARIANCE_LANE.md` §S12-QUESTIONS 1 first.
3. **§12d R1 `device.kind`** (the 2026-11-10 NEXT #1; `bim-ootb prompts/DISC_WALK_DRAWN_INTEGRATION.md` §12d) — spec first; it lists the owner decisions each needs.
4. Then the 2026-11-10 NEXT #2-#5 (register hand-over end-to-end; a Modeller button for the pre-processor — owner's go first; I-4 order of trust; the older buildable list).
5. Small and unmeasured: cost of the §S12 `_dw` LIKE scan at Terminal scale (the §S10 ledger measured 219-829 ms with it absent).

**HOW (hard-won this session — each one cost a rerun):**
- The main checkout `/home/red1/bim-ootb` is read-only by hook AND stale: run witnesses from a fresh `git -C ~/bim-ootb worktree add --detach /tmp/wt-x origin/main`, then `ln -s /home/red1/bim-ootb/node_modules /tmp/wt-x/node_modules` (also needed for `scripts/bump.js`, `gen_manifest.js --check`). Edit in `/tmp/wt-<feature>` worktrees; PR to main.
- **Run browser witnesses ALONE** (two jobs at once made P4/P5 INCONCLUSIVE). **Wait on conditions, never fixed sleeps** (three live fixes: the first ERP click fetches a 27 MB seed; the first edit lazy-loads six owner scripts). An INCONCLUSIVE after `§OPEN-SETTLE candidates=0` is a flaky open: re-run once before believing it.
- `E2E_URL=https://red1oon.github.io/bim-ootb/modeller/modeller.html` points any `modeller/tests/*` witness at the deployed page. `S9_LOCAL=1` / `S8_LOCAL=1` for the S8/S9 ones.
- bim-ootb PRs auto-merge after CI (~2 min, `gh pr merge N --squash --auto`); **BIMCompiler has NO auto-merge** (`gh pr merge N --squash`). After a merge: GitHub Pages deploys by itself; fetch `…/modeller/sw.js` for the new `CACHE_VERSION` and a new file for 200 before saying "live". After any edit to a precached file: `node scripts/bump.js <file> --write` then `node scripts/gen_manifest.js --check`.
- Do not use `pgrep` to wait on a job (it matches its own shell): wait on a log marker.

## ▶ START HERE — state at 2026-11-10 (bim-ootb main after #2828, modeller sw v272; BIMCompiler master). The one entry point.
> Cut down on 2026-11-10 (owner: *"review the specs, remove stale"*). The two resume blocks of 2026-11-09c and 2026-11-10b and the finished specs of that stint (§SH-ROOMS, §MINER-DISC, §QUEUE-STATE, §BAND-MIX, §NO-MESH-RESIDENTIAL) are verbatim in `prompts/archive/MODELLER_MASTER_stint_2026-11-09_to_10.md`; older resume blocks are in `prompts/archive/MODELLER_MASTER_resume_history_2026-09_to_11.md`. **Not reviewed in that pass, and old:** §SWEEP 2026-09-15, THE DISPATCH and the 📌 §OPEN LIST of 2026-07-30 further down. Treat their status columns as dated; verify a row before acting on it.

**Built and merged in the last stint (every row verified at its merged head; the live site fetched back at v272):**
| Item | What it does now | PR | Witness (run it, read its log) |
|---|---|---|---|
| SampleHouse rooms | walks from its own 4 `IfcSpace` rooms: ELEC 21 placed with real meshes (the rooms ship as a generated section of its self-heal patch, `scripts/gen_spatial_rooms_patch.py`) | bim-ootb #2797 | `modeller/tests/witness_sh_rooms.js` 8/0 |
| Mesh miner by discipline | `build/project_rule_mesh_binding.py` binds within the discipline the extraction records; else only as sole claimant, within the labels of the rule's own measured elements | BIMCompiler #509 | `scripts/witness_meshbind_discipline.py` 3/0 |
| Native property sets | the extractor keeps the authoring tool's own sets (`element_pset_native`, units only from evidence, `modeller/dxf2bim/native_maps.json`); the ELEC walk logs the model's circuits (`§WALK-ELEC-CIRCUITS`) | #2800 | `witness_pset_native.js` 5/0, `witness_native_circuits.js` 5/0 |
| Register gate | `modeller/tools/project_inputs.js --register=<json>`: CO read, IP provisional, DR / RE refused, no row or a different file provisional | #2807 | `witness_drawn_walk.js` I arms |
| Gap report, slice 1 | `input_gap` + `§INPUTS-GAP` from the same tool (`--walk-rules=`) | #2814 | `witness_drawn_walk.js` G arms; 101/0 in all |
| Band mix (the Q9 ruling) | a building with no rooms: each band device takes one of its rule row's own source meshes, in the measured mix, always provisional (`modeller/patches/duplex_rules.db.sql`, generated by `build/project_rule_placement_mix.py`) | #2824, BIMCompiler #531 | `witness_band_mix.js` 10/0, `witness_e2e_band_mix.js` 3/0 (real page) |
| W-E2E-WALK-IFCOPEN | its G5 arm counted placed devices only; the op log grows by placed + provisional + runs | #2827 | 20/0 |
Specs and results of the walker-input items: bim-ootb `prompts/DISC_WALK_DRAWN_INTEGRATION.md` §12, §12a, §12b, §12c. The ERP side (the register export, bim-ootb #2813): `ERP_IDEMPIERE_UX_PARITY.md`.
**Walk counts today (do not "fix" them back):** Duplex ACMV 19 / ELEC 102 / PLB 18 placed, FP provisional. SampleHouse ELEC 21 placed from its rooms; PLB 0 (none of its rooms has a plumbing schedule: the file has no bathroom or kitchen space). SampleCastle (no rooms) ELEC 88 and PLB 21, all provisional with real meshes; before the band mix its older path produced 253 mesh-less electrical devices, all refused.
**▶ NEXT, in this order:**
1. **Read bim-ootb `prompts/DISC_WALK_DRAWN_INTEGRATION.md` §12d**: the triage of what a Revit-exported IFC states that can guide placement, by discipline (measured, nothing built). First spec to write: R1 `device.kind`, then R2 `system.type`, then R3 `space.type`. It lists the owner decisions each needs.
2. **One end-to-end run of the register hand-over:** export a register from the ERP (BIM Document gear → Export Register), feed that file to `project_inputs.js`, walk. A witness arm; no new product code expected.
3. **A Modeller button for the pre-processor** (today the tool is the only way in). UI: get the owner's go first.
4. **W-PROJECT-INPUTS I-4** (order of trust between a model value and a sheet value): blocked on defining what makes a drawn item and a modelled item "the same fact" (§12d, last paragraph).
5. The older buildable list, carried from 2026-11-09 (its last item updated):
   - Re-measure the private wall-alarm residual on main (predicted: the 13 above-slab alarms now `noTarget`).
   - Toolbar crowding: at 1,440 px every Modeller toolbar button is 14 px wide (41 px at 1,920). Measured, untraced.
   - Export gaps, spec §EXPORT-ROUNDTRIP below: GUIDs regenerated, `material_name` NULL, IfcWallStandardCase written as IfcWall, 0 storeys, no routed runs.
   - Reds on main, untraced (as listed 2026-11-09; only W-BAND-NO-HOST P3 was re-seen on 2026-11-10, 43/1): W-E2E-ZOOMSEL K5/K7, W-SCHED-SOURCE 35/1, W-BAND-NO-HOST P3, `tests/test_json_to_schema.js` (missing `viewer/initbubble.json`), W-MEP-OPENPATH M5/M7, W-DISC-DENSITY D3.
**Carried from the 2026-11-09 block, still standing:**
**Films:** `~/Videos/HVAC_FP_Walker_In_Action_narrated_EN_2026-11-09.mp4` (narrated EN, `FILM_NARRATION.md` §WALKER-FILM); silent take `~/Videos/Modeller_Walk_HVAC_FP_BeforeAfter_2026-11-09.mp4`. Recorder `scripts/film_modeller_walk.js` (spec §FILM-WALK-BEFORE-AFTER below). Private inputs (neutral-name copy, takes, narration parts) in the private walk folder `film_ba/`; never commit them.
**New 2026-11-07: §EDIT-REPORT (row 41) slice 1 LIVE, one grid move (bim-ootb #2674, sw v233). Spec and RESULTS at the end of this file. Later slices need red1's go.** **The proposer-test lane built on it resumes from `NEURO_SYMBOLIC_ORDER_CONTRACT.md` ▶ RESUME HERE.** *(carried from `master`, 2026-11-07, merged into this file 2026-11-10)*
- **Seams to keep (do not break from this lane):** (1) BIM Document "Open" → the Modeller's open route + `common/file_store.js` (bim-ootb #2747; §BIMDOC-OPEN in the archive); §12a's later UI fetches register bytes through the same route. (2) The object layer, BIMCompiler `prompts/NEURO_SYMBOLIC_ORDER_CONTRACT.md` §0.5 + §0.8 (deferred): "Modeller edits through the object engine" would change how every Modeller edit is written. Read it before changing the edit write path. Its dictionary patch is on the Viewer's `buildings/Duplex_extracted.db` (#2772/#2778), the same DB the mesh miner reads (rows added only; no conflict measured).
**4D answer (owner asked):** `4D_MODEL_INTEGRITY.md` §SHIM-FACING. The shim face does not fix "midair" (that is schedule ORDER: the elected support is scheduled later); it can feed a §C ruling.
**⛔ Owner decisions open (ask one at a time):**
1. §C: "a hung element's work follows its carrier's task" (262 of 3,065 midair on Terminal).
2. Other language versions of the walker film.
3. Band density (borrowed counts give no location); extend `unhosted` to non-ceiling hosts?
4. Provisional devices still counted by the 4D schedule, `egress_sanity.js`, `rule_report.js`, offline `mep_qto_populate.js`.
5. Export a drawn run as an Axis-only IfcDuctSegment (no Body)?
6. Remove `build/disc_walker.js` (nothing reads it); gate ELEC like the others (it still reaches `planTrunk`).
7. A user-facing way to supply sheets on an opened building (mains spec §7 Q2).
**⚠ Review the new rules JSON against the other building models (owner, 2026-11-09: "Since the JSON is newly constructed, should we put a note that it be reviewed against the other building models?"):**
- The JSON VIEW is new, the values are not (it shows the shipped tables). Proven only on Duplex (`duplex_rules.db`, W-E2E-RULES-EDIT) and the private set (`terminal_rules.db`, the film still). Not yet opened on `farm_rules.db` or any other resident. Review = open it on every resident, and check that open-and-close with no edit leaves every walk byte-identical.
- An EDIT is per building TYPE, not per building: one cell changes every building of that class. Before an edit is trusted or contributed: re-walk the other buildings of that class (the fleet table, W-BAND-NO-HOST §7 method) and state what moved. Proposed: the editor's header says "these rules are shared by every <class> building"; the downloaded edit file carries `checkedOn: [buildings]`, empty until a fleet check fills it.
- **New measured facts:** Walk ALL skips services already present (a Walk-ALL re-walk judges nothing). A re-walk of the same services moves a few devices for 2-3 rounds before it settles (Duplex: 2/5/2, then 1/1/1, then stable), with no rule changed: a user who walks again sees devices move. Not traced.
**On HOLD (red1):** §THREADS step 2 scoped undo (branch `wip/history-threads-scoped-undo`), §DOC-THREADS / §ADHOC-WF-BATCH, row 40 scripted edits.
**Method that holds (read before starting):**
- **A node witness is not the end of the chain.** The band mix passed 10 of 10 in node while the real page placed nothing: the served geometry did not hold the meshes ("hash unresolved"), then the browser's sql.js failed on a 1.9 MB patch as one string. Run a real Open + walk before the PR for every walker change.
- **Run a new witness on untouched main first.** A sweep that passes there is scope-blind (it happened twice in one stint).
- **Read the first red, not the count.** One thrown query in the pre-processor wrote nothing, and ten arms went red at once.
- **A fresh worktree lacks** `buildings/*_extracted.db` (read them from `~/bim-ootb/buildings/`) and `docs/glassbowl_data.db` (copy it in before `safe_gh_deploy.sh`, or the guard aborts). `modeller/sw.js` conflicts on almost every sync: keep both notes, take the higher version.
- **GitHub Pages lags and sometimes errors.** Fetch the live file back before saying something is live.
- Spec section first; privacy grep on every diff and PR body; one look at a still for layout only, numbers from `§` lines; GPU takes under `flock gpu.lock` after `nvidia-smi`.


