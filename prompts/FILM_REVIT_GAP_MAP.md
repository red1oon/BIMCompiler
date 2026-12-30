# ⚠ DO NOT REMOVE — FILM "The Gap Map": shot spec, sources, witnesses, build record. Read the log after every run; an exit code is not evidence.
SCOPE: one short showing film (90 to 150 s): how close our Revit reader is to Revit's own export, element by element, then close-ups in the Viewer's Find panel. Highlights only; details belong in the guide.
Counts only in this file: no private file name, path, room, storey, ElementId or type name. The film is never pushed, only its scripts (`scripts/film_revit_gap_map/`).
Private work folder: `~/.cache/rvt_bridge/runs/film_gap_map/` (NOTE.txt lists its scripts). Sources: bim-ootb `prompts/RVT_LANE_LOG.md` (LOG), `RVT_LANE.md` (LANE), `RVT_PARITY_BOARD.md` (BOARD).

## The ask (owner, 2026-12-30, verbatim)
- *"What is the rvt gap map looking like? If substantial to show in a film where we zoom into parts to show they comes out clean in Viewer's Find panel, then have an Opus agent to do the film."*
- *"when u say Revit is coarser then it shold be included as ours are finer which warrants in the film too."*
- *"USB shuld have Revit original film clip to use, and it has more objects such as supporting roads on canvas, which we should also be able to."*

- *"Prepare a parity map comparison as a last card on the film."*
- *"Since we can bypass IFC limit of Revit export, we should also do that because parity is with Revit itself."* So the judge is Revit itself; its IFC export is one view of it. Where the export is coarser or leaves something out, the film says so, as measured.

