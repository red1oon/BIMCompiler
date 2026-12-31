<!-- Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com> · SPDX-License-Identifier: MIT -->
# ⚠ DO NOT REMOVE — FILM FACTORY: one lesson file in; the test, the online help page, the panel's tip and the film out

```
SCOPE: how the Modeller course's films are made fast (lane of prompts/MODELLER_MASTER.md; the lessons = prompts/MODELLER_COURSE.md).
BUILT 2026-12-31: `scripts/film_factory/` (`engine/build.sh` holds the whole route). House style stays prompts/FILM_NARRATION.md; where this file is silent, that one rules.
Read the log after every run. Films are never pushed, only scripts, lessons and logs. No graphics card, no bake, no window on the owner's screen.
```
Owner, 2026-12-30 (verbatim): *"OK, thus craft the course on what we have without showing those gaps.. We do that on new session. Decide if you can devise a factory format to produce the films more rapidly"*

## §0 Decision: YES. What was measured first
| fact | source |
|---|---|
| The machine's part of a film is already short: "Author On The Fly", five takes in 16 min, then voice, cards, cut and checks in about 6 | its logs of 2026-12-26, 11:35 to 11:51 and 11:58 to 12:04 |
| Its builder was mostly written anew: of `compose.py`, 19 to 37 % came from the film before; `cards.py` 31 to 56 %. Only voice, key sounds and one check are really shared (86 to 97 %), as copies in each folder | line comparison of four builders, 2026-12-30 |
| Eight JASAD lessons were built in ONE day (2026-12-20) from one kit plus one data file each (4 to 8 KB) | `scripts/film_jasad_tutorial/episodes/` |
| A Modeller lesson written as ROWS runs with no script of its own: 14 of 14 steps right (four walls to size, a floor from the walls, undo, redo), 3 to 5 s to open and 6 to 7 s for the steps | a trial on the live code, 2026-12-30 |
| One moving picture in software drawing at 1920 x 840: median 3.2 to 3.5 s, two runs side by side | the same trial |

So the time goes into writing a script and a cutter for each film, and into recuts. The factory removes the first and makes the second cheap.

## §1 The principle
**A lesson is a list of steps. The same rows are the test, the online help page, the Help panel's quick tip and the film** (the last two added by the owner's flow, MODELLER_COURSE §1a)**.** What the book says "you should see" is what the test asserts and what the film shows. No lesson holds code; a need the rows cannot say is added once to the engine, for all lessons.

## §2 The lesson file — `scripts/film_factory/lessons/NN_name.json`
```
{ "unit": 2, "title": "Four walls to size", "from": "u1_end", "book": "why this matters …",
  "steps": [
   { "do": "click",  "on": "Wall",                          "expect": "§WALL tool on",         "book": "Start the wall tool.", "see": "A shape button beside it" },
   { "do": "type",   "in": "thickness", "text": "0.2" },
   { "do": "ground", "at": [-5,-4],                          "say": ["F: How do I get eight metres exactly?", "M: Type it."] },
   { "do": "ground", "at": [5,4],  "move": 1.2,              "expect": "§WALL commit rows=4",   "see": "Four walls, every corner closed" },
   { "do": "look",   "to": "corner", "move": 1.5 },
   { "do": "hold",   "s": 1.5 } ],
  "save": "u2_end" }
```
- **Verbs, the whole list:** `click` · `type` · `choose` · `ground` (a click on the model) · `key` · `pick` (an element) · `look` (a named view) · `hold` · `count` (a number read from the model) · `card`.
- **Names, not selectors:** "Wall", "thickness" are looked up in ONE table (`names.json`), so a renamed button is mended once.
- `expect` = the page's own `§` line, or a number from the model. A step that changes the model must have one. `move` = seconds of real motion; without it the step costs one held picture.

