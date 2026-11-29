# ⚠ DO NOT REMOVE — Three.js r186 → r187: what to take, how to prove it (bim-ootb viewer + modeller)
# SCOPE: one bounded upgrade of the bundled three.js build, then the r187 features worth using. Spec first; a builder takes the work orders in order.
# READ THE LOG after every run — the exit code is not evidence. Numbers from `§` lines and renderer.info / performance.memory, never screenshots (CLAUDE.md FUNDAMENTAL LAW).

## ▶ STATE (2026-11-29, owner: "Yes look at how to best use r187 after this")
- **On main today:** `viewer/lib/three.core.min.js` = `three@0.186.0` (jsDelivr header), with `three.module.min.js`, `three.webgpu.min.js` and an importmap (`viewer/viewer.html:979-982`: `"three"` → `./lib/three.module.min.js`, `Pass.js` → `./lib/Pass.js`). Modeller loads the same builds (`modeller/modeller.html`). History: r160→r184 (#S276), r184→r185 (#552), r186 core for Alt+S (#1757).
- **r187** (GitHub release "30 Oct"; read 2026-11-29 through a fetch that returned ~40 % of the page verbatim — items marked [S] below come from a summary and must be re-read before they are relied on).
- **Outside opinion read (Gemini, pasted by the owner 2026-11-29):** correct that r187 is not a looks upgrade; its five "realism" tips are mostly built already (`scene.environment` + `PMREMGenerator` `viewer/scene.js:228-229`; HDR `viewer/fx_sun_shadow.js:1646`; Fresnel glass `viewer/glass_fresnel.js`; N8AO/SAO `viewer/fx_composer.js`; world-space tri-planar `viewer/streaming.js`). The one new idea, AgX tone mapping, is NOT free here: the tone curve is part of the light law (`viewer/light_law.js:113` `toneConst`, ACES-based `acesDiv`) and every exposure number is calibrated to it → WO-R4, optional.

## Why take r187 (what it gives THIS viewer)
1. **Memory (the binding limit, CLAUDE.md PERF BUDGET):** BatchedMesh "Fix memory leak of previous matrix data" (#35272); WebGLRenderer "Improve geometry disposal" (#34529) and "Improve texture disposal" (#34530); "Fix disposed PMREM" (#35185). We call `.dispose()` 239 times in `viewer/*.js` — these fixes act on every one.
2. **Draws:** "Merge consecutive BatchedMesh draws that share a geometry range" (#35259); BatchedMesh sort-corruption and draw-range fixes (#34828, #34983). Our BatchedMesh filtering path: `viewer/helpers.js:58` `A.filterBatchedMesh`, used by storey / isolate (`viewer/panels.js:989, 1094, 1118`).
3. **WebGPU path (desktop Alt+S bounce light, `viewer/gi_still.js:626`):** "Compile pipelines in parallel in compileAsync()" (#34816), node-build sharing (#35014, #35007), depth-only render targets (#34782). [S] `MeshletDrawingPipeline` (#35191) — listed under WebGPURenderer only: **not for phones or the WebGL viewer**; the "≈2 billion polygons at 60 fps" figure is from a news article, unverified.
4. **Shadows:** point-light shadow seam fix (#35267); PCF bias with reversed depth (#34892).

## What r187 can break here (each is a check in WO-R1)
| r187 change | our sites | risk |
|---|---|---|
| `setViewport()` / `setScissor()` no longer scale by pixel ratio **when a render target is bound** (#34460) | `viewer/cinema_path_editor.js:2246-2253` (CPE viewfinder: draws to the canvas, no target bound — expected unchanged); any composer/RT path that sets a viewport | framing of the CPE viewfinder (owner-protected) |
| PMREM rebuilt on cube render targets, `CubeUVReflectionMapping` removed, "materials will look slightly different" (#34585, #34645) | `viewer/scene.js:229`, `viewer/fx_sun_shadow.js:1646`, `viewer/glass_fresnel.js:154` | reflections on glass/metal; bake/still numbers |
| WebGLRenderer shadow-camera layers aligned to WebGPU (#34670) | `viewer/lp_chain.js:931-937` (off-view lights culled via `shadow.camera.layers`) | lights the chain culls may cast / stop casting |
| Code deprecated in r177 removed (#34517); Object3D pivot honoured in local-matrix decompose (#34811) | unknown — the census in WO-R1 finds them | console errors, moved objects |
| `WeakRef` / `FinalizationRegistry` inside both renderers (#34368) | none of ours; needs a browser that has them (all current ones do) | none expected |
Not used by us (grep 2026-11-29, 0 files each): `CubeUVReflectionMapping`, `iridescenceThicknessRange`, `ProxyNodeMaterial`, `pixelationPass`, `renderer.library.addLight`, `GTAOPass`.

## WORK ORDERS (in order; one PR each; bim-ootb; draft PR, Fable/owner review before merge)
### WO-R1 — the drop-in upgrade, proven equal or better · status: OPEN
- Replace the three builds in `viewer/lib/` (and the modeller's copies) with `three@0.187.0` from jsDelivr (same three files + `Pass.js`; header line names the version); regenerate codes with `node scripts/bump.js --changed --write` + `node scripts/gen_manifest.js --write viewer`; never hand-edit `?v=` / `sw.js`.
- **Census first:** load the viewer headless on Duplex and Hospital, collect every console warning/error mentioning THREE before and after (`§R187_CENSUS before= after= new=`); a new deprecation/removal message = a defect to fix in this PR.
- **Witness `viewer/tests/witness_three_r187.js` (W-THREE-R187)**, numbers before (r186, `origin/main`) vs after, same building, same camera:
  - `renderer.info.render.calls`, `.triangles`, `renderer.info.memory.geometries/textures`, `performance.memory.usedJSHeapSize`, total vertices → `§R187_COST building= calls= tris= geoms= tex= heap_mb= verts=` (PERF BUDGET line).
  - **Dispose round-trip:** open Hospital, close it, open Duplex → `geometries`/`textures` and heap must return to within 5 % of a fresh Duplex boot (proves #34529/#34530/#35272 on OUR paths); red control: skip one `dispose()` → detected.
  - **BatchedMesh filter:** storey filter on/off 10× → draw calls and visible instance count equal to an independent count from `elements_meta`; heap does not grow per cycle (the #35272 leak).
  - **Reflections (numeric, not a picture):** mean RGB of fixed screen patches on 3 glass and 3 metal elements of Hospital, r186 vs r187 → `§R187_PMREM patch= d_rgb=`; report the deltas — the owner decides if the change is acceptable (it is a look change, not a bug).
  - **CPE viewfinder:** the existing `§CPE_VF_*` aspect/pixel lines unchanged (rendered rect = camera aspect, DPR 1 and 2).
  - **Shadows:** `lp_chain` culled lights — shadow-casting light count and shadow-map renders per frame before = after.
  - `INCONCLUSIVE` when a building did not load or a population is empty.
- Phone: one headless phone run (WebGL) — boot bytes (`node scripts/boot_weight.js --check`) and the same cost line; r187 must not add boot weight beyond the library size delta (stated).
### WO-R2 — use the BatchedMesh draw merge where our model is batched · status: OPEN · needs WO-R1 ✅
Measure first: which buildings render through BatchedMesh and how many draws a storey/isolate filter leaves (`renderer.info.render.calls`). If #35259 already merges them with no code of ours, record the numbers and close; if our ordering of geometry ranges defeats the merge (consecutive draws must share a range), order them by range at build time — with the before/after calls in the PR.
### WO-R3 — WebGPU path: faster first bake · status: OPEN · needs WO-R1 ✅ · desktop only
Time from Alt+S press to the first lit frame, r186 vs r187 (`compileAsync` parallel pipelines, #34816) → `§R187_GI_FIRST_FRAME ms=`. Meshlets ([S] #35191): read the real r187 source of `MeshletDrawingPipeline` first; a spike only if the bake path has a scene where geometry, not lighting, is the limit — never for phones.
### WO-R4 — AgX tone mapping as an option (independent of r187) · status: OPEN · owner decides after numbers
A/B the tone curve through the light law only (`viewer/light_law.js` `LAW.SCENE.toneMapping`), never per page: measure white-wall clipping (share of pixels at 255 in a sunlit exterior), mid-grey preservation and the existing light-law witnesses under both curves. No switch without the owner's word: it changes every lit pixel and the bakes' calibration.

## Rules
CLAUDE.md PERF BUDGET (count vertices and heap, release what is off screen); witnesses headless, CPU, one browser run at a time; no `.db` commits; the CPE canvas/Alt+C is protected (`feedback_cpe_protect_canvas_altc_from_drift`); a design question → `⛔ BLOCKED: <question>` back to Fable/owner.
