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
- 2026-12-18 evening: **v1 BUILT** (see BUILD RESULT v1 at the end), awaiting the owner's one viewing; the end-card wording is still the brief's DRAFT.
- 2026-12-18: brief written. Nothing recorded. Prerequisite: the room-outline fix (bim-ootb #4098, sw v2036) LIVE, and the team .rvt
  re-opened so its DB carries outlines (the saved RVT/*.db predates the fix).

## STORYBOARD v1 (2026-12-18 evening, film builder; written before any take)
**Form:** Part VIII's form (PLAYBOOK D cards + app takes, house M/F voices af_heart / am_michael 1.10, subtitles burned, split screen + REAL key
sounds for the one typed terminal step, voice after the return key). One number per beat ("highlights in the film, details in the guide").
Builder `scripts/film_data_first/` (copied from `scripts/film_long_march_p8/`). Every voiced / shown number comes from this build's own take
logs (`facts.py` → `figures.json`); a claim whose verdict is not True is CUT, never narrated.
**Privacy by construction:** the takes open COPIES / links named `Project model.rvt` (64 MB) and `Large project model.rvt` (1.1 GB) in a scratch
folder, so the page's own name lines (status, YELLOW note, building list, tab title, `§RVT_OPEN_START name=`) carry only those names.
`deny.py` builds a private deny-list outside git (`~/.cache/film_data_first/deny.txt`: the agency's initials, the original file stems and their tokens,
`project_metadata` names of both DBs, every storey name, every room name not on the film's pick list); the take logs and the final cut's OCR
(one frame per second) are checked against it (W-FILM-DATAFIRST-PRIVACY). Room shown: one with a generic function name, picked by the take
from the file's own list, never voiced by name. No property panel is opened (type-custom parameter names carry the forbidden string).
**Takes (bim-ootb origin/main `a9ea62b8c` worktree `/tmp/wt-film-datafirst`, served from disk, headless Chrome on the GPU under Xvfb, no DBus,
`flock -o /tmp/rvt_browser.lock`, nvidia-smi gate; a fresh browser profile per take = empty convert cache, the box shows):**
- **TA (Viewer, `Project model.rvt`, 64 MB, tab route):** Open → the licence box → "I affirm" clicked → the tab reads it (status line, time-lapse
  labelled with its real seconds `§RVT_OPEN_CONVERT secs=`) → Merge/New answered New → the model (elements_meta count, `§IMPORT_SPACES_DB
  outlines=`) → Find → Room axis → one room tapped → its real outline drawn (`§ROOM_MARK shape=outline`) → Open the SAME file again →
  `§RVT_CACHE hit secs=` → the model back (pick→model seconds measured on the page clock, both opens) → DB bytes (`APP.db.export()`).
- **TB (Viewer, `Large project model.rvt`, 1.1 GB):** Open → (box already affirmed? no: fresh profile, the box again, cut short) → the Vault
  dialog (its own text: size in MB + the over-limit line) → "Install local instrument" → split screen: `./rvt-vault` typed key by key and run
  (the instrument 0.4.0 built from this worktree, `§VAULT_LISTEN`) → `§VAULT_PANEL helper_found` → live progress in the status line →
  `§RVT_OPEN_CONVERT via=helper secs=` → the model → DB bytes → Open the same file again → `§RVT_CACHE hit by=instrument` → the model back.
**Beats (draft voice; `[n]` = from the take log):**
| # | picture | voice | evidence |
|---|---|---|---|
| 0 | title card "Data First BIM" | M: "Data first." | — |
| 1 | card: "Project model · Revit [2025] · [64] MB · standalone file" | F: "A Revit model of [64] megabytes. There is no Revit on this computer." | TA file bytes, `revit=` |
| 2 | TA: the licence box, "I affirm" | M: "One box first: you confirm you are a licensed Revit user." | `§RVT_AFFIRM state=affirmed shown=true` |
| 3 | TA: tab read (time-lapse, real seconds label) → model | F: "Under a hundred megabytes, the browser reads it itself. [n] seconds, and the model is a building database, S Q Lite." | `§RVT_OPEN_CONVERT via=tab`, pick→model s |
| 4 | TA: Find → rooms → one room's real outline | M: "Its rooms come with their real outlines: all [67], found by number or by name." | `§IMPORT_SPACES_DB outlines=`, `§ROOM_MARK shape=outline` |
| 5 | TA: Open again → back fast | F: "Open the same file again: it was converted once, so it is back in [n] seconds." | `§RVT_CACHE hit`, pick→model s |
| 6 | TB: Vault dialog | M: "A file over a gigabyte is too big for a tab alone. The page offers a small local instrument. Nothing is uploaded." | `§VAULT_PANEL shown … tier=above_browser_limit`, dialog text |
| 7 | TB split: `./rvt-vault` typed + run, page finds it | F: "Run it, and the page finds it by itself." | `§VAULT_LISTEN`, `helper_found` |
| 8 | TB: progress → model | M: "[n] seconds later, a [1.1] gigabyte file is a [n] megabyte database." | `§RVT_OPEN_CONVERT via=helper`, DB bytes |
| 9 | TB: Open again → back | F: "And the next time, [n] seconds." | `§RVT_CACHE hit by=instrument` |
| 10 | card: the extra data list (witnessed lines only, as the brief's second panel) | M: "And the data Revit users can now use, beyond the picture." | each line's witness (brief) |
| 11 | end card: Data First (the brief's draft text) | F: the card's first two lines | owner draft |
| 12 | credits + prior art | (no voice) | release NOTICE, THIRD_PARTY_NOTICES, kokoro, keys CC BY 3.0 |
**Film checks:** HOLDS, K2, DECODE, BLACK, SILENCE, FIT, ASR (a key phrase per voiced beat), PRIVACY (OCR every second against the deny-list +
every committed file), a contact sheet read once by the builder.

## BUILD RESULT v1 (2026-12-18 evening; scripts + counts-only logs `scripts/film_data_first/`, film NOT in git)
**Output:** `~/Videos/Data_First_BIM_Concept_EN_v1_2026-12-18.mp4` (2:09, 1920x1080) + `…_phone.mp4` (1280 px, 3.1 MB).
**Build:** `SMALL=<64 MB .rvt> BIG=<1.1 GB .rvt> bash run_takes.sh A B` (bim-ootb origin/main a9ea62b8c in `/tmp/wt-film-datafirst`, the instrument 0.4.0
rebuilt offline from that tree; headless GPU under Xvfb, browser lock, nvidia-smi 0.7 GB before each take), then `OO=<that worktree> bash build.sh v1` (CPU: facts →
prior_art → cues → Kokoro voices → per-turn ASR → cards → compose → film_checks → phone copy). Full take logs stay private (`~/.cache/film_data_first/logs_private`:
they carry the private files' hash prefixes and room areas); the committed `logs/take_*.excerpt.log` keep counts, timings and verdict lines only.
**Measured on the takes (every voiced number generated from these, 10 / 10 claim verdicts True, nothing cut):**
| beat | figure | source line |
|---|---|---|
| the file | 61 MB (the app's MB = 1,048,576 bytes, as its Vault dialog prints sizes; the brief's "64 MB" is the decimal size of the same 63,803,392 bytes), Revit 2025 | take A file bytes, `§RVT_OPEN_CONVERT revit=2025` |
| licence box | shown once, affirmed | `§RVT_AFFIRM state=affirmed shown=true` |
| tab read | 87.6 s from "I affirm" to the model (reader 55.8 s of it); 8,694 elements | `§TAKE_A_TIME first … machine_s=87.6` |
| rooms | 67 rooms, 67 outlines; the picked room (a generic office) drawn by its outline, outline/box area 0.76 | `§IMPORT_SPACES_DB spaces=67 outlines=67`, `§ROOM_MARK shape=outline` |
| reopen (tab) | 26.2 s, the reader not run | `§RVT_CACHE hit … by=tab`, `§TAKE_A_TIME again machine_s=26.2` |
| big file | 1099 MB → the Vault dialog with the over-limit line; `./rvt-vault` typed (11 keys + return), `§VAULT_LISTEN port=47800`, bound to 127.0.0.1 (tools/rvt-vault/src/main.rs `TcpListener::bind(("127.0.0.1", port))`) | take B dialog text, term record |
| instrument read | 140.8 s from the page finding the instrument to the model (instrument 131.0 s); 2,098 elements; the DB **99 MB** (`APP.db.export()`, 9 % of the file's bytes) | `§TAKE_B_TIME first machine_s=140.8`, `§TAKE_B_DB` |
| reopen (instrument) | 9.5 s (voiced "ten") | `§RVT_CACHE hit … by=instrument`, `§TAKE_B_TIME again machine_s=9.5` |
**Timing rule (found in the first cut, fixed before v1):** a voiced "N seconds" counts machine time only: from the user's LAST answer (the licence box / the page finding
the instrument / the pick) to the model, minus the time the Merge / New prompt waited for its click (`pauses`, logged per take). The first cut voiced 99 s and 167 s,
which included the film's own held boxes and the terminal step.
**Extra-data card (brief's second panel):** all 7 lines kept; rooms and convert-once are re-proved by these takes; the other 5 are the merged witnesses' recorded PASS
lines found in the bim-ootb docs at a9ea62b8c by `facts.py` (W-NWD-R1 judged=10 fail=0, W-NWD-SUPPLEMENT fail=0, W-RVT-TIMELINER judged=5 fail=0, Marks 6 / 6 read back after
Revit's re-save, control-table `two_reader_proven`) — **not re-run for this cut**. Not on the card (not witnessed): phases, family parameters, design options, worksets, views / sheets.
**Film checks (logs/film_checks.log):** HOLDS PASS 15 · K2 PASS (1 typed run, keys −12.9 dBFS, no voice over the typing) · DECODE 0 · BLACK none · SILENCE PASS (one run > 2 s:
the credits) · FIT PASS 8 · ASR PASS 12 / 12 · NO-MONEY PASS · **PRIVACY PASS** (W-FILM-DATAFIRST-PRIVACY: OCR of all 128 one-second frames against the private deny-list of 30 words
(`deny.py`: the agency's initials, both private stems + their tokens, both files' rvt-info project fields, the DBs' project names) + a file-hash pattern + every committed
file: 0 hits) · cards: no overflow / overlap · contact sheet read by the builder.
**Found and fixed during the build (each logged):** (1) take B froze its picture right after "Install local instrument": the page opens the releases page in a new tab, which
came to the front in the headless take; the take now stubs `window.open` and logs the URL (`§TAKE_POPUP`), as Part VIII did; (2) the terminal printed the private file's
SHA-256 prefix (`§VAULT_IDENTITY … sha256=`): masked on screen, `§MASK beat=7 … 1 of 10`, and the privacy check now also looks for a hash; (3) the big model's default view
and its group frame are dominated by far-off elements: the two holds are shown zoomed and labelled "zoomed in: the building, framed by the Viewer" (crop logged in §CLIP).
**Open, owner's call:** the end-card wording (the brief's draft: US law, §1201(f), §107, §117) and its voiced line; 61 MB on screen vs "64 MB" in the brief (the app's unit was used
throughout); the 64 MB model's DB is 285 MB (larger than the file: it carries meshes) — not voiced; only the big file's DB is called lighter.
