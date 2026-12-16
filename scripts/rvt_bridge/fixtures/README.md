# The public .rvt fixture of the REDEMPTION round trip

Spec: `prompts/MODELLER_MASTER.md` §RVT-ROUNDTRIP-TOUR, row T-G9 (RVT_LANE ▶ REDEMPTION GATE G9).
The file itself is NEVER committed (no .rvt in git); it lives at `~/.cache/rvt_bridge/public/magnetar/` and this README is copied beside it.
Check it with `scripts/rvt_bridge/fixture_check.sh` (prints `§RVT_FIXTURE … verdict=MATCH|MISMATCH|MISSING`).

| field | value |
|---|---|
| file | `2024_Core_Interior.rvt` |
| source | https://github.com/magnetar-io/revit-test-datasets/blob/main/Revit/2024_Core_Interior.rvt |
| download | https://media.githubusercontent.com/media/magnetar-io/revit-test-datasets/main/Revit/2024_Core_Interior.rvt |
| licence | MIT (magnetar-io/revit-test-datasets) |
| authored by | Autodesk Revit 2024 |
| SHA-256 | `c805df445d613b408e37337765572021265e3f5dfdc7d1fa53b22ba1600b8014` |
| bytes | 33,718,272 |
| cross-check | the same SHA-256 is pinned by rvt-rs for this file in its own witness corpus (`research/witness`, "redistributable": true) |

## What RvtIO writes in it (measured 2026-12-16, sweep `~/.cache/rvt_bridge/runs/wbpub/fair/sweep.log`, 30 tries; RvtIO @14db78c through `rvtio_nonet.sh`, output in the SAME folder as the source)
| class (Revit category) | Mark (-1001203) | Comments (-1010106) | RvtIO's refusal, when refused |
|---|---|---|---|
| windows (-2000014): instances 20898, 59416, 60297 | 3 / 3 | 3 / 3 | — |
| windows (-2000014): element 16870; type / symbol records 17335, 19275 | 0 | 0 | group membership not verified; "cannot be written on this element class" |
| doors (-2000023) | 0 | 0 | group membership not verified / more than one project record |
| walls (-2000011) | 0 | 0 | more than one project record / group membership not verified |
| furniture (-2000080), generic models (-2000151) | 0 | 0 | group membership not verified / "cannot be written on this element class" |

- **Same-folder rule:** with the output in ANOTHER folder RvtIO refuses (it must then verify every external reference across folders,
  `RvtWriter.cs:848`); with the output beside the source those checks do not fire.
- **The film's edit:** window 20898's Mark, `"93"` → `"W-01"` (read back by RvtIO and by rvt-rs `rvt-elements` / `savedParameters`).
- rvt-rs's IFC (`rvt-ifc`) does NOT carry Mark or Comments; its element read does (§RVT-ROUNDTRIP-TOUR M2).
