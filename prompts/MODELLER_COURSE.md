<!-- Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com> · SPDX-License-Identifier: MIT -->
# ⚠ DO NOT REMOVE — MODELLER COURSE: a tutorial series and its step-by-step workshop guide

```
SCOPE: the plan of the Modeller course (lane of prompts/MODELLER_MASTER.md, "resume Modeller"). PLAN ONLY: no film,
no page, no guide edit yet. NOTHING is recorded until the Architecture tab of the Revit lens is live
(bim-ootb prompts/SPEC_REVIT_LENS.md §6 step 4). Read the log after every run.
```
Written 2026-12-30. Line numbers are of origin/master that day. "G" = docs/ModellerGuide.md, "FS" = docs/ModellerFirstSteps.md,
"JC" = docs/JASADCourse.md, "JR" = prompts/JASAD_ROADMAP.md. No step below has been run yet.

## 1. The form, taken from JASAD
| taken | where |
|---|---|
| Cover with document control, revision history, contents, PDF and Print buttons | JC 72, 91, 100 |
| About: who it is for, what you need, the learning path (one row a unit: start able to, finish able to) | JC 142 |
| "The films of this course": the course does not need them; an exercise says **Watch first** | JC 160-162, 247 |
| "How to read this book", with one real step shown | JC 180-195 |
| Progress sheet: Done, Date, "without the answer key" | JC 197 |
| Unit opener: time, needs, "After this unit you can", place on the path | JC 227-241 |
| Exercise: strip, why, step table (step left, its picture right), checkpoint, review | JC 243-265 |
| Unit summary with three common mistakes; answer key, command list, troubleshooting, glossary | JC 487, 841-1111 |
| Exercises are rows and the page is generated; nobody types a result by hand | JR 381-383 |
| One action a step, the first step says where you are, no skipped step | JR 498 |
| One real picture a step, made by a script | JR 541 |
| A lesson that does not behave as written is dropped, not reworded | JR 393 |
| Witness with planted failures; printed PDF checked | JR 559-571 |
| Films: every spoken figure checked, voice heard over its own picture, no blank frame | scripts/film_jasad_case/guard.js, check_cue.js, framecheck.py |

Differences here: our "answer" is what the screen shows (status line, outline list, count), read by a page script. The book's
command list (JC 991) becomes a list of tools and keys.

