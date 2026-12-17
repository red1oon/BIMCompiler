# VISIT 3 (R4 + version-copy hunt) — written 2026-12-17 on Linux for the Windows Claude. PRIVATE. No git push, no clone, no upload. Copy results to THIS stick only.
Say to Windows Claude: `read E:\FINAL_REVIT_VISIT\R4_AND_VERSION_HUNT.md and do it` (use the stick's real drive letter).
Before Revit: clock sync first (see the end of README.md: elevated `w32tm /resync`, Singapore zone), then launch. Revit 2026.1 as before.

## WHY
Revit ignored the columns we moved by editing bytes: it rebuilt their bounding box at the OLD place. We need ONE move made by Revit itself, saved, so we can diff it against `results\original_resaved.rvt` and see which bytes hold position. Plus: any older/newer copies of the same Revit file that a person already edited in Revit give the same answer for free.

## PART 1 — R4: move something in Revit, Save As (owner does the clicks, about 10)
Always start from `files\00_original_untouched.rvt` (copy to `C:\RvtTest\final\`, open from there; accept the upgrade prompt). Do each run from a FRESH open of that file. After each Save As close Revit, answer No to any save prompt.
| run | do in Revit | Save As (into `C:\RvtTest\final\out\`) |
|---|---|---|
| **R4a** | Manage tab > Inquire > **Select by ID**, type `20381`, Show (a column). Modify > **Move**; click any point, move the cursor to the RIGHT (+X, along the screen's horizontal), TYPE `2000` and Enter. Nothing else. | `moved_rvt_X2000.rvt` |
| **R4b** | Select by ID `20381` again, but this time move it UP the screen (+Y): Move, click a point, cursor straight UP, type `1500`, Enter. | `moved_rvt_Y1500.rvt` |
| **R4c** | Select by ID `20395` (a column), Properties palette > **Base Offset** (Constraints): type `1000` (mm), Enter. If there is no Base Offset, say so and skip. | `moved_rvt_Z1000.rvt` |
| **R4d** | NO edit: just Save As. (Control: Revit's own re-save of a fresh open.) | `control_noedit.rvt` |
Write down for EACH run, exactly: the id, the values you typed, what Revit showed afterwards (e.g. the Properties of the column: its Location / Base Level / Offset), any message. If Move shows a warning, copy its text and carry on. R4a + R4d are the minimum; R4b/R4c only if the owner has time.
Copy each journal created since the start of the visit to `results3\journals\<run>_journal.NNNN.txt`; copy the Save As files to `results3\`.

## PART 2 — version-copy hunt (read-only first; ONLY a list, then the owner decides)
Goal: find copies of the SAME Revit model in different states (older / newer versions saved by Revit, backups, per-release copies), because a pair of the same model before/after a human edit in Revit shows what Revit writes.
1. **Public sample first.** Search the whole PC for any file whose name contains `Core_Interior` or `Core Interior` (any extension .rvt/.rfa/.rte), and for the same sample saved by other Revit years (`2024_`, `2025_`, `2026_` prefixes), plus Autodesk's `Samples` folders of every installed Revit release. List: path, size, last-write time, Revit release (the first 8 MB hash is not enough; read the file's "Revit Build" text with `findstr /m /c:"Format: 20"` or just report the folder's release). Copy ALL of these (they are public) to `results3\public_versions\` with the folder structure flattened by `__`.
2. **Revit's own versions of a file.** For every .rvt that is NOT an Autodesk sample, find siblings: `<name>.0001.rvt`, `<name>.0002.rvt` (Revit incremental backups), `<name>_backup\` folders (they hold `Backup` copies), and files with the same name stem differing only by a date / v1 / v2 / _copy / (1). Group them. Output a table `results3\version_groups.tsv`: group stem, each file's path, size, date, and whether it sits under OneDrive / a client folder. **Do NOT copy any of the non-public ones.** Show the owner the group list (names + sizes + dates) and ask once: "copy which groups to the stick?" The owner answers per group. Copy only those, to `results3\private_versions\<group>\`. They stay on the stick and this PC only.
3. Also list (names only) Revit **journal** folders and the **collaboration cache** (`%LOCALAPPDATA%\Autodesk\Revit\Autodesk Revit 2026\CollaborationCache`) — do not copy.
4. Count only in the note: how many groups, how many files per group.

## FINISH
Write `results3\WINDOWS_NOTE3.txt` (clock check, build, every dialog text, per-run what was typed and what Revit displayed, hashes of every file copied). `Get-FileHash -Algorithm SHA256` every copied file into `results3\SHA256SUMS3.txt`. Then tell the owner: "done; on Linux say: **resume rvt, visit 3 results are on the USB**". No push, no upload.