- *"The excitement is to declare our project equally fit to take over rvt files and continue working. Map out also the other Revit toolings that we may not covered yet."*
  **THE HEADLINE:** equally fit to take over THE MODEL and continue working (LOG §RVT-TAKEOVER-MAP: of 73,299 elements that Revit holds with a shape in the 19 files we carry 54,593; Revit's own IFC export 53,765). The drawing set does not come over yet (68 % of the rows are annotation kept per view): it is said and shown as next. Never "full parity", never "everything". "Carried" is not "right".

- *"Do we have the Revit film snaps over from there to show as reference in the film? Prior art/credits must bear so and state US Law on reverse engineering."*

## The reference, the credits and the law (coordinator, 2026-12-30, word for word)
1. Wherever a Revit-drawn frame is on screen, a small fixed caption on it: "Reference: drawn by Autodesk Revit 2025 itself".
2. The credits card bears: "Reference pictures and export files: made by Autodesk Revit 2025 and 2026 on a licensed seat, shown for comparison." and "Autodesk and Revit are registered trademarks of Autodesk, Inc. This project is independent of Autodesk and not endorsed by it." Other prior art: only who bim-ootb `prompts/RVT_PRIOR_ART.md` names as used (rvt-rs, RvtIO).
3. One card, title "REVERSE ENGINEERING, AND THE LAW (UNITED STATES)", exactly this text, no word changed, no claim added:
   - We read the file a licensed user saved. No Autodesk program is disassembled, copied or used, and no Autodesk SDK.
   - Copyright protects expression, not an idea, system or method of operation.  17 U.S.C. § 102(b)
   - Studying a product to make an independent program work with it is fair use.  Sega v. Accolade, 977 F.2d 1510 (9th Cir. 1992) · Sony v. Connectix, 203 F.3d 596 (9th Cir. 2000)
   - Congress wrote an interoperability exemption into the DMCA.  17 U.S.C. § 1201(f)
   - Reverse engineering is not an improper means under trade-secret law.  18 U.S.C. § 1839(6)(B)
   - footer, smaller: A statement of how we work, not legal advice.
   The voice does not read or paraphrase the citations. The owner reads the card's final text himself: its still goes beside the draft.
   It stands before the parity map card, which stays the last content card.
   **Open question for the owner (raised by the builder, text NOT changed):** "No Autodesk program is ... used, and no Autodesk SDK" is true of the READER. The same film's credits say its reference pictures and exports were made by Autodesk Revit, and the helper that drew them is an add-in built on Revit's own programming interface. As worded, the sentence can be read as contradicted by the credits. The third statement also puts a holding tied to its facts as a general rule.

## What is live, what is not (binds every word)
- The film shows the LIVE reader: wasm `bf4ddd80eaced4f2`, the same bytes on the public site and in the snapshot filmed (bim-ootb `5b853fc4f`). Its score is **50,099 of 56,088** (LOG §RVT-PIN-1778255E, column "live").
- The newer stack (50,130) is on the bench. It is not shown and not named.
- LOG's table by cause (§RVT-GAP-2026-12-29) is of the bench rows `u6` (5,980 not right). The film's map is drawn from the live rows `y0` by the same grouping (`map_data.py` runs the board's own `groups.py`): 5,989 not right. The two tables differ by at most 9 in a group.

| cause, as the film says it | live (`§MAP_WHY`) | LOG (bench) | measured or candidate |
|---|---|---|---|
| drawn, but another size than Revit's | 2,693 | 2,694 | measured. 2,016 parts, counted apart below, are nearer to Revit's own solid than its export is |
| only ours has it | 909 (904 + 5 rooms) | 904 | measured: 872 are a second design option of one public sample, which Revit's export leaves out (LOG, QUERY RESULT) |
| walls | 661 | 660 | open |
| only Revit has it | 642 (624 + 11 + 7) | 642 (§RVT-FACTS-JOIN) | measured: 594 are notes and lines with no solid. A rule that sets them aside is NOT made: they still count |
| right shape, another label | 370 | 374 | open |
| saved shape refused, a plain box stands in | 310 | 301 | open |
| rooms | 276 | 276 | open |
| the rest | 128 | 147 with other cuts | open |

- **"Finer than Revit's export"** (LOG §RVT-JUDGE-REVIT-ITSELF, live rows `itself_y0.log`; on branch `prompts/rvt-back-on-ubuntu` when this was written): three volumes an element: ours, the body of Revit's IFC export, Revit's own solid. Of 2,411 "hidden" elements with all three, ours is nearer Revit's own solid on **2,016**, the export on 224, the same on 171. A MEASURE of volume, not shape, and NOT a board rule: shown as its own bar, never added to the right count. (An earlier figure, 1,001 on Plumbing by triangle middles, is WITHDRAWN by the lane lead: a bar-edge accident. It is nowhere in the film.)
- **Rooms** (LANE §4): 59 of 59 rooms on two public samples equal the volume Revit itself states; Revit's exported body is off that figure on 53 of them.
- **The roads** (lane lead, 2026-12-30, `detail_A.log`): in Revit's own turn the site is ONE imported CAD drawing. It is in neither our output nor Revit's own IFC (0 and 0). Checked here on the live output of that model: 0 geographic, civil or road elements, one `IfcSite` with no body. Line for the film: "The roads are a CAD drawing inside the Revit file. Revit's own export leaves it out. It is in the file; we do not read it yet: next work." (Lane lead, 2026-12-30: its shape is stored in the .rvt, one symbol record and its saved graphics.) Ours is never shown with roads.

- **MEASURED FAULT, found in the rehearsal (2026-12-30): the big curved roof of the private architecture model is missing in ours.** Revit draws five large curved pieces over the building; the live reader refuses their saved shapes (open or self-crossing trim, "Hermite surface outside the repair scope", disconnected trim), writes a box in their place, and the Viewer does not draw such a box. They are in Revit's own IFC export, so this gap is OURS and is counted orange (5 of the board's box rows). The film says it on the turn, beside the roads; it is not framed away. The tower's outer shape is refused too, and a plain box stands in its place (drawn). In what the eye sees this is far larger than six dots: the film says both on screen.

## Beats
| # | on screen | model | Find layer | the one number, and its source | witness |
|---|---|---|---|---|---|
| 1 map | one dot an element, 13 blocks (12 public samples, one block for the seven private models); blue right, orange not | all 19 | none | 50,099 of 56,088 · LOG §RVT-PIN-1778255E | `§MAP_VERDICT`, `§MAPDRAW dots=` equal to the elements |
| 2 open | the map goes in to Plumbing; the Viewer: three dots, Open, the file | Plumbing (public, S04) | none | none | `§RVT_OPEN_CONVERT`, page counts 6,404 |
| 3 pipes | Find, Discipline, Plumbing, Pipe; then one pipe close | same | type | 3,051 of 3,051 · BOARD rows y0, `§MAP_CLASS S04` | row count = page = board's; `§TYPE_SELECT solid=focus=3051`; `§ITEM_SELECT`; camera target inside the part |
| 4 finer | Find, Pipe Fitting; one bend close; then the same bend, ours beside Revit's own IFC, same camera | same + its Revit export | type, item | the two triangle counts of THAT fitting, read from each page; its two distances in volume from Revit's own solid (`pick.py`) | both counts > 0 and ours > Revit's; both equal to the board's `to` / `tr`; the same camera offsets; its own three volumes say ours is nearer |
| 5 ducts | Find, Air-Conditioning, one fitting close | HVAC (public, S01) | discipline, item | 2,590 of 2,590 · `§MAP_CLASS S01` (1,084 + 997 + 509) | as 3 |
| 6 beams | Find, Structure, Beam, one close | Structure (public, S02) | type, item | 915 of 917 · `§MAP_CLASS S02` | as 3 |
| 7 rooms | Find, Room, one room | Architecture (public, S11) | room | 59 of 59 · LANE §4 | `§ROOM_SELECT`, the room's ElementId is one of the rooms read from the saved shape; its three volumes from the board row |
| 8 Revit's own turn | Revit's picture and ours on the same turn, a divider between them; then Revit's alone: the roads | the private architecture model, outside only, as "Revit Outside" | none | none | camera: elevation 25°, one degree a frame, window 134 m (Revit side's log); the tower's top in both pictures within 1 % of the picture's width, each direction by itself (`outline.py`; our lens is long, Revit's view is flat, so a few pixels remain); page's site elements = 0; the five roof pieces: refused = 5, drawn = 0, and said on screen |
| 9 causes | the orange dots gather into bars by cause | all 19 | none | 5,989 | bars add up to 5,989 |
| 9b the law | the card of the section above | none | none | none | `§CHK_LAW_TEXT`: the five statements equal the given text and stand in this file |
| 10 parity map | the last content card, two halves: against Revit's own export (49,924 on 26 December, 50,099 live now, of 56,088; the eight held-out files, live reader, 31,337 of 32,899), against Revit itself (54,593 carried against the export's 53,765, of 73,299; curved parts 2,016 of 2,411); under them EVERY tooling row: HAVE blue, PART orange, NOT YET grey; the four kinds of save-back (LANE §5) | all 19 | none | the lane lead's `parity_map.json` (private folder), each number with its log section | the card REFUSES to render when the file is missing (`§PARITY_CARD INCONCLUSIVE`): never zeros, never the 2026-12-26 estimates, no row dropped |
| 11 | the closer, last card | | | | `§END_*`, `§TENSION_VERDICT` |