## 2. The units: one ordinary two-storey building, from an empty page
Typed sizes are the lesson's own choice. Results are written only after a script has run the step.
Tool places are named as on today's screen; the lens names and places are filled in when its Architecture tab is live.
### Unit 1. The empty page — after it you can find your way, undo and save
| exercise | one line | tool | proof |
|---|---|---|---|
| 1.1 Meet the screen | Find the list, the drawing area, the buttons, the history bar | ? Help | Workspace, G 71 |
| 1.2 Start clean | Empty model, show the grid, fit the view | Clear, Grid, Fit | Toolbar, G 1718, 1689, 1687 |
| 1.3 Draw, undo, redo | One wall there and back | Wall, Ctrl+Z / Ctrl+Y | History, G 1315 |
| 1.4 Save and come back | Save, then export your own file and open it again | Save, Export .db, Open | G 1339, 1441 |
### Unit 2. Levels and outside walls — after it you can draw a closed shell to exact sizes
| exercise | one line | tool | proof |
|---|---|---|---|
| 2.1 Two levels | Add ground and upper level | Level list | Levels and corners, G 369 |
| 2.2 Four walls to size | A closed loop by typed length and direction | Wall, Polyline | Wall, G 231 |
| 2.3 Walls that reach up | Bind the top to the upper level | Wall top list | G 369 |
| 2.4 Name your wall type | A layered type; edit it and all walls follow | Wall types | G 629 |
### Unit 3. Inside walls — after it you can divide the floor and tidy every corner
| exercise | one line | tool | proof |
|---|---|---|---|
| 3.1 Walls that meet | A T onto the outside wall | Wall, snap | G 231, 369 |
| 3.2 Fix a corner | Join two walls that miss | J, Shift+J | G 369 |
| 3.3 Split and offset | Cut one wall in two; copy one at a distance | Shift+S, oc= | G 369 |
| 3.4 Mirror a part | Mirror drawn walls about a line | Shift+M | G 369 |
### Unit 4. Doors and windows — after it you can put them in, size them and remove them
| exercise | one line | tool | proof |
|---|---|---|---|
| 4.1 Borrow types | Save yours, open the Duplex sample, keep its types, open yours again | Open, Palette | Palette, G 436 |
| 4.2 Put a door in | Pick a door type, click a wall | Palette | G 436 |
| 4.3 Windows, and more of them | Place one, copy it into another wall | Palette, Copy into wall | G 423 |
| 4.4 Another size | Type a width; save it as a type | w=, new= | Door and window sizes, G 650 |
| 4.5 Take one out | Delete, undo | Delete | G 915 |
### Unit 5. Floor, rooms, ceiling — after it you have named areas with their size
| exercise | one line | tool | proof |
|---|---|---|---|
| 5.1 The floor | Pick the outside walls | Slab, Floor, Pick walls | Slab, G 263 |
| 5.2 Rooms and areas | Click a wall of a closed room, read its area | Slab, Room | Room, G 356 |
| 5.3 The ceiling | A ceiling at a typed height | Slab, Ceiling | G 263 |
| 5.4 Furnish | Stand a sofa and a table, turn one | Palette furniture, R | G 455 |
### Unit 6. Upstairs — after it you have a second storey and a stair through its floor
| exercise | one line | tool | proof |
|---|---|---|---|
| 6.1 Upper walls and floor | Draw on the upper level | Level list, Wall, Slab | G 369, 231, 263 |
| 6.2 The stair | Click foot and direction; the floor opens itself | Stair | Stair, G 317 |
| 6.3 Read what it says | Make it pass a wall, read the warning, undo | What this edit did | G 317 |
| 6.4 Change the height | Raise the level; walls and stair follow | z= | G 369, 317 |
### Unit 7. The roof — after it you can close the house with a pitched roof
| exercise | one line | tool | proof |
|---|---|---|---|
| 7.1 A hip roof | Pick walls, pitch, overhang, Enter | Roof | Roof, G 278 |
| 7.2 Gables | Click an edge to make it a gable | Roof | G 278 |
| 7.3 Wider eaves | Move the whole edge out | o= | G 294 |
### Unit 8. A porch: columns and beams — after it you can stand a frame and span it
| exercise | one line | tool | proof |
|---|---|---|---|
| 8.1 Stand two columns | Type a section, click, turn with R | Column | Column and Beam, G 299 |
| 8.2 Span them | Two clicks, centre to centre | Beam | G 299 |
| 8.3 Copy the bay | Copy and paste columns and beam | Ctrl+C / Ctrl+V | Copy and paste, G 928 |
### Unit 9. Check your building — after it you can look inside and fix from a table
| exercise | one line | tool | proof |
|---|---|---|---|
| 9.1 Cut it open | Plan cut and side cuts | Section | G 586 |
| 9.2 Fix from a list | Change a size in the table | Schedule | G 598 |
| 9.3 Move and change | Move a wall with its door; type a height | Move, h= | G 763, 616 |
| 9.4 See the history | Look at one kind of edit at a time | History chips | G 1315 |
### Unit 10. Hand it over — after it another person can open your work
| exercise | one line | tool | proof |
|---|---|---|---|
| 10.1 IFC file | Export and open it again | Export ▸ IFC | G 1441, 1553 |
| 10.2 A drawing sheet | Plan and front on one sheet, as PDF | 2D drawings, Sheets | G 1456 |
| 10.3 What it costs | Stretch a wall, read the change | Move handles, hover | G 1366 |

### Not there yet (no tool found in G; never taught, listed in the book's "About")
Curtain walls · stair landings, turns, rails (G 352) · ramps · dormers, a second pitch (G 292) · cutting a floor hole by hand
(Cut is for walls, G 551) · footings · ground or site · a door standing free of a wall, door types from a downloaded file
(G 489) · wall-hung furniture (G 455) · splitting slabs or roofs, copying a drawn slab or roof (G 421) · copying a whole storey
in one step · notes and dimensions placed on the model by hand. A tool that lands gets its exercise then.

## 3. Sample exercise, in the book's form
### Exercise 2.2 — Four outside walls to size
**Time** measured at rehearsal · **You need** an empty model with the two levels of 2.1 · **Outcome** a closed shell 8 m by 6 m.

**Why this matters.** Every other part stands on these walls. Typed sizes make them right the first time.

| ☐ | Do this | Type / click | You should see |
|---|---|---|---|
| ☐ 1 | You are on the Modeller page, with your empty model. | | Grid, buttons on the right, history bar below |
| ☐ 2 | Start the wall tool. | click **Wall** | A shape button beside it |
| ☐ 3 | Choose the joined shape. | click the shape button until it says **Polyline** | Polyline |
| ☐ 4 | Choose the ground level. | pick it in the **Level** list | Its name in the list |
| ☐ 5 | Set the thickness. | `0.2` in `t m` | 0.2 |
| ☐ 6 | Set the height. | `3` in `h m` | 3 |
| ☐ 7 | Start the first wall. | click a grid point | A preview follows the pointer |
| ☐ 8 | Give its length. | `8` in `len m` | 8 |
| ☐ 9 | Give its direction. | `0` in `∠°` | 0 |
| ☐ 10 | Place it. | press **Enter** | The first wall |
| ☐ 11 | Second wall: length. | `6` in `len m` | 6 |
| ☐ 12 | Direction. | `90` in `∠°` | 90 |
| ☐ 13 | Place it. | press **Enter** | A corner |
| ☐ 14 | Third wall: length. | `8` in `len m` | 8 |
| ☐ 15 | Direction. | `180` in `∠°` | 180 |
| ☐ 16 | Place it. | press **Enter** | Three walls |
| ☐ 17 | Close the loop. | click the first point | Four walls, every corner mitred |

