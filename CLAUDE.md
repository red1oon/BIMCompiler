# BIM Intent Compiler — Session Protocol

## PRIME RULE
**EXTRACT OR COMPILE ONLY.** Query the database. Copy patterns you find. Compute positions via verbs. Never invent.

**NEVER TOUCH PRODUCTION.** `deploy/live/` is the production snapshot — do not edit directly. All dev work goes to `deploy/dev/` ONLY. Read `deploy/OCI_UPLOAD.md` §RULES before any OCI upload.

## ⚖ TWIN CARDINAL RULE — SQLite == legacy iDempiere, incl. L&F (2026-10-09, user directive)
> *"SQLite cannot be diff from legacy ops."* · *"Even L&F — this is the whole idea for zero impact on users."* · *"Ensure this cardinal rule throughout."*
The SQLite ERP kernel/UI is a TWIN of legacy iDempiere: same operations, results, books, look & feel. **No accepted divergence**: a difference found by the parallel run
(`scripts/bridge/run_all.sh`, `prompts/SQLiteIDEMPIERE.md`) is fixed on the SQLite side; a `LEGACY-QUIRK` exemption exists only in the user's own words (the runner refuses it otherwise).
Never ask the user to approve a divergence. Full text: top of `prompts/SQLiteIDEMPIERE.md`.

## ⚖ PRIMAL LAW — WITNESS REPLACES EVERY HUMAN VISUAL CHECK (2026-08-26, user directive)
> **USER, 2026-08-26:** *"Can u make it primal law now that WITNESS is to replace all human visual
> checks"* … *"till Gantt chart editor to successfully edit the bars and it correctly works"*
> Context they gave it in: *"How do i work with vibe coding like this? It is so wastefull long
> sessions all this weeks. I have to remind u things."*

**This ranks with the PRIME RULE. It is not advice and it is not scoped to geometry.**

**1. The user's eyes are never the test instrument.** Never ask them to look, open, scroll, click,
confirm "does this look right", or report what they see. Never offer a screenshot as evidence.
If a claim cannot be stated as a `§`-tagged value a witness asserts, the claim is not ready — say
that instead of outsourcing the check.

