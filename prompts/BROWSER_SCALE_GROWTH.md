# ⚠ DO NOT REMOVE — BROWSER SCALE GROWTH (spec, 2026-12-11)

**Scope:** SPEC ONLY. No code, no DB change, nothing built. It says how the BIM-OOTB browser viewer can hold larger
models in one tab, which memory techniques from the Bonsai Viewer are worth borrowing as IDEAS, and which witness proves each step.
**Read the log after every run.** Every work item below ends in a `§` log line. Exit code is not evidence, and a witness that
judged nothing must print `INCONCLUSIVE`, never `PASS` (CLAUDE.md PRIMAL LAW 4).
**Rules in force:** CLAUDE.md PRIME RULE (extract, never invent) · PERF BUDGET (count vertices, log heap) · no DB binaries in git
(patch SQL + self-heal loader, or OCI) · NO-LFS hard stop · spec before code, witness before claim.
**Measurement lives elsewhere:** `docs/BrowserScaleBenchmark.md` (§SCALE, THRESHOLD table). This file links to it and does not
copy its tables. The civil-road memory spec `prompts/CIVIL_HIGHWAY_JELAPANG.md` §MEM_GROWTH (M1–M4) already exists; this file
sits above it, adds the Hospital-side numbers, and does not restate its text.

## ▶ RESUME HERE — "resume perf" — 2026-12-12 CLOSE (read this first; the 2026-12-11 block below is older)
**LIVE (verified on github.io):** #3931 SIL/MEP fast (was stuck behind 3 Pages deploy timeouts, GitHub side) · #3934 §STREAM_END_ONCE ·
#3937 §STREAM_BUDGET (stream frame p50 244 → 43 ms) · #3938 §FLUSH_OWN_FRAME · #3939 §BATCH_APPEND (Hospital draws 5,174 → 3,570, same
look) — sw v1996. D4b (instanced → batched) PARKED by the owner.
**OPEN, in order (branches pushed or local worktrees; each has its spec + witness in this file or the named one):**
1. **§BATCH_APPEND memory regression — LIVE, fix not landed.** #3939 kept ×1.5 growth slack AND pushed merged meshes past 65,535 vertices
   (index 16 → 32 bit): phone Hospital heap 853 → 991 MB, scene index 92 → 128 MB. Fix on `/tmp/wt-perf-d4s` (branch `perf/wi8-d4a-shrink`,
   NOT pushed at this write): shrink grown meshes at stream end (`§BATCH_SHRINK`) + never grow a 16-bit-index mesh past 65,535; W-BATCH-APPEND
   now also judges `§MEM_LEDGER sceneMB` (≤ +1 %) and GC-settled heap (≤ +2 %). Its re-run was queued at close — read `d4s2` result
   or re-run `PORT=… node viewer/tests/witness_batch_append.js --run LOG`. If it still fails memory: gate §BATCH_APPEND off on phones.
2. **WI-3 §NORM16 phones** — branch `perf/wi3-norm16-phone-v2` (pushed): the "stall" did NOT reproduce on main (angle step 0.48 s);
   W-NORM16 PASS before D4a (phone Hospital heap 853 → 692 MB, normals halved, maxDeg 0.0015°, picks identical). With D4a merged the H_N16
   load's evaluate timed out — re-run after item 1 lands (likely the same growth path); then bump + PR.
3. **§PHONE_AUTO_CULL** (owner asked again 2026-12-12; spec amendment in `prompts/MOBILE_PERF.md`): code on `perf/phone-auto-occlusion`
   (local worktree `/tmp/wt-phone-occl`, NOT pushed): phone gate 2,000, `'o'` arms itself at stream end, `'o'` off = session opt-out,
   frustum DLOD stays off on phones (§S274). W-PHONE-AUTO-CULL INCONCLUSIVE: both the auto AND the baseline phone loads died in the
   witness's own camera-stop step (full paints at Pixel-5 DPR on the CPU renderer) → lighten the witness (small pixel ratio, count drawn
   objects instead of a paint), re-run, then PR.
4. **§SW_RESUME_CHECK** (owner: phone never auto-updates) — spec in bim-compiler `prompts/GLASSBOWL_SWUPDATE.md`; code + W-SW-RESUME on
   `/tmp/wt-sw-resume` (branch `fix/sw-resume-check`, NOT pushed): `registration.update()` on visible / online / 30 min. Its A/B run
   (main must say WRONG, fix PASS) was queued at close.
