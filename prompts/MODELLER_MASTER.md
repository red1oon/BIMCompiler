<!-- Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com> · SPDX-License-Identifier: MIT -->
# ⚠ DO NOT REMOVE — MODELLER MASTER: the single entry point for "make the Modeller work"

```
SCOPE: the DAGeVu Modeller (bim-ootb `modeller/*`) as a WHOLE. This file is the INDEX + CONTRACT: the direction,
the current state, the rules of the lane, the objectives, and a map to where the detail lives.
Read the log after every run (Log Mandate). Read the §PRIME LESSON before any diagnosis.
Created 2026-07-30 at the owner's instruction: "triage the modeller prompts/# consolidate them to some master
prompts/# ... so that with that prompt we be launching a dedicated session to study deeply how to make the
Modeller work", and "all the objectives of the Modeller must be met.. as i have no time to sight, i rely on a
good vibe coder to do so."
"resume Modeller" = read §STRATEGY-AUTHOR, then ▶▶ RESUME HERE, then the rules. Read it from origin/master.
```

## ⚠ §KEEP-IT-SHORT — how this file is kept (owner 2026-12-27: *"compact, concise and clarify the prompts/# around it so that it does not rot"*)
This file was 3,597 lines / 594 KB; it is now the short index. To keep it so:
1. **One RESUME block.** At a session close REWRITE ▶▶ RESUME HERE in place (state, next, open questions). Do not stack a new dated block on top of the old one; git keeps the old text.
2. **No spec and no result table in this file.** A spec goes to its bim-ootb `prompts/SPEC_*.md` (or a companion file of §MAP); here it gets ONE line: what, PR, witness, where the spec is.
3. **Done work leaves.** A row that is built keeps one line for one session, then goes; "learned the hard way" lines that still hold move to §HOW.
4. **Budget: 300 lines.** Over it, move the oldest finished matter to `prompts/archive/` verbatim and leave its name in §MAP.
5. A section name another file points at stays findable: §MAP lists every moved section by name.

## ⚖ §STRATEGY-AUTHOR — CURRENT direction (owner 2026-12-25). Ranks everything below.
**The Modeller AUTHORS, and aims to equal Autodesk.** Owner, 2026-12-25: *"It was revisited some sessions ago, when recent clean room FOSS projects landed likewise, (ChilliCAD etc)
thus we following suite. Also the recent discovery of rvt-rs is changing the landscape."* The September direction (§STRATEGY-ASSEMBLE-HANDOFF, archived) was corrected twice: 2026-12-12 (drawing with a type is in scope) and
2026-12-25 (authoring to equal Autodesk). So authoring gaps are valid gaps, stairs and curtain walls included. Import and hand-off work still counts; LOD400 or refuse still holds.
**Order of authoring work (agreed 2026-12-25; the rule: finish what a person needs to draw a whole ordinary building before adding depth):**
1 ✅ roofs over L / U / T outlines, offset of slabs and roofs (#4352) · 2 ✅ furniture from the Palette, column (#4355), beam (#4356) · 2b ✅ Move Grid on the file's own grid, taking everything on the line (owner 2026-12-26) · **3 stairs** (first step built 2026-12-27, bim-ootb #4423: one straight flight, `prompts/SPEC_STAIRS.md`) **· 4 curtain walls** (no spec yet).
Later: the shipped type library (sweep row 23); family sizes from `.rvt` (sweep row 2, waits for the rvt lane).
**Modelling work is not in the Viewer** (owner 2026-12-24): the Viewer is the 4D-7D-ERP value chain; an edit of the building goes to the Modeller.

### ⚖ §STRATEGY-START — how a person starts a building: a real one they change; the empty page second (owner 2026-12-30: *"Yes, open on the Duplex, units 1–5 change it"*)
Owner (verbatim): *"Outline our modeller strategy with a sense of how we fare against others - ie is giving a large ARC frame ie Duplex, and then the user craft changes to it? Or truly blank slate and there is a gradual building path. Explore first for ideas in the industry or even outside in modelling."*
| who | how a building starts there | source |
|---|---|---|
| Skema | from the firm's own past projects, cut into blocks, then on to Revit | aecmag.com "BIMnesia" (written by a Skema founder) |
| Motif (launched 2026-09) | from existing material: Revit, Rhino, IFC, sketches; *"users should not have to start from scratch"* | aecmag.com "Inside Motif" (a demonstration) |
| Higharc | from the home builder's own plan library, with options | higharc.com (maker's claims) |
| Snaptrude | near empty: *"minimal templates"*, a template made after your first project | its founder's blog |
| Bonsai | an empty project from a wizard, plus a demo library and a community template | extensions.blender.org, osarch.org |
| Outside building: 3D-print designs | about half of all designs on Thingiverse are made from another's | University of Würzburg on Flath et al. |
| Outside: teaching children to program | use it, change it, then make your own ("Use, Modify, Create") | Franklin et al., SIGCSE 2020; Lytle et al., 2019 |
Not usable: a claim that most Mural users choose a blank page (not in the page when read); the 2015 CAD teaching study (did not open). How Forma starts was not read (403). No measured comparison of the two starts for buildings was found.
**Decided: lead with a real building the person changes; keep the empty page as the second door.** It is our own oldest idea (`docs/RED_PILL.md` §1: *"You never start from a blank canvas"*) and §STRATEGY 2026-09-24 ("open ARC, walk, edit minimally"). It does not undo §STRATEGY-AUTHOR: the authoring tools are what makes any change possible, and they rank by *"can a person change a building with it"*.
**What follows:** (1) the course opens on the Duplex: units 1 to 5 change it, units 6 to 10 build their own from the empty page with the same tools · (2) order of work: door library, then the faults met when an OPENED building is edited (a floor that cannot be cut, a walk that no longer fits), then stairs' turns and curtain walls · (3) to check first, not known: does a changed resident save as the person's own building under their own name, apart from the sample?

## ▶▶ RESUME HERE — state at 2027-01-01, close (rewrite this block in place at each close, §KEEP-IT-SHORT 1)
**▶ START HERE (2027-01-01): the lane is free again.** Owner: *"new session can assume Modeller lane … as the Cabling session has done Modeller part and is committing"*. First job: land `modeller/easy-gaps-2`, how and on top of what = `prompts/CODE_ARCHITECTURE_DESIGN.md` START HERE, 1. It brings (bim-ootb `prompts/SPEC_REVIT_LENS.md` §10): the list and the properties each with its switch · the load-bearing mark · an opening of a typed size · a door turned over · measure between two points. The ribbon after it: 17 have, 73 partly, 330 none of 420 judged.
New in the Modeller from the cabling session, on its branch: the cabling walker (`cable_walker.js`), cables as parts of the saved file (`cable_elements.js`); the guide does not tell of them yet.
**The lane is back on the Ubuntu machine (from 2026-12-30); the Windows stay is over.** Work folders in `/tmp/wt-*` (bim-ootb: link `node_modules` from `~/bim-ootb`, then `node scripts/gen_manifest.js --sw`; after an edit of an app file `node scripts/bump.js <files> --write`, then `--sw` again). Dictionary: a `code-facts` command in a `/tmp` folder keeps its own since bim-ootb #4445 (merged 2026-12-30); this session still set `CODE_FACTS_DICT=$HOME/.cache/modeller_dict/code_facts.db` (rebuild with `code-facts dict` after staging). A witness that starts `edit_cli.js` (W-PROPOSER-GUIDE) needs `NODE_PATH=$HOME/bim-compiler/node_modules:$HOME/bim-ootb/node_modules`, or it fails with "puppeteer not found". Four sessions share 31 GB: a page witness, a capture or a run of several goes in `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0 <command>`, one heavy job at a time. `/data` is private storage, not for work folders; on resuming, look in the USB stick's `rvt_luggage/windows_move/modeller_tow/` for files newer than 2026-12-28 (none on 2026-12-30). Storage rules: memory note `reference_data_disk.md`.
**⚖ PUSH ONCE, AT THE SESSION'S END (owner 2026-12-27, verbatim: *"as directed into memory, delay pushing until session end"*).** Commit and verify locally; branches, pull requests and a docs publish go out together at the close. The one exception that day, on his word *"u git admin, you decide"*: a fix for a fault that is live, pushed as soon as its checks and the gate pass.

### What stands
The grid (Move Grid on the file's own lines, wings, turned lines, one rule, the old engine deleted), structure held, the change gate: all merged and live; the table with each pull request and proof is in `prompts/archive/MODELLER_MASTER_next_2026-12-30.md`, the spec is bim-ootb `prompts/SPEC_MOVE_GRID.md`.

### ⚖ Owner decisions on the grid (2026-12-26, his word to all of it: *"Yes"*). The principle: a grid line carries everything that stands on it, and the program says what no longer fits.
| | decision |
|---|---|
| Q2 the file's own grid | USE it. Lines are derived only when the file states none |
| Q3 what a line takes | EVERYTHING on the line, not only what is near the hand |
| Q4 furniture | follows its bay, moved whole, never stretched |
| Q5 a move that breaks a rule | ALLOWED and flagged, a lost room included; one undo puts it back |
| Q6 rooms and services after a move | MARKED out of date, with one button to redo them; never redone unasked |
| Q7 the document canvas; the Viewer's hidden grid drag | both REMOVED (done) |
| Q8 a wing's line | acts only along its own length: nothing in another wing moves |
| the file's own structure (STR) | EDITED like the architecture; the STR walker generates structure only where the file has none. Changes VISION-LOCK sentences 1 and 4 (2026-06-25). MEP unchanged. His words: *"I am no expert and agree with your explanation"* |

### ▶ NEXT, in this order (owner 2026-12-30, evening: *"Yes, then resume in new session"*)
1. ✅ The tools in six groups, the red and blue pill as the switch: LIVE (bim-ootb #4460, `prompts/SPEC_REVIT_LENS.md` §4d, W-TOOL-GROUPS). A new tool gets its group on its own button (`data-group`); a test that clicks a tool requires `modeller/tools/tool_click.js`, which opens the group first.
2. ✅ The Outliner as Project Browser (2026-12-31, same spec §4e; W-PART-NAME, W-PROJECT-BROWSER and its `_sheets`; bim-ootb #4465, pushed with auto-merge, NOT seen merged or live by the session that wrote it). Both faces list a part by its name (`BOMTree.partName`, the one reader of `Family:Type:Id`), Find reads name, number and GlobalId, the arrow folds; with the ribbon on: Views, Levels, Schedules, Sheets, Families.
   Not in it: rename, duplicate, right-click, groups, links, one schedule per category; the Properties panel does not stand with it yet (§4b's next slice).
   #4465 is merged and live; its ribbon fault (our own tools blank, 0 of 37) mended by #4470, live. **Still owed:** (a) the witnesses that name a changed file and were not run: `modeller_xedge_lens`, `gm_surface`, `commit_tail`, `e2e_typeset_zoom`, `e2e_instance_hide`, `grid_clear_leak_round2`, `room_move`, `e2e_single_frame`, `e2e_walk_all_disciplines`, `modeller_ux_pill` (A5 red on main), `designer_chain`; `KEY=Hospital witness_project_browser.js` (B1 passes on 14,641 rows, the rest timed out) ·
   (b) First Steps' pictures that show the tree, taken again · (c) ✅ the guides published 2026-12-31 · (d) ✅ the ribbon's Modify tab, live 2026-12-31.
3. **The ribbon's other tabs, then the course.** Everything of 2026-12-31 is LIVE (owner: *"Push all"*): bim-ootb #4477, BIMCompiler #2265, the guide published.
   **(a) The ribbon exact on Revit's arrangement** (owner, through the rvt session: *"Make Ribbon exact on arrangement with Revit. Our extras can go to a distinct corner ie left in its own container box"*; before it *"Yes to Modeller but will they conform and achievev parity learning curve to Revit?"*). Spec: bim-ootb `prompts/SPEC_REVIT_LENS.md` §4f, §4g.
   Stands: the Modify tab opens on a selection ("Modify | Walls"), a click on nothing clears it; sizes in boxes; Move by two clicks or a typed distance; our own tools in a box at the foot of the left column; a wall WITH a door takes its new length on the screen. Steps of the everyday edits, counted on real clicks and keys, are Autodesk's own (move 4, a size 3, delete 2, undo 1). Witness W-MODIFY-TAB (PART=tab|size|move|steps).
   **Next there:** every tab is judged since 2026-12-31 (SPEC_REVIT_LENS §9, 420 of 427); the easy gaps are built (§10), the order of the rest stands there · a drawn wall's length has no box yet · Options Bar and Properties in Revit's places · the words "w stretches the band" in Properties ▸ How it resizes.
   **(b) The course,** `prompts/FILM_FACTORY.md` §6b: lessons 1 to 4 done, their pages live in https://red1oon.github.io/BIMCompiler/course/ . All four films are posted and linked (3: 1lOMVx7R-oQ, 4: g61vURogDHk; he: *"Well done"*). A film's link: into `scripts/film_factory/films.json`, `engine/page.py` for its lesson, copy the page, `engine/index.py`, publish. **Lesson 5 next.**
   **Pushing:** the owner stopped pushes earlier that day and ended the stop with *"Push all"*; the standing rule is again: commit locally, push once at the close.
   **Red with and without this work, seen 2026-12-31 on a loaded machine:** W-E2E-RSARM A5 · W-COMMIT-TAIL's five time limits on Terminal · W-FAMILY-COUNT-PAGE P5 (looks for a railing by its old name) · W-CLIPBOARD-KEYS K1 K6 · W-E2E-ZOOMSEL K2 K5 · W-WALL-DRAW W6. W-DXF-PROPS-PANEL needs `SHED_MARKED=~/Videos/_recipes_kept/dxf2bim_film_work/why/cli/marked`.
   **How to test without fooling yourself:** wait on `window.__flyLive` before a click (the camera flies to a selection, and on a loaded machine slowly) · two page tests at most beside other sessions · a red: run the same test on a tree without the change before calling it old (one of 29 was ours: a click after a cut).
   **The ModellerGuide's upkeep is the JASAD lane's** (owner: *"inform JASAD u doing it since u are fresh, so future it can upkeep and monitor from lane's logs"*). So a session that changes what a person sees in the Modeller SAYS IT HERE, one line: what changed, live or held, which guide section. The ribbon's own list is bim-ootb `modeller/tools/revit_lens/state.json`.
   **Guide log (for that lane), newest first:** 2027-01-01 · `docs/ModellerGuide.md` tells the seven things of the next release: list and properties each with its switch, Load-bearing, an opening of a typed size, Swap hinges / Swap side, Measure, the door swing in the IFC, the cabling walker (branch `docs/modeller-guide-easy-gaps`); HELD until the Modeller release that carries them is live; the page has no translated versions, its language addresses serve the English · 2026-12-31 · a walk that draws no run says `no runs drawn` (one walk and Walk ALL) and a Route-tool run is in the IFC export, bim-ootb branch `fix/walk-pipes-route-export`, NOT live yet; First Steps Part 3, the guide's "What a walk gives you now" and ModellerMeasured's plumbing table stopped promising pipe runs (in this file's branch `docs/pipe-runs-promise`); after the publish run `node modeller/tools/build_guide.js` in bim-ootb · 2026-12-31 · `docs/ModellerGuide.md` REWRITTEN, led by the ribbon, 23,400 to 10,000 words; the measured passages word for word on `docs/ModellerMeasured.md`; all 88 heading addresses kept; the legal table's correction is in. LIVE. A publish that makes a page smaller names it AND its language copies: `ALLOW_SHRINK=1 paths="ModellerGuide/index.html,de/ModellerGuide/index.html,…"` (de es fr id ja ms zh).
4. **The course's other units,** each with its help page and panel tip, `prompts/MODELLER_COURSE.md` §1a. Then its table of the present guides, one page at a time, the owner's call.
5. **Stairs:** landings and turns (L, U) with the hole cut to a headroom line · rails · stair types read from a file (bim-ootb `prompts/SPEC_STAIRS.md`).
6. The ribbon's other tabs, one at a time (§4c, 3) · **curtain walls** (no spec yet) · several `.rvt` opened together (facts in bim-ootb `prompts/RVT_LANE_LOG.md`, 2026-12-30).

**Built 2026-12-30, each with its own spec; all live, tried on the live site as a new visitor:** the door library, 102 types at the first click (#4455, `SPEC_PALETTE_LIBRARY.md` §2a) · the first step: one address, the house on the screen, three choices, keep it on this computer (#4458, `SPEC_FIRST_STEP.md`) · the ribbon's first tab and the guide in Help (#4451) · stairs' first flight, its hole and flags (#4423, #4441, #4443).
**Rules that go with them:** *before any merge:* `code-facts impact --changed --gate`, and every witness that names a changed file, with `code-facts run`; INCONCLUSIVE is not a pass; a witness that prints no `verdict=` word reads as FAIL there: read its log · *after an edit of `docs/ModellerGuide.md`:* `node modeller/tools/build_guide.js` · *after a new toolbar button:*
`node common/help/tools/build_help_index.js --app modeller` · *a tool added or grown:* its row in `modeller/tools/revit_lens/state.json`, then `build_revit_lens.js` · *a source model or the hole reader changed:* `modeller/tools/harvest_library.js`. Then `bump.js`, `gen_manifest.js --sw`.
**Left open by them:** the ModellerGuide's pictures that show the tool column are from before the six groups (First Steps' are new; the upgrade arrow, the workspace and others are not) · the six group names and "Switch layout" are English only · the old film scripts in bim-ootb `prompts/film_*.js` press tools without opening a group · Insert's catalogue still lists doors and windows placed loose with no hole (advice: take those two kinds out) · a placed door cannot be turned to open the other way · Terminal's type section · six Hospital items left out as made for one building (told to the owner) · the first-step card and the ribbon's words are not translated ·
a beam or furniture in a stair's way is not flagged · three rows W_RVT_CAPABILITY K3 asks for (the rvt lane's table) · Terminal on its walls' lines not judged.
The finished items in full, the grid's table of pull requests, and the dropped stair film: `prompts/archive/MODELLER_MASTER_next_2026-12-30.md`.

### Open, smaller (each dated; verify before acting)
- **Grid:** slabs with no direction of their own are not told apart by wing · the span rule and "shift everything beyond" are refused in words on a wing's line and on a slanted one · 12 of Hospital's column places stand in no wing · furniture and rooms do not follow a turned line · on the Garage some pulls are refused by name (0.5 m: 3 of 92; 1.5 m: 24 of 92), by the square buildings' own rule.
- **Reopen:** the page logs many `§LOD400-REFUSE ... not registered` fold warnings before the geometry is registered (Garage 1,255; Hospital 14,415); the frame ends where it was left; cause not looked into.
- **Drawing:** drawn slabs and roofs are not copied · the clipboard does not copy columns · a beam ends at the column's centre, the solids overlap · wall-hung and ceiling furniture · the walker closes 9 rooms on Duplex where the file states 21.
- **Guides:** the ModellerGuide tells of the stair and of the update toast (2026-12-30); it does not yet tell of the furniture, the lost room, "Walk them again" and "stated height" · JASAD Quick Start steps 31, 32 and 38 are out of date (owner told).
- **Dead code:** `viewer/verb_expand.js` and `viewer/bom_walker.js` have no user left in the app · `viewer/tests/poc_redpill_governed_drag.js` cannot run since #4369.
- **Red on main, same with and without this lane's work:** W-GRIDMOVE-SMARTSCOPE S2 (42 commands for one drag on the opened Duplex, 30 expected; listed in `known_red.json`, cause not looked into) · W-WALK-GESTURE G2 G3 · W-E2E-WALK W4 · W-PROV-TOTALS P7a · `witness_e2e_layers_residents` (duplicate column `type_guid`) · `witness_grid_online` (inconclusive) · W-VIEWERDB judges nothing here (its drawing set is not on this disk).
- **Red on main, 2026-12-30 (not in `known_red.json`):** on BOTH machines: W-BOOT-WEIGHT B2 (the designer's files: `before=[0,1,1,1,0,0]`, three of six are fetched before the Wall click; the same on a clean main on Ubuntu) · W_RVT_CAPABILITY K3 (no row for GEOM_COLUMN, GEOM_BEAM, GEOM_STAIR) and K4 (an evidence reference does not resolve). Seen on the Windows machine only, NOT run on Ubuntu since: W-GESTURE-UNDO U5 (`seedRows=3`) · W-WALL-JOINS J6 and W-SPLIT S7 (IfcOpenShell 0.8.4 there reads other wall volumes than the screen's; that machine's install or a real fault: not known). Red on Ubuntu, not compared with main: W-ONE-FRAME 29 / 5 (its F5: IFC-import tables against a base tree). Give W-PARAM-EDIT, W-TYPE-EDIT and W-SPLIT 6 to 8 minutes each: cut short, they read as a FAIL ("Target closed"). Several witnesses print their own count and no `verdict=` word, so the one runner reads NO-VERDICT (W-CUT-MOVE, W-GRIDMOVE-FOLD-PURE, W-GRID-SCALE-YAW-HARDENING, W-GRID-TILT-GUARD, W-INSERT-OPENING, W-OL-PERSIST, W-DAGEVU-SLIDE, W-SLIDE-REAL-WALL, W-TEAM-MODELLER): read their logs under `~/.cache/bim_witness/logs/`.
- **Measured on a clean main beside this work, 2026-12-30 (second session), red on both:** W-WALL-DRAW W6 `no-height` and W-CLASSED-OPS C4 `no-thickness` (no refusal line in the witness's own sequence; on a fresh page the refusal is there: the witness's fault, not looked into) · W-HOWTO H1 H4a (the Viewer's `howto.json` is behind its toolbar: 44 of 46) · W-HELP-DOCK D5 (the Viewer on a phone: "after drag top=null") · H-SUPERSET, 8 rows, all the Viewer's ("Speak") · `viewer/tests/witness_modeller_i18n.js` does not finish in 9 minutes and its counts change from run to run: judges nothing. **Mended there:** W-SCHEDULE-EDIT E7 (at 960 px the toolbar's top row ran under the Outliner; it wraps now).
- **Not proven:** W-EDIT-SHAPES has not run to its end since #4357 (stalls at a shift on a fresh headless page, on main too); its N5a and N9 were set from 25 pairs to 23 in #4359 and have not been seen passing · one page error not traced, `Cannot read properties of null (reading 'exec')`: seen 2026-12-27 in the TYPED part of W-COLUMN-PAGE and W-BEAM-PAGE when their two pages run side by side (3 of 5 runs), never when the part runs alone (0 of 4, main and the stair branch).
- **Elsewhere:** the Rosetta Stone paper (BIMCompiler #2152, draft): owner's *"Yes"* to leaving its four older sections OUT and putting the two failed results IN · film "Author On The Fly" v2 is DONE (`prompts/FILM_M2D_USER_POV.md`).

- **Red with nothing to judge, 2026-12-31 (the same before #4465):** W-OL-SYNC S5, W-E2E-INSTPICK P4 (each looks for a listed part with no 3D link; Duplex has none now), W-E2E-OLEYE E1 to E3 ("no target"; cause not looked into). Mend the tests.
- **Red on main, 2026-12-30 night (run on both, the same):** W-E2E-INSERT I5 (the picture's checksum does not change) · W-UX-PILL A5 (10 rows, 8 in the registry) · W-E2E-FLOATDIM D4 · W-E2E-EXPORT-DB E1 E4 · `witness_xray_sc_duplex.js` (glow; restore mismatch). Of the 133 page tests that press a tool, about 50 were run with the groups; the rest press through the same `tool_click.js` and were not.
- **Red on main, 2026-12-30 evening:** W-E2E-SLIDE-REAL (duplicate column `type_guid`) · `viewer/tests/witness_seam_w2_evict.js` C6 C8 · `witness_codefacts_bump_codes.js` · `witness_lodup_*` REGISTRY · `scripts/tests/witness_sw_generated.js` G1 G2: out of date, it expects only the version line in `sw.js`; the offline file list is written there too since 2026-12-28 (mend the test). `witness_residents_anchor_sweep.js` writes `logs/shot_*.png`: never `git add -A` after it.

### Open rows of the 2026-12-20 sweep (30 rows; the table is in the archive). DATED: verify a row before acting.
6 content-route spec (bim-ootb `SPEC_CONTENT_ROUTE.md`, not written) · 7 "Add types from a file…" (SPEC_PALETTE_LIBRARY §3a) · 8 raise the family accuracy score, leave-one-building-out · 9 family depth (formulas, visibility, nesting, round parts) · 15 stairs and curtain walls (= NEXT 5, 6) · 17 Clinic round-trip residuals (SPEC_SHEETS §10.39) · 19 first-click clipping stall in the Viewer clash panel · 20 `rule_checklist.js` zoom (browser only) · 21 re-shoot the stale ModellerGuide pictures · 23 Palette: Terminal has no type section, the shipped library (owner: Duplex and SampleHouse YES, Hospital's rule), fitness badge · 28 P6 MEP types into the walkers · 29 the rest of the §STRATEGY queue (IFC-EXPORT-DEPTH, SLOPE-HANDLES, REPLACE verb, row-14 rebind).
Moved to other lanes: rows 1 to 5 → bim-ootb `RVT_LANE.md`; row 10 → the team-relay lane.
**⛔ Owner decisions open since 2026-11-10, not re-asked (ask ONE at a time; full text in the archive, "Owner decisions open"):** 1 a hung element's work follows its carrier's task · 2 other languages of the walker film · 3 band density · 4 provisional devices still counted downstream · 5 a drawn run as an Axis-only IfcDuctSegment · 6 remove `build/disc_walker.js` · 7 a user's way to supply sheets on an opened building.
**Parked / on hold (owner):** `SPEC_MODELLER_WORKING_LOD.md` · §THREADS step 2 scoped undo · §DOC-THREADS / §ADHOC-WF-BATCH · row 40 scripted edits · very large models belong to the perf lane (`BROWSER_SCALE_GROWTH.md` §MODELLER-MEM).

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
Derived from the 15 files this table names + `[[project_modeller_vision_lock]]`. Each line: the objective, then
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
| O15 | **3D Grid editing is the primary handle** — drag a gridline and the building RECOMPOSES (stretch, not scale); openings stay host-bound; rotated bays stay square; no state leaks between clears | the 9 `GRID_*.md` files + `CONSTRUCTION_GRID_BOM_DUAL_MODEL.md` (triage: archive, "O15"); today's engine and decisions: bim-ootb `SPEC_MOVE_GRID.md` |
| O16 | **2D views ARE the drawings, and they are an INPUT surface** — orthographic elevations F/B/L/R + sections flatten ALL geometry, storey markers at real Z; end-state: drag a gridline in plan → write Δ to DB → recompile → services re-route | `[[project_2d_views_roadmap]]`; ⛔ **PDF/DXF sheet export is NOT yet an objective** — see §2D-AND-PDF in the archive; the sheets were built since (bim-ootb `SPEC_SHEETS.md`, owner 2026-12-14: "Printable is an ok to go now"); the views lane is `MODELLER_2D.md` |

## 🚧 KNOWN TRAPS — do not rediscover these
- **`console.warn` is invisible** in DevTools' default filter. Failure paths use `console.error`.
- **A 12-triangle mesh is not proof of a fake box.** A plain extruded rectangle IS 12 triangles. But a
  fake box CANNOT carry a door/window cut — that is the real discriminator.
- **Both a fake proxy box and a plain wall's real shape are 12 triangles**, so the 2026-07-02 fake-box
  fix looked dramatic on SampleCastle and invisible on Duplex. Neither observation is a regression.
- **Guide screenshots were taken on localhost.** They are not evidence about the live site.
- **`disc_walker.dwInit` defaults to `terminal_rules.db`** — a residential caller must pass
  `duplex_rules.db` (Walker Doctrine, `CLAUDE.md`).
- **Never edit the shared `~/bim-ootb` checkout.** Work in a `/tmp/wt-*` worktree, and reuse an existing one (`git worktree list`) before creating another. `CLAUDE.md` says a hook blocks the edit; on 2026-12-12 that hook was found NOT wired in any settings file: the rule holds by discipline.
- **DB changes ship as a SQL patch + self-heal loader, never a committed binary** (`CLAUDE.md`).

## §HOW — running things in this lane (each line cost a rerun; still true 2026-12-26)
- **Work folder:** `git -C ~/bim-ootb worktree list` first, reuse one; else `git -C ~/bim-ootb worktree add --detach /tmp/wt-x origin/main` + `ln -s /home/red1/bim-ootb/node_modules /tmp/wt-x/node_modules`. It lacks `buildings/*_extracted.db` (read them from `~/bim-ootb/buildings/`).
- **Code Facts from a work folder:** a private `CODE_FACTS_DICT` and `CODE_FACTS_CACHE` on every command, or it overwrites the owner's dictionary.
- **Browser witnesses:** `PUPPETEER_EXECUTABLE_PATH=~/.cache/ms-playwright/chromium-1217/chrome-linux64/chrome`; Playwright ones need `NODE_PATH=~/bim-ootb/tests/node_modules`; two at a time at most (at load average 55 clicks were missed). Wait on a condition or a log mark, never a fixed sleep, never `pgrep -f <own name>`.
- **`edit_cli.js` and its witness from a work folder:** `NODE_PATH=/home/red1/bim-compiler/node_modules` (puppeteer is not in bim-ootb's modules); without it every command exits 1 and the witness reads 0 / 8. Several `--shift` in ONE call is a cheap scan (a stopped edit is undone); only the first edit that stands is on a clean building, so confirm a find alone. `impact --changed --gate` says NOT-JUDGED when only tests, lists or prompts changed.
- **Docs publish from a sparse folder:** add `/docs/`, `/mkdocs.yml`, `/overrides/`, `/hooks/`, `/scripts/safe_gh_deploy.sh`, `/scripts/guide/`, and the two prompts that `docs/` links to (`prompts/CODE_ARCHITECTURE_DESIGN.md`, `prompts/JASAD_ROADMAP.md`); `DRY_RUN=1` first, read `build/docs_deploy.log`.
- **A page witness built on `e2e_harness.js` that runs more than one suite** (`noExit`) must print its own `§… verdict=` line: the harness prints one only for a single run.
- **A node witness is not the end of the chain:** run a real Open before the PR. Run a new witness on untouched main first (one that passes there is scope-blind). Read the first red, not the count. Judge per model: a sum over models hid Hospital getting worse.
- **`check --ci --only` takes a step's NAME**, not its number; a wrong one runs nothing and exits 0. Slow steps: "The dictionary reads no less" (4 to 6 min), "Table writers" (3 to 4), "Module lists" and "Saves" (2 to 3).
- **A new file that writes a table:** commit it FIRST, then `gen_code_dict.js --app modeller --declare` (it skips an untracked file), then `dict_save_freeze.js --new`. After any edit of a precached file: `node scripts/bump.js <file> --write`, then `node scripts/gen_manifest.js --check`.
- **A change under `erp/`** makes `bump.js` run the iDempiere parity gate (about 12 min): `docker start postgres`, `~/idempiere-pilot/start.sh` first, stop both after; all six FAIL within a second = the pilot is off, not a verdict.
- **A removal in `viewer.html`:** its script groups are called by position (`_desk(n)`): take the call out and renumber, compare the load order, open the real page beside the old one.
- **Merges:** after `git merge` look for conflict marks before `commit -a`. On a conflict in `sw.js` / `modules.json`: union both lists, take main's `cacheVersion`, then `gen_manifest.js --write modeller`. bim-ootb auto-merges after CI; BIMCompiler does not.
- **"Live" means fetched back:** the live `modeller/sw.js` shows the new `CACHE_VERSION` and a new file answers 200 (Pages lags and serves minified JS).
- **A witness that builds the drawing toolbar by hand** needs every field of `designer_wall.js` `_ui`.
- **web-ifc 0.0.77** rejects raw `{type,value}` leaves: write through `WebIFC.FromRawLineData[schema][type](ARGS)` + `WriteLine`. A seed op's `outputGuid` is not the element GlobalId: use `window.__arcGuidByFid` / `__arcFidByGuid`.
- **Rulings that stand:** keys, signing and the relay belong to the team-relay lane (do not touch `common/comm/team_keys.js`, `comm_*`); the VO seal is "sealed", never "certified"; no `AD_Column` for the seal on `C_Order`. Read `NEURO_SYMBOLIC_ORDER_CONTRACT.md` §0.5 + §0.8 before changing the edit write path.

## ⚖ §JASAD — keep these marks in Modeller code (owner 2026-12-25; read at every "resume Modeller")
**Why** (owner, verbatim): *"As JASAD is a VSC tooling layer specific to our domain, it should likewise cover Modelling software in case of AI shutdown where i have to manually pick up where vibe coding left off."*
Rule text: bim-ootb `devtools/code-facts/README.md` §"The JASAD rule" (read it before changing `modeller/` or `common/`). The table is carried from the JASAD lane's PR BIMCompiler #2170 (still open on 2026-12-27; that lane owns it).
| Mark / act | Where | What catches a miss |
|---|---|---|
| `// PROVES: <file> <what>` (no comma in the words) | head of every witness | the proof map lists it as unproven; not gated |
| a plain row save through `DictSave` (`common/dict_save.js`), no hand-written `INSERT` / `UPDATE` | `modeller/`, `viewer/` | CI, gated ratchet `hand_written_row_saves` |
| declare a new `DictSave` call: `node scripts/dict_save_freeze.js --new <file>:<line>` | after writing it | CI step W-DICT-SAVE |
| a new table writer listed in `modeller/questions.json` (`node scripts/gen_code_dict.js --app modeller --declare`) | the writers contract | CI step W-TABLE-CONTRACT |
| `// KEEP: <why>` on a field written on purpose and never read | the line of the write | `code-facts unread` (reported) |
| a new file has its row in `modeller/modules.json` | the manifest | `node scripts/gen_manifest.js --check` |
| `<Class>.java:<line>` on a function that ports legacy behaviour | its comment | not gated |
| a § tag on what a run must prove | `console.log` | the witness that reads it |
| no SQL built at run time where a literal works; no new name for `A` / `APP` or for a database handle | the code | gated ratchets `code_dict_dynamic`, `code_dict_handles` |

Before a push: `node devtools/code-facts/code-facts.js check --ci`, `broken`, `contract`, `ratchet --gate`, and the rules under NEXT above.
**On main since 2026-12-30 (bim-ootb #4445; line written by the JASAD lane):** `code-facts about <words>` before writing a new function: it reads names AND what the code says, a file's header and the comment directly above a function (`about floor hole` → `stair_geom.js hole`, `bonsai_kernel.js stairHoles`). So **write the comment above a function as the sentence a person would type to find it** (30 % of the Modeller's functions have one) · `// @answers {role} <fact>` on the producer of a shared fact · `code-facts review --md` before asking for a review (paste its rows) · a dictionary per checkout: no `CODE_FACTS_DICT` needed in a work folder · CI's syntax check reads every file of `modeller/` now.


## 🗺 §MAP — where the detail lives
**Specs of what is being built (bim-ootb `prompts/`):** `SPEC_MOVE_GRID.md` (the grid, §1 to §14) · `SPEC_DESIGNER_PARITY.md` (drawing tools, §2c roofs, §2d columns and beams, §6 film claims) · `SPEC_LEVELS_JOINS.md` · `SPEC_PALETTE_LIBRARY.md` · `SPEC_PARAMETRIC_FAMILY.md` · `SPEC_SHEETS.md` · `SPEC_COORDINATION.md` · `SPEC_DAGEVU_SLIDE.md` · `SPEC_INCREMENTAL_FOLD.md` · `MODELLER_EXPORT_ROUNDTRIP.md`.
**Companion files here (bim-compiler `prompts/`):**
| file | holds | state |
|---|---|---|
| `MODELLER_2D.md` | §MODELLER-2D: the Modeller's own 2D views, M2D-VIEW-ROW, M2D-LOCK-ROW, M2D-MINE, M2D-FLOOR-FROM-ROOMS, M2D-ROSETTA, M2D-GRID-MOVE | "resume modeller 2D"; PAUSED 2026-12-24; its next items (owner 2026-12-27): view templates, sheet sets, detail drafting, and a `.rvt`'s detail parts at import |
| `MODELLER_RVT_SPECS.md` | §REVIT-VAULT-STUDY, §RVT-BRIDGE, §RVT-WASM-MEM, §RVT-OPEN-VIEWER, §RVT-VAULT-HELPER, §RVT-PARAM-CENSUS, §RVT-4D5D-CENSUS, §RVT-WRITEBACK-STUDY, §RVT-PAGE-HANDLER, §RVT-ROUNDTRIP-B, §RVT-READER-COMPARE, §RVT-WRITE-NUMERIC, §RVT-ROUNDTRIP-TOUR, §RVT-TOUR AUDIT, §RVT-TOUR FIXES, §RVT-SCHOOL-ELEC-WALK | reference; the rvt lane owns the work (bim-ootb `RVT_LANE.md`) |
| `JASAD_ROADMAP.md` | the tooling lane; letter Y = the change gate | "resume JASAD" |
| `scripts/film_long_march_roadmap/revit_gap_chart.py` | the scorecard against Revit ("How close to Revit?"): one ROWS block, re-scored 2026-12-26: about 59 % now, 67 % when the orange is built; estimates | re-score it when a layer moves; a mark-down is a stricter judgment, not lost work |
| `FILM_M2D_USER_POV.md`, `FILM_REVIT_LONG_MARCH.md` | the lane's films | done; scripts only |
| `Modeller/DISC_Walker/*`, `Modeller/*.md` | the walkers (read `docs/internal/WalkerDoctrine.md` first) | "resume walker" |
| the 15 objective files + the 10 `GRID_*` files | named in the objectives table above; triage table with each file's state at 2026-07-30 in the archive ("TRIAGE") | detail and history; the old grid engine they describe is being replaced (done, archive). **Do not delete any of them** |
**`prompts/archive/MODELLER_MASTER_before_compaction_2026-12-27.md`** holds, verbatim, in this order:
§STRATEGY-ASSEMBLE-HANDOFF (superseded 2026-12-25) · §VISION-REVIEW 2026-09-28 · the RESUME HERE block of 2026-12-26 with its "learned" lines · STRUCTURE HELD, MEASURED · SWEEP 2026-12-20 (the 30-row table, owner answers on rows 1 and 23) · the film gate and Parts I to VII history · §LONG-MARCH PRIORITY · §PART-IV HANDOFF · §ROADMAP-LAYERS · §SWITCH-READINESS · §VS-REVIT (the comparison map the films quote) · the critical path to Revit-user adoption · open follow-ups by date · owner decisions open · §FILM-WALK-BEFORE-AFTER · §REVEAL-FRAME-CLOCK · §REANCHOR-NONFLOOR · §STRATEGY 2026-09-24 with §MEP EVIDENCE · §SWEEP 2026-09-15 · TRIAGE (the 15 files, O15 the GRID family) · §2D-AND-PDF · THE DISPATCH · §OPEN LIST of 2026-07-30 with STALE-CLAIMS and §ROW13-RESCOPE · §CIVIL_IN_MODELLER · §MERGE_FOLD_TOPUP · §EXPORT-SHAPE · §TOP-STUDY and §TOP-PARITY · §EXPORT-ROUNDTRIP · §IFC-EXPORT-DEPTH · §IFC-EXPORT-SEED · §GRID-SPAN-GATE · the 2026-10-06 persistent-storage finding (fixed, #4218) · §EDIT-REPORT with §ABUTS-DEEPEN · §PALETTE-LIBRARY.
Newest: `archive/MODELLER_MASTER_next_2026-12-30.md` (what stood and what was next, word for word). Older: `archive/MODELLER_MASTER_stint_2026-11-10_to_12-12.md` · `archive/MODELLER_MASTER_stint_2026-11-09_to_10.md` · `archive/MODELLER_MASTER_resume_history_2026-09_to_11.md`.
