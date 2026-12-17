# VISIT 3 — THE ONE COMPLETE VISIT (written 2026-12-17 on Linux for the Windows Claude). PRIVATE. No git push, no clone, no upload. Everything goes back on THIS stick.
Say to Windows Claude: `read E:\FINAL_REVIT_VISIT\R4_AND_VERSION_HUNT.md and do ALL of it, decide by the rules in it, ask the owner only for the clicks listed` (use the stick's real drive letter).
**Owner rule: no second trip. This file is written so nothing needs a follow-up. If something is not covered, take the SAFE choice written in the "Rules" block and record it; do not stop.**

## Rules (so nobody has to ask)
1. Clock first: elevated `w32tm /resync` (owner clicks UAC Yes), Singapore zone; check `Leap Indicator: 0`. Then Revit. Revit 2026.1 as before.
2. Always work from COPIES in `C:\RvtTest\final\` (copy `files\*` there; verify SHA256SUMS.txt first). Never open from the stick.
3. Record for every run: start time, every dialog text word for word, the journal file name. Copy every new journal to `results3\journals\`.
4. A refused / crashed file is a valid answer: note it, move on, never retry more than once.
5. Do not copy private files without the owner's per-group "yes" (Part E). Do not push, do not upload.
6. A compile error in the adapter: fix it in the Windows copy of the source, keep going, and copy the FIXED source back to `results3\adapter_src_fixed\` with a one-line note per fix. Give the build 30 minutes of fixing; if it will not compile, do Part C-manual and skip A/B/D, and say why.

## PART A — build the Revit adapter (Windows Claude, no owner clicks)
Source is in `adapter_src\` (RvtDelta.Core = decisions, RvtDelta.Revit = Revit calls). Needs the .NET 8 SDK (`dotnet --list-sdks`; if absent, `winget install Microsoft.DotNet.SDK.8` and tell the owner). Build: `dotnet build adapter_src\RvtDelta.Revit -c Release -p:RevitDir="C:\Program Files\Autodesk\Revit 2026"`.
Install: copy `RvtDelta.Revit.dll`, `RvtDelta.Core.dll` and `RvtDelta.addin` into `%APPDATA%\Autodesk\Revit\Addins\2026\` (edit the `<Assembly>` lines in the .addin to the full path of the dll if Revit does not find it). The first Revit start shows "unsigned add-in": the owner clicks **Always Load**.
What it does: (1) **Probe** runs by itself every time any file opens and writes `C:\RvtTest\final\probe\<file>.opened.probe.json` = what Revit itself holds for every column, wall, door, window (location, bounding box, level, offsets, mark). No clicks. (2) Add-Ins > External Tools has **Self-test** (builds a change file from the open model and applies it: moves column 20381 by +2 ft in X and deletes column 20394, all through Revit's own API) and **Dump Now**.
Check after the first open: the probe json exists and `count` > 0; if not, read `%TEMP%\rvtdelta_probe_error.txt` and fix.

## PART B — what Revit holds for EVERY file we wrote (the decisive reading; owner: only the upgrade prompt per file)
Open each file in `C:\RvtTest\final\` ONE AT A TIME with `Start-Process Revit.exe -ArgumentList '"<file>"'`, owner accepts the upgrade prompt, wait for the 3D/plan view, confirm the probe json appeared, close Revit WITHOUT saving (answer No). Order: `00_original_untouched`, `01_MAIN_final_edited`, `02`, `03`, `04`, `05`, `06`, `07_delete_probe_EXPERIMENTAL` (may be refused: that is an answer), `08`, `09`, `10`, `11`. Also open `results\main_resaved.rvt` and `results\original_resaved.rvt` (Revit's own re-saves) the same way. Copy all probe json files to `results3\probe\`.
This answers, with no guessing: for 01/02/03/06/09 does Revit's own model hold the NEW position or the OLD one; whether 10 (retype) and 11 (180° flip) took effect; whether 07 (delete) removed the column.

## PART C — Revit-made edits as ground truth (owner clicks listed per run)
Each run starts from a fresh copy of `00_original_untouched.rvt`; after Save As close Revit, answer No to any save prompt. Save into `C:\RvtTest\final\out\`.
| run | how | Save As |
|---|---|---|
| **C1 (adapter move + delete)** | open the file; Add-Ins > External Tools > **BIM OOTB Self-test**; write the dialog text; then File > Save As | `selftest_moved.rvt` |
| **C2 (continue-work proof on OUR edited file)** | open `01_MAIN_final_edited.rvt` (our edits); Self-test would find column 20381 already moved, so instead do ONE manual edit: Manage > Inquire > **Select by ID** `20386` > Modify > **Move**, click a point, cursor right, type `1000`, Enter; File > Save As | `continue_edit_main.rvt` |
| **C3 (manual move, the baseline)** | open fresh; Select by ID `20381`, Move, cursor RIGHT, type `2000`, Enter; Save As | `moved_rvt_X2000.rvt` |
| **C4 (manual vertical move)** | fresh; Select by ID `20381`, Move, cursor UP the screen, type `1500`, Enter; Save As | `moved_rvt_Y1500.rvt` |
| **C5 (base offset)** | fresh; Select by ID `20395`; Properties > Base Offset (Constraints) = `1000` mm; Save As (skip with a note if no Base Offset field) | `moved_rvt_Z1000.rvt` |
| **C6 (rotate)** | fresh; Select by ID `20392`; Modify > **Rotate**, type `90` Enter; Save As | `rotated_90.rvt` |
| **C7 (delete)** | fresh; Select by ID `20393`; Delete key; Save As | `deleted_one.rvt` |
| **C8 (control)** | fresh; NO edit; Save As | `control_noedit.rvt` |
| **C9 (parameter, native)** | fresh; Select by ID `20898` (a window); Properties > Mark = `NAT-1`; Save As | `mark_native.rvt` |
The probe runs on every open; after each run also click **Dump Now** BEFORE Save As (it writes the after-edit state). Minimum if the owner is short on time: C1, C3, C8 (C2 next). Copy the Save As files and the probe json to `results3\`.

## PART D — Audit (owner ticks a box, 2 minutes, optional but cheap now)
Open `01_MAIN_final_edited.rvt` with **Audit** ticked (File > Open > Project, the small arrow beside Open or the Audit box), write every message word for word, close without saving. Same for `00_original_untouched.rvt`. If the box cannot be found in 2 minutes, skip and say so.

## PART E — version copies hunt (read-only list FIRST, then ONE question to the owner)
Goal: pairs of the same Revit model in different states (older/newer saves, backups) show what Revit writes after human edits.
1. Public: every file whose name contains `Core_Interior` or `Core Interior` (any year prefix 2024_/2025_/2026_), and the Autodesk `Samples` folder of EVERY installed Revit release. Copy ALL of these (public) to `results3\public_versions\` (flatten folders with `__`). Report Revit release per file.
2. Non-public groups: for every .rvt that is not an Autodesk sample find siblings: `<name>.0001.rvt` (Revit backups), `<name>_backup\`, same name stem differing only by date / v1 / v2 / _copy / (1). Write `results3\version_groups.tsv` (group stem, each file's path, size, date, OneDrive/client-folder flag). Copy NOTHING from it.
3. THE ONE QUESTION to the owner, once, showing the group list (names, sizes, dates): "copy which groups?" Copy only those, to `results3\private_versions\<group>\`; they stay on the stick and this PC only.
4. List (names only, no copying) the Revit journal folders and `%LOCALAPPDATA%\Autodesk\Revit\Autodesk Revit 2026\CollaborationCache`.

## PART F — headless attempt (Windows Claude, LAST step; the owner only presses go)
Goal: no clicks at all. 1) Take the journal of run C1 (it contains the line that ran **BIM OOTB Self-test**: look for `Jrn.RibbonEvent` / `Execute external command` / the add-in's FullClassName). 2) Build `C:\RvtTest\final\headless\run_headless.ps1` that writes a NEW journal from Revit's OWN journal lines: open `{file}` (Jrn.Command "Ribbon" / the same File-Open lines as the C1 journal), run the Self-test command line, run Save As `{out}`, then Exit; launch `Revit.exe <journal>`. Replace ONLY the file paths in the lines Revit wrote; do not invent lines. 3) Try it once on a fresh copy of `00_original_untouched.rvt`; success = a new `headless_selftest.rvt` appears and its probe json shows column 20381 moved +2 ft and 20394 gone, with nobody clicking. If a dialog blocks it (upgrade prompt, add-in trust), write which one: a Revit-2026-native file avoids the upgrade prompt, so also try it on `results\original_resaved.rvt`. 4) Copy script + new journal + result to `results3\headless\`. If it fails, note the exact point it stopped; do not retry more than once.

## FINISH
`results3\WINDOWS_NOTE3.txt`: clock check, build outcome (+ fixes), every dialog text, per-run what was done and what Revit displayed, which runs were skipped and why. `Get-FileHash -Algorithm SHA256` of every copied file into `results3\SHA256SUMS3.txt`. Tell the owner: "done; on Linux say: **resume rvt, visit 3 results are on the USB**". No push, no upload.

# FOR THE LINUX SESSION (not for Windows)
1. Compare probe json: for each variant, Revit's own location vs the written one (feet): ACCEPTED / REVERTED / MOVED_ELSEWHERE. 2. Diff `selftest_moved` / `moved_rvt_X2000` against `control_noedit` (Revit re-save of a fresh open) to find the record Revit writes position into; patch the move writer to write there; re-test the writer against `moved_rvt_X2000` bytes. 3. `continue_edit_main` + `rvt_final_read` = our edits survive further Revit work. 4. The adapter: if C1 applied move+delete and the probe agrees, the Revit add-in route is proven. 5. Version groups: diff pairs the same way.
