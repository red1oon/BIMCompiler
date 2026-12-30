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

## ▶▶ RESUME HERE — state at 2026-12-30 (rewrite this block in place at each close, §KEEP-IT-SHORT 1)
**The lane is back on the Ubuntu machine (from 2026-12-30); the Windows stay is over.** Work folders in `/tmp/wt-*` (bim-ootb: link `node_modules` from `~/bim-ootb`, then `node scripts/gen_manifest.js --sw`; after an edit of an app file `node scripts/bump.js <files> --write`, then `--sw` again). Dictionary: a `code-facts` command in a `/tmp` folder keeps its own since bim-ootb #4445 (merged 2026-12-30); this session still set `CODE_FACTS_DICT=$HOME/.cache/modeller_dict/code_facts.db` (rebuild with `code-facts dict` after staging). A witness that starts `edit_cli.js` (W-PROPOSER-GUIDE) needs `NODE_PATH=$HOME/bim-compiler/node_modules:$HOME/bim-ootb/node_modules`, or it fails with "puppeteer not found". Four sessions share 31 GB: a page witness, a capture or a run of several goes in `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0 <command>`, one heavy job at a time. `/data` is private storage, not for work folders; on resuming, look in the USB stick's `rvt_luggage/windows_move/modeller_tow/` for files newer than 2026-12-28 (none on 2026-12-30). Storage rules: memory note `reference_data_disk.md`.
**⚖ PUSH ONCE, AT THE SESSION'S END (owner 2026-12-27, verbatim: *"as directed into memory, delay pushing until session end"*).** Commit and verify locally; branches, pull requests and a docs publish go out together at the close. The one exception that day, on his word *"u git admin, you decide"*: a fix for a fault that is live, pushed as soon as its checks and the gate pass.