5. Then the older queue below: WI-4c (cache DBs > 400 MB), the 40–60 s post-stream freeze on the CPU renderer, §FED-BENCH.
**NL work done in this session** (owner's checks: "off" word, free-walk words, mic echo-cancel off, hold-to-talk on the dot) is recorded
in bim-ootb `prompts/NLP_GUIDED_CATEGORIES.md` "RESUME NL — 2026-12-12" with ⚡ PERF NOTES for NL sessions.
**Rules learned today:** another session holds `/tmp/claude-1000/s/515963411843/scratchpad/browser.lock` — queue headless runs on it
(`flock`), never overlap; a timing A/B is valid only inside one window; a witness that pins look + draws must also pin MEMORY (#3939 slipped).

## ▶ RESUME HERE — "resume perf" (rewritten at session close 2026-12-11; owner: "it is like back to normal")
**State:** memory WI-0/WI-1/WI-4 LIVE (Hospital heap 1,600 → 949 MB, LTU 2,166 → 1,549 MB); loading regressions found by a history
sweep and fixed: `§DUP_SHELL_FAST` #3930 (LTU pre-mesh freeze 17.7 → 2.8 s) and `§SIL_FAST` + `§MEP_SMOOTH_FAST` #3931 (Hospital first
mesh → stream end 14.0 → 6.4 s; verify #3931 merged + live first). Every result, table and log path is in the dated items below
(logs `~/.cache/bim_perf/2026-12-11_wi0/`). Probes reused all day: scratchpad `ab_load.js` (A/B phase timing + longtask + GC heap) —
re-create from the `§AB` field list in those logs if the scratchpad is gone.
**Next, in order (owner-approved, one PR each, witness first):**
1. **WI-3 §NORM16 on phones** — code is on bim-ootb branch `perf/wi3-norm16-phone` (WIP commit, NOT merged): Int16 normals at
   `blobToGeometry` end + every `addGeometry` site + merged-path buckets, phone-only (`?norm32=1` / `?norm16=1`). W-NORM16
   (`viewer/tests/witness_norm16.js`) proved Clinic merged path (counts, picks identical) but the Hospital NORM16 load's angle step
   STALLS (protocol timeout, even sampled to 4,000 slots) — find why first (suspect `ensureLibDb` re-open under phone emulation or the
   float re-decode loop), then the 4-load run. Desktop later only with one photoreal before/after (owner: also hopes Alt+S gets faster).
2. **§PHONE_AUTO_CULL** — `MOBILE_PERF.md` spec: phones auto-engage DLOD + room occlusion at ≥ 2,000 elements (draws, not memory).
3. **WI-4c** — cache DBs above the 400 MB cap (LTU geo 615 MB never cached → re-fetched every visit; WI-4 drop skipped). The cap exists
   because one 726 MB IndexedDB put wedged the renderer (`scene.js §CACHE_WRITE_HANG_GATE`): write in slices (OPFS file or IDB chunks)
   with a heartbeat proving no freeze.
4. Open, measured not judged: the 40–60 s single freeze right after stream end on the CPU renderer (since 09-10→10-01; NOT shader
   compile) — needs ONE real-GPU frame-time log; and MEP smoothing coverage depends on stream speed (runs once at `§PHOTO_PREWARM`).
5. `§FED-BENCH` (250K–500K federation, vs That Open's 572K / 78 s claim) after WI-4c. `§MODELLER-MEM` queued for the Modeller.
**Owner's LIVE LTU log after #3930 (2026-12-11, real GPU):** `§DUP_SHELL … ms=558` (was ~20 s — fix confirmed live); #3931 not yet
deployed then (`§MEP_SMOOTH_NORMALS ms=1914.8`). NEW finding = the next loading item, ahead of 1–5 if the owner agrees: while
streaming, frames take ~600–1,100 ms (`§FPS_MODE mean=…`, `[Violation] rAF handler took 864ms`), drawCalls 7,139 at 102,500/122,210,
every flush repeats `§BILLBOARD_NAME` (a DB lookup) and adds `§INST_RGBA_SPLIT` instanced groups, and DLOD is off (`§DLOD_SKIP
count=4500 < 5000`). Owner's framing: memory now scales for today's buildings; the visible bottleneck is CANVAS perf (draw calls,
per-flush work, culling). **Owner picked it FIRST (2026-12-11) → WI-8 in §4: D1 done (#3934, verify merged + live; Pages deploys
timed out 3× on 2026-12-11 at GitHub's syncing step, #3931 was not live then). D2 done (#3937, stream frames p50 244 → 43 ms, +6 % load); D3 done (#3938, a flush has its own frame). D4a done (#3939, Hospital draws 5,174 → 3,570, same look). D4b PARKED by the owner (2026-12-12). NEXT = queue item 1 below (WI-3 §NORM16 phones).**
**Bonsai Viewer ideas — status + fit to OUR platform (owner asked 2026-12-11):** his = native C++/WebGPU over a pre-baked read-only
chunked sidecar, own allocator, GPU memory report; ours = browser JS/WebGL, read-write SQLite (edits, kernel ops, ERP), one main
thread, no GPU memory query. Principles transfer (proved: WI-1 CPU-copy release ✅ live, WI-4 close-after-load ✅ live); mechanics
need a probe first (range streaming FAILED here — vendored httpvfs keeps every chunk); a separate baked format would be a second
source of truth (not copied); GPU-driven culling needs WebGPU compute (not our normal view). Remaining: WI-3 compact vertices (normals
WIP), WI-6 chunk residency + eviction + memory cap (biggest; prerequisite WI-4c), WI-7 mesh-dedup probe — and, reopened by the live
log, draw-call reduction.
**Rules (unchanged):** bim-ootb edits only in `/tmp/wt-*` worktrees (`git worktree list` first, never `--force`, never `git stash`) ·
one headless run at a time (CPU renderer, never beside the owner's GPU tab) · witnesses must be able to say WRONG/INCONCLUSIVE ·
loading/memory claims = A/B on the same files, cold, fresh NORMAL profile (incognito contexts cap IndexedDB values at 133 MB — that
artifact cost a wrong claim on 2026-12-11) · this file is the ONE owner of browser memory + loading; append findings here.

## §0 — Why the same levers kept being "found" (2026-12-11, from the record)
- **Found, then parked.** 1 Sep 2026, `prompts/CPE_4D_PERF_MEM_STUDY.md` §R12_HOSPITAL_MEM measured the Hospital heap (1,577 MB) and
  ranked the levers with bytes, then closed: *"Nothing was shipped off it — next step is the user picking a lever."* That pick never
  reached the owner as a decision; it lived in a 4D/film study file (commit 15ebd6c74).
- **Not cross-referenced.** 6 Oct `docs/BrowserScaleBenchmark.md` (0 references to §R12) re-listed the gaps and called range reads
  "bundled but switched off" — in fact nothing creates them (dead code, §3.1). `BROWSER_BOOT_WEIGHT.md` and `CIVIL_HIGHWAY_JELAPANG.md`
  (whose §MEM_GROWTH M1–M4 is itself a spec never acted on): 0 references. ~45 files mention these levers.
- **The wrong axis was measured.** Effort went to draw speed (DLOD, occlusion), boot download weight (`MOBILE_PERF.md`) and the bake
  clock — real gains, none of which moves the heap, the binding limit. The heap had no witness and no target.
- **No owner lane.** WORK-TO-ZERO keeps no standing backlog, so "awaiting go" items had nowhere to surface.
- **Our part.** Studies (Claude, across sessions) ended with a question to the owner instead of acting on a named, measured defect —
  against the standing feedback "don't ask confirm on named bugs — fix it, report outcome".
### §0.1 — pointer log (append one line per new perf measurement, any lane)
- 2026-09-01 · CPE_4D_PERF_MEM_STUDY.md §R12_HOSPITAL_MEM · Hospital heap 1,577 MB; meshCache batch-only 324.8 MB + BVH 50.2 MB; WASM SQLite images 253 MB
- 2026-10-06 · docs/BrowserScaleBenchmark.md THRESHOLD · heap ≈ 0.173 GB / M verts; road 3.43–3.81 GB peak
- 2026-12-10 · scripts/film_shoulders_giants/logs/measure.log · Hospital cold load meta 1.7 / boxes 9.7 / all meshes 25.7 s; zoom step up to 3.8 s while streaming
- 2026-12-11 · MOBILE_PERF.md §NEXT item 2 (cross-referenced late, same parked pattern as §0) · `§DUP_SHELL` blocks 6.5 s BEFORE any box on Hospital (hides 117); owner hit it live on LTU 2026-12-11 ("stuck after meta loading"). dup_shell.js since #2677 (2026-11-07)
- 2026-12-11 · this file WI-0 ✅ · Hospital §MEM_LEDGER (GC-settled) heap 1,599.8 MB; cacheOnly 349.5 + BVH 50.5 MB; stored 14.59 M vs scene-buffer 30.43 M verts; 123 MB residual unnamed
- 2026-12-11 · this file WI-1 P1 ✅ · silhouette refiner budget is global + never reset (re-decode came back unrefined); BVH reorders cached index in place
- 2026-12-11 · this file WI-1 ✅ · Hospital GC-settled heap 1,600.2 → 1,177.8 MB with §MC_RELEASE (KEEP vs FREE, same build)
- 2026-12-11 · this file WI-4 · httpvfs worker caches every chunk, no eviction → range reads would move ~229 MB into a worker, not free it; redesigned as drop-after-stream
- 2026-12-11 · this file WI-4 ✅ · Clinic −115.5 MB, Hospital −228.5 MB (geo DB closed after load); Hospital total 1,600 → 949 MB with WI-1. (IDB-cap claim withdrawn: incognito test artifact)
- 2026-12-11 · this file WI-8 · Hospital streaming frame = streamTick p50 222 / max 1,203 ms (fixed 2,000-element batch); 4,484 draw calls ≈ scene objects; stream-end tail ran every flush → #3934 (max 1,203 → 423 ms)
- 2026-12-11 · this file WI-8 D2 · §STREAM_BUDGET #3937: Hospital stream work frame p50 244 → 43 ms, p90 351 → 64, contract identical, stream +6 %
- 2026-12-11 · this file WI-8 D3 · flush own cost 63–108 ms (first ~300); §FLUSH_OWN_FRAME #3938 flush frames 2,713 → 1,263 ms per Hospital load
- 2026-12-11 · this file WI-8 D4 · Hospital draws 5,174 (1,985 BM + 2,880 IM); one-flush floor 3,692; §BATCH_APPEND #3939 → 3,570, identical per-element signature
- 2026-12-11 · this file matrix · LTU_AHouse desktop 2,166 → 1,549 MB (WI-1); its 615 MB geo DB stays (over the 400 MB cache cap); phone-path Hospital 842 / LTU 1,477 MB

Owner request: red1, 2026-12-11. Sources are cited as `file:line`, commit hash, or `bim-ootb origin/main @ 5038e6d5d`.
A number marked **[M]** is measured in a cited log. **[E]** is an estimate from our own fit. **[?]** is unknown.

---

## 1. The problem, measured

In one browser tab the binding limit is MEMORY, not draw speed.

- Draw is cheap. A render pass on the RTX 4060 laptop costs about 5.8 ms p50 **[M, per-frame split of a 16-render capture]**
  while the same bake peaks at 3.4–3.8 GB of JS heap (`docs/BrowserScaleBenchmark.md` §SCALE, "MEASURED from the v3c bake log").
- Heap tracks vertices, not elements: about 0.173 GB per million vertices, r = 0.997 over only three buildings, so indicative
  (`docs/BrowserScaleBenchmark.md` THRESHOLD table). Hospital 63,415 elements / 13.5 M verts / 2.10–2.64 GB. Civil road
  10,413 elements / 21.96 M verts / 3.43–3.81 GB.
- Geometry is never disposed. DLOD hides, it does not free: `dlod_nav.js:510 _hideReal` only sets `visible=false`, a zero matrix, or
  `setVisibleAt(false)`. `dlod_nav.js:471 _disposeBoxes` frees only the box materials (the shared unit-box geometry is never
  disposed). `_occStructDispose` (`dlod_nav.js:1395`) says its geometries are shared and "never disposed here".
  (The benchmark cites `:475` / `:1397`; on `origin/main @ 5038e6d5d` they are now `:471` and `:1395`.)
- Same rule in the project docs: CLAUDE.md "PERF BUDGET" ("Occlusion helps draws only", "DLOD saves draws but disposes nothing")
  and `docs/DeveloperGuide.md:931` ("Assuming 'hidden' or 'far away' frees memory").
- Ceilings: wasm32 caps at 4 GB; mobile tab about 0.6 GB **[unverified third-party figure]** which fits roughly 4 M vertices
  (`docs/BrowserScaleBenchmark.md` THRESHOLD). Today's road is already too big as a whole model for a phone. The 4 GB desktop figure
  is not a hard wall here: Hospital bakes ran at 5.4–5.6 GB with clash / load-path films (same table).
- The estimate on record for a 100 km road is about 21 GB (`docs/BrowserScaleBenchmark.md` §SCALE item 1, **[E]**).

### 1.1 Where the Hospital heap actually goes (measured, headless, 2026-09-01)
`prompts/CPE_4D_PERF_MEM_STUDY.md` §R12_HOSPITAL_MEM (bim-ootb `742ea66b`, split meta+geo DB). Heap 1,546–1,577 MB **[M]**:

| owner | MB **[M]** | note |
|---|---|---|
| scene attributes (position / normal / index) | 338.2 / 338.2 / 103.0 = 779.5 | 29.55 M scene verts, 2,821 unique geometries |
| `A.meshCache` batch-only duplicates | 324.8 (+50.2 BVH) | source geometry kept after it was copied into a BatchedMesh |
| WASM SQLite images (meta 24.6 + geo 228.6) | 253.2 | resident for the life of the tab |
| streamQueue, `_batchMeta`, guid maps, persist buffers | ≈165 | retained on purpose for x-ray / Time Machine re-stream |

Two things to keep straight:
1. These numbers are a different moment and a different feature set than the 2.10–2.64 GB bake-log range in §1. Do not subtract
   one from the other.
2. The vertex counts do not reconcile: THRESHOLD says Hospital 13.5 M "geometry verts", §R12 counts 29.55 M scene verts.
   They are different count bases (stored geometry versus scene instances). Any "bytes per vertex" figure must name its basis.
   Resolving this is the first job of work item WI-0.

---

## 2. What we tried, and why it did not move the ceiling

Short history, from `git log` on this repo. The pattern: each step fixed SPEED (load time, draw calls, viewport hang) and
left the MEMORY ceiling where it was.

| when | commit | what | what it did and did not do |
|---|---|---|---|
| 2026-04-10 | `060d67e79` [S165] | Blender Geometry Nodes instancing for 1 M federation loads: 15 GN objects (one per discipline) instead of 1 M real objects; hash-only `base_geometries`, meshes in a shared library | cut object count and file size (1 M elements in 548 MB, was 996 MB per the message) |
| 2026-04-12 | `2bb9335ed` [S175] | GN streaming, 120 K-mesh library | message: "BLOCKER: GN Collection Info >7K objects hangs viewport" |
| 2026-04-12 | `605249803` [S177] | library sharding **spec**: split `library.blend` by first hex char of the geometry hash into 16 shards, open only the shards a building needs | spec only ("no implementation yet"). The spec file it names, `internal/LibrarySharding_SPEC.md`, is not on master and I found no implementation record. The owner remembers trying sharding; the record does not show an outcome |
| 2026-04-12 | `5c26801b3`, `62283a324` [S179] | R-tree GPU query engine: 1 M wireframe boxes first, real meshes only on demand | "1,061,736 elements, ~13 s load, instant orbit, zero mesh in RAM" (`docs/RTree.md` at `9d1fc6d81`). It works by NOT loading meshes |
| 2026-04-13 / 04-17 | `9d1fc6d81`, `bc1a1ef34` | GN halted; R-tree declared the viewer | `docs/StressTest_1M.md` at `bc1a1ef34`: GN evaluation reached 8 minutes at city scale, "could not be fixed from Python" |
| 2026-04-20 | `7a19d6e25` [S200] | jump to the browser: Three.js + sql.js, geometry streamed from SQLite BLOBs, "Proven at 126K elements" | no server, no Blender |
| S260–S262 | `prompts/done/S261_DLOD_MILLION.md`, `internal/DLOD_POSTMORTEM.md` | geometry-swap DLOD: 8-vertex boxes far, full geometry near | S261's own premise: "1M geometry blobs = ~2GB+ of vertex data — won't fit in GPU memory". The post-mortem records re-enable / disable cycles (reservation caps, 4,094 single-mesh fallbacks, 49 s of box cubes) |
| 2026-07 | `prompts/Viewer/FLY_TOUR_DLOD_SCALE.md:168-169` | DLOD v1 non-goals | "No ... memory-residency/eviction work — this reduces DRAW cost only, not resident GPU memory" |
| 2026-07 | `dlod_nav.js:24,:281,:286` | occlusion BVH | default off. §17.15 is recorded as a NEGATIVE RESULT in the code header. Room occlusion is interior-only (`dlod_nav.js:12` per §MEM_GROWTH) so it does nothing on an open road |
| 2026-10 | `prompts/CIVIL_HIGHWAY_JELAPANG.md` §MESH_SLIM | drop stored normals, derive on load | DB 661 → 396 MB. Heap unchanged in kind: still about 22 M verts |

Sharding that DID ship: the meta/geo database split (`§DB_SPLIT_DETECT`, `§SPLIT_GEO_LOADED size=229MB`, from §R12).
It helps first paint. Both halves still sit whole in the WASM heap afterwards (§1.1, 253.2 MB), so it did not lower the ceiling.

**Verdict, with sources.** Instancing, boxes-first, sharding the library, DLOD and occlusion all attack load time or
draw cost. None of them frees a byte of resident geometry. That is why each looked good in a speed test and left the heap flat.
The measured ceiling is memory (§1). The next step is therefore techniques that bound resident data, not more draw tricks.

---

## 3. Gap → technique map

Reference: the Bonsai Viewer by Dion Moult in upstream IfcOpenShell (`src/ifcviewer` C++ engine, LGPL-3.0;
`src/ifcviewer-web` Emscripten/WebGPU; `src/bonsaiviewer` app, GPL-3.0). Read 2026-12-11 via `gh api`. The repository's default
branch is now `v0.9.0` (the brief said `v0.8.0`), so commits are cited by SHA, which does not move.

**LICENCE — IDEAS ONLY.** Our code is MIT. His engine is LGPL-3.0 and his app is GPL-3.0. Nothing from those files is copied,
translated line by line, or pasted into ours. We take the technique (a number, a policy, a data layout), write our own, and cite
his commit as the source of the idea. See OQ-1 if separate-library reuse is ever proposed.

**What his viewer does NOT do (checked 2026-12-11).** `src/bonsaiviewer` has no IfcTask / IfcWorkSchedule / IfcCostItem:
GitHub code search returned 0 hits for each in that path (code search can lag, so this is supporting evidence) and its
`modules/` folder lists connectors, models, project, properties, settings, spatial_hierarchy, todo, viewport. 4D, 5D and clash
live in Bonsai-in-Blender: `src/bonsai/bonsai/bim/module/{sequence,cost,clash}`. Our one-file 4D / 5D / ERP-in-a-tab design is
kept. Only the memory techniques are borrowed. Also: his viewer is a native / WebGPU read-mostly viewer over a baked sidecar;
ours is a read-write SQLite app. Do not assume a technique transfers just because the sidecar does.

| # | our gap | where it is in code (`bim-ootb origin/main @ 5038e6d5d`) | his technique (idea, with source) | what it would change for us |
|---|---|---|---|---|
| G1 | **Geometry is never freed** (§1) | `dlod_nav.js:510 _hideReal`, `:471 _disposeBoxes`; only `city.js:165-167` disposes owned buffers (BatchedMesh `dispose()`, InstancedMesh `dispose()`, merged geometry `dispose()`) | Chunk residency with LRU + priority eviction. `ViewportCore::driveStreamingLoads` evicts the least-recently-visible chunk, then the lowest-priority one if a candidate is ≥ 2× bigger (anti-thrash), with a 30-frame grace for newly loaded chunks. `unloadChunk` releases the chunk's slices. (`src/ifcviewer/ViewportCore.cpp` ~:2598, ~:2675-2760) | Evict unit = a whole owned mesh (tile), as §MEM_GROWTH M2 already concluded. His 2× hysteresis and grace frames are the idea to copy for our promote/demote band |
| G2 | **CPU copy kept beside the GPU copy** | `A.meshCache` filled at `streaming.js:2591`, `:2645`; only reset at `scene.js:478` and `streaming.js:4350`; no per-entry release found on main (`git grep` for `delete A.meshCache` = 0) | `091b4d411` (23 Aug 2026): CPU triangle shadow and cull scratch "bound to residency". Per-mesh resident-chunk refcount; released at zero, refilled from chunk bytes on next residency. Their wasm heap had grown past 2 GB on a 66-model session for exactly this reason | Hospital: 324.8 MB + 50.2 MB BVH **[M]** of batch-only duplicates (§1.1). Release them, refetch from the resident blob on demand |
| G3 | **Whole DB lives in the sql.js heap** (a) | `new SQL.Database(new Uint8Array(...))` at `scene.js:1296`, `:1419`, `:1421`; `streaming.js:3835`, `:3917`, `:4038` | Sidecar streamed by HTTP Range (`23dc5dac4`, 30 Jun 2026); `viewer.addUrl(url, {cache:true})` OPFS cache filled from the viewer's own ranged reads (`e5072460c`, 24 Aug), background completion when idle 1.5 s (`73f8e6aea`) | Geometry DB stays on disk; the heap holds pages. Hospital geo.db 228.6 MB **[M]** |
| G4 | **Range reads exist but nothing switches them on** | `streaming.js:372`, `:2382`, `:2557` read `A._useRangeStream` / `A._rangeDb`; `clash_narrow.js:401`; `lib/httpvfs.js` is loaded at `viewer.html:1042` and listed in `modules.json:832` | same as G3 | See below: this is a bigger finding than "switched off" |
| G5 | **No chunk-contiguous layout** (needed before range reads pay) | `component_geometries` row order is build order, not spatial order (not checked per DB; **[?]**) | `e1be2f208` (30 Jun): reorder geometry into Morton-order chunks so each chunk is ONE contiguous byte range, bake a chunk TOC. Measured by him: a 531 MB model fetched 2.25 GB (4.2× read amplification) before, 531 MB (1.0×) in 72 requests (was 2,036) after. Chunk size 4 MB (`ChunkPlanner.h`, `WGPU_CHUNK_VERTEX_BYTES_LIMIT`), concurrency cap 2 in flight (`kMaxWebInflightChunks`) so first chunks finish and paint first | For SQLite: insert geometry rows in tile / Morton order so a tile's pages are adjacent. Same effect on page-range reads. Build-pipeline change, distributed via OCI |
| G6 | **No memory budget or pressure policy** | heap is only LOGGED (`city.js:57 §CITY_MEM`, `chainage_grid.js:359`, `civil_sections.js:150`, and others). No module read in this pass decides anything from it | `ab9902430` + `6201c4052` (23 Aug): two-tier memory. Required allocations are eager and fallible; the chunk pool is an elastic cache that grows only to a budget and yields on failure. Budget recomputed live from the device report; margin has a learned part because drivers refuse while still reporting free memory. Web build: fixed ceiling (`budget_.setHardCap(3072 MB)` under a 4 GB wasm heap, `ViewportCore.cpp:1790`) plus pressure feedback | We have no GPU memory query in a browser. Idea to take: a ceiling + "evict on refusal" instead of growing until the tab dies. Inputs we may use: `performance.memory` (Chromium only), `navigator.deviceMemory` **[availability to be checked per browser]** |
| G7 | **Vertex bytes per vertex** (§1.1: 26 B/vert in the scene attributes alone, ~173 B/vert all-in on the fit) | `blobToGeometry` builds Float32 position + Float32 normal (+ Uint16/32 index): `scene.js:~2370-2425` | `IfcViewFormat.h` v6/v7: 12 B per vertex on the wire/GPU: position u16×3 against a per-mesh AABB, normal octahedral i8×2, colour u8×4. Zstd-compressed per chunk (v16) | `prompts/CPE_4D_PERF_MEM_STUDY.md` §R12 lever 2 (Int16 normalised normals: about 246 MB JS + 169 MB GPU on Hospital **[M arithmetic]**) is the half-step. Full position quantisation is a separate, larger change |
| G8 | **Congruent-but-different-hash meshes** | per-hash cache at `A.meshCache`; instanced-vs-batched split by instance count | `fcab7fb8d` (8 Oct 2026): `MeshDedup` folds a rigid-motion copy (same vertex count / indices / colours, Kabsch fit within 0.1 mm) into an instance of the first. His case: 84,729 rebar sweeps, 85,749 meshes → 10,258, decompressed geometry 3.6 GB → 0.2 GB | **[?]** unknown for our fleet. Probe first. Our lamp-pole dup ratio (4.8×) is repeated corners inside a mesh (facet soup), not repeated meshes, so this is a different problem from §MEM_GROWTH M4 |
| G9 | **Whole-DB save per op** (§SCALE item 2) | §KRN_PERSIST rewrite | none in his viewer (read-only sidecar) | Not borrowed. Keep the "save deltas" rule from PERF BUDGET |
| G10 | **Chainage tiles** (c) | none built; spec in `prompts/CIVIL_HIGHWAY_JELAPANG.md` §MEM_GROWTH M3 | Morton chunking above, plus coarse-first: his web loader reads only the geometry metadata block before first paint (`IfcViewFormat.h` v15), element properties fetched lazily | M3 stays civil-only on the chainage axis. Morton order is the building-side counterpart |

### 3.1 Finding on G4: the range-read path has no producer
`A._useRangeStream` and `A._rangeDb` are READ in `streaming.js`, `clash_narrow.js`, but ASSIGNED NOWHERE on `origin/main @ 5038e6d5d`:
`git grep -n "_useRangeStream"` and `"_rangeDb *="` across `viewer/` (excluding `lib/`) return only reads; `createDbWorker`
appears only inside the minified `lib/httpvfs.js`. The pickaxe `git log -S"_useRangeStream"` finds only the initial migration
commit `818ae9f3c` for the viewer sources. §R12 reached the same conclusion on 2026-09-01: "`lib/httpvfs.js`, `_useRangeStream` is
DEAD CODE — never assigned anywhere" (`prompts/CPE_4D_PERF_MEM_STUDY.md` §R12 lever 4).
So the benchmark's wording "bundled but switched off" understates it. There is a consumer and a vendored library, and no code that
creates the worker or sets the flag. `docs/BrowserScaleBenchmark.md` §SCALE ("What exists for streaming") should be corrected when
this spec is acted on. Unverified: whether our hosts (OCI bucket, GitHub Pages) serve `Accept-Ranges` / 206 for our DBs.
WI-4 starts with that check.

---

## 4. Proposed work items

Ordered by expected memory gain per effort. **[M]** measured, **[E]** estimate, **[?]** unknown. Each item states the PERF BUDGET
cost (vertices and heap added or removed), then a witness that names the issue it proves and can say `VACUOUS` / `INCONCLUSIVE`
/ `WRONG`. Landing: `bim-ootb` in a `/tmp/wt-*` worktree off `origin/main`; nothing here edits bim-ootb now.
Witness rules common to all items: heap read from `performance.memory.usedJSHeapSize` (Chromium); the same scripted run is done
before and after; the shipped `§` lines are read first (PRIMAL LAW 3); visual checks are never the evidence (FUNDAMENTAL LAW).

**WI-0 — one heap ledger line (instrument, gain 0).**
- Goal: a shipped `§MEM_LEDGER` line at the end of a load: heap, scene verts, bytes by owner (scene attributes, `meshCache`,
  BVH, SQLite images, queues), and the count basis named (stored geometry verts vs scene verts). §R12 had to build this by hand
  in a throwaway probe (`scripts/probe_memory.js`); every item below needs it, and §1.1's vertex-count mismatch needs it.
- Where: `streaming.js` end-of-stream (near `A.buildingsRendered` set), reusing the probe's census.
- Cost: reads existing arrays only, no copies, ~0 heap.
- Witness W-LEDGER (issue: "heap numbers on this page disagree on what a vertex is"): ledger sum within 10 % of heap, else
  `WRONG`; zero geometries counted → `INCONCLUSIVE`.
- **SPEC (2026-12-11, before code).** `A.memLedger(reason)` in `streaming.js`, returns the object and prints one line:
  `§MEM_LEDGER reason= heapMB= limitMB= | sceneMB= (pos= norm= idx= other=) sceneGeoms= | cacheEntries= cacheOnly= cacheOnlyMB=
  | bvhMB= (cache= scene= batched=) | sqliteMB= (per handle) | sumMB= residualMB= residualPct= | VERTS bufVerts= bmUsedVerts=
  bmReservedVerts= cacheVerts= drawnVerts=`.
  Count bases, named once so no later number is ambiguous: **bufVerts** = Σ `position.count` over unique scene geometries (what is
  allocated, includes BatchedMesh spare capacity); **bmUsedVerts / bmReservedVerts** = Σ `vertexCount` / `reservedVertexCount` over
  each BatchedMesh's live `_geometryInfo`; **cacheVerts** = Σ `position.count` over `A.meshCache` (one per stored geometry hash, the
  "stored geometry" basis); **drawnVerts** = instance-expanded (InstancedMesh verts × `count`, plus each live batched instance's
  geometry `vertexCount`). `cacheOnly` = a `meshCache` geometry no scene mesh holds (its data was copied into a BatchedMesh), the
  WI-1 target. BVH bytes = Σ `_roots[i].byteLength` (+ `_indirectBuffer`) of three-mesh-bvh 0.8.0 trees, cache and scene geometries
  each counted once, plus BatchedMesh `boundsTrees`. SQLite = `PRAGMA page_count × page_size` per distinct open handle (`A.db`,
  `A.libDb`), the §R12 method. Emitted at stream end (`reason=stream_end`) and when the deferred BVH chain finishes
  (`reason=bvh_done`, since BVH bytes do not exist before it). Reads existing arrays only; logs its own `ms`.
  `heapMB` absent (non-Chromium) → line says `heap=n/a` and the witness is `INCONCLUSIVE`.
  Spec amended after the first run (same day): the ±10 % gate is judged on a **GC-settled** line (`reason=witness_gc`, two
  CDP `HeapProfiler.collectGarbage` calls first) because an uncollected heap holds garbage that is no owner's. The first run,
  uncollected, read residual 10.6–11.4 % → `WRONG`; that verdict stands in the log as the reason for the amendment.
- **✅ DONE (W-LEDGER PASS, 2026-12-11)** — bim-ootb #3907: `viewer/streaming.js` `A.memLedger`, witness
  `viewer/tests/witness_mem_ledger.js`. Hospital, cold, headless swiftshader, local static server, split pair:
  `§MEM_LEDGER reason=witness_gc heapMB=1599.8 | sceneMB=788.8 (pos=348.3 norm=348.3 idx=92.1) sceneGeoms=3435 | cacheEntries=20575
  cacheOnly=19176 cacheOnlyMB=349.5 cacheSharedMB=17.7 | bvhMB=53.2 (cache=50.5 scene=2.6) | sqliteMB=257.3 (meta=28.7 geo=228.6) |
  sumMB=1448.8 residualMB=151.1 residualPct=9.4 | VERTS bufVerts=30434800 bmUsedVerts=29707600 bmReservedVerts=29707600
  cacheVerts=14588283 drawnVerts=40115290` → `§W_LEDGER_VERDICT PASS` (7/0, redControl detected). Logs persisted at
  `~/.cache/bim_perf/2026-12-11_wi0/`. Margin is thin: the in-app (uncollected) lines read 10.7–10.8 %.
  **What it settled:**
  1. **The vertex mismatch (§1.1).** THRESHOLD's 13.5 M is the *stored geometry* basis (`cacheVerts` 14.59 M, one per hash);
     §R12's 29.55 M is the *scene buffer* basis (`bufVerts` 30.43 M), larger because BatchedMesh holds a copy per batched
     element (`bmUsedVerts` 29.71 M, no spare capacity: used = reserved). Drawn, instance-expanded: 40.1 M. Bytes-per-vertex
     figures must now say which: 0.173 GB/M fit is per *stored* vertex.
  2. **WI-1's target re-measured:** cache-only duplicates 349.5 MB + cache BVH 50.5 MB ≈ **400 MB** (was 324.8 + 50.2 on
     2026-09-01). 19,176 of 20,575 entries.
  3. **§R12's residual attribution was wrong.** It put ≈165 MB on "streamQueue, _batchMeta, guid maps…". Measured by dropping each
     APP collection ≥ 5,000 entries and collecting (`§W_LEDGER_DROP_PROBE`): `_positionRows` 9.9, `guidMap` 2.7, `streamQueue` 14.4,
     `_instanceGuids` 1.2 = **28.2 MB**. About **123 MB of the 151 MB residual has no named owner [?]** — a ledger gap for a
     later pass (candidates not yet measured: sql.js WASM memory beyond the page images, module-level maps outside `APP`).

**WI-1 — release `meshCache` batch-only duplicates (G2).**
- Gain: Hospital 324.8 MB + 50.2 MB BVH ≈ 375 MB **[M]**, about a quarter of the 1,546–1,577 MB heap. General: helps buildings too.
  Not measured on the civil road **[?]**.
- Effort: medium. §R12 names 5–6 consumers (DLOD promote, x-ray / Time Machine re-stream, measure, find, `slotGeo`). `slotGeo`
  keeps a reference to the same geometry, so deleting cache entries alone frees nothing: both must go. Re-read each consumer's
  current lines first (the §R12 line numbers date from 2026-09-01; current `meshCache` reads are at `streaming.js:1521`, `:2480`,
  `:2675`, `:2934`).
- Idea source: Bonsai `091b4d411` (CPU copy follows residency, refetch on next need).
- Cost: removes heap, adds one blob decode per refetch (`blobToGeometry`, ms-scale per §R12).
- Witness W-MC-FREE (issue: "source geometry duplicated beside BatchedMesh copy"): `§MEM_LEDGER` before/after: batch-only
  entries 0 and heap drop within 15 % of the 375 MB figure. `VACUOUS` if batch-only entries were already 0. `WRONG` if any
  consumer logs a refetch miss, or per-element pick / hide / Time Machine restream results differ from the pre-change hashes.
- **SPEC (2026-12-11, before code; consumer list from a code read of bim-ootb `origin/main @ cda870f22`).**
  *Measured target (WI-0 ledger, Hospital):* 19,176 of 20,575 `meshCache` entries are cache-only, 349.5 MB + 50.5 MB BVH.
  *Fact that shapes the design (three r186 `BatchedMesh.setGeometryAt`, `lib/three.core.min.js`):* the batched index is written as
  `vertexStart + localIndex`, and `_geometryInfo[id]` keeps `vertexStart / vertexCount / indexStart / indexCount`; `getBoundingBoxAt(id)`
  computes a box from the batched buffers. So every element's triangles are **already in the BatchedMesh**: most readers need a
  zero-copy *slot view*, not the source geometry.
  *Design — one owner, three helpers in `streaming.js` (AD-style: one implementation, readers call it, no per-reader copies):*
  1. `A.slotView(bm, slotId)` → `{ position, index, indexStart, indexCount, vertexStart, vertexCount, geometryId }` over `bm.geometry`
     (geometryId = `bm._instanceInfo[slotId].geometryIndex`). No allocation beyond the small object.
  2. `A.slotBox(bm, slotId, target)` → `bm.getBoundingBoxAt(geometryId, target)` (local box; caller applies the instance matrix as today).
  3. `A.geoFor(hash)` → `A.meshCache[hash]` if resident, else decode the blob from `A.libDb` / `A.db` with `A.blobToGeometry` into a
     **bounded transient LRU** (budget logged), never back into `meshCache`. For the few readers that need a standalone BufferGeometry.
  4. **Release** at stream end, after flush and the deferred BVH chain: every cache-only entry → `disposeBoundsTree()` on its BVH,
     drop the `meshCache` key; `userData.slotGeo` stores the **hash** per slot instead of the geometry. Logs
     `§MC_RELEASE entries= freedMB= bvhFreedMB= kept=` (kept = entries a scene mesh still holds, i.e. InstancedMesh shared geometry).
  5. **Re-stream** (x-ray / Time Machine rebuild from `streamQueue`): `streamTick` skips an element whose hash is not in `meshCache`
     (`streaming.js:2772`) — after release that would DROP every batched element silently. The existing per-batch `hashesNeeded` fetch
     (`streaming.js:2647`) must run before that skip for re-streams too; the release runs again at the re-stream's end.
     Log `§MC_REFETCH new= ms=` per re-stream.
  *Consumers (each moves to a helper; line numbers at cda870f22):*
  | reader | needs | moves to |
  |---|---|---|
  | `civil_sections.js:78` `_batchIndex` (box + inverse for section probe) | box, then triangles of hits | `slotBox` + `slotView` |
  | `civil_sections.js:192` plan boxes | box | `slotBox` |
  | `civil_sections.js:251` section cut `_triCut(pos, index, 0, count, M…)` | triangles | `slotView` (same call as the merged path: `indexStart…indexStart+indexCount`) |
  | `speed_zones.js:471` per-guid triangles | triangles | `slotView` |
  | `dlod_nav.js:544` `_realGeometry` (overlay hoist cross-fade mesh) | standalone geometry | `geoFor(hash)` |
  | `streaming.js:3697-3745` `_consolidateBatched` (copies slots into a new BatchedMesh) | standalone geometry per slot | `geoFor(hash)`; it already refuses a batch with a slot lacking geometry (`noGeoKept`) — that guard must count a hash as present |
  | `streaming.js:1616` civil ROW outline | geometry | `geoFor` (already has a DB fallback — fold into the helper) |
  | `streaming.js:3031` `_flushInstanced` | geometry at flush | unchanged (runs before release) |
  | `measure.js:1263`, `:1904` | geometry (already DB fallback, but writes it BACK into `meshCache`) | `geoFor` — must not re-grow `meshCache` |
  | `tools.js:1428/1435/1555` fixture face fill, find | geometry | `geoFor` |
  | `nf_room.js:47/61`, `lp_chain.js:491`, `navigate_find.js:45` (readiness by key count > 20) | geometry / readiness | `geoFor`; readiness must not depend on cache size |
  | `clash_narrow.js:377-485` | geometry + BVH | already "meshCache else run-local transient from geo.db"; keep, it builds its own transient BVH |
  *PERF BUDGET:* frees ~400 MB on Hospital [M target]; adds one blob decode per `geoFor` miss (ms per hash, §R12) and an LRU whose
  budget is logged. No new geometry, no vertex added.
  *Witness W-MC-FREE* (as above), concretely: (a) `§MEM_LEDGER reason=witness_gc` before/after on the same cold Hospital run:
  `cacheOnly=0` and heap drop ≥ 85 % of the before-run's `cacheOnlyMB + bvh.cache`; (b) result hashes equal before/after for:
  per-element pick on a fixed ray set, section cut segment count on a fixed plane, a hide/show round trip, an x-ray re-stream element
  count (`§CONTRACT_CHECK streamed=`). Any `§MC_REFETCH` miss or a differing hash → `WRONG`; `cacheOnly` already 0 → `VACUOUS`.
  Lands in parts if it must (each part its own PR and witness line): P1 helpers + readers moved (no release, hashes must be
  identical — proves the readers) → P2 release + re-stream refetch (the heap drop).
- **✅ P1 DONE (W-MC-SLOT PASS, 2026-12-11, bim-ootb #3909).** Helpers + readers moved, nothing released yet. Hospital, cold,
  headless: `§W_MC_SLOT_VERDICT PASS slots=38006 decodeCompared=38006` — slot view vertices exact, triangle sets equal, boxes ≤1e-6,
  a fresh `_decodeHash` equals the batched slot for all 20,094 hashes, refiner counter unmoved (1,772,001 → 1,772,001), red control
  32,446. Logs `~/.cache/bim_perf/2026-12-11_wi0/mcslot*`. **Two facts the first runs found (both now in the witness):**
  1. three-mesh-bvh `computeBoundsTree` reorders a cached geometry's index IN PLACE (5,020 / 5,020 index "mismatches" were the same
     triangle set; the batch equals a fresh decode). Harmless; compare triangle sets, never index order.
  2. **Real defect, fixed:** the silhouette refiner's 4 M-added-vertex budget (`silhouette_refine.js` `SIL_MAX_ADDED_VERTS`) is global
     and never reset, so a re-decode after it runs out comes back UNREFINED, with a different vertex count than the batch holds. Now
     the stream records refined hashes (`A._silRefined`) and `_decodeHash` passes `silMode 'replay'` (refine, no budget, stats
     untouched) or `'skip'`. Also note: the shipped `§DUCT_SILHOUETTE` line prints mid-stream (at `§PHOTO_PREWARM`), not at load end
     (1,370,322 printed vs 1,772,001 final on Hospital).
- **✅ P2 DONE (W-MC-FREE PASS, 2026-12-11, bim-ootb #3912) — WI-1 ✅.** `A._mcRelease` at stream end, before the BVH chain;
  refine decision replayed per hash on every later decode (stream re-fetch, `geoFor`, clash transient). Hospital, two cold isolated
  loads, GC-settled: `§W_MC_FREE_VERDICT PASS heapKeep=1600.2 heapFree=1177.8 drop=422.4 target=400.0` — **−26 % heap**; 200 pick
  rays identical guid@distance; decode == batch for 38,006 slots before and after a TM-style re-stream (63,065 elements both);
  `§MC_RELEASE entries=19176 freedMB=349.5 kept=1399`. Not claimed: background BVH still ~57 s (time is in the 1,399 kept shared
  geometries). Also found: re-streams already re-fetch everything (`clearStreamed` empties `meshCache`), so the old per-re-stream
  refiner-budget drain was a pre-existing defect, now closed by the replay record. Civil road: not measured [?].
- ~~▶ NEXT = P2~~ (superseded by the line above; kept for the record) (one PR): at the end of the deferred BVH chain, for every `meshCache` entry no scene mesh holds:
  `disposeBoundsTree()`, delete the key, delete `slotGeo[slot]` (the hash stays) → `§MC_RELEASE entries= freedMB= bvhFreedMB= kept=`.
  Before `streamTick`'s skip (`if (!hash || !A.meshCache[hash]) continue;`), re-streams must fetch the missing hashes through the
  existing per-batch `hashesNeeded` fetch → `§MC_REFETCH new= ms=`, release again at their end. `_consolidateBatched` and dlod hoist
  already go through `slotGeometry`. Witness W-MC-FREE: `witness_mem_ledger.js` GC-settled before/after (cacheOnly=0, drop ≥ 85 % of
  400 MB) + `witness_mc_slot.js` adapted (slotGeo absent, decode == batch) + an x-ray re-stream count equal to `§CONTRACT_CHECK
  streamed=63065`. Open: `A._geoLruMax` 64 MB is a starting value, not measured — log `§MC_GEOFOR` after a section-cut/measure run.

**WI-2 — weld duplicate corners, civil, Phase A (G7 partial; = §MEM_GROWTH M4-A).**
- Gain: probe measured −19.7 % vertices on the civil set (22,048,006 → 17,701,565; vertex blob 264.6 → 212.4 MB;
  `maxNormalDeltaDeg` 0.154) **[M, probe only, not wired]** (`prompts/CIVIL_HIGHWAY_JELAPANG.md` §MEM_GROWTH M4-A RESULT).
  Applying the 0.173 GB/M-vertex fit to the 4.35 M vertices removed gives up to about 0.75 GB **[E]**; the real heap effect is
  unmeasured until `§VERT_WELD_LOAD` is read from a browser run, and that run needs the owner's go (GPU rule).
- Effort: small to medium; spec and probe exist; wiring is `import_db_builder.js` and the save path in `scene.js` (lines have moved
  since the spec: `§MESH_SLIM_SAVE` is now near `scene.js:973-990`), civil-gated by `A.isCivilModel()` (`streaming.js:321`).
- Not borrowed from Bonsai (his gain here is mesh quantisation, not welding). Listed because it is the cheapest civil item.
- Witness: W-M4 as already specced (`§VERT_WELD ... vertsBefore= vertsAfter=` and `§VERT_WELD_LOAD heapMB= loadMs=`); 0 rows welded → `INCONCLUSIVE`.
  Phase B (smooth poles) stays blocked on the owner's look ruling.

**WI-3 — Int16 normalised normals (G7 half-step; §R12 lever 2).**
- Gain: Hospital about 169 MB scene + 77 MB `meshCache` ≈ 246 MB JS, plus 169 MB off the GPU copy **[M arithmetic]**. If WI-1
  lands first the `meshCache` part is already gone and the gain is the 169 MB scene part.
- Effort: medium. Four touch-points named in §R12 (`blobToGeometry`, merged-path normals, BatchedMesh buffer type, and the
  disabled `§NORMAL_REPAIR`). Risk is LOOK, so it is gated by a seeded luma-RMS witness, as §R12 specified.
- Idea source: Bonsai `IfcViewFormat.h` v6/v7 (small oct-encoded normal).
- Witness W-NORMAL16 (issue: "normals cost 4 B per component"): `§MEM_LEDGER` normal bytes halve; shading difference measured
  as per-vertex angle delta, max asserted (not a screenshot). Zero normals converted → `INCONCLUSIVE`.

**WI-4 — start the range-read path for URL-served DBs (G3, G4).**
- Step 4a (no code): verify the real hosts answer a `Range` request with 206 for a ~250–630 MB DB, and record headers. If not,
  the item is blocked on hosting, not on code.
- **✅ Step 4a DONE (2026-12-11, curl, log `~/.cache/bim_perf/2026-12-11_wi0/wi4a_range.log`) — hosting does NOT block WI-4.**
  OCI `bim-ootb` bucket, `buildings/Hospital_extracted.db` (263,307,264 B), `Range: bytes=1000-4095` → `206 Partial Content`,
  `accept-ranges: bytes`, `content-range: bytes 1000-4095/263307264`, `etag`, `access-control-allow-origin: *`, and
  `access-control-expose-headers` includes `content-range, content-length, accept-ranges, etag`; CORS preflight with
  `Access-Control-Request-Headers: range` → 200, `access-control-allow-headers: range`. GitHub Pages: `206`, `content-range`
  on a real asset (`viewer/lib/sql-wasm.wasm`). Note: the `bim-ootb-live` bucket lists no `buildings/Hospital*` object, and
  GitHub Pages serves no Hospital DB (404), so the Range witness runs against the `bim-ootb` bucket or a local server.
- **⚠ WI-4b PREMISE FALSIFIED BY CODE READ (2026-12-11) — do not build the range producer as specced below.** The vendored
  httpvfs worker (`viewer/lib/sqlite.worker.js`, `LazyUint8Array.getChunk`) stores every fetched chunk in `this.chunks[...]` and
  never evicts. A full stream reads nearly every geometry page, so ~229 MB would move from the page heap into the WORKER's memory
  — same tab, same renderer process. `performance.memory` (page isolate only) would show a drop the tab never got: a proxy measured
  wrong. Patching the minified vendored lib to bound it is not acceptable (one copy, one version).
- **WI-4 REDESIGN — DROP-AFTER-STREAM (spec, same day, before code).** Facts it rests on:
  1. sql.js keeps the DB file in emscripten MEMFS as a JS typed array (`common/lib/sql-wasm.js`: node data `a.Ha`, grown with
     `new Uint8Array`), and `Database.close()` unlinks it (`sa("/"+this.filename)`). So `A.libDb.close()` lets GC reclaim the
     image — unlike the SQLite page cache inside WASM memory, which is small and never shrinks.
  2. After WI-1, what still needs the geometry DB once streaming ends is ENUMERABLE: (a) `geoFor` misses for batch-only hashes —
     serve them by COPYING the slot range out of the BatchedMesh (exact: W-MC-SLOT proved batch == decode for all 38,006 slots),
     via a `hash → (bm, slot)` index built at `§MC_RELEASE`; (b) whole-DB features — section cut + elevation (`grid_overlay.js:613,
     :701`), save fold (`scene.js:994-1015`), open-merge (`scene.js:1337-1465`), IFC export (`export_menu.js:31`,
     `ifc_export_shared.js`), door real XY (`nf_tree_lens.js:750`, `rule_checklist.js:866`), road panels (`cpe_road_panels.js:22`),
     a tools.js lookup (`:43`), the civil ROW outline fallback (`streaming.js` `§CIVIL_REF_LOOK`), `clash_narrow` transient fetch,
     city archetype swaps (`city.js`); (c) a re-stream (TM / x-ray: `clearStreamed` + `streamBuilding`).
  *Design:* `A.ensureLibDb()` → Promise of the geometry DB: resident → resolve now; dropped → re-open from the IndexedDB copy
  already written on first load (`_checkCache(geoUrl)`; Hospital 229 MB < the 400 MB cache cap), else network — logs
  `§GEO_DB_REOPEN source= ms= bytes=`. Each (b) caller awaits it (they are user actions: a click, a menu, a save). The stream path
  (c) awaits it before its first fetch. `A._geoDbDrop(reason)` after `§MC_RELEASE` + the BVH chain: close + null `A.libDb`, log
  `§GEO_DB_DROP bytes= heapBeforeMB=`. Split pair only (a monolith's `A.db` holds metadata too and is never dropped). `?geoKeep=1`
  keeps the old behaviour for the witness A/B. Phones gain the most (no second copy of the geometry at all after load).
  *Cost:* a re-stream or a whole-DB feature pays one re-open (IndexedDB read of ~229 MB, time to be MEASURED) and the heap is back
  up while it is open; a feature that is done may drop it again (same rule).
  *Witness W-GEO-DROP:* KEEP vs DROP, two cold isolated loads, GC-settled `§MEM_LEDGER` (sqlite `geo` share → 0) and heap drop
  ≥ 85 % of KEEP's `geo` page image; picks + slot copies identical; a section cut + a save round trip + a TM re-stream each work
  after the drop and log `§GEO_DB_REOPEN`; `source=network` on the second open of a cached building → WRONG (it was cached).
  OPEN, measured not guessed: the re-open time on Hospital, and whether `geoBuf` (the fetched ArrayBuffer) is retained anywhere
  else (if it is, closing frees nothing — the ledger will show it).
- **WI-4 payoff MEASURED (2026-12-11, throwaway probe, log `~/.cache/bim_perf/2026-12-11_wi0/geo_drop_probe.log`).** Hospital,
  cold, headless, after WI-1, GC-settled: `A.libDb.close(); A.libDb = null` → `§MEM_LEDGER` heap **1,177.8 → 949.2 MB (−228.6 MB,
  exactly the geo page image)**, sqlite `geo=228.6 → gone`; no other APP buffer > 10 MB (`§GEO_DROP_PROBE_BIGBUFS none`), so the
  fetched buffer is NOT retained elsewhere. With WI-1: Hospital 1,600 → 949 MB (−41 %) when both land.
- **Scope narrowed by code read (same day):** a re-stream (TM `§TM_UNMERGE`, x-ray) ALREADY re-opens the geometry DB — `streamBuilding`'s
  split path re-reads `geoUrl` from the IndexedDB cache and `new SQL.Database(...)` on every call (`streaming.js` §S260b Phase 2,
  `§GEO_CACHE_CHECK`). No change there. What needs `ensureLibDb` is the sync whole-DB list in (b) above. Classification for P1:
  already async or user-action entry points (await at the entry): save fold, open-merge, IFC export action, clash transient fetch,
  grid 2D section / elevation render entry. Sync checks that must not change their answer while dropped: `export_menu.js ifcInput`
  (record the geo table names at drop time), door real XY in `nf_tree_lens.js` / `rule_checklist.js` (they feed rule results —
  must await, never fall back to coarse: that would change a result). Civil-only: earthworks volume, `tools.js:43`, ROW outline
  (runs before the drop). City mode: never drop (archetype swaps own `libDb`).
- **✅ WI-4 drop-after-stream BUILT (W-GEO-DROP PASS, 2026-12-11, bim-ootb #3917).** Clinic (geo 115.6 MB, cacheable), two
  cold isolated loads KEEP vs DROP, DB closed again before each exercise: `§W_GEO_DROP_VERDICT PASS heapKeep=424.1 heapDrop=308.6
  freed=115.5` (−27 %); picks, batch copies (400), door XY, section cut, save bytes (128,802,816), re-stream (16,041) identical;
  3 re-opens all `source=idb`, 249–1,485 ms. Logs `~/.cache/bim_perf/2026-12-11_wi0/geodrop*`. Door real XY now ONE accessor
  (`A.doorRealXY`) instead of two copies.
- **✗ WITHDRAWN (same day) — "Chrome IndexedDB refuses one value > 133,169,152 B, so Hospital is never cached".** That was a TEST
  ARTIFACT: the refusals came only from the witness's isolated (incognito-style) browser contexts; every default-profile run logged
  `§CACHE_WRITE_OK url=Hospital_geo.db size=228.6MB` (ledger ×2, W-MC-SLOT). Users on a normal profile have Hospital cached and
  offline as before. The owner asked "previously it could and now it couldn't?" — no: nothing changed for users; the claim was mine
  and wrong. WI-4c is withdrawn with it. W-GEO-DROP now launches a fresh NORMAL profile per load (bim-ootb #3922). The
  "drop only if cached" guard stays: it is right for any DB a browser genuinely cannot cache (e.g. > the 400 MB skip).
- **✅ WI-4 on Hospital (normal profile, 2026-12-11):** `§W_GEO_DROP_VERDICT PASS heapKeep=1177.7 heapDrop=949.2 freed=228.5`; re-opens
  `source=idb` 0.5–1.2 s; picks, door XY, section, save bytes (269,774,848), re-stream (63,065) identical. **Hospital total with WI-1:
  1,600 → 949 MB (−41 %), measured.** Phone / merged path: the drop is skipped (`A._mergeActive`, bim-ootb #3921) — `geoFor` cannot
  copy back out of world-space merged buckets; phones get WI-1 only. LTU_AHouse is a monolith + library, not a meta/geo pair, so it
  gets WI-1 only; its saving is NOT measured yet.
- **✅ Re-stream fixes (bim-ootb #3923, 2026-12-11).** (1) Mine, from #3917: after the drop a stream start drew nothing (`streamTick`
  waits for `A.libDb`); `streamBuilding` / `flyTo` now re-open first; W-GEO-DROP re-streams from the closed state. (2) Pre-existing:
  `clearStreamed` / `cityClear` never reset `_batchMeta` / `guidMap` / `_batchStoreyMap` / `_batchDiscMap` — each re-stream added a full
  set and kept removed meshes reachable. W-RESTREAM-CLEAN (Clinic): counts stable over 2 re-streams, heap 309 → 322 → 322 MB.
- **Residual named (2026-12-11, sampling heap profiler, Hospital, log `residual_hospital.log`).** 93.4 MB of live JS objects, diffuse:
  sql.js query results ≈15 MB, slot registration rows ≈9 MB, three.js objects / DLOD traverse / materials a few MB each; ~36 MB outside
  the JS object heap [inferred: sql.js WASM memory grown while the geometry DB was open]. No site > ~15 MB → not a lever. Closed.
- **CPU-normals release: REJECTED by reader search.** After load, normals are read on the CPU by `gi_still.js:417` (photoreal bounce
  copies every mesh array), `_geoFromBatch` (geoFor copies), `lp_chain.js:863` (shares attributes) and three.js context restore.
  Dropping them would change photoreal output. The safe form is WI-3 (Int16 normalised): snorm16 step 1/32767 → max error ≈ 0.0015°,
  halves normals CPU + GPU (Hospital −174 MB each, LTU −150 MB). Needs the owner's look ruling (§5 Q5) — asked 2026-12-11.
- **Device / building matrix (2026-12-11, production files, fresh normal profile, GC-settled, logs `ledger_ltu2.log`, `ledger_matrix.log`):**
  | building · path | before | now | note |
  |---|---|---|---|
  | Hospital · desktop | 1,600 MB | 949 MB | WI-1 + WI-4 |
  | Hospital · phone-emulated (Pixel 5, batched: swiftshader has multi_draw) | not run | 842 MB | WI-1 + WI-4 |
  | LTU_AHouse · desktop (122,210 elements) | 2,166 MB | 1,549 MB (−617, −28 %) | WI-1 only — geo DB not dropped |
  | LTU_AHouse · phone-emulated | not run | 1,477 MB | still ≫ the ~0.6 GB phone tab figure |
  Correction: production LTU is a meta/geo split pair on the `bim-ootb` bucket (meta 39.9 MB, geo 615.3 MB, stored gzip-encoded), not
  the stale local monolith (2 May, no geometry table — loaded nothing). LTU's largest remaining item is its **615.3 MB geometry DB**:
  above the viewer's own 400 MB cache cap (`§CACHE_WRITE_SKIP_TOO_LARGE`), so never cached → every visit re-fetches it and WI-4
  correctly skips the drop.
- **§MODELLER-MEM — RAISED 2026-12-12 (owner: "good, sure", from the Modeller session): its step 1, a Modeller `§MEM_LEDGER` on a real
  building, is next in this lane's queue after the open items above.** Why: the Modeller's very-large-model limit is now its main gap vs
  installed apps and That Open's 572K claim (BIMCompiler `MODELLER_MASTER.md` §TOP-PARITY BIG PICTURE + handoff 2026-12-12b). Measured by
  the Modeller session: Terminal open = 177 MB JS heap (GC'd, `Runtime.getHeapUsage`), which EXCLUDES ArrayBuffer stores, while its scene
  holds 9.6 M vertices (≈ 1.6 GB at this file's 0.17 GB / M fit [E]); page open 8.7 MB JS / 11 MB heap (`BROWSER_BOOT_WEIGHT.md`
  §MEASURED 2026-12-12). Already fixed on the Modeller side today: removed meshes now disposed (W-FOLD-GPU), per-fold OCCT seed leak
  (seed cache, bim-ootb #3946). Lessons from this file to carry over: WI-1 (free CPU copies after upload), WI-4 (close the geo DB; lead
  `open_building_db.js:27` `_buf`), and the §BATCH_APPEND regression (×1.5 slack + 32-bit indices) before any Modeller batching.
- **§MODELLER-MEM — queued for later (owner 2026-12-11; pointer in `MODELLER_MASTER.md` §NEXT (e)).** Nothing above reaches the
  Modeller: its own loader, no `streaming.js` / `scene.js` (`modeller/modules.json` lists 12 viewer files, none of the memory ones;
  the shared `clash_narrow.js` change is a no-op there — it tests for viewer-only helpers). Leads from a code read, all UNVERIFIED:
  (1) `modeller/open_building_db.js:27` keeps `_buf = b` beside `new SQL.Database(b)`; sql.js copies the file into MEMFS, so the
  DB may be held TWICE unless `_buf` is needed later (e.g. save) — check its readers first; (2) the Bonsai kernel worker caches
  tessellated meshes by hash (`bonsai_kernel_worker.js:22`) — unknown whether those duplicate scene copies; (3) no heap ledger
  exists (only a per-op heap delta in `bonsai_ifc.js:413`). Order: a Modeller `§MEM_LEDGER` on a real building → act on what it
  shows → the same witness style as WI-1/WI-4 (same answers before/after, GC-settled heap).
- **✅ LOADING L3 — `§DUP_SHELL_FAST` (bim-ootb #3930, 2026-12-11; owner, live LTU: "stuck after meta loading").**
  First a regression check, because the owner suspected today's patches: A/B, cold, fresh normal profile, same local files,
  morning `cda870f22` vs main (logs `~/.cache/bim_perf/2026-12-11_wi0/ab.log`): today's memory work made NO phase slower (LTU first
  mesh → stream end 40.2 → 22.6 s, heap 2,076 → 1,551 MB; Hospital equal-or-faster). The stall is `§DUP_SHELL` (#2677, 2026-11-07;
  already measured at 6.5 s on Hospital in `MOBILE_PERF.md` §NEXT 2 and parked): its candidate search visited 26.6 M pairs on LTU
  (string key + `seen` map each) for 2,925 candidates. Exact rewrite (same-class only, x-sorted sweep, owner-cell dedupe):
  W-DUP-SHELL-FAST old-vs-new `find()` byte-identical on LTU / Hospital / Clinic — 18,320 → 355 ms, 8,562 → 1,312 ms, 614 → 38 ms.
  Browser A/B: longest freeze before the first mesh LTU 17.7 → 2.8 s, Hospital 8.4 → 2.7 s; db detected → first mesh LTU 22.4 → 7.2 s.
  `§DUP_SHELL_PAIR` now prints only pairs that hide something (LTU 2,925 → 122 lines). Load-path history (when each pre-/in-stream
  pass arrived) is in the session record: 05-23 core → 08-30 … 11-07 dup-shell; the "near-instant LTU" claim is 2026-07-07.
  Probably an artifact, NOT a finding: a 40–67 s single long task right after stream end in BOTH versions — the probe skips render
  while streaming on swiftshader, so the first frame pays every shader/upload; needs a GPU run to judge.
- **✅ LOADING L2 — streaming regression since 2026-08-30 (bim-ootb #3931, 2026-12-11; owner: "previously it used to draw rather fast").**
  HISTORY SWEEP (same Hospital files, same probe `ab_load.js`, one cold load per date, log `hist.log`): first mesh → stream end
  3.0 s (06-15) · 3.0 (07-07) · 3.4 (08-15) · **16.5 (09-10)** · 16.4 (10-01) · 23.4 (10-20) · 15.6 (11-06) · 15.2 (11-25) · 16.0 (now).
  CPU profile of a load on main (`profile_hospital.log`): `§DUCT_SILHOUETTE` (09-02) ~7.9 s, `§MEP_SMOOTH_NORMALS` (08-30) ~3.4 s.
  Fixed exactly (W-SIL-FAST 20,609 geometries 0 diffs; W-MEP-SMOOTH-FAST 12.3 M normals 0 diffs): Hospital 14.0 → 6.4 s, LTU 23.8 → 19.0 s.
  Also from the sweep: a 40–60 s single freeze right after stream end appears between 09-10 and 10-01 (≈2 s before). DISPROVED as shader
  compile (`prog_cost.log`: 19 programs, 3 ms link wait in total); most likely the CPU renderer drawing the whole model in the first
  frames — needs a real-GPU frame-time log to judge. NOT claimed either way.
  Found, not fixed: MEP smoothing runs once mid-stream (`§PHOTO_PREWARM`), so its coverage depends on streaming speed (main 16,568 vs
  fixed 20,575 geometries seen at that moment). Pre-existing: `witness_duct_silhouette.js` C4a/C4b fail identically on main.
  Draw route history: 06-15/07-07 batched 914 + instanced 9,901 meshes, heap 1,192 MB; 08-15 batched 1,407 + instanced 2,872, heap 1,552 MB.
- **§FED-BENCH — queued (hand-off from the Modeller session 2026-12-11, `MODELLER_MASTER.md` §TOP-STUDY RESULT row F2).** That Open
  Platform states (aecmag.com, company benchmark) "37 IFC models, 12.4 GB, 572,000 elements opened in about 78 s on a laptop", frame
  median 14 ms (WebGPU), Fragments = FlatBuffers. Ours, measured 2026-12-11: LTU_AHouse 122,210 elements (largest so far; the peer's note
  said Hospital 63K). Item: ONE federation load at 250K–500K elements (Open → Merge of real fleet DBs, or city mode) logging
  `§LOAD_TO_INTERACTIVE`-style phase times AND a GC-settled `§MEM_LEDGER`, same probe as `ab_load.js` (fresh profile, cold) — so we
  state OUR number beside theirs. Expectation from the fit (0.173 GB / M stored verts): it is a memory test first; the lever is
  WI-4c / WI-6 (eviction, streaming), not a new file format. Order: after WI-4c.
- **▶ NEXT = WI-4c (re-motivated, measured): cache DBs above the 400 MB cap** as an OPFS file (plain async API, no COOP/COEP; the viewer
  already uses OPFS in `analysis_sidecar.js`). Gains: LTU −615 MB once the drop can run (1,549 → ~934 MB), and no 615 MB re-fetch per
  visit / re-stream. First check WHY the 400 MB cap exists (its comment + git log) before going around it. Then WI-3 if the owner rules.
- **FINDING (pre-existing, both modes): a TM-style re-stream double-registers elements** — Clinic `§CONTRACT_CHECK
  guidMap=32082 batch=20676` for `streamed=16041` after `clearStreamed` + `streamBuilding` (KEEP and DROP alike). Not investigated.
- ~~▶ NEXT = WI-4 drop-after-stream~~ (done above), parts: P1 `geoFor` from the batch + `ensureLibDb` + callers awaiting it (no drop;
  everything identical) → P2 the drop.
- Step 4b: build the missing producer: create the httpvfs worker, set `A._useRangeStream` and `A._rangeDb`, keep metadata
  (`A.db`) sync as the existing branch at `streaming.js:372` expects. The geometry DB then never enters the heap.
- Gain: the geometry DB image: Hospital geo.db 228.6 MB **[M]**. Civil: DB 396–631 MB against a 3.4–3.8 GB heap, so
  about 11–17 % **[E, from the benchmark's DB sizes]**. Note §R12's caveat that an emscripten heap never shrinks; this item
  avoids loading it rather than freeing it, which is why it is not the same as `db.close()`.
- Effort: medium to high. Other readers of the geometry DB after build (section cut, save-export fold, merge, city swaps) must
  work or be given an async path (§R12 lever 4 lists them).
- Idea source: `23dc5dac4` (Range streaming), `e1be2f208` (concurrency cap 2, small chunks so first chunks paint first).
- Cost: network traffic replaces heap. Log bytes fetched, request count, and read amplification.
- Witness W-RANGE (issue: "geometry DB held whole in heap"): `§RANGE_OPEN geoBytes= heapMBAfterOpen=` with heap after open ≪ DB
  size; full stream completes with element count equal to the whole-load run; `§RANGE_BLOB_FETCH` totals logged. Range
  unsupported → logs `§RANGE_UNSUPPORTED fallback=whole` and the verdict is `INCONCLUSIVE`, not `PASS`.

**WI-5 — OPFS-paged DB for local / imported DBs (G3 for the case WI-4 cannot reach; = §MEM_GROWTH M1).**
- Gain: same bytes as WI-4 for imported DBs, plus it removes the URL-load cache skip above 400 MB (`scene.js:1903-1905`,
  `§CACHE_WRITE_SKIP_TOO_LARGE`) so a reload no longer re-downloads. **[M for the skip; E for heap]**.
- Effort: high, and it starts with a library decision (OQ-3). Repo facts to build on: OPFS is already used by the viewer for small
  stores through the plain async API, which needs no COOP/COEP and works on GitHub Pages (`viewer/analysis_sidecar.js:13`);
  Notion runs SQLite-WASM on OPFS SAHPool (`docs/BrowserScaleBenchmark.md` header note). Whether a paged VFS on our hosts needs
  cross-origin isolation is **[?]**: check before choosing.
- Idea source: `e5072460c` (OPFS cache filled from the viewer's own reads, validated by ETag, a byte-span ledger so a partial copy
  is never taken for a whole one, exclusive handle so a second tab falls back to network) and `73f8e6aea`. Ideas only.
- Witness W-OPFS (issue: "imported model lives whole in heap"): as §MEM_GROWTH W-M1: `§OPFS_VFS open bytes= heapMBAfterOpen=`;
  reload logs `source=opfs downloadBytes=0`; no OPFS → `§OPFS_VFS unsupported fallback=whole` and `INCONCLUSIVE`.

**WI-6 — tiles + evict-behind + a memory ceiling (G1, G5, G6, G10; = §MEM_GROWTH M2 + M3 + the budget).**
- Gain: this is the item that changes the shape of the problem. Resident geometry follows the visible window instead of the
  whole model, so heap ≈ 0.173 GB × vertices in resident tiles plus a fixed part **[E, from the fit]**. The size of the win on a
  given road is **[?]** until tiles exist: it depends on tile length and how many tiles the camera needs at once.
- Effort: highest. Depends on WI-4 or WI-5 (re-fetching a tile needs paged / ranged reads) and on G5 row ordering.
- Pieces, each from the idea, rewritten for our code:
  1. Tile = a whole owned mesh set; evict by disposing it the `city.js:165-167` way (§MEM_GROWTH M2).
  2. Row order in the geometry DB follows tile order so a tile is a contiguous page range (G5, `e1be2f208`). Build-pipeline
     change; the rebuilt DB ships via OCI, never git.
  3. Eviction policy: LRU of non-visible tiles first; then lowest priority only if a candidate is ≥ 2× more important; grace frames
     for a fresh tile (his constants are a starting point to MEASURE, not to adopt).
  4. A ceiling: refuse to grow past a configured heap budget, evict on refusal. Mobile-first value, since we cannot read free
     device memory (G6).
  5. Prefetch the next tile along the direction of travel (§MEM_GROWTH M3).
- Cost: log verts freed and heap at each eviction; adds a re-fetch stall (§MEM_GROWTH table: possible on a jump).
- Witness W-TILES (issue: "memory follows road length, not the window"): scripted drive of the whole civil road. Log
  `§TILE_STREAM drive maxStallMs= p95FrameMs= peakHeapMB= tilesLoaded= tilesEvicted=`; assert peak heap stays under a stated
  ceiling (the number is the owner's, OQ-2) AND is below the all-resident run; a run with `tilesEvicted=0` is `VACUOUS`; a run
  whose heap fell but whose element count shown differs from the reference is `WRONG`.

**WI-7 — probe for congruent-mesh folding (G8). Probe only.**
- Goal: count, per fleet DB, how many geometries are rigid-motion copies of an earlier one with a different hash. Read-only,
  node + sql.js, no browser, no GPU, a copy of the DB.
- Gain: **[?]**. Bonsai's win was on exporters that write one representation per occurrence. Ours may have none of that.
  Act only if the probe shows a saving. 0 pairs found → `INCONCLUSIVE` as to the exporter population, `PASS` only for the DBs read.
- Witness: `§MESH_FOLD_PROBE dbs= geoms= foldable= vertsSaved=` per DB.

**WI-8 — the canvas while streaming (owner pick 2026-12-11: "Canvas lag first", ahead of WI-3/§PHONE_AUTO_CULL/WI-4c).**
- Issue (owner's LIVE LTU log, real GPU): while streaming, `§FPS_MODE mean=` ~600–1,100 ms, `[Violation] rAF handler took 864ms`,
  `§PROGRESSIVE_FLUSH … drawCalls=7,139` (NB that field is `A.scene.children.length`, not GL draw calls — `streaming.js:2820`),
  `§BILLBOARD_NAME` repeated every flush, `§DLOD_SKIP count=4500 < 5000`.
- Code read (bim-ootb `origin/main @ 8ba2d4caf`), before any measurement:
  - **D1 — stream-end work runs on every progressive flush.** The tail of `A._flushInstanced` (`streaming.js:3747`, `:3753`) says
    "the model is fully streamed here" and calls `A._billboardAutoBuild()` + `A._photoPrewarm()`. But `_flushInstanced` is ALSO the
    progressive flush (`streaming.js:2813`: first at 500 elements, then every 5,000). Effects: (a) when a building has no billboard
    elements (every building but Terminal), `_buildBillboardArt` + `_buildBillboardNamePlate` (`fx_props_staffage.js:1806`, `:1927`)
    never cache the "absent" answer and re-run two `LIKE` scans of `elements_meta ⋈ element_transforms` per flush; (b)
    `_photoPrewarm` (`fx_props_staffage.js:1715`) is armed at the FIRST flush (500 elements) via `requestIdleCallback(…,{timeout:8000})`
    — the rAF chain stays busy while streaming, so the 8 s timeout fires MID-STREAM and `mepSmoothNormals` blocks one frame
    (owner's LTU: `§MEP_SMOOTH_NORMALS ms=1914.8`; Hospital 4.1–4.3 s in `~/.cache/bim_perf/2026-12-11_wi0/` logs) and smooths only
    the MEP streamed so far — same Hospital files: `geoms=1573` on one run, `geoms=1979` on another [M]. That is open item 4b's cause.
  - **D2 — no time budget per frame.** `streamTick` (`streaming.js:2659`) takes a fixed 2,000 elements per rAF frame (500 before the
    first flush), inside `animate()` (`main.js:1033`) before the render. A frame's cost = decode + bucket of 2,000 elements (+ a flush
    every 3rd frame) + render.
- Step 1, measure (throwaway probe, CPU renderer, render ON while streaming): per frame `streamTick` ms, of which `_flushInstanced` ms,
  render ms, real `renderer.info.render.calls`, scene children. Logged as `§FRAME_SPLIT` + a decile table. CPU-renderer render ms is
  inflated (swiftshader) and is reported but not judged; calls and stream ms are renderer-independent.
- Step 2, fix D1 (one PR): the stream-end tail runs only on the final flush (`A.streamIdx >= A.streamQueue.length`), the same
  condition `§CONTRACT_CHECK` already uses in the same function; `tmResweep` stays per flush (new geometry must obey the TM cursor).
  Witness **W-STREAM-END-ONCE** (issue: "stream-end work runs mid-stream, so MEP smoothing covers a speed-dependent subset and
  freezes a streaming frame"): over one Hospital cold load, count `§BILLBOARD_*` lines and the stream index at which `§PHOTO_PREWARM`
  ran; PASS = prewarm ran after `§CONTRACT_CHECK` and `§MEP_SMOOTH_NORMALS geoms=` equals the MEP-eligible geometry count at stream
  end on two runs; WRONG = any prewarm before stream end or the two runs' `geoms=` differ; INCONCLUSIVE = no prewarm line seen.
- Step 3, decided by step 1's numbers, not before: a per-frame time budget for `streamTick` (D2) and/or draw-call reduction.
- PERF BUDGET: D1 adds no geometry, frees nothing; removes per-flush DB scans and one mid-stream multi-second frame.
- **RESULT 2026-12-11 (logs `~/.cache/bim_perf/2026-12-11_wi8/`, probe `frame_split.js` there).**
  - Step 1 `§FRAME_SPLIT` Hospital, `origin/main @ 8ba2d4caf`, CPU renderer, paint sampled 1-in-25 while streaming: 34 streaming
    frames, `streamTick` p50 **222** / p90 319 / max **1,203 ms** [M] (2,000 elements a frame ≈ 0.11 ms/element), flush 12×,
    sum 1,340 ms; sampled paint near the end **4,484 draw calls for 4,272 scene objects** (≈ one call per object) [M].
    NB this Hospital load streams 63,065 elements (`§CONTRACT_CHECK guidMap=63065`), not the 122,210 of the earlier wi0 logs —
    not investigated here; both before/after runs below use the same files.
  - Step 2 D1 = bim-ootb **#3934** (`§STREAM_END_ONCE`, final flush only). W-STREAM-END-ONCE: main **WRONG** (`§BILLBOARD_NAME` x12
    per load, no `§STREAM_END_ONCE`); fix **PASS** (once at 63065/63065, `§BILLBOARD_NAME` x1, prewarm after `§CONTRACT_CHECK`,
    geoms 1979/1979, red control caught). `§CONTRACT_CHECK` identical before/after. Caveat, measured: on headless main the stream
    now ends inside the 8 s prewarm timer (render skipped while streaming), so main's prewarm also landed after the end in these
    runs; mid-stream firing needs a stream > ~8 s (owner's live GPU tab; the pre-#3931 build gave geoms=1573). The fix removes the
    dependence by construction. Frame split after: streamTick max **1,203 → 423 ms**, p50 unchanged (232 ms).
  - **Next = D2**: p50 ≈ 230 ms a frame is the fixed 2,000-element batch itself → a per-frame time budget for `streamTick`
    (witness: streaming frame p90 under budget, same `§CONTRACT_CHECK`, total stream time reported); then draw calls ≈ objects
    (4,484) — find why progressive flushes leave one object per bucket instead of folding into BatchedMesh.
- **D2 SPEC (2026-12-11, before code) — `§STREAM_BUDGET`, a time budget for one streaming frame's work.**
  - Change (`streaming.js` `streamTick` only): the old body becomes `A._streamStep(stepSize)`; `streamTick` = one frame = steps of
    `STREAM_STEP` (250) elements, at least one, another only while `elapsed + lastStepMs ≤ budgetMs`; a flush ends the frame.
    **Flush points pinned**: a step never crosses the next flush point (500, then every `STREAM_FLUSH_EVERY` = 6,000 — what the old
    "≥ 5,000 since the last, in 2,000 steps" rule ALWAYS produced), so instanced-vs-batched routing depends on the queue only.
    *Revised 2026-12-11 after the first W-STREAM-BUDGET run said WRONG:* an estimated batch size (`budget / msPerElement`) moved
    the flush points → `§CONTRACT_CHECK` changed (batch 38006→39304, instanced 25011→23711, same 63,065 elements) and would vary
    run to run; and its p90 was 85 ms (new geometry costs far more per element than a repeat, the estimate lagged).
    The first-paint batch of 500 is unchanged. Default `budgetMs` = **50** (≈ 20 frames a second of stream work, chosen
    because Hospital's measured 0.11 ms/element gives ~450 elements a frame and ~140 frames for 63 K elements; decided here,
    per the owner's "details inside a feature: decide yourself"). `?streamBudget=0` = the old fixed 2,000 (A/B, rollback).
  - Shipped `§` line at stream end: `§STREAM_BUDGET budgetMs= frames= elements= batch p50= tickMs p50= p90= max= flushMs sum=
    max= streamMs=` — tick ms here EXCLUDE paint (paint is outside `streamTick`).
  - Known cost, stated not hidden: more frames = more paints while streaming. Headless (CPU renderer) cannot measure real-GPU paint;
    the owner's live log reports it (`§FPS_MODE`, total time to `§CONTRACT_CHECK`). If it costs more than it gives, the budget is
    one number to raise.
  - Witness **W-STREAM-BUDGET** (issue: "a streaming frame does 2,000 elements of work, ~230 ms, whatever the machine"): two cold
    Hospital loads, `?streamBudget=0` and default. WRONG = `§CONTRACT_CHECK` differs, or budget load's tick p90 > 1.5 × budget
    (flush frames excluded, they are D3's), or no `§STREAM_BUDGET` line on the budget load. INCONCLUSIVE = < 10 streaming frames
    judged. Reports both loads' `streamMs` (no paint) so the throughput cost is a number, not an impression. Timing runs only on an
    idle machine (load < 4): a concurrent session's headless run doubled the OFF baseline (tick p50 183 → 422 ms) on 2026-12-11. Red control: the judge
    on the real budget-load line with p90 set to 3 × budget must say WRONG.
  - **D2 RESULT 2026-12-11 = bim-ootb #3937** (logs `~/.cache/bim_perf/2026-12-11_wi8/sb_pass.*`). W-STREAM-BUDGET **PASS**, Hospital,
    OFF vs ON in one window (load avg 9–14 from other sessions, both loads under it): `§CONTRACT_CHECK` identical; work-frame ms
    p50 **244 → 43**, p90 **351 → 64**, max 438 → 120; frames 33 → 159; stream wall **9.8 → 10.5 s (+6 %)**, paint skipped
    while streaming — real-GPU paint for 126 extra frames is NOT in that number (owner's live `§FPS_MODE` + time to `§CONTRACT_CHECK`
    is the check). History of this item: first run WRONG (estimate-based batch moved flush points → contract changed; p90 85 ms);
    second run void (another session's headless Terminal probe doubled the OFF baseline); third run PASS after pinning flush
    points + the "next step must fit" rule.
  - **Next = D3**: flush frames still 460–520 ms (11 per Hospital load) — profile `_flushInstanced`; then draw calls ≈ objects.
- **D3 profile (2026-12-11, `~/.cache/bim_perf/2026-12-11_wi8/fp.log`, Hospital, main @ #3937, load avg 10–12).** Per flush
  `_flushInstanced` itself = **63–108 ms** (first, at 500 elements, 255 ms; final 42 ms) [M]. But the FRAME that flushes = the
  steps before it + the flush: `flushFrameMs max=328` in the same run. Inside the flush (sampled 1,059 ms over 12 flushes):
  `addGeometry` 485 ms (self `copyAttributeData` 250, `setGeometryAt` 91), `_surfRowFor` 286 ms (§SURFACE rules lookup),
  `_r10Split` 60 ms. Scene objects after each flush: 74, 548, 1,040 … 4,695, final **4,927** — every flush adds ~450–500 NEW
  meshes for buckets that already have one (draw calls ≈ objects; that is D4).
- **D3 SPEC (before code) — `§FLUSH_OWN_FRAME`: a progressive flush gets a frame of its own.** In `_streamStep` (budget > 0) the
  progressive flush is not run inline: it sets `A._flushDue`; the next `streamTick` runs ONLY the flush (and records it as a flush
  frame), then returns. A step never runs while a flush is due (the step cap already stops at the flush point; the frame loop also
  stops on `_flushDue`). `?streamBudget=0` keeps the old inline flush. Content unchanged (same flush points, same pending sets).
  Witness = W-STREAM-BUDGET extended: `§STREAM_BUDGET` gains `flushMs max=` (the flush's own cost); WRONG also when the budget
  load's flush frame exceeds its flush by more than 10 ms (`flushFrameMs max − flushMs max > 10` = steps still share the frame).
  Expected [E]: flush frame ≈ flush ≈ 60–110 ms (was up to 328).
  - **D3 RESULT 2026-12-11 = bim-ootb #3938** (`~/.cache/bim_perf/2026-12-11_wi8/d3_pass.*`, load avg 15 from other sessions, both
    loads under it). W-STREAM-BUDGET (extended) **PASS**: `§CONTRACT_CHECK` identical; flush frame max **317.2 = flush 317.1 ms**
    (the largest is the first flush); flush-frame time per load **2,713 → 1,263 ms**; work frames p50 190 → 43, p90 288 → 64 ms;
    stream wall 7.6 → 8.7 s (+14 % this run, +6 % in the D2 run — load-noise range; paint not included). The extended judge says
    WRONG on the D2 log (no `flushMs`), so the new rule can fail.
  - **Next = D4, draw calls ≈ objects**: 4,927 scene objects at the end of a Hospital load because every flush builds NEW meshes
    for buckets that already have one. First measure the floor: the bucket count if all 63,065 elements were ONE flush.
  - **D4 floor (`~/.cache/bim_perf/2026-12-11_wi8/fl.log`, Hospital, real `renderer.info.render.calls` of one full paint):**
    normal **5,174 draws** = 1,985 BatchedMesh (38,006 slots) + 2,880 InstancedMesh (25,011 instances) + 50 Mesh; all as ONE
    flush **3,692** = 308 BatchedMesh + 3,160 InstancedMesh (routing differs there: 39,800 instanced). Per-flush rebuilding of the
    SAME batched buckets costs ~1,677 draws (~32 %). The remaining floor is instancing: ~3,000 hashes × one InstancedMesh each.
  - **D4a SPEC (before code) — `§BATCH_APPEND`: a later flush appends to the earlier flush's BatchedMesh of the same bucket.**
    `_flushInstanced` batched branch: `A._bmByKey[storey|disc|rgba]` → the bucket's mesh (reset at stream start). Append ONLY if
    (1) the mesh is still in the scene, (2) `existing.material === mat` (the SAME cached material object — so the look cannot
    change), (3) every item's geometry has the mesh's attribute layout (names, itemSize, array type, normalized, index presence =
    three's `_validateGeometry`); else a new mesh exactly as today. Capacity grows ×1.5 via r186 `setGeometrySize` /
    `setInstanceCount`. `_batchMeta[mesh.id]` is extended, not replaced; bounds recomputed. Routing (batched vs instanced) is
    unchanged — it is still decided per flush. `?batchAppend=0` = today. Witness **W-BATCH-APPEND** (issue: "every flush builds new
    BatchedMeshes for buckets that already have one — ~1,677 extra draws on Hospital"): two cold Hospital loads, `?batchAppend=0`
    vs default. WRONG = `§CONTRACT_CHECK` differs, any `§BATCHED_ADDGEO_FAIL`/`§BATCH_APPEND_FAIL`, the per-element signature hash
    differs (for every batched slot: guid, world matrix, material colour/opacity/roughness/metalness/transparent/type, geometry
    vertex count, visibility), or draws not lower. INCONCLUSIVE = 0 appends. Red control: one element's signature changed must be
    caught. Expected [E]: draws ≈ 5,174 − ~1,600.
  - **D4a RESULT 2026-12-11 = bim-ootb #3939** (`~/.cache/bim_perf/2026-12-11_wi8/d4a_pass.*`). W-BATCH-APPEND **PASS**: contract
    identical; per-element signature hash identical over all 63,065 elements (`eff1c673`); draws **5,174 → 3,570 (−31 %)**,
    BatchedMeshes 1,985 → 402 (1,583 appends, 34,306 slots), 0 failures; red control caught. First run WRONG on the witness's own
    population (63,017 rows in BOTH loads: 48 `§SURFACE_R10` single meshes registered by guidMap only) — fixed in the witness.
  - **D4b — OWNER DECISION, not started:** the rest is ~3,160 InstancedMeshes (one per geometry hash, avg ~12 instances). Moving
    them into the bucket BatchedMeshes (`addInstance` of a shared geometry) would bring draws towards the material count (~300–400)
    but changes where an element lives (`_instanceMeta` → `_batchMeta`), which picking, Time Machine, DLOD and ~every registry read.
    Topology change → owner's call (feedback: design talk, never decide topology alone).
    **Owner 2026-12-12: "Stop here, back to queue"** — D4b parked; the owner's live GPU log decides whether 3,570 draws still lag.

**Not borrowed.** GPU-driven culling, indirect draw, HiZ, parallel CPU cull (`37fa4e907`, `2f88778c9`, the d33055bb7 plan's
phase 3, and the 1.06 M-instance 16.3 → 52 fps result of `ed6e8d831`). They cut draw time. Our draw time is not the limit (§1),
and this is the same class of work §2 shows did not move the ceiling.

**Order check.** WI-1 is first because it is measured, general and does not need new infrastructure. WI-2 is the cheapest civil
gain but is an estimate until a browser run. WI-3 is measured arithmetic but carries look risk. WI-4/5 buy a fixed chunk (the DB
image) and are prerequisites for WI-6. WI-6 is the only item whose gain grows with model size. Order is a judgment, not a ranking
computed from measured effort; effort is not measured anywhere in this file.

---

## 5. Open questions for the owner

1. **Licence.** Plan is ideas only, nothing copied. If you ever want to reuse his C++ engine as a separate library (it is
   LGPL-3.0; the app is GPL-3.0), that changes our MIT posture and is your decision, not a coding one. Default: no reuse.
2. **Target device and the heap ceiling for WI-6.** Which is the floor we promise: a desktop tab (several GB), or a phone tab
   (about 0.6 GB, an unverified figure)? WI-6's witness needs one number to assert against.
3. **Paged-DB library for WI-5.** Official SQLite-WASM OPFS VFS, a SAHPool variant, or another. The first needs a worker and may
   need cross-origin isolation; the choice affects hosting. Do you want it decided in the spec, or after a 1-day check of what
   our hosts allow?
4. **Hosts.** Do the OCI bucket and GitHub Pages serve Range requests for our DBs? (WI-4a will answer it; if you already know,
   say so and it is skipped.)
5. **Look ruling** still pending from §MEM_GROWTH: smooth-welding the lamp poles (M4 Phase B) and Int16 normals (WI-3) both touch
   shading; the witness measures an angle, but the accept/reject of any visible change is yours.

---

## 6. What I could not verify (2026-12-11)

- Whether sharding was ever implemented in the Blender era: only the spec prompt is in the record.
- Our hosts' Range support (§3.1, WI-4a).
- Effort estimates: none measured, stated as order only.
- Per-vertex bytes on a common basis (§1.1).
- The mobile per-tab limit: third-party figure, flagged unverified in the benchmark.
- Bonsai's absence of 4D / 5D features: code-search 0 hits plus a module listing; code search can be incomplete.
- Bonsai's numbers are his own reported results (commit messages), not re-run by us.
