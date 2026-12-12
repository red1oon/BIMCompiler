# ⚠ DO NOT REMOVE — FILM "Revit — The Long March" (owner 2026-12-12)

```
SCOPE: the film that declares parity with That Open Platform's browser Designer, on OUR terms. SCRIPT + ASSETS only here;
the film is BUILT when its gates pass (below). Film rules: FILM_NARRATION.md ▶ PLAYBOOK; split screen + REAL key sounds, voice
after the return key (memory feedback_films_split_screen_real_key_sounds); films are never pushed to GitHub, only their scripts.
Every sentence the film says must be tied to a witness that proves it (bim-ootb prompts/SPEC_DESIGNER_PARITY.md §6 claim list).
Read the log after every run.
```

## Gates (from MODELLER_MASTER HANDOFF 2026-12-12b, item 5)
(a) Terminal edit ≤ ~0.2 s (builder on bim-ootb `perf/commit-tail`); (b) fast first open: DONE (lazy web-ifc #3965; owner kept
"one visit = whole Modeller offline"); (c) Designer gestures: SPEC_DESIGNER_PARITY.md (#3966) — §1 GEOM_WALL in build
(`feat/designer-wall`), then §3 params, §2 slabs/roofs, §4 types, §5 palette from the user's own models, §6 W-DESIGNER-CHAIN.
Strategy amended for (c), owner 2026-12-12 (MODELLER_MASTER §STRATEGY).

## Parts (owner 2026-12-12: "Is it advisable to do a part 1 of film?" → "Yes and they go into the Part I"; "opening is The Long March still")
- **Part I — the first steps of the march (built, filmable once its chain witness exists):** the opening below, unchanged; then the
  Designer gestures that are built and in the ModellerGuide (BIMCompiler docs, sections Wall / Slab / Roof / Copy into wall / Change
  what you placed / Move / Delete / Item Drag slide / Export): F1, F3, F4, F5, F6, F8, F9, F10, F11 of SPEC_DESIGNER_PARITY §6, plus
  "copy a door into a wall at the point you click, its hole cut with it" (W-WALL-DRAW W5 / W-E2E-INSERT-OPENING — the wording WITHOUT
  "of a chosen type"), "a moved wall carries its doors" (W-LINK-RIDE), "delete a wall and its doors go with it, one undo"
  (W-DELETE-HOST). Needs: a Part I chain witness = W-DESIGNER-CHAIN steps 2, 4–9 with a typed new type instead of the palette and the
  door copied from the model (≈ 1 h [E]); every Part I sentence tied to one of its `§DP-*` lines.
- **✅ Part I chain witness BUILT (bim-ootb #3975, SPEC_DESIGNER_PARITY §6a, `modeller/tests/witness_designer_chain.js`):** Duplex online +
  offline 21/0; it caught the §2/§4 seam on the pre-#3973 code. **What each building can carry on camera (measured 2026-12-13):**
  - **Hospital** (the teaser, 7,362 elements): walls snapping to its outline, floor, hip roof, h=3.2, Edit type, undo — 8/0. NOT on Hospital:
    Copy into wall / delete-host (its doors carry no authored opening: `source-no-opening`) and the IFC export (752 MB of triangles).
  - **Duplex**: everything in Part I incl. the door copy, delete-host, IFC export + re-open, and the offline run.
  - Per-step ms (headless, this rig): Duplex walls 39 · floor 19 · roof 47 · h=3.2 85 · type 92; Hospital walls 380 · floor 55 · roof 204 ·
    h=3.2 112 · type 115. F9 numbers on screen = a re-run on the RECORDING machine (`BLDG=Hospital PHASES=A EXPORT=0`), named with building + machine.
  - Recording tip found by the witness: after selecting something far away on Hospital, wait for the camera to stop before the next click
    (the zoom flight is cancelled by a click and the click lands from mid-flight).
- **Part II — your own models become the palette:** F7 and F2 as written ("a door of a chosen type"), after SPEC_DESIGNER_PARITY §5.
- **✅ Teaser decided (owner 2026-12-12: "Yes"):** Part I's teaser draws the wall line SNAPPING to Hospital's own outline — built,
  bim-ootb #3974 (SPEC_DESIGNER_PARITY §1b WALL-SNAP, W-WALL-SNAP 5/0 on Hospital: corner snap on a wall-mesh vertex, face snap on the
  face, hover marker) — and draws it with a type TYPED IN PLACE (name + layers), not "a type taken from that model" (that line is Part
  II). Film wording for Part I: "snaps to the building's own walls, at any angle" (W-WALL-SNAP S1/S2).

## Opening (owner-approved 2026-12-12)
1. **Collage, cross-fade, slow pan:** archive stills, softened with film grain (both are small; never shown full-sharp at 1080p):
   - **Red Army column crossing the snowy mountains (Jiajin Mountain, June 1935)** — Wikimedia Commons
     `File:1967-10 红军时期夹金山.jpg`, **public domain** per Commons, 479 × 615 (portrait: pan up the line of climbers).
     https://commons.wikimedia.org/wiki/File:1967-10_%E7%BA%A2%E5%86%9B%E6%97%B6%E6%9C%9F%E5%A4%B9%E9%87%91%E5%B1%B1.jpg
   - **Mao on horseback with soldiers** — Commons `File:Long march Mao.jpg`, **public domain** per Commons, 548 × 411.
     https://commons.wikimedia.org/wiki/File:Long_march_Mao.jpg — **Accuracy: Commons dates it 1947, Northern Shaanxi**, NOT the
     1934–35 Long March: no on-screen date or "Long March" caption over this still.
2. **Narrated:** *"A journey of a thousand miles begins with a single step."* — Laozi (Tao Te Ching, ch. 64).
3. **Title card:** *"Revit — The Long March"*.
4. **Narrated (owner picked wording 3):** *"The long march from desktop BIM to the browser, built with AI's help, begins with a single
   kernel."* ("built with AI's help" = how it was made; the product stays "no AI inside", memory project_positioning_no_ai_inside.)
5. **Cut to the teaser (owner 2026-12-12: "a teaser snip of the Modeller in its best angle action perspective, drawing some line over
   part of building outline"):** **Hospital** (owner 2026-12-12: "can't we take a heavier building ARC ie Hospital?" → "test it out"; measured on bim-ootb main
   f27d8028, headless: opens in 24 s, 7,362 elements, 11.75 M vertices, 301 walls hosting 506 doors/windows, one wall move 274 ms,
   undo 311 ms; log `~/.cache/author_feas/final/hosp.log`; record on a real GPU, ~2 GB tab [E]) in a low 3/4 perspective; the cursor draws a wall line that SNAPS along the
   building's own outline and the wall rises at once (SPEC_DESIGNER_PARITY §1, using a type taken from that model: the harvest story
   in one shot). Proposed extension, 2–3 s more: grab the existing wall beside it, slide it, and its doors and windows ride with it
   (`ride:'derived'`, live today) — the move nobody else's browser demo shows. Needs gate (c) §1 for the drawn line; the ride is
   filmable now. Measured ms of each gesture shown as a small on-screen counter (witness numbers only).

## Wording rules (decided 2026-12-12, do not drift)
- Never "reverse engineering Revit": the study is clean-room (public behaviour, IFC, our own code); Autodesk's licence forbids
  reverse engineering. Name Revit only as the reference experience; no Autodesk logos or look-alike screens.
- Rejected assets (licence): Europeana 1935 "Mao with Red Army soldiers" (depublished; agency-held), the Magnum/Bridgeman horseback
  photos (licensed), NFSA "China, the Long March" footage (in copyright); YouTube footage not downloaded (YouTube terms).

## Body (to script when gate (c) lands)
Claims F1–F11 of SPEC_DESIGNER_PARITY.md §6, each with its witness and measured ms; the "must NOT claim" list there is binding.
