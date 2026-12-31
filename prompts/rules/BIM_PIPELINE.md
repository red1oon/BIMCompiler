# ⚠ DO NOT REMOVE — the Java pipeline, BOM, extraction, disc walkers: read before that work
**These rules bind exactly as if they stood in `CLAUDE.md`.** Moved here word for word on 2026-12-31, so that a session loads them only for the work they are about. Where a dated fact is out of date, the line above it says so.

> **2026-12-31, stale paths:** `docs/WorkOrderGuide.md` is now `docs/archive/WorkOrderGuide.md`. bim-ootb is the source of the live apps; `deploy/dev` is only the old BIMCompiler sandbox.

## BOM PRINCIPLE
A BOM is a recipe: one parent, N children, each with a quantity. Each child can itself be a BOM — building → floor → room → furniture → leaf, recursively. Each level is atomic and self-contained. **Three Concerns never merge:** WHAT (Orders, Categories, Products), HOW (BOMs, AttributeSets, Validation), WHERE (output.db for 4D–8D downstream).


## Walker Doctrine (ANTI-DRIFT — read before ANY disc-walker / MEP-walk / rules-DB work)
**`docs/internal/WalkerDoctrine.md`** is the LOCKED core doc. The settled fundamentals (do NOT re-litigate or override): small/residential
buildings (SH/DX/**SC**) walk **`duplex_rules.db`** — they do NOT use Terminal rules in production; the walk axis is BUILDING-CLASS,
discipline is a `WHERE` column (never a per-building file). Terminal = the LOD400 reference + a BORROW source for disciplines ABSENT
from residential (e.g. FP/sprinkler) rendered as a SEPARATE class with LOD400-mesh priority — borrowing a discipline's measured rows,
NOT switching the building to Terminal rules. ⚠ `disc_walker.dwInit` DEFAULTS to `terminal_rules.db` (back-compat) — a residential
caller MUST pass `duplex_rules.db`. `§DWG` walks Terminal-on-small as a GENERALIZATION TEST, not the production path.


## Session Startup
0. Before reading `~/bim-ootb` as canon: `git -C ~/bim-ootb fetch origin && git -C ~/bim-ootb merge --ff-only origin/main`
   (clean tree only). A 21-commit-stale checkout made a review report SHIPPED code as missing (2026-06-12).
1. User states activity category (BOM/geometry | schema/ERP | IFC/extraction | SRS/spec | pipeline/debug) → read only matching [category] feedback files from MEMORY.md
2. Read PROGRESS.md §Current State (gate table, what's next)
3. Read `docs/WorkOrderGuide.md` §Invention Boundary + §Step 5-6 (pipeline flow)
4. Read the analysis doc for the building you're working on (`docs/{Building}Analysis.md`)
5. Read the Java interface of whatever you're modifying
6. Run `./scripts/run_RosettaStones.sh classify_{prefix}.yaml` to verify current state
7. Writing a new witness (`witness_*.js`)? Start from `bim-ootb/witness_kit/contract.js` + the worked
   example `bim-ootb/viewer/tests/witness_tm_schedule_output_of_truth.js` — not a copy-pasted old witness.
   (Doesn't fit every shape — pixel-diff/DOM-interaction witnesses are still hand-rolled; use judgment.)


## Watchdog Protocol (runs in same session after every coder task)
- Read the coder's `# DONE` appendix — every claim must have a `§` log line proving it. No log line = not done. Flag it.
- If log doesn't cover a claim — coder must add `_log()`, rerun, and produce the evidence before closing.
