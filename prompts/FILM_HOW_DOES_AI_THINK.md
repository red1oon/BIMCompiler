# ⚠ DO NOT REMOVE — Film 8 "How Does AI Think?" (FILM STYLE 2 = prompts/FILM_NARRATION.md PLAYBOOK D; story method FILM_VIBE_TO_WITNESS.md §PLAYBOOK)
# Scope: spec + sources + build record for this film (possibly a short series). Every voiced line names a source row; numbers from one § log.
# Read the log after every run; the exit code is not evidence.

## ▶ RESUME HERE — "resume film" / "resume AI think" (session close 2026-12-11)
**NEXT on 'resume film' (2026-12-11, later): v3 BUILT (§V3 RESULT at the END) — red1 views `~/Videos/How_Does_AI_Think_P1_EN_v3_2026-12-11.mp4` in ONE shot, takes notes; then build 8.2 'Under the Hood' per ▶ BUILD-NEXT (+ add-on K1–K4, PR #1804) — read §8.2 PRE-CHECK at the END first.** Earlier: red1 views v2 in ONE shot first ("Resume film will wait to show one shot its latest") — show `~/Videos/How_Does_AI_Think_P1_EN_v2_2026-12-11.mp4`, take the notes, then 8.2.** **STATUS (2026-12-11): Part 1 v2 BUILT — `~/Videos/How_Does_AI_Think_P1_EN_v2_2026-12-11.mp4` (7:18), all witnesses green; v1 = "Good film" (red1). Read §BUILD v1, §V1 RESULT, §V2 + §V2 RESULT at the END first. Next: red1 on v2, then 8.2 The PWA Jump.** Was: Part 1 = §SCRIPT v1, NOT BUILT. red1 on v1: *"Wow that is a good catch on the blind
flight as a nice continuation of the first film angle. It be dramatic to illustrate how the cockpit legendary indicator first came into being."*
**Next session, in order:**
1. **The Tao clip.** red1 is clipping + saving the YouTube Short `https://youtube.com/shorts/NCqZ_ciekOI` (red1, 2026-12-11: "will clip and save when u
   return"). Ask red1 for the saved path; transcribe it (faster-whisper, `voice_asr.py` pattern) and quote ONLY what the clip says → new row T0
   (red1's own source, first-hand by ASR). It replaces or joins T1 on card 0. Guest-clip tempo rule (film 1): ≤ ~4 s glimpses with a name strap,
   his words in on-screen captions; mark it a third-party clip in the credits.
2. **The legendary indicator (red1's new beat, after card 2):** "how the cockpit legendary indicator first came into being" — the ARTIFICIAL HORIZON
   (Sperry; on Doolittle's panel, D5). RESEARCH FIRST, nothing voiced from memory: who built it and when (Sperry Gyroscope Co.; which Sperry —
   Elmer Jr.? — TO VERIFY), how it works (a gyro that keeps still while the plane moves; the little aircraft against the horizon line), and that it
   was ready for the 1929 flight. Sources: IEEE Milestone page (ETHW), a Sperry / Lockheed Martin history page, NASM/Smithsonian if it loads (it
   refused automated fetch 2026-12-11 — try the web-fetch agent once, then other sources). Picture = DRAWN (PIL): the dial's sky-over-ground ball
   tilting as the drawn plane banks — the drama red1 asks for; no third-party photo. Rows D6+.
3. Build Part 1 per PLAYBOOK D: copy `scripts/film_shoulders_giants/` → `scripts/film_ai_think/`; `sources.sh` → `logs/sources.log` = `git show` of
   every H/W commit (the [bracketed] numbers come from there), `figures.py` parses it; diagrams: the hell building (card 4: each failure on its
   word), the unit-war timeline, the blind-flight biplane + dials, the artificial horizon, the Rosetta round trip, the "found by looking → found by
   checks" pattern. Witnesses = PLAYBOOK D 7 (as film 6: `film_checks.sh` with `-nostdin`, `film_asr.py` key phrases, contact sheet).
4. Branch: this file merged via its PR; start the build on a FRESH branch off origin/master (never reuse a squash-merged branch).

## ▶ KEY ASPECTS for the next session (red1, 2026-12-11: *"Good notes. OK. I like new session to really touch on the key aspects and maybe a
humour clip that audience readily knows 'if only he has known'"*)
**1. Where the hell actually lived (my reading of §HELL, agreed by red1 as "good notes"):** mostly in the SEAMS between what a converter wrote and what
a reader assumed — units, site offset, world vs local vertices (H2–H8: the Blender viewport, clash view, preview loaders guessed); once in the
conversion itself (H15: mm vertex blobs + metre centres); in our own recipe step (H12–H14: BOM origins counted twice, 160 m); at the jump to Three.js
(H17–H19: Y-up vs Z-up, depth read as height); and in a reader using the wrong field (H20: anchor taken for the centre). The data had no stated
conventions, so every reader guessed — and the model could not see the guess was wrong.
**2. Them vs us:** IfcOpenShell's `Ifc2Sql` (June 2023, Dion Moult) mirrors the IFC — one table per class, shapes + placements from the same library,
the file's own unit applied once: ONE set of conventions (the standard's), few seams; but big, and Python does not run in a tab. Ours = a compact
viewer-first form of our own (what / where / which shape / shapes once, GlobalId keys) — what made film 6's browser numbers possible — but every
invented convention was a new seam, pinned only when the witnesses came. Not "better": a trade (theirs: fidelity + round trip; ours: size, speed,
the tab). Best = ours + keep the source IFC description (film 9).
**3. The honest beat (for 8.2 The PWA Jump, or the end of 8.1):** the reference existed — `Ifc2Sql` was public in June 2023, two years before we
started (Oct 2025) — and we did not stand on it at first; we invented our own form and paid for every seam. Part of the hell was avoidable (start from
the existing work: film 6's theme, unused); part was not (no Python reference runs in a browser, so web-ifc + Three.js brought the axis/frame seams
anyway). Do NOT claim what any model was trained on — say only what the record shows.
**4. A humour clip, "if only he had known" (red1's ask):** something the audience already knows, where a character is in danger without knowing it.
Rules: no third-party clip of unknown licence (film 6 refused Monty Python / Jobs clips); use a PUBLIC-DOMAIN film or a DRAWN homage. Candidates —
ALL TO VERIFY (public-domain status in the US, the scene, any fact voiced) before use:
- Chaplin, *The Gold Rush* (1925): the cabin teetering over a cliff edge while the men inside don't know — the purest "if only he had known".
- Buster Keaton, *Steamboat Bill, Jr.* (1928): a house front falls and he survives in the open window — the stunt is said to have been MEASURED to a
  few inches (verify) → a sharp tie to "it cannot see, so it must measure".
- Harold Lloyd, *Safety Last!* (1923): hanging from the clock — known image, weaker fit.
Placement idea: after the unit war (card 5): the model, like the man in the cabin, cheerfully sure of its millimetres.

## ▶ THE SERIES (red1, 2026-12-10/11) — order and where each lives
| # | film | state | where |
|---|---|---|---|
| 6 | On the Shoulders of Giants — how a building fits in a browser tab | ✅ v1 posted by red1 ("good enough") | `prompts/FILM_SHOULDERS_OF_GIANTS.md` |
| 8.1 | How Does AI Think? Part 1: It Cannot See (Tao → Doolittle 1929 → geometry hell → instruments → Bonsai) | script v1, NOT BUILT | this file |
| 8.2 | The PWA Jump — throwing out the bathwater for the browser (red1's title) | beats only (§NEXT-FILM, rows H16–H21) | this file |
| 8.3 | Mobile — how the phone version works: what it keeps (section cut + V audio back on phones, bim-ootb #3903, live sw v1979), how a browser behaves on a phone (memory per tab, frozen tabs, iPhone browsers all WebKit, sensor permission, GPS drift — each SOURCED before voicing), and the full walk story (W1 → W2: the sign flip at 11:29, the real cause at 21:04, a person holding the phone) | idea + rows W1/W2 | this file + `prompts/MOBILE_PERF.md` |
| ↳ 8.3 | **Mobile — the path we came from (red1, 2026-12-11, verbatim):** *"At least note in mobile the path we came from breaking away from IfcOpenShell, gave us the PWA version."* Beat for the Mobile part (and the bridge from 8.2): the break from IfcOpenShell-in-Blender (Python, desktop; §V2 rows X3: GN instancing hung >7K, the R-tree viewer, 12–17 Apr 2026) → our own compact SQLite form → one web page + two databases + SQLite in WASM (H16, 20 Apr 2026) → the PWA → the phone. Same history-only rule as Part 1: no future fixes on the cards; phone numbers only once measured on a real phone (today: boot JS 9.78 → ~4 MB, target 3 MB not met — `prompts/MOBILE_PERF.md`; memory work = `prompts/BROWSER_SCALE_GROWTH.md`, 'resume perf') | note | this file |
| 9 | What Goes Back Out — the hand-off: IFC export exists (Modeller → Export → IFC, `modeller/bonsai_ifc.js`), but opened elements go out as triangle meshes (`IfcTriangulatedFaceSet`), so Revit/ArchiCAD get them as non-editable shapes; the Modeller's own opener (`modeller/ifc_open_worker.js` → `ifc_extract_core`) keeps psets/types/relations but also stores shape as triangles. Fix idea to discuss: keep the source IFC shape for unedited elements | idea (verified 2026-12-11 on bim-ootb main) | write its own prompt when started |
| — | The playing field — That Open, IfcOpenShell/Bonsai, FreeCAD and others on data handling; red1: "our gap with them maybe the Modeller part" | idea; Modeller strategy = assemble + hand off (memory `project_modeller_assemble_handoff_strategy.md`) | — |
**Owner ruling 2026-12-11 (closes the V-key question):** *"No keyboard press. Mobile has always been by pill panel icons."* — the phone keeps the
`scene.js` §5 mobile guard; V audio on phones = the Palette drawer's Sound FX row. Recorded in `MOBILE_PERF.md` §OWNER-2026-12-11.
**Tao clip saved (red1, 2026-12-11: "Clip saved in usual Videos/"):** the newest file there is `~/Videos/simplescreenrecorder-2026-12-11_06.06.29.mp4`
(25.75 s) — PRESUMED the clip of shorts/NCqZ_ciekOI; confirm by transcribing it (step 1) before using it.
**For film 9 ("What Goes Back Out") — how the reference IFC→SQLite does it (read 2026-12-11 in `~/IfcOpenShell/src/ifcpatch/ifcpatch/recipes/Ifc2Sql.py`,
Dion Moult, 2023):** `full_schema=True` = ONE TABLE PER IFC CLASS, every attribute (+ optional inverses) — a lossless mirror of the IFC, so Bonsai can
load and edit it; geometry is an ADDED layer: `geometry(id, verts, edges, faces, material_ids, materials)` keyed by the representation id (shared
shapes stored once) + `shape(ifc_id, x, y, z, matrix, geometry)` per element; units by `calculate_unit_scale` (the file's own unit). Ours is
viewer-first (what / where / which shape / shapes once, GlobalId keys) and drops the source shape description after triangulating — the root of
the hand-off gap. BIMRL (Oracle star schema), ifcSQL (MS SQL Server), iModel, APS, Speckle: geometry handling NOT verified — do not claim.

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

## §SCRIPT v0 — Part 1 "It Cannot See" (draft for red1 to go through, 2026-12-11). F asks, M = red1. [row] = source.
| # | kicker · headline | picture | voice |
|---|---|---|---|
| 0 | SEP 2026 · TERENCE TAO · on AI and understanding | quote card, label "as quoted in Decrypt" | F: Terence Tao, one of the world's great mathematicians, warned this year that racing AI to the answer reaches the short-term goal, "but at the cost of … understanding the progress already obtained." [T1] |
| 1 | title · How Does AI Think? · Part 1: It Cannot See | drawn title | M: A language model can solve things. But it cannot see. M: This is how we found that out, the hard way, and what we built so it would not matter. |
| 2 | OCT 2025 · THE SUGGESTION | red1's own words on screen | M: In October 2025, Claude suggested I take IFC building models and keep their shapes in SQLite. A good idea. Then we hit geometry hell. F: Geometry hell? [H0] |
| 3 | 23–26 OCT 2025 · GEOMETRY HELL | ONE drawn building suffering each real failure, a date chip on each, label "illustration of real failures" | M: Here is one week of it, redrawn. A building a thousand times too big, piled on the origin. The same building three centimetres tall. Boxes drawn fifty kilometres away — the commit called it Apollo 13. Parts with gaps between them. F: How did you find them? M: Every one, by looking at the screen. [H3–H6] |
| 4 | 23 OCT – 16 NOV 2025 · THE UNIT WAR | timeline of the /1000 flips | M: Then the unit war. Millimetres or metres? The model said millimetres, so it divided by a thousand. Then the divide was the bug. Then it came back in another view, and crashed the program. M: Once it flipped twice in one day, because a comment in the code said "convert to mm", and it believed the comment. F: It read the label, not the thing. M: Exactly. It reads words. It does not see shapes. [H1, H7, H8, H10] |
| 5 | 21 APR 2026 · IT CANNOT FEEL A TURN EITHER | a phone, an arrow turning the wrong way | M: The same blindness came back on a phone. Walk mode turned the wrong way, so the model flipped a sign in maths that was already right. The real fault was elsewhere, and it took a person holding the phone to prove it. That is a story for the next part. [W1, W2] |
| 6 | 4 FEB 2026 · THE TURN | a check ticking without an eye | M: The turn came in February 2026: the first check that catches a misplaced building mathematically, with nobody looking. F: A check instead of eyes. M: Yes. If it cannot see, it must measure. [H11] |
| 7 | MAR 2026 · THE ROSETTA STONE | a building taken apart into a recipe and put back, a "0 difference" chip | M: I took real buildings as Rosetta Stones: take each one apart into a recipe, put it back together, compare every element with the original. In March the difference was zero. M: Then a test found what no one had seen: all [48,428] elements of a terminal shifted by about [160] metres. Invisible on screen, obvious to the test. [H0, H12, H13] |
| 8 | APR 2026 · THE LOG THAT SAW | log lines lighting up | M: In April, a drift of nearly twelve metres was traced by the log alone, without debugging. [H14] |
| 9 | BONSAI · COHERENT AT LAST | one coordinate module, one unit read from the file | M: Inside Blender and Bonsai it finally held together: one place for coordinates, and the file's own unit read once, never guessed. Then Blender itself hit a ceiling. [H9, H15, H16] |
| 10 | 20 APR 2026 · THE JUMP | Blender → one web page + two database files + SQLite in WASM | F: So how does a building leave Blender and land in a browser? M: We kept what was portable: the database. On the twentieth of April 2026 the viewer became one web page, two database files, and SQLite compiled to WebAssembly. No install, no server. [H16] |
| 11 | 24 APR 2026 · IFC IN THE TAB | web-ifc (WASM) reading a file inside the tab | M: Four days later, the IFC itself was read inside the tab, by web-ifc compiled to WebAssembly: the job Python did in Blender. M: And with it came a new hell. The browser's 3D world stands Y up. IFC stands Z up. [H17] |
| 12 | MAY–JUN 2026 · NEW AXES, NEW HELL | a slab standing up, walls on their sides | M: A box's depth was read as its height. A slab forty-seven centimetres thick was drawn eight point six metres tall, walls lying on their sides. A user saw it. F: Back to looking? M: Only to notice. This time an independent witness found where it went wrong. [H18, H19] |
| 13 | SEP–NOV 2026 · CAUGHT BY MEASURING | two log results | M: In September a log showed boxes sitting on the placement point, not the centre: wrong on [798] of [934]. In November, buildings far from the map origin came back within one millimetre on all [374] matched elements. [H20, H21] |
| 14 | APR 2026 · TERENCE TAO, AGAIN | quote card (Quanta) | F: Tao again: "AI without validation is too unreliable to be of use in any serious application." M: That is our answer. It does not see, so it must measure: tests, logs, witnesses. [T2] |
| 15 | THE PATTERN | 2025: found by looking → 2026: found by checks | M: The model never learned to see. We stopped asking it to look. M: Next part: the phone. It knows where it is. But which way is it facing? |
| 16 | CREDITS | text | — |
Numbers in [brackets] are read at build time from a `sources.log` made by `git show` on each row's commit (PLAYBOOK D 2), never typed.

## §SCRIPT v1 — red1's notes on v0 (2026-12-11, verbatim)
> "I think 10 onwards relegate it to another film 'The PWA jump - throwing out the bathwater for the browser'"
> "For this first part, look for a nice clip similar to the recent film on cutting out bloat u chose the airplane building story."
**Applied:** v0 cards 10–13 (H16–H21: the jump, IFC in the tab, new axes, caught by measuring) MOVE to the next film, §NEXT-FILM below. The opener
story (like film 5's Saint-Exupéry aeroplane) = Doolittle's blind flight, 1929 — a pilot who cannot see, landing on instruments: "it cannot see, so
it must measure". It opens after the title and closes the film as a callback.
### Sources — the blind flight (fetched 2026-12-11)
| row | fact | source |
|---|---|---|
| D1 | "On 24 September 1929, the first blind takeoff, flight and landing occurred at Mitchel Field, Garden City, NY … in a Consolidated NY-2 biplane piloted by Lt. James Doolittle" | IEEE Milestone citation, ethw.org/Milestones:First_Blind_Takeoff,_Flight_and_Landing,_1929 |
| D2 | the cockpit "covered by a special hood to eliminate external references"; Doolittle: "the hood over my cockpit was tightly closed" | same |
| D3 | Doolittle: "taken off, flown over a set course, and landed by instruments alone" · "The whole flight lasted only 15 minutes." | same |
| D4 | safety pilot Benjamin Kelsey "showed observers that he was not in control by keeping his hands visible outside the cockpit" | same |
| D5 | instruments: Sperry Artificial Horizon and Directional Gyro, the "newly developed Kollsman Altimeter", a "radio range and marker beacon developed by the Bureau of Standards" | same |
NOT voiced (the page contradicts itself): which cockpit had the hood (front/rear); 15 vs 20 miles. Smithsonian and FAA pages refused the fetch (403).
Picture: drawn (PIL), original — a 1929 biplane, a hood over one cockpit, three dials lighting up; never a third-party photo.
### Part 1 order, v1
0 Tao (T1) · 1 title · **2 THE BLIND FLIGHT 1929** (D1–D5) · 3 the suggestion (H0) · 4 geometry hell (H3–H6) · 5 the unit war (H1, H7, H8, H10) ·
6 walk aside (W1, W2) · 7 the turn — "we gave it instruments" (H11) · 8 Rosetta Stone (H12, H13) · 9 the log that saw (H14) · 10 coherent in Bonsai
(H9, H15; "then Blender itself hit a ceiling" closes on the next film) · 11 Tao again (T2) · 12 close: Doolittle callback + the pattern + next film.
New lines:
- card 2: M: On the twenty-fourth of September 1929, at Mitchel Field in New York, Jimmy Doolittle took off, flew a set course and landed, with a hood
  over his cockpit. Fifteen minutes, by instruments alone. F: And the other pilot? M: He kept his hands up outside the cockpit, to show he was not
  flying. [D1–D4]
- card 7 (the turn) gains: M: Doolittle had an artificial horizon, a gyro, an altimeter and a radio beam. We built our own instruments. [D5, H11]
- card 12: M: Doolittle never saw the runway. He landed anyway, because he trusted his instruments. M: The model never learned to see. We stopped
  asking it to look. Next: the jump to the browser.

## §NEXT-FILM — "The PWA Jump — throwing out the bathwater for the browser" (red1's title, 2026-12-11)
Beats moved from Part 1 v0 (cards 10–13), sources H16–H21 above; spine to be written when this part is built: Blender's ceiling (H16) → one web
page + two databases + SQLite in WASM (H16) → IFC read in the tab by web-ifc WASM (H17) → new axes, new hell: Y-up vs Z-up, the 8.6 m slab, found by
an independent witness (H18, H19) → anchor ≠ centre found by a log (H20) → far coordinates to 1 mm (H21). Then the series continues with "Mobile".
**Beat for 8.2 — WHY the jump (red1 "Yes", 2026-12-11; read in the code that day):** SQLite changed where the model is STORED, not how Blender
SHOWS it. Bonsai can open an SQLite IFC (`ifcopenshell.sql.sqlite`, Dion's prototype 704e27ecc, 16 Jun 2023; Bonsai importer branch
`create_generic_sqlite_elements`, `import_ifc.py` ~L657, still maintained — a50c8869a, Nov 2025); it reads each shared shape once, then still
makes ONE Blender object per element (`bpy.data.objects.new`, `import_ifc.py` L869). Cost grows with object count, whatever the store. Our
record: 46,199 objects loaded in 9.3 min (fork f410e32a1, 30 Oct 2025) · "Non-GN per-element loader stable for 60K buildings" and "GN Collection
Info >7K objects hangs viewport" (2bb9335ed, 12 Apr 2026). Both ways past it = stop making an object per element: ours, the R-tree viewer
drawing a million boxes straight to the GPU, "zero Blender objects" (docs/internal/RTree.md, 12 Apr 2026); Dion's, leave Blender for viewing
— his 11 Apr 2026 plan: "One big vertex buffer + index buffer … No per-object VBOs" (d33055bb7). Once drawing no longer needed Blender objects,
nothing tied us to Blender → one web page + SQLite in WASM (H16, 20 Apr 2026). History only on the cards (Part 1 rule).

## §BUILD v1 — Part 1 "It Cannot See": the build spec (2026-12-11, written before the code; resume steps 1–3 done)
**Step 1 done — the Tao clip (row T0, first-hand).** `~/Videos/simplescreenrecorder-2026-12-11_06.06.29.mp4` (25.75 s) = red1's screen recording of the
YouTube Short (channel @FoundersonAI), which re-cuts **Conversations with Tyler, Ep. 296 "Terence Tao on Proof, Beauty, and the Future of Mathematics"**,
published 11 Nov 2026 (recorded 8 Oct 2026), transcript at conversationswithtyler.com/episodes/terence-tao/ (read via the web-fetch agent 2026-12-11).
ASR (faster-whisper small.en AND medium.en, both): "Getting answers without understanding, which is a very strange **error** to be in." The Short's
burned-in caption AND the episode transcript both say **"era"** → voiced/captioned as "era" (ASR mishears; two sources agree). Transcript wording:
| row | words (episode transcript) | clip time | level |
|---|---|---|---|
| T0a | "We are getting answers without understanding, which is a very strange era to be in." (the Short starts at "getting") | 3.28–9.06 s | S (his voice) |
| T0b | "Historically, the only way to make a progress on a difficult mathematical problem was to understand it, and you could communicate these insights to others." | 9.42–16.38 s | S |
| T0c | "Now we have these machines that can give us answers, but we have to really work much harder than normal to extract out the useful insights from them." | 16.84–25.40 s | S |
T0 REPLACES T1 (S2) on card 0. Clip frames 0–5.8 s carry a YouTube hover-preview inset (right side) → the glimpse is CROPPED to Tao's face (336×336 at
218,296 of the 976×848 recording: no YouTube controls, no inset, no Short captions) and padded into the frame; our own guest captions carry his words.
Glimpse = T0a only, 3.2–9.4 s (6.2 s: one sentence incl. his own 2 s pause — longer than the ~4 s tempo, kept whole: never cut inside his sentence).
Credits: "third-party clip, Conversations with Tyler (Mercatus Center), via a YouTube Short".
**Step 2 done — the artificial horizon (rows D6–D9).** ETHW proposal page read first-hand (ethw.org/Milestone-Proposal:First_Blind_Flight:_A_Joint_IEEE-AIAA_Milestone_Proposal,
rev. 14 Oct 2013); NASM object page (nasm_A19711850000) read; Lockheed Martin, FAA PDF, Pioneers of Flight refused (403, not retried).
| row | fact (verbatim) | source |
|---|---|---|
| D6 | "Elmer Sperry indicated that such an instrument could be built, but instead advised the design and construction of two separate gyroscope based instruments, an artificial horizon display and a directional gyro" — "to be designed and built under the guidance of his son, Elmer, Jr." | ETHW proposal |
| D7 | "Both instruments depend upon the inertial property of gyroscopes, which maintains them fixed with respect to space" · rotors at "10,000 RPM", spun by air from a venturi | ETHW proposal |
| D8 | the horizon "was to show a pilot whether the aircraft was flying straight and level, diving or banking" · "Two gyroscope based instruments were developed for the Full Flight Laboratory" | ETHW proposal |
| D9 | "the generally accepted practice of commercial pilots was to turn back or to cancel a flight in the presence of fog" · many pilots believed flying "by the seat of my pants" was the more important skill | ETHW proposal |
| D10 | Sperry Gyroscope Co. artificial horizon, 1929, "the first production model, the same type Doolittle used in his historic 1929 'blind flying' test" | NASM nasm_A19711850000 |
NOT voiced: the inventor year (no page gives one); "Doolittle modified it" (not found); the miniature-aircraft-vs-bar description (not found) — the
DRAWN dial shows a horizon line that stays level while the drawn plane banks, which is D7+D8 in pictures, not a claim about the 1929 dial face.
**The humour clip (red1 in #1788: "if only he has known") — Buster Keaton, *Steamboat Bill, Jr.* (1928), the falling house front.** Chosen over
The Gold Rush (its 1942 re-release is still in copyright; the cabin scene is in both) because it also says "measured". Rows:
| row | fact | source |
|---|---|---|
| K1 | released 12 May 1928, United Artists; dir. Charles Reisner (+ Keaton, uncredited); "The copyright of the film expired in 1956" (not renewed) | en.wikipedia.org/wiki/Steamboat_Bill,_Jr. |
| K2 | "He used a genuine, two-ton building facade and no trickery." | same, §Stunts |
| K3 | "The mark on the ground showing Keaton exactly where to stand to avoid being crushed was a nail." | same |
| K4 | file: Commons "File:Steamboat Bill Jr. (1928).webm" — Public domain (Commons licence field), 528 MB → `~/Videos/film_assets/ai_think_pd/` + LICENCES.tsv. The clip is shown SILENT (the upload's soundtrack may be a later score — not used). | commons.wikimedia.org |
NOT voiced: "inches from death" (Wikipedia: "It has been claimed"); one take (not found).
**Record corrections found while building (git read 2026-12-11, `scripts/film_ai_think/logs/sources.log`):**
- H14 is NOT ddd6771e4. The 11.97 m drift = d2d8c2043 (30 Mar 2026, "IN 11.97m drift (double-walk, pre-existing)"); "the GEO log diagnosed all three
  anomalies without manual debugging" = docs commit 2b2eb9d71 (30 Mar 2026; fleet: "22/24 ZERO DRIFT"). Card dated MAR 2026.
- H10 sharper than §HELL said: millimetres at 16:16, back to metres at 16:22 the same day (a9ef4b0 → 78ef022): SIX MINUTES; the first commit cites the
  comment "# Convert to mm", the second says "Misread … comment".
- H16 "~500 modifier trees" is NOT in 2bb9335ed; that commit says "BLOCKER: GN Collection Info >7K objects hangs viewport" → voiced as that.
- H11's first run (d36c64fe7): "98 transforms at origin when geometry is elsewhere" (105 of 139 mismatched) on TB-LKTN.
- Honest beat R0 (from #1788 KEY ASPECTS 3, kept in Part 1): IfcOpenShell ed990c3e8, Dion Moult, 9 Jun 2023 "Experimental support for storage of IFC
  in MySQL and SQLite"; red1's first fork commit 23 Oct 2025 (`§S_FIRST_OURS`).
**Cards (gen_cues.py writes cues_v1.json; [row] = source; every number from figures.py ← logs/sources.log):**
0 Tao glimpse [T0a] · 1 title [T0, I] · 2 the blind flight [D1–D4] · 3 the artificial horizon [D6–D10] · 4 the suggestion [H0] · 5 geometry hell
[H3–H6] · 6 the unit war [H1, H7, H8, H10] · 7 Keaton, "if only he had known" [K1–K4] · 8 it cannot feel a turn [W1, W2] · 9 the turn: our own
instruments [D5, H11] · 10 the Rosetta Stone [H12, H13] · 11 the log that saw [H14a/b] · 12 where the hell lived + the honest beat [#1788 KEY 1,
R0, I] · 13 coherent in Bonsai, then the ceiling [H9, H15, H16c] · 14 Tao again [T2] · 15 close: Doolittle callback, the pattern, next = the jump
[D3, I] · 16 credits. "Them vs us" (#1788 KEY 2) stays for 8.2 The PWA Jump.
**Witnesses (PLAYBOOK D 7):** `§DIAG_SYNC` 0 ESTIMATED · `§PANEL_OVERFLOW`/`§DIAG_TEXT_OVERLAP` none · `film_checks.sh` (decode 0, black none, silence
only on the credits, video t == D, contact sheet) · `film_asr.py` key phrases in slot · `§VOICE_ASR_TURN` read for mishearings.

## §V1 RESULT — Part 1 "It Cannot See" built (2026-12-11)
**Film:** `~/Videos/How_Does_AI_Think_P1_EN_v1_2026-12-11.mp4` (5:59.5, 17 cards, -16.9 LUFS) + phone copy `How_Does_AI_Think_P1_EN_v1_phone.mp4` (10 MB).
**Rebuild (in `scripts/film_ai_think/`, `TRAIN_WORK=~/.cache/film_ai_think_work`, PY = `~/.local/share/film_narration/venv/bin/python`):**
`bash sources.sh > logs/sources.log` → `python3 gen_cues.py` → `PY voice.py cues_v1.json $TRAIN_WORK` → `PY voice_asr.py $TRAIN_WORK` → `python3 diagrams.py`
→ `python3 train.py cues_v1.json <out>` → `bash film_checks.sh <out> logs/train.log <sheet>` → `PY film_asr.py <out> logs/train.log`. Clips in
`~/Videos/film_assets/ai_think_pd/` (LICENCES.tsv; the Tao and Keaton cut commands are recorded there + `logs/clips.log`).
**Witnesses (logs/, read):** `§DIAG_SYNC` 72 heard / 0 ESTIMATED · `§PANEL_OVERFLOW` none · `§DIAG_TEXT_OVERLAP` none (bonsai fixed: merged boxes drew
3× on one spot) · `§CHK_DECODE errors=0` · `§CHK_BLACK none` · silence only 1.58 s into the credits · `§CHK_T_EQ_D all video cards t == D` ·
`§FILM_ASR_SUMMARY 16/16` key phrases in slot · contact sheet checked (one fix: a white banner edge atop the Tao crop → crop 6 px lower,
`§TAO_TOPROW` max luma 138).
**Rewordings from the per-turn ASR (PLAYBOOK D 6):** "Then parts" → "And parts" (heard "than") · "Every one" → "Each of them" · "the unit war" →
"Next came a war over units" (heard "wore", then "than") · "every seam" → "every joint" (heard "scene") · `pron` Quanta → "Kwanta" (heard "Quantum").
**Witness fix:** `film_asr.py` joined decimals only; whisper also splits "48" ",428" → it now joins a ","+digit token too (was a false MISSING).
**Keaton timing:** the fall (source 3547.3 s) lands at card t=5.88 s by holding the clip's first frame 2.0 s; "falling" is heard at 6.29 s.
**Not yet:** red1's notes. Then 8.2 "The PWA Jump" (beats §NEXT-FILM; "Them vs us" from #1788 KEY 2 goes there).

## §V2 — "two sides of the cut" + Dion's Bonsai Viewer (red1, 2026-12-11, on v1: *"Good film."*)
**The asks (verbatim):** *"have we properly explained how not knowing how IFCOpenShell did before is intentional because i remember, i was asking
Claude Code to break the 7k ceiling and it uses Bboxes, RTRee, GPU Instancing etc to break that"* · *"the not knowing is like a pros and cons - two
sides of the cut, which is how experiments by accidents innovate. Because we might have solved the scaling issue. But did the new Bonsai replacement
by Dion also solved it? (He announced something some months ago)"* · *"If u can insert into just after the mention of Dion slide if u find this is
important material"*.
**What the record says (read 2026-12-11):**
| row | fact | source |
|---|---|---|
| X0 | "intentional" is NOT written anywhere: the word Ifc2Sql first appears in our repos on 10 Dec 2026 (#1787). So the film voices "not knowing cut both ways" as red1's view (R), not as a recorded plan | `git log --all -S'Ifc2Sql'` (bim-compiler) |
| X1 | Ifc2Sql has NO spatial index: 0 hits for rtree / r-tree / aabb in the current recipe (670 lines, v0.8.0 branch); it mirrors IFC classes + geometry tables for editing | GitHub raw `src/ifcpatch/ifcpatch/recipes/Ifc2Sql.py?ref=v0.8.0` |
| X2 | ours was spatial from day one: 23 Oct 2025 "Add bbox prefilter integration to clash module", "discipline-based clash detection with spatial pre-filtering" | IfcOpenShell fork d30a52176, ae74147a2 |
| X3 | the ceiling, in order: 10 Apr 2026 GPU instancing ("GN instancing for 1M federation loads", "15 GN objects … instead of 1M real objects") → 12 Apr 04:11 "BLOCKER: GN Collection Info >7K objects hangs viewport" → 12 Apr 18:30 R-tree GPU query engine: "1M elements, <13s load, instant orbit", LOD-0 = bbox wireframes from `elements_rtree`, "zero mesh in RAM", meshes on query → 13 Apr "GN halted", 17 Apr "RTree is the viewer" | bim-compiler 060d67e79, 2bb9335ed, 5c26801b3, 62283a324, 9d1fc6d81, bc1a1ef34; docs/internal/RTree.md |
| X4 | Dion's answer is NOT a Bonsai replacement for authoring: **Bonsai Viewer**, "a desktop application for opening, federating, and reviewing IFC models … focused on fast model viewing rather than authoring" (formats `.ifcview`, `.rdbview`). Started 11 Apr 2026 ("Dump of hello world ifc viewer code", "Plan out performance strategy": "The viewer targets smooth orbiting at 60 fps on models up to 1 million IFC objects."); C++ / Qt6 / OpenGL 4.5, per-model BVH, own sidecar; renamed IfcViewerFull → Bonsai Viewer 19 May 2026; web build (Emscripten, `ifcviewer-web`) from 4 Jun 2026 with HTTP-Range streaming (30 Jun) and an OPFS cache (24 Aug); congruent meshes folded into instances 8 Oct | IfcOpenShell upstream d33055bb7, 06eca938d, src/bonsaiviewer/docs/index.rst, commit list via GitHub API |
| X5 | his measured result, 18 Apr 2026: "benchmark results from 1.06M-instance scene: Baseline 16.3 fps … Both combined 51.0 fps … + GPU_CULL 52.0 fps" (machine not named in that commit) — real triangles drawn | IfcOpenShell upstream ed6e8d831 |
| X6 | both roads were co-written with Claude: ours (e.g. 2bb9335ed "Claude Opus 4.6", 5c26801b3 "Claude Sonnet 4.6"); his: 43 of the 55 viewer commits to 20 Apr 2026 carry a "Co-Authored-By: Claude" line (213 of 343 overall) | GitHub API, path filter src/ifcviewer, src/ifcviewer-web, src/bonsaiviewer |
| X7 | red1 (2026-12-11): *"I do remember those days i kept asking how do others solve it. Perhaps it wasn't taking long that it was found out after some hell"* — the record: IfcOpenShell's OWN coordinate output was adopted within a week: 30 Oct 2025 "Coordinate fix: Removed mm→m conversion (USE_WORLD_COORDS=True)" (fork f410e32a1, the full-extraction milestone, 46,199 elements); the Ifc2Sql recipe itself was never surfaced (first named Dec 2026). Not voiced in v2 (the film stays as cut); recorded for the series | IfcOpenShell fork f410e32a1 |
NOT claimed: that his web build holds a million in a browser tab (not measured); any link between the two "1.06M" figures (coincidence; the film says "a million").
Honest contrast voiced: his draws every triangle; ours drew the million as boxes and loaded real shapes only when asked.
**Film change (v2):** card order becomes … 11 the log that saw · 12 **coherent in Bonsai → the 7K ceiling** (moved up) · 13 where the hell lived + Dion
2023 (unchanged) · **14 NEW "11–18 APR 2026 · TWO ROADS TO A MILLION"** [X0–X6, R] · 15 Tao again · 16 close · 17 credits (+ Bonsai Viewer line).
**§V2 RESULT (2026-12-11):** `~/Videos/How_Does_AI_Think_P1_EN_v2_2026-12-11.mp4` (7:18, 20 cards) + phone copy `…_v2_phone.mp4` (12 MB).
The two-roads material is THREE cards (one 74 s card broke the 10–30 s tempo): 14 "12 APR 2026 · OUR ROAD" (36.8 s — still over 30),
15 "11–18 APR 2026 · DION'S ROAD", 16 "TODAY · TWO SIDES OF THE CUT"; one drawing (`g_roads`) revealed in three stages. Wording rules from
red1: the film is HISTORY plus one "how the two differ today" line, no future fixes; "in Blender" added to the 1M line (our browser tab has
not shown a million). ASR rewordings: "the R-tree broke it" → "an R-tree broke it" (heard "archery"); the Bonsai line → "Bonsai, inside
Blender, has 4D and clash detection". Witnesses: `§DIAG_SYNC` 78 heard / 0 ESTIMATED · overlap/overflow none · decode 0 · black none ·
silence only into the credits · t == D · `§FILM_ASR_SUMMARY 19/19`. Side work the discussion produced: `prompts/BROWSER_SCALE_GROWTH.md`
(#1790, + 'resume perf' block #1791) and the CLAUDE.md prior-art rule (this PR).

## ▶ BUILD-NEXT — film 8.2 "Under the Hood: how it builds faster than we can read" (red1, 2026-12-11) — a NEW 'resume film' session builds this
**The asks (verbatim, in order):** *"can we do film in new session while waiting? We can stick to the main story of how SQLite WASM got it to
mobile for free but with perf issues which we solved"* → *"I think we have to change the script to move away from what previoous covered. Back
to the original theme of understanding what AI did fast. How it lay out the mobile technology and produced its scripts"* → *"Its functionals
already covered alot, thus more on under the hood"* → *"Note also FILM_NARRATION pronounciation of ERP, AI, SQLite is more natural."*
**Theme (the series thread):** Part 1 — it cannot see, so it must measure. Part 2 — it builds faster than we can read, so we read its instruments.
NOT a feature tour: phone FEATURES are already filmed (`~/Videos/Phone_fast_FILM-M1_EN_rc4.mp4`, `~/Videos/Site_work_clash_reply_EN_rc2.mp4`).
Pictures = DRAWN diagrams of each mechanism (page, database, service worker, module flags, loader, sheets), no app re-recording.
**Spine (history only; one beat per card, 10–30 s; every row EXTRACTED and re-checked at build time — the code refs below are bim-ootb
origin/main as read 2026-12-11, re-find by name if moved):**
1. Tao, the clip's second half, his own voice (row T0c, clip 16.84–25.40 s): machines give answers; we must work harder to get the insight out.
2. Bridge (red1's Mobile note): breaking away from IfcOpenShell-in-Blender → one web page → the PWA (beat "WHY the jump" above; H16).
3. A database inside a web page: SQLite compiled to WebAssembly (`initSqlJs`, `viewer/streaming.js:3773`, `viewer/main.js:1122`).
4. Offline + "install" from a link: the service worker `viewer/sw.js` (cache-first for heavy assets, DB files in IndexedDB — header L8;
   `CACHE_VERSION` v1982 on 2026-12-11; every release bumps it — the SW cache-version bug class, memory `project_occl_bvh_disabled_and_swcache_bugclass`).
5. One program → a phone program: ONE rule in ONE file — `viewer/modules.json` (157 `"phone": false` rows on 2026-12-11), `scripts/phone_census.js`
   lists what a phone loads, `scripts/boot_weight.js` counts the bytes (`§BOOT_WEIGHT eager_bytes`); applied group by group (WO-1…WO-9):
   boot JS 10.24 → ~4.0 MB (`prompts/MOBILE_PERF.md` L19, L102, WO rows).
6. Load later what you may never use: ONE loader `APP.lazy` (`viewer/main.js:1560`; bim-ootb #3499, #3503).
7. The 5.6 s freeze: shaders prepared in the background on phones (`§SHADER_ASYNC`, `viewer/main.js:957`) with a built-in red control
   `?shaderasync=0` (the old blocking path) so the witness can prove the fix matters (bim-ootb #3460, W-MOBILE-P3 9/0).
8. Seven panel systems → one: the sheet manager `A.sheets` (`viewer/panels.js:375`, browser top layer via `popover`); one capability owner
   `window._caps` (`viewer/config.js:19`; bim-ootb #3458, #3469).
9. HOW IT WROTE IT (the AI part): designer model writes the architecture + work orders (owner 2026-11-28: *"Tell Fable to be the designer as
   that requires heavy thinking and alot Sonnet sessions to carry out its instructions"*, `MOBILE_PERF.md` ▶ ROLES), builders take one each;
   every order = spec → witness that can fail + a red control → code → PR. One worked example end to end: WO-6 (bim-ootb #3526: "the still
   group is never requested on a phone (14 files, 1.19 MB)", `§W-PHONE-AXE group=still checks=14 fail=0`, boot 6.02 → 4.89 MB).
10. The speed (measured 2026-12-11 via `gh pr list -R red1oon/bim-ootb --state merged --search "merged:2026-11-26..2026-11-30"`, mobile titles):
    26–29 Nov 2026: 47 mobile PRs, +26,062 / −7,214 lines, 31 work orders named in titles. F: could anyone read all that? M: no — we read
    its instruments. (Re-run the query into `logs/sources.log`; numbers from there, never typed.)
11. Honest: boot target ≤ 3 MB NOT met (~4.0 MB); no real-phone frame-rate/memory reading yet; the memory study that sat "awaiting a pick"
    since 1 Sep (`prompts/BROWSER_SCALE_GROWTH.md` §0).
12. Close: fast is the AI's part, understanding is ours, the instruments make it possible. Next: 9 What Goes Back Out.
**Voice — house pronunciation (FILM_NARRATION; films 4–5 `gen_cues.py` PRON):** `'SQLite': 'S. Q. Lite'` · `'ERP': 'E. R. P.'` · **AI stays
plain** — "A. I." breaks Kokoro (FILM_VIBE_DRIFT §AI_TRY) · `'IFC': 'I. F. C.'` · `'PWA': 'P. W. A.'` (TEST it by the per-turn ASR). Subtitles
keep the written form.
**FIRST, before 8.2 (same session):** film 8.1 v2 says "the ERP" once (card 16, "TODAY · TWO SIDES OF THE CUT") without the house respelling →
add `'ERP': 'E. R. P.'` to `scripts/film_ai_think/gen_cues.py` PRON, re-voice + re-render card 16 + train + PLAYBOOK D witnesses → v3, THEN show
red1 the film in ONE shot (red1: "Resume film will wait to show one shot its latest").
**Build:** fresh branch off origin/master; copy `scripts/film_ai_think/` → `scripts/film_under_the_hood/`; `sources.sh` = `git show` of each cited
bim-ootb merge commit + the `gh pr list` query + the MOBILE_PERF lines; PLAYBOOK D witnesses. Do NOT touch `prompts/BROWSER_SCALE_GROWTH.md`
or bim-ootb code — a 'resume perf' session works there (2026-12-11).

### ▶ BUILD-NEXT add-on — the mystery of the Kernel OpLog (red1, 2026-12-11: *"Can the script touch more on the mystery of the Kernel OpLog?"*)
Two or three cards, after spine card 8 (before "how it wrote it"); film 6 already said "signed log, chained, key never leaves the browser" in
ONE line — do not repeat that, go under it. Rows (re-check at build time; bim-ootb origin/main as read 2026-12-11):
- **K1 — the inversion (what it is):** `docs/BIM_Modeller_OOTB.md` §The Modelling Inversion (first written 9 May 2026, afed96c59 "kernel_ops log"):
  *"The file is not the source of truth — the log is. Exporting to IFC is rendering to a format, not saving your work."* Every click is a row in
  `kernel_ops` (`erp/kernel_ops.js`, 1,048 lines): the building is what you get by REPLAYING the rows (a fold); undo is a flag (`undone`), not a
  delete; rows chain by SHA-256 (`prev_hash`, `op_hash`), may be signed (`sig`), grouped (`gid`), tagged as a what-if branch (`branch_id`);
  `op_uuid` is minted on the device for cross-device sync. Prior art, in the doc's OWN words: *"The pattern is not new. SolidWorks has the
  FeatureTree. Revit has Regen."* — what is new is the log as PRIMARY storage, in a browser.
- **K2 — the mystery (how AI thinks):** 3 Jul 2026, a three-agent audit (`prompts/KERNEL_TIMEBOMB_AUDIT_2026-07-03.md`): the core is *"genuinely
  sound at op-creation time"*, but *"the only integrity self-check is a tautology"*: `verify()` *"replays the SAME op-log twice into two fresh
  DBs and returns chainOk: ra.hash === rb.hash"* — same input, same fold, always equal — so *"'trust: OK' is displayed no matter how far the live
  state, the peers, or the tabs have diverged."* Its timebombs are *"armed not by misuse but by a success milestone: first real peer merge, first
  period close, first multi-tab shop."* And *"'One write path' has re-forked into THREE kernel_ops.js (after being unified once)."* = Part 1's
  lesson one level up: the AI built a check that CANNOT FAIL (CLAUDE.md PRIMAL LAW 4: a witness must be able to say WRONG).
- **K3 — honest status:** on 2026-12-11 `erp/erp_seam.js:176-180` `verify()` is unchanged (replay ×2, compare; last touched d64d5aad6,
  3 Jun 2026) and still called (`erp/kanban_host.js`). The audit's fix, verbatim: *"verify() must fold the log into a fresh DB and diff it against
  the live projection (log-vs-image), and cross-check the tip against at least one peer."* Voice it as OPEN, not fixed — unless a fix has landed
  by build time (re-read the file; the card must say what the code says that day).
- **K4 — the fix, in flight (2026-12-11):** owner go → spec `prompts/KERNEL_TIMEBOMB_AUDIT_2026-07-03.md` §T0-FIX SPEC (#1802) → bim-ootb #3911
  (`verify()` = one replay vs the LIVE projection; `§W-VERIFY-IMAGE checks=16 fail=0 red=detected verdict=PASS`; the OLD verify on a tampered DB
  still printed `chainOk=true`). Its first real finding: the mfg seed writes 6 `items` rows outside the log (`firstDiff=items`, audit §T9).
  Open the same day: `erp/erp_picker.js:408` keeps its own two-replay copy; #3911's cache bump waits on the parity gate (owner's call). At build
  time, re-read: if #3911 merged, K3 says FIXED with these lines; if not, it says OPEN.
## §V3 RESULT — the house respelling of "ERP" (2026-12-11)
**Film:** `~/Videos/How_Does_AI_Think_P1_EN_v3_2026-12-11.mp4` (7:18.1, 20 cards, -16.9 LUFS) + phone copy `How_Does_AI_Think_P1_EN_v3_phone.mp4` (12.2 MB).
**Change:** `gen_cues.py` PRON gains `'ERP': 'E. R. P.'`; each card now carries only the PRON entries its own lines use, so a new entry re-voices
only its cards (`cues_v1.json` regenerated). Kokoro on CPU is deterministic: `§VOICE_V3_DIFF` same audio on 17 of 18 voiced cards, card 16 only
(16.417 → 16.718 s); `§VOICE_WORDS_V3_DIFF changed_cards=['16']`, so only `roads3` was redrawn (`python3 diagrams.py roads3`).
**Witnesses (logs/, read):** `§VOICE_ASR_TURN card=16.0` heard "…and the ERP in one file…" · `§DIAG_SYNC card=16` 2 heard / 0 ESTIMATED ·
`§DIAG_TEXT_OVERLAP roads3` none · `§PANEL_OVERFLOW roads3` none · `§CHK_DECODE errors=0` · `§CHK_BLACK none` · silence only 1.59 s into the
credits · `§CHK_T_EQ_D all video cards t == D` (card 16 t=D=17.82) · `§FILM_ASR_SUMMARY 19/19` · contact sheet `sheet_v3.png` 20 cards checked.

## §8.2 PRE-CHECK — rows re-read 2026-12-11 (bim-ootb origin/main 0f06d8c24), for the 8.2 build
- Spine 3–8 refs hold: `initSqlJs` streaming.js:3773 + main.js:1122 · sw.js `CACHE_VERSION = 'v1982'` (L312; header L8 "DB files skip SW
  (IndexedDB handles them)") · modules.json 157 `"phone": false` · `APP.lazy` main.js:1560 · `§SHADER_ASYNC` main.js:957 (`?shaderasync=0`)
  · `A.sheets` panels.js:375 (popover) · `window._caps` config.js:14 (spine said :19 — that is the `_isMobile` alias line).
- Spine 10 speed figure is FILTER-DEPENDENT: a title regex `mobile|phone|WO-n` over the same `gh pr list` query gives 41 PRs, +24,041 / −6,690
  (of 119 merged), 31 WO ids — the BUILD-NEXT note says 47 / +26,062 / −7,214. Write the exact filter into `sources.sh` and voice only its log line.
- Spine 5/11 boot figure: `MOBILE_PERF.md` (bim-compiler master L19) says 9.78 → **3.90 MB**; BUILD-NEXT says "~4.0" — take the log/file value.
- K3: `erp/erp_seam.js:175-181` `verify()` unchanged (blame d64d5aad6, 3 Jun 2026; the FILE was last changed 063a9572d, 10 Nov — say "the check",
  not "the file"). K4: bim-ootb #3911 still OPEN on 2026-12-11 → K3 voices OPEN unless it merges before the build.

## §FILM 9 SEED — "What Goes Back Out" = the MODELLER part of the Trilogy (red1, 2026-12-11) — a NEW session writes film 9's own prompt from this
**The asks (verbatim, in order):** *"Then how does our Modeller works? It's able to drag a grid.."* → *"Thus we are able to compete our Modeller this
way? Like the film to cover Modeller part of the Trilogy"*. Trilogy = "ERP, BIM, Modeller — one kernel" (`prompts/FILM_NARRATION.md` L851).
**Read in the code 2026-12-11 (bim-ootb origin/main; re-read at build time):**
- Grid drag: `viewer/grid_kinematics.js` `dragGrid()` is pure, (positions, delta) → commands TRANSLATE / SCALE / EDGE_STRETCH / ROOF_VERTICES /
  ROOF_LIFT; `modeller/bonsai_gridmove.js` commits the drag as ONE signed `GEOM_GRID_MOVE` row in kernel_ops; the fold replays it (undo, scrub,
  tamper-evident like any op).
- Drawn elements = recipes folded by a real solid kernel: `modeller/bonsai_kernel_worker.js` (occt-wasm) — GEOM_EXTRUDE ("IfcExtrudedAreaSolid:
  profile swept by direction"), EXTRUDE_POLY, SWEEP, LOFT, REVOLVE, OPENING, CUT, FILLET, SHELL, OFFSET, DRAFT …
- Opened IFC elements = triangle meshes; the grid moves/stretches each as a box.
- Export (CORRECTED the same day, re-read `modeller/bonsai_ifc.js`): DRAWN elements already leave as recipes — `GEOM_EXTRUDE_POLY` →
  `IfcExtrudedAreaSolid` (L285–292), `GEOM_CUT` → `IfcOpeningElement` + `IfcRelVoidsElement`, arrays → typed members. OPENED elements
  (`GEOM_INSERT`, i.e. almost everything under assemble-and-hand-off) leave as `IfcTriangulatedFaceSet` (L209–240): their source shape was dropped
  at open. The fix is owned by `prompts/MODELLER_MASTER.md` §EXPORT-SHAPE (assigned 2026-12-11); the film only talks about it.
**Strategy it sits in (owner 2026-09-27, memory `project_modeller_assemble_handoff_strategy`, `MODELLER_MASTER.md` §STRATEGY-ASSEMBLE-HANDOFF):**
creative authoring stays in Revit/ArchiCAD; we ASSEMBLE (take any authored model and mould it further — grid stretch, copy, slide, walkers) and HAND
OFF (IFC, 4D/5D, ERP). Assemble is the strong half; the hand-off half is where the export gap sits.
**NOT yet measured (measure before voicing):** what a grid SCALE does to an opened element that hosts an opening/door (does the door stretch too?).
**Open choice for the owner before the build:** film the gap as it stands (history only), or build the exit fix first (drawn → recipe form;
opened-unedited → original IFC shape) so the film can end on it.
**Second thread (red1, same day, verbatim):** *"How AI also learned from others etc and how again I have to thread an alien code to me"* — the
Modeller was built by an AI that learned from other people's work (leads to SOURCE before voicing: the solid kernel is occt-wasm = OpenCascade, not
ours; the grid engine came from the viewer's GridKinematicEngine, §S270; the kernel design was researched against Bonsai in
`prompts/BONSAI_KERNEL_RESEARCH.md`), and once again red1 must thread a path through code alien to him — the Part 1/2 theme (it cannot see; it
builds faster than we can read) now at the door where the work leaves us. History only; each "learned from" claim needs its commit/doc row.
