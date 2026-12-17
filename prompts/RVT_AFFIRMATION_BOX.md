# ⚠ DO NOT REMOVE — SPEC (not built): the one-time "licensed Revit user" affirmation box for every .rvt open and save
STATUS 2026-12-18: **wording B CHOSEN by the owner ("go with your advice"); BUILT in bim-ootb PR #4067 (branch feat/rvt-affirm), W-RVT-AFFIRM 13/0, breaks skip / nostore / runanyway each exit 1; the user guide paragraph is NOT written yet; i18n beyond English NOT done.**
SCOPE: a modal shown once per browser storage (it returns whenever the cache / site data is cleared) before BIM-OOTB reads or writes a Revit (.rvt) file. Spec only; to be merged into `prompts/RVT_LANE.md` as owner decision 10. Read the log after every run; a verdict that judged nothing is INCONCLUSIVE.
Owner request (2026-12-18, verbatim intent): one-time agreement box, whenever cache is cleared, stating the licensed-user affirmation, that a Revit file is for interoperability by licensed users only, no affiliation, not complicit in any contravention of US law governing commercial software, and the clean-room statement.

## 1. Where it triggers (one shared module, lazy-loaded, no eager weight)
- Viewer: the `?rvt=1` Open door (the .rvt route labelled "Revit file (trial)").
- Modeller: `window.__openRvt` (open) and Export > "Save back to Revit..." (save), and the local-instrument hand-back.
- Any future .rvt route calls the same function `RvtAffirm.ensure(context)` and proceeds only on `{ok:true}`.
- Not triggered for IFC or any other format.

## 2. Behaviour
1. `ensure()` reads `localStorage['bimootb_rvt_affirm_v1']`. Present and equal to the current text hash: return ok (no box).
2. Absent or text changed: show the modal (focus trapped, Esc = decline, keyboard operable, text selectable). Buttons: **I affirm** / **Cancel**.
3. I affirm: store `{v:1, textHash, at:<ISO time>}`; log `§RVT_AFFIRM state=affirmed`; continue the open or save.
4. Cancel: store nothing; log `§RVT_AFFIRM state=declined`; the open / save does NOT run; no file bytes are read.
5. Clearing site data / cache removes the key, so the box returns (this is the owner's "whenever cache is cleared"). It is a notice and a record in the user's own browser; nothing is sent anywhere.
6. The text is versioned: a changed text re-asks.

## 3. THE TEXT: owner's wording (A) and the record-accurate wording (B). DECIDED: B ships (owner 2026-12-18)
**A (owner, verbatim):** "Do you affirm that you are a licensed Revit user and your use of BIM-OOTB is not in contravention of its license agreement? a Revit file is only for interoperatability purpose by licensed Revit users. BIM-OOTB is not affiliated with any other project or software but do not wish to be complicit in any contravention of US Law governing commercial software. We did not reverse-engineer Autodesk but only clean room implement the file format rvt."
**Differences between A and the lane's own recorded decision 6 (RVT_LANE.md), the reason B exists:**
1. "its license agreement": whose? Say **Autodesk's license agreement for Revit**.
2. "not affiliated with any other project or software": the lane credits and uses RvtIO and rvt-rs (third-party clean-room readers), so "any other project" is not literally true. Say **not affiliated with Autodesk**, and credit the readers elsewhere (the guide).
3. "We did not reverse-engineer Autodesk but only clean room implement the file format": decision 6 records that our OWN work includes byte-level observation of files saved by a licensed Revit (the learned placement layouts, A0 comparisons) and calls this "reverse engineering, proceed under interoperability, the licensed user's prerogative". A user-facing sentence that says "we did not reverse-engineer" would contradict the owner's own record. What IS true and checkable are the three boundary lines: no Autodesk program is disassembled, no Autodesk SDK is used by the readers or the writer, and observation runs only on files of licensed users.
**B (proposed, consistent with decision 6):**
> **Revit file support: please confirm.**
> Do you affirm that you are a licensed Revit user, and that opening or saving a Revit file here is consistent with your Autodesk license agreement?
> Revit files are supported for interoperability by licensed Revit users only. BIM-OOTB is not affiliated with, endorsed by or sponsored by Autodesk, and contains no Autodesk code or SDK. No Autodesk program was disassembled: Revit file support is built from third-party clean-room readers and from observing files saved by licensed Revit users.
> We do not wish to be complicit in any contravention of US law governing commercial software.
> [ I affirm ]  [ Cancel ]
Secondary legal notes in the lane (w6) are NOT legal advice; the final wording is the owner's call, ideally with counsel.

## 4. Witness (spec first; W-RVT-AFFIRM; named issue: does the box really gate every .rvt route, exactly once per storage, and fail closed?)
| # | Check | Break that must FAIL |
|---|---|---|
| A1 | fresh storage: Viewer `?rvt=1` open -> modal shown, **no .rvt byte read until I affirm** (assert the reader was not called) | skip the gate |
| A2 | affirm -> key stored, open proceeds; a second open in the same storage shows NO modal | store nothing |
| A3 | Cancel -> nothing stored, open does not run, `§RVT_AFFIRM state=declined` | run the open anyway |
| A4 | clear storage -> the modal returns | persist elsewhere (IndexedDB) |
| A5 | Modeller open, and Save back, are gated by the same key (one affirmation covers both pages on the same origin) | ungated save |
| A6 | IFC open shows no modal | gate all formats |
| A7 | text hash change re-asks | ignore the hash |
| A8 | a11y: focus lands in the modal, Tab stays inside, Esc declines | n/a |
Data-level assertions only (DOM state, storage, call counts), software GL, no screenshots. Cost lines per the PERF BUDGET: the module is lazy, not on the boot path (boot-weight ratchet must hold); add it to the service-worker precache audit.

## 5. Build notes
Work in a `/tmp/wt-*` worktree off fresh `origin/main` (the shared checkout is edit-blocked); new shared module `common/rvt_affirm.js` + one i18n key block (English first, other languages follow the text decision); spec § first, witness second, then code; bump `sw.js` per the usual rules. Add the user-guide paragraph (the Modeller guide already has a legal-basis section: keep the two consistent). Not built until the owner picks A or B (section 3).
