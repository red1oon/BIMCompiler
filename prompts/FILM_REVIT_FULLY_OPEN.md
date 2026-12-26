# ⚠ DO NOT REMOVE — FILM "Revit Fully Open": shot spec, gates, build record. Read the log after every run; an exit code is not evidence.
SCOPE: one film, seven discipline models of one project opened from their own .rvt files in the Viewer on Linux. Private brief, readiness audit and hand-off stay outside the repo (`~/rvt_luggage/film_jebel_ch1/`). Counts only here. The film is never pushed, only its scripts (`scripts/film_revit_open/`).

## Gates (owner: "Any fail will not allow a push nor film.")
| gate | state 2026-12-26 |
|---|---|
| 1 the reader pin move is merged and live | OPEN: the 19-model read is running |
| 2 the Viewer fixes (`fix/rvt-viewer-film-gaps`) are merged and live | OPEN: pre-merge checks running; `dlod_cull_soundness` FAILS on the branch, to be compared with main |
| 3 W-RVT-FILM-READY passes through the real .rvt route on the live build (the instrument's bar moving, no stand-in box drawn, nothing private on screen) | OPEN: the witness feeds IFC today, it needs the .rvt route |

## Form
The user's hand (FILM_NARRATION, "THE USER'S HAND, EXACT") over the real page. The top band holds only keys and clicks from the take's own record; the film's words go below or on a card. Real key sounds, voice after the return key.
Software rendering costs about 20 s a drawn frame on the merged scene (night 44 s), so the takes are frame-stepped (`scripts/film_m2d_user_pov/lib.js`, `quietly`). The owner gave the graphics card on 2026-12-26 (below), so frames are cheap; re-measure in the rehearsal.

## THE TRAILER (owner, 2026-12-26, later; it ranks above the beat table where they differ)
His words: *"Film, you decide on what is best as my idea is like a trailer promo of 'Revit Outside - read it beyond an open book' <-- mor catchy contrarian to the'Intel inside' meme. You may flash all the goodie snapshots of rest of what it can do in per sec flashes. Wonder if u can make them into a revolving collage collapsing to the opening screen revolving matrix. Then a big mouse pointer clicking on the centre to fade to the last prior art/credits card."*
**Title: "Revit Outside", under it "Read it beyond an open book".** It replaces "Revit Fully Open". Words only: no swirl, logo or jingle that copies Intel's; the last card says the project is independent of Autodesk.
**The opening (owner, 2026-12-26, later, verbatim):** *"Reminder the start of clip is on the empty Viewer canvas, with user pov clicking on the three dots to open the rvt one by one, cutting off the waiting time, but displaying the timings with a sum voice 'its response times as shown'"* · *"5 secs for the last card."*
- Frame 1 is the empty Viewer canvas. No landing page, no terminal beat before it. The title lies over the empty canvas for about two seconds, not on a card of its own.
- Every one of the seven opens starts with the pointer on the three dots, then Open, then the file (not Ctrl+O, which the 2026-12-19 take used for files 2 and 3). Merge is clicked when the page asks. Inner disciplines first, architecture last.
- The take holds the page's drawing while the hand moves (`quietly`), so a click on a loaded scene is still a fresh click when the file dialog opens (on 2026-12-19 it expired).
- Waits are cut. Each file's seconds come from that take's own `§RVT_OPEN_CONVERT secs=` and page-ready mark, and stay on screen in a list that grows to seven rows and a total. The list stands beside the picture: never in the hand strip, which holds only his keys and clicks.
- One voice line about the times, over the finished list: "Its response times, as shown." No spoken number per file.
- The small local helper that reads the big files is running before frame 1: the last card says so.
- The last card stays 5 seconds.

**The voices, and the graphics card (owner, 2026-12-26, latest, verbatim):** *"Use the GPU card, should not be awkward silence, let the usual narrative, title card/subtitle, begins narrating ie 'You can now access your Revit files directly, merging each discipline, while female voice may ask lay user questions to such a big breakthrough, such as 'is this illegal?' Can i open it back in Revit?.. which u know the answers."*
- The dialogue is `scripts/film_revit_open/narration.py` (M explains, F asks as a lay user). It runs from the first frame through the seven opens; the one line on the times keeps its place over the finished list. No gap over about two seconds before the closer.
- "Is this illegal?" and "Can I open it back in Revit?" are answered as docs/ModellerGuide.md states it, never stronger. On screen, small: "Not legal advice. United States only."
- The takes use the graphics card. Before each take: read `nvidia-smi`; if his own browser is baking or holds a model, wait.

**Tempo (owner, 2026-12-26, latest, verbatim):** *"U may speed up any part as your POV deems fit, like a good demo trailer"*. Pointer travel, camera moves, the scrub and the file dialogs may run faster than life; voices at 1.15. The seconds in the list are always the recorded ones, and the last card says "some parts are sped up". Held at normal speed: the finished list of times, the legal small print, the clash the camera lands on.

**The caveat on times (owner, 2026-12-26, passed on by the Modeller session, verbatim):** *"add a caveat 'Perf times vary, we are using a HP Victus NVIDIA..'"*. Wherever a time is on screen (the growing list, the finished list) and on the last card: "Perf times vary: filmed on an HP Victus laptop, NVIDIA RTX 4060". Same words as the Modeller film.
**Graphics card:** the Modeller session finished its takes on 2026-12-26 and asks before any retake; ours go under `/tmp/claude-1000/gpu.lock` and `browser.lock`, one at a time.

**The one floor (owner, 2026-12-26, accepting the new reader's exceptions on condition, verbatim):** *"If they are not visible and we are attending to it as part of our lane."* In the film's models that is ONE spot: a 0.30 x 0.30 m notch not cut at the edge of a ground-floor slab in Architecture (bim-ootb RVT_LANE.md §RVT-PIN-BA1790F, L1). **Film check NOTCH:** for every held view the take logs the spot's place on screen: off the frame, covered (a ray from the camera meets something else first), or under 6 pixels wide. Any other answer = FAIL, and the shot is framed again. No beat isolates or walks into that room.

**The build-up shot (owner, 2026-12-26, verbatim):** *"Also the TimeMachine buildup ensure it gives a glimpse sufficient to see construction buildup and can cut off when the dramatic starting part is covered by facade."* Two seconds of the drawers, then they are shut and the building rises from day 0, slowly, seen from above. The take measures how much the picture still changes over the whole programme and ends the shot where nine tenths of it is done (`§TAKE_BUILD_SCAN`; 32 % in the fourth rehearsal).

**Builder's cut (my decisions, on his "you decide"):**
- Trailer pace: each beat below is one picture and one short line. Waits are cut, seconds stay captioned. How it works belongs to the guide.
- Order: the empty canvas with the title, seven .rvt opening inner first, the shell closing, Find with the pointer resting on "> ERP", rooms and path, night, Time Machine scrub, clash pair, the phone snip, parity card, then the ending.
- Ending = THE CLOSER (FILM_NARRATION.md, HOUSE STYLE — THE CLOSER). The one-second flashes before it are dropped (owner: *"The first 16 sec is not needed"*).
- The big pointer is the film's drawing, so it is not entered in the user's-hand strip.

## The spine (owner, 2026-12-26, verbatim)
*"direct native Revit file reading, on the fly, into a full BIM data chain on a single kernel, across all layers, till ERP"*. Every beat is one link of that chain.
Also his, same message: *"Add a Clash matrix run thru till some clash pair homing in till sharing in mobile (take previous film snip)"* and *"during Find panel selection, point to the ERP buttons without clicking them"*.
The reader turns the .rvt into IFC on this machine and the page builds its database from that: never say "no IFC".

## Beats
| # | the viewer sees | proof (the take's own line) |
|---|---|---|
| 1 | the empty Viewer canvas; the title over it: Revit Outside. Read it beyond an open book | `§BLANK_MODE` |
| 2 | the three dots, Open, the first file | the take's click events; `§VAULT_LISTEN` logged before frame 1 |
| 3 | plumbing, electrical, ELV, mechanical, structure, signage open one by one and merge; waits cut, seconds captioned | `§RVT_OPEN_CONVERT secs=`, `§MERGE_DONE` |
| 4 | architecture last: the shell closes over them | same, `§MERGE_CONTRACT verdict=COMPLETE` |
| 5 | Find: each discipline row chosen in turn, solid, the rest ghosted | `§DISC_SELECT solid=` equals the count shown |
| 5b | on a chosen row: its cost and the "> ERP" button; the pointer goes to it and rests, NO click | witness F11; the take logs the pointer over `#find-erp-btn` and zero `§PROJ_PUSH` |
| 6 | a room, then the path between two rooms | `§ROOM_PATH distance=` |
| 7 | ground shadow, then night | `§SHADOW_GROUND`, `§NIGHT_MODE on` |
| 8 | the Time Machine's drawers, and a scrub | the count shown never falls |
| 8b | the Clash Matrix: pair counts, one pair opened, one row tapped, the camera goes to that clash | witness F10; `§CLASH_MATRIX_COUNT`, `§CLASH_DETAIL` |
| 8c | SNIP from "Site work: clash reply" rc2: share, WhatsApp, the phone opens at the clash. Re-cut from its take (`~/.cache/film_site_work/rc2_take2`), scenes 2 to 4, without its subtitles. Label on screen: "From our earlier film, another building". Its contact picker and chat are drawn: keep that mark | that film's evidence log, scenes 2 and 4 |
| 9 | the parity card, re-read on the shipped reader | the board's lines |
| 10 | one caption on saving back; the credits card | the brief's final wording |

## Wording that binds
- Build-up: "Build order generated from each element's type, level and support. These Revit files hold no construction sequence." Never "Revit phases".
- No database save / reopen beat, no save-back beat.
- The storey list and original file names stay off screen; OCR of the final cut against the deny list must read 0.

## BUILD RESULT v1 (2026-12-26)
Owner on draft 3, verbatim: *"It's good enough. Just splice the scorecard before the closing card."* So the fourth rehearsal (`reh4`, §TAKE_RESULT PASS 40 / 40, graphics card) IS the film's take; no other take is made. Built with `FINAL=1 TAKE=reh4 bash scripts/film_revit_open/build.sh v1` -> `~/Videos/Revit_Outside_EN_v1_2026-12-26.mp4` + `_phone`. The scorecard card reads its rows from `scripts/film_long_march_roadmap/revit_gap_chart.py` and stands before the closer.
