# ⚠ DO NOT REMOVE — Film 8 "How Does AI Think?" (FILM STYLE 2 = prompts/FILM_NARRATION.md PLAYBOOK D; story method FILM_VIBE_TO_WITNESS.md §PLAYBOOK)
# Scope: spec + sources + build record for this film (possibly a short series). Every voiced line names a source row; numbers from one § log.
# Read the log after every run; the exit code is not evidence.

## ▶ RESUME HERE
**STATUS 2026-12-11: spec + sources + §HELL (21 episodes from git) + §SP1 spine v0 written. NOT BUILT.**
Next: red1 reads §SP1 → read Tao's Mathstodon post first-hand (T1) → build per PLAYBOOK D (copy `scripts/film_shoulders_giants/`; the hell illustration = `diagrams.py`, every chip = a row here).

## The asks (red1, 2026-12-11, verbatim)
> "Perhaps a 'How Does AI Think?' - Using a Language model to figure out a BIM model is a tricky journey and here is why.. (my suggestion)"
> "i go for Film 8 first. We can begin with Terrence Tao statement and then explain the geometry blindness issue which we solved during initial
> IFC to SQLite on ThreeJS which gave us origin/mm-meter/ hell and how does it finally solve it. That can be a few part series on its own.
> Narrative: LLM can solve things but it cannot see. When I initially took IFC to store in SQLite spatial data, i faced geometry hell. You can
> draw out the concocted 'hell' example and then slowly explain how it got sorted out to finally a coherent in Bonsai at first and then the jump
> to ThreeJS PWA which is another wonderful jump from Bonsai Python framework. Again how is that done?"
> "leave the technical note on walk aspect as that can be next part 'Mobile' but we can mentoin in passing as example of how LLM has such
> geometry blindness"
Earlier the same thread: *"i was listening to Terence Tao … who said AI is solving too fast but not able to let humans understand fast enough, and
this gives further impetus to our films - allowing the audience to understand."*

