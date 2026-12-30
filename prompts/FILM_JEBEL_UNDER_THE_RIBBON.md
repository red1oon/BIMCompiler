# ⚠ DO NOT REMOVE — film "Jebel, under the ribbon": the plan, its checks and its build record

```
SCOPE: one short film (75 to 90 s) made under "resume rvt": the Modeller as a Revit alternative, on the private
building, the ribbon on. Read the log after every run; the exit code is not evidence. COUNTS ONLY: no name of the
project, a drawing, a place or a file on screen or in this file. Films and stills never go to git, only scripts.
The brief with the owner's words: bim-ootb prompts/RVT_LANE_LOG.md §RVT-FILM-HARD-SHAPES. The bar to mimic:
prompts/FILM_REVIT_GAP_MAP.md and scripts/film_revit_gap_map/. House rules: prompts/FILM_NARRATION.md.
```

## The ask (owner, 2026-12-31, verbatim, in his order)
*"Your film is to boast more of the Ribbon and Revit parity, where all the Jebel difficult shapes are solved."* ·
*"u need not go thru the Ribbon features .. just in the course of showing off the parts"* ·
*"But maintain the Revit parity upbeat by talking abit of the zero learning curve"* ·
*"You got old UI.. toggle should replace menu either not both"* · *"And you should get the ground roads etc.. pause to check"* ·
*"Your film should highlight the ribbon menu been used to eliminate learning curve and focus on further modelling potential to each discipline part, edit, showing costs, then undo."* ·
*"Film need not be too exhaustive, a quick show of competency as a Revit alternative, without teaching as Modeller session does that"*.
Credits (owner, 2026-12-31): *"our project need not credit internally but the usual upstream and 2 BIM guys"* · *"Credit also RvtIO"*.

## What is true today (binds every word; each row has its line in a log)
| fact | state | where |
|---|---|---|
| the ribbon replaces the tools, never both | live since bim-ootb #4460; the left panel lists parts by name since #4465 | `ui.js`: 0 of the tray's buttons seen with the ribbon on |
| the ground is in the architecture file only | 153,381 strokes drawn; stored black shown light on the dark canvas | `§SITE-LINES-OPEN`; LOG §RVT-FILM-HARD-SHAPES check 2 |
| a wall, a column, a beam: edit, cost line, undo | PASS on this building, 2026-12-31 | LOG §RVT-SERVICE-HELD result table (check 3) |
| a pipe, a duct: a click takes hold of it, then the same | PASS on this building; W-SERVICE-HELD PASS | the same table (check 4); branch `feat/rvt-service-held`, NOT live until pushed |
| the edit beat pressed through the ribbon (Move, the stretch typed, the cost line read from the screen, Undo on the quick row) | rehearsed headless on the air file: see BUILD RECORD | private `runs/film_jebel/rehearse.js` |
| a move alone changes no quantity: the cost line reads +0 | so the edit shown is a STRETCH (typed `x1.5` in the dimension field), never a move | LOG, the same table |
| saving back | 5 of 45 kinds of edit; a pipe's or duct's edit does NOT reach the `.rvt` | LOG §RVT-SAVE-BACK-GAP |

## Beats (about 80 s; no lesson, no list of features)
| # | on screen (the Modeller, ribbon on; one file opened a beat) | hand | said (upbeat, short) | the one number, its source | witness line of the take |
|---|---|---|---|---|---|
| 0 | cover: two-colour chapter card, the owner's title | | | | |
| 1 | architecture: the building whole ON ITS GROUND (roads, bays, planting), path `site` from its start; the ribbon alone on top | Open, the file | "If you know Revit, you already know where everything is." | none | `§TAKE_SEEN`; ribbon on, tray buttons seen 0; `§SITE-LINES-OPEN lines>0` |
| 2 | one glide over the hard shapes: great roof, its edge, the tower, the cables (paths `roof`, `edge`, `tower`, `cables`) | none | "Every hard shape of this building, read from the Revit file." | 50,272 of 56,092 parts right against Revit's own export · LANE §5 | camera target inside each part's box; `§TAKE_SEEN` a shot |
| 3 | structure: click a column; Move on the ribbon; `z1.5` typed; the cost line; Undo | click, the ribbon button, 4 keys, Enter, Undo | "Same place, same habit." | the cost line as the page prints it | `§MODELLER select`, `§NUMSCALE`, the pin's text, box back after Undo |
| 4 | architecture: a wall, the same rhythm | the same | "Zero learning curve." | as printed | as 3 |
| 5 | plumbing: a click takes hold of a pipe; the same rhythm | the same | "A pipe." | as printed | `§SERVICE-HELD`, then as 3 |
| 6 | air: a duct; the same rhythm | the same | "A duct. Edit, cost, undo." | as printed | as 5 |
| 7 | ours beside Revit's own picture, the swipe (the frames in hand; site strokes painted from `userData.rgb` on white) | none | "Beside Revit's own picture." | the outline agrees on 100 % of the building's pixels (three frames) · LOG CLOSE 2026-12-30 fifth session | the three frames' outline figures re-read from `runs/picture` logs |
| 8 | one card: HAVE / PART / NOT YET, from one data file; the save-back sentence | none | none | 5 of 45 kinds of edit go back · LOG §RVT-SAVE-BACK-GAP | the card refuses to draw without its data |
| 9 | the closer; last card 5 s: rvt-rs (the reader), RvtIO (the writer), Adithya S (India) and Syafiee MR (Malaysia), MIT, the owner's contact, the guide link | | | | `§END_*`, `§TENSION_VERDICT` |