### What stands (bim-ootb; spec = `prompts/SPEC_MOVE_GRID.md` unless said)
| what | PR | proof |
|---|---|---|
| The file's own structure (columns, beams, footings, members) is held and follows a grid line, on every model (Hospital by drawing small elements together) | #4357, #4359 | W-STRUCTURE-HELD, W-DRAW-TOGETHER, W-STRUCTURE-HELD-PAGE 5 / 0; cost measured first (archive, "STRUCTURE HELD, MEASURED") |
| A model that only states its storey heights keeps its storeys on export | #4363 | W-STATED-STOREY · SPEC_LEVELS_JOINS §1.10 |
| A drag step on Hospital 853 → 27 ms (43 ms on a wing's line; limit 50) | #4364 | W-GRID-STEP-PAIRS, W-GRID-STEP-COST · §7 |
| Q4 furniture goes along, whole, with the wall it stands against | #4366 | W-GRID-FURNITURE 6 / 0 · §8 |
| Q5 a lost room is named in "What this edit did" | #4367 | W-GRID-LOST-ROOM · §9 |
| Q7 the Viewer's document canvas removed | #4369 | |
| Q6 every walk reads the building as it stands; a service left behind is marked, one button "Walk them again" | #4371 | W-GRID-STALE, W-GRID-STALE-PAGE · §10 |
| The Viewer's hidden grid drag removed; moves saved with it still open, undo and redo (`A.replayGridMove`) | #4374 | W-GRID-SAVED-MOVES 5 / 0, W-KERNEL-OWN-PAST 4 / 0 · §11 |
| Lines turned or slanted against the page (Garage: 140 of 140 columns on a line) | #4382, #4383 | W-GRID-TURNED 7 / 0, W-GRID-TURNED-PAGE 12 / 0 · §12 |
| Hospital's lines laid wing by wing (five wings, read from the walls with nothing given); a pull acts in its wing only | #4387 | W-GRID-WINGS 8 / 0, W-GRID-WINGS-PAGE 6 / 0 · §13 |
| `edit_cli` keeps Hospital's page-square lines, `--wings` asks for the others (mends the published guide, broken by #4387) | #4390 | W-EDIT-CLI 28 / 0 |
| A change gate that blocks on a witness not run, and one runner | #4393, #4394 | JASAD roadmap letter Y |
| The AI Proposer Guide's examples measured again; the page republished | #4403, BIMCompiler #2204 | W-PROPOSER-GUIDE 16 / 0 on the live site |
| A wall-bearing building is laid on the lines of its own walls (§14.1); the tool arms Move Grid on it; `--own-grid` accepted, changes nothing | #4411 | W-GRID-WALLS 4 / 0 (main 2 / 2), W-EDIT-CLI 28 / 0; live: SampleHouse `--lines` says `derived:arc-semigrid` with no flag |
| A single-run page witness prints its one verdict line (the change gate read four passes as NO-VERDICT) | #4411 | `§IMPACT_GATE need=9 pass=9 verdict=PASS` |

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

### ▶ NEXT, in this order (owner 2026-12-27, to the advice put to him: *"proceed as pointed out"*)
**▶▶ ORDER (rewritten at the close of 2026-12-30's second session):** (A) ✅ #4449, and #4451 (the Ribbon layout's first slice 3d, the guide in the Help panel 3c), are live, fetched back · (C) the course is PLANNED (`prompts/MODELLER_COURSE.md`): the owner's answers are in it. **▶ START HERE, in this order (owner 2026-12-30, evening): (1) ✅ the door library, item 0a (#4455, live, fetched back and tried on the live site; the guide published) · **▶ (2), next:** the very first step: today the short address is a 404 and no link opens the house, `prompts/MODELLER_COURSE.md` §1b · (3) the film factory with its pilot, `prompts/FILM_FACTORY.md` §7 · (4) the course's other units, each with its online help page and panel tip (§1a)** · then stairs with landings and turns (item 3) · then the ribbon's next slice (3d).
0a. ✅ **The shipped type library, v1: BUILT 2026-12-30** (bim-ootb #4455; spec and results = `prompts/SPEC_PALETTE_LIBRARY.md` §2a). A new page's Palette lists 102 types with no model opened: 21 doors, 8 windows, 32 pieces of furniture, 29 build-ups, 12 sections, from Duplex, SampleHouse and Hospital
   (Terminal states no types). **The opening is read from the hole in the wall's own mesh** (`modeller/host_hole.js`), not the frame box the spec had planned (5 to 16 cm too wide on doors): 38 of 38 authored openings equal, 418 of Hospital's 426 within 5 mm of the size in the name. It serves "Add this model's types" too: Hospital places
   29 door and window types where it placed none, Clinic 12. **A fault that was live, mended with it:** a door added from Duplex (`0864 x 2032mm`) stood 0.49 m up the wall; a part now keeps its height above its own floor. W-HOST-HOLE 9 / 0 · W-PALETTE-LIBRARY 7 / 0 (main 0 / 1) · `witness_palette.js` PART=library (page, offline too).
   After any change of a source model or of the reader: `node modeller/tools/harvest_library.js`, then `bump.js` and `--sw`; `--check` compares. **Open:** Insert's own catalogue still lists 26 doors and 25 windows, placed loose with no hole (advice: take those two kinds out of Insert, the Palette has them) · a placed door cannot be turned to open the other way · Terminal's type section · the owner has not seen the list of what was left out as "made for one project" (six Hospital items, in §2a G).
0. **Before any merge in this lane** (this is how #4387 broke a published page while every gate was green): `code-facts impact --changed --gate`; run every witness that names a changed file, the browser and live-site ones too, with `code-facts run <witness>`. INCONCLUSIVE is not a pass.
1. ✅ DONE 2026-12-27. **The AI Proposer Guide measured again and republished** (bim-ootb #4403, BIMCompiler #2204). Three examples kept their case with new figures (G3, G4, G6), G8 follows G3, and G5 changed: the shift of `gx67` by 1 m is stopped now, so the example of a shift that goes through and leaves things behind is `--shift gx39 --move -0.1` (12 left). Found by a scan: all 124 Hospital lines shifted +1 m (117 refused, 6 stopped, `gx0` through), then eight other distances on the six open lines, then the candidate alone on a fresh building. W-PROPOSER-GUIDE against the live site and the published page: 16 / 0; `GUIDE_BREAK=1` fails G4; its row left `tests/known_red.json`. The page's "16 single moves, all red" line was dropped, not re-measured. The guide stays on Hospital's page-square ids (`--shift` and the span check are refused on a wing's line, §13 Open).
2. **The default grid and the old engine** (SPEC_MOVE_GRID §14; owner 2026-12-27 on its one question, to the advice "re-pin the examples in the same step, no switch for the old lines": *"agree"*).
   - ✅ §14.1 DONE and live (bim-ootb #4411): the walls' own lines. Five buildings, 142 lines, 284 pulls, 7,666 wall commands, none wrong (SampleCastle measured for the first time). The node witness could not see that the tool never entered Move Grid on a wall-bearing building: the page run did.
   - ✅ §14.2 DONE (bim-ootb #4415: check it merged and is live): every line by the one rule, the default lines too; the near-the-hand limit gone (6 lines in, 50 out). W-GRID-DEFAULT-ONE-RULE 5 / 0 (main 3 / 2).
   - **A fault of §14.1 that was live for some hours, mended in #4415:** a building opened after a wall-bearing one kept the first one's walls' lines, and Clear left the former building's lines on an empty model. W-GRID-CLEAR-LINES 6 / 0 (main 2 / 4). The lesson: a new value of `grid.source` goes in at EVERY site that lists the sources (`layOwn`, `_readStatedGrid`, `onClear`, `commit`'s tag); grep them.
   - ✅ §14.3 DONE (bim-ootb #4417: check it merged and is live): `grid_kinematics.js` (787 lines) deleted; its two guards and tolerances moved unchanged to `grid_carry.js`; W-GRID-ROTATION-GUARD 23 / 0 and W-GRID-TILT-GUARD 30 / 0 ported to the one rule (the second was a known red), W-GRID-SCALE-YAW-HARDENING 21 / 0; 17 witnesses green on the page and in node without the file; about 170 lines in, 2,250 out.
   - **§14 is closed.** Left of it: the single W-GRID-ONE-ENGINE witness was not written (five witnesses hold its claims).
   - Not judged yet: Terminal on its walls' lines; Clinic's parted wall pairs; a blank model.
   - The Proposer Guide's "Which buildings" table says `--own-grid` is no longer needed (BIMCompiler docs, published at the close of 2026-12-27: check the live page).
3. **Stairs, first step BUILT 2026-12-27** (bim-ootb #4423, merged and live; spec, decisions and results = bim-ootb `prompts/SPEC_STAIRS.md`). The owner settled six details one at a time, then: *"decide for me, as your logic is all intuitive"*.
   - **What it is:** a Stair tool, one straight flight between two levels, row `GEOM_STAIR`, owner module `modeller/stair_geom.js`. Two clicks (foot, direction); the length is computed. The steps are counted from the type's highest riser (typed `0.2x0.25`, or the defaults table, named on the row); the rise follows the levels as a column's top does. Riser limit, tread and thickness are edited on a stair or on its type (the witness of the type edit was red first: the edit was refused). Exported as IfcStair holding one IfcStairFlight.
   - **Proof:** W-STAIR 28 / 0 (red on main 0 / 1) · W-STAIR-PAGE 5 / 0 on the Duplex · the change gate `§IMPACT_GATE need=14 pass=14 verdict=PASS`.
   - **Placed and flagged (owner's rule):** through a wall, foot off its floor, no floor to arrive on: said in the status line, a toast and `§STAIR-FIT`. Not yet in the "What this edit did" panel.
   - **✅ Built, merged and live 2026-12-30 (bim-ootb #4443; the site's eight changed files match the branch by hash):** (b) the hole, #4441 · (c) the flags in the "What this edit did" panel, a wall and a floor by the file's own name (SPEC_STAIRS §3b) · the ceiling under the floor above opened too (§3c: found by measuring the guide's picture) · a drawn solid's mesh normals turned outward, so a stair's steps are lit from above (§3d: the kernel's normals pointed inward on most faces of EVERY drawn solid) · (d) the ModellerGuide's "Stair" section with its picture (BIMCompiler #2242, published; the frame is `modeller/tests/capture_guide_stair.js`). W-STAIR 30 / 0, W-STAIR-HOLE 26 / 0, W-STAIR-REPORT 10 / 0, W-STAIR-PAGE 12 / 0.
   - **▶ NEXT of stairs, in this order: START HERE:** landings and turns (L, U), with the hole cut to a headroom line instead of the whole plan · rails · stair types read from a file · small: a beam or furniture in the flight's way is in the NOT-checked list and not flagged (Duplex: `IfcBeam #249`, `IfcFurnishingElement #149` at foot [1.417, -11.26]); the three rows W_RVT_CAPABILITY K3 asks for (GEOM_COLUMN, GEOM_BEAM, GEOM_STAIR) are not written (the table is the rvt lane's: ask there).
   - **The single stair film is DROPPED; a tutorial SERIES with its own course guide replaces it** (owner 2026-12-30, verbatim: *"since the film is not done yet, go for a different strategy in new session. Have a dedicated agent to do tutorial series similar to how JASAD did, with its own step by step course workshop guide. The present guides can be absorbed or deprecated."*). **PLANNED 2026-12-30** (`prompts/MODELLER_COURSE.md`, 10 units: one two-storey house from an empty page; films proposed for units 1, 2, 4, 6, 7, 10; no step has been run). The owner's answers are its §1a and §7 (none open). **It shows no gaps** (owner: *"craft the course on what we have without showing those gaps"*), so it is taught with our own toolbar, not the ribbon, and made by `prompts/FILM_FACTORY.md`. Then its table of the present guides (19 kept, 3 folded in, 2 retired: proposals), one page at a time. **It is this lane's own: "resume Modeller" runs the course as ITS agent, under its purview** (owner 2026-12-30: *"let the resume Modeller handles the course as its agent under its purview. So one single 'resume Modeller' needed"*). There is no separate keyword for the course or for the lens (3d).
     - **The form to copy is JASAD's:** `docs/JASADCourse.md` (a student exercise guide: units, exercises with numbered steps and tick boxes, "The films of this course", a progress sheet, an answer key, a PDF made from the page at each publish and checked) and how it was made: `prompts/FILM_IMMERSIVE_SOFTWARE.md`, `prompts/JASAD_ROADMAP.md`, `scripts/film_jasad_case/`. Read those before proposing the units.
     - **"Absorbed or deprecated":** `docs/ModellerGuide.md` (1,780 lines), `docs/ModellerFirstSteps.md` and what the Help panel is being given of them (item 3c reads the guide's sections: decide WITH the owner whether the panel then reads the course instead). Which pages are kept, folded in or retired is the owner's call: propose it, one page at a time, before editing.
     - **What exists from the dropped film, to reuse or leave:** BIMCompiler branch `film/two-clicks-up-s8168` (scripts and `prompts/FILM_STAIRS.md`, pushed as a backup, no pull request; NOTHING recorded); a rehearsal of the stair beats on the Duplex passed 8 checks (stills only); working files `~/.cache/film_two_clicks_up` (427 MB: voices for the old wording, stills, a copy of the build) may be deleted once the course's first unit is planned.
     - **His earlier direction for the opening still holds for any film of the series** (verbatim): *"it be good that it shows rather important snips of opening, choosing rvt file and it opens whole model on canvas, and selecting the tool. May remove frames that is waiting time. May speed up the start sequence as user is familiar but a non show of such sequence may leave doubts"*. Not measured: which Snowdon Towers sample lets a stair fit. To ask him: whether a film may show the agreement box being affirmed.
3b. **Small things of 2026-12-30, the owner testing a Revit sample in the Modeller (bim-ootb #4449: MERGED AND LIVE, fetched back the same day):**
   - **The page says when a new version took over** ("Update ready, tap to refresh"; never reloads by itself; bim-compiler `prompts/GLASSBOWL_SWUPDATE.md` §MODELLER; W-MODELLER-SW-UPDATE 5 / 0). Before, an open tab kept its old code with no word, and the first load after a release ran the new page with the old stored scripts.
   - **An indicator from the model file handed over until the model stands** (bim-ootb `prompts/LargeRVT.md` §4k; W-OPEN-PROGRESS 7 / 0). Measured on Snowdon Structural: the silent stretch after the Revit reader's bar is gone; one of about 5 s remains INSIDE that bar (the rvt lane's file; they said this lane may add a one-second tick). Not measured: the larger samples.
   - **The Open menu row names `.rvt`.**
   - **Open:** several `.rvt` opened together (owner asked; viable: the Viewer merges them picked one after another, its multi-select reads only the first; the Modeller merges none; each element must keep its source file for Save back; facts in bim-ootb `prompts/RVT_LANE_LOG.md`, 2026-12-30; nothing specified or built).
3c. ✅ **The Help panel carries the Modelling guide** (owner 2026-12-30: *"update the Help panel on the left to include the modelling guide too"*). 85 of 85 guide sections listed and found by name, 83 of 83 by a sentence of their own; `witness_help_book.js` 36 / 0, its red controls fail as they should. Spec and state: `prompts/VOCAB_MESSAGE_CATALOG.md` §14.5.4. **After any edit of `docs/ModellerGuide.md`: `node modeller/tools/build_guide.js`, then `gen_manifest --sw`**, or its B7 is red. **After any new toolbar button: `node common/help/tools/build_help_index.js --app modeller`** (main lacked five: Column, Beam, Stair, Schedule, Section).
3d. **The Revit lens = "Ribbon layout": FIRST SLICE BUILT 2026-12-30** (bim-ootb `prompts/SPEC_REVIT_LENS.md`, read §0 then §6; this lane's, not the rvt lane's, owner's word: *"better separation of concern, that UI lens is not affected by the RVT I/O file parity"*). A switch in the toolbar (or `?lens=revit`), off by default. The Architecture tab: 50 commands, **3 done, 15 partly, 32 not there**, each lit one pressing our own button, each grey one saying why. The count of all: 415 commands on Autodesk's 14 main tabs, read from the 3,962 pages of their public help (their shortcut spreadsheet refuses programs: not worked around). W-REVIT-LENS 14 / 0, `LENS_BREAK=1` fails 3. **Rule from now on: a pull request that adds or grows a Modeller tool sets its row in `modeller/tools/revit_lens/state.json` and runs `node modeller/tools/build_revit_lens.js`.** Next slice: the typed fields and Properties in the places a Revit user expects (§4b), or the Modify tab (its face is in a picture named in §6). Not translated yet: the button's title and the ribbon's words.
4. **Curtain walls** (no spec yet).

### Open, smaller (each dated; verify before acting)
- **Grid:** slabs with no direction of their own are not told apart by wing · the span rule and "shift everything beyond" are refused in words on a wing's line and on a slanted one · 12 of Hospital's column places stand in no wing · furniture and rooms do not follow a turned line · on the Garage some pulls are refused by name (0.5 m: 3 of 92; 1.5 m: 24 of 92), by the square buildings' own rule.
- **Reopen:** the page logs many `§LOD400-REFUSE ... not registered` fold warnings before the geometry is registered (Garage 1,255; Hospital 14,415); the frame ends where it was left; cause not looked into.
- **Drawing:** drawn slabs and roofs are not copied · the clipboard does not copy columns · a beam ends at the column's centre, the solids overlap · wall-hung and ceiling furniture · the walker closes 9 rooms on Duplex where the file states 21.
- **Guides:** the ModellerGuide tells of the stair and of the update toast (2026-12-30); it does not yet tell of the furniture, the lost room, "Walk them again" and "stated height" · JASAD Quick Start steps 31, 32 and 38 are out of date (owner told).
- **Dead code:** `viewer/verb_expand.js` and `viewer/bom_walker.js` have no user left in the app · `viewer/tests/poc_redpill_governed_drag.js` cannot run since #4369.
- **Red on main, same with and without this lane's work:** W-GRIDMOVE-SMARTSCOPE S2 (42 commands for one drag on the opened Duplex, 30 expected; listed in `known_red.json`, cause not looked into) · W-WALK-GESTURE G2 G3 · W-E2E-WALK W4 · W-MEP-REROUTE (PLB draws 0 runs on Duplex) · W-PROV-TOTALS P7a · `witness_e2e_layers_residents` (duplicate column `type_guid`) · `witness_grid_online` (inconclusive) · W-VIEWERDB judges nothing here (its drawing set is not on this disk).
- **Red on main, 2026-12-30 (not in `known_red.json`):** on BOTH machines: W-BOOT-WEIGHT B2 (the designer's files: `before=[0,1,1,1,0,0]`, three of six are fetched before the Wall click; the same on a clean main on Ubuntu) · W_RVT_CAPABILITY K3 (no row for GEOM_COLUMN, GEOM_BEAM, GEOM_STAIR) and K4 (an evidence reference does not resolve). Seen on the Windows machine only, NOT run on Ubuntu since: W-GESTURE-UNDO U5 (`seedRows=3`) · W-WALL-JOINS J6 and W-SPLIT S7 (IfcOpenShell 0.8.4 there reads other wall volumes than the screen's; that machine's install or a real fault: not known). Red on Ubuntu, not compared with main: W-ONE-FRAME 29 / 5 (its F5: IFC-import tables against a base tree). Give W-PARAM-EDIT, W-TYPE-EDIT and W-SPLIT 6 to 8 minutes each: cut short, they read as a FAIL ("Target closed"). Several witnesses print their own count and no `verdict=` word, so the one runner reads NO-VERDICT (W-CUT-MOVE, W-GRIDMOVE-FOLD-PURE, W-GRID-SCALE-YAW-HARDENING, W-GRID-TILT-GUARD, W-INSERT-OPENING, W-OL-PERSIST, W-DAGEVU-SLIDE, W-SLIDE-REAL-WALL, W-TEAM-MODELLER): read their logs under `~/.cache/bim_witness/logs/`.
- **Measured on a clean main beside this work, 2026-12-30 (second session), red on both:** W-WALL-DRAW W6 `no-height` and W-CLASSED-OPS C4 `no-thickness` (no refusal line in the witness's own sequence; on a fresh page the refusal is there: the witness's fault, not looked into) · W-HOWTO H1 H4a (the Viewer's `howto.json` is behind its toolbar: 44 of 46) · W-HELP-DOCK D5 (the Viewer on a phone: "after drag top=null") · H-SUPERSET, 8 rows, all the Viewer's ("Speak") · `viewer/tests/witness_modeller_i18n.js` does not finish in 9 minutes and its counts change from run to run: judges nothing. **Mended there:** W-SCHEDULE-EDIT E7 (at 960 px the toolbar's top row ran under the Outliner; it wraps now).
- **Not proven:** W-EDIT-SHAPES has not run to its end since #4357 (stalls at a shift on a fresh headless page, on main too); its N5a and N9 were set from 25 pairs to 23 in #4359 and have not been seen passing · one page error not traced, `Cannot read properties of null (reading 'exec')`: seen 2026-12-27 in the TYPED part of W-COLUMN-PAGE and W-BEAM-PAGE when their two pages run side by side (3 of 5 runs), never when the part runs alone (0 of 4, main and the stair branch).
- **Elsewhere:** the Rosetta Stone paper (BIMCompiler #2152, draft): owner's *"Yes"* to leaving its four older sections OUT and putting the two failed results IN · film "Author On The Fly" v2 is DONE (`prompts/FILM_M2D_USER_POV.md`).

### Open rows of the 2026-12-20 sweep (30 rows; the table is in the archive). DATED: verify a row before acting.
6 content-route spec (bim-ootb `SPEC_CONTENT_ROUTE.md`, not written) · 7 "Add types from a file…" (SPEC_PALETTE_LIBRARY §3a) · 8 raise the family accuracy score, leave-one-building-out · 9 family depth (formulas, visibility, nesting, round parts) · 15 stairs and curtain walls (= NEXT 3, 4) · 17 Clinic round-trip residuals (SPEC_SHEETS §10.39) · 19 first-click clipping stall in the Viewer clash panel · 20 `rule_checklist.js` zoom (browser only) · 21 re-shoot the stale ModellerGuide pictures · 23 Palette: Terminal has no type section, the shipped library (owner: Duplex and SampleHouse YES, Hospital's rule), fitness badge · 28 P6 MEP types into the walkers · 29 the rest of the §STRATEGY queue (IFC-EXPORT-DEPTH, SLOPE-HANDLES, REPLACE verb, row-14 rebind).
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

Before a push: `node devtools/code-facts/code-facts.js check --ci`, `broken`, `contract`, `ratchet --gate`, and NEXT 0 above.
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
| the 15 objective files + the 10 `GRID_*` files | named in the objectives table above; triage table with each file's state at 2026-07-30 in the archive ("TRIAGE") | detail and history; the old grid engine they describe is being replaced (NEXT 2). **Do not delete any of them** |
**`prompts/archive/MODELLER_MASTER_before_compaction_2026-12-27.md`** holds, verbatim, in this order:
§STRATEGY-ASSEMBLE-HANDOFF (superseded 2026-12-25) · §VISION-REVIEW 2026-09-28 · the RESUME HERE block of 2026-12-26 with its "learned" lines · STRUCTURE HELD, MEASURED · SWEEP 2026-12-20 (the 30-row table, owner answers on rows 1 and 23) · the film gate and Parts I to VII history · §LONG-MARCH PRIORITY · §PART-IV HANDOFF · §ROADMAP-LAYERS · §SWITCH-READINESS · §VS-REVIT (the comparison map the films quote) · the critical path to Revit-user adoption · open follow-ups by date · owner decisions open · §FILM-WALK-BEFORE-AFTER · §REVEAL-FRAME-CLOCK · §REANCHOR-NONFLOOR · §STRATEGY 2026-09-24 with §MEP EVIDENCE · §SWEEP 2026-09-15 · TRIAGE (the 15 files, O15 the GRID family) · §2D-AND-PDF · THE DISPATCH · §OPEN LIST of 2026-07-30 with STALE-CLAIMS and §ROW13-RESCOPE · §CIVIL_IN_MODELLER · §MERGE_FOLD_TOPUP · §EXPORT-SHAPE · §TOP-STUDY and §TOP-PARITY · §EXPORT-ROUNDTRIP · §IFC-EXPORT-DEPTH · §IFC-EXPORT-SEED · §GRID-SPAN-GATE · the 2026-10-06 persistent-storage finding (fixed, #4218) · §EDIT-REPORT with §ABUTS-DEEPEN · §PALETTE-LIBRARY.
Older: `archive/MODELLER_MASTER_stint_2026-11-10_to_12-12.md` · `archive/MODELLER_MASTER_stint_2026-11-09_to_10.md` · `archive/MODELLER_MASTER_resume_history_2026-09_to_11.md`.
