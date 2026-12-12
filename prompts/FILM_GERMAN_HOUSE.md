# ⚠ DO NOT REMOVE — FILM: "A scanned house, measured" (the German house, DE-1). Scope: storyboard → owner OK → record → narrate. Read the log after every run; numbers on screen come from § lines, never from this file alone.

**Owner, 2026-12-10:** *a FILM showcasing how we handle the German house (DE-1): scan → measured vs inferred (yellow) values → kind keep / switch in the yellow-marker stage → model.*
**Owner, 2026-12-12:** *"a film to show how detailed we have gone and then wrap up as a good enough pause to the 2D effort"*.
**Style (memory, standing for all films):** split screen + REAL key sounds, the voice after the return key. Left = the terminal (the one command, the § lines), right = the app.
**Privacy:** the scan itself is private (the owner may USE it, not publish it). On screen only the sanitised public `samples/german_house_scan` sheets and the model built from them. The catalogue houses appear as numbers only (the maker's drawings are not shown). No client names.
**Gate:** ⛔ no recording until the owner OKs this storyboard. Headless capture only (SwiftShader), never beside a live tab; no GPU bake without the owner's go.

## STORYBOARD v2 (2026-12-12; owner on v1: *"Drop 10, not relevant. Use the opening clip of the silent movie house facade dropping on the actor but measured to miss him. 'It is not difficult to measure a 2D'.."*) — 10 beats (0-9), ~4 min
| # | left (terminal) | right (app) | voice (one or two lines) | the number, from |
|---|---|---|---|---|
| 0 | — | **opening clip:** Buster Keaton, *Steamboat Bill, Jr.* (1928, public domain): the house front falls, the open window passes exactly around him. Reuse `~/Videos/film_assets/ai_think_pd/keaton_facade.mp4` (9.4 s, silent, first frame held 2 s; licence row in `LICENCES.tsv`) | after the fall: *"It is not difficult to measure a 2D drawing. Measuring it right is what keeps the house off your head."* (owner's opening words; the second sentence is a draft) | — |
| 1 | — | title card: *A scanned house, measured* | "Four scanned pages of a German house. No CAD file. Can the drawing build its own model?" | — |
| 2 | `python3 scan2dxf.py <scan>` typed, return | the 4 pages, then 7 sheets appearing | "One command reads it: walls, doors, windows, stairs, rooms. 34 steps." | `§SCAN2DXF` step count, sheets 7 |
| 3 | the reader's own check lines scroll (measured vs printed) | a plan with a printed dimension highlighted | "Every printed size is a second opinion: the reader measures, then compares." | W-S58b N-S 2.253 vs printed 2.25 (§85) |
| 4 | — | the yellow list (Modeller) | "What the drawing never prints, a door's height, the wall height, gets a default with its source. Yellow means: our best guess, you decide." | §D118 layers, `door.height` basis |
| 5 | — | *Make it a door* on window 36 (the live site) | "A guess can be switched. One click, and the model follows." | §82.2 (e) FLIP RESULT |
| 6 | the gate line `qualifies 0 blocking` | Arrange: the sheets fly into place | "The sheets are put together like a building set, then checked: qualifies." | page witness 12 / 0 |
| 7 | `Convert` line: 100 inserts | the 3D model, doors and windows filled with library parts | "Doors and windows are real library parts, matched by size." | Convert 100 / 33 / 33 (§87) |
| 8 | — | rooms + the MEP walk (Viewer) | "Rooms from the drawing, then plumbing and power placed room by room." | W-S75c 7 / 0, PLB 3 + ELEC 42 (§84, §L66) |
| 9 | — | a numbers card: unseen catalogue houses | "The same reader on houses it has never seen: four of eight convert, and every blocker is named." | 4 of 8, §89 RESULT |

**Credits card (end):** *Steamboat Bill, Jr.* (1928), Charles Reisner and Buster Keaton, public domain (Wikimedia Commons).
**Open for the owner (one line each):** (a) title; (b) voice language(s) for v1 (EN only, or EN + the usual set); (c) beat 9: keep the catalogue numbers card, or keep the film to the German house only.