## Wording that binds
- Never "saves back to Revit" without its limit. True and short: *"Some edits go back into the .rvt today: marks, comments, a moved wall or column. The rest is next."*
- One ribbon tab is compared so far: no line says "the whole ribbon". No Autodesk artwork or logo. Beat 7 is captioned "Revit's own picture".
- Outside views only; no file name on screen (the file chooser is not filmed; the hand strip shows the chosen discipline, not a name).
- Every figure is the take's own or the gate's. The waits are cut; the last card says so. Any time shown carries the machine caveat.
- The hand strip holds only the take's own clicks, keys and chosen files. No voice over a key.
- No lane, session or tool of ours is named in the credits.

## Decided by the builder (details inside the film; one line each)
- The edit shown is a stretch along the part's longest side by half, typed in the dimension field: it is the one edit whose cost line is not zero.
- A click straight after a selection misses, because the selection glides the camera: every take waits for a still camera before a click (found by W-SERVICE-HELD).
- The left panel stays FOLDED and the Properties panel is closed in every take: the first lists each part with its Revit ElementId, the second prints the storey's name, and both name the building's kind (seen in the rehearsal's one frame). Take witness `§TAKE_LEAK`: no text on screen equals a storey name or an element name of the opened model, else the take fails.
- One file a beat, never the seven in one scene: the Modeller opening several files as one model is not built (LOG §RVT-FILM-INSIDE-OUT), and plumbing alone is near 0.9 GB.

## Build route (copy `scripts/film_revit_gap_map/`; work folder private `~/.cache/rvt_bridge/runs/film_jebel`)
1. `oo/` = a snapshot of the app from the branch that holds §RVT-SERVICE-HELD (after its merge: from `origin/main`), with `COMMIT`.
2. `take.js` takes: `site`, `shapes`, `col`, `wall`, `pipe`, `duct`, `swipe`; one take a run, under the graphics card's lock (`gpu.sh`: refused when another program holds over 3.5 GB of it).
3. `narration.py` (cues, no line over a key) → `voice.py` (local) → `cards.py` (cover, the HAVE / PART / NOT YET card, last card) → `compose.py` → the closer → `checks.py` → the phone copy. Draft to `~/Videos/_drafts`.
4. One frame a mark is looked at once by the builder; after that, witness lines only. The owner sees the draft before anyone.

## BUILD RECORD
- 2026-12-31: plan written. Checks 1 to 4 of the brief hold (table above).
- 2026-12-31, rehearsal of the edit beat through the ribbon, headless, the air file (`rehearse.js`, `rehearse.out`): **PASS.** The click took hold of a duct (115 ms), the tray's buttons seen 0, Move pressed on the tab of our own tools, `y1.5` typed and Enter,
  the cost line read from the screen: 1.802 m to 2.703 m, material +47 at 52 a metre, labour +1,548 s; Undo pressed on the quick row; the duct's box as before. The quick row holds: Home, Open, Save, Undo, Redo, view, Section.
  Seen in its one frame: the Move button lives on the tab `DAGeVu`, not on a Revit tab, so the film says "the ribbon" and never "Revit's Modify tab"; the cost line stands bottom left, over the left panel when that is open.
- NEXT (not built): `scripts/film_jebel_ribbon/take.js` and the rest of the route above. Nothing is recorded yet.
