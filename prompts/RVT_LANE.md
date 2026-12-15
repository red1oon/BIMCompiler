<!-- Copyright (c) 2025-2026 Redhuan D. Oon <red1org@gmail.com> · SPDX-License-Identifier: MIT -->
# ⚠ DO NOT REMOVE — RVT LANE: the entry point for "resume rvt"

```
SCOPE: everything about Revit .rvt files — reading them (Viewer trial, local instrument), the data they carry (family parameters,
4D/5D census), writing back into them (page seals, record checksums, the one-value proof), the change file for a Revit add-in, and the
films and guides that show it. This file is an INDEX + the ordered next work: the measured detail stays in the sections it links to,
never copied here. Read the log after every run (Log Mandate). Spec before code. Counts only in this repo: the team's .rvt sets, their
names, paths and outputs stay on this machine (~/.cache/rvt_bridge/), never in a diff, PR, film or guide.
Created 2026-12-16 (owner: "Can we lump these into a RVT lane and new session just 'resume rvt'?").
```

## ▶ RESUME HERE (state 2026-12-16)

**Done and witnessed:**
- **Read:** the Viewer opens a .rvt behind `?rvt=1` (bim-ootb #4049): ≤ 160 MB in the tab, EQUAL to the native reader on 8 / 8; larger files
  through the local instrument `tools/rvt-vault` (#4050: 1.1 GB in 108 s, tab 1.4 GB). Fidelity per class: MODELLER_MASTER §RVT-BRIDGE RESULT.
- **Family parameters the IFC export drops** (frame / rail / panel widths, switches): read on 65 / 65 doors, 83 / 83 windows (§RVT-PARAM-CENSUS).
- **Write back with no Revit:** one same-length text value written into a copy; our checking re-open 5 / 5, the stale-seal RED caught, and
  RvtIO's independent `save-as --check` accepts all three layers (§RVT-PAGE-HANDLER RESULT). Page code: 9,662 / 9,662 non-last pages,
  423 / 423 streams. Developer page: `docs/RvtWriteBack.md` (live).
- **Change file for a Revit add-in** (Route B): writer `modeller/rvt_delta.js` (bim-ootb #4051 #4052, W-RVTDELTA-MAKE 14 / 14). The add-in
  core `RvtDelta.Core` compiles (bim-ootb branch `feat/rvtdelta-addin-core`, no PR). **The add-in is PARKED** (owner: no Windows Revit hassle).
- **4D / 5D:** 16 files, no construction schedule in any (one phase each, cost all zero), keynotes the one 5D key (§RVT-4D5D-CENSUS). The
  referee on one model: the .rvt neither fixes nor confirms the pipeline's 6 hanging items → **no ".rvt" rung in the 4D ladder**
  (4D_MODEL_INTEGRITY §Q.69).
- **Film:** Part VII "Inside Man" v1 BUILT (`~/Videos/Revit_The_Long_March_Part_VII_EN_v1_2026-12-15.mp4` + `_phone`, 2:16; record
  FILM_REVIT_LONG_MARCH §PART VII BUILD RESULT v1), awaiting the owner's viewing. Guide: BIMUserGuide "Open a Revit .rvt file (trial)" (live).

**Next, in order (each: spec → RED → build → witness → PR):**
1. **Part VIII gate, "A Bridge Too Far"** (FILM_REVIT_LONG_MARCH SERIES ROADMAP):
   a. the family-parameter rung in `modeller/family_flex.js`: a .rvt-opened door resizes from its REAL frame / rail widths (top of the
      ladder: author's parameters → sibling sizes → shape bands → convention → YELLOW); witness against the sibling type's own mesh;
   b. **numeric parameter write-back** into a copy, proven like A0 (our re-open + RvtIO `--check`); ⛔ OWNER DECISION first: our own writer
      (page layer `scripts/rvt_bridge/rvt_pages.py` + record layer) or RvtIO's `set-parameter` (MIT, .NET, already guarded) as the engine;
   c. the Modeller menu "Hand back to Revit" once (b) is green.
2. **Release the local instrument** (Windows / macOS / Linux binaries from a tag, SHA-256, README + the Vault dialog link the release); measure
   what each browser shows when the live https page calls 127.0.0.1:47800; then flip `?rvt=1` on by default (owner said "Proceed").
3. **Upstream report to rvt-rs** (Discussion #982 asks for diagnostics; counts only, never a building or a value): GlobalId off on 91 MEP
   segments (§RVT-ROUNDTRIP-B B3(b)); built-in Width / Height type parameters not exported; formulas not read; `rvt-elements` prints
   `m_constraintLevelIds` as its length only.
4. **4D lane candidate (not this lane's build):** a building-DB frame / scale gate. The referee found the pipeline accepts a DB whose placements
   disagree with its own .rvt without complaint (§Q.69). Hand to "resume 4D" as a named item.
5. **A public film fixture** with a stated licence (the two MIT magnetar-io files are single-phase and nearly empty of 5D; Autodesk's samples
   have unclear terms: not for a film until the download page's own terms are read).

**Open owner decisions:** the write engine (1b); Part VII v1 notes after viewing.

## Where the detail lives (read these, do not copy them here)

| topic | section |
|---|---|
| what the reader gets right / wrong, per class | MODELLER_MASTER §RVT-BRIDGE + RESULT |
| in-tab memory, the Viewer trial | §RVT-WASM-MEM + §RVT-OPEN-VIEWER |
| the local instrument, size tiers, the Vault dialog | §RVT-VAULT-HELPER |
| family parameters in the .rvt | §RVT-PARAM-CENSUS |
| write-back routes, A0 study | §RVT-WRITEBACK-STUDY (+ A0 STEP 1, BYTE-PATTERN PAIR, ⛔ BLOCKED → unblocked) |
| page seals, the one-value proof, RvtIO's check | §RVT-PAGE-HANDLER + RESULT |
| the change file + add-in spec | §RVT-ROUNDTRIP-B (B1–B7) |
| 4D / 5D data in .rvt | §RVT-4D5D-CENSUS; the referee: 4D_MODEL_INTEGRITY §Q.69 |
| the comparison map + the gap chart | MODELLER_MASTER §VS-REVIT (consolidated 2026-12-15); `scripts/film_long_march_roadmap/revit_gap_chart.py` |
| films | FILM_REVIT_LONG_MARCH: PART VII storyboard / build result, SERIES ROADMAP |
| guides | `docs/BIMUserGuide.md` (Open a Revit .rvt file), `docs/RvtWriteBack.md` |

## Tools and caches (this machine)

- Reader: rvt-rs v0.29.0 @ 4980cbe, built from source, `~/.cache/rvt_bridge/src/rvt-rs/target/release/` (`rvt-ifc`, `rvt-elements`,
  `rvt-info`, `rvt-dump`, `rvt-write`). Supply-chain read done (no network code; runs logged under strace).
- RvtIO @ 14db78c (MIT), built from source with the .NET 10 SDK (`~/.dotnet`, 8 and 10 side by side):
  `~/.cache/rvt_bridge/src/RvtIO/src/RvtIO.Cli/bin/Release/net8.0/RvtIO.Cli` (`save-as <file> --check`). Network = one local socket only.
- Scripts (this repo, counts only): `scripts/rvt_bridge/` — `w_rvt_bridge.py`, `w_rvt_extra.py`, `w_rvt_expect.py`, `w_rvt_place.py`,
  `rvt_pages.py` (the ONE page-seal owner), `w_rvt_page_codec.py`, `w_rvt_pages_verify.py`, `w_rvt_a0_verify.py`, `a0/`,
  `w_rvt_4d5d_census.py`; `scripts/probe_4d_rvt_referee.py`.
- Private runs and file lists: `~/.cache/rvt_bridge/runs/` (`set1/`, `set2/`, `a0/`, `4d5d/files.txt`, `4dref/`, `params/`),
  public files `~/.cache/rvt_bridge/public/magnetar/`. Film sources: `~/.cache/film_vault/`.
- Credits in every guide and film that uses them: RvtIO (mahach666, MIT), reviter, rvt-rs (Apache-2.0).
