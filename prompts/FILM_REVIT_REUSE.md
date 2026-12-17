<!-- Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com> · SPDX-License-Identifier: MIT -->
# ⚠ DO NOT REMOVE — FILM "REVIT REUSE" (owner 2026-12-17). SCOPE: a short snips film, one snip per act the Modeller can save back into a .rvt. Read the build log after EVERY run (Log Mandate); exit 0 is not evidence. Films live in ~/Videos, never git; scripts + spec + logs only.

**The ask (verbatim, 2026-12-17):** *"can we make a film that does quick short snips of each act that can be allowed in the Modeller that will be 'save' in RVT (caveat is last card, state alpha poc version). Can just use the pill tray and display the icon, and pick screenshots used in the guide. Big title is CH 'REVIT REUSE' and use the (looking for it, gimme a minute) recording of SpaceX reusing both parts, 'We can now work on a Revit file and write back to a Revit file.' Last card prior art/credentials can say 'AFAIK, we are the first to write back well' <-- exact wordings"*

## Spec (rows: R = owner's words · S = measured, RVT_LANE.md VISIT 3 RESULTS READ · G = a guide screenshot, docs/img/modeller/)
| card | on screen | voice | row |
|---|---|---|---|
| title | big "CH  REVIT REUSE" | "Revit reuse." | R |
| SpaceX | the owner's recording of both boosters reused (`SPACEX=<file>`; owner supplied https://www.youtube.com/shorts/7EhjnDBlvqs 2026-12-17 = "The Hardest Catch in Spaceflight", Space.Agency, 13 s portrait; kept in `~/Videos/Revit_Reuse_sources/`, NEVER git. Owner, verbatim: *"there is credit display on this recording so we allow it under fair reuse for parody and non commercial promotion"*; the card carries the clip's credit line + that note; clip's own sound kept from v2 — owner: *"Why mute the amazing background sound effect?"*) | none (clip's own sound kept from v2 — owner: *"Why mute the amazing background sound effect?"*) | R |
| line | "We can now work on a Revit file and write back to a Revit file." EXACT | same, exact | R |
| open | pill Open · guide `workspace-open.png` | "Open the file." | G |
| move | pill Move · guide `move-gizmo.png` · "4 of 4 columns: Revit reads the new place" | "Move a column." | G S |
| mark | pill Schedule (edit a cell) · drawn Mark table 93,1,2,3,4,5 → FIN-1..FIN-6 · "6 of 6 kept after Revit's own re-save" | "Edit a mark." | S |
| delete | pill Delete · guide `delete-gone.png` · "Revit opens it: the element is gone, 754 → 753" | "Delete an element." | G S |
| retype | pill Palette · drawn "3 x 8 → 3 x 8 2 Hour" · "took effect" | "Change a type." | S |
| wall | pill Drag-gridline/Move · guide `gridstretch-after.png` · "location and box both follow" | "Move a wall." | G S |
| save | pill Export, the menu line "Save back to Revit (trial)…" · guide `first-steps-step9-save-button.png` | "Save back to Revit." | G |
| last | **ALPHA · PROOF OF CONCEPT** caveat + credits (RvtIO MIT, rvt-rs Apache-2.0, reviter) + EXACT line "AFAIK, we are the first to write back well" | "Alpha. A proof of concept. As far as I know, we are the first to write back well." (AFAIK spoken out only in `pron`-free wording) | R |
**Honesty beat (Playbook D rule 5), on the last card, from the measured open item:** public sample only; Revit 2026.1 trial reopened our files; a moved column's LOCATION is accepted but its stored box is not yet regenerated (4 of 4 stale); one machine, one file. **No private .rvt, no counts of any private set appear.** Numbers: `figures.json` (from `figures.py` on the probe folder; transcribed when the USB was unplugged, re-run to replace).
Build: `figures.py` → `voice.py` (copied reference `scripts/film_cutting_bloat/voice.py`, Kokoro) → `build.py`. Checks: duration of every card = its voice span + lead/tail; the exact sentence and the exact last-card string asserted in the cards (`§EXACT`).

## BUILD RESULT v1 (2026-12-17)
`~/Videos/Revit_Reuse_EN_v1_2026-12-17.mp4` (+ `_phone`), 48.8 s, 10 cards + the clip. Builder `scripts/film_revit_reuse/` (`figures.py` → `voice.py` → `SPACEX=<clip> python3 build.py <work> <out>`), log `build.log` (§EXACT, §CARD, §SPACEX, §FILM). Checks run: decode errors 0 · black segments 0 · contact sheet read by me (two defects found and fixed: right-hand captions clipped, clip note unreadable under the clip). **Open:** `figures.json` is TRANSCRIBED (USB unplugged at build): re-run `figures.py` on the visit-3 probe folder when the stick is back; no whole-film ASR pass yet; the act snips are cards + guide screenshots, no live recording (owner's brief).

## v2 (2026-12-17, owner's two asks)
(1) The clip's OWN sound is back (v1 muted it for no good reason). (2) Two narrative cards before the last card, owner's words lightly tidied: *"This quick turnaround is still being tested. It will save time on a quick handoff from Revit to BIM-OOTB, traversing 2D, 3D, 4D, 5D, 6D and 7D features, with integration to ERP."* · *"The Modeller is also built to do quick, smart edits, and hand them back to Revit."* (card 'into' 15.2 s with the six D chips, card 'back' 5.7 s). `~/Videos/Revit_Reuse_EN_v2_2026-12-17.mp4` (+ `_phone`), 69.7 s, 12 cards + clip; decode errors 0; audio inside the clip window measured (mean -15.6 dB, so the sound is in the file). v1 kept.
