# ⚠ DO NOT REMOVE — FILM "The Plan Inside the Model": treatment, shot list, evidence, build record (owner 2026-12-23). Read the log after every run; an exit code is not evidence.
SCOPE: one short film (2 to 3 minutes) from the USER's seat, of the 2D plans a model opened from IFC now gives (MODELLER_MASTER §MODELLER-2D, step M2D-ROSETTA; bim-ootb `feat/m2d-rosetta`, draft #4321).
Films are never pushed; this file, the scripts and the narration text are. The first model is PRIVATE: on screen only "Structure"; no client, firm, file, sheet, view or site name, no coordinates. No GPU, no bake.
Builder: `scripts/film_m2d_user_pov/` (README at the top of `build.sh`).

## The owner's words (verbatim, 2026-12-23)
> "Get an Opus 5.6 agent to craft a good user pov film."
> *"As long as film luxuriously shows clear 2D layout plans of both models"* · *"Judge it as users' eyes would."*

## Who, and the one feeling
The user is somebody who was SENT A MODEL and needed A PLAN: a site engineer, a checker, a quantity surveyor. No drawings came with the file.
At the end they feel: **"I can read this building. Nobody had to draw it for me."**
The woman's voice is the user, in the first person. The man's voice is the colleague beside them who knows the tool. Nothing is taught step by step: the details are for the guide.

## Form
House style (FILM_NARRATION): two frames. ABOVE, the user's hand: each key or click of the take, shown when it was really made, with a real recorded key or mouse sound; the voice comes after it.
BELOW, large, the real page answering. Cover = two-colour chapter card. One number per beat at most. Then the trial card (this is a development build, not the live app), then the last card.
A plan opens in one step in the product (it does not turn and flatten yet: M2D-TURN is not built), so the film cuts there and does not animate it.

## Beats
| # | what the user does | what the screen shows | spoken (final text: `narration.py`) | rests on |
|---|---|---|---|---|
| 0 | - | cover card | F: They sent me a model. What I needed was a plan. | - |
| 1 | drags the model round | Structure in 3D, no drawing anywhere | it came as an IFC, no sheets; pretty, but where do I put my tape measure? | `NOTE.txt` of the Rosetta step: the DB is the IFC through the normal import |
| 2 | key `2` | the grid lights up under the building, labelled bubbles, the list of plans | one key; those names are the author's own, the file carried them | take log `§GRID_DETECT source=stated lines=29` |
| 3 | types `g`, return | the ground floor plan | I ask for the ground floor. There it is. | take log `§PLAN_CAPTION`, `§VIEW_LOCK` |
| 4 | clicks the row C1–C2 in the list | the pair lights up in the list and on the plan, 9400 mm | nine metres forty from one line to the next: I can set out from that | RS1 217 of 217, RS3 172 of 173 (`rs_page_final.log`); the figure read from the drawn text of the take |
| 5 | wheel zoom into the hall | solid cut walls and columns, type marks | what is cut is solid; each beam says its size | RS5 906 of 906, RS6 311 of 323 |
| 6 | keys: down, return | basement, level 1, roof | nobody drew these; each is cut from the model when I ask | take log, one `§PLAN_CAPTION` per plan |
| 7A | (ALTERNATE cut only) | the author's own cut lines and grid, linework only, wiped over by ours in the same place | the author's sheet, and ours | RS1, RS4 4,716 of 4,823 m |
| 8 | opens the Hospital, key `2` | Hospital 3D, then the list | now a harder one | public model |
| 9 | clicks a level, wheel zoom | a floor of rooms, door swings, filled walls | a whole hospital floor, room by room | `rs_page_hospital.log` |
| 10 | - | the same plan, its few grid lines | **honest line:** this file carried no grid, so those lines are worked out from the building, not the author's; ask for the grid with the export | `§GRID_DETECT source=inferred`; "no Hospital source IFC holds an IfcGrid" |
| 11 | - | the clean ground floor plan again | they sent me a model. I have my plans. | S3 |
| 12 | - | trial card, last card | still on trial, testers are welcome | - |