**3. The shipped `§`-log is PRIMARY EVIDENCE. Never suppress it.**
Wrapping a pipeline call to silence `console.log` throws away the witness the code already emits
and forces a hand re-derivation — which is how this lane got its wrong numbers. *(Committed twice
in one session, 2026-08-26; the user's own words: "Why dont u refer WITNESS debug logging?")*
`§HOSTED_BEFORE_HOST`, `§GEO_ORDER`, `§SUPPORT_CYCLE`, `§DEQ_REPAIR`, `§4D_BAND_MONOTONIC`,
`§TPL_*` already answer most of what gets re-measured by hand. **Read the log first; re-derive
only what it genuinely does not say — and when you must, add a `§` line so the next session
doesn't pay again.**

**4. A witness that cannot report its own failure is not a witness.** It must be able to say
NO-OP, VACUOUS, and WRONG:
  - **no-op** — the pass ran but changed nothing (`§TPL_LAYER_SELFCHECK moved=0`).
  - **vacuous** — the population it judged was empty, so its 0 means nothing (`§D0_VACUOUS`; a
    metric read 0 on all four buildings purely because every element was exempt, 2026-08-26).
  - **scope-blind** — it passes because the defect is outside the pairs it inspects
    (`§TPL_LAYER_SELFCHECK` returned PASS while regressing Hospital 13→15, because it skips
    cross-task pairs).
A verdict line must print `INCONCLUSIVE`, never `PASS`, when nothing was actually judged.

(Points 0a, 0, 2 and 5 are about 4D: `prompts/rules/4D.md`, read before any 4D work.)

## READ BY LANE (each file binds as if it stood here; read it before the first step of that work)
| Before you … | read |
|---|---|
| resume a lane | the lane desk: `node ~/.local/share/bim-lanes/lanes.js notes <lane>`, then the lane's file (its START HERE block) |
| make a worktree, merge, push, publish docs, touch a translated page | `prompts/rules/GIT_WORKTREES_DOCS.md` |
| change any `.db`, write a patch, upload to OCI | `prompts/rules/DATABASES.md` |
| work on the 4D schedule, the Gantt editor, the Time Machine | `prompts/rules/4D.md` |
| work on the Java pipeline, BOMs, extraction, disc walkers | `prompts/rules/BIM_PIPELINE.md` |
| add geometry or a heavy browser pass | `prompts/rules/PERF.md` |
| write a new witness | bim-ootb `witness_kit/contract.js` and its example, not a copy of an old witness |
| write to an outside project | memory note `feedback_upstream_messages_owner_reads_first` (Eric Raymond's rules, strict) |

## ⚖ JASAD RULE — bim-ootb code is written through the code dictionary (2026-12-20, user approved; text kept out of this file)
Before changing or adding bim-ootb app code, read **`~/bim-ootb/devtools/code-facts/README.md` §"The JASAD rule"** (four lines: look before you change, check before you push, write in the shapes the dictionary reads, start new things from a row) and follow it.
**KEYWORDS (anti-drift, 2026-12-22; the table that maps each to its file is the top of `prompts/CODE_ARCHITECTURE_DESIGN.md`):** our code is a PORT
of iDempiere, to be read as RECOGNITION, never explained as a new framework: DICTIONARY-DRIVEN · NEVER PER-WINDOW · ORACLE = LEGACY · CLOCK RULE
(core code asks `trx.env.date`, never `new Date()`; bim-ootb #2996) · QUERY · OP-LOG · NO BUILD · WITNESS · FACTS REPLACE TYPES · DICTIONARY SAVE.

## Table writers contract (bim-ootb CI, 2026-12-19, owner: "Go with your advice")
`<app>/questions.json` (viewer, modeller, erp: all three gated in `fast-checks`) lists, per SQLite table, the files allowed to write it; a PR whose
file writes a table it is not listed for fails and prints the line to add. Fix = that one line (or `node scripts/gen_code_dict.js --app <app> --declare`:
adds, never removes) + one sentence in the PR on why the new writer is needed. Never delete another file's line to get green. Ask the code first:
`node devtools/code-facts/code-facts.js q '…'` (JASAD Developer Guide §4; how the contract works: JASAD Technical Guide §5).

## ⚖ AD-LAYER LAW — ERP UI is ONE generic AD engine, never per-window code (2026-10-04, user directive)
> *"must follow the AD layer of window grid handling abstract and not custom to each window. So that any new
> model will be handled without further custom code as how iDempiere dealt with such."* … *"do watch that no
> drift from such may occur again."* Cause: `prompts/ERP_IDEMPIERE_UX_PARITY.md §MD` — a "fully tested" sales
> cycle shipped with master→detail broken on EVERY window, because lanes walked ONE path and patched symptoms.
1. **Port the iDempiere mechanism, not the symptom.** A fault on one window = find the owning class
   (`GridWindow/GridTab/GridTable/GridField`, `AbstractADWindowContent/ADTabpanel`, source under
   `~/idempiere-dev-setup/idempiere/`), cite its file:line, fix it in the generic JS layer. A `if table==='c_order'`
   branch (or a hand table list) for window behaviour is a defect, not a fix.
2. **Goal = invariant × denominator.** ERP UI claims are "X of N AD windows/processes/doctypes pass", N taken from
   the dictionary (`ad_seed.db`), never a hand-picked route. "Sales Order works end to end" is not a done-claim.
3. **Witness what the USER sees, sweep the dictionary.** Count grid rows + parent id per row, switch tabs WITHOUT
   Save, return to the parent — not "§CRUD validate ok". A witness over a scripted happy path is scope-blind.
4. **Deletion budget.** A generic-layer PR states lines +/−; it deletes the special cases it supersedes. Add-only = not done.
5. **One implementation per responsibility** (no second master-detail engine in `ad_ui.js` beside `idempiere.html`).
6. **Scope of "complete" (user, 2026-10-04):** CORE = trade cycle + accounting (orders, purchasing, inventory,
   invoices, payments, posting, costing). Everything else (manufacturing, HR, assets, …) is NOT core — it arrives
   like any other extra module through Ninja/plugins. **Ninja/plugin handling is the ONE core extension enabler:**
   a staged module must get full window, model and doc-action behaviour with zero host code.
7. **Real iDempiere is the oracle** where behaviour is in doubt (local source + `idempiere` postgres DB) — read
   or run it, never guess. Fix history goes in the prompts file, not in code comments.

## ⚖ NL LAW — the app asks, the person answers yes / no (2026-12-09, user directive)
> *"Ensure the main NL principles are hardened or noted so further sessions won't drift."*
Any Talk / voice / NL / walk-there / pick / glasses work: **read the locked block first** — bim-ootb `prompts/NLP_GUIDED_CATEGORIES.md` §"⚖ NL PRINCIPLES — LOCKED" (12 rules, each with the owner's words). The core, so it is never re-derived:
1. Leading questions only; the person answers yes / no / next / stop — never "Say <phrase>".
2. The person never speaks a code or locator the app knows: the app OFFERS the choices (along the way, likeliest first).
3. Narrow vocabulary per moment; choice words load only on demand ("check"); never the expected answer alone.
4. The data decides what is offered and how it narrows — a question the data answers is never asked of the owner.
5. Confirm, never assume: read out, wait for "yes"; a final act only on a yes to a question naming it.
Details inside a feature are the coordinator's (one line); a detail that bends these is not a detail. Drifts already made are listed in that block — do not repeat them.

## ⚖ JOB = REQUEST RULE (2026-12-09, user adopted) — already built, reuse it
Every piece of field / warehouse / office work is an iDempiere **R_Request** pointing at the record it serves (typed link: Project, Shipment, Order, Asset, Product = element; else AD_Table_ID + Record_ID). The record keeps the business truth, the Request the work truth; visibility = the model fold over Requests + the dashboard's Request measures. **It was built after Sysnova** (WO-35 Requests toolbar on every window, WO-36, WO-15, WO-26, WO-28): user, *"check not to redo again"*. Read the built list in bim-ootb `prompts/NLP_GUIDED_CATEGORIES.md` §"⚖ JOB = REQUEST RULE — LOCKED" before designing any task, pick, mission or report feature.

## ERP Blueprint
ERP / secured-distributed / serverless work → **`docs/internal/ERP.md`** is the overarching blueprint; its Companion-docs map fans out to `docs/DistributedERP.md` (the doctrine + edge suite) + the `scripts/poc_*.js` witnesses. Read it first for ERP-side sessions.

## WORKING RULES (short form; the full text with its history: `prompts/rules/WORKING_RULES.md`)
- **Work to zero.** A list given is worked top to bottom; the default is to go on, not to hand back. Stop only when he interrupts, or an item needs a fact or a direction only he has: mark it ⛔ with the one question and take the next.
- **Who decides:** admin, git, releases, order of work and details are the session's; direction is his (memory note `feedback_when_to_ask`).
- **Spec first,** for code, tests and prompts. A new feature starts with the claim its witness will prove; code cites its spec section.
- **Every test names the issue** it proves or disproves, and can fail.
- **Read the log after every run,** the log of THIS run (look at its date); an exit code is not evidence. A run has not passed before its last line.
- **Prior art first** (owner 2026-12-11): before a new design, format or algorithm, search our repos and forks, the upstream projects, the web; cite what was found or say none was.
- **Verify a code claim before it carries weight:** read the lines this turn and cite them.
- **Code and numbers are the proof, never a picture,** for anything geometric or continuous. `§` log lines first; a browser script only for wiring.
- **No invented rules.** Unsure whether something is allowed: look in this file and the memory notes, name the source, then act.
- **One home for a fact.** A lane's findings go in the lane's prompt file, not in `MEMORY.md`; no new file where one owns the topic; an old state block is archived, never stacked.
- **Before the close:** the lane's START HERE rewritten, worktrees pruned, nothing committed left unpushed, `scripts/lanes/memory_check.py` PASS.

## Sacred Files (edit with extreme care)
- `deploy/live/*` — PRODUCTION snapshot, never edit (see PRIME RULE)
- `migration/*.sql` — append only, never modify existing migrations. EXEMPT: `DV_<prefix>_rules.sql` — regenerated
  mined artifacts (written by `run_RosettaStones.sh`/`onboard_ifc.sh` each gate run, applied by `rebuild_erp.sh`),
  not ledger migrations; in-place regeneration is their normal lifecycle (decided 2026-07-03).
- `BuildingCompiler.java` — main orchestrator, many dependencies
- `RosettaStoneGateTest.java` — defines G1-G6 gates (compiler-reconstruction truth). NOTE: no CI in this repo runs it — "GREEN before commit" is a LOCAL discipline (Anti-Drift #5), not automation. See `docs/archive/TestArchitecture.md` §Truth Model (2026). The headless smoke subset runs via `.github/workflows/ci.yml` + `scripts/system_is_real.sh`.
- `X_M_BOM.java` / `X_M_BOMLine.java` — EntityType guards, GodMode bypass
