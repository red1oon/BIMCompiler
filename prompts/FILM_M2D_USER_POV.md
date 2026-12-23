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
| 4 | wheel zoom to one wing | bubbles, and the dimension between two axes | nine metres forty from one line to the next: I can set out from that | RS1 217 of 217, RS3 172 of 173 (`rs_page_final.log`); the figure read from the drawn text of the take |
| 5 | wheel zoom into the hall | solid cut walls and columns, type marks | what is cut is solid; each beam says its size | RS5 906 of 906, RS6 311 of 323 |
| 6 | keys: down, return | basement, level 1, roof | nobody drew these; each is cut from the model when I ask | take log, one `§PLAN_CAPTION` per plan |
| 7A | (ALTERNATE cut only) | the author's own cut lines and grid, linework only, wiped over by ours in the same place | the author's sheet, and ours | RS1, RS4 4,716 of 4,823 m |
| 8 | opens the Hospital, key `2` | Hospital 3D, then the list | now a harder one | public model |
| 9 | clicks a level, wheel zoom | a floor of rooms, door swings, filled walls | a whole hospital floor, room by room | `rs_page_hospital.log` |
| 10 | - | the same plan, its few grid lines | **honest line:** this file carried no grid, so those lines are worked out from the building, not the author's; ask for the grid with the export | `§GRID_DETECT source=inferred`; "no Hospital source IFC holds an IfcGrid" |
| 11 | key `Esc` | back to the 3D model | they sent me a model. I have my plans. | take log `§GRID_MODE state=exit` |
| 12 | - | trial card, last card | still on trial, testers are welcome | - |

**Not claimed:** parity with a drawing set (notes, reinforcement, sections, dimensions to walls are not in an IFC); any author's grid on Hospital; that it is live.
**Known gaps on screen today, improved later by "part 2":** no outline of what lies below the cut, the roof plan, level names and heights. Each shot is its own re-runnable take for that reason.

## What was changed in the filmed copy of the private model
Names only: the building's name and the levels' names (words that place the client's building taken out) and the site latitude / longitude removed (`mk_db.py`). No element, axis, height or type is touched.
