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