**Every close-up also fails on an empty scene:** the share of the picture that is not its commonest colour is logged (`§TAKE_SEEN`), and one frame a mark is looked at once by the builder.
A beat whose witness fails is taken out and its fault written here; nothing prints PASS where nothing was judged.

## Wording that binds
- "Right" = the same shape within the part's own tolerance, and the same class. Said once, on the map.
- Never "Revit is wrong". "Revit cuts it coarser, ours is finer" is about one export's facets.
- No time is shown, so no performance caveat is needed. The waits are cut; the last card says so.
- Beat 8: "Revit's own picture". No name of the project, the drawing or a place. The ours side of beat 8 is the live reader's kept output of that model opened in the Viewer (the file is over the browser's limit and its read needs more memory than this machine may give while four sessions share it); the last card says it.
- The hand strip holds only the take's own keys, clicks, scrolls and chosen files.
- Last card: the two BIM engineers (Adithya S, India; Syafiee MR, Malaysia), the credits of "Revit Outside", MIT, the owner's contact, the guide link.

## BUILD RESULT draft 1 (2026-12-30)
`~/Videos/_drafts/Revit_Gap_Map_EN_draft1_2026-12-30.mp4` (149.1 s: the body 134.2 s, the closer 14.9 s), `_phone.mp4`, and `_law_card.png` for the owner to read. Rebuild: `bash scripts/film_revit_gap_map/build.sh draft2`; retake one shot: `bash scripts/film_revit_gap_map/run_take.sh <name>`.
Takes: seven, all `§TAKE_RESULT PASS`. Checks: `logs/checks.log` in the private work folder.
Faults the rehearsals found, and what was done:
- `seen_*` (share of the picture that is not its commonest colour) passed over an ABSENT bend: the page's near limit is 0.1 m and the bend is 24 mm. A ray test on the part itself was added (`part_in_view`), and for each close-up a test that nothing stands in front of the part (`_in_view`), which refused the first duct chosen.
- `roof_said` was VACUOUS at first: its lookup found no element drawn at all (2,010 of 2,010 "not drawn"). It now also needs fewer than 40 undrawn; the true count is 10 of 2,010, the five roof pieces among them.
- `outline` pooled two directions and let 9.0 px pass a bar of 8: each direction now by itself, bar 1 % of the width (19.2 px); measured 9.0 up, 5.5 across, worst 47.5 of 17 views.
- The number chips of the first cut stood below the picture's edge, unseen by the overflow check: the check now holds the lower edge too.
- The Revit caption was read back in 6 of 22 seconds by whole-frame OCR; OCR of its own place still misread it in 3 of 21 where site lines show through the plate. The check now holds the caption's letters and plate against the caption as drawn, second by second, with a control (white paper, no caption) that must be refused.
Dropped: the close-up of one fitting inside the full Plumbing scene (24 mm, too small to see there; the side-by-side shows it), HVAC's and Structure's own opening shots (time), a scale in square metres for the missing roof (not measured).
Not lived up to: the ours side of the turn is the live reader's kept output, not an opening on screen (memory cap; stated on the last card).

