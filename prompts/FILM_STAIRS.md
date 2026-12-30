# ⚠ DO NOT REMOVE — FILM "Two Clicks Up" (the Modeller's Stair tool): spec, evidence, build record. Read the log after every run; an exit code is not evidence.
SCOPE: one short film (90 to 150 s with its closer) of the Stair tool of the Modeller (bim-ootb `prompts/SPEC_STAIRS.md`), on the Duplex (public sample), from the user's seat.
Films are never pushed; this file and the scripts are. No GPU, no bake: software drawing, one picture at a time. Builder: `scripts/film_two_clicks_up/` (`build.sh` holds the whole route), copied from `scripts/film_author_on_the_fly/`.
Owner, 2026-12-30 (verbatim): *"Stairs making fit for a nice film on its own? Use an Opus agent to do that if so."*

## ▶ RESUME HERE — stopped 2026-12-30, on the coordinator's word (the owner's usage limit). NO FILM EXISTS YET: no real take, no cut
**Done:** the spec · all scripts (syntax checked) · the voices of the OLD words (56.2 s, `~/.cache/film_two_clicks_up/voice`) · one rehearsal of take a on the Duplex, 8 of 8 PASS (`logs/take_a.log`: 16 risers, steps lit 0 of 128 against, `cut=[49,122,187]`, undo and redo). That rehearsal's build was `2d186864f` with the lit-steps change not yet committed; its cameras were changed after it.
**Never run:** take b (wall, type, close) · take o (`take_open.js`, the .rvt opening) · `scan_rvt.js` (which Snowdon file) · `compose.py`, `checks.py`, `build.sh cut`. Expect faults in them.
**Next, in this order** (each waits for a clear machine: `bash calm.sh`; heavy steps at most 6 GB, alone):
1. `OO=~/bim-ootb UDD=<new folder> node scan_rvt.js "<Structural.rvt>"`, then Architectural, each inside the 6 GB scope as `build.sh` does. Read `§SCAN_OPENED`, `§SCAN_PAIR`, `§SCAN_VERDICT`.
2. A place found: move takes a and b to that file (opening, feet, cameras, cut positions). None: keep the Duplex and show the change of model openly; report the numbers.
3. Words: beat `file` is NOT in `narration.py` yet (take o needs its 4 lines: can I open it · it asks one thing, once · the whole model · the tool), and it comes before `open`; reword `open`; `compose.py` then takes it as take `o` (mouse already in picture pixels, dsf 1). Voices again.
4. Take o: links to the seven Snowdon files are in `~/.cache/film_two_clicks_up/Snowdon Towers` (read only). First `PROBE=1` to find the row's place in the file window (`ROW_X`, `ROW_Y`, `ROW_H` are guesses). Run it as `systemd-run --user --scope -p MemoryMax=6G -p MemorySwapMax=0 bash run_open.sh ...`.
5. `sync.sh` from bim-ootb main (holds #4443), QUICK=1 rehearsals of a and b, then the real takes on that ONE build, `build.sh cut v1`, read `checks.log`.
**For the owner to settle:** the film shows a click on "I affirm" (I am a licensed Revit user). · **Found in the app:** the Open list says "Open local .db / .ifc…" though it takes a .rvt too. · **Guide:** no published words on the Stair were found in ModellerGuide when this was written; check again before posting, for the last card's link.

## Title (proposal, the owner's to change)
**Two Clicks Up**, sub-line "a stair that counts its own steps, and opens the floor above".

## Form (FILM_NARRATION.md: HOUSE STYLE, SHOW IT WORKING, THE USER'S HAND, THE CLOSER, THE TWO BIM ENGINEERS)
- Three bands. TOP: the user's hand, ONLY what the take's own record holds (keys, clicks), on the picture where it was made (owner's correction, 2026-12-24). MIDDLE: the real page. BOTTOM: the words spoken. No word of the film stands in the top band.
- F = the user, M = the colleague (Kokoro, local). No line is spoken over a key; real recorded key presses. One number a beat at most.
- The page is drawn and shot picture by picture in software (`GL=sw`): the hand's pace is a person's, a wait is short. The last card says so. No time is claimed anywhere.
- Between two views the camera is moved for the film, eased; never between a press and its result.
- The end answers the beginning: sixteen steps become eighteen, on every stair of the type.

## The opening (owner, 2026-12-30, verbatim)
> *"During film, it be good that it shows rather important snips of opening, choosing rvt file and it opens whole model on canvas, and selecting the tool. May remove frames that is waiting time. May speed up the start sequence as user is familiar but a non show of such sequence may leave doubts"*

So the film starts with the real sequence, every step seen, waits cut, sped up where it is only familiar:
| step | exact input | on screen | proof |
|---|---|---|---|
| 1 | - | the Modeller, empty | `§TAKE_MARK`, 0 elements |
| 2 | click Open, click "Open local .db / .ifc…" | the page's own list | `§MODELLER-OPEN chooser open=true` |
| 3 | the file chosen in the browser's own file window | that window, the Snowdon file's name | `§MODELLER-OPEN chooser pick local=`, `§RVT_OPEN_START … bytes=` |
| 4 | click "I affirm" | the agreement box, whole | `§RVT_AFFIRM state=affirmed … shown=true` |
| 5 | - (the wait is cut) | the reader's progress, then the model appearing | `§RVT_OPEN_ROUTE via=tab`, the model's elements counted |
| 6 | click Stair | the tool on, on that model | `§STAIR tool on` |
- **The file window** is the browser's own (GTK) one: it is not part of the page, so step 3 is filmed on a private virtual display (Xvfb), never on the owner's screen. If it cannot be filmed, the film says so on its last card and does not draw one.
- **Which file:** chosen by numbers (`scan_rvt.js`): opens whole in the tab under the 6 GB cap; two levels a stair can join; a foot where the tool's own fit finds no wall, a floor under it, a floor to arrive on, and something over it to open. Files are Autodesk's public samples, read only, never written beside.
- **If no Snowdon file lets the stair beats work:** say so with the numbers; the stair beats stay on the Duplex after the .rvt opening, and the film shows the change of model openly.

## Beats
| # | exact input | what the screen shows | proof (a `§` line of the page, or a number read from it) |
|---|---|---|---|
| cover | - | card | - |
| open | - | the Duplex whole | `§TAKE_MARK open`, elements counted |
| ask | click Stair · storey Level 1 chosen · `0.2x0.25x0.914` typed | the tool on, its field filled | `§STAIR tool on` |
| foot | click the foot, the hand moves | the outline at the size the stair will have | outline read from the scene: 3.75 x 0.914 |
| steps | second click | the stair, seen from the side | `§STAIR commit … risers=16 riser=0.193750` |
| hole | - (the same click) | the slab, its finish and the ceiling open over the flight; the panel's three rows | `§STAIR-HOLE … cut=[<the slab>,<its finish>,<the ceiling>]`, `§PLACED_REPORT`; rays through the floor: 0 hits inside, >0 1 cm outside |
| undo | Ctrl+Z, then Ctrl+Y | the stair gone and the floor closed, then both back | op-log cursor; the same rays |
| wall | two clicks across an outside wall | the stair stands in the wall; the panel names it | `§STAIR-FIT … through-wall=[…]`, the panel row = the file's own name |
| type | one stair clicked, `riser=0.18` + Enter in the type field | every stair of the type counts again | `§TYPE commit`; both stairs 18 risers by their boxes |
| close | - | the stair and its opening | - |
| done | - | card: what it does today, each row resting on a recorded pass | W-STAIR 28/0, W-STAIR-HOLE 26/0, W-STAIR-PAGE 12/0 |
| closer | - | `scripts/film_closer/`, ending on this film's last card, 5 s | `§END_*`, `§TENSION_VERDICT` |
A beat whose proof is not in its take's log is cut, never narrated.

## Decided here, with the reason
- **The stair stands on clear floor in the south living room** (foot 5.3, -12.8, rising to -y), not where W-STAIR-PAGE clicks: there it also passes through inside walls, and the panel's first screen would be a list of faults. Here it fits, and opens a slab, its finish and the ceiling under it (seven openings at the witness's place, three here).
- **The house is cut open with the page's own Section button** (plan, then section X at 5.9 m), so no view is one the user could not have.
- **The served tree is a copy** of the worktree's files (`~/.cache/film_two_clicks_up/tree`), so a merge or a clean-up there cannot change the page under a take; `sync.sh` names the state copied; each take prints that and the hash of the nine stair files before and after.
- **The treads must be lit:** the takes count the stair's triangles whose normals point against their own side (0 wanted), because such a stair is drawn nearly black (bim-ootb SPEC_STAIRS §3d); the cameras look from three-quarter above.
- **Memory:** every heavy step runs alone in a scope of at most 6 GB, no swap (`build.sh`).

## Not claimed
Landings, turns and rails; headroom; that a stair cannot be drawn elsewhere; that it is live (the build filmed is bim-ootb branch `feat/stair-report-panel`; its state is in the takes' logs, `§TAKE_TREE`).

## Words: `scripts/film_two_clicks_up/narration.py`. Frozen from the takes' logs.
