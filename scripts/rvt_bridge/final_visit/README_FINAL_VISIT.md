# FINAL REVIT VISIT — read this whole file first (written 2026-12-17 on Linux)

**This is the ONE and final Revit visit. PRIVATE. Do NOT `git push`, do NOT `git clone`, do NOT upload anything anywhere. The Windows side only: copy files, run Revit, copy results back to THIS stick.**
Everything is on this stick; nothing needs the internet except Revit's own sign-in. The files are the public MIT sample (`2024_Core_Interior`) plus edits we wrote WITHOUT Revit; nothing private is in them.

## Who does what (owner = minimal)
* **Windows Claude (open Claude Code in any folder, say: `read E:\FINAL_REVIT_VISIT\README.md and do it`):** does ALL commands: hashes, copying, finding Revit, launching it, collecting journals, searching for other Revit files, writing the result note. The drive letter may differ: use the stick's real letter.
* **Owner:** only the clicks Revit itself demands (sign-in / "Skip", the Save As box if the automatic way fails), and one OK to the artifact-copy list in Step 6. Nothing else.

## What is on the stick
| file in `files\` | what it is | expect |
|---|---|---|
| `00_original_untouched.rvt` | the untouched public sample (Revit 2024) | baseline: Revit's own re-save of it shows what Revit changes by itself |
| `01_MAIN_final_edited.rvt` | **THE TEST**: 6 window Marks + 3 columns moved (body AND header) + 1 control moved in the body only + 1 control moved in the header only | opens; re-save tells us which half of a position Revit trusts |
| `02_moves_A_B_C_only.rvt`, `03_controls_D_E_only.rvt`, `04_window_marks_only.rvt`, `05_column_marks_only.rvt`, `06_wall_move_xy.rvt` | the same edit families, one per file | **only needed to find WHICH edit Revit refused if the MAIN file is refused**; open-only, no Save As |
| `08_roundtrip_noedit_RvtIO_only.rvt`, `09_wall_move_xyz.rvt` | 08 = the untouched sample rewritten by RvtIO with NO edit (isolates our container writer); 09 = one wall moved in x, y AND z | open-only, same rule as 02–06 |
| `10_retype_door_EXPERIMENTAL.rvt`, `11_flip180_column_EXPERIMENTAL.rvt` | 10 = one door given another door type (the type is read from the body by two readers, so this one was read back here); 11 = one square column turned 180° (three sign bits) | open-only; may be refused (valid answer) |
| `07_delete_probe_EXPERIMENTAL.rvt` | one column's row removed from the element table (our guess of "delete") | experimental: Revit may refuse it; that is a valid answer |
| `tools\find_rvt_artifacts.ps1` | read-only census of Revit files on this PC | Step 6 |
| `tools\open_save_quit.template.txt` | Revit journal template (open, Save As, quit) built from Revit 2026.1's own journal of the earlier visit | Step 3A (try first) |
| `tools\expected_main.json` | what the MAIN file contains (for the Linux session) | leave it |

## Step 0 — preflight (Windows Claude, no owner)
1. Time: last visit the PC clock was 8 h off and Revit asked to set it. Run `w32tm /resync` and check `Get-Date` against the owner's phone; if wrong, tell the owner BEFORE launching Revit.
2. `Get-FileHash -Algorithm SHA256` every file in `files\` and compare with `SHA256SUMS.txt` (same folder level as this README). Stop and report if any differ.
3. Create `C:\RvtTest\final\` and COPY `files\*` there (open from there, never from the stick: FAT is slow and Revit writes beside what it opens). Create `C:\RvtTest\final\out\` for re-saves.
4. Find Revit: `Get-ChildItem "C:\Program Files\Autodesk" -Recurse -Filter Revit.exe -ErrorAction SilentlyContinue`. Note the year / build (last time: Revit 2026.1, build 20250519_1515, unregistered trial). If the trial has expired or Revit will not start, STOP and tell the owner; do the artifact census (Step 6) anyway.
5. Note the journals folder: `%LOCALAPPDATA%\Autodesk\Revit\Autodesk Revit <year>\Journals\` and the newest `journal.NNNN.txt` number BEFORE you start (so you can tell which are new).

## Step 1 — what is MANDATORY and what is only if needed (do not change the order)
**Why a clean opening log is not enough:** "opens, no error" only says Revit accepted the file. Revit can silently repair, regenerate or ignore an edit with no warning. The proof that Revit KEPT our edits is its own re-save read back on Linux. So the mandatory part is just two files, each opened once and Saved As once, plus the Audit pass on the same two:
| run | file | action | keep |
|---|---|---|---|
| **R1 (MANDATORY)** | `01_MAIN_final_edited.rvt` | open → **Save As** `out\main_resaved.rvt` | re-save + journal |
| **R2 (MANDATORY)** | `00_original_untouched.rvt` | open → **Save As** `out\original_resaved.rvt` | re-save + journal (baseline of what Revit changes by itself) |
| **R1a / R2a (MANDATORY)** | the same two files | open with **Audit** ticked (Step 3C), quit without saving | every Audit message, word for word |
| R3 (ONLY IF R1 is refused, or if the automatic replay in 3A works so it costs no clicks) | `02` … `11` | open only, quit WITHOUT saving | the journal of each: names the edit family Revit objects to |
| R4 (OPTIONAL bonus, owner decides at the machine) | a copy of `00_original_untouched.rvt` | Revit-native edit as ground truth, Step 3D | the re-save + journal |
`07` may fail: that is a valid answer. Do not retry a refused file more than once.

## Step 2 — what to write down for EVERY run (Windows Claude)
Start time, the exact text of EVERY dialog or message Revit shows (copy it word for word; "Your model is being upgraded" is the normal 2024→2026 prompt), whether the model reached the screen, whether Save As worked, the journal file name. After each run: copy the journal(s) created since you started into `results\journals\<run>_journal.NNNN.txt`, search them for `Warning`, `Error`, `Audit`, `repair`, `corrupt`, `Upgrade`, `unable`, `cannot`, and put the matching lines in `results\WINDOWS_NOTE.txt`.

## Step 3 — running Revit
### 3A. Automatic (try first, no clicks)
Make one journal per run from `tools\open_save_quit.template.txt`: replace `{OPEN}` with the full path of the file in `C:\RvtTest\final\`, `{SAVEAS}` with the `out\` path (for R3 delete the two `Save the active project…` lines, i.e. the `Jrn.Command "Ribbon" …SAVE_AS` line and the `Jrn.Data` line under it). Save it as `C:\RvtTest\final\replay_<run>.txt`, then run `"<Revit.exe>" "C:\RvtTest\final\replay_<run>.txt"`. **This replay is untested.** If Revit shows a dialog the replay cannot answer (sign-in, the Autodesk profile page with a **Skip** button, a warning) and nothing moves for 3 minutes, tell the owner which dialog it is, let them click it, and keep going; if the replay is simply not understood, close ONLY the Revit process you started and use 3B.
### 3B. Manual (the owner's clicks, about five per file)
Launch Revit on the file: `Start-Process "<Revit.exe>" -ArgumentList '"C:\RvtTest\final\<file>"'` (this worked last visit). Owner: (a) sign in or click **Skip** if asked; (b) accept the upgrade prompt with its default button; (c) wait until a plan or 3D view is on screen; (d) for R1 and R2 only: **File > Save As > Project**, name exactly `main_resaved.rvt` (R1) or `original_resaved.rvt` (R2) in `C:\RvtTest\final\out\`, Save; (e) close Revit; if it asks to save changes, answer **No**. Then say "done".
### 3C. Audit (MANDATORY for R1 and R2; do these two after both Save As runs)
File > Open > Project, pick `01_MAIN_final_edited.rvt` (then again for `00_original_untouched.rvt`), click the small arrow beside **Open** (or the **Audit** tick box beside it, depending on the version), tick **Audit**, Open. Write down every message word for word; close WITHOUT saving. If the owner cannot find the box within 2 minutes, skip it and say so in the note.

### 3D. OPTIONAL bonus R4 — a Revit-native edit, the best data for tuning offsets (only if the owner agrees; about 6 clicks)
Copy `00_original_untouched.rvt` to `C:\RvtTest\final\r4_native.rvt` and open it (Step 3B a–c). **Manage tab > Inquire panel > Select by ID**, type `20395`, Show (this selects one column). In the **Properties** palette find **Base Offset** (under Constraints), type `1000 mm`, press Enter. If there is no Base Offset, STOP R4 (nothing else to try). Then **File > Save As > Project** `out\r4_native_resaved.rvt`, close Revit, answer **No** to any save prompt. Write down the exact Base Offset value shown before and after.

## Step 4 — if something goes wrong (decide, do not ask)
* Revit refuses R1 (error / corrupt / cannot open): copy the text and the journal, then run R3 for all variants and record which are refused. Do not re-run R1.
* Revit crashes: note the time, copy the journal, continue with the next run.
* A dialog you do not recognise: copy its text exactly, click the DEFAULT / Close button, continue. Never click "Repair" or "Delete" options without writing them down first.
* The PC clock is wrong or the trial is expired: stop Revit work, do Step 6, report.

## Step 5 — the evidence that matters, in order of value
1. `main_resaved.rvt` and `original_resaved.rvt` (Revit's own rewrite of our file and of the untouched file).
2. The journals of R1 and R2.
3. The journals of R3 (accept / refuse per edit family).
4. The Audit messages (Step 3C), if done.

## Step 6 — look for other Revit files on this PC (the owner asked for this) — READ-ONLY first
1. Run `powershell -ExecutionPolicy Bypass -File <stick>\FINAL_REVIT_VISIT\tools\find_rvt_artifacts.ps1 -Out <stick>\FINAL_REVIT_VISIT\results\artifacts_list.tsv`. It lists every .rvt / .rfa / .rte / .rft, Revit backups (`name.0001.rvt`), Revit journals and the collaboration cache: path, size, date, a hash of the first 8 MB, and a kind (`autodesk_sample`, `autodesk_library`, `revit_backup`, `other`). It copies nothing.
2. **COPY to `results\artifacts\` ONLY**: files whose kind is `autodesk_sample` or `autodesk_library` (Autodesk's own files, saved natively by Revit 2026: very valuable), and any Revit file the owner says is public. Keep the folder structure in the file names. Total at most about 3 GB.
3. **Do NOT copy any other Revit file** (client or work projects). Show the owner a short list (name, size, date) of the `other` ones and ask only: "copy any of these?". They stay on the PC unless the owner says yes.
4. Also copy the Revit family library folder NAMES only (a directory listing), not the files.

## Step 7 — put the results on the stick and finish
Layout (all inside `FINAL_REVIT_VISIT\results\`): `main_resaved.rvt`, `original_resaved.rvt`, `journals\`, `artifacts_list.tsv`, `artifacts\` (if any), `WINDOWS_NOTE.txt` (Revit year/build, the clock check, per-run times, every dialog text, which runs worked, the Audit text, anything odd). Check the copies with `Get-FileHash`. Then tell the owner: "done; on Linux say: **resume rvt, the final Revit visit results are on the USB**". **No push, no upload.**

## Which of the Modeller's 42 edit kinds this visit can vouch for (the rest are refused, with the reason)
| kind | in this visit | note |
|---|---|---|
| `GEOM_PARAM` (set a parameter) | window Marks (01, 04), column Marks (05) | RvtIO writes only a short list of classes; walls / doors / rooms are refused by RvtIO itself ("more than one project record") |
| `GEOM_MOVE` plan and z | columns (01, 02, 03), wall x,y (06), wall x,y,z (09) | the written position is in the record body; controls D and E in 01 / 03 tell which half Revit trusts |
| `GEOM_RETYPE` / `GEOM_TYPE` | `10` (experimental) | door type 17333 → 17331 written in both partition copies; rvt-rs and RvtIO both read the new type; geometry is NOT regenerated by us |
| `GEOM_ROTATE` (180° only) | `11` (experimental) | the only bytes separating the two orientations in the file are three sign bits; a 90° turn is not inferable from this file |
| `GEOM_DELETE` | `07` (experimental) | row removed from the element table; other records left in place |
| container integrity | `08` (RvtIO rewrite, no edit) | isolates the writer from the edits |
| `GEOM_INSERT` and the shape-creating kinds (`EXTRUDE`, `LOFT`, `SWEEP`, `REVOLVE`, `WALL`, `SLAB`, `ROOF`, `SHELL`, `OPENING`, …) | NONE | RvtIO's public writer can only replace existing records, not add one |
| `GEOM_LEVEL_SET` | NONE | RvtIO refuses ("duplicate headers": the level has several copies in the history) |
| `GEOM_MIRROR`, 90° rotation, `GEOM_SCALE`, `GEOM_ARRAY`, fillet / chamfer / cut / join, MEP / STR kinds | NONE | the transform / profile fields are not located yet; each stays `untested` in the control table |

## What is deliberately NOT here
* **Insert** (adding a new element): RvtIO's public writer can only replace existing records; nothing on this stick tries it.
* Revit-made moves (a person moving something in Revit as ground truth): the owner decided to exhaust inference first; the re-save of R1/R2 is the tuning data.
* Opening the experimental delete file `07` is allowed to fail.

---
# FOR THE LINUX SESSION (do not act on this on Windows)
1. `sha256sum` the results; run `scripts/rvt_bridge/w_rvt_format_gate.py` on both re-saves (expect PASS; the re-save is Revit 2026 format).
2. `python3 scripts/rvt_bridge/rvt_final_read.py results/main_resaved.rvt files/00_original_untouched.rvt tools/expected_main.json <outdir>`: per column **ACCEPTED** (cache and body both = our new position), **REBUILT_CACHE** / **KEPT_CACHE** for the two controls, window Marks kept n/6. Decision table: A–C ACCEPTED + D cache NEW + E cache OLD ⇒ Revit loads the BODY position and rebuilds the cache from it (best case: body is the truth); A–C ACCEPTED + D cache OLD + E cache NEW ⇒ Revit keeps the body we wrote and never touches the cache (move is valid, cache independent); A–C REVERTED ⇒ Revit ignores the body position: diff `main_resaved` vs `original_resaved` to see what it regenerates and tune the learned offsets.
3. Variants: refused file ⇒ that edit family; the delete probe tells whether removing the ElemTable row is enough (look for the element id in `original_resaved` vs the re-save of `07` if it was saved; else the journal text).
4. Write feedback records (data, `modeller/rvt_feedback/…json`; one per verdict), update `modeller/rvt_write_capability.json` rows (`GEOM_MOVE` for the proven classes), record the artifacts census in `prompts/RVT_LANE.md`.