## COVER (owner, 2026-12-30) and draft 2
Owner, on draft 1: "Film is so well done and gives right picture of roadmap. Note this as the bar par excellence to
mimic." Then: "Oh you need to put a cover CH card.. suggestions?" and, choosing his own words over the four offered:
"Outside Revit - the gap map and our advantage. (Use the swap of terms I put)". So the title is **Outside Revit**
(not "Revit Outside", the film of 2026-12-26), the line under it **the gap map and our advantage**.
Card: the title and the line, centred, over the film's own map card dimmed; a small foot line "19 Revit files ·
56,088 elements · measured, 30 December 2026". 4 s, faded in and out, silent, put in front of the finished cut:
no take and no voice made again (`scripts/film_revit_gap_map/cover.py`, `cover.sh draft1 draft2`).
Check that can fail (`§COVER_CHECK`, `logs/cover.log`): the frame at 2 s is the card; the frames at three marks of
the body equal the first cut's, shifted by 4 s; unshifted they must NOT agree; the duration grows by 4 s.
RESULT: `§COVER ... PASS`; `§COVER_CHECK cover_frame_off_card=1.85 body_frames_off_first_cut=[0.47, 0.16, 0.07]
red_unshifted=4.2 duration 149.08 -> 153.08 (+4.00, wanted +4) verdict=PASS`. Files: `~/Videos/_drafts/
Revit_Gap_Map_EN_draft2_2026-12-30.mp4` and `_phone`. The file names keep "Revit_Gap_Map"; the title on screen is his.
Open, for the owner (he praised the cut as it stands; nothing was changed): two wordings of the law card the builder
and the lane lead would tighten ("Our reader uses no Autodesk program and no Autodesk SDK; none is disassembled or
copied." and "Courts have held that studying a product to make an independent program work with it can be fair use.").
