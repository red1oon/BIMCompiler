<!-- Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com> · SPDX-License-Identifier: MIT -->
# ⚠ DO NOT REMOVE — FILM "Data First BIM Concept" — brief (owner 2026-12-18), resume with "resume rvt"

```
SCOPE: one short film. Owner's words (2026-12-18): "cut a film 'Data First BIM Concept', showing the file size local conversion option
and agreement box loading from Revit converted to lighter DB showing load times and extra data - rooms etc. Do not display JKR or
location name anywhere. End card about Data First concept where US Law allows licensed users to access own data files for
interoperatability". Spec first (beats + witnessed numbers), then record, then cut. Read the log after every run.
Standing film rules apply (memory): split screen + REAL key sounds, voice after the return key; films are never pushed to GitHub,
only their scripts; highlights in the film, details in the guide; voice says "S Q Lite"; prior playbook: prompts/FILM_NARRATION.md,
prompts/FILM_REVIT_LONG_MARCH.md, prompts/FILM_REVIT_REUSE.md.
```

## ⛔ PRIVACY (hard, owner): no "JKR", no location / place name, anywhere
- The team model (bim-ootb `RVT/`, private) may be SHOWN but its file name must never appear: the name holds a project / place code.
  Show it as "Project model — Revit 2025, 64 MB". Check every frame: title bar, status line (§ toasts print the file name, e.g.
  "DONE — <name> …"), Open dialog, Find panel, properties panel, merge dialog, tab title, DB name in the building list.
- Its property panels carry parameter names with "jkr" in them (type-custom identity parameters) and Malay room names may name a
  place: hide those panels / pick rooms whose names are generic, or blur; a frame-by-frame OCR check for "jkr" (any case) and for
  every location word in the file's project info is part of the witness (W-FILM-DATAFIRST-PRIVACY), on the FINAL cut.
- No user / tester names (a WhatsApp screenshot of a tester's screen showed a name: never use it).

## Beats (numbers are MEASURED 2026-12-18; re-measure on the recording machine, show the measured ones, never these by default)
1. **The file** — a Revit .rvt, 64 MB, Revit 2025, standalone (not cloud, not workshared). No Revit on this machine.
2. **The licensed-user box** — the one-time affirmation (wording B, bim-ootb #4067) before any .rvt is read.
3. **The size choice** — ≤ ~160 MB the browser tab reads it; above, the LOCAL instrument (rvt-vault, 127.0.0.1 only, no network)
   with live progress. Show the dialog for a big file (1.1 GB team file: show only its SIZE, never its name).
4. **Convert to a lighter DB** — tab convert 58-87 s → SQLite building DB 298 MB, 8,694 elements (Viewer); 1.1 GB .rvt → 183.5 MB DB
   (84 % shed: stored history / bookkeeping, not model). Reopen is cheaper (convert-once cache, keyed by SHA-256: 1.1 GB 229 s → 34 s).
5. **Load times** — on screen, from the §-log (first open vs reopen), not narrated estimates.
6. **Extra data** — rooms with their REAL outlines (67 rooms, number + name; Find by number/name 67/67; path between rooms 272/300
   routed, end points inside the real room 100 %); Mark / Comments; recovered railing top rails (64, YELLOW, from the Autodesk .nwc,
   merged with 0 duplicates); Navisworks ids line up (GUID = IFC GlobalId 5,346/5,346); 4D: our schedule plays in Timeliner form,
   42,768/42,768 element-dates agree.
7. **End card — Data First** — the model's data belongs to its licensed user; draft text (owner to approve wording):
   "Data First. Your model, your data. US law recognises a licensed user's right to access their own files for interoperability
   (17 U.S.C. §1201(f); §107, §117). No Revit, no cloud, no upload." Legal basis = the deployed Modeller guide section
   "Revit files (.rvt) — alpha, and the legal basis" (RVT_LANE decision 6); state US only, contract / non-US not settled.
   **Same last card, a second panel (owner 2026-12-18: "the last card in film also list down the extra data from Revit users can now use
   fully") — list ONLY what is witnessed and merged on the day of the cut; re-check each line against its witness before recording,
   and drop any line whose witness is not green. "Fully" is the owner's word for the card's spirit; each line states its own scope:**
   - Rooms with their real outlines, numbers and names — search by either, route between rooms (W-ROOM-OUTLINE, #4098)
   - Revit's own ids on every element (ElementId, UniqueId, IFC GlobalId) — the same ids Navisworks uses (W-NWD-R1 / pair, #4079 #4089)
   - Mark and Comments: read, edit, and saved back into the .rvt (W-RVT-APPLY, Revit opened it)
   - Move, retype and delete saved back into the .rvt — on the proven element types (control table; W-RVT-APPLY 18/0, #4086)
   - Railing top rails recovered from the Navisworks cache (W-NWD-SUPPLEMENT, #4093 #4094)
   - The building's 4D schedule as a Navisworks Timeliner schedule (W-RVT-TIMELINER 42,768/42,768, #4096)
   - File identity and save history kept with the data (convert once, reopen fast: W-RVT-CACHE)
   NOT on the card until witnessed: phases, family parameters, design options, worksets, views / sheets (queued: RVT_LANE items 9, 12, 13).

## Status
- 2026-12-18: brief written. Nothing recorded. Prerequisite: the room-outline fix (bim-ootb #4098, sw v2036) LIVE, and the team .rvt
  re-opened so its DB carries outlines (the saved RVT/*.db predates the fix).
