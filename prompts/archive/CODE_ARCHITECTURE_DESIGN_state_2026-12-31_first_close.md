# ⚠ DO NOT REMOVE — SCOPE: history. The START HERE block of `prompts/CODE_ARCHITECTURE_DESIGN.md` as it stood on 2026-12-31 before the thirty-first session, word for word.

### ▶ 2026-12-31 CLOSE: START HERE

**▶ ORDER (owner agreed at the close, 2026-12-31). Agents are allowed on this resume** (*"You may use agents when resume JASAD after closing here"*): Sonnet, one or two at a time, the
brief says what they may NOT run.
1. **Films 11 and 12:** rebuild 12; make 11's quick-fix step pass, rewrite its words, shoot, build.
2. **Beta sub-lane** (`BETA_LANE.md`, last block; "resume Beta"): one agent. The documentation pass runs inside it: both read the same logs.
3. **Films 13 to 17.**

**Also owned by this lane since that day, each a brief and an agent when needed, not work to hold in one session:**
- **README lane** (`README_SUITE_LANE.md`).
- **Git, CI and nightly oversight** (*"to ensure sessions are more efficient, no redundancy"*): §CI-NEXT 3, 4, 6, 7; the same witnesses run at three gates; `jobq` counts jobs, not processors.
- **`prompts/` upkeep** (*"revise and remove redundancy, stale, while archiving long ones"*). Measured: bim-compiler 855 live files, 23 MB, 45 over 100 KB (top: `SQLiteIDEMPIERE.md` 900 KB,
  `4D_MODEL_INTEGRITY.md` 700 KB, `SHEET_FRONT_DOOR.md`, `VOCAB_MESSAGE_CATALOG.md`); bim-ootb 131, 5 MB, 13 over 100 KB (top: `DXF2BIM_MODELLER_LANE.md` 660 KB). Move history
  verbatim to `prompts/archive/<NAME>_<from>_to_<to>.md`, keep a short head (resume block, standing rules); cited headings stay findable; a lane with a live session: THE CONDUCTOR RULE, 2; delete nothing. `JASAD_ROADMAP.md` (450 KB) is ours: start there.

**The documentation pass, from the `README`s onwards** (owner, verbatim: *"wrap up close session so that new JASAD will also check
from README onwards that all documentation are well pruned, organised and readable. Such is done by reading each lane's logs rather than repeating what the lane has done in
testing and producing artifacts again. If in need of any artifact inform the lane prompt what to capture and where to keep such for JASAD to pick up from. This can be part
of a lane's task besides ensuring JASAD compliant markers"*).
- **Order:** bim-ootb `README.md`, BIMCompiler `README.md`, then the site's menu (`mkdocs.yml` nav), page by page. Judge: pruned, organised, readable, still true.
- **Evidence = the lanes' own logs, saved witness records, nightly and prompt files. Run nothing again, make no artifact a lane already makes.**
- **Missing an artifact** (a screenshot, a figure, a number, a film link): write into THAT lane's prompt file `§DOC-ARTIFACTS`: what to capture, the file and folder to keep it in,
  which page will use it. Pick it up from there.
- **Each lane's standing task** (say it in the lane's prompt when you pass it): keep those artifacts, and keep its JASAD markers: a witness prints a verdict line, has a `PROVES:`
  line, its table writers are declared, its `§` tags exist.
- **Done = committed locally**; push when the session wraps up; publish only on the owner's word. Publishing: see the trap below.
- **Modeller guide:** the Modeller session is rewriting `docs/ModellerGuide.md` (local branch `docs/modify-tab`): it is committed and held, and THIS lane now keeps
  it up (publishing needs `ALLOW_SHRINK=1` naming `ModellerGuide/index.html` and the owner's word; merge `origin/master` first), watching `MODELLER_MASTER.md` RESUME HERE (newest on `film/factory`), bim-ootb `prompts/SPEC_REVIT_LENS.md` §4f/§4g and `modeller/tools/revit_lens/state.json` (branch
  `feat/ribbon-modify-tab`); after any guide edit run `node modeller/tools/build_guide.js` in bim-ootb.
- **Publish trap:** the live site holds pages (`docs/course/`) that exist only on local `film/factory`. A publish from `master` is stopped by the guard. Until that branch is on
  master, publish from a sparse tree of `film/factory` + your files, `DRY_RUN=1` first, and tell the Modeller session (done this way 2026-12-31 for `BetaCheckSheet.md`).
- **Beta check sheet** `docs/BetaCheckSheet.md` is this lane's to keep from the logs; who owns each part: end of `BETA_LANE.md`. Never tick a row: a tick is a person's.
- **Waiting on the owner:** publish the Revit legal-table correction? (he approved the wording; the Modeller's rewrite holds it too) · say Alpha beside the README's Revit film link?

**Also done this session (detail: `JASAD_ROADMAP.md` §CI-NEXT, AA):** slow witnesses run at night (#4468, #2262) · silent witnesses counted and gated (#4471) · ratchet job
4 min 54 s → 2 min 6 s (#4474) · two `PROVES:` lines keep both (#4475) · **AA1 save move in the editor: pushed branch `feat/jasad-aa1-save-move`, NOT merged**, proven by
W-SAVE-MOVE and 20 rehearsal steps in the real VS Code; the quick-fix step did not finish, so prove it before the merge and run every witness that names `extension.js`.

**Films** (`FILM_IMMERSIVE_SOFTWARE.md`; all IDE first, roadmap AA): 12 "I don't know its name" built (103 s), 14 of 15 checks (one number word, fixed in the script, not rebuilt), not reviewed · 11 has a v1 in the old typed style; its
rows are moved to the editor commands, its words (`lesson11.py`) are not, and its rehearsal stops at the quick fix · 13 to 17 proposed, not scripted.

**Still open from §CI-NEXT:** 2 (fixing the silent witnesses belongs to their lanes), 3, 4, 6, 7 (jobq counts jobs, not processors), then §J6-NEXT. Read the night's `heavy:*` results first.

**Older: the CI session's hand-over, `JASAD_ROADMAP.md` §CI-NEXT** (witness / CI waste). **State 2026-12-31:** ✅ item 1 (slow witnesses to the night) · item 2: the count and the gate are in (V1), the fixing is left ·
✅ item 5 (ratchet job 4 min 54 s → 2 min 6 s). **Not started: 3, 4, 6, 7 (jobq counting), 8 = §J6-NEXT.** First read the night's `heavy:*` results in
`~/bim-ootb/logs/nightly.txt` (20 of the 23 have not run through the night runner yet).

