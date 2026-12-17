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

## ⚖ OWNER DECISIONS (2026-12-16, verbatim; they rank above every item below)
> *"If rvtio is active use it instead since it's on machine and can work efficiently without maintaining a fork. The 4D lane work on this is
> also managed by this rvt lane until the questions raised and objective tied to them settled. It be backward compatible with IFC only source
> but also harvested lessons. Check if left out anything related."*
1. **RvtIO is the WRITE ENGINE** (MIT, mahach666; active: last push 2026-12-15; on this machine, built from source). We do NOT fork or patch it:
   pin a commit, update by pulling, report problems upstream. Our own page layer (`scripts/rvt_bridge/rvt_pages.py`) and W-RVT-A0 stay as the
   INDEPENDENT CHECKER, so every written file is still judged by two implementations. **Measured scope (2026-12-16, its `--help`, its
   `docs/writing.md` write-capability matrix, and `save-as --check`):** parameter edits, single or batched (`set-parameter`,
   `SetParameters`), family parameters in .rfa, wall base / top offsets; NO general move or delete; local non-workshared Revit 2020–2027 only.
   **Set 1 (8 files) and the 2 public files pass `save-as --check` (FILE level only; per EDIT, 0 of 136 accepted, 2026-12-16,
   §RVT-WRITE-NUMERIC); set 2 is a CLOUD model: refused ("cloud-model") → read-only.** Consequence: the
   Modeller's change file is applied by RvtIO on Linux (Route B with no Revit at all) for `set_param` ops; `move` / `delete` stay in
   `not_applied_here` (reason `rvtio_unsupported`). The C# add-in (`feat/rvtdelta-addin-core`, no PR) is SUPERSEDED: kept, not continued.
2. **The RVT-related 4D work is managed by THIS lane** until its questions and objective are settled: 4D_MODEL_INTEGRITY §Q.69 (the referee),
   the building-DB frame / scale gate, and any ".rvt" rung. Objective: decide, by measurement, whether lessons harvested from .rvt make the 4D
   schedule better, without breaking IFC-only buildings. "resume 4D" keeps D1 / D3 / D4 and everything not about .rvt.
3. **Backward compatible with IFC-only sources, plus harvested lessons:** every feature built here must give IDENTICAL results on an
   IFC-only building (witness: before / after on the residents, byte-equal or count-equal, logged); .rvt data only ADDS a rung or evidence when
   present (top of the yellow ladder, with its provenance). A lesson harvested from .rvt reaches IFC-only buildings only as a RULE that passes
   the held-out-building test (scored on a building it was not tuned on), carrying its citation, never as a silent default.

**Decided the same day, after the engine review (owner: "Yes. The cloud rvts Revit add-on is it what we created here for Revit users?"):**
4. **Two write paths, ONE change file.** Local, non-workshared .rvt → RvtIO writes it on this machine (no Revit). Cloud / workshared .rvt
   (RvtIO refuses them; set 2 is one) → the REVIT ADD-IN, run by the Revit user inside their own Revit: Revit opens the cloud model itself,
   applies the change file through its public API, and syncs. The add-in is therefore UN-PARKED for that case (the owner's "no Windows Revit
   hassle" was about OUR testing; a Revit user already has Revit). State: `RvtDelta.Core` (every decision: file-version guard, frame fit,
   per-element id checks, result file) compiles on Linux, bim-ootb branch `feat/rvtdelta-addin-core`, no PR; its witness W-RVTDELTA-CORE and the
   thin Revit adapter are not written. The adapter needs one Revit machine to build and test (a partner's or the owner's, once).
   **→ PARKED again, for a reason this time (owner 2026-12-16: *"If users just work on their stored local copy, the cloud add-on doesn't
   arise? … I think not touching their cloud is for their security but we can park the plan for later."*):** we do not touch a user's cloud
   (their security). Users who want a hand-back work on a STANDALONE local copy (one "Detach / Save As" in Revit if their copy is still
   cloud-flagged); RvtIO then writes it. No add-in of any kind is needed on the user's side for local files. Resume the add-in only on the
   owner's word.
5. **Engine risks named (review 2026-12-16):** both readers are young and single-maintainer (RvtIO created 2026-10-31, ~1,034 commits by its
   author, weekly releases v0.7–v0.9; rvt-rs created 2026-04, ~1,885 commits, weekly releases to v0.29; both read Revit 2027 today). Each new
   Revit year is a gap until they catch up. Mitigations: pin both; our page checker stays the independent judge; the change file stays
   engine-neutral (RvtIO or the add-in can apply it); re-run the witnesses on a file saved by each new Revit release before trusting a new
   reader version. The Revit EULA reverse-engineering point (§RVT-WRITEBACK-STUDY w6): decided by the owner, see decision 6.

6. **Reverse engineering: PROCEED under interoperability, the licensed user's prerogative** (owner 2026-12-16, verbatim: *"Where does the
   reverse engineering question touch? It should proceed under interoperability licensed users perogative."*). This CLOSES the open point
   §RVT-WRITEBACK-STUDY w6 as the owner's decision. Where it touches, so the boundary stays visible: (a) we READ the file format with
   third-party clean-room readers (rvt-rs, RvtIO), never Revit's program code; (b) our own observation work (A0 byte comparisons, the page
   code port, the record framing learned from RvtIO's MIT source) runs only on files saved by the team's licensed Revit or under a stated
   licence; (c) no Autodesk binary is ever disassembled, no Autodesk SDK is used by the readers or the writer (the Revit add-in uses Revit's
   public API inside the user's own licensed Revit, which is ordinary add-in use). Keep these three lines true; a step that would break one
   goes back to the owner first.
7. **Cloud models and local copies (2026-12-16, owner: "Don't Revit cloud users store theirs locally first as copy?"):** they do hold local
   copies, but a copy of a cloud model stays FLAGGED as a cloud model (set 2 is exactly that: local files, RvtIO says `cloud-model`), and an edit
   to it does not flow back to the cloud model. RvtIO's refusal is its own policy (no fork, decision 1). Two supported routes: the user
   DETACHES / saves a standalone local copy in Revit (then RvtIO writes it), or the add-in applies the change inside Revit on the cloud model
   itself (decision 4). Unmeasured, not to be assumed: what Revit does when it opens an edited copy that is still cloud-flagged.

8. **Proof without Revit, Revit feedback later (owner 2026-12-16, verbatim):** *"I rather we programmatically prove it without [rebooting to Windows], by
   checking it opens back out OK with comparing with IFC version to measure fidelity."* and *"Thus resume completing the full read and full write back
   capability."* The Windows / real-Revit check (G10 a–e) stays on the list but is NOT a gate for building. One public test file (a window Mark written
   by RvtIO) went to the owner's BIM colleague for 2026-12-17 (checklist in the Drive folder "Revit open test 2026-12-16"; counts only here).
9. **SEPARATION OF CONCERN (owner 2026-12-16, verbatim):** *"Separation of concern so that feedback only impact a control/config pattern."* Meaning:
   what Revit says about a write (opened / refused / warned) changes ONE DATA TABLE (§RVT-PARITY, the capability table), never engine or UI code.

**FIELD SET v0 (2026-12-17): which fields go back into the .rvt, their validation ladder and the IFC-overlay route for rooms / doors = `prompts/RVT_FIELDSET.md`.**

## ▶ RESUME HERE — TUPLE WRITER BUILT, CODE-ONLY (2026-12-17 night; owner: *"proceed on finishing the coding without needing Revit testing. Work on best effort with reopen to test integrity ... one time POC Revit open ... to and fro is too much"*; READ THIS FIRST, it supersedes tasks 1-3 of the block below)
**Rule (`scripts/rvt_bridge/w_rvt_move_tuples.py`, element-intrinsic, no group needed):** a placement copy is a run of consecutive doubles (x, y[, z]) where x equals one of the element's own box x-references and y one of its y-references (min / max / centre each, so box CORNERS count) PLUS solid vertices: a triple with z on a box z-level and x, y within 20 ft of the element. **Witness against Revit's own +6 ft file (256 columns, 3,073 doubles Revit shifted, `moved_big` vs `original_resaved`):** 5,050 detected copies moved exactly +6 (t2_FAIL = 2 over-matches), **90 % of Revit's shifts explained** (unexplained 314); calibration: same-kind only 49 % -> corners 73 % -> +vertices (8 ft) 87 % -> 20 ft 90 %; 40 ft over-matches (269 wrong), a z-band variant over-matches (44 wrong); RED (min-only) FAILS as it must; held-out signature split reported (§RVT_MT_T3). Residual 10 % = vertices whose z is off the box levels; stated, not hidden. **Final rule adds a stacked-vertex pass (the same corner (x, y) at another height inside the band, +/- 5 ft): 8,530 detected copies, 7,613 verified moved +6 (5 wrong of 7,618 judged, 0.07 %), unexplained 302 of 3,073 in same-size records; the extra copies sit mostly in records Revit re-wrote. The four-column POC bundle rebuilt with the final rule is BYTE-IDENTICAL (sha256) to the one in `~/rvt_luggage/final_poc/`, so that bundle already carries the final rule.**
**Writer (`w_rvt_move_learn.py --tuples`):** no group needed; column 20391 (8233-byte layout), REFUSED by the old learner, now PASSES every reopen check on our own readers: format gate, every copy of every record = old + d (15 x, 15 y, 10 z copies), header box = old + d, 0 other elements' parameters changed, no network. `COVERS=position NOT_COVERED=revit_acceptance revit=not_opened`.
**Why this should fix "location new, box old" (INFERENCE, not Revit-proven):** the film's test file patched only 5 x-copies of the small record; Revit's own move changes all of them including solid vertices.
**DECIDED NOT TO BUILD (owner: cheap + code level):** the Revit bookkeeping prune (count 2 -> 1, the 6/50/205-byte items): the 50-byte part is a value-dependent re-encoding of near-zero doubles, semantics unknown, and the visit-3 file opened in Revit without it. Faithful delete: Revit's delete changed exactly TWO records that hold the 8-byte reference (21258, 132605: -8 bytes each, plus a list count at offset 86 and the record size field); the general count-field position is not derivable from one sample, so the delete stays "element-table row removed, referrers left" (which Revit opened). Both recorded as measured facts, not tasks. No "opened but partial" status will be added (owner: don't understand it; moot).
**DONE the same night:** Modeller guide DEPLOYED via `safe_gh_deploy.sh` (guard PASS 1160 / 1160, 7 canaries 200, live page fetched with a cache-buster shows the legal-basis section; the first fetch was a CDN-cached copy, max-age 600). Film REVIT REUSE v4 accepted by the owner for a simple message, not an official document.
**NEXT = ONE Revit proof-of-concept visit (owner: exactly one):** bundle prepared in `~/rvt_luggage/final_poc/` (README for the Windows Claude, files + SHA-256): the chained multi-column file (4 columns, 4 layouts, moves in x/y/z) and the single big-layout column file; open each ONCE with the installed add-in probe, read location AND box, no clicks beyond the upgrade prompt. Judge: box follows location = the tuple writer is right; if not, the residual 10 % (vertices) is where to look. Then control-table rows from the result.