## Sources — Tao (fetched 2026-12-11)
| row | words | where | level |
|---|---|---|---|
| T1 | "the indiscriminate use of powerful solution-extraction tools can achieve the immediate short-term goal … but at the cost of sustaining the ecosystem for the next wave of progress, or in understanding the progress already obtained" | Tao on Mathstodon (mathstodon.xyz/@tao/117237320796901560), as quoted in Decrypt, 9 Sep 2026 (decrypt.co/377818) — the post body itself did NOT load → S2 until read first-hand | S2 |
| T2 | "AI without validation is too unreliable to be of use in any serious application" | Quanta Magazine, "The AI Revolution in Math Has Arrived", K. Kakaes, 13 Apr 2026 | S2 (journalist's quote) |
| T3 | "scattered successes among a big sea of unreported failures" | same Quanta article | S2 |
| T4 | Klowden & Tao, "Mathematical methods and human thought in the age of AI", arXiv 2603.26524, 27 Mar 2026 (abstract speaks of "expanding the capacity for human thought and understanding") | arxiv.org/abs/2603.26524 | S (abstract only) |
Not Tao: "We needed to go back and forth…" in the Quanta piece is Ravi Vakil. "analysis-required" is the Decrypt journalist's framing.

## Sources — the walk, in passing only (full story = the later "Mobile" part)
| row | fact | source |
|---|---|---|
| W1 | 21 Apr 2026 11:29 — the AI "fixed" walk mode's reversed left/right by negating the compass azimuth: `-(heading - trueNorth)` | bim-compiler `82285eb80` "[S207] Fix reversed compass pan" |
| W2 | 21 Apr 2026 21:04 — the real cause was elsewhere: "OrbitControls.update() overwrites camera.quaternion every frame, fighting the DeviceOrientationEvent quaternion. The formula was always correct (confirmed by phone diagnostic: alpha decreases on right turn = W3C convention)." | bim-compiler `88c49ce64` "[S208] Fix walk mode left/right reversal" |
Use in film 8: one line — the model rewrote correct maths because it could not feel which way the phone turned; a person holding the phone settled it.

## §HELL — the geometry-blindness episodes, from the record (git read 2026-12-11; 14 hashes re-checked by `git show`)
Repos: IOS = ~/IfcOpenShell `feature/IFC4_DB` (red1's fork) · BC = bim-compiler · 2D = ~/Projects/2Dto3D · OOTB = bim-ootb (history starts 2026-05-23).
| row | date · commit | problem (the record's words) | fix | found by |
|---|---|---|---|---|
| H0 | — | red1: "Claude suggested extracting the IFC into an SQLite database. But we hit geometry hell due to AI been a language model thus physically limited. I then came out with the Roseeta Stone strategy" | — | `prompts/FILM_NARRATION.md` L715 (written 2026-10-04) |
| H1 | 2025-10-23 IOS fd987677f | "Database stores bbox dimensions in METERS … Previous code assumed millimeters … Default values were 1000x too large" | units corrected | a test |
| H2 | 2025-10-24/25 IOS 631094546, aec703d5b, 680976369 | site offset added, then removed; "44K elements at wrong position … cramped" | offset fix | a person looking |
| H3 | 2025-10-25 IOS 852f3eca7 | "appeared miniature (3-5cm instead of meters)" | scale before the mm→m divide | a person looking |
| H4 | 2025-10-25 IOS c861f61f5 | "appearing 1000x too large, causing massive overlap and cramping at origin" | convert to metres BEFORE scale; console logging added | a person, then logs |
| H5 | 2025-10-25 IOS 91cb99e6e "Apollo 13" | "BBox visualization was drawing 50km away from origin" | offset from site_context, mm→m | a person looking |
| H6 | 2025-10-26 IOS bcfaeb9e1 | vertices "stored in world coordinates but loader expected local … visible gaps between elements" | subtract the element centre; 17 tests, "0.000000mm" round trip | a person, then a test |
| H7 | 2025-11-01 IOS 97dc5de43 | now the /1000 is the bug: "Database already stores coordinates in meters … objects were appearing 1000x too small" | removed /1000 | a person looking |
| H8 | 2025-11-03 IOS 9381904dd | the same /1000 again in the clash view: "1000x too small … segfault from tiny geometry" | removed | a crash, then a person |
| H9 | 2025-11-10 IOS 15e83cd22 | three copies of `get_model_offset()` | ONE `coordinate_utils.py` + a regression test | a person, then a test |
| H10 | 2025-11-16 2D a9ef4b0 → 78ef022 | the R-tree unit flips twice in ONE day (mm, then "Misread … comment 'convert to mm'", back to metres) | schema compared with the working DB | a person, then a comparison |
| H11 | 2026-02-04 BC d36c64fe7 | "98 transforms at origin when geometry is elsewhere" | a check that "catches the 'transforms at origin' bug mathematically without visual inspection" — the FIRST check written to replace eyes | a test |
| H12 | 2026-03-07 BC 9d01932bd | placement drift | the Tack convention; "identity transform proven by Rosetta Stone (SH=55, DX=1099, 0 delta)" | a test |
| H13 | 2026-03-18 BC eaf958d70 | "coordinate double-counting … ALL 48,428 elements shifted ~160m" (Terminal), invisible because a gate was SKIP | child BOM origins zeroed; "within 0.0000mm" | a test |
| H14 | 2026-04-02/05 BC ddd6771e4 | "11.97m drift … same GUID double-walked" | "GEO log diagnosed all three anomalies without manual debugging" | a log |
| H15 | 2026-04-11 BC 5306ad9ed | "mm + metres = 1000x discrepancy → all geometry collapses to/near origin" (`prompts/done/Hell_GeometryScale.md`) | read the IFC's own LENGTHUNIT, scale everything once | debugging |
| H16 | 2026-04-20 BC 7a19d6e25 | THE JUMP: "BIM OOTB — Browser-native BIM viewer" (single HTML + two DBs + sql.js WASM); Blender had hit a ceiling (~500 modifier trees, BC 2bb9335ed, 2026-04-12) | — | — |
| H17 | 2026-04-24 BC 788eb47cc | first in-browser IFC import (web-ifc WASM): "Full 4x4 transform with Y-up→Z-up conversion … Post-hoc mm→m heuristic" — new axes, new hell | proven on SampleHouse 60 + LTU A-House 122K | § diagnostics |
| H18 | 2026-05-23 BC 1202d5956 | IFC bbox (Z-up) passed "without coordinate swizzle: bboxY … used as Three.js Y (height)" | swap; "swizzle proof" tests | a test |
| H19 | 2026-06-23 BC 9b431a243 | "a 0.47m slab rendered 8.6m TALL, walls on edge … the 'geometry hell' a user saw" | an independent oracle witness (`witness_drop_vs_compiler.js`) | a user saw it; a witness found where |
| H20 | 2026-09-17 OOTB cebd3a6d0 (#1744) | "centred on the placement ANCHOR, not the volumetric centre … wrong on 798/934 … Right-sized box, wrong place" | ordering fix; W-XEDGE-REAL-AABB 7/2 → 10/1 | a log |
| H21 | 2026-11-08 OOTB fbe06d642 (#2710) | far-coordinate IFCs; export round trip off by 0.4974 m | ONE FRAME: "within 1 mm on all 374 matched"; W-ONE-FRAME 28/0 | a test |
NOT this story: "geo hell" on 2026-04-12 (IOS 22af8324a / BC 487af3154) = template-hash collisions, not units/axes — never conflate on screen.
**The pattern (the film's spine):** Oct–Nov 2025 every failure was found by a person LOOKING (the /1000 flipped direction four times in 17 days,
H1→H8: the model believed a comment that said "mm"); from Feb 2026 failures are found by checks that do not look (H11 first) — tests, logs,
an independent oracle. The model never learned to see; we stopped asking it to.

## §SP1 — SPINE v0 (Part 1 "It cannot see"; ~6 min; red1 reads before the build)
0. **Tao** — T1 quote card (S2 label until the post is read first-hand).
1. **Title** — *How Does AI Think?* · Part 1: It Cannot See. M: an LLM can solve things, but it cannot see.
2. **The suggestion** — H0 in red1's words: Claude suggested IFC into SQLite.
3. **Geometry hell, drawn** — ONE illustrated building (labelled "illustration of real failures") suffering each real failure in turn, a date chip
   on each: 1000× too big and cramped at the origin (H4) · 3–5 cm miniature (H3) · 50 km away, "Apollo 13" (H5) · gaps between parts (H6) ·
   a slab 8.6 m tall (H19).
4. **The unit war** — the /1000 flip-flop, H1 → H7 → H8 (+ H10: twice in one day). Why: it reads the word "mm" in a comment and believes it.
5. **In passing: it cannot feel a turn either** — W1/W2 in one line (the full story = Part "Mobile").
6. **The turn** — H11 (4 Feb 2026): the first check written to replace eyes · red1's Rosetta Stone strategy (H0) · the Tack convention, 0 delta (H12) ·
   a 160 m shift nobody could see, caught by a test (H13) · the log that diagnosed it without debugging (H14).
7. **Coherent in Bonsai** — one coordinate module (H9), read the file's own unit (H15); then Blender's ceiling.
8. **The jump to the browser** — H16 (20 Apr 2026): one HTML + two databases + SQLite in WASM. How: IFC parsing moves from Python IfcOpenShell to
   web-ifc compiled to WASM, inside the tab (H17).
9. **New axes, new hell — but now it is caught** — Y-up vs Z-up (H17, H18), the 8.6 m slab (H19) found by an independent witness; anchor ≠ centre
   (H20) found by a log; far coordinates to 1 mm (H21).
10. **Tao again** — T2 "AI without validation is too unreliable…" → our answer: it does not see, so it must measure (witnesses).
11. **Close** — next part: Mobile (the walk, the phone's senses).