## §3 The line, each stage alone and repeatable
| stage | what it does | cost |
|---|---|---|
| 1 rehearse | all lessons run, no pictures; every `expect` judged | about 10 s a lesson (measured above) |
| 2 voice | the words spoken on this machine, kept by their own text: an unchanged line is never spoken again | only changed lines |
| 3 take | the page shot picture by picture; the voice's length sets the holds | 3.3 s a MOVING picture; a held one is one shot |
| 4 cut | ONE cutter: hand strip, page, words; the pointer, clicks and key sounds are drawn from the take's record | one route for all |
| 5 check | ONE set of checks (§5) | |
| 6 page | the help page (and the book's exercise) with its pictures, and the panel's one-line `tip`, from the same rows | |
| 7 hand over | a folder per film: the file, a title, a description with the page's link. The owner posts it; his link goes into `films.json`, which the pages and the panel read. No link = no film shown | |
- **The picture budget:** at most 150 moving pictures a lesson (about 8 min), 12 a second doubled to 24. Motion is spent where it teaches: the outline under the hand, one turn of the camera at the end. The pointer moves in the cut, not in the page, so it costs nothing. The log says how many were used; over the budget the take is refused.
- **One house, kept at each unit's end** (`from` / `save`): any unit can be taken alone, in any order, two at a time (each in its own capped scope). A changed step makes later units stale by the content of the saved house, not by a guess.
- **Stale = rebuilt, nothing else:** each output remembers the lesson, the engine and the app's build it came from. After an app change stage 1 runs over all lessons: it is also a daily test of the course.

## §4 What a lesson never shows (owner: "without showing those gaps")
- Only tools that pass stage 1. No "not yet", no list of what is missing, on screen, in the voice or in the book. The engine refuses a lesson whose words hold: not yet, cannot, missing, coming, later version.
- **The Modeller's own toolbar, not the Ribbon layout:** the ribbon is the parity instrument, its grey commands ARE the gaps. This replaces "taught in the lens" (MODELLER_MASTER, order of 2026-12-30) and nothing waits for it any more.
  Owner, 2026-12-30, night: *"Tell the rvt session to show more of the Ribbon Revit parity and your session just treat the series as a normal course guide"*. So the series is a plain how-to: no comparison with Revit, no parity count, in a film or a page of it. The ribbon beside Revit is shown by the rvt lane (told the same night).
  One exception (owner, same night: *"OK"*): the first film shows the pill once, for a few seconds, on and off; the pages carry a small ribbon icon beside a step whose command works. Details: `MODELLER_COURSE.md`, "The ribbon as a small aid".
- **From lesson 2 on: the ribbon** (owner, 2026-12-31, after lesson 1: *"can we do it via the Ribbon menu instead for lesson 2?"*). Lesson 2 begins with the pill and works from the tabs; the page names the round tools' way in brackets. Still a plain how-to: no comparison, no count, no word about the grey commands.
  **The later lessons too: the session's advice, 2026-12-31** (he asked *"what u think of staying on Ribbon? New session can go full swing"*). For: every command carries its word, so a voice can say "click Window" and a viewer finds it, where a round button has a picture only; one click less to the library; a hand from Revit is at home.
  Against, and what is done about it: 32 of the Architecture tab's 50 commands are grey (never pointed at, never spoken of; close-ups keep to the lit ones) · Move, Rotate, Scale and Delete stand on our own tab, because Modify is not judged: **judge the Modify tab before a lesson that moves a wall.** Lesson 1 stays as it is: it teaches the pill. Each page keeps the round tools' way in brackets.
- **Nothing false in place of a gap:** no claim of being complete, or equal to another product. A learner who asks finds the limits in the guide, which keeps them.

## §5 Checks, one set, each shown failing once
every step's `expect` in the take's own log · the hand strip holds only keys and clicks of the record · no word over a key press · voice heard back equals the words · no blank or repeated opening frame · every spoken number read from the model · the refused words of §4 · length 45 to 120 s before the closer (60 at first; the owner on lesson 2, 54 s: *"it good"*) · the last card thanks the two BIM engineers.

## §6 Kept from the films the owner liked
The three bands with the exact hand on top, F the user and M the colleague, one number a beat, real key sounds, `scripts/film_closer/`. Taken as they are: `film_two_clicks_up/kit.js` (branch `film/two-clicks-up-s8168`: picture-by-picture take, holds set by the voice), `voice.py`, `keys.py`, `k2.py`. The cutter and the cards are written ONCE, from `film_author_on_the_fly/`.

## §6a The pilot, lesson 1 "Your first change" (2026-12-31)
Owner, after watching the first cut: *"i seen the first film, it looks good."* So the engine stands and the other lessons follow (§7, 3 is done).
Measured on a busy machine: the test 32 s · the take 610 s (130 pictures, 75 moving of 150 allowed) · the cut about 90 s · 66 s of film before the closer. Written for this film alone: one lesson file of 23 lines.
**What building it taught:** the verb `pull` (take a part by its middle, pull it so many metres) was added, for all lessons · a step's words are said first, then the hand moves, so no word can fall on a key · a check may be a fact of the model: the door moved by 1.8 m, the wall open where it stands and closed where it was, both turned round by Ctrl+Z ·
a check that prints nothing has not passed (the key check read a file that was not there) · **a fault of the app, open:** the cost line ("Δ 1 edit …", `#s8-delta-pin`) lies over the card "Keep it on this computer" and covers its third choice; the film asks for the card after Ctrl+Z, when the line is gone. MENDED on local branch `fix/cost-line-place` (53bdaf5f3, W-LEDGER-CLEAR L4), not pushed: the owner stopped pushes on 2026-12-31.
**Lesson 1 is final as v3** (13 of 13 checks; v1 is the one he saw; v2 moved the "Keep it" shot; v3 was taken again because the ribbon's own tools stood blank: bim-ootb #4470, pushed on his word, live). Hand-over folder: `~/Videos/_drafts/Modeller_01_Your_first_change_EN_v3/`.
**What lesson 2 taught:** a list still filling or gliding puts the click on the next row: the hand waits for it to rest, follows the row, and the page must say which type was picked · a check that asks only "a window was placed" passes on the wrong window: ask for its width · picking a part makes the view fly close: step back before showing a result on the whole wall · look at a sheet of the film's own pictures before calling it done.

**Posted by the owner, 2026-12-31:** lesson 1 (the v2 cut; v3 differs in five small icons for six seconds: *"It is not critical"*) https://youtu.be/Rm_Fqk_zUKY · lesson 2 https://youtu.be/1QY8Jm79NLU. Both stand in `films.json`. **Their descriptions link to `…/BIMCompiler/course/<slug>/`: 404 until the pages in `docs/course/` are published** (publishing is a push: his word first).
**To finish with the cost-line fix before it goes up:** the box "Keep it on this computer" and the yellow line still touch (the box now covers the foot of the text): leave a gap.

## §6b The next lessons (the session's plan; rows to be written and rehearsed, none run yet)
| | lesson | what it shows | needs first |
|---|---|---|---|
| 3 | A room to live in | Floor Plans ▸ Level 1, Component ▸ Place a Component: a table, four chairs, a piano turned to the wall | **v2 done** on the new ribbon, take 18 / 18 (`~/Videos/_drafts/Modeller_03_A_room_to_live_in_EN_v2/`); v1 was WRONG, not to be used (no chairs, the piano back to front). Posted: https://youtu.be/1lOMVx7R-oQ |
| 4 | A new wall inside | Upstairs: a wall by two clicks that takes hold of both faces, and a door in it | **v1 done** on the new ribbon, take 11 / 11, checks 13 / 13 (`~/Videos/_drafts/Modeller_04_A_new_wall_inside_EN_v1/`). Posted: https://youtu.be/g61vURogDHk |
| 5 | Look inside, change from a list | The new room's area; Section X; the Schedule: type a door's width in the table | nothing new |
| 6 to 10 | their own building from the empty page | `MODELLER_COURSE.md` §2, units 2, 5, 6, 7 and 10 | the Modify tab for 6 and later |

**What lesson 3 taught:** a check that a part was placed says nothing of what the part IS or which way it faces: `stands` now judges its size, the floor's height read from the file, its neighbours' boxes, and `back` (which way its highest side looks) · look at a sheet of the film's pictures AND one full picture of the result before calling it done · names on the screen that hold a digit (Level 1, 3D) are in `names.json`, not numbers ·
a row's exact name wins over a longer one ("3D" before "3D Views") · what a section cut hides is not under the hand.

**A lesson's route:** write the rows · `OO=<bim-ootb tree> bash scripts/film_factory/engine/build.sh NN test`, mended and repeated till all steps pass · `all v1` · look at a sheet of its pictures and one full picture · copy its page to `docs/course/<slug>/`, `python3 scripts/film_factory/engine/index.py` · send the phone copy. On a busy machine the test takes 1 to 3 min, the whole 20 to 40; run it in the background, one lesson at a time.

## §7 Order of work
1. **The door library first** (MODELLER_MASTER, item 0a): unit 4 is written on it.
1b. **The first step** (MODELLER_COURSE §1b): one address, the house on screen, three choices, "keep it on this computer".
1c. ✅ **The tools in six groups**, built 2026-12-30 (bim-ootb `prompts/SPEC_REVIT_LENS.md` §4c, owner 2026-12-30): before any film, because the films show our own tray. `names.json` then names a group and its tool.
2. The engine, `scripts/film_factory/engine/`, with ONE pilot, end to end (the first unit: open the Duplex, change one thing, undo it, keep it).
3. The owner watches the pilot ONCE. His notes go into the engine, so every lesson gets them.
4. The other units, as rows. All ten get a short film (the plan's six was a limit of cost that no longer holds).
5. The book page and its PDF from the same rows; published on the owner's word about the guides.
Not measured yet: the time of stage 4 with the new cutter, and of a whole lesson end to end. The pilot measures both; no promise before it.
