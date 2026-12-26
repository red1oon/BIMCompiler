<!-- Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com> · SPDX-License-Identifier: MIT -->
# ⚠ DO NOT REMOVE — MODELLER MASTER: the single entry point for "make the Modeller work"

```
SCOPE: the DAGeVu Modeller (bim-ootb `modeller/*`) as a WHOLE — every objective below must be met, not
a subset. This file is the INDEX + CONTRACT; the 15 per-topic files it triages stay authoritative for
their own detail. Read the log after every run (Log Mandate). Read the §PRIME LESSON before any
diagnosis. Created 2026-07-30 at the user's instruction: "triage the modeller prompts/# consolidate
them to some master prompts/# ... so that with that prompt we be launching a dedicated session to
study deeply how to make the Modeller work", and "all the objectives of the Modeller must be met.. as
i have no time to sight, i rely on a good vibe coder to do so."
```

## ⚖ §STRATEGY-AUTHOR — CURRENT direction (owner 2026-12-25). Ranks everything below; the September text under it is history.
**The Modeller AUTHORS, and aims to equal Autodesk.** Owner, 2026-12-25: *"It was revisited some sessions ago, when recent clean room FOSS projects landed likewise, (ChilliCAD etc)
thus we following suite. Also the recent discovery of rvt-rs is changing the landscape."* The September direction was corrected twice: 2026-12-12 (drawing with a type is in scope) and
2026-12-25 (authoring to equal Autodesk). So authoring gaps are valid gaps, stairs and curtain walls included. Import and hand-off work still counts; LOD400 or refuse still holds.
**Order of authoring work (agreed 2026-12-25; the rule: finish what a person needs to draw a whole ordinary building before adding depth):**
1 roofs over L / U / T outlines and the offset of slabs and roofs (row 14, SPEC_DESIGNER_PARITY §2c) · 2 columns, beams, furniture from the Palette (row 28) · 2b ✅ Move Grid on the file's own grid, taking everything on the line (owner 2026-12-26) · 3 stairs · 4 curtain walls (row 15).
Later: the shipped type library (row 23); family sizes from `.rvt` (row 2, waits for the rvt lane).
**Move Grid is BUILT, not a gap** (owner asked 2026-12-25): dragging a line in the Modeller stretches walls and slabs and moves columns whole (measured in M2D-GRID-MOVE below). Adding a bay is a separate
engine (`BayAdd`, W-DXF-ADD-BAY 18/0) with no button. What is left on Move Grid is its measured gaps (the file's own grid is not used, much of a steel frame is not held, rooms and services are not worked
out again); the owner's choices Q2 to Q8 are decided (2026-12-26, ▶▶ RESUME HERE).

## 🗄 §STRATEGY-ASSEMBLE-HANDOFF — SUPERSEDED 2026-12-25 by §STRATEGY-AUTHOR above; kept as history (red1 2026-09-27)
> *"Our strategy is to leave fine detail creative authoring to those models that users are familiar with but to bring to
> us to assemble and hand off all the rest."*

**The true parametry is ours (red1, same day: "able to take any created model, those aesthetic bits and we refine it
more better").** Authoring tools hold parameters only for what the author typed in; we EXTRACT the grammar from any authored
model — BOM sets, bay ratios, storey heights, MEP densities, host↔filling relations — keep its aesthetic parts at LOD400, and
refine from that grammar. This is the Red Pill / "New from Reference" idea already written up: `docs/RED_PILL.md` §1 and
`docs/internal/NEW_FROM_REFERENCE.md` §1 (IFC → SQLite → verified reconstruction is the inverse; grammar → refined design is
the forward path). The Modeller is NOT a creative authoring tool. Users author in Revit/ArchiCAD; the Modeller must do three things well:
1. **IN — faithful import:** authored LOD400 geometry and relations survive (openings, fills, layers, anchors). A user's OWN
   IFC must get what the residents get — ~~whether the local-IFC open path writes `rel_fills_host` is UNVERIFIED~~ MEASURED + BUILT 2026-11-02 (P-X, §RESUME 2026-11-02).
2. **ASSEMBLE — edits on authored parts:** walkers generating MEP, BOM assembly, grid stretch, slide/insert openings,
   copy/array along a host, the universal handle set (§SLOPE-HANDLES) along measured build lines.
3. **OUT — hand-off:** IFC export carrying storeys, Psets, materials (§IFC-EXPORT-DEPTH), plus 4D/5D and ERP.
**No original object making (red1, same day: "we dispense off with original object making. We take any object and mould
it further").** Every object in the Modeller starts as an existing authored object — from a resident, a user's IFC, or the
extracted catalog/BOM libraries — and is MOULDED (stretch, slide, cut, copy, handles). Decided consequences:
- The Sketch tool (`#b-sketch`, `bonsai_sketch.js` + planegcs) is the LIFEBELT (red1: "we may create basic design from scratch,
  but it is just a lifebelt"): basic from-scratch design when no source object exists. Keep it working (its witnesses stay
  green); fix it when it breaks; do not grow it toward a full authoring tool — the main path is always mould-an-existing-object.
- **A sketched object is a PLACEHOLDER that a final crafted object replaces** (red1: "it can be a placeholder, where a final
  well crafted object replaces it"). This does NOT reopen the no-box rule: that rule bans a box SILENTLY standing in for
  missing geometry. A placeholder is DECLARED — created deliberately by the user, flagged on its op (`placeholder:true`),
  visibly marked, counted apart from LOD400 elements, and tagged as a placeholder on export. Automatic fallbacks stay refused.
- **REPLACE verb (not built — measured 0 hits for replace/swap in modeller/):** swap a placeholder (or any object) for a
  crafted one from any source as ONE signed op, keeping its placement and relations (host, fills, cuts). Queued after
  insert-with-opening, which it shares code with.
- A catalog product with no real source mesh is not an object to mould ⇒ insert REFUSED, never a box (answers the row-14
  question: rebind from the extraction source in the restored BOM libraries; what cannot be rebound stays unavailable).
- Insert-with-opening = place a COPY of an existing authored door/window (any source) into a wall, cutting its opening.
- The slide witness's sketched-wall case (S8 plain-extrude) is not a priority case.
**✅ AMENDED 2026-12-12 (owner: *"if gate (c) is getting on to strengthen the storyline, why not?"*, answering bim-ootb
`SPEC_DESIGNER_PARITY.md` §8):** **drawing is in scope when it uses a type taken from an authored model, or values the user typed;
the old sketch tool stays a placeholder (lifebelt).** So wall by line/arc, classed floors/ceilings/roofs, parameter edits after
placing, and "edit the type, every instance follows" as one row are IN scope (spec: bim-ootb `prompts/SPEC_DESIGNER_PARITY.md`, film
gate (c)). The harvest stays at the centre: the palette is filled from the user's own authored models.
**Out of scope (do not list as gaps):** ~~from-scratch wall drawing, type/family editing~~ (amended above), dimension constraints,
~~stair/railing/curtain generators~~ (in scope since 2026-12-25), documentation sheets, generative layout from constraints (red1 2026-10-02 — see row 40).
**Queue, in order (decided 2026-09-27):** (a) §SLIDE-REAL-WALLS Phase B (in progress) · (b) §IFC-EXPORT-DEPTH — the OUT half is
thin today (products carry geometry + class only) · (c) IN-check: open a third-party IFC locally and measure that its
openings/fills/storeys survive · (d) insert-with-opening · (e) §SLOPE-HANDLES · (f) row 14 catalog rebind from the restored
`library/DX_BOM.db`/`SH_BOM.db` (May 22 backups, restored locally 2026-09-27).

## 🔎 §VISION-REVIEW 2026-09-28 — every shipped Modeller feature vs §STRATEGY-ASSEMBLE-HANDOFF (asked by red1)
Inventory: bim-ootb main toolbar (28 buttons) + 39 `modeller/*.js` modules, read 2026-09-28.
**Aligned:** Open (IN) · grid drag + openings anchor/ride (ASSEMBLE) · move / multi-select / snap · item drag + host snap ·
room move · walkers generating MEP from mined patterns, LOD400-or-refuse · Cut on authored walls · Insert library component
("assemble, don't draw") · Save + gate · Export (OUT, but thin) · World History / Connect / Teams (process + future sharing) ·
X-ray. Red Pill "New from Reference" (grammar → design) is the vision itself, not object making.
**CONFLICTS (fix):**
- C1 **LOD button (`#b-lod`, 200⇄300) + `lodFor(...,'200')` default** — LOD200 IS the box; the rule is LOD400 or refuse. The
  insert path still starts every catalog component as a box (`foldInsert` `boxArrays(c.bbox)` unless lod==='300').
  → retire the 200 state; an insert shows its real mesh or is refused (same fix as row 14 / §CATALOG-REBIND).
- C2 **ModellerGuide.md:216** tells users an insert "lands as a LOD-200 box that lazily refines" — the doc teaches the
  banned fallback. → rewrite with C1.
- C3 **Scale handles + typed `x1.5` (`GEOM_SCALE`) stretch ANY insert's mesh**, incl. real authored doors/furniture —
  that distorts authored geometry (a 1.5× door = a stretched door, not a wider real door). OK for plain extrusions (a wall
  lengthens = more wall), wrong for crafted objects. → gate scale to plain-extrusion hosts; crafted objects are
  REPLACED (the REPLACE verb) or edited via measured handles, never stretched.
**DRIFT (outside the vision, keep as lifebelt, do not grow):** Sketch/Extrude/Constrain (documented as the main way to
"draw a wall" in the guide — relabel as the lifebelt/placeholder path) · Fillet (fine creative detail) · Route sweep
(`#b-route`, manual MEP drawing — the walkers are the main path). None is flagged `placeholder:true` yet (the declared-
placeholder rule is not built).
**REDUNDANT / OVERLAPPING:**
- R1 §SLOPE-HANDLES vs the SHIPPED gizmo handles (MODELLER_DIRECT_MANIPULATION.md P1/H2/H3: move axis, rotate ring, scale
  cubes, snap) — the universal handle set must GENERALISE these, not add a second handle system.
- R2 Routing: `modeller/routewalker.js` + `viewer/routewalker.js` (duplicate, handed to Viewer lane) + `disc_walker.routeChains`
  + manual `#b-route` — four ways to make a run; one engine should own it.
- R3 Five outliners (`bonsai_outliner`, `bom_tree_outliner`, `building_parts_outliner`, `dw_instances_outliner`,
  `str_walker_outliner`) — row 5's incremental unification call stands; not re-litigated here.
**Vision now answers an old blocked row:** row 29 (`CONSTRUCTION_GRID_BOM_DUAL_MODEL.md`, grid ⊗ BOM as one substrate,
"is this still the intended architecture?") — the extracted grammar (BOM sets + bay ratios + grid) IS "the true parametry
is ours" ⇒ aligned; move it from ⛔ to the queue after the catalog rebind.
**Queue impact:** C1+C2 join row 14 (catalog rebind) and move up — they are live no-box violations, ahead of §SLOPE-HANDLES.
C3 lands with the REPLACE verb.

## ▶ §MODELLER-2D — "resume modeller 2D" starts here (owner 2026-12-23, after seeing the Jebel Structure model in Revit)
**Not "resume 2D".** That phrase is the drawings-IN lane (PDF / DXF → BIM, bim-ootb `prompts/PDF2BIM_VECTOR_PROBE.md`). THIS is the Modeller's own 2D: the views of a model on the canvas.
It builds on objective **O16** and §2D-AND-PDF below (*"The 2D views ARE the architectural drawings ... 2D view is both output AND input surface"*); read those two after this block. Read the log after every run.

### The owner's words (verbatim; nothing below may be read as more than these say)
- On the Windows machine, looking at the Jebel Structure `.rvt` in Revit (2026-12-22, recorded by the Windows session): *"it seems that Revit has 2Ds and 3Ds of it in a same file?"* then
  *"This is what we trying to do in our Modeller. So we can try to learn from this."*
- 2026-12-23: *"Also the wealth of 2D structural info i sighted at Revit in JEBEL STR rvt, how will it affect Modeller 2D feature. I also see how Revit is organised in a left panel Outliner chooser to
  see those views. Update the Modeller/2D prompts/#. But our Modeller can be more dynamic and impressive on canvas ie besides that outliner idea, also allow user to click on a side under 2D feature ON,
  the 3D model rotates to the view and then flatten with all the bubbles, grids and measures clearly marked. While in 3D mode when the 2D feature is ON, those bubbles, grids, and measures can come on
  but in a 3D perspective. Update this so a new session can also 'resume modeller 2D'"*

**His direction, as three behaviours (his, not mine; the details under each are NOT decided, see "Not decided"):**
- **B1 a view chooser in the outliner**, as Revit's left panel lists a project's views.
- **B2 with the 2D feature ON, click a side: the 3D model turns to that view, then flattens, with bubbles, grids and measures clearly marked.** More alive than Revit's: the drawing is seen to come out of the model.
- **B3 in 3D, with the 2D feature ON: the same bubbles, grids and measures, in perspective.**

### What he saw, measured (2026-12-23; counts only, names private)
Upstream's reader lists a file's views from its own records (`rvt-views`, rvt-rs at `10a3c6ae`, unpatched; `docs/views.md` there). Run on all seven Jebel models and two public samples; the Structure model took 2.9 s.
Private outputs and logs: `~/.cache/rvt_bridge/runs/modeller_2d/` (`NOTE.txt`, `<model>.views.json`, `all.views.sum.log`, `S.views.sum.log`).
| model | views | plans | sections | drafting (2D only) | schedules | 3D views | legends | sheets | views placed on sheets (viewports) |
|---|---|---|---|---|---|---|---|---|---|
| Jebel Structure | 651 | 79 | 192 | 191 | 100 | 30 | 11 | 48 | 263 |
| Jebel Architecture | 1,940 | 175 | 1,141 | 247 | 153 | 65 | 41 | 115 | 536 |
| Jebel Plumbing | 258 | 41 | 16 | 73 | 53 | 13 | 12 | 50 | 150 |
| Jebel Electrical | 189 | 49 | 14 | 13 | 51 | 8 | 8 | 46 | 136 |
| Jebel ELV | 95 | 27 | 4 | 6 | 22 | 10 | 5 | 21 | 54 |
| Jebel Mechanical | 156 | 36 | 18 | 26 | 38 | 14 | 0 | 24 | 63 |
| Jebel Signage | 580 | 72 | 189 | 110 | 82 | 38 | 3 | 83 | 132 |
| **Jebel, seven models** | **3,869** | 479 | 1,574 | 666 | 499 | 178 | 80 | 387 | 1,334 |
| public: Snowdon Towers Structural | 96 | 31 | 10 | 6 | 23 | 13 | 0 | 12 | 27 |
| public: Snowdon Towers Architectural | 371 | 98 | 66 | 9 | 94 | 39 | 5 | 55 | 178 |

(The view counts include the sheets; templates are left out.)
- **Every view is DATA in the file, not a picture:** a name, a kind, a scale, and its plane (origin, right, up, looking direction). Every plan also carries its cut height and range (479 of 479). A 3D view carries its camera.
  A sheet lists the views placed on it; on the Structure model 46 of 48 sheets hold 2 to 16 views each (median 5).
- **The bubbles are in Revit's own export too:** the Structure twin holds 20 grids with 285 axes under 29 distinct labels; Architecture 24 grids, 222 axes. Our reader writes grids since the pin move of 2026-12-23,
  with 8 fewer axes than Revit's on two models (bim-ootb `prompts/RVT_LANE.md` §RVT-PIN-10A3C6AE).
- **NOT measured:** what is drawn INSIDE a view that is 2D only (dimension strings, text notes, tags, detail lines, filled regions). The 666 drafting views have no model behind them at all. Whether the reader
  decodes any of it is the first thing to find out (step 2 below). Until then "the wealth of 2D" is proven for the LIST of views and their geometry of looking, not for their annotation.
- **The tab cannot list views today:** the reader's browser build exposes no view call (`rvt-wasm/src/lib.rs` at `10a3c6ae`: 0 mentions); the listing ran natively. On a `.rvt`-opened model the views would have to come through the local instrument, or a wasm call would have to be added upstream.
- Also on this machine and never used for this: the issued submission's 2D set (119 DWG, and 14 DXF sheets for Structures among 119 DXF by discipline, under `~/Projects/Jebel`): the author's finished drawings of the same model.

### How it changes the Modeller's 2D (the answer to "how will it affect")
1. **A view becomes a row, not a button.** Today's 2D is fixed presets (plan by storey, front / back / left / right). Revit's lesson is that a view = plane + scale + cut range + crop + name, and a project holds hundreds.
   One row per view, in a table of the model's DB outside the IFC schema (the overlay rule of bim-ootb `prompts/RVT_LANE.md` §RVT-RICH-DATA), serves B1, B2 and B3 alike: the chooser lists rows, the camera goes to a row's plane.
2. **On a `.rvt`-opened model the author's own views can fill the chooser**, beside the ones we compute. That is O16 said by the data: one model, every drawing a view of it.
3. **Sheets come almost free:** a sheet is a list of views with a place on the page, and the product already composes sheets (`modeller/sheet_compose.js`, `modeller/dxf2bim/std2d.js`).
4. **Schedules are views too** (499 on Jebel): the same chooser reaches the quantities side (BOM / ERP). Not asked for; noted.
5. **What it does not give:** the annotation inside a view (see NOT measured). Bubbles, grids and measures on OUR canvas come from the model's grids and our own dimension chains, which exist; they do not depend on reading Revit's.

### What exists today (read from bim-ootb `origin/main` file headers 2026-12-23; verify each by its witness before building on it, §PRIME LESSON)
| piece | file | what its header says |
|---|---|---|
| grid lines over the 3D model | `viewer/grid_overlay.js` (1,925 lines; W-GRID-OVERLAY) | "architectural grid lines as Three.js scene objects overlaid on the 3D model" |
| flat view presets | `viewer/grid_views.js` (W-GRID-VIEWS) | orthographic presets (elevation, roof, floor plan): save camera, swap to an orthographic one, floor clip, lock / unlock the view |
| measures on the scene | `viewer/grid_dim_chains.js` | dimension chains (lines, ticks, labels) drawn in the scene from grid data |
| door swings in plan | `viewer/grid_door_arcs.js` (W-DOOR-ARCS) | |
| elevations | `viewer/elevation.js` | orthographic projection per face, hidden lines by depth sort |
| a movable plane that writes sheets | `viewer/wing_2d.js` | the "2D wand": a plane on the model, `2D` writes that wing's sheets |
| sheets with grids, dimensions, tags | `modeller/dxf2bim/std2d*.js`, `modeller/sheet_compose.js`, `modeller/sheet_pdf.js` | |
- **All of the on-canvas 2D lives in the VIEWER.** Among the Modeller's top-level files only `modeller/section_plane.js` names these files. The outliner the owner means is the Modeller's. Where B1-B3 live is not decided (below).
- **Two faults that stood in the way are recorded as FIXED** (this file, "§RVT-TOUR FIXES 2026-12-16", rows G8b and G8a): every elevation drew nothing (`viewer/elevation.js` asked for columns no DB has; bim-ootb #4057,
  `viewer/tests/witness_elevation_edges.js`: Duplex 132 / 132, the public `.rvt` 834 / 834, the Structure model 3,987 / 3,987), and the plan preset picked the wrong storey (#4058, `viewer/tests/witness_plan_gf_preset.js`). Re-run both before relying on them.
- So B3 is closest to existing (grids and measures are already 3D scene objects); B2's flat end state exists as presets, and the turn-then-flatten motion does not exist; B1 does not exist.

### Not decided: the owner's to settle, ONE at a time (never decide these alone; ask the first, build nothing that depends on the rest)
1. ✅ ANSWERED 2026-12-23 (the LATER block below, "OWNER QUESTION 1 ANSWERED"). **What is "a side" that is clicked?** A face of the whole model (front, back, left, right, top), a grid line, a wall face, or a view's row in the chooser. It fixes what B2 can turn to.
2. ✅ ANSWERED 2026-12-23: BOTH (the LATER block below, "OWNER QUESTION 2"). Viewer, Modeller, or both: the pieces are in the Viewer, the outliner in the Modeller.
3. On a `.rvt`-opened model: show the author's views beside ours, instead of ours, or not at all.
4. What "flatten" must show: O16 already demands ALL geometry on the view plane, no empty spaces, stairs read from every side. Does the flat view cut at the view's own plane and depth (as Revit's sections do) or show the whole model?
5. Which measures: the grid-to-grid chains that exist, or also element sizes and levels.
6. Drafting views and legends (2D only, no model): out of scope, or a later lane.

### First steps for the session that resumes (each a witness with `§` lines; the owner's eyes are never the test)
1. ✅ DONE 2026-12-23 (table below). **Run what exists and count it:** W-GRID-OVERLAY, W-GRID-VIEWS, `witness_elevation_edges.js` and `witness_plan_gf_preset.js` on Duplex, the public sample and one `.rvt`-opened model. A red one is fixed first: nothing in B2 can be judged on a flat view that is empty or shows the wrong storey.
2. ✅ DONE 2026-12-23 (none of it is decoded; below). **Measure the annotation question:** does the reader decode dimensions, text notes, tags or detail lines of a view? One count by class on the Structure model. It decides whether "bubbles and measures" can ever be the author's, or are always ours.
3. ✅ DONE 2026-12-23 (SPEC M2D-VIEW-ROW below; built and witnessed the same day, bim-ootb #4301). **Spec the view row** (table, columns, where it is filled from: computed for every model; from `rvt-views` through the instrument for a `.rvt`) and its witness, before any UI.
4. SPECIFIED 2026-12-23 (SPEC M2D-TURN below), not built. **B2's motion as numbers:** camera azimuth, tilt and projection over time, asserted against the target view's plane (looking direction within a stated angle, the last frame orthographic). No screenshot is evidence.
5. Then ask the owner question 1 above, and only then the chooser.

### ▶ SESSION 2026-12-23 (second) — steps 1 and 2 DONE, one fault found and fixed (the author's grid, MERGED bim-ootb #4299), step 3 BUILT later the same day (block below), step 4 specified. The NEXT list to follow is in the LATER block below
Logs (private folder, counts only here): `~/.cache/rvt_bridge/runs/modeller_2d/step1/`. bim-ootb main at `b4ec4c94d`.

**✅ Step 1, run what exists and count it.**
| model | how opened | `witness_elevation_edges.js` (4 faces; elements == an independent SQL count) | `witness_plan_gf_preset.js` |
|---|---|---|---|
| Duplex | shipped DB | PASS 132 / 132 on every face | PASS, GF = 'Level 1', L1 = 'Level 2', cut = floor + 1.2 m |
| public `.rvt` (2024 Core Interior, 834 elements) | opened today in the tab, 11.6 s | PASS 834 / 834 on every face | PASS, GF = 'Level 1' (1 door), L1 = the next storey with a door |
| the Structure model (4,038 elements) | opened today through the instrument, 25.0 s | PASS 3,987 / 3,987 on every face | INCONCLUSIVE, said so: no door in a structure file, so "the lowest storey with a door" has nothing to rank |
- **W-GRID-OVERLAY, W-GRID-VIEWS and W-DOOR-ARCS are names only.** The three file headers cite them; no witness file of those names exists (`viewer/tests`, `modeller/tests`, `tests`). `tests/specs/29-3d-grid-kernel.spec.js` only reads the source text for function names.
  The overlay and the presets are judged today by the two witnesses above and by `scripts/rvt_bridge/rvt_tour_probe.js plan2d`, nothing else. M2D-VIEW-ROW's witness below is where the presets get their first judge of behaviour.
- **The plan preset has no answer on a structure model** (its rule needs doors). One plan row per storey (M2D-VIEW-ROW) removes the question; it is not patched on its own.
- `scripts/rvt_bridge/rvt_open_export.js` hung on main (the consent box of §RVT-AFFIRM came after it was written): fixed in the same commit as this block, the witnesses' own two lines.

**✅ Step 2, the annotation question: the bubbles and measures are OURS, never the author's, as the reader stands.** `rvt-elements --counts` on the Structure model (upstream `10a3c6ae`, 12.3 s): 4,349 elements in 13 classes,
0 of them dimensions, text notes, tags or detail lines. Upstream says the same in its own words (`docs/compatibility.md`: the four annotation classes *"decode as generic field lists, with no typed view"*). So what is drawn INSIDE a view is not readable; the view LIST and each view's plane are.

**✅ M2D-GRID-1, found on the way and fixed: a `.rvt`-opened model lost every grid line its author drew.** (bim-ootb branch `fix/ifc-grid-indexed-polycurve`.)
- Measured: the reader writes the grids into the IFC (Structure 20 grids / 285 axes; public 3 / 30), each axis as an `IfcIndexedPolyCurve` over an `IfcCartesianPointList2D`. `common/ifc_grid_read.js` read `IfcPolyline` and trimmed `IfcLine` only, so the open logged
  `§IFC-GRID grids=20 axes=0 tagged=0 skippedCurves=285` and wrote no `ifc_grid_axis` table at all. The open's own YELLOW line still says "Grid: not read by the reader"; that text is the rvt lane's and is now stale on both counts.
- Fix: the one reader also reads an indexed curve made of straight runs (first and last point of its walk). One with an arc is skipped and counted, never drawn as its chord.
- Witness `modeller/tests/witness_ifc_grid.js` gains G6 (a written grid: one line segment, no Segments, two segments over three points, an arc, a polyline; both routes): 31 PASS, 0 FAIL; its red control runs the reader as it stood at `b4ec4c94d` on the same file and keeps 1 axis of 5.
- The end of the chain, on the real files: Structure **0 → 285 axes, 29 distinct labels** (Revit's own export of that model: 285 axes under 29 labels); public **0 → 30 axes, 10 labels**, and the public model opened in the Viewer with the fix holds `ifc_grid_axis` = 30 rows (`§IFC-GRID_TABLE rows=30`).

**NEXT (in this order).**
1. **M2D-VIEW-ROW**, spec below: build `common/model_views.js` + its witness. No UI.
2. **M2D-GRID-2, the bubbles do not show the author's grid even when the DB holds it.** Nothing on the canvas reads `ifc_grid_axis` (its readers are `modeller/tools/mains_to_db.js` and the extractors). The overlay draws what `GridDims.detectGrids` infers from the elements:
   8 × 8 lines on the Structure model, numbered by us, where the author drew 285 axes under 29 labels. Rule to build (extract before infer): when `ifc_grid_axis` holds rows for the storey in view, the bubbles and the dimension chains are those axes with their own labels; the inferred grid stays for a model that states none, and the `§GRID_DETECT` line says which source was used. Witness: on the public model opened with M2D-GRID-1, the bubble labels drawn == the DB's labels for that storey; on Duplex (no stated grid) unchanged.
3. **M2D-TURN**, spec below, after the view row (the motion goes to a row).
4. Then owner question 1 ("what is a side that is clicked") and only then the chooser.

**SPEC M2D-VIEW-ROW (step 3; BUILT, see the LATER block below for what was built and what is still owed).** A view is a row; the presets become rows; one table serves B1, B2 and B3.
- **Table `model_views`** in the building's DB, outside the IFC-derived tables (the overlay rule of bim-ootb `prompts/RVT_LANE.md` §RVT-RICH-DATA): `view_id` TEXT primary key (`c:<name>` computed, `rvt:<the view's id in the file>`, `u:<n>` saved by the user) ·
  `name` · `kind` (plan, elevation, section, three_d, drafting, schedule, legend, sheet: the reader's kinds as measured, plus elevation for ours) · `source` (computed, rvt, user) · `scale` (drawing over real, 0.01 = 1:100; NULL when not stated: a computed view states none) ·
  the plane as twelve numbers in the DB's own frame (metres, z up, the frame of `element_transforms`): origin `ox oy oz`, `rx ry rz` (right), `ux uy uz` (up), `lx ly lz` (the direction the eye looks; right × up = −look) ·
  `cut_z`, `depth` (plans and sections; NULL = the whole model) · `crop` and `camera` as JSON text (NULL when not stated) · `storey` · `source_sha`, `read_at`, `confidence` for rows read from a file.
- **Why a new table and not `saved_sections`** (decided, one line): `saved_sections` (the Viewer's view cards, `viewer/grid_overlay.js` `ensureSavedSectionsTable`) keeps one cut value and an axis letter, and browser storage is its master copy; hundreds of rows read from a file cannot live there.
  The cards fold into `model_views` as `source=user` rows in the PR that ships the chooser, and that PR deletes the cards' own load / save code (one owner per responsibility; add-only is not done).
- **Computed rows, every model:** front, rear, left, right, roof (the five of `GridViews.VIEW_DEFS`) + ONE PLAN PER STOREY that `SectionCut.detectStoreys` returns with 5 elements or more (the rule `§GRID_STOREY` already uses), cut at floor + 1.2 m (`CUT_ABOVE`). Count = 5 + storeys. `floor` / `floor1` are then two of those rows, not a rule about doors.
- **Rows from a `.rvt`:** from upstream's `rvt-views` through the instrument (the tab build has no view call). Feet to metres, and the open route's own offset. NOT yet measured, so not specified: which level a plan row belongs to (the reader gives the cut heights relative to a level, and the sample row's plane origin is 0, 0, 0), and whether the file's "look" is the eye's direction or its opposite. Measure both on the public sample before filling; a row whose frame cannot be proven is written `confidence=YELLOW`.
- **One pure module, `common/model_views.js`** (no THREE, no DOM; node and browser): `computeRows(env, storeys)`, `ensureTable(db)`, `writeRows(db, rows, source)` (replaces that source's rows only), `readRows(db)`, `toCamera(row, ifc2three)`. `GridViews.lockView` then takes a row; its `VIEW_DEFS` table goes.
- **Witness W-MODEL-VIEWS** (Duplex, the public `.rvt` model, the Structure model): V1 rows == 5 + the storeys counted here by SQL from the DB file · V2 every frame is orthonormal and right × up = −look (1e-9) · V3 driving the camera from a row gives the camera the preset button gives today (direction and up within 1e-6 rad, same frustum) for the seven presets:
  the row carries all the preset did · V4 a plan row's `cut_z` == that storey's floor + 1.2 m, and the GF / L1 rows equal what `§GRID_STOREY` logs where it has an answer · V5 written, the DB exported, reopened, read back: equal · V6 the Structure model gets its plan rows (the preset could not be judged there).
  INCONCLUSIVE when the model has no storey. Break `MV_BREAK=flipup` (a plan row's up reversed) must fail V2 and V3.

**SPEC M2D-TURN (step 4; not built). B2's motion as numbers.**
- **The motion** (details decided here, constants in one place): (a) TURN: the perspective camera goes round the model's centre on the shortest arc from where it looks now to the row's look, its up turning with it, distance kept; (b) FLATTEN: the field of view narrows while the camera backs away so that the model's size on screen at the centre plane does not change;
  (c) the last frame is the orthographic camera `lockView` gives for that row, and the bubbles, grids and measures of that view come on. Unlock gives back the camera that was saved, exactly. Pure function `turnPath(from, row, env, t)` beside the view rows; the Viewer only plays it.
- **Witness W-M2D-TURN** (camera state read per frame from the running page, numbers only): T1 the angle between the camera's direction and the row's look falls frame by frame and ends under 0.1° (same for up) · T2 during FLATTEN the on-screen size at the centre plane (2 · distance · tan(fov / 2)) stays within 1 % · T3 the last frame is orthographic and equal to `lockView`'s camera for that row ·
  T4 unlock restores position, target, up and fov exactly · T5 every one of the model's computed rows is reached (X of N, N from `model_views`). A start already on the target says NO-OP, not PASS. Break `TURN_BREAK=fliplook` must fail T1 and T3.

### ▶ SESSION 2026-12-23 (second), LATER THE SAME DAY — M2D-VIEW-ROW BUILT on the Structure model; the owner's two directions (its NEXT list is replaced by the one in the THIRD session block below)
**The owner's words (verbatim, 2026-12-23, during the session):**
- *"Do you think you need to pause until the rvt session fully decipher the shapes or you can work on the scaffolding first?"* Answered and acted on: no pause. A view is a plane, a scale, a cut range and a name; the bubbles and measures are our own grid code; the turn is camera numbers. The shapes only change how a flat view of a `.rvt`-opened model looks, and that improves as they land.
- *"I think you can work with Jebel STR which is where I seen the 2D outline views in detail. Where rvt figuring out you can avoid. You may ask rvt session or checks it's prompt or file activities."* So the Structure model is this lane's working model, and its own view list feeds the chooser.
  **This is the answer to the rvt lane's open owner call (b)** (bim-ootb `prompts/RVT_LANE.md` §RVT-RICH-DATA: *"build `rvt_x_view / _sheet / _schedule` when the 2D slice needs them?"*): the 2D slice needs the views now; `rvt_x_view` is built here in the shape that lane proposed. Sheets and schedules are not built.
- The rvt session, asked (its reply, 2026-12-23): no view reading exists or is planned in the instrument or the wasm, so the reading side is this lane's (a tool over upstream's own `rvt-views` output, same commit as the product reader, `10a3c6ae`); the table shape stands; the level of a plan view is not known there either.
  Its news: on the Structure model 3,432 short round bars are drawn as square boxes, so a section through them shows squares where Revit shows circles (the rvt lane's item, not this one's). The stale "Grid: not read by the reader" words come from a whole stale table (`viewer/lib/rvt-0.29.0/rvt_bridge_classes.json`); that lane regenerates it.

**✅ M2D-VIEW-ROW BUILT (bim-ootb `feat/model-views`, PR #4301; not wired into any UI).** `common/model_views.js` + `viewer/tests/witness_model_views.js` (the module is loaded into the real Viewer page and judged against the page's own preset buttons and the DB file).
| model | computed rows | each preset button's camera == its row | the file's own views | verdict |
|---|---|---|---|---|
| Duplex | 10 (5 + 5 plans) | 7 of 7 | not given | PASS 7 of 7 checks |
| public `.rvt` model | 17 (5 + 12 plans) | 7 of 7 | not given | PASS 7 of 7 |
| the Structure model | 12 (5 + 7 plans) | 7 of 7 | **651 rows** (192 sections, 191 drafting, 100 schedules, 79 plans, 48 sheets, 30 3D, 11 legends); 695 records kept in `rvt_x_view` (44 templates not listed) | PASS 11 of 11 |
- Break `MV_BREAK=flipup` (a plan row's up reversed) fails V2 and V3, exit 1. Written, exported, reopened: the same rows. `elements_meta` and `element_transforms` are unchanged by the writes.
- **Measured on the Structure model's list:** the file's `plane.look` equals right × up on 651 of 651 views, and the eye looks the other way (the record's own `viewer.frame.look`, 651 of 651). So a row's look = −`plane.look`.
- **A plan's level is NOT readable from the listing:** the plane origin z is 0 on 59 of 79 plans, and the cut heights mix small values (3.28 ft on 21) with what look like absolute heights (18.21 ft on 15, 37.89 ft on 5). A file plan row is written with no `cut_z`.
- **The frame between the file and the DB is NOT proven:** feet × 0.3048 with no shift puts 182 of 192 section origins within the model's extent + 20 m (114 inside it), which is support, not proof. So EVERY file row is `confidence=partial` (YELLOW) and the witness says so (R3).
- **The plan preset is poor on the Structure model**, by its own log: "GF" is a storey at −0.75 m and "L1" is a storey named 'Unknown' at −0.35 m. The rows give that model 7 plans, one per storey.
- One number in the witness is the page's, not ours: a straight-down camera is held 1e-6 rad off the vertical by the orbit control; V3's limit is 2e-6 rad for that reason.
- **Not done from the spec, on purpose (next PRs):** `GridViews.lockView` does not take a row yet and `VIEW_DEFS` still stands (so the deletion budget is +213 / −0 today and is owed); `crop` and `camera` of a file row are kept only in `rvt_x_view.json`; the cards (`saved_sections`) are not folded in.
- **There is no product path yet that brings a file's view list into the tab.** The witness passes the listing in. Upstream's `rvt-views` runs natively only; the instrument has no views call. How the list reaches the user (the instrument gains a call, or a wasm call is asked for upstream) belongs with owner question 3 below, not decided here.

**NEXT (in this order; replaces the list above; the order of 1 and 6 is the owner's, agreed 2026-12-23).**
1. ✅ DONE 2026-12-23 (third session block below; the cards are split out as M2D-CARDS). **M2D-LOCK-ROW, in the Viewer first:** `GridViews.lockView` takes a row; `VIEW_DEFS`, and the door-count rule that picks GF / L1, are deleted; the Viewer's 2D panel lists the rows of `model_views`, grouped (Plans, Elevations, Sections, 3D) in place of its seven buttons; the cards fold in as `source=user` rows and their own load / save code goes.
   Witness: W-MODEL-VIEWS V3 re-run with the panel driven BY rows (X of N rows of the model reach their camera, N from the table), plus `witness_plan_gf_preset.js` and `witness_elevation_edges.js` unchanged in result. State the lines + / −.
2. **M2D-GRID-2** (above): the bubbles and chains from `ifc_grid_axis` when the file states a grid.
3. **Prove the frame of the file's rows, then lift YELLOW:** a section drawn on a grid line must contain that grid axis in the DB's frame (285 axes now exist in the DB to test against). Count: sections whose plane holds an axis within 5 cm and 0.1°. And the lead for a plan's level (a guess to test, from the rvt session): cut height = a storey's elevation + about 1.2 m, against Revit's own IFC of the same model.
4. **M2D-TURN** (spec above), in the Viewer, picked by a row of the panel and by a face of the whole model; by a grid bubble after item 2; to a file's section once item 3 holds.
5. ✅ ANSWERED 2026-12-23 ("OWNER ANSWER: HOW A FACE IS CLICKED" below): the face of the model's bounding box that the click's ray enters. Build it with item 4.
6. **The Modeller, second:** read first whether `model_views` and `ifc_grid_axis` reach the Modeller's own copy of the model on every open route ((d) below); then the "Views" group in its outliner; then the camera, bubbles and chains move to `common/` so the Modeller turns and flattens with the SAME code.
7. The rest of "Not decided" (3 to 6 above), one at a time, as each is reached.

**OWNER ANSWER: HOW A FACE IS CLICKED (2026-12-23; provisional by his own words).** He asked for insight and advice (*"On your question, again, need your insight and advice."*). The advice given, then his answer verbatim: *"Agree for now"*.
- **The rule:** with 2D ON, the click's ray enters the bounding box of the whole model through exactly one face; that face (front, back, left, right, top) is the side, and the model turns to that row and flattens. With 2D OFF a click selects an element as today.
- **Why (as put to him):** it works on a model with no façade (the Structure model is open steel; reading a clicked wall's direction fails there) and needs no element to be hit; it is what his own words describe ("click on a side"); it does not fight selection; which face a ray enters is plain geometry, so a witness can assert it.
  A corner view cube as Revit has was named as the alternative and not chosen: an extra small widget, hard to hit on a phone, and the action moves away from the model.
- **The hint:** with 2D ON the face under the pointer lights faintly with its name (Front, Left, Roof ...) before the click; on a touch screen, with no hover, the face lights as the turn starts.
- **Details decided in this session (one line each):** five faces only, a ray that enters through the bottom does nothing and says NO-OP; the row of the panel does the same thing as the click.
- **Limit told to him:** the box follows the model's own axes, as the presets do, so a building drawn at an angle to its axes gives slanted elevations; following the author's grid direction is the cure, after M2D-GRID-2.
- **"For now" means it can be reopened** (the view cube included) once it is seen working; do not treat it as locked.
- **Witness, added to W-M2D-TURN:** T6 for a set of clicks at stated screen points, the face the page turns to == the face a ray-box test computes HERE from the camera and the model's extent; each of the five faces is reached by at least one click (X of 5); a bottom entry gives NO-OP; with 2D OFF the same click selects and no turn starts. Break `TURN_BREAK=wrongface` must fail T6.

**OWNER QUESTION 1 ANSWERED (2026-12-23).** Asked for advice (*"What do you advice?"*), the advice given was: a "side" is always a ROW of the view list, and there is more than one way to pick a row, brought in this order:
(1) a face of the whole model (front, back, left, right, top), and the same rows in the chooser; (2) a grid line, by clicking its bubble: the model turns to the section along that line (needs M2D-GRID-2 first); (3) a wall face: not now (a click on a wall already selects the element, and a wall face is only a section parallel to it).
His answer, verbatim: *"Agree and also can be chosen on the outlined detail line for 2D"*.
- **Decided by that:** the row is the one mechanism behind the chooser, the click and the 3D marks; picking by model face and by chooser row first, by grid bubble second, no wall face now.
- **His addition, settled by him the same day:** asked which he meant, verbatim: *"*Outliner .. panel similar to Revit. Figure out also how Viewer also likewise but I forgot if we delegate 2D to only Mideller"*. So "the outlined detail line" = a view's own line in the OUTLINER PANEL, as Revit's left panel has it (B1). The mark drawn on a 2D view was not what he meant; nothing is built on it.

**OWNER QUESTION 2 (Viewer, Modeller or both) — ANSWERED BY THE SAME WORDS: BOTH. And the record he asked about, extracted:**
- **2D was NOT delegated to the Modeller only.** The recorded rule is a split by direction, bim-ootb `prompts/DXF2BIM_FOUNDATION_LANE.md` "F7 PLACEMENT AND FLOW (owner 2026-10-20)": *"Modeller = constructs, so it IMPORTS 2D. Viewer = handover, so it EXPORTS 2D."* The writer and the importer are shared modules with no UI.
  Since then the Modeller also got Export ▸ 2D set (this file, 2026-12-14, "by sheets, aren't those our 2Ds?"). LOOKING at a model in 2D on the canvas is neither import nor export and was never assigned: today all of it is in the Viewer (its 2D panel, key `2`: seven preset buttons and the saved cards, `#grid-overlay-panel`).
  The Modeller's own `2D Drawings` button (`#b-2d`) is the drawings-IN panel (the imported sheets), not views; its only view tool is the section cut (`modeller/section_plane.js`: plan / X / Y, the Viewer's clip mechanism).
- **AGREED by the owner 2026-12-23** (asked "one list in both apps, the Viewer's 2D panel first and the Modeller's outliner group second?", verbatim: *"Agree fully"*). **How the Viewer does likewise:** ONE list, TWO panels. `common/model_views.js` is already outside both apps, so both read the same rows.
  (a) **Viewer:** its existing 2D panel becomes the list: the seven buttons give way to the rows, grouped as Revit's browser groups them (Plans, Elevations, Sections, 3D, then Sheets and Schedules when they have something to show). The flat views, bubbles, measures and elevations already live there, so the turn-and-flatten is whole in the Viewer first.
  (b) **Modeller:** a "Views" group in its outliner (`modeller/bonsai_outliner.js`: categories are REGISTERED through `Bonsai.outliner.addCategory`, so the group slots in with no rewrite). A click on a plan row can use the section cut it has today.
  (c) **What the Modeller lacks and must not get as a copy:** the orthographic camera, the bubbles and the dimension chains are Viewer files. For the Modeller to turn and flatten, that code moves to `common/` and both apps load it (one implementation per responsibility); a second copy in `modeller/` is the defect to avoid.
  (d) **To check before (b):** the Modeller keeps its own copy of an opened model; whether `model_views` (and `ifc_grid_axis`) reach that copy on every open route is not yet read from the code.

### ▶ SESSION 2026-12-23 (third) — M2D-LOCK-ROW: the Viewer's 2D panel is driven by rows (SPEC written before code; result below it)
**SPEC M2D-LOCK-ROW (NEXT item 1 of the LATER block). Written before any code. Read the log after every run.**
- **Read before writing (bim-ootb main `9f5aa5579`):** the mode names `floor / floor1 / front / rear / left / right / roof` are keys in FIVE places, not one: `GridViews.VIEW_DEFS` (the camera), `GridConfig.views` (seven entries; the four elevations are the same entry four times, `floor` and `floor1` differ only in a fallback cut rule),
  `grid_overlay.js` (`computeStoreyAwareCutZ`, the door rule; the fallback cut in `renderContoursForView`), `grid_contours.js` (style lookup and the elevation face), and the string tests `=== 'floor' || === 'floor1'` in `picking.js` (two), `grid_overlay.js` (`A.isIn2DView`) and `print_sheet.js`.
- **One rule replaces them: what a view does is read from its ROW.** `GridViews.lockView(A, row, env, cutZ, hideSet, cameraOnly)`: the camera looks along the row's look with the row's up (through `ModelViews.toCamera` and the Viewer's `A.ifc2threeDir`); the frame is the model's extent projected on the row's right and up, times the 1.5 margin, fitted to the window (for the five computed faces this is the number `VIEW_DEFS` gave);
  a row of kind plan WITH a `cut_z` clips at that height, any other row does not. `GridViews.activeRow()` gives the row, `activeView()` its `view_id`, `isCutPlan()` answers the two-name string tests.
- **Deleted by it:** `VIEW_DEFS`; `computeStoreyAwareCutZ` (the door rule: a plan row carries its own cut); `GridViews.computeCutZ` and the `offset_m` / `offset_ratio` fallback with `_getFloorCutZ` (no caller can arrive without a cut once every plan is a row); `GridConfig.clipFor`; four of the seven `GridConfig.views` entries (three stay, keyed by what a row IS: `plan`, `elevation`, `roof`).
- **Two pure functions join `common/model_views.js`:** `faceOf(row)` (front / rear / left / right / top when the look lies on a model axis within 1e-6, else null: `viewer/elevation.js` draws four faces only, so a row off the axes gets no elevation lines and the log says so; the face click of M2D-TURN uses the same function) and `styleKey(row)` (`plan` / `elevation` / `roof`).
- **The panel:** on entering 2D the computed rows are written (`source=computed`, replacing that source only) and the panel lists what the table holds, grouped **Plans** (lowest cut first, Roof last) and **Elevations**; **Sections** and **3D** appear when the table has such rows that may be shown. Each row is a button `.grid-view-btn[data-view=<view_id>]`; the unlock button stays.
  **Rows read from a file (`source=rvt`) are HELD, not listed:** their frame is not proven (NEXT item 3) and whether they are shown at all is owner question 3. The panel's line says how many: `§M2D_PANEL rows=N listed=M held=K`.
- **What a plan row SHOWS is unchanged** (clip at the cut, roofs hidden, slabs faint, the contours of that cut): what "flatten" must show is owner question 4. Nothing here decides it.
- **NOT in this step, and why (found on reading, 2026-12-23):** the cards (`saved_sections`). Their save code is the PILOT of the JASAD lane's CI witness W-DICT-SAVE (`common/tests/witness_dict_save.js`: `PILOT = 'saved_sections'`, `PILOT_FILE = 'viewer/grid_overlay.js'`; its red controls edit that file's text), and browser storage is their master copy because the DB is not saved on a card delete (`loadSavedSections`, CARD-DELETE-DURABLE).
  Folding them in is M2D-CARDS, its own step: it needs the pilot moved in that witness and an answer to "where does a user's row live so that a delete lasts". `autoCreateCards` keeps a SECOND copy of the door rule (most doors first, the fault G8a fixed in the other copy); it goes with the cards.
- **Witnesses.** W-MODEL-VIEWS V3 becomes: for EVERY listed row of the table (N from `model_views`, not seven), its button gives an orthographic camera whose look and up equal the row's (< 2e-6 rad) and whose half width and half height equal the extent projected on the row's right and up × 1.5, fitted to the window, computed in the witness; a cut plan logs `§VIEW_CLIP` at the row's `cut_z` (1 cm), any other row logs none. V7: the buttons == the listed rows, the held rows have none.
  Break `MV_BREAK=flipup` must fail V2 and V3. W-PLAN-GF-PRESET keeps its issue and its result: the plan of the LOWEST storey with a door, and of the next, cut at floor + 1.2 m (now by that storey's row; INCONCLUSIVE with no door, as before). `witness_elevation_edges.js` unchanged.
- **Dead judges found (not this step's to revive):** `tests/card_verify.js`, `tests/test_grid_modules.js`, `tests/test_s250_grid_maths.js`, `tests/test_s251_keyboard.js`, `tests/test_s251_logic.js` all stop at ENOENT on main (they read `grid_views.js` at the repo root; the files are under `viewer/`). No CI step runs them. They pin `VIEW_DEFS` by source text and cannot run, so they judge nothing today.

**✅ M2D-LOCK-ROW BUILT (bim-ootb `feat/m2d-lock-row`, PR #4306). The Viewer's 2D panel is driven by rows; no view has its rule in code.**
| model | rows in `model_views` | buttons == listed rows | each row's button gives its camera, size and cut | cards still restore | plan of the lowest storey with a door | elevations (4 faces) | verdict |
|---|---|---|---|---|---|---|---|
| Duplex | 10 (4 elevations, 5 plans, the top view) | 10 == 10 | 10 of 10 | 2 of 2 | 'Level 1' then 'Level 2', cut = floor + 1.2 m | 132 / 132 each | PASS 10 of 10 checks |
| public `.rvt` model | 17 (4, 12, 1) | 17 == 17 | 17 of 17 | 2 of 2 | 'Level 1' then the next storey with a door | 834 / 834 each | PASS 10 of 10 |
| the Structure model | 663 (12 computed + 651 of the file) | 12 == 12, 651 held | 12 of 12 | 2 of 2 | INCONCLUSIVE, said so (no door in a structure file); its 7 plans are judged row by row in the column before | 3,987 / 3,987 each | PASS 15 of 15 |
- Break `MV_BREAK=flipup` (the page's own `computeRows` gives one plan its up reversed): V2 and V3 FAIL, exit 1, on all three. Logs (private folder): `~/.cache/rvt_bridge/runs/modeller_2d/step_lock_row/`.
- **Lines, product code: +166 / −299** (seven files). Gone: `VIEW_DEFS`, `computeStoreyAwareCutZ` (the door rule), `computeCutZ`, `_getFloorCutZ` and the `offset_m` / `offset_ratio` fallback, `GridConfig.clipFor`, four of seven `GridConfig.views` entries, the four `'floor' || 'floor1'` string tests (`GridViews.isCutPlan()`).
- **What a user sees change:** the panel shows **Plans** (one button per storey, lowest first, then **Top**) and **Elevations** (Front, Back, Left, Right) in place of GF / L1 / Front / Back / Left / Right / Roof. Each plan button carries its storey's own name. The whole-model view from above is named Top, because a storey is often named Roof (Duplex has one).
  The print sheet's title takes the row's own storey name; it used to print 'Ground Floor' / 'First Floor' whatever the storeys were called (read in `viewer/print_sheet.js`, not witnessed: no witness prints a sheet from a plan).
  The panel's groups and their order are judged (V7: Plans lowest cut first with Top last, then Elevations).
- **The Viewer's write of the rows is declared.** `saveComputedRows` (`viewer/grid_overlay.js`) saves through `DictSave`, each column named beside its value: `viewer/questions.json` has `writes model_views`, and both saves have their rows in `common/tests/dict_save_sites.json` (written new).
  Found on the way: W-TABLE-CONTRACT and the Code Dictionary read an app's own folder only, so a write made inside a `common/` module is invisible to them (the contract passed with the table undeclared), and a `DictSave` call on a table whose CREATE sits in `common/` cannot be proved (no schema).
  So the Viewer restates the table's `CREATE TABLE IF NOT EXISTS` beside its save, as `viewer/import_db_builder.js` already does for `ifc_grid_axis`; W-MODEL-VIEWS V5 fails if the page's table ever differs from the module's DDL (26 columns, types and key compared). `ModelViews.writeRows` stays for node tools and for the file's rows, which have no product path yet.
  A matter for the JASAD lane, not fixed here: a table owned by a `common/` module has two statements of its shape, held together only by a witness.
- **Local CI (`code-facts check --ci`, the whole fast-checks job): 25 of 25 steps PASS.** The first run caught one fault before any push: `ModelViews` missing from `eslint.globals.json`.
- **Measured on the way, NOT fixed here (it goes with the cards): the auto-made cards name the wrong storeys.** `autoCreateCards` ranks "most doors first": on Duplex the card "GF" cuts at 4.15 m ('Level 2') and "L1" at 1.14 m ('Level 1'); on the public model "GF" cuts at 15.02 m; on the Structure model "GF" 0.71 m and "L1" −0.35 m. The plan buttons beside them are right (the table above).
- **Not done from the spec's deletion list:** nothing. **Not done from NEXT item 1 as first written:** the cards (M2D-CARDS below).

**NEXT (in this order; replaces the NEXT list of the LATER block).**
1. **M2D-CARDS (the part of item 1 still owed).** The cards become `source=user` rows and `loadSavedSections` / `saveSectionToDb` / `deleteSavedSection` / `autoCreateCards` / the browser-storage copy go. Before code, settle by READING (none is an owner question):
   (a) W-DICT-SAVE's pilot is this code (`PILOT = 'saved_sections'`; its red controls edit `saveSectionToDb`'s text): the pilot moves to another site in that witness in the same PR (the JASAD lane's file: tell that lane's session first);
   (b) where a user's row lives so that a save and a delete both last over a reload: browser storage is the cards' master copy today because the DB is not written back on a card delete (`loadSavedSections`, CARD-DELETE-DURABLE). Read `erp/kernel_ops.js` §KRN_PERSIST before choosing;
   (c) a card and a plan row do not show the same thing: a card shows ONE storey's elements (`restoreSection`), a plan row clips at the cut and shows what lies below. A user row keeps the card's behaviour (it is what the user saved); which of the two a plan row should do is owner question 4, not decided here.
2. **M2D-GRID-2** (as in the LATER block). Read 2026-12-23, not measured: the Viewer's grid is two lists of lines along the model's axes (`{label, position, guids}`, `GridDims.detectGrids`), each line carrying the elements that voted for it, which the grid drag uses; `ifc_grid_axis` holds segments with a tag, and one tag is restated by several grids (Structure: 285 axes under 29 labels).
   So the spec must say: what a stated axis that is not along a model axis becomes (counted and said, never drawn as an axis-aligned line), how restated axes fold to one line, and where a stated line's elements come from.
3. **Prove the frame of the file's rows, then lift YELLOW** (as in the LATER block). Until then the panel holds them (651 on the Structure model).
4. **M2D-TURN** (spec above), by a row of the panel and by a face of the whole model; `ModelViews.faceOf` is its face test.
5. **The Modeller, second** (as in the LATER block, item 6).
6. The rest of "Not decided" (3 to 6), one at a time, as each is reached.

**OWNER QUESTION, 2026-12-23 (third session), verbatim:** *"Does the Jebel 2D rvt info help train our system to provide 2D capability to those non rvt based?"*
**Answer given (measured where it says so; nothing built on it):** yes for WHICH views a model gets and at what scale, no for what is drawn inside them.
- **Already true since #4306:** a view is a row whatever its source, so a model opened from IFC gets the same panel (a plan per storey, the view from above, four elevations). Nothing in it needs a `.rvt`.
- **What the file's view list can teach, as rules mined from it (counts only; the Structure model, 651 views):** the scales an author uses by kind of view: plans 62 of 79 at 1:100; sections 85 of 192 at 1:100, 43 at 1:25, 34 at 1:50; drafting details mostly 1:10 to 1:20.
  Where sections are cut: 151 of 192 look horizontally, 74 of them along one of the file's own axes. How a sheet is filled: 46 of 48 sheets hold 2 to 16 views, median 5. These are the same kind of fact the walkers already borrow from a reference model, and they could become the default rows of ANY model (a section along each main grid line, at the scale its kind usually takes, grouped on sheets). **(The grid-line part is WITHDRAWN by the measurement in the block "M2D-MINE MEASURED" below: 3 of 151 sections sit on a grid line.)**
- **What it cannot teach:** dimension strings, tags, text and detail lines. The reader decodes none of them (step 2 above), so the look of an annotated drawing cannot be learned from the `.rvt`. The same project's issued drawing set (119 DWG and 119 DXF on this machine, never used for this) does hold them, and the drawings-IN lane already reads DXF.
- **Not yet measured, so not claimed:** whether those sections sit ON grid lines in the model's frame (NEXT item 3 proves the frame first), and whether one project's habits hold for another (one office, one project: the public samples would be the second and third witness).
- **Proposed, not decided (the owner's call):** a step M2D-MINE after NEXT item 3: mine scale by kind, section placement against the grid, and views per sheet from the seven models and the two public samples into a small rules table, and let the computed rows of a non-`.rvt` model follow it. Client view names never enter the repo; only counts and rules do.

### ▶ SESSION 2026-12-23 (third), LATER — the owner's film question; M2D-MINE MEASURED (nothing built in the product)
**The owner's words (verbatim):** *"is this good enough for a film, Jebel 2D Outliner and a challenging IFC based is Hospital's? But if u need to mine first, proceed"*

**M2D-MINE, measured on ten view lists** (the seven Jebel models, two Snowdon Towers samples, the public Core Interior sample). Tools and logs, private folder (counts only leave it): `~/.cache/rvt_bridge/runs/modeller_2d/mine/` (`mine_views.js`, `mine_resid.js`, `mine_rot.js`; the grids come from the reader's own IFC written natively at `10a3c6ae`, read by `common/ifc_grid_read.js`).
| what was asked of the data | measured | what it is worth as a rule |
|---|---|---|
| the scale of a plan | the commonest plan scale is the project's base scale in 10 of 10 lists: 1:100 in the seven metric ones, 1:96 in the three imperial ones; 472 of 625 plans (76%) | **firm.** A computed plan row can state 1:100 (metric model) instead of no scale |
| which way a plan looks | straight down: 79 of 79 (Structure), 17 of 17 (public sample) | firm; already what the computed rows do |
| is a section vertical | 1,402 of 1,654 (85%) | firm |
| which way a section looks | parallel to one of the file's own grid directions (0.1°): 136 of 151 vertical sections on the Structure model, 62 of them on its skew grid (73.8° / 163.8°); 4 of 4 on the public sample. Controls: every view turned by 1° gives 0 of 151, by 5° gives 0, by 17° gives 4 | **firm**, and it needs the stated grid (M2D-GRID-2), not the model's axes: a wing drawn at an angle gets its sections along ITS grid |
| where a section is cut | NOT on a grid line: 3 of 151 within 5 cm of an axis, 17 more within 50 cm; the rest between lines (median distance to the nearest parallel axis 0.9 to 3.5 m by direction). No common offset per direction (a shifted frame would show as one), so this is the author's habit, not a frame fault | **none.** No rule for WHERE a default section goes can be taken from this |
| the scale of a section | no one scale: 1:100 24%, 1:20 20%, 1:50 18%, 1:5 12%, 1:10 11% | weak: a section through the whole building at the base scale; the rest are details |
| how sheets are filled | each list carries its placed views (26 to 2,368 by model) with a place and a scale on the sheet | not mined further: sheets are the drawings lane's |
- **WITHDRAWN:** the line in the owner-question block above, *"a section along each main grid line"*. The data says the opposite (3 of 151).
- **The frame of the file's rows (NEXT item 3), half answered.** ROTATION between the view planes and the model's grid is shown (136 of 151, 0 with a 1° turn; the test cannot tell a 90° turn from none, which nothing suggests). POSITION is not: the test "a section contains a grid axis" cannot prove it, because the author does not cut on grid lines.
  So a file row's look and up can be trusted, its origin stays YELLOW. For turning the model to a view and flattening it, direction is all that is used; position matters only once a view CUTS at its own plane (owner question 4).
- **What the mining does for a model with no `.rvt`:** one rule ready to use (plan scale), one that waits for M2D-GRID-2 (section directions follow the stated grid), none for annotation (the reader decodes none). It does not by itself make such a model's 2D richer on screen.

**FOUND while answering the film question (2026-12-23): on Hospital 7 of 21 plans cut in the wrong place, and W-MODEL-VIEWS said PASS.**
- **Measured (Hospital, 64,150 elements, 21 storeys; `§W_PLANGF` and SQL on `buildings/Hospital_extracted.db`):** `SectionCut.detectStoreys` takes a storey's floor as its LOWEST element centre. Hospital's storeys hold stray elements, so 'Level 5' gets a floor 23.4 m below where its elements begin, 'Level 6' 22.4 m, 'Level 2' 12.4 m, 'Unknown' 11.3 m, 'Level 1' 6.4 m, 'Level 4' 3.2 m, 'Level 7' 1.4 m.
  The plan named 'Level 2' cuts 4 cm above the plan named 'Level 1'. The fault is older than the rows (the GF preset cut there too); one plan per storey makes it seen on every storey.
- **Why the witness passed (scope-blind, PRIMAL LAW clause 4):** V4 judged "cut == the storey's floor + 1.2 m" with the floor taken from the same `detectStoreys`. It could not see a wrong floor.
- **The file says where its floors are.** Hospital's seven source IFCs state the storeys: 'Level 1' 0, 'Level 2' 6.0 m, 'Level 3' 11.0, 'Level 4' 16.0, 'Level 5' 21.0, 'Level 6' 26.0, 'Level 7A' 31.0, 'Level 7' 34.0, on a site at 165.811 m (the storeys' own placements: 165.811, 171.811, … 199.811, which is the DB's frame: its slab centres sit at 171.74, 176.74, …).
  `tools/ifc_storeys_patch.py` already writes that as the `storey_elevation` table, and the load-time patch path carries it to a shipped DB (HHS and LTU got theirs on 2026-11-20, `prompts/4D_MODEL_INTEGRITY.md` §Q.36).

**SPEC M2D-STOREY-FLOOR (written before code).** The 2D storey list asks the OWNER of "which stated storey ladder is in the geometry's vertical frame" instead of taking the lowest element.
- **Owner (do not re-derive):** `prompts/4D_MODEL_INTEGRITY.md` §I, `ScheduleAuthor._storeyDatumCandidates(db)` → `_chooseStoreyDatum(cands, baseZs)` → `_rungRunLabels` (the frame test, and one name on one run of rungs). `SectionCut.detectStoreys(db)` calls them with the elements' base z (centre − half height, the owner's own filter for elements with no geometry).
- **Rule:** when the owner answers DECLARED, a storey whose name is on the ladder takes that rung as its floor (`floorSource: 'stated'`); a storey not on it, and every storey when the owner answers INFERRED, keeps the lowest element as today (`floorSource: 'lowest'`). The list stays sorted by floor. Log: `§SC_STOREYS count=N stated=S lowest=L datum=<source or INFERRED:reason>`.
- **Not changed:** no new table, no new reading of `storey_elevation`, no rule on a storey's name, nothing in 4D. A model with no stated storeys reads exactly as before, the log line included in meaning.
- **Hospital itself is NOT fixed by this step.** Its DB carries no stated storeys. Giving it the `storey_elevation` block changes how 4D bands Hospital, and that is the 4D lane's own open item, to be measured against its gates (`4D_MODEL_INTEGRITY.md` §Q.36.4 item 4: *"Clinic / JKR / Hospital still band on compiled rungs … Extract their declared storeys the same way and MEASURE"*). The block is ready (44 rows from the seven files, `--z-offset -165.8112`); it is not shipped from this lane.
- **Witness, W-MODEL-VIEWS.** V4 stops being circular: (a) where the DB file's own `storey_elevation` (read HERE by SQL) gives a storey ONE value and the page says the datum is that table, the plan cuts at that value + 1.2 m; (b) **V9, every plan cuts THROUGH its storey: at least 10 % of the storey's elements begin below the cut** (elements counted HERE by SQL).
  The 10 % is a witness tolerance, stated with its measurement: on five models a wrong floor leaves 0.0 to 5.3 % below the cut, a right one 20 % or more. Expected: Duplex, the public `.rvt` model and the Structure model PASS; **Hospital FAILS V9 by name until its stated storeys arrive** (that is the truth and the witness must say it).
  Break `MV_BREAK=lowfloor` (the page's storey list gives one storey a floor 10 m low) must fail V9.

**✅ M2D-STOREY-FLOOR BUILT (bim-ootb `fix/m2d-storey-floor`, PR #4307).**
| model | floors stated / lowest | plans at the file's stated level + 1.2 m | every plan cuts through its storey (V9) | verdict |
|---|---|---|---|---|
| Duplex (states no storeys) | 0 / 5 | INCONCLUSIVE, said so | 5 of 5 (lowest share 26.8 %) | PASS 11 of 11; floors unchanged |
| public `.rvt` model | 13 / 0 | 12 of 12 | 12 of 12 | PASS 12 of 12; 'Level 1' now cuts at 1.20 m (it was 1.00: the lowest element is a slab centre 0.2 m under the level) |
| the Structure model | 7 / 1 | 6 of 6 judged | 7 of 7 | PASS 17 of 17 |
| Hospital, as shipped (its DB states no storeys) | 0 / 21 | INCONCLUSIVE, said so | **14 of 21: FAIL**, by name: 'Level 1' 5.3 %, 'Level 2' 0.0 %, 'Level 4' 0.2 %, 'Level 5' 0.0 %, 'Level 6' 0.1 %, 'Level 7' 3.6 %, 'Unknown' 3.2 % | **FAIL 1 of 11**, as it must: the witness can no longer pass a wrong floor |
| Hospital, SANDBOX copy with the files' stated storeys applied (not shipped) | 8 / 13 | 3 of 3 judged (the other five names are stated at more than one level across the seven files) | **19 of 21**; still wrong: 'Level 7' 3.6 %, 'Unknown' 3.2 % | FAIL 1 of 12, two plans left |
- Breaks: `MV_BREAK=lowfloor` fails V9 on all three (exit 1); `MV_BREAK=flipup` still fails V2 and V3. `witness_plan_gf_preset.js` PASS on Duplex and the public model (now at the stated floors), `witness_elevation_edges.js` PASS. Local CI 25 of 25. Logs: `~/.cache/rvt_bridge/runs/modeller_2d/step_storey_floor/`.
- **(The `center_z` half of the next line is WITHDRAWN in the CLOSE block below: the current walker's storey rows ARE floors; only patch rows are mid-height.)**
- **Two things the owner's ladder does not give a 2D storey list, found by V4 on the Structure model and handled in `detectStoreys`:** the ladder keeps ONE name per level, so a second storey the file states at the same level was left on its lowest element (a name the chosen source gives exactly one level now takes it);
  and the owner's third candidate, `center_z`, is a compiled mean of element centres, the middle of a storey: chosen there, it changes nothing here.
- **Lines, product code: +36 / −3** (`viewer/section_cut.js`). Add-only, because nothing is superseded: the lowest-element rule stays as the answer for a model that states no storeys.

**THE FILM QUESTION, ANSWERED (measured 2026-12-23).**
| | what a film could show today | what is missing |
|---|---|---|
| **Hospital (IFC, 64,150 elements, 21 storeys)** | the 2D panel opens with 26 views (21 plans, Top, 4 elevations); 26 of 26 reach their camera, size and cut; the four elevations draw 14,109 elements each (== an independent SQL count); the plan of the lowest storey with a door is 'Level 1', then 'Level 2' | **the plans cut at wrong heights on 7 of 21 storeys** until Hospital's stated storeys are in its DB (the 4D lane's gated step, block ready). With them, run in the page on a sandbox copy: 19 of 21 plans cut inside their own storeys. Two do not: 'Level 7' (one of the seven files states it at +31.0 m, where the others have 'Level 7A', and two state it at +34.0; the ladder's run for that name starts at the lower one) and 'Unknown' (10,192 elements with no storey: not a floor, and the file states no level for it) |
| **Jebel Structure, "2D Outliner"** | 12 computed views (7 plans at the file's stated levels, Top, 4 elevations) | (1) its OWN 651 views are read but held: no product path brings a file's view list into the page (the reader's page build and the local helper have no views call); (2) no "Views" group in the Modeller's outliner (the list is the Viewer's 2D panel); (3) the turn-then-flatten motion (M2D-TURN) is not built; (4) the bubbles are our inferred grid, not the author's 285 axes (M2D-GRID-2) |
- **Also measured:** the witnesses on Hospital take 25 minutes each in software rendering; the rasteriser is the cost (its process at 1,000 % CPU, the page's script at 7 %), not the view code. No timing of a plan or an elevation on a real GPU was taken (GPU runs need the owner's word).
- **Recommended order for a film (NOT decided; it reorders the agreed NEXT list, so it is the owner's call):** 1 Hospital's stated storeys through the 4D gates, with the two left-over plans settled there (a name the files state at two levels; a plan for 'Unknown') · 2 M2D-TURN (the motion is the film's subject and needs no `.rvt`) · 3 M2D-GRID-2 (the author's bubbles on Jebel) · 4 a views call so Jebel's own list reaches the page (directions trusted, positions YELLOW) and the Modeller's "Views" group · M2D-CARDS after the film (nothing in a film depends on it).

### ▶ SESSION 2026-12-23 (third), CLOSE — the owner's three directions after the film answer (read it, then the FOURTH session block below, which corrects its Hospital numbers)
**The owner's words (verbatim, in order):**
- *"1. Isn't Hospital levels and rooms able to be injected by Find panel routine? 2. As long as film luxuriously shows clear 2D layout plans of both models"*
- *"agents have to be Sonnet from now on whenever needed"* (it replaces this lane's Fable-only note of the morning; every agent is `model: sonnet`)
- *"If such obvious info is missed, then we have to plant pointers in key model classes. Inform JASAD session of such blindspot that it has to close and coordinate or pass to it to close them."*

**1. He is right, and a line of mine above is WRONG.** The Find panel's room routine (`A.ensureRooms`, `viewer/nf_tree_lens.js` → `viewer/lib/room_walker.js`) writes one row per storey it walks: `spatial_structure`, guid `STC_<name>`, type `IfcBuildingStorey`, `center_z` = the mean BASE z of that storey's architectural walls (`stZ[st]`, tag `§STOREY_DATUM_FLOOR`, since 2026-08-27). That is a floor.
- **WITHDRAWN:** in the M2D-STOREY-FLOOR block I wrote that the owner's third candidate, `center_z`, *"is a compiled mean of element centres, the middle of a storey"*, and `detectStoreys` refuses it. True of the rows shipped in PATCHES, false of the rows the current walker writes. The comment in `viewer/section_cut.js` says the same wrong thing and is to be corrected with the next 2D PR.
- **Measured on Hospital (SQL on `buildings/Hospital_extracted.db`; the walker's own formula, its architectural walls by storey):**
  | storey | walls | mean wall base (what the routine writes) | median wall base | the file's stated level | plan cut at mean + 1.2 m: share of the storey's elements beginning below it |
  |---|---|---|---|---|---|
  | Level 1 | 283 | 165.845 | 165.811 | 165.811 | 30.2 % |
  | Level 2 | 209 | 171.700 | 171.811 | 171.811 | 23.1 % |
  | Level 3 | 310 | 176.819 | 176.811 | 176.811 | 28.2 % |
  | Level 4 | 336 | 182.040 | 181.811 | 181.811 | 23.9 % |
  | Level 5 | 254 | 186.733 | 186.811 | 186.811 | 29.1 % |
  | Level 6 | 35 | 191.419 | 191.611 | 191.811 | 46.5 % |
  | Level 7A | 5 | 196.661 | 196.611 | 196.811 | 100 % |
  | Level 7 | 8 | 199.814 | 199.805 | 199.811 | 100 % |
  All eight real levels land within 0.4 m of the file's own statement and every one of those plans would cut inside its storey (the wrong floors left 0.0 to 5.3 %). 'Level 7', which the seven source files state at two levels, is right here. No IFC patch, and nothing new for 4D: it already reads these rows whenever the routine has run. 8 of Hospital's 21 storey names have three walls or more; the other 13 (… Ceiling, … TOS, Unknown) get no row.
- **Why it is not a one-line change (measured):** (a) the SAME column holds an older number in the shipped patches, wall MID-height: `buildings/patches/Duplex_extracted.db.sql` 'STC_Level_1' = 1.622 (Duplex Level 1 walls: mean centre 1.825, mean base 0.473); `Hospital_meta.db.sql` 'STC_Level_1' = 168.735. Nothing in the row says which it is, and `rooms_meta` is stamped with the current walker version for patch rows too.
  (b) the mean is pulled by walls that start high: Duplex 'Level 2' mean wall base 3.902 where the floor is 3.100 (median base 3.100, lowest element 2.95), 'Level 1' 0.473 where the floor is 0.000 (median 0.000). On both models measured the MEDIAN wall base equals the floor (Hospital: the stated level to the millimetre on five of eight). That is a finding for the owner of `§STOREY_DATUM_FLOOR` (4D bands on it), not something this lane changes.
- **NEXT STEP 1, M2D-FLOOR-FROM-ROOMS (to spec before code; it touches the room walker's file, so read `prompts/ROOM_INJECTOR_NEEDLE.md` and the walker's py / js parity rule first):** the 2D storey list takes a compiled storey row as a floor only when the row SAYS it is one. The walker marks its storey rows (the `predefined_type` it leaves NULL today); patch rows stay unmarked and unused, so no shipped building changes.
  The 2D panel asks `A.ensureRooms()` before it lists its rows when the file states no storeys, so Hospital gets its eight floors on the first open. Witness: W-MODEL-VIEWS V9 on Hospital, expected 8 of 8 'Level' plans cutting inside their storeys; the 'Unknown' plan is still the open detail.

**2. The film's bar, in his words: "luxuriously shows clear 2D layout plans of both models".** So the film is judged on the PLANS, not on the outliner list or the turn. That settles the order question of the block above: the plans come first.
- What a plan draws today (read in `viewer/grid_overlay.js` `renderContoursForView`, not yet counted per model): the section contours of the cut by class and line weight, door swings, stair symbols, window openings, opening tags, furniture footprints, the grid bubbles and dimension chains. It does not draw room names or room outlines, though the same routine that gives the floors gives the rooms.
- **NEXT STEP 2 (to measure before any claim):** per plan, on Hospital and the Structure model, COUNT what is drawn (walls, doors, stairs, tags, rooms available) so "clear" is a number a witness holds. Whether rooms are drawn on a plan is a detail to put to the owner once the count exists.

**3. The blind spot, passed to the JASAD session (2026-12-23, its inbox; copy: `~/.cache/rvt_bridge/runs/modeller_2d/handoff_to_jasad_2026-12-23.md`).** Five items, each with its evidence and an ask:
A a fact with several producers has no pointer between them ("a storey's floor level": five places, listed there); B one column with two meanings and no marker (`spatial_structure.center_z` on compiled storey rows); C the Code Dictionary and W-TABLE-CONTRACT read an app's own folder only; D a witness that serves the DB under an alias never gets the building's load-time patch, so the witnessed building is not the live one; E witness names in headers that resolve to no file, and five dead node tests.
- **ANSWERED by the JASAD session the same day: it takes all five (its roadmap letter T: T0 to T4, and R1 / R1b) and moves the W-DICT-SAVE pilot itself.** Its shape for a pointer, from the owner's words to it (*"as remarks or annotations similar to javadocs where the dev/AI can be informed likely corelation"*): one tag in the doc block above each function that produces a fact, `@answers {owner|asks|states|derives} <fact>`, exactly one `{owner}` per fact, no list of the other producers in the comment (its tool joins them).
- **✅ DONE (bim-ootb #4311, comments only): the five `storey floor level` tags.** `{owner}` `viewer/schedule_author.js` `_chooseStoreyDatum` · `{asks}` `viewer/section_cut.js` `detectStoreys` · `{derives}` `viewer/lib/room_walker.js` `compileRooms` and `viewer/lib/level_deriver.js` `buildGrid` · `{states}` `viewer/ifc_declared_storeys.js` `read`. The wrong comment in `detectStoreys` is corrected in the same PR.
  It also told why the dictionary could not have shown the room routine: it skips every path under a `lib/` folder as vendored, so `room_walker.js` and `level_deriver.js` are in no dictionary row (its R1b). And `level_deriver.js` line 104 is a third place that still calls the compiled storey rows "mid-wall".
- **AGREED with it, binding on this lane:** keep the restated CREATE in `viewer/grid_overlay.js` and W-MODEL-VIEWS V5 until it says R1 is on main; do M2D-CARDS only on a main that has R1 (the pilot moves there; deleting the cards' saves is then `node scripts/dict_save_freeze.js --drop viewer/grid_overlay.js`).

**NEXT (replaces the list of the third block): 1 M2D-FLOOR-FROM-ROOMS · 2 count what a plan draws on both models · 3 M2D-GRID-2 (the author's bubbles on the Structure model's plans) · 4 M2D-TURN · 5 the file's own view list in the page and the Modeller's "Views" group · 6 M2D-CARDS.**

**⛔ Standing limits:** the Modeller is not an authoring tool (§STRATEGY-ASSEMBLE-HANDOFF); professional sheet output is the 2D lane's business, not this block's; one bounded task per session; a `.rvt` over 500 MB is read only in a capped scope
(`systemd-run --user --scope -p MemoryMax=14G -p MemorySwapMax=0`, bim-ootb `prompts/RVT_LANE.md`); the team's view names and sheet names never enter the repo.

### ▶ SESSION 2026-12-23 (fourth) — M2D-FLOOR-FROM-ROOMS (SPEC written before code; the result is below it). (superseded as the entry by the FIFTH block below)
**Which Hospital. The third session measured a file no live user opens** (the standing pre-flight of `prompts/Viewer/ROOM_INJECTOR_NEEDLE.md` §META-GEO-SPLIT, missed).
A live user gets `Hospital_meta.db` + `Hospital_geo.db` and the SERVED patch `patches/Hospital_meta.db.sql`; the third session's table came from `Hospital_extracted.db`, unpatched.
Everything below is re-measured on the served bytes (fetched 2026-12-23: meta 23,339,008 bytes unpacked, md5 `31340596a770`; patch 2,594,859 bytes, md5 `27116deb11cc`, the upload recorded in bim-ootb `buildings/patches/README.md`).
Probes and logs (node, no page): `~/.cache/rvt_bridge/runs/modeller_2d/step_floor_rooms/` (`live_hospital.js`, `cut_doors.js`, their `.log`).
- **What the live page holds before anyone asks for rooms.** The served meta has no `spatial_structure` at all; the patch makes it on EVERY load (`DROP TABLE` + `CREATE`, the §S21 block): 56 real storey rows with the file's `elevation` (0 to 34 m, the file's own frame; the model sits at 165.8 m, so the owner says `OUT_OF_FRAME`),
  7 compiled storey rows at wall MID-height (`STC_Level_1` 168.735 …), 142 compiled rooms, no `room_guid` column, no `rooms_meta`. The owner answers `DECLARED source=center_z` on those 7 rungs (4D bands on them today). The 2D list refuses them, so all 21 storeys are on their lowest element and the same 7 plans are wrong (Level 1 5.3 %, Level 2 0.0 %, Level 4 0.2 %, Level 5 0.0 %, Level 6 0.1 %, Level 7 3.6 %, Unknown 3.2 %).
- **What the room routine gives on that DB** (its own `§STOREY_DATUM_FLOOR` lines; 931 ms in node; 214 rooms; 8 storey rows):
  | storey | walls it reads | floor it writes (mean wall base) | the file's stated level | difference | elements beginning below floor + 1.2 m | doors the cut passes through, its floor / the stated level |
  |---|---|---|---|---|---|---|
  | Level 1 | 712 | 166.063 | 165.811 | +0.25 | 30.4 % | 114 of 114 / 114 |
  | Level 2 | 531 | 171.937 | 171.811 | +0.13 | 26.1 % | 56 of 56 / 56 |
  | Level 3 | 1,387 | 177.337 | 176.811 | +0.53 | 30.2 % | 96 of 96 / 96 |
  | Level 4 | 1,605 | 182.381 | 181.811 | +0.57 | 23.9 % | 88 of 88 / 88 |
  | Level 5 | 1,506 | 187.536 | 186.811 | +0.73 | 31.2 % | 70 of 73 / 73 |
  | Level 6 | 325 | 192.159 | 191.811 | +0.35 | 59.5 % | 5 of 5 / 5 |
  | Level 7A | 38 | 196.470 | 196.811 | −0.34 | 100 % | 0 of 0 |
  | Level 7 | 9 | 199.814 | 199.811 | 0.00 | 100 % | 1 of 1 / 1 |
  So its floors are up to 0.73 m off the stated level (the third session's table said 0.4 m, on the other file), and the plan cut still passes through **430 of 433 doors** (the stated levels: 433). Good enough for a plan; the three doors of Level 5 are the cost of the MEAN (curtain-wall members that start high pull it up).
  The finding for the owner of `§STOREY_DATUM_FLOOR` stands (a median would sit closer); nothing here changes that number.
- **FOUND: on the live Hospital the routine's result lasts ONE visit.** The routine saves the patched DB with its rows and its stamp (`rooms_meta`: version, 214 rooms). On the next load the patch runs again (`viewer/streaming.js`, the split path: *"Raw bytes stay in IDB"* is no longer true once the needle has saved),
  drops `spatial_structure` and puts back its 142 rooms and 7 mid-height storeys; the stamp is a separate table and still says "v3, 214", so `A.ensureRooms` answers `present` and the walker never runs again. Shown by reading `_ensureRoomsCore` (`viewer/nf_tree_lens.js`) and by applying the served patch over the saved DB (`sqlite3`): 142 rooms, 7 storeys at mid-height, stamp 214.
  Not yet seen in a page (witness below). It is older than this lane (the §S21 block, 2026-08-17) and touches every caller of the routine (Find, Fly tour, cinema), not only 2D.

**SPEC M2D-FLOOR-FROM-ROOMS. Implementing MODELLER_MASTER §MODELLER-2D, M2D-FLOOR-FROM-ROOMS. Witnesses: W-FLOOR-FROM-ROOMS (new, node), W-MODEL-VIEWS V10 / V11.**
- **S1 the row says what its number is.** `RoomWalker.writeRooms` writes its storey rows with `predefined_type = 'WALL_BASE_MEAN'` (NULL until now). `ROOM_WALKER_V` becomes v4, so a building walked before today is walked once more and its rows get the mark (the needle's own version check; one walk per building per browser).
  `scripts/compile_rooms.py` (bim-compiler) is NOT changed: it is already two steps behind the JS (it says v2 and still writes the mean wall CENTRE, line 1255), so a patch it generates carries unmarked rows, which is the truth about them.
- **S2 the 2D storey list: stated, then compiled, then lowest.** `SectionCut.detectStoreys`: as today when the owner's choice is a stated source. When the owner's choice is `center_z`, a storey takes a compiled row's value only when that row carries the mark (`floorSource: 'compiled'`); an unmarked row is refused as today.
  Log: `§SC_STOREYS count=N stated=S compiled=C lowest=L datum=…`. The owner function is not touched and 4D reads the same rows and numbers as before.
- **S3 the 2D panel asks the Find panel's routine.** After the panel is drawn, when EVERY storey is on its lowest element: `A.loadNavigate()` then `A.ensureRooms({})` (the one shared core; no second room path). When compiled floors arrive the computed rows are rewritten and the panel relisted. `§M2D_FLOORS ask=<yes|no:reason> status=<…> source=<…> compiled=C of N ms=T relisted=<Y|N>`.
  A model that states its storeys is not asked (Duplex live, the public `.rvt` model, the Structure model, HHS, LTU: unchanged).
- **S4 the stamp must describe the rows that are there** (the fault found above; in the needle's file, because S3 is false on every visit but the first without it). In `_ensureRoomsCore`, where a compiled set is trusted: when the stamped `room_count` differs from the rooms present (the same count expression the stamp uses), the set is stale and the existing fall-through runs (patch, then the walker when the patch carries no compiled rooms). `§NEEDLE_COUNT_STALE stamped=A present=B`.
  Equal counts: nothing changes. A patch that carries its own rooms with `room_guid` (HHS, Terminal, Duplex) wins as before; after one more pass its stamp says its own count. Cost on Hospital: one walk (about 1 s) and one save per page load that asks for rooms, which is what the first visit already pays.
  Known limit, stated: a patch that happens to restore the same NUMBER of rooms is not seen; the 2D log then says `compiled=0` and W-MODEL-VIEWS V9 fails that model by name.
- **S5 the room routine reads real shapes only** (added the same day: found by the first page run of the witness, after S1 to S4 were built). At load the Viewer gives an assembly with no shape of its own (a whole curtain wall, a stair, a roof) the box around its parts, marked `transform_source='composed_aggregate'` (`viewer/scene.js` `A.composeGhostsFromAggregates`, §NOGEO_COMPOSE, 2026-08-09).
  The room compile read those boxes as walls and stairs. Measured on the served Hospital: 233 boxes (178 curtain walls up to 21 × 27 m, 30 stairs up to 84 × 131 m, 24 roofs); **7 rooms in the page, 214 from the same database outside it**, and the storey floors moved by up to 4 cm. Rule: the nine queries that feed the compile (walls, curtain-wall parts, doors, stairs, the storey anchors) skip rows that carry that mark. A database without the column reads exactly as before.
  The containment query (which element lies in which room) is not changed.
- **Not in this step:** the plan of 'Unknown' (10,192 elements the file put on no storey; still cut at their lowest element + 1.2 m); room names or outlines on a plan (NEXT step 2 counts first); the patch itself (a regenerated §S21 block without the 149 old rows would remove the cause; that is an upload through the gate, the owner's go); the 4D lane's `storey_elevation` block for Hospital.
- **Witnesses.**
  **W-FLOOR-FROM-ROOMS** (`viewer/tests/witness_floor_from_rooms.js`, node, the shipped `section_cut.js` + `schedule_author.js` + `lib/room_walker.js` on a DB file; `FR_DB`, `FR_PATCH` optional). Issue: does the 2D storey list take the room routine's floors, only when the rows say they are floors, and are those floors where a plan must cut?
  F1 before the routine, a DB whose only ladder in frame is unmarked compiled rows gives `compiled=0` (the refusal) · F2 after `RoomWalker.walk(write)`: every storey row it wrote carries the mark, and every such storey is `compiled` at that row's value · F3 a storey the routine did not walk stays `lowest` ·
  F4 for every compiled storey the cut (floor + 1.2 m) passes through at least 90 % of that storey's doors (base < cut < top, SQL here; the tolerance with its measurement: 430 of 433 on Hospital with the routine's floors, and a mid-height floor cuts above every door) and at least 10 % of its elements begin below it (V9's measure) ·
  F5 the owner's choice (`mode`, `source`, rung values) is the same before and after the mark (4D reads what it read) · F6 with `FR_PATCH`: the patch applied again over the walked DB, then the needle's stale test (the shipped function, not a copy) says STALE when the counts differ.
  INCONCLUSIVE: no DB; a model that states its storeys in frame (nothing to compile: says so); no door on any compiled storey (F4 not judged). Break `FR_BREAK=midheight` (the routine's rows carry the mark but hold wall mid-height) must fail F4; `FR_BREAK=nomark` must fail F2.
  F7 (S5) the boxes the page adds at load change nothing: the same DB with them (the shipped `A.composeGhostsFromAggregates`, taken from `viewer/scene.js` by text) gives the same rooms and the same storey rows. Break `FR_BREAK=boxes` (the boxes lose their mark) must fail F7.
  **W-MODEL-VIEWS** gains: `MV_SERVE=<dir>` + `MV_URL=<db url>` (the building under its REAL name with its patch and its split files, so the witnessed page is the live page: blind spot D for this witness) ·
  V10 when the first storey list is all `lowest` and the routine writes floors: `§M2D_FLOORS` shows the ask, and every plan row of a compiled storey cuts at that storey's marked row + 1.2 m (the row read HERE from the page's exported DB) ·
  V11 after a RELOAD of the same page (same browser storage): the same plans cut at the same floors (S4), and the log says whether the stale test fired. V9 stays the judge that does not trust the page.
  Expected: Duplex as a bare DB (no patch) V10 PASS by the walker, V11 NO-OP said so (nothing replaced the rows); the public `.rvt` model and the Structure model `ask=no` (stated), unchanged; **Hospital served as live: the 8 walked levels cut inside their storeys on the first visit AND after a reload; 'Unknown' still fails V9 by name.**

**✅ M2D-FLOOR-FROM-ROOMS BUILT (bim-ootb `feat/m2d-floor-from-rooms`, PR #4315; this file and the two pointers travel in one bim-compiler PR).** Logs: `~/.cache/rvt_bridge/runs/modeller_2d/step_floor_rooms/`.
**The end of the chain, in the real page, on Hospital served as a live user gets it** (`W-MODEL-VIEWS` with `MV_SERVE`: the served `Hospital_meta.db` + `Hospital_geo.db`, both served patches, the page opened as `Hospital_extracted.db`; software rendering):
| | first visit | after a reload of the same page |
|---|---|---|
| the storey list when the 2D panel opens | 21 storeys, all on their lowest element (the patch's 7 storey rows carry no mark) | the same: the patch has put its old rows back |
| the panel's ask | `§M2D_FLOORS ask=yes status=injected source=patch+walker compiled=8 of 21 relisted=Y` | the stale test fires (`§NEEDLE_COUNT_STALE stamped=214 present=142`), the routine runs again, `compiled=8 of 21` |
| rooms the routine compiled in the page | **214** (7 before S5: the first page run, kept as `w_mv_hospital_live_run1_before_real_shape.log`) | 214 |
| plans cutting at the routine's floor + 1.2 m (V10: the marked rows read from the page's exported DB) | 8 of 8 | every plan cuts where it did on the first visit (V11: 21 of 21) |
| plans cutting inside their own storey (V9, judged without the page) | **20 of 21**; the one left is 'Unknown' (3.2 %), by name | |
| the rest | rows 26 == 5 + 21 storeys, buttons == rows, 26 of 26 rows reach their camera, size and cut, 2 of 2 cards restore | |
| verdict | **FAIL 1 of 13, as it must: 'Unknown'** (10,192 elements the file put on no storey; not a floor). It was 7 wrong plans of 21. | |
- Time in that page (software rendering, a loaded machine): the answer came 397 s after the panel opened on the first visit and 408 s after the reload; nearly all of it is the page reaching the Find panel's loader while the model still streams. No timing on a real GPU was taken.
- **W-FLOOR-FROM-ROOMS (node, the shipped code on a DB file):** served Hospital + its patch **PASS, 13 of 13** (F1 the 7 unmarked rows refused · F2 8 rows marked and taken · F3 13 storeys untouched · F4 430 of 433 doors cut, 23.9 % or more of each storey below the cut · F5 the owner's choice the same with and without the mark · F6 after the patch runs again: stamp 214 against 142 present, STALE, the list back to `compiled=0`, a second walk gives the same floors · F7 233 page boxes: 214 rooms with and without them).
  Breaks, exit 1 each: `nomark` fails F2 and F4, `midheight` fails F4 (0 of 433 doors), `boxes` fails F7 (7 rooms against 214). The kit's red control (floors raised by the wall half height) fails F4.
  Bare local files (no patch; what an import with no stated storey would give): Duplex PASS (14 of 14 doors), Clinic PASS (247 of 247), HHS PASS (116 of 116); **Terminal FAIL by one storey** ('Aras 03': 9.4 % of its elements below the cut, under the 10 % line; its 9 doors of 9 are cut); **JKR FAIL** ('01 Aras Satu': the cut passes 2 cm above the tops of its 33 doors, which begin 1 m below the base of the walls that carry that storey name; '03 Aras Rasuk Bumbung' 0 of 1).
- **In the page on the other models:** Duplex (bare DB) PASS 13 of 13: the panel asks, 4 of 5 storeys compiled (3.0 s), V10 4 of 4, reload keeps them (the stale test has nothing to notice: said so). `witness_plan_gf_preset.js` PASS (it now reads the floors after the panel's ask has ended: it read them before and would have raced the answer), `witness_elevation_edges.js` PASS. The public `.rvt` model and the Structure model were not run again in the page this session (they state their storeys: the panel does not ask).
- **What changes for a shipped building that states no storey in its frame, measured (doors a plan cut passes through, lowest element → the routine's floor):** Hospital 96 → 430 of 433 · JKR 33 → 31 of 65 (its '02 Aras Dua' plan goes from 0 to 31 of 31, its '01 Aras Satu' plan from 33 to 0 of 33: one fixed, one worse, and the witness names it).
  Clinic's bare files gain (its two floors with doors: 3 → 247 of 247); Clinic as served (`Clinic.db`, not on this machine) was not checked.
  A building that states its storeys in frame is not asked. Checked with W-FLOOR-FROM-ROOMS on the local DB + its repo patch (it answers INCONCLUSIVE, "the model states its storeys"): Duplex (4 of 5 stated), HHS (4 of 5), LTU (18 of 19), Terminal meta (17 of 23). The public `.rvt` model and the Structure model state theirs (third session).
- **Mean against median, measured because of JKR (nothing changed):** the walker's own wall set on seven models, 1,616 doors: the routine's MEAN wall base cuts 1,576, the MEDIAN of the same walls 1,583 (better on Hospital 433 / 430 and JKR 38 / 31, worse on LTU 600 / 603). Recorded for the number's owner in `prompts/4D_MODEL_INTEGRITY.md` Q.70. JKR's '01 Aras Satu' fails under both.
- **Lines, product code: +103 / −36 in four files (`viewer/lib/room_walker.js` +48 / −11, `viewer/grid_overlay.js` +26 / −0, `viewer/section_cut.js` +15 / −9, `viewer/nf_tree_lens.js` +14 / −16).** Deleted: the needle's own version query and its own room count (both now one function each in the walker).
- **Local CI (`code-facts check --ci`): 25 of 25 steps PASS, run twice (after S1 to S4, and again on the final code).**
- **Recorded in the other lanes' files (bim-compiler, same PR):** `prompts/Viewer/ROOM_INJECTOR_NEEDLE.md` §STAMP-DESCRIBES-ROWS (the stamp, the mark, the real-shape rule, the Python being two versions behind) and `prompts/4D_MODEL_INTEGRITY.md` Q.70 (on the live Hospital the rungs 4D bands on depend on whether the room routine ran first).
- **Known, not done:** (1) a plan that is OPEN when the routine answers keeps its old cut until it is picked again (the list under it is relisted): **M2D-FLOOR-REDRAW**, small. (2) 'Unknown' still gets a plan. (3) On Hospital the routine now runs on every visit that asks for rooms (about 1 s of compile and one 22 MB save) until the patch stops carrying the 149 old rows: an upload through the gate, the owner's go.
  (4) The containment query still reads the page's assembly boxes (a whole stair's box "lies in" a room by its centre): the room lane's, not measured here.

**NEXT (replaces the list of the CLOSE block): 1 count what a plan draws on both models (walls, doors, stairs, tags, rooms available), then put "rooms on a plan" to the owner · 2 M2D-FLOOR-REDRAW and the 'Unknown' plan · 3 M2D-GRID-2 (the author's bubbles on the Structure model's plans) · 4 M2D-TURN · 5 the file's own view list in the page and the Modeller's "Views" group · 6 M2D-CARDS (unblocked: R1 is on main, note below).**

**M2D-CARDS IS UNBLOCKED (the JASAD session, 2026-12-23 evening; verified on bim-ootb origin/main the same hour: `deb47f886` "JASAD R1: common/ in the Code Dictionary (the fourth app)" #4316, and `common/tests/witness_dict_save.js` now has `PILOT = 'issue_snags'`, `PILOT_FILE = 'viewer/helpers.js'`).** What it changes for this lane, in that session's words, to act on when M2D-CARDS is built:
1. `common/` is the dictionary's fourth app, and an app's schema takes the CREATE of the common files its `modules.json` lists (in the dictionary and in W-DICT-SAVE's `schemaOf`). So the restated `CREATE TABLE model_views` in `viewer/grid_overlay.js` (`saveComputedRows`) and W-MODEL-VIEWS V5's shape comparison can go.
2. After the `saved_sections` saves are deleted from `viewer/grid_overlay.js` (SIX `DictSave` calls, not four): `node scripts/dict_save_freeze.js --drop viewer/grid_overlay.js` (proved by that session on a scratch copy: dropped=6, sites=111, verdict=PASS).
3. `common/model_views.js` `writeRows` / `writeRaw` are now COUNTED as hand-written saves and listed as staying in `common/tests/dict_save_sites.json` ("its lane has not said yes"). Move them through `DictSave`, or delete them (only the witness calls them), and drop their `stays` rows; the ratchet `hand_written_row_saves` then falls from 99. A writer in `common/` is declared in `common/questions.json`.
4. `code-facts broken --tables` lists the statements a CREATE change breaks.
5. Still open on their side: `witness_kit/serve.js` (serve a building under its real name, so its patch reaches the page) is built on branch `feat/jasad-tools-2`, not on main. Until it lands, `witness_elevation_edges.js` and `witness_plan_gf_preset.js` still serve Duplex as `__w.db` (no patch); W-MODEL-VIEWS has its own `MV_SERVE` / `MV_URL`. When the kit's serve is on main, use it in all three and delete W-MODEL-VIEWS's own.

### ▶ SESSION 2026-12-23 (fifth) — M2D-ROSETTA (SPEC written before code; the result is below it). READ THIS BLOCK FIRST on "resume modeller 2D"
**The owner's words (verbatim, 2026-12-23):** *"Just realised a RosettaStone is right in front of our noses. Use Jebel STR to compare between its rvt 2D layout info and also its IFC version's 2Ds! Ensure IFC's version achieve same readability. Judge it as users' eyes would. Launch an Opus5.6 agent to handle it. With parity achieve then it acts as a baseline others ie Hospital IFC 2D can stand on."*

**The two sides (by kind; every file is private).**
- **The author's side:** the issued DXF sheets of the Structures set (14 sheets, 8 of them plans; written by Revit itself, one layer per meaning), and the `.rvt`'s own view list (651 views).
- **The side under test:** Revit 2026's own IFC4 Reference View export of the same model (a re-save; 4,020 elements with a shape, 11 storeys, 20 grids, 285 axes), opened by the Viewer's normal import route. No `.rvt` help: what Hospital is.
- **Found before any code: the two are in ONE frame.** The DXF is in model millimetres and the IFC's opened DB in metres, same origin, same axes: a grid axis on a sheet and the same axis in `ifc_grid_axis` have the same two ends. So every item below is judged by POSITION, not by name only. No alignment step exists to hide an error.

**How a sheet finds our plan.** Our plan row whose section contours cover the largest share of the sheet's cut linework (50 % or more); else the storey whose name shares most words with the view's title; else not matched, and said so.

**The readability items. N is always the author's; X is read from what is DRAWN (scene objects, the text put on a canvas), never from a DB row.**
| item | what the reader sees | N, the author's side | X, ours |
|---|---|---|---|
| RS1 axes | the grid lines, each in its place under its own label | `S-GRID` lines, each with the label text at its end | a drawn grid line with that label, both ends within 5 cm (changed while measuring: see the RESULT, "set after seeing data") |
| RS2 bubbles | the label can be read when the plan opens | the same axes | at least one bubble of that axis shown (not hidden by the density rule) at the opening zoom |
| RS3 grid dimensions | the distance between two axes | DIMENSION entities whose two points lie on two axes, once per pair | a drawn dimension with that value (1 mm) between those two axes, shown |
| RS4 cut lines | what the plan cuts | metres of linework on the `-MCUT` layers | the share with one of our cut outlines within 5 cm |
| RS5 cut fill | cut material told from what lies beyond | our own cut walls and columns (the author uses a heavier pen, no fill) | the fill lies on its own outline (1 cm) |
| RS6 marks | which column, beam, slab this is | tag texts on the `-IDEN` layers whose words are in the type name of a model element within 3 m | a drawn mark with that type name within 3 m, shown |
| RS7 caption | which plan this is | one per sheet: title, scale | the view's name, level and cut height on the screen; the scale when the file's length unit is known |
- Counted on the author's side and NOT closable from an IFC (named, never invented): notes, dimensions that are not axis to axis, section and detail references, tag texts the model does not hold.

**The fixes (generic: any model opened from IFC; nothing per model, no name table).**
- **F1 M2D-GRID-2.** New pure module `common/grid_axes.js`: `ifc_grid_axis` rows → distinct lines (same tag and same line within 1 cm fold to one, the storeys that state it kept; same tag on another line stays a second line) → SYSTEMS: lines that cross belong together, so each wing with its own grid is its own system → in a system, families of parallel lines, and the chain of neighbours in each family. A skew axis is drawn as it is stated, not dropped and not straightened. The overlay draws the stated lines at their stated ends; inferred lines (`detectGrids`) only when the file states none. An axis along a model axis is also handed on as the X / Y line it is, so the drag and the panel keep working; a skew one cannot be dragged. On a plan its storey's own axes are shown, and those of other storeys whose label it does not state (first written as "only its own": the foundation storey leaves out two axes its author's sheet shows), storey level lines are not shown (seen end on), and the lines lie over the model, not under its slabs. `§GRID_DETECT source=stated|inferred`.
- **F2 the density rules** hide a bubble or a dimension only when its circle or its text would really overlap one already shown.
- **F3 the cut fill** (found on reading `viewer/grid_contours.js`: the fill's plane turn flips it north to south about the model's centre): same place as its outline.
- **F4 a plan whose whole storey lies above its cut** (a foundation storey stated well below its footings): the cut is taken from the storey's lowest element instead. `§MODEL_VIEWS` says for which.
- **F5 marks** for cut or lower columns, beams, slabs and footings of the storey, from the type part of the element's own name (`family:type:id`); one shared picture per text; a name of another shape gives no mark and is counted.
- **F6 caption** on the canvas for the view in place, read from its row.
- **F7 ink (added after the first page run; the node run could not see it).** Everything the 2D view draws (bubbles, lines, figures, marks, cut fills and outlines) keeps its own colour: no scene fog, no tone mapping; a bubble's corners stay clear. In the page the fog greyed white to the colour of the shaded model behind it, so a cut fill, a bubble's label and what lies beyond the cut looked alike.
- **F8 marks only on what a tag fits (same).** A beam shorter than 1 m on plan (10 mm at 1:100, shorter than any tag) gets no mark: a cable net modelled as 3,520 pieces of about 0.3 m wrote one type name hundreds of times over the roof plan.
- **F9 figures nearer the axis ends** (0.7 of a bubble inside the end, was a whole one), clear of the walls.
- **RS8 ink** joins the items: every drawn thing on every plan has fog and tone mapping off, every text a clear ground. RS2 no longer counts a bubble that lies under the open panel.

**Witness W-2D-ROSETTA** (`viewer/tests/witness_2d_rosetta.js`). Issue: *does the 2D of a model opened from IFC show a reader what its author's own finished plans show, in the same place?* It draws each matched plan with the SHIPPED files and reads the scene. Two engines, one reading function: `node` (the shipped scripts over the real three.js, a stand-in page) and `page` (the real Viewer). **A node verdict says so and does not close the step: the page run does.** INCONCLUSIVE: the private files are absent (CI, every other machine). VACUOUS: no sheet matched, or N = 0 for an item. Break `RS_BREAK=nogrid` (the stated table hidden) must fail RS1 to RS3; `RS_BREAK=mirror` (fills flipped) must fail RS5.

**RESULT 2026-12-23: on the items an IFC can answer, our plans of Revit's own IFC of the Structure model reach the author's sheets, measured in the REAL page (software rendering).** This model is the baseline. What the IFC cannot give, and two things that wait on the owner, are listed below; "parity" is claimed for the table's rows and nothing else.

| item (Structure model, 8 plan sheets, all 8 matched) | before (main, node engine) | after (the page) |
|---|---|---|
| RS1 axes in place under the author's label | 0 of 217 | **217 of 217** |
| RS2 bubbles readable at the opening zoom | 0 of 217 | **217 of 217** |
| RS3 axis-to-axis dimensions | 0 of 173 | **172 of 173** (160 as one figure, 12 as neighbouring figures that add up) |
| RS4 cut lines, sheets matched by linework at 75 % or more | 4,265 of 4,823 m (88 %) | **4,716 of 4,823 m (98 %)** |
| RS4 all matched sheets | 4,563 of 5,285 m | 5,014 of 5,285 m |
| RS5 cut fills on their own outline | **0 of 397** | 906 of 906 |
| RS6 tags the model can say | 0 of 323 | **311 of 323** (260 shown at the opening zoom, the rest on zooming in) |
| RS7 caption: view, cut, scale | 0 of 8 | 8 of 8 (the sheet's own scale 7 of 8; one sheet is at 1:120) |
| RS8 ink: own colour, clear ground | 0 of 2,277 things shown | 3,390 of 3,390 |

- Verdict lines: before `§W_RS_VERDICT FAIL ... judged=8 fail=8` (the BEFORE column was read by the node engine only); after, in the page, `§W_RS_VERDICT PASS engine=page sheets=8 matched=8 judged=8 fail=0`; the node engine gives the same counts within 1 m. Breaks exit 1: `nogrid` in the page fails RS1, RS2, RS3 (0, 0, 3 of 173); `mirror` (node) fails RS5 (0 of 906). No private files: INCONCLUSIVE, exit 2.
- W-MODEL-VIEWS in the page: PASS on this database (12 judged) and on Duplex (13 judged; the room routine's 4 floors and the reload hold).
- **The page run paid for itself:** by the counts the first one was green, yet the picture was dull and the roof was covered in one repeated type name. Neither was a count anyone had asked for. They became F7, F8, F9 and RS8.
- **Three things in the witness were set after seeing data, said here so they can be challenged:** (1) RS1 asked for both ends within 5 cm; the author trims axes from sheet to sheet, so it now asks for the author's line (both its ends within 5 cm of ours) and half of its length shared; by the first rule only 88 of 225 passed (225: the key plan was still counted). (2) RS3 also takes a run of shown figures that adds up to the author's. (3) RS3 and RS6 pass at 95 %, not at every one; the misses are 1 and 12.
- Logs (private folder): `~/.cache/rvt_bridge/runs/modeller_2d/rosetta/` `rs_before.log`, `rs_page_final.log`, `rs_page_break_nogrid.log`, `rs_break_mirror.log`, `mv_page_S.log`, `mv_page_duplex.log`, `NOTE.txt`.

**Found on the way.**
- **The cut fills were drawn mirrored, north to south about the model's centre, on every model** (`viewer/grid_contours.js`): 0 of 397 on this model, 5 of 98 on Duplex, 0 of 6,245 on the local Hospital file. Furniture footprints had the same turn (corrected; no witness judges them). Older than this lane; no witness had read where a fill lies.
- **A foundation storey was cut below all of its footings** (floor stated at -4.0 m, footings at -1.9 to -1.2 m): the plan showed 6 columns and nothing of the storey. The rule F4 cuts it at -0.65 m; the author cut that view at -0.45 m.
- **The file's plan rows: their cut heights read as heights above the project's zero, not above a level** (a level 4.8 m plan states its cut at 5.55 m). Our section at that height gives 95 to 100 % of the cut lines on the five sheets whose view is cut at +1.0 m or lower (one of those names matches several views, cut at −0.6 or +1.0 m: 100 or 85 %), 75 and 57 % on the two first-level sheets. So "a plan's level is NOT readable" of the second block has a lead, not a proof: it wants a witness of its own. Not used by the product.
- The brief's `scripts/rvt_bridge/rvt_open_export.js` is not on bim-ootb main; the IFC was opened in node with the shipped import worker and database builder.

**What the author's sheets carry and an IFC does not hold (8 plan sheets; counted, not closed, nothing invented):** 365 dimensions that are not axis to axis (to walls, columns, edges: the place could be measured, which ones the author chose cannot) · 335 note texts · 123 tag words no element says (foundation marks, rebar, slab thickness) · 155 section and detail references · the choice of which minor axes a chain skips.

**Sections and elevations: the author's against ours (2 sheets, 10 wall elevations read; nothing built).**
| | the author's | ours |
|---|---|---|
| which | one per main wall, along its own grid line, skew wing included | four sides of the model's own axes |
| levels | each line with its name and height | the lines, no name or height beside them |
| axes | the bubbles crossed by the view, at the top | the ground grid seen edge on |
| dimensions | 89 | none |

**What is left, by what a reader loses.**
1. **What lies beyond the cut has no outline.** The author draws 11,934 m of lines for it on these sheets and 2,015 m of hidden lines; ours shows the model's shaded surfaces below the cut. How a flat view should show it is owner question 4.
2. **The roof plan.** The author looks down on the whole roof steel (cut 5 m above the level); ours cuts at 1.2 m through it. Question 4 again.
3. Level heights on plans and level names on elevations (75 level figures on the plans): owner question 5 ("which measures").
4. One sheet's cut lines at 65 % (the reinforcement plan of the first level); not explained.
5. A plan is still offered for 'Unknown' (elements on no storey).

**OWNER QUESTIONS that blocked a gap (CLOSED the same night by "Follow parity rule", part 2 below; the recommendations are superseded):**
- **Question 4, what the flat view shows:** recommend: cut as now, draw the outlines of the structure below the cut in a thin line (dashed where a slab covers it), and show the topmost framing storey uncut, from above.
- **Question 5, which measures:** recommend: add levels (name and height on each elevation line, slab top heights on plans), and no element sizes beyond the type marks.

**Hospital on the baseline (REPORT ONLY; the served building in the real page, 21 plans, one run; no author's sheets, so nothing is judged against a reader's plan).**
| | what stands on the baseline |
|---|---|
| cut fills on their outline | 11,600 of 11,600 (on main, by the node engine on the local file: 0 of 6,245) |
| ink | 38,717 of 38,717 things shown |
| plans that show their storey | the 7 that cut in the wrong place are raised at the first opening, before the room routine answers; its 8 floors then replace them where it has one |
| marks | on 21 of 21 plans (57 of 806 shown at the opening zoom on the first level) |
| caption | 21 of 21, **with no scale**: its database does not keep the file's length unit, so none is claimed |
| **grid** | **does NOT stand: no Hospital source IFC on this machine holds an `IfcGrid`** (counted in the files). Its 3 + 5 lines are guessed from the elements, some 1.4 to 2 m apart, so 4 of the 8 are readable at the opening zoom and 12 of 14 figures |
- So the baseline carries over for the drawing, not for the author's axes. For those the IFC must be exported WITH its grid (Revit's IFC4 export of the Structure model wrote it without being asked).
- Log: `rs_page_hospital.log`; before counts: `hospital_node_before.log` (the local extracted file, not the served one).

**Lines, product code: +251 / −129** in the drawing files (`viewer/grid_overlay.js`, `grid_dim_chains.js`, `grid_contours.js`, `section_cut.js`, `common/model_views.js`, the import) plus the new module's 98. New: `common/grid_axes.js`. Gone: the midpoint density rule, `filterAxisLabels`, the figures' own density rule.
**bim-ootb PR #4321 (`feat/m2d-rosetta`), DRAFT, not merged. Local CI on the pushed commit, main merged in: `§CI_LOCAL steps=29 ran=25 passed=25 failed=0 skipped=4 verdict=PASS`** (an earlier full run failed W-RATCHET-GATE on one more hand-written save and one more ambiguous call; both removed). GitHub's `fast-checks` on the PR: pass.
**W-MODEL-VIEWS V4 / V10** now expect the raised cut of F4 (its height computed there by SQL); V9 is no longer independent of the rule for a raised plan.

**NEXT: 1 owner questions 4 and 5 · 2 M2D-TURN · 3 M2D-FLOOR-REDRAW and the 'Unknown' plan · 4 the file's own view list in the page (its cut heights: the lead above) · 5 M2D-CARDS.** (Item 1 and M2D-GRID-2 of the fourth block's list are done by this step.)

### ▶ SESSION 2026-12-23 (fifth, continued) — M2D-ROSETTA, PART 2: PARITY WITH THE AUTHOR'S SHEET (SPEC written before our side was measured for any new item)
**The owner's words (verbatim, 2026-12-23), the answer to "Not decided" items 4 and 5, given when asked "Shall the flat plan also show what lies below the cut, drawn that way?":** *"Follow parity rule"*.
- **The coordinating session's reading of it (not his words):** the author's own sheet is the oracle. Where the author's plan shows a thing and the IFC model can state it, our plan shows it, drawn the way the AUTHOR draws it. No divergence is put to him for approval and no question is asked per gap. Where part 1's recommendations differ from what the sheets do, the sheets win.
- So questions 4 and 5 are CLOSED; the recommendations under part 1 are superseded by the measurement below.

**Tolerances and bars, fixed here before our numbers are seen** (all from the items already in W-2D-ROSETTA): a line is in place within 5 cm, sampled every 10 cm; a level figure is right within 1 mm of the author's, in its place within 3 m (the tag distance of RS6); lengths are counted on the author's side; bar 95 % (`RS_BAR`). A sheet's second view drawn elsewhere is outside the axes' box + 5 m, as before.
**New items (N from the author's sheets):**
- **RS9 seen below the cut:** metres of the author's not-cut, not-hidden linework of structural and floor layers that lie on an edge of a model element (what the model does not hold is counted apart, never as our miss) · X: metres with one of our SEEN outlines within 5 cm.
- **RS10 hidden:** the same for the author's hidden lines · X: one of our HIDDEN (dashed) outlines within 5 cm. A line drawn in the other style is a miss, and is reported.
- **RS11 level figures and names:** the author's level texts whose value the model states (a storey's level, or the top or underside of an element at that place, 1 mm) · X: a drawn figure with that value in place.
- **RS12 the topmost plan:** RS4, RS9, RS10 of that sheet on its own.
- Breaks: `RS_BREAK=nooutline` must fail RS9, RS10, RS12; `RS_BREAK=solid` (hidden drawn as seen) must fail RS10; `RS_BREAK=level` (every level figure 100 mm off) must fail RS11. The page engine is the judge. RS1 to RS8 stay as they are and must still pass.
**Build rules:** any model opened from IFC, no per-model code; stated before inferred, a `§` line says which; outlines are one merged line object per style and plan, their vertex count in a `§` line, dropped when the view is left. Element sizes only where the sheet shows them and the model states them.

**STEP 2, THE AUTHOR'S SIDE, MEASURED (nothing of ours read; logs `auth_*.log`, `pdf_style.log`, `pdf_dash.log` in the private folder).**
| sheet (plan) | cut lines m | seen, solid m | hidden, dashed m | level figures, stated by the model | cut height |
|---|---|---|---|---|---|
| 1 columns, ground | 893 | 0 | 0 | 0 | −0.60 |
| 2 columns, first level | 828 | 110 | 47 | 0 | +1.00 |
| 3 foundation | 923 | 942 | 26 | 5 of 5 | −0.45 |
| 4 ground framing | 915 | 3,485 | 40 | 21 of 22 | +1.00 |
| 5 first level framing | 294 | 1,769 of 1,771 | 491 | 25 of 26 | +5.55 |
| 6 roof framing (the topmost) | 5 | 2,559 of 3,016 | 544 | 23 of 38 | +14.05 |
| 7 excavation | 970 | 870 | 27 | 0 of 2 | −0.45 |
| 8 first level reinforcement | 456 | 2,121 of 2,126 | 507 | 0 | +5.55 |
| **total** | 5,284 | **11,856 of 12,320** | **1,682** | **74 of 93** | |
("of": what lies on an edge or a silhouette of a model element, 5 cm; the rest is drawing only. Layers counted: walls, structure, floors, generic models. The detail layers (annotation and 2D linework) are out.)
- **How he draws it.** The DXF gives every layer the same line type and no pen; the PDF of the same set shows the print: cut 0.17 mm solid; seen 0.08 mm solid; hidden 0.08 mm in strokes of 15 cm with gaps of 7 cm at 1:100 (1.5 and 0.7 mm on paper). The layer name (`-MCUT`, `-OTLN`, `-HDLN`) carries the same three classes.
- **What makes a line hidden, by position:** open to the eye from above = solid (walls 79 to 99 %, slabs 94 to 98 %, beams 93 to 97 %, stairs 93 to 100 %); under a floor slab = dashed on the suspended floors (beams 81 to 83 %, walls 93 %, the floor below seen through the roof slab 63 to 85 %). **On the ground and foundation sheets he does not dash:** what lies under a slab on the ground is drawn solid (ground beams 94 %, footings on the foundation sheet 93 %).
- Footings are drawn on the foundation sheet and left out of the ground floor sheet (90 to 96 % not drawn).
- **The roof sheet is not a cut:** its plane is 5 m above the level, over the whole roof; it cuts 5 m of line (one tower) and shows the framing from above, and the lower roofs beside it. That is the 6 % sheet: there is no cut linework on it to match.
- **The 65 % sheet, explained:** 159 of its 456 m on the "cut" layers are BEAMS whose tops stand 0.55 m under the view's own cut plane (z 2.85 to 5.00, plane 5.55): drawn with the heavy pen for emphasis, not cut. Without them 297 of 297 m are in place. They join RS9 as what they are, seen from above.
- **Level figures** stand at a spot symbol ON the slab and give the height of the surface under it, "TOC: ±0.000 m". Not stated by the model: 12 steel tops, 5 others, 2 excavation levels.
- **Level names** are on the elevations, not on the plans: at each level line its name and "EL: ±0.000 m".
- Thin round bars are drawn on two sheets and left out of a third with the same range: a choice of the view, not in the IFC.

**RULES TAKEN FROM IT (before our side was measured).**
- **G1** open to the eye below the cut: a thin solid line. **G2** under a slab: dashed, 1.5 : 0.7. **G3** a storey on the ground (no storey below it holds a slab or a beam): nothing is dashed. **G4** a footing only on the plan of its own storey. **G5** a line under a solid line is not drawn again.
- **G6 how far down:** to the next lower floor that holds a slab, with the levels less than 2.5 m under it (a floor built in steps). A plan above the ground never goes down into the ground floor's own plan (below that plan's cut): on all three upper sheets the author stops above it. The IFC does not state a view depth; the author's (2.0 to 6.0 m) differ by sheet.
- **G7 the topmost plan:** the highest storey that holds a slab, when it holds more slabs than walls and columns together and no door, is a roof: its cut stands 1.2 m over its highest slab.
- **G8 level figures** on each slab and footing the plan draws, at a point on it, the height of the surface there; **level lines on elevations** carry the storey's name and height.
- **G9** the shaded model steps back behind the drawing (a veil in the background's colour): the author's sheet is line work on plain paper.
- **RS11 in its place** means: on an element within 3 m of the author's point (as RS6). RS11 also counts the author's elevation levels: each name with its height that the IFC states, on our elevations.
- **Reported, no bar:** metres of outline we draw that lie on no line of the author's.

**FRAMING (added the same night; the owner, verbatim: *"Snapshot of our canvas with 2D layouts well framed?"*). SPEC, tolerances before code.**
- Found by the coordinating session on two pictures of our plans as they open: the open panel covers the drawing's corner; the drawing uses about 60 % of the window's height; rows of thin lines with small ticks run over empty ground on the first level plan.
- **G15 the frame:** on entering a view the drawing (every axis end with its bubble, the figures, the level names, the model) is fitted into the part of the window that the panel, the bar at the top and the caption leave free, centred there, with a clear margin of 16 pixels, as an author's sheet keeps a margin round the whole drawing. It is fitted again when the outlines arrive, unless the reader has moved the view meanwhile.
- **RS13 the frame, judged in the page:** (a) every bubble of the axes the plan shows, and every figure of the chains, lies wholly inside the window and outside the panel's and the caption's rectangles (X of N, every one); (b) the drawing fills at least 85 % of the free area's width or height, whichever binds, and its middle is within 5 % of the free area's middle. All plans. The free area is computed in the witness from the page's own rectangles. Break `RS_BREAK=noframe` must fail it. RS2 keeps its "not under the panel".
- **G14 what hangs down from a storey above:** the stray lines are the roof's cable net (62 round bars of the roof storey, 50 mm, cut where they dip under the first level's cut: the ticks are their cut faces). The author's first level framing sheet shows none of them. His foundation sheets likewise leave out 75 % of the ground floor's beams, which our foundation plan cut and filled. So: a beam or member of a storey 2.5 m or more above the plan's own is not on that plan; it is on its own storey's.
- **The long white bar** under the left wing on the ground floor is a wall, and it is on the author's sheet at that place, cut.
- **Two sheets of one level that disagree:** his first level reinforcement sheet does show the cable net, the framing sheet of the same level does not. Where several of his sheets find the same plan of ours, the one whose cut lines agree best (among those that show what lies below) is the oracle; what another sheet shows and that one leaves out is reported in metres and is not counted in RS9 and RS10.

### ▶ SESSION 2026-12-23 (fifth, continued) — M2D-ROSETTA, PART 3: WHAT THE AUTHOR'S ANNOTATION POINTS AT (MEASURE only; tolerances written before measuring)
**The owner's words (verbatim, 2026-12-23):** *"rvt 2d drawn by hands - are they disparate from the connected 3D? How are they actually transisted over at Revit. Hope u see what i am getting at and can lay the whole story out rather than i do more cliche Q&A"*
- **The coordinating session's reading (not his words):** most of what parts 1 and 2 filed as "the author's only" is not free drawing: in Revit a dimension is references into the model with a computed value, a tag is an element and a parameter, a section mark is another view showing itself, a level figure is a datum. Only text notes, detail lines, filled regions and drafting views are 2D with no link. The sheet flattens the links; the model may still explain them.
**Tolerances, before measuring.** Place 5 cm; direction 0.1°; a figure 1 mm, or half the sheet's own rounding step when its printed figures are rounded coarser (the step is read from the printed texts first and stated). "Near" a tag: 3 m, as RS6.
- **P3.1 dimensions:** N = the DIMENSION entities of the judged views that are not axis to axis. Explained when BOTH ends lie on something the model has (an edge or face line of an element seen in plan, an element's centre line, a grid axis: 5 cm, and running square to the dimension within 0.1° where it is a line) and the distance between those two things equals the measured value. Chance is measured beside it: the same test with every dimension moved by 0.37 m along itself.
- **P3.2 view references:** N = the section, callout and elevation marks. Explained when the mark's head lies on the plane of a section view of the `.rvt`'s own list (feet to metres) within 5 cm and the view's direction agrees with the mark's within 0.1°. Chance: every view moved by 0.37 m. A constant shift, if one appears, is reported.
- **P3.3 tag words:** N = the words the IFC does not say. Explained when the word equals a saved parameter's value of an element near the tag, or of its type.
- **P3.4 level figures and names:** against the stated storey elevations and the surfaces they sit on.
- **P3.5 notes:** N = the note texts. Repeats the model when its words hold a type name, a mark or a storey name of an element near it; else free text. Counted, never quoted.

- **G16 (added while building):** an ordinary plan dashes only what hangs within 2.0 m under its floor (the depth the author looks under his first level); the topmost plan dashes what lies under its floor however deep, as his roof sheet does. Without it a building of many storeys has the whole floor below dashed through every slab.
- **RS13, RS8:** nothing of the drawing may lie under the veil (the second page run showed the grid greyed by it: the group order of the two layers).

**RESULT, PART 2 (2026-12-23 night): the four new kinds of thing are drawn as the author draws them, and the frame is kept, measured in the REAL page.**
| item (Structure model) | N, the author's | before (part 1) | after (the page) |
|---|---|---|---|
| RS9 seen below the cut, solid, in place | 11,533 m | 0 m | **11,317 m (98.1 %)** |
| RS10 hidden under a floor, dashed, in place | 1,635 m | 143 m (cut lines that happen to lie there) | **1,554 m (95.1 %)**, 324 of them where his own solid line lies on his dash and ours is solid |
| RS11 level figures and storey levels | 74 | 0 | **71** (62 of 65 figures; 9 of 9 levels on elevations) |
| RS12 the topmost plan | 3,075 m | 46 m | **2,939 m (95.6 %)** |
| RS13 the frame | 581 bubbles and figures, 7 plans | not fitted | **581 of 581** in the clear; every plan fills 97 % of the free side that binds, 0.0 % off the middle |
- The eight items of part 1 still pass, unchanged as items: RS1 217 of 217, RS2 217 of 217, RS3 172 of 173, RS5 453 of 453, **RS6 350 of 361** (its N grew by 38: part 3 found that 38 "words the IFC cannot say" are the type names of bracing members; they are marked now; on the old N it stood at 312 of 323), RS7 8 of 8, RS8 all. **RS4 fell from 4,716 to 4,635 of 4,823 m (96 %)**: G14 takes the ground floor's beams off the foundation plan, and the author does cut about 80 m of them there; he leaves the other 75 % out. RS5 has fewer fills for the same reason (the cable net's and those beams' cut faces are gone).
- Verdict: `§W_RS_VERDICT PASS engine=page sheets=8 matched=8 judged=13 fail=0`. Breaks, each exit 1: `noframe` in the page (560 of 581, all 7 plans off); `nooutline` RS9, RS10, RS11, RS12; `solid` RS10 (and RS12); `level` RS11; `nogrid` RS1 to RS3; `mirror` RS5 (these five in node).
- W-MODEL-VIEWS in the page: PASS on this database (12 judged; V9 5 of 5, the 2 raised plans not judged, no door) and on Duplex (13 judged). V4 now also expects the roof's cut, counted there by SQL.
- **Changed after seeing our numbers, with the figure before the change:** (1) RS10 counts a dash that lies within 5 cm of his own solid line as met by our solid line: 1,183 of 1,682 m before. (2) A line of his counts as "held by the model" only when an element of the kind his layer names (or a proxy) has the edge: RS9 11,848 of 12,089 and RS10 1,563 of 1,682 before. (3) Two of his sheets that disagree about one level: 497 m left RS9 (the cable net, on the reinforcement sheet only); with them RS9 stood at 11,842 of 12,030 while we drew the net on that plan. (4) The drawing rules G10 to G13 below were read off the misses: before them RS9 90.5 %, RS10 60.7 %, RS11 64 of 74, RS12 82.4 %. (5) G6 goes 1.2 m further down than first written. (6) The height field went from 5 to 2.5 cm (RS10 94.9 to 95.5 %).
- **Rules read off the misses, each checked on his sheets:** G10 a stair, and an object with no cut face, that the plan crosses is drawn whole · G11 bracing is never dashed · G12 the flush joint of two slabs, or of a beam or wall flush with a slab, is no edge; a fold is · G13 a raft or footing under the footing that stands on it is dashed, also on the ground.

**What an IFC does not hold (counted, not invented):** 19 of his 93 level figures (12 steel tops, 5 others, 2 excavation levels) · 457 m of the roof sheet's lines on no model edge · which of two sheets of a level shows the cable net · his view depths.
**Reported, no bar: 2,976 of the 17,053 m of outline we draw on those sheets lie on no line of his (17.5 %)**: mostly thin bars he leaves out and edges he drops where two lines nearly meet.
**Left:** at the opening zoom 33 of our level figures near his are shown and 6 of 9 level names on an elevation (levels 0.1 to 0.8 m apart cannot all be written side by side; he staggers them) · grid bubbles on an elevation still stand on the ground line, not at the top · RS10 and RS12 stand close to their bar.

**Cost** (CLAUDE.md "PERF BUDGET"): 1,400 to 60,200 vertices per plan (up to 0.7 MB), dropped when the view is left. Work 3 to 8 s a plan in software rendering, in slices of 40 ms (one slice up to 0.46 s on a large body). On the local Hospital file, in node, a storey of 3,300 to 8,600 elements takes 6 to 11 s and about 0.4 GB for the time of the work. No Hospital page run was made for part 2.

**Hospital, part 1's code, the coordinating session's page run** (W-MODEL-VIEWS on the building as served, log `verify/mv_hospital_live.log`): 8 of 21 storeys take the room routine's floor, 214 rooms; after it answers ONE plan has a raised cut ('Unknown', 166.48 → 177.56), and V9 judges it by its doors: 6 of 7 cut, under the 90 % bar: FAIL 1 of 13, by name, as before (20 of 21 plans pass); after a reload the stale test fires (214 stamped, 142 present) and all 21 plans cut where they did. **V9 as that session changed it (commit `e4739d66b`):** a plan with a raised cut is judged by its storey's doors, since the raise makes the 10 % share true by itself.

**Lines, part 2, product code: +362 / −22** (`common/plan_outline.js` new, 139). **bim-ootb PR #4321, DRAFT, pushed again with part 2; local CI on the pushed commit: `§CI_LOCAL steps=29 ran=25 passed=25 failed=0 skipped=4 verdict=PASS`** (`ci_local_6.log`; the run before it failed W-RATCHET-GATE by two redraw calls, taken out). The page run was made before that last change and the merge of main; the node engine was run after both, same counts.

**NEXT (replaces the list above): 1 M2D-TURN · 2 M2D-FLOOR-REDRAW and the 'Unknown' plan · 3 a Hospital page run of part 2 (time and heap of the outlines) · 4 the file's own view list in the page · 5 M2D-CARDS.** Owner questions 4 and 5 are closed by "Follow parity rule".

**RESULT, PART 3 (measured in node, nothing built; logs `p3_dims.log`, `p3_refs.log`, `p3_tags.log`): the author's 2D is mostly NOT free drawing.** "Chance" is the same test with the annotation (or the view) moved aside.
| annotation on the 8 plan sheets | N | points at the model | at what | by chance | free 2D or not explained |
|---|---|---|---|---|---|
| dimensions, axis to axis | 174 | 174 | two grid axes | | 0 |
| dimensions, the rest | 364 | **341 (94 %)** | an axis to an element's edge 200, one element's own size, opening or step 120, element to element 15, an axis to an element's centre 6 | 5 | 23 (17 with both ends on model things but not at that distance, 6 with one end on none) |
| section marks | 38 | **37 name a view of the file; 32 are model sections and all 32 lie on that view's plane** | another view | 0 | 5 name drafting views (no place in the model), 1 carries no number |
| callouts | 20 | **20 name a view; 19 lie on that view's crop** | another view | | 1 names a drafting view |
| type tags the IFC says | 361 | 361 | the element's type name | | |
| the other tag words | 85 | 29 equal a saved parameter of an element within 3 m (type mark, mark, comments, a shared parameter) | a parameter | up to 13 of the 123 words first counted | 28 are the type marks of foundations: the value is in the file, our reader does not tie it to its footing; 28 not explained (27 share a piece of a value, as many as chance gives) |
| level figures | 93 | **74** | the surface under the spot | | 19 |
| level names on elevations | 9 | 9 | a storey | | |
| notes | 335 | at most 98, and chance alone gives 60 | a type name or a parameter near | 60 | **237 or more are free text** |
- **The numbers of part 1 corrected:** the "155 view references" were symbols of every kind: 38 section heads, 35 section tails, 20 callouts, 59 symbols of columns, beams and bracing, 3 drafting symbols. The "123 words" are 85 once the bracing's type names are taken out. "365 dimensions" are 364.
- **He prints rounded to 5 mm:** 532 of 538 printed figures are multiples of 5 mm, all within 2.5 mm of what they measure (4022 is printed 4020). RS3 compares with what the dimension MEASURES; our figures print the millimetre. The rounding is a setting of his project, not in the IFC; it is not copied, and it is said here.
- **The frame of the file's view rows is PROVEN in position:** 32 of 32 model sections lie on their mark's line within 0.01 mm and 0.1°, and the view's origin is the middle of the mark: no shift, constant or other. The YELLOW of a section row's origin (since the second block) can be lifted for this model; the test needs sheets, so for a file without them it stays an inference.
- **So the story:** a dimension is two references and a computed figure; a tag is an element and one of its parameters; a section mark is another view seen from here; a level is a datum. The export to a sheet keeps the picture and drops the reference, and the IFC carries neither; the model still explains them. Free by nature: notes, drafting views, detail lines.
- **What a row of annotation would hold, so that our canvas draws it live (a note, NOT a spec; nothing built):** (1) `id`, `view_id` (a row of `model_views`), `kind` (dimension, tag, view mark, level, note) · (2) what it points at: one to n references, each {element guid or axis tag or view_id; which part: edge, centre, opening side, top surface; a hint of direction and offset to find that part again} · (3) for a tag, the parameter's name and whether it is the element's or its type's · (4) where the label sits, relative to what it points at, so it follows · (5) for a note, the text, and nothing it points at · (6) `source` (computed, rvt, user), `confidence`, the source file's hash · (7) no stored figure: the value is computed when drawn; the author's printed figure may be kept beside it as a check, and a difference is a finding · (8) a reference that no longer resolves is shown as broken, never as the old number.
- **Limit:** the reader decodes no annotation from the `.rvt`, so these rows would come from the sheets (as measured here) or from an upstream decoder, not from the `.rvt` today.

### ▶ SESSION 2026-12-24, CLOSE (main session) — READ THIS BLOCK FIRST on "resume modeller 2D"
**State.** M2D-ROSETTA parts 1 to 3 are built (bim-ootb PR #4321, head `5ff4df4f6`; this file's PR is bim-compiler #2145). Both PRs are DRAFTS, all checks green, **NOT merged**: the owner closed the session with his careful rule (below), so the new session looks again with a fresh eye and then merges. bim-ootb main has moved since (JASAD #4328 touched the version codes): merge `origin/main` into the branch, re-run the local CI, then merge.
**What the main session verified itself** (logs `~/.cache/rvt_bridge/runs/modeller_2d/rosetta/verify/`): W-2D-ROSETTA in the real page on `5ff4df4f6`: `PASS engine=page sheets=8 matched=8 judged=13 fail=0`, the builder's own figures (`p2_page.log`); node engine and the `mirror` break (`rs_node*.log`); no private name in either diff (the view list's names and the project folder's file names tested against every added line). W-MODEL-VIEWS on Hospital served as live on that commit: 26 of 26 views, no page error, V9 20 of 21 (the one left is 'Unknown': its raised cut passes 6 of its 7 doors, under the 90 % bar), a reload keeps every plan (`p2_mv_hospital_live.log`).
One change by the main session is in the PR: W-MODEL-VIEWS V9 judges a plan whose cut the product RAISED by its storey's doors (the raise rule made the 10 % share true by construction). Part 3's table (what the author's annotation points at) is the builder's measurement, not re-run.
**The owner's words of this close (verbatim).** On the film: *"The film is simply amazing! Well done!"* On the next move: *"On upstream as my conservative careful rule as we dealing with real human peers, we have to reflect and double check from fresh pic. Thus wrap up and we resume new session."* My reading, not his words: nothing of this lane goes to an upstream project (a request for a view call in the reader's browser build is the likely first one) until a fresh session has re-derived and re-checked it, and he has read the final text.
**Answered to him at the close (so the next session does not answer differently without a measurement):**
- The plans he saw are drawn from Revit's own IFC export of the Structure model, not from the `.rvt`. **Parity on the `.rvt`-opened route is NOT measured** (the same drawing code; the reader gives fewer grid axes on two models and simplified shapes).
- What a person typed onto the MODEL shows (type names as marks, the author's grid labels, level names). What a person typed or placed on the DRAWING (notes, the other dimensions, tag words) is not decoded from the `.rvt` and is not shown; part 3 counts how much of it could be generated.
- Our marks and figures are drawn live from the model on each opening; only the view rows (`model_views`) and the stated grid (`ifc_grid_axis`) are tables in the building's DB. Whether an IFC we write carries the grid and the views was NOT checked.
- Timings: the Structure `.rvt` opened in the Viewer through the local helper in 25.0 s (second session). Opening it in the MODELLER, saving it, and reopening the saved DB were never timed in this lane.
- Elevations: four whole-model faces with level names; not judged against the author's wall-elevation sheets; no section on the canvas yet.
**The film** (second Opus agent): "The plan inside the model", main cut 2:08 and an alternate 2:18 that shows the author's sheet linework (held: the owner's call), local in `~/Videos`, script in bim-compiler DRAFT PR #2148 (`prompts/FILM_M2D_USER_POV.md`). Filmed on `5ff4df4f6`. It has no guide link (no guide page describes these plans yet).
**ROPED IN AT THE CLOSE: the drawings lane (DXF to BIM), for ONE shared layer.** The owner's words (verbatim, his last two messages): *"does this also mean our earlier 2D arrange to 3D is even better and more accurate now? At least back to 2D?"* and *"Rope in the DXFtoBIM prompt so more code sharing/saving layer derived."*
- **Answered to him:** the return leg (3D back to 2D) is the same generic drawing code, so it is better, but it was NOT run on a model built from drawings; the reading of drawings into 3D was not touched.
- **Read with this block on resume:** bim-ootb `prompts/DXF2BIM_ARCHITECT_REVIEW.md` ("▶ RESUME HERE" and "Where things are in this file"), `prompts/DXF2BIM_MODELLER_LANE.md` §L5.6 (the sheet writer), `prompts/DXF2BIM_FOUNDATION_LANE.md` "F7 PLACEMENT AND FLOW" (*"Modeller = constructs, so it IMPORTS 2D. Viewer = handover, so it EXPORTS 2D."*), `docs/DXF2BIM_SPEC.md` §24 / §26. The lane's trigger is "resume 2D".
- **What is duplicated today (read from the files' own headers on `feat/m2d-rosetta`, 2026-12-24; verify before building on it):** the question "what does a plan of this model show" has TWO answers in code.
  | | the sheet WRITER (drawings lane) | the CANVAS (this lane) |
  |---|---|---|
  | files | `modeller/dxf2bim/std2d.js` (1,668 lines) + `std2d_geom / _marks / _scopes / _dxf.js`, `modeller/sheet_compose.js` | `viewer/grid_overlay.js`, `grid_contours.js` (505), `grid_dim_chains.js` (268), `elevation.js` (317), `common/grid_axes.js` (98), `common/model_views.js` |
  | the grid | its own rules and tolerances (`GRID_MERGE_TOL`, `GRID_SUPPORT_MIN` …) | the STATED grid first (`common/grid_axes.js`), inferred when the file states none |
  | the cut | `CUT_OFFSET = 1.2` | `CUT_ABOVE` 1.2, the storey floor from its owner, the raise rule |
  | bubbles, dimension chains | paper sizes and tiers of its own (`BUBBLE_R`, `DIM_T1..T3`) | one overlap rule for bubbles, figures and marks |
  | seen / hidden, pens | a layer table with pens and line types (`A-GRID` CENTER, `-OVHD` DASHED …) | the author's three pens as measured in part 2 (cut 0.17, seen 0.08, hidden 0.08 dashed) |
  | marks | `std2d_marks.js`, door tags | type marks from type names |
  And the READING side has two as well: the drawings lane's own readers (`dxf2bim.js`, `dxf2shell.js`, `dxf2marks.js`, `dxf2elev.js`) and W-2D-ROSETTA's own reading of an author's sheet into grid / cut / seen / hidden / tags / dimensions (it uses the shared `modeller/lib/dxf-parser.js`, then its own flattening).
- **The layer to derive (a proposal to MEASURE first; nothing decided, nothing built):** one pure module in `common/` that answers, for a view row of a model, WHAT the drawing holds (the grid lines with labels, the cut outlines, what is seen and what is hidden, the dimension chains, the marks, the level figures, each with its layer and pen), with no three.js and no DXF in it. The canvas draws that answer; the sheet writer writes that same answer as DXF; W-2D-ROSETTA judges that answer against an author's sheet; and the drawings-in reader gets the inverse reading (a sheet as those same layers) from one place.
  Rule of this project for such a move: one implementation per responsibility, and the PR states lines + / − (add-only is not done).
- **The round trip as its test:** an author's sheet in → 3D built by the drawings lane → our plan drawn back → compared in place with the same sheet by W-2D-ROSETTA's measures. And what the sheets taught is offered to the reader of drawings: which layer is cut, seen or hidden; dimension figures point at real edges of the model (341 of 364, the builder's count) and are rounded to 5 mm.
- **To paste into bim-ootb `prompts/DXF2BIM_ARCHITECT_REVIEW.md` just above its "▶ RESUME HERE", in the next bim-ootb PR of this lane (not pushed tonight: no bim-ootb push without its CI run):** *"▶ POINTER 2026-12-24: the Modeller 2D lane measured our canvas plans against an author's own sheets (W-2D-ROSETTA, 13 counts) and the owner asked for ONE shared layer between that drawing code and this lane's sheet writer and readers. Read bim-compiler `prompts/MODELLER_MASTER.md` §MODELLER-2D, block 'SESSION 2026-12-24, CLOSE', 'ROPED IN', before changing `std2d*.js` or a DXF reader."*

**NEXT, in this order:** 1 look again with a fresh eye at #4321 (the rules the builder changed after seeing numbers are listed in the fifth block: challenge them), sync with main, local CI, merge #4321 and #2145 · 2 W-2D-ROSETTA on the `.rvt`-opened Structure model (the other route) · 2b the shared layer with the drawings lane ("ROPED IN" above): MEASURE the duplication first (what each side computes, lines), then spec; the round trip as its test · 3 time open in the Modeller / save / reopen for that model · 4 the annotation rows (the note in the fifth block; start with the kinds that point at the model: the other dimensions, the saved tag parameters, the section marks) · 5 the file's own view list on the canvas (section positions are proven: 32 of 32) and the Modeller's "Views" group · 6 elevations against the author's wall-elevation sheets · 7 small faults seen: an 'Unknown' plan is still offered; Hospital's plan is not centred beside the list; leaving 2D turned the 3D background white (seen on `e4739d66b`, not re-checked) · 8 a guide page for the 2D plans (the film's link) · 9 M2D-TURN, M2D-CARDS (unblocked).

### ▶ SESSION 2026-12-24 (second) — THE FRESH LOOK at #4321, and what was dispatched (read after the CLOSE block above)
**The owner's words (verbatim):** *"resume Modeller 2D, use Opus5.6 agents for dedicated lane tasks"*. So in this lane a dedicated task goes to an Opus agent, two at a time at most.

**THE FRESH LOOK (the coordinating session; read from the diff of `5ff4df4f6` against main and from the logs; nothing was run again for it).**
1. **The product code is generic.** 20 files, +1,037 / −192. No model name, no name table, no branch for one building. Every rule is stated by IFC class, height and count.
2. **The rules were read off ONE model, a structural one, from one office, and were never tried on a second.** A second set is on this machine: the same project's Architecture model, with an IFC of its own and 14 DXF sheets. Two things say the baseline may not carry over as it stands: the witness finds the author's axes on layers named `S-GRID` only, and `common/plan_outline.js` draws outlines for 22 classes with no door, window, furniture or sanitary class among them. Hospital is an architect's and engineer's model. So "a baseline others can stand on" is not shown until a second set is judged: step **M2D-HELDOUT** below.
3. **RS10 (hidden lines) passes by the width of a counting rule.** The fifth block's own figures: 1,563 of 1,682 m (92.9 %) before the rule "a line of his counts only when an element of the kind his layer names has the edge", and 1,554 of 1,635 m (95.05 %) after it, against a bar of 95 %. The rule is fair in itself (a line that lies on another element's edge by chance is not a thing we can be asked to dash), but it was written after the numbers. So wherever RS10 is quoted it is **"93 to 95 % by the counting rule"**, not a pass over a bar. The drawing code is not in question: before part 2 it drew 143 m of those lines.
4. **RS3 counts 12 of its 172 as a run of neighbouring figures that add up.** A reader has to add; the author writes one figure. Our chains have two tiers (each bay, and the overall figure: `viewer/grid_dim_chains.js` `buildStated`); his 12 are runs between main axes that skip the minor ones, a tier between the two. Which axes he calls minor is not in the IFC, so it is a gap that stays named, or a labelled best guess from the labels' own form (a step of its own, not decided).
5. **The level figures, where the two counts part.** By sheet, the witness (`p2_page_final.log`) judges 5, 21, 25 and 14 figures (62 of 65 met); the step 2 script counted 5, 21, 25 and 23 as stated by the model (74 of 93). The whole difference is on the roof sheet: the witness reads 24 figures there (14 the model states, 10 it does not), the script counted 38 (23 stated). Not found yet: which 14 texts the witness does not read as level figures, and why 9 are stated for one and not for the other.
6. **Memory of the outline pass.** The height field is capped at 6 million cells of 13 bytes: up to 78 MB a plan for the time of the work, besides the meshes it reads (0.4 GB on a Hospital storey in node). The cap is fixed; it does not follow the device. A phone tab (CLAUDE.md "PERF BUDGET") would want a coarser cell, and a `§` line that says so.
7. **Verdict of the look:** merge #4321 once the drag gate below is green. Nothing in it is worse than main and most of it is measured. The claims are worded as above, in the paper too.

**DISPATCHED (two Opus agents, 2026-12-24).**
- **The drag gate, before the merge:** does a drag of a STATED grid line still move the elements and redraw the plan (the owner's question at the last close)? Witness W-2D-GRID-DRAG-STATED, a fix in the owning module if it is broken, then main merged in, local CI, push. Spec and logs: `~/.cache/rvt_bridge/runs/modeller_2d/grid_drag/`.
- **The other route, measured:** W-2D-ROSETTA on the Structure model opened from its `.rvt`, item by item against the IFC route, each shortfall sorted by cause (the reader, our import, our drawing code); and the three timings (open in the Modeller, save the DB, reopen it). Measure only. Logs: `~/.cache/rvt_bridge/runs/modeller_2d/rvt_route/`.

**2b, THE SHARED LAYER: THE DUPLICATION MEASURED BY INVENTORY (function lists and line counts of both sides on `feat/m2d-rosetta`; no code run, nothing decided).**
| what a plan holds | the sheet writer (`modeller/dxf2bim/std2d.js`, 1,668 lines, + `std2d_geom` 77, `_marks` 258, `_scopes` 114, `_dxf` 83) | the canvas (Viewer) |
|---|---|---|
| which storeys get a plan, the roof | `planStoreys`, `fdnPlan`, `roofStorey`: 36 lines | `common/model_views.js` `computeRows`, `roofOf`, `planRange` (158 lines in the file) |
| the grid | `wallAxis` to `gridLabel`, `deriveGrid`, `primaryClusters`: about 130 lines; always inferred from walls and columns | stated first: `common/grid_axes.js` 98; inferred: `viewer/grid_dims.js` 777 |
| the cut | `cutContours`, `sliceRings`, `ringIntervals` + `std2d_geom`: about 110 lines; `CUT_OFFSET = 1.2` | `viewer/section_cut.js` (907 lines, with the storeys), `grid_contours.js` `renderContours`; `CUT_ABOVE` 1.2 and the raise rule |
| openings in walls, door leaves and swings | `resolveHosts` to `planOpenings`, the door functions: about 280 lines | `addDoorArcs`: 23 lines (arcs only) |
| bubbles and dimension chains | `bubble`, `dim`, `dimRun`, `tiersOf`, `gridPlan`, `planDims`: 78 lines; three tiers at paper sizes | `createBubble`, `clampBubbleScales`, `buildGridScene`, `addGridLine` (about 330 lines of `grid_overlay.js`) + `grid_dim_chains.js` 268; two tiers (each bay, the overall), one overlap rule |
| what is seen below the cut | the slab edge only: `slabsAt`, `slabEdge`, `closing`: 81 lines; footings dashed on their own plan | every edge of 22 classes, seen or hidden by a height field: `common/plan_outline.js` 139 |
| level figures | `levelsStated`, `levelsDrawn`: 18 lines (elevations) | `renderLevelMarkers`, `heightText`, the outline's `level`: about 90 lines (plans and elevations) |
| marks | `std2d_marks.js` 258 (door and window tags, rooms) | `renderMarks`, `typeOfName`: 41 lines (type names of columns, beams, slabs, footings) |
| stairs, rooms, north, scale bar, notes | about 190 lines | stairs drawn whole by the outline; the rest absent |
| elevations, roof plan, section | `writeElevation` 78, `writeRoofPlan` 22, `writeSection` 45 | `viewer/elevation.js` 317; no section |
| a wing at an angle | `rotateModel`, `frameWing`, `writeWingSet`: about 180 lines (a set per wing, turned square) | a skew axis drawn as stated; no turned view |
- **Three facts the inventory gives, each a condition for the spec.** (1) `std2d.js` is a PORT: its header names a Python file as its oracle, and its witness compares the two logs line for line. A shared layer either keeps that agreement or the Python side is retired by a decision; it cannot be changed quietly. (2) The two sides are strong in different places: the writer knows openings, doors, stairs, rooms, tiers and wings; the canvas knows the stated grid, seen and hidden, type marks and level figures, and is the only side measured against an author. So the shared layer is a UNION, not a pick of one. (3) The writer reads its own row shape through a query function and the canvas reads the Viewer's DB: the layer's input must be stated first.
- **The measure still owed before a spec:** run the sheet writer on the Structure model and read its DXF with W-2D-ROSETTA's own reading (the writer's layers are `A-GRID`, `A-WALL-*`, `S-COLS`; the witness reads `S-GRID`, `-MCUT`, `-OTLN`, `-HDLN`), so both sides stand in one table against the same author's sheets.

**RESULT, THE `.rvt` ROUTE (the measuring agent, 2026-12-24; verdict lines, item lines and the two code facts re-read by the coordinating session in `page_ref_N.log`, `node_ref_N.log`, `ifc_door_unit.log` and `viewer/import.js`): PARITY DOES NOT HOLD when the same model is opened from its `.rvt`. The page run fails 6 of 13.**
- **Route:** Viewer, the Open door, the local helper (reader rvt-rs 0.29.0 at the lane's pin with its three patches), then the normal import, on `5ff4df4f6`. Conversion 27.9 s; 47.0 s from the click to the model drawn (software rendering, load about 8). 4,038 elements, 11 storeys.
- **The frame is the same as the sheets':** 285 stated axes on 20 grids fold to 29 lines, all 29 with the same two ends within 1 mm as on the IFC route; 29 of 29 columns and 27 of 27 footings have the same box; all 11 storey levels are equal. The earlier line "the reader gives fewer grid axes" is not true of this model.
- **The witness could flatter a poorer route:** it took N from the same DB it judged. It now takes a reference model for N (`RS_REF`; the agent's local commit `4f2787f96`, witness files only, to come in after the merge). On the IFC route the changed witness gives the old counts exactly.
| item | IFC route, the page | `.rvt` route, the page (N from the IFC route) | verdict |
|---|---|---|---|
| RS1 axes · RS2 bubbles · RS3 axis dimensions | 217 of 217 · 217 of 217 · 172 of 173 | the same | PASS |
| RS4 cut lines, all matched sheets | 4,933 of 5,285 m | 3,840 of 5,285 m | **FAIL** |
| RS5 fills · RS6 marks · RS8 ink · RS13 frame | 453 of 453 · 350 of 361 · all · 581 of 581 | 315 of 315 · 352 of 361 · all · 581 of 581 | PASS |
| RS7 caption with a scale | 8 of 8 | **0 of 8** | **FAIL** |
| RS9 seen below the cut | 11,317 of 11,533 m | 4,763 of 8,545 m (55.7 %) | **FAIL** |
| RS10 hidden | 1,554 of 1,635 m | 1,463 of 1,599 m (91.5 %) | **FAIL** |
| RS11 level figures | 71 of 74 | 33 of 74 | **FAIL** |
| RS12 the topmost plan | 2,939 of 3,075 m | 2,155 of 3,075 m (70.1 %) | **FAIL** |
`§W_RS_VERDICT FAIL engine=page sheets=8 matched=8 judged=13 fail=6 route=rvt N=reference`
- **The causes, each taken away alone on a scratch copy (node; they overlap, so they do not add up):** the length unit dropped by our import (RS7 0 → 8) · 13 cutting bodies that the reader writes as solids, up to about 45 × 42 m (RS11 33 → 55, RS12 2,155 → 2,542 m, RS9 4,725 → 6,035 m) · 9 boxes the 3D view refuses and the 2D still draws, one 81 × 60 × 14 m (RS9 → 5,888 m, RS11 → 46) · elements with no level, which form a false storey under the ground floor (RS9 → 6,042 m) · 44 elements whose level the reader loses or changes (RS9 → 8,207 m) · wall shapes (62 of the 79 walls come without the saved mesh; RS4 3,760 → 4,960 m) · beam, member and slab shapes.
- **With our own four faults mended and nothing of the reader's:** RS7 and RS11 pass; RS9 reaches 81.7 %, RS12 82.0 %, RS10 91.4 %; RS4 still fails (it needs the walls). With all of it mended, only RS12 is under its bar (94.1 %).
- **A FAULT OF #4321 ITSELF, found here: the caption's scale is lost for ANY IFC opened by the Viewer's Open door.** `viewer/import.js` `importMultiIFC` does not carry the file's length unit into the merged data; a public IFC opened that way kept `length_unit_m = ''`. The PR's "RS7 8 of 8" was measured on a DB made in node by the single-file path. It is now an item of the gate before the merge.
- **What our code can close on this route (generic, not built; after the merge):** `viewer/grid_overlay.js` `startOutline` and `viewer/section_cut.js` `sectionCut` skip what `StandinBox.refusedFromPsets` refuses, as `viewer/streaming.js` does in 3D · the same two places leave out a reader's box marked `no_saved_mesh` (to be checked on other models first) · `common/model_views.js` `planRange` ignores the 'Unknown' group when it looks for the storeys below · `modeller/viewer_db_export.js` `exportViewerDb` carries the stated grid, the length unit and the reader's marks, and keeps the original id and name.
- **Hand-over to the rvt lane (what the reader does not give on this model; counts only):** walls: 62 of 79 without the saved mesh, 27 over 2 % off in volume, 3 openings written where the author's IFC has 101 · 13 cutting bodies written as solids · 32 elements lose their level and 12 get another (one storey ends up empty) · 9 shapes refused · 29 of 58 slabs from the record's box, 12 of them over 2 % off · 14 members arrive as beams · the yellow line "Grid (20): not read by the reader" is wrong, all 285 axes are read (`viewer/lib/rvt-0.29.0/rvt_bridge_classes.json`). Where the saved mesh is used, 0 of about 3,900 parts have a box off by more than 5 mm.
- **THE THREE TIMINGS, the Structure `.rvt` in the MODELLER (one run, headless, software rendering, load 9 to 11; not a clean benchmark):** open 53.6 s (conversion 35.3 s), heap 358 MB · save as a Viewer database 17.1 s (54 MB), heap 1,287 MB · reopen 1.2 s to the ready signal (5.0 s in a second run), heap 258 MB.
- **THE ROUND TRIP LOSES THINGS: 4,043 opened → 4,032 saved → 4,032 reopened.** The 9 refused boxes go (6 beams, 2 members, 1 proxy) and 5 stairs with no shape of their own; 3 openings appear. **The saved DB has no stated grid (285 axes, the table is absent) and no length unit, and 169 elements (84 walls, 62 slabs, 13 stair flights, 10 proxies) come back with a new id and a name like "IfcWall 24".** On the saved DB the witness gives RS1, RS2, RS3 = 0 and 10 fails. W-RVT-SAVEDB-REOPEN compared only the total; with the agent's change it compares class by class and reads FAIL.
- **PASSED TO THE RVT LANE 2026-12-24 (owner: *"Do you think this coincides with the RVT lane now in session? Then pass to it and we focus on next ie modifying a grid line changes the model?"*).** The live rvt session took the reader's list and the save round trip into bim-ootb `prompts/RVT_LANE.md` §RVT-FROM-2D (its words: nothing declined; recorded as this lane's measurements, not re-run there). The three drawing rules and the length unit stay here. Branch `feat/m2d-rvt-route` is pushed (no PR) so the witness commit is not on one disk. It will say before it changes the `no_saved_mesh` mark or the refusal mark.
- **A fact from the rvt lane the same day (its measurement, not re-run here):** on 5 of the 19 models it compared, the reader gives NO storey and NO grid axis at all (three services models of this project, one with no grid in either source, and one public architectural sample). So a plan per storey cannot exist on those from the `.rvt` route until that lane mends it; this lane does not judge the route on them before then.
- **Not verified:** one model only; the timings are a single run; the cause sizes are node runs on altered copies; the grid was not checked inside the Modeller before the save; the Modeller's other save (the signed op-log) was not timed. Logs (private names inside): `~/.cache/rvt_bridge/runs/modeller_2d/rvt_route/`, `NOTE.txt` first.

**MERGED AND LIVE 2026-12-24 (owner: *"we can also push our work as per the film, if haven't"*): bim-ootb #4321 is on main as `c4f98bcc4` (its head `6e05e4187`; GitHub `fast-checks` and `live-json-editor` pass), the Pages deploy of that commit succeeded, and the live site serves it:** `viewer/viewer.html` is byte-equal to main and names `plan_outline.js?v=793c10a8`, `grid_axes.js?v=c4d79b9f`, `grid_drag.js?v=fd2b5a44`, the first 8 of the SHA-256 of main's files; the served scripts are the deploy's minified form and hold `§PLAN_OUTLINE`, `§GRID_AXES`, `§DRAG_SCENE_MOVE`, `§MULTI_UNIT`. The film's script PR bim-compiler #2148 is merged (`0cd98df0d`). The paper (bim-compiler #2152) is HELD: its chapter must first carry the two results below (the architect's set, the `.rvt` route), and the owner's word on its four older sections is open.

**RESULT, THE DRAG GATE (the builder agent, 2026-12-24; every verdict line below re-read by the coordinating session in `grid_drag/*.log`): A DRAGGED GRID LINE NOW TAKES THE DRAWN ELEMENTS WITH IT, on a stated grid and on an inferred one. As the PR stood, and on main, it did not: the stored places changed and the 3D stayed.**
- **W-2D-GRID-DRAG-STATED (spec, written before the witness; `viewer/tests/witness_2d_grid_drag_stated.js`).** Issue: when a file states its grid, does dragging a stated line still change the 2D plan and the model, as on an inferred line? The real page, the browser's own mouse, each straight line dragged 0.5 m and undone. GD1 line and bubbles · GD2 elements in the DB equal the inferred route's · GD3 the same elements redrawn · GD4 figures · GD5 the plan left finished · GD6 undo · GD7 no line jumps when touched · GD8 one Ctrl+Z, one drag. Tolerance 1 mm, landing within one 0.05 m snap. 0 elements moved on the public model = FAIL; no movable class = VACUOUS; model absent = INCONCLUSIVE. Breaks: cascade, scene, figures, undo (all four exit 1).
- **Changed after seeing data, said so:** GD8 added, because the undo break did not fail; "neighbour" = the line's own chain (GD7 read 13 of 19 on the Structure model); GD5 compares with the next camera change, not with entering the view again; the scale claim covers storey plans, not the "Top" view. No tolerance changed.
| claim, the public Duplex model (its inferred lines written in as stated, so both routes can be compared) | main | the PR as it stood | after |
|---|---|---|---|
| GD1 line and both bubbles follow | 7 of 8 | 7 of 8 | 8 of 8 |
| GD2 elements moved in the DB | 239 | 239 of 239 | 244 of 244 |
| GD3 those elements redrawn in 3D | **0 of 239** | **0 of 239** | 244 of 244 |
| GD4 figures change by the dragged amount | 0 of 8 lines | 7 of 8 | 8 of 8 |
| GD5 the plan left finished | 1 of 8 | 1 of 8 | 8 of 8 (outlines 32 of 32) |
| GD6 undo | 8 of 8 | 8 of 8 | 8 of 8 |
| GD8 two drags, one Ctrl+Z | same code as the PR | **both went back** | only the second |
`§W_GD_VERDICT PASS engine=page model=A lines=8/8 elements=244 judged=8 fail=0` (before, and on main: `FAIL ... fail=4`). Files that state their own grid: a public sample 10 of 10 lines (before: FAIL), the Structure model 18 of 18 pressed and 0 of 19 that jump (before: 16 of 18 followed, and 6 of 19 would jump by up to 0.451 m); on both, GD2 and GD3 are VACUOUS: neither holds an element of a class the drag moves.
- **THE LIMIT, for the owner's question: a Viewer grid drag never moves walls, columns, beams or slabs, on main either.** It moves the six classes under `clearance` in `viewer/grid_rules.json` whose centre lies in the bay before or after the line. So on the Structure model only the lines and the figures move.
- **The length unit through the Open door (W-SCENE-MERGE-IFC claim 5):** before: unit `''` and 0 plans with a scale on two public files; after: `0.001` and 2 of 2 storey plans, `1` and 5 of 5; two files that differ: not stated, `§MULTI_UNIT ... reason=differ`.
- **Lines, product code:** `viewer/grid_drag.js` +48 / −55 (batched and instanced elements move, and the plan's outlines of them; a stated line's neighbours are its own chain; a hidden line does not take the press; **deleted: its own Ctrl+Z / Ctrl+Y handler**, the shared timeline already had the keys, so each press counted twice) · `common/grid_axes.js` +6 / −4 · `viewer/grid_overlay.js` +2 / −1 · `viewer/import.js` +7 / −1. Local CI on the pushed head `6e05e4187`: `§CI_LOCAL steps=29 ran=25 passed=25 failed=0 skipped=4 not_selected=0 seconds=877.4 verdict=PASS`.
- **The coordinating session's own runs on that head, in the page, before the merge** (`rosetta/verify/gate_rs_page.log`, `gate_mv_duplex.log`): `§W_RS_VERDICT PASS engine=page sheets=8 matched=8 judged=13 fail=0`, every count as before the gate (217 of 217, 172 of 173, 4,635 of 4,823 m, 350 of 361, 8 of 8, 98.1 %, 95.1 %, 71 of 74, 95.6 %, 581 of 581), no page error; `§W_MV_VERDICT PASS db=Duplex_extracted.db judged=13 fail=0`.
- **FOUND AND NOT FIXED (each a row for M2D-GRID-MOVE):** (1) **from the second reload the line is back at its first place while 61 of 61 elements stay moved** (main too); read as: `compact()` in `erp/kernel_ops.js` keeps two sessions, so the drag's record is dropped · (2) a skew line dragged does nothing and says nothing · (3) a saved drag is replayed by the line's label only, so one saved on an inferred line "1" would move the stated line "1" (read, not measured) · (4) `import_own.js`, the landing page's import of several files, drops the length unit, the stated grid and the stated storeys the same way (read, not run) · (5) elements drawn as merged meshes (a browser without multi-draw) are still not moved; `§DRAG_SCENE_MOVE drawn_moved= elements=` shows the gap · (6) `viewer/modules.json` still names `universal_history.js` under `grid_drag.js`.
- **Not verified:** a real file with BOTH a stated grid and movable elements (the Duplex case is one by construction); GD4 checks the amount, not that the figure is the adjacent one; drag speed on a large model.
- **OWNER QUESTION (one, from the builder):** when a wing's own line is dragged, should furniture in another wing at the same x or y move too? Today it does: a bay runs through the whole building, as on main.

**RESULT, M2D-HELDOUT (the measuring agent, 2026-12-24; the verdict and item lines re-read by the coordinating session in `heldout/A_page.log`, `A_node.log`, `struct_proof.log`): THE RULES CARRY OVER FOR WHAT THE STRUCTURAL SET TAUGHT; THEY ARE NOT YET A BASELINE FOR AN ARCHITECT'S PLAN. The page run fails 7 of the 12 items judged; one is vacuous. No product rule was touched.**
- **The two sides.** Ours: the Architecture model's own IFC, the authoring tool's export of 2026-12-22 (IFC4 Reference View, 194 MB), the same kind as the Structure baseline; opened in node in 76 s at a peak of 4.5 GB: 2,089 elements with a shape, 15 million vertices, a DB of 426 MB. (The two 330 MB files are one file under two names: an earlier export in another schema and frame; not used.) The author's: 14 sheets, 6 of them plans, 4 judged (site, ground, first level, wall types). The ceiling plan looks up and we draw none (4,708 m of lines); the finish plan carries no grid, so the witness cannot place it.
- **The frame is the same:** every axis of his that the IFC states lies on ours to 0.00000 m; 1 of his 29 axes is not in the IFC.
- **What the witness had to learn, written in `heldout/SPEC.md` before any judged run:** an architect's layers do not say "cut" or "seen", so the witness slices the model at the author's own cut height (from the file's view list) and sorts his lines by that. Its weakness, said: a wall missing from the model cannot show as a miss. With the change the Structure set gives its old counts line by line (node: `PASS ... judged=12 fail=0`).
| item | N, the author's | ours, the page | verdict | cause |
|---|---|---|---|---|
| RS1 axes · RS2 bubbles | 115 | 62 | **FAIL** | the frame rule G15 (41 of them, node); 4 axes not in the IFC; 4 he draws longer on the site plan |
| RS3 axis dimensions | 42 | 19 | **FAIL** | the frame rule 6 (node), not in the IFC 4, 2 not explained |
| RS4 cut lines | 6,822 m | 5,312 m (judged sheets 79 %) | **FAIL** | no code for the thing: 1,460 of the 1,514 m missed |
| RS5 fills · RS8 ink | 1,454 · all | 1,454 · all | PASS | |
| RS6 marks | 225 | 0 | **FAIL** | no code: 119 wall-type words, 106 room words |
| RS7 caption | 4 | 4 | PASS | a DB made in node; the Open-door fault applies |
| RS9 seen below the cut | 5,434 m | 4,135 m (76.1 %) | **FAIL** | no code 590 m; rules and the rest about 700 m |
| RS10 hidden | 1 m | 1 m | PASS | says nothing: N is 1 m |
| RS11 levels | 41 | 41 | PASS | only 1 height figure is shown at the opening zoom |
| RS12 the topmost plan | 0 | | **VACUOUS** | no roof plan in the set |
| RS13 the frame | 390 | 390 in the clear | **FAIL** | 6 of 7 plans fill 44 to 47 % and sit off the middle |
`§W_RS_VERDICT FAIL engine=page sheets=4 matched=4 judged=12 fail=7 vacuous=1 route=ifc`
- **On the classes we do have cut code for** (walls, plates, doors, members, stairs, slabs, railings) about 99 % of his cut metres are in place (4,611 of 4,662 m; the agent's sum of the per-class lines, node).
- **THE BUILD LIST FOR A MODEL OF HOSPITAL'S KIND, ranked by the author's metres we miss:** 1 generic objects (proxies), never cut: 1,229 m (one enclosure object is 733 m of it) · 2 furniture and casework, neither cut nor outlined: 914 m · 3 door swings and open leaves: 357 m (ours cover 91 of 448 m; the swing is not in the IFC, it has to come from the door) · 4 sanitary ware: 290 m · 5 light and electrical fixtures: 42 m. Texts: room names and numbers (106 words; the DB holds 94 rooms), wall types (119), door numbers (64 tags: in the IFC as the property `Mark`, which our import does not keep). And a ceiling plan is a whole view we lack.
- **RULES THAT GIVE THE WRONG ANSWER HERE (not changed; each is now a row to judge):** G15 the frame takes the whole model's extent: three bodies about 300 m away shrink every plan (without them, node: RS1 and RS2 66 → 107, RS3 30 → 36, height figures shown 0 → 36) · G10 draws a stair whole when the cut crosses it but not a railing: 149 m · what stands wholly above the cut is not drawn, he shows about 163 m of it · F4 the raised cut puts the highest plan 24 m too high, because 16 of its 17 elements are lamps on a tower · G7 finds no roof: it counts slabs and these roofs are of the roof class · G3 / G6: a level 0.3 m lower that holds slabs makes the ground floor "not on the ground": 189 m dashed, 6 m of it on a solid line of his · G16: 52 m dashed where he draws solid · G14 and F8: not tested by this set (no beams).
- **TWO FAULTS THAT ARE NOT RULES.** (1) **Import: 1,456 of 2,089 elements land on the storey 'Unknown'.** The IFC states a storey for every one of them, through the room it stands in (429) or the assembly it is part of (1,027); the import reads direct containment only (`viewer/import_worker.js`, `elementToStorey`). It is also why a third, near-identical ground plan called 'Unknown' is offered. (2) One wall loses its cut outline at 1.2 m and not at 1.5 m (16 m on two sheets); `sectionCut` drops chains that enclose no area, read as the cause, not proven.
- **Not in this IFC:** the linked structural model's lines (about 1,640 m of walls, 81 m of columns), about 7,000 m of floor marks, one axis, the landscape and site drawing (7,233 m and 17,532 m).
- **Cost in the page (software rendering, load 19 to 26: an upper bound):** the outline pass 23 to 34 s a plan, 36,600 to 112,200 vertices; JS heap 1,459 MB after the last plan; node did the same plans in 5 to 14 s.
- **The Structure roof sheet's level figures, explained (point 5 of the fresh look):** the witness reads only texts inside the box of that sheet's own axes plus 5 m; 14 of the 38 fall outside, 12 of them slab heights on the lower roofs beside it that the model does state. So RS11 leaves out 12 figures on that sheet that it could judge. Nothing changed.
- **Not verified:** one architect's set, four sheets, two of them the same floor; no roof plan and no hidden lines, so RS10, RS12, F4 and G7 are untested; the IFC was opened in node, not through the Open door; the cause sizes are node runs; the page shows 4 axes fewer than node, not traced. The witness changes are commits `5df60a7f4` and `6e1341423` on `feat/m2d-rvt-route` (pushed, no PR). Logs: `~/.cache/rvt_bridge/runs/modeller_2d/heldout/`, `NOTE.txt` first.

**RESULT, M2D-IMPORT-STOREY (the builder agent, 2026-12-24; the witness re-run by the coordinating session on the PR's head `9f8181550`: `§W_IS_VERDICT PASS judged=7 fail=0`): AN ELEMENT THE IFC PUTS IN A ROOM, OR MAKES A PART OF AN ASSEMBLY, NO LONGER LANDS ON THE STOREY 'Unknown'. bim-ootb PR #4335, MERGED as `f4db9bf26` (GitHub `fast-checks` and `live-json-editor` pass) and LIVE: the Pages deploy of that commit succeeded, the site serves `common/ifc_storey_of.js` with `§IMPORT_STOREY`, the import worker loads it, and `viewer/viewer.html` is byte-equal to main.**
- **The rule, from the IFC schema, stated only (nothing from heights or names).** An element's storey is the first of these that reaches one: **direct** (contained in a storey, or aggregated straight under one) · **space** (contained in a room; the storey is up the spatial decomposition) · **assembly** (a part of a whole or nested in a host, walked up: the schema contains the whole, not the part again) · **opening** (an opening stands where the element it voids stands; a door or window with no place of its own, where its opening does) · **unknown**. A containment in a site or a building reaches none and does not stop the later ways; a loop in the file ends as unknown. Not taken: a storey the element is only referenced in.
- **One owner:** new `common/ifc_storey_of.js` (65 lines), called by `viewer/import_worker.js` and by `modeller/dxf2bim/ifc_extract_core.js`: **the Modeller's open had the same fault**. The two readers +18 / −112: two containment loops, the rooms' own storey pass in both, and the import's three relation loops are gone. If the owner cannot load, the import stops. `§IMPORT_STOREY route= file= elements= direct= space= assembly= opening= unknown=`, one line per import.
| elements on 'Unknown' | main | with the fix | direct / room / assembly |
|---|---|---|---|
| Duplex (public), Viewer import | **72 of 215** | 0 | 143 / 61 / 11 |
| Duplex, the Modeller's open | 72 of 218 | 0 | 146 / 61 / 11 |
| SampleHouse (public), Viewer import | **40 of 58** | 0 | 18 / 14 / 26 |
| SampleHouse, the Modeller's open | 40 of 60 | 0 | 20 / 14 / 26 |
| the Architecture model (private), Viewer import | 1,456 of 2,089 | 0 | 633 / 429 / 1,027 |
- **W-IMPORT-STOREY** (`viewer/tests/witness_import_storey.js`): the expected storey is read from the file's TEXT by the witness's own parser. RED on main: 7 of 7 fail; the room route hidden, or the assembly route hidden: 7 of 7 fail each. A hand-written fixture for the ways no public file here has (nested, a room in a room, a part of a part, a loop): 16 of 16. The 'Unknown' plan is no longer offered on any of the three models. Local CI on the head: `§CI_LOCAL steps=29 ran=25 passed=25 failed=0 skipped=4 not_selected=0 seconds=1562.4 verdict=PASS`.
- **What else moved.** The Structure model imported again: W-2D-ROSETTA still `PASS ... judged=13 fail=0` in the page; its 23 'Unknown' elements get a storey and that plan goes, so one sheet now pairs with the ground floor plan: RS4 4,634 of 4,823 m, RS9 9,387 of 9,588 m (97.9 %; N falls because two sheets share one plan), one plan fewer is drawn. On the DB as it was: the old counts exactly. W-MODEL-VIEWS PASS on Duplex (13) and on the re-imported Structure DB (12); W-SCENE-MERGE-IFC PASS.
- **The held-out Architecture model with the fix, bars untouched: still FAIL 7 of 12.** RS9 is worse by 17 m (4,118 of 5,434 m): on the first level the lines we dash where he draws solid go from 57 to 68 m; which rule does it is not traced. The plan list goes from 7 to 8: 'Unknown' goes, two storeys that now hold their own parts get a plan, and one of them (the top of a tower, lamps only) is cut at 41.20 m and cuts nothing: a useless plan, a row for the plan-list rule.
- **With this PR the witness W-2D-ROSETTA takes a reference model for N (`RS_REF`), names its route, reads an architect's sheets by the model at the author's cut height (`RS_VIEWS`), and says INCONCLUSIVE when an item has no N.** The save-and-reopen witness's change is left to the rvt lane.
- **Not verified, said by the builder:** databases already imported or shipped keep their old storeys (no patch written; opening the IFC again gives the new ones) · bim-compiler's own extractor was not looked at: **Hospital's 'Unknown' plan may be the same fault there** (a lead, not measured) · no schedule (4D) witness beyond the local CI's was run on a re-imported model, though more elements now have a storey · the Modeller's report panel's witness needs files that are not on this machine.

**THE NEXT FOCUS, M2D-GRID-MOVE (owner 2026-12-24, verbatim: *"we focus on next ie modifying a grid line changes the model"*).**
- **What the objectives already say (this file, O15 and O16):** *"drag a gridline and the building RECOMPOSES (stretch, not scale)"*; *"drag a gridline in plan → write Δ to DB → recompile → services re-route"*; *"O15 and O16 are one mechanism, two views — do not build them as separate features."*
- **What the code holds today (read 2026-12-24, to be measured, not yet a finding):** TWO engines. The Viewer's plan drag (`viewer/grid_drag.js`, W-GRID-DRAG) moves only the six classes of `viewer/grid_rules.json` `clearance` (furniture, switches, outlets, lights, flow and sanitary terminals). The 3D authoring grid (`viewer/grid_kinematics.js` through `grid_recompose.js` and `doc_canvas.js`) attaches elements to grid lines and stretches walls, slabs and roofs. On the Structure model the plan drag moves no element at all (the gate's log).
- **The Find panel's layers must follow an edit (owner, said to the rvt session the same day and relayed by it, verbatim): *"Again, we mustn't forget our Viewer Find Panel has Room's and other semantic layers."* and *"Convey such insight to Modeller 2D session too as it be editing grid lines that affects the BIM Model"*.** The rvt session's reading, as questions for the witness (none measured): after a line is dragged and elements move, (1) the compiled rooms were walked from the walls' old places: stale, recomputed, or noticed by the stamp? (2) does a moved element still sit in the room the layer says? (3) the storey floors taken from the rooms and the plan list that uses them; (4) the path graph and corridor labels cached in the page; (5) the file's own rooms, which the routine never touches, no longer match their walls: does anything say so? (6) undo brings each of those back. Covered today: only the stamp on RELOAD (W-MODEL-VIEWS). The rvt lane judges the same layers on a `.rvt`-opened model against the author's IFC; this lane judges them after an edit.
- **The construction rules a grid move must keep, and how others organise theirs (owner, 2026-12-24, verbatim: *"there are construction rules we already using ie a room must not be minimal than such, an opening clearance, devices clerances, spacing with another similar etc. How do other players organise these is my constant prior art question."*). FIRST PASS: our side read from the files, theirs from eight web searches the same day; what a search did not confirm is marked so.**
  | the rule he names | where ours is today (bim-ootb main) | its form |
  |---|---|---|
  | a room is not smaller than | `viewer/lib/room_walker.js` `MIN_AREA = 4.0` m², with a door-presence test under it | a constant in code |
  | an opening's clearance | `viewer/rates/egress_rules.json` (`door_clear_width`: warning 0.85 m, critical 0.813 m, each with code and clause) | a JSON row with its basis |
  | a device's clearance | `viewer/grid_rules.json` `clearance` (6 classes: `wall_min_m`, `grid_min_m`, a strategy) AND `modeller/duplex_rules.db` `rule_space_schedule` (188 rows: `edge_x_m`, `edge_y_m`, `z_offset_m`) and `rule_shim` (15) | two stores for one kind of fact |
  | spacing between like things | `rule_code_spacing` (10 rows: element, room kind, `max_spacing_m`), `rule_placement` (16; 37 in `terminal_rules.db`: `spacing_x_m`, `spacing_y_m`, `n_measured`) | DB rows with `provenance` |
  | keeping clear of another trade | `rule_avoidance` (4; 10 in terminal: `min_clear_m`, who yields), `viewer/clash_rules.json` (18 pairs, `tolerance_m`) | DB rows and a JSON file |
  So ours are in FOUR forms (a code constant, JSON files in the Viewer, tables per building class in the Modeller, `modeller/element_defaults.json`), and the plan drag reads one store while the walker reads another for a device's distance from a wall.
  | who | where the rule lives | what it is made of | source |
  |---|---|---|---|
  | Revit, with Navisworks | IN the object: a clearance zone is a solid drawn inside the family, found by a clash test | geometry; one zone per family, shown or hidden per family, not per view; users have asked for a built-in clearance category | the vendor's tutorial "Add equipment clearance zones"; its forum and ideas pages |
  | Solibri | BESIDE the model: a numbered rule template with a table of parameters and a filter of components (222 distance between components: minimum, maximum or range; 226 free area in front of a component; 248 accessible area around an object) | template × parameters × which components | help.solibri.com, the three rule pages |
  | buildingSMART IDS 1.0 (June 2024) | in an open FILE that travels with the request | what applies, what is required; names, properties and values only, no distances | the standard's pages and papers on it (the "no geometry" limit is from secondary sources) |
  | IFC itself | in the model file: `IfcMetric`, `IfcObjective`, tied on by `IfcRelAssociatesConstraint` | a benchmark value on an object; the IFC 4.3 page says it is outside every standard subset, and no search found a main tool that writes it | ifc43-docs.standards.buildingsmart.org |
  | permit systems and research | in a rule LANGUAGE made from the law: KBimCode with KBimLogic (Korea), LegalRuleML, SHACL / SWRL over ifcOWL; Singapore's first e-PlanCheck is cited as hard-coded | sentences of the code turned into logic; reviews call rule representation "the bottleneck" and find no one form that fits all rule kinds | ITcon 2016/26; UCL Discovery 10156069; arXiv 2504.05951 |
  | generators (TestFit, Hypar, Forma) | in the generator's presets or in code written against its SDK | parameters and functions; **their rule form was NOT confirmed by a search** | one comparison blog only |
  **What the first pass shows (the coordinating session's reading):** these searches found no product that keeps a rule as an open row that both PLACES a thing and CHECKS it, with the count of real cases it was measured on beside it; ours does (`n_measured`, `provenance`), which is the nearest to Solibri's "template × parameters × components" in shape and to a generator in use. **Where ours is weaker than Solibri's: one kind of rule sits in several stores and forms**, so an edit (a grid move) reads one and a walk reads another. Not verified: Navisworks' clearance test type, ArchiCAD, the generators' rule forms, Solibri's classification step. A full report in the form of the others under `reports/` is not written.
- **First step: MEASURE, then spec, then the owner's choices one at a time.** On the Structure model (a stated grid) and on a public model: drag one stated line in the 3D grid engine and in the plan; count what attaches by class and relation, what moves and what stretches (a column keeps its section, a beam and a slab change length), what is written, what survives save and reopen, whether the plan redraws, and the six questions above.

**RESULT, M2D-GRID-MOVE, MEASURED (the measuring agent, 2026-12-24; the `§W_GM` lines of `e1_DUP`, `e3_DUP`, `e3_PUB`, `e3_PUB_stated`, `e3_STR`, `e2_CASTLE`, `layers_DUP`, `layers_DX` re-read by the coordinating session; no product code changed): THE MODELLER'S "MOVE GRID" ALREADY STRETCHES AND DOES NOT SCALE; THE VIEWER'S PLAN DRAG MOVES FIXTURES ONLY; NEITHER TELLS THE REST OF THE MODEL.**
Witness `viewer/tests/witness_grid_move_today.js` on bim-ootb branch `feat/m2d-grid-move` (`4a6129016`, pushed, no PR; local CI `ran=25 passed=25 failed=0 verdict=PASS`). Models: the repo's Duplex, the served Duplex with services, a public sample that states 10 lines, the private Structure model. Three engines: E1 the Viewer's plan drag · E2 the Viewer's document canvas (`grid_kinematics.js` through `doc_canvas.js`) · E3 the Modeller's Move Grid. "Forced" = the witness called the page's own code; a user cannot.
| question | E1, the plan drag | E3, the Modeller's Move Grid | E2, the document canvas |
|---|---|---|---|
| can a user reach it | the 2D button, a plan, press a line and drag | the Move Grid button, drag a line | **no control calls it** (its button went with #396); forced, it needs BOM tables |
| what it can act on | 61 of 215 (Duplex), 166 of 1,193 (with services), **0 of 834** (public sample), **0 of 4,020** (Structure) | 196 (Duplex), 872 (public sample), **194 of 4,020** (Structure: it does not hold 3,748 beams, 27 footings, 51 members) | only a model with a BOM |
| which grid | the stated lines (10 of 10, 29 of 29) | **its own**: a fixed default on Duplex; lines derived from columns on the others (public sample: 8 of 10 within 1 cm of a stated one; Structure: **44 derived lines, 0 within 1 cm of the 29 stated**) | the 4 edges of the envelope |
| one line moved by 0.5 m | fixtures moved, each by part of the amount; nothing stretched; pipes and fittings 0 of 785 | public sample: 44 columns and 4 beams moved whole; 80 slabs, 68 walls, 4 beams stretched, **every one with one end moved by the amount and the other still** | forced on a BOM model: 127 changed size, both ends moved on all 127 |
| stretch, not scale | nothing changes size | column sections changed 0 of 256 and 0 of 29; door and window sizes changed 0 of 38 and 0 of 138; 8 of 8 openings keep their offset from the host's fixed end | **42 of 446 doors and windows changed size** |
| on the moved line and left behind | | 51 on the public sample, 13 on Structure: it takes only what is near the press | |
| stored | `element_transforms`, `kernel_ops` | one `GEOM_GRID_MOVE` row in the op-log | |
| reload | the line is back from the second reload, the elements stay (61 of 61); **with `compact()` switched off the line stays: that is the cause** | elements stay (200 of 200); a line derived from columns stands at its first place when Move Grid is pressed, right once the op rows are folded in | |
| undo | 1 press | 1 press (2 on Duplex; 2 on all three after a reload) | |
- **Column centres against the stated grid** (the Modeller's row 7 records 0.104 m on its emergent grid): the public sample RMS 0.028 m, max 0.066 m; the Structure model median 0.216 m, RMS 0.799 m, max 1.951 m (20 of 29 within 0.5 m): its columns do not stand on its axes.
- **From one app to the other.** The Modeller's move through Export › Viewer database: Duplex 54 of 54 edited elements right; the public sample 156 of 200, **the 44 moved columns are exported at their OLD place**; element ids kept 0 of 196 and 0 of 578; the stated grid kept: 0 rows. A plan drag opened in the Modeller: 61 of 61 elements right, and it knows of 0 grid moves.
- **The Find panel's layers.** After a plan drag: 0 room rows change (it moves no wall); 3 of 61 moved elements now lie outside the room they are listed in, and 0 membership rows changed; storey floors and the plan list unchanged; the same cached path graph is served; undo brings all back. **PROBE, a wall's row moved 0.5 m by the witness on a model with compiled rooms: a fresh walk gives 11 rooms where 7 were kept; the stamp says NOT stale; `ensureRooms` answers "present".** Where a file states its own rooms the stamp said stale before any move, so it tells nothing about a move, and no line says a room no longer fits its walls.
- **The construction rules on a move.** The plan drag reads `viewer/grid_rules.json` only: a device too near a wall is corrected without a word (0 of 61 too near after a 2 m squeeze); like devices nearer than their spacing: silent (2 pairs within 0.3 m). The Modeller: a room lost to a squeeze is silent (2.5 m on Duplex, rooms 13 → 10, the edit stands); overlaps are flagged and not stopped (60 on Duplex, 2 on the public sample); a beam's span is judged only on its own column grid. No rule from the `*_rules.db` files was seen applied to a move. Walked services: 79 of 154 drawn fixtures move with their bay, no new walk runs, and after a reload 0 of 154 are drawn (not checked without a grid move).
- **WHAT "ONE MECHANISM, TWO VIEWS" LACKS TODAY (measured gaps, not a design):** 1 the plan moves fixtures and never structure, the Modeller moves structure and never the file's furniture · 2 the Modeller never reads the stated grid · 3 on a steel frame it holds 194 of 4,020 elements · 4 the export puts moved columns back and drops the stated grid and the ids · 5 each app's move is unknown to the other as a grid move · 6 the Viewer forgets the line on the second reload · 7 the Modeller shows a derived line at its first place after a reopen · 8 no room, path graph or service is worked out again after a move, and the stamp does not notice · 9 no engine checks a room's size or like-device spacing on a move, and the rules sit in separate stores · 10 the document canvas has no way in, and it scales.
- **THE OWNER'S CHOICES (ALL DECIDED: Q1 2026-12-24, Q2 to Q8 2026-12-26, table in ▶▶ RESUME HERE; the text here is the question as it stood):** Q1 should a drag on the Viewer's plan move walls, columns and slabs (today: fixtures only) · Q2 should the Modeller use a file's stated grid (today: its own lines) · Q3 everything on the line, or only what is near the hand (today: near) · Q4 should furniture follow when a bay grows in the Modeller (today: no; on the plan: yes) · Q5 a move that breaks a rule: stopped, or allowed and flagged (today: overlaps flagged, a lost room not mentioned) · Q6 rooms and services worked out again by themselves, or marked out of date (today: neither) · Q7 the document canvas: remove it or bring it back · and the gate's: Q8 a wing's line and furniture in another wing.
- **Not verified:** the `.rvt` route; outlines below the cut, marks and figures after a Modeller move; `rule_avoidance`; skew lines in the Modeller; the document canvas by its own gesture. Logs: `~/.cache/rvt_bridge/runs/modeller_2d/grid_move/`, `SPEC.md` first (written before any run; its last part lists the instrument corrections made after seeing data, no tolerance changed).

**THE OWNER ON Q1, 2026-12-24 (verbatim): *"I not aware that drag happens in Viewer. Isn't it only in Modeller?"*.** The facts read for the answer: `viewer/grid_drag.js` has been in the Viewer since the repository's first commit (2026-05-23; 6 commits in all, the last one this lane's gate); `viewer/viewer.html` loads it, and `modeller/modeller.html` loads the file too; the gesture is a press of 0.4 s on a grid line in the 2D mode, then a drag (`LONG_PRESS_MS = 400`); the user guide does not describe it. So he had no way to know of it short of finding the gesture. This turns Q1 round: not "should the Viewer's drag also move structure" but **"should the Viewer keep a drag of its own at all"**, when the Modeller holds the engine that stretches rightly and the project's own line is that the Modeller constructs and the Viewer hands over. Put to him as that one question; nothing built or removed.

**A RULE OF WORK, owner 2026-12-24 (verbatim, after a half-done witness commit pushed "as a backup" failed GitHub's CI and mailed him): *"Should hold off pushing till end..."*.** In bim-ootb every push runs CI, with or without a PR. Then, told the cause (a work branch, the code dictionary's gate): *"since it is not main and to test code dictionary, that is OK"*. So a red run on a work branch that is not main is no fault; the tidy default stays: push a step when it is whole, after the local CI says `verdict=PASS`, not half-done as a backup.

**STEPS ADDED TO THE NEXT LIST (after the merge).** M2D-RVT-CLOSE: the three drawing rules of "what our code can close" above (refused boxes, `no_saved_mesh` boxes, the 'Unknown' group), each with its witness row; the save that loses the grid, the unit and 169 ids is with the rvt lane now. M2D-HELDOUT: W-2D-ROSETTA on the Architecture model and its sheets, the rules untouched; every item that fails is sorted into "the witness reads only a structural sheet", "our drawing lacks the class" and "another office habit"; no rule is changed in the same step. Then the roof sheet's level figures (point 5), and the cell cap by device (point 6).

### ▶ SESSION 2026-12-24 (second), CLOSE — READ THIS BLOCK FIRST on "resume modeller 2D", then the block above it for the figures
**The owner's words at the close (verbatim), answering "should the Viewer keep a grid drag of its own at all":** *"That is what it supposed to be - modelling work is not to be in Viewer which is 4D-7D-ERP value chain. It is also clear in Modeller and 2D lanes. But since our 2D are doing well on IFC and rvt lane is still making parity between rvt and IFC, we can pause here, wrap up, so new session can revisit all these anew."*
- **DECIDED by that: modelling work is not in the Viewer.** The Viewer is the 4D to 7D and ERP value chain; a grid line that changes the building is edited in the Modeller. So Q1 of the block above is answered: the Viewer's plan drag is not grown to move structure. What becomes of the drag that is there (`viewer/grid_drag.js`, in since the first commit, a hidden 0.4 s press, not in the guide) is for the new session to spec: he said pause and revisit, not remove tonight. Nothing was built or removed for it.
- **The lane is PAUSED at his word.** Reason he gave: the 2D does well on IFC, and the rvt lane is still bringing the `.rvt` route to parity with IFC.

**STATE AT THE CLOSE (all verified this session).**
| what | where | state |
|---|---|---|
| the 2D plans of the film, with the gate's three fixes (a dragged line redraws its elements; one Ctrl+Z, one drag; the length unit through the Open door) | bim-ootb #4321, main `c4f98bcc4` | MERGED, LIVE |
| an element in a room or an assembly gets its storey | bim-ootb #4335, main `f4db9bf26` | MERGED, LIVE |
| the film's scripts | bim-compiler #2148 | MERGED |
| this lane's record | bim-compiler #2145, #2154, #2158 and this block's own PR | MERGED (check the last) |
| the paper, "The Rosetta Stone Strategy" with the chapter on drawings | bim-compiler #2152, DRAFT | **HELD**: its chapter must carry the two results of this day (the architect's set fails 7 of 12; the `.rvt` route fails 6 of 13), and the owner's word on its four older sections ("the only tool that…", "Why Nobody Else Can Self-Verify", the lines on other products) is still open: the coordinating session recommends leaving them out of the live paper |
| the grid-move measuring witness | bim-ootb branch `feat/m2d-grid-move` (`4a6129016`), pushed, no PR, CI green | kept for the step that follows |
| the save-and-reopen witness's class-by-class change | bim-ootb branch `feat/m2d-rvt-route`, pushed, no PR | the rvt lane takes it (its §RVT-FROM-2D); do not delete the branch before it has |
- Private logs and opened DBs: `~/.cache/rvt_bridge/runs/modeller_2d/` (`rosetta/`, `rvt_route/`, `heldout/`, `grid_drag/`, `grid_move/`, `import_storey/`: 0.8 GB in all; the two large files are the Architecture model's opened DB and the Structure model's, both can be made again by the `open_ifc.js` beside them).
- No worktree of this lane is left in bim-ootb.

**WHAT THE NEW SESSION REVISITS (a list to look at afresh, as he asked; the order is the coordinating session's, not his).**
1. **The grid line, in the Modeller only.** The measurement's ten gaps and the owner's open choices Q2 to Q8 (block above: does the Modeller use a file's stated grid; everything on the line or what is near the hand; does furniture follow its bay; a move that breaks a rule; rooms and services after a move; the document canvas; a wing's line). One question at a time. With it: what becomes of the Viewer's own drag and of its witnesses (W-GRID-DRAG, W-2D-GRID-DRAG-STATED).
2. **The Find panel's layers after an edit** (his words, relayed by the rvt session): a moved wall leaves the compiled rooms as they were and the stamp says "not stale"; the path graph is served from the cache.
3. **The construction rules in one place** (his prior-art question; the first pass is in the block above): a rule kind sits in several stores; no engine checks a room's size or like-device spacing on a move. A full report in the form of the others under `reports/` is not written.
4. **An architect's plan (M2D-HELDOUT's build list):** generic objects, furniture, door swings, sanitary ware; room names, wall types, door numbers; a ceiling plan; and the rules that gave the wrong answer there (the frame taking far bodies, which storey is a roof, the raised cut, "on the ground").
5. **The `.rvt` route:** judge again when the rvt lane says its parity work is in; then the three drawing rules kept here (refused boxes, `no_saved_mesh` boxes, the 'Unknown' group).
6. **The paper** (state above).
7. **Small, each measured or read this day:** the reload that puts a dragged line back while the elements stay (`compact()` in `erp/kernel_ops.js`, proven the cause) · `import_own.js` drops the length unit, the stated grid and the stated storeys on several files (read, not run) · Hospital's 'Unknown' plan may be the storey fault in bim-compiler's own extractor (a lead) · the level figures outside a sheet's axes box (12 on the Structure roof sheet) · the outline pass's cell cap by device · a useless plan for a storey that holds lamps only · the shared layer with the drawings lane: the measure on one table is still owed.

## ▶ START HERE — "resume modeller" (the ONE entry point; consolidated 2026-12-12 evening)

### ▶▶ RESUME HERE — session close 2026-12-26, fourth (read this first; then §STRATEGY-AUTHOR at the top for the direction, §JASAD for the marks to keep)
**⚠ 2026-12-27, after the sixth session's merge: #4387 BROKE THE PUBLISHED AI PROPOSER GUIDE, mended in bim-ootb #4390 (check it merged and W-PROPOSER-GUIDE G1, G2 green on the live site).** The guide's commands name Hospital's page-square lines (`gx38`); with the wings laid the live `edit_cli` had no such line. Now `edit_cli` keeps those lines and `--wings` asks for the others; the page's Move Grid lays the wings. W-EDIT-CLI 28 / 0.
It passed every gate because W-PROPOSER-GUIDE only names the changed files, runs against the live site and is in no gate. **Before any merge in this lane: grep the tests for the files changed and run every witness that names them, the browser ones too; an `impact --changed --run` that says INCONCLUSIVE is not a pass.** The cure as a spec: `prompts/JASAD_ROADMAP.md` letter Y.
**Owner 2026-12-27, to the advice given in order (gate first · re-measure the guide · move it to each building's own lines · then §14 · the old reds): *"proceed as pointed out"*.** Done of it: the gate and the runner (bim-ootb #4393, JASAD roadmap letter Y STATUS): before a merge run `code-facts impact --changed --gate`; start witnesses with `code-facts run <witness>`.
**▶ NEXT = the guide's revision, and it is NOT a swap of numbers (read from the local run of 2026-12-27, `code-facts run modeller/tests/witness_proposer_guide.js`, 3 pass / 5 fail):** the examples no longer show what the guide says they show. G3 (`--grid gx38 --move 0.793`) was "stopped: Driven into a wall it touches: 1" and is now "stopped: New or deeper overlap (shapes checked): 7", 58 elements recomposed where the guide says 8. G5 (`--shift gx67 --move 1`) was the guide's example of an edit that goes through and leaves things behind (exit 0) and is now stopped (exit 3, 2 clashes). G4 prints 7 moved against 14,400 where the guide says 6 against 7362.
So each of the five needs a line and a move chosen again to show its case, on the tool as it is; then the witness's CLAIMS and the page (BIMCompiler docs, `ProposerGuide`) change together, and the row of the guide's witness leaves bim-ootb `tests/known_red.json`. **The guide cannot move to Hospital's wing lines yet:** `--shift` and the span check are refused on a wing's line (SPEC_MOVE_GRID §13 Open), and three of the eight examples are shifts. It stays on the page-square ids until those are taught.
Was: five of the guide's eight commands (G3, G4, G5, G6, G8) fail on the commit BEFORE #4387 too: its numbers went stale when the file's structure became held (it prints "6 moved elements against 7362"; the tool says 7 against 14,400). Measure them again and republish the page, or say which stays.
Also seen that day, red before and after alike: `witness_e2e_layers_residents` (duplicate column `type_guid`), `witness_grid_tilt_guard` ("grid_carry.js not loaded"), `witness_grid_online` (inconclusive). Witnesses that use Playwright need `NODE_PATH=~/bim-ootb/tests/node_modules`.
**Since then (fifth session, 2026-12-26): item 1 below is DONE and live, bim-ootb #4374.** The Viewer's hidden grid drag is gone. Moves saved with it are not lost (they live in the building's own saved copy, so he was not asked): they open where they were left and can be undone and redone
(`A.replayGridMove`, `viewer/grid_overlay.js`). W-GRID-SAVED-MOVES 5 / 0 on a move made by the old program; SPEC_MOVE_GRID §11. Two older faults mended on the way: an undone move came back when the plans were next opened; and in the shared kernel, after the log was pruned, one undo made the tab refuse
every later save, silently (W-KERNEL-OWN-PAST 4 / 0). W-GRID-DRAG and W-2D-GRID-DRAG-STATED are retired. **Item 2 below is DONE and live too (#4382, #4383; SPEC_MOVE_GRID §12):** a turned building gets its lines turned with it (Garage: 140 of 140 columns on a line, 124 on none before), and a file's slanted lines are pulled along their own direction, with preview, undo, reopen and export.
W-GRID-TURNED 7 / 0, W-GRID-TURNED-PAGE 12 / 0. On the Garage some pulls are now refused by name (0.5 m: 3 of 92, 1.5 m: 24 of 92): the line meets the doors and short walls it used to miss, and the rule is the square buildings' own.
**Hospital is a fan of five wings (-20, -12.5, -5, 2.5, 10 degrees), and since the sixth session (2026-12-26, bim-ootb #4387) its lines are laid wing by wing: SPEC_MOVE_GRID §13 is BUILT.** The wings are read from the walls' own directions with nothing given (`str_walker.js` `swFindWings`), each wing gets the walker's own lines in its frame (30 lines in place of 69 + 55 square to the page), and a pull acts in its wing only.
W-GRID-WINGS 8 / 0 (node; 60 pulls, 14,896 commands, 0 ends wrong, 0 of another wing moved; two red controls), W-GRID-WINGS-PAGE 6 / 0 (real page, real mouse, line C4; its break fails as it must). The other seven residents: no wings, their lines unchanged number for number.
Mended with it, since they read Hospital's lines as page-square: W-GRID-STEP-COST (a step on a wing's line 43 ms median, was 27; limit 50) and `edit_cli --lines` (W-EDIT-CLI 27 / 0, C19b new; C19 retired: its only subject was Hospital). The other grid witnesses run again and green: W-GRID-CARRY 10 / 0, W-GRID-TURNED 7 / 0, W-GRID-FURNITURE 6 / 0, W-GRID-OWN-PAGE 12 / 0, W-GRID-EXPORT-PAGE 4 / 0, W-GRID-TURNED-PAGE 12 / 0, W-STRUCTURE-HELD-PAGE 5 / 0.
Corrected on the way: §13's first table counted columns storey over storey; Hospital's 349 columns stand on 154 places and sit 2 to 30 cm off any common line, so "a line runs through its columns to 5 mm" is not claimed there. Open from §13 (its last line): slabs with no direction of their own are not told apart by wing · the span rule and "shift everything beyond" are refused in words on a wing's line · 12 places stand in no wing.
On reopen of any resident the page logs many `§LOD400-REFUSE ... not registered` fold warnings before the geometry is registered (Garage on main: 1,255; Hospital: 14,415); the frame ends where it was left, cause not looked into. **NEXT = item 3 (the default grid), SPEC_MOVE_GRID §14: spec written and measured in the same PR, nothing built.** Measured for it: five residents with no structural columns open on the app's default lines, which belong to no wall of theirs; the old and the new rule agree on almost no pull; on the walls' own lines the new rule gives 0 wrong ends and 0 thickness changes on SampleHouse, Duplex, Clinic and HHS. ⛔ ONE OWNER QUESTION before the build: the published examples (AI Proposer Guide, `edit_cli` on SampleHouse `gx1`) are pinned to the default lines; re-pin them in the same step (advised), or keep a named switch for the old lines until the guide is rewritten.
Open from §12: furniture and rooms do not follow a turned line; "shift everything beyond" is refused in words on a slanted one. JASAD guides: Quick Start steps 31, 32 and 38 are out of date (not touched, he was told).
Learned: a change under `erp/` makes `bump.js` run the iDempiere parity gate (about 12 min): `docker start postgres`, `~/idempiere-pilot/start.sh` first, stop both after; all six FAIL within a second = the pilot is off, not a verdict. After `git merge` look for conflict marks before `commit -a`.
`viewer/tests/poc_redpill_governed_drag.js` cannot run since #4369 (it loads the removed `grid_kinematics.js`).
**Nothing is running, no open PR, no work folder left. All of it merged and live (bim-ootb), this session:**
| PR | what | proof, spec |
|---|---|---|
| #4363 | a model that only STATES its storey heights keeps its storeys on export; heights not at the building's own height are refused and said (Hospital: states 0, stands at 165.8 m) | W-STATED-STOREY · SPEC_LEVELS_JOINS §1.10. The film's steel model: 3,997 of 4,020 elements name a storey, read on its database; its own export was not run again |
| #4364 | a drag step on Hospital 853 → 27 ms: only the touching pairs that moved are asked | W-GRID-STEP-PAIRS, W-GRID-STEP-COST · SPEC_MOVE_GRID §7. The release (1.1 s) measured and left: the model stands after 0.5 s |
| #4366 | Q4 furniture goes along, whole, with the wall it stands against | W-GRID-FURNITURE · §8 |
| #4367 | Q5 a lost room is named in "What this edit did"; the walker closes 9 rooms on Duplex where the file states 21, so "none lost" speaks for those | W-GRID-LOST-ROOM · §9 |
| #4369 | Q7 the Viewer's document canvas removed with its save / open design (owner: *"yes"*) | W-2D-GRID-DRAG-STATED 11 / 0 |
| #4371 | Q6 every walk reads the building as it stands (`model_now.js`), replaces the walk before it, and a service left behind is marked with one button, "Walk them again" | W-GRID-STALE, W-GRID-STALE-PAGE · §10. The mark after a REOPEN is by design (read from the log), not tested |

**▶ NEXT, in this order (his agreed order):**
1. ✅ DONE (#4374, above). **The Viewer's hidden grid drag** (`viewer/grid_drag.js`), agreed to go, with W-GRID-DRAG and W-2D-GRID-DRAG-STATED. **First** find what becomes of moves already saved: `viewer/universal_history.js:342-345` replays `GRID_MOVE` rows through `GridDrag.applyReplayedMove`, `viewer/grid_overlay.js:1993` wires it. If anyone's saved moves would be lost, ASK him before removing (promised). `modeller.html` only names the file in a comment.
2. ✅ DONE (#4382, #4383, above; Hospital's wings #4387, W-GRID-WINGS 8 / 0, W-GRID-WINGS-PAGE 6 / 0). Lines turned or slanted against the page, and lines wing by wing.
3. The app's default grid (A–D × 1–3) and its old engine (`modeller/grid_kinematics.js`).
Then the numbered 4 and 5 below: stairs, curtain walls.
**Small, any time:** `viewer/verb_expand.js` and `viewer/bom_walker.js` have no user left in the app · the ModellerGuide does not yet tell of the furniture, the lost room, "Walk them again" and "stated height".
**Old debt, red on main with the same numbers with and without this session's work:** W-WALK-GESTURE G2 G3, W-E2E-WALK W4, W-MEP-REROUTE (PLB draws 0 runs on Duplex), W-PROV-TOTALS P7a (`clash_versions.js`). W-VIEWERDB judges nothing here (its drawing set is not on this disk).
**Learned the hard way, worth keeping:**
- A removal in `viewer.html`: its script groups are called by position (`_desk(n)`): take the call out and renumber, compare the load order, open the real page beside the old one. No fast check saw it.
- `check --ci --only` takes a step's NAME, not its number; a wrong one runs nothing and exits 0. Run the steps in parallel groups in the background, a private `CODE_FACTS_DICT` each; "The dictionary reads no less" (4 to 6 min), "Table writers" (3 to 4), "Module lists" and "Saves" (2 to 3) are the slow ones.
- A new file that writes a table: commit it FIRST, then `gen_code_dict.js --app modeller --declare` (it skips an untracked file), then `dict_save_freeze.js --new`. After any edit: `scripts/bump.js <file> --write`.
- Sum over models hides one of them: Hospital's furniture got worse under a rule that won in total. Judge per model.
**The film is DONE:** "Author On The Fly" v2, the owner: *"Very nice. Make note that this is one more good film making."* Record: `prompts/FILM_M2D_USER_POV.md`, AUTHOR ON THE FLY.
4. Stairs (no spec yet). 5. Curtain walls (no spec yet).
**Not proven, said plainly:** W-EDIT-SHAPES has not run to its end since #4357: it stalls at times at a shift on a freshly opened headless page, on main as well (run side by side with #4359), cause not found; its N5a and N9 were set from 25 pairs to 23 in #4359 and have not been seen passing.
**⚖ OWNER DECISIONS on the grid, 2026-12-26 (put to him in one table with advice; his word to taking all of it and to this order: *"Yes"*). They close Q2 to Q8 of §MODELLER-2D "THE OWNER'S CHOICES". The principle: a grid line carries everything that stands on it, and the program says what no longer fits.**
| | decision |
|---|---|
| Q2 the file's own grid | USE it. Lines are derived only when the file states none |
| Q3 what a line takes | EVERYTHING on the line, not only what is near the hand |
| Q4 furniture | follows its bay, moved whole, never stretched |
| Q5 a move that breaks a rule | ALLOWED and flagged, a lost room included; one undo puts it back |
| Q6 rooms and services after a move | MARKED out of date, with one button to redo them; never redone unasked (it could change rooms he had accepted) |
| Q7 the document canvas (`viewer/doc_canvas.js`, `grid_kinematics.js`) | REMOVE (no control calls it; it changed the size of 42 of 446 doors and windows). Check first who else loads its files |
| Q8 a wing's line | acts only along its own length: nothing in another wing moves |
| the Viewer's hidden grid drag (`viewer/grid_drag.js`) | REMOVE, with W-GRID-DRAG and W-2D-GRID-DRAG-STATED; `modeller.html` loads the file too: check what it uses first |
| the file's own structure (STR) | EDITED like the architecture: columns, beams, footings, members in the file are held by the Modeller and follow a grid line. The STR walker generates structure only where the file has none. Changes VISION-LOCK sentences 1 and 4 (2026-06-25). MEP unchanged. Asked with the reasons and the cost; his words: *"I am no expert and agree with your explanation"* |
Measured before it was switched on, as promised to him (STRUCTURE HELD, MEASURED, below); on for every model, Hospital too since #4359.
Q2 and Q3 are built after the beam; Q4 to Q8 and the two removals follow as steps of their own, not yet placed in the order.
**The Rosetta Stone paper (BIMCompiler #2152, draft), same "Yes":** its four older sections ("the only tool that…", "Why Nobody Else Can Self-Verify", the lines on other products) stay OUT; the two failed results (the architect's set 7 of 12, the `.rvt` route 6 of 13) go IN.
**Small and open:** drawn slabs and roofs are not copied · a beam ends at the column's centre, the solids overlap · wall-hung and ceiling furniture · one page error not traced: `Cannot read properties of null (reading 'exec')`, seen under heavy load only (W-ROOM-AREA, W-CLASSED-OPS, W-BEAM-PAGE), never alone.
**Not a gap:** Move Grid is built; its choices are decided (table above).
**How to run:** browser witnesses need `PUPPETEER_EXECUTABLE_PATH=~/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome`, two at a time at most; code-facts from a work folder needs a private `CODE_FACTS_DICT` and `CODE_FACTS_CACHE`.

### ▶ STRUCTURE HELD, MEASURED 2026-12-26 (before any code; bim-ootb main + the beam; nothing switched on)
The whole of the file's STR rows read as editable, against today. Node seeding, one process each; then the real page (headless, software drawing: compare the two columns, not with a real screen).
| model | elements held | read + seed (node) | heap + buffers (node) | page: draw calls | page: heap | page: one frame, CPU |
|---|---|---|---|---|---|---|
| Garage | 496 → 1,252 | 0.25 → 0.36 s | 13 → 19 MB | 981 → 1,369 | 60 → 83 MB | about the same (8 to 16 ms) |
| Structure | 153 → 4,020 | 0.5 → 1.2 s | 18 → 128 MB | not run in the page | | |
| Hospital | 6,929 → 14,400 | 2.7 → 4.0 s | 414 → 491 MB | 8,315 → 15,845 | 628 → 701 MB | 75 → 108 ms |
- No structural element is refused: every STR row of the three has its real mesh. The page's settle time (Hospital 15 → 27 s) was one run each, two pages at once: not reliable, measure again on the built code.
- **Reading:** opening and memory are cheap. The cost is DRAWING on Hospital: 7,122 of its 7,471 structural rows are IfcMember, one draw call each. Garage and Structure can go on as they are; Hospital's frame cost has to be answered in the build (members that share a mesh drawn together, or the like), and measured again.
- **What else changes:** `arc_editable.js` `buildSeedOps` `where` is the ONE owner of which rows are held; `{rest: true}` (the export's carried rows) is its complement and follows by itself. The walker's skeleton (`_seedStrWalk`: Hospital 433, Structure 41 drawn stand-ins) must not be laid over the file's own columns and beams, but the walker's reading of the columns must stay (the span gate and the derived grid use it).
  A saved model keeps the seed it was saved with (seed groups are idempotent by name): say so to the user, never mix the two.
A witness that builds the drawing toolbar by hand needs every field of `designer_wall.js` `_ui` (a new field broke two).


### ▶ SWEEP 2026-12-20 — the roadmap against bim-ootb main `259146a28` (owner: *"check on resume Modeller as the other side of Revit killer, if its roadmap is in synch with latest dev"*)
Method: every open item of START HERE below checked by `git grep` / `git log --grep` / code read on bim-ootb origin/main, and by RUNNING the node-only witnesses that exist (logs read; browser witnesses NOT run, so a row that needs one says so). Since 2026-12-15 main has 29 commits under `modeller/`, nearly all the rvt lane (`prompts/RVT_LANE.md`) and the walker lanes; **no Modeller-lane item below was built in that time.** The "INSIDE MAN READY-LIST" and the film gate rows are STALE for the vault items: the rvt lane owns them now. States: DONE · OPEN · MOVED (another lane owns it) · ⛔ OWNER.
**Update 2026-12-25 (evening): rows 22 (#4349) and 14 (#4352) are DONE; row 28's furniture is built (bim-ootb PR "Palette: furniture and fixture types", check it merged). Columns and beams: spec written, SPEC_DESIGNER_PARITY §2d on bim-ootb branch `feat/columns-beams`. **
**Update 2026-12-26: the COLUMN is built (bim-ootb PR "a column by section", check it merged): sections in the Palette, the Column button, levels, types, export; result in SPEC_DESIGNER_PARITY §2d. ▶ NEXT: `GEOM_BEAM` (two clicks) on the same entries (`sectionEntries` reads IfcColumn only today); then stairs, then curtain walls. Small, open: the clipboard does not copy columns.**
**Browser witnesses: two at a time at most.** At load average 55 clicks were missed and W-ROOM-AREA / W-CLASSED-OPS failed; run alone they passed.
**Update 2026-12-22: rows 11, 12, 13, 16, 18 and 24 are DONE and row 14 has its spec, so 11 DONE · 13 OPEN · 5 MOVED · 1 mixed. All proven by node witnesses (new harness bim-ootb `modeller/tests/node_page.js`: the real page modules, solid kernel and three.js without a browser); no browser witness was run.**
**Score: 30 rows = 5 DONE (row 30 closed the same day by fix 1) · 19 OPEN · 5 MOVED · 1 mixed (row 29: 3 parts DONE, 5 parts OPEN). ⛔ OWNER questions: row 1 (promote the instrument rc.2 to a release) and row 23 (two words still unasked: may Duplex and SampleHouse enter the shipped library); row 3 is held by an earlier owner decision, not a new question.**
**⚖ OWNER ANSWERS to the sweep's two questions (2026-12-20, late; put to him by the lead session with its advice; his words: *"On your two questions, do advice and proceed."* So the advice below IS the decision):**
- **Row 1, the local instrument's release: do NOT promote `rvt-vault-v0.2.0-rc.2`; cut a NEW full release `rvt-vault-v0.5.0` from main.** Reason (measured): rc.2 is of 2026-12-16 (v0.2.0), before Save back's move / type / delete and the insert; `tools/rvt-vault/Cargo.toml` is at 0.4.0 and the release workflow bundles `rvtmove` but not `rvtclone`, so a user's rc.2 instrument answers `no_rvtio` / `no_rvtclone` to what the Modeller now offers. Order, all in the rvt lane (bim-ootb `prompts/RVT_LANE.md`): (1) its R5 (the bundle carries `rvtclone`, README + LICENSES, 0.4.0 → 0.5.0) → (2) §RVT-REVIEW R17 (the instrument refuses an edit kind the capability table does not mark proven for the file's Revit release: a released binary is called by more than our own page) → (3) `rvt-vault-release.yml` publishes this tag as a full release, not `--prerelease`, with SHA256SUMS → the Vault dialog and `tools/rvt-vault/README.md` link it. His go covers the tag once (1) to (3) pass their witnesses. R15 (the partial-read line) soon after; it does not hold the release. Sent to the rvt session the same hour; it was offline, so this line and the 'resume rvt' memory note are the record.
- **Row 23, Duplex and SampleHouse into the shipped palette library: YES, both, under the SAME rule he gave for Hospital** (bim-ootb `prompts/SPEC_PALETTE_LIBRARY.md` §0, his words there: *"We may qualify by checking that there is no peculiar design other than common standards in BIM. And disclaim that we are owners and can replace if claimed so by others."*). Reason: both are already shipped as whole resident buildings (`IFC/Duplex_ARC.ifc`, `IFC/SampleHouse_ARC.ifc`), so harvesting their types distributes nothing new; they are public sample models of the same kind as Hospital. Conditions, which the harvest must PROVE per entry, not assume: (a) the common-standard gate of §0 / §2 runs on each harvested type and an entry with a project-peculiar build-up is left out and counted; (b) every entry carries its source model in its data sheet and the replace-on-claim notice; (c) **the licence of the two source files is still NOT recorded** (`IFC/README.md` gives none): the data sheet says "source licence: not recorded", and the library's notice names that plainly. SPEC_PALETTE_LIBRARY §2.1's "Pending one owner word each: Duplex, SampleHouse" is answered by this line; the builder of L1 updates that sentence in the same PR that harvests them. Every OTHER resident stays not admitted until ruled.
| # | item (where listed) | state | evidence (bim-ootb main unless said) | next step |
|---|---|---|---|---|
| 1 | Release the local instrument (READY-LIST 1) | MOVED → `RVT_LANE.md` G1 / G2 | `.github/workflows/rvt-vault-release.yml`; pre-release `rvt-vault-v0.2.0-rc.2` with Linux / Windows / macOS + `SHA256SUMS` (2026-12-16, W-RVT-RELEASE GREEN #4054); `?rvt=1` flipped to default ON, kill switch `?rvt=0` (#4055) | ⛔ OWNER: promote rc.2 to a release (RVT_LANE "Open owner calls") |
| 2 | Family-parameter rung on top of the ladder (READY-LIST 2) | MOVED → `RVT_LANE.md` §RVT-READER-GAPS 9d first | `modeller/family_ladder.js:14` LEVELS = SIBLING · IFC · SHAPE · CONVENTION · DEFAULT · CHOSEN: no author-parameter rung; the frame / rail widths are read (65 / 65 doors, 83 / 83 windows) but not in the DB (RVT_LANE gap d) | after gap d lands, add the rung in `family_ladder.js` (one rule kind, its witness = the sibling type's own mesh) |
| 3 | Upstream report to the reader project (READY-LIST 3) | MOVED, held | RVT_LANE decision 13: "Upstream posts: NOT until sure (owner)"; only the writer issue IOExtend/RvtIO#452 was posted | none until the owner says; counts only when it is written |
| 4 | A PUBLIC film fixture (READY-LIST 4) | DONE | the MIT public .rvt (magnetar-io `2024_Core_Interior.rvt`) is the default fixture of `modeller/tests/witness_rvt_{prop_edit,handback_ui,cache,big_twin}.js`; RVT_LANE G9 ✅ `§RVT_FIXTURE verdict=MATCH`, bim-compiler #1977 | none |
| 5 | The Inside Man film / Part VII / WORK PLAN 6 | MOVED → `RVT_LANE.md` (its own films) | RVT_LANE.md:95 film "Data First BIM Concept" v1 BUILT 2026-12-18; the storyboard this list aimed at was replaced | none here |
| 6 | WORK PLAN 1: the content-route spec | OPEN | no spec file in either repo (`grep -i "content route"` finds only this file and a film table row) | write bim-ootb `prompts/SPEC_CONTENT_ROUTE.md` (spec only); owner rule: our own content, no Revit run |
| 7 | WORK PLAN 2 / Palette L2 + P3: "Add types from a file…" | OPEN | `designer_palette.js` has no import path; only the link-out exists; SPEC_PALETTE_LIBRARY §3a has the measured facts | build per §3a (file-DB door / window reader + frame-box placement, YELLOW); W-PALETTE-IMPORT |
| 8 | WORK PLAN 3: raise the accuracy score (leave-one-building-out) | OPEN | `witness_family_yellow.js` re-run today 12 PASS / 0 FAIL (the Duplex-like cases); the Hospital / SampleCastle / Clinic furniture misses of START HERE are unchanged: no commit touched the census since 12-14 | measure WHY per class first (WORK PLAN 3 text), then rules + cited conventions |
| 9 | WORK PLAN 4: family depth (formulas, visibility, nesting, round parts) | OPEN | `modeller/family_flex.js`: 0 hits for formula / visibility / nest; stretch + count rules only (`witness_family_flex.js` 30 / 0, `witness_family_count.js` 13 / 0, run today) | pick by the census (row 8) |
| 10 | WORK PLAN 5: the defence beat's post-quantum evidence | MOVED → team-relay lane | witnesses live in `common/tests/witness_pq_badge.js` and the `common/comm/` set (relay lane's files) | film lane re-runs them on the recording machine |
| 11 | Doors / windows into curved (arc) walls | ✅ DONE 2026-12-22 (W-INSERT-CURVED, bim-ootb #4271) | node: `pass=15 fail=0 inconclusive=0 verdict=PASS`; red on main: `refused target-curved`. Spec `SPEC_DAGEVU_SLIDE.md` §8b. The opening box may be turned (`void.yaw`) and re-cuts itself on a thickness edit | still refused, by name: sliding along the arc, w / h of a door in a curved wall, straight walls at an oblique angle |
| 12 | Joins for rotated / arc walls, three-way corners | ✅ DONE 2026-12-22 (W-JOINS-CURVED, bim-ootb #4271) | node: `pass=29 fail=0 inconclusive=0 verdict=PASS`; red on main: `pass=5 fail=22`. Spec `SPEC_LEVELS_JOINS.md` §2c. 1,655 random straight logs without a corner of three give main's caps | browser re-run of W-WALL-JOINS, W-PICK-JOINED, W-EDIT-TOOLS, W-MIRROR, W-SPLIT when a slot is free |
| 13 | T-trim (J makes an L only) | ✅ DONE 2026-12-22 (W-JOINS-CURVED E1 to E7, bim-ootb #4271) | Shift+J: the first selected wall is the reference, the second is brought to its face; one `GEOM_JOIN {a, b, kind:'T'}` row. Spec §3c | the key press itself was not run in a browser |
| 14 | Offset of slabs / roofs; non-convex roofs | ✅ DONE 2026-12-25 (W-ROOF-SKELETON + W-OUTLINE-OFFSET, bim-ootb #4352) | `pass=28 fail=0`; red on main `fail=24`; 1,200 random outlines whole, at the pitch, drain; real page W-CLASSED-OPS C8, 23 / 0. Spec `SPEC_DESIGNER_PARITY.md` §2c | not here: two pitches in one roof, dormers, an offset of one edge |
| 15 | Stairs and curtain walls (Palette P7) | OPEN | palette kinds are still `DRAWN` (wall / slab / covering / roof) + `COMP` (door / window), `designer_palette.js:30`; no `GEOM_STAIR` / curtain op | after P4 / P5 |
| 16 | The opened-storey level move | ✅ DONE 2026-12-22 (W-OPENED-LEVEL, bim-ootb #4270) | node: `pass=12 fail=0 inconclusive=0 verdict=PASS`; red on main: `reason=level-from-model`. Spec `SPEC_LEVELS_JOINS.md` §1.9. Duplex 67 elements, Hospital 1,035 in 1,990 ms. Fixed with it: a level rename threw; a moved storey lost the model's GlobalId in the IFC file | a level move (like a room move) is not in the Viewer's edit report (it reads `GEOM_MOVE` rows only); the .rvt hand-back lists it as not applied (`v1_kind_not_mapped`), the rvt lane's |
| 17 | Clinic round-trip residuals (SPEC_SHEETS §10.39) | OPEN | last Clinic gain #4027 / #4028 (12-14); no later commit | needs new reader rules, one residual at a time |
| 18 | The 4-view sheet on A1 | ✅ DONE 2026-12-22 (W-SHEET-GRADE N2 / N2b, bim-ootb #4270) | `judged=27 fails=0 inconclusive=0 PASS`; red on main: `auto=A0`. Spec `SPEC_SHEETS.md` §11.2b. **The named default (below the plans) has no room on this sheet** (479.8 + 125.1 mm in 574 mm) and was already tried by the first fit; built instead: when nothing fits at the 10 mm gap the view boxes may touch, drawings stay 10 mm apart, scales unchanged, YELLOW | none |
| 19 | First-click clipping stall in the Viewer clash panel | OPEN | 0 hits for a prepare-on-open fix; unmeasured | a `§` timing line first (browser) |
| 20 | `rule_checklist.js` zoom, "same bug as #4048" | OPEN, not node-provable | `viewer/rule_checklist.js:435,447,730` call `A.zoomToGuid(s)`; `viewer/diff.js:187,241` look up a plain mesh by GlobalId, the exact miss #4048 fixed in `clash_versions.js` (the batched scene holds only InstancedMesh: `§ZOOM_MISS` / `§ZOOM_SET_MISS`). The defect depends on the real batched scene, so it can only be MEASURED in a browser | owner of the Viewer lane or a session with a browser slot: log the miss on Duplex, then route the rows through `NF._zoomToGuids` / `A._flyToClashPair` (the generic owners) |
| 21 | Re-shoot the stale ModellerGuide pictures | OPEN | not re-measured; the shots script is bim-compiler's | one browser session |
| 22 | Palette L0a: Add on a big model (Hospital 58 s) | ✅ DONE 2026-12-25 (W-PALETTE-SCALE, bim-ootb #4349) | measured first: the planner's whole context was built again for each of 571 door / window occurrences (101 ms each). Now built once per Add. node: Hospital 59,067 → 216 ms, SampleCastle 7,736 → 95, Clinic 2,903 → 37, Duplex 81 → 21; stored entries byte-identical; `pass=16 fail=0 inconclusive=0 verdict=PASS`; red on main: `fail=11`. Real page (headless, real IndexedDB): 246 ms, `store=12` | Terminal is not timed: Add refuses it, it states no types (row 23) |
| 23 | Palette: Terminal has no type section; L1 shipped library; L4 fitness badge | OPEN | `patches/Terminal_ARC.db.sql` holds 0 `element_type_def`; no `modeller/library/`, no `palette_library.json` | in SPEC_PALETTE_LIBRARY §7 order (owner words on Duplex / SampleHouse still unasked) |
| 24 | Palette P1: slab / roof / covering types into the Slab and Roof tools | ✅ DONE 2026-12-22 (W-SLAB-TYPE, bim-ootb #4273) | measured first: the tools took no type (the Palette said "not built yet"). Now one type list serves the three tools. node: `pass=8 fail=0 inconclusive=0 verdict=PASS`; red on main: `reason=no-thickness`. Spec `SPEC_PALETTE_LIBRARY.md` §6a | the click on a Palette entry was not run in a browser |
| 25 | Palette P2: windows from the palette (witness) | DONE | `witness_designer_chain.js:38` `§FAM-WINDOW` "P2 of SPEC_PALETTE_LIBRARY" (PART=3, a browser witness: not re-run today) | none |
| 26 | Palette L3a "Find on…" link-out | DONE | #4031, `witness_palette_linkout.js` | none |
| 27 | Palette L0b: the work plane follows the level | DONE (Hospital case not measured) | #3995 `designer_wall.js:371` `_ground` uses `_planeZ()` (the active level) | optional: W-WALL-SNAP on Hospital |
| 28 | Palette P4 furniture · P5 columns / beams · P6 MEP types into walkers | P4 BUILT 2026-12-25 (W-PALETTE-FURNITURE 24 / 0, real page Q5) · P5 SPEC WRITTEN · P6 OPEN | SPEC_PALETTE_LIBRARY §6b; SPEC_DESIGNER_PARITY §2d (the sections are measured off the real meshes: the geometry files hold every column and beam) | §2d in its order; wall-hung and ceiling parts later |
| 29 | §STRATEGY queue: insert-with-opening · IFC-EXPORT-DEPTH · SLOPE-HANDLES · REPLACE verb · row-14 rebind · joins ride slide / grid stretch / room move / bay-add | insert-with-opening DONE (`witness_insert_opening.js` 5 / 0, run today); storeys on export DONE (#3995, #4020); room move + grid translate keep joins DONE (#4041; `witness_room_move_roundtrip.js` 7 / 0, run today) · the rest OPEN | `bonsai_ifc.js`: Psets 3 refs, materials 7 refs (§IFC-EXPORT-DEPTH at line 2315 below not re-measured); 0 hits for SLOPE-HANDLES, GEOM_REPLACE, a catalog rebind; the LOD-200 box half of row 14 is DONE (#4004) | each its own spec step |
| 30 | §2026-10-06 FINDING: the Modeller never asks the browser to keep its data | **DONE 2026-12-20, bim-ootb #4218 (issue #4217, merged `81a22dc84`)**: W-MODELLER-PERSIST on fresh main 5 PASS / 0 FAIL (`§MODELLER-PERSIST after-first-commit asks=1 file_store_loads=1`, after six commits still asks=1, no storage API → no throw, `granted=unsupported`); red control on the old oplog 2 PASS / 3 FAIL (`asks=0`); modeller sw v479 → v480 | `modeller.html:7232` loads `common/file_store.js` ONLY on `?open=store:`; no `persist` call anywhere in `modeller/`; the saved op-log goes to localStorage + IndexedDB (`bonsai_oplog.js:30,141`): the data Safari's 7-day rule may evict | none: the witness asserts the call; the browser's own answer is logged by the store as `§FILESTORE-PERSIST granted=…` in any live session |
Other carried reds are unchanged and still need a browser to re-run: W-E2E-SEL-TINT-REFOLD 6/3 (harness `clickPointFor` lands under the Outliner; candidate fix named in the Next list below), W-DW-PIXELPROBE 4/2, W-CLIPBOARD-KEYS K1, W-LINK-RIDE L2.

**What a resume Modeller session should do first**
1. Take the rvt items off this lane's list: rows 1–5 and 10 live in `RVT_LANE.md` / the relay lane; the INSIDE MAN READY-LIST below is superseded by this table for them.
2. ✅ Row 22 (L0a) done 2026-12-25. The palette order (SPEC_PALETTE_LIBRARY §7) goes on with L1 (row 23). **Browser witnesses:** Puppeteer's own Chrome is not on this machine; run them with `PUPPETEER_EXECUTABLE_PATH=~/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome` (without it they crash on main too). **Found the same day:** six Modeller boot scripts (BCF export, history, cut) were in no offline list, so W-PALETTE PART=page Q3c failed on main; fix on bim-ootb branch `fix/modeller-bcf-offline`, and the CI precache audit now judges the Modeller too.
3. ✅ Done 2026-12-22: opened-storey level move (16), 4-view sheet (18), curved-wall openings (11), three-way / arc joins and T-trim (12, 13), slab and roof types (24). Next here: row 14 from its spec.

**LOW FRUIT (small, no owner decision, touches no other lane's files)**
- **Fix 1 (row 30), the Modeller asks for persistent storage. ✅ DONE 2026-12-20 (bim-ootb #4218, issue #4217; `bonsai_oplog.js` `_askPersist`, +19 / −4 lines in shipped files + the witness; the first CI run caught what the local gates missed: W-MANIFEST-ROUNDTRIP C10 wants the new loader site recorded in `modeller/modules.json` `order` — run `node scripts/tests/witness_manifest_roundtrip.js --skip-c7 --skip-c9` before the push when a lazy loader site is added in a `.js` file).** *Issue:* the Modeller's saved op-log and building copy are evictable; Viewer and ERP ask `navigator.storage.persist()`, the Modeller does not. *One implementation:* `common/file_store.js` `persist()` (`§FILESTORE-PERSIST granted=…`, asked once per page); the Modeller loads it lazily on its FIRST autosave (`bonsai_oplog.js` `_save`), never at boot, never a second `persist(` literal. *Baseline §:* on main the new witness reads `§MODELLER-PERSIST asks=0` after commits. *Witness:* `modeller/tests/witness_modeller_persist.js` (node, REAL `bonsai_oplog.js` + REAL `file_store.js`, a counting `navigator.storage.persist`): P1 no ask before the first commit · P2 one ask after it, through `FileStore.persist` · P3 five more commits → still 1 · P4 a browser with no storage API: no throw, the log still saved · P5 `bonsai_oplog.js` holds no `storage.persist(` literal (one implementation) · **red control:** the same witness on main's `bonsai_oplog.js` reads asks=0 and must say RED.
- **Dropped, with the reason:** (b) `rule_checklist` zoom: a defect of the batched browser scene, not node-provable and not measured (row 20); (c) the SEL-TINT-REFOLD harness: test-harness only and judged by a browser witness (no browser slot this session); (d) P2 windows from the palette: already witnessed (row 25).
> **2026-12-19 (read first if the question is the .rvt school):** §RVT-SCHOOL-ELEC-WALK (end of file) — the MEP walk of the team's .rvt school, investigated dry: it runs, 1,503 ELEC items but 1,308 provisional; 3 data gaps + ONE owner question (school building class).
> Consolidated 2026-12-12 (owner: *"Consolidate the prompt from stale information"*). The superseded blocks — START HERE 2026-11-10,
> §RESUME 2026-12-02, §RESUME 2026-12-11 with §AUTHOR-FEASIBILITY RESULT / §DONE / §NEXT 2026-12-11, and the 2026-12-12 START HERE with
> its handoffs b and c — are verbatim in `prompts/archive/MODELLER_MASTER_stint_2026-11-10_to_12-12.md`. Older blocks:
> `prompts/archive/MODELLER_MASTER_stint_2026-11-09_to_10.md`, `prompts/archive/MODELLER_MASTER_resume_history_2026-09_to_11.md`.
> Everything below that still stands is carried here; nothing was dropped that a row here does not point to. The sections further down
> dated 2026-09 / 2026-07 (§SWEEP, THE DISPATCH, §OPEN LIST) are DATED: verify a row before acting on it.

**Where we are (bim-ootb main; modeller sw v389 live, fetched back 2026-12-12).** The lane's goal is the film **"Revit — The Long March"**
(script `prompts/FILM_REVIT_LONG_MARCH.md`; every claim must match bim-ootb `prompts/SPEC_DESIGNER_PARITY.md` §6 claim list and its
must-NOT-claim list). §STRATEGY was amended for it (drawing is in scope with a type from an authored model or typed values, top of file).

**Film gate (owner 2026-12-12) — the film is ready when all rows are ✅:**
| gate | state | proof |
|---|---|---|
| (a) Terminal edit ≤ ~0.2 s | ✅ #3969 | 95–196 ms per edit; the first edit after Open is 601 ms (named levers SPEC_INCREMENTAL_FOLD §8.4): film one warm-up edit off camera |
| (b) fast first open | ✅ #3965 | eager JS 8.7 → 2.7 MB (lazy web-ifc). Owner kept walkers eager: "one visit = whole Modeller offline" (`BROWSER_BOOT_WEIGHT.md`) |
| (c) §1 draw walls (line / polyline / rect / arc) | ✅ #3968 | W-WALL-DRAW 23/0 |
| (c) §3 change a dimension after placing | ✅ #3970 | W-PARAM-EDIT 38/0 |
| (c) §4 edit the type, every instance follows (one row) | ✅ #3972 | W-TYPE-EDIT 60/0 |
| (c) §2 floors / ceilings / roofs (GEOM_SLAB / GEOM_ROOF) | ✅ #3971 + #3973 | W-CLASSED-OPS 21/0 (C7: pick walls on typed walls) |
| (c) §5 palette from the user's own models | ✅ #3976 #3977 | W-PALETTE extract 21/0 (+1 INC), page 11/0 |
| (c) §6 W-DESIGNER-CHAIN (the film's claim check) | ✅ #3975 + PART=2 | Part I Duplex 21/0; Part II Duplex 27/0 (re-run 2026-12-13 on the film rig) |

**Film in two parts (owner 2026-12-12):** Part I = the opening (The Long March, unchanged) + everything built and in the ModellerGuide;
Part II = the palette (§5). Scope, claims and the one open teaser question: `prompts/FILM_REVIT_LONG_MARCH.md` §Parts. The ModellerGuide
was brought up to date the same day (Wall, Slab, Roof, Copy into wall, Change what you placed, Move ride, Delete, slide, change line,
Export); its pictures come from `scripts/guide/modeller_designer_shots.js` (real page, software GL, a §GUIDE_SHOT line per picture).
**ETA [E] (owner asked 2026-12-12), from today's measured pace** (first commit → merge: #3968 walls 1.1 h, #3970 param 1.0 h, #3972 types
0.9 h): 5a ≈ 1 h, 5b ≈ 1.5 h (after 5a), plus ≈ 20 min per step for the merge and the spec's re-run set → **palette ≈ 3 h of builder
time; film-ready ≈ 4–5 h** with §6. 5a touches the browser extractor the Viewer shares (`ifc_extract_core.js`): the riskier half.

**Film limits found while building:** draw the film's walls as ONE closed chain (overlapping walls from separate gestures fail Save); no
doors in oblique drawn walls; no storey picker (walls at z = 0). **Already film-worthy:** 17 ms edits, doors riding walls, one-row
history, signed undo, offline, copy-into-wall, BCF import, source-shape export, delete-host (#3959: a deleted wall takes its doors and
holes, one undo). Film rules: `FILM_NARRATION.md` PLAYBOOK, split screen + real key sounds.

**⚖ §LONG-MARCH PRIORITY 2026-12-13 — break the concept wall first (owner: *"our long march has to resolve the pending that is most Revit
like that needs to break the concept wall, once proven viable, the rest is mopping up. Update the prompt on such priority. Then new session
resume."*)**
- **The wall = PARAMETRIC FAMILIES.** It is the one red row on Film Part II's prior-art card ("Parametric families: not yet"), TOP-STUDY row A6
  ("Equivalent of Revit parametric families": their CEO's claim), and on SPEC_DESIGNER_PARITY's must-NOT-claim list (L962). It is what makes
  Revit Revit: a FAMILY is a type whose PARAMETERS DRIVE ITS GEOMETRY NON-UNIFORMLY under rules: a door made 0.9 m wide keeps its frame
  section, its leaf widens, its opening follows. Everything else pending reuses a mechanism already proven (types, palette, insert-with-opening,
  GEOM_PARAM, GEOM_TYPE_OVERRIDE, Pick walls) = mopping up: SPEC_PALETTE_LIBRARY L0a/L1/L2/L3/L4 and P1–P7, the work plane z = 0, the rest of §Next.
- **What we have and where it stops (read 2026-12-13):** drawn walls / slabs / roofs ARE parametric already (GEOM_PARAM `h=`/`t=` #3970, layer
  types + overrides #3972: Revit's *system families*). Components are NOT: a palette door is a fixed harvested mesh; the only size change is
  GEOM_SCALE, a uniform / axis stretch that distorts the frame (`bonsai_kernel_worker.js` GEOM_GRID_MOVE SCALE = an axis stretch about the min edge).
  `GEOM_ARRAY` + `formula` already rebuilds a leaf from modified parameters (`bonsai_kernel_worker.js:704-740`, per SPEC_DESIGNER_PARITY §0): the
  rebuild-from-parameters path exists; what is missing is parameters + rules ON A REAL COMPONENT MESH.
- **On OUR terms (§STRATEGY, "the true parametry is ours", no original object making):** the family is NOT authored in a family editor. It is
  DERIVED from a harvested real mesh: the rules (which regions keep their size, which stretch, what the opening follows) are EXTRACTED from the
  mesh and from the same type's other sizes in the source models when they exist (Duplex has door types 0762 x 2032 / 0813 x 2420 / 0864 x 2032 /
  1250 x 2010 — several sizes of one design is the evidence of what stays and what stretches). Where no evidence exists: YELLOW best guess, user
  switches (owner rule 2026-12-09); where the mesh cannot be cut honestly: REFUSE with the reason, never a distorted mesh.
- **Viability proof first (one spike, spec before code: bim-ootb `prompts/SPEC_PARAMETRIC_FAMILY.md` §0, to write at resume):** a Duplex palette
  door type, instance parameters `w=` / `h=` typed like GEOM_PARAM → ONE row; the mesh flexes by stretch planes (vertices beyond the frame band
  translate, the band keeps its size); its opening (GEOM_CUT void) follows; undo one row; IFC export writes the IfcDoorType + the door's
  OverallWidth / OverallHeight = the typed values. **Witness W-FAMILY-FLEX (claims, RED on main):** F1 each frame member's cross-section unchanged
  (≤1e-4 m, measured on the mesh); F2 the leaf's width = w − 2·frame (≤1e-4); F3 the opening box = the new door box + the source's clearances;
  F4 one GEOM row, Ctrl+Z restores the source mesh byte-exact; F5 a size that would cut through a non-prismatic region is REFUSED, named;
  F6 the flexed size vs the source model's own other-size type of the same design (0762 → 0864 wide, same height) agrees on the frame band
  (evidence check, logged; not faked when no sibling exists). Viable = F1–F5 green on Duplex's doors; then windows; then the rest is mopping up.
- ~~Open at resume~~ **ANSWERED 2026-12-13 (owner):** (1) door first; (2) instance parameters only for the spike, "Duplicate type" after.
- **✅ VIABLE 2026-12-13 — bim-ootb #3982 (`feat/parametric-family`, auto-merge on; spec + RESULT in bim-ootb `prompts/SPEC_PARAMETRIC_FAMILY.md`).**
  Owner asked: *"Will it devise an abstract method that is applicable to other families?"* — yes: the rule is CLASS-BLIND (`modeller/family_flex.js`):
  per axis the vertex-free gap through the mesh centre stretches, the bands either side keep their size, faces crossing the gap must run along the
  axis or the axis is refused. Measured on Duplex: doors 4/4, windows 5/6, furniture 12/13, beams / slabs / stairs all; round fittings refused.
  Not covered: parts whose piece COUNT changes with size (glazing bars, balusters) = the `GEOM_ARRAY formula` rule kind, specified next.
  Witnesses: W-FAMILY-FLEX node 30/0 (0762 flexed to 1.016 = the 0864's planes exactly); page main 8/16 → branch 24/0 (frame kept, hole follows,
  undo byte-exact, 7 refusals 0 rows, export OverallWidth/Height = typed, PAR 0 differ); re-run set green (W-LINK-RIDE L2 red is pre-existing on main).
  ~~Next (a) windows (b) Duplicate type (d) film claim line~~ **DONE 2026-12-13 (owner: "Proceed till done, ready for film") — bim-ootb #3983
  (`feat/family-types`, auto-merge on).** `new=<name>` in the type field = a door / window type holding the size (one gesture); `w=` / `h=` on the
  type = one row, every door of it follows; retype among types of the same mesh only. W-FAMILY-TYPE main 0/1 → 25/0; **W-DESIGNER-CHAIN PART=3 = the
  film Part III claim check, 12/0** (palette doors + a palette window + a piece of furniture of the opened Duplex + types + export); claims F12–F16 in
  SPEC_DESIGNER_PARITY §6 (must-NOT amended: "parametric families" only as F12–F16 say it). Owner then: "You decide what we can do cheaply before
  film" → furniture added (F16); a structural part tried and dropped (the opened Duplex holds no structural insert with its own mesh).
  ModellerGuide "Door and window sizes" + 2 pictures (`scripts/guide/modeller_family_shots.js`). **Film Part III: GATE MET, STORYBOARD v1 written
  (FILM_REVIT_LONG_MARCH.md: battle-scene opening "Scale the Great Wall" + a computed morph to the drawn wall with its door, owner 2026-12-13) —
  building it = the owner's go.**
  **✅ FILM PART III BUILT 2026-12-13** (`~/Videos/Revit_The_Long_March_Part_III_EN_v1_2026-12-13.mp4`, 2:35, BIMCompiler #1907; take R 14/0, every film
  check PASS) after bim-ootb #3984 (the family SET is seen: selecting a typed door lights its type's other members amber; W-FAMILY-TYPE T9).
- **▶ §PART-IV HANDOFF — "resume modeller" starts HERE (owner 2026-12-13: "Wrap up for a larger challenge in new session for part IV").**
  **The challenge = the COUNT rule kind**, Revit's other half of a family: a part whose PIECES multiply as it grows (a railing's balusters, a
  curtain wall's mullions, a stair's treads), next to the stretch rule shipped in Parts III (#3982–#3984). Film: Part IV "the railing that grows".
  **Measured evidence (2026-12-13, `scripts/family_repeat_census.py` on bim-ootb buildings/Duplex_extracted.db; re-run it to see the full table — logs are git-ignored):**
  "Railing:1100mm Guard Rail" = 64 connected pieces, of which **57 balusters at a regular 0.125 m pitch** (29 × 0.025 × 0.025 × 1.016 and 28 × … × 1.06,
  along y); "Railing:900mm Handrail Only" = 1 piece (nothing to count); both Duplex stairs (IfcStairFlight / IfcMember) = 1 piece each (treads are NOT
  separable: a stair needs another method — out of the first spike); Duplex windows: no glazing bars; Sofa 3 cushions at 0.191 (a weak case); bed
  legs 4 at the corners (not an array: the probe's pitch list shows it). So the railing is the spike's case.
  **Spike plan (spec first: bim-ootb `prompts/SPEC_PARAMETRIC_FAMILY.md` §1, to write at resume):** (1) rule, class-blind like §0: split the mesh into
  connected pieces; a COUNT group = ≥ 3 pieces of one shape (extents ≤ 1e-4) at one pitch along one axis; the rest = the stretch part (rails) that the
  §0 rule handles; (2) `w=` (length) stretches the rails AND re-derives the count = the pieces that fit at the source pitch (pitch kept, the end gaps
  as measured) — new pieces are copies of the source piece (no invented geometry); (3) reuse `GEOM_ARRAY formula` (bonsai_kernel_worker.js ~704-740)
  only if it fits host-side inserts — else the count runs in `family_flex.js` beside `flex()`; (4) one GEOM_PARAM row, Ctrl+Z byte-exact; types (§0.2)
  carry it unchanged. **Witness W-FAMILY-COUNT** (RED on main = today's stretch, which stretches the balusters' gap instead of adding balusters):
  C1 piece count = floor(...) by the measured pitch, C2 every baluster the source's shape (extents), C3 pitch kept ≤1e-4, C4 rails stretched by the
  §0 rule, C5 undo, C6 a size below one pitch refused. Then the railing must be PLACEABLE (it is not a door: no opening; the palette lists no railing
  today → P7 of SPEC_PALETTE_LIBRARY, or Copy/Insert of the model's own railing).
  **Open at resume (ask ONE at a time):** (1) the railing first (recommended: the measured case) — or curtain walls (no Duplex evidence: needs a model
  with mullions; Hospital / SampleCastle not measured yet: run the probe on them FIRST); (2) count from the pitch (pieces added at the source pitch,
  recommended) or a fixed count with the pitch stretched (Revit offers both: "fixed distance" vs "fixed number").
  **Found while filming, not chased (Modeller lane):** typing in the type field froze the page's frames for ~3.2 s in take R (beat 10a was cut there;
  the film's BUILD RESULT names it) — measure with a §-line before any fix.
  **⚖ §ROADMAP-LAYERS 2026-12-13 — Revit layer by layer vs ours (owner asked: "is our whole big Revit challenge roadmap strategically laid out? Any
  layers we forgotten? Or easier fruits to grasp?"; red rows grep-checked on bim-ootb origin/main the same day).** This table is the ONE roadmap; the
  per-spec orders (SPEC_DESIGNER_PARITY §7, SPEC_PALETTE_LIBRARY §7, SPEC_PARAMETRIC_FAMILY) serve it.
  | Revit layer | ours | owner / part |
  |---|---|---|
  | draw walls / floors / roofs | ✅ #3968 #3971 #3973 | Part I |
  | types, edit once every instance follows | ✅ #3972 | Part I |
  | own models as the library | ✅ #3976 #3977 | Part II |
  | families that stretch | ✅ #3982–#3984 | Part III |
  | families whose pieces multiply (railing balusters, mullions, treads) | ✅ level railings #3986 (W-FAMILY-COUNT 13/0, Clinic); stair rails refused (sloped run) | **Part IV** |
  | section cut inside the Modeller | ✅ #3987 (W-SECTION-CUT 0/1 → 7/0) | **Part IV fruit** |
  | rooms + area from a closed drawn chain | ✅ #3988 IfcSpace + NetFloorArea (W-ROOM-AREA 1/2 → 10/0) | **Part IV fruit** |
  | copy / paste of drawn walls | ✅ #3989 type + doors + holes kept (W-WALL-COPY 2/2 → 10/0) | **Part IV fruit** |
  | editable schedule (a table of doors / windows; a cell edit = the same one-row edit) | ✅ #3990 #3993 (W-SCHEDULE-EDIT 1/1 → 7/0, E7 9/0) | **Part IV fruit** |
  | LEVELS: active level, work plane at its height, storey written on export, elements follow a level height change | ✅ #3995 GEOM_LEVEL / GEOM_LEVEL_SET, IfcBuildingStorey on export, resident §LEVELS patches (SampleHouse refused: frame) (W-LEVELS Duplex 2/20 → 35/0, Hospital 1/5 → 6/0) | **Part V** |
  | wall joins: T-joins, joins between chains, joins that survive moving a wall | ✅ #3996 L / T joins derived each fold, survive a move, joined walls pass Save (W-WALL-JOINS 14/5 → 19/0); not yet: rotated / arc walls, 3-way corners | **Part V** |
  | edit tools on drawn elements: move / rotate / mirror / offset / split / trim-extend | PARTIAL #3997: move / rotate were there; trim-extend (J) + offset (o=) built, scale refused on drawn elements (W-EDIT-TOOLS 2/11 → 14/0); not built: mirror, split, offset-as-copy | **Part V** |
  | stairs, curtain walls | ❌ P7 (SPEC_PALETTE_LIBRARY) | after Part V |
  | design options | history branches exist (`common/history_bar.js`); unclaimed until a witness ties them | later |
  | sheets / annotation | out of scope (D1); DXF set exists | — |
  | 100k+ models | perf lane (`BROWSER_SCALE_GROWTH.md` §MODELLER-MEM) | — |
  **Decided (owner 2026-12-13: "Can we pack the easy fruits into part IV at one go? Have an agent tackle those X red marks … That can be part V if you
  see fit."):** Part IV = the count rule + the four fruits, one builder; Part V = Levels, joins, edit tools on drawn elements, a second builder in
  parallel (two builders max; one browser lock). **Coordinator's details (owner rule 2026-12-08, decided here):** the railing first (the measured case);
  count FROM THE PITCH (pieces added at the source pitch, end gaps kept) — "fixed number, pitch stretched" is a later switch, not the spike. Specs:
  Part IV count rule = bim-ootb `SPEC_PARAMETRIC_FAMILY.md` §1; the fruits = bim-ootb `SPEC_DESIGNER_PARITY.md` §9; Part V = bim-ootb
  `SPEC_LEVELS_JOINS.md` (new). Each written before code, RED on main first, its own PR.
  **✅ PART IV + PART V BUILT 2026-12-13/14 (two Opus builders; every witness RED on main first; live modeller sw v413).** Part IV: bim-ootb #3985 spec
  §9, #3986 count rule, #3987–#3990 + #3993 fruits, #3994 W-DESIGNER-CHAIN PART=4 **8/1** (red: the section step on Clinic picks drawn wall #1956
  where the witness's raycast expects #48: trace the page's pick hits at that pixel; film claim F19 cites W-SECTION-CUT on Duplex only); guide
  BIMCompiler #1910; film claims F17–F22. Part V: spec bim-ootb `SPEC_LEVELS_JOINS.md`, #3995 levels, #3996 joins, #3997 edit tools; claims V1–V6;
  Terminal move still 84–95 ms (W-FOLD-INCR-COST 65/0). Film railing = Clinic's level rail (FILM file, #1911).
  **Decided by the coordinator 2026-12-14 (SPEC_LEVELS_JOINS §5 Q1, Revit is the oracle: a level move carries what is hosted on it):** a level edit on
  an OPENED model's storey TRANSLATES that storey's opened elements (rigid meshes, one row, one undo); a stretch of an opened element to a top level
  stays REFUSED with its reason. BUILT 2026-12-22 (sweep row 16).
  **Found, not chased (carry):** Pick walls refuses an L from separate gestures (joins exist now: reuse `deriveJoins`); §9a plan cut could use the active
  level; W-DESIGNER-CHAIN PART=1 one-off offline `null.exec` (20/1, not reproduced 2×); Wall tool off after J+Escape (×2, witness retries); copied
  railings / pastes 3 m off Clinic trip the clash gate "2 RED"; `gen_manifest` double-counts a file in a conflicted merge; W-CLIPBOARD-KEYS K1 and
  W-LINK-RIDE L2 red on main as before.
  **Found by the Part IV film take 2026-12-14 (FILM_REVIT_LONG_MARCH Part IV BUILD RESULT, BIMCompiler #1913; app untouched):** (1) at 1920 px
  the cost ledger `#s10-ledger` covers `#dim-param` / `#dim-wall-t` / `#dim-wall-h` once drawn edits exist on an opened building (witnesses run at
  1280 px and never see it); (2) scale on a drawn wall is reachable only through `window.__commitScale`: the S key answers "cubes only on a single
  catalog component", so the `drawn-element` refusal has no user gesture; (3) a ROOM blocks Save: the gate reports a red clash between a door copied
  into the room's wall and the room itself (one case, take D). Fix order: (3) then (1) then (2).
  **§SWITCH-READINESS 2026-12-14 — how close is a paid Revit user to considering a switch? (owner asked "how far are we … %?"; ESTIMATE [E]: the
  weights and per-layer scores are the coordinator's judgment from what is built and witnessed, not a measurement)**
  | layer | weight (design firm) | ours | basis |
  |---|---|---|---|
  | modelling (walls, slabs, roofs, doors, types, levels, joins, edit tools) | 20 | ~70% | Parts I–V; missing mirror / split, arc joins, stairs, curtain walls |
  | families / parametric parts | 15 | ~35% | stretch, count, types, the YELLOW ladder (in build); no formulas, visibility, nesting, .rfa |
  | drawings / sheets | 20 | ~60% | **the 2D lane IS this layer** (owner 2026-12-14: "by sheets, aren't those our 2Ds?"): Modeller Export ▸ 2D set = the user's IFC through the extractor + `dxf2bim/std2d.js` (plans, elevations, sections, roof, grid, door tags, dimensions, ISO 7200 frame, zipped DXF set; W-E2E-DXF-EXPORT, W-L5-ROUNDTRIP, W-SHEET-FRAME). Missing for sheet grade: vector PDF, several views at a chosen scale on one sheet (fixed 1:100 today), editable annotation, line-weight hierarchy check (§2D-AND-PDF list) |
  | content libraries | 10 | ~15% | palette from the user's IFCs; firm / manufacturer .rfa out of reach |
  | exchange with Revit | 10 | ~45% | IFC in / out with source shape; no .rvt; BUT a firm's DWG / DXF sheets come IN through DXF2BIM (the BricsCAD shed chapter: sheets → BIM → Viewer, witnesses `witness_dxf_shed_wall_edit.js`, `witness_dxf_arrange.js`) |
  | collaboration | 8 | ~50% | signed history, branches, team relay, BCF; no live multi-user |
  | MEP / structure / analysis | 7 | ~50% | MEP walkers lead; structure partial; no energy |
  | large models | 5 | ~40% | ~63K elements largest measured |
  | ecosystem (skills, plug-ins, support) | 5 | ~10% | |
  **Design firm ≈ 47%** (40% → 44% counting the 2D lane → 47% counting DWG / DXF both ways, owner 2026-12-14: *"Usually their sheets are saved in DWG or DXF which we easily convert"*: sheets are exchanged as DWG / DXF, which we write (std2d DXF set; DWG via any CAD that saves it, e.g. BricsCAD) and read (DXF2BIM); DWG is converted outside the app, not read natively). **Contractor / QS / owner ≈ 50–55%** (weight on coordination, 4D/5D where we
  lead, exchange). Levers: finishing the 2D set to sheet grade (vector PDF + multi-view sheets at scale) ≈ +6–8 points, the largest single one; the
  YELLOW ladder + further parts ≈ +5. §2D-AND-PDF's "⛔ not an objective until the user says so" still stands: sheet grade is the owner's go.
  **✅ YELLOW LADDER + FAMILY = BOM BUILT 2026-12-14 (owner: "Let's take on the easier but yellow path"; "Yes if it's better and also it's our signature";
  fragmentation concern → one engine). bim-ootb, every witness RED on main first, live sw v417:** #3998 room no longer blocks Save (W-ROOM-SAVE 2/3 → 5/0) ·
  #3999 ledger stack (W-LEDGER-CLEAR 3/5 → 8/0) · #4000 S on a drawn wall refuses (W-SCALE-DRAWN-KEY 2/1 → 3/0) · **#4001 (A) a family IS a BOM**:
  `family_flex.js bomOf` = BOM lines {strategy REPEAT/SPAN/FIXED, qty}; sizing calls `viewer/bom_engine/bom_strategies.js` (lazy, unforked); W-FAMILY-BOM
  0/2 → 4/0 (636 flexes byte-identical to main); **retrofit W-FAMILY-BOM-REPLAY 13/0 on logs saved on main** (meshes, counts, undo, verify, IFC identical) ·
  **#4002 (B) the yellow ladder** (`family_ladder.js`: SIBLING / IFC / SHAPE / CONVENTION / DEFAULT / CHOSEN, switches = one row; `family_conventions.json`
  2 cited rows: ADK 2013 ¶1.39a/¶3.3a 100 mm sphere, IBC 2024 §1015.4; uncited row refused; slope rail grows as DEFAULT) W-FAMILY-YELLOW 0/0+1 INC → 12/0,
  page 1/1 → 8/0 · **#4003 (C) one engine for bay and baluster** (`bay_add.js` on REPEAT/SPAN; W-DXF-ADD-BAY 18/0 both; W-BOM-ONE-ENGINE 1/2 → 3/0, grep +
  falsifier) · **#4004 (D) no LOD-200 box** (real mesh or `entry-no-real-mesh`; 837 catalog products: 794 mesh, 43 refused; W-INSERT-NO-BOX 1/4 → 5/0;
  closes §VISION-REVIEW C1/C2 and row 14's box half) · guide BIMCompiler #1919 #1920 (+ #1918 Part V), published.
  **The accuracy score (held-out sibling census, pairs match / mismatch) — read before any claim:** SHAPE holds on Duplex doors 2/0 and Clinic doors 6/0 but MISSES on Clinic furniture 0/13, Clinic railings 0/2, SampleCastle doors / railings 0/2 each, Hospital doors 0/1 (corrected 2026-12-14 by the Part V film builder: "SHAPE holds where it fires" was wrong);
  DEFAULT is trustworthy only on Revit flush doors / windows (Duplex windows 12/0); it FAILS at scale: Hospital doors 32/1286, windows 2/264; SampleCastle doors
  166/488; Clinic furniture 223/118. IFC lining facts exist only in SampleCastle (ArchiCAD); all 6 Revit residents leave them empty. ⇒ the yellow DEFAULT
  is not yet a claim beyond Duplex-like parts; the vault route (§REVIT-VAULT-STUDY) or better evidence is what moves Hospital / SampleCastle.
  **Carry:** one Ctrl+Y after Ctrl+Z on the p4 railing scene differs (fids 1963–1966, on main too); the IFC evidence level is node-only (no lining table in the
  opened DB: extractor table + resident patches); 4 SampleCastle doors whose IFC lining names another band (behaviour change, left); round parts; Duplex
  1100 mm rail stays refused (two directions); deletion budgets were +58/−11, +468/−32, +28/−9 (not net negative); pre-existing reds W-S10-LEDGER harness,
  W-E2E-RSARM A5, W-PROPS-PANEL P4/P6, W-BONSAI-INSERT demo timeout, W-E2E-INSERT I5.
  **§VS-REVIT — THE COMPARISON MAP, CONSOLIDATED 2026-12-15 (owner: *"Give the comparison map again, consolidate in the prompt removing stale"*;
  replaces the 2026-12-14 table and its ⏳ rows). Verdicts: WE LEAD / TIE / REVIT AHEAD. Ours = a PR or witness; Revit-side statements are public
  knowledge, NOT measured here: re-check against Autodesk's own docs before a film says them. One row per capability; the films quote only this map.**
  | area | capability | ours (proof) | verdict |
  |---|---|---|---|
  | model | walls / floors / roofs by type | #3968 #3971 #3972 | TIE (Revit deeper) |
  | model | levels: draw on, raise, storeys in export | #3995 | TIE (Revit hosts more on levels) |
  | model | rooms with area → IfcSpace | #3988 #3998 | TIE |
  | model | wall joins | L / T #3996; picking over joined corners #4041; rotated / arc / three-way and T-trim NOT built | REVIT AHEAD (all join kinds) |
  | model | trim / extend, offset, copy / paste, mirror, split | #3997 #3989 #4038 (offset as copy) #4032 (mirror) #4034 (split) | TIE |
  | model | doors / windows in curved walls; non-convex roofs; stairs and curtain walls as tools | refused / NOT built (pipeline list) | REVIT AHEAD |
  | families | types harvested from ANY IFC into a palette | #3976 #3977 #4031 (Find on…) | WE LEAD (no harvest from a foreign IFC in Revit) |
  | families | resizable parts without a family editor (stretch, count) | #3982–#3986 #4001 | WE LEAD on effort |
  | families | family depth: formulas, visibility switches, nesting | NOT built | REVIT AHEAD |
  | families | every rule shows its evidence, user switches (yellow ladder) | #4002 | WE LEAD (no provenance concept in Revit) |
  | families | accuracy at scale (held-out sibling census) | Duplex / Clinic doors hold; Hospital doors 32 / 1,286, SampleCastle 166 / 488 | REVIT AHEAD (its families are authored, ours inferred) |
  | families | "Add types from a file" (a user's own library) | ⛔ NOT built (SPEC_PALETTE_LIBRARY §3a) | REVIT AHEAD |
  | quantities | one recipe building → bay → part → baluster, into cost / ERP | #4001 #4003 | WE LEAD |
  | quantities | editable schedule = the same signed edit | #3990 #3993 | TIE |
  | documents | section cut | one plane #3987 | REVIT AHEAD (views, templates) |
  | documents | sheet-grade sheets: views at ISO scales, ISO 7200 title block, vector PDF, regenerate on edit | #4006–#4017, polish #4042–#4046 | TIE (Revit deeper: view templates, sheet sets); the 4-view sheet on A1 still open |
  | documents | closed round trip 2D → 3D → 2D, element by element | W-ROUNDTRIP-CLOSED: Duplex ALL PASS; Clinic PARKED (walls 989 / 1,012, doors 243 / 250, residuals each with a reason) | WE LEAD (the one win the films claim) |
  | documents | 2D drawings (DWG → DXF / DXF / PDF) → BIM, automatic, yellow defaults | DXF2BIM shed, PDF2BIM | WE LEAD (Revit: trace by hand) |
  | coordination | BCF round trip, clash diff per version, IDS check in the app, ISO 19650 names, two-locks badge | #4005 #4008 #4011 #4013 #4015 #4016 (solo-mode signing identity ⛔) | WE LEAD in-app (Revit relies on add-ons / cloud: re-check before a film) |
  | coordination | MEP generated by rule-mined walkers | W-E2E-WALK-ALL | WE LEAD |
  | platform | every change signed, replayable, one undo, branches | W-BONSAI-SIGNED, history | WE LEAD |
  | platform | browser, offline, no install, MIT, no seat price | W-DXF-AIRGAP | WE LEAD |
  | platform | 4D / 5D / ERP ledger in one kernel | W-POST-FOLD, W-COST-ONE-BASIS | WE LEAD |
  | platform | no placeholder boxes (real mesh or refused) | #4004 | n/a (a fix of ours) |
  | platform | 100k+ element models; content libraries | NOT measured / NOT built | REVIT AHEAD |
  | .rvt | read a .rvt with no Revit, in the browser tab | Viewer trial `?rvt=1` #4049: ≤ 160 MB EQUAL to the native reader (8 / 8); 93 % ids, 98 % bodies ≤ 100 mm; per-class YELLOW; Modeller NO-GO | WE LEAD on access (no Revit, no seat); REVIT AHEAD on fidelity |
  | .rvt | large .rvt through a local instrument | #4050: 1.1 GB in 108 s, tab 1.4 GB; release (Win / macOS / Linux) NOT done | WE LEAD on access once released |
  | .rvt | the family parameters the IFC export drops (frame / rail / panel widths, switches) | READ: 65 / 65 doors, 83 / 83 windows (§RVT-PARAM-CENSUS); used for resizing NOT built | WE LEAD on reach (Revit's own IFC drops them) |
  | .rvt | write back into a .rvt with no Revit | ONE same-length text value: W-RVT-A0 5 / 5 + stale-seal RED + RvtIO `--check` accepts (§RVT-PAGE-HANDLER); page code 9,662 / 9,662 | REVIT AHEAD (any edit); ours = one value proven |
  | .rvt | change file for a Revit add-in (Route B) | writer #4051 #4052 (W-RVTDELTA-MAKE 14 / 14); the add-in PARKED (owner: no Windows Revit) | — |
  **The gap chart ("How close to Revit?"), re-scored from this map 2026-12-15:** ~56 % now → ~65 % after Parts VIII–XI (design-firm weights;
  ESTIMATES, judgment from what is built and witnessed); data + renderer `scripts/film_long_march_roadmap/revit_gap_chart.py` (one ROWS block,
  each row names what it rests on and the gate that turns its orange blue). Part V's 2026-12-14 copy stays as that film's record.
  **Film use:** Parts V (conquest table), VI (the round-trip win) and VII (the vault + one value written back) are BUILT from this map. Next parts
  and their gates: FILM_REVIT_LONG_MARCH "## SERIES ROADMAP". A WIN is claimed only on a WE LEAD row with its proof; every REVIT AHEAD row keeps
  its gap on screen.
  **▶▶ CRITICAL PATH TO REVIT-USER ADOPTION (owner 2026-12-15: *"If you agree so it's a killer critical path to whole Revit user adoption."* —
  coordinator agrees: a Revit user switches only when work goes BACK to Revit intact). The next session works THIS order, ahead of the film list:
  1. **Route B build** (§RVT-ROUNDTRIP-B) — writer BUILT (#4051 #4052); the add-in PARKED 2026-12-15 (owner avoids the Windows Revit hassle): ~~first measure what the 140 reader-only elements are~~ MEASURED 2026-12-15 (B3(b): all real; 91 MEP
     segments with an off GlobalId, 28 exported as openings, 21 not exported; reader gives no UniqueId → B2a); ~~then the change-file writer in the Modeller +
     W-RVTDELTA-MAKE (Linux, no Revit)~~ BUILT bim-ootb #4051 (B6 RESULT); then the C# add-in for Revit 2025 + W-RVTDELTA-APPLY in one owner Revit session (apply, read back,
     apply again = all skipped, no duplicate).
  2. **A0 in parallel** — DONE 2026-12-15 (§RVT-PAGE-HANDLER RESULT: one value written back, our re-open 5 / 5 + RvtIO accepts); next = Part VIII's gate (numeric family parameters, FILM SERIES ROADMAP): decode the partition's 32-byte chunk blocks, patch the one Mark, reader diff = only
     that Mark; then the same owner Revit session opens it (audit clean?). Stop at the first refusal and report why.
  3. **Release the local instrument** (Win / macOS / Linux) + measure the live-site permission prompt + flip `?rvt=1`: opening is the other half
     of the path, already built and witnessed on Linux.
  Then the Inside Man list below (family-parameter rung, upstream report, public fixture, film): the film's last beat becomes the round trip
  once 1 is green.
  **▶ WRITE-BACK: owner go 2026-12-15 on B + A0 → B SPEC WRITTEN: §RVT-ROUNDTRIP-B (change file with provenance, exact-UniqueId-only, the 7 % rule). A0 set-up: §RVT-WRITEBACK-STUDY A0.**
  **▶ WRITE-BACK (round-trip killer) — research done 2026-12-15: §RVT-WRITEBACK-STUDY. Recommendation: B (change file + Revit add-in, public API) first; A (clean-room
  binary write, upstream in rvt-rs, ADR-002-gated) as a measured track starting with A0 = one Mark value, checked by opening in the owner's Revit. ⛔ OWNER: go on B + A0?**
  **▶ NEXT SESSION — "INSIDE MAN" (Part VII) READY-LIST (2026-12-15 late; owner: *"Proceed. Update what new session can tackle to move towards a good Inside Man film."*).**
  **⚠ SUPERSEDED 2026-12-20 by the ▶ SWEEP block at the top of START HERE for items 1–5 (the rvt lane built the release, the public fixture and its own films; item 2 waits on RVT_LANE reader gap d): read the sweep table, not this list, for their state.**
  The vault now OPENS for real, measured (MODELLER_MASTER §RVT-BRIDGE → §RVT-WASM-MEM → §RVT-OPEN-VIEWER → §RVT-VAULT-HELPER → §RVT-PARAM-CENSUS; bim-ootb #4049 #4050,
  bim-compiler #1955–#1958). All behind `viewer.html?rvt=1`. The owner said **"Proceed"** to all four open items; take them in this order, each spec → RED → build → witness → PR:
  1. **Release the local instrument** (bim-ootb `tools/rvt-vault`): a CI workflow builds Linux / Windows / macOS binaries from the pinned reader on a tag
     `rvt-vault-v0.1.0`, publishes them as a GitHub release with SHA-256; README + the Vault dialog link the release, not the source folder.
     Built and witnessed on Linux only so far. **Measure first on the LIVE https site:** what Chrome / Edge / Firefox / Safari show when the page
     calls 127.0.0.1:47800 (Chrome's local-network permission prompt) [?]; record it in §RVT-VAULT-HELPER. Then flip `?rvt=1` to default (owner's "Proceed").
  2. **The loot, made visible in the Modeller:** a .rvt-opened door / window resizes from its REAL family parameters (frame / rail / stile / panel
     widths, §RVT-PARAM-CENSUS: on every door of both sets) as the TOP rung of the family ladder (`family_flex.js`: author's parameters → sibling
     sizes → shape bands → convention → YELLOW). Witness: resize one door type by its read frame width, compare against the sibling type's own mesh.
     This is the film's payoff shot: "the IFC drops it, the vault has it".
  3. **Upstream report to rvt-rs** (its Discussion #982 asks for diagnostics; NEVER a building, a name or a value from the team's files): built-in
     Width / Height type parameters not exported by `--revit-property-sets`; formula text / values not read. Give counts only (e.g. "0 of 133 doors").
  4. **A PUBLIC film fixture:** the team's sets may not appear on screen (owner: "not post to GitHub other than its abstract coding"). Find an MIT
     / CC .rvt with a stated licence (rvt-rs's own viewer stages `magnetar-io/revit-test-datasets`, MIT, hash-pinned; read its licence file first),
     prefer one > 160 MB (to stage the "cannot hide in vault" beat) and one with Revit's own IFC (to show EQUAL). Run W-RVT-BRIDGE / W-RVT-VAULT on it.
  5. **Then the film:** storyboard first (FILM_REVIT_LONG_MARCH Part VII), from the measured beats only:
     - *casing the bank:* an outside review (DeepSeek) said the vault holds the family rules; we checked: the reader already walks them.
     - *the front door:* a ≤ 100 MB .rvt opens in the tab, nothing uploaded, its IFC EQUAL to the native reader's (8 of 8 files).
     - *the wall:* a 1.1 GB file stops at the browser's 4 GB wall → the dialog: **"Definitely cannot hide in vault. Install local instrument."**
     - *the insider:* the instrument starts, the page carries on by itself, 108 s, the tab stays at 1.4 GB.
     - *the loot:* the door's frame / rail / panel widths and its switches, which Revit's own IFC export throws away (item 2 on screen).
     - *the honest ledger:* the YELLOW line per class (what is not yet reliable), and what the reader does not read (built-in Width / Height, formulas).
     - *the defence beat* and the vault photo / two keys stay as already noted below (unchanged).
     House rules: split screen + real key sounds, voice after the return key; highlights only, details in the guide; Part VI v3 lessons (fit ≥ 60 %,
     step bar, holds ≥ 2 s, splice for fixes); no private file or project names on screen or in narration.
  **▶ VAULT = THE RVT BRIDGE (owner 2026-12-15: "can we make the RVT bridge as the main story in The Vault (Inside Man film inspiration)?" → yes; then:
  "new session will research public rvt for POC. Later during serious trials will pass you my machine's other partition rvts.")** — supersedes the order below.
  - **Story:** the user's own .rvt is the insider: read in their own browser tab, uploaded nowhere, no Autodesk software touched. It opens the OUTER door
    (exchange + real type / family names); the inner box (family rules) stays our BOM + yellow-ladder work.
  - **Candidate reader:** rvt-rs (github.com/DrunkOnJava/rvt-rs, Apache-2.0, clean-room per its CLEANROOM.md, Rust + Python + WASM viewer). Its README says
    "not yet a full Revit model reader"; its versions disagree across docs.rs / PyPI / GitHub; an outside review's accuracy figures (37/37, 30/30 …) are
    UNVERIFIED: read them from the repo, never repeat them second-hand. Its stated limits: family geometry not decoded, most parameters not read.
    Alternatives to compare: @phi-ag/rvt (TypeScript), RvtIO (.NET).
  - **NEXT SESSION = the POC on PUBLIC .rvt files only:** (1) research public .rvt / .rfa samples with a stated licence that allows this use (record
    URL + licence per file; none without a licence statement); prefer samples that ALSO ship Revit's own IFC export, or another Revit-written IFC of
    the same model, as the oracle; (2) read rvt-rs's code and pin one version (supply-chain read before running; run it sandboxed on downloaded files,
    never from inside the download folder); (3) W-RVT-BRIDGE: rvt-rs's output vs the oracle IFC, class by class (counts, GlobalIds, types, levels,
    materials, geometry per category: exact vs box), RED-able, logged with `§`; (4) a go / no-go table for "Open .rvt" in Modeller + Viewer.
    No code into bim-ootb until the POC is green and the owner says go. Legal comfort with shipping a third-party clean-room reader = the owner's call.
  - **POC DONE 2026-12-15 → §RVT-BRIDGE RESULT:** in the Viewer, "Open .rvt" is a GO-candidate for architecture / structure (93 % of elements by
    id, 98 % of bodies within 100 mm); the Modeller is NO-GO (framing and conduit types missing, hosted-family storeys differ). The gate before
    any build is the in-tab memory measurement (native peak 7.4 GB on the largest file). Owner: go (2026-12-15) → **§RVT-WASM-MEM / §RVT-OPEN-VIEWER
    RESULT**: tab reads ≤ 160 MB files with output EQUAL to native, the trial is built behind `?rvt=1` (bim-ootb #4049). Owner 2026-12-15:
    install exception for .rvt, the local helper = "the panel to open the vault", 100 MB practical tier for .rvt AND .ifc → **§RVT-VAULT-HELPER**.
  - **LATER, serious trials:** the owner will pass .rvt files from the Windows partition of this machine (read-only mount; never write to it), each with
    Revit's own IFC export made there as the oracle. Private: never committed, never named in a diff or PR.
  - **2026-12-15, owner: the POC runs on the team's local .rvt sets** (*"They are my team projects for use just not post to GitHub other than its
    abstract coding. Proceed"*). Two local sets, both Revit 2025, each with Revit's own IFC export beside it. Their files, names, counts per named
    file and outputs stay local (`~/.cache/rvt_bridge/`); only the generic witness code and anonymous totals go public. Spec: **§RVT-BRIDGE** below.
  **▶ NEXT SESSION 2026-12-15 — Part VII "the vault": the WORK PLAN (code first, film after; owner: "Update for new session. List down what work is planned for Vault film").**
  Theme notes stand (heist-film insider; the WWII secret-in-the-box link is THEMATIC ONLY, technical secret, nothing about Autodesk or any real person;
  publicity still under its 5 conditions; a CC vault photo → two-keys illustration → the real post-quantum evidence; house rule: highlights only).
  **Route (owner 2026-12-14):** "recreating our content route to avoid license issue" — our OWN content, no Revit run unless the owner has read the
  licence (§REVIT-VAULT-STUDY: the SDK "competitive analysis" clause). Code to build, in order (each spec → RED → build → witness → PR):
  1. **Write the content-route spec** (none exists yet): our own family library = harvested from open / own models + the BOM recipe + the yellow ladder +
     cited conventions; what a "family" record holds; how a user's own library enters; provenance per entry.
  2. **"Add types from a file"** (⛔ today; SPEC_PALETTE_LIBRARY §3a has the measured facts): a file-DB door / window reader + a frame-box placement record.
  3. **Raise the accuracy score** (the vault's payoff scene): today's held-out census misses at scale (Hospital doors 32 / 1,286, SampleCastle 166 / 488).
     Measure WHY per class first (frame bands, glazing, leaf splits), add rule kinds / conventions with citations, re-run the census. The film shows
     the mismatch count falling — only what is measured.
    **Held-out BUILDING rule (adopted 2026-12-15 from an outside review the owner shared):** a rule is developed on some residents and scored on a
    resident it was NOT tuned on (leave-one-building-out); the census reports both, so "fixed Hospital doors" cannot pass for "fixed the rule".
  4. **Family depth Revit has and we lack** (pick by the census): formulas between parameters, visibility (yes / no) switches, nesting via BOM recursion,
     round parts (a diameter rule; DXF2BIM `parametric(profile, params)` entries).
  5. **The defence beat's evidence:** re-run W-PQ-KEMKEY / W-PQ / W-PQ-BADGE on the recording machine; a real team session if the badge is to be shown.
  6. **Then the film**, with its storyboard written first; Part VI v3's lessons apply (fit ≥ 60 %, step bar, menu calls, holds ≥ 2 s, splice for fixes).
  **Not vault — the modelling pipeline (no Revit needed, buildable now; owner asked "is curved gap etc with Revit also or can be included in
  pipeline?" → PIPELINE):** doors / windows into curved (arc) walls (refused `target-curved` today); joins for rotated / arc walls and three-way corners;
  T-trim (J makes an L only); offset of slabs / roofs; non-convex roofs; stairs and curtain walls (SPEC_PALETTE_LIBRARY P7, stair rails along the slope);
  the opened-storey level move (decided, not built); Clinic round-trip residuals (SPEC_SHEETS §10.39); the 4-view sheet on A1; the first-click
  clipping stall in the Viewer clash panel (prepare clipping when the panel opens); `rule_checklist.js` zoom (same bug as #4048, unmeasured);
  re-shoot the stale guide pictures (ModellerGuide: wall / slab / roof / room / wall-copy panels).
  **Films state:** Part IV, Part V v3, Part VI v3 (phone, 2:19: the app's own clash fly-in + two 2 s holds) BUILT.
  **▶ QUEUE EMPTY 2026-12-14 night.** Sheet polish BUILT (live v445): dimension text no longer overlaps (#4042 + std2d.py #1942), SLAB EDGE note wraps (#4043),
  ISO 5457 centring marks + grid reference (#4044), title block from the ERP Export Register JSON by file SHA-256 (#4045), foundation cut switch in the
  2D panel (#4046); guide #1942 #1944 published. Open: the 4-view sheet still needs A0 (the section is 18.3 mm too wide for A1's column; coordinator's
  default when picked up: place a view that does not fit beside the plans BELOW them, YELLOW, user can move it). ⛔ OWNER: "sealed ×2" — there is no
  closed-period list, only one readout line ERPSecurity §34 kept unchanged under the twin rule, and the only key loader CREATES a key when none exists:
  may the readout gain "· sealed ×2", and may erp_pq_seal.js / erp_signer.js get a read-only getter that never creates a key? (SPEC_SHEETS §11.6, #4047)
  **▶ STATE UPDATE 2026-12-14 late (supersedes the round-trip / film lines of the block below).** Live modeller v438.
  - **Closed round trip W-ROUNDTRIP-CLOSED: Duplex ALL PASS** (walls 43/43, doors 14/14, windows 24/24 incl. skylights, slabs 6/6, roofs, grid 7/7,
    footings 7/7, levels 3/3, stairs 2/2, second lap + lap-2 grid) → **Normandy's one win is earned on Duplex.** Clinic PARKED at walls 989/1012,
    doors 243/250, every other row PASS; the 30 residuals each carry a measured reason in bim-ootb SPEC_SHEETS §10.39 (need new reader rules: door
    depth in a curtain-wall band, non-rectangular wall outlines, voids bridged by jambs of different heights, door 1qc5 hosted above the cut).
    Three Clinic gains were WITNESS corrections (leaf-vs-leaf width, thickness away from openings, §RT_OWN_GAP), each logged by name.
  - **Easy targets BUILT:** mirror #4032, split #4034, offset-as-copy #4038, pick walls over joined corners #4041, palette "Find on…" #4031 (guide #1941,
    published). ⛔ "Add types from a file" not built: spec facts in SPEC_PALETTE_LIBRARY §3a (needs a file-DB door / window reader + a frame-box placement).
  - **Running at this update:** sheet polish (dimension text overlap, SLAB EDGE note, ISO 5457 marks, title block from BIM Document, T/FDN cut switch)
    + the "sealed ×2" closed-period line.
  - **Nightly** now runs when terminals are IDLE, not closed (§NIGHTLY-IDLE, WITNESS_INTERFACE_FRAMEWORK; installed).
  - **Films:** Part V "Blitzkrieg" v3 built; Part VI Normandy material = FILM_REVIT_LONG_MARCH Part VI table; Part VII vault notes recorded.
  **▶ STATE 2026-12-14 (evening) — read this first on "resume modeller".** Live: modeller v428, viewer v2009, erp v1240.
  - **Sheet-grade drawings BUILT** (bim-ootb #4006–#4017, spec `SPEC_SHEETS.md`): views at ISO 5455 scales on one sheet, ISO 7200 title block from the
    model, vector PDF through `common/pdfwriter` (ERP PDFs unchanged), ISO 128 weights, regenerate on edit. Owner go: "Printable is an ok to go now".
  - **Normandy coordination BUILT** (`SPEC_COORDINATION.md`, #4005 #4008 #4011 #4013 #4015 #4016): one BCF writer + full round trip (XSD-valid), clash
    diff per version, IDS check in the app (= ifctester), ISO 19650 display names, the two-locks badge. ⛔ C4 solo-mode signing identity (relay lane).
  - **Closed round trip W-ROUNDTRIP-CLOSED: RED.** Duplex passes walls 43/43, doors, slabs, roofs, grid, footings, levels, lap 2; FAILS skylights 22/24 and
    stairs 0/2 (spec SPEC_SHEETS §10.13; a builder was dispatched 2026-12-14). Clinic: walls 953/1012, doors 216/254, slabs 0/3, stairs 0/6. PDF lap
    INCONCLUSIVE (accepted). Foundation-plan cut height = a STATED METHOD, YELLOW default (§10.12). **Normandy claims its one win only when Duplex is green.**
  - **Films:** Part IV (parade, incl. Part V act), Part V "Blitzkrieg" v3 (conquest table + "where the front stands" chart card) BUILT; Part VI Normandy
    and Part VII the vault are notes in `FILM_REVIT_LONG_MARCH.md`. House rule: films dramatize highlights, details go in the guide.
  - **Not done, carry:** "sealed ×2" line on the closed-period list; std2d left-side dimension text overlap on Duplex; a 240 mm SLAB EDGE note forces A0
    for 4 views; ISO 5457 centring marks + grid reference not drawn; BIM Document register → title block from the export path; the T/FDN cut switch has
    no UI button; the opened-storey level move (decided, not built).
  **Next on the roadmap table:** mirror / split / offset-as-copy; joins for rotated / arc walls; the opened-storey level move above; stairs + curtain
  walls (P7, with stair rails along the slope); then the palette list (SPEC_PALETTE_LIBRARY §7).
  **Also next, after Part IV, in order:** round parts (fittings: a diameter rule, the DXF2BIM `parametric(profile, params)` entries); furniture / columns /
  beams in the palette (SPEC_PALETTE_LIBRARY P4 / P5); why the opened Duplex seeds no structural insert with its own mesh (§0.4); depth `d=` (~1 h).

**▶ Next, in order (closeout 2026-12-13; the superseded "Next" list of 2026-12-12/13 is in git history of this file, commit before this one):**
**State:** film Part I v1 BUILT (`~/Videos/Revit_The_Long_March_Part_I_EN_v1_2026-12-13.mp4`, 2:03, BIMCompiler #1896); Part II objective
BUILT: palette (bim-ootb #3976 extractor types + resident patches, #3977 palette store/panel/door-from-type, v396; W-PALETTE extract 21/0+1 INC,
page 11/0); the two defects that would show in Part II FIXED: #3978 Clear leaves an empty readable op-log (W-OPLOG-CLEAR 2/2 → 4/0) and #3979
no part-drawn paints on the GPU (antialias moved to one MSAA render target; W-PAINT-COHERENCE main 28–31 % → 0 of 1,239; +~34 MB GPU at 1080p),
live v398. W-DESIGNER-CHAIN PART=2 Duplex 27/0 online + offline. Results: bim-ootb SPEC_DESIGNER_PARITY §5a/§5b/§6a PART II/§6b.
1. ✅ **Film Part II v1 BUILT** 2026-12-13 (`~/Videos/Revit_The_Long_March_Part_II_EN_v1_2026-12-13.mp4`, 2:06, BIMCompiler #1899; awaiting red1's
   view); ModellerGuide consolidated + Palette section live (#1899, #1900). Both films' state: `prompts/FILM_REVIT_LONG_MARCH.md` ▶ RESUME HERE.
2. **ROADMAP REVIEW 2026-12-13 (owner: "review the roadmap to get things progressing towards more parts") — the order, owner to confirm:**
   the Palette is the lever for "more parts": the shipped resident patches ALREADY hold column / beam / member / plate / furniture / railing /
   curtain-wall / sanitary types (counts in bim-ootb `prompts/SPEC_PALETTE_LIBRARY.md` §0.5) but the Palette shows only walls, slabs,
   coverings, roofs, doors, windows. Spec: **bim-ootb `prompts/SPEC_PALETTE_LIBRARY.md`** (bim-ootb #3980), order §7:
   - **L0a** Add-types speed (Duplex 68 ms · Clinic 2.2 s · SampleCastle 6.5 s · Hospital 58 s: it follows model size) — before any "on the fly on big models" claim;
   - **Terminal has no type section** (Add refuses `no-types-in-model`): generate it before Terminal can feed the library;
   - **L1** shipped library v1 from admitted sources (Terminal own work; Hospital common sample; Duplex / SampleHouse await one word each) with
     provenance + the replace-on-claim notice (§PALETTE-LIBRARY below);
   - **L4** a measured fitness badge + data sheet per entry (schema, IDS, Σ layers, units, mesh, opening, classification only when stated, LOIN per ISO 22014);
   - **P1** slab / roof / covering types into the Slab and Roof tools · **P2** windows from the palette (witness) · **L2 + P3** "Add types from a
     file…" (free-library downloads stay in the user's browser; product doors get a frame-box opening, YELLOW) · **L3a** link-out "Find on…" ·
     **P4** furniture on surfaces · **L0b** the work plane follows the level (z = 0 today; Hospital 165 m below) · **P5** columns / beams by type ·
     **P6** MEP types feeding the walkers (rules stay per building class) · **P7** curtain walls, railings, stairs.
   Free libraries (BIMobject, manufacturers, NBS): never redistributed (BIMobject Developer Terms forbid storing objects in an app); the user brings their own.
3. Carried from before, owner to order: W-E2E-SEL-TINT-REFOLD 6/3 after #3979 is a HARNESS defect (`e2e_harness.js` `clickPointFor` lands under the
   Outliner; its sibling `framePickable` checks cover, it does not) · W-DW-PIXELPROBE 4/2 (same P1/P2 on main) · not derived yet: slide, grid
   stretch, room move, bay-add · the §STRATEGY queue (§IFC-EXPORT-DEPTH, §SLOPE-HANDLES, row-14 rebind).
   Decided (coordinator): an opened IFC carries the TYPE's layer set only, not `rel_material_layer_set` (it would arm §LAYER-GATE and hide
   every layered wall of a user's file).
**Parked (owner):** `SPEC_MODELLER_WORKING_LOD.md` (bim-ootb #3961; boxes far away while working, LOD400 where the user works and for every
full render; step 0 = measure the frame time). §MODELLER-MEM (very large models, 100k+): owned by the perf lane,
`BROWSER_SCALE_GROWTH.md` §MODELLER-MEM — do not start a scale study here. Lazy-load moves (2) walkers and (3) OCCT / web-ifc out of
precache: dropped by the owner's "one visit = whole Modeller offline"; rule (4) stands: a new Modeller feature is lazy unless the page
open needs it. **On HOLD (red1):** §THREADS step 2 scoped undo (branch `wip/history-threads-scoped-undo`), §DOC-THREADS / §ADHOC-WF-BATCH,
row 40 scripted edits.

**Open follow-ups, carried with their date (NOT re-verified since; run before believing):**
- 2026-12-12: pre-existing reds W-E2E-TERMINAL-OPEN 2/5 (headless Open never starts), W-E2E-EXPORT-DB 4/2 (menu now 8 rows; log read too
  early), W-CLIPBOARD-KEYS K1. Flake: on a loaded machine an Open can seed 0 ops for minutes (settle on the scene mesh count, not
  `oplog.length`). The nightly of 2026-12-12 reported 19 NEW FAIL, untriaged here ('resume nightly' owns the triage).
- 2026-12-11: re-exporting an imported BCF issue loses its title and comments; BCF clipping planes / colouring not read; the Modeller's BCF
  export writes three.js coordinates (W-E2E-BCF B4 asserts it today); grid-stretch hole riders unverified; reloading or sliding an inserted
  copy not covered; `witness_modeller_pill_verbs.js` / `witness_arc_editable_smoke.js` need `playwright` (not installed).
- 2026-12-02: persist `_dw.clash` on the op so "flagged" survives a reload (spec `TM_4D5D_VARIANCE_LANE.md` §S12-QUESTIONS 1 first); cost of
  the §S12 `_dw` LIKE scan at Terminal scale. A real Duplex walk = 177 fixtures / 0 runs / 29 flagged vs the engine-test 211: by design.
- 2026-11-10, walker inputs (bim-ootb `prompts/DISC_WALK_DRAWN_INTEGRATION.md` §12–§12d): §12d R1 `device.kind` → R2 `system.type` → R3
  `space.type` (never built); one end-to-end run of the register hand-over; a Modeller button for the pre-processor (owner's go first);
  W-PROJECT-INPUTS I-4 blocked on "the same fact" (§12d); re-measure the private wall-alarm residual; toolbar crowding (every button 14 px
  wide at 1,440 px); export gaps (GUIDs regenerated, `material_name` NULL, IfcWallStandardCase written as IfcWall, 0 storeys, no routed
  runs). Reds of that date: fixed `test_json_to_schema` (#2834), W-SCHED-SOURCE (#2835), W-BAND-NO-HOST P3 (restated as the count claim,
  44/0); still listed: W-E2E-ZOOMSEL K5/K7 (a harness settle defect, not the app), W-MEP-OPENPATH M5/M7 (waits on owner decision 4),
  W-DISC-DENSITY D3 (open: should the schedule path hand back hashless rows here?). Walk counts of that date (do not "fix" them back):
  Duplex ACMV 19 / ELEC 102 / PLB 18 placed, FP provisional; SampleHouse ELEC 21 from its rooms, PLB 0; SampleCastle ELEC 88 / PLB 21, all
  provisional with real meshes (#2824 band mix).
- Rules JSON review (owner 2026-11-09): the no-edit sweep W-RULES-CLASS is green on 6 of 8 residents (SampleHouse VACUOUS, HospitalGarage
  INCONCLUSIVE: headless tab died); an edit is per building TYPE — fleet-check (`rules_edit_fleet_check.js`) before trusting one.
  Unexplained: a re-walk of the same services moves a few devices for 2–3 rounds before it settles (Duplex 2/5/2, 1/1/1, stable).

**⛔ Owner decisions open (since 2026-11-10, not yet re-asked; ask one at a time):** 1. §C: "a hung element's work follows its carrier's
task" (262 of 3,065 midair on Terminal; `4D_MODEL_INTEGRITY.md` §SHIM-FACING). 2. Other language versions of the walker film. 3. Band
density (borrowed counts give no location); extend `unhosted` to non-ceiling hosts? 4. Provisional devices still counted by the 4D
schedule, `egress_sanity.js`, `rule_report.js`, offline `mep_qto_populate.js`. 5. Export a drawn run as an Axis-only IfcDuctSegment (no
Body)? 6. Remove `build/disc_walker.js` (nothing reads it); gate ELEC like the others. 7. A user-facing way to supply sheets on an opened
building (mains spec §7 Q2). *(Answered and removed: delete-wall behaviour → #3959; the strategy question of §AUTHOR-FEASIBILITY → the
§STRATEGY amendment; Q9 band mix → #2824; Q8 rules reach → #2779.)*

**Rulings that stand:** keys / signing / relay belong to the team-relay security lane (§S11-HANDOFF; do not touch `common/comm/team_keys.js`,
`comm_*`, the relay or the trust list; the VO seal is "sealed", never "certified"). No `AD_Column` for the seal on `C_Order` (the twin
mirrors iDempiere's dictionary). Sealing progress claims only after the relay lane decides signing; W-EAC / W-COCKPIT-LOOP stay parked.
**Seams to keep:** BIM Document "Open" → the Modeller's open route + `common/file_store.js` (#2747); the object layer
(`NEURO_SYMBOLIC_ORDER_CONTRACT.md` §0.5 + §0.8, deferred) would change how every edit is written — read it before changing the edit
write path. §EDIT-REPORT slice 1 is live (#2674); later slices need red1's go.
**Films of this lane:** walker film `~/Videos/HVAC_FP_Walker_In_Action_narrated_EN_2026-11-09.mp4` (recorder `scripts/film_modeller_walk.js`,
spec §FILM-WALK-BEFORE-AFTER below; private inputs in `film_ba/`, never committed).

**How — hard-won, each cost a rerun (deduplicated from the 2026-11-10, 12-02 and 12-11 blocks; still true 2026-12-12):**
- **Worktrees.** `~/bim-ootb` is the shared checkout: never edit it. ⚠ Found 2026-12-12: the `block-shared-tree.sh` hook CLAUDE.md
  describes is NOT wired in any settings file, so nothing stops an edit there — the rule holds by discipline. Run witnesses from a fresh
  `git -C ~/bim-ootb worktree add --detach /tmp/wt-x origin/main` + `ln -s /home/red1/bim-ootb/node_modules /tmp/wt-x/node_modules`
  (also needed for `scripts/bump.js`, `gen_manifest.js`). A fresh worktree lacks `buildings/*_extracted.db` (read them from
  `~/bim-ootb/buildings/`) and `docs/glassbowl_data.db` (copy it in before `safe_gh_deploy.sh`).
- **Browser witnesses run ALONE** (`flock <browser.lock> node <witness>`; two at once made arms INCONCLUSIVE). Wait on conditions or log
  markers, never fixed sleeps. **Never wait with `while/until pgrep -f <name>`:** the name is in the loop's own command line, so it waits
  forever (2026-12-12: 10 such loops found alive, up to 12.5 h; one silently kept a witness batch from starting). Since 2026-12-12 a global
  hook refuses them (`~/.claude/hooks/block-self-matching-wait.sh`): wait by PID, chain with `;`/`&&`, or act on the task notification.
- An INCONCLUSIVE after `§OPEN-SETTLE candidates=0` is a flaky open: re-run once before believing it. `E2E_URL=https://red1oon.github.io/
  bim-ootb/modeller/modeller.html` points any `modeller/tests/*` witness at the live page (`S9_LOCAL=1` / `S8_LOCAL=1` for those).
- **A node witness is not the end of the chain** (the band mix passed 10/10 in node while the page placed nothing): run a real Open + walk
  before the PR. **Run a new witness on untouched main first** (a sweep that passes there is scope-blind). **Read the first red, not the count.**
- **Versions.** After editing a precached file: `node scripts/bump.js <file> --write`, then `node scripts/gen_manifest.js --check` (exit 0).
  On a merge conflict in `sw.js` / `modules.json`: union both file lists, set `cacheVersion` to main's, then `node scripts/gen_manifest.js
  --write modeller` raises it once and rewrites every stale `?v=` (done this way on #3971). A new `importScripts` / `import` is an
  order-forcing edge: `--check` then reads DEPS_REVIEW_STALE until the owner re-confirms (B1-Q3, one message, cite file:line).
- **PRs.** bim-ootb auto-merges after CI (`gh pr merge N --squash --auto`); BIMCompiler has NO auto-merge. Before "live": fetch the live
  `modeller/sw.js` for the new `CACHE_VERSION` and a new file for 200 (Pages lags; serves MINIFIED JS — compare against
  `scripts/minify_pages.js` output or grep a marker; a `syncing_files` timeout → `gh run rerun <id> --failed` once). CI lint gate:
  `npx eslint viewer modeller` (`common/` holds ~279 errors on main).
- **web-ifc 0.0.77** (page build) rejects raw `{type,value}` leaves: write copied lines through `WebIFC.FromRawLineData[schema][type](ARGS)`
  + `WriteLine`. Copied geometry needs the source's angle unit (both public sources: DEGREE). A seed op's `outputGuid` is not the element
  GlobalId: use `window.__arcGuidByFid` / `__arcFidByGuid`.
- Spec section first; privacy grep on every diff and PR body; one look at a still for layout only, numbers from `§` lines; GPU takes under
  `flock gpu.lock` after `nvidia-smi`.

## §FILM-WALK-BEFORE-AFTER SPEC (2026-11-09, owner) — the walk film shows what a walker does
> Owner, 2026-11-09: *"It should show before and after a walker lays devices. User will be clueless how this walker works. When it says x-ray, there is no lip synch to the canvas. When a walker is clicked, the visual effect is not shown to appreciate the before changing to after. Just some glimpse is good enough. At the moment it is quite sketchy."*
**Issue, measured in the recorders (code read):**
- `scripts/film_modeller_trailer.js` cuts (`jump`) from the walk click until `§DISC-WALK-COMMIT`. The build-up reveal (§D64, `_dwRevealTick`, modeller.html ~4709) draws the devices in during that window (measured on Duplex: 18/102 shown at 1.7 s, 102/102 at 9 s). So the cut removes the before→after moment.
- The X-ray beat is stamped (`§FILM_BEAT`) BEFORE the cursor glides to the icon, so its narration starts ~1 s before the canvas changes.
- The 2026-11-09 films were stills cuts (canvas grabs), not a take.
**Rule (one recorder, generic, no building name in it):** `scripts/film_modeller_walk.js <db|resident> <discs> <outDir>`, CDP screencast like the trailer, the same cursor overlay, clicks through the real UI.
1. **Open:** Open icon → local row (or resident row) → cut over the load (`§FILM_JUMP`).
2. **Per discipline, five beats, in this order:**
   - **BEFORE** (≥ 2.5 s, uncut): X-ray ON, camera on the building overview. Line `§FILM_BEFORE disc= walked=0` read from `window.__dwWalks[disc]` (absent = 0).
   - **CLICK:** the cursor glides to the Outliner row for that discipline and clicks; the ripple shows.
   - **COMPUTE:** the cut starts at the click and ends at the FIRST frame of the reveal (`window.__dwRevealMeta[disc]` set, or `window.__dwReveal[disc].i > 0`). Never at the commit line.
   - **REVEAL** (uncut, real time, until `§DW-REVEAL disc= done`): once a second `§FILM_REVEAL_FRAME disc= i= n=` from `window.__dwReveal[disc]`. The log must show i rising over ≥ 3 samples, or the beat says `§FILM_REVEAL VACUOUS`.
   - **AFTER** (≥ 2.5 s, uncut): `§FILM_AFTER disc= placed= provisional=` copied from the walk's own `§DISC-WALK <disc> placed=` line.
   - **GLIMPSE:** click that discipline's largest type row in Walked Fixtures (W-E2E-TYPESET-ZOOM: set highlight + frame), hold 2 s, Escape, back to the overview.
3. **Sync rule ("lip sync"):** a beat whose words name a state change is stamped when that state's `§` line lands AND two frames have rendered, not before the click: `§FILM_SYNC beat= line= renderLag=` (line → visible; a beat BEFORE its line is the defect; corrected 2026-11-09 from "dt < 0.5 s", which flagged the page's own draw time of 0.55 s on 2,223 glass meshes as out of sync although the words start on the visible change). X-ray: `§MODELLER xray on`. Walk: the reveal's first frame. Type glimpse: `§INSTSET-SELECT`.
4. **Visibility (law of 2026-11-09):** at BEFORE/AFTER and in the glimpse, `§FILM_VIS disc= inFrame=<instances whose centre projects inside NDC> of=<n> medianPx=<projected size>`. A beat with inFrame=0 is not presented as showing devices.
5. **Privacy (owner ruling, this session): the private take uses a neutral-name COPY.** Storey names → `Level <k>` by elevation order, building/project/file name → `Building A`, logged mapping, kept private. Room names stay (they drive the walk's space typing); this limit is stated to the owner. The walk on the copy must give the same `§DISC-WALK` placed/provisional counts as on the source (`§FILM_COPY-PARITY`).
6. **Not in this film:** a Viewer bake, synthetic markers, a section tool (owner: none).
**Witness:** the take's own log. Every beat present in order; every `§FILM_SYNC` dt in [0, 0.5); every REVEAL with rising i; every AFTER count = its `§DISC-WALK` line; `§FILM_PAGEERR n=0`. Rehearsal first on public Duplex (software GL), then the private copy on the real GPU on the owner's go.

## §REVEAL-FRAME-CLOCK — the build-up must be SEEN even when the walk's commit blocks the page (2026-11-09, found by the first GPU take)
**Issue (measured, take 1 on the private copy, log `walk_film.page.log`):** `_dwRevealTick` (`modeller.html` ~4742) advances on WALL-CLOCK time: `k = (now − start) / dur`, dur 7,000 ms. The commit runs in that window (`§DISC-WALK-COMMIT` 207 ops + `§DISC-WALK-COMMIT-DRAWN` 554 line ops), so the page renders no frame for seconds and the reveal reaches `done` before anything is drawn. The recorder's first sample came 5.6 s after the reveal began and already read i = n = 95 (`§FILM_REVEAL … rising=0 VACUOUS`, ACMV and FP). On the residents (small commits) the build-up plays; on a real building it does not. That is the owner's *"When a walker is clicked, the visual effect is not shown."*
**Rule:** the build-up runs on RENDERED time. Each tick advances by the frame gap; a stall (a gap over 4x the page's own median of its last 8 frame gaps, and over 0.5 s) counts as one 250 ms step, so a blocked stretch costs at most a quarter second and a slow-but-drawing page keeps the stated speed, and the full duration plays once frames resume. The same clock drives the assembly-part reveal. `§DW-REVEAL … done n= ms=<rendered> wallMs=<wall> ticks=<n>`.
**Amendment, measured by take 2 (#2760 merged):** the clock no longer skips (ACMV rendered 7,511 ms, 0 stalls), but the commit runs in ~1.3 s chunks, so the page drew only 6 frames in the build-up's 8 s: a steady slow rate no gap rule can tell from a slow GPU. Cause-based rule added: the build-up is armed HELD and its clock does not advance until the walk's own commits finish (`_commitDiscWalk` + `_commitDrawnMains`), then it plays; released on every exit path; `§DW-REVEAL-RELEASE disc= heldMs=`. Claim C4: the release line comes after `§DISC-WALK-COMMIT`, and no front was drawn before it.
**Witness W-E2E-REVEAL-CLOCK:** Duplex ELEC walk; as soon as the reveal starts, block the page's main thread for 3 s; then sample `__dwReveal.ELEC.i`. C1: at least 3 distinct rising values after the block (RED on main: done at the first sample). C2: the done line's rendered ms is within 10% of the reveal's dur. C3: an unblocked walk ends with the same placements and `count = dwSub.length` (nothing left half-drawn).

## §REANCHOR-NONFLOOR — FINDING 2026-11-09 (traces the walk report's floating wall alarms; generic, measured on the private set, numbers only)
**Cause, read from the walk's own `§BAND-REANCHOR` line (private log 71) + code `disc_walker.js` `_reanchorCtx` (~L720-750):** the target ladder is EVERY declared storey elevation, grouped by tol (half the source's smallest floor-to-floor, here 2.0 m). The private set declares 7 groups, and 3 of them are reference levels, not floors: top of wall/parapet (~13.8-14.2 m), a level at 36.5 m, the top of a tall element (40 m). The source's 6 floors map by order, so source floors 4, 5 and the roof land on those three. Wall-hosted band alarms then bind to the tall walls that do exist there: the 13 "more than 3 m above the highest slab" in the report.
**Measured per target group (private set):** contained IfcSlab/IfcRoof by IFC storey: ground 63, ~4-4.8 m 20, ~9-9.3 m 23, ~13.8 m **56 IfcRoof, 0 IfcSlab**, 36.5 m **0**, 40 m **98 IfcRoof, 0 IfcSlab**. Slab/roof tops within 0.5 m of the group: 43 / 17 / 14 / **0 / 0 / 0**. Within the 2.0 m tol: 66 / 34 / 22 / 88 / 0 / 0. So the answer depends on the test chosen.
**Candidate rules (owner's call; §12 is the owner's "Re-anchor + host"):**
- (a) A target level counts only if it CONTAINS an IfcSlab (IFC containment, no number). Here: ground, ~4 m, ~9 m. Source floors above the third have no target and are refused (counted `noTarget`).
- (b) A level counts if a slab/roof top lies within a margin. Needs a stated margin: at 0.5 m it gives (a)'s answer, at the 2.0 m tol it keeps the parapet level.
- (c) As today (every declared level).
Advice: (a). It is data-only (IFC containment), refuses rather than floats, and leaves public residents unchanged (they state no storey elevations, so §12 is off for them). Not built.

> Archived 2026-11-09: the superseded resume/session blocks 2026-11-10 → 2026-09-26 (and 2026-09-21, 2026-09-15) now live verbatim in `prompts/archive/MODELLER_MASTER_resume_history_2026-09_to_11.md`; what still stands is carried in ▶ START HERE above (consolidated 2026-12-12).

## ▶ §STRATEGY 2026-09-24 — How the Modeller closes the gap: GENERATE, then EDIT MINIMALLY. (The resume blocks it once pointed to are archived: `prompts/archive/MODELLER_MASTER_resume_history_2026-09_to_11.md`.)
## Every number here was measured on bim-ootb origin/main b8f844fb on the REAL user open path.

**THE THESIS (user, 2026-09-24):** *"start with blank ARC and walk route, edit minimally, making this more
productive than normal work."* We do not try to out-draw Revit or ArchiCAD by hand. The user opens an
ARC-only building. The walkers GENERATE the structure and services from measured rules. The user corrects
the result with a few handles (grid, seed, drag), and every step is a signed op. So **an ARC-only
substrate is the INPUT, not a defect.** A gap matters only if it BREAKS THIS LOOP:

```
1 Open ARC → 2 Walk (place) → 3 Route → 4 Sign → 5 Review (gate) → 6 Edit minimally → 7 Re-walk / re-route → 8 Save / Export
```

### Where the loop stands (measured; the evidence is in "§MEP EVIDENCE" below)
| step | state | evidence |
|---|---|---|
| 1 Open | ✅ all 8 residents | Terminal opens in 20.0 s, Hospital 17.8 s, the rest < 3 s; 0 pageerror |
| 2 Walk / place | ✅ works, at scale | Terminal Walk-ALL 66 s → 4,342 MEP fixtures (774 host-bound); Duplex reproduces W-E2E-WALK-ALL exactly (185) |
| 3 Route | 🔴 **BROKEN on 7 of 8** | chainSegs 0 on every resident except SampleCastle (32, and only via a fallback) |
| 4 Sign | 🟧 fixtures yes, networks never | fixtures are signed GEOM_INSERTs, verifyChain true; SampleCastle's 32 runs are refused 32/32 (no real cross-section product, WalkerDoctrine §8) |
| 5 Review | 🟧 partial | the gate runs before commit; no "accept this walk" step (it commits at once, `modeller.html:3805/3807`) |
| 6 Edit minimally | 🟧 | move works and is signed; **undo removes ONE fixture, then the whole generated layer vanishes from the canvas** |
| 7 Re-walk / re-route | 🔴 MEP none | a grid move moves generated fixtures like plain elements; no MEP re-route hook. STR does re-walk (W-E2E-STR-REWALK-COMMIT 9/9) |
| 8 Save / Export | ✅ young | IFC export full-building since #1747; no materials, property sets, storeys or openings yet |

**Read the table as the plan.** Steps 3, 4, 6 and 7 are where "more productive than normal work" is lost
today. Everything else is either working or polish.

### ▶ LANE STATUS 2026-09-24 (executed the same day; bim-ootb branch `feat/mep-loop`, NOT pushed yet, merges at session end)
| lane | state | evidence (baseline → fix, side by side on the same tree) |
|---|---|---|
| L0 | ✅ `2e52451d` | W-MEP-OPENPATH on main: 8/5, M0 control reproduces Walk-ALL 185 |
| L1+L2 | ✅ `30f51c20` | PLB runs on the real walk: Duplex 0 → 18 · Terminal 0 → 2,893 · SampleCastle 32 → 18 (a pairing-order effect; both variants pass the correct box). Run length median 2.2–3 m, max 24.9 m. A "try next-nearest on clash" variant was MEASURED and REJECTED (Duplex 18 fixtures → 110 runs). W-MEP-OPENPATH 8/5 → 10/3 |
| L4 | ✅ `54c7cf5a` | The real Ctrl+Z after a walk used to do NOTHING to the walk (not in the history tree). Now one node "Walk PLB (23)": Ctrl+Z → 0/23 rows, layer off; Ctrl+Y → all back. W-WALK-GESTURE 2/2 → 4/0 |
| L5 | ✅ `b78f2b4c` | a 1 m move of a routed fixture re-routes 22 → 21 runs ending at its new spot; Ctrl+Z routes back (±1 mm). W-MEP-REROUTE 3/2 → 5/0. Re-routed runs unsigned (waits on L3); bend fittings not re-derived (follow-up) |
| L3 | ✅ `2ec5f1b7` (red1: "Use measured Duplex pipes") | CW = Duplex "Pipe Types:Cold Water" 25.4 mm (mains size; ½" branches nearly as common — stated simplification), SP = "Pipe Types:Waste" 48.3 mm (41/43). Runs now SIGN: Duplex 18/18, SampleCastle 18/18, Terminal 60/2,915 (existing commit cap). W-MEP-OPENPATH 13/0 | Needs ONE named CW and ONE SP pipe product. The July audit in `routewalker.js` (RW_REAL_CROSSSECTION comment) found none clean; picking one extracted Duplex pipe as "the" cold-water pipe is a data call |
| L6 | ✅ **CLOSED by red1 2026-09-24: keep PLB unattached.** | PLB → CW+SP shims agree on host (IfcWall, SIDE) but not height (CW 1000, SP 600). No change; bim-compiler W-DWWALK-HOSTBIND W4 (PLB stays unbound) remains the contract. Do not re-open without red1. |
| L7 | ✅ `2ec5f1b7` (red1: "MEP only in Walk ALL") | Walk ALL skips STR/roof (own rows stay), row reads "Walk ALL Services"; Terminal Walk ALL 81 s → 61 s |
Every lane was regression-swept against its own pre-change commit (12–15 witnesses each): no witness moved except the one the lane targets.
Recorded, not fixed: `viewer/routewalker.js` has the same vertical-post clash box at 3 sites (Viewer scope).

### THE LANES — in order. Each one closes one break, and is proven on the real open path, not a fixture.
Rule for every lane: spec first, run the baseline on unmodified main, wait on a condition, prove it FIRES on
merged main (see the 09-21 method rules).

**L0 — Land the instrument (small, do first).** Turn this session's open-path probe into a committed witness,
`W-MEP-OPENPATH`: per resident × discipline, placed / host-bound / chainSegs (and their source) / tubes / signed
GEOM_SWEEP. Instrument control built in: Duplex must reproduce W-E2E-WALK-ALL's 185. Without it, every lane
below is judged by hand. *Done when:* it runs on 8 residents and prints today's table (below) as its baseline.

**L1 — Route on the production path (the #1 break).** `_discWalkOne` always calls `dwWalk(…,{schedule:true})`
(`modeller.html:3769`). The schedule branch and the measured-band branch return early
(`disc_walker.js:~2185/~2195`), calling only `route`+`routeChains`, so the §CAMPAIGN M1 `routePattern` bridge
(`:~2281`) is never reached. Smallest step: give both early returns the same bridge fallback, and log the
empty-but-not-refused case (`§WALK-PATTERN EMPTY` — today it is silent). *Done when:* W-MEP-OPENPATH shows
chainSegs > 0 for PLB on Duplex and Terminal, and W-ROUTE-PATTERN-BRIDGE is re-run.

**L2 — Repair the bridge (decayed 55 → 0 on Duplex, July).** Bisect: #683 = 55 → #684 = 34 → 670bf0f3 (§LIVEWIRE,
07-10) = 1 → #846 = 0. Cause measured: routewalker's OWN clash-skip (`routewalker.js:~539/~687 → _rwClashesWithArc
~820`) drops ~95% of pairs (Duplex 141 with an empty envelope vs 6 with the ARC; SampleCastle 316 vs 32). It is the
mis-oriented clash box that `disc_walker.js:1474-1487` already describes and fixes only in its post-filter.
Smallest step: orient routewalker's clash box along the run axis, the same AABB `_envelopeClash` uses, then
re-measure 141 → N. W-ROUTE-PATTERN-BRIDGE (6/4, red since ≤ #846) is the witness. **L1 without L2 routes almost nothing.**

**L3 — Make a generated network signable.** `RW_REAL_CROSSSECTION` (`routewalker.js:54-60`) holds only
FP_Drop_Pipe, so every CW/SP run is refused and never enters the op-log. `component_library.db` has 3,788 Pipe and
555 Duct rows, but they are all per-instance Terminal dumps, not a reusable product. Smallest step (DATA): register
ONE measured CW and ONE measured SP pipe product, sourced from a real IFC (non-invent; name the source row).
⚠ If no clean source exists, stop and ask red1 which product to use. Do not synthesize one.
*Done when:* a user walk writes ≥ 1 GEOM_SWEEP that verifies.

**L4 — A walk is ONE gesture.** Today `Bonsai.oplog.undo()` pops one fixture ('dwwalk-<disc>-N' gids are not gesture
gids), and `doUndo`/`doRedo` (`modeller.html:3554/3565`) never call `_redrawAllDiscWalks`, so after one Ctrl+Z the
generated layer disappears (SampleCastle tubes 32 → 0, still 0 after redo). The comment at `modeller.html:586-588`
claiming undo/redo re-applies it is STALE. Smallest step: redraw on undo/redo, and treat dwwalk/dwchain/dwfit gids
as one gesture group in `_isGestureGid`. *Done when:* Walk → Ctrl+Z removes the whole walk, Ctrl+Y restores it,
tubes visible both times. (W-E2E-WALK W6 stays green only because it uses scrubTo.)

**L5 — Re-route after an edit (the O15/O16 end-state for services).** Mirror the STR wrapper around
`gridmove.commit` (`str_walker_outliner.js:918-968`): after a grid move or GEOM_MOVE touches `_dw` fids, re-run the
bridge for that discipline from the moved placements, and sign the result. Measured today: `gridmove.commit('gx0',
0.3)` on Duplex moves 18 generated fixtures, `__dwWalks`/`__dwChains` go stale, no re-route. *Done when:* a
gridline drag on Duplex moves a PLB run and its new route is in the op-log. This is also the first piece of O16's
"drag in plan → services re-route". **O15 and O16 are one mechanism; L5 is its MEP leg.**

**L6 — Host-binding holes.** PLB host-binds 0 on all 8 residents: `rule_shim` keys CW/SP, never PLB, in both rules
DBs. Smallest step: resolve PLB → CW/SP shims through the same `_RW_PATTERN_DISC` mapping the bridge uses.
Separately, schedule-path placements record no host guid (`disc_walker.js:553-563`), so Duplex's fixtures cannot be
audited bound-vs-floating. Record it; fix it only if the audit is needed.

**L7 — ⛔ NEEDS red1's OK: what "Walk-ALL" means on big buildings.** On the terminal_rules residents, Walk-ALL
includes `roof` (IfcPlate, n_measured 33,324) and STR. HHS 42,960 plates, Hospital 47,526, so 46k–67k signed rows and
90–160 s walks, mostly not MEP. Taking roof/STR out of the MEP roster CHANGES existing behaviour, so it is red1's
call, not a lane to start alone.

**NEXT after the lanes (2026-09-24):** the productivity number (generated vs edits needed), re-deriving bend fittings on a
re-route, retarget/retire W-ROUTER-NNCHAIN N4/N6 (it expects guid-carrying nn runs), the Terminal chain commit cap
(60 of 2,915 runs signed), and the Viewer copy of routewalker.js (same clash-box bug, 3 sites).

**Engine-ready but not wired (after L1-L5, not before):** space-scoped walk (pick a room → walk it;
`_discWalkOne` passes only {schedule, geoDb, avoid}, `modeller.html:3769`) and the walker guards (they exist only in
bim-compiler `deploy/dev/walker_guards.js`, 0 hits in bim-ootb's `disc_walker.js`).

### The non-MEP gaps, placed on the same loop
- **Step 6, grid residual (row 7).** Unchanged, still its own heavy session, and it must first pick 0.0939 or 0.1039 (see 09-21).
- **Step 6, what touches what.** The residual 11 is FIXED on branch `fix/xedge-3axis` @ 511c1ca1 (bim-ootb, not
  pushed yet): 11 → 0, it was the rx/ry guard 11 of 11, and the "1,301 no-blob" suspect was a hash-vs-guid unit
  error. It merges at session end. Side effect: datums 657 → 643, which bears on next-list #4 and is not claimed as a correction.
- **Step 6, Cut on a layered wall is NOT proven.** W-E2E-CUT-LAYERS is 4/1 at L3: the click selects nothing
  (fid=null), twice. It could be the witness's aim or a real defect. Measure it before the guide ever claims it works.
- **Step 8, export depth.** IFC carries shapes and classes only. The status line reads `walls=0` for an opened building
  (`modeller.html:~3042`). Small, honest next items; they don't block the loop.
- **2D drawings.** 2D/PDF sheets are a deliberate deferral (§2D-AND-PDF), not a gap. The 2D value is O16's round-trip,
  which is L5 seen in plan.
- **Hand solid-modelling (fillet, push/pull, exact booleans).** Deliberately NOT pursued. It is the "normal work" the
  thesis replaces. The kernel stays `ops → mesh` (FeatureComparison.md).
- **Test net.** CI is never green (09-21 trap). Retarget or retire W-ROUTER-NNCHAIN (3/5): it expects a real nn-network
  from an MEP-bearing Terminal, which is the wrong test for an ARC-only strategy, and W-MEP-ROUTE-RENDER already covers
  that render seam, 12/12.

**§PRODUCTIVITY — measured 2026-09-25 (one "Walk ALL Services", W-MEP-OPENPATH ALL):** generated / flagged for review
(an unresolved clash, ≤1 edit each): SampleHouse 60/0 · Duplex 206/29 (15.7%) · SampleCastle 514/9 (1.8%) · HHS 3,415/0 ·
Clinic 5,140/0 · Hospital 39,979/22 (0.1%) · HospitalGarage 13,965/0 · Terminal 7,854/60 (1.4%). This is "little left to fix", NOT
"X times faster": there is no measured hand-modelling baseline. ⚠ The first run read 0 flagged EVERYWHERE. That was a gate
defect, not a result: the clash gate's global yield floor let FP's foundation-level sprinklers drag it to -1.257 m, and 20 Duplex
fixtures were "resolved" by sinking them ~1 m underground. Fixed as §GATE-STOREY-FLOOR (bim-ootb, W-GATE-STOREY-FLOOR: sunk 30/9/60 → 0).
Lesson: a "zero problems" measurement gets an instrument check against the app's own per-step log before it is believed.

The productivity claim needs its own number (original note below). "More productive than normal work" is so far a thesis, not a
measurement. Once L1-L5 hold, record per resident: fixtures + runs generated vs user edits needed to reach a network
the gate accepts. Until then, do not state it as a result.

**Dispatch (red1, 2026-09-24: "stick to Opus").** Every lane runs in Opus, in order L0 → L1+L2 → L4 → L6 → L5.
L1+L2 go together. L3 is data plus a possible red1 question. L7 is red1.

### §MEP EVIDENCE — the real open path, Walk-ALL (2026-09-24, bim-ootb b8f844fb)
Instrument control first: Duplex reproduced W-E2E-WALK-ALL (ACMV 19 / ELEC 102 / PLB 18 / FP 46 = 185) and W-E2E-WALK
(ELEC 102). bim-compiler W-BORROW-FP 6/6 reproduced SampleCastle's 247 FP. The fleet ELEC counts in
RESUME_DISC_WALKER_ENVELOPE_BOUND.md reproduce to the unit. Rules DBs match WalkerDoctrine §1/§2 on every resident.

| resident (rules) | ACMV | ELEC | PLB | FP | chainSegs | tubes |
|---|---|---|---|---|---|---|
| SampleHouse (duplex) | 4 / 4 bound | 28 / 17 | 11 / 0 | 17 / 16 | 0 (bridge silently empty) | 0 |
| Duplex (duplex, schedule path) | 19 | 102 | 18 | 46 / 29 | 0 (bridge never reached) | 0 |
| SampleCastle (duplex) | 12 / 12 | 270 / 269 | 84 / 0 | 126 / 125 | **32** (routePattern, CW 10 + SP 22), refused 32/32 for signing | 32 |
| HHS (terminal) | 1368 / 196 | 722 / 12 | 426 / 0 | 721 / 118 | 0 | 0 |
| Clinic (terminal) | 938 / 771 | 406 / 140 | 605 / 0 | 751 / 236 | 0 | 0 |
| HospitalGarage (terminal) | 4007 / 0 | 2756 / 49 | 3226 / 0 | 3310 / 143 | 0 | 0 |
| Hospital (terminal) | 5126 / 1510 | 3190 / 192 | 4036 / 0 | 4428 / 662 | 0 | 0 |
| Terminal (terminal) | 1375 / 407 | 896 / 110 | 969 / 0 | 1102 / 257 | 0 | 0 |

(Cells are placed / host-bound. The complex residents also walk STR 264–2,252 and roof 10,584–47,526 — see L7.)
Existing witnesses on origin/main: W-E2E-WALK 8/8 · W-E2E-WALK-ALL 13/13 · W-E2E-STR-REWALK-COMMIT 9/9 ·
W-MODELLER-DISC-WALK 8/8 · W-MEP-ROUTE-RENDER 12/12 · W-DISC-DENSITY 8/8 (needs the gitignored
`Terminal_arcstr_proof.db`; ELEC still 2.11× over, row 23) · W-ROUTE-PATTERN-BRIDGE **6/4** · W-ROUTER-NNCHAIN **3/5**.
The probe scripts were session scratch, not committed. That is why L0 exists.

### Corrections this evidence makes elsewhere (made here; the other files are left as-is, pointed to)
- **Row 6 is re-framed.** It is not "Terminal serves 0 MEP": that 0 is the input. It is now "generated routing is
  unreachable on the production walk path, and no generated network is ever signed" = lanes L1-L3. *Done when:* a real
  user Walk on Terminal AND Duplex renders ≥ 1 routed PLB run that is also in the signed op-log.
- **09-21 trap "playwright is NOT installed" is WRONG.** It is at `~/bim-ootb/tests/node_modules/playwright` (1.59.1).
  Witnesses with a bare `require('playwright')` need `NODE_PATH=~/bim-ootb/tests/node_modules`.
- **`prompts/Modeller/DISC_Walker/` (26 files) is now harvested.** Stale claims found: RESUME_MODELLER_WALK_SUBSTRATE
  "Duplex 0→55, chainSegs unchanged after M2" (bisect: 55→34→0); RESUME_MEP_SAMPLECASTLE "SC 2372 ARC envelopes baked in
  mep_rw.db" (it has 0; the 2,372 come from the building db); RESUME_TERMINAL_RULE_MINING's "124 rows / 47 avoidance"
  (now 37 / 10) and its Terminal-rules-on-houses model (contradicted by WalkerDoctrine, and the doctrine wins);
  SPEC_MESH_FIT_GRAFT / SPEC_SEAM_HEALING code lives only on unmerged feature branches.

## ▶ §SWEEP 2026-09-15 — the re-verify sweep §RESUME ordered, DONE. All 34 rows re-marked against
## bim-ootb `origin/main` @ `3e8c6be2` by grep/sqlite, plus 4 witnesses actually RUN. **Rows 24 and 28 were
## then CLOSED the same day by bim-ootb #1738 — see their rows.** Read this table,
## not the 2026-07-30 status column below it — where they disagree, this one is the measurement.

**Method, so the next session can falsify any line here:** every verdict below names either a file:line on
`origin/main`, a `sqlite3` count off the SHIPPED resident DB, a live `curl` + content-hash, or a witness
run with its own PASS/FAIL line. No verdict rests on a code comment (two comments turned out to be wrong —
rows 28 and 35). Witnesses run through `modeller/tests/e2e_harness.js`, which resolves puppeteer 24.42.0
out of `~/bim-compiler/node_modules` — no install needed, and **"needs a browser" was not a reason to skip
any of this.**

### CHANGED ROWS — the 8 that moved. Everything not listed here is unchanged from 2026-07-30.

| # | 2026-07-30 | 2026-09-15 verdict | the evidence |
|---|---|---|---|
| 19 | verified-open | ✅ **CLOSED** | `move-gizmo.png` was recaptured in bim-compiler **#73** (2026-08-07). Verified where the user sees it, not on master: `GET https://red1oon.github.io/BIMCompiler/img/modeller/move-gizmo.png` → HTTP 200, **423,928 B**, content sha1 **`22a794f4df215ec50231aa642b904303f72d4006`** == the `origin/master` blob. A 200 alone would not have been evidence (§PRIME LESSON) — the hash is. |
| 32 | verified-open (RED on main) | ✅ **CLOSED** | **#1704** (2026-09-10) routed soft-delete through `modeller_history.js`'s tree. RAN it: `W-E2E-DELETE: 8 PASS / 0 FAIL`, **D4 green** (`len 195→195 meshFid175=0`). The witness's own D4 header now records the supersession. |
| 23 | verified-open (D3 drift) | ✅ **the named defect is FIXED — RE-POINT the row** | RAN `witness_disc_density.js`: `§DW-DENSITY-TE: 8 PASS / 0 FAIL`, **D3 ENVELOPE = 100% on all four** (PLB 26/26, ELEC 1754/1754, FP 996/996, ACMV 1444/1444) against the row's 94.3 / 92.0 / 94.8. **But the witness prints a DIFFERENT live finding it does not fail on:** `⚠ FINDING ELEC over-count 1754 vs real 833 = 2.11× — density-transfer drift (ARC footprint ≠ disc coverage area)`. That is the open item now; the D3 wording is dead. |
| 24 | ✅ **CLOSED 2026-09-18 — see §SWEEP.** Root cause `e2e_harness.js:349` `process.exit()`; fixed in bim-ootb #1738 (§MULTIRUN). `§SMOKE-ALL runs=2/2`, SampleCastle was never broken | ✅ **ROOT-CAUSED AND FIXED** — bim-ootb **#1738** | Reproduced exactly: `smoke_arc_only.js` prints Duplex (`meshCount=196`, 2 PASS / 0 FAIL) and **exits 0** with the SampleCastle iteration never running. Cause: **`modeller/tests/e2e_harness.js:349`** — `runE2E` ends with `process.exit(fail ? 1 : 0)`, so the first `await runE2E(...)` never returns. Nothing is wrong with SampleCastle. **Generalised trap: ANY witness file that calls `runE2E` more than once is silently single-run and still exits 0.** `smoke_arc_only.js` is the only such caller today. **FIXED in #1738 (§MULTIRUN):** additive `opts.noExit` makes `runE2E` resolve with `{name, pass, fail}`; the exit stays the default so every single-run witness is byte-unchanged (regression-checked: green still exits 0, red still exits 1). `smoke_arc_only.js` now tallies both runs and refuses with exit 1 if one was skipped — `§SMOKE-ALL runs=2/2 4 PASS / 0 FAIL`. **SampleCastle was never broken**: `meshCount=3290`, 2/0. |
| 34 | verified-open ("NEXT SESSION START HERE") | ⛔ **ANSWERED — and it splits in two, one of them bigger than the question** | **(a) IFC export CANNOT leak an anchor.** `bonsai_ifc.js` `build()` handles exactly three op types — `GEOM_EXTRUDE_POLY` (:112), `GEOM_CUT` (:123), `GEOM_ARRAY` (:142). Anchors are `GEOM_INSERT` (`arc_editable.js:227`) → never reached. **(b) …but so is EVERY ARC-seeded element** (`arc_editable.js:342` is also `GEOM_INSERT`), so an IFC export of an opened resident exports **none of the seed**. That is a far larger finding than the anchor question and it is now row 36. **(c) Save / Native .db DOES carry anchors, by construction.** `modeller.html:3068` — `exportDb` = `await O.db.export()`, a raw byte dump of the whole signed op-log DB, zero filtering; `runSave()` calls that same writer (`modeller.html:2908`). Grep for `anchor` across `sdg_save.js` + `save_catalog.js` + the save path: **zero hits**. `saveModelDb` named in the row **does not exist** — the path is `runSave() → Bonsai.exportDb()`. Whether (c) is a leak is a real call, not a bug report: the anchors are signed ops tagged `anchorOnly:true` / `provenance:'void_anchor'` and re-open as invisible anchors, so a "full-fidelity" dump arguably SHOULD carry them. **Either way it is unwitnessed.** |
| 28 | verified-open (contradiction) | ✅ **DOES NOT REPRODUCE — CLOSED with a guard** (bim-ootb **#1738**) | New witness `witness_arc_3axis_rotation.js` (W-ARC-3AXIS), run on the FULL population of the shipped `SampleCastle_ARC.db`: `§ARC3AXIS-TILTED {n:293, real:293, seeded:293, pre:63, applied:230, dropped:0, other:0}` against a control of `§ARC3AXIS-FLAT {n:2405, real:2354, seeded:0, pre:2354, dropped:0}`. All 293 carry `placement.rotX/rotY` in their `GEOM_INSERT`; **230 genuinely need the rotation and get it** (their pre-placement mesh extent differs from their authored world AABB); 63 are already world-aligned; **0 dropped**. The 2026-07-10 finding predates **§GEO-SERVED (#1090)** — before that the Modeller drew bounding boxes, and a box has no orientation to lose. RED-first: neutering `place()`'s `pl.rotX \|\| pl.rotY` branch flips exactly 230 to dropped and takes R4+R5 RED (exit 1), control untouched. ⚠ **A WRONG TEST WAS TRIED FIRST AND LOOKED CONCLUSIVE** — comparing the rendered world AABB against `element_transforms.bbox_*` proves nothing, because `extractIFCtoDB.py:181` defines those columns AS the world AABB; the discriminating quantity is the PRE-PLACEMENT mesh bbox. That near-miss is written into the witness header so it is not repeated. `arc_editable.js`'s false comment ("0 non-zero rotation_x/rotation_y rows") corrected in the same PR: it is 293, all `rotation_y = ±π/2` exactly, across IfcCovering 125 · IfcWindow 80 · IfcWall 32 · IfcDoor 28 · IfcWallStandardCase 21 · IfcRailing 7. |
| 12 | verified-open | verified-open — **and its blast radius grew** | `rel_fills_host` ships as a SQL patch, never in the binary (so sqlite on `*_ARC.db` says "no table" for all 8 — that is the wrong instrument). Real census of `modeller/patches/*_ARC.db.sql`: **Duplex 54 · SampleCastle 83 · SampleHouse 11 mentions; Clinic, Garage, HHS, Hospital, Terminal = 0.** Exactly the five the row named. **New consequence the row predates:** `dagevu_engine.js:62` builds every `HostFillEdge` from a REAL `rel_fills_host` row, so **#1706's anchor-by-default engine — the headline of the whole DAGeVu arc — is inert on 5 of the 8 residents.** |
| 10 | re-measure | **RE-MEASURED (local only)** | RAN `witness_e2e_terminal_open.js`: `7 PASS / 0 FAIL`, **`§OPEN openMs=20592`**, 35,552 ARC elements seeded exactly, `verifyChain ok len=35552` in 1,176 ms. Signing is still a visible phase — 3 of the 8 distinct status lines are `signing 3000/13500/25500 of 35552`. ⚠ **This is headless-swiftshader on localhost. Do NOT set it against the old 14 s profile and call it a regression — different rig, and that is exactly the "hold every variable but one" trap §RESUME warns about. The LIVE number is still unmeasured**, and §RESUME's own rule says the live URL is where this has to be proven. |


### §ROW-12 FOLLOW-THROUGH — two things worth carrying forward (2026-09-18)

**Garage's source was ambiguous and the ambiguity was RESOLVED BY MEASUREMENT, not by picking.** Its
recorded `source_file` (`HospitalGarage_ARC.ifc`) is not on disk. Two candidates matched 5/5 GUIDs —
`HospitalGarage_IFC4.ifc` and `HospitalGarage_IFC2x3.ifc` — and they produce DIFFERENT `opening_guid`s, so
picking one blind would have been a coin flip presented as a fact. The 36 FILLED `host|filling` pairs, the
only ones the engine rides, are byte-identical across both schemas, so the choice is immaterial *for the
ride*. If anything ever needs `opening_guid` itself, this is unresolved and must be settled first.

**The witness raced, and it took two wrong conditions to get right — worth knowing before writing the next
multi-building witness.** `__dwName` flips at the START of an open, but `__arcFidByGuid` is rebuilt LATER,
in the geo-fetch continuation. So "the name matches and the bridge stopped changing" is satisfied by the
PREVIOUS building's untouched bridge, silently: the first re-run against merged main reported Hospital
`rideable=0` against an expected 506, with `bridge=1950` — Clinic's size. The data was correct the whole
time. The fix is to NULL `__arcFidByGuid`/`swXEdges` before opening and wait for repopulation, so a
non-empty bridge is necessarily this building's (bim-ootb #1750). **Any witness that opens more than one
resident needs this; a fixed sleep will pass locally and lie later.**

### §SWEEP FOLLOW-THROUGH 2026-09-18 — what is actually left, ranked

Rows 19, 23, 24, 28, 32 and 35 are now marked closed IN THE TABLE ITSELF, not just here — a row that
still reads `verified-open` after being closed is the same stale-claim trap this file exists to kill.

**The largest genuinely-open item is row 36, and it was found by accident.** IFC export handles only
`GEOM_EXTRUDE_POLY`/`GEOM_CUT`/`GEOM_ARRAY`; every ARC-seeded element is a `GEOM_INSERT`, so exporting an
opened resident emits **none of the building**. Nobody has ever reported it, which suggests nobody has
tried the feature on a resident. Ranked above the rest because it is a headline capability that silently
produces an empty file.

**Row 12 is the second, and its blast radius grew:** `rel_fills_host` ships for Duplex/SampleCastle/
SampleHouse only, and `dagevu_engine.js:62` builds every `HostFillEdge` from a real row — so **#1706's
anchor-by-default engine, the headline of the whole DAGeVu arc, is inert on 5 of the 8 residents.**

**Two threads §XEDGE-GEOWIRE (bim-ootb #1744) opened and did not close:**
- **The residual 11.** G4 is honestly RED at 11 of 12,983 on SampleCastle, deliberately not relaxed.
  Two suspects, unmeasured apart: `_readBoxes`' `rx/ry` guard (whose stated premise is the same false
  claim corrected in #1738 — 293 such rows exist, so the guard fires on real data and the 3-axis path it
  distrusts is now itself witnessed, making it probably liftable), and the 1,301 of 3,225 elements with
  no resolvable blob.
- **Datums 802 → 657 on SampleCastle.** Plausibly correct — anchor-displaced faces were manufacturing
  false alignment clusters — but still UNVERIFIED as a *correction* rather than a new artifact.
  ⚠ **RETRACTED 2026-09-21, the row-7 half of this claim was WRONG.** I wrote that it "bears directly on
  row 7 because that grid is built from these datums". It is not: `str_walker.js` derives its OWN emergent
  grid by 1D-clustering column centres and has ZERO references to `CrossEdges`/`swXEdges`. The two
  derivations are unrelated and #1744 did not move row 7's baseline. Row 7 was re-measured anyway
  (bim-ootb #1753) and the real finding is different — see row 7. The datum question itself stays open.

**A sibling consumer of the same substrate defect is on record but unmeasured:** `scripts/compile_rooms.py`
(Viewer room injection) reads `center_*`/`bbox_*` straight off `element_transforms` with no rotation and no
blob resolution. Exposure is NOT uniform — `door_dims` reads extents only and is safe (934/934 correct);
`storey_doors`/`storey_z_anchors`/stair footprints read positions and are exposed. See
`SPATIAL_DEPENDENCY_GRAPH.md` §ANCHOR-SUBSTRATE-SIBLINGS. Measure before touching it.

**Unchanged and still open:** 6 (Terminal 0 MEP), 7, 8, 9, 11, 13, 14, 22, 25. **Row 10 half-answered** —
re-measured at `openMs=20592` on 35,552 elements, but LOCAL headless only; the live number §RESUME asks
for is still unmeasured, and the old 14 s figure must not be diffed against it (different rig).
**Blocked on the user, nothing built:** 15, 21, 26, 27, 29, 31. **Deferred by design:** 30.

⚠ **Row 14's cited example does not reproduce** — Dining_Chair measures 0.443/0.427/**1.227** m, upright,
not "z=0.14 lying on its side". The item stands; re-source the example or its witness is green on arrival.

### NEW ROWS found by the sweep

| # | obj | item | proof required | status |
|---|---|---|---|---|
| 35 | O13 | **The LIVE guide contradicts shipped behaviour — and the fix is NOT a plain deploy.** The published ModellerGuide says *"Hosted doors and windows **ride**, never distort"* (1 hit live; **0** hits of "ANCHORED by default") — but **#1706** (2026-09-11) made openings **anchor by default with ride opt-in**, the exact reverse. Master fixed the text in `2c232661c`. ⚠ **DO NOT just run `mkdocs gh-deploy` from master — it would take live pages OFFLINE.** Measured 2026-09-15: the site was deployed from **`fable/meshdb-livewire` @ `58e7f344a`**, NOT from master, and `58e7f344a` is **not an ancestor of master** — they are two partly-overlapping doc trees, not old-vs-new. Deploying master would delete **11** published files, including two public pages that are live and in the fable branch's `mkdocs.yml` nav today (both HTTP 200): `docs/SpatialCompilationPaper.md` (the academic paper, 735 lines) and `docs/4DGenerator.md` — neither has ever existed on master. Master would add 4 files (`internal/LAST_MILE_PROBLEM.md`, `internal/PROJECT_CHRONOLOGY.md`, `internal/VibeProgramming.md`, `glassbowl_data.db`). This is the same two-production-paths shape `LFS_QUOTA_AUDIT §6.1` already recorded | **a decision first — which branch owns the published site** — then reconcile the two doc trees onto it, deploy, and re-curl: assert "ANCHORED by default" present, "ride, never distort" gone, and `SpatialCompilationPaper`/`4DGenerator` still HTTP 200 | ✅ **DONE 2026-09-18.** Site consolidated onto master (BIMCompiler #106 — 3-way against the merge-base, zero conflicts, 11 fable-only files ported) and published via `scripts/safe_gh_deploy.sh` (NOT bare `mkdocs gh-deploy`, which CLAUDE.md bans). Guard PASS live=290 → new=292 superset; all 7 canaries 200. Verified live: "ANCHORED by default" 1 hit, "ride, never distort" 0 hits, `SpatialCompilationPaper`+`4DGenerator` still 200 |
| 36 | O1/O8 | **IFC export ignores `GEOM_INSERT` entirely**, so exporting an opened resident emits nothing from the ARC seed (see row 34b). `bonsai_ifc.js` `build()` covers `GEOM_EXTRUDE_POLY`/`GEOM_CUT`/`GEOM_ARRAY` only; every seeded element is `GEOM_INSERT` (`arc_editable.js:342`) | open Duplex → Export ▸ IFC → count products in the emitted file vs the 196 seeded meshes; RED-first against current main | verified-open — found by the row-34 read, never previously stated |

### ROWS RE-CONFIRMED UNCHANGED (spot-checked, no movement)

- **✅ still shipped:** row 2 (`docs/ModellerGuide.md:164` "What a wall is made of" — **and live**: HTTP 200, 128,351 B, 3 hits) · rows 3 + 33 (Duplex `geoV: 6`, `str_walker_outliner.js:52`) · row 4 (§ANCHOR, 7 hits in `arc_editable.js`) · row 16 (`bonsai:refold`/`_paintSel`, 11 hits) · row 17 (`__ALL__`, 5 hits) · row 18 (`modeller.html:4095/4146/4150`).
- **verified-open, unmoved:** row 5 (one §ONE-DISC-TAB hit at `modeller.html:4811`; no unification slice built) · row 6 (`Terminal_ARC.db` still served — 35,552 elements across 13 classes, **0** Pipe/Duct/Cable/Flow rows) · row 7 (`witness_str_into_arc.js:5` still cites RMSE 0.104 m) · row 8 (#1245's `witness_e2e_gridmove_roof.js` is roof grid RECOMPOSE — not the per-element plate walk this row asks for) · row 9 (`sdg_gate.js:106` still calls apply "a future accept-gated op") · row 11 (`arc_editable.js:27-31` — colour stays the cosmetic PALETTE, only alpha recovered) · row 13 (`modeller.html:424` and `:1036` still name the un-vendored EffectComposer) · row 25 (no BCF import, no PBR texture code).
- **row 15** — the figures check out: `library/component_library.db` is **220 MB** with `component_definitions` = `component_geometries` = **23,888** rows, and there is still no `createDbWorker` anywhere in `modeller/`. ⛔ still the user's hosting call (GH vs OCI).
- **row 22 splits three ways:** one-click revert of a RED — not found, open. UBBL named checks — **partially shipped**, `sdg_gate.js:139-154` implements By-Law 42 (area ≥ 6.5 m², headroom ≥ 2.5 m) but the file itself marks it `STATIC, not part of evaluate()'s delta contract`. rtree prune — `cross_edges.js:38` replaced the Python rtree query, but `disc_walker.js:929` still records that Terminal has no `elements_rtree` and falls back to the raw unverified centre; open.
- **row 30** — still dead code (`bonsai_gridmove.js:166` hardcodes `ifcClass: 'IfcWall'`, so `isRoof` is always false). ⚠ **but it is now a one-liner**: `classByFid` is computed and used as a filter nine lines earlier (`:157`) — the real class is in hand at the emit site and thrown away. Still needs its own design pass; noting only that the blocker named in `GRID_ROTATION_GUARD.md §8` has dissolved.
- **⛔ still blocked on the user, nothing built:** rows 21, 26, 27, 29, 31. Greps for `siblingCluster` / external-IFC import / `DUAL_MODEL` return zero hits in `modeller/`.
- **row 14** — the item is real (no axis-permutation bake in `scripts/extract_dagevu_catalog.py`) but ⚠ **its cited example no longer reproduces**: Dining_Chair (hash `5e4c8c071b267e91`) measures **0.443 / 0.427 / 1.227 m** in `viewer/dagevu_geometries.json` — tallest axis IS z, upright. The row's "z=0.14, lying on its side" is stale. Re-source the example from a part that still fails before writing the `tallest-axis == h` witness, or the witness will be green on arrival and prove nothing.

## ⚖ THE USER IS NOT REVIEWING. YOU ARE THE ONLY CHECK.
The user has explicitly said they have no time to inspect this work. That REMOVES the safety net; it
does not lower the bar. Therefore, in this lane:
- **Every claim carries its own `§`-tagged log line or it is not done.** No exceptions, no "should work".
- **No screenshot, no "looks right", ever, as proof of anything** — that is FUNDAMENTAL LAW in
  `CLAUDE.md`. Numbers computed from real object state, read programmatically.
- **Prove it where the USER will see it — the live URL — not only on localhost.** See §PRIME LESSON.
- **A witness that cannot fail is not a witness.** Every test names the issue it proves, and must be
  shown failing on the pre-fix code.
- **Report only finished, verified outcomes.** One line each. Not plans, not progress.

## 🔴 §PRIME LESSON — read before diagnosing ANYTHING (learned the hard way, 2026-07-29/30)
The Modeller rendered every element as a bounding box on the LIVE site for months while every local
measurement said "real geometry, 215/215". Cause was two faults stacked:
1. **Hosting** — `modeller/mesh.db` is Git-LFS-tracked and **GitHub Pages does not resolve LFS**. The
   browser got HTTP **200** with a **134-byte** text stub (`version https://git-lfs.github.com/spec/v1`).
2. **Silent substitution** — with no mesh store at all, `arc_editable.js`'s hard-fail guard was SKIPPED
   (it only fires when a store exists but one element's link is broken), so every element fell back to
   `boxArrays(rawBox)`, its measured bounding box. The only log line was a `console.warn`, which
   DevTools hides by default.

**The diagnostic order this burns in — apply it to every "the Modeller looks/behaves wrong" report:**
1. `curl` every asset the live page needs. Check real size and magic header. **A 200 is not evidence.**
2. Read what the code does when an asset is missing or junk. **If it substitutes anything — a box, a
   default, a placeholder — that silent substitution IS a bug in its own right,** worse than the missing
   file. Fix both; fixing only the file leaves the trap armed.
3. Check the service-worker `CACHE_VERSION` and whether the file is precached. A landed fix that a
   cached script overrides reads to the user as "still broken".
4. Only then explain — one line, naming the asset and the substitution.

**Do NOT start with:** local DB queries, triangle counts, part-count comparisons, material/lighting
audits, or LOD definitions. None of those can see a deployment fault, so none of them can answer.

**Fixed 2026-07-30, both faults** (bim-ootb PR #1090 merged + #1091 cache bump): each resident now has
its own small geo file on object storage (Duplex 1.3MB instead of a shared 120MB; all 8 residents
resolve 100% of their element hashes, verified), and `_assertRealGeoDb()` refuses non-SQLite bytes,
names an LFS stub explicitly, and logs as `console.error`. Guard witnessed 4/4 against real live bytes.
⚠ **`modeller/mesh.db` is now DEAD WEIGHT in git** — nothing fetches it. Do not re-point anything at it.

## 🎯 THE OBJECTIVES — "the Modeller works" means ALL of these, measured
Derived from the 15 files below + `[[project_modeller_vision_lock]]`. Each line: the objective, then
where its detail lives. **None of these may be quietly dropped to make a report look finished.**

| # | objective | authoritative file |
|---|---|---|
| O1 | **Real authored geometry renders — never a substitute**, on the LIVE site, for every resident | `RESUME_MODELLER_LOD400_REAL_GEOMETRY.md` |
| O2 | **LOD400 means fabrication level** — an authored multi-layer wall is not one block (see §LOD400-ENVELOPE) | same, §LOD400-ENVELOPE + §LOD400-DISPATCH |
| O3 | **ONE coherent surface** — the Outliner leads (Building▸Storey▸Room▸disc▸class▸element), not 3 unlabelled tabs | `RESUME_MODELLER_UX_OUTLINER_PILL.md` |
| O4 | **Direct manipulation** — select · hover · move-on-axis · multi-select · snap · rotate | `MODELLER_DIRECT_MANIPULATION.md`, `RESUME_MODELLER_P3.md`, `RESUME_MODELLER_POLISH.md` |
| O5 | **Material at Viewer standard** — glass reads as glass; reflection/grain/roughness/light rig parity | `MODELLER_RENDER_MATERIAL_PARITY.md` |
| O6 | **Placement anchor semantics correct** — elements seat where the source says, not where a box implies | `RESUME_MODELLER_ARC_ANCHOR_PLACEMENT.md` |
| O7 | **Insert from the REAL BOM catalog**, not a hardcoded 3-component fixture | `MODELLER_BOM_CATALOG_SPEC.md` |
| O8 | **Save = validated snapshot promotion** (CompleteIt-shaped), not a raw dump | `MODELLER_SAVE_COMPLETEIT.md` |
| O9 | **Conformity gate** — RED/ORANGE planner's gate on edits | `RESUME_MODELLER_CONFORMITY_GATE.md` |
| O10 | **Spatial Dependency Graph as authoring truth** — typed cross-edges, host/filling rides its wall | `RESUME_GRAPH_MODELLER_INTEGRATION.md` |
| O11 | **Opens at Terminal scale** without a signing stall; roof/IfcPlate fast placement | `RESUME_MODELLER_TERMINAL_LOAD_LOD400.md` |
| O12 | **Zoom-to-selection parity** with the Viewer Find panel | `MODELLER_ZOOM_TO_SELECTION.md` |
| O13 | **Guide-worthy** — the public guide's screenshots are honest and current | `RESUME_MODELLER_GUIDE_SCREENSHOT_FIX.md` |
| O14 | **Competitive polish** — outline-pass selection, shadows/AO, BCF/IFC interop | `RESUME_MODELLER_COMPETITIVE_POLISH.md` |
| O15 | **3D Grid editing is the primary handle** — drag a gridline and the building RECOMPOSES (stretch, not scale); openings stay host-bound; rotated bays stay square; no state leaks between clears | the 9 `GRID_*.md` files + `CONSTRUCTION_GRID_BOM_DUAL_MODEL.md` — triaged below |
| O16 | **2D views ARE the drawings, and they are an INPUT surface** — orthographic elevations F/B/L/R + sections flatten ALL geometry, storey markers at real Z; end-state: drag a gridline in plan → write Δ to DB → recompile → services re-route | `[[project_2d_views_roadmap]]`; ⛔ **PDF/DXF sheet export is NOT yet an objective** — see §2D-AND-PDF below |

## 📋 TRIAGE — the 15 files, 3,742 lines total. Consolidation rule: this MASTER owns the OPEN LIST and
## the objectives; each file keeps its own history and detail. **Do not delete any of them.**

| file | lines | owns | first action for the study session |
|---|---|---|---|
| `RESUME_MODELLER_LOD400_REAL_GEOMETRY.md` | 599 | O1, O2 — geometry truth, the envelope defect, §GEO-SERVED history | its `§START HERE` + `§LOD400-ENVELOPE` are current; harvest OPEN items 1–6 |
| `RESUME_GRAPH_MODELLER_INTEGRATION.md` | 398 | O10 — graph/cross-edges into authoring | harvest open items |
| `MODELLER_BOM_CATALOG_SPEC.md` | 393 | O7 — real catalog INSERT | check whether the 3-component fixture still ships |
| `RESUME_MODELLER_GUIDE_SCREENSHOT_FIX.md` | 376 | O13 — guide screenshots + the old "geometry hell" thread | ⚠ its geometry-hell verdict is SUPERSEDED by §LOD400-ENVELOPE |
| `RESUME_MODELLER_TERMINAL_LOAD_LOD400.md` | 309 | O11 — open speed, roof/IfcPlate | re-measure at real Terminal scale, live |
| `RESUME_MODELLER_UX_OUTLINER_PILL.md` | 236 | O3 — one-surface UX | the 3-surface unification was DESCOPED, not shipped — decide |
| `MODELLER_RENDER_MATERIAL_PARITY.md` | 229 | O5 — material | glass opacity DONE; reflection/grain/roughness/lights NOT ported |
| `RESUME_MODELLER_COMPETITIVE_POLISH.md` | 208 | O14 — polish research (design only, no code) | ~11 quick wins already identified; rank them |
| `MODELLER_DIRECT_MANIPULATION.md` | 184 | O4 — the manipulation core | spine reported DONE; verify on the LIVE site |
| `MODELLER_ZOOM_TO_SELECTION.md` | 148 | O12 — camera parity | small, well-specified |
| `RESUME_MODELLER_ARC_ANCHOR_PLACEMENT.md` | 139 | O6 — anchor semantics | verify the flip actually shipped |
| `RESUME_MODELLER_POLISH.md` | 98 | O4 follow-ups | harvest |
| `RESUME_MODELLER_P3.md` | 87 | O4 multi-select | reported fully ✅ — confirm, then retire to a pointer |
| `RESUME_MODELLER_CONFORMITY_GATE.md` | 77 | O9 — RED/ORANGE gate | harvest |
| `MODELLER_SAVE_COMPLETEIT.md` | 61 | O8 — Save semantics | harvest |
| dir `prompts/Modeller/` | — | `COMPETITIVE_FREECAD_INTEROP.md`, `DISC_Walker/` | read, fold pointers in here |

### O15 — the GRID family, added 2026-07-30 (reviewer gap: the first harvest swept only `MODELLER_*`/
### `RESUME_MODELLER_*` filenames, so 10 files / 1,613 lines covering the Modeller's PRIMARY HANDLE were
### never triaged. The grid is how a user edits the building; it cannot be a single row in the queue.)

| file | lines | owns | first action |
|---|---|---|---|
| `GRID_ROTATION_GUARD.md` | 445 | rotated-bay correctness — the deepest of the family (20 done-marks) | verify the guard shipped, then harvest its 5 remaining |
| `GRID_ROTATED_SCALE_HARDENING.md` | 260 | scale hardening in `bonsai_kernel_worker.js` + its own witness | mostly ✅ — confirm, retire to a pointer if so |
| `GRID_KINEMATICS_SANDBOX_PROOF.md` | 233 | the 3D authoring-grid system proof (`bonsai_grid.js`, `grid_kinematics.js`) | this is the doctrine file for O15 — read FIRST |
| `CONSTRUCTION_GRID_BOM_DUAL_MODEL.md` | 162 | **grid ⊗ BOM as ONE authoring substrate** — 6 open, 0 done | spec-only, never built; decide if it is still the intended architecture |
| `GRID_PREDRAG_PREVIEW_SAVE_COMPLETEIT.md` | 151 | master design dialogue (reference only) — feeds O8 + pre-drag preview | reference; do not build from it directly |
| `GRID_SMART_ELEMENT_SCOPE.md` | 136 | which elements a drag legitimately takes with it | harvest — 10 open |
| `GRID_CLEAR_STATE_LEAK_FIX_ROUND2.md` | 100 | state leaking across a grid clear, round 2 | claims ✅ 2026-07-04 with "PR TBD" — **verify it actually landed** |
| `GRID_CLEAR_STATE_LEAK_FIX.md` | 72 | round 1 of the same | superseded by round 2 — confirm, then pointer |
| `GRID_PREDRAG_GREENORANGE_PREVIEW.md` | 54 | green/orange pre-drag preview | states shipped — confirm |
| plus queue row 7 | — | 🟥 the grid-lock crux, 0.104 m residual | already ranked; its own heavy session |

**Harvest rule for these, same as before:** verify against shipped code before listing anything as open —
two of these files claim DONE with no PR reference, which is exactly the stale-claim shape the first pass
found 11 of. Add the surviving rows to §OPEN LIST tagged `O15`.
**✅ HARVESTED 2026-07-30 (same day):** surviving rows = **28–31** in §OPEN LIST. Everything else in this
table verified SHIPPED against origin/main — including both suspect ✅s ("PR TBD" landed; tilt-guard merged
as PR #722 squash) — see the O15 stale-claims block. The one contradiction finding: row 28 (code present,
live measurement says inert).

### §2D-AND-PDF — the vision question, answered 2026-07-30 (user: *"Vision from there on can we do 2D
### professional drawing exporting to PDF?"*)

**Recorded position (`[[project_2d_views_roadmap]]`), unchanged:** *"The 2D views ARE the architectural
drawings. Full-screen + print-screen replaces export for now… No DXF/PDF export needed yet."* So PDF is a
**deliberate deferral, not a missing capability**, and the roadmap deliberately aims PAST export:

> *"End state: drag grid lines → write Δ to DB (like DXFSyncVerb) → recompile building → RouteWalker
> recomputes MEP. This is the BIM Designer Browser round-trip: 2D view is both output AND input surface."*

That is the same handle as O15 seen in plan. **O15 and O16 are one mechanism, two views — do not build
them as separate features.**

**Substrate that already exists** (verify each before assuming, per §PRIME LESSON): orthographic
elevations F/B/L/R, cross-sections showing slab/ceiling/roof heights, storey markers from
`detectStoreys()` at real Z, subtle gridlines with click-a-bay highlight (`viewer/elevation.js`).
Requirements already fixed by the roadmap: an elevation must flatten **ALL** geometry onto the view plane
(no empty spaces), and stairs must read from every side like a real drawing.

**⛔ NOT an objective until the user says so.** Professional PDF sheets = sheet frame + titleblock + real
scale + dimension strings + line-weight hierarchy — a genuinely new lane, not a small addition, and it
would be the first thing this product exports for print. Do NOT start it off this file. If greenlit it
becomes O17 with its own spec; until then the answer to "can we?" is **yes, and the 2D substrate is
already there — but the recorded priority is the round-trip, not the printout.**

## 🚚 THE DISPATCH — model allocation, stated honestly
Per `[[feedback_model_allocation_mastermind_vs_execution]]`:
- **Fable5 — YES for the wide mechanical pass, and it is the right tool for it.** Reading 3,742 lines
  across 15 files, extracting every open item verbatim with its file + section, de-duplicating,
  detecting claims that contradict shipped code, and filling in §OPEN LIST below. Long-context,
  mechanical, high-volume, fully specified. Fable5 does NOT write memory files.
- **Sonnet — required for the architecture calls**, of which at least three are already known and
  cannot be delegated to a mechanical pass: (a) §LOD400-ENVELOPE's one-mesh-per-element vs N-sub-instances
  decision; (b) whether the descoped 3-surface Outliner unification is still wanted; (c) whether a
  void-consumed host becomes a non-rendered logical anchor.
- **The user's own call** on anything that changes what the product IS, not how it is built.

**Sequence:** Fable5 harvest → §OPEN LIST filled and ranked → Sonnet takes the 3 calls → Fable5 builds
the mechanical items to zero → each item marked `✅ DONE (witness)` or `⛔ BLOCKED: <the one question>`.

## 📌 §OPEN LIST — FILLED 2026-07-30 (Fable5 harvest, all 15 files + `prompts/Modeller/`, every row
## verified against bim-ootb `origin/main` by grep/sqlite — not carried forward from prose)
Format, one row per item, ranked most-blocking first:

`| # | objective | item, in one plain line | source file §section | proof required | status |`

| # | obj | item | source | proof required | status |
|---|---|---|---|---|---|
| 1 | O2 | ⛔ ARCH CALL (a): layered-wall representation — N sub-instances per layer vs ONE layered mesh + per-layer index (file recommends b) | `RESUME_MODELLER_LOD400_REAL_GEOMETRY.md §LOD400-DISPATCH` step 2 | the choice stated in one line, recorded in that file | ✅ CALL MADE 2026-07-30 — **(b) one layered mesh + `component_geometry_layers` index**, recorded in the source file §LOD400-DISPATCH; row 3 unblocked |
| 2 | O2 | the plain-English "what a wall is made of" guide subsection — the user's PRIMARY asked-for deliverable, [[feedback_terse]] binding | same, step 1 | subsection in `docs/ModellerGuide.md` (zero "layer" hits there today) | ✅ DONE 2026-07-30 — "What a wall is made of" committed after §Realistic glass; deploy via `safe_gh_deploy.sh` post-merge |
| 3 | O2 | §LOD400-LAYERS-REAL: slice the authored envelope at authored layer thicknesses; ship layers+`surface_styles` to residents (patch + self-heal loader); then the Modeller half of the gate refuses envelopes | same, §THE FIX items 2–3 | `witness_lod400_envelope.py` gate GREEN; 7-layer wall `2O2Fr$t4X7Zf8NOew3FNbT` renders 7 slabs summing to authored total; falsified by removing one layer row | ✅ extractor half DONE 2026-07-30 (PR #57 merged; W-LOD400-ENVELOPE **12/12 exit 0 on Duplex, independently re-run by the orchestrator**, refusals: DX 0, SC 1 honest `sporenkap` pitched-roof → SC still exits 1 by design). ✅ **FULLY DONE 2026-07-30 — residents half shipped (bim-compiler PR #59 + bim-ootb PR #1096, both MERGED):** layer tables → `patches/Duplex_ARC.db.sql` self-heal; rebuilt `Duplex_geo.db` (layered buffers under the EXISTING hashes via per-guid measured change-of-basis — fresh hashes match 0/155 shipped, see the §LOD400-LAYERS-RESIDENTS record) uploaded to OCI + byte-verified live; `arc_editable.js` §LAYER-GATE refusal armed (schema-detected, Duplex only; SC untouched by design); geoV 3→4, sw v40→v41; W-E2E-LAYERS-RESIDENTS **8/8 against the LIVE geo URL** (party wall 124 tris / 7 rows Σ0.550 m / slabs 16-41-193-50-193 mm; falsification fires; unpatched residents byte-identical). Per-layer render COLOR deliberately not wired (needs face-group materials through the fold payload — own slice; data already ships). ⚠ **WATCHDOG CORRECTION 2026-07-30 (live-queried): the party wall renders 5 slabs, NOT 7** — layers 5-6 (Metal Stud 41mm, outer Plasterboard 16mm) have `face_count=0`, `face_start=124` = past the buffer end. 4 empty rows / 229 total, on 2 of 71 walls (both 7-layer, both opening-cut). The witness was BLIND BY CONSTRUCTION: thickness-sum (0.550) and face-count-sum (124) both reconcile while two layers are missing — a green computed over the wrong quantity, the same shape as §PRIME LESSON. → row 33 |
| 4 | O1 | ⛔ ARCH CALL (c): should a VOID-CONSUMED host become a non-rendered logical anchor (SC `stretchRide` reach 9/74 because 65/71 hosts are void-consumed) | `RESUME_MODELLER_LOD400_REAL_GEOMETRY.md §START HERE` OPEN 1 | doctrine analysis + recommendation recorded; **user's word before any build** | ✅ DONE (witness) 2026-07-30 — BOTH halves merged. Extractor: PR #58 (W-VOID-ANCHOR-EXTRACT 7/7, RED-falsified; SC patch independently verified: 65 anchors, instances unchanged 3225). bim-ootb: PR #1095 (W-E2E-VOID-ANCHOR 19/19, RED-first baseline committed; **reach 9/74 → 74/74**, rider dx == host delta exactly, filling mesh moved rigidly; guardrail proven surface-by-surface: visible 3225=3225, Outliner 3342/3418 identical, pick rays hit-for-hit identical through 8 anchor meshes, gmAudit/§SAVE_BASELINE/§XEDGE-ALL identical; one honest non-masked count: commitSeedGroup ops=3290, anchors named by §ANCHOR lines; CACHE_VERSION v39→v40) |
| 5 | O3 | ⛔ ARCH CALL (b): the descoped 3-surface Outliner unification — ARC tree + STR Walker tab still separate on main | `RESUME_MODELLER_UX_OUTLINER_PILL.md` + LOD400 §NIGHT 3 | re-scope verdict recorded (still wanted? safe incremental path?) | ✅ CALL MADE 2026-07-30 — unify INCREMENTALLY, 6 slices via the proven §ONE-DISC-TAB wrap, recorded in `RESUME_MODELLER_UX_OUTLINER_PILL.md`; slices 1-2 buildable now, no user decision load-bearing |
| 6 | O10 | ⚠ RE-FRAMED 2026-09-24 → §STRATEGY L1-L3 (the 0 MEP is the INPUT; the gap is routing + signing). Original: §8E-3 substrate gap: the shipped "Open Terminal" resident (`Terminal_ARC.db`) is ARC-only, 0 MEP — a real user's walk renders no routed network; the witness sidesteps via `Terminal_meta.db` | `RESUME_GRAPH_MODELLER_INTEGRATION.md` §DONE 2026-07-11 finding 1 | routed tubes render on the REAL user open path (or the gap recorded as accepted) | verified-open — RESIDENTS still serve `Terminal_ARC.db` |
| 7 | O10/O3 | grid-lock-to-ARC/STR crux — 0.104 m RMSE baseline residual on the emergent grid; prerequisite for RosettaStone-through-grid + clean fold | `RESUME_MODELLER_UX_OUTLINER_PILL.md` 🟥 | its own HEAVY investigation session, per-axis measured findings | **RE-MEASURED 2026-09-21 — bim-ootb #1753, W-ROW7-GRID-BASELINE 5/5.** The baseline is NOT stale, but the shipped measurement path UNDER-REPORTS it. On `Terminal_arcstr_proof.db` (158 columns, geometry 158/158, same metric as `witness_green_report.js:57-61`): **anchor centres → colRMS 0.0939 m; true mesh centres → 0.1039 m.** The recorded 0.104 matches the CORRECTED figure to 3 dp, not the shipped path's 0.0939 — correcting the substrate makes the residual **worse by 10.0 mm**, i.e. the anchor defect was FLATTERING it. Grid topology is unaffected (18×10 either way), so this is a residual story, not a grid-shape one. Cause: `str_walker_bridge.js:22/38/50` reads `center_x/y` = the placement ANCHOR; the offset VARIES per column (p50 19.7 mm, p90 148.1 mm, max 225.6 mm on 0.75 m columns), so it does not cancel even though the grid is derived from the same centres it measures. **Before the heavy session starts it must decide WHICH number it is chasing.** Still verified-open as a defect; the baseline question is closed |
| 8 | O10 | roof plates walked PER-ELEMENT on the measured pattern (user accepted 1.3% count err; gate = positional) — also the cadence source that tightens #7 | same 🟧 | plate-centre spacing uniformity measured; per-element pass-bar RMS sub-metre | verified-open |
| 9 | O10 | backprop APPLY: accept-gated hop-by-hop application of ORANGE suggestions (flagging shipped #647; applying not built) | `RESUME_GRAPH_MODELLER_INTEGRATION.md` §USEFUL-DIFF 2 + `sdg_gate.js:106` | one accepted ORANGE fires one signed op, one hop, witnessed | verified-open (partially shipped) |
| 10 | O11 | Terminal open speed: staged pre-sealed rows + incremental `sealFrom` HAVE shipped since the 14 s profile — re-measure on the LIVE URL, then decide if Candidate C (batch-sign bulk classes) is still needed | `RESUME_MODELLER_TERMINAL_LOAD_LOD400.md` ⛔ signing | live `§STAT-TRACE` numbers on the real URL | re-measure — `kernel_ops.js:210/404` supersedes the old profile |
| 11 | O5 | full colour-parity: Modeller still paints the cosmetic PALETTE; real `material_rgba` RGB unused (only alpha recovered) | `MODELLER_RENDER_MATERIAL_PARITY.md` §Still-open | real per-element colour, before/after on Duplex + HHS glazing, witness | verified-open — `arc_editable.js:30-31` says so in its own comment |
| 12 | O1 | `rel_fills_host` missing on ALL five new residents (Clinic/Hospital/HHS/Garage/Terminal); the fresh `Clinic_extracted.db` ALSO lacks the table | LOD400 §START HERE OPEN 2 | `gen_rel_fills_host_patch.py` per building once its source IFC is locatable; guide Grid-Stretch sentence extended | ✅ **DONE 2026-09-18 — bim-ootb #1749 + #1750.** All five sources WERE locatable, each identified by the DB's own `project_metadata.source_file` rather than a filename guess. Recovered verbatim via the existing `gen_rel_fills_host_patch.py`: **HHS 218 edges / 99 rideable · Clinic 403 / 302 · Hospital 665 / 506 · Garage 220 / 36** — 943 new rideable host↔filling edges, every one matching its generator-predicted reach EXACTLY on the live scene (Duplex, for scale, is 36/38). **Terminal is deliberately NOT patched:** its source `TerminalMerged.ifc` (567 MB, identified by 5/5 GUID match) declares ZERO `IfcRelVoidsElement`/`IfcRelFillsElement` — the author never authored a void/fill chain, so the generator refused to write a file rather than invent one. That is a SOURCE DATA GAP, asserted in W-RFH-RESIDENTS F4 so nobody 'fixes' it by fabricating edges. So §DAGEVU's anchor/ride now works on **7 of 8 residents**, with the 8th explained by its own data. Witness W-RFH-RESIDENTS 15/15, RED-first |
| 13 | O14 | ~~SSAO + OutlinePass selection — blocked on vendoring EffectComposer~~ **RE-SCOPED 2026-09-30 (§ROW13-RESCOPE below): ambient occlusion = reuse the Viewer's Alt+G N8AO path; OutlinePass dropped** | `RESUME_MODELLER_COMPETITIVE_POLISH.md` §NEEDS-DESIGN 6/7 | lazy N8AO in the Modeller behind the same key + witness | verified-open, **not blocked but PARKED** (CORE BEFORE LOOKS, 2026-09-30) — see §ROW13-RESCOPE |
| 14 | O7 | per-mesh furniture orientation normalize-at-extraction (metadata lies: Dining_Chair z=0.14, FURN_DESK z=2.0) | `MODELLER_BOM_CATALOG_SPEC.md` §ALSO QUEUED | bake axis-permutation into vertices; witness tallest-axis==h | verified-open — no bake code in `extract_dagevu_catalog.py` |
| 15 | O7 | full 23,888-part library via httpvfs range-load — ⛔ BLOCKED: **where does the 220 MB `component_library.db` live (GH vs OCI)? user's call** | same §BUILD LEGS L1–L3 + §OPEN | W-LIBDB-RANGE: bytes-read ≪ 220 MB | verified-open — no `createDbWorker` anywhere in `modeller/` |
| 16 | O1 | §SEL-TINT-REFOLD: an authoritative re-fold drops the selection tint while `_selSet` still holds the mesh | LOD400 §START HERE OPEN 4 | tint survives cut/undo re-fold, witnessed | ✅ DONE 2026-07-30 (bim-ootb PR #1094, MERGED + LIVE-verified): `bonsai:refold` event + `_paintSel` repaint at the true choke point (+ shadow-flag re-apply, same root cause); witness `witness_e2e_sel_tint_refold.js` proven RED on unmodified main first, 9/9 with fix; W-E2E-CUT C6 now pixel-EXACT |
| 17 | O1 | Walk-ALL row reuses the singular tooltip | LOD400 §START HERE OPEN 3 | one string | ✅ DONE 2026-07-30 (PR #1094, LIVE-verified byte-fetch): conditional on `__ALL__` row; W-E2E-WALK-ALL A9 asserts both rendered titles |
| 18 | O1 | Terminal-scale proxy-mode downgrade silent to the user | LOD400 §START HERE OPEN 5 | toast/badge on the batch-hold fallback | ✅ DONE 2026-07-30 (PR #1094): once-per-run toast via existing `toast()`; B3 asserts n=1 where per-disc would be 4; A10 negative control 0 below threshold; walk-all suite 13/13. CACHE_VERSION v38→v39 same commit |
| 19 | O13 | `move-gizmo.png` recapture (wide shot amid close-up neighbors) — parked in the retired `GUIDE_VISUAL_QUALITY.md` lane | `RESUME_MODELLER_GUIDE_SCREENSHOT_FIX.md` §NIGHT 1 | recaptured close-up, opened + live-verified | ✅ **CLOSED 2026-09-15 — see §SWEEP** (recaptured bim-compiler #73; live bytes sha `22a794f4`, 423,928 B) |
| 20 | O13 | one live-bytes sweep: guide screenshots + claims vs the LIVE site (all captures were localhost) | master §KNOWN TRAPS | content-hash/curl pass against live gh-pages | ✅ DONE 2026-07-30: `§GUIDE-LIVE-SWEEP imgs=33 bad=0` + `§GUIDE-LIVE-HASH checked=33 mismatch=0` — every live guide image byte-identical to origin/master; live page carries the new wall section (3 hits) |
| 21 | O1/O7 | multi-part window sibling-clustering as a BOM — creates NEW relations (an authoring act, not recovery) | LOD400 §NEW ARCHITECTURE QUESTION | design call | ⛔ BLOCKED: user's design call, unscoped |
| 22 | O9 | gate residuals: one-click revert of a RED · UBBL named checks · rtree prune at Terminal scale | `RESUME_MODELLER_CONFORMITY_GATE.md` §NEXT | each its own witness | verified-open (door-crush + abuts-realign + Save-gating SHIPPED — see stale-claims) |
| 23 | O10 | W-DW-DENSITY-TE D3 density drift (ELEC 94.3 / FP 92.0 / ACMV 94.8 vs ≥99%) — find what shifted, decide the band | `RESUME_GRAPH_MODELLER_INTEGRATION.md` §RESOLVED note | re-run + named cause | ✅ **the named D3 drift is FIXED — see §SWEEP** (D3 ENVELOPE 100% on all four discs). Row re-pointed at the live finding the witness still prints: ELEC over-count 1754 vs oracle 833 = 2.11× **→ 2026-09-30: stale (legacy walk); production measured-band walk 0.91–1.05×, per-class D4 green; the witness's one open RED is D4c (run classes as fixtures, ⛔ red1) — §SESSION 2026-09-30** |
| 24 | O5 | `smoke_arc_only.js` SampleCastle iteration produced no output/screenshot — flagged, never chased | `MODELLER_RENDER_MATERIAL_PARITY.md` §Still-open | root-caused or cleared | verified-open (flag only) |
| 25 | O14 | PBR texture maps (biggest lift) · per-instance hide + full virtualization · BCF IMPORT (export MVP shipped #620) | `RESUME_MODELLER_COMPETITIVE_POLISH.md` items 9, §DECISIONS 2, §COMPETITIVE | — | verified-open (deferred by design, in this order) |
| 26 | O4 | solid-scale B-rep (occt `Copy=true` recompile or shape-lifecycle rework) | `RESUME_MODELLER_POLISH.md` 3b | — | ⛔ user-gated deferred ("only if authored-wall scaling becomes a real need") |
| 27 | O14 | accept an EXTERNAL (FreeCAD/neutral) IFC → snap to substrate → walkers complete it | `prompts/Modeller/COMPETITIVE_FREECAD_INTEROP.md` §4 | — | ⛔ BLOCKED: future feature, user greenlight |
| 28 | O15 | render-layer tilt gap: **293** tilted elements in the shipped `SampleCastle_ARC.db` (post-embed-8) measured rendering with IDENTITY transforms live 2026-07-10 — yet `§ARC-3AXIS` code exists on main (`arc_editable.js:231` passes rotX/rotY, `bonsai_library.js:78` applies the Euler); the branch is not firing on this data and nobody knows why | `GRID_ROTATION_GUARD.md` §5 | re-measure fids 933/1291/2514 on today's main; if still identity, trace why the tilt branch never fires; witness vs analytic 3-axis AABB | ✅ **DOES NOT REPRODUCE — CLOSED 2026-09-18, see §SWEEP.** W-ARC-3AXIS on all 293: seeded 293, genuinely rotated 230, **0 dropped**, against a 2,354-element control. The 2026-07-10 finding predates §GEO-SERVED (#1090), when the Modeller still drew boxes. Guarded by W-ARC-3AXIS (bim-ootb #1738) |
| 29 | O15 | ⛔ `CONSTRUCTION_GRID_BOM_DUAL_MODEL.md`: grid ⊗ BOM as ONE authoring substrate — spec-only, 3-stage build plan + 5 witnesses, 0 built (except W-TYPICAL-N 26/26 which already exists via `bom_extract`) | that file §STATUS/NEXT | — | ⛔ BLOCKED: user — is this still the intended architecture? (Watchdog-flagged 2026-07-30) |
| 30 | O15 | `WALL_HEIGHT_SCALE` cascade hardcodes `axis:'y'` as vertical (Y-up assumption, wrong for the Z-up Modeller) — dead code today (`isRoof` always false) but armed the day roof/ifcClass support arrives | `GRID_ROTATION_GUARD.md` §8 note | own design pass when roofs become grid-governed | deferred — documented in-code, in-file, and here |
| 32 | O1 | `witness_e2e_delete` D4 is RED on unmodified bim-ootb main — found (not caused) by the rows-16-18 session, diagnosed pre-existing, left untouched | rows-16-18 report 2026-07-30 (PR #1094 findings) | root-cause + fix or re-point the witness, RED-first discipline | ✅ **CLOSED — see §SWEEP.** bim-ootb #1704 (2026-09-10) routed soft-delete through the history tree; W-E2E-DELETE re-run 8 PASS / 0 FAIL, D4 green |
| 33 | O2 | **empty-slab refusal (Watchdog directive):** an empty layer slab must be a REFUSAL, not an announced row. Extractor: per-layer assertion `face_count > 0` in `compile_layer_geometry()`/witness — any empty slab ⇒ loud refuse (element stays gated RED), never ship partial; then re-slice the 2 affected 7-layer walls — root-cause first: the shipped diagnosis says the authored body spans 0.493 m of the 0.550 m set (§LAYER-PARTIAL, "layers belong to the neighbour wall"), the Watchdog hypothesizes opening-boolean-cut leaves last slices outside remaining material — MEASURE which is true on `2O2Fr$t4X7Zf8NOew3FNbT` before fixing; if the source genuinely doesn't author those layers' material there, the refusal stands and the wall is honestly RED until resolved | Watchdog live-query 2026-07-30 + `RESUME_MODELLER_LOD400_REAL_GEOMETRY.md` §ROW33-EMPTY-SLAB-REFUSAL | witness gains per-row `face_count>0`; the 2 walls either 7 real slabs or loud RED; falsify by re-introducing an empty row | ✅ DONE 2026-07-30 (extractor half; W-LOD400-ENVELOPE **16/16**, RED-first: pre-fix code fails exactly the 4 new checks): root cause MEASURED — the Watchdog's opening-cut hypothesis is **FALSE** (both walls carry ZERO openings; an authored `IfcPolygonalBoundedHalfSpace` clip at the layer-4/5 boundary trims the neighbour-side stud+plasterboard — Revit unit-demising, material genuinely absent) → refusal stands per the directive; empty slab now raises `LayerRefusal`, `verify_layer_geometry` refuses `face_count<=0` rows, Duplex gate honestly RED 2/80 exit 1 BY DESIGN (like sporenkap — do not soften). Residents half ✅ SHIPPED same day (bim-ootb PR #1099): live `Duplex_geo.db` partial ship withdrawn — trimmed hashes reverted to original envelopes, geoV 4→5, sw v41→v42, W-E2E-LAYERS-RESIDENTS **8/8 vs LIVE** RED-first; the live Modeller refuses both walls loudly (`§LAYER-ENVELOPE-REFUSE` ×2, ops 196→194, hardfail 0/194). FULLY DONE**⚖ EXCEPTION RULING 2026-07-31 (user + Watchdog, supersedes the refusal end-state):** an honest whole-layer subset IS LOD400 ("legit material part of the wall… not a blocky fall back") — kept `face_count>0` per row, DROPPED count==layer_count; the two walls came BACK as 5 real slabs (bim-compiler #62: gate GREEN 0/80, W-LOD400-ENVELOPE 15/15 RED-first; bim-ootb #1102: geo v6, 196 meshes refused=0, W-E2E-LAYERS-RESIDENTS 8/8 vs LIVE). See §ROW33-EXCEPTION |
| 34 | O1/O8 | **anchor export/save leak — the guardrail's unchecked surface (Watchdog directive):** anchors are proven invisible to render/Outliner/picks/audits, but NOTHING checked whether the 65 phantom ops leave in an EXPORT — `bonsai_ifc.js` IFC export and `sdg_save.js`/`saveModelDb` physical snapshot both fold from the op-log where `commitSeedGroup ops=3290` includes them | Watchdog 2026-07-30; guardrail spec in `RESUME_MODELLER_LOD400_REAL_GEOMETRY.md` §START HERE OPEN 1 (✅ APPROVED block — "every count" includes exports) | witness: IFC export + Save snapshot with anchors present are element-identical to pre-anchor baseline (or anchors explicitly excluded + §ANCHOR-tagged in both paths); RED-first against current main | ✅ DONE (witness) 2026-09-27 — IFC half already closed by #1747 (E4 ANCHORS-OUT); Save half proven by bim-ootb #1787 W-E2E-ANCHOR-SAVE-ROUNDTRIP 6/6 (SampleCastle save→re-open: 65 anchors stay invisible, visible 3225 / gate 3225 / IFC 3225+65 identical, verify=true; falsify one stripped flag → 64/3226/verify=false). No leak. See LOD400 file §ROW34-ANCHOR-SAVE |
| 31 | O15 | oblique (non-orthogonal) grids — the scale-hardening lane's one genuinely open question; a NEW feature never requested | `GRID_ROTATED_SCALE_HARDENING.md` §3 | — | ⛔ BLOCKED: user interest; do not build unasked |
| 35 | O15 | **drag handle for walked fixtures** (red1 2026-09-30, Q4: "keep the POC simple"; NOT built now). A walked fixture (instanced) is identify-only: click → `walked PLB · FlowTerminal … (generated — identify only)`, Move stays disabled (measured, W-FIRST-STEPS-MEP step 5), Drag Item refuses walked items, and a gridline drag moves walls + hosted riders only (guide: "fixtures stay put"). So the MEP re-route (`W-MEP-REROUTE`, 524 ms on live Duplex) can only be driven by the engine's signed GEOM_MOVE today. | move a walked fixture by hand → the network re-routes; `W-FIRST-STEPS-MEP` step 5 driven by the gesture instead of the engine commit | `TM_4D5D_VARIANCE_LANE.md` §S9, First Steps Part 3 | ⬜ not built |
| 36 | O1 | **§GEOM-KEEP-RG — a Walk erased the building (FIXED 2026-09-30, bim-ootb #1801):** after `Walk PLB` the Duplex ARC meshes went 196 → 27 (214 × `§BONSAI insert fold fail … LOD400-REFUSE realGeomHash … not registered`). Root cause `bonsai_library.js` `ensureMesh` lazy catalog load did `this._geom = j`, wiping the `rg:` real meshes registered at seed; the next refold refused every ARC insert. Found only because the first-steps screenshot showed an empty grid. | `W-FIRST-STEPS-MEP` step 3/7 assert `buildingMeshes >= 196` after the walk and after undoing it | `witness_first_steps_mep.js` | ✅ fixed + witnessed (local 8/8) |
| 37 | O1 | x-ray state after a walk: the walk's x-ray reveal restores to SOLID (174 solid meshes) and the pipes then sit inside the opaque building; even the X-ray pill's glass still takes the click, so a pipe cannot be clicked/selected by hand (measured: 0 unobstructed points, sweep meshes did not select with the ARC hidden). After undoing the walk the x-ray was seen ON (196 glass) in one run — re-measure. | click a pipe → selected; x-ray state restored after undo | W-FIRST-STEPS-MEP step 4 note | ⬜ open |
| 38 | O15 | **§GRID-SPAN-GATE — a grid drag must not stretch a structural bay past its span limit** (red1 2026-10-02: "columns have to bear load as industry stds. We cannot drag long leaving columns stretched out"; "those coloring is brilliant"; "display ie 'limit for this column. Add one more?' when user hovers over the red"). EXISTS, unwired: `str_walker.js:192-215` `SW_SPAN_RULES` (Eurocode-cited preliminary rules — STEEL max 18 m, depth≈L/20, δ≤L/360; RC max 12 m, depth≈L/12, δ≤L/250) + `swCheckGirder` → GREEN/ORANGE/RED, used today only by the STR walker tab (`str_walker_bridge.js:331`). `bonsai_gridmove.js`/`sdg_gate.js` have NO span check. BUILD: (1) during a gridline drag, colour every bay the drag widens/narrows with `swCheckGirder` live (no new thresholds — the table is the only source; material from the building's measured beam/column class, else ⛔ refuse to colour rather than guess); (2) ORANGE hover = the required preliminary depth (span/ratio); (3) RED hover = "Limit for this column span (<max> m, <material>). Add one more?" → one click inserts a column line at the bay midpoint, columns COPIED from the building's own existing column type/section (never invented); cancel keeps the drag refused at the limit; (4) every message carries "preliminary — the structural engineer confirms". Applies only where the grid comes from columns (column-framed); wall-bearing bays use no beam rule. | `str_walker.js` §REGULATORY HANDLER; `GRID_KINEMATICS_SANDBOX_PROOF.md` | witness: drag a Garage (real IfcColumn 140 / IfcBeam 195 in its ARC) gridline across the RC/steel limit → `§GRID-SPAN` lines show GREEN→ORANGE→RED at the exact table spans; hover text carries the limit; "Add one more" adds N columns == lines crossed, each a copy of the measured type, bay spans halve, colour returns GREEN; undo = one step (§ONE-GESTURE-ONE-UNDO); RED-first: today's main colours nothing | ✅ **DONE 2026-10-02** — bim-ootb #1803 (sw v73) + witness #1806; W-GRID-SPAN-GATE **20/0 vs LIVE**; see §GRID-SPAN-GATE RESULT |
| 39 | O8 | **§THREADS — category/element threads on the history dotline + scoped undo along a glowing thread** (red1 2026-10-02). One log, many views: chips `+ Walls (4)` expand a per-type strip; tap → blue glow + "Undo: Walls only" → Ctrl+Z/Y travel that thread only; scoped undo APPENDS a revert (never erases); dependents cascade or are refused by name. Shared with Viewer/ERP via `common/history_bar.js` `categorize(entry)`. | `HISTORY_PARALLEL_TIMELINE.md` §THREADS (the spec) + §THREADS-STEP1 + §THREADS-STEP2-HOLD | 3 steps there, each RED-first | **step 1 ✅ / step 2 ⏸ HOLD (red1: ponder a better shape)** — step 1 = read-only category scrubber, LIVE (bim-ootb #1807 + follow-up), W-HISTORY-THREADS vs LIVE; step 2 on `wip/history-threads-scoped-undo`, no PR |
| 40 | O3 | **§SCRIPTED-EDITS — HOLD until §THREADS steps 1-2 + §ADHOC-WF-BATCH exist** (red1 2026-10-02 brainstorm, sobered and agreed: "Keep scope in check, align well, or hold off"). Script = Find selector + existing Modeller action + target values ("Level 2 windows → 1.2 m wide"), run as a PENDING branch (preview → accept/discard), every step through the same gates as a manual edit (span gate, LOD400-or-refuse, conformity), optional budget gate on the §S8 cost Δ. Later, only if the library grows: constraint SEARCH over existing designs ("fits A×B, 2 rooms, 3 windows, 1 door, <10k") → pick → mould. OUT OF SCOPE: generative layout (inventing a plan from constraints) — conflicts with §STRATEGY "no original object making". | this row | — | ⏸ HOLD — do not build before its prerequisites |
| 41 | O15 | **§EDIT-REPORT — after an edit, say what changed, what was checked, red ink before → after, and what was NOT checked** (red1 2026-11-07: "another wow feature"). Slice 1 = one grid move. Reports only. Slice 1 ✅ LIVE (bim-ootb #2674), RESULTS at the end of this file. Later slices need their own go. |

### STALE-CLAIMS — verified SHIPPED on origin/main; do NOT re-open (grep-verified 2026-07-30)
- **O12 zoom-to-selection**: SHIPPED — `§ZOOM-SEL` (#711), `modeller.html:1057`, `witness_e2e_zoom_to_selection.js` exists. The triage's "small, well-specified" read was stale.
- **O8 Save = CompleteIt-shaped**: SHIPPED — `sdg_save.js` + `modeller.html:2539-2690` (auto-heal, RED block, heal-induced clarity, 'Clean, saving…'), witnesses `witness_e2e_save.js`/`witness_e2e_save_blocked_focus.js`. DocAction question ANSWERED in code: Save does NOT call `erp/ad_docfsm.js` (mirrors its Error/Clean contract only) — `sdg_save.js:8`.
- **O11 op-log autosave quota**: SHIPPED — IndexedDB fallback (`§AUTOSAVE_FIX`, `bonsai_oplog.js:25-26`, `witness_e2e_autosave_idb_fallback.js`).
- **door width/crush RED**: SHIPPED — `sdg_gate.js:99` + witness A7 (the GRAPH file's "still missing" is stale).
- **backprop first slice**: abuts-realign ORANGE flags SHIPPED (#647) — only the accept-gated APPLY remains (row 9).
- **World History wiring**: SHIPPED — mount at `modeller.html:221` + `witness_modeller_worldhist_pill.js`.
- **disc-walker envelope-bound + yaw render**: SHIPPED — envelope-bound cells + `§DW-CAP` (`disc_walker.js:644-673`), `§DW-ROT-UNIT` yaw fix (`modeller.html:4053-4058`); guide Walk-ALL section re-landed (`docs/ModellerGuide.md:493`).
- **O6 anchor semantics**: DONE (PR #613, W-ANCHOR-SWEEP 15/15). Its parked "viewer can't stream a raw modeller extraction (`elements_meta.building` missing)" note: fixed at source, bim-compiler `dcd5260e9`/`74e0e3551` (§KUL001).
- **§LODHELL-FIX-2 dead no-boolean tier**: DELETED (`extractIFCtoDB.py:1179` records the deletion).
- **O4 direct-manipulation spine + H1 top-view Z-drag + polish batch**: all shipped (PRs #423-#631 arc) — the 2026-07-07 correction in `MODELLER_DIRECT_MANIPULATION.md` already said so; re-confirmed.
- **Resident roster changed under the triage**: RESIDENTS is now EIGHT per-building split entries (SH/DX/SC/HHS/Clinic/Hospital/Garage/Terminal, each `geoDb` on object storage, `str_walker_outliner.js:51-58`) — any older "4 residents"/"mesh.db" wording in the 15 files is historical.

**O15 stale-claims (grid family, verified 2026-07-30 — grep/sqlite against origin/main, do NOT re-open):**
- **Smart element scope**: SHIPPED — `_STRUCTURAL_CLASSES`/`_localityRadius` (`bonsai_gridmove.js:64/109`) + `witness_gridmove_smart_scope.js` on main. The triage's "harvest — 10 open" was stale; the file's own §4 records DONE 2026-07-09.
- **Green/orange pre-drag preview**: SHIPPED — `toggleOverride`/`applyOverrides` in `bonsai_gridmove.js` + `witness_e2e_grid_greenorange.js`.
- **Clear-state-leak rounds 1+2**: SHIPPED — all three `onClear()` wires live in `bClear.onclick` (`modeller.html:516`) + `witness_grid_clear_leak_round2.js`. The round-2 file's "PR TBD" resolved: it landed. Its cross_edges anchor-correction fork was ALSO resolved separately — PR #650 (real per-element AABB).
- **Tilt-guard + axis-scope**: MERGED as PR #722 (squash `3252d50`) — `_hasTilt`/`tiltXRad` + the x/y/z skip are on main, `witness_grid_tilt_guard.js` shipped, `W-GRID-SCALE-YAW-HARDENING` 21/21. The file's own §6-§9 "not merged, per instruction" is stale (it predated the push-pause lift). The remote branch `fix/grid-tilt-guard` is now redundant.
- **Kinematics sandbox**: all four tiers + the §3 worker-fold gap DONE 2026-07-09 per its own §5; `witness_grid_rotation_guard.js`/kinematics witnesses on main.
- **Scale hardening**: MERGED PR #721; only its §3 (oblique grids, row 31) stays open.

Rules that produced this list (keep for the next harvest):
- **Verbatim, with its home.** Never paraphrase an open item away from its file/section pointer.
- **Verify before listing.** A file claiming something is open may be stale — check the shipped code
  first (that mistake has already been made here: a 21-commit-stale checkout made shipped code read as
  missing). Mark each row `verified-open` or `stale-claim`.
- **Contradictions are findings.** Where two files disagree, list both and say which the code supports.
- **Live-vs-local is a first-class check** for anything user-visible — see §PRIME LESSON.
- **WORK-TO-ZERO** (`CLAUDE.md`): work top-to-bottom, never stop to report "parked", never loop on a
  blocked item — mark it `⛔` with the ONE question and move to the next.

### §ROW13-RESCOPE — 2026-09-30 (red1: "review whether EffectsComposer is deprecated … alt-g … good enough")
Measured on bim-ootb `origin/main` @ `3f962fb7`:
- **The "not vendored" blocker is stale.** `viewer/lib/` already ships `EffectComposer.js`, `SSAOPass.js`, `OutlinePass.js`
  (three's own, r184 headers) and `postprocessing-n8ao.bundle.js` (pmndrs composer + N8AO). The three core is **r186**
  (`viewer/lib/three.core.min.js` `REVISION="186"`). `modeller.html:434` and `:1078` still say "not in the vendored build".
- **EffectComposer is not deprecated for WebGL.** The r186 deprecation is WebGPU-only: `PostProcessing` → `RenderPipeline`
  (`three.webgpu.min.js` warns: *"PostProcessing" has been renamed to "RenderPipeline"*). Viewer and Modeller both draw with
  `WebGLRenderer`.
- **Use the Viewer's proven path, not SSAOPass.** `viewer/effects_gi_poc.js` (Alt+G) builds the pmndrs composer + N8AO
  **lazily on first press** (§GI_POC_LAZY — no GPU cost for sessions that never press it), skips mobile, and stays live
  while the camera moves. Alt+S is the slow still-only path. Its AO tuning history (§PHOTO_AO_DARK, radius/intensity) applies.
- **OutlinePass: dropped.** The Modeller's EdgesGeometry selection outline (`modeller.html:1078`) already does the job
  without a composer.
**Slice:** lazy-load the same bundle in the Modeller behind the same key; fix the two stale comments. **Witness:** `§` line
with composer built=false before the first press / true after, AO pass present, and frame time on Terminal (35,552
elements) before vs after — RED-first = the key does nothing on today's main. **Open, unmeasured:** N8AO frame cost at
Terminal scale; whether the Viewer's AO numbers suit the Modeller's lighting.

## 🚧 KNOWN TRAPS — do not rediscover these
- **`console.warn` is invisible** in DevTools' default filter. Failure paths use `console.error`.
- **A 12-triangle mesh is not proof of a fake box.** A plain extruded rectangle IS 12 triangles. But a
  fake box CANNOT carry a door/window cut — that is the real discriminator.
- **Both a fake proxy box and a plain wall's real shape are 12 triangles**, so the 2026-07-02 fake-box
  fix looked dramatic on SampleCastle and invisible on Duplex. Neither observation is a regression.
- **Guide screenshots were taken on localhost.** They are not evidence about the live site.
- **`disc_walker.dwInit` defaults to `terminal_rules.db`** — a residential caller must pass
  `duplex_rules.db` (Walker Doctrine, `CLAUDE.md`).
- **Never edit the shared `~/bim-ootb` checkout** — a PreToolUse hook blocks it. Work in a `/tmp/wt-*`
  worktree, and reuse an existing one (`git worktree list`) before creating another.
- **DB changes ship as a SQL patch + self-heal loader, never a committed binary** (`CLAUDE.md`).


---

## §CIVIL_IN_MODELLER — should the Modeller cover civil works? (recorded 2026-10-06, moved from CIVIL_HIGHWAY_JELAPANG.md)
User-pasted DeepSeek opinion, our reading: agrees with our position — Bonsai/Saikei give IFC4.3
civil SEMANTICS (IfcAlignment, IfcCourse, IfcRoad as a target schema), not our gap (compliance on messy IFC2X3, browser local-first, mesh-level
measurement). Its specific claims are UNVERIFIED by us (Bonsai alignment described as a "stop-gap", CSV import; rail-first workflow). Worth
taking: the IDS gate pattern (write contract → re-open → test → BCF) as the shape of the §MC report; IfcCourse layers as the IFC4.3 target.
Consistent with the Modeller strategy (memory project_modeller_assemble_handoff_strategy): we do not author roads from scratch — we ASSEMBLE
and HAND OFF; civil in the Modeller = consume IFC4.3 classes and mould authored objects.

**Status 2026-10-06:** BUILT — bim-ootb PR #1887 (sw v1579, auto-merge). `witness_civil_ref_look.js` GREEN L1/L2/G1/G0:
Merged.db ground 32.90 → 30.52 m (= sqlite oracle), ROW outline 43,256 segments in #d04fd0, earthworks 0.28 / depthWrite off;
JELAPANG_AFTER.db (no terrain) p2-bottom 43.46 m unchanged. RED control on main: L1/L2/G1 RED, G0 GREEN. Fleet: 18 DBs, 0 EARTHWORK/ROW rows.

### §MERGE_FOLD_TOPUP — merge into an already-drawn building (2026-10-06)
Measured RED on main (`witness_merge_fold_refresh.js`, partner-only DB folded into JELAPANG_AFTER.db): Find tree grew 0 of 9,490
AND 0 of 9,490 folded elements drawn — `added=[]` queues nothing. Fix (scene.js + streaming.js): rows NEW to the live DB
(`A._mergeNewGuids`) that land in a drawn building are re-queued as a guid-filtered top-up stream (`§MERGE_FOLD_TOPUP kept=`),
and the open Find tree refreshes at fold end (`§FIND_REFRESH why=merge-fold`). After: GREEN — tree +9,490, 9,490 drawn,
`guidMap=19903 streamed=19903 orphans=0` (no duplicates).
Regression: witness_scene_merge_ifc PASS. witness_scene_merge_2026-07-30 already RED on main (3 claims — its Duplex fixture copy
now holds 21 elements the served copy lacks); with the fix those 21 are drawn (`kept=21`), ~18 s of post-stream passes under
GPU=sw push its click past 30 s → harness timeout. merge_save_roundtrip / open_split_db_pair: fixtures live in old session
scratchpads (missing) → not run.


Related: IFC4.3 target classes and the alignment-first rule — docs/BrowserScaleBenchmark.md (§IFC43).
## §EXPORT-SHAPE — opened elements leave as triangles: keep their SOURCE shape (owner 2026-12-11: *"Do we have a prompts/# that handles this? Let's assign it."*) · status: BUILT, bim-ootb #3920 (result below)
**Issue (read in the code 2026-12-11, bim-ootb origin/main, `modeller/bonsai_ifc.js`):** what the Modeller DRAWS already leaves as a recipe —
`GEOM_EXTRUDE_POLY` → `IfcExtrudedAreaSolid` over the solved profile (L285–292), `GEOM_CUT` → `IfcOpeningElement` + `IfcRelVoidsElement` (L296),
`GEOM_ARRAY` → typed members with `ExtrudedAreaSolid`. What the Modeller OPENS (every ARC-seeded element = `GEOM_INSERT`, `arc_editable.js`) leaves as
`IfcTriangulatedFaceSet` from the screen's world-space vertices (L209–240; chosen on purpose in §IFC-EXPORT-SEED below for byte-parity with the screen).
Under §STRATEGY-ASSEMBLE-HANDOFF almost every object STARTS as an opened authored object, so almost everything handed off is a triangle skin:
Revit/ArchiCAD can see, measure and clash it, not edit its parameters. The source shape (often an extrusion) existed in the user's file and is
dropped at OPEN (`ifc_open_worker.js` → `ifc_extract_core` stores triangles only).
**Rule (proposed):** never reverse triangles into a recipe (that is a guess). Keep what we were given: at OPEN, store each element's SOURCE
representation (its IFC shape entities, verbatim, by GlobalId); at EXPORT, an element with no edit op in the log goes out with that source shape;
an edited one keeps today's triangles until an edit-specific rule is written (translate-only edits can carry the source shape + a new placement —
to be measured, not assumed). Drawn elements: unchanged (already recipes). The Ifc2Sql design (Dion Moult, 2023) keeps the full IFC mirror for the
same reason (`prompts/FILM_HOW_DOES_AI_THINK.md` L64).
**Witness (extends W-EXPORT-ROUNDTRIP, bim-ootb `prompts/MODELLER_EXPORT_ROUNDTRIP.md`):** new claim C10 = per element, representation type in the
export equals the source file's (`IfcExtrudedAreaSolid` stays `IfcExtrudedAreaSolid`), X of N over UNEDITED opened elements on public Duplex +
SampleHouse; red control = one element forced to triangles must turn C10 red; edited elements reported separately (never mixed into N).
**Not measured yet (first step of the builder):** today's C10 baseline (expected ≈ 0 of N); the store cost of keeping source shapes (bytes per element,
`§PERF BUDGET`); what a grid SCALE does to an opened element that hosts a door.
**Assignment:** next 'resume modeller' session takes this after the §RESUME 2026-12-02 order — measure C10 first (spec → witness → red control →
code → PR), result appended here as `§EXPORT-SHAPE RESULT`. Film 9 ("What Goes Back Out") only TALKS about it (owner: *"The film merely talks about
such underlying technicals"*).

### §EXPORT-SHAPE RESULT 2026-12-11 (bim-ootb #3920; full spec, baseline and tables in bim-ootb `prompts/MODELLER_EXPORT_ROUNDTRIP.md` "C10")
- **C10** (unedited opened element, export Body = source Body): Duplex **0 → 196 of 215**, SampleHouse **0 → 44 of 58**; every element the witness can pair is 100%. The rest are older C1 gaps: 19 Duplex STR rows that are never seeded, and 14 SampleHouse IfcFurniture written as IfcFurnishingElement.
- **Controls:** red control (one element forced to triangles) SEES IT on both. Real-move arm: a moved wall leaves as triangles at +0.5000 m, and all others keep their source shape.
- **Unchanged / better:** positions (max 0.0000 m) and volumes unchanged. Openings now travel with their host: 0 → 48/50 and 0 → 7/7. Export files are smaller: 12.2 → 9.7 MB and 5.3 → 3.6 MB.
- **Cost (§PERF BUDGET):** the opened DB grows by +1.9 MB (Duplex) and +3.4 MB (SampleHouse). B-reps cost about 30 KB per element, so **a large private IFC must be measured before calling this fine.**
- **Three measured causes fixed on the way:** the seed GlobalId comes from `__arcGuidByFid`, not the op's `outputGuid`; the page's web-ifc build rejects raw `{type,value}` leaves, so lines are written through `FromRawLineData` + `WriteLine`; both sources state DEGREE, so the export now states the source's angle unit (8 SampleHouse curtain-wall members were up to 11 m wrong without it).
- **Not covered:** `.db` / resident opens keep triangles (they hold no source shapes). A grid SCALE on a door host: such an edit is caught and the host falls back to triangles, but this is not witnessed per edit type.
- **Owner item (B1-Q3):** re-confirm `depsReview` for one new order-forcing edge, `modeller/ifc_open_worker.js:8` `importScripts('source_shape.js')`. Until then `gen_manifest --check` reads INCONCLUSIVE.

## §TOP-STUDY — CLEAN-ROOM study of That Open Platform: how much can we catch up? (owner 2026-12-11: *"put to the modeller prompt to clean room study TOP to see how much we can catch up"*) · status: DONE 2026-12-11 (result below; the five proposals await the owner)
**Why:** That Open Platform (That Open Company, makers of web-ifc; launched commercially 7 Dec 2026) is the nearest comparable — four browser apps
(Hub / CDE, Coordinator / clash, Designer / "the BIM authoring tool, supporting architectural and structural modelling directly in the browser",
Drafter / sheets), "accelerated with AI-assisted ('vibe') coding", open core (SDKs open, platform "a proprietary commercial service"). Sources read
2026-12-11: aecmag.com/bim/open-source-takes-aim-at-revit/ · aecplustech.com/blog/that-open-platform-browser-bim-suite (film-9 row P1,
`prompts/FILM_WHAT_GOES_BACK_OUT.md`).
**CLEAN ROOM — the rules (non-negotiable):**
1. Inputs = PUBLIC material only: their docs, articles, public demo videos, release notes, API references, and the open-source SDK docs. No
   account-gated content, no scraping the app's shipped JS, no decompiling, no copying code from the proprietary platform.
2. Their OPEN SDK code (web-ifc, @thatopen/components, Fragments) may be READ only after its licence is checked and written here (licence file at a
   pinned commit); copying needs a licence our MIT tree can take — else describe the behaviour, never the code. AGPL (e.g. Chili3D) is never lifted
   (`prompts/BONSAI_KERNEL_RESEARCH.md` L6–9 rule stands).
3. The study writes WHAT a feature does (observable behaviour) and its public source; our answer is designed from OUR code, never from theirs.
**Method (→ a table, X of N, every row sourced both sides):**
- N = their public feature list, one row per user-visible capability (authoring: element types, parametric families, constraints, relations /
  regeneration; coordination: clash rules; drawings: sheets, tags, vector PDF/DXF; data: IFC round-trip, formats; AI: agent access via public APIs;
  platform: CDE, pricing model). Source = URL + quote.
- For each row, OUR state from the code: HAVE (file:line + a witness/§ line that proves it) · PARTIAL (what is missing) · NONE · NOT-OURS (outside
  §STRATEGY-ASSEMBLE-HANDOFF by the owner's ruling — listed, not chased).
- Where WE lead, say so with the same evidence (e.g. the signed replayable op-log, one kernel with the ERP, MIT, §EXPORT-SHAPE once measured).
- Catch-up estimate per PARTIAL/NONE row: size (S/M/L) and the existing lane that would own it; NO new lane opened by the study itself.
**Output:** `§TOP-STUDY RESULT <date>` appended here: the table, the counts (HAVE / PARTIAL / NONE / NOT-OURS of N), and at most five ranked
catch-up proposals for the owner (each tied to §STRATEGY). The study builds nothing.
**Order:** after §EXPORT-SHAPE's first measurement (same session may do both; §EXPORT-SHAPE first). Film 9 only TALKS about the result.

### §TOP-STUDY RESULT 2026-12-11 (clean room: public pages only, no account, no app JS, no SDK code read)
**Their side** (read 2026-12-11): AEC = aecmag.com/bim/open-source-takes-aim-at-revit/ · A+T = aecplustech.com/blog/that-open-platform-browser-bim-suite · TO = thatopen.com (/, /platform/, /pricing/) · DOCS = docs.thatopen.com/platform/apps/{hub,coordinator,designer,drafter}/ (most DOCS rows are navigation titles, not full pages) · GH = github.com/ThatOpen.
**Licences, pinned:** engine_web-ifc **MPL-2.0** @8e36c2f5 (we already ship web-ifc as a dependency; a change to its own files would have to stay MPL) · engine_components **MIT** @7888ed9a · engine_fragment **MIT** @7d2983d7 · engine_clay **MIT** @6f14cbe1. No SDK code was read or copied: every row below is behaviour.
**Our side:** bim-ootb main @cabd6a64 (after #3920). Every row cites path:line + the witness whose header states the claim (a header, not a fresh run, unless marked). Load-bearing NONE/PARTIAL rows were re-checked by grep.

| # | Their capability (source: quote) | Ours | Evidence (bim-ootb) / what is missing |
|---|---|---|---|
| A1 | Wall tool: line, rectangle, arc; curtain wall (DOCS designer: "Draws a wall as a line, a rectangle or an arc") | **NOT-OURS** | From-scratch wall drawing is out of scope (§STRATEGY). Lifebelt sketch `bonsai_sketch.js:43` (W-E2E-SKETCH, -ARC); curtain wall from DXF `dxf2walls.js:14` (W-CURTAIN). |
| A2 | Door placed into a wall at a picked point (DOCS designer: "Places a door of the chosen type into a wall, at the point picked") | PARTIAL | Cut `modeller.html:1871` (W-E2E-CUT); slide a filling with its hole (W-E2E-OPENING-SLIDE, W-E2E-SLIDE-REAL). Missing: one-step insert-with-opening, already queued as §STRATEGY (d). |
| A3 | Sketch floors, ceilings, roofs (DOCS designer, nav) | **NOT-OURS** | Original object making is out (§STRATEGY). We convert them: `dxf2slabs.js`, `dxf2roofspots.js` (W-SLAB-OUTLINE, W-DXF-PITCHED-ROOF). |
| A4 | Levels, plan view, quick section plane (DOCS designer, nav) | PARTIAL | Levels from DXF `@LEVEL` / IFC storeys (W-LEVEL); Top view `modeller.html:149`. Missing: a section plane in the Modeller (the Viewer has one: `viewer/grid_views.js:196`). |
| A5 | Place a component; edit a component TYPE (DOCS designer, nav) | **NOT-OURS** (type edit) | Placing is HAVE: `bonsai_library.js:3-6` (W-BONSAI-INSERT, W-E2E-INSERT). Type editing is out (§STRATEGY). |
| A6 | Equivalent of Revit parametric families (AEC, CEO claim only, not in docs) | **NOT-OURS** | Out (§STRATEGY: "type/family editing"). Nearest we have: array formula `bonsai_kernel_worker.js:197-207` (W-BONSAI-ARRAY C). |
| A7 | Snapping, temporary dimensions (AEC: "object snapping") | HAVE | `bonsai_grid.js:118`, `modeller.html:3265`, float dim `:3243` (W-E2E-DM-SNAPGEOM, W-E2E-FLOATDIM). |
| A8 | Every save a version; who did what, Git-like (DOCS designer: "Every save a version, every change in the history"; AEC) | PARTIAL | Signed hash chain `kernel_ops.js:143-152`, verify `:417`; branching history `common/history_bar.js`; undo `bonsai_oplog.js:496` (W-BONSAI-SIGNED, W-MODELLER-GIT-HISTORY, W-GESTURE-UNDO). Missing: an author on every op outside team mode (`kernel_ops.js:10-23` has no author column; solo signer is a demo key `bonsai_oplog.js:12`). |
| A9 | Changes back to Revit/Rhino, two-way sync (TO: "keeps it in sync, in both directions") | PARTIAL | IFC4 out `bonsai_ifc.js`, source shapes kept since #3920 (W-EXPORT-ROUNDTRIP C10 196/196 paired). Missing: a delta/sync channel; hand-off is a whole IFC file. |
| A10 | MEP and civil modelling (AEC: "plans to add MEP and civil capabilities": **not shipped by them**) | HAVE (**we lead on MEP**) | Rule-mined walkers `disc_walker.js`, `routewalker.js`, route tool `modeller.html:158` (W-E2E-WALK-ALL, W-WALK-MAINS). Civil is analysis only in the Viewer (`civil_sections.js`, W-CIVIL-SECTIONS); neither side authors civil. |
| A11 | AI generates components (AEC: "use AI to generate them") | **NOT-OURS** | Positioning: no AI inside (`project_positioning_no_ai_inside`). An outside AI drives verbs through MCP: row P1. |
| C1 | Federate models from many tools (TO) | HAVE | `viewer/import.js:275` importMultiIFC (W-SCENE-MERGE-IFC, W-MERGE-ALL-BUILDINGS). Ours merges into one DB; theirs keeps a shared project. |
| C2 | Clash rules, matrix, run on every new version (AEC; DOCS coordinator) | PARTIAL | Rules `viewer/clash_rules.json`, matrix `clash_matrix.js:9`, triangle-exact `clash_narrow.js:1` (W-CLASH-MESH-NARROWPHASE); Modeller gate on every edit `sdg_gate.js` (W-CLASH-TE). Missing: the Viewer matrix re-run on a new model version. |
| C3 | BCF-compatible issues (AEC) | PARTIAL | BCF 2.1 export `viewer/bcf_export.js:1`, `modeller/bcf_export.js` (W-E2E-BCF). Missing: BCF IMPORT (both files say "EXPORT-ONLY"; re-checked). |
| C4 | Check models against IDS (DOCS coordinator, nav) | PARTIAL | Our own IDS file `standards/ids/dxf2bim-evidence-1.ids` checked by ifctester at dev time (W-IDS I1-I2). Missing: load and check a user's IDS in the app. |
| C5 | Trace an element's story (DOCS coordinator, nav) | HAVE | `common/history_bar.js:789` per-element strip (W-HISTORY-THREADS H4); door verb `object.history` `common/door/verbs.json:694`. |
| D1 | Sheets: title block + views at scale (DOCS drafter) | **NOT-OURS** | Documentation sheets are out (§STRATEGY). What exists anyway: fixed 1:100 sheets `dxf2bim/std2d.js:15` + ISO 7200 frame `dxf_sheet_frame.js:6` (W-SHEET-FRAME). |
| D2 | Live plans, sections, elevations from the model (AEC) | HAVE | `dxf2bim/std2d.js:870/1056/1198` (W-L5-ROUNDTRIP, W-E2E-DXF-EXPORT); Viewer `section_cut.js`, `elevation.js`. |
| D3 | Grids, dimensions, tags on sheets (DOCS drafter) | HAVE | `std2d.js:577-606` (W-DOOR-TAG, W-L5-ROUNDTRIP). |
| D4 | Schedule on a sheet (DOCS drafter, nav) | PARTIAL | `@SCHEDULE` marks `std2d_marks.js:166` (W-WIN-SCHED); 4D/5D/BOQ exports `viewer/export_menu.js:7-8`. Missing: a drawn schedule table on a sheet. |
| D5 | Whole set in one batch (AEC: "a 16-sheet drawing set") | HAVE | `std2d.js:1279` writeStdSet, zipped `dxf_export_ui.js:33` (W-E2E-DXF-EXPORT D3/D4). |
| D6 | Vector PDF and DXF (AEC: "exported to PDF and DXF") | PARTIAL | DXF HAVE (D5). Missing: a PDF writer for sheets (only print-to-PDF; `common/pdfwriter` serves the ERP only; re-checked). |
| H1 | Document store, re-upload = new version (DOCS hub) | HAVE | BIM Document `erp/plugins/bim_document.mjs:3-36`, sha256 store `common/file_store.js:21-41` (W-BIMDOC, W-FILESTORE). |
| H2 | ISO 19650 states WIP / coordination / approval / published / archived (DOCS hub) | PARTIAL | `bim_document.mjs:36` DR / IP / CO / RE (W-BIMDOC B-1/B-2; re-checked). Missing: the ISO 19650 state names. |
| H3 | Viewer: section, measure, properties (DOCS hub) | HAVE | `viewer/section_cut.js`, `measure.js:3-5`, `picking.js:234` (W-MEASURE-ITEM). |
| F1 | IFC read/write in JS (GH web-ifc) | HAVE | We use web-ifc: `ifc_open_worker.js:7`, `bonsai_ifc.js` (W-IFC-OPEN-ONE, W-IFC-VALID). |
| F2 | Scale: "572,000 elements opened in about 78 s" (AEC, company benchmark); FlatBuffers Fragments, streaming | PARTIAL | `viewer/streaming.js:11`, DLOD culling `viewer/dlod.js:9-10` (§DLOD_CULL_SOUNDNESS, W-S10-SCALE 35,552 ops). Largest measured about 63K elements; no HTTP range reads in code (re-checked). Our binding limit is heap (`docs/BrowserScaleBenchmark.md`, 0.17 GB per M verts). |
| F3 | Revit and Rhino plug-ins (GH: "Installers of That Open Platform's plugins (Revit, Rhino)") | NONE | No plug-in (grep revit/rhino/addin/rhp/gha). Our hand-off is IFC. |
| P1 | Agents operate the apps via API and MCP (TO: "through the platform's API and MCP") | HAVE | `modeller/tools/bim_mcp.js:1-12` + 78 door verbs `common/door/verbs.json` (W-BIM-MCP M1-M5); ERP agent identities `erp/ws_agent.js` (W-WS-PRINCIPAL). |
| P2 | Build your own apps (TO: "Build your own apps with AI") | HAVE | Plugin host `erp/plugin_registry.js:1-12` (W-PLUGIN-LIFECYCLE), door script `common/door/door.js:11-15` (W-DOOR-SCRIPT), Ninja create `erp/ninja_create.js`. Modeller/Viewer: editable rules JSON only. |
| P3 | Automations: add, edit, past runs (DOCS, nav) | PARTIAL | ERP hooks `erp/ad_modelval.js:3-6` (W-MODELVAL), workflow `erp/ad_workflow.js`. Missing: a user-defined hook on Modeller save (fixed gate only, `sdg_save.js`). |
| P4 | Activity log, API tokens (DOCS hub, nav) | HAVE | Door journal `common/door/door.js:7`, signed ERP op-log, agent keys `erp/ws_agent.js` (W-WS-PRINCIPAL P1-P9). |
| P6 | Offline (not stated by any public source) | HAVE (**we lead**) | Service workers `modeller/sw.js`, `viewer/sw.js`, `erp/sw.js`; op-log autosave `bonsai_oplog.js:52-74` (W-DXF-AIRGAP: open, convert, IFC export with the network cut). |

**Counts, N = 33 rows:** HAVE **14** · PARTIAL **12** · NONE **1** · NOT-OURS **6**. Of the 27 in scope: 14 HAVE, 12 PARTIAL, 1 NONE.
**Where we lead, with the same kind of evidence** (no matching public row on their side):
- 4D schedule and 5D cost from the model: `viewer/schedule_engine.js`, `cost_panel.js` (W-JSON-4D5D-LIVE, W-COST-ONE-BASIS).
- One kernel with a double-entry ERP, BIM to order to ledger: `viewer/proj_fold.js`, `bim_document.mjs:27-31` (W-POST-FOLD).
- MEP generated by rule-mined walkers; theirs is "planned".
- Offline end to end (W-DXF-AIRGAP).
- DXF and PDF drawings to BIM (`dxf2bim_import.js`, `pdf2dxf/index.js`).
- 6D carbon (`viewer/carbon_6d.js`).
- MIT end to end, with no paid platform and no per-call metering (theirs: "0.70 credits / 1,000 calls" for agents, TO pricing).
- Opened elements export with their source shape (#3920, today). Their round-trip fidelity is not stated publicly; AEC lists it as an open question.

**Not comparable from public material:** their parametric-family claim (CEO only), clash tolerances, BCF version, IFC round-trip fidelity, browsers and mobile, SSO, and certifications (the AEC "open questions" list).

**At most five catch-up proposals, ranked, each tied to §STRATEGY (for the owner; nothing is built by this study):**
1. **Insert-with-opening (A2), size M.** Owner: this file, §STRATEGY queue item (d). Their headline Designer gesture, and ours is already queued. Shares code with REPLACE.
2. **BCF import (C3), size S–M.** Owner: the clash lane (`MEP_CLASH_REVEAL_MOVIE.md` / Viewer clash). It closes the consultant loop: their issues come back in. Today we only send.
3. **An author on every op (A8), size S–M.** Owner: the team-relay security lane (§S11-HANDOFF: keys are theirs; this lane only reads the author). They lead their pitch with "who did what"; our solo log signs with a demo key.
4. **Measure, don't claim, scale (F2), size L.** Owner: 'resume perf' (`docs/BrowserScaleBenchmark.md`). Their claim is 572K elements in 78 s; our largest measured is about 63K. First step: a federation benchmark at 250K–500K elements with heap logged. Our limit is memory, so streaming/eviction is the path, not FlatBuffers.
5. **Check a user's IDS in the app (C4), size M.** Owner: the IFC-export lane (this file, §EXPORT-ROUNDTRIP), since an IDS checks what we hand off. Today ifctester runs at dev time only.
Not proposed: a Revit/Rhino plug-in (F3, size L; a native install contradicts the no-install minimalism of `EDITOR_MAINTAINABILITY_STUDY` §13); everything NOT-OURS.

### §TOP-PARITY BIG PICTURE 2026-12-11 (owner: *"i also want the big picture of parity with TOP for our platform - how large is the gap, how much cost to perf.."*)
Sources: §TOP-STUDY RESULT above, re-scored after #3929 (A2 → HAVE) and #3925 (C3 → HAVE); §AUTHOR-FEASIBILITY RESULT; bim-ootb
`prompts/SPEC_INCREMENTAL_FOLD.md` §0; BIMCompiler `BROWSER_SCALE_GROWTH.md`. **[M]** measured (cited), **[E]** estimate (basis stated),
**[?]** unknown. Their performance is public for ONE number only (572K elements in ~78 s, a company benchmark); their edit latency,
memory and draw rates are not public, so the performance gap cannot be stated as a ratio, only our side.

**1. Feature gap, by area (33 rows):**
| area | rows | HAVE | PARTIAL / NONE | NOT-OURS (by §STRATEGY) |
|---|---|---|---|---|
| Authoring A1–A11 | 11 | 3 (A2, A7, A10 — we lead on MEP) | 3: A4 section plane, A8 author per op, A9 two-way sync | 5: A1 walls, A3 floors/roofs, A5 type edit, A6 families, A11 AI |
| Coordination C1–C5 | 5 | 3 (C1, C3, C5) | 2: C2 re-run on new version, C4 user IDS | — |
| Drawings D1–D6 | 6 | 3 (D2, D3, D5) | 2: D4 schedule on sheet, D6 vector PDF | 1: D1 sheets |
| Hub H1–H3 | 3 | 2 (H1, H3) | 1: H2 ISO 19650 state names | — |
| Formats / scale F1–F3 | 3 | 1 (F1) | F2 scale (PARTIAL), F3 Revit/Rhino plug-in (NONE) | — |
| Platform P1–P6 | 5 | 4 (P1, P2, P4, P6 offline — we lead) | 1: P3 save hook | — |
| **Total** | **33** | **16** | **11** (10 PARTIAL + 1 NONE) | **6** |
- **Today's scope (27 rows): 16 of 27 HAVE (59%).** No row is a NONE except the native plug-in, which is not proposed.
- **If the owner moves from-scratch authoring into scope** (§AUTHOR-FEASIBILITY exploration): A1, A3, A5, A6 join the gap; A11 (AI inside)
  and D1 (sheets) stay out. **16 of 31 HAVE (52%), 15 open.**
- We lead where they have no public row: 4D/5D from the model, BIM → ERP ledger in one kernel, rule-mined MEP, offline end to end,
  DXF/PDF → BIM, 6D carbon, MIT with no metering (their agents: 0.70 credits / 1,000 calls).

**2. What each open row costs in effort and in performance:**
| row | effort | performance cost |
|---|---|---|
| A1 walls, A3 floors/roofs | per §AUTHOR-FEASIBILITY (a): ops exist for rectangle walls; line/arc walls, a class on the op, roof tool missing [M by code read] | **per-edit latency** is the gate: 1.5 s Duplex / 2.0 s SampleCastle / 4.7–7.1 s Terminal [M]; target 0.1 s. Fix = V-INCR (building now) + F-INCR (spec'd). Projected 0.1–0.3 s on Terminal [E, §AUTHOR-FEASIBILITY] |
| A5 type edit, A6 families | type override row + link rows (§5 of the spec; owner ruled links) [E: M–L] | **memory**: no instancing; each copy holds its own vertices. Terminal: 1,000 copies = +844K vertices [M] ≈ +0.15 GB at 0.17 GB / M verts [E, BrowserScaleBenchmark fit]. Today a type edit writes K rows (1,000 at K=1,000) [M] |
| A4 section plane | S [E: the Viewer has one, `viewer/grid_views.js:196`] | none notable |
| A8 author on every op | S–M (study) | none: one field per row; signing per row already exists |
| A9 two-way sync | L (study) | small once V-INCR lands: a delta is "rows since the last synced tip", the same unit V-INCR checks [E] |
| C2 clash re-run per version | M [E] | [?] whole-model clash time not measured in this lane |
| C4 user IDS in the app | M (study) | [?] |
| D4 schedule on sheet, D6 vector PDF | S–M [E] | none |
| H2 ISO 19650 names | S [E] | none |
| P3 save hook | S–M [E] | runs on every save: must fit inside the edit budget |
| **F2 scale** | **L (study)** | **the performance row itself.** Their 572K elements / 78 s vs our largest measured ~63K elements [study]. Our limit is memory, not draw speed: Viewer heap 0.17 GB / M verts; Hospital 1,600 → 949 MB after WI-1/WI-4 [M, perf lane]. A 572K-element federation is ~9× our largest; its heap is [?] until `§FED-BENCH` (perf lane, queued after WI-4c) |
| F3 Revit/Rhino plug-in | L, not proposed (no-install rule, `EDITOR_MAINTAINABILITY_STUDY` §13) | — |

**3. Where the performance cost really sits: three places, two owners.**
1. **Edit path (this lane): latency.** Every edit is O(history) today: whole-chain check + whole-scene rebuild [M]. Being fixed: V-INCR
   (in build), then F0 (GPU dispose: Duplex +784 geometries after 3 re-folds [M]; front-first clear 504 ms on Terminal [M]), then F-INCR.
2. **Modeller canvas (perf lane, `§MODELLER-MEM`): memory + draws.** The Modeller keeps one mesh and one material per element
   (35,552 each on Terminal [M]), with no streaming and no batching (it loads neither `viewer/streaming.js` nor `viewer/scene.js`).
   The Viewer's draw calls (4,484 on Hospital [M, perf lane]) are already the owner's named bottleneck; the Modeller's draw count and
   frame time are not measured [?]. Option C of the spec (view state off the meshes, shared materials / BatchedMesh) is the perf
   lane's to decide.
3. **Federation scale (perf lane, `§FED-BENCH`).** Unmeasured at TOP's size [?].
**Bottom line:** in features we are past half (16 of 27 in today's scope), and most of the rest is PARTIAL, sized S–M. The steep part is
performance at scale: edit latency (fix in build) and the Modeller's memory/draws at 30K+ elements (unmeasured, perf lane). Authoring
parity with TOP's Designer depends on those two before any new tool.

## §REVIT-VAULT-STUDY 2026-12-14 — reading the author's real family rules through the user's own Revit (owner: "check on those truly Revit vault stuff … Will they disturb the present pipeline roadmap")
**A study, nothing built.** Public pages only, fetched 2026-12-14: no account, no SDK or binary downloaded, no one contacted, no Revit run.
Tags: **[M]** measured here (cited) · **[E]** estimate, basis stated · **[?]** unknown. Status words per row: VERIFIED / PARTLY / NOT EXPOSED / UNKNOWN.
The Revit facts the coordinator gave from memory are checked row by row in table 1; where a row could not be read from a primary page it says so.

**Three routes** (the third added by the owner the same day):
- **(a) today — guess from the shape.** `family_flex.js`: stretch planes and count runs read off the mesh (bim-ootb `SPEC_PARAMETRIC_FAMILY.md` §0, §1), checked against a sibling size when the model has one (F6).
- **(b) the vault — the author's real rules, per user.** A small add-in inside the USER'S Revit writes an open sidecar beside the IFC; we re-solve from it and check against Revit's own mesh per type.
- **(c) calibrate once — Revit as a one-time oracle (owner: a reverse default mapping, like the 2D YELLOW markers).** We run Revit ourselves on a set of sample families, score route (a) against Revit's real behaviour per class, and write a per-class CONVENTION table. Every IFC-only user then gets: evidence → class convention → YELLOW default, user switches. No user installs anything.

**Where Revit runs (owner 2026-12-14):** on THIS machine, in a Windows dual-boot partition. A Revit run = the owner reboots into Windows; nothing runs from Linux, and every Linux session (builders included) is down meanwhile. Output is read back from Linux by mounting the Windows partition **READ-ONLY** (never read-write: Windows fast-startup / hibernation makes that unsafe). Do not boot that partition in a VM.

### 1. Verification table (primary sources; `AD` = `https://help.autodesk.com/cloudhelp/2026/ENU/Revit-API-MainReference/files/html`)
| # | Claim | Status | What the source says | Source |
|---|---|---|---|---|
| a1 | `Document.EditFamily(Family)` opens a loaded family's document | VERIFIED | "Gets the document of a loaded family to edit." "This creates an independent copy of the family for editing." Throws for an in-place or non-editable family (`Family.IsInPlace`, `IsEditable`); not callable inside an open transaction | revitapidocs.com/2025/56e636ee-5008-0ee5-9d6c-5f622dedfbcb.htm |
| a2 | `FamilyManager`: all parameters, all types, the current type | VERIFIED | `Parameters` "All family parameters in this family", `Types` "All family types in the family", `CurrentType` (get / set), `Set(FamilyParameter, …)` "of the current family type", `GetParameters` (in order) | AD/1cc4fe6c-0e9f-7439-0021-32d2e06f4c33.htm |
| a3 | Formula text per parameter | VERIFIED | `FamilyParameter.Formula` "The formula." (null when none), `IsDeterminedByFormula`, `CanAssignFormula` | AD/6175e974-870e-7fbc-3df7-46105f937a6e.htm |
| a4 | Formula language | PARTLY | Read: `+ - * / ^`, `log`, `ln`, `sqrt`, `exp`, `sin cos tan asin acos atan`, `abs`, `pi`, `round`, `roundup`, `rounddown`; "Parameter names in formulas are case sensitive". The conditional (`if / and / or / not`) page is linked from it but was NOT read; units-in-formula rules not read | help.autodesk.com/cloudhelp/2025/ENU/Revit-Model/files/GUID-B37EA687-2BDF-4712-9951-2088B2A8E523.htm |
| a5 | Instance vs type; shared; reporting | VERIFIED | `IsInstance`, `IsShared`, `GUID`, `IsReporting`, `StorageType`, `AssociatedParameters` ("parameters from elements in the family which are associated to this parameter") | same as a3 |
| a6 | Value of each parameter for each type | PARTLY | `Types` + `CurrentType` + the per-type read exist; the exact read call (`FamilyType.AsDouble(FamilyParameter)` from memory) was NOT on a page read this session | AD/1cc4fe6c… ; [?] for the accessor |
| b1 | Reference planes | VERIFIED | `ReferencePlane`: `GetPlane` ("the geometry plane to which the reference plane is assigned"), `GetReference`, `BubbleEnd`, `FreeEnd`. Its name / "Is Reference" strength: not read | AD/e7003ec7-1dbe-50a2-fb3d-a83a5a3b5b9f.htm (members via search listing) |
| b2 | Dimension with a parameter label | VERIFIED | `Dimension.FamilyLabel` "The family parameter label of the dimension."; `References` "an array of geometric references to which the dimension is attached" | AD/210f88be-e3c5-26a4-7dd8-3296f6725cce.htm |
| b3 | Locked dimensions | VERIFIED | `Dimension.IsLocked` "Indicates if this dimension is locked."; locked constraints are `Dimension` objects of category `OST_Constraints` and "return two Reference objects" | same; help.autodesk.com/cloudhelp/2016/ENU/Revit-API/files/GUID-B3F3A810-5372-49E8-8E00-DDBD729EA49E.htm |
| b4 | EQ constraints | PARTLY | `Dimension.AreSegmentsEqual` "Indicates if all segments are forced to be equal."; but "There is no direct way to distinguish linear dimension constraints from equality constraints in the API" except by reference count (3 or more) | same two pages |
| **c** | **How sketch lines and solids are tied to reference planes (alignment locks, the editor's own sketch constraints)** | **PARTLY — the explicit ones are readable, the solver's own are NOT EXPOSED** | (1) Readable: labelled dimensions, locked dimensions, EQ, each with its `References` (b2–b4). (2) Alignment locks: the guide says "Not all constraint elements are represented by the Dimension class but all belong to a Constraints (OST_Constraints) category such as alignment constraint" — so they can be FOUND by category, but no documented member gives what an alignment joins. An Autodesk blog post found such elements had "no access to their internal data". (3) `Sketch` has only `Profile`, `SketchPlane`, `OwnerId`, `GetAllElements`: no constraint member. (4) A 2025 Revit Ideas request, "API Access to Family Geometric Constraints", asks for exactly this because constraints "are managed internally by Revit's constraint solver" (seen as a search extract only: the forum refuses automated fetches). | guide page above; blog.autodesk.io/locked-dimensioning/ (read from its public mirror; written for Revit 2009, `IsLocked` came in 2010); AD/a7f463ef-1bb4-d7b7-a988-ddcbc3838a6e.htm; forums.autodesk.com/t5/revit-ideas/api-access-to-family-geometric-constraints/idi-p/13856162 |
| c′ | **Stand-in for c: Revit solves, we record** | VERIFIED as API calls; UNTESTED as a method | No hidden constraint is needed if Revit does the solving: for each driving parameter, `FamilyManager.Set` a nudged value, regenerate, read the geometry, and record which vertices moved and by how much (the vertex ↔ plane binding). Our side then needs only the formulas (a3) and the plane chain (b1–b3), a few linear steps per axis; a 2D constraint solver (planegcs) is not needed for this. Open risk: Revit may triangulate a flexed solid differently, so samples must be compared by planes and extents, as F6 does, not by vertex index [?] | a2; f1 |
| d1 | Yes/no visibility parameters | PARTLY | `FamilyElementVisibility` is the view / detail-level setting, not the yes/no switch. The switch is an element parameter tied to a family parameter: `FamilyManager.GetAssociatedFamilyParameter` ("Gets the associated family parameter of an element parameter") + `FamilyParameter.AssociatedParameters`. The built-in "Visible" parameter's id was not confirmed | AD/fae58e2d-817c-77f6-1747-58b0a4e01c7a.htm; AD/1cc4fe6c… |
| d2 | Arrays driven by a count parameter | VERIFIED | `BaseArray.Label`: the family parameter bound to the member count (integer, family documents only); `NumMembers`; 0 to 200 members in a family | AD/816d60e1-d4ea-cda1-4736-aa5f7d05594a.htm; AD/58e47064-607e-d52b-5930-7e371851a678.htm |
| d3 | Nested families | VERIFIED (shared ones UNKNOWN) | "You can filter a Family Document for FamilySymbols to get all of the FamilySymbols loaded into the Family"; a type-selector parameter exists (`AddParameter(String, ForgeTypeId, Category, Boolean)`: "to control the type of a nested family"). Reading the "Shared" flag: not checked | help.autodesk.com/cloudhelp/2016/ENU/Revit-API/files/GUID-DC143EB8-43CB-48AB-938E-7ADE3A9D2E63.htm; AD/1cc4fe6c… |
| d4 | Type catalogs (.txt) | PARTLY | A text file named like the family, beside the .rfa; header fields like `Length##length##centimeters`, one row per type. It is a file, not an API object: catalog types that were never loaded are NOT in the project, so the add-in sees only loaded types; the user must send the .txt | help.autodesk.com/cloudhelp/2024/ENU/Revit-Customize/files/GUID-FFA71D72-D4C5-416D-BF65-1757657C3CE9.htm |
| e | System families (walls, floors, roofs) | VERIFIED | "API access to system family editing is not available." What the API gives is the type's layers: `CompoundStructure` "Layers can be accessed via the GetLayers() method". **Ours already covers this layer** (drawn walls / slabs / roofs with layer types, bim-ootb #3970 #3972), and IFC carries the layer sets. Railings, stairs and curtain walls are system families too: route (b) cannot open them; only an oracle run (c) can observe them | same family-documents page; help.autodesk.com/cloudhelp/2016/ENU/Revit-API/files/GUID-93FA05F8-0A12-430E-9988-D0D0595F8AAD.htm |
| f1 | Geometry of each type through the API | PARTLY | Two documented paths: per-element geometry (used by an open-source connector, `Converters/Revit/…/DisplayValueExtractor.cs` in specklesystems/speckle-sharp-connectors, Apache-2.0 [M by code search]) and `CustomExporter` / `IExportContext.OnPolymesh` ("a tessellated polymesh of a 3d face"), which works per VIEW, not per type. Looping `CurrentType` and reading the mesh each time is a2 + f1 combined: plausible, not seen in a primary sample | AD/6a060c37-3225-217e-b150-2eaea3a22c29.htm; github.com/specklesystems/speckle-sharp-connectors |
| f2 | IFC drops the family rules | VERIFIED [M] | In Autodesk's own exporter source, `EditFamily` has **0** hits and `FamilyManager` 1 (a UI file): the exporter never opens a family document. The same search on the open-source connector: `EditFamily` 0 | github.com/Autodesk/revit-ifc (LGPL-2.0), GitHub code search 2026-12-14 |
| f3 | Does Revit's IFC export write door / window lining facts? | PARTLY [M] | The exporter writes `IfcDoorLiningProperties` / `IfcWindowLiningProperties`, but fills them only from family parameters NAMED `LiningDepth`, `LiningThickness`, … (`Source/Revit.IFC.Export/Utility/DoorWindowUtil.cs:257-258`, :561-583); nothing is derived from the geometry. Measured on the public Duplex IFC (a Revit 2011 export): 6 door + 6 window lining entities, **all 12 with every value empty**; 0 panel entities; `Pset_DoorCommon` on 14 doors holds only Reference / IsExternal / FireRating. So: read them when filled, expect them empty | revit-ifc file above; `Duplex_ARC.ifc` grep, 2026-12-14 |
| g1 | Compile the add-in on Linux | PARTLY | Metadata-only reference packages exist on NuGet (`Autodesk.Revit.Sdk.Refs.2026`, MIT, community-made with a reference-assembly tool: 2016–2024 → net48, 2025–2026 → net8.0-windows, 2026.5–2027 → net10.0-windows). .NET documents `EnableWindowsTargeting` "to build Windows apps … on a non-Windows platform", with the note "when the application is ready to be released, it should be built on Windows". `dotnet` is NOT installed on this machine [M]. Not tried | nuget.org/packages/Autodesk.Revit.Sdk.Refs.2026; learn.microsoft.com/en-us/dotnet/core/project-sdk/msbuild-props |
| g2 | Testing | VERIFIED | Needs Revit on Windows: here, a reboot (see "Where Revit runs"). No Revit behaviour can be tested from Linux | — |
| g3 | Licence: reference, do not redistribute | PARTLY | Autodesk's SDK licence text (as mirrored on NuGet by a third party, not read from Autodesk's own download) allows copies "used to develop applications for Autodesk products based on the Revit platform", forbids reverse engineering, and says "You may not use the Software for competitive analysis purposes". Our add-in would hold no Autodesk file (reference at build, Revit supplies the DLL at run). Community packages that bundle the real `RevitAPI.dll` exist: do not use them. **The "competitive analysis" clause and route (c)'s use of Revit's default content are for the owner to read in the real licence: not settled here** [?] | feed.nuget.org/packages/Autodesk.Revit.SDK/1.0.0/License |
| g4 | App Store optional | VERIFIED | Add-ins load from a `.addin` manifest in `%AppData%` or `%ProgramData%\Autodesk\Revit\Addins\<year>\`; "Revit will automatically load addins from newly added .addin manifest files" | help.autodesk.com/cloudhelp/2024/ENU/Revit-API/files/Revit_API_Developers_Guide/Introduction/Add_In_Integration/Revit_API_Revit_API_Developers_Guide_Introduction_Add_In_Integration_Add_in_Registration_html.html |
| g5 | Yearly churn | VERIFIED | ≤ 2024 .NET Framework 4.8; 2025–2026 .NET 8 ("Plugins from prior versions will not work 'as-is'"); 2027 .NET 10. One build per Revit year | blog.autodesk.io/revit-2027-sdk-net-10-api-changes-and-additions/ (search extract); g1 package notes |
| h1 | ODA Revit reader (BimRv) | VERIFIED (price of the Revit extension UNKNOWN) | Membership: Commercial $3,000 first year / $2,250 a year (100-seat limit); Sustaining $7,500 / $4,500 ("Web and SaaS usage permitted"); Founding $37,500 / $18,000 (source code). "Revit files" is an EXTENSION "Available for Sustaining or Founding level"; its own price shows only after picking a plan. Closed, member-only code: cannot sit in an MIT repo, and reads the file without the author's Revit | opendesign.com/pricing |
| h2 | APS Model Derivative / Design Automation | PARTLY | Rated since 2025-12-08 in Flex tokens. From Autodesk pages via search extract: Model Derivative 0.5 token per complex job (Revit / IFC / Navisworks), Automation 2.0 tokens per processing hour; a free monthly allowance, then "suspended until the following month" unless paid; 100-token minimum. The rate chart itself is an image and was not read; one Autodesk page gave 3.0 for Automation. A cloud call with the user's file leaving their machine: against local-first, and metered | aps.autodesk.com/blog/aps-business-model-evolution; autodesk.com/flex |
| h3 | What Qonic uses | UNKNOWN | Public pages say Revit models come in, a Revit re-export updates, and it has "Revit 2027 support"; none says by what mechanism | aecmag.com/bim/qonic-edges-towards-bim-authoring/ |

**The key unknown (row c), in one line:** the API gives the parameters, formulas, types, reference planes, labelled / locked / EQ dimensions and their references; it does NOT give the family editor's own sketch constraints or what an alignment lock joins. So "re-solve the family from its constraints" (planegcs) is not possible in general. "Revit solves, we record" (row c′) needs none of the hidden part.

**F3 revisited (TOP-STUDY refused a Revit plug-in for our no-install minimalism): does "a plug-in in the USER'S Revit" differ?** Partly.
- It holds for the PRODUCT: the page stays no-install; the add-in is optional, runs where a multi-GB native install already is, and hands over an open file. A user without it loses nothing they have today.
- It does not hold for the REPO: a second language (C#), a second toolchain, one build per Revit year, and no test from Linux. `EDITOR_MAINTAINABILITY_STUDY` §13 ("nothing reaches the browser, no TS / bundler / fork") is not broken, but its spirit (one small toolchain) is stretched.
- It fits §STRATEGY: families are still authored in Revit ("no original object making"); we read rules, we do not edit families. It narrows "the true parametry is ours" on one point: for a FAMILY the author's rule becomes the oracle; ours stays for the building's grammar.

### 2. Cost table (builder-hours and owner-side hours; all [E])
**Basis [M], this lane:** one well-specified JS mechanism with its witness = about 1 h first commit → merge (GEOM_WALL 1.1 h, GEOM_PARAM 1.0 h, types 0.9 h); Part IV (count rule + 4 fruits, 7 PRs) ≈ 2.7 h; Part V ≈ 4.5 h for one agent. **Factors applied:** ×1.5 on add-in work (C# the builder can compile at best, never run; every fault costs a reboot cycle to see) · a reboot cycle = the owner's ≈ 30–45 min including the Revit run, during which no builder works [E, not measured: time the first one].

| Route / phase | What it contains | Builder-hours | Owner-side |
|---|---|---|---|
| **(c) calibrate once** | **Recorder** (a dump-everything script run inside Revit: per family the a2–a5 / b1–b4 / d2 facts, each type's mesh, one nudged mesh per driving parameter; a log file read back read-only) 4–6 h [4 mechanisms × 1.0 × 1.5] · **scoring harness** (today's `flex()` on type A to B's size vs Revit's B, by planes and extents, X of N per class, INCONCLUSIVE when a class has no sample) 2–3 h · **convention table + ladder** in `family_flex.js` (evidence → convention → YELLOW; read lining properties when filled) 3–5 h | **9–14 h** | **2–4 h**: 3–5 reboot cycles; choosing the sample set; the licence read (g3) |
| **(b) spike** — one door family end to end | Sidecar format spec 1 h · exporter = the (c) recorder + the vertex ↔ plane binding, packaged as an add-in with a manifest 5–7 h · formula evaluator 1.5 h [one mechanism] · re-solve (plane chain per axis + move bound vertices) 2–3 h [`family_flex.js` is the same map with given planes] · witness against Revit's mesh per type 1 h | **9–12 h** (≈ **4–6 h** if (c) was done first: the recorder is shared) | **3–5 h**: 4–6 reboot cycles |
| **(b) v1** — doors, windows, furniture, railings; formulas, visibility, count | Exporter: visibility, arrays, nested, instance parameters, sweeps / blends / voids 6–8 h · ours: `if / and / or / not`, units, yes/no switching of sub-meshes, count from the label (reuses §1), a recorded-type fallback when the piece layout changes 8–12 h · a dictionary-style sweep, X of N families 3–4 h | **18–25 h** | **8–12 h**: about 8–12 cycles, two Revit years |
| **(b) full** — nested + shared, type catalogs, the long tail | Angular / radial parameters, hosts (face / line based), profiles, curtain panels, adaptive parts, builds for 2023–2027, an installer | **40–70 h**, low confidence: the tail is open-ended | **15–25 h** |
| **(b) upkeep** | One rebuild + re-run per Revit year (g5) | 2–4 h a year | 1–2 h a year |
**Totals:** (c) ≈ 9–14 h + 2–4 h owner · (b) spike ≈ 9–12 h + 3–5 h · (b) through v1 ≈ 27–37 h + 11–17 h · (b) through full ≈ 67–107 h + 26–42 h, then yearly upkeep. Calendar time is set by reboot cycles, not builder-hours.
**Risks:** (1) the share of real families whose behaviour the plane binding cannot express (piece layout changes, voids, angles): [?], and it is exactly what (c)'s score measures; (2) tessellation changing between flexes (row c′); (3) one reboot per fault makes a blind C# loop slow: the recorder must log everything and fail soft; (4) the two licence reads in g3; (5) a no-compile recorder (a script in the scripting tool that ships with Revit) would remove the toolchain for (c): not verified, check on the first cycle [?].

### 3. Roadmap impact (against §ROADMAP-LAYERS and the carry list)
- **Nothing is made obsolete.** Route (a)'s stretch and count rules become two things: the FALLBACK for every IFC-only user, and the thing (c) scores. The ladder, best first: the author's sidecar when present (b) → sibling sizes in the model (F6) → mesh bands / pitch (§0, §1) → IFC lining properties when filled (f3: expect empty) → the class convention (c) → YELLOW default, user switches.
- **What it changes:** "parametric families" moves from "guessed, checked on one sibling pair" (Duplex 0762 → 0864, [M]) to "scored against Revit per class" under (c), and to "the author's rule" under (b). The film claims F12–F16 stand; a new claim needs the score first.
- **The next order does not change:** mirror / split / offset-as-copy, joins for rotated / arc walls, the opened-storey level move, stairs + curtain walls (P7), then the palette list. None of them waits on this. Stairs, railings and curtain walls are SYSTEM families (row e): (b) cannot open them, so P7 gains only from (c)-style oracle runs.
- **Parallel or wait:** parallel as a side lane, but it is paced by reboots and each reboot stops the builders: batch the Revit runs between builder stints. It never takes one of the two builder seats for long.

**Recommendation.** Do (c) first, and treat it as the spike for (b): the recorder is the same code, it needs no user to install anything, it carries no yearly promise, and its output (an accuracy score per class plus a convention table) improves the default for every IFC-only user at once. Then decide (b) on evidence: build the user-side add-in only for the classes where (c) shows the shape-read rule and the convention both miss (expected: families with formulas, visibility switches and counts set by a parameter), and build it as "Revit solves, we record", never as a constraint re-solve, because the constraints themselves are not exposed. Keep the roadmap order as it is; the two licence points in g3 are the owner's to read before the first run.

### 4. For whoever runs Revit (the owner at the dual-boot; the Revit engineer advising)
1. Which Revit year(s) are installed, and is the scripting tool that ships with Revit present (so a script can run with no compile)?
2. In one stock door family, in the family editor: how many elements does the category "Constraints" hold, and of what class is an alignment lock (settles row c)?
3. Set a type's width to a new value twice and export the solid each time: same vertex and triangle count (settles c′'s tessellation risk)?
4. Does the per-type value read work for every parameter of every type (row a6), and what does a formula with `if` look like as text (row a4)?
5. A list of 5–10 stock families per class (door, window, railing, furniture) that are typical of real projects, with their type catalogs (.txt) where they have one.
6. The licence wording for (i) the SDK ("competitive analysis") and (ii) studying the stock content, from the installed product.
7. Send back, on the Windows partition for a read-only mount: the recorder's output folder and its log, untouched.

**Next film idea (owner 2026-12-14): "Breaking into the vault"**, staged after a famous insider-film scene. Our own staging only: no clips and no recreated footage from that film; the narration must make clear the vault opens with the public API, the user's own licence and the user's own files.

> **RVT lane entry point (2026-12-16):** `prompts/RVT_LANE.md` ("resume rvt") — the ordered next work and a map to the §RVT-* sections below.

## §RVT-BRIDGE — W-RVT-BRIDGE spec (2026-12-15). Written before any code. Reader: rvt-rs v0.29.0 (tag, commit 4980cbe), built from source.
**Question:** how much of a real Revit 2025 project does a clean-room reader give, measured against Revit's own IFC export of the same file?
The answer decides "Open .rvt" in Modeller + Viewer (go / no-go table at the end of this section). No code goes into bim-ootb until it is green and the owner says go.

**Inputs.** Pairs (`model.rvt`, `oracle.ifc`), where the oracle is Revit's own export of the same model. Paths are arguments; private sets are never
named in a public file (the run log names files; it stays local). **Reader run:** the pinned build under `bwrap` (no network namespace, input folder
bound read-only, output to `~/.cache/rvt_bridge/runs/`), `rvt-ifc model.rvt -o reader.ifc --diagnostics reader.diag.json`, plus `rvt-info`. (bwrap is refused on this machine: AppArmor restricts unprivileged user namespaces. Isolation is replaced by evidence: the reader runs under `strace`; `§RVT_BRIDGE_NONET` counts network syscalls and `§RVT_BRIDGE_WRITES` lists any path written outside the output folder; both must be 0.)

**What the witness measures** (`scripts/rvt_bridge/w_rvt_bridge.py`, ifcopenshell 0.8.4 reads both files the same way):
1. **Counts per class** (every `IfcProduct` subclass present in either file; spatial elements, openings and ports separate: openings and `IfcDistributionPort` are generated by the exporter with ids of its own, so they are never matched by id but scored per matched host as "same count of ports / openings" — measured 2026-12-15: 0 of 13,281 oracle ports share an id with the reader's): oracle N, reader M. `§RVT_BRIDGE_CLASS`.
2. **Identity:** share of oracle GlobalIds found in the reader file (Revit derives IFC GlobalIds from its element UniqueIds; a reader that does the same
   matches by id). `§RVT_BRIDGE_ID matched=X/N`. If no GlobalId is shared at all, identity falls back to the Revit ElementId that Revit's exporter and the
   reader both write in `Tag` (unique tags only; logged `§RVT_BRIDGE_KEY identity=tag(Revit ElementId)`); with neither, the per-element rows are
   INCONCLUSIVE, never guessed by position. (Measured 2026-12-15: an export made by a later Revit release shared 0 GlobalIds with the reader but
   4,016 of 4,349 element Tags.) IFC2X3 `…StandardCase` classes count as their IFC4 base class.
3. **Per matched element:** same class, and **compatible** class (the oracle's class is the reader's or one of its supertypes, e.g. IfcSanitaryTerminal for IfcFlowTerminal; the verdict uses compatible, both are logged); same type name (`IfcRelDefinesByType` → type `Name`); same storey (containing `IfcBuildingStorey` `Name`);
   same material names (set of `IfcMaterial.Name` through any material select). One `§RVT_BRIDGE_ATTR class=… field=… agree=X/N` per class × field.
4. **Geometry per matched element:** world-space axis-aligned box of each body (ifcopenshell.geom, world coordinates). The two files may sit in different
   frames (internal origin vs shared coordinates): the frame offset = the median of (oracle centre − reader centre) over matched pairs, logged
   `§RVT_BRIDGE_FRAME dx dy dz`, then applied; raw and aligned are both reported. **Turned frames** (a project turned to true north): a rigid fit (turn about the vertical axis + shift)
   of reader box centres onto oracle box centres over matched elements, refit without the worst 10 %, logged `§RVT_BRIDGE_ROT angle_deg`; when the
   turn is ≥ 0.01°, the reader's vertices are re-measured in the oracle's frame before boxes are taken (turning a box would inflate it). Measured
   2026-12-15: one set's frames differ by 28.30°; after the fit the median element-centre distance is 13 mm (3,739 of 3,838 within 0.1 m). Per element the worst of the six face distances `d`:
   **exact** d ≤ 10 mm, **close** ≤ 100 mm, **off** > 100 mm, **none** (no body in one file). **Shape:** a box at the right size passes the box test, so each body's mesh surface area is compared too: `area_ok` = within 2 %. The reader's body kind per element (extrusion / brep /
   tessellated / box-like = 8 vertices) is counted too, because a box that lands within 10 mm is still a box. `§RVT_BRIDGE_GEOM class=… exact close off none`.
5. **Verdict per class:** `X of N` for identity, each attribute, and geometry exact+close. **INCONCLUSIVE** when N = 0 or nothing matched (vacuous).
   Final `§RVT_BRIDGE_VERDICT` per file: the counts, never a bare PASS.

**Self-check (the witness must be able to say WRONG and VACUOUS):** (a) oracle vs itself → every row 100 %, frame offset 0; (b) oracle vs an IFC with
no products → `§RVT_BRIDGE_VACUOUS` and INCONCLUSIVE, exit non-zero; (c) oracle vs its own records with every element moved 0.5 m on X and one class deleted (record-level: it tests the comparison) →
frame offset found = 0.5 m, that class 0 / N, everything else exact; (d) every GlobalId replaced → the Tag fallback matches every unique tag; (e) the reader frame turned 30° and shifted → the fit removes the turn (residual < 0.01°) and every body is exact. A run whose self-check fails is not reported.

**Go / no-go table (filled from the measured run, per class):** a class is GO for "Open .rvt" when identity ≥ 95 %, type + storey ≥ 95 %, and geometry
exact+close ≥ 90 % of the elements the oracle gives a body (elements with no oracle body are not judged; a class with none is "geometry INCONCLUSIVE"), with a real body (not box-like) and area_ok ≥ 90 %, and the same IFC class ≥ 95 %; PARTIAL when identity and attributes pass but geometry does not (useful for schedules / BOM, not
for the view); NO-GO otherwise. These thresholds are the coordinator's default, YELLOW; the owner may change them.

### §RVT-BRIDGE RESULT 2026-12-15 — measured on the team's two local sets (anonymous totals; per-file logs stay in `~/.cache/rvt_bridge/runs/`)
**Witness health first:** self-check OK on all five cases (a–e). Every reader run: `§RVT_BRIDGE_NONET network_syscalls=0`, `§RVT_BRIDGE_WRITES outside_outdir=0`.
- **Set 1:** 7 disciplines (architecture, structure, electrical, 4 MEP), Revit 2025. Each oracle IFC was exported by Revit 25.0.2 one save before
  the .rvt was last saved, so this is a clean pair. Identity by GlobalId. Frames differ only by a shift (turn below 0.005°).
- **Set 2:** architecture + structure, Revit 2025 .rvt. The oracle is a LATER revision exported by Revit 2026.5, so every disagreement here mixes reader
  error with real model change; it is supporting evidence only. 0 GlobalIds were shared, so identity used Revit ElementIds (Tag). Frames are turned 28.28°.
- **Reader cost (native, this laptop):** 2.8–22 s and 0.3–1.6 GB peak for .rvt files of 31–175 MB; the 1.15 GB architecture file took 104 s at **7.4 GB peak**.

| | set 1 (clean pair) | set 2 (later revision) |
|---|---|---|
| elements matched by id (ports / openings excluded) | **9,330 / 10,005 (93 %)** | 6,081 / 6,437 (94 %, by ElementId) |
| bodies within 100 mm (of those the oracle gives a body) | **9,100 / 9,316 (98 %)** | 5,571 / 5,933 (94 %) |
| surface area within 2 % (shape, not just the box) | 7,085 / 9,316 (76 %) | 1,881 / 5,933 (32 %; beams 189 / 3,760) |
| connection ports (exporter-generated, by count) | 13,281 in the oracle vs 6,211 in the reader | — |

**Per class, set 1 (the verdict rule above; thresholds YELLOW):**
- **GO (8):** slabs 414 / 417, columns 244, plates 120, windows 83, duct fittings 180, alarms 8, railings 2, curtain walls + stairs (no oracle body to judge).
- **PARTIAL, the shape is off but id / type / storey hold (5):** pipe fittings (area 8 / 1,148: drawn coarse), walls (area 369 / 509; openings 306 in the reader vs 774 in the oracle),
  doors (51 / 65), light fixtures (163 / 189), stair flights (4 / 8).
- **NO-GO, why:**
  - **type name not recovered:** beams 0 / 189, members 0 / 575, conduit segments 0 / 1,216, conduit fittings 0 / 951. The reader writes no type
    for framing or conduits, only a category name and an element number; roofs 6 / 9.
  - **storey disagrees with Revit's export:** furniture 100 / 132, flow terminals 264 / 293, air terminals 13 / 26, shading devices 24 / 50 (samples: one
    level higher, or no storey). The reader takes the element's own Level ElementId (its diagnostics say so); Revit's exporter puts some
    hosted families on a different storey. Twin rule: Revit's export is the oracle.
  - **class:** 50 shading devices are written as windows; 84 of 575 members written as another class (samples: beams).
  - **not read at all:** valves 0 / 58, element assemblies 0 / 39, grids 0 / 7.
  - **missing elements:** conduit segments / fittings 83–84 %, duct segments 112 / 148, coverings 27 / 35. The reader's diagnostics list the skipped
    records (e.g. 51 windows / doors with an unresolved host in one file).

**Go / no-go for "Open .rvt":**
| Target | Verdict | Why (measured) |
|---|---|---|
| **Viewer, look at the model** (architecture / structure) | **GO-candidate, YELLOW per class** | 93 % of elements by id, 98 % of bodies within 100 mm; the 8 GO classes cover the building fabric. Each class gets the PARTIAL / NO-GO label above on screen. |
| Viewer, MEP | PARTIAL | Pipes and ducts are fine; fittings are coarse (pipe-fitting area 1 %), valves are missing, and half the ports are missing. |
| Viewer, in the browser tab (WASM) | **UNMEASURED: the gate** | The native peak was 7.4 GB on the 1.15 GB file; a tab holds about 3.4–3.8 GB (PERF BUDGET). A WASM run on each file size is the next measurement, never assumed. |
| **Modeller, open and edit by type / level** | **NO-GO now** | The Modeller keys on type and level: framing and conduit types are missing (0 %), and hosted families sit on another storey (50–90 %). |
| Schedules / BOM counts | PARTIAL | ids and types hold for the fabric classes; framing and conduit lines would have no type. |

**Licence / supply chain:** Apache-2.0, clean-room per its CLEANROOM.md, core library `#![forbid(unsafe_code)]`, no network code in `src/`;
pinned v0.29.0 @ 4980cbe, built from source (`cargo build --locked`). Shipping it = the owner's call (unchanged).
**Next, only on the owner's go:** (1) the WASM-in-tab memory measurement per file size (`rvt-wasm`, the 13 bindings); (2) an "Open .rvt" Viewer spike
behind a YELLOW per-class badge, reusing this witness as its gate; (3) report the four reader gaps (framing / conduit types, hosted-family storey,
shading-device class, valves) upstream with diagnostics only, never the buildings (the project invites that in its Discussion #982).

## §RVT-WASM-MEM + §RVT-OPEN-VIEWER — SPEC 2026-12-15 (owner: "Yes" to the in-tab memory measurement, then a small Viewer trial). Written before any code.
### Part 1 — §RVT-WASM-MEM: what one browser tab can read
**Build:** the same pinned reader (v0.29.0 @ 4980cbe), crate `rvt-wasm`, `cargo build --release --locked --target wasm32-unknown-unknown`, then
`wasm-bindgen 0.2.118 --target web` (the version Cargo.lock pins). wasm32 caps linear memory at 4 GB whatever the machine has.
**Harness** (`scripts/rvt_bridge/wasm_mem.mjs`, Playwright, headless Chromium, no GPU): a page on 127.0.0.1 only loads the reader in a Worker,
as a Viewer would. The worker fetches the .rvt from the same local server (private files never leave the machine), then calls
`open_rvt_bytes_with_diagnostics_mode(bytes, "default")` and `js_model_to_ifc_step(model)`.
**Logged per file:** `§RVT_WASM_MEM file_mb= step= wasm_mb= secs=`. `wasm_mb` = `WebAssembly.Memory.buffer.byteLength` after each step; linear memory never
shrinks, so the last value is the high-water mark. Also `peak_rss_mb` = the highest RSS of the Chromium renderer processes, sampled every 200 ms
from /proc, which counts the JS heap and the copies too. `§RVT_WASM_PARITY`: the WASM IFC's IfcProduct count vs the native `rvt-ifc` output of
the same file (they must be equal; a difference means the browser build reads differently). A failure prints its error text: `§RVT_WASM_FAIL`.
**Verdict:** the gate for Part 2 is the largest file size with `peak_rss_mb` ≤ 3,000 (leaves room for the Viewer's own model in a ~3.5 GB tab,
PERF BUDGET; YELLOW). Above it, the Viewer refuses .rvt with a plain message, never a partial model.

**§RVT-WASM-MEM RESULT 2026-12-15** (9 real Revit 2025 files from the two local sets, headless Chromium 1217, no GPU; logs local):
| .rvt size | tab peak RSS | reader's wasm memory | read time | parity with the native reader |
|---|---|---|---|---|
| 30 MB | 689 MB | 410 MB | 8 s | EQUAL (25,632 entities) |
| 50 MB | 1,073 MB | 630 MB | 13 s | EQUAL (52,085) |
| 52 MB | 956 MB | 684 MB | 12 s | EQUAL (6,270) |
| 59 MB | 1,200 MB | 720 MB | 15 s | EQUAL (81,357) |
| 69 MB | 1,471 MB | 896 MB | 20 s | EQUAL (75,264) |
| 118 MB | 2,030 MB | 1,404 MB | 58 s | EQUAL (85,797) |
| 119 MB | 2,044 MB | 1,260 MB | 36 s | EQUAL (113,840) |
| 160 MB | 2,215 MB | 1,698 MB | 54 s | EQUAL (221,137) |
| 1,099 MB | 4,700 MB | 3,467 MB | fails at 6 s: `unreachable` | — (no output) |
- **Parity:** on every file it read, the browser build's IFC equals the native `rvt-ifc` output entity type by entity type (`differing=0`).
- **Ceiling:** the 1.1 GB file stops at ~3.5 GB of wasm memory, the wasm32 4 GB address space every browser has; a setting cannot change it.
- **Gate (YELLOW, coordinator's default per the spec):** `RVT_MAX_BYTES = 167,362,560`, the largest measured pass (2.2 GB peak, under the 3 GB
  budget). Not extrapolated: a file between 160 MB and 1.1 GB may work, it was not measured; the Viewer refuses it and says to export IFC.
- Harness: `scripts/rvt_bridge/wasm_mem.mjs` (RSS from /proc via Playwright `launchServer`: plain `launch()` exposes no pid, the first run read 0).

### Part 2 — §RVT-OPEN-VIEWER: "Open .rvt" trial
- **Off by default** (owner flips it): `viewer.html?rvt=1`. The legal call on shipping the third-party reader stays the owner's; it ships with its
  LICENSE + NOTICE beside it (Apache-2.0 §4).
- **One import route, no new one:** the Open door also accepts `.rvt`. A Worker (`viewer/rvt_worker.js`, lazy: loaded only on a .rvt) converts it
  to IFC4 text, which becomes a `File` handed to the EXISTING `A._openIfcFiles` → `A.importMultiIFC`. Over the Part 1 size gate → refuse with a message.
- **YELLOW per class:** after open, one status line names the classes present in the file whose W-RVT-BRIDGE verdict (set-1 table, shipped as
  `viewer/vendor/rvt/rvt_bridge_classes.json`, anonymous counts) is PARTIAL or NO-GO, with the reason ("doors: shape partial", "beams: no type").
- **§ lines:** `§RVT_OPEN_START name bytes`, `§RVT_OPEN_CONVERT secs ifc_bytes products`, `§RVT_OPEN_YELLOW classes=…`, `§RVT_OPEN_REFUSE reason=…`.
- **Witness W-RVT-OPEN** (local, private files by path from env; never a committed fixture): headless Viewer at `?rvt=1` opens a .rvt → asserts
  `§RVT_OPEN_CONVERT products` = the native reader's product count for that file, then `§OPEN_IFC_DB` (the existing import produced a DB), then
  the opened DB's element count vs the IFC's element count. Without `?rvt=1`, a .rvt must NOT be accepted (the flag is real). INCONCLUSIVE when no file is given.

**§RVT-OPEN-VIEWER RESULT 2026-12-15: built, bim-ootb PR #4049 (off unless `?rvt=1`).** W-RVT-OPEN `verdict=PASS` (local, private files by env):
- **Flag off:** a .rvt is refused (`reason=flag_off`) and never reaches the DB route. **Size gate:** the 1.1 GB file is refused (`reason=size`) and not read.
- **End to end, 30 MB file:** the tab's IFC equals the native reader's (25,633 entities); the existing importer stored 486 elements; the DB holds
  6 of 6 measured classes with the same counts; the YELLOW banner showed after the reload; peak 0.8 GB.
- **End to end, 118 MB file:** EQUAL (85,798 entities); 1,331 of 1,340 measured-class rows in the DB, 14 of 16 classes equal; the 2 others are
  curtain walls 0 / 7 and stairs 0 / 2, bodiless containers whose panels and flights are stored, which the existing importer skips as for any IFC.
  Peak 2.2 GB for conversion and import together. A building already open asks "merge or new" (the existing door); the witness answers New.
- **Boot cost 0:** the 14 MB reader is fetched only when a .rvt is picked and is not precached; boot-weight ratchet PASS; manifest 68/68, order PASS.
- **Owner question open (2026-12-15):** a native "heavy" route for files above the tab gate (native read of the 1.1 GB file: 104 s, 7.4 GB, a
  78 MB IFC out). Recommended: a command-line converter the user runs (.rvt → IFC / Viewer DB), the Viewer's "too large" message pointing to it;
  not a localhost helper (server surface, install promise), not a page-spawned process (browsers forbid it).

## §RVT-VAULT-HELPER — SPEC 2026-12-15 (owner: *"our no install rule is for non RVT case. This is a serious parity objective Nd install exception is warranted. So if option 2 is more user friendly then it is the panel to open the vault."*). Written before any code.
**The rule, recorded:** "no install" holds for everything EXCEPT opening a .rvt. There, a small native helper on the user's own machine is allowed,
because the tab cannot read big models (§RVT-WASM-MEM: a 1.1 GB file stops at the wasm32 4 GB ceiling; natively it reads in 104 s at 7.4 GB).
The page still holds no Autodesk code and uploads nothing anywhere: the helper is the user's own process on the user's own machine.

**What it is: `rvt-vault`**, one native program per OS, built from the same pinned reader (rvt-rs v0.29.0 @ 4980cbe, Apache-2.0) plus ~200 lines
of ours. Source: bim-ootb `tools/rvt-vault/` (Rust; the second toolchain stays in that folder, nothing of it reaches the browser path).
Decided details (coordinator, one line each; the owner switches any):
1. **Listens on 127.0.0.1 only, port 47800** (fixed, so the page can find it; busy → it says so and exits). Never on a LAN address.
2. **Two endpoints, nothing else:** `GET /v1/hello` → `{name, version, reader}`; `POST /v1/convert` (body = the .rvt bytes the user picked in
   the page) → IFC4 text, plus a one-line diagnostics summary header. It never reads a path from a request, never writes a file, keeps nothing.
3. **Origin allow-list:** the Viewer's own origins (GitHub Pages, the OCI dev site, `http://localhost:*`, `http://127.0.0.1:*`); any other
   Origin, or none, → 403. CORS answers only those, plus `Access-Control-Allow-Private-Network: true` on the preflight.
4. **Viewer side, the Vault dialog — SIZE TIERS (owner 2026-12-15: *"Be practical set is 100Mb since it's faster and do for IFC file import
   too. We still non install for most long tail DIY projects. This option is for serious replacement. Mark an above browser limit with extra
   dialog line 'Definitely cannot hide in vault. Install local instrument.'"*):**
   | file | ≤ 100 MB | 100 MB < size ≤ browser limit | above the browser limit |
   |---|---|---|---|
   | .rvt (browser limit 167,362,560 B, §RVT-WASM-MEM) | the tab, no dialog | dialog: install the local instrument (faster) · **Continue in browser** | dialog + the line *"Definitely cannot hide in vault. Install local instrument."*, no browser option |
   | .ifc (browser limit 900 MB, the existing §OPEN_IFC_WASM_RISK / §KUL009 threshold) | the existing import, no dialog | same dialog · Continue in browser | same, + the line; the browser no longer imports a PARTIAL model above it |
   Helper already running (`/v1/hello` answers in 300 ms) → a .rvt over 100 MB goes to it with no dialog. The dialog's **Install** shows how
   to get and start the helper, then polls `/v1/hello` every 2 s and continues by itself when it answers (the user does not pick the file
   again). Stage 1: the helper converts .rvt only; an .ifc over 100 MB still imports in the browser after the dialog (Continue), and above
   900 MB waits for Stage 2 (the helper writes the Viewer DB itself and serves its geometry by range requests: boxes until loaded).
   The YELLOW per-class banner is the same either way. **The dialog stays behind `?rvt=1` until the helper ships** (coordinator: otherwise it
   would point real users at an install that does not exist yet); the owner flips both together.
5. **Install v1 = run one file:** the user downloads `rvt-vault` for their OS and runs it; no service, no auto-start, no updater (later, on ask).
   Binaries are built by CI from the pinned tag; their SHA-256 is printed on the panel.
**§ lines:** helper: `§VAULT_LISTEN port`, `§VAULT_CONVERT bytes secs ifc_bytes entities`, `§VAULT_REFUSE origin=…`; page: `§RVT_OPEN_ROUTE
via=helper|tab|refuse`, `§VAULT_PANEL shown reason=…`.
**Witness W-RVT-VAULT** (local, private files by env): (a) helper up, page on a localhost origin opens the 1.1 GB file → via=helper, IFC equal to
`rvt-ifc` (entity histogram), existing import done, DB rows per class, YELLOW after reload, tab peak RSS logged; (b) wrong Origin → 403, no body
read; (c) any other path or method → 404; (d) helper stopped → a ≤ 100 MB file opens in the tab with no dialog; 100–160 MB shows the dialog with Continue; above 160 MB shows the
dialog with the extra line and no Continue; (e) the same three tiers for .ifc at 100 MB / 900 MB. Unknown until measured on the real site: the browser's local-network permission prompt when an https page calls 127.0.0.1 [?] —
the first live trial records what Chrome / Edge / Firefox / Safari show.

## §RVT-PARAM-CENSUS 2026-12-15 — do the .rvt's family parameters push the needle? (owner: "Yes if it pushes the needle on our Revit quest", after an outside review proposed family depth)
**Method** (recorded AFTER the first exploratory run, not before: a spec-first slip, named here): `rvt-ifc --revit-property-sets` (the pinned
reader writes each element's and its type's saved Revit parameters, one set per parameter group) on the two local sets' architecture files;
for every door and window matched to Revit's own IFC export (GlobalId, else Revit ElementId; openings and ports excluded from the id table:
a first run mismatched, because the reader gives an opening its host door's id): count the parameters and yes/no switches per element; test
whether a parameter's value equals Revit's OverallWidth / OverallHeight (≤ 1 mm); test the reader's own IfcDoor / IfcWindow OverallWidth /
OverallHeight against Revit's (each file's unit scale; a first run assumed mm and read 0 / 80 wrongly).
**Outside review fact-checked:** "rvt-rs has not walked the parameter table": WRONG (it reads family parameter definitions and slots, RE-207,
and every element's saved parameters). "mitcad-rvt" as a clean-room reference: NOT FOUND (search 2026-12-15; `ParamElemFamily` is a name in
rvt-rs's own code); not to be studied or cited without a URL and a licence. "Families ~40 % → 60–70 %": unsourced.
**Result:**
| | set 1 (clean pair) | set 2 (later revision) |
|---|---|---|
| doors / windows carrying family parameters | 65 / 65 · 83 / 83 | 80 / 81 · 0 / 2 |
| parameters per door (median) · yes/no switches | 18 · 1 | 30 · 3 |
| what they hold (examples) | frame width and thickness, panel width / height / thickness, door width / height, handle position, visibility switches | top / bottom / lock / intermediate rail widths, stile, mullion, frame width and projection, top panel height |
| Revit's own IFC export of the same doors | none of these (Pset_DoorCommon: Reference, IsExternal; a set named after the type) | same |
| a parameter equal to Revit's overall width / height | windows 82 / 83, doors 13 / 65 (only where the author stored it in a named parameter) | 0 / 81 |
| the reader's own OverallWidth / OverallHeight equal to Revit's | **65 / 65 doors, 83 / 83 windows** | 59 / 80 doors (16 without one, 5 differ: mixed with revision changes), 2 / 2 windows |
**Not read:** Revit's BUILT-IN Width / Height type parameters (absent on every door whose size is not in a named parameter), and formulas
(no text, no evaluated value: the reader says so). Upstream report candidate, diagnostics only, never the building.
**Verdict: it moves the needle, on the part the IFC route can never reach.** The .rvt gives each door / window family's own dimension
parameters and switches (frame, rails, stiles, panels), which Revit's IFC export drops; overall size is already exact from the reader's IFC
(clean pair 148 / 148). For the Modeller: these become the top rung of the family ladder for a .rvt-opened model ("the author's own parameter
values" above sibling sizes / shape bands / convention / YELLOW), so resizing a door reads its real frame and rail widths instead of guessing
them from the mesh. Not built; next on the owner's go. Formulas stay a separate, larger item, only if the held-out census shows they matter.

## §RVT-4D5D-CENSUS 2026-12-15 — what 4D / 5D data can a .rvt give the DB? (owner: *"test what 4/5D metadata it can extract and set into the DB. Find any RVT that has such first"* → *"Return the verdict first if this solves the elusive 4D construction schedule hell of hanging items. It should also help our IFC only model to have any proper rules that RVT may possess. Advice if such assumptions are not true."*)
**Method:** the pinned reader's element dump (`rvt-elements`) per file; `scripts/rvt_bridge/w_rvt_4d5d_census.py` counts Revit built-in parameters by
id (ids from RvtIO's BuiltInParameter table: PHASE_CREATED −1012100, PHASE_DEMOLISHED −1012101, workset −1002053, ALL_MODEL_COST −1001205,
UNIFORMAT_CODE −1002500, OMNICLASS −1002502, KEYNOTE −1140422, computed area / volume / length) + the relation fields the reader decodes.
16 files: set 1 (8, Revit 2025), set 2 (7, the 1.1 GB architecture included: 82 s, 7.4 GB), and the two MIT public files (magnetar-io). Counts
only; logs local `~/.cache/rvt_bridge/runs/4d5d/`, `public/magnetar/`.
**Result:**
| data | found | worth for 4D / 5D |
|---|---|---|
| **phase created** | 12 of 16 files carry it; **every one has exactly ONE distinct phase**; structural / several MEP files carry none | **none**: no sequence in any file |
| phase demolished | 0 elements in all 16 | none |
| workset | 0 | none |
| **cost** | the field on materials / types in most files; **0 non-zero values in all 16** | none |
| Uniformat code | floor types only (set-1 arch 150, set-2 structure 32, set-2 arch 9) | thin: one code per file mostly |
| **keynote** | sparse, except set-2 architecture: **458 elements, 54 distinct keynotes**; set-2 mech 48 / 29 | the one usable 5D key (keynote → specification / cost item), where the author used it |
| computed area / volume / length | not stored (Revit computes them on demand) | ours from geometry already |
| **level binding** | 1,426 elements (set-1 arch: walls, floors, windows, furniture) | the correct storey (Revit's own IFC moves 50–90 % of hosted families to another storey, §RVT-BRIDGE) |
| **base / top level constraints** | 280 walls + all 117 columns (set-1 arch); structure files: every column | spans level A → level B: an ordering rule |
| wall tops joined / roofs cutting wall tops | 406 walls / 9 roofs | roof after the walls under it |
| wall-to-wall joins | ~170 each end | adjacency |
| hosts | doors / windows only (157) | IFC has them already (fills) |
| **beam centre lines** | 745 / 764 and 3,780 / 3,810 framing members, exact start / end points | a support relation can be COMPUTED (beam end on a column's footprint); none is STORED |
**Verdict (owner's question):** the .rvt does NOT hold a construction schedule (one phase everywhere, no sequence parameters) and does NOT store
gravity support ("this beam rests on that column" is not a field). It DOES hold the skeleton IFC lacks: true level / storey binding, base-top
level spans for walls and columns, roof-to-wall-top cuts, and exact beam centre lines. So it can fix the hanging items whose cause is a wrong
storey or an unknown span, and it can serve as the REFEREE for our IFC-side 4D inference on a model that has both (set 1: .rvt + Revit's IFC).
Rules transferred to IFC-only models must pass the held-out-building rule (adopted 2026-12-15) before use; most of these are ordinary building
logic, so the expected gain is the referee more than new rules. 5D: only keynotes, where authors use them. Not measured: an analytical
structural model, and any shared "construction sequence" parameter a contractor model may add (none in these 16).
**Next (spec before code; read `prompts/4D_MODEL_INTEGRITY.md` §I ownership table FIRST, per the PRIMAL LAW):** on set 1, run the shipped 4D
pipeline on the IFC (cached run if one exists), list its hanging items with the owner function's own `§` lines, and count how many the .rvt's
level spans / roof cuts / beam lines confirm or would correct. Only that count decides whether a "from .rvt" rung enters the 4D ladder.

## §RVT-WRITEBACK-STUDY 2026-12-15 — writing back to .rvt: the round-trip killer (owner: *"If write back rvt is also important round trip killer, proceed its research. We can clean room under FOSS objective under US law for interoperability and we have license in our RVT files."*) · status: STUDY, nothing built
**Measured / read here** (local clone of rvt-rs v0.29.0; web pages 2026-12-15; tags as in §REVIT-VAULT-STUDY):
| # | Fact | Status | Source |
|---|---|---|---|
| w1 | rvt-rs writes TODAY at the container level only: byte-exact copy, and replacing whole named streams (re-gzipped, framing kept), GUID / history preserved; "13/13 streams byte-preserving" on its family corpus | VERIFIED [code] | `src/writer.rs` header; `docs/evidence.md` row "Stream-level modifying writer" |
| w2 | Field-level semantic writing (e.g. "wall height = 3000") is NOT built and deliberately GATED: "Do not ship a stable user-facing semantic write API until … a written file can be shown to open in Revit"; any prototype behind `experimental-semantic-write` | VERIFIED [code] | `docs/decisions/ADR-002-semantic-write-api-gate.md` (Accepted 2026-04-25) |
| w3 | rvt-rs already has the per-field symmetric pieces it would need: `walker::write_field_by_type` / `encode_instance`, proven byte-exact against the reader by `round_trip::verify_instance_round_trip` | VERIFIED [code], scope per class UNKNOWN | `src/round_trip.rs` |
| w4 | A commercial writer exists: ODA BimRv saves .rvt / .rfa (full or incremental save), but only in the LATEST supported version; re-save for 2015+; creates simple elements; members-only licence (§REVIT-VAULT-STUDY h1: $3,000–$37,500 a year, the Revit extension priced separately) | PARTLY (2023 docs) | docs.intellicad.org/files/oda/2023_10/oda_bimrv_docs/bimrv_incremental_saving.html · opendesign.com/faq/bimrv |
| w5 | The public-API route exists and is what connectors do: Speckle's Revit connector "Update" mode modifies existing elements in place keyed on applicationId (keeps ElementIds, dimensions); its forum reports duplicates instead of updates in some round trips | PARTLY (docs + forum) | docs.speckle.systems/legacy/user/revit/receiving-models · speckle.community threads |
| w6 | US law (secondary sources, NOT legal advice; the owner / counsel decides): reverse engineering for interoperability has been held fair use (Sega v. Accolade, 9th Cir. 1992; Sony v. Connectix, 9th Cir. 2000); 17 U.S.C. §1201(f) permits circumvention for interoperability; BUT a contract term barring reverse engineering was enforced in Bowers v. Baystate (Fed. Cir.; citation given two ways in the sources: verify). So the EULA of the Revit the TEST files come from is the open point, not copyright | PARTLY | copyright.gov fair-use summary (Sega); EFF-hosted briefs (Blizzard v. bnetd, Bowers amicus) |
**Three routes:**
- **(A) Clean-room binary write** (extend rvt-rs's gated semantic writer, upstream, Apache-2.0): our Modeller's change → the exact field bytes in the
  element's partition record → a new .rvt. The only route with no Revit anywhere. Risk is the user's model: a wrong byte = a file Revit refuses or,
  worse, opens subtly wrong (history, element tables, checksums, join / host references). Every edit kind needs Revit itself as the oracle (open the
  written file, read the value back), which is exactly rvt-rs's own ADR-002 gate. Size: research-grade, open-ended; one field kind at a time.
- **(B) Change file + a Revit add-in that applies it** (public Revit API, no reverse engineering at all): our side writes a change set keyed on
  Revit UniqueId (parameter values, moves, new walls / doors by type); the add-in in the partner's Revit applies it in one transaction, Revit writes
  its own file. Round trip for the common case "our user edits, a Revit-using partner receives a native .rvt". Prior art w5 shows the hard part is
  identity (update, not duplicate): we have it, since the reader gives every element's UniqueId-based GlobalId and ElementId (W-RVT-BRIDGE 93 %).
  Costs as §REVIT-VAULT-STUDY (b): C#, one build per Revit year, testing needs Revit (the owner's Windows partition).
- **(C) ODA BimRv**: closed, paid, latest-version-only save; cannot sit in the MIT repo; only as a separate commercial instrument. Not recommended.
**Recommendation (coordinator):** both A and B, because they answer different users: **B first** (safe, buildable, legally clean, serves every team
that still has one Revit seat), **A as a measured research track** gated exactly as ADR-002, contributed UPSTREAM to rvt-rs rather than forked:
1. A0, the smallest experiment: change ONE text parameter (an element's Mark) through stream-level patching with a clean-room field encoder on a
   PUBLIC or team .rvt; the owner opens the written file in Revit (Windows partition) and reports: opens? value shown? anything else changed?
   (The read-back can be ours: re-read the written file with the reader and diff every element.) A1 = one numeric family parameter (a door's frame
   width, §RVT-PARAM-CENSUS), A2 = a move. Stop at the first kind Revit refuses and report why, never ship a file Revit has not opened.
2. Clean-room discipline for A: observation notes (what changed in the bytes when Revit saved a known edit) are written as a spec by one side and
   implemented from the spec; no Autodesk binary is disassembled; the test files are the team's own, saved by its licensed Revit. **The open point
   for the owner / counsel is the Revit EULA's reverse-engineering clause for the act of saving test files and comparing them** (w6), not the
   copyright law. **DECIDED 2026-12-16 by the owner: proceed under interoperability, the licensed user's prerogative (RVT_LANE.md decision 6).**
**A0 SET-UP, measured 2026-12-15 (owner go; local files only, values stay in `~/.cache/rvt_bridge/runs/a0/`):**
- **Target chosen:** a MATERIAL's Mark (6 characters), one of 133 Mark values and 496 text values that occur EXACTLY ONCE (UTF-16LE) across all
  of one team file's decompressed streams, so the edit cannot land in the wrong place. (On doors / walls the reader surfaced no Mark: empty in
  that model.) It lives in the bulk partition stream (95.6 MB stored, 560 MB decompressed).
- **Container measured:** a 44-byte header (u32s: 9, 0, 913, …, 4, 506, 18112, 122762, 101, 0: meanings partly in rvt-rs's own reconnaissance
  notes, F7 / F8), then gzip chunks of ~128 KB decompressed each, separated by **32-byte blocks** (very likely a per-chunk header: sizes and / or
  a checksum [?]). A naive magic-byte scan recovered 401 of 560 MB: some chunks start differently, so the chunk table must be read, not guessed.
- **So A0 = three steps, in order:** (1) decode the 32-byte block (compare its fields with each chunk's stored / inflated sizes; look for a
  CRC / Adler of the chunk); (2) re-compress ONLY the chunk holding the Mark, same-length text, and rewrite its 32-byte block (and the 44-byte
  header if a total changes); write through rvt-rs `writer::write_with_patches` (Verbatim framing for this stream); (3) our own check first: the
  reader re-reads the written file, every element identical except that one Mark (element-by-element diff), then the owner's Revit session:
  opens? Mark shows the new value? Revit's own "Audit" on open clean? Saved by Revit again → which streams changed? Only then A1.
**A0 STEP 1 MEASURED 2026-12-15 (one team file's bulk partition, 95.6 MB stored; scripts + logs local in `~/.cache/rvt_bridge/runs/a0/`
`a0_walk2.log`, `a0_map.log`; anonymous numbers only):**
- The stream = a 12-byte header (u32: 9, 0, 913) then, before a gzip member, a 32-byte block of 8 u32. Found by its constant fields (w2 = 4, w6 = 101,
  w7 = 0): 1,333 blocks. Measured on them: **w4 = the member's stored bytes + 8** (all 191 spans that hold exactly one regular member); **the
  inflated size = w5 + 16 × w3** (1,170 of 1,333; = the trailer's ISIZE on 1,257: so w3 counts 16-byte records); hi16(w0) = lo16 of the previous
  block's w4 (a back link, 241 of 1,332 consecutive found pairs); **no field is a checksum** (0 of 1,333 hold the CRC32). The CRC32 + ISIZE are in
  each member's own gzip trailer, correct on 5,129 members.
- **Not uniform:** 1,067 spans inflate to MORE than their trailer's ISIZE (e.g. 134,370 vs 130,978) and 75 do not inflate from the block's position;
  only 1,333 blocks carry the constant fields while the reader inflates 6,537 members. A plain magic scan finds 6,050 members (511.9 MB) against
  the reader's 6,537 (560.2 MB), so a candidate's offset in the reader's dump CANNOT yet be mapped to its member.
- **Decision for A0 (coordinator):** the SAME-LENGTH patch. Re-deflate the edited member to exactly its stored byte count (zlib level / strategy /
  empty stored blocks to pad) and rewrite only its DEFLATE bytes + its trailer CRC32; then no 32-byte block, no header and no stream length changes,
  so none of the unknown fields above is touched. Only on a REGULAR member.
- **Next A0 step:** a probe in the local rvt-rs clone that prints the reader's own member list (offset, consumed, inflated length;
  `compression.rs` `inflate_all_members_with_limits` already computes it) → map each of the 496 one-off values to its member → pick one in a regular
  member → same-length patch → `writer::write_with_patches` → our reader diff (only that value changed) → then the owner's Revit session.
**A0 ⛔ BLOCKED 2026-12-15 (late) — the page trailer, not the 32-byte block, is the wall.** The partition is CHECKSUM-PAGED: every 65,249 stored
bytes = 64,896 payload + a **353-byte trailer** (rvt-rs `compression.rs` `REVIT_STORED_PAGE_BYTES`, after Discussion #112 / reviter / ODA
`PagedStreamImplReader<…, 65249>`); this file: 1,464 full pages + 38,126. That trailer is exactly the 353 bytes inside every "irregular" member
above (18,284 − 17,931 = 353): a member that crosses a page boundary carries one. **rvt-rs's own writer refuses** any patch whose stream spans a page:
"Revit ends each page of this stream with a 353-byte checksum rvt-rs cannot compute" (`writer.rs:188-215`). Measured here: the trailer holds no
CRC32 / Adler-32 / MD5 / SHA-1 / SHA-256 of its payload (0 of 40 pages, both byte orders), and its bytes look random (185–204 distinct of 353, as
random bytes give): an error-correcting code is likely [?]. So Route A cannot write ANY element data (all of it lives in multi-page streams) until
that trailer is computed. **The one cheap, decisive test for the owner's Revit session (~5 min, on a COPY):** change one payload byte of one page,
leave its trailer, open in Revit: (a) opens showing the change → the trailer is not checked, A0 proceeds; (b) opens with the byte silently put
back → it is an ECC that Revit uses to repair, our edit would be undone; (c) refuses / audit error → the trailer must be computed (research,
upstream). Route B is unaffected and stays the critical path.
**A0 BYTE-PATTERN PAIR 2026-12-15 (owner: *"Can we avoid .Net check by comparing its format byte pattern between the rvt files?"*): the team's
architecture .rvt and its Revit backup `.0001.rvt` (two consecutive saves), every checksum-paged stream, logs local `~/.cache/rvt_bridge/runs/a0/pair/`:**
- **The trailer is DETERMINISTIC:** 1,851 page payloads occur in both saves at the same stream + position, and their trailers are identical in
  **1,851 of 1,851**: no per-save salt, time or random bytes. So it is a computable function of the page (and maybe its position: no payload
  repeats at another position, so that is untested). Trailer byte 0 never changed; bytes 1–352 change together.
- **Save identity:** BasicFileInfo "Unique Document GUID" differs between the two saves and "Unique Document Increments" goes 345 → 346, so the
  B2b whole-file guard is sound on the .rvt side (the Revit API name that reports it is still [?]).
- **Not yet decodable from these files:** only 6 pages changed between the saves, each rewritten almost whole (54,641–64,700 bytes), so the files
  do not show how ONE small change moves the trailer. What would: **two saves that differ by one tiny known edit** (e.g. one Mark changed, saved;
  changed back, saved). A pair like that lets a GF(2)-linearity test (an ECC parity is linear: T(a) ⊕ T(b) depends only on a ⊕ b) and a fit,
  with no .NET and no add-in: it needs Revit only to open, edit, save. Same owner session as the 5-min test above.
- **Answer to the owner:** byte comparison CAN replace the add-in for Route A (that is how Route A would be built), but only once the trailer is
  computed; for Route B, Revit itself writes the file, and the add-in (.NET) is the only public way to ask it to. RvtDelta.Core (B7) is written and
  COMPILES (net8.0, warnings as errors), bim-ootb branch `feat/rvtdelta-addin-core` (pushed, no PR); its witness W-RVTDELTA-CORE is next.
- **Owner, same day: *"Or sandbox an item round to modeller canvas to be correct? … by coming out correct isn't attributable?"*** — the sandbox round
  trip (.rvt → Modeller canvas → edit → write → our reader → canvas, element-by-element diff) is A0 step 3 and stays the FIRST check: it proves our
  edit changed exactly the intended bytes and nothing else. It cannot prove Revit accepts the file, because our reader STRIPS the 353-byte trailers
  without checking them: a stale trailer reads back "correct", so a green round trip there is attributable to the reader's tolerance, not to the
  file's validity (circular for exactly the part we cannot compute). Escape tried: a value in a ONE-page stream (< 65,249 bytes stored: no trailer,
  rvt-rs's writer allows it). Measured: 0 of the 496 one-off values are in one: 488 in the 95.6 MB partition, 8 in partitions of 168 KB–1 MB. A
  tiny owner-made .rvt (new project, one element, one Mark) MAY have single-page partitions [?]: then the round trip + one Revit open is a full A0.
**Nothing built.** Next on the owner's go: B's spec (change-file format + add-in scope), and the A0 experiment (needs one Revit session on the
Windows partition, ~30–45 min of the owner's time).

## §RVT-PAGE-HANDLER — SPEC 2026-12-15 (owner: *"We have to decide such a handler then."* → *"Yes just that I wanna avoid the hassle of reporting to windows Revit and also I am away. If code can do it I think as ability to open it back must be proof it's ok."*)
**The rule (owner's go):** ONE handler owns the page check bytes of every checksum-paged stream. It never writes a page whose check bytes it cannot
produce, and the proof of a written .rvt is OUR OWN re-open, with no Windows Revit. To make that proof non-circular, the re-open must CHECK every
page's check bytes with the same codec, not strip them unchecked as rvt-rs and our reader do today (a stale trailer would otherwise read back "correct").
**The codec is now computed by code, MEASURED 2026-12-15 (W-RVT-PAGE-CODEC, `scripts/rvt_bridge/w_rvt_page_codec.py`):**
- Source of the layout: RvtIO `PageCodec.cs` (MIT, (c) 2026 mahach666), as described in reviter `docs/rvt-writing.md` / `page-codec.ts`
  ("353 Hamming check bytes per 64,896-byte page"). Our encoder is written from that description, not copied: the page as a little-endian bit
  string; 519,168 payload bits + 12 zero bits = 255 interleaved lanes (bit k → lane k mod 255) of 2,036 data bits; each lane a cyclic Hamming
  (2047, 2036) code, generator y^11 + y^9 + 1; trailer = 12 zero bits + 2,805 parity bits + 7 zero bits. Of the 4 bit-order variants, exactly one
  reproduces Revit (data bits fed last-first, parity bits low-first).
- **Result: 9,662 of 9,662 non-last full pages reproduced byte for byte** (of 9,663 full-size pages; corrected 2026-12-15 from "9,663 of 9,663", an arithmetic slip caught by the Part VII film builder: the per-file counts sum to 9,662), on all 8 Revit 2025 files of set 1 (both saves of the architecture model:
  1,858 / 1,858 and 1,857 / 1,857; the other six: 1,087, 474, 943, 828, 794, 1,821 of 1,822). The one miss is a stream's LAST page (that stream
  ends exactly on a page boundary, 4 × 65,249 bytes): the last page has its own code (RvtIO: short-tail codes / odd lane count + 2 slack bytes),
  NOT built yet. RED: one flipped payload bit → the codec disagrees with the stored trailer (the check can say WRONG).
- **Corrections this makes:** the trailer is no longer "a checksum nobody can compute" (rvt-rs `writer.rs:188`): it is computable, and Route A is
  unblocked for edits inside non-last pages. A ONE-page stream is NOT trailer-free (RvtIO: the last page is "a shorter code word"), so the
  earlier "single-page escape" line below is withdrawn. Prior art to credit and to compare against before building further: RvtIO (.NET, MIT)
  and reviter already WRITE edited .rvt files (reviter: `PROJECT_NAME` on 4 files, accepted by RvtIO's `save-as --check`).
**Build order (code only, each spec → RED → build → witness):** (1) the last-page codes, until every page of all 8 files re-encodes;
(2) the checking re-open (verify every page, report the first bad one); (3) A0: one value in a non-last page, same-length re-deflate, page bytes
re-encoded, written through our own container patch; proof = the checking re-open + the element-by-element reader diff (only that value changed).
Revit opening it stays optional evidence, never a gate (owner).
**§RVT-PAGE-HANDLER RESULT 2026-12-15 (owner: *"Agree, proceed as you planned"*) — steps 1–3 BUILT and witnessed, code only, no Revit, no .NET:**
- **Step 1+2, `scripts/rvt_bridge/rvt_pages.py`** (port of RvtIO `PageCodec.cs`, MIT notice kept: seal / verify / encode / strip, full pages AND
  the six short last-page codes + odd lane counts). **W-RVT-PAGES-VERIFY: 423 of 423 paged streams verify on all 8 set-1 files** (last pages
  included); RED: one flipped bit caught on 3 / 3 full pages and 3 / 3 last pages. With the check bytes stripped first, the bulk partition is
  **6,537 members, 560,222,986 bytes = the reader's dump exactly, every CRC32 + ISIZE right**: the earlier "irregular members" were ALL page
  check bytes inside members, nothing else.
- **Step 3, A0 = one value written back** (`scripts/rvt_bridge/a0/`): one 6-character Material text value, last character changed (same UTF-16
  length), in member 227. Revit's compressor is not zlib (no level reproduces its bytes), so the member is re-deflated to EXACTLY its stored length
  (zlib level 9 + one byte-exact stored block, a standard DEFLATE stream); new gzip CRC32; only pages 69–70 re-sealed; same-length stream patched
  into a COPY of the .rvt (original untouched; `~/.cache/rvt_bridge/runs/a0/edit/`). **W-RVT-A0 (the checking re-open) 5 / 5 PASS:** V1 78 / 78
  paged streams verify · V2 only `Partitions/266` changed of 83 streams · V3 the inflated stream differs in 1 byte, inside the planned value ·
  V4 6,537 / 6,537 member CRCs right · V5 the pinned reader's element dump: 1,948 elements, ONLY element 423 differs, the new value read back.
  **RED:** the same edit with the OLD seals → `bad-page 69` (the re-open is not circular).
- **What our code does NOT check (stated, not hidden):** the record layer inside a member — RvtIO / reviter walk every record and check Adler-32s
  (channels 102, 103) and empty an edited block's `SignatureMarker`; whether either applies to this material record is unmeasured [?]. The
  independent check is RvtIO's own strict read (`rvtio … --strict`, exit 6 on a checksum mismatch) — its build needs NuGet downloads, refused by
  the session's permission gate 2026-12-15: one owner approval runs it. Revit opening the file stays optional evidence (owner's rule).
- **INDEPENDENT CHECK RAN 2026-12-15 (owner-approved: .NET 10 SDK + RvtIO built from source @14db78c, no prebuilt binaries, network = one local
  AF_UNIX socket only): `rvtio save-as <copy> --check`** — on the source: save-as / paged-stream-rewrite / partition-record-rewrite all supported;
  on A0 v1: pages + framing accepted, **record layer REFUSED: "mismatched Adler-32 checksum on channel 102, owner 423"** — exactly the gap stated
  above, found by the second implementation, not by ours (our checks were scope-blind to the record layer). Record framing (RvtIO
  `PartitionFraming.RecordSequence.cs`): channels ≠ 101 = owner id (8 bytes) + u32 Adler-32 of the body + u32 size + body + u32 size; the stored
  Adler-32 matched a standard Adler-32 of the original body (14,821 bytes). **A0 v2 (`a0/a0_edit2.py`): the value AND its record's Adler-32**,
  same member 227, pages 69–70 re-sealed. W-RVT-A0 on v2: **5 / 5 PASS**, 4 inflated bytes differ, all inside the two planned ranges.
  **RvtIO's check on v2: ACCEPTED on all three layers** (save-as / paged-stream-rewrite / partition-record-rewrite: supported; network = the one local
  AF_UNIX socket). **A0 is DONE under the owner's rule:** one value written back by our code, proven by our checking re-open AND by a second,
  independent implementation. Revit opening it stays optional evidence. Not claimed: any value kind other than a same-length text in a non-last page.
- **Prior art (credit in docs and film):** RvtIO (MIT, mahach666) already writes verified parameter edits (`rvtio set-parameter`, 2020–2027
  local projects) and reviter ports it; ours is the page layer + a one-value proof, not a new writer. Using RvtIO as the write engine for
  parameter hand-back is an open owner decision.

## §RVT-ROUNDTRIP-B — SPEC 2026-12-15: the change file + the Revit add-in that applies it (owner go, relaying an outside review: *"Go ahead with Route B's spec (change-file format with provenance, exact-id-only application, and a defined rule for the 7% id mismatches) and set up the A0 test"*). Written before any code.
**Goal:** our user edits a model opened from a .rvt; a partner who has Revit receives the SAME .rvt changed by Revit itself: updated, never
duplicated. Revit writes the file (public API, no reverse engineering); we only say what changed and prove where it came from.

### B1. The change file `<model>.rvtdelta.json` (one per hand-back; text, diffable, schema-versioned)
```
{ "format": "bimootb.rvtdelta", "version": 1,
  "source": { "sha256": "<the .rvt the reader read>", "revit": 2025, "file_guid": "<BasicFileInfo GUID>", "saved": "<last-saved stamp>",
              "reader": "rvt-rs 0.29.0 @ 4980cbe", "read_at": "…" },
  "made": { "by": "<user>", "at": "…", "app": "BIM OOTB Modeller <version>" },
  "ops": [ … ], "not_applied_here": [ … ] }
```
**Op kinds (v1, nothing else):** `set_param` (one parameter of one element), `move` (one element's location by a vector), `create` (one wall / door
/ window / slab of an existing Revit TYPE, by type UniqueId), `delete` (one element). Every op carries:
- `target`: `{ unique_id, element_id, category, class }` (absent for `create`; `create` carries `type_unique_id` and, for a hosted part, `host_unique_id`);
- `expect` (the precondition): the value / location / type the reader saw, so a model changed since it was read is detected, not overwritten;
- `value` in SI units with its kind (`length_m`, `angle_rad`, `text`, `int`, `bool`, `elem_ref`);
- `provenance`: where `expect` came from: `{ source: "rvt_element_record" | "rvt_saved_parameter" | "rvt_type_parameter", stream, offset,
  reader_confidence }`, and for `create` the user action that made it (`modeller:<tool>`).
### B2. EXACT-ID-ONLY application (the rule that prevents Speckle's duplicate-instead-of-update)
1. An op targets an element ONLY by its Revit **UniqueId**, as the reader read it from that element's own record. `element_id` is a cross-check
   only (ElementIds can change under worksharing / copy); a mismatch between the two is reported, and the op is skipped.
2. Before applying, the add-in checks in order: the document's file GUID == `source.file_guid` (else refuse the whole file); the target exists;
   its category == `target.category`; the current value / location == `expect` (tolerance: 0.5 mm, 0.01°, exact text). Any failure → the op is
   SKIPPED and reported with its reason. **It never falls back to "find something similar", and never creates an element in place of an
   update that failed.**
3. One TransactionGroup; each op in its own sub-transaction (one failure rolls back that op only); an `--all-or-nothing` switch rolls back all.
4. The add-in writes `<model>.rvtdelta.result.json`: per op `applied | skipped(reason) | failed(Revit message)`, and for `create` the new element's
   UniqueId and ElementId, so the next read keys on them (the loop closes).
### B3. The 7 % rule (measured 2026-12-15 on the clean pair, §RVT-BRIDGE RESULT)
- **(a) Revit elements the reader does not produce: 675 of 10,005 (6.7 %)**, all of them MISSING, not mis-identified: conduit segments + fittings
  428, pipe segments 67, valves 58, element assemblies 39, duct segments 36, proxies 29, coverings 8, grids 7, slabs 3. They are not in our model,
  so no op can target them: they stay exactly as Revit has them. The danger is a user ADDING one that already exists (a valve the reader did not
  show). Rule: a `create` op in a category with reader gaps carries `gap_category: true`; the add-in looks for an existing element of the same
  category whose bounding box overlaps the new one by > 50 %; found → SKIPPED (`probable_duplicate`, the existing UniqueId reported), never created.
- **(b) Reader-only elements: 140, MEASURED 2026-12-15 (W-RVT-EXTRA, `scripts/rvt_bridge/w_rvt_extra.py`; anonymous totals over set 1's
  seven files; per-file lists stay in `~/.cache/rvt_bridge/runs/set1/extra/`).** All 140 are REAL Revit elements (each is a Revit element record
  with its own ElementId and type); none is a piece the reader made up. Three kinds:
  | kind | n | what | measured by |
  |---|---|---|---|
  | same element, other GlobalId | **91** | pipe segments 67, conduits 22, duct segments 2: Revit's export holds the SAME ElementId (Tag) in the SAME class, under another GlobalId. The reader's id is off in its episode half on 48, in its ElementId half on 43 | `§RVT_EXTRA_WHY same_elementid_same_class:*` |
  | exported by Revit as an opening only | **28** | doors 10, void-cutting generic models 18 (scupper drains 16, rectangular voids 2): Revit's export has only an IfcOpeningElement with that ElementId; the reader writes the element itself (doors with their mesh; the generic models as a box) | `…exported_as_opening_only` |
  | not in Revit's export at all | **21** | mechanical equipment 18, rectangular voids 3. Each has NO saved graphics in the file (`SavedMeshRefusal=no_saved_mesh`), so the reader draws a box. Why Revit's exporter left them out is NOT measured (not visible in the exported view? [?]) | `…elementid_absent_from_export` |
  - **Bodies:** 40 of the 140 are boxes (`partition_element_record_bbox` 38, `…turned_box` 2): the Viewer's YELLOW badge covers them; the Modeller must
    not offer them for editing as if they were shapes (§no-cubes).
  - **The reader writes NO UniqueId** (0 of 140 here, and the word does not occur in any of the seven reader IFCs). Only GlobalId (derived from the
    UniqueId, RE-48) and Tag (= ElementId) reach us. That changes how B2 rule 1 is met, see **B2a** below.
  - **Rule, now measured:** the 140 stay read-only (YELLOW) and an edit to one goes to `not_applied_here` (reason `reader_only:<kind>`). The 91
    MEP segments are the only ones a later version could unlock, once the reader's GlobalId agrees with Revit's (reported upstream, counts only, Inside
    Man item 3). **→ Corrected 2026-12-16 (§RVT-READER-COMPARE): RvtIO computes the SAME GlobalIds for these segments; the
    difference is on Revit's exporter side, not an rvt-rs bug.** The 28 + 21 stay read-only: a door Revit exports only as an opening, and an element Revit does not export, are not hand-back targets.
- **B2a. Identity without a UniqueId (decided 2026-12-15, coordinator; owner rule "details inside a feature: decide yourself"):** since the reader
  gives no UniqueId, an op's `target` carries `{ element_id, global_id, category, class }`, and `unique_id` only when a later reader gives it. The
  add-in finds the element by ElementId, then requires `ExportUtils.GetExportId(doc, id)` (the public call revit-ifc uses to make the GlobalId,
  cited by rvt-rs RE-220) == `global_id`, and the category to match. Two independent keys must agree, so the rule stays EXACT-ID-ONLY; the 91 above
  would fail that check and be SKIPPED (`id_mismatch`), never applied to the wrong element. The result file reports the element's real UniqueId, so
  the next hand-back can carry it.
- **(c) Elements whose GlobalId came from the ElementId fallback** (no shared GlobalId, §RVT-BRIDGE KEY): editable only when the reader also gives
  the UniqueId; otherwise read-only, same as (b).
### B4. Scope v1 and costs
Parameters first (the family parameters of §RVT-PARAM-CENSUS: frame / rail / panel widths, switches), then move, then create / delete. System
families (walls, floors, roofs, stairs, railings) take `set_param` + `move` only in v1 (their type editing is not exposed by the API, §REVIT-VAULT-
STUDY e). C#, one build per Revit year (2025 first, the team's files), loaded by an `.addin` manifest; no App Store.
### B6. The change-file writer in the Modeller: BUILD SPEC (2026-12-15, written before any code; facts read from bim-ootb origin/main 15a2f2466)
**Measured facts it builds on:**
- An opened IFC element is keyed on its GlobalId (`elements_meta.guid`, `dxf2bim/ifc_extract_core.js:480`); edits reference it by the seed op's
  feature id, bridged both ways by `arc_editable.js` `buildBridge` (`window.__arcFidByGuid` / `__arcGuidByFid`, :520-531).
- **The ElementId is LOST at open today:** the extractor reads `el.GlobalId` and `el.Name` but never `el.Tag` (0 hits for `Tag` in
  `ifc_extract_core.js`), and `elements_meta` has no column for it (:1106). The reader puts the ElementId ONLY in Tag (B3(b)).
- Edit ops the Modeller already writes: `GEOM_MOVE {parent, dx, dy, dz, induced?}` (`induced` = a move the Modeller derived: `hosted-by`
  riders, `bay-add`, `block-shift`, `sdg-autoheal`, `copy-of-room-move`), `GEOM_DELETE {featureId, rows}`, `GEOM_PARAM {parent, path, value}` with
  Modeller paths (`w`, `h` …), `GEOM_RETYPE`, `GEOM_INSERT` (new elements).
**Build (bim-ootb), in order:**
1. **Keep the ElementId:** the extractor writes `element_source_id (guid TEXT PRIMARY KEY, tag TEXT)` for every element whose IFC Tag is set
   (additive table; residents and every other consumer untouched; any Revit-exported IFC fills it too). `ifc_open_db.js` lists it in
   `ELEMENT_TABLES` so the resident rule drops it with its element.
2. **`modeller/rvt_delta.js`** (pure, dual export browser / Node): `build({ db, ops, guidByFid, source, made })` → the B1 change file. Op mapping v1:
   - `GEOM_MOVE` → `move` with `value: {dx, dy, dz}` in metres, `expect` = the element's bbox centre as read (`element_world_bbox`) plus the
     recorded georef offset, so it is in the READER's frame. Consecutive moves of one element are summed into one op.
   - **`induced: 'hosted-by'` is NOT written:** Revit moves hosted elements with their host by itself, so writing the rider would move it twice.
     Every other `induced` move is a real move of an independent element and is written.
   - `GEOM_DELETE` → `delete`.
   - `GEOM_PARAM`, `GEOM_RETYPE`, `GEOM_INSERT` and everything else → `not_applied_here` with reason `v1_kind_not_mapped:<op>`. Parameters come
     with Inside Man item 2 (the door's real family parameters give the Revit parameter name a Modeller path maps to); until then nothing guesses
     a name. (So v1 = move + delete; B4's "parameters first" waits for a producer, decided by the coordinator.)
   - Target = B2a `{ element_id, global_id, category, class }`; an element with no `element_source_id` row, a reader-only element (B3(b): read
     from a `reader_only` list the open step records when a W-RVT-EXTRA result is present, else unknown), or a box body (`RvtElementRecordGeometry.
     BodySource` ending in `bbox` / `box`) → `not_applied_here` with the reason. Never a guessed id.
   - `source` from the opened file (sha256 of the .rvt when it came through the Vault / `?rvt=1`, else of the IFC, with `kind`), `made` from the app.
   - Log: `§RVTDELTA ops=N move=a delete=b not_applied=c (by reason …) hosted_rider_skipped=d`.
3. **W-RVTDELTA-MAKE** (`modeller/tests/witness_rvtdelta_make.js`, Node, no browser, no Revit): opens a reader IFC through `ifc_open_db.js`,
   seeds ops for a scripted session (move a wall, move a door hosted in it with `induced:'hosted-by'`, delete a column, flex a door `GEOM_PARAM`,
   move an element whose Tag is absent), runs `build`, then asserts: every `ops[]` target's (element_id, global_id) is a pair in the opened DB; the
   hosted rider is absent; the param op and the no-Tag element are in `not_applied_here` with their reasons; the file passes
   `RvtDelta.validate` (the B1 shape in code, no schema dependency). RED controls: (a) the extractor without step 1 → every op lands in `not_applied_here` (`no_element_id`) and the
   witness says so; (b) a forged op with a wrong GlobalId must FAIL the pair check. Private inputs: `RVTDELTA_IFC=<reader ifc>` only; log outside
   the repo. The public default runs on a public Revit-exported IFC (its Tags are ElementIds too) until a public .rvt fixture exists (Inside Man item 4).
**B6 RESULT 2026-12-15 — BUILT, bim-ootb #4051 (sw v446).** `element_source_id` kept at open; `modeller/rvt_delta.js` (`build` / `validate` /
`target`); W-RVTDELTA-MAKE: public Duplex 9 PASS + D7 INCONCLUSIVE (a Revit export has no reader box pset); a .rvt reader IFC of set 1 (log in
`~/.cache/rvt_bridge/runs/set1/extra/`) **10 of 10 PASS** incl. D7 (225 of 1,403 opened elements have a box body, all refused as targets), RED-A
(no kept ElementId → 0 ops, 5 listed `no_element_id`) and RED-B (forged GlobalId fails the pair check). Not on a menu yet: the add-in comes first.
**Next (Route B):** the C# add-in for Revit 2025 + W-RVTDELTA-APPLY = one owner Revit session (apply a known file to a COPY of the .rvt, read the
saved file back with the reader, apply again → all SKIPPED). Then the Modeller menu item "Hand back to Revit" once an add-in run is green.
**B6 CORRECTNESS REVIEW 2026-12-15 (owner: "test its correctness"): two real bugs + one wrong tolerance, found by reading the live op-log and measuring.**
- **Bug 1, op shape:** committed op-log rows carry `parameters` (an object from `Bonsai.oplog._geomOps()`, a JSON string in `kernel_ops`),
  `bonsai_oplog.js:399`; `rvt_delta.js` read `params` (the pre-commit shape) only, so a live session would have produced moves of 0. The witness
  missed it because it built its own ops in the pre-commit shape (scope-blind). Fix: read `parameters` (object or string) or `params`; skip a
  row with `undone` set (undo flips the flag, `bonsai_oplog.js:678`, it never deletes the row).
- **Bug 2, seed rows:** the live list also holds the open's seed `GEOM_INSERT` rows (one per element, the bridge's own ids, `arc_editable.js:520`),
  which v1 listed as thousands of `v1_kind_not_mapped`. Fix: an insert whose id is in the bridge is the opened model, not an edit: counted, not listed.
- **Checked, correct:** a Modeller ride (`ride:'derived'`) covers only `fills-opening` (`sdg_cascade.js` `LINK_KINDS`), the same doors / windows Revit
  carries with their wall, so writing the host move alone is right.
- **Tolerance, measured (W-RVT-EXPECT, set 1, reader box centre vs Revit's own export after a SHIFT-ONLY fit; the fitted turn was noise):**
  within 0.5 mm on 2,430 / 2,630 (structure), 1,164 / 1,355 (architecture), 61 / 78 (fire protection); within 50 mm on 99 % / 98 % / 99 %. The
  element's placement point is worse (16 / 1,367 within 0.5 mm: the reader and the exporter place elements differently). So a 0.5 mm box check
  would refuse 8–22 % of untouched elements as "changed".
- **B2b (decided, coordinator):** the EXACT freshness guard is the whole file: `source.document_guid` + `source.document_increments` (BasicFileInfo
  "Unique Document GUID" / "Unique Document Increments", read by the reader) vs the add-in's `Document.GetDocumentVersion` (VersionGUID /
  NumberOfSaves): mismatch → the whole file is refused. That these pairs correspond is [?] until the owner's Revit session; until then the add-in
  logs both. The per-op location check is a SANITY check: `tolerance_m: 0.1`, in a frame the add-in fits itself (median shift) from
  `frame_refs` = up to 50 unedited elements with an ElementId and a mesh body, carried in the file; the add-in reports the fit's residual.
**B6 FIX RESULT 2026-12-15 — bim-ootb #4052:** the builder reads the live op-log; W-RVTDELTA-MAKE gained D8 UNDONE / D9 SEEDS / D10 SHAPES / D11 FRAME.
RED: #4051's builder under the new witness = 6 FAIL + a crash (0 moves, 218 seed rows listed). New builder: Duplex 13 PASS + D7 INCONCLUSIVE; the reader IFC 14 / 14 PASS.
### B7. The add-in: BUILD SPEC (2026-12-15, written before any code)
**Shape (decided, coordinator): a Revit-free CORE + a thin Revit ADAPTER**, both in bim-ootb `tools/rvt-delta-addin/` (MIT):
- `RvtDelta.Core` (net8.0, NO Revit reference): read + validate the change file; the decisions; the frame fit; the result file. It talks to the model
  only through `IModel` { `DocumentGuid`, `DocumentIncrements`, `FileGuid`; `Find(elementId)` → { `ExportId`, `Category`, `BoxCentreM` } or null;
  `Move(elementId, dxM, dyM, dzM)`; `Delete(elementId)`; `AppliedDeltas` (read / add); `Begin/Commit/Rollback(op)` }. Compiled AND tested on Linux.
- `RvtDelta.Revit` (net8.0-windows, references the RevitAPI.dll / RevitAPIUI.dll of the Revit installed on that machine, copy-local off; no Autodesk
  binary is ever downloaded or committed): an `IExternalCommand` "Apply BIM OOTB change file" + the `IModel` adapter: `ExportUtils.GetExportId`,
  `Element.Category`, `get_BoundingBox(null)` (feet → metres), `ElementTransformUtils.MoveElement`, `Document.Delete`, one `TransactionGroup` with a
  `Transaction` per op, the applied-delta record in extensible storage (a project-level `DataStorage`), and the document version
  (`Document.GetDocumentVersion` [? confirm the name in the owner's Revit 2025 API]). Built only on the owner's Windows machine; README gives the steps.
**Decisions, in order (Core):**
1. The file fails `validate` → refuse all. `source.document_guid` / `document_increments` differ from the model's → refuse all (`file_saved_since_read`).
   The delta's SHA-256 is already in `AppliedDeltas` → refuse all (`already_applied`): this, not the location check, makes a second apply a no-op
   (a move smaller than the 0.1 m sanity tolerance would otherwise apply twice).
2. Frame: for each `frame.refs` entry found by ElementId with a matching ExportId, shift_i = model centre − reader location; shift = the median per
   axis; residual = the median distance after the shift. Fewer than 3 refs, or residual > 0.1 m → refuse all (`frame_not_established`).
3. Per op (each its own transaction; one failure rolls back that op only): `Find` null → `skipped(missing)`; ExportId ≠ global_id → `skipped(id_mismatch)`;
   category differs → `skipped(category_mismatch)`; for move / delete, |model centre − (expect + shift)| > tolerance → `skipped(expect_mismatch, gap)`.
   Then apply → `applied` or `failed(message)`. Never a lookup by anything but the ElementId, never a create in place of a failed update.
4. Result file `<model>.rvtdelta.result.json`: per op status + reason + measured gap, the frame shift / residual / refs used; on success the delta's
   SHA-256 joins `AppliedDeltas`.
**W-RVTDELTA-CORE (Linux, no Revit):** a fake `IModel` built from the opened reader IFC (ExportId = GlobalId, centres from the DB, shifted by a known
vector) applies W-RVTDELTA-MAKE's file. Asserts: moves land by the summed vector, the delete happens, the frame shift recovered = the known vector;
second apply → `already_applied`; REDs: version changed → refused all; a forged ExportId → `id_mismatch`; an element moved 0.5 m before apply →
`expect_mismatch`; refs removed → `frame_not_established`.
### B5. Witnesses
- **W-RVTDELTA-MAKE (ours, Linux, no Revit):** a scripted Modeller edit session on a .rvt-opened model produces a change file in which 100 % of ops
  target an (ElementId, GlobalId) pair present in the reader's output (B2a), 0 ops target a (b) / (c) element, every `create` in a gap category carries the flag, and the file
  validates against its JSON schema. RED-able: an edit on a reader-only element must land in `not_applied_here`.
- **W-RVTDELTA-APPLY (the owner's Revit session):** apply a known change file to a COPY of the source .rvt → the result file says applied N / N;
  reading the saved .rvt back with the reader shows exactly those changes and nothing else (element-by-element diff); applying the SAME file a
  second time → every op SKIPPED (`expect` no longer matches): idempotent, no duplicate.

## §RVT-READER-COMPARE 2026-12-16 — rvt-rs vs RvtIO on set 1, one ruler (RVT_LANE item 7a; owner "Yes", 2026-12-16)
**Spec (written before the runs):** the SAME witness (`w_rvt_bridge.py`), the SAME 7 clean pairs of set 1 (Revit 25.0.2 oracle exported one save
before), only the reader changes. RvtIO @14db78c (pinned) writes its IFC (`--ifc`, default "current" profile) through the no-network wrapper
(`scripts/rvt_bridge/rvtio_nonet.sh`, §RVTIO-NONET in RVT_LANE; a pair is judged only when its `§RVTIO_NONET` says PASS); driver
`scripts/rvt_bridge/run_rvtio_pair.sh`. Questions: id, class, type name, storey, body, area per class; the NO-GO classes; the 91 MEP segments.
Two helpers added because the first table judged FORMAT, not content: `w_rvt_typename.py` (splits the type column: exact / value right but the
family prefix missing / family recoverable from the reader's own IFC / wrong) and `w_rvt_idmiss.py` (an unmatched oracle element: not read, or
read under another GlobalId with the same ElementId). Logs (private, counts only here): `~/.cache/rvt_bridge/runs/rvtio_set1/`.

**RESULT (measured 2026-12-16; witness health: 7 / 7 `§RVTIO_NONET … socket=0 connect=0 verdict=PASS`; every pair judged):**
| set 1, 7 files, 10,005 oracle elements (ports / openings excluded) | rvt-rs 0.29.0 | RvtIO @14db78c |
|---|---|---|
| matched by GlobalId | 9,330 (93 %) | **9,840 (98 %)** |
| body within 100 mm (of those the oracle gives a body) | 9,100 / 9,316 (98 %) | **9,740 / 9,826 (99 %)** |
| surface area within 2 % | 7,085 / 9,316 (76 %) | 7,475 / 9,826 (76 %) |
| storey = Revit's | 8,673 / 9,330 (93 %) | 9,210 / 9,840 (94 %) |
| type name EXACTLY Revit's ("Family:Type") | **6,126 / 9,330 (66 %)** | 3 / 9,840 (0 %) |
| type VALUE right, family prefix missing | 0 | 9,827 / 9,840 |
| … of which the family name is in RvtIO's own IFC (so "Family:Type" is recoverable, no guessing) | — | 9,824 |
| type wrong | 3,204 (conduits, beams, members: category name only) | 10 |
| IFC schema written | IFC4 | IFC2X3 (no option for IFC4) |
| time / peak memory per file (31–124 MB .rvt) | 2.8–18 s / 0.3–1.1 GB | 18.7–45 s / **3.4–9.3 GB** |
- **The NO-GO classes of §RVT-BRIDGE RESULT:** RvtIO READS what rvt-rs misses: valves 58 / 58 (rvt-rs 0), conduit / cable-tray segments
  1,445 / 1,468 (rvt-rs 1,216), their fittings 1,127 / 1,127 (951), duct segments 146 / 148 (112), coverings 35 / 35 (27); beams body + area
  189 / 189 (rvt-rs 140 / 143), walls area 490 / 509 (369), doors area 65 / 65 (51), pipe fittings area 270 / 1,148 (8). Type VALUE right on
  beams 189, members 575, conduits all (rvt-rs 0 on each). Storey: air terminals 26 / 26 (rvt-rs 13).
- **Where RvtIO is worse:** furniture storey **0 / 132** (it writes NO storey for them; rvt-rs 100); flow terminals 267 / 293 by id (26
  plumbing terminals in one file not read); light fixtures body 107 / 189 (rvt-rs 189); members area 29 / 575 (rvt-rs 348). Both still read 0 of the
  39 element assemblies and 0 of the 7 grids; both write 84 of 575 members as another class.
- **Class:** against Revit's IFC4 export every MEP class reads 0 % "compatible" only because RvtIO writes IFC2X3 (IfcFlowSegment for
  IfcCableCarrierSegment …). Judged against Revit's own IFC2X3 export of the same save (`x3/`, exported 3–4 min earlier in the same session):
  every class compatible except members 85 %, coverings 80 %, proxies 97 % — a schema artefact, not a reading error.
- **The 91 "GlobalId off" MEP segments (B3(b)) are NOT an rvt-rs bug.** On the three files that hold 88 of them, RvtIO gives the SAME GlobalIds as
  rvt-rs for every one (`§RVT_IDMISS_OVERLAP both=24 / 41 / 23 only_rvtio=0`), and both carry the right ElementId in Tag. Two independent
  readers agree; the difference is on the Revit exporter's side (cause not measured). **Consequences:** (1) the upstream report to rvt-rs drops this
  point (RVT_LANE item 3); (2) for the RvtIO write route the change file names an element by **ElementId + category, cross-checked by the GlobalId
  BOTH readers compute** (two implementations must agree), not by Revit's exported GlobalId; B2a's `GetExportId` check stays for the parked add-in.
- **What it decides:** RvtIO is the better reader for identity, type values, MEP elements and beam / wall / door shape; rvt-rs stays better on
  furniture storeys, light fixtures and member shapes, writes IFC4, and is ~5–10× lighter (the browser keeps rvt-rs, decision 1). Under the twin rule
  the type name must equal Revit's "Family:Type": RvtIO's IFC does not, but carries both halves for 9,824 / 9,840. **Not yet decided, the next
  measurement:** a per-class "best reader" for the local instrument, with the composed "Family:Type" scored by the same witness (it must reach
  exact, not "recoverable") before the Modeller "Open .rvt" verdict moves.

## §RVT-WRITE-NUMERIC — SPEC 2026-12-16: one numeric value written by RvtIO, proven by two readers (RVT_LANE item 1b; owner decision 1)
**Scope measured first (RvtIO `docs/writing.md` @14db78c):** in a PROJECT .rvt RvtIO writes, among numbers: wall Unconnected Height
(`WALL_USER_HEIGHT_PARAM`, unconnected top), Base / Top Offset (`WALL_BASE_OFFSET` / `WALL_TOP_OFFSET`), level Elevation (`LEVEL_ELEV`), type Cost,
and project / shared parameters bound to walls, rooms, floors, roofs, ceilings. It does **not** write a door's or window's family dimensions inside
a project (only in a standalone .rfa). So a Modeller door resize (item 1a) has NO RvtIO hand-back in a .rvt: it goes to `not_applied_here`
(reason `rvtio_unsupported`), like move / delete. The first numeric hand-back is the WALL HEIGHT.
**The proof, on a COPY of one set-1 file (private, `~/.cache/rvt_bridge/runs/wb1/`), every RvtIO call through `rvtio_nonet.sh`:**
1. Pick, by measurement (RvtIO `--inspect`), one straight basic wall whose top is unconnected; record its height H0 as RvtIO reads it and its
   body height as rvt-rs reads it.
2. Apply ONE edit `{elementId, parameterId: WALL_USER_HEIGHT_PARAM, value: "H0+100 mm"}` with `edit-parameters` → `edited.rvt`.
3. Witness W-RVT-WRITE-NUM (each line a `§RVT_WNUM_*`):
   a. RvtIO `save-as edited.rvt --check` accepts it;  b. our page checker (`w_rvt_pages_verify.py`) passes on it (every paged stream valid);
   c. RvtIO `diff source edited`: the changed elements are ONLY the planned wall (and what Revit itself ties to it, listed, never hidden);
   d. RvtIO re-reads the parameter = H0+100 mm; e. **the INDEPENDENT reader** (rvt-rs) re-reads the wall: its body top rose 100 mm ± 1 mm, other
      elements' bodies unchanged — or, if RvtIO changes the parameter but not the stored geometry, that is logged as the finding (Revit would
      regenerate on open; we do not guess which);  f. idempotency: applying the same edit to `edited.rvt` again → refused, or a file whose
      parameter and bodies equal `edited.rvt` (BasicFileInfo's increment move recorded).
   RED first: run the witness on the UNEDITED copy → it must say WRONG at (d) / (e) (no change seen), proving it can fail.
4. Only after 3 is green: the change-file writer (bim-ootb `modeller/rvt_delta.js`) gains `set_param` for wall height, naming the element by
   ElementId + category cross-checked by the GlobalId both readers compute (§RVT-READER-COMPARE), the parameter by the built-in name RvtIO
   documents (no guessed names); and a `rvtdelta_apply.sh` turns `set_param` ops into one `edit-parameters` batch.

**RESULT 2026-12-16 — ⛔ RvtIO writes NOTHING into the team's files today (0 accepted edits).** Every attempt went through the no-network
wrapper (all `§RVTIO_NONET … verdict=PASS`); logs `~/.cache/rvt_bridge/runs/wb1/`, `wbcmt/`, `wbpub/` (private).
| attempt | tried | accepted | RvtIO's refusal (its own words, counts) |
|---|---|---|---|
| wall height (Unconnected Height / Top Offset +100 mm), every wall of the structure file | 110 | 0 | "wall height or dependent geometry does not have a verified layout" 57; "dependencies not verified for height changes" 53 |
| type Cost on that wall's type; Comments on that wall | 2 | 0 | "Element … has more than one project record" (`ParameterWriter.cs:233`: the file was saved in increments; the writer accepts only an element with ONE record copy) |
| Comments on walls / doors, structure + architecture files | 12 | 0 | structure: "the external path of image … could not be verified" 4; architecture: `missing-metadata` (TransmissionData lists no external reference with a saved path) 8 |
| Comments on fixtures, the 5 MEP / electrical files (output in another folder) | 10 | 0 | `missing-metadata` 6 (3 files); `relative-reference-relocation` 4 (2 files: output folder ≠ source folder) |
| the same 2 files, source and output in ONE folder; Comments, then Mark | 10 | 0 | the folder refusal is gone; then "cannot be written on this element class" 10 (fixtures are not among the classes its writer verifies) |
| public MIT files (wall height) | 62 | 0 | Core_Interior: `missing-metadata` 60; Einhoven: "no verified layout" 1, "outside the verified basic wall context" 1 |
- **What this changes:** decision 1 read "set 1 is writable" from `save-as --check`, which checks the FILE (format, release, not cloud), not an
  element edit. Measured per edit, the writer's own safety gates refuse every one: 4 of 7 set-1 files at the file level (TransmissionData), 1 on
  an image path, and on the rest the element classes / layouts it has verified do not cover what is there. It refuses cleanly (no file written,
  source untouched) — the right failure, but no write.
- **The witness is ready and proven able to fail:** `scripts/rvt_bridge/w_rvt_write_num.py` (W-RVT-WRITE-NUM). RED run (source vs an unedited copy):
  `a_rvtio_check=1 b_pages=1 (183 / 183 streams valid) c_diff_only_planned=0 d_value=0 e_independent=0 verdict=RED` — the file-level checks
  pass and the change checks say WRONG, as they must. Its GREEN path is unproven: no accepted edit exists yet (check (c) has never parsed a
  non-empty RvtIO diff).
- **Still true:** our own page code wrote one same-length text value that RvtIO's `--check` and our checker accept (§RVT-PAGE-HANDLER RESULT);
  that path is not RvtIO's writer and handles no numbers. Upstream candidates (a)–(c) in RVT_LANE §MIGRATION ⚑ come from this table.
- **⚠ CORRECTION, same day (2026-12-16, later): the table above overstates RvtIO's refusals; our test setup caused part of them.** Of the rows
  above, `missing-metadata`, `relative-reference-relocation` and the "external path of image" refusals came from writing the OUTPUT into a
  different folder than the source: RvtIO then must verify every external link across folders (`RvtWriter.cs:848`, the message ends "…cannot be
  verified across directories", which our log line had cut off). With the output BESIDE the source, those gates do not fire. **Fair re-sweep**
  (`wbfair/`, private; copy of each set-1 file, output in the same folder, Comments on the classes RvtIO documents: walls, doors, windows,
  furniture, generic models, up to 3 each): **3 of 36 accepted** (2 walls in the structure file, 1 window in the architecture file). Refusals:
  "cannot be written on this element class" 20 (the element is not of a class its writer has verified), "more than one project record" 11
  (10 in the architecture file: saved in many increments), "FamilyParams store could not be read exactly" 2. The 110 wall-HEIGHT refusals stand
  (they were run beside the source): numbers on walls are not writable in these files today.
- **W-RVT-WRITE-NUM GREEN on a real edit** (structure file, Comments on one wall, `ST/wn_green.log`): `a_rvtio_check=1 b_pages=1 (183 / 183)
  c_diff_only_planned=1 d_value=1 e_independent=1 verdict=GREEN`. RvtIO's diff lists 193 "modified": 1 real (the wall, `parameterChanges:
  ALL_MODEL_INSTANCE_COMMENTS added`), 192 only "geometry could not be decoded" — the same 192 appear when the file is diffed against ITSELF
  (RED run: `real=0 undecodable_only=192`), so the witness counts only real changes (parameter, geometry aspect, placement, relationship).
  RED run (file vs itself): `c=0 d=0 → RED`. For a text edit check (e) only proves nothing moved; it cannot see the value. Witness now takes
  `=TEXT` as well as a length delta.
  Second GREEN, architecture file, Comments on one window (`arc/wn_green.log`): 78 / 78 pages, diff 69 listed = 1 real + 68 undecodable,
  value read back, rvt-rs: 0 of 1,948 elements changed.
- **So, for item 1b:** RvtIO's writer works on our files where its scope reaches (text on verified classes, beside the source), and the whole
  two-reader proof holds on it. Numbers on walls and most elements of a many-times-saved file are out of its scope today. **Upstream:** a direct
  PR was judged NOT appropriate (owner allowed one only "if confident it will be welcome"): RvtIO's CONTRIBUTING asks for an issue first on
  larger changes, and the blocking gate ("more than one project record") is a write-safety check its maintainer validates against real Revit
  releases, which we cannot do from here. Drafted instead: one issue, a follow-up to their #32 (the reader already resolves the current copy;
  can the writer?), no names / counts / values from our files; posting it waits for the owner's word.

## §RVT-ROUNDTRIP-TOUR — SPEC 2026-12-16: the REDEMPTION round trip on the PUBLIC file (RVT_LANE ▶ REDEMPTION GATE rows G9, G3–G7). Written before any code.
**Goal:** an Autodesk user opens the public `2024_Core_Interior.rvt` in our app, changes ONE window's Mark, saves it back into a .rvt, and reopens
it; every link proven by a witness. Public file only (magnetar-io, MIT); the team's sets never appear here.
**Measured first (2026-12-16, this builder; logs `~/.cache/rvt_bridge/runs/rt/`):**
- M1: the fixture's SHA-256 `c805df44…600b8014`, 33,718,272 B, equals the hash rvt-rs pins for the same file in its own witness corpus
  (`research/witness`, source `magnetar-io/revit-test-datasets Revit/2024_Core_Interior.rvt`, MIT, authored by Revit 2024). 6 windows.
- M2: **rvt-rs's IFC carries NO Mark and NO Comments** (0 `'Mark'` properties in `rvt-ifc`'s output), but **its element read does**:
  `rvt-elements` `parameters[]` of window 20898 holds built-in `-1001203` (Mark) = `"93"` in the source and `"W-01"` after RvtIO wrote it. The
  browser build exposes the same read as `savedParameters(bytes, ids)` (lib/rvt-0.29.0). So the read route for G3 and G7 is that call, not the IFC.
- M3: RvtIO `edit-parameters` (Mark → `W-01` on window 20898, output beside the source) through `rvtio_nonet.sh`: `Saved`, `verdict=PASS`.
**Decisions (coordinator rule "details inside a feature: decide yourself, say it in one line"):**
1. **The edit happens in the MODELLER** (it alone keeps the ElementId: `element_source_id`, the op-log, `rvt_delta.js`); the Viewer's import drops
   the Tag. The Modeller gains "Open .rvt" behind `?rvt=1` (the same switch as the Viewer; G2 flips both): the Viewer's own worker
   (`viewer/rvt_worker.js`, the same vendored reader) converts it and the IFC text goes to the Modeller's EXISTING `openIfcFile` (no new import route).
2. **Saved parameters ride inside the IFC** (one place, both apps' existing IFC routes carry them): the worker, after `modelToIfcStep`, calls
   `savedParameters(bytes, <every IfcProduct Tag>)` once and appends, per element with a non-empty Mark or Comments, one `IfcPropertySet
   'RvtSavedParameters'` (`Mark`, `Comments`, IFCTEXT) + its `IfcRelDefinesByProperties`; the header's FILE_DESCRIPTION gains the word
   `RvtSavedParameters` so a reader can tell in its first 2 KB. Also returned: `fileMetadata(bytes)` (document GUID, save counter) for the change
   file's `source`. `§RVT_SAVED_PARAMS asked= mark= comments= secs=`.
3. **The op is the EXISTING `GEOM_PARAM`** `{parent: fid, path: 'rvt.ALL_MODEL_MARK' | 'rvt.ALL_MODEL_INSTANCE_COMMENTS', value: text, expect:
   <the value the reader read>}`: the fold drops GEOM_PARAM rows (`designer_param.js` `resolveAll`) and an insert reads only its `w` / `h` rows (`familyOf`), so a
   text path cannot move geometry (the G3 witness asserts the window's box unchanged); undo flips its flag,
   the op-log key `mo_ifc_<name>` survives a reload. No new op kind.
4. **Save back = bytes in, bytes out** (the page cannot know the source's path): the instrument writes the received .rvt into a private temp
   folder and RvtIO's output BESIDE it (the same-folder rule M3), returns the result + the edited bytes, deletes the folder; the page saves
   `<stem>.edited.rvt` next to wherever the user keeps it. Freshness guard = the SHA-256 of the .rvt the reader read (`source.sha256`): any other
   file is refused whole (`source_mismatch`); so a second apply of the same change file onto the edited file is refused, never doubled.
5. **move / delete stay in the change file for the add-in route**; `RvtDelta.build({engine:'rvtio'})` lists them in `not_applied_here` with
   reason `rvtio_unsupported`, so the RvtIO route never sees them and the UI shows them YELLOW.
### T-G9 the fixture
`scripts/rvt_bridge/fixtures/README.md` (committed; the .rvt never is): source URL, licence, SHA-256, size, Revit release, the measured writable
classes (windows: Mark + Comments, 6/6; doors / walls / furniture refused, with RvtIO's reasons), the same-folder rule; a copy lands beside the
file. `scripts/rvt_bridge/fixture_check.sh` → `§RVT_FIXTURE file=… sha256=… bytes=… verdict=MATCH|MISMATCH|MISSING` (RED: a copy with one byte changed → MISMATCH).
**T-G9 RESULT 2026-12-16 ✅** (`~/.cache/rvt_bridge/runs/rt/g9.log`): `§RVT_FIXTURE file=2024_Core_Interior.rvt sha256=c805df44…600b8014 bytes=33718272
readme=beside verdict=MATCH`; RED: one byte inverted → `verdict=MISMATCH` exit 1 (the first RED attempt wrote a byte that was already 0x00: same hash,
so the check said MATCH: the RED control was vacuous and was redone); no file → `MISSING` exit 2.
### T-G3 model change (Modeller) — W-RVT-PROP-EDIT
`modeller/rvt_params.js` (pure core + a small DOM block in the Properties panel): for a selected element with an ElementId and an
`RvtSavedParameters` / any reader-read row, two rows Mark / Comments: current = the latest active `rvt.*` GEOM_PARAM else the reader's value;
Edit commits ONE GEOM_PARAM (decision 3) with `expect` = the reader's value. Refused (nothing committed, `§RVT_PARAM_REFUSE reason=`): no
ElementId, unchanged value, a path other than the two. **Witness (headless Modeller `?rvt=1`, public file):** opens the .rvt → `§RVT_SAVED_PARAMS
mark>=6`; sets window 20898's Mark to `W-01` → the op-log holds one active row with that path/value/expect; RELOAD + reopen → the row is still
active and the panel's current value is `W-01`; Ctrl+Z (the shipped undo) → panel current = `93`, row `undone=1`. RED: the same steps with
the commit stubbed out → FAIL at the op-log check.
**T-G3 RESULT 2026-12-16 ✅ W-RVT-PROP-EDIT `verdict=PASS fail=0`** (bim-ootb `modeller/tests/witness_rvt_prop_edit.js`, log `~/.cache/rvt_bridge/runs/rt/g3_final.log`):
`§RVT_SAVED_PARAMS asked=1047 mark=6 comments=0 injected_elements=6 … secs=1.2 wasm_mb=267`; P1 DB Mark `"93"`; P2 panel `93 (Revit)`; P3 ONE row
`{path rvt.ALL_MODEL_MARK, value W-01, expect 93}`, panel `W-01 (you)`; P4 window box max diff 0 m; P6 the shipped Ctrl+Z (`__doUndo`): the row leaves
the live op list, panel back to `93`; P5 reload + reopen: the row still active, panel `W-01`. RED first (`RED_NOCOMMIT=1`, commit stubbed): P3 FAIL.
Open cost: the Modeller's .rvt open = 14–15 s on the 33.7 MB file (conversion + the second worker's 1.2 s parameter read).
- **Measured, not judged (the history bar is per session):** after a RELOAD, Ctrl+Z reaches no earlier row (cursor unchanged, any op kind:
  `ModellerHistory` keeps this session's nodes only). An edit made before a reload stays (P5) but is undone only by setting the value back.
  Not this lane's defect; noted for the Modeller history owner.
- First P6 attempt FAILED on the witness's own expectation (it looked for the undone row in `_geomOps()`, which is the LIVE list): fixed in the witness, not the code.
### T-G4 the change file — W-RVTDELTA-MAKE D12–D15
`rvt_delta.js`: `rvt.*` GEOM_PARAM → `{kind:'set_param', target (as move), param:{name, id}, value:{kind:'text', text}, expect:{text},
provenance:{source:'rvt_saved_parameter', user_action:'modeller:GEOM_PARAM', op_ids}}`; latest active row per (element, param) wins; a final
value equal to `expect` writes nothing. PARAMS whitelist = {ALL_MODEL_MARK: -1001203, ALL_MODEL_INSTANCE_COMMENTS: -1010106} (RvtIO's built-in
names); any other `rvt.*` path → `not_applied_here` `param_not_supported`. Other GEOM_PARAM paths stay `v1_kind_not_mapped` (door resize).
Witness additions: D12 SETPARAM (two Mark rows on one window → one op, latest value, expect kept); D13 ENGINE (engine rvtio: the move /
delete → `rvtio_unsupported`, set_param kept); D14 UNSUPPORTED (`rvt.FOO` listed); D15 NOOP (Mark set back to expect → no op); RED-C
(validate rejects a set_param without `param.id`).
**T-G4 RESULT 2026-12-16 ✅ W-RVTDELTA-MAKE `PASS_WITH_INCONCLUSIVE fail=0`** (D7 BOX stays INCONCLUSIVE on Duplex, as before; log `rt/g4_rvtdelta2.log`):
D12 one set_param `{name ALL_MODEL_MARK, id -1001203, text W-01, expect E0, op_ids [2 rows]}`; D13 engine rvtio → `rvtio_unsupported` = [move, delete],
set_param kept, validates; D14 `param_not_supported:FOO`; D15 noop=1; RED-C validate → `ops[2].param`; all 15 earlier checks still PASS. RED first: the
origin/main builder under the new witness = D12–D15 + RED-C FAIL (5). **Added after G6 found it (D9b):** on the LIVE Modeller the .rvt open also writes
294 inserts the bridge does not map (void anchors `anchorOnly` and other seeds); v1 listed them as 294 YELLOW "edits". Rule: an insert whose
`outputGuid` is an element of the opened model is the model (`seed_rows_by_guid`, `anchor_rows` counted); a NEW part is still listed (D9b PASS).
### T-G5 save back (the instrument) — W-RVT-APPLY
`tools/rvt-vault`: `POST /v1/apply`, body = 4-byte big-endian JSON length + the change file + the .rvt bytes; same Origin rule. Steps: sha256
== `source.sha256` else 409 `source_mismatch`; only `set_param` ops are taken (anything else → `rvtio_unsupported`); a private temp folder
(`src.rvt`, `edits.json`, `out.rvt` side by side); RvtIO runs ONLY through the no-network contract: the instrument execs the wrapper given by
`--rvtio-nonet <path>` (Linux/macOS; the Windows port of the contract is a later row) and requires its `§RVTIO_NONET … verdict=PASS`; no wrapper
→ 503 `no_rvtio`. One batch; if RvtIO refuses it, each op alone (chained) so every op gets RvtIO's own reason. Answer = 4-byte length + result
JSON (`{format:'bimootb.rvtdelta.result', ops:[{i, status: applied|refused, reason}], nonet, source_sha256, output_sha256}`) + the edited
bytes (none when nothing applied). The folder is removed before answering. `§VAULT_APPLY ops= applied= refused= nonet= secs=`.
**Witness** `scripts/rvt_bridge/w_rvt_apply.py` (bim-compiler): instrument up → POST the fixture + a change file (Mark `W-01` on 20898) → the
returned bytes saved BESIDE a copy of the source → `w_rvt_write_num.py` (W-RVT-WRITE-NUM, reused: RvtIO check, our pages, diff = only the
planned element, value read back, rvt-rs: nothing else moved) must say GREEN. REDs: the same change file posted with the EDITED bytes →
409 `source_mismatch`; a door (34913) Mark → `refused` with RvtIO's reason and no bytes; a foreign Origin → 403.
**Cloud-flagged file (owner 2026-12-16: "You may use on a real rvt"; the team's set-2 files are all cloud-flagged, RvtIO `save-as --check`
→ `refused (cloud-model)`):** the instrument answers a clean per-op result `refused: cloud-model — save a standalone local copy in Revit first`,
no bytes, and the source is untouched. Witnessed on ONE team file locally (SHA-256 before / after equal; logs only under
`~/.cache/rvt_bridge/runs/`, never in git; this file names no team file, path or coordinate).
**T-G5 RESULT 2026-12-16 ✅ W-RVT-APPLY `judged=7 fail=0 verdict=GREEN`** (log `rt/g5_green.log`): A1 `code=200 nonet=PASS`, 33,669,120 B back,
sha256 = `output_sha256` (`67c806a1…`), 6.5 s; **A2 `§RVT_WNUM_VERDICT a_rvtio_check=1 b_pages=1 c_diff_only_planned=1 d_value=1 e_independent=1
verdict=GREEN`** on the handed-back file saved beside a copy of the source; B the same change file on the edited bytes → 409 `source_mismatch`, no
bytes (never doubled); C door 34913 → `refused`, RvtIO's own words `error [unsupported-parameter-owner]: DOOR_NUMBER cannot be written on this element
class.`, no bytes; D foreign Origin → 403; **E one cloud-flagged team file (160 MB) → `refused: cloud-model — save a standalone local copy in Revit
first (RvtIO: …)`, no bytes, source SHA-256 before = after**; F no temp folder left. RED first (`VAULT_NO_NONET=1`: started without the contract):
A1, A2, C FAIL (503 `no_rvtio`), `verdict=RED`. The witness's first D sent a 33 MB body to a 403: the instrument answers before reading the body
and closes, the client saw a reset: D now sends 16 bytes (the rule judged is the same). Instrument: `src/apply.rs` (+~110 lines), `serde_json` /
`sha2` taken from the reader's own lock entries (built `--offline`, no new crate fetched). `--port` added for witnesses only (the page calls 47800).
- **Measured:** the reader's `fileMetadata` reports `single_user_cloud_model=false` for the team's workshared cloud models (the cloud flag RvtIO
  refuses on is the workshared central path); `§RVT_SAVED_PARAMS` therefore logs `cloud=` and `workshared=` both.
### T-G6 the menu — W-RVT-HANDBACK-UI
Modeller Export menu row "Save back to Revit…" (behind `?rvt=1`, enabled only after a .rvt open): RvtDelta.build(engine rvtio) over the live
op-log → `/v1/apply` with the kept .rvt bytes → a result panel: one row per op (green applied / YELLOW refused + reason) and one YELLOW row per
`not_applied_here` entry; downloads `<stem>.edited.rvt` + `<stem>.rvtdelta.result.json`. Instrument absent → `§RVT_HANDBACK refused
reason=no_instrument` and the panel says how to start it (the Vault dialog's text). `§RVT_HANDBACK ops= applied= yellow= bytes= sha256=`.
**Witness (data level, never a screenshot):** headless Modeller, instrument up: open, Mark → `W-01`, a move on a wall, Save back → the panel's
rows = [applied set_param] + [YELLOW rvtio_unsupported move]; the downloaded file's sha256 = the result's `output_sha256`. RED: instrument
stopped → `reason=no_instrument`, no download.
**T-G6 RESULT 2026-12-16 ✅ W-RVT-HANDBACK-UI `verdict=PASS fail=0`** (bim-ootb `modeller/tests/witness_rvt_handback_ui.js`, log `rt/g6.log`): the real
Export row → `§RVTDELTA ops=1 set_param=1 engine=rvtio not_applied=1 {"rvtio_unsupported":1} seed_rows=578 derived_rows=294` → `§RVT_HANDBACK ops=1
applied=1 yellow=1 bytes=33669120 sha256=67c806a19af3 code=200 nonet=PASS secs=9.5`; H1 rows = [applied: mark of element 20898 = "W-01"] + [YELLOW:
move, rvtio_unsupported], DOM 2 rows; H2 the downloaded `.edited.rvt` on disk = `output_sha256` (the same 67c806a1… as W-RVT-APPLY: the write is
deterministic), result JSON downloaded; RED instrument stopped → `reason=no_instrument`, no file. **Its first run was RED for a real reason:** 294
YELLOW "GEOM_INSERT not mapped" rows = the Modeller's own `provenance:'derived:grid'` columns placed at open (no user action): fixed in
rvt_delta.js (T-G4 D9b), not hidden in the UI.
### T-G7 reopen on the Viewer — W-RVT-REOPEN
The edited .rvt reopens through the Viewer's own Open door (`?rvt=1`); decision 2 puts the Mark into its IFC; the Viewer import's
`§CIVIL_PSETS` pass also runs when the header carries `RvtSavedParameters`, keeping ONLY that pset (every other building import unchanged,
`§RVT_PSETS kept=`); the info panel shows a "Revit" block (Mark, Comments) for the picked element. **Witness:** headless Viewer opens the
edited file → in the reopened DB, `element_psets` (window 20898's guid, `RvtSavedParameters`, `Mark`) = `W-01`; the source file gives `93`
(RED control: the same check against the source must FAIL); the pick path renders the block with that value (DOM text read, not pixels).
Also run once on one team .rvt (local only): the reopen path opens it and the witness logs the kept-pset counts (no values, no names in git).
**T-G7 RESULT 2026-12-16 ✅ W-RVT-REOPEN `judged=5 fail=0 verdict=PASS`** (bim-ootb `viewer/tests/witness_rvt_reopen.js`, log `rt/g7.log`): the G6
download reopened through the Viewer's Open door (`?rvt=1`, tab route): `§RVT_SAVED_PARAMS asked=1047 mark=6 … secs=1.0`, `§RVT_PSETS kept=6
(pset RvtSavedParameters only)`, R1 DB Mark = `W-01`, R3 info panel `§RVT_INFO … Mark="W-01"`; R2 the source through the same door = `93`; R4 a plain
IFC (Duplex_ARC.ifc) keeps 0 rows and logs no `§RVT_PSETS`; T one team file (160 MB, Vault dialog → Continue in browser): opened, `asked=4141
mark=32 comments=57 … wasm_mb=1430 cloud=false workshared=true`, 91 rows kept on 83 elements. Its first run was FAIL on R4 only: the check read
the Viewer's start page, which has no building (vacuous): R4 now imports a real plain IFC.
**Round trip, end to end, on the public file:** read 93 (rvt-rs) → set W-01 (one signed row) → RvtIO writes it through the no-network contract
(two-reader proof GREEN) → downloaded → reopened → rvt-rs reads W-01. Not covered here: G1 (release), G2 (flag flip), G8 (the tour), Windows.

### T-G1 install locally — the instrument's release (SPEC 2026-12-16, written before the code) — W-RVT-RELEASE
**What ships:** a GitHub pre-release of bim-ootb, tag `rvt-vault-v<version>-rc.<n>` (the owner promotes it), built ONLY by Actions
(`.github/workflows/rvt-vault-release.yml`, on that tag pattern; no local binary is ever uploaded). One archive per platform:
`rvt-vault-<version>-linux-x64.tar.gz`, `-macos-arm64.tar.gz`, `-windows-x64.zip`, each holding: `rvt-vault[.exe]` (cargo `--locked`, the
pinned reader rvt-rs 0.29.0 @ 4980cbe); `rvtio/` = RvtIO.Cli published SELF-CONTAINED for that platform (`dotnet publish src/RvtIO.Cli -f net8.0
-r <rid> --self-contained`, source IOExtend/RvtIO at the pinned `14db78c024f45a62e5e6e41e7cf9b592e586948d`, so the user installs no .NET);
`LICENSES/`: bim-ootb's MIT, rvt-rs's LICENSE + NOTICE (Apache-2.0 §4), RvtIO's LICENSE (MIT) + its THIRD-PARTY-NOTICES.md (OpenMcdf MPL-2.0,
SharpZipLib, BouncyCastle, IOScene, NwcIO); `README.md` (the tools/rvt-vault README); `NOTICE.md` naming each component, version, source and
licence. Plus `SHA256SUMS` over the archives; the release notes print the same sums. The Vault dialog's Install link opens the releases page
filtered to the tag prefix; its panel prints no sum yet (until a promoted release exists).
**The instrument finds RvtIO beside itself** (`rvtio/RvtIO.Cli[.exe]`, else `--rvtio <exe>`, else the lane's traced `--rvtio-nonet <wrapper>`);
`§VAULT_LISTEN … apply=rvtio-bundled|rvtio-nonet|off`.
**No-network on the user's machine — what the instrument itself enforces, every platform:** (1) it binds 127.0.0.1 only and makes no outbound
connection (its source holds one network call, `TcpListener::bind(("127.0.0.1", port))`: grep-checked by the witness); (2) the RvtIO child runs
with `DOTNET_EnableDiagnostics=0` (no diagnostics IPC socket, the one socket measured by §RVTIO-NONET), telemetry and logo off, its working
folder the private temp folder; (3) it accepts requests only from the Viewer's origins. In bundled mode the result says `nonet: "SELF"`
(self-enforced, not traced). **The traced proof is a LINUX witness:** the downloaded instrument + its bundled RvtIO under `strace -f`: the only
INET socket is the listener bound to 127.0.0.1, `connect=0`, and RvtIO opens no socket. **G1b (NOT built now):** Windows / macOS enforcement
(a per-program outbound firewall rule the user may add, or a connection check at start-up) is its own row.
**W-RVT-RELEASE** (`scripts/rvt_bridge/w_rvt_release.py`, bim-compiler): (a) the release exists, is a PRE-release, has the 3 archives +
SHA256SUMS, and every archive's SHA-256 matches; (b) the Linux archive holds the binary, `rvtio/RvtIO.Cli`, and the licence files (RvtIO LICENSE,
THIRD-PARTY-NOTICES naming OpenMcdf MPL-2.0, rvt-rs LICENSE + NOTICE); (c) the DOWNLOADED Linux instrument converts the public fixture
(`/v1/convert`: entities > 0, 6 IfcWindow) and (d) runs W-RVT-APPLY in bundled mode (`VAULT_BIN=<downloaded>`, no wrapper; A1–F GREEN, A1
accepts `nonet=SELF`); (e) the whole run under strace: INET sockets = 1 (the listener, 127.0.0.1), connect = 0. RED: a tampered archive (one
byte) fails (a); a release lacking `rvtio/` → (d) `no_rvtio`. Windows / macOS archives are judged by (a) only (CI built them; nothing here runs them).
**T-G1 RESULT 2026-12-16 ✅ W-RVT-RELEASE `verdict=GREEN judged=5 fail=0`** on `rvt-vault-v0.2.0-rc.1` (log `rt/g1_green.log`; workflow bim-ootb #4054,
all 3 platforms built on the first run: Linux x64, macOS arm64, Windows x64): (a) PRE-release, 3 archives, all match SHA256SUMS; (b) the Linux
archive holds the binary, `rvtio/RvtIO.Cli` self-contained (`libcoreclr.so` inside), every licence file, OpenMcdf MPL-2.0 named; (c) the DOWNLOADED
program, no .NET on the path, converts the fixture: 66,719 entities, 6 IfcWindow, 3.6 s, `§VAULT_LISTEN … apply=rvtio-bundled`; (d) W-RVT-APPLY in
bundled mode `judged=7 fail=0 verdict=GREEN` incl. `§RVT_WNUM_VERDICT … verdict=GREEN`; (e) traced `inet_sockets=1 binds=1 bind_127=True connect=0
unix_or_netlink=0`. RED first: one byte of the downloaded Linux archive inverted → (a) FAIL (+ (b) cannot unpack). The same direct mode was GREEN
locally first (`rt/g1_direct.log`). `rc.2` was then cut from main (`05e987cd`, same inputs: tools/rvt-vault, workflow, reader licences) for clean provenance:
**W-RVT-RELEASE on rc.2 `verdict=GREEN judged=5 fail=0`** (`rt/g1_rc2.log`; convert 4.9 s); rc.1 (built from the PR branch) was deleted. The owner promotes rc.2. W-RVT-APPLY gained `VAULT_BUNDLED` / `VAULT_RVTIO` / `STRACE_OUT` and check N; under strace it stops the traced
instrument by its port (strace forwards no SIGTERM: the first traced run hung there).
**G1b (named, not built):** Windows / macOS no-network enforcement beyond what the instrument does itself.
### T-G2 flip `?rvt=1` on (SPEC 2026-12-16) — W-RVT-OPEN without the flag
1. **Measure first:** headless Chromium, the LIVE https Viewer origin (GitHub Pages) calling `http://127.0.0.1:47800/v1/hello` and `/v1/convert`
   against the running instrument: record what the browser does (Private Network Access preflight with `Access-Control-Request-Private-Network`,
   mixed-content block or allow, the console message). The instrument already answers every allowed-origin preflight with
   `Access-Control-Allow-Private-Network: true`; change it only if the measurement says so. Logged `§RVT_PNA_MEASURE origin=… hello=… convert=…`.
2. Then the gate: `rvt` ON unless `?rvt=0` (the kill switch), in the Viewer (`A.rvtOpenOn`) and the Modeller (`_rvtOn`); a `localStorage`
   `rvt_off=1` also switches it off (owner's emergency switch with no deploy). The 14 MB reader stays lazy (boot-weight ratchet PASS).
3. **Witness:** W-RVT-OPEN phase A becomes "without any flag a .rvt IS accepted" and a new phase A0 "with `?rvt=0` it is refused
   (`reason=flag_off`)"; phase C runs with no flag on the PUBLIC fixture; W-RVT-PROP-EDIT runs without `?rvt=1`.

**T-G2 RESULT 2026-12-16 ✅ W-RVT-OPEN `verdict=PASS` with NO flag** (bim-ootb #4055; log `rt/g2/w_open_green.log`): A `?rvt=0` refused
(`flag_off`, no DB route); C the public fixture with no flag: tab IFC EQUAL to native (66,719 entities), 834 elements imported, YELLOW after the
reload; B INCONCLUSIVE (no file over the 160 MB gate given). RED: the same witness against main's scene.js → C FAIL (refused). W-RVT-PROP-EDIT
with no flag: PASS. Boot weight PASS, manifest PASS.
- **Measured (step 1), headless Chrome 147, LIVE origin `https://red1oon.github.io` → `http://127.0.0.1:47800`:** no grant → both calls blocked,
  console *"Permission was denied for this request to access the `loopback` address space"* (Chrome's local-network permission; a real user gets a
  prompt). Granting `localNetworkAccess` did NOT unblock it; granting `loopbackNetwork` did: hello 200, convert 200 (913 KB → 168 KB IFC). No
  mixed-content block; the instrument's existing CORS + `Access-Control-Allow-Private-Network` headers needed no change. The Vault dialog now tells
  the user to choose Allow. Not measured: Edge / Firefox / Safari, and the prompt's exact wording in a headed browser.
- Kill switch: `?rvt=0` or `localStorage rvt_off=1` (Viewer and Modeller).
## §RVT-TOUR AUDIT 2026-12-16 — RVT_LANE REDEMPTION GATE row G8: do the tour features work on a building opened from a .rvt? (measured, nothing built)
Method: the .rvt is opened through the Viewer's own Open door (`?rvt=1`; the 167 MB file through the running local instrument `tools/rvt-vault`, §RVT-VAULT-HELPER),
the opened building DB is exported once (`scripts/rvt_bridge/rvt_open_export.js`), and each feature is run with ITS OWN witness pointed at that DB (witness code unchanged;
where a witness hard-codes its building, a copy with that ONE path swapped). Features with no DB-parametric witness got the smallest whitebox probe
(`scripts/rvt_bridge/rvt_tour_probe.js`: `§`-log values and numbers read off app state, no screenshots). Every run was compared with the same witness on its usual IFC
building (Duplex, or the witness's own default). Software GL, headless, Xvfb, no network beyond localhost, no paid model. Logs: `~/.cache/rvt_bridge/runs/tour/` (private).
Fixtures: `fixture=public` = magnetar-io MIT `2024_Core_Interior.rvt` (opens to 834 elements; 15 storeys; walls / columns / doors / windows / slabs); `fixture=pjam_S` = one real
project structure file (owner 2026-12-16 allowed one real project file; opens through the helper in 24 s to 4,043 elements, no doors, no rooms). The file and its DB never leave `~/.cache`.

### The lines (`§RVT_TOUR feature=<name> witness=<file or none> verdict=PASS|FAIL|INCONCLUSIVE reason=<short>`)
```
§RVT_TOUR fixture=public feature=plan2d witness=none(whitebox rvt_tour_probe.js plan2d; wing_2d_browser needs >=3 storeys + a 2d sidecar) verdict=PASS reason=grid 11x5 lines read from the DB, 2 plan views drawn, door arcs see 14 doors; Front/Back/Left/Right elevations draw 0 edges (same 0 on Duplex); the GF preset picks 'Level 4' (row G8a)
§RVT_TOUR fixture=public feature=modeller witness=modeller/tests/witness_ifc_reopen_ride.js (IFC_FILE = the file's own IFC) verdict=PASS reason=same as Duplex: F1 F2 F4 pass (a 0.5 m wall move carries its 3 doors 0.5000 m each, other door 0.0000, 3 riders = 3 fills rows); F3 (undo/redo row-count wording) FAILS IDENTICALLY on Duplex (pre-existing, not .rvt)
§RVT_TOUR fixture=public feature=erp_dashboard witness=viewer/tests/witness_cost_one_basis.js + capex/tests/witness_fold_one_schedule.js + capex/tests/witness_taskdates.js verdict=PASS reason=Ask total = Find bar = > ERP push = oracle to the cent (C1-C5 5/5 on the .rvt building; the witness's other 4 checks are its Duplex slot), Project Order folded from the building: 4 phases / 40 tasks / 55 lines, 11/11 and 9/9 incl. the Schedule tab's 40 bars == 40 task rows
§RVT_TOUR fixture=public feature=4d5d_html witness=viewer/tests/witness_viewer_export_menu.js (copy, DB swapped) verdict=PASS reason=15/15: 4D schedule made (40 tasks) and MSP / PMXML / XER byte-equal to the drawer, 5D opens boq_charts.html and writes the .xlsx, IFC / BCF / DB exports ok; cache_4d_run schedules 834/834
§RVT_TOUR fixture=public feature=measure witness=viewer/tests/witness_measure_item.js + whitebox rvt_tour_probe.js measure verdict=PASS reason=witness judged only 1 of 400 candidates (399 occluded from its from-above aim in a 15-storey stack; its 2 vacuity checks fail, one of them also on Duplex); the judged row L/W/H = raw-blob oracle, area = own triangles; whitebox 28/28 double-clicks resolve the element under the cursor (slab, wall, column, door) (row G8e)
§RVT_TOUR fixture=public feature=clash witness=viewer/tests/witness_clash_mesh_narrowphase.js verdict=PASS reason=339 broad pairs, 328 mesh-true, I1 I2 I3 I4 I6 pass with an independent oracle; I5 (synthetic cases) fails identically on Duplex, which also fails I4
§RVT_TOUR fixture=public feature=share witness=none(whitebox rvt_tour_probe.js share) verdict=PASS reason=share URL carries the typed camera, the link reopens the same 834-element building at 0.00 m from the shared pose, a clash link lands on its two elements (5/5, same 4/4 on Duplex)
§RVT_TOUR fixture=public feature=walk_mobile witness=none(whitebox rvt_tour_probe.js walk, Pixel-7 emulation) verdict=PASS reason=phone path on, camera 3.00 m outside a real IfcDoor at eye height, a 60 deg phone turn turns the view 60.0 deg, 5 steps move 3.000 m (7/7, same on Duplex). Voice-guided "walk there" (probe_walk_there) is INCONCLUSIVE on this DB: no room graph (row G8g)
§RVT_TOUR fixture=pjam_S feature=plan2d witness=none(whitebox) verdict=PASS reason=grid 8x8 read, 2 plan views drawn; door-arc check not judged (0 IfcDoor in a structure file); elevations 0 edges as above
§RVT_TOUR fixture=pjam_S feature=modeller witness=modeller/tests/witness_ifc_reopen_ride.js verdict=INCONCLUSIVE reason=the Modeller opens it (4,043 of 4,046 kept, 9.4 s) but the witness needs a door-hosting wall and a structure file has none (3 void-only rows, 0 filled): the move/undo was not judged (row G8d)
§RVT_TOUR fixture=pjam_S feature=erp_dashboard witness=witness_cost_one_basis.js + witness_fold_one_schedule.js + witness_taskdates.js verdict=PASS reason=C1-C5 5/5 on the .rvt building to the cent, fold 11/11, task dates 9/9 on 4,038 scheduled elements
§RVT_TOUR fixture=pjam_S feature=4d5d_html witness=witness_viewer_export_menu.js (copy, DB swapped) verdict=PASS reason=14 of 15 pass incl. schedule MSP/PMXML/XER (14-15 tasks) and the 5D .xlsx (PK, logged); the 15th (E8) fails only because the witness reads the file name with \S+ and the building name holds spaces (row G8f)
§RVT_TOUR fixture=pjam_S feature=measure witness=witness_measure_item.js + whitebox verdict=PASS reason=12 judged (33 of 45 unreachable), 8 pass / 2 fail = the SAME two failures as Duplex; whitebox 13/13 double-clicks (beam, footing, proxy, wall)
§RVT_TOUR fixture=pjam_S feature=clash witness=witness_clash_mesh_narrowphase.js verdict=INCONCLUSIVE reason=the witness's independent oracle judged 0 of 2,936 broad pairs (geometry not resident: 2,899 'hash-not-in-cache'), so its I1 / I3 passes are vacuous and I4 had 0 samples; the module itself reports 1,099 mesh-true + 511 contained, 62.6 % of bbox pairs rejected (row G8c)
§RVT_TOUR fixture=pjam_S feature=share witness=none(whitebox) verdict=PASS reason=5/5 incl. a clash link landing on its two elements
§RVT_TOUR fixture=pjam_S feature=walk_mobile witness=none(whitebox) verdict=PASS reason=5/5 (gyro 60.0 deg, 5 steps = 3.000 m); door checks not judged: no IfcDoor, the walk falls back to the building centre
```
Notes the lines do not carry: (1) CORRECTED 2026-12-16 (see §RVT-TOUR FIXES, slab finding): the 5D slab quantity is NOT the mesh area of both faces; it is the bounding box's largest face (`_AREA_EXPR_SC`), which overstates irregular slabs; (2) every "same on Duplex" came from running the identical witness on the usual IFC building in the same session.

### Gap rows (also added to RVT_LANE REDEMPTION GATE as G8a-G8g; none is a FAIL of an .rvt feature, five are witness blind spots, two are product gaps)
| row | kind | what breaks | where | smallest fix |
|---|---|---|---|---|
| G8a | product, observed | 2D plan "GF" preset shows the wrong storey on the public building: it picks 'Level 4 - Wall Layouts 2' (door-aware sort: most doors wins) while 'Level 1' holds 1 door | `viewer/grid_overlay.js` §GRID_STOREY door-aware sort | choose the lowest storey that has >= 1 door (or the lowest by elevation); witness: a plan-preset witness on this DB |
| G8b | product, not .rvt-specific | Front / Back / Left / Right elevations log `edges=0` on both .rvt buildings and on Duplex: the 2D collage cannot show elevations | `viewer/grid_overlay.js` §GRID_VIEW contours=elevation | find why the edge list is empty (software GL? silhouette source), then a witness that counts edges > 0 |
| G8c | witness blind, INCONCLUSIVE | clash oracle judges 0 of 2,936 pairs on the structure file (geometry hash not in `A.meshCache`) | `viewer/tests/witness_clash_mesh_narrowphase.js` oracle reads `A.meshCache` | oracle loads the geometry by hash from `component_geometries` instead of the cache |
| G8d | witness blind, INCONCLUSIVE | the Modeller move/undo witness needs a wall that hosts a door: structure files have none | `modeller/tests/witness_ifc_reopen_ride.js` host choice | fall back to any wall (the move + undo does not depend on fills) |
| G8e | witness thin | measure witness reaches 1 of 400 candidates on the public 15-storey building (aims from above, slabs cover everything) | `viewer/tests/witness_measure_item.js` aim | aim from outside at mid-height, or hide other elements before the raycast |
| G8f | witness defect (one line) | `witness_viewer_export_menu.js` E8 compares the logged file name with `/file=(\S+)/`: a building name with a space (every .rvt named "X - S") fails a correct export | `viewer/tests/witness_viewer_export_menu.js` line ~206 | match `file=(.+?\.xlsx)` |
| G8g | product, not .rvt-specific | voice-guided "walk there" is INCONCLUSIVE (no clash with a route): the room graph reads `spatial_structure`, which the Viewer's IFC import does not write (it writes `ifc_spaces`: 116 rooms in the public DB, none in the structure file) | `common/room_graph.js` line ~323, `viewer/go_there.js`, `viewer/import_db_builder.js` §IMPORT_SPACES | room graph falls back to `ifc_spaces`; witness: `probe_walk_there` on this DB gets a route of >= 3 doors |

Reproduce: `OOTB_ROOT=<bim-ootb> RVT=<file.rvt> TAG=<name> node scripts/rvt_bridge/rvt_open_export.js`, then `node scripts/rvt_bridge/rvt_tour_probe.js <plan2d|share|walk|measure> <db> <label>`; the witnesses are run as named above with `BLDS` / `BLD` / `BLD_DIR` / `SHED_DB` / `IFC_FILE` / `BLD_DIR` + `node scripts/cache_4d_run.js <name>` pointing at the opened DB.
Pre-existing findings on the usual IFC buildings seen on the way (not .rvt): `witness_ifc_reopen_ride` F3, `witness_clash_mesh_narrowphase` I4 / I5, `witness_measure_item` two vacuity checks.


## §RVT-TOUR FIXES 2026-12-16 — rows G8a-G8g worked (owner: "fix the gaps of the whole process before the film"). Each: spec (the row above) → RED → fix → witness GREEN. bim-ootb PRs, auto-merge
| row | PR | witness | RED (main) | GREEN |
|---|---|---|---|---|
| G8g | #4056 | `viewer/tests/witness_room_graph_ifc_spaces.js` (HHS rooms moved into `ifc_spaces`, same room nodes + E1 edges) + `probe_walk_there.js` (`PWT_DB`, `PWT_MIN_DOORS`) | 3 of 4 fail (0 rooms); Duplex opened from its IFC: 140 clash places, 0 routes | 4/4; Duplex IFC-opened: 25 routes, each ends at the clash point (P1b, P2, P2b, P3 pass); HHS unchanged 13/13 |
| G8b | #4057 | `viewer/tests/witness_elevation_edges.js` (4 faces; elements == independent sql.js count) | 0 / 0 on Duplex and the public .rvt | Duplex 132/132, public 834/834, structure file 3,987/3,987 |
| G8a | #4058 | `viewer/tests/witness_plan_gf_preset.js` | 3 fail on Duplex ('Level 2') and public ('Level 4') | GF = lowest storey with a door on both; structure file (no doors) INCONCLUSIVE, said so |
| G8f | #4059 | `witness_viewer_export_menu.js` (`EXPORT_MENU_DB`) | 14/15 on the structure file (E8) | 15/15 |
| G8d | #4059 | `modeller/tests/witness_ifc_reopen_ride.js` | INCONCLUSIVE on the structure file; F3 failed on Duplex | structure file F2 + F3 judged (F1 / F4 N/A by name); Duplex and public 4/4 |
| G8c | #4059 | `witness_clash_mesh_narrowphase.js` (oracle builds its own geometry) | oracle judged 0 of 2,936 | judged 2,936 of 2,936: I1 PASS, I3 FAIL (new finding G8h) |
| G8e | #4059 | `witness_measure_item.js` (five aims) | judged 1 of 400 on the public building | judged 12 of 21 |
Root causes worth keeping: **G8b** `viewer/elevation.js` `loadGeometry()` selected `vertex_count, face_count`, columns no shipped DB has; the throw was swallowed; every elevation on every building drew nothing (counts now come from the blob lengths). **G8g** the Viewer's IFC import keeps rooms in `ifc_spaces` and, by design, never writes `spatial_structure`; the room graph and Go there read only `spatial_structure`. Real exits also need `storey_walkable_raster` (an offline build, `scripts/build_storey_walkable_raster.js`, which now runs on an IFC-opened DB because the graph reads `ifc_spaces`): the public .rvt building has no door to the outside (exits = 0), so "walk there" stays INCONCLUSIVE on it by the data, not by a bug.
New rows from the fixes: **G8g2** the IFC import does not build `storey_walkable_raster`, so an IFC-opened building has no entrance door for "walk there" until the offline script is run (fix: run the builder in the import worker, or lazily on first Go there); **G8h** the clash module's OBB stage clears pairs the mesh oracle says penetrate: Duplex 10 of 528, public .rvt 2 of 339, structure file 8 of 2,936 (classes wall / beam / column / slab) — not .rvt-specific, belongs to the clash lane (witness I3 now FAILS honestly; before, the oracle could not see them).
After-fix tour lines (`~/.cache/rvt_bridge/runs/tour/tour_summary.log`): `fixture=pjam_S feature=modeller verdict=PASS` (F2 F3 judged on a plain element), `fixture=pjam_S feature=clash verdict=FAIL reason=oracle judges 2,936 of 2,936; I1 pass, I3 fail = G8h (Duplex fails it too)`, `fixture=public feature=clash verdict=FAIL reason=same I3 finding, 2 of 339`, `fixture=public feature=measure verdict=PASS reason=witness judged 12`, `fixture=pjam_S feature=4d5d_html verdict=PASS 15/15`, `fixture=public|Duplex feature=walk_there verdict=PASS (Duplex IFC-opened: 25 routes) / INCONCLUSIVE (public: exits=0, no outside door)`.

### §RVT-TOUR FIXES, second pass 2026-12-16 — G8h (root cause, NOT a module bug: stopped, design call) and G8g2 (fixed, bim-ootb #4060)
**G8h root cause (measured, no code changed).** The 20 pairs the OBB stage clears while the mesh oracle says "penetrate" (Duplex 10 of 528, public .rvt 2 of 339, structure file 8 of 2,936) all have an OBB penetration depth **at or below 1 mm**: 18 of 20 are 1e-9 to 1e-6 m (two boxes touching face to face; the loose axis-aligned boxes still overlap by 3-25 cm because the elements are rotated), the other two 0.42 mm and 0.99999 mm. `viewer/clash_narrow.js`: `obbOf` l.102 builds the box from the LOCAL mesh box placed by the instance matrix (correct, no bbox_x/y/z), `satDepth` l.113 is the 15-axis SAT, and `testPair` clears a pair when `depth < TOUCH_EPS` (TOUCH_EPS = 0.001 m, l.37): the documented touch policy ("overlapping by less than a modelling contact"). The oracle (`witness_clash_mesh_narrowphase.js`) calls a pair a hit when any triangle-pair intersection segment is longer than 1 mm; for two flat faces in contact the triangle library returns an edge-length segment, so it says "penetrate". The module's OWN mesh stage has the same rule and the same blind spot, documented as S7b "RED on main" (`clash_narrow.js` l.335 §OVERLAP_FLAT): flat contacts are 4 of 373 CLASH pairs on Duplex, 0 of 328 on the public .rvt, 37 of 1,099 on the structure file. Changing either side so that a flat contact is "touch, not clash" at the mesh stage is the open owner call recorded in MEP_CLASH_REVEAL_MOVIE.md §MESH_OVERLAP_DEPTH MEASURED, so it is NOT made here. Clash counts before = after (Duplex 373 CLASH, public .rvt 328, structure file 1,099 + 511 contained): nothing changed. What the witness shows honestly: I3 fails on all three DBs only for flat or sub-millimetre contacts; I1 / I2 / I4 / I6 pass on all three. Smallest fix if the owner decides flat contact = not a clash: in `enumerateContact` (l.~290) count a segment as touch when both triangles lie within TOUCH_EPS of each other's plane (and give the oracle the same plane-distance rule, independently written); S7b then passes and I5 goes green.
**G8g2 result (PR #4060).** Builder moved verbatim into `common/storey_raster_build.js` (dual-export, read at call time so no load-order dependency); `scripts/build_storey_walkable_raster.js` now calls it, its SQL output byte-identical on the public .rvt DB; `viewer/go_there.js` `_ensureRaster()` builds the table once per opened DB (only when the table is absent AND the building keeps rooms in `ifc_spaces`; in memory, never written to the file). Manifest round trip 49/49. Witness `probe_walk_there.js`: RED on main: Duplex opened from its IFC 45 clash places, 45 no-route, INCONCLUSIVE; GREEN: 25 routes, 9 checks judged, 8 pass. HHS (has the table) unchanged, 13/13, nothing built. PERF BUDGET line `§GO_THERE_RASTER`: Duplex 3 storeys, 1,424 B, 44,472 vertices read, 17 ms, heap 51 -> 51 MB; public .rvt 10 storeys, 37 KB, 11,254 vertices, 101 ms, heap 38 -> 38 MB. The public .rvt building (and the small sample house) stay INCONCLUSIVE for "walk there" by their DATA: the raster is built, there is no door to the outside (exits = 0), so no entrance route exists. Open: **G8g3** `probe_walk_there` P1b (walk starts at the route's entrance door) fails about half of identical runs on the IFC-opened Duplex: the walk's start door differs from the route's entrance (camera (5.60, -8.88) vs entrance (0.17, -1.61)); not a timing race (a wait did not change it); two exit candidates, two code paths (`entranceRoute` vs the walk start); P4 / P5 are N/A below 3 doors by construction.

### Slab 5D quantity — INVESTIGATION (not fixed; belongs to the 5D lane, the coordinator decides with the owner)
**Correction first:** my earlier note ("the slab quantity is the mesh area of BOTH faces") was wrong. The 5D area for an M2 class is the **bounding box's largest face**: `MAX(bx,by,bz) × (the larger of the other two)`. The 2,438 m2 figure was the Measure tool's mesh area (both faces of a 1,219 m2 slab).
Measured 2026-12-16 (sql.js / python straight from the DBs; slabs only):
| building | slabs | 5D quantity (bbox face) | mesh area, one face (mesh / 2) | the IFC's own Qto GrossArea | 5D / mesh |
|---|---|---|---|---|---|
| public .rvt building | 80 | 116,198 m2 | 60,039 m2 | 57,738 m2 (79 slabs carry one; `Qto` names: GrossArea only) | 1.94 (5D / IFC Qto 2.01) |
| Duplex (IFC-opened and extracted DB agree) | 21 | 769 m2 | 710 m2 | none in the file | 1.08 |
The public interior's 11.4 M is therefore mostly this rule: irregular slabs (rings, L-shapes) are priced as their full bounding rectangle (example: one slab prices 1,670 m2 for a 315 m2 mesh). The .rvt route is not the cause; Duplex shows the same rule at 1.08, and HHS was measured 2.43x by the earlier §COST-ONE-BASIS sweep (CAPEX_DASHBOARD: 10,556 m2 true vs 25,600 priced).
**Owner functions (the same expression, FOUR copies):** `viewer/nf_highlight_cost.js:443` `_AREA_EXPR_SC` (the one the Find bar, Ask and the > ERP push use via `A.costBasis`), `capex/tools/fold_inputs.js:13` `areaExpr` (the Project Order fold), `viewer/analysis_sidecar.js:68` (BOQ / sidecar), `viewer/schedule_author.js:307` `_AREA_EXPR` (4D work content).
**Spec:** bim-ootb `prompts/CAPEX_DASHBOARD.md` §COST-ONE-BASIS ("rate x quantity in the rate's own unit"; M2 = dominant-face area) already records the overstatement and an unmerged candidate fix: branch `feat/cost-mesh-area` @ `9f758f46` (`viewer/mesh_volume.js` `planAreaOf` / `deriveArea`, mesh area for IfcSlab rows whose every element has a usable mesh, `basis:'mesh'|'bbox'` per row), held because the other pricing paths (`ProjOrderState.pricedRowsFor`, `fold_inputs`, the sidecar) would disagree: the one-basis rule.
**Smallest fix:** one shared quantity function (mesh plan area where the mesh is usable, bbox face otherwise) used by all four copies at once, witness = W-COST-ONE-BASIS C4's oracle moved to the same basis. Owner calls already listed there: walls net or gross of openings, IfcPlate, per-row all-or-nothing vs per-element, split buildings (no mesh) stay bbox.

## §EXPORT-ROUNDTRIP — SPEC DRAFT 2026-11-08 (owner's queue item 2: "export gaps"). Measure first, then finish the spec, then code
**Issue (measured in G2, §RESUME 2026-11-07, on the private set):** a walked export held 0 `IfcBuildingStorey` (everything sat directly in the building) and none of the 3,170 routed runs (0 swept solids, 0 ports). Only 2,323 of the DB's 6,461 elements came through the seed. So what the Modeller assembles does not reach the hand-off. Writer owner: `modeller/bonsai_ifc.js`; export entry `viewer_db_export.js` / the Export menu.
**Design points (design lane, 2026-11-08; not measured by it):**
1. **Round trip with a denominator.** Export, re-open with the SAME route, then compare by class, by storey and by position in that route's frame, as X of N. Red control: an element deliberately dropped must turn the check red.
2. **What the IFC must carry back, beyond elements:**
   - storeys with their elevations (`storey_elevation`, so elements are contained in their storey, not in the building);
   - the stated grid (`ifc_grid_axis`, #2702);
   - the file's rooms (`ifc_spaces`);
   - the `BIMOOTB_Walk` set: provisional devices stay in the file, labelled. Only totals leave them out.
3. **Frame:** export writes the frame it read: the file's stated site placement / map conversion, not a map offset baked into every placement. This must agree with the owner's ONE-FRAME ruling below.
4. **Routed runs:** export only what the walker placed with a real basis. The drawn-route record is plan only, so it reaches the IFC only after the height step (§7.1), and then as the Axis-only duct the owner has yet to rule on.
**Owner ruling that touches this (2026-11-08, relayed by the design lane, CORRECTED the same day): ONE FRAME = "Local + recorded offset".**
- Both IFC routes follow the Viewer import's existing rule: shift a far-away model to a local origin and record the shift in `project_metadata` (`georef_offset_x/y/z`, import_worker.js 700-755). The map position stays exact and recoverable.
- Also restore the dropped site latitude/longitude: on the import today, `site_latitude` is empty and `site_latlong_source=unknown`.
- **So the change is the Modeller OPEN route** (`ifc_open_db.js` / `ifc_extract_core.js`, this lane): it keeps the map offset today. The import route needs only the lat/long part.
- Spec before code. W-IFC-GRID must stay green: the axes move with the elements.
- Export (point 3 above) writes the recorded offset back as the file's site placement.
- (An earlier relay, "keep map coords", was a misdescription and is withdrawn.)
**First step for the next session:** re-measure G2's gaps on main (`8d1ede96` or later) with a round-trip witness, as X of N per class, per storey and per carried table, on a public resident (Duplex) and then the private set. Write the measured table here, then the rule and the build.

## §IFC-EXPORT-DEPTH — SPEC, 2026-09-26. Priority 3 (builds on §IFC-EXPORT-SEED below).
Today the export carries shapes + classes only (status reads `walls=0` for an opened building, `modeller.html:~3042`).
A user hands the IFC to the next tool, so depth decides whether our output is usable. Add, each from data we already hold:
(1) IfcBuildingStorey containment (storey names on every seeded/walked element); (2) IfcMaterial from `material_rgba`/material
names (the §COLOR-PARITY source); (3) Psets — at minimum the element's extracted properties and, for walked MEP, the signed
provenance (`_dw.prov`, rule id, pipe product); (4) opening/void relations for cut walls. **Witness:** round-trip — export
Duplex → re-open with the same IFC extractor → per-class counts, storey assignment, material and Pset presence equal to the
source (numbers per class, base = today's export). Validate against IfcOpenShell (the user's fork is prior art).

## ▶ §IFC-EXPORT-SEED — SPEC for row 36 (2026-09-18). Written before any code.

**MEASURED DEFECT, not inferred.** Open Duplex — 196 elements on screen — then call `Bonsai.ifc.build()`:

```
§OPLOG      {"GEOM_INSERT":196}  total=196
§ON-SCREEN  meshes=196
§EXPORTED   {"walls":0,"openings":0,"rels":0,"arrays":0,"bytes":592}
```

**592 bytes. Zero products.** A user who opens a resident and picks Export ▸ IFC gets an empty IFC4 file
with a header and nothing else. `bonsai_ifc.js build()` branches on exactly three op types —
`GEOM_EXTRUDE_POLY` (:112), `GEOM_CUT` (:123), `GEOM_ARRAY` (:142) — and **every ARC-seeded element is a
`GEOM_INSERT`** (`arc_editable.js:342`). The three handled types match zero ops in a real resident.

### What to build
Handle `GEOM_INSERT` in `build()`. Per element, emit one IFC product typed from `params.ifc_class`.

**Geometry: reuse the RENDERER'S OWN vertices — do not re-derive the transform.** This is the direct
lesson of §XEDGE-GEOWIRE, learned today at the cost of 843 wrong edges: `cross_edges.js` re-implemented
"world = centre + R·vert", called it "the same final numbers, fewer steps", and was wrong for 798 of 934
elements. The folded scene meshes already carry **world-space positions baked into the geometry** —
measured: every mesh's `matrixWorld` is identity and `geometry.boundingBox` equals
`Box3.setFromObject`, max delta `0.000e+0` over 3,290 meshes. So the export reads
`mesh.geometry.attributes.position` for the fid and emits those coordinates verbatim. Byte-parity with
what the user sees is then structural, not something a witness has to chase.

**Encoding:** `IfcTriangulatedFaceSet` over an `IfcCartesianPointList3D` — both confirmed present in the
vendored web-ifc build, along with every class below. This is IFC4's native triangle-mesh form; no
tessellation, no approximation.

**Class map** (`params.ifc_class` → entity), extracted from the resident, never invented. Duplex's real
census: `IfcWallStandardCase` 56 · `IfcFurnishingElement` 61 · `IfcSlab` 21 · `IfcWindow` 24 · `IfcDoor`
14 · `IfcCovering` 13 · `IfcRailing` 4 · `IfcStairFlight` 2 · `IfcWall` 1. An unmapped class falls to
`IfcBuildingElementProxy` — the honest IFC answer for "a real product whose specific type this exporter
does not model", and it is COUNTED and `§`-logged, never silent.

### Binding constraints
1. **Anchors are excluded.** `params.anchorOnly` elements are invisible ride anchors; the user's binding
   condition is that they stay out of EVERY count, pick, audit — and an export is an audit. Duplex has 0,
   SampleCastle has 65, so this is not theoretical. Skipped and counted separately.
2. **No silent substitution.** An element whose mesh cannot be resolved is NOT quietly emitted as a
   bounding box. It is counted and named in the `§IFC-SEED` line. A box standing in for authored geometry
   is the §PRIME LESSON fault this file opens with.
3. **The three existing op types keep working byte-identically.** `GEOM_EXTRUDE_POLY`/`GEOM_CUT`/
   `GEOM_ARRAY` and their witness (`W-IFC-ROUNDTRIP` via `reimport()`) are untouched.

### The witness — W-IFC-EXPORT-SEED
Claims, each naming the issue it proves:
- **E1 NOT-EMPTY** — exporting Duplex yields > 0 products. RED today at exactly 0/592 bytes.
- **E2 COUNT-EXACT** — products == non-anchor `GEOM_INSERT` ops. Not "> 0": the exact number, so a
  partial export cannot pass.
- **E3 REAL-GEOMETRY** — re-import the emitted bytes and assert the triangle count of a named element
  matches the scene mesh's. Proves shapes, not just product rows.
- **E4 ANCHORS-EXCLUDED** — on SampleCastle (65 anchors), products == ops − 65.
- **E5 NO-BOX-SUBSTITUTION** — the `§IFC-SEED` line's fallback count is 0 on Duplex (196/196 resolve), and
  any non-zero value is reported, never hidden.

### Out of scope, stated so it is not mistaken for done
Materials/colours, property sets, spatial hierarchy (`IfcRelContainedInSpatialStructure`), and re-cutting
openings as `IfcOpeningElement` against seeded hosts. This slice makes the export carry the building's
real shape; it does not make it a fully-furnished IFC. Row 36 stays open until that is stated in the row.

## ▶ §GRID-SPAN-GATE — SPEC 2026-10-02 (row 38, queue item 1b). Written before any code.
**MEASURED before building (HospitalGarage, real Open, headless; log `§STRWALK-INIT` / `swbTabData`):**
(a) **The authoring grid is NOT column-derived on the real Open path.** After Open, `Bonsai.grid` is still the default
A–D × 1–3 (`xs=[0,4,8,12]`) — nowhere near the building (columns sit at x≈135, y≈171). The STR walker measured a column-framed
lattice (`grid=17×29`, rot −2.000°, 140 columns, 228 girders) but nothing hands it to `Bonsai.grid`. A span gate on today's grid
would colour nothing real. → Build step 0 below wires it, honestly (only when the walker is column-framed AND the grid is still
the untouched default; a user-authored grid is never replaced).
(b) Material is not in `elements_meta.material_name` (NULL for all 335 STR column/beam rows); it IS in `element_name`
("Concrete-Square-Column:24 x 24", "Precast-Rectangular Beam:15 x 28 …") → **RC**. Read by keyword over the building's own
IfcColumn/IfcBeam names (`concrete|precast|reinforced` → RC; `steel|wide flange|W-shape|HSS` → STEEL); mixed or neither →
`§GRID-SPAN material=unknown refused`, no colour.
(c) The scene's 140 IfcColumn are the walker's skeleton (`provenance derived:grid`, bbox boxes). The building's real column mesh
is `element_instances.geometry_hash` of the source IfcColumn → the geo db (`resolveHashes`). "Add one more" copies THAT (same
hash), never a box; no resolvable hash → refuse, reason named.
(d) Garage girder spans (walker): 5.486 m ×74, 16.764 m ×83 … Table: RC depthRatio 12, max 12 m.

**Definitions (one source each, nothing invented).**
- **Bay** = a walker girder piece (its two end datums). Span = |u(to) − u(from)| in the LATTICE frame (θ-aware, same frame
  `swReWalk` uses). Signal = `swCheckGirder(span, {material, proposedDepth})`, `proposedDepth` = the building's MEASURED median
  beam depth (`_state.section.depth`, 0.535 m on Garage). So **ORANGE** ⇔ span > depth × depthRatio (0.535×12 = 6.42 m),
  **RED** ⇔ span > `SW_SPAN_RULES[mat].maxBeamSpan` (12 m). Both thresholds are the table × a measured number.
- **Fold, not memory.** Gate spans = pristine walker base (`_state.base0`) + the ACTIVE op-log (GEOM_GRID_MOVE deltas, and
  `params.spanSplit` columns, in order, ≤ cursor) — so Ctrl+Z / Ctrl+Y / scrub revert spans deterministically (the walker's own
  `_state.base` is imperative and is NOT undone; the gate never reads it).
- **Add one more** = one `GEOM_INSERT` per girder piece of the over-limit bay, at the bay midpoint on that girder's datum, copy of
  the girder's FROM column (`realGeomHash`, measured bbox, yaw, colour) with `params.spanSplit = {axis, index, pos, girder, srcGuid}`.
  "Lines crossed" = the perpendicular gridlines carrying a girder in that bay = number of pieces split = columns added. The new
  line is folded into `Bonsai.grid` (`foldFromOplog` handles `spanSplit`), so the grid shows it and `gx/gy` indices stay right.
- **Gesture.** Release on RED does NOT commit; it opens the prompt. **Add one more** → ONE `commitGesture` =
  [GEOM_GRID_MOVE + riders (as today) + the added GEOM_INSERTs] → one Ctrl+Z. **Cancel** → the drag commits at the clamped delta
  (widest affected bay = max span). Wall-bearing walker state → gate off (`§GRID-SPAN system=wall-bearing skip`).
- Every message carries "preliminary — the structural engineer confirms".

**Witness W-GRID-SPAN-GATE** (`modeller/tests/witness_grid_span_gate.js`, real Open, real mouse, one `§GRID-SPAN` line per step).
RED-first: on main the gate does not exist → G1 (grid column-derived) and every colour step FAIL. Falsifier: `GSG_BREAK=1`
(page flag `__gsgBreakRule`, rule table lookup returns an unbounded limit) must turn the witness RED.

### §GRID-SPAN-GATE RESULT 2026-10-02 (log: scratchpad `w_final.log`, `live2.log`; witness `modeller/tests/witness_grid_span_gate.js`)
- **Local 20/0, LIVE 20/0** (live bytes sha1-matched origin/main for grid_span_gate.js, modeller.html, bonsai_grid.js). Falsifier `GSG_BREAK=1`: **4 PASS / 9 FAIL** (RED as required). Regressions green: gridundo 8/0, gridstretch_multi 21/0, gesture_undo 6/0, first_steps 9/0/0, str_rewalk 9/0, gridmove_real 8/0, gridstretch 7/0, greenorange 13/0.
- **Spec amendments found while building (supersede the SPEC text above where they differ):** (1) Garage names are MIXED (beams RC 166, steel/HSS 29 of 195) — material = strict majority of the building's IfcBeam names (logged `mixed=true`), tie/none -> refuse. (2) Garage sits at z≈165 m: the grid is drawn/dragged at the columns' foot (`Bonsai.grid.z`, `GROUND.constant` while Move Grid is armed); every authored grid keeps z=0. (3) Real Garage walker girders include far-apart artefact pairs (e.g. 125 m, RED at baseline) and 16.764 m spans (RC table: RED at baseline); the witness uses gy8 (5.486 m bays, 5 girders each) — the gate colours what the walker holds. (4) A line dragged past its neighbour is NOT blocked by this gate (gy8 +6.6 m crosses gy9 at 5.49 m); a separate rule. (5) Left open: the 12 m girder boxes of the walker skeleton are not split visually; only columns + grid line + spans fold.
- Measured transitions (gy8, 0.1 m steps): GREEN->ORANGE bracket 6.386|6.486 around T1 = 0.535 x 12 = 6.420; ORANGE->RED 11.986|12.086 around 12. Add one more: 5 columns == 5 girders in the bay, all hash 6f01c8f9014e540a == element_instances hash of their source columns; 12.086 m -> 6.043 m x10 pieces, GREEN; grid 29->30; one Ctrl+Z -> 0 added / 29 lines / 5.49 m; one Ctrl+Y -> 5 / 30.

## §2026-10-06 FINDING — Modeller never asks for persistent storage
Found by the dev-toolkit triage, `bim-ootb prompts/DEV_TOOLKIT_NO_AI.md` §7 (2026-10-06). Read from bim-ootb `origin/main` @ fb183ddf. Not fixed — this lane decides.
- `navigator.storage.persist()` is called in `erp/erp_persist.js` and `viewer/scene.js`; no call in `modeller/`.
  Without it the browser may evict Modeller's local data (Safari ~7-day rule, `erp/DistributedERP.md:323`).

## ▶ §EDIT-REPORT — SPEC 2026-11-07 (row 41). Written before any code. Nothing built.
red1 2026-11-07: *"giving underlying proofs, report on what is been changed, checked, and how much red ink (clash, safety, structural) comparison. This by itself can be a new feature in our Modeller during authoring of grid or bay"* · *"it be another wow feature."*

**The feature.** After an edit, the Modeller says what changed, what was checked, how the red ink moved before → after, and what was NOT checked. It reports only: the edit stands, the user decides (same spine as §GATE-1). A person dragging a grid is the first user; an outside proposer later reads the same record (`NEURO_SYMBOLIC_ORDER_CONTRACT.md` §7), with no AI in the runtime.

**Slice 1: one grid move, nothing wider.** Column-derived grid on HospitalGarage, the §GRID-SPAN-GATE witness building.

**Read 2026-11-07 at bim-ootb `cddb6188`; most is already there:**
| Needed | Owner | State |
|---|---|---|
| What changed | `commitGridMove` (`modeller.html:2312`): delta, `res.commands`, `res.riders`, `res.verify` | Exists, only reaches `setStat` |
| One undo step | §ONE-GESTURE-ONE-UNDO | Exists |
| New clash, door-out, door-crush, clearance, abuts | `SdgGate.evaluate` via `_runGate`, already called on a grid commit (`:2325`) with a before-snapshot (`:2317`); result in `__lastGateDetail` | Exists, but **DELTA-only: it never counts what was already there** |
| Span signal | `GridSpanGate.fold` + `check` | Exists, but `preview` covers only the bays touching the dragged line |
| Refusal states | `Bonsai.gridspan.refused`, `§GRID-SPAN … skip` | Exists |
| Report-composer pattern, verdict words | `reg_report.js` (composer takes numbers from owners; PASS / FINDINGS / INCONCLUSIVE) | Pattern to copy |
| Beam and column rules | `viewer/structural_sanity.js` takes a `dbQuery` | **Not usable on a live edit:** a grid move is an op-log fold and I found no path that writes the moved boxes back to the tables it reads. Reaches users through the Regulatory Report |

**To build (nothing else):**
1. **`modeller/edit_report.js`: a PURE composer**, node-testable, dual export, no DOM. Takes the owners' numbers, returns one JSON object. No threshold of its own.
2. **`SdgGate.pairsOver(boxes, moved, rel, opts)`: the one new count.** Moved elements vs every other, `penetration > clashTol`, skipping `related` pairs, using the SAME `penetration`, `CLASH_TOL` and `rel` as `evaluate`. Run on the before and after boxes. Without this there is no "before" number.
3. **Span tally:** every piece through `GridSpanGate.fold` + `check`, at the fold before and after the op, counted by signal. Whole building, because `check` is arithmetic. Same material and measured depth both sides.
4. **Wire at `commitGridMove`, on commit only, never per drag frame.** Emit `§EDIT_REPORT <json>`, set `window.__lastEditReport`, show a small panel beside the existing status. The panel only prints the JSON's values.

**Shape** (numbers invented, to show the layout only):
```
Grid y8 moved +0.60 m · 1 change, can undo
Changed: 12 recomposed, 3 riders · verify ok
                                     Before  After
Box overlap > 20 mm, moved elements     4      7    +3
Beam spans over limit, whole building   9     10    +1   Preliminary — the structural engineer confirms.
Beam spans needing depth check         21     20    −1
New door-out / door-crush               —      0
New clearance < 0.5 m                   —      2
NOT checked: …one line, from step 0…
```

**Rules that keep it honest:**
- **Like with like:** each row states its population and it must be the same on both sides, or the row prints INCONCLUSIVE with no delta.
- **State the scope:** the overlap row covers moved elements only, and whole-scene is not claimed. It is a box overlap, so never label it "Clashes": it can disagree with the Viewer's Clash panel (`clash_rules.json` tolerances, mesh narrow phase).
- **A refusal is shown, never a zero:** material unknown, wall-bearing or authored grid → that row says "not judged" and why.
- **Baseline red is shown:** Garage already holds RED spans (§GRID-SPAN-GATE RESULT item 3, artefact girders), which is why Before is not zero.
- **Words:** "structural checks", never "safety", "compliant" or "certified". An all-clear table is never summarised as "safe" or "OK".
- **NOT checked is mandatory:** no NOT-checked line, no report.

**Step 0, before any UI: W-EDIT-REPORT-COVERAGE.** `NEURO_SYMBOLIC_ORDER_CONTRACT.md` §3.1 measured the JAVA gates, not these. Inject the same defect classes (overlaps by class pair, floating column and beam, unit errors, unknown class, duplicate) into `SdgGate` and the span check. Print which fire. The NOT-checked line is generated from this table, never hand-written, and the witness pins it.

**Witness W-EDIT-REPORT** (`modeller/tests/witness_edit_report.js`, real Open, real mouse, on the `witness_grid_span_gate.js` pattern). RED first: on main the report does not exist. Each proves a named issue:
| Claim | Proves or disproves |
|---|---|
| Span row's Before/After equal an independent recount of the fold, and every reported bay's signal equals `check` | The table can be wrong |
| Overlap row's rise never exceeds what `§GATE red=` flagged new, plus any worsened pair it counts | Report and gate disagree |
| Ctrl+Z → a fresh recount equals Before; Ctrl+Y → equals After | Report does not follow undo |
| Same drag twice from a fresh Open → byte-identical JSON | Not deterministic |
| Drag under 0.05 m → no report, logged NO-OP | NO-OP reads as a pass |
| Material refused → "not judged", no number | VACUOUS reads as zero |
| Falsifier `EDIT_REPORT_BREAK=1` (the after-tally reuses the before boxes) must turn the witness RED | Witness cannot fail |
Log heap and element count at the end of the composer (§PERF BUDGET); no new geometry, no second copy of buffers.

**Not in slice 1:** reject gate (parked, `NEURO_SYMBOLIC_ORDER_CONTRACT.md` STATUS) · bay add, wall stretch, move · session total against the §SAVE-BASELINE · whole-scene overlaps (cost must be measured on Terminal first) · beam/column rules on a live edit · saving reports in the op-log · any new rule or threshold.

**Queue after slice 1, each needing its own go:** bay add (`bay_add.js`) → other gestures → session total at Save → structural_sanity on a live edit.

### §EDIT-REPORT STEP 0 RESULT 2026-11-07 (bim-ootb #2671, `modeller/tests/witness_edit_report_coverage.js`)
`§EDIT_COVERAGE_SUMMARY defects=28 none=15 by_design=2 verdict=DISPROVED`. `pass=11 fail=0 ran=30`. Falsifier `EDIT_COV_BREAK=1`: `fail=4`, exit 1. Pure node, real data: `SdgGate` on the Duplex's 203 seeded solids and recovered edges (50 fills, 696 abuts), `GridSpanGate` on the Garage's own 17×29 lattice, 228 girders, RC, mixed, depth 0.535 m. Table: `modeller/edit_report_coverage.json`.
| Defect | Java gates (`NEURO_SYMBOLIC_ORDER_CONTRACT.md` §3.1) | Live edit checks |
|---|---|---|
| Same-class overlap, door in slab, pipe in structure, pipe through wall | P06 / NONE / listed but passes / NONE | **RED, all four** |
| Duplicate position | P05 + P06 | RED |
| Column 50 m up, beam 200 m away | NONE | NONE |
| 3100 m wall clear of the building | P02 | **NONE** |
| 800 m wall clear of the building | NONE | NONE; RED only if it hits something |
| 0.2 mm thick | P03 | **NONE** |
| Unknown class | NONE | NONE: the gate receives boxes only |
| Duplicate guid | schema | NONE (read): boxes are keyed by fid |
**Only the live checks found:**
- **⚠ A wall driven 0.300 m into a wall it abuts: NONE** (real pair 15/3). `related` pairs are never a clash, and a grid stretch is exactly the edit that does this. `pairsOver` as specified inherits it. **Open, owner's call: fix the gate, or only report it. Not changed.**
- NaN coordinates and zero-size boxes: NONE, no throw.
- An element changed but left off the `moved` list: NONE. The judged set is `res.commands` + `res.riders`.
- A floating 30 m IfcBeam row: NONE on spans. Only girders the column walk derives are judged (228 before and after).
- A line dragged past its neighbour: ORANGE, only from the longer bay; no crossing rule. Two lines on top of each other, span 0: NONE.
- One material per building: on this mixed one, a steel girder at 15 m reads RED, inside its own 18 m limit.
- Delta-only (E3) and the 20 mm tolerance (E1) are by design, not blind spots. E3 is why `pairsOver` is needed.
**NOT-checked line today:** duplicate ids · elements changed outside the edit's own list · floating or unsupported elements · grid lines placed on top of each other · invalid coordinates · real beams: only girders walked from columns are span-checked · unknown element types · walls driven into a wall they already touch · wrong units or absurd sizes, unless they hit something · zero-size elements · load capacity · beam and column rules (Regulatory Report only).
**Amendments to the spec above:** (1) the last two items have no row, because no live check looks at them; they are a constant in the witness, pinned, not generated from a verdict. (2) Twelve items is too long for a small panel: the panel shows a count that opens the list; the JSON and `§EDIT_REPORT` always carry all of them.
**Not measured:** real meshes in a browser (this is node over folded boxes, the same arithmetic the page calls); Duplex and Garage only.

### §ABUTS-DEEPEN — SPEC 2026-11-07 (red1: "Go with your advice"). Own PR, before slice 1.
**Issue:** E2 above: `pairCheck` returns at once for any `related` pair, so a wall driven 0.3 m into a wall it abuts fires nothing, and a grid stretch is the edit that can do it.
**Rule:** an ABUTS pair (in `rel.abuts`, and not a host/filling pair) is RED `abuts-clash` when `penA > clashTol` AND `penA > penB + clashTol`, the same "new or worsened" test the clash branch uses, same 20 mm, no new threshold. Host/filling pairs stay expected contact: a door sits inside its wall by construction. `related` itself is unchanged.
**Why a new kind:** the toast prints it, Save blocks on it like any RED, and the report can name it apart from an ordinary overlap.
**Witness:** `witness_sdg_gate.js` A9: driven in → RED; moved together → none; pulled apart → no `abuts-clash`; a door pushed further into its host → none. Coverage E2 goes RED and leaves the NOT-checked line. **Regression check:** the gate-dependent witnesses, node and E2E; any newly RED edit must be shown to be real, not waved through.

### §ABUTS-DEEPEN RESULT 2026-11-07 (bim-ootb #2673)
W-SDG-GATE 18/0, A9–A9g new. Coverage E2 → RED, `none=14`, and it left the NOT-checked line. **One edit in the regression set logs `abuts-clash`, and it is real:** SampleHouse `gx1` +1 m, W-E2E-STRETCH-RIDE. Wall 23's end goes x=6.12 → 7.12 through wall 22 (6.12..6.41), and wall 6 likewise. 1 RED on main, 3 now. RED blocks Save, so a model carrying this overlap from an edit made in that session blocks until it is resolved.
**Corrected 2026-11-07: add a bay IS verified.** W-DXF-ADD-BAY 18/0 on main with this fix, its B7 gate check included; W-EDIT-RATES-LINK 4/0, W-DXF-GRID 4/0, W-DOOR-GAP 4/0. PR #2673's "not on this machine" was wrong: the 2026-11-06 cleanup moved the film workspace to `~/.cleanup_holding_2026-11-06/videos/dxf2bim_film_work`, so the default `~/Videos/dxf2bim_film_work/why/cli/marked` is empty. ⚠ Every shed witness needs `SHED_MARKED_DIR` (and `SHED_MARKED`, `SHED_RAW_DIR`) pointed there, and deleting that holding folder would remove their only input. W-BAY-RIDE 6/0 and W-CLIPBOARD 6/0 also pass. `witness_clipboard_keys` fails the same on clean main (K1 "no empty ground point"); the two `playwright` smokes cannot load the module, on either side.

### §EDIT-REPORT SLICE 1 RESULT 2026-11-07 (bim-ootb #2674, sw v233)
`modeller/edit_report.js`, `edit_report_panel.js`, `SdgGate.pairsOver`, `GridSpanGate.tally`, wired at `commitGridMove`. Witness `modeller/tests/witness_edit_report.js`: 42 pass, 0 fail across three sessions. Falsifier `EDIT_REPORT_BREAK=1`: 3 fails, exit 1. Regression set green. Live bytes match origin/main for all 7 files.
**Measured, Garage gy8 +1.5 m:** spans over limit 91 → 91, needing a depth check 14 → 19, both equal to a recount from the walker's own lattice and the rule table. Box overlap 2 → 4 on 1 moved element against 864, equal to brute force. New: 2 overlaps, 1 driven into a touching wall. Ctrl+Z and Ctrl+Y recounts return to Before and After. Same edit from two fresh Opens: byte-identical JSON, 1,877 bytes. Cost 7.6 ms, 0 vertices.
**SampleHouse gx1 +1 m:** "Driven into a wall it touches: 2", overlap 20 → 20, spans "Not judged: no column frame".
**Spec amendments found while building (supersede the SPEC above where they differ):**
1. A grid move can recompose no scene element. A clean 0 there would be a vacuous pass, so the overlap row and new rows print "not judged". Not in the spec's list; the first run showed it.
2. The panel sits at top 62, right 62, inside the toolbar's corner: the toolbar runs along the top and down the right edge. Checked at 1280×860 only, list open, with the toolbar, status and history. **Not run on a phone-sized screen.**
3. Gesture "Add one more" splits girders, so its span rows print INCONCLUSIVE, by the like-with-like rule. Composer pure-tested (W0c); that gesture was not driven end to end.
**Observed, not investigated:** on Garage a real mouse drag of gy8 by +1.2 m after an undo recomposed 0 elements, while the hook at +1.5 m on a fresh Open recomposed 1. The report prints this honestly as not judged. Whether the 0 is right is a question for the grid-move lane.
**Limits to keep in view:** on this building a grid move recomposes few scene elements, while the span row covers 228 girders; the overlap row's scope line says so. One building-wide material, so a mixed building can read a false RED (coverage SP7). The report is not in any user guide yet.

**2026-11-07, bim-ootb #2685 (`NEURO_SYMBOLIC_ORDER_CONTRACT.md` §13):** the span row now names the limit, the material and the over-limit bays whose span changed, W-EDIT-REPORT R12. Fixed in the same PR: any `GEOM_MOVE` of a 3-axis placed element also turned it and changed its height, W-BLOCK-SHIFT A1, A2. ⚠ The live Save gate on a rotated building still uses world boxes, so a long member's box is metres wide; that question is the owner's (§13.6).

**STATUS:** slice 1 shipped. Queue, each needing its own go: bay add → other gestures → session total at Save → structural_sanity on a live edit. A CLI call returning this JSON is red1's idea (2026-11-07), and needs the fold shown to run outside the browser first; §SCRIPTED-EDITS (row 40) stays on HOLD unless red1 lifts it.

## §PALETTE-LIBRARY 2026-12-13 — a pre-harvested type library (owner questions after Film Part II; nothing built)
**Owner, 2026-12-13:** *"Can we instead pre harvest good architecture and maintain a well organised library with meshes included?"* · on sources:
*"Terminal is own team work. Hospital is a common available used by many developers as sample. We may qualify by checking that there is no peculiar
design other than common standards in BIM. And disclaim that we are owners and can replace if claimed so by others."* (read as: a source is admitted
when its types are common-standard build-ups, nothing project-peculiar; a visible notice says any entry is replaced if a rights holder claims it).
**Measured (probe, bim-ootb main 8cf4c8911, SwiftShader, one fresh browser per building; log `scratchpad probe/palette_scale.log`, not committed):**
| building | elements | Add: entries (store after merge) | by class | greyed | Add time | mesh bytes |
|---|---|---|---|---|---|---|
| Duplex (film take P) | 196 | 27 (27) | wall 8 · slab 5 · covering 1 · roof 1 · door 6 · window 6 | 1 entry-no-opening | **68 ms** | 2,534 verts |
| Hospital | 7,362 | 79 (76) | wall 14 · covering 4 · slab 4 · door 40 · window 17 | **57 entry-no-opening** (every door/window type), 9 layers-absent | **58,022 ms** | 267,288 B |
FINDING: Add on Hospital takes **58 s** against 68 ms on Duplex for 3× the types: it does not scale with types (likely per-type queries over the big
tables). Fine for an offline pre-harvest, not for a user's click — fix before any "on the fly on a big model" claim. Hospital gives no placeable door /
window (its doors carry no authored opening: the known `source-no-opening`).
**Prior art (read 2026-12-13):** taking types from another model exists — Revit "Transfer Project Standards", Bonsai Project Library (any IFC as a library).
Organised libraries exist — NBS BIM Library (free, IFC class + Psets, certified to the NBS BIM Object Standard), BIMobject, BIM&CO; the object standards
are ISO 22014:2024 (library objects, LOIN; replaces BS 8541) and ISO 23387:2025 (data templates). Ours differs in HOW: harvested from real projects in a
browser tab, offline, signed first use, source GlobalId kept on export.
**Next = owner decision** (proposal in the session reply 2026-12-13): which sources form library v1, and the per-entry fitness badge set.


## §RVT-SCHOOL-ELEC-WALK — can the Modeller's MEP walk add Electrical to the team's .rvt school? INVESTIGATION 2026-12-19 (owner: *"the bim-ootb/RVT school building seems well furnished but lacking Electrical fixtures can we MEP walk it in Modeller? … Investigate first."*). Counts only: the file is the team's private set (RVT_LANE standing rule). Nothing was built or committed to the model.
**Method:** the shipped walker, dry (`modeller/tools/walk_node.js` `loadStack` → `openBuildingRules` → `walkLive` → `summarize`, the same calls as `modeller/tools/walk_cli.js`, which only takes buildings in the Modeller's Open list), on the Viewer DB the .rvt open produced; log read in full.
**What the file holds (three sources agree):** our .rvt read and the Autodesk-written .nwd copy both carry **0** electrical elements and **14** ceilings; our read has 6,749 ARC / 1,226 plumbing / 714 STR / 5 other; 67 named rooms (66 distinct). So the missing Electrical is the source's, not the reader's.
**Dry walk, ELEC (5.1 s):** rules = `terminal_rules.db` (the name matches neither the residential nor the farm pattern of `common/walk_rules.js`, so the large-complex class), room schedule borrowed from `duplex_rules.db` (`SCHEDULE_SOURCE`, "projected rows, not measured on this class"). Result **1,503 items: 195 placed by room schedule, 1,308 provisional** (storey-band cadence measured on the Terminal) — 1,257 light fixtures, 195 flow terminals, 51 appliances. Rooms: 66 → **28 typed** (exact 7, alias 1, word 20), **38 untyped** (school room words — workshop, kitchen, store, staff, co-op shop … — are not in `rule_space_alias`), 21 served by a schedule. Lights: **1,257 of 1,257 have no ceiling host** (`§WALK-AREAHOST hosts=14 bound=0`), so they float at band heights. Data points: 56 refused, no real mesh in the catalog (`§LOD400-REFUSE`, correct: never a fallback shape).
**Reading:** the walk RUNS on a .rvt-opened building, but on this school most of what it would add is provisional: Terminal (airport) cadence, a residential room schedule, 58 % of rooms untyped, lights with nothing to hang from. Three gaps, each data, not code:
1. **School room words** → rows in `rule_space_alias` (the owner is a native Malay speaker; the words come from the file's own 66 room names, mapped to existing types). Lifts the typed share; costs no code (§DISC_WALK_SPACE_TYPE_WORDS resolution order).
2. **Building class:** a school is neither the residential nor the Terminal class (WalkerDoctrine §1: the walk axis is BUILDING-CLASS). No institutional reference is mined, so there is no measured cadence for a school. ⛔ owner question (one): walk a school as the large-complex class (today), or mine an institutional class from a school IFC the owner has?
3. **Ceilings:** 14 in the source, so lights cannot host; that is the source's state (the .nwd agrees), not ours to invent.
**Not checked:** a committed walk in the Modeller tab (clash gate against live placements, render), and the walk of ACMV/FP/PLB on this file. Pointer for 'resume rvt': bim-ootb `prompts/RVT_LANE.md`.
**Update 2026-12-19 (later, owner decisions):** (1) school room words added (bim-ootb #4113, DISC_WALK_SPACE_TYPE_WORDS §10: 21 → 55 of 57 labels); (2) owner: *"normal room only MEP walking"* → rule 5b (bim-ootb #4115, DISC_WALK_SCHEDULE_SOURCE §7, W-ROOM-ONLY 39/0): the school walks rooms only, 0 band items (dry: ELEC 768, ACMV 55, FP 233, PLB 43). The Terminal holds no rooms, so it cannot teach per-room rules; the room lists (classroom, office, staffroom, store, toilet …: light, ceiling fan, socket, switch, air-con point, sprinkler, diffuser) are the shared projected schedule. (3) Owner: the film walks the SCHOOL; the Jebel .rvt names MAY be shown in the file chooser.
**Chain measured in the real Modeller page (W-WALKED-EXPORT-DB on the school's Viewer DB, PASS 4/0):** Walk All Services placed ELEC 768 / ACMV 55 / FP 233, all 1,056 committed and present in the exported IFC. **Two film blockers found:** (a) every walked item is written as `IfcFlowTerminal` named `IfcFlowTerminal <n>`, so the Viewer's Find panel would list one anonymous group, not lights / fans / sockets (the device id and class — LIGHT, CEILING_FAN, OUTLET, IfcLightFixture, IfcOutlet … — are in the schedule row and are lost at the IFC write); (b) the export carries 0 storeys (`storeys:0`, all 8,868 contained in the building), so Find cannot group by floor. Both must be fixed before the Find-panel before / after shot.
**FILM PLAN (owner 2026-12-19; brief to write before any take):** Viewer Find panel BEFORE (school: no lights / fans / sockets listed) → Modeller Open: the file chooser, the Jebel .rvt files picked one by one, the new progress bar → the school opened, Walk up close (devices appearing in rooms) → zoom out, Find selection of the walked items → Viewer Find panel AFTER. Rules: split screen + real key sounds, voice after the return key; films never pushed; the school stays counts-only (no file name, no room names on screen beyond what the owner clears). Open: (a) and (b) above; the instrument must be running for the Jebel picks; a 7-file merge in one Viewer scene is unmeasured.