**Checkpoint.** Four walls stand, closed. **Review.** 1. How many Ctrl+Z take all four away? 2. What closes the loop?
**Put it back** (only to practise again): press **Ctrl+Z** once.
Answer key: 1. One (one drawing action, G 232-236). 2. A click on the first point (G 238).
"You should see" is what G says should happen, not yet run. Each row gets its picture; exact screen words and the lens places are filled from the rehearsal run.

## 4. The present guides: PROPOSALS ONLY. The owner decides, one page at a time. Nothing is edited before that.
"Keep" = stays as the reference the course links to. "Fold" = its teaching moves into a unit, then the section goes.

| ModellerGuide.md section | proposal | reason |
|---|---|---|
| The big idea (26) | keep | Says why; the course starts empty and does not replace it |
| The workspace (71) | fold into 1 | It is exercise 1.1 |
| Getting started (89) | fold into 1 | First-run steps; "open your own .ifc / .rvt" must move to Export/Open reference, not vanish |
| Outliner (130) | keep | Reference for large models |
| How the building is drawn (170) | keep | About opened files |
| Assemble and draw (212) | keep | The detail behind units 1-8, with limits |
| Change what you placed (611) | keep | Detail behind 4.4 and 9.3 |
| Transform (746) | keep | Grid stretch and room move are not taught |
| Generate, walkers (1012) | keep | Outside the course |
| Upgrade (1234) | keep | Outside the course |
| History (1315) | keep | Short reference |
| Save (1339) | keep | Short reference |
| See what your edit costs (1366) | keep | Detail behind 10.3 |
| Send it to ERP (1402) | keep | Outside the course |
| Export (1441) | keep | Detail behind unit 10 |
| Revit files (1630) | keep | Holds the legal basis |
| Team mode (1664) | keep | Outside the course |
| Toolbar index (1677) | keep | One-look list |
| Troubleshooting (1727) | keep | The book's appendix is taken from it |

| ModellerFirstSteps.md section | proposal | reason |
|---|---|---|
| Part 1, first ten minutes (1-91) | fold into 1 | Same job as unit 1 |
| Part 2, cost and ERP (92) | retire | Told again in G 1366 and 1402 (its pictures stay; G uses them) |
| Part 3, services walk (185) | keep | Hands-on walk the course does not teach |
| Part 4, grid stretch (257) | retire | Told again in G 824-914 |
| Part 5, history of one thing (318) | keep | The walk-through G 1315 links to |

Count: keep 19, fold 3, retire 2 (24 rows). Before any section goes: fix links to it, and the Help panel branch that lists
the guide's sections (MODELLER_MASTER item 3c).

## 5. Films (short, one highlight each; details stay in the book)
| unit | highlight |
|---|---|
| 1 | Open, pick a file, the whole model appears, clear to an empty page, pick the first tool (waiting cut, no step hidden) |
| 2 | Type length and direction, and the shell closes itself |
| 4 | Click a wall: the door and its hole arrive together |
| 6 | Place a stair and the floor above opens by itself |
| 7 | One press of Enter and the house has its roof |
| 10 | The finished house goes out and comes back as an IFC file |

Units 3, 5, 8, 9 have no film. The owner's opening direction for any film of the series: MODELLER_MASTER ▶▶ RESUME item 3.
Films are not pushed to GitHub.

## 6. Order of work, after the lens's Architecture tab is live
1. Run unit 1 and 2 on the page by script; fill places, words and results; drop what does not behave.
2. Exercise rows + generator + witness (copy JR 381-571), then the other units.
3. Page and PDF, then films. Publish only on the owner's word about the guides.

## 7. Open questions for the owner (one word each)
1. Door and window types come from the Duplex sample (4.1). Still "from an empty page"? **Recommend: yes.**
2. Only the Architecture tab will be live; undo, section, export sit elsewhere. Teach those with our own buttons, not wait? **Recommend: yes.**
3. Should the Help panel read the course instead of the guide? **Recommend: no** (look-up is the guide's job).
