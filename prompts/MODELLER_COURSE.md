<!-- Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com> · SPDX-License-Identifier: MIT -->
# ⚠ DO NOT REMOVE — MODELLER COURSE: a tutorial series and its step-by-step workshop guide

```
SCOPE: the plan of the Modeller course (lane of prompts/MODELLER_MASTER.md, "resume Modeller"). PLAN ONLY: no film,
no page, no guide edit yet. Taught with the Modeller's own toolbar; made by prompts/FILM_FACTORY.md. Read the log after every run.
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

## 1a. The flow (owner 2026-12-30, evening)
> *"Yes, open on the Duplex, units 1–5 change it, and in our factory approach, we can do in tandem the online HELP quite similar to how Revit as its online link above does, where it is linked from the on canvas help panel which only gives shortcuts and quick tips, and links to the films after i collect and post them to Youtube. Am i getting the flow right? I also like it to be extra friendly during the very first step which most newbies are stuck ie what link to use it, then jump to a technical page to install download run offline."*

**The course:** units 1 to 5 change the Duplex, units 6 to 10 build from the empty page. The exercises of §2 are kept and re-ordered so.
**One lesson, four outputs (FILM_FACTORY):** the test · the online help page · the panel's quick tip · the film.
| place | holds | links to |
|---|---|---|
| Help panel on the canvas | the tool's name, its key, ONE quick tip | its help page; its film once posted |
| Online help, one small page a tool or task (as Autodesk's help is: a short title, what it does, numbered steps, pictures, related pages) | the whole of it, from the lesson's rows | the film, the next page, "open it in the Modeller" |
| YouTube | the film; its description links back to the page | the help page |
- **The film's link comes last, so nothing waits for it.** The factory hands the owner a folder per film: the file, a title, a description with the page's link. He posts it and gives the link; it goes into ONE table, `films.json` (lesson, link), read by the pages and the panel. No link yet = no film shown, never "coming".
- **The panel holds the whole guide today** (built the same day, item 3c). It becomes tip + link; the full text stays behind the search and as the copy used with the network off, when a link cannot open.
- **Where the pages live:** the docs site (BIMCompiler). The long ModellerGuide stays as the reference until its sections have pages; the table of §4 is still the owner's, page by page.

## 1b. The very first step — measured on the live site as a new visitor, 2026-12-30
| what a newcomer does | what happens today |
|---|---|
| types the short address `…/bim-ootb/modeller/` | **404** |
| opens the front page | a film quotation and two pills ("choose your door"); nothing says which one draws a building |
| opens `…/modeller/modeller.html` | an empty dark grid; the status line says "ready — supported=true" |
| looks for a link that opens the house | there is none: `?open=Duplex` answers "Could not open the attachment: not-store" |
| wants to keep it | the Viewer and the ERP have "Make available offline"; the Modeller has neither that nor an install. Its page does open again with the network off after one visit; whether the Duplex does was not tested |

**BUILT 2026-12-30** (bim-ootb #4458; spec, table of what opens for whom, and results = `prompts/SPEC_FIRST_STEP.md`; W-FIRST-STEP 14 / 0, main fails at the 404). Found while building it: the house was on the page but the camera stood inside its roof until the last opening was cut; every Open is framed at its first paint now.
**What was asked for, before the first film (it IS the first film's first ten seconds):**
1. **One address to give anyone:** `…/bim-ootb/modeller/` opens the Modeller with the Duplex on the screen (`?start=duplex`, the same open the list makes; `?open=` stays the ERP's).
2. **One welcome card over it, three plain choices:** *Change this house* · *Open my own file* · *Start from an empty page*. Gone after the first choice, back from Help. No sign-up, no words of ours that a newcomer cannot know.
3. **After the first change, one quiet line: "Keep it on this computer".** It leads to ONE help page, simplest first: (a) keep it for offline use, one button, checked file by file as the Viewer's is · (b) install it as an app · (c) download everything and run it yourself, the technical part (`docs/OFFLINE_INSTALL_GUIDE.md` and `SYSTEMS_INSTALLER_GUIDE.md` hold it already: re-used, not written again).
4. For (a) and (b) the Modeller gets the Viewer's own mechanism, not a second one.
**Witness W-FIRST-STEP** (red on main): a new browser, the short address, the house on screen with no click; each of the three choices works; after "keep", the network cut and the browser restarted, the house opens. Seconds and MB logged.

## 2. The units (as first planned, all from an empty page; to be re-ordered by §1a)
Typed sizes are the lesson's own choice. Results are written only after a script has run the step.
Tool places are named as on today's screen (the Modeller's own toolbar).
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

### For this lane only, never shown to a learner (owner 2026-12-30: *"craft the course on what we have without showing those gaps"*)
Not taught because no tool does it: curtain walls · stair landings, turns, rails · ramps · dormers, a second pitch · a floor hole by hand ·
footings · site · wall-hung furniture · splitting slabs or roofs, copying a drawn slab or roof · copying a storey in one step · notes and
dimensions placed on the model by hand. The book has no such list; a tool that lands gets its exercise then.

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
"You should see" is what G says should happen, not yet run. Each row gets its picture; exact screen words are filled from the rehearsal run.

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
the guide's sections (VOCAB_MESSAGE_CATALOG §14.5.4).

## 5. Films: made by `prompts/FILM_FACTORY.md` (one lesson file = the test, the page and the film; all ten units get a short one)
| unit | highlight |
|---|---|
| 1 | Open, pick a file, the whole model appears, clear to an empty page, pick the first tool (waiting cut, no step hidden) |
| 2 | Type length and direction, and the shell closes itself |
| 4 | Click a wall: the door and its hole arrive together |
| 6 | Place a stair and the floor above opens by itself |
| 7 | One press of Enter and the house has its roof |
| 10 | The finished house goes out and comes back as an IFC file |

Units 3, 5, 8, 9: their highlight is written with their lesson. The owner's opening direction for any film of the series: MODELLER_MASTER
▶▶ RESUME item 3. Films are not pushed to GitHub.

## 6. Order of work
FILM_FACTORY §7: the door library, the engine with unit 2 as the pilot, the owner's one look, the other units, the book.

## 7. The owner's answers
1. Doors and windows from a sample, still "from an empty page"? **"OK"** (2026-12-30), and then: *"But why isn't our library organised to give
   doors when we go so many embedded models to draw from??"* So unit 4 uses the library (bim-ootb SPEC_PALETTE_LIBRARY §2a, built), and 4.1 "Borrow types" becomes
   "Pick a door from the library".
2. Our own buttons, not the ribbon, and a normal course guide, not a parity case (owner 2026-12-30: *"Tell the rvt session to show more of the Ribbon Revit parity and your session just treat the series as a normal course guide"*): decided in FILM_FACTORY §4 (the ribbon's grey commands are the gaps he does not want shown).
   **The ribbon as a small aid, no more (session's advice 2026-12-30, owner: *"OK"*):** (a) in a guide page, beside a step's own button, the matching ribbon icon and its place ("Build ▸ Wall, or on the ribbon: Architecture ▸ Build ▸ Wall"), filled by the generator from bim-ootb `modeller/revit_lens.json`
   (`icon`, `tab`, `panel`, `drop`, `name`, joined on `ours.button` and `ours.tool`), only for rows whose `state` is `have` or `partly`; no such row, no line. (b) in the FIRST film only, a few seconds: click the pill, the ribbon stands there with the same tools, click again. No count, no comparison, in either. Built with the units, not before.
3. Help panel: answered by §1a: shortcuts and quick tips, linked to the online help.
4. Open on the Duplex, units 1 to 5 change it, 6 to 10 build from the empty page: **"Yes"** (2026-12-30).