**Not claimed:** parity with a drawing set (notes, reinforcement, sections, dimensions to walls are not in an IFC); any author's grid on Hospital; that it is live.
**Known gaps on screen today, improved later by "part 2":** no outline of what lies below the cut, the roof plan, level names and heights. Each shot is its own re-runnable take for that reason.

## What was changed in the filmed copy of the private model
Names only: the building's name and the levels' names (words that place the client's building taken out) and the site latitude / longitude removed (`mk_db.py`). No element, axis, height or type is touched.

## What changed between the treatment and the takes (each seen on the take, not planned)
- **Beat 4 is the list's own row, not a zoom.** The dimension text and the bubbles are a fixed share of the window's height, so no window size makes `9400` readable on film; the row in the list says it large and the page lights the pair.
- **Beat 11 does not press Esc.** Leaving 2D brought the 3D scene back with a white sky where it had been dark before (seen on the probe take). Reported, not patched, not filmed.
- **A take must wait for the page's own `DONE` line**: the Viewer says "not streaming" once before it starts, and the Hospital was first shot as boxes at 13 %.
- **Hospital costs 40 to 55 s a drawn frame in software.** Loading is done with the drawing held (`quiet`), the move in is a handful of real frames, and the cut carries the picture between them along the take's own camera (`compose.py carried`). Said on the last card.
- **Two cuts from one script.** MAIN: without the author's sheet (the safest choice). ALTERNATE (`build.sh v1 alt`): one more beat, the author's plan as linework only (grid lines, their labels, cut lines, read by layer), wiped over by ours in the same place.

## v2: shot on part 2 (bim-ootb `5ff4df4f6`, 2026-12-24); v1 (`e4739d66b`) is superseded
- Re-taken: S3, S4, S5, S6, S7, H1 (every plan) and one NEW take, S8 (the front elevation: level names and heights). Kept from `e4739d66b`: S1 and S2 (3D, no plan in frame).
- The outlines follow the first drawing of a plan by some seconds (`§PLAN_OUTLINE_DRAWN`); a take waits for them and the wait is cut.
- Words changed with the picture: beat 5 now says the thin lines lie below the cut and a dashed one hides under a floor; the roof is "from above"; a side view follows the roof.
- Evidence for the beats: `~/.cache/rvt_bridge/runs/modeller_2d/rosetta/verify/p2_page.log` (real page, this commit): grid 217 of 217, dimensions 172 of 173, marks 350 of 361, below the cut 11,317 of 11,533 m, hidden 1,554 of 1,635 m, levels 71 of 74, topmost plan 2,939 of 3,075 m, cut lines 4,635 of 4,823 m. Hospital (`p2_mv_hospital_live.log`): verdict FAIL 1 of 13, the 'Unknown' plan; the film shows Level 3 only and claims nothing for the list as a whole.
- Any later change of the drawing: re-shoot by take name (`run.sh`), then `bash build.sh v3` and `bash build.sh v3 alt`.

## BUILD RESULT v2 (2026-12-24; read from the build's own logs, which are git-ignored)
- MAIN `~/Videos/Modeller_2D_The_Plan_Inside_The_Model_EN_v2_2026-12-24.mp4`, 127.96 s; ALTERNATE `..._EN_with_engineers_sheet_v2_2026-12-24.mp4`, 137.83 s; a `_phone` copy of each. Local only.
- Both: `§FILM_CHECKS PASS not_passed=0` (K2 6 typed runs 0 bad · decode 0 errors · frames as the cut list · no black · -16.9 LUFS on MAIN · every spoken beat heard · privacy 0 hits by OCR of every second · 9 of 9 evidence lines in the takes' logs).
- The privacy list is built from the title blocks of the issued sheets; the IFC itself was not on this machine, so its header names could not be added. Digit runs read on screen: none is one of the private model's own numbers.
- **Gap (house style, guide link):** no published guide page describes the Viewer's 2D plans yet, so the last card carries no guide link. Write that section before the film is posted.
- **Seen while filming (reported, not patched):** leaving 2D turned the 3D background white (on `e4739d66b`, not re-checked); the Hospital's Level 3 plan sits at the right of the window, not in the middle of the free space beside the list.

# ▶ AUTHOR ON THE FLY — the sequel, RECORDED AND CUT 2026-12-26 (read this first; the plan below it is its source, and where they differ this wins)
**The owner's words (verbatim, 2026-12-26):** *"You can prepare but hold off cutting as another session is using the GPU. It has prepared a closing which u can reuse here too. Title should be more promo, "Author On The Fly - from moving a grid, add bays, to moving a single line.."* · *"This author film is focussing on the newly added capabilities. It may snap thru quickly from previous films"*
**His go for the card** (verbatim, 2026-12-26): *"You may go ahead as rvt is taking some time, and ask it to wait for u while u finish them"*. **The caveat, his words:** *"add a caveat 'Perf times vary, we are using a HP Victus NVIDIA..'"*: on the credits card; the Revit film's session is told to say the same wherever it shows a time.
**Builder folder:** `scripts/film_author_on_the_fly/`: `narration.py` (beats, words, evidence; run it: `§PLAN verdict=PASS`), `snaps.tsv` (clips of earlier films, start times read from their own build logs and looked at once), `cards.py` (cover and last card). The rest of the builder is copied from `scripts/film_m2d_user_pov/` when the cut starts.
**The shape (his words, later the same day, verbatim):** *"It then begins with an opened model in Modeller canvas, properly famed to begin the moving a line in detail, explaining its panels, view, info etc, then closing.. may squeeze in narrative 'We can now handle what others can in better way..' u may suggest your own."*
| part | about | what |
|---|---|---|
| cover | 3.5 s | AUTHOR ON THE FLY |
| what is already there | 14 s | 7 clips of earlier films, each pointed to by its film's own log (`snaps.tsv`), ending on the shed's new bay |
| **THE LATEST, how each works** | 65 s | never filmed before, so each is shown from the pick to the result, one thing to notice in each (owner: *"Since the new just built are not filmed yet, rethink your script"* · *"linger longer on their workings in rather efficient way"*): **column**, its size read from the building's own columns · **beam**, it finds both centres · **roof over an L**, one roof with its valley · **its edge**, half a metre typed · **furniture**, real shapes, standing on the floor · **Hospital**, 14,400 pieces, each can be picked |
| **ONE LINE, in detail** | 81 s | one opened model, framed whole and clear of the panels · the panels, named as the hand goes to them · Move Grid, the author's own names, 9400 · C1 pulled, nobody speaks · while it is still held: what the colours and the count say · the walk along it · undo, redo · the comparison, said once |
| closing | 24 s | the plan, 9900 · "I sent back a better one" · the card WHAT IT DOES TODAY, 8 s |
| the closer | 15 s | the owner's repeating closer (`scripts/film_closer/`, branch `film/revit-fully-open`, not merged on this day: check), ending on this film's last card, 5 s |
**The opening voice follows his line** (verbatim: *"narrative can be along 'We done a lot to author in our modeller on the fly such as .... Now we showing you the latest..'"*): `narration.py`, beat `snaps`; "Now, here is the latest" falls on the cut to the first new tool.
**The comparison line he offered** ("We can now handle what others can in better way") is suggested as: *"The big programs move a grid too, in models made with them."* / *"This one came from somewhere else. And it just moved."* Reason: Revit has moved columns with their grid for years, so "better" would be challenged; that ours does it on a file made elsewhere is what the film has just shown.
**Found while preparing (code read):** beside the pointer and in the status line the held line was called by its inner id (`gx3`), not C1. Fixed in bim-ootb, branch `fix/gridmove-line-name`: check it merged before take A.
**Decided here, with the reason:**
- **The line stays C1.** All 19 straight stated lines were tried by the shipped rule (`grid_carry.js`, +0.5 and −0.5 m; nothing refused on any). C1 moves 9 and stretches 20 (walls, slabs, four beams, footings), carries the 9400 of the last film, and is the one run from end to end. CD moves more (87, a column among them, and stretches 12), but 83 of those are short bars of one lattice and its bay is no round number: the spare.
- **"Not yet" is out, on the card and in the voice** (owner: *"adding a bay is done in Shed, it is NOT not yet"* · *"just list What is done and remove Not Yet"*). Add a bay was wrongly put there by this session: it is built, W-DXF-ADD-BAY judged=18 fail=0, run again 2026-12-26 on the shed's nine sheets (now under `~/Videos/_recipes_kept/dxf2bim_film_work/why/cli/marked`).
- **The credits name the two BIM engineers** in his final spelling: Adithya S (India), Syafiee MF (Malaysia), "BIM engineers, sharing valuable project work experience".
- **No test is run again where its log is there to read** (owner: *"need not do tests if their logs are present to infer success from"*).
- **The newest tools are filmed for this film** (owner: *"Do the gap on just built, use GPU once rvt session has finished"*): `takes_new.js` (frame, roof, chair, hospital; public models), rehearsed without the card by `rehearse.sh`; each take asserts what it shows and a take that is not PASS is not used.
- **The graphics card:** the Revit film's session goes first (its word, 2026-12-26 11:16: no take started yet, waiting for two merges, no time given); every take runs alone under `gpu.lock` and `browser.lock`.
- **Earlier clips are cropped to the middle** (about 72 % of the width): their burned-in captions and chips lie at the edges. Parts II to IV are kept as 1280-wide copies only: good for 1.6 s snaps, not for a held shot.
- **The colours are explained while the line is still held:** they go at the release.
- **Hospital: still or orbit only.** A drag step there takes 0.5 to 0.7 s (SPEC_MOVE_GRID §6).
**G7, prior art (2026-12-26):** Revit has had it for years: columns with "Moves With Grids" follow their line (Autodesk help, "Lock Columns to a Grid", READ). Tekla Structures: objects bound to grid lines follow (its support pages, seen in search extracts only: the page did not open here, so it is NOT on the card until read). Bonsai authors natively on IFC (its page READ); no statement found that elements follow a grid axis. usBIM.editor edits IFC online (page READ); no grid found there. IfcSheet and IFClite edit properties, not geometry (search extracts). **So: never "first", never "only we"; "breakthrough" is not said.** What the card says is only what this does: in a browser tab, on a model somebody sent, with no constraints set in it beforehand.
**Gates:** G1, G2, G3, G5, G6 built and witnessed · G7 done but for Tekla's page · G4 (a lost room) not used · **G8 open** (the graphics card) · **G9 drafted** (ModellerGuide, its own draft pull request; pictures come from the takes) · the export's wait on Structure (about 30 s, machine busy) to be timed alone and told on screen.
**Takes to make:** the four of `takes_new.js` · A (Structure, one take, everything of ONE LINE) · P (export, the Viewer, key `2`, C1–C2 9900). Structure is PRIVATE: the names-only copy, its rules above; its Properties panel and Outliner are on screen in this film, so the privacy check reads every second of them.

**ACCEPTED. The owner on v2, verbatim, 2026-12-26: *"Very nice. Make note that this is one more good film making."*** What made it so, for the next film: `prompts/FILM_NARRATION.md`, HOUSE STYLE — SHOW IT WORKING.
**BUILD RESULT v2 (2026-12-26):** `~/Videos/Author_On_The_Fly_EN_v2_2026-12-26.mp4`, 198.4 s (story 183.5 s + the closer), and `_phone.mp4`; local only. `§FILM_CHECKS PASS not_passed=0`: no voice over a key (5 runs), 4,405 frames as the cut list, no black, -17.0 LUFS, no silence over 7 s but the pull, every spoken beat heard, 184 seconds read for private words: 0 hits, 12 of 12 evidence lines. v1 is in `~/Videos/_drafts/`. **Before it is posted:** the guide page (BIMCompiler #2183, a draft for him to read) and its pictures.

**HOW IT WAS FILMED (say it as it is):**
- Real page, real mouse and keys, on the graphics card at 45 to 60 pictures a second, true speed: column, beam, roof, its edge, furniture, the one line. Between two views the camera is moved for the film, eased, never while the line is held.
- Hospital's turn is drawn picture by picture and played at 24 a second (live it ran at about 12 on this machine); the pick of one of its members is a real click.
- The closing plan is the file the Modeller exported at the end of that same take, opened in the Viewer, software drawing.
- The Structure model on screen is the names-only copy with every element id replaced (`mk_ids.py`: 0 old ids, 0 element numbers left).
- **Found while filming, fixed in the app:** the panel "What this edit did" called the line `gx4` (bim-ootb #4361); cropped out of this cut.

**DONE LIST (the card WHAT IT DOES TODAY), each row with the recorded pass it rests on:**
| row | recorded in |
|---|---|
| Move a grid line | W-GRID-CARRY 10 / 0, W-GRID-OWN-PAGE 10 / 0, W-GRID-EXPORT-PAGE 4 / 0 |
| Add a bay (shed) | W-DXF-ADD-BAY 18 / 0, W-BAY-RIDE 6 / 0 |
| Columns, beams | W-COLUMN 24 / 0, W-BEAM 54 / 0 and their page runs |
| Walls: line, rectangle, arc; join, split, mirror, offset, copy | W-WALL-DRAW 23 / 0, W-WALL-JOINS 19 / 0, bim-ootb #4032 #4034 #4038 with their witnesses |
| Doors, windows: place, resize, slide | W-INSERT-OPENING 5 / 0, W-FAMILY-FLEX 30 / 0, W-SLIDE-REAL-WALL 9 / 0 |
| Floors, ceilings, roofs, L / U / T | W-CLASSED-OPS 23 / 0, W-ROOF-SKELETON + W-OUTLINE-OFFSET 28 / 0 |
| Rooms, furniture | W-ROOM-AREA 10 / 0, W-ROOM-MOVE 11 / 0, W-PALETTE-FURNITURE 24 / 0 |
| Levels, types | W-LEVELS 35 / 0, W-OPENED-LEVEL 12 / 0, W-TYPE-EDIT 60 / 0 |
| Big models | W-DRAW-TOGETHER 20 / 0, W-STRUCTURE-HELD 15 / 0 |
| IFC in, IFC out | W-GRID-EXPORT-PAGE 4 / 0: 215 of 215 elements by their own ids |

# ▶ THE SEQUEL — FILM PLAN 2026-12-26 (superseded where the part above differs): "Move One Line" (working title). PLAN ONLY, nothing recorded
**The owner's words (verbatim, 2026-12-26):** *"It be amazing to show on film then. Quite a breakthru for our suite to now edit literally anything. Plan a film."* · *"The best last film to follow is the Modeller 2D grid"*. So it follows the film above: the same model, the same two voices and form, the same builder copied (`scripts/film_m2d_user_pov/`), and its story goes on where that one stopped.
**The link (checked in the model 2026-12-26):** beat 4 above ends on the bay C1–C2, 9400 mm: *"I can set out from that."* Both are straight lines of the author's own grid, 9,400 mm apart. On C1 lie 57 beams, 6 walls and 3 footings; walls, slabs and beams end at it (boxes in plan, to be proven on the take). No column stands on C1 or C2.

**Who, and the one feeling.** The same user, a week later: the client wants that bay half a metre wider. They have the model, not the program it was drawn in. At the end they feel: **"I changed it myself, and the building stayed a building."**

| # | what the user does | what the screen shows | spoken (draft; F = the user, M = the colleague) | gate |
|---|---|---|---|---|
| 0 | - | cover card | F: They sent me a model. Now they want it changed. | - |
| 1 | - | the last film's own shot: the bay C1–C2, 9400 | F: Nine metres forty. The client wants nine ninety. | - |
| 2 | opens it in the Modeller | the frame in 3D; a beam clicked as it was before (nothing to take hold of), then the same beam clicked now: its handles, its size | F: Somebody else drew this. Can I even touch it? M: The walls and floors, always. The frame, since this week. | G1 |
| 3 | presses Move Grid | the author's lines and bubbles, C1 among them | F: The same names as on my plan. | G2 |
| 4 | takes C1 and pulls | **the peak: no words while it moves**; the frame follows; released at 0.5 m; held 2 s | F: One line. And everything on it came along. | G1 G2 G3 G8 |
| 4b | walks up and along C1 | one shot, no cut: the longer beam, the wall, the floor's edge, the footing, each held | F: The beam. The wall. The floor. Even the footing underneath. | G1 G3 |
| 5 | stops at the beam | a small drawing beside it, labelled as drawn: longer, the same thickness | M: A beam gets longer. It never gets fatter. | G3 |
| 6 | pulls much too far; Ctrl+Z | red, and the reason; one press, back | F: And if I go too far? M: It says so. One key, and it never happened. | G4 |
| 7 | picks the building's own section in the Palette; a column; a beam between two columns, a click by each | the column stands, the beam finds both centres | F: I need one more frame here. It already knows the sizes this building uses. | G5 |
| 8 | exports; opens the plan (key `2`) | **the pay-off: the same plan as the first film, the same bay, now 9900** | F: Nine metres ninety. Nobody had to draw it again. | **G6** |
| 9 | - | the honest line | M: The pipes and the cables do not follow yet. | - |
| 10 | - | trial card, prior art, last card with the guide's address | F: They sent me a model. I sent back a better one. | G7 |
Length and pace: see THE SHAPE below. One number a beat at most; 9400 and 9900 carry the story.

**"Literally anything", as far as it may be said:** walls, floors, columns, beams, footings, members: what holds the building up. NOT "anything": pipes, ducts and cables read from a file are not edited, by the owner's decision of the same day; stairs and curtain walls cannot be drawn yet. "Breakthrough" waits for G7.

**THE USER'S EYES, NOTHING IMPORTANT JUMPED (owner, 2026-12-26, verbatim: *"Truly show the user POV, not to jump important effects"*).** This binds the takes and the cut:
1. **Every change is seen whole:** the hand goes to it, takes it, the thing changes, it comes to rest. No cut between the press and the rest. The film above cut there because the page could not animate; here the change IS the film.
2. **The pull (beat 4) is one unbroken shot at its true speed,** from the pointer reaching C1 to the frame at rest, wide enough to see the whole bay.
3. **Then the user walks up and looks (beat 4b, new), as a person would,** in one moving shot along C1 with no cut: a beam that got longer · the wall that went with it · the floor's new edge · the footing underneath, moved whole. Each is held 2 s, the length read off the screen before and after where the page shows it.
4. **Undo is watched too:** the frame goes back in view; the red stays on screen long enough to read its reason (3 s).
5. **The way home is not skipped (beat 8):** Export pressed, the file named, the Viewer opening it, key `2`, the plan drawing itself, the eye going to the bay: 9900.
6. **A wait is shown or told:** a long one may be shortened, with its real seconds written on the picture; never hidden in a cut.
7. **No view the user could not have:** no camera the hand did not move, no lit-up parts the page does not light. So beat 2 is done by clicking: a beam clicked before (nothing to take hold of) and the same beam clicked now (its handles and size), not by a colouring made for the film.
8. **The drawing of beat 5 stays small and comes last,** beside the real shot and labelled as drawn; it explains what was just seen and replaces nothing.
Length follows from this: about 3 minutes. If it must be shorter, beat 7 goes to a film of its own; beats 4, 4b, 6 and 8 are never trimmed. **For G8:** what the pull shows while the hand still moves (today: a line and tinted elements, the shapes change on release) is to be measured; if the frame only jumps at the release, that is the first thing to improve before filming, not to be covered by a cut.

**THE SHAPE (owner, 2026-12-26, later the same day, verbatim: *"A first action elaborated to convince that it is really working intuitively and showcase the controls. The rest of the list can be simply fast snap thru with a summing narration saying that authoring is covering also.."*). This decides the length and the pace; where the table or rules 3 to 5 above say otherwise, this wins.**
| part | about | what |
|---|---|---|
| Opening | 15 s | the plan, 9400; "the client wants nine ninety" |
| **ACT 1, one action in full** | 80 s | pulling C1, elaborated, with its CONTROLS seen in the hand strip as they are used: turn the model · Move Grid · hover, the line answers · press and pull, the length running beside the pointer · Ctrl+click on one wall: this one stays, and again: it comes · let go · look round it (the beam, the wall, the floor, the footing) · Ctrl+Z, it all goes back · Ctrl+Y, it is there again. Rules 1, 2, 3, 4, 6, 7 above hold here without exception: no cut, true speed |
| **ACT 2, the rest, snapped through** | 30 s | 2 to 4 s each, the result landing on the cut, real key sounds, no explaining: a column · a beam between two · a wall · a door into it · a floor · a roof over an L · furniture · a level raised · the 9900 on the plan. ONE summing voice over all of it, not one line per item: *"And it is not only changing what is there. Columns, beams, walls, doors, floors, roofs: you can author the building here too."* |
| Close | 15 s | the honest line; they sent me a model, I sent back a better one; cards |
About 2:20. What a snap shows is still a real take of the real page at its end state, each with its own gate; nothing in Act 2 is claimed beyond being there. The pull past the limit (beat 6) becomes one snap, or stays out if G4 is not built. The 9900 on the plan stays the LAST snap and is held 3 s: it answers the opening. Stairs and curtain walls join Act 2 only if they are built by then.
**Gates change with it:** Act 1 needs G1, G2, G3, G8 and the frame moving WITH the hand (today it is only coloured until release); Act 2 needs G5 (built) and G6 (red) for its last snap. The walls, doors, floors, roofs and furniture are built and witnessed (Long March Parts I to V; W-ROOF-SKELETON; W-PALETTE-FURNITURE).

**GATES, STATE 2026-12-26 evening (replaces the states in the table):** G1, G2, G3, G5, G6 BUILT and witnessed; the frame moves with the hand (a step 21 ms, the release 0.4 s, measured in software drawing); the whole story run once on the Structure model: open, pull C1, one undo, export, the Viewer's plan reads "C1–C2 9900 mm". On C1 nine pieces move whole and twenty change length (walls, floors, four beams, footings; no column): compare the other lines before the storyboard is frozen.
Open: G4 (a lost room), G7 (prior art), G8 on the graphics card, G9 (the guide page). The export takes about 30 s on that model with the machine busy: time it alone; the film tells the wait.

**GATES (each proven by a witness before its take):**
| gate | state 2026-12-26 |
|---|---|
| G1 the file's structure is held with its own shapes, the walker's stand-ins not laid over it | OPEN: measured (MODELLER_MASTER, STRUCTURE HELD), to build |
| G2 Move Grid lays the file's own lines and labels | OPEN (Q2) |
| G3 everything on the line follows, not only near the hand | OPEN (Q3) |
| G4 what no longer fits is flagged | overlaps: today. A lost room: OPEN (Q5); the beat then shows an overlap only |
| G5 column, beam, column snap | BUILT: W-COLUMN-BEAM, W-COLUMN-PAGE, W-BEAM-PAGE (#4355, #4356) |
| **G6 the export keeps the edit AND the grid** | **RED, measured 2026-12-24: moved columns were written at their OLD place (44 of 44) and 0 rows of the file's grid came through. Beat 8, the pay-off, is false until both are fixed** |
| G7 prior art: grid lines that carry columns and beams are old in the programs that draw the model (Revit; to be checked and credited); the question is who does it on an imported IFC, and in a browser | OPEN: search before the script is voiced |
| G8 the pull is smooth enough to be filmed at its true speed | not measured; the film above drew in software at seconds a frame, so this one take needs the graphics card, with the owner's word first |
| G9 the ModellerGuide has its page: Move Grid on the file's grid, columns, beams | OPEN; the film above went out with no guide link, this one should not |

**Material rules, as above:** on screen only "Structure"; the names-only copy (`mk_db.py`), no coordinates; the OCR privacy check. Beat 7 may move to the Garage (public) if the frame of "Structure" leaves no clear place for a new column. The strip shows exact input only; what explains goes to its own labelled line (owner 2026-12-24).
**Order:** G1, G2, G3 (the next Modeller step) → G6 → G4 → G7, G9 → the words frozen from the takes' own logs → takes → cut → the owner's one viewing.