## ▶ RESUME HERE — SESSION CLOSE 2026-12-17 (late) — WHAT IS LEFT TO COMPLETE THE RVT LANE (READ THIS FIRST; then the VISIT 3 blocks below)
**Standing owner rules now in force:** NO MORE REVIT VISITS (2026-12-17: "REVIT AGAIN?!!! I wanted the last one to be final") · everything offline from the files already on the USB / scratch · counts only for private sets, public sample only in films and guides · credit RvtIO / rvt-rs / reviter · no git push from Windows.
**Done this session (all merged or on the closeout PR):** visit-3 results read (body position IS Revit's `Location`; delete probe + retype + Mark 6/6 + wall move accepted; column bbox stale = open) · byte-level proof that our position fields = Revit's own move (record "300" identical, "1107" same coordinate copies) · Revit's own move prunes a uniform 261-byte bookkeeping list in every column (256/256) · film **REVIT REUSE** v1-v4 (`~/Videos/Revit_Reuse_EN_v4_2026-12-17.mp4`, spec `prompts/FILM_REVIT_REUSE.md`, builder `scripts/film_revit_reuse/`) · Modeller guide section "Revit files (.rvt) — alpha, and the legal basis" (US: §102(b), §107, §1201(f), §117, Sega / Connectix / Atari / Google v. Oracle; contract and non-US stated as NOT settled).
**REMAINING, ordered (offline unless marked OWNER):**
1. **Revit-normalised move op** in `scripts/rvt_bridge/w_rvt_move_learn.py`: position patch + the bookkeeping prune (count byte 2 -> 1, drop the 6-byte `ff ff ff ff 29 0b` item, the 50-byte (or 8 + 42) item, the 205-byte `01 00 00 00 ff...` item that holds the element's own id; resize record, trailer echo, chain). Witness = BYTE EQUALITY against `moved_big.rvt` for each of the 256 columns shifted +6 ft, RED control = unpruned output must differ; label `revit_unverified`. (Files: `FINAL_REVIT_VISIT\results3\out\moved_big.rvt` + `original_resaved.rvt` on the USB; stream helper `~/.cache/rvt_bridge/runs/v3/`.)
2. **Delete op faithful to Revit:** also strip the 8-byte id references in the 11 referrer records of the deleted element; judge by byte equality vs `selftest_moved.rvt` (20394 gone). Then the lane's delete is no longer "row removed, referrers dangling".
3. **Why the column bbox stays stale — STRONG LEAD found (offline, 2026-12-17 close):** the column write measured in Revit (`01_MAIN`) was built by the OLDER writer (`rvt_final_build.py`), which patched exactly the **5 x-copies of the small "300" record** (offsets 32 / 56 / 80 / 104 / 260 — "old=0 new=5" in the read-back) and left the **4 x-copies in the "1107" record** (offsets 229 / 492 / 830 / 1035) at the OLD value. Revit's own +6 ft move changes ALL 9. So Revit read `Location` from record 300 (NEW) while the instance placement in record 1107 stayed OLD, which is exactly "location new, bbox old". The newer learned writer (`w_rvt_move_learn.py`) patches all 9 and is byte-identical to Revit's on record 300 (`ours_20381_x6.rvt`). **Not yet proven in Revit (no more visits): proven offline only by field-for-field equality.** Bigger layouts (e.g. column 20391, record 8233) carry dozens of coordinate copies in Revit's own move (offsets 44, 68, 92, 116, 357, 3133, 3307, 3481, 3655, 3829, 4003, ... +6 ft); the learner REFUSES that group (`no_x_coordinate_copies_learned`, 9-column group, axes ambiguous), which is its honest guard. **Next (cheap-ish, offline):** teach the writer the per-layout x-offset table DIRECTLY from the oracle (`moved_big` vs `original_resaved`, 256 columns, +6 x only; y / z copies are not in the oracle, so derive them by the pairing the learner already finds or refuse), then byte-equality witness per column.
4. **Control table (data only, decision 9)** in bim-ootb `modeller/rvt_write_capability.json` from what is measured (Mark = revit_opened read-back 6/6; delete = opened + gone; retype = took effect; wall move = accepted incl. bbox; column move = location accepted, bbox stale = PARTIAL). **OWNER (one question):** `applyFeedback` only knows `revit_opened` / `revit_refused`; "opened but partial" needs a new side status (data-vocabulary change). Ask before adding.
5. **Modeller wiring:** `modeller/rvt_delta.js` maps only move/delete today; wire move / delete / retype through the control table and extend **Export ▸ Save back to Revit (trial)** beyond Mark / Comments only when items 1-2 + 4 are green. Guide section already documents the alpha scope; update it with the wiring.
6. **Fold the adapter fixes** from the USB `results3\adapter_src_fixed\` (SelfTest.Run split, Idling job hook) into `scripts/rvt_bridge/final_visit/adapter_src` (add-in route stays PARKED for users' clouds, owner decision 4).
7. **Film follow-ups (owner's call):** re-run `scripts/film_revit_reuse/figures.py` on the USB probe folder to replace the transcribed `figures.json`; whole-film speech check; maybe a one-line legal pointer on the last card (asked, unanswered); Part VIII "Redemption" / other Long March items per FILM_REVIT_LONG_MARCH.
8. **Prior art (checked 2026-12-17, web, ODA's own pages):** BimRv SDK writes the LATEST RVT/RFA format (a re-save of the loaded database, older files converted), creates simple BIM elements and not-hosted families ("limited creation support", 2020u2), reads back to 2011; free 60-day trial, historically an ODA Sustaining-member component. Its depth for EDITING an existing element's position is not documented on the pages read, so the commercial question stays open but is now bounded; the claim stays the owner's wording "AFAIK, we are the first FOSS Project to write back well" (FOSS, so ODA does not contradict it). Sources: opendesign.com/products/bimrv, /faq/bimrv, docs.intellicad.org bimrv_overview, architosh 2020-02 "limited family creation for BimRv 2020u2". the film and guide use the owner's wording "AFAIK, we are the first FOSS Project to write back well".
9. **Docs deploy** of the Modeller guide (and this lane's pages) only via `scripts/safe_gh_deploy.sh` (never bare mkdocs gh-deploy) — NOT done.
10. **4D side (decision 2):** §Q.69 referee, DB frame / scale gate, any .rvt rung stay managed here; no new work this session. **Windows migration** luggage (`~/rvt_luggage`) per the earlier block if the owner moves the lane.
**Where things are:** private/unplugged: the USB (`UBUNTU 24_02`, was unplugged mid-session; visit-4 bundle was REMOVED); scratch copies of the five key `.rvt` files at `/tmp/claude-1000/s/*/scratchpad/rv/` (may be cleared; re-copy from the USB); decompressed streams under `~/.cache/rvt_bridge/runs/v3/{orig,move,big,ours}`.

## ▶ RESUME HERE — VISIT 3 RESULTS READ (2026-12-17 late, Linux, from the USB `FINAL_REVIT_VISIT\results3\`; READ THIS FIRST; it CORRECTS the block below)
**What ran (Windows, Revit 2026.1 trial, clock synced):** the Revit add-in adapter BUILT (.NET 8, 0 errors) and installed; its Probe wrote what Revit itself holds (location, bbox, type, mark) for every column / wall / door / window (754 elements) on each of 14 opened files; Self-test (move 20381 +2 ft X, delete 20394) applied through Revit's own API on the first try, and ALSO headless with no clicks (Idling hook + job file; `results3\headless\done.txt` = ok). Not done (owner time): C2, C5-C9, Audit, version hunt. Owner did a slab drag (C3) and a select-all +6 ft move (C4) by hand: `moved_rvt_X2000.rvt` is a SLAB (not the column), `moved_big.rvt` is all 754 moved +6 ft in X.
**Measured here (probe JSON vs the untouched file's probe; counts/ids of the PUBLIC sample only):**
| file | what Revit's own model holds |
|---|---|
| `01_MAIN` and `main_resaved` | **columns A, B, C (body+cache) AND D (body only): Revit's `Location` = our NEW position; E (cache only) = unchanged**; 6 window Marks = FIN-1..FIN-6 (kept after Revit's own re-save) |
| `02`, `03` | exactly their own moves (A,B,C / D only), nothing else |
| `06`, `09` (walls) | wall 20847 / 20848 location moved by the written amount and the wall **bbox moved with it** (walls regenerate) |
| `07` delete probe | **opened, element 20395 GONE** (754 -> 753): removing the element-table row is a working delete |
| `10` retype | door 20810 type `3 x 8` -> `3 x 8 2 Hour`: took effect, nothing else changed |
| `11` flip 180 | no change visible (a square column looks the same turned 180; not proof either way) |
| `08` no-edit, `original_resaved` | identical to the original (container writer and Revit's re-save change nothing tracked) |
**CORRECTION of the previous block:** "Revit never took the moved position" was read from the header cache only. Through Revit's own API the body position IS taken (A-D), the cache-only edit (E) is NOT, and it survives Revit's re-save: **the body copies in the channel-102/103 records ARE the position truth for `Location`; the header bbox is a rebuilt cache.** The earlier decision table's best case holds for Location.
**BUT (the open defect, measured):** for the moved COLUMNS the bbox Revit reports stays at the OLD place (20381: loc 163.5, bbox min 160.5 = old). A real Revit move (C1, Self-test) moves loc and bbox together (+2 ft each). So our column move changes the location parameter and leaves the stored geometry where it was; whether the picture on screen follows is NOT measured (no eyeball, owner rule): the numeric statement is "location and bbox disagree by the move amount". Walls do not show this (bbox follows). Next: diff `selftest_moved.rvt` (Revit-made, 20381 +2 ft) against `original_resaved.rvt` across ALL records of 20381 to find the geometry/instance record that carries the shift and patch it in the move writer (`w_rvt_move_learn.py`), then re-test through the add-in probe (needs one more Windows visit only for the probe of the NEW file: owner rule "no second trip" -> bundle it with any future visit).
**Control table (data only, owner decision 9):** `GEOM_PARAM` (Mark) = Revit-confirmed read-back (6/6); `GEOM_DELETE` = opened + element gone (probe); `GEOM_RETYPE` = took effect; `GEOM_MOVE` column = location accepted, bbox stale (partial); wall move = accepted incl. bbox; `GEOM_ROTATE` 180 = unproven. Rows not yet written (the table lives in bim-ootb `modeller/rvt_write_capability.json`; `applyFeedback` has no "opened but partial" status = vocabulary change, ask first).
**Add-in route PROVEN** for move + delete on a local file (C1 + headless), the cloud add-in stays PARKED by owner decision 4. Adapter source fixes copied back to the stick (`results3\adapter_src_fixed\`: SelfTest.Run split, Idling job hook); fold them into `final_visit/adapter_src` when next touched. USB files are private/untracked; not in git.

## ▶ RESUME HERE — REVIT'S OWN MOVE vs OURS, BYTE LEVEL (2026-12-17 late; read with the VISIT 3 block above; logs: scratch only, values of the PUBLIC sample)
**Ground truth = `moved_big.rvt` (Revit's own select-all +6 ft in X, all 754) vs `original_resaved.rvt`, element 20381 (a column), records found with `w_rvt_move.frames`. Our file = `w_rvt_move_learn.py original_resaved 20381 6 0 0` (`ours_20381_x6.rvt`, same reader chain, no network).**
- **Record "300" (channel 102): Revit and ours change the SAME 7 offsets to the SAME values** (32, 56, 80, 104, 260 shifted +6.0; the two `2.0` hits are misaligned reads identical in both). **Our position writer = Revit's own, byte for byte, on this record.** Header bbox (channel 101) also +6 in both.
- **Record "1107" (channel 102): the four (x, y) coordinate copies are the same fields in both** (x 161.5 -> 167.5, y 80.0 kept); BUT Revit's own re-save also RE-SERIALISED this record (1107 -> 846 bytes: one of the four coordinate groups and the -1.0 / 2.0 block at offsets ~592-650 are not carried). That is Revit regenerating the instance's cached geometry; we only patch the coordinates and keep the old structure. This is the best candidate for why Revit's API bbox of a column we moved stays OLD while Location is NEW (Visit 3 block). Not proven: needs the reopen probe below.
- **Add-in (API) move is NOT a clean ground truth:** `selftest_moved.rvt` (20381 +2 ft via the API, then Save As) changed ONLY the header bbox record of 20381 on disk (records 300 and 1107 unchanged, no 163.5 anywhere in the stream), while the native select-all move rewrote them. So the API route's saved file keeps old body copies: do not copy its layout; use `moved_big` as the oracle. Its reopen probe is part of visit 4.
- **Revit's DELETE (20394) touched 11 other records:** referrers (e.g. the element's neighbours and two large host-like records) each lose an 8-byte id reference; our delete only removes the element-table row (Revit opened it fine, element gone, but referrers keep dangling ids). Open: whether leaving them is harmless on edit/regenerate; the Audit pass (still undone) is the check.
- **Revit's own 12 changed records for a 1-column move + 1 delete is the full set; nothing else in 135 MB differs** (so a faithful move/delete = these records only).
**Measured across all 256 columns (Revit's native +6 ft vs `original_resaved`):** the first channel-102 record of EVERY column shrinks by exactly 261 bytes, whatever its layout (92 columns: 300 + 1107 -> 300 + 846; 164 larger layouts: -261 as well). The edit script has 7 shapes in all: coordinates only (92 x the 300-byte record: 1-2 byte changes, identical to ours), and for the other record the SAME bookkeeping change in every column: a count byte 2 -> 1, a 6-byte `ff ff ff ff 29 0b` item dropped, a 50-byte (or 8 + 42) item dropped, and a 205-byte item that starts `01 00 00 00 ff ff ff ff` (it holds the element's own id) dropped. **Reading (inference, not Revit-verified): that is a list entry Revit prunes whenever it rewrites an edited instance, NOT geometry and NOT position.** This WEAKENS the earlier guess that the 1107 re-serialisation explains the stale column bbox: on disk our column matches Revit's on every position field, and the header box. What makes Revit's API bbox stale for our file is therefore NOT located; the leading guess (inference only) is that Revit regenerates geometry for an element only when its on-load record shows it edited (the pruned entry), so an unflagged moved column keeps its old geometry until something dirties it.
**OWNER RULE 2026-12-17 (verbatim intent): NO MORE REVIT VISITS; work on what we have.** The visit-4 USB bundle I staged was REMOVED the same day. Everything below is offline.
**Next, ordered (offline only):** (1) a "Revit-normalised move" op: apply the position patch AND the bookkeeping prune (count 2->1 + the three items), judged by BYTE EQUALITY against `moved_big.rvt` for each of the 256 columns shifted +6 ft (an offline oracle, no Revit; RED control = unnormalised ours must differ) — label the result `revit_unverified` until a Revit user happens to open it; (2) delete: also strip the 8-byte references in the 11 referrer records, same byte-equality judge against `selftest_moved.rvt` (20394 gone); (3) write the control-table rows (data, owner decision 9) from what is measured: Mark / delete / retype / wall move opened + read back; column move Location accepted, bbox stale (partial).
**Prior art, owner's FOSS claim (2026-12-17: "at least as a FOSS tool we are prior on this"):** consistent with the PRIOR ART CHECK above (no open-source tool found that writes element position / delete into a .rvt without Revit; rvt-rs stream-level only, RvtIO parameters + wall offsets only). Stated as: *to our knowledge, first open-source*, dated 2026-12-17, with the reading of ODA BimRv (commercial, depth unverified) kept as the open caveat; not "first" without that qualifier. The proof is reproducible from public files: sample + our scripts + Revit 2026 reading it back (Marks 6/6, column Location, delete, retype).

## ▶ RESUME HERE — FINAL REVIT VISIT RESULTS READ (2026-12-17 evening, Linux, from the USB; READ THIS FIRST, then the blocks below)
**Measured (logs: scratch `rvt_out/`, counts only; Revit 2026.1 trial, clock fixed by `w32tm /resync`):** R1 `01_MAIN_final_edited.rvt` and R2 `00_original_untouched.rvt` both opened ("Your model is being upgraded" only; the `ArchiveException 105 ... ForgeConnectionTracker` journal line is in the untouched original too = normal 2024->2026 upgrade) and were Saved As. Audit pass SKIPPED (owner), R3 not needed, R4 not done. Census: 10,704 Revit files listed, 1,394 Autodesk sample/library files (2.7 GB) copied to the USB `results\artifacts\`; none of the owner's own / client files copied.
**Gate:** `w_rvt_format_gate.py` on both re-saves = PASS, all six layers (G5 13/13 streams identical, G6 1,056 elements). The re-saves are Revit 2026 format; our readers read them.
**`rvt_final_read.py` on `main_resaved.rvt` (VERDICT MEASURED):**
- **Window Marks: kept 6/6.** A parameter written by RvtIO survives Revit's own re-save. `GEOM_PARAM` Mark is now Revit-confirmed by read-back, not only "opens".
- **Column moves A, B, C (cache + body written): PARTIAL.** Our 5 body copies are still NEW (old=0 new=5) but the header cache (bounding box) is back at the OLD position.
- **D (body only): KEPT_CACHE. E (cache only): REBUILT_CACHE** (cache back at OLD, body OLD).
- **Reading (plain):** Revit never took the moved position. It re-wrote the box from where the column really is; our edited coordinate copies in the channel-102/103 bodies are carried through as dead bytes. Those copies are NOT the position truth. By the README decision table this is neither ACCEPTED nor a clean REVERTED: **do not mark `GEOM_MOVE` as written/accepted; the move writer stays `revit_unverified`-at-best, and for the Modeller the move stays in `not_applied_here`.** Caveat: this reads one re-save; where Revit's real position lives was not yet located (a scan shows each column id has ~25 record occurrences in the re-save; the box records `273` / `75407` bytes hold OLD; the 102/103 bodies hold NEW).
**Next (ordered):** (1) locate the true position record: diff the same column's records in `original_resaved` vs `main_resaved` across ALL occurrences of its id (not only 102/103) for the one that regenerated; (2) the move-writer cells are not in the control table on origin/main (the table has only the 2026-12-16 `engine_refuses` GEOM_MOVE row), so the feedback record for the MAIN file needs those rows first (bim-ootb `feat/rvt-*` branches) before `scripts/rvt_feedback_apply.js` can move them; `applyFeedback` only knows `revit_opened` / `revit_refused`, so "Revit opened it but ignored the move" needs a new side status = a data-vocabulary change, ask before adding; (3) the Mark result can be recorded now as a second `revit_opened` witness (read-back 6/6).
**2026-12-17 later (owner):** he will do ONE native move in Revit and Save As (R4) plus a hunt for older/newer copies of the same .rvt. The brief for the Windows Claude is on the USB `FINAL_REVIT_VISIT\R4_AND_VERSION_HUNT.md` (copy: `scripts/rvt_bridge/final_visit/`). Resume on "resume rvt, visit 3 results are on the USB": diff `moved_rvt_X2000` vs `control_noedit` (Revit re-save of fresh open) to find the position record; then fix the move writer. The Revit adapter (bim-ootb `feat/rvtdelta-addin-core` d3430ea71) is written, not yet compiled.
**Owner rule kept:** no Revit again until step 1 is exhausted by inference (the 12 files and both re-saves on the USB are enough to keep going).

## ▶ RESUME HERE — FINAL REVIT VISIT PREPARED (2026-12-17, read this FIRST; the blocks below it are history)
**State:** everything inferable off-Revit is built and witnessed (see §RESULT §RVT-FINAL-TEST: move writer + learned-layout 3D move + wall move PASS, one main test file with two controls, five isolation variants, an experimental delete probe, Revit journal replay template, artifact census script). The files, hashes and the step-by-step README for the Windows session are on the owner's USB in `FINAL_REVIT_VISIT\` (copy in the repo: `scripts/rvt_bridge/final_visit/README_FINAL_VISIT.md`; the `.rvt` files are NOT in git). **Owner rules:** no `git push` from Windows; exhaust inference first, Revit only to tune offsets; search the Windows PC for other Revit files (Autodesk samples = native Revit 2026 files).
**When the owner says "resume rvt, the final Revit visit results are on the USB":** follow "FOR THE LINUX SESSION" at the end of that README: gate on both re-saves, `rvt_final_read.py` on `main_resaved.rvt`, read the variants' journals, the artifact census, then write the feedback records + control-table rows (`GEOM_MOVE`), wire the Modeller `move` op (`modeller/rvt_delta.js`) through the table, and tune the learned offsets from the diff of the two re-saves.
**Caveats to keep in mind (said to the owner):** a move written only by us is `revit_unverified` until the visit; both independent readers read the header cache, so only Revit can confirm the body; moving a host does not carry hosted elements; insert is not possible with RvtIO's public writer; delete is a probe.

## ▶ RESUME HERE — REVIT VERDICT 2026-12-17 (Linux, after the Windows session; READ THIS, then the block below for the rest)
**Revit accepted our file.** The Windows session opened `2024_Core_Interior.edited.rvt` (public MIT sample, ONE value written without Revit) in **Revit 2026 (unregistered trial)**: journal `journal.0037` = the "Your model is being upgraded" prompt (2024 -> 2026, ~21 s) and **no error / corrupt / repair / audit line**; Save As ok (`edited_resaved.rvt`, sha256 `6d807124171f…`). The Audit pass was NOT run (optional, still open). The PC clock was 8 h off (CMOS in UTC) and Revit asked to set the time: fixed by `w32tm /resync`, now automatic.
**Done on Linux from that file (readers under strace, 0 network syscalls; logs `~/.cache/rvt_bridge/`-style, counts only):**
| claim | measured |
|---|---|
| `mark_seen` (read by rvt-rs from Revit's OWN re-saved file, not by eye) | element 20898, parameter -1001203, class Window = **`W-01`**; our edited file reads the same |
| Revit's rewrite kept the model | 1056 / 1056 element ids on both sides, 0 class changes, 0 parameter differences, 0 typed-projection differences |
| W-RVT-L2-HEADER on the re-saved file | PASS 970 / 970 records, all with the **2026** release marker (ours: 2024 on all 970): Revit rewrote every record header in the new release, our 136-byte layout is still invertible there (L2a 970/970, L2b 970/970, L2c 970/970, RED caught 970/970) |
| W-RVT-H1-COPIES on the re-saved file | **1 stream** (ours: 4), 22,370 headers, **0 elements with more than one copy** (ours: 1,269 elements with 2,557 copies of 15,869): **Revit's Save As consolidates the increment history**, so its earlier-copy before / after pairs exist only in files saved incrementally, never in a Save-As output |
**Data row:** bim-ootb #4065 (`modeller/rvt_feedback/2026-12-17_owner.json`, applied with `rvt_feedback_apply.js`, dry run then `--write`): cell `GEOM_PARAM/IfcWindow/ALL_MODEL_MARK` `two_reader_proven -> revit_opened`; parity still `1/42` kinds applicable (every other kind is still `untested` / `engine_refuses`). The write broke two witnesses that asserted the pre-feedback live row (K5 / K6 / F1): they now run their synthetic cases on a baseline with person feedback removed and judge the live table separately (decision 9: a feedback record must never need a witness edit; the check is: apply a record, witnesses stay green). The L2 / H1 witnesses print `revit=not_opened` for the FILE they were given: true for our files, not for this Revit-saved one (label only; no verdict depends on it).
**No-Revit checks re-run on the Revit-written file (2026-12-17, Linux, 0 network syscalls under `rvtio_nonet.sh` / strace; counts only):** (a) `w_rvt_pages_verify.py` on three files (public original, our edited, Revit's re-save): 38 / 38 paged streams valid, flipped-bit RED caught 3 / 3 + 3 / 3 → our page-seal code agrees with what Revit itself wrote. (b) RvtIO `save-as --check` on all three: supported (save-as, paged-stream-rewrite, partition-record-rewrite). (c) RvtIO `save-as` with NO edit on Revit's 2026 re-save: `13 streams verified`, **13 / 13 streams byte-identical to the input, same size (22,564,864 bytes)**: the container (pages, gzip members, every record) survives a rewrite unchanged. (d) **CORRECTION (same day):** the refusal first recorded here (`save-as` of the public 2024 ORIGINAL, exit 5, `missing-metadata`, 2 RvtLinkSymbol elements) came from writing the OUTPUT IN ANOTHER FOLDER than the source: RvtIO cannot verify link targets across directories (the same-folder rule already in §RVT-WRITE-NUMERIC). With source and output in ONE folder the no-edit `save-as` of the ORIGINAL passes (`20 streams verified`): **20 / 20 streams byte-identical to the input** (the OLE container file differs in size, 33,718,272 vs 33,673,216 bytes: stream content is identical, the sector layout is RvtIO's). So a plain rewrite works on both the 2024 original and Revit's 2026 re-save. **Rule for every witness: source and output in ONE folder.** (e) **Parameter coverage on the public 2024 file, same-folder:** `set-parameter ALL_MODEL_MARK` accepted on **6 / 6 windows** (all of the file's windows with a Mark), refused on 6 / 6 materials sampled (`unsupported-parameter-owner`: not a writable class). W-RVT-WRITE-NUM on each of the 6 written windows: **GREEN 6 / 6** (RvtIO check, our page seals, only the planned element changed, new value read by RvtIO and by rvt-rs); RED (original passed as the edit) = RED, so the witness can fail. The 5 new windows are `two_reader_proven`, NOT `revit_opened`: only window 20898 has been in Revit.
**What this proves and does not:** the container + parameter-text layer is exact and Revit accepted one such edit; it says nothing about record BODIES for geometry (move / delete / insert), and each further edit kind still needs its own Revit open (data row).
**Not yet known:** whether Revit also accepts an edit of a CLASS other than a window Mark (each is its own cell), a file saved by Revit 2025, or a cloud copy. **Next, in order:** (1) the BIM colleague's own record when it arrives (apply as a second record); (2) widen parameter coverage and ask Revit per class (the Windows partition can open each new written file the same way: copy, launch, Save As, read the Mark back on Linux; ~5 owner clicks); (3) placement-source hunt (below): Revit's Save As removes the earlier copies, so to get a Revit-made move pair, make ONE move in Revit on the sample, Save (not Save As) twice, and diff the incremental copies; (4) the open geometry-write decision (add-in vs upstream RvtIO "replace record body") now has one fact in its favour: a Revit-written 2026 header is still our layout.

## ▶ RESUME HERE — SESSION CLOSE 2026-12-17 (READ THIS FIRST; everything below it is history or detail)
**Goal (owner): native .rvt use = full read + full write-back, proven WITHOUT a Windows reboot (decision 8), Revit's verdict arriving as DATA (decision 9).** Where it stands, measured: write-back is **parameter text only**, on a few classes (table: `1 of 42` edit kinds
applicable, `§RVT_PARITY kinds_with_an_applicable_cell=1/42`); geometry writes (move / delete / insert) are **blocked on research**: Revit's real placement source is not located (below). **Nothing has been opened in Revit yet: every line says `revit=not_opened`.**
**Waiting on the owner's BIM colleague (a real Revit machine, asked 2026-12-16 for 2026-12-17):** the test file `2024_Core_Interior.edited.rvt` (public MIT sample, ONE value written without Revit: window 20898 Mark `93` -> `W-01`, sha256 `67c806a19af3…`),
checklist in the Drive folder "Revit open test 2026-12-16" (README only; the 33 MB files exceed the connector's ~7 MB cap, the owner sends them) and in `~/revit_open_test/`. **When the answers arrive:** write them as ONE record (§RVT-PARITY RESULT step 3: `dialog_kind`
none|upgrade|warning|repair|error, `mark_seen`, `audit_messages`, `saveas_ok`, reporter = a role never a name) to `modeller/rvt_feedback/<date>_bim_colleague.json` in bim-ootb and run `node scripts/rvt_feedback_apply.js <record>` (dry run), then `--write`; no code changes. OK -> `revit_opened`; NOT OK -> `revit_refused` + Revit's text = the spec of what to fix.
**Built this session (all merged unless marked; bim-ootb #4062 #4063 #4064; bim-compiler #1996-#2001, #2002 = this block, auto-merge):**
| what | where | latest result (counts only; logs `~/.cache/rvt_bridge/runs/<dir>/`) |
|---|---|---|
| control table + policy module + witness | bim-ootb `modeller/rvt_write_capability.json`, `rvt_capability.js`, `tests/witness_rvt_capability.js` | `judged=12 fail=0`, 42 edit kinds, 1 applicable (`cap/`) |
| Save back reads the table (fails closed), special case deleted | `rvt_delta.js`, `rvt_params.js`; W-RVTDELTA-MAKE D13 / D16 / D17, W-RVT-HANDBACK-UI + RED NO-TABLE | PASS; written file sha256 reproducible |
| feedback intake | `scripts/rvt_feedback_apply.js`, `tests/witness_rvt_feedback.js` | `judged=18 fail=0`, 7 RED |
| L2 header (136 bytes) | `scripts/rvt_bridge/w_rvt_l2_header.py` | 3 files PASS (970 + 1,434 + 2,645 records, RED caught) (`l2/`) |
| L2 chain (record size word, trailer echo, resize arithmetic) | `w_rvt_l2_chain.py` | 3 files PASS (`l2chain/`) |
| earlier copies (H1 / H2 header level) | `w_rvt_h1_copies.py` | measured, scan 100 % of reader records (`h1/`) |
| offset references in other streams | `w_rvt_offset_refs.py` | 3 files CLEAN, RED valid, one false positive caught (`offrefs/`) |
| H2 body level | `w_rvt_h2_body.py`, `w_rvt_h2_locate.py` | 22 / 22 translation pairs differ ONLY in the header bbox; placement not located (`h2body/`, `h2loc/`) |
**Facts learned (measured; do not re-derive; each has its RESULT block in §RVT-PARITY):** (1) an element record = 16-byte header (u64 id, u32 SIZE, u16 release constant) + body + 16-byte trailer (flags 0 / 0x01000000, size ECHO); the first 136 bytes of a record-starting frame hold id, size,
category `+0x12`, container `+0x32`, placement kind `+0x42`, class tag `+0x4a`, release marker `+0x50`, bbox 6 x f64 `+0x58`; 86 of 136 bytes documented, 50 opaque. (2) The id slot `0xffffffff` = a second-prologue frame nested in another element's record; its id is the ENCLOSING record's.
(3) **The header bbox is a CACHE**: Revit's own moves change only it (22 / 22); the reader builds geometry from record bboxes (sketch lines etc.). (4) No other stream stores a record offset (u32). (5) A partition = 44-byte header + gzip members of ~128 KiB, each with a 32-byte header holding its compressed length + 8, member boundaries cut records;
RvtIO's `PartitionStreamEditor` already does framing, Adler-32, segments, page seals and verification (internal; only SaveAs / PagedStreamRewrite / PartitionRecordRewrite + parameter edits are public). (6) Revit's earlier record copies sit in DIFFERENT partition streams; an edit that leaves the header alone changed the body (parameters).
(7) Four of my own earlier readings were WRONG and are corrected inline: the word at `+0x08` is the record size (not flags); sentinel ids come from the enclosing record (not Global/ElemTable); location equals the header box on 568 / 970 (not 791); a repeated constant in a table looks like an offset table (count DISTINCT values).
**Do NOT:** build a bbox / header move (it writes a cache); claim Revit accepts anything before a feedback record says so; rebuild RvtIO's container layers; fork RvtIO; name a private file, id or value in any repo, PR, film or guide (counts only); count occurrences where distinct values are meant.
**OPEN OWNER DECISION (asked, unanswered):** geometry edits (move / delete / insert) need either (a) the **Revit add-in** applying them through Revit's public API on a local copy (parked since 2026-12-16; needs one Revit machine to build + test), or (b) an **upstream RvtIO "replace this record body"** operation (upstream candidate (e); NOT posted: it publishes to a third-party repo, needs the owner's word) plus our body-layout research
with no end date. Also still open from 2026-12-16: promote rc.2; flat-contact clash (G8h); 5D slab quantity; G10.
**Next work, in order (none needs an owner answer):** (0) ON WINDOWS FIRST: run §REVIT-OPEN-TEST below (the owner reboots to the .NET partition with Revit, 2026-12-17) and apply its feedback record. (1) apply the colleague's feedback record when it arrives. (2) Widen PARAMETER coverage: run W-RVT-WRITE-NUM on more classes / releases (RvtIO writes parameters on verified classes), each GREEN becomes a table row with its evidence; the one cell today is window Mark 2024. (3) Placement-source hunt, read-only:
enumerate ALL records owned by one element id across the partition (RvtIO channels 101 / 102 / 103 framing, read its source `Parsing/PartitionFraming.cs`) and diff them between Revit's own before / after copies; the move must be in some record we have not compared. (4) Item 1a (family-parameter rung in `modeller/family_flex.js`). (5) `docs/RvtWriteBack.md` still calls the engine "an open decision": update to decision 1 + the status table (re-publish through the safe deploy). (6) 4D items owned here (decision 2): building-DB frame / scale gate (§Q.69), IFC-only identical.
**Environment (so the next session does not rediscover it):** run the bridge witnesses with `python3 -I` EXCEPT anything importing `rvt_pages` (needs numpy: plain `python3`); reader tools run under strace from `RVT_BIN` (default `~/.cache/rvt_bridge/src/rvt-rs/target/release`); every RvtIO run through `scripts/rvt_bridge/rvtio_nonet.sh`; dumps of the 1 GB team files take ~3 min each (run long jobs in the background); in a bim-ootb worktree `ln -s ~/bim-ootb/node_modules node_modules` (untracked) to run
`scripts/gen_manifest.js` / `bump.js` (`?v=` = first 8 hex of the file's SHA-256, modules.json lists every lazy module AND its JSON asset); after a squash-merge never push more commits to the merged branch (they orphan): new branch off fresh origin/master; check `gh pr view` before every follow-up.
**Migration (Windows .NET partition, owner plan):** unchanged below; the luggage (`~/rvt_luggage`, `restage.sh`) was re-staged at the close of 2026-12-17 (`STAGED_AT.txt`); the Windows session starts with the no-LFS settings, then reads THIS block.

### §REVIT-OPEN-TEST — the procedure on the Windows (.NET) partition with a real Revit (owner 2026-12-17: "advising me how to run the Revit and open the files in the USB")
**Why this is the one step that cannot be a Linux witness:** only Revit can say Revit accepts a file written without it. Use the Revit JOURNAL, not eyes, as the evidence wherever possible (a journal is Revit's own text log: dialogs, warnings, errors), so the Windows session can read it programmatically.
Files (USB folder `RVT_LANE_TO_WINDOWS_2026-12-17\revit_open_test\`, public MIT sample, hashes in `SHA256SUMS.txt`): `2024_Core_Interior.edited.rvt` (ONE value changed without Revit: window ElementId 20898, Mark `93` -> `W-01`, sha256 `67c806a19af3…`) and `2024_Core_Interior.ORIGINAL.rvt` (untouched, sha256 `c805df445d61…`).
1. **Copy both to a LOCAL disk folder (e.g. `C:\RvtTest\`) and open from there, never from the USB** (FAT is slow and Revit writes backup / journal files beside what it opens). Check the hashes first: `Get-FileHash <file> -Algorithm SHA256` must equal `SHA256SUMS.txt`.
2. Revit 2024 or newer. A newer Revit shows an **"Upgrade model" prompt: that is normal** (record it as `dialog_kind: upgrade`, not a warning).
3. Open the EDITED file normally (File > Open > Project; Audit NOT ticked, Detach not needed: the sample is a standalone file; if Revit asks to detach, record it). Note every dialog's exact text.
4. Manage tab > Inquire panel > **Select by ID** > `20898` > Show. Is it a window? Properties palette > **Mark**: expect `W-01`. Open the ORIGINAL the same way: Mark expect `93`. Anything else differing (views, counts)?
5. Open the EDITED file again with Audit: File > Open > Project > pick the file > the small arrow beside Open > **Audit** ticked > Open. Record any audit messages.
6. File > Save As > Project: save under a NEW name in `C:\RvtTest\` (never over the USB copy). Record any error. **Keep this re-saved file: it is Revit's own rewrite of our file and goes back to Linux for the L2 / H1 witnesses** (what did Revit regenerate: the bbox cache? the record sizes?).
7. **Evidence, not eyes:** copy the newest journal files (`%LOCALAPPDATA%\Autodesk\Revit\Autodesk Revit <year>\Journals\journal.<nnnn>.txt`, the ones from this session) to `...\revit_results\` on the USB with the re-saved file. Search a journal for `Warning`, `Error`, `Audit`, `repair`, `corrupt`, `Upgrade`.
8. **Write the record** (reporter = `owner`, never a name) as `modeller/rvt_feedback/2026-12-17_owner.json` in the bim-ootb clone and apply it (dry run first): `node scripts/rvt_feedback_apply.js modeller/rvt_feedback/2026-12-17_owner.json`, then `--write`, commit, PR. Template:
`{"format":"bimootb.rvtfeedback","version":1,"file_sha256":"67c806a19af3dd2e9453bce8f0024b7192b5683ecdd4dac7987f094c0c567557","reporter":"owner","date":"2026-12-17","revit_release":"<the Revit year you used>","opened_ok":true,"dialog_kind":"none|upgrade|warning|repair|error","dialog_text":"<exact text, empty only when kind is none>","mark_seen":"W-01","audit_messages":"","saveas_ok":true,"notes":""}`.
Rules the tool enforces: `opened_ok` true needs `mark_seen`; `dialog_kind` none needs EMPTY text; `error` cannot be `opened_ok`; clean = opened, kind none / upgrade, no audit messages, Save As ok, Mark seen = `W-01`. Anything else moves the row to `revit_refused` and Revit's text becomes the spec of what to fix.
**Windows has no `strace`:** `scripts/rvt_bridge/rvtio_nonet.sh` does not run there (§MIGRATION: firewall rule + connection check, or WSL). This test does not need it: it only opens files in Revit.
#### §REVIT-OPEN-TEST, DIVISION OF LABOUR (owner 2026-12-17: "I am not familiar with Revit, can it help launch and do the test for me there?")
The numbered steps above are the full procedure; this is who does what, so the owner needs about five clicks. **The Windows Claude session does itself (commands, no clicks):**
1. Verify both hashes (`Get-FileHash`), copy the two files to `C:\RvtTest\`.
2. Find Revit: `Get-ChildItem "C:\Program Files\Autodesk" -Recurse -Filter Revit.exe -ErrorAction SilentlyContinue` (note the YEAR: the journal folder and `revit_release` use it).
3. Launch it on the EDITED file (what a double-click does): `Start-Process "<path to Revit.exe>" -ArgumentList '"C:\RvtTest\2024_Core_Interior.edited.rvt"'`; note the clock time. (Not yet tried on this machine: if Revit ignores the argument, open the file by double-click, nothing else changes.)
4. After the owner says "done": read the newest `journal.<nnnn>.txt` created AFTER the launch time from `%LOCALAPPDATA%\Autodesk\Revit\Autodesk Revit <year>\Journals\`, search it for `Warning`, `Error`, `Audit`, `repair`, `corrupt`, `Upgrade`, copy it with the re-saved file to `revit_results\` on the stick.
5. **Read the Mark from the RE-SAVED file with our readers, not by eye:** `rvt-elements <resaved.rvt>` (rvt-rs) or RvtIO's JSON export, element 20898, parameter `-1001203` (Mark): expect `W-01`. A value that survived Revit's own open + save is stronger proof than reading the Properties palette. `mark_seen` in the record = that value; say so in `notes`.
6. Run `w_rvt_l2_header.py` and `w_rvt_h1_copies.py` on the re-saved file (Linux is fine: copy it back): what did Revit regenerate (the header bbox cache? record sizes?).
7. Write the feedback record and apply it (step 8 above).
**Only the owner can do, in the Revit window (the five clicks):** (a) sign in to the Autodesk account if Revit asks; (b) if an "Upgrade model" / open dialog appears, click its default button and TELL Claude which dialog it was (that is `dialog_kind`); (c) wait until the project is on screen (any plan or 3D view); (d) File > Save As > Project, name `edited_resaved.rvt`, folder `C:\RvtTest\`, Save; (e) close Revit. Then say "done". **Skip** the Audit pass and Select-by-ID if unfamiliar: the first pass already answers opened / refused, and step 5 replaces Select by ID. An Audit pass is an optional second run (File > Open > pick the file > arrow beside Open > Audit).
If the Windows session has desktop control enabled it MAY perform (a)-(e) itself, one permission at a time; do not assume it. The files are public MIT samples: nothing private is at risk in Revit.
### PRIOR ART CHECK (2026-12-17, web search, owner question "is my effort frontier BIM effort?"; read as a lead list, not a survey)
- **ODA BimRv SDK (commercial, licence / trial):** described by its vendor as a standalone toolkit that READS Revit files (2011 and later) and WRITES the latest RVT / RFA, with "limited creation support" and IFC export. The depth of its write support (parameters? geometry?) is NOT verified here: the closest competitor to a no-Revit geometry write, to be assessed before any "first" claim.
- **rvt-rs (Apache-2.0):** a byte-preserving stream-level writer; semantic edits deliberately gated (its ADR-002). **RvtIO (MIT):** parameter writes with a documented write-capability matrix, validated by its author against real Revit (our pinned source read, §RVTIO-NONET + §RVT-WRITE-NUMERIC); the web search summary understated it, the source is the authority.
- **Autodesk's own route:** the Revit API (needs Revit) and the APS Design Automation for Revit cloud service (runs Revit for you). Not a no-Revit write.
- **Reading of the field:** open-source geometry write-back without Revit: none found. Commercial: possibly partial (ODA). Our lane's verified novelty today is METHOD (parity denominator, feedback-as-data, witness with RED controls, counts-only privacy), not a format discovery; the frontier claim needs (a) Revit accepting a file we wrote and (b) the placement source located.
## ▶ RESUME HERE — SESSION CLOSE 2026-12-16 (HISTORY, superseded by the block above)
**Done this session:** §RVTIO-NONET wrapper; rvt-rs vs RvtIO comparison (§RVT-READER-COMPARE); RvtIO write sweep + correction (3/36 fair, two-reader
proof GREEN); upstream issue IOExtend/RvtIO#452 (watch it); REDEMPTION GATE G1–G9 ✅ (round trip on the public sample, release
`rvt-vault-v0.2.0-rc.2` PRE-release, .rvt on by default labelled "Revit file (trial)", tour features on .rvt-opened buildings, G8a–g2 fixed);
guide live; film Part VIII "Redemption" v1 BUILT (`~/Videos/Revit_The_Long_March_Part_VIII_Redemption_EN_v1_2026-12-16.mp4` + `_phone`, 3:37,
all film checks PASS; FILM_REVIT_LONG_MARCH §PART VIII BUILD RESULT v1), awaiting the owner's viewing.
**Open, owner calls:** (1) promote rc.2 to a full release; (2) does a flat face-to-face contact ≤ 1 mm count as a clash (G8h); (3) the 5D slab
quantity fix (bbox face vs real area, held per CAPEX_DASHBOARD §COST-ONE-BASIS; the film shows no money); (4) un-park the Revit add-in for G10.
**Open, work:** G10 on the .NET partition with Revit (detach → our save back → Revit opens it → replay on the cloud model; unknowns a–e);
G1b Windows / macOS no-network enforcement; G8g3 (walk start ≠ route entrance on small Duplex); `/v1/hello` says 0.1.0 on the 0.2.0-rc.2
build; Viewer info panel empty when opened by guid without a click; item 1a (family-parameter rung) still not built; MIGRATION checklist
(luggage re-staged at session close).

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

- **2026-12-16 (this Linux session):** every RvtIO run now goes through the no-network wrapper (W-RVTIO-NONET GREEN 4 / 4); the
  reader comparison on set 1 is measured (§RVT-READER-COMPARE: RvtIO 98 % by id vs 93 %, type values right, but IFC2X3, furniture storey 0,
  3–9 GB). Item 1b then MEASURED: RvtIO accepted 0 of 136 edits on set 1 → ⛔ owner question in 1b. Next without that answer: 1a
  (family-parameter rung, read side only), 2 (instrument release), 4a (DB frame / scale gate).

## ▶ REDEMPTION GATE (owner 2026-12-16: "Fix gaps for that whole process to happen first") — the film Part VIII "Redemption" waits on all of these
Spec of the film: FILM_REVIT_LONG_MARCH §PART VIII "REDEMPTION". The chain, on the PUBLIC file only (`2024_Core_Interior.rvt`, magnetar-io MIT),
each link spec → RED → build → witness → PR; measured detail goes to MODELLER_MASTER §RVT-ROUNDTRIP-TOUR (new, the builder writes it).
Audit 2026-12-16 (coordinator, code read): the Viewer opens .rvt (`viewer/rvt_open.js`, behind `?rvt=1`; vault `tools/rvt-vault`); the Modeller
has NO .rvt code of its own; `modeller/rvt_delta.js` v1 maps only `move` / `delete` (RvtIO writes neither); nothing applies a change file;
no menu; the instrument is not released; RvtIO is not delivered to users.
| # | link | gap (measured / read) | witness (name) |
|---|---|---|---|
| G1 | install locally | `tools/rvt-vault` has no release: build Win / macOS / Linux binaries from a tag (CI), SHA-256, README + the Vault dialog link it; RvtIO published self-contained beside it (pinned 14db78c, licences in NOTICE) | W-RVT-RELEASE: CI artifacts + checksums; the downloaded Linux build opens the public .rvt (W-RVT-VAULT) **✅ 2026-12-16** W-RVT-RELEASE `verdict=GREEN` on pre-release `rvt-vault-v0.2.0-rc.2` (bim-ootb #4054; the owner promotes it); G1b (Windows/macOS enforcement) named, not built |
| G2 | Revit open | `?rvt=1` is off by default; measure what the live https page gets when it calls 127.0.0.1:47800 (Chrome / Edge Private Network Access), then flip on | W-RVT-OPEN with the flag removed; the measured browser answer logged **✅ 2026-12-16** W-RVT-OPEN `verdict=PASS` with no flag; kill switch `?rvt=0` / `rvt_off=1`; measured: Chrome 147 needs the loopback permission (bim-ootb #4055) |
| G3 | model change | no way to set a text parameter (Mark / Comments) on an element in the app: add it as an op on the op-log (reuse an existing op kind if one fits, else one new kind, spec first), shown in the properties panel | W-RVT-PROP-EDIT: the op is logged, survives reload, undo restores **✅ 2026-12-16** W-RVT-PROP-EDIT `verdict=PASS fail=0` (bim-ootb #4053) |
| G4 | change file | `rvt_delta.js` gains `set_param` (text): element by ElementId (IFC Tag) + category, cross-checked by the GlobalId both readers compute (§RVT-READER-COMPARE); parameter by RvtIO's built-in name (`ALL_MODEL_MARK`, `ALL_MODEL_INSTANCE_COMMENTS`); move / delete stay `not_applied_here` (`rvtio_unsupported`) | W-RVTDELTA-MAKE extended (set_param cases + RED) **✅ 2026-12-16** D12–D15 + D9b PASS, `§W_RVTDELTA_VERDICT PASS_WITH_INCONCLUSIVE fail=0` (D7 as before; bim-ootb #4053) |
| G5 | save back | the instrument gains an APPLY step: change file → RvtIO `edit-parameters` on a COPY saved BESIDE the source (folder rule measured 2026-12-16) → result file per op (applied / refused + RvtIO's reason); no network (the §RVTIO-NONET contract), refuses cloud | W-RVT-APPLY = W-RVT-WRITE-NUM's five checks on the public window edit (RvtIO check, our pages, diff = only the planned element, value read back, rvt-rs: nothing else moved) **✅ 2026-12-16** W-RVT-APPLY `judged=7 fail=0 verdict=GREEN` incl. `§RVT_WNUM_VERDICT … verdict=GREEN` + cloud-file refusal (bim-ootb #4053) |
| G6 | the menu | "Save back to Revit" in the app: makes the change file, calls the instrument, shows the result per op; YELLOW lines for every op not applied | W-RVT-HANDBACK-UI: data-level (the result rows), never a screenshot **✅ 2026-12-16** W-RVT-HANDBACK-UI `verdict=PASS fail=0` (bim-ootb #4053) |
| G7 | reopen on Viewer | the written .rvt reopens through the same Open door; the window's new Mark is read back by OUR reader (rvt-rs path) and shown in its properties | W-RVT-REOPEN: the value in the reopened DB equals the edit **✅ 2026-12-16** W-RVT-REOPEN `judged=5 fail=0 verdict=PASS` (+ one team file, counts only; bim-ootb #4053) |
| G8 | the tour on an .rvt-opened building | 2D plan, modelling snips, ERP dashboard, 4D / 5D HTML export, measure, clash, share link, hands-free walk on mobile: each run once on the .rvt-opened public building with its EXISTING witness; any that fails on an .rvt-sourced DB becomes its own fix row here | one `§` line per feature, `§RVT_TOUR feature=… verdict=…` |
| G8a | 2D plan, GF preset (audit 2026-12-16, observed) | on the public building the 'GF' preset picks 'Level 4 - Wall Layouts 2' (door-aware sort: most doors wins); 'Level 1' holds 1 door. Smallest fix: lowest storey with >= 1 door (`viewer/grid_overlay.js` §GRID_STOREY) | a plan-preset witness on the opened DB — ✅ FIXED 2026-12-16 (bim-ootb #4058, auto-merge; RED→GREEN in MODELLER_MASTER §RVT-TOUR FIXES) |
| G8b | 2D elevations (audit, not .rvt-specific) | Front / Back / Left / Right log `edges=0` on both .rvt buildings and on Duplex (`viewer/grid_overlay.js` §GRID_VIEW contours=elevation): the 2D collage cannot show elevations | a witness that counts elevation edges > 0 — ✅ FIXED 2026-12-16 (bim-ootb #4057, auto-merge; RED→GREEN in MODELLER_MASTER §RVT-TOUR FIXES) |
| G8c | clash witness blind on a big structure file (INCONCLUSIVE) | oracle judged 0 of 2,936 pairs (geometry hash not in `A.meshCache`): fix in `viewer/tests/witness_clash_mesh_narrowphase.js`: load geometry by hash from `component_geometries` | the same witness, oracle judged > 0 — ✅ FIXED 2026-12-16 (bim-ootb #4059, auto-merge; RED→GREEN in MODELLER_MASTER §RVT-TOUR FIXES) |
| G8d | Modeller witness blind on a structure file (INCONCLUSIVE) | `modeller/tests/witness_ifc_reopen_ride.js` needs a door-hosting wall; a structure file has none: fall back to any wall (move + undo does not depend on fills) | the same witness, F1-F4 judged on the structure file — ✅ FIXED 2026-12-16 (bim-ootb #4059, auto-merge; RED→GREEN in MODELLER_MASTER §RVT-TOUR FIXES) |
| G8e | measure witness thin | `viewer/tests/witness_measure_item.js` reaches 1 of 400 candidates on the public 15-storey building (aims from above): aim from outside at mid-height or hide the others | judged >= 10 on the public building — ✅ FIXED 2026-12-16 (bim-ootb #4059, auto-merge; RED→GREEN in MODELLER_MASTER §RVT-TOUR FIXES) |
| G8f | export-menu witness, one line | `viewer/tests/witness_viewer_export_menu.js` E8 reads the file name with `\S+`: a building name with a space fails a correct export; match `file=(.+?\.xlsx)` | E8 green on "X - S" — ✅ FIXED 2026-12-16 (bim-ootb #4059, auto-merge; RED→GREEN in MODELLER_MASTER §RVT-TOUR FIXES) |
| G8g | voice-guided "walk there" has no rooms on an .rvt-opened (any IFC-opened) building | `common/room_graph.js` (~l.323) reads `spatial_structure`, the Viewer's IFC import writes `ifc_spaces` only (116 rooms in the public DB): fall back to `ifc_spaces` | `viewer/tests/probe_walk_there.js` on the public DB gets a route of >= 3 doors — ✅ FIXED 2026-12-16 (bim-ootb #4056, auto-merge; RED→GREEN in MODELLER_MASTER §RVT-TOUR FIXES) |
| G8g2 | walk-there exits on an IFC-opened building (from G8g fix) | the IFC import does not build `storey_walkable_raster`, so no entrance door exists for "walk there" until `scripts/build_storey_walkable_raster.js` is run on the DB (it now works on an IFC-opened DB); fix: build it in the import worker or lazily on first Go there | `probe_walk_there.js` (`PWT_MIN_DOORS=1`) on an IFC-opened building with no raster step — ✅ FIXED 2026-12-16 (bim-ootb #4060: one builder in `common/storey_raster_build.js`, built on the first Go there; probe_walk_there RED 45 no-route → 25 routes, 9 judged; public .rvt stays INCONCLUSIVE by its data: no outside door) |
| G8g3 | walk-there start door (found by the G8g2 run) | on the IFC-opened Duplex `probe_walk_there` P1b fails about half of identical runs: the walk starts at a different exit door than the route's entrance (two exit candidates, two code paths: `entranceRoute` vs the walk start); P4 / P5 are N/A below 3 doors | `probe_walk_there.js` P1b stable over 10 runs |
| G8h | clash OBB stage clears real mesh intersections (from G8c fix; not .rvt-specific) | Duplex 10 of 528, public .rvt 2 of 339, structure file 8 of 2,936 pairs: verdict CLEAR / OBB_SEPARATING_AXIS where the mesh oracle says penetrate (witness I3 now FAILS honestly) | `witness_clash_mesh_narrowphase.js` I3 — ROOT CAUSE 2026-12-16: not a module bug. All 20 pairs are flat or sub-mm contacts (OBB depth <= 1 mm = the documented touch policy, `clash_narrow.js` TOUCH_EPS l.37); the oracle and the module mesh stage share the segment-length rule that calls a flat contact a hit (S7b RED, l.335). DESIGN CALL (⛔ owner, MEP_CLASH_REVEAL_MOVIE §MESH_OVERLAP_DEPTH): is a flat contact a clash? Not changed; counts before = after. Smallest fix if "no": plane-distance touch rule in `enumerateContact` + the oracle |
| G9 | the fixture | record the public file's source + licence beside it (MIT, magnetar-io), its SHA-256, and the measured writable classes | the fixture README; `§RVT_FIXTURE sha256=…` **✅ 2026-12-16** `§RVT_FIXTURE … verdict=MATCH` (RED one byte → MISMATCH), bim-compiler #1977 |
| G10 | **a REAL cloud model, "prove locally, replay in the cloud"** (owner 2026-12-16: *"You may use on a real rvt such as Jebel's"* → *"We can write local copy to prove further versatility?"* → *"Yes that's the idea, if it means Revit can open it back as local copy and update its cloud version later. That's the user security step. Code it's technicalities on concept first."*) | CONCEPT below; Windows + Revit needed for steps 1, 3, 4 | W-RVT-LOCALCOPY (concept rows a–e below) |
Order: G9 → G3 → G4 → G5 → G6 → G7 (the round trip, one builder) ‖ G8 (the tour audit, a second builder) → G1 → G2 (release, then the flip) → G10 (on the .NET partition, with Revit).

### G10 CONCEPT — "prove locally, replay in the cloud" (written 2026-12-16 before any code)
**Measured first (the Jebel set, PJAM, name-released; files never in git):** all 7 .rvt are CLOUD models (RvtIO `save-as --check`: refused,
`cloud-model`) and WORKSHARED ones (BasicFileInfo `Model is singleUserCloudModel = False`, a central model path on Autodesk Docs, worksets).
**Consequence, stated plainly:** a Revit *Detach* breaks the link to the central model, so an edited local copy can NEVER be synchronised back
into the cloud version (not by Revit, not by us). "Update its cloud version later" therefore means: the SAME CHANGE replayed inside the user's
cloud session, by the user. The change file was made engine-neutral for exactly this (decision 5).
**The flow (who does what):**
1. **User, in Revit (their security step):** open the cloud model → Detach from Central → Save As a standalone local .rvt. Our tools never
   touch the cloud, never hold its credentials.
2. **Our app:** open the local copy (Viewer, the instrument for big files) → change → "Save back to Revit" → RvtIO writes a NEW copy beside it
   (G5), plus `<model>.rvtdelta.json` (the change file) and `<model>.rvtdelta.result.json` (per op: applied / refused + reason). Two readers
   prove it (W-RVT-WRITE-NUM's five checks).
3. **User, in Revit:** open the edited local copy, review it. Trust is earned here, on a copy, before anything reaches the cloud.
4. **User, in Revit, on the cloud model:** replay the SAME change file → Synchronise with Central as usual. The replay tool is the Revit add-in
   (`RvtDelta.Core`, compiles, bim-ootb branch `feat/rvtdelta-addin-core`): it runs inside the user's own licensed Revit at the user's command,
   with the EXACT-ID-ONLY rules of §RVT-ROUNDTRIP-B (B2 / B2a: refuse on a file-identity mismatch, skip an op whose target or expected value
   differs, never "find something similar", result file per op). **The add-in stays PARKED until the owner says so** (decision 4); this concept
   is the case that would un-park it: we still never touch the cloud, the user does, in Revit.
**Unknowns, MEASURED on the .NET partition with Revit, never assumed (W-RVT-LOCALCOPY a–e):**
a. Revit opens the RvtIO-edited DETACHED copy without errors or audit warnings, and shows the written value (the real-Revit proof the
   Linux checks cannot give).  b. Detach keeps every element's identity: UniqueId (and ElementId) of a sample of elements are equal in the
   cloud model and in the detached copy — the replay keys on them.  c. The add-in replays the change file on the cloud model: every op
   `applied`, the values equal the local copy's.  d. Sync with Central succeeds and a second user (or a fresh open) sees the value.
e. RED cases: a change file made from another model → refused whole (file identity); a target edited by someone else since the copy (expect ≠
   current) → that op skipped, reported. Until (a)–(e) are green the film says only what is proven: the refusal on the cloud file, the round
   trip on a local copy.

**Next, in order (each: spec → RED → build → witness → PR):**
1. **Part VIII gate, "A Bridge Too Far"** (FILM_REVIT_LONG_MARCH SERIES ROADMAP):
   a. the family-parameter rung in `modeller/family_flex.js`: a .rvt-opened door resizes from its REAL frame / rail widths (top of the
      ladder: author's parameters → sibling sizes → shape bands → convention → YELLOW); witness against the sibling type's own mesh;
   b. **PARTLY OPEN 2026-12-16 (MODELLER_MASTER §RVT-WRITE-NUMERIC RESULT + CORRECTION).** The first "0 of 136" was partly our setup
      (output in another folder). Fair re-sweep, output beside the source: **3 of 36 text edits accepted**; W-RVT-WRITE-NUM **GREEN** on one
      (RvtIO check, 183 / 183 pages, diff = only the planned element, value read back, rvt-rs: nothing moved). Still out of RvtIO's scope here:
      every wall HEIGHT (0 / 110), unverified classes, and elements stored several times ("more than one project record"). Owner said
      "Proceed" with route (1) upstream; a PR was judged not welcome yet (issue first per their CONTRIBUTING); the issue is POSTED with the
      owner's yes: **IOExtend/RvtIO#452** (follow-up to their #32). Watch it; a PR only once the maintainer agrees on the approach. *Earlier owner question, kept for the record:* with RvtIO writing nothing on our files
      today, which route carries the hand-back: (1) wait for / contribute RvtIO fixes upstream on the .NET partition (⚑ note in §MIGRATION),
      (2) extend our own page code (it already wrote one text value) to numbers, or (3) un-park the Revit add-in for these local files?
      *Original item:* **numeric parameter write-back through RvtIO** (decision 1): the change file's `set_param` ops → one RvtIO `SetParameters` batch on a
      COPY; proof = our checking re-open (pages, members, reader diff = only the planned elements) + RvtIO `--check`; idempotency: applying
      the same file again must refuse or change nothing (measure how RvtIO's save moves BasicFileInfo's increment first). The change-file
      writer gains `set_param` (map a Modeller `GEOM_PARAM` path to the Revit parameter id the .rvt itself names; no guessed names);
   c. the Modeller menu "Hand back to Revit" once (b) is green.
2. **Release the local instrument** (Windows / macOS / Linux binaries from a tag, SHA-256, README + the Vault dialog link the release); measure
   what each browser shows when the live https page calls 127.0.0.1:47800; then flip `?rvt=1` on by default (owner said "Proceed").
   **Windows (owner 2026-12-16: "Will our code runs on their windows machines?"):** by design yes (the Viewer / Modeller and the in-tab reader
   run in Chrome / Edge; the instrument builds for Windows; RvtIO is .NET, Windows is its home platform), but NOTHING is tested on Windows yet
   (the in-tab read was measured in Chromium on Linux; the instrument is built and witnessed on Linux only; RvtIO only ran here). The witness:
   a GitHub Actions `windows-latest` job builds the instrument and a self-contained RvtIO, opens a PUBLIC MIT .rvt (magnetar-io) in the
   instrument and in Chrome (W-RVT-OPEN / W-RVT-VAULT), writes one value with RvtIO into a copy and runs our checks on it. No private file goes
   to CI. The owner's Windows partition is the optional real-machine check afterwards.
3. **Upstream report to rvt-rs** (Discussion #982 asks for diagnostics; counts only, never a building or a value): ~~GlobalId off on 91 MEP
   segments~~ (DROPPED 2026-12-16: RvtIO computes the same GlobalIds, the difference is Revit's exporter, §RVT-READER-COMPARE); built-in Width / Height type parameters not exported; formulas not read; `rvt-elements` prints
   `m_constraintLevelIds` as its length only.
4. **4D, owned here (decision 2):** (a) a building-DB frame / scale gate: the referee found the pipeline accepts a DB whose placements disagree
   with its own .rvt without complaint (§Q.69), spec it with an IFC-only witness (decision 3); (b) the open referee questions (§Q.69: 53
   columns / beams with no elected support left undecided; cross-file duplicates such as one column drawn in two disciplines); (c) only if a
   measurement shows gain on a held-out building: a ".rvt" rung.
5. **A public film fixture** with a stated licence (the two MIT magnetar-io files are single-phase and nearly empty of 5D; Autodesk's samples
   have unclear terms: not for a film until the download page's own terms are read).

6. **Audit 2026-12-16 — related items that were not on this list:**
   a. **RvtIO as a second READER:** its full JSON names every parameter and its IFC export has a Revit-like profile; measure it against rvt-rs
      on the Modeller NO-GO classes (beam / member / conduit type names, hosted-family storeys) and on `m_constraintLevelIds` (rvt-rs prints only
      its length). If it closes them, the Modeller "Open .rvt" verdict may change. The browser keeps rvt-rs (WASM); RvtIO runs on this machine.
   b. **"Add types from a file"** (⛔ in SPEC_PALETTE_LIBRARY §3a): RvtIO reads and edits .rfa families: a candidate source for the user's own
      library (Part X gate).
   c. `docs/RvtWriteBack.md` says the engine is "an open decision": update it to decision 1 (and re-publish through the safe deploy).
   d. Film Part VIII storyboard: the crew now WRITES (RvtIO) and we CHECK; the comparison map's ".rvt write back" row and the gap chart's
      "Exchange with Revit" row name the engine when that work lands.
   e. Housekeeping: prune the clean, pushed `/tmp/wt-*` worktrees of this lane (`wt-rvt-extra`, `wt-rvtdelta`, `wt-4dref`, `wt-film-p7`) once
      their PRs are merged and nobody is inside them.

7. **Added 2026-12-16 (owner "Yes"):**
   a. ✅ **DONE 2026-12-16 (witness: MODELLER_MASTER §RVT-READER-COMPARE).** RvtIO matches 9,840 / 10,005 by GlobalId (rvt-rs 9,330), reads
      the valves / conduits / duct segments rvt-rs misses, type VALUE right on 9,827 (family prefix missing, recoverable from its own IFC on 9,824;
      Revit-exact 3), but writes IFC2X3, no storey for furniture (0 / 132) and peaks 3.4–9.3 GB (rvt-rs 0.3–1.1). The 91 "GlobalId off"
      segments: RvtIO gives the SAME GlobalIds → exporter-side, not an rvt-rs bug. Change file for RvtIO: ElementId + category, cross-checked by
      the GlobalId both readers compute. **Still open from this item:** column / wall level spans and `m_constraintLevelIds` (not measured
      yet), and the per-class "best reader" with a composed "Family:Type" scored to EXACT before the Open .rvt verdict moves.
      *Original item:* **Reader comparison on set 1** (before Part VIII's write-back): rvt-rs vs RvtIO, both against Revit's own IFC as the oracle — element
      ids, GlobalIds (rvt-rs's are off on 91 MEP segments), type names (the Modeller NO-GO classes: beams, members, conduits), storeys of hosted
      families, column / wall level spans. It decides how the change file names an element for RvtIO (B2a's GlobalId check was defined for the
      Revit add-in's `ExportUtils.GetExportId`) and whether the Modeller "Open .rvt" verdict changes.
   b. ✅ **DONE 2026-12-16 (witness W-RVTIO-NONET GREEN 4 / 4, §RVTIO-NONET below):** `scripts/rvt_bridge/rvtio_nonet.sh`.
      *Original item:* **The no-network wrapper for RvtIO:** every run goes through one script that sets `DOTNET_EnableDiagnostics=0` (no local socket either),
      runs under `strace -e trace=network`, logs a `§RVTIO_NONET` line (socket / connect count) and refuses to report success unless it is 0;
      plus the UPDATE RULE: before moving the RvtIO pin, re-read its source for network / process / native calls and its package licences
      (2026-12-16 baseline @14db78c: MIT; deps BouncyCastle MIT, SharpZipLib MIT, IOScene MIT, OpenMcdf MPL-2.0; no network code; 3 / 3
      traced runs: 0 inet sockets, 1 AF_UNIX diagnostics socket).
   c. ~~The add-in for cloud / workshared models~~ PARKED (decision 4, owner: do not touch the user's cloud).
   d. **Delivering the write step to users:** RvtIO runs on THIS machine today. The natural carrier is the local instrument users already
      install for big files (`tools/rvt-vault`), with RvtIO published self-contained (no separate .NET install), behind the same no-network
      wrapper (7b). Spec first: size per platform, how the page hands it the change file over 127.0.0.1, and the result file it returns.

**Open owner decisions:** Part VII v1 notes after viewing; none open on 1b (RvtIO#452 posted 2026-12-16).

**Standing note (owner 2026-12-16):** once on the .NET partition, contribute improvements UPSTREAM to RvtIO / rvt-rs, see
§MIGRATION ⚑ UPSTREAM CONTRIBUTIONS.

## §RVT-PARITY — SPEC 2026-12-16: full read + full write-back as a DENOMINATOR, with Revit feedback as DATA (owner decisions 8 + 9). Written before any code.
**Issue it closes:** "write-back works" has been claimed on one window's Mark. The Modeller logs ~40 kinds of edit (`GEOM_MOVE`, `GEOM_DELETE`, `GEOM_INSERT`,
`GEOM_PARAM`, `GEOM_ROTATE`, `GEOM_SCALE`, `GEOM_TYPE`, `GEOM_RETYPE`, `GEOM_LEVEL`, `GEOM_WALL`, `GEOM_SLAB`, … counted from `modeller/*.js` string literals
2026-12-16, a rough count: the authoritative list is the op registry the census reads); write-back reaches ONE (text parameters on ~3 classes). Parity is
stated as **X of N (edit kind × element class)** cells, N from the registry, never from a hand-picked example (the AD-LAYER LAW's rule, applied here).
### 1. Three layers, one direction of dependency (this is decision 9)
| layer | knows | never knows | files |
|---|---|---|---|
| ENGINES (mechanism) | how to write bytes: RvtIO (params), our page writer (`rvt_pages.py`), later a record writer; the add-in stays parked | whether an edit is *allowed* | `tools/rvt-vault` apply step, `scripts/rvt_bridge/` |
| CONTROL TABLE (policy, DATA) | for each cell: what has been PROVEN and by whom | how any engine works | `modeller/rvt_write_capability.json` (bim-ootb; one copy, read by the page AND the instrument) |
| CONSUMERS (UI, change-file builder, witnesses) | read the table and obey it | what any engine does | `modeller/rvt_delta.js`, the "Save back to Revit" menu, W-RVT-CAPABILITY |
**Rule:** feedback (Revit's, the BIM colleague's, a new RvtIO release) edits a ROW; if acting on it needs a code change, the layering is wrong: fix the layering,
not the code path. An engine returns facts per op; only the table decides whether an op is attempted.
### 2. The control table
One row per cell `(op_kind, element_class, revit_release, engine)`: `{status, evidence[], note, since}`. Status ladder (each rung needs its evidence, a witness
cannot claim a rung above its reach):
`untested` < `engine_refuses` (engine said no, its reason kept) < `two_reader_proven` (TODAY = W-RVT-WRITE-NUM's five checks: L1 + L3 + value read back; L2 and L4 are not built, so they do not count yet: when they land they are added as a stricter rung between this one and `revit_opened`, by editing the ladder in the table, §RESULT) < `revit_opened` (a person opened it in Revit:
record, see §4) ; side rung `revit_refused` (opened with a warning / repair / refusal): DEMOTES the cell below `two_reader_proven` until a new proof.
Header: `min_status_to_apply` (default `two_reader_proven`; the owner can raise it to `revit_opened` by editing one value), `engine_pins`, `schema_version`.
Consumers: an op whose cell is below the threshold goes to `not_applied_here` with reason `capability:<status>` and the row's `note` (YELLOW line in the UI);
a cell absent from the table = `untested` AND the witness says INCONCLUSIVE (a registry kind with no row is a hole, not a pass).
**Seed rows (all measured, no new claim):** `set_param Mark/Comments × Window` public file = `two_reader_proven` (§RVT-ROUNDTRIP-TOUR, W-RVT-APPLY GREEN);
Door / Wall / Furniture on the public file = `engine_refuses` (RvtIO's reasons); wall height = `engine_refuses` (0 of 110); `move`, `delete`, `insert` =
`engine_refuses` (`rvtio_unsupported`); everything else `untested`.
### 3. The proof ladder with NO Revit (decision 8) — what each rung can and cannot say
| rung | check | witness owner | says |
|---|---|---|---|
| L1 container | pages / seals / streams valid, RvtIO `save-as --check` | `w_rvt_pages_verify.py`, `rvtio_nonet.sh` | the file is well-formed |
| L2 record | re-decode of the written record equals what was written; every other record byte-equal | to build (one decoder per class: the READ side) | the write did what was planned |
| L3 element diff | rvt-rs element read: ONLY the planned elements differ (1 of 1,056 on the window case, 2026-12-16, key `parameter_id` / `source_element_id`) | W-RVT-WRITE-NUM (c, e) | nothing else moved |
| L4 IFC delta | IFC of source vs IFC of edited, two readers (rvt-ifc, RvtIO): only the planned entities' property / placement differ | to build | the edit shows in the interchange view |
| L5 decode oracle | our reader vs REVIT'S OWN IFC EXPORT of the source, per class (set 1 has both: §RVT-READER-COMPARE) | exists, per-class table | the class is read right BEFORE we trust a write of it |
| L6 Revit | a person opens the written file | feedback record, §4 | the ONLY rung that says Revit accepts it |
L1–L5 prove consistency between our implementations and Revit's own earlier output. **None of them proves Revit accepts the file; every result line says `revit=not_opened`.**
Fidelity measure (L4 / L5): per class, the share of elements whose GlobalId-matched properties are equal, reported with the denominator; INCONCLUSIVE when the class is empty.
### 4. Feedback intake (decision 9: data in, no code)
`modeller/rvt_feedback/<date>_<who>.json`, fields the checklist already asks for: `file_sha256`, `revit_release`, `opened_ok`, `dialog_text`, `mark_seen`,
`audit_messages`, `saveas_ok`, `notes`. A small script (`rvt_feedback_apply.py`) validates it against the table (the sha256 must belong to a written file
the table cites) and moves the cell's status: `opened_ok` true and no dialog → `revit_opened`; any warning / repair / refusal → `revit_refused` with the
text in `evidence`. It edits the table only. RED cases: a sha256 the table never cited → refused; a feedback that claims `opened_ok` with a non-empty `dialog_text` → refused as contradictory.
### 5. The READ side is the same pattern
`modeller/rvt_read_fidelity.json`: per class, the L5 measured fidelity and the verdict (`reads_right` / `partial` / `no_go`), from the existing comparison; the Modeller
"Open .rvt" and the writer both consult it (a class that reads `no_go` is never a write target). Updating it after a new reader release = re-running the measurement, not editing code.
### RESULT step 1 (2026-12-16) — W-RVT-CAPABILITY GREEN (bim-ootb #4062: `modeller/rvt_write_capability.json`, `modeller/rvt_capability.js`, `modeller/tests/witness_rvt_capability.js`)
`§W_RVT_CAPABILITY_VERDICT judged=12 fail=0 inconclusive=0 edit_kinds=42 revit=not_opened verdict=PASS` (log `~/.cache/rvt_bridge/runs/cap/witness.log`). The denominator is read from the
Modeller's own registries (history `OP_TYPES` 31, kernel `_WORKER_OPS` 20, fold cases 13) PLUS a literal scan of `modeller/*.js` (3 kinds named by none of them: `STR_REANCHOR`, `STR_RESPAN`,
`STR_SIGNAL`: a registry gap, now rows). **The number this lane reports from now on: `§RVT_PARITY kinds_with_an_applicable_cell=1/42`** (GEOM_PARAM on window Mark / Comments and wall Comments;
3 kinds `engine_refuses`: move, delete, insert through RvtIO; 38 `untested`). RED, in-process (R1–R5) and end to end on the real table (dropping GEOM_ROTATE + stripping one proof's evidence → exit 1,
`FAIL K3 holes=GEOM_ROTATE`, `FAIL K4`). Not yet wired into any consumer (step 2), so no behaviour changed.
### RESULT step 2 (2026-12-16) — consumers obey the table (bim-ootb #4063; +55 / −22, the `engine === 'rvtio'` filter deleted)
`RvtDelta.build` takes an injected `o.capability(q)`; a refused op is listed under `not_applied_here` with the table's `reason` (`capability:<status>`) and `note`. No table = no gate (the writer on its own, so the
add-in route's witnesses stay valid). The Modeller menu loads `rvt_capability.js` + `rvt_write_capability.json` and **fails closed**: no table, no write (`no_capability_table`).
Witnesses (logs `~/.cache/rvt_bridge/runs/cap/`): W-RVTDELTA-MAKE D13 gate, **D16 FEEDBACK-IS-DATA** (same builder and ops, ONE row moved to `revit_refused` → the set_param is listed `capability:revit_refused`), D17 no-table-no-gate;
W-RVT-HANDBACK-UI H1 / H2 PASS on the live Modeller + the instrument (the written file's sha256 `67c806a19af3…` is IDENTICAL to the file shared on 2026-12-16: RvtIO's write is deterministic), new RED NO-TABLE
(table unreadable → files 2→2, reason `no_capability_table`); W-RVT-CAPABILITY, W-RVT-PROP-EDIT, W-MANIFEST-ROUNDTRIP, W-PROOF-MAP PASS. `revit=not_opened`. Side finding: the Modeller's CI manifest
check wants every lazy module AND its JSON asset in `modeller/modules.json` with its owner spec (`prompts/RVT_LANE.md`), `?v=` = first 8 hex of the file's SHA-256 (`node scripts/bump.js`).
### RESULT step 3 (2026-12-16) — feedback is a record, W-RVT-FEEDBACK GREEN (bim-ootb #4064)
`§W_RVT_FEEDBACK_VERDICT judged=18 fail=0 verdict=PASS` (synthetic answers; `revit=not_opened`). **Refinement of §4:** the record's `dialog_kind` is one of `none|upgrade|warning|repair|error` (a newer Revit's *upgrade
prompt* is normal and is NOT a warning), `dialog_text` is the evidence, `mark_seen` is required when `opened_ok`. Rules: clean (opened, kind none/upgrade, no audit messages, Save As ok, Mark seen = Mark written)
→ the cited cell `revit_opened`; opened with warning / repair, audit messages, failed Save As, or the OLD value seen → `revit_refused`; refused outright (`contradictory` / `incomplete` / `schema` /
`unknown_file` / `cell_not_proven` / `already_applied`) → the table is left byte-equal. Only rows whose evidence cites the file's sha256 can move. **Tomorrow's procedure (no code change):** write the colleague's answers
as `modeller/rvt_feedback/<date>_bim_colleague.json` (reporter = a role, never a name) and run `node scripts/rvt_feedback_apply.js <record> --write` in bim-ootb; dry run first (the default). The shared test file is
cited by the Window Mark / 2024 cell (`file_sha256 67c806a19af3…`, expect Mark `W-01`, original `93`).
### FIRST L2 MEASUREMENT (2026-12-17, public 2024 file, counts only; probe was ad hoc: the witness is still to build) — what "track back in" really needs
- **The fixed element-record HEADER is invertible today.** rvt-rs documents the layout (`src/research/partition_element_records.rs`: ElementId `+0x00`, flags `+0x08`, category `+0x12`, container `+0x32`,
  placement kind `+0x42`, class tag `+0x4a`, bbox marker `+0x50`, bbox 6 × f64 `+0x58`; header = 0x88 = 136 bytes, every record the same length). Parse by those offsets and re-encode: **970 / 970 byte-equal**
  (86 elements have no record range: types / materials). Id, category and class tag equal the reader's decode on all of them.
- **But the reader's decoded `fields` are a PROJECTION, not the bytes.** `m_locationX/Y`, `m_bboxWidth/Depth` equal the header bbox's centre / extent on only **791 / 970** (X, Z and width only; with Y and depth: 568 / 970, corrected in the RESULT below): for the other 179 (walls and columns) the
  reader refines them from further structures (plan profiles, joins, cuts; `element_record_decoded`), and `m_source_*`, the cut-loop / filler-opening fields are computed, not stored. So an L2 over the decoder's
  OUTPUT can never be byte-exact; L2 must be defined on the raw layout, one structure at a time.
- **Consequence for a MOVE (hypothesis, to be measured by H2, not assumed):** editing the header bbox alone would not move a wall or column as Revit sees it, because the true placement / profile live in other
  structures the reader reads for those classes. What Revit changes on a real move is exactly what the increment-history study (§6 step 4) has to show first.
- **What a Revit verdict changes (owner question 2026-12-17):** OK → the Window Mark row becomes `revit_opened`; it licenses building the next write class on the same container layer and any public wording
  "opened in Revit". NOT OK → the row becomes `revit_refused` (written at no threshold), Revit's own text says which layer it objects to, and new write classes wait. Read-only work (L2, H1 / H2) does not.
### RESULT W-RVT-L2-HEADER (2026-12-17) — the first L2 witness: `scripts/rvt_bridge/w_rvt_l2_header.py FILE.rvt [OUTDIR]` (the reader tools run under strace; any socket = FAIL)
Judged on the RAW inflated stream bytes, per record: L2a encode-from-values equals the original documented bytes · L2b the layout equals the reader's id / category / class tag · L2c a bbox patch changes exactly the 48 bbox
bytes and re-parses · L2d coverage stated · RED: an encoder with a wrong offset is caught on every record. **Three files, all `PASS`, `revit=not_opened`, network_syscalls=0:**
| file | release marker | records judged | L2a | L2b (id equal / id sentinel / OTHER · category · class tag) | L2c | RED caught | reader location = header box |
|---|---|---|---|---|---|---|---|
| public Core Interior | 2024 | 970 | 970 | 970 / 0 / 0 · 970 · 970 | 970 | 970 | 568 (402 refined from other structures) |
| set 1 architecture (Revit 2025) | 2025 | 1,434 | 1,434 | 450 / 984 / 0 · 1,434 · 1,434 | 1,434 | 1,434 | 1,126 (308 refined) |
| set 1 structure (Revit 2025) | 2025 | 2,645 | 2,645 | 2,091 / 554 / 0 · 2,645 · 2,645 | 2,645 | 2,645 | 2,645 (0 refined) |
**Documented bytes: 86 of 136 per header; the other 50 are OPAQUE, kept verbatim, never claimed understood.** Findings the witness made (it first FAILED on the 2025 files, as it must when the layout is wrong):
1. **The record's own id slot holds the sentinel `0xffffffff` on 984 / 1,434 (architecture) and 554 / 2,645 (structure) 2025 records.** ~~The reader then takes the id from `Global/ElemTable`~~ **CORRECTED 2026-12-17 (rvt-rs source + W-RVT-L2-CHAIN L2f, 984 / 984 and 554 / 554): these are SECOND-PROLOGUE frames nested INSIDE another element's record; their id is the ENCLOSING record's id (the ElemTable only validates it).**  2. The offsets of the 2024 layout hold for 2025 (only the marker changes).
3. **Correction:** the first ad-hoc measurement said the reader's location equals the header box on 791 / 970; that checked X / Z / width only. With Y and depth it is **568 / 970** on the public file.
4. A patch of the header bbox is LOCAL (only its 48 bytes change) on every record: whether Revit then treats the element as moved is the H2 question, not answered here.
### RESULT W-RVT-H1-COPIES (2026-12-17) — Revit's own before / after pairs, header level: `scripts/rvt_bridge/w_rvt_h1_copies.py FILE.rvt [OUTDIR]` (counts only; reader tools under strace, 0 network syscalls)
Method: scan every inflated partition stream for the release's bbox marker, parse the 136-byte header (W-RVT-L2-HEADER's layout), group by header ElementId. **Valid only because the scan finds ALL of the reader's own records
(970 / 970, 1,434 / 1,434, 2,645 / 2,645) and a scan with another release's marker finds none (RED).** Records whose id slot is the sentinel (id in `Global/ElemTable`) cannot be grouped: counted, not judged.
| file | headers found (reader decoded) | elements with > 1 copy (copies) | id-sentinel, not grouped | pairs: header identical / differs | bbox changes: translation / resize | translations by distance |
|---|---|---|---|---|---|---|
| public (2024, one save) | 17,157 (970) | 1,269 (2,557) | 0 | 853 / 435 | 7 / 390 | all < 1 mm |
| set 1 architecture (2025) | 35,005 (1,434) | 1,161 (2,613) | 2,469 | 1,088 / 364 | 20 / 113 | 13 < 1 mm, 3 < 10 cm, 4 < 1 m |
| set 1 structure (2025) | 15,287 (2,645) | 2,621 (5,788) | 2,255 | 2,915 / 252 | 12 / 169 | 2 < 1 mm, 1 < 10 cm, 6 < 1 m, 3 >= 1 m |
**What it says (header level only; each point is a measured count, the reading is marked):**
1. **Every duplicate pair sits in DIFFERENT partition streams; same-stream duplicates: 0 in all three files.** The "increments" are across streams, and Revit's order of two copies is NOT known from the header, so
   no pair is called "older / newer". (RvtIO's "more than one project record" is this: 1,161 and 2,621 elements.)
2. **Most pairs have an IDENTICAL header** (75 % / 75 % / 92 %): an edit that leaves the header alone changed the body after it (parameters, reference lists): a parameter write does not touch the header.
3. **A header bbox change is usually a RESIZE, not a move**: pure translations are 7 / 20 / 12 against 390 / 113 / 169 resizes; sub-millimetre resizes (208 of 390 on the public file, one save) look like recomputation
   noise, not user edits. So a "move" is RARE in this evidence and its body-level signature is not yet seen.
4. **When the header bbox changes, the other header fields mostly stay the same** (e.g. structure: 10 of 12 translations change nothing else; flags change in the rest). The word at `+0x08` changes on its own in
   223 / 70 pairs: ~~a per-save state~~ **CORRECTED 2026-12-17: for a frame that starts a record it IS the record SIZE (W-RVT-L2-CHAIN L2e, 970 / 970 + 450 + 2,091): those pairs are an edit that made the record's body longer or shorter.**
5. **Limit, stated:** the header is only the first 136 bytes. Where Revit keeps an element's PLACEMENT and PROFILE (the reader refines walls / columns from them) is the body after the header; H2 at BODY level is the
   next measurement, and the ElemTable inversion (ids for the 2,469 / 2,255 sentinel records) is the prerequisite for seeing all the history. **No move write is justified by header evidence.**
### RESULT W-RVT-L2-CHAIN (2026-12-17) — the second L2 structure: the record CHAIN. `scripts/rvt_bridge/w_rvt_l2_chain.py FILE.rvt [OUTDIR]`; three files PASS, `revit=not_opened`, 0 network syscalls
Structure (rvt-rs `partition_record_chain`; measured, not assumed): a partition opens with element records back to back: **16-byte header [u64 ElementId, u32 SIZE, u16 release constant, 2 opaque] + body + 16-byte trailer
[8 opaque, u32 flags (0 or 0x01000000), u32 size ECHO]**; what follows the chain is loaded families' own documents. The chain covers 6.0 MB of 124 MB (public), 10.0 MB of 652 MB (architecture), 17.7 MB of 444 MB (structure).
| file | chain records | L2e size word = record size, id equal | L2f sentinel frame id = enclosing record id | L2g header + trailer encode equal (wrong-offset RED caught) | L2h resize simulation (RED: forgot echo breaks the walk) |
|---|---|---|---|---|---|
| public Core Interior | 21,797 | 970 / 970 | 0 / 0 | 21,797 / 21,797 (21,797) | 330 / 330 (165 / 165) |
| set 1 architecture | 50,289 | 450 / 450 | 984 / 984 | 50,289 / 50,289 (50,289) | 2,256 / 2,256 (1,128 / 1,128) |
| set 1 structure | 85,366 | 2,091 / 2,091 | 554 / 554 | 85,366 / 85,366 (85,366) | 5,472 / 5,472 (2,736 / 2,736) |
**What this changes (measured):** (1) the `+0x08` word of a record-starting frame is the record SIZE, so the earlier "flags" label and the "per-save state" reading in H1 were wrong (corrected inline above);
(2) a frame with the sentinel id is nested in an element's record and takes the ENCLOSING record's id, not the ElemTable's (corrected inline above); (3) the **in-stream arithmetic of a length-changing write is proven**:
grow or shrink any record's body, update the size word and the trailer echo, and the re-walked chain has the same records, ids and order, every other record byte-equal (shifted), the same end; forgetting the echo is caught
(the walk stops). **Scope, stated: this is inside ONE inflated stream. It does NOT prove the layers above:** the compressed members, the page seals and checksums of the stored stream (our page code handles these for a
same-length write), and any table that holds a record's OFFSET (the document increment table, Global tables): whether a length change survives those is the NEXT measurement, and only Revit can say it opens.
### RESULT W-RVT-OFFSET-REFS (2026-12-17) — does any other stream store a record's OFFSET? `scripts/rvt_bridge/w_rvt_offset_refs.py FILE.rvt [OUTDIR]`; three files, all `PASS`, `revit=not_opened`, 0 network syscalls
Question: a length change moves every later record of a partition; a stream that stores a record offset would go stale. Method: for each non-partition stream (Global/*, Formats/Latest, Contents), the number of DISTINCT u32 values equal to a
chain-record start offset (starts >= 300,000), against the same count for the starts shifted by +3, +16, -5 (a measured chance, not an assumed one). RED: a planted table of 200 true starts is flagged REFERENCES (200 hits vs controls 0 to 17),
200 non-starts are not. **Result: 8 / 8 streams CLEAN on the public file (24,925 starts), the architecture file (41,447) and the structure file (71,984): no u32 reference to a record start above chance.**
*A false positive caught and fixed on the way:* the first version counted occurrences and flagged the architecture file's `Global/DocumentIncrementTable` (178 hits, controls <= 23); all 178 were ONE value, 5,767,237 = the UTF-16 text "EX"
repeated in every entry, equal to a single record start by coincidence. The witness now counts distinct values; the lesson is recorded here because a repeated constant looks exactly like a table.
**Scope, stated:** u32-aligned absolute values only; NOT u64, unaligned, relative or compressed-coordinate offsets. "CLEAN" = no reference found, not "none exists".
### AD-HOC MEASUREMENT (not yet a witness) — the layer BELOW the chain: how a partition is stored (public file, `Partitions/46` and `/48`, page layer valid)
A stored partition = a 44-byte header + gzip members, each member followed by a 32-byte header of the next. In every member measured (695 / 695 and 139 / 139) the header word four from the end equals that member's own
**compressed length + 8**; the neighbouring words (518, 492, ... a count-like word; 122,664, ... a size-like word, both unexplained) and the constants 101 and 0 are not yet understood. **Each member inflates to ~128 KiB and the member boundaries are NOT
record boundaries (42 of 694 land on a record start): the chain is one continuous byte stream cut into windows.** Consequence (measured structure, not yet proven by a write): a length-changing edit in a record must (a) update the record's size word and
trailer echo (proven in-stream, W-RVT-L2-CHAIN), (b) re-slice and RE-COMPRESS every later member of that partition, (c) rewrite each affected member header (compressed length + 8, and the two unexplained words), (d) change the stored stream's length,
(e) re-seal the page layer (our page code does this for a same-length write) , and (f) leave the other streams alone (no offset references found, above). Even a SAME-length edit changes one member's compressed length, so (b) to (e) apply to it too
for the member it lives in: how RvtIO and our one-value proof handled this on a partition vs a Global stream is the next thing to read, before any numeric or length-changing write of ours.
### FINDING (source read, 2026-12-17, RvtIO @14db78c `src/RvtIO/Writing/PartitionStreamEditor.cs` + `Parsing/PartitionFraming.cs`; read, not run): the CONTAINER layers of a partition write are already built there
RvtIO's internal `PartitionStreamEditor.Apply(raw, tags, idWidth, edits, additions, removals)` replaces whole records (`PartitionRecordEdit(Block, Channel, Owner, Body)`), writes the `[size]...[size]` framing, recomputes the channel 102 / 103
Adler-32 checksums, emits the chain in 128 KB-bounded segments (`flags & 3`), keeps untouched blocks byte-for-byte, writes an EMPTY block signature on an edited block (its bytes are no longer signed by Revit), seals with the page codec and
VERIFIES (page parity, framing, every unedited record byte-equal) before returning. It also has owner REMOVAL and ADDITION internally (for its downgrade writer; removing an owner needs exactly one record in each channel 101 / 102 / 103).
**Public today: only `SaveAs`, `PagedStreamRewrite`, `PartitionRecordRewrite` and the parameter edits built on them.** What this means for the division of work:
1. **We do NOT rebuild the container** (member headers with their length words, re-slicing, re-compression, Adler-32, page seals): that duplicates ~600 lines RvtIO's author validated against real Revit. The ad-hoc member-header measurement above is therefore a
   cross-check of what they implement, not a build item; its two unexplained words are theirs to explain.
2. **What is OURS is the BODY SEMANTICS:** which bytes inside a record body ARE the placement, profile, parameters of an element. That is H2 at body level, and it is the input any move / delete / insert needs, whoever writes the container.
3. **Upstream candidate (e), for the owner's word before anything is posted:** ask IOExtend/RvtIO whether a public "replace this record body" operation (and later owner removal) could be exposed, with the body bytes supplied by the caller and their editor doing
   the framing, checksums, segments, seals and verification. Our contribution would be the body-layout witnesses. This keeps decision 1 (no fork; contribute upstream) and puts the risk where the real-Revit validation is.
Our W-RVT-L2-CHAIN records are their block-0 records (`[size]...[size]`, trailer echo); the mapping channel 101 / 102 / 103 <-> our header / trailer fields is NOT yet checked.
### RESULT W-RVT-H2-BODY + W-RVT-H2-LOCATE (2026-12-17) — what Revit's OWN moves look like in the record body (`scripts/rvt_bridge/w_rvt_h2_body.py`, `w_rvt_h2_locate.py`; counts only; set 1 Revit 2025; public file has no pair >= 1 mm)
Pairs = the same element in two partition streams, same bbox extent, centre shifted >= 1 mm (Revit's own translation). **Findings (measured):**
1. **On every judged pair the chain record differs ONLY in its header bbox (+0x58..+0x88): 19 / 19 (structure) and 3 / 3 (architecture); no other byte of the record changed.** 9 + 22 pairs found, 6 + 3 not judged because the two copies differ in SIZE (those moved with other changes).
   Wrong-shift control: 0 matches. So the header bbox is a CACHE that follows the element; it is not where the move is stored.
2. **Exact coordinate search cannot locate the real placement field:** the changed bbox coordinates occur 3 to 1,000+ times elsewhere in the partition (corner values are shared building coordinates), 0 unique hits on both sides in 22 + 9 pairs. Reported as
   "not discriminative", not as "absent".
3. **Source read (rvt-rs `element_record_plan_profiles.rs`): the reader builds sketched geometry (floor profiles) from the BOUNDING BOXES of separate sketch-line records joined by `owner_reference`, never from endpoints.** What the reader calls geometry is largely bbox-derived;
   Revit's own parametric source (wall location line, instance transform, sketch curves) is NOT located by anything we have measured.
**Consequence (decision-relevant, hypothesis marked):** (a) **editing the header bbox would write a cache, not a move; do not build it.** (b) Revit most likely REGENERATES the cache from its parametric source when it opens a file: unproven, only a Revit open can say.
(c) A geometry write (move / delete / insert) needs that parametric source located first (the next research, unbounded), OR the Revit side: the add-in (Revit API) or an upstream RvtIO operation. **The table's `GEOM_MOVE / GEOM_DELETE / GEOM_INSERT` rows stay `engine_refuses` / `untested`; no new row is justified.**
### RESULT W-RVT-H2-ALLREC (2026-12-17) — is the move stored in some OTHER record of the same stream pair? `scripts/rvt_bridge/w_rvt_h2_allrec.py FILE.rvt [OUTDIR]` (counts only; 8 private set-1 files, public file INCONCLUSIVE as it has no pair >= 1 mm; 0 network syscalls)
Over the files with pairs: **19 stream pairs, 76 moved elements** (centre shifted >= 1 mm, same extent), **1,088 records present in both streams of a pair: 1,045 unchanged or header-bbox-only, 6 body differs, 37 size differs.** A changed record that contains the moved element's id as a u32: **3 in total** (mean 0.00 / 0.00 / 0.00 / 0.41 per moved id against a control id's 0.00-0.55): no more than a control id. **So the move is not stored in a neighbouring record of the chain either.** Left: (a) the bytes OUTSIDE the record chain (RvtIO counts 22,114 keyed-block records "not project elements" and reads each element as a "wide record root block" with named fields: that decoder, not rvt-rs's chain, may be the one that holds Location), (b) Global/* streams and DocumentIncrementTable, which list each increment. **Next probe:** run RvtIO's own named-field walk on both copies of a moved element (its `--inspect` shows only the current copy: add the older stream by cutting the file at the earlier increment), diff the named fields.
### RESULT W-RVT-PLACEMENT-FOUND (2026-12-17) — WHERE THE POSITION LIVES: channel 102 of the element's own record, not the chain record we kept diffing (public file, counts only, 0 network syscalls)
**Why every earlier probe came back empty:** a partition stream holds THREE channels per element (RvtIO `PartitionFraming`: records `[owner][u32 extra if channel != 101][u32 size][body][u32 size]`, channels 101 / 102 / 103). rvt-rs's "chain record" (136-byte header + params, the thing W-RVT-H2-BODY / ALLREC compared) is channel 101. RvtIO's own schema walk covers all three channels exactly (`coverage`: project 101 / 102 / 103 = 28,560 / 28,560 / 28,560 records, 100.00 % exact; family 22,114 each). The element's real data, including its geometry in ABSOLUTE coordinates, is channel 102 (and 103). So "the move is not in the record body" was true of channel 101 only.
**Measured (cross-element correlation, no before/after pair needed; script `scratchpad/tools/corr3*.py`, to be committed as `w_rvt_placement.py`):** for every element of one class and one body size, a body offset p is a coordinate when `f64[p] - bbox_value` is constant across the elements (spread < 1e-6 ft) and `f64[p]` itself varies.
- **Column, 1115-byte layout, n = 92:** plan position (x, y) is stored FOUR times in channel 102: x at body offsets 229 / 500 / 838 / 1043, y at 237 / 508 / 846 / 1051, each equal to the header bbox CENTRE to < 3e-14 ft (z is level-based, no z copy). Larger column layouts (n = 46 and 24 and 16; bodies of 16-19 KB) store the footprint corners and z min / max as absolute coordinates dozens of times.
- **Door, n = 132:** z origin at body offset 494 equals bbox min z exactly; x / y are host-relative (not a plain copy of the bbox).
- **Window, n = 6 (stacked, same x / y):** (x, y, z) at body offsets 498 / 506 / 514 (size-1091 layout): z = level base (min z - 3.248 ft = the sill), so a window's height comes from its sill parameter, its plan position from the host.
**What this changes:** (1) a move is NOT one field; it is every absolute coordinate copy in channel 102 / 103 plus the header-bbox cache in channel 101; (2) the cache (channel 101) really is derived: it equals the channel-102 coordinates; (3) the earlier "do not build a header-bbox move" ruling stands, but the reason to build the move is now concrete: patch the coordinate copies and the cache together. (4) RvtIO's PUBLIC writer API already accepts this: `RvtWriter.Rewrite(source, output, new RvtWriteRequest { PartitionRecordEdits = [new RvtPartitionRecordEdit(PartitionNumber, Channel /*101..103*/, OwnerId, Body /*starts with the 2-byte class tag*/, Block: 0)] })` replaces one framed record body (container, gzip members, Adler-32 and page seals handled by RvtIO and verified): **the "replace record body" operation we thought had to be posted upstream is already in the library; no fork, no upstream request, a small console tool referencing RvtIO.dll is enough.**
**Order from here (spec → RED → build → witness → PR):** (a) `rvtmove` tool (C#, calls `RvtWriter.Rewrite`; refuses an element with more than one copy, as RvtIO does); (b) `w_rvt_move.py`: column XY move by (dx, dy): patch the 8 coordinate copies + header bbox, write, then FORMAT-GATE PASS, rvt-rs reads the new bbox = old + (dx, dy), RvtIO `--inspect` / IFC export places the column at the new position, and every other element is unchanged; RED = patch only the cache, the readers (RvtIO's body-derived export) must then DISAGREE with the cache; (c) generalise by schema: walk each record with the file's own class schema and shift every XYZ-typed point (not directions, not relative offsets); (d) delete and insert follow the same API (remove / add a record trio plus the ElemTable row: hardest, last).
### RESULT W-RVT-MOVE (2026-12-17) — a plan MOVE written without Revit: `scripts/rvt_bridge/w_rvt_move.py` + `scripts/rvt_bridge/rvtmove/` (C# console that calls RvtIO's PUBLIC `RvtWriter.Rewrite`; sandbox, NOT in the Modeller or Viewer yet; public file, counts only)
**What it does:** for a Column whose only records are the one 1115-byte channel-102 FamilyInstance record (92 of 256 columns in the public file), add (dx, dy) to the 4 + 4 absolute (x, y) copies in channel 102 and to the header bbox cache in channel 101, replace BOTH record bodies through RvtIO, then judge. Refuses (never skips) an element with more than one chain record, an own geometry record (channel 103 / larger 102), unequal x / y copy counts, or any network syscall. Build: `RVTIO_BIN=<RvtIO bin> dotnet build -c Release -o ~/.cache/rvt_bridge/rvtmove-bin` in `scripts/rvt_bridge/rvtmove` (needs the OpenMcdf / SharpZipLib / BouncyCastle package refs it already lists).
**Result, two columns, two different vectors (0 network syscalls): `§RVT_MOVE_VERDICT PASS`** — M2 format gate G1-G6 PASS; M3 rvt-rs reads the header bbox = old + (dx, dy) (z and extent unchanged, 1e-6 ft); M4 all 4 + 4 channel-102 coordinate copies equal the new position; M5 1056 / 1056 elements, 0 others with a changed parameter; M6 RvtIO's `--inspect` BBox moved by exactly (dx, dy) (`[160.5, 79.0 …] -> [162.5, 77.5 …]` for (+2.0, -1.5); `[23.0, 79.0 …] -> [19.75, 79.5 …]` for (-3.25, +0.5)). RED (patch ONLY the channel-101 cache): `§RVT_MOVE_RED PASS` = M4 False as required.
**⚠ HONEST LIMIT of the read-back proof (found by the RED run):** RvtIO's reported BBox moved in the CACHE-ONLY RED file too, and its IFC export is byte-identical between the source, the full move and the cache-only file (these columns export no placement). So **both independent readers (rvt-rs, RvtIO) read the channel-101 cache; neither reads the channel-102 body position.** The only check that the BODY moved is our own byte-level re-read (M4). The owner proof rule ("read back onto the canvas") is therefore met for the cache and NOT independently for the body. The body is the more likely truth (the cache equals the body's coordinates to < 3e-14 ft on 92 / 92 columns), but only Revit can say it regenerates the cache from the body: that is exactly the question the one final Revit test answers. M6 stays in the witness as a reader check, M4 as the body check; neither replaces the final test.
**Next:** (1) wire the Modeller's existing `move` change-file op (`modeller/rvt_delta.js`, `GEOM_MOVE`, vector in metres) to this writer through the control table (row `GEOM_MOVE / IfcColumn`: `applies, not Revit-checked`; every other class stays `engine_refuses` / `untested`); (2) widen: classes with own geometry (channel 103), z moves, doors / windows (host-relative); (3) delete / insert (record trio + ElemTable row); (4) the final Revit test of ONE file carrying every supported edit.
### RESULT §RVT-FINAL-TEST (2026-12-17) — everything inferable off-Revit is built; ONE final Revit visit, staged on the owner's USB (`FINAL_REVIT_VISIT\`, README.md inside; public MIT sample, counts only)
**Owner rule (2026-12-17): exhaust inference off-Revit first; Revit is then used only to TUNE offsets; one final visit; no `git push` from the Windows side; also search the Windows PC for other Revit files.** Built and checked here (each with its own witness line, 0 network syscalls):
| op / tool | what it proves | result |
|---|---|---|
| `w_rvt_move.py` | a plan move of a column (1115-byte layout, 92 of 256) = 4 + 4 copies in the FamilyInstance record + 1 + 1 in its 300-byte class-2111 (channel 103) record + header cache | **PASS** x3 columns, RED caught. **Defect found by my own read-back and fixed:** the first version missed the 5th x / y copy in the 300-byte record (old position left behind); `rvt_final_read.py` caught it (`old=1`), the mover now patches every record of the owner |
| `w_rvt_move_learn.py` | **learns the coordinate offsets from the file itself** (same class + same record-size signature = layout group; an offset is an axis coordinate when `value - bbox ref` is the same constant for >= 80 % of the group) and moves 3D | **Wall** (group 16): 19 x / 20 y / 20 z copies learned, move (-0.6, +1.3, 0) PASS (gate, every offset = old + d, cache, others unchanged). **Refuses, with the reason:** columns that carry their own geometry (groups 7 and 9): only z learned, x / y not absolute copies; doors: records span two partitions (RvtIO also refuses "more than one project record"). A hosted element (door in a wall) is NOT carried by moving its host: the writer moves ONE element |
| `rvt_final_build.py` | ONE file with every supported edit: 6 window Marks (one `edit-parameters` batch) + columns A, B, C moved (body + cache) + **control D** (body moved, header cache left OLD) + **control E** (cache moved, body left OLD) | gate PASS; read-back `A,B,C ACCEPTED (old=0 new=5)`, D body NEW / cache OLD, E body OLD / cache NEW, Marks 6 / 6 |
| `rvt_variants_build.py` | the same edit families as separate files so a refusal in Revit is attributable (02 moves, 03 controls, 04 window Marks, 05 column Marks, 06 wall move) | all gate PASS |
| `w_rvt_delete.py` | EXPERIMENTAL delete = drop the element's row from `Global/ElemTable` (`[u16 1411][u32 count][count x 40-byte rows, u64 id at row offset 20][24-byte tail]`) through RvtIO's public `RvtPagedStreamEdit` | identity rewrite round-trips (inflated payload equal), probe: gate PASS, rvt-rs 1056 -> 1055, id gone, others unchanged. **Whether Revit accepts it (and whether the increment table / `Global/Latest` counts must change too) is only answerable by the visit: file `07_delete_probe_EXPERIMENTAL`** |
| parameter sweep (same folder) | which other classes RvtIO writes | window Mark 6 / 6 and **column Mark (2 of 2)** accepted; Comments on columns "not verified for this family"; wall / door / room: "more than one project record" (several copies in the increment history); floor / pad: "cannot be written on this class" |
| **insert** | adding a new element | NOT built: the public writer replaces existing records only; no add / remove record operation |
| insert, second look (owner "why not now?") | could an INSERT reuse a leftover record? Idea: add an `ElemTable` row (a paged-stream edit works) for an id that already has records, and replace its record bodies with a clone | **No usable slot.** Public file: 22,485 ids have a channel-101 chain record, 154 of them have NO `ElemTable` row, and those 154 are small (193-241-byte) link / symbol records with no channel 102 / 103 record, so there is nothing to replace with a cloned body. A real insert needs an operation that ADDS a record (RvtIO has none: upstream request or the Revit-side add-in). Recorded, not built |
**What the visit decides** (decision table, read by `rvt_final_read.py` on Revit's re-save, layout independent: it counts doubles equal to the old / new position in every framed record of the owner; verified on Revit's 2026 re-save of the earlier file: the same 4 + 1 copy structure is kept, so the reader works on 2026 layouts): A-C ACCEPTED + D cache NEW + E cache OLD = Revit loads the BODY position and rebuilds the cache from it; A-C ACCEPTED + D cache OLD + E cache NEW = Revit keeps what we wrote, the cache is independent; A-C REVERTED = Revit ignores the body position (diff the two re-saves to tune the learned offsets). R2 (Revit's re-save of the UNTOUCHED file) is the baseline of what Revit changes by itself.
**Forensic leads recorded this session:** (1) RvtIO reads the change log only for ROUTING and IDENTITY (`Global/DocumentIncrementTable` = one row per save: partition, greatest episode, element counts; `Global/History` = episode GUIDs; per-element `m_lastModificationDate` in `Global/ElemTable`); it does not read what a save changed. (2) A Revit-made save (the architecture model's own `.0001` backup next to the model): 11 of 82 streams differ = one NEW partition appended, one partition shrunk, `ElemTable` 12 bytes (ten rows' last-modified episode +1), increment table / History / Latest updated; the 10 elements touched are byte-identical records MOVED to the new partition. (3) Our in-place edits touch ONE stream (`Partitions/N`) and leave `ElemTable` / increment table / History stale: Revit 2026 nevertheless opened the edited file (earlier verdict), so an in-place rewrite is tolerated. (4) Revit's journal records `Open`, `Save As`, `Quit` as replayable `Jrn.Command` / `Jrn.Data` lines: the visit's journal template is built from it (untested as a replay).
**Visit scope after the owner's last two rulings (2026-12-17):** (1) *"all ops necessary to prove we can do all ops and not break the RVT"*: the README now carries a table of the Modeller's 42 edit kinds with what the visit vouches for (set_param, move xy / z, delete probe, no-edit RvtIO rewrite `08`, wall xyz move `09`) and, for every other kind, the refusal reason (no add-record operation in RvtIO's public writer: insert and the shape-creating kinds; level set refused by RvtIO; rotate / mirror / scale / array / fillet / chamfer / cut / join / retype: fields not located). (2) *"leave it to the minimal for Revit: its opening log to say nothing is wrong. Is that a complete signal?"* **No.** A clean open only says Revit accepted the file; Revit can repair, regenerate or ignore an edit silently. The minimal complete signal = clean open log + Revit's own RE-SAVE read back by `rvt_final_read.py` (edits kept?) + the Audit pass, for the MAIN file and the untouched original (R1, R2, R1a, R2a mandatory); the variants are open-only and only needed to localise a refusal.
**"Fail here, not there" — the Modeller-style read of every written file (`w_rvt_modeller_read.py`, owner 2026-12-17):** RvtIO's compact-JSON export is the property set the Modeller imports. Each variant is exported (54,767 objects) and diffed object by object against the untouched sample; the diff must equal the EXPECTED set exactly. Result: MAIN = the 6 window Marks (93 / 1 / 2 / 3 / 4 / 5 → FIN-1 … FIN-6) + control D loses its computed Volume (RvtIO notices the body / cache disagreement); `02` moves A-C: 0 diffs (consistent moves leave every property intact); `03` controls: only D's Volume; `04` 6 Marks; `05` 2 column Marks; `06` / `09` wall moves: 0 diffs; `08` RvtIO no-edit rewrite: 0 diffs; baseline against itself 0 diffs; the deliberate wrong expectation FAILS as required. **Finding that the check surfaced:** `07` (delete probe) removes 3 objects, not 1 (the element + 2 dependent objects without an external id), so a delete drags derived objects out of the export. Positions are not in this property export: the wall move is read back by RvtIO's `--inspect` BBox (`06` delta (-0.6, +1.3, 0), `09` delta (-0.4, +0.9, +0.5): both exact). (The first Playwright route, opening the file through the Viewer's `?rvt=1` door headless, sat idle for 15 min and was abandoned: not a result.)
**More ops built (experimental, all gate PASS):** `w_rvt_retype.py` — GEOM_RETYPE: a door's type id sits in the body of BOTH partition copies; patched, **rvt-rs and RvtIO both read the new type, RED (no patch) reads the old one**: the first op with a real body-level read-back (file `10`). `w_rvt_flip.py` — GEOM_ROTATE, 180° only: across the 92 columns the only bytes separating the two orientations (81 / 11) are the sign bits at body offsets 607 / 615 / 623; flipping them reproduces a template column of the opposite orientation byte for byte (file `11`). A 90° turn is not inferable (only two orientations occur in the file).
**ARCHITECTURE NOTE (owner 2026-12-17: "should we be able to save in multiple formats? a connection method like JDBC? will we reuse all of Modeller and Viewer, no rewrite for RVT?")** — YES to all three, and it is already the design:
* The Modeller and Viewer work on the SQLite building DB (WHAT / HOW / WHERE), never on a `.rvt`. RVT is a DRIVER at the edge, like IFC: **read** (`.rvt` → DB through RvtIO, the Viewer's `?rvt=1` Open door) and **write** (DB changes → a copy of the `.rvt`). No Modeller or Viewer tool is rewritten for RVT; every edit tool (move, delete, set_param, retype, rotate …) stays as it is.
* The JDBC-like contract, three functions per format: `open(source) → DB rows`, `diff(DB, source-as-read) → change set` (`modeller/rvt_delta.js` is that for RVT: ops with the element's ElementId + GlobalId and its source file sha256), `apply(source copy, change set) → new file + report`. The format's CAPABILITY TABLE plays the role of JDBC's `DatabaseMetaData.supports…`: `modeller/rvt_write_capability.json` says per edit kind and class what this driver can land, with a refusal reason for the rest. An op a driver cannot land is NOT lost: it stays in the SQLite DB (and the change file's `not_applied_here` list) and can go to another format.
* Save as SQLite → reopen → save back as RVT works under two conditions: (1) **the carrier**: an RVT save-back is a PATCH onto the original `.rvt` (a standalone local copy); we do not author an `.rvt` from a DB alone (authoring stays in Revit; we assemble and hand off, project strategy), so the DB must keep each element's provenance (source sha256 + ElementId + GlobalId; `rvt_delta.js` already writes them) and the change set is always computed against the ORIGINAL read state, so save → reopen → save yields the same change set; (2) **units**: the Modeller DB is in metres with a georef offset, the writer takes feet (`dx_ft = dx_m / 0.3048`): the conversion belongs in the wiring step, not in the writer. IFC-origin DBs have no RVT carrier: they save to IFC / SQLite only.
* The sandbox tools (`w_rvt_move*.py`, `w_rvt_retype.py`, `w_rvt_flip.py`, `w_rvt_delete.py`, `rvtmove`) deliberately do NOT touch the SQLite DB: they are the `apply` step, proven on files first (separation of concerns). Wiring = the control-table rows + a small `apply` adapter behind the existing Save back to Revit; nothing in the DB schema changes.
**Open (left for the visit / later):** wiring `GEOM_MOVE` into the Modeller change file path (`modeller/rvt_delta.js` already emits `kind: 'move'` with `vector_m`; control-table row to add after the verdict); rotation; own-geometry columns and doors (host-relative); delete / insert.
### 6. Order (each: spec → RED → build → witness → PR)
1. ✅ **DONE 2026-12-16 (witness, see RESULT above)** **W-RVT-CAPABILITY + the table + seed rows** (bim-ootb): RED = a registry kind with no row → INCONCLUSIVE; a `two_reader_proven` row citing no GREEN log → WRONG.
2. ✅ **DONE 2026-12-16 (witness, bim-ootb #4063)** `rvt_delta.js` and the menu read the table instead of the hard-coded `rvtio_unsupported` / text-only rule (deletion budget: the special cases go).
3. ✅ **DONE 2026-12-16 (witness, bim-ootb #4064)** the feedback intake (written as `scripts/rvt_feedback_apply.js` + `applyFeedback` in `modeller/rvt_capability.js`, JS not Python: the table's other readers are JS).
4. **Increment-history study H1 / H2** (counts only; files saved by the team's licensed Revit, decision 6b): H1 = per file, how many elements hold more than one record copy;
   H2 = for those, which FIELD CLASSES differ between copies (placement / parameter / relationship / cached geometry). Question it answers: what Revit itself changes on an
   edit, learned from its own saves, before we write a move. Output: field-class counts, never values or names.
5. L2 per-class record round-trip (decode → encode → byte-equal on every record of the corpus): **moved up (owner 2026-12-16: *"if rvtio is giving us insight into rvt makeup, parsing it out, why can't we reverse track back in, now that we can compute its trailing checksum back?"*)**. The checksum is solved (page seals + record checksums: our page code wrote a same-length value two readers accept); what is not solved is the exact inverse of each class's field encoding and everything that points at the changed bytes (lengths, offsets, increment tables, re-cut compressed pages). L2 IS that inverse, proven per class on the corpus BEFORE any new write class, and its reach (which classes round-trip, which do not) becomes rows in the table. Then the L4 IFC-delta witness.
6. Only then: a class beyond RvtIO's scope (numbers, then move), each ending as a table row, each with `revit=not_opened` until a feedback record says otherwise.

## §RVT-FORMAT-GATE — SPEC 2026-12-17 (owner: "can there be a final format checking?"): ONE command that judges any .rvt we write, without Revit. Written before code.
**ISSUE IT EXPOSES:** after the first Revit verdict (one parameter edit accepted) the next question is "must Revit be opened for every further edit?". Most of what Revit could reject is FORMAT (seals, checksums, record framing, header, rewrite parity); that part can be judged by us. What it cannot judge is whether Revit accepts the MEANING of a record body (geometry). The gate says which of the two a PASS covers, and never claims the second.
**`scripts/rvt_bridge/w_rvt_format_gate.py FILE.rvt [--source SRC.rvt --planned ID[,ID…]] [OUTDIR]`; every layer runs, every layer prints its own `§RVT_GATE_<layer>` line, then ONE `§RVT_GATE_VERDICT`:**
| layer | judged by | PASS means |
|---|---|---|
| G1 pages | `w_rvt_pages_verify.py` | every checksum-paged stream valid, flipped-bit RED caught |
| G2 header | `w_rvt_l2_header.py` | every record header invertible (L2a-c), RED caught |
| G3 chain | `w_rvt_l2_chain.py` | record size word / trailer echo / resize arithmetic hold |
| G4 engine | RvtIO `save-as --check` through `rvtio_nonet.sh` | engine accepts the file, 0 network syscalls |
| G5 parity | RvtIO `save-as` with NO edit, SAME FOLDER as the source (cross-folder is refused, §RVT-LANE correction 2026-12-17) | every OLE stream byte-identical to the input |
| G6 readers | rvt-rs `rvt-elements` (+ RvtIO diff when `--source`) | element id set and per-element decode equal the source except the `--planned` ids; with no `--source`: the file reads, count > 0 |
**Verdict words:** `PASS` only when G1-G6 all judged and passed; `FAIL` if any layer judged and failed; `INCONCLUSIVE` if a layer could not run or judged nothing (zero records, tool missing, no network proof) — never PASS. **COVERS: format. DOES NOT COVER: Revit's acceptance of a record body (only Revit says that; the per-class `revit_opened` rows in `rvt_write_capability.json` are that evidence).** The verdict line prints `revit_calibration=<n classes opened>` so a reader sees how far Revit has ever vouched for what the gate passes.
**RED (the gate must be able to fail):** a copy with ONE byte flipped inside a paged stream must give `FAIL` at G1 and a non-PASS verdict; a copy with a record-header byte flipped must fail G2 or G3. A gate whose RED passes is broken.
**Witness runs recorded in this section: files = public original, our edited file, Revit's 2026 re-save; plus RED.**
**RESULT 2026-12-17 (`w_rvt_format_gate.py`, 0 network syscalls):** public original, our edited file and Revit's 2026 re-save each `§RVT_GATE_VERDICT PASS` (G1-G6 all PASS; G5 = 20 / 20, 20 / 20 and 13 / 13 streams identical). **RED:** one byte flipped inside the largest paged stream of a copy of the re-save → G1 FAIL, G4 FAIL, G5 FAIL, verdict not PASS (`§RVT_GATE_RED … G1_must_be_FAIL=True`). Finding while building it: G1 must run under plain `python3` (numpy), the others under `-I`; a verdict of `null` (tool did not run) is reported INCONCLUSIVE, never PASS, which is how the first run correctly refused to pass.
**OWNER PROOF RULE (2026-12-17, verbatim intent):** "no more Revit until all the off-Revit work is done, then ONE final test; the ability to read an edit back through RvtIO onto the canvas is good enough proof it works off Revit." So the proof ladder for every write is: gate PASS + RvtIO and rvt-rs read the edit back + the Modeller canvas shows it; every row stays `revit_unverified` (never `revit_opened`) until the single final Revit open, which is recorded as ONE feedback record per kind of edit.
**Risk the rule accepts, stated once:** the readers build geometry from the header bbox cache (§RVT-PARITY H2 finding 3). A move written ONLY into the cache would read back as moved on the canvas while Revit, which regenerates the cache from its own parametric source, could drop it on open. The final test is the arbiter; a refusal there goes into the control table as data (decision 9).


## §RVTIO-NONET — the no-network wrapper (item 7b) · SPEC 2026-12-16
Issue it closes: RvtIO is a third-party .NET program that reads (and will write) the team's private .rvt files; a run that opens
any socket is a possible leak, and today nothing would notice one. Every RvtIO run in this lane goes through ONE script:
`scripts/rvt_bridge/rvtio_nonet.sh <rvtio args...>`.
1. **Pin gate:** refuses (exit 90, `§RVTIO_PIN ... verdict=REFUSED`) unless the RvtIO source checkout HEAD is the pinned commit
   (`RVTIO_PIN`, today `14db78c`) and the binary is newer than that checkout (built from it). Moving the pin = the UPDATE RULE first.
2. **Environment:** `DOTNET_EnableDiagnostics=0` (removes the diagnostics IPC socket), `DOTNET_CLI_TELEMETRY_OPTOUT=1`,
   `DOTNET_ROOT=~/.dotnet`.
3. **Trace:** runs under `strace -f -e trace=socket,socketpair,connect,bind,sendto,execve`; the trace goes to a log next to the run.
4. **Verdict line** `§RVTIO_NONET exit=<rvtio exit> execve=<n> socket=<n> inet=<n> inet6=<n> unix=<n> netlink=<n> connect=<n> verdict=…`:
   PASS only when socket = socketpair = connect = 0 AND execve ≥ 1 (the trace saw the program start); **INCONCLUSIVE** when execve = 0
   (strace traced nothing: a vacuous 0) or strace is missing; **FAIL** on any socket. The script exits non-zero on FAIL / INCONCLUSIVE /
   REFUSED even when RvtIO itself succeeded, so a caller cannot mistake a leaking run for a good one. RvtIO's own exit code is reported.
5. **Witness W-RVTIO-NONET** (proves the wrapper can say WRONG, not only PASS): on a PUBLIC file (magnetar-io MIT), run `info` twice:
   (a) with `RVTIO_NONET_KEEP_DIAG=1` (diagnostics left ON) → expect FAIL with unix ≥ 1 (the baseline's AF_UNIX socket);
   (b) default → expect PASS with socket = 0; (c) a fake pin → expect REFUSED. All three must hold; any other outcome is RED.
Windows (migration): no strace there; the same verdict contract is kept by a firewall block + connection check (§MIGRATION).

**§RVTIO-NONET RESULT 2026-12-16 — W-RVTIO-NONET GREEN 4 / 4** (public file 2024_Core_Interior.rvt, magnetar-io MIT; log
`~/.cache/rvt_bridge/runs/nonet/w_rvtio_nonet.log`): diagnostics ON → `socket=1 unix=1 verdict=FAIL` (reproduces the baseline's one AF_UNIX
socket, so the wrapper can say WRONG); diagnostics OFF (the default) → `socket=0 connect=0 execve=1 verdict=PASS`, both for `info` and a full
read to JSON; a wrong pin → `§RVTIO_PIN … verdict=REFUSED`, RvtIO not started. From now on no RvtIO run in this lane counts unless its
`§RVTIO_NONET` line says PASS.

## §MIGRATION TO THE WINDOWS (.NET) PARTITION (owner 2026-12-16)
> *"At a planned time after clearing next session, we be switching Claude Code work to our .Net partition, where this lane's prompts/# shall
> be pulled to resume there. Thus all context must be recorded to allow smooth resume there without need to reboot back. It does have rvt
> there, so the handling mechanism work files here should be pushed for its pull. Advise what else before we reboot so not to forget any
> luggage. Or advise to update a USB that we can refer over."*

**Why a USB is needed:** the Windows partition is BitLocker-encrypted (Linux does not mount it) and Windows does not read this ext4 disk, so
nothing crosses except git and a carried folder. **Two halves:**
1. **Git (public):** this file and every section it maps to, all `scripts/rvt_bridge/` witnesses, the film builders, the docs. Pushed.
2. **The luggage (PRIVATE, USB or the owner's own Drive, never git):** staged by the Linux session at `~/rvt_luggage/` with its own
   README (setup order + what each item is): Claude's global CLAUDE.md, the memory folder and hooks (they live outside the repos); the no-LFS
   git guard and settings; a manifest (path, size, SHA-256) of the 16 .rvt files, the two set-1 building DBs and the Revit IFC export
   folders, so the Windows session finds the SAME files on its own disk by hash; 103 small run logs (the baselines); the trailer and Part VII
   films. Not carried: the 3 GB of dumps / IFCs (regenerate) and the 14 GB 4D caches (rebuild).

**Setup on Windows, in this order:**
1. The no-LFS settings FIRST (luggage `git/`), then clone bim-compiler (master) and bim-ootb (main), then install the guard hooks.
2. Claude Code: global CLAUDE.md + the memory folder into the new project's memory path + hooks (luggage README step 2). Then `resume rvt`.
3. Toolchains: Git + `gh auth login`; Python 3 with ifcopenshell, olefile, numpy, pillow; Node + `npm ci` (web-ifc, sql.js, puppeteer);
   Rust (rvt-rs); the .NET 10 SDK (RvtIO's `global.json` pins 10.0.100; it builds `-f net8.0` too); ffmpeg and mkdocs for films / docs.
   WSL2 is the easy way to run the bash scripts (`run_pair.sh`, the film `build.sh`, the hooks).
4. Rebuild the readers at the SAME pins: rvt-rs v0.29.0 @ `4980cbe` (github.com/DrunkOnJava/rvt-rs, `cargo build --locked --release`);
   RvtIO @ `14db78c` (github.com/IOExtend/RvtIO, formerly mahach666/RvtIO; `dotnet build src/RvtIO.Cli/RvtIO.Cli.csproj -c Release -f net8.0`).
   Same commits = the supply-chain reads already done still hold.
5. **Re-baseline before any new work (this is also the lane's first REAL Windows test, item 2):** W-RVT-PAGES-VERIFY on set 1 (423 paged
   streams valid across its 8 files), the page codec (9,662 / 9,662 non-last pages), RvtIO `save-as --check` on the A0 v2 copy (regenerate it
   with `scripts/rvt_bridge/a0/` first), and the 4D / 5D census on two files: every number must equal the luggage logs; a difference is a
   Windows finding, logged here, never silently re-baselined.

**⚑ UPSTREAM CONTRIBUTIONS, once on the .NET partition (owner 2026-12-16, verbatim: *"Make a note when we ready to contribute any
improvement to the repo once we switched to .Net"*).** On Windows we build and test RvtIO natively (its home platform) and, where Revit is on that
partition, can check an edited file in real Revit, which RvtIO's own write claims rest on. From then on, improvements we find go UPSTREAM as pull
requests to RvtIO (MIT; and to rvt-rs, Apache-2.0, for reader points), never as a fork (decision 1 stands: we pin, pull, and contribute).
Rules: one problem per PR, each with a public fixture or a synthetic test (never a team .rvt, a name, a path or a value; counts only, as in the
upstream report item 3); the boundary lines of decision 6 hold (observe only licensed / owned files; no Autodesk binary disassembled); credit
both ways. **Ready when:** the re-baseline (step 5 above) is green on Windows and RvtIO builds there from the pin with its own test suite passing.
**Candidates, all measured on Linux 2026-12-16 (MODELLER_MASTER §RVT-READER-COMPARE, §RVT-WRITE-NUMERIC):**
(a) the writer refuses any element whose record occurs more than once in the file (`ParameterWriter.cs:233`, files saved in increments;
fair sweep: 10 of 14 tries in the architecture file; issue DRAFTED as a follow-up to their #32): first ask upstream whether "current copy" resolution (the reader already has it,
`--resolve-current-copies` is its default) can be reused by the writer; (b) wall Unconnected Height / Top Offset refused on real walls
("no verified layout" / "dependencies not verified"); ~~(c) `missing-metadata`~~ (our setup: output in another folder; not an upstream point);
(d) IFC export: an IFC4 option, the type name as Revit writes it ("Family:Type"), a storey for furniture (0 / 132), the 26 plumbing terminals
not read. Each goes upstream as an issue first, a PR only where the maintainer agrees on the approach.

**Windows differences to handle, not to guess:** there is no `strace`: the no-network wrapper (7b) becomes a Windows Firewall outbound-block
rule for the reader binaries plus a connection check (`Get-NetTCPConnection` before / after), or the run moves into WSL; cache root
`%USERPROFILE%\.cache\rvt_bridge\`; private paths stay arguments only. If Revit is installed on that partition, the add-in becomes testable,
but it stays PARKED until the owner says otherwise.

**Before the reboot (the next Linux session's closeout checklist):** (1) every lane branch pushed (`git rev-list --count origin/<b>..<b>` = 0;
2026-12-16: all lane PRs merged except this file's last PR); (2) the SHARED checkouts hold uncommitted files from OTHER sessions (68 in
bim-compiler, 10 in bim-ootb at staging; listed in the luggage's `private/UNCOMMITTED_*.txt`): their owners commit and push them, or they
stay on the Linux disk; (3) re-stage the luggage if any log changed after 2026-12-16 (same command as the staging, recorded in the luggage
README), then copy `~/rvt_luggage/` to the USB and check its README opens; (4) note on the USB which Linux session staged it.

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
| rvt-rs vs RvtIO, one ruler, set 1 | MODELLER_MASTER §RVT-READER-COMPARE |
| the RvtIO no-network wrapper | §RVTIO-NONET (this file) |
| 4D / 5D data in .rvt | §RVT-4D5D-CENSUS; the referee: 4D_MODEL_INTEGRITY §Q.69 |
| the comparison map + the gap chart | MODELLER_MASTER §VS-REVIT (consolidated 2026-12-15); `scripts/film_long_march_roadmap/revit_gap_chart.py` |
| films | FILM_REVIT_LONG_MARCH: PART VII storyboard / build result, SERIES ROADMAP |
| guides | `docs/BIMUserGuide.md` (Open a Revit .rvt file), `docs/RvtWriteBack.md` |
| parity denominator, control table, feedback intake, proof ladder L1-L6 | §RVT-PARITY (this file) + its RESULT blocks (step 1-3, W-RVT-L2-HEADER, -L2-CHAIN, -OFFSET-REFS, -H1-COPIES, -H2-BODY / -H2-LOCATE, the RvtIO container FINDING) |

## Tools and caches (this machine)

- Reader: rvt-rs v0.29.0 @ 4980cbe, built from source, `~/.cache/rvt_bridge/src/rvt-rs/target/release/` (`rvt-ifc`, `rvt-elements`,
  `rvt-info`, `rvt-dump`, `rvt-write`). Supply-chain read done (no network code; runs logged under strace).
- RvtIO @ 14db78c (MIT), built from source with the .NET 10 SDK (`~/.dotnet`, 8 and 10 side by side):
  `~/.cache/rvt_bridge/src/RvtIO/src/RvtIO.Cli/bin/Release/net8.0/RvtIO.Cli` (`save-as <file> --check`). Network = one local socket only, and NONE through the wrapper: **run it only via
  `scripts/rvt_bridge/rvtio_nonet.sh`** (§RVTIO-NONET).
- Scripts (this repo, counts only): `scripts/rvt_bridge/` — `w_rvt_bridge.py`, `w_rvt_extra.py`, `w_rvt_expect.py`, `w_rvt_place.py`,
  `rvt_pages.py` (the ONE page-seal owner), `w_rvt_page_codec.py`, `w_rvt_pages_verify.py`, `w_rvt_a0_verify.py`, `a0/`,
  `w_rvt_4d5d_census.py`; `scripts/probe_4d_rvt_referee.py`.
- Private runs and file lists: `~/.cache/rvt_bridge/runs/` (`set1/`, `set2/`, `a0/`, `4d5d/files.txt`, `4dref/`, `params/`; 2026-12-17: `cap/`, `l2/`, `l2chain/`, `h1/`, `offrefs/`, `h2body/`, `h2loc/`), the shareable test files `~/.cache/rvt_bridge/share/` and `~/revit_open_test/`,
  public files `~/.cache/rvt_bridge/public/magnetar/`. Film sources: `~/.cache/film_vault/`.
- Credits in every guide and film that uses them: RvtIO (mahach666, MIT), reviter, rvt-rs (Apache-2.0).
