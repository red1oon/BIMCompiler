# ⚠ DO NOT REMOVE — FILM: "A scanned house, measured" (the German house, DE-1). Scope: storyboard → owner OK → record → narrate. Read the log after every run; numbers on screen come from § lines, never from this file alone.

**Owner, 2026-12-10:** *a FILM showcasing how we handle the German house (DE-1): scan → measured vs inferred (yellow) values → kind keep / switch in the yellow-marker stage → model.*
**Owner, 2026-12-12:** *"a film to show how detailed we have gone and then wrap up as a good enough pause to the 2D effort"*.
**Style (memory, standing for all films):** split screen + REAL key sounds, the voice after the return key. Left = the terminal (the one command, the § lines), right = the app.
**Privacy:** the scan itself is private (the owner may USE it, not publish it). On screen only the sanitised public `samples/german_house_scan` sheets and the model built from them. The catalogue houses appear as numbers only (the maker's drawings are not shown). No client names.
**Gate:** ⛔ no recording until the owner OKs this storyboard. Headless capture only (SwiftShader), never beside a live tab; no GPU bake without the owner's go.

## STORYBOARD v3 = APPROVED (owner 2026-12-12: *"EN only, keep beat 9, title is fine, go with my sentence, and you can add yours to mine. Last card can be prior art/credentials as in FILM_NARRATION, 'Hard when doing without AI runtime'"*). Was v2 (2026-12-12; owner on v1: *"Drop 10, not relevant. Use the opening clip of the silent movie house facade dropping on the actor but measured to miss him. 'It is not difficult to measure a 2D'.."*) — 10 beats (0-9), ~4 min
| # | left (terminal) | right (app) | voice (one or two lines) | the number, from |
|---|---|---|---|---|
| 0 | — | **opening clip:** Buster Keaton, *Steamboat Bill, Jr.* (1928, public domain): the house front falls, the open window passes exactly around him. Reuse `~/Videos/film_assets/ai_think_pd/keaton_facade.mp4` (9.4 s, silent, first frame held 2 s; licence row in `LICENCES.tsv`) | after the fall: *"It is not difficult to measure a 2D drawing. Measuring it right is what keeps the house off your head."* (owner's sentence, then ours, both kept: owner 2026-12-12) | — |
| 1 | — | title card: *A scanned house, measured* | "Four scanned pages of a German house. No CAD file. Can the drawing build its own model?" | — |
| 2 | `python3 scan2dxf.py <scan>` typed, return | the 4 pages, then 7 sheets appearing | "One command reads it: walls, doors, windows, stairs, rooms. 34 steps." | `§SCAN2DXF` step count, sheets 7 |
| 3 | the reader's own check lines scroll (measured vs printed) | a plan with a printed dimension highlighted | "Every printed size is a second opinion: the reader measures, then compares." | W-S58b N-S 2.253 vs printed 2.25 (§85) |
| 4 | — | the yellow list (Modeller) | "What the drawing never prints, a door's height, the wall height, gets a default with its source. Yellow means: our best guess, you decide." | §D118 layers, `door.height` basis |
| 5 | — | *Make it a door* on window 36 (the live site) | "A guess can be switched. One click, and the model follows." | §82.2 (e) FLIP RESULT |
| 6 | the gate line `qualifies 0 blocking` | Arrange: the sheets fly into place | "The sheets are put together like a building set, then checked: qualifies." | page witness 12 / 0 |
| 7 | `Convert` line: 100 inserts | the 3D model, doors and windows filled with library parts | "Doors and windows are real library parts, matched by size." | Convert 100 / 33 / 33 (§87) |
| 8 | — | rooms + the MEP walk (Viewer) | "Rooms from the drawing, then plumbing and power placed room by room." | W-S75c 7 / 0, PLB 3 + ELEC 42 (§84, §L66) |
| 9 | — | a numbers card: unseen catalogue houses | "The same reader on houses it has never seen: four of eight convert, and every blocker is named." | 4 of 8, §89 RESULT |

| 10 | — | **trial invitation card** (FILM_NARRATION house style, 2026-12-01, while a feature is on trial): *"Still on trial. Testers are welcome. Please contact red1org@gmail.com"* | the voice says the first two sentences; the address is shown, not read | — |
| 11 | — | **the last card** (FILM_NARRATION house style, 2026-11-16): headline *"Hard when doing without AI runtime"* (owner's words); **prior art, what this learned from** = only sources this lane READ, each with what was taken (to extract from PDF2BIM_VECTOR_PROBE / DXF2BIM records at build time: DIN 1356 notation §65, DIN 18101 door sizes §82.2 (e), DIN 4172 window widths §43.16, the makers' printed catalogues as evidence §D118 / §88; "not found in this search" where none; never "first" / "novel"); **credentials** = the PRs and witness verdicts behind each beat, read from the build's logs (e.g. page 12 / 0, W-S75c 7 / 0, W-S88 9 / 0, §89 / §90 PRs); the live guide link (HTTP 200 checked at build); the key-sound credit; *Steamboat Bill, Jr.* (1928), Reisner and Keaton, public domain; LICENCE block: MIT + red1org@gmail.com | — (shown, not voiced) | from the build log |
**Decided (owner 2026-12-12):** title as is; **EN only**; beat 9 kept; nightly beat dropped.
**Next = BUILD** (a long job; best in a fresh session: 'resume film' → this file): reuse the film-5 builder (`scripts/film_cutting_bloat/`) for cards + voice (Kokoro, local), split-screen capture headless (SwiftShader) of the Modeller / Viewer on `samples/german_house_scan`, real key-sound track, every number re-read from a fresh run's § lines, the card checks (fonts, width, guide link 200).

## §BUILD SPEC v1 (2026-12-12, written before the builder; 'resume film' → owner: *"Its supposed to be a German House 2D"*)
**Shape (the coordinator's details, owner: details within a feature are mine):** the film-5 card train (`train.py`: kicker · headline · framed picture · grey
receipt). Beats 2, 3, 6, 7 = a SPLIT picture inside the frame: left the terminal (a REAL command typed with real key sounds, then its REAL output, captured
from the command run in the work folder: never typed-in text), right the app. Beats 4, 5, 8 = the app alone. The voice starts after the return key
(`train.py` gains `voice_after`: the card's own key track plays, the voice is delayed past it, both mixed). Builder `scripts/film_german_house/`.
**Privacy:** the scan (4 pages) appears only as four BLANK page outlines marked "scan · private"; its file is linked as `DE-1.pdf` (the real file name
carries a person's name), so no terminal line shows it. Every on-screen picture of the house is from the public `samples/german_house_scan` sheets.
Check **§PRIV**: the terminal texts, cue sheet and card texts hold no word from the scan's file name or title block (grep; 0 hits).
**The run on screen = the public sheets; the one-command run = the private scan, both 2026-12-12.** The fresh `scan2dxf.py` gives 6 of 7 sheets
byte-identical to the public set; `plan_eg.dxf` differs by the §87 stair walls (the public copy predates §87 and was not republished), so every number
on screen about the MODEL is measured on the public set (Convert 94 / 33 / 33, not §87's 100).
**Numbers, one log each (`logs/`):** `scan2dxf.log` (steps, sheets, pages) · `checks.txt` (the reader's own lines: a printed chain read whole sums to its
overall, `d=+0mm`; the void 2.253 vs printed 2.25) · `page.log` W-L41-PAGE (qualifies, blocking 0, accepted, Convert) · `kind.log` W-L59-PAGE with
`KIND_P6=1` (Make it a door on window 36) · `rooms_walk.log` W-S75c (rooms, PLB, ELEC) · `catalogue_eight.log` + the 8 `page.log` / `emit.log` of the
nightly's run (4 of 8 convert; 2 blocked at the gate with their rows named; 2 stopped by the reader, "wrote no masks"). `figures.py` parses them;
the voice and the cards import figures, type none.
**Beat 9 voice changes with the log:** "four of eight convert; each of the other four stops and says why" (2 gate rows + 2 reader stops = named).
**Checks before the owner sees it:** the PLAYBOOK D 7 set (overflow, overlap, decode, black, silence, ASR per card) + K2 (no voice over typing, keys
audible) + §PRIV + §FILM_GUIDE (`https://red1oon.github.io/BIMCompiler/DXF2BIMGuide/` HTTP 200) + a contact sheet I check.

## §BUILD RESULT v1 (2026-12-12) — `~/Videos/A_Scanned_House_Measured_EN_v1_2026-12-12.mp4` (2:22, 12 cards) + `…_v1_phone.mp4` (6.3 MB)
**Builder `scripts/film_german_house/`** (logs force-added in `logs/`): `take.js` (the Modeller headless on the public sheets, one CDP screencast + § marks +
close-up stills) · `sheets.py` (the 7 public sheets drawn from their own entities; ezdxf refuses their LWPOLYLINEs) · `figures.py` · `gen_cues.py` ·
`voice.py` / `voice_asr.py` · `compose.py` (split cards: real typed command + its real output | the take) · `train.py` (+ `voice_after`) · `film_checks.sh` ·
`film_asr.py` (key phrases, K2 on a rebuilt voice-only track, §PRIV, §FILM_GUIDE) · `keys.py` (real eklee presses).
**Rebuild:** `W=~/.cache/film_german_house_work` · `python3 -P scripts/pdf2bim/scan2dxf.py $W/DE-1.pdf $W/run/scan` (DE-1.pdf = a link to the private scan) ·
the witnesses below into `$W/logs/` · `OO=<bim-ootb wt> node take.js $W/take` · `python3 sheets.py <ootb>/samples/german_house_scan $W/sheets` ·
`python3 figures.py $W` → `gen_cues.py $W` → `PY voice.py $W/cues.json $W/voice` → `PY voice_asr.py $W/voice` → `python3 compose.py $W` → `gen_cues.py $W`
(picks up the return-key times) → `TRAIN_WORK=$W/voice python3 train.py $W/cues.json <out>` → `film_checks.sh` → `PY film_asr.py <out> <train.log> $W`.
**Numbers (all 2026-12-12, figures.json):** one command 36 steps (the storyboard's 34 was older), 4 pages → 7 sheets, 6 min 50 s (shown sped up); 2 printed
chains read whole sum to their printed totals (12.490 / 11.990, d=+0mm), 75 left yellow; void 2.253 measured vs 2.25 printed · W-L41-PAGE 12 / 0, qualifies,
0 blocking, 82 accepted, Convert 94 / 33 / 33 (public set; §87's 100 is the private set) · Arrange 37 steps · Make it a door on #36: windows 22 → 21, doors
13 → 14, W-L59-PAGE 10 / 0 with P6 · rooms 8, page Walk ALL: ELEC 42, ACMV 8, 0 provisional (FP 5 provisional) · W-S75c 7 / 0 · catalogue 4 of 8 convert,
2 blocked at the gate (rows named), 2 stopped by the reader ("wrote no masks") = 8.
**Witnesses (logs/*.log, read):** decode 0 · black none · t == D on every video card · `§FILM_ASR_SUMMARY 12/12` · `§K2_VERDICT PASS` (3 typed cards, voice-only
track silent while typing, keys peak −9 dBFS) · `§PRIV PASS` · `§FILM_GUIDE http=200` · −16.8 LUFS · contact sheet checked. **One silence > 2 s outside the
credits: the opening Keaton clip (0–8 s), silent by the storyboard (the voice comes after the fall).** Take: 0 page errors; its outside requests are the
published library (OCI) only.
**Choices made in the build (the coordinator's, said here):** the card train with split pictures inside the frame (not a full-frame split); the scan shown as
four blank page outlines; `| grep | cut -c1-100` on the witness line so the half-width terminal shows real, unmodified output; the roof hidden in the picture
only (beat 8) to see the walked items; the yellow list and the #36 switch as close-up stills of the real panel (the kind row cannot be scrolled into view
without sliding the whole panel).
**Found while building (not fixed here):** (1) W-L59-PAGE P1-P5 failed on a stale handle (garage door 70 → 72 after the sample regen) — FIXED, bim-ootb
#3963. (2) The page's Walk ALL offers no PLB row for this house (the drawing's 9 fixtures are already PLB), while the node walk W-S75c places PLB 3: page and
node disagree — for 'resume walker'. (3) W-DW-SSCOLS (`witness_dw_scan_house_walk.js`) W2 / W3 fail because the house now HAS rooms (the witness predates
§84) — a stale witness. (4) The public sample predates §87 (6 EG stair walls): republishing it is a separate decision.

## §PS SPEC — POSTSCRIPT "Unseen houses" (owner 2026-12-12, after v1 *"good film"*; written before the PS build)
Owner, verbatim: *"Those 4 that worked and those not, can u make a separate just simulation on the modeller to show what happened OK and not. Separate film. As a
postscript. Give their public design names. Those not just zoom to the markings that says so. Kinda brief idea is the objective. let me review. If it is good,
we append it"* · *"but the MEP walker can we show it somewhat in action or zoom closer some walk thru"* → *"No, leave the main film. Just in postscript. Need not
waste"* · *"And chose only one. Keep brief"* · *"Perhaps some Alt-S bake stills"* · *"Machine is not doing much. U are free to use the GPU"*.
**This supersedes, for the postscript only, the storyboard's "catalogue houses as numbers only":** the owner asks for the public design names and the Modeller
on them. Names = the maker's own public catalogue names (Bien-Zenker: Compact 42 / 45 / 60, Ambience 77 V2 / 88 V2 / 100 V2 / 110 V2 / 209 Satteldach).
**Inputs:** the sheets the nightly regression run wrote 2026-12-12 (`~/Projects/BienZenker/blind/runs/<house>/std`, plan + roof) and the LOCAL library it built
(`blindlib/lib` aaf939b9accc: the catalogue sizes are NOT published, so the live Modeller cannot convert these; the film says "local library").
**Cards (~1 min, Style 2 train, builder `ps_*.py/js` in scripts/film_german_house/):** title over an Alt+S still of Compact 60 · the 3 that convert (Compact 42,
45, Ambience 110 V2: Convert + a turn each) · Compact 60, the ONE walked house (Walk ALL in action, camera close, roof hidden in the picture only, then an
eye-level walk-through of its ground-floor rooms) · Ambience 209 Satteldach and Ambience 77 V2: Verdict ▸ Blocking, each blocking row clicked so the page zooms the
sheet onto its marking · Ambience 100 V2 and 88 V2: never reach the Modeller; the reader's own verdict line typed in the terminal ("overall size not read") ·
4 of 8, each says why. Numbers from the take logs (`logs/ps_*.log`), the nightly logs and the reader logs only.
**Checks:** as v1 (ASR per card, K2 on the typed card, t == D, decode, black, silence) + the bake: 0 shader errors / context lost / page errors.
**Owner, during the build:** *"Postscript - if you want to see those other houses, and up close.."* (the opening line, spoken) · *"Need not go thru all the
other motions and narrative. Just strictly arrange, convert, walk, alt-s for some"* → captions only after the opening line.

## §PS RESULT v1 (2026-12-12) — `~/Videos/Postscript_Unseen_Houses_EN_v1_2026-12-12.mp4` (1:33, 10 cards) + `…_v1_phone.mp4` (5.6 MB) — for the owner's review
**Builder:** `ps_take.js` (one house per run: open → Arrange as a screen stream → qualifies: Convert + a turn + the Viewer DB exported; WALK=1 Walk ALL close,
WALKTHRU=1 eye height through the ground-floor rooms · blocked: Verdict ▸ Blocking, each row clicked, the page's zoom centre logged) · `ps_bake.js` (Viewer,
real Alt+S on the NVIDIA GPU, framed on the house's storey batches) · `ps_cues.py` · `ps_compose.py` · `train.py`. Logs `logs/ps_*.log`.
**Rebuild:** `L=~/.cache/bim-nightly/runs/2026-12-12-02-32/blindlib/lib` · per house `OO=<ootb wt> LIBD=$L [WALK=1 WALKTHRU=1] node ps_take.js
~/Projects/BienZenker/blind/runs/<house>/std $W/ps/<house>` · `flock /tmp/claude-1000/gpu.lock node ps_bake.js $W/ps/<house>/CatalogueHouse_SH.db
$W/ps/<house>/bake 0,0.9` · `ps_cues.py $W` → `PY voice.py $W/ps_cues.json $W/ps_voice` → `ps_compose.py $W` → `TRAIN_WORK=$W/ps_voice train.py $W/ps_cues.json <out>`.
**What it shows (all from the logs, 2026-12-12):** Compact 42 / 45 / Ambience 110 V2: qualifies, Arrange (7 steps), Convert 41 / 36 / 50 elements · Compact 60:
Arrange, Convert 46, Walk ALL 4/4 disciplines, 62 placed, 1 provisional, then eye height through DU/WC, DIELE, TECHNIK, ARBEITEN, SCHLAFEN, KOCHEN/ESSEN,
KIND, WOHNEN · Alt+S stills of Compact 60, 42, Ambience 110 V2 (`§PS_BAKE_RESULT PASS` 0 shader errors / 0 context lost / 0 page errors, 3–6 s a still) ·
Ambience 209 Satteldach (blocked 6: fill_size_mismatch 1, no_host_cut 2, opening_gap_unbounded 1, opening_outside_wall 1, type_size_mismatch 1) and
Ambience 77 V2 (blocked 11: fill_no_void 3, no_host_cut 4, opening_gap_unbounded 4): Arrange, the Blocking list, 4 rows each zoomed, a ring on the page's
own zoom centre · Ambience 100 V2 / 88 V2: the reader's own lines ("overall size not read"). 0 page errors in every take.
**Checks:** decode 0 · black none · t == D · −16.6 LUFS · contact sheet checked. **Silence after the opening line is by the owner's direction (captions only).**
**Found:** a small house is drawn by the Viewer as storey BATCHES (`userData.isBatched`, no guid): framing by guid finds nothing (ps_bake frames on both).
On Compact 60 the page's Walk ALL offers PLB (6 placed); on the German house it does not (§BUILD RESULT v1 finding 2).

## §PS v2 (2026-12-12) — `~/Videos/Postscript_Unseen_Houses_EN_v2_2026-12-12.mp4` (1:01) + `…_v2_phone.mp4` (3.6 MB) — for the owner's review
Owner on v1, verbatim: *"Redo. Need not arrange convert as it is not meaningful footage. Just direct those 4 houses opened in Viewer, a fly around up till inside,
compact good angle single takes, 5 secs each, with Measure ON that shows right away their stats. Then splice those not able to convert part. Just splice
together."* · *"u can put Night mode on abit, mix with sHadow ground,"*
**Built:** `ps_fly.js` — one take per house in the real Viewer (NVIDIA GPU): Measure ON + right-click on open sky = the Viewer's own Whole Building card
(measure.js: volume, floor, height, class counts from the DB), parked top-left at 1.8× (picture only); the Viewer's shadow ground (`toggleShadow`, earth);
Compact 45 and Compact 60 also in Night mode (`toggleNightMode`, the day sky hidden); 120 camera steps = 5.00 s: a turn at roof height, then down to the
eye-height spot with the most free room around it (the page's raycaster, 8 directions over a 7×7 grid), looking along the longest free direction.
`ps_splice.py` — the opening card rendered alone (the owner's spoken line) + the 4 takes (name stamped) + v1 cut at its own §TRAIN_SLOT 6 → end (the two
blocked houses, the two reader stops, credits), unchanged.
**Cards (from the takes' logs):** Compact 42 Vol 314.3 m³ · Floor 97.3 m² · H 3.2 m · 41 elements · Compact 45 236.8 m³ · 74.3 m² · 3.2 m · 36 · Ambience 110 V2
848.8 m³ · 174.2 m² · 4.9 m · 50 · Compact 60 331.4 m³ · 102.7 m² · 3.2 m · 46. `§PS_FLY_RESULT PASS` ×4 (0 page errors, 0 context lost, card yes).
**Checks:** `§SPLICE_DONE` 61.23 s = the parts' sum · decode 0 · black none · contact frames checked (one fix: v1's next card peeked into the opening → rendered alone).
**Found:** a visible ground plane takes Measure's right-click (a storey card, "Unknown, 4 elements") — the card must be opened before the ground is shown.

## §PS v2.1 VOICE-OVER (2026-12-12) — `~/Videos/Postscript_Unseen_Houses_EN_v2.1_VO_2026-12-12.mp4` + `…_phone.mp4`
Owner: *"can u voice over some narrative summing up what is shown, without redoing the film?"* · *"u need not add any more caption or wordings … because
there is enough labelling in it to read off"*. `ps_vo.py`: 8 lines (F / M, Kokoro), one inside each segment (times from ps_train.log + ps_splice.log), mixed
onto v2's own audio; the picture is a stream COPY (`§VO_PICTURE identical to v2`), no subtitle track. `§VO` every line FITS its segment, `§VO_OVERLAP none`,
`ps_vo_asr.py` `§VO_ASR_SUMMARY 8/8`. Reworded after ASR: "says why" (heard "says Y") → "tells you why"; "Two stop" (heard "To stop") → "The last two stop".

## ▶ STATUS (2026-12-12, final) — `~/Videos/A_Scanned_House_Measured_EN_v2_with_postscript_2026-12-12.mp4` (3:23) + `…_phone.mp4` (10.4 MB)
Owner: *"good, append it to the main film, remove redundant work clip/films"*. = main v1 (2:22) + postscript v2.1 (1:01), concatenated (re-encoded once):
duration 202.92 s = 141.71 + 61.23 (within a frame), decode 0, black none, −16.9 LUFS, join frames checked (credits slide out, postscript slides in).
Removed as superseded: main v1, postscript v1 / v2 / v2.1 (each + phone) and the 1.3 GB work folder `~/.cache/film_german_house_work` (scripts + logs are in
git; the rebuild lines above regenerate everything; the private scan is untouched). Owner's follow-up question (are the 4 failures avoidable?) answered
in bim-ootb `prompts/PDF2BIM_VECTOR_PROBE.md` ⏸ PAUSED block (#3967): yes, all four, noted for the next 2D session, not fixed.
