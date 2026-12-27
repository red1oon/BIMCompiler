# ⚠ DO NOT REMOVE — THE SINGLE LANE: "BIM↔ERP 4D/5D twin — Zoom-Across coupling · Planned/Committed variance · shopfloor costing"
# This is the ONE act-from-here plan for the whole arc. It ABSORBS (kept only for deep detail/provenance):
#   prompts/GW_HOSPITAL_SHOWCASE_SPEC.md · prompts/TM_SHOPFLOOR_COSTING_SPEC.md · (ships record) prompts/ZOOM_ACROSS_SCOPE_SESSION.md
# PRIME RULE: EXTRACT/COMPILE ONLY. The cost taxonomy + resources + FK fabric are REAL in the seed; the ONLY
#   generated layer is a DOCUMENTED DETERMINISTIC variant (no random / no Date.now, fixed seed, 'generated' marker).
# DISCIPLINE every stage: spec-first · witness-led (each test NAMES its issue) · §-log FIRST (read the log, exit
#   code is not evidence) · money via site/bigdecimal.js · GO before deploy · sw bump + KEEP-BOTH precache.

## §THESIS
The BIM model, the schedule (4D), the cost (5D) and the what-if are all FOLDS of one signed op-log, so they can
never drift; and separate concerns (PP/Project/BIM/TM) stay LOOSELY COUPLED yet COHESIVE by ONE convention —
**Zoom Across, navigation by `_ID`/identity**. Time Machine is the surface that PLAYS the fold: scrub the 4D and
the 5D cost story walks with you. We turn a mocked variance into a true one, make it discoverable, generate the
missing 4D, then deepen to manufacturing-grade cost — each layer a peer linked by `_ID`, nothing tightly bound.

## §DOCTRINE (invariants across all stages)
1. **Zoom Across = the coupling fabric**, ONE gesture ("go to the related thing by `_ID`/identity"), three scopes:
   in-ERP (native btnZoomAcross, where-used by FK — LIVE) · cross-surface (red pill → Viewer/Modeller/TM — LIVE
   v1+v2) · cross-module (PP↔Project↔Resource↔Routing by existing `_ID` — spec'd). Adding a peer = make it
   reachable by `_ID`/identity, never a bespoke link.
2. **Variance = the Compiere/iDempiere `PlannedAmt`↔`CommittedAmt` pair** on C_Project/Phase/Task/Line — the single
   source of truth for COST. Two grains (line=BoQ rolls up to phase), one number.
3. **Read the twin, don't recompute.** Surfaces show the SAME stored figure, not a correlated re-derivation.
4. **Honest labels.** Cost Δ = "from records"; any date Δ that has no ERP column = "projected", never blurred.
5. **Invention boundary.** Sequence/dates/material come from extraction; only rate/split/setup ratios are the
   documented deterministic generator, carrying a 'generated' marker, byte-identical across runs.

## §STATE
- S12 ✅ BUILT 2026-12-02 — productivity line: Walk generated / flagged / you edited on the ledger line (see §S12).
- S11 ✅ BUILT 2026-12-02 — sealed Variation Order (see §S11).
- S10 ✅ BUILT + LIVE 2026-12-02 — the CHANGE LEDGER: session-total edits · cost · labour-days · gate RED/ORANGE on the Modeller history bar, click → S9 panel on all edited parts (see §S10).
- S7 ⬜ SPEC'D 2026-09-13, NOT BUILT — "when + what it costs on the thing itself": the persisted 4D window
  (`tasks`⋈`task_elements`, read via `schedule_read_4d.js`) beside S2's cost block in `#info-panel`, plus one
  extra line on the existing `hover_name.js` label and a data-gated pill toggle. Grain decided up front (date =
  element, cost = IFC class) — see S7 §S7-GRAIN. No pop-up-on-hover panel, by decision.
- S6 ✅ DONE/LIVE 2026-06-22 — ENGINE (PR #474 `feat/tm-whatif-s6`, viewer sw v694; W-WHATIF 13/13 whitebox on REAL
  990000): `viewer/whatif.js` schedule what-if = blue branch op on C_ProjectPhase, F-S ripple (SeqNo chain + preserved
  lag), commit/discard/accept reuse Blue Future. `erp/tests/whatif_witness.js`. + UI (PR #475 `feat/tm-whatif-ui`,
  viewer sw v695): `viewer/whatif_panel.js` floating "What-if schedule" panel — grey official F-S bars + per-phase
  −/+ slip steppers + blue downstream ripple bars + Accept(re-baseline+OPFS persist)/Discard; "What-if" btn in Find
  selection row. Playwright-verified (slip Super +21d→6 downstream re-fold, finish 2029-05-28→06-18, PV 64.7M→61.1M,
  BAC unchanged, accept re-baselines, 0 errors). proj_control.js UNTOUCHED. ALL math via window.WhatIf.
- LIVE: Zoom-Across v1+v2 (bim-ootb PR #439, erp sw v737 / viewer sw v673; W-ZOOM-ACROSS-SCOPE erp 8/8 + viewer
  6/6). Native btnZoomAcross where-used LIVE.
- WIP (branch `feat/tm-variance`, commit 6718146, worktree /tmp/wt-tmvar — may be held by another session, SYNC
  before touching): the ⚖ variance drawer EXISTS but RECOMPUTES both sides at runtime (planned `LABOR_RATES×days`,
  actual a hash variant) → only *correlates* with the records. The seed bake (`erp/tests/bake_gw_hospital_variance.js`)
  already persisted CommittedAmt into the records.

## §DATA (verified in erp/ad_seed.db, 2026-06-20 — the grounding; all EXTRACTED)
### ⚠⚠ THE HOSPITAL VARIANCE IS ALREADY BAKED — STOP RE-DISCOVERING IT. Check the right GRAIN before EVER saying "missing".
The GW Hospital Project Order (C_Project **990000**, `Value='Hospital'`) carries budget-vs-actual, baked by
`erp/tests/bake_gw_hospital_variance.js` (a prior session). Two sessions nearly shipped "it's absent" — it is NOT.
**Grain map (the single source of truth — also memory `project_hospital_twin_facts.md`):**
- **C_Project 990000** — `PlannedAmt 64,719,479` → `CommittedAmt 87,372,995` (**+35%**). ✅ pair present.
- **C_ProjectPhase** (6 real + 'Unsequenced'=0) — `PlannedAmt` + `CommittedAmt` BOTH populated. Superstructure
  `36,865,263 → 58,984,421` (**+60%** marquee); MEP-Rough-in **−3%**, Finishes **−11%** (honest MIXED signs). ✅
  Σ phase == project, to the rupiah.
- **C_ProjectTask** (13) — `CommittedAmt` present but **0** (their PlannedAmt=0; ignore for cost).
- **C_ProjectLine** (28, per IFC class via `M_Product.Value`) — `PlannedAmt` populated; **`CommittedAmt` NULL ON
  DISK *BY DESIGN*** — line commitment accrues from real docs (POs / C_ProjectIssue) = lane **S5**, NOT a gap.
  ⛔ Do NOT bake a pro-rata line committed (tried + REVERTED 2026-06-20; user veto: extract, don't invent). A
  line-scope cost panel folds line `PlannedAmt` + COMMITTED from `c_projectphase_id` → `C_ProjectPhase.CommittedAmt`
  (phase / control-account grain, labelled honestly).
- **C_Order / C_OrderLine** (Hospital PO) — **NOT on disk**; lives in browser **OPFS** (idb `ad_seed_v16`),
  unreachable from disk (see `prompts/BIM_ERP_ROUNDTRIP_RETHINK.md`).
Viewer reads it via fetch `../erp/ad_seed.db` → sql.js (the `navigate_find._ensureErpDb` / TM `_loadTwin` path).
- `M_CostElement` (9): Material / **Labor** / **Burden** / **Overhead** / Outside-Processing — the taxonomy.
- `S_Resource` (11 work-centers) + `S_ResourceType` (incl. "Work Center"). `injectGantt` (time_machine.js:2297)
  ALREADY tags every element {phase, resource, seq, start/end} — a live 4D generator.
- `PP_Order` (2): carries `C_Project_ID` (the PP↔Project link EXISTS), `S_Resource_ID`, `AD_Workflow_ID`,
  `qtybatchsize`, and **DateStartSchedule/Finish vs DateStart/Finish** (planned↔ACTUAL dates — C_Project lacks
  these). + `PP_Product_BOM` (7). ABSENT (seed-from-pattern or derive): AD_Workflow/AD_WF_Node, PP_Order_Node,
  PP_Cost_Collector, C_ProjectIssue, M_Product_Costing.
- Scrub sync today: `renderAtTime` redraws scene ✅ / gantt ✅ (hairline) / 5D dashboard ✅; variance drawer ✗
  (drawn on toggle only — the gap-close S1 owns).

# ═════════════════════════ STAGES (do top-to-bottom; each ✅/⛔; §-log first) ═════════════════════════

## S1 — MAKE VARIANCE TRUE  (smallest, makes the WIP honest; do FIRST)   [detail: GW spec §PC-COLLAPSE/§PC-SYNC-NOTE]
GOAL: the ⚖ drawer shows the twin's STORED numbers and tracks the scrub.
DO (viewer/time_machine.js): (a) `drawVariance` reads PlannedAmt/CommittedAmt from the twin (the `proj_claim.js`
read path; folded ERP db in OPFS via `bim_orders_overlay.js`) — DELETE the `LABOR_RATES×days` + hash recompute.
(b) add `if (_varVisible) drawVariance()` to `renderAtTime` + a cursor hairline on the var canvas + highlight the
phase under the cursor; tapping a phase row repositions the cursor (reciprocal).
WITNESS: **W-PC-TWIN-SOURCE** (§FALSIFIER: drawer total == `SELECT CommittedAmt FROM C_Project WHERE Value='Hospital'`
exactly, not correlated) · **W-PC-DRAWER** (phase-under-cursor highlights as it scrubs; tap-to-jump works).
✅ **S1 DONE (branch `feat/tm-variance-s1`, off fresh origin/main + cherry-picked WIP 6718146; W-PC-TWIN-SOURCE +
W-PC-DRAWER 13/13, `tests/test_tm_variance.js`):** `drawVariance` now READS the stored twin — new `_loadTwin()`
fetches `../erp/ad_seed.db` → sql.js → `C_Project`/`C_ProjectPhase` PlannedAmt/CommittedAmt (same lazy-fetch idiom
as `navigate_find._ensureErpDb`; read-only, db.close after); `_computeVariance` JOINS the stored cost to TM's gantt
phase windows (cost = records verbatim, windows = scrub axis). DELETED the `LABOR_RATES×days` (`_opCost`) + hash
(`_phaseVariant`/`_buildActualOps`/`_toggleWatchActual`/`_watchActual`) recompute. Drawer total == 87,372,995 to the
rupiah; honest mixed signs (Superstructure +60% marquee, MEP −3%, Finishes −11% — NOT a fabricated always-over).
`renderAtTime` redraws the drawer (hairline + phase-under-cursor highlight); tap a phase row → cursor jumps to its
window (`§TM_VARIANCE_JUMP`). Honest labels: cost "from records", schedule "planned baseline" (no actual-date column
till §S3). §-log `§TM_TWIN_LOADED`/`§TM_VARIANCE source=twin`. NOTE: populated-drawer Playwright shot deferred —
Hospital geometry lives in browser OPFS (unreachable from disk); whitebox §-log is the primary proof per project rule.

## S2 — MAKE IT DISCOVERABLE (the red-pill discovery loop)   [detail: GW spec §PC-FLOW]
GOAL: follow a cost number from the ledger to the moment in time it happened.
DO: 1. ERP Project line → ⋯ "Zoom Across" carries `&find=<ifc_class>` (LIVE). 2. Viewer: Find highlights + a
compact **IFC info panel** anchored to the selection shows IFC facts + **Planned RMxx→Committed RMyy (+z%)**
FOLDED from the twin (C_ProjectLine grain; whole-building for header scope). 3. Press TM → cursor JUMPS to the
scope's PHASE window (ifc_class→C_ProjectLine→c_projectphase_id→StartDate) → building rendered at that juncture;
user scrubs. 4. The ⚖ drawer (from S1) sits beside the 5D dashboard, coupled to the cursor.
WITNESS: **W-PC-PANEL** (panel folds twin's pair == stored line, marquee +60%) · **W-PC-JUNCTURE** (cursor lands
in the class's phase window; scene partially-built there) · **W-PC-HONEST** (cost Δ "from records", date Δ "projected").
✅ **S2 DONE (branch `feat/tm-variance-s1`; W-PC-PANEL + W-PC-JUNCTURE + W-PC-HONEST 17/17, `tests/test_zoom_cost_panel.js`):**
Zoom-Across `?find=<class>` lands → `navigate_find._foldClassTwin` reads the twin off `../erp/ad_seed.db` (reuses
`_ensureErpDb`) → `_showClassCost` fills the `#info-panel` `#info-cost` block: line `PlannedAmt` (line grain) + the
COMMITTED from its phase (`c_projectphase_id`→`C_ProjectPhase.CommittedAmt` — **per §DATA, line CommittedAmt is NULL
by design; fold from the phase/control-account grain, do NOT bake a line figure, that's S5**) + the whole-project
header pair. IfcBeam→Superstructure +60% marquee, IfcCovering→Finishes −11% (honest mixed). "⏱ View at this moment"
button → `window.tmJumpToPhase(phaseName)` (new in time_machine.js): lands the cursor at that phase's `_ops` window
start (scene partially-built) + opens the ⚖ drawer. Honest labels: cost "from records", phase grain stated, NO
fabricated actual date. §-log `§ZOOM-COST`/`§TM_JUNCTURE`. **Also (user ask):** the ⚖ drawer now only OFFERS itself
when the building has a twin — `#tm-var` button hidden unless `_loadTwin()` resolves a C_Project (`§TM_VAR_GATE`);
`_loadTwin` is building-aware (re-probes on building switch). Populated-drawer/panel Playwright shot deferred (Hospital
geometry in OPFS); whitebox §-log is the primary proof.

## S3 — REALTIME CROSS-TAB SCRUB + SCENE PINPOINT  (REFRAMED 2026-06-20 by user decree)
⚠ **The 4D ALREADY EXISTS — do NOT regenerate it.** `injectGantt` builds the timeline; `C_ProjectPhase` holds the
real dates. PP_Order routing / overhead costing (the e-Evolution Mfg plugin the user built to iDempiere) is the
LATER **S4** "Primavera/Navisworks-rival" dashboard (`TM_SHOPFLOOR_COSTING_SPEC.md`) — NOT this stage. Schedule
variance, when shown, is a **relative projection from the cost variance** (ratio r=Committed/Planned → slip =
planned-dur×(r−1)), labelled "projected from cost", never an invented actual date (ripple = S6).
GOAL (now): demonstrate the framework's two muscles — **(a) realtime cross-tab broadcast** + **(b) timeline scrub
that pinpoints the exact scene item the data is addressing**, with an overlay singling each addressed item out.
DO (viewer/time_machine.js): scrub → `Connect.publish('timeline',{cursor,frac,frontier,lead,building,surface})`
(the SAME bus the modeller already speaks) + `Connect.publish('selection',lead)` so an ERP/sibling tab lights the
record; PURE `_frontierAt(cursor)` = ops straddling the cursor (parked→last-finished fallback) drives a `#tm-pinpoint`
HUD callout; subscribe inbound `timeline` (viewer-sourced, same building, echo-guarded + throttled) → sibling viewer
tabs scrub in lockstep. ⚖ drawer already twin-gated (S2).
WITNESS: **W-TM-PINPOINT** (`_frontierAt` = the ops the cursor straddles; empty before start; last-finished fallback)
· **W-TM-BROADCAST** (publishes timeline+lead selection tagged surface=viewer; echo-guarded; throttled; inbound
sibling scrub applies, foreign surface/building ignored).
✅ **S3 DONE (branch `feat/tm-variance-s1`; W-TM-PINPOINT + W-TM-BROADCAST 11/11, `tests/test_tm_broadcast.js`):**
all of the above shipped; `renderAtTime` calls `_broadcastTimeline()`; sw v675→ (bumped at commit). §-log
`§TM_BROADCAST`/`§TM_TL_IN`/`§TM_PINPOINT`. Cross-tab visual demo (two tabs in lockstep, ERP record-light) is the
Playwright/manual leg — deferred with the rest (Hospital geom in OPFS); whitebox §-log is the primary proof.

## S4 — SHOPFLOOR COSTING  (cost elements + setup/batch)   [detail: TM_SHOPFLOOR spec §MODEL/§TM-AS-SHOPFLOOR]
GOAL: each operation's cost = real M_CostElement buckets (Material/Labor/Burden/Overhead/Setup) summing to its
PlannedAmt to the cent; setup is fixed per LOT (perElementSetup=setup/N), run=rate×N ("minimal items built
together" = the lot). TM plays it: setup spike → run accrual → overhead applied; 5D dashboard = the cost-element
STACKED S-curve; a batch's elements light together; variance drawer extends to element grain.
WITNESS: **W-SHOP-ELEMENTS** (buckets sum to PlannedAmt, map to real M_CostElement) · **W-SHOP-BATCH**
(perElementSetup==setup/N; double N halves per-unit setup) · **W-SHOP-SCURVE** (monotonic stacked accrual ends at
Planned/Committed) · **W-SHOP-DATES** (PP schedule-vs-actual = real op date variance) · **W-SHOP-SOURCE** (every id
resolves to a real seed row; generated values carry the marker).

## S5 / W0 — EARN THE ACTUAL  ✅ DONE 2026-06-22 (PR #492, branch lane/tm-w0-earn-actual, auto-merge armed SQUASH)
GOAL: CommittedAmt becomes a real fold of atomic per-cost-element rows (not PlannedAmt×factor). Then EVM
(PV/EV/AC→SPI/CPI) is honest, not seeded. WITNESS: **W-PC-EARN 8/8** (CommittedAmt == Σ atomic actuals; signs preserved).
SHIPPED: new `erp/tests/earn_gw_hospital_actual.js` pushes the per-PHASE variance anchor (C_ProjectPhase.CommittedAmt)
DOWN onto 64 atomic `PP_Order_Cost.CumulatedAmt` rows (∝ planned, largest-remainder ties), re-sources
C_Project.CommittedAmt = SUM(CumulatedAmt). RM 87,372,995 now EMERGES from 64 auditable rows (line-to-line AC).
Planned fold untouched (ΣCurrentCostPrice·Qty=64,719,479, S-curve holds); existing W-GW-HOSP-COSTVAR 7/7 unaffected;
idempotent; ad_seed.db not SW-precached → no sw bump. Drill: Superstructure Material 11.9M→19.1M = the overrun driver.
NEXT consumer = W1 W-EAC (forecast reads CumulatedAmt as real AC). ⚠ C_ProjectLine.CommittedAmt stays NULL (no clean
line↔order map; don't pro-rata, per standing memory).

### §W0-SOURCE-DECISION — RESOLVED 2026-06-22 (verified against the real seed bim-ootb/erp/ad_seed.db; canonical, the
### bim-compiler/build/erp/ad_seed.db is 0-bytes/empty — always read bim-ootb's).
**CHOSE (A) PP_Order_Cost — NOT (B) C_ProjectIssue.** Fold the actual from `PP_Order_Cost.CumulatedAmt` per
`M_CostElement`, at `PP_Order` grain, rolled to `C_Project` via `PP_Order.c_project_id`. Reasons (all extracted):
- **Zero schema invention.** PP_Order_Cost (64 rows) ALREADY carries planned (`CurrentCostPrice×CurrentQty`) AND the
  actual accumulator (`CumulatedAmt`) per element. iDempiere-native: CumulatedAmt = the shop-floor accrued actual.
  `C_ProjectIssue` does NOT exist as a table (nor PP_Cost_Collector) → option B = invent a whole table tree. Rejected.
- **Reuses proven S4 fold.** `_loadShopfloor` already sums these 64 rows → ΣCurrentCostPrice·Qty = 64,719,479 ==
  C_Project Hospital PlannedAmt (W-SHOP-SCURVE). The ACTUAL fold is the SAME join reading CumulatedAmt. M_CostElement
  taxonomy real & 4 active: Material 62.42M / Labor 1.55M / Burden 0.52M / Overhead 0.23M. 16 of 18 orders link to
  C_Project 990000 (2 stray = Landscape/Standard).
**THE NON-INVENT CRUX (what W0 actually builds):** today CumulatedAmt == planned EXACTLY (64.72M == 64.72M) → NO
variance lives at the atomic PP grain. The +35% (→ CommittedAmt 87,372,995) lives ONLY as the ×factor at C_Project,
and the REAL per-phase signs live at C_ProjectPhase (Super +60%, Architecture +10%, MEP-Final +7%, Substructure +6%,
MEP-Rough −3%, Finishes −11%). W0 = push those phase-grain signs DOWN onto the atomic PP_Order_Cost.CumulatedAmt rows
as a DOCUMENTED DETERMINISTIC variant (fixed seed, 'generated' marker, NO Date.now/random — same discipline as the
§ACTUAL date generator), then DELETE the ×factor in bake_gw_hospital_variance.js and let C_Project.CommittedAmt
EMERGE as SUM(CumulatedAmt). 87,372,995 must FALL OUT of the atomic sum, never be multiplied in. Invention boundary =
the per-order allocation only, and it is PINNED to reproduce the already-real phase signs → it stays a fold of
documented rows. W-PC-EARN §FALSIFIER: ΣCumulatedAmt(by phase) == C_ProjectPhase.CommittedAmt to the cent, and
Σ(all) == C_Project.CommittedAmt == 87,372,995 — with the ×factor line removed from the bake.

## S6 — WHAT-IF via BLUE FUTURE + (future) WH-ROUTING SCENE   ✅ DONE/LIVE 2026-06-22 (PR #474 engine + #475 UI)
> CLOSED — pending user sight. Engine `viewer/whatif.js` (W-WHATIF 13/13, sw v694) + UI `viewer/whatif_panel.js`
> (Playwright-verified, sw v695). ERPUserGuide §"What-if schedule" written (fig `docs/figs/whatif_ripple.png`).
> To RAISE BACK: the only deferred piece is the banked WH-ROUTING SCENE (a scene+data swap on the TM cursor engine —
> own card when reached, see FUTURE line below); the schedule what-if itself is complete. Also optional: `durDelta`
> steppers in the UI (engine already supports duration slips; UI ships start-slip only).
> [detail: GW spec §NEXT-STAGE-1 / TM_SHOPFLOOR §FUTURE]
GOAL (what-if): a schedule/item edit lands as a BLUE branch op → downstream re-folds in blue (finish+totals move)
beside official; accept=re-baseline, discard=drop. PREREQUISITE: a minimal finish-to-start DEPENDENCY model so a
slip RIPPLES (today phases are independent date ranges) — scope F-S only, NOT a full P6 network. Reuses Blue Future
(branch_id/foldBackGroup/acceptBranchUpTo). FUTURE (banked): TM engine is `cursor→{scene,activeSet,accrual}` — the
WH pick-route is a scene+data swap, own card when reached.
WITNESS: **W-WHATIF** (blue edit re-folds downstream in blue; accept re-baselines; discard restores; forward
variance = planned vs blue).

### §S6-SPEC — ARCHIVED (closed: resolved 2026-06-21, and the engine it specs has been LIVE since 2026-06-22)

> **ARCHIVED 2026-08-27 — moved out of this file, not deleted.** The pre-build, function-by-function contract for the F-S what-if engine — `ripple(phases, slips)` (the pure forward pass, lag preserved) · `readPhases(db, projectId, branchId)` · `scheduleWhatIf` · `commitSlip`/`discardSlip`/`acceptSlip` — plus its GROUNDING (the 7 C_ProjectPhase rows of C_Project 990000 are ALREADY a contiguous SeqNo-ordered F-S chain, so **"the minimal F-S model" = SeqNo order IS the chain, lag_i = start_i − end_{i-1}**: no new dependency table, no P6 network) and the W-WHATIF witness's four cases. **S6 shipped and is `✅ DONE/LIVE`** — bim-ootb PR #474 (engine `viewer/whatif.js`) + #475 (UI `viewer/whatif_panel.js`), W-WHATIF 13/13, sw v694/v695 — and the S6 stanza immediately above carries the live status and the one deferred piece (the banked WH-ROUTING SCENE). Zero citations of `§S6-SPEC` exist outside this file. Full text: `prompts/archive/TM_4D5D_VARIANCE_LANE_archived_2026-08-27.md`.

## S7 — WHEN IT GETS BUILT, ON THE THING ITSELF  (hover + `#info-panel` 4D block)   ⬜ SPEC ONLY
GOAL: answer "when does this get built, and what does it cost" **on the element the user is already
looking at** — no Gantt, no Find panel, no ERP tab, no Time Machine activation. S2 put the COST on the
selection; this stage puts the DATE beside it and makes both reachable by hover as well as click.
Idea + go-ahead: user, 2026-09-13 ("an icon in the pill where a panel pops up during hover any item in
the model, to show when they are likely to build and cost").

### §S7-GROUND (verified in bim-ootb `main` @ `fc7e4ac6`, 2026-09-13 — every surface already exists)
- **Hover surface: `viewer/hover_name.js`.** `pointermove` → rAF-throttled raycast → guid → `elements_meta`
  → one-line `#hover-name-label` (`pointer-events:none`). Armed by the Find-panel "hover name" checkbox /
  `'`. Its header records the budget trap it ALREADY solved: "raycast per pointermove is not free at 63k
  elements" — an earlier draft re-raycast on a perpetual rAF loop and was replaced. `_lastGuid` early-return
  means work happens once per TARGET CHANGE, not per frame.
- **Click surface: `#info-panel`** (`viewer/viewer.html:515`) — Class/Name/GUID/Building/Storey/Discipline/
  Material rows, then `#info-cost` (hidden, own top border), then `#snag-btn-row`.
- **Cost already lands there (S2).** `find_erp_push.js _showClassCost` → `_foldClassTwin(ifcClass)` reads
  `C_Project`/`C_ProjectLine`/`C_ProjectPhase` off `../erp/ad_seed.db`. It is NOT Zoom-Across-only:
  `navigate_find.js:4865` already calls `_showClassCost(ifcClass, 1, guid)` on a plain pinpoint pick
  (`:5188` on a scope). So the panel S7 extends is already wired to an ordinary click.
- **The date exists in TWO places; only one is right for a panel:**
  - `time_machine.js:9106 window.tmJumpToElement(guid)` (§360-IDENTITY) scans `_ops` for
    `output_guid === guid` and uses `op.end_ts`. It needs TM **active** with `_ops` loaded, and it *jumps*
    — it does not *read*. **NOT the source for S7.**
  - The **persisted schedule**: `tasks(task_id, name, schedule_start, schedule_finish, resource,
    total_float, is_critical, schedule_id, is_summary)` ⋈ `task_elements(task_id, guid)`, active schedule
    via `ScheduleAuthor.activeSchedule(db)`. Already read by `viewer/schedule_read_4d.js` (pure, DOM-free,
    node-testable, "computes NOTHING about when work happens"). **This is the source.**
- DOCTRINE FIT: §3 *read the twin, don't recompute* — the date is READ from the record `schedule_author.js`
  wrote. §4 *honest labels* — see §S7-GRAIN, which is the whole reason this stage has a grain section.

### §S7-GRAIN — DECIDED FIRST, BEFORE ANY CODE (user agreed 2026-09-13: ship at IFC-class grain)
The two halves of this panel do **not** share a grain, and that is the one thing that can make it lie.
- **Date = TASK grain. ⚠ CORRECTED 2026-09-13 BY MEASUREMENT — it is NOT element grain.** The first
  draft of this section claimed "this door is built 2027-04-12" is true of that door. It is not.
  `task_elements` maps a guid to a TASK, and the element inherits that task's window — so the answer is
  only ever as fine as the task grid, and the task grid is coarse:

  | producer | leaf tasks | what a task IS | Hospital reality |
  |---|---|---|---|
  | `materializeDefault` | **7-8** | one per PHASE | 63,415 elements over 7 windows; MEP Rough-in alone is **275 days** |
  | `materializeZones` + `opts.template` | **42** | phase × storey | 41 distinct windows; biggest task "MEP Rough-in — Level 3" holds **9,545 elements** |

  (Measured on `Hospital_extracted.db` 64,150 elements and the authored `Hospital_silent.db` respectively.)
  So the honest sentence is **"this door is in *MEP Rough-in — Level 3*, 2026-03-20 → 2026-04-28"**, never
  "this door is built on the 12th". Say the task's NAME beside its window — the name is what makes the
  coarseness legible instead of misleading.
- **⇒ INJECTION MUST USE THE ZONE/TEMPLATE PATH, not `materializeDefault`.** 7 phase windows would answer
  "when is this built?" with "sometime inside this 275-day phase", which is not worth a panel. This is a
  correction to §S7-INJECT's mechanism, not a new requirement — see the note there.
- **Cost = IFC-CLASS grain, NOT element.** `_foldClassTwin` joins `M_Product.Value = ifcClass` →
  `C_ProjectLine.PlannedAmt` is the whole class's line, and per §DATA the line `CommittedAmt` is NULL by
  design so the committed side folds from the PHASE. Hovering one door shows what **all 254 IfcDoor** cost.
- **RULE (load-bearing, not cosmetic):** the cost row must NAME its grain inline — the class and its match
  count — and must never render a bare money string next to the element's own name, where it reads as this
  element's price. Reuse S2's existing "from records" honesty label; add the count.
- **Per-element cost is explicitly OUT of S7.** It needs guid-grain pricing (`navigate_find` `selectionPriced`)
  plus the per-line precision already logged as a follow-up in `FIND_OPENLINK_EXISTING_ORDERLINE.md`
  ("Slice-1 grain = project-level"). Do not sneak it in; it is a separate, larger stage.

### §S7-DATA-REALITY — MEASURED 2026-09-13, BEFORE ANY CODE. Read this before promising a demo.
**No PUBLISHED building carries a persisted schedule.** Counted directly over `~/bim-ootb/buildings/*.db`:

| DB | `schedules` | `tasks` | `task_elements` |
|---|---|---|---|
| `Hospital_silent.db` | 1 | 42 | 63,415 |
| `HHS_Office_Federated_silent.db` | 1 | 21 | 6,880 |
| every `*_extracted.db` / `*_meta.db` / `*_geo.db` | **0** | 0 | 0 |
| `Terminal*`, `LTU_AHouse*`, `warehouse_gardenworld` | — | *no 4D tables at all* | — |

Both DBs that DO have one are symlinks into `~/Downloads` and per [[bim-ootb-clone-readiness-oci]] the
`_silent` DBs are **not published**. The only runtime writer of a `schedules`/`tasks` row is the ✎ Author
wizard (`schedule_author_ui.js` → `ScheduleAuthor.materializeDefault` → `persistDb`) — a deliberate user
action. `Duplex_meta.db` is 0 bytes in the shared checkout (known data problem, not a code defect).

**CONSEQUENCE, stated plainly so no one demos into it:** on a freshly loaded published building, hovering
or clicking an element yields **nothing** from S7 until a schedule exists. S7 is not a
load-the-page-and-wow feature on today's published data; it is a wow the moment a schedule exists.
↳ **RESOLVED by user decision the same day — see §S7-INJECT**: materialize one, once, on the fly, instead
of requiring the user to find ✎ Author. The gate messaging below still stands for the cases injection
refuses (a captured or baselined schedule) and for the window before injection completes.

**WHAT THIS CHANGES IN THE DESIGN — one thing, and it is not the data source.** Do NOT switch the source to
the Time Machine's runtime `_ops` to paper over this: that needs TM activated, which defeats the entire
point of putting the answer on the element. Instead the GATE MUST SAY WHY IT IS EMPTY. `§S7-DO` item 4's
data-gate hides the pill when there is no schedule; the panel block, when the pill IS on and the lookup
misses, states the reason — "no schedule authored yet — ✎ Author" — rather than rendering blank. An empty
row that looks broken is worse than an absent one; a row that names its own precondition is neither.

**THE REAL FOLLOW-UP (out of S7's scope, do not fold it in):** decide whether the published building DBs
should ship WITH a baked default schedule. That is a publishing/bake decision with its own size and its own
lane — it is not a UI stage, and S7 must not grow into it. §S7-INJECT makes it OPTIONAL rather than
required (every client materializes its own on first use); baking it at publish time would still save every
user that one pass, which is why this stays on the list.

### §S7-INJECT — USER DECISION 2026-09-13: materialize the schedule ONCE, on the fly
User: *"Persisting schedule can be injected one time on the fly for the user convenience."* This resolves
§S7-DATA-REALITY's consequence — the user does not have to know what ✎ Author is before S7 works.

**MECHANISM — not new machinery.** It is the SAME call the ✎ Author wizard already makes
(`schedule_author_ui.js:293`): `ScheduleAuthor.materializeDefault(db, rules, { start: '2026-01-01',
laborRates, blank: false })` then `persistDb(db, DB_URL, opts)`, which writes back to the shared
IndexedDB/OPFS building cache (§SE-6), so "one time" genuinely survives a reload.

**NEVER OVERWRITE — the guard is already written.** Inject ONLY when `ScheduleAuthor.activeSchedule(db)`
returns `null`. That function already reports `captured` / `hasBaseline` / `safeToRegen`, and its header
states the rule this must honour: a captured (imported) schedule "must not be auto-touched, full stop",
and once the user has set a baseline the schedule "is their edited product and must not be silently
discarded". An auto-injection that ignores any of those is a data-loss bug, not a convenience.

**DETERMINISM.** Keep `start: '2026-01-01'` as a literal. Never `Date.now()` — the same run must produce
byte-identical dates (Prime Directive; the lane's PRIME RULE on the one generated layer).

**HONESTY — and the marker is NOT where you would first reach for it.** Checked 2026-09-13:
- All three writers (`schedule_author.js:1118/1645/1943`) name the row `'Authored Schedule…'` under
  `schedule_id = 'SCH_AUTHORED'` — confirmed in both `_silent` DBs. So today an auto-injected schedule
  would be **indistinguishable** from one the user authored by hand.
- `schedules.display_authored` is **NOT** a provenance flag — it gates `materializeZones`' display-remap
  spacing (`time_machine.js:5402`, §TM_REVEAL_TILED / §CAP_RESCALE_SKIP). Do not repurpose it.
- `schedules.gen_version` is a regeneration epoch (§GANTT_SCHEDULE_STALE), not provenance either.
- The `schedule_id` **must stay `'SCH_AUTHORED'`**: `activeSchedule` defines `authored` as exactly that
  string, so any other id reads as `captured` — the one state the code must never auto-touch.
⇒ **Provenance goes in `schedules.name`**: `'Default Programme (auto-generated)'` against the wizard's
`'Authored Schedule (4D template)'`. `#info-4d` labels from that name, so a generated default never reads
as the project's committed programme. This is §DOCTRINE 4 (honest labels) and the PRIME RULE's
"'generated' marker", satisfied with one string and no schema change.

**⚠ WHICH PRODUCER — CORRECTED, see §S7-GRAIN.** Inject via `materializeZones(db, rules, {template, …})`
(the `_writeTemplateSchedule` path, `schedule_author.js:1575`), **not** `materializeDefault`.
`materializeDefault` emits 7-8 PHASE-grain leaf tasks, which answers "when is this built?" with "somewhere
in this 275-day phase". The template path emits 42 phase×storey tasks on the same building — still coarse,
but legible. The template itself is already live-fetched on the viewer path (`time_machine.js:4177`
`_load4DTemplate`, §TPL_WIRED), so nothing new has to be loaded to do this.

**THE OWED MEASUREMENT — PART 1 DONE 2026-09-13** (`scratchpad/probe_inject_cost.js`, real fleet DBs, the
rates.js EXECUTED table, sql.js in node; DB loaded from a buffer, nothing written to disk):

| DB | size | elements | `materializeDefault` | `db.export()` |
|---|---|---|---|---|
| `Hospital_extracted.db` | 252MB | 64,150 | **581ms** | 91ms → 259MB |
| `Clinic_extracted.db` | 124MB | 17,322 | 170ms | 50ms → 125MB |
| `JKR_extracted.db` | 194MB | 9,410 | 131ms | 95ms → 195MB |
| `Duplex_extracted.db` | 9MB | 1,193 | 13ms | 5ms → 9MB |

~~**Verdict: lazy injection on first need is viable** — 581ms worst case.~~
⚠ **OVERTURNED 2026-09-14 by PART 2 — the number above was for the WRONG FUNCTION.** §S7-GRAIN requires
the TEMPLATE path, and it was never timed. Measured now (`scratchpad/probe_tpl_cost.js`, same method,
`4D_template.json` v1.2.0, side-by-side on one tree):

| DB | elements | `materializeZones`+template | leaf tasks | `materializeDefault` | leaf tasks |
|---|---|---|---|---|---|
| `Hospital_extracted.db` | 64,150 | **2,515ms** | 42 | 500ms | 7 |
| `JKR_extracted.db` | 9,410 | 739ms | 24 | 137ms | 6 |
| `Clinic_extracted.db` | 17,322 | 685ms | 35 | 133ms | 7 |
| `Duplex_extracted.db` | 1,193 | 156ms | 19 | 14ms | 7 |

The template path is **~5x** `materializeDefault` and **2.5s on Hospital** — over the ≲1s bar this spec
set for a lazy trigger. ⇒ **Injection MUST be the pill's explicit one-time action ("Generate programme")
with the existing status/progress surface. It must NOT sit on a hover or first-pick path.** Still one
click, still one time — never a silent 2.5-second freeze on a mouse gesture.
Sanity check on the output: the template path reproduces Hospital at **42 leaf tasks / 63,182
task_elements**, against the shipped `Hospital_silent.db`'s 42 / 63,415. **The 233-row gap is now EXPLAINED
— see §S7-BAKE-DRIFT.**

### §S7-BAKE-DRIFT — ⚠ RETRACTED 2026-09-14, SAME DAY. THE 233 ROWS ARE A DATA GAP IN
### `Hospital_extracted.db`, NOT CODE DRIFT. DO NOT RE-BAKE THE `_silent` DBs.
The original entry (below, struck) concluded that current code had stopped scheduling aggregate
containers, that the shipped artefact was therefore stale, and recommended re-baking both `_silent` DBs.
**All three conclusions were wrong.** Measured before acting on the recommendation:

1. **Current code reproduces the shipped output EXACTLY.** Re-running `materializeZones` on
   `Hospital_silent.db` itself, at its own start epoch and its own `gen_version`, gives **41 leaf tasks /
   63,415 task_elements — identical to what is already in the file.** Nothing dropped. There is no code
   drift to re-bake away.
2. **The comparison that produced "233" was apples-to-oranges.** I diffed a fresh materialize of
   `Hospital_extracted.db` against the shipped `Hospital_silent.db` and attributed the difference to code.
   They are two different files.
3. **The actual cause, and it is a one-line fact:** `element_transforms` coverage.

   | DB | elements_meta | element_transforms | aggregates with a transform |
   |---|---|---|---|
   | `Hospital_silent.db` | 64,150 | **64,150** (complete) | 263 |
   | `Hospital_extracted.db` | 64,150 | **63,917** | 30 |

   64,150 − 63,917 = **233**, exactly the gap. `materializeZones` can only schedule an element it has
   geometry for, so those 233 aggregate-class rows (`IfcCurtainWall` 178 · `IfcRoof` 24 · `IfcStair` 31)
   drop out of the `_extracted` run. **`Hospital_silent.db` is not stale — it is MORE COMPLETE.**

**⛔ AND RE-BAKING WOULD HAVE CAUSED A REAL REGRESSION.** The probe also showed `display_authored` going
**1 → 0** on both DBs, because the live path supplies `opts.displayRemap` (a `time_machine.js` closure)
and a CLI re-bake does not. That flag gates §TM_REVEAL_TILED / §CAP_RESCALE_SKIP. A "harmless refresh of a
shipped artefact" would have silently changed how both movie-bake DBs render. Checking the premise before
executing the recommendation is the only reason that did not ship.

**WHAT IS ACTUALLY TRUE, and it is small:** `Hospital_extracted.db` is missing `element_transforms` for 233
aggregate-container elements. That is a completeness gap in the EXTRACTED db, owned by whatever lane
produces it — not a scheduling defect, not a bake defect, and not S7's business. Reported, not chased.
**`HHS_Office_Federated_silent.db` carries `gen_version` 38 against the current 39**, so the EXISTING
§GANTT_SCHEDULE_STALE mechanism already flags it and will regenerate it on load — working as designed.
(Current code on it yields 16 leaf tasks against its stored 20, with identical element coverage: 6,880.)

**METHOD NOTE, the durable part.** This is the third time this session a plausible number stood in for a
measurement: `materializeDefault` timed instead of the template path; a code comment's ~127MiB cap turned
into a prediction; and now a cross-file diff read as code drift. All three were caught, but only because
something forced a re-check. The rule §S7-INJECT-WHERE already earned — *a number that decides scope gets
measured before it decides anything* — extends here: **a DIFF that decides scope must hold every variable
but one.** I diffed two files and one code version at once, then blamed the code.

<details><summary>⛔ ORIGINAL, RETRACTED TEXT — kept for the reasoning, not the conclusion</summary>

- **`onlyInFresh = 0`.** The fresh materialize is a strict SUBSET — nothing new appeared, 233 elements
  dropped OUT. That alone rules out "the new code invents work".
- **The 233 are: `IfcCurtainWall` 178 · `IfcRoof` 24 · `IfcStair` 31** — every one an AGGREGATE CONTAINER
  class. A curtain wall aggregates its `IfcPlate`/`IfcMember` panels and mullions; a stair aggregates its
  `IfcStairFlight`s; a roof aggregates its slabs. Their PARTS are still scheduled — only the container is
  no longer scheduled alongside them.
- **`schedules.gen_version`: shipped = 39, fresh = null** (injection does not stamp one). So the shipped
  artefact was baked by OLDER scheduling code, and current code deliberately stopped double-counting a
  container against its own parts.
⇒ **Expected drift, in the right direction.** No code change owed.

**⚠ BUT THE STALE ARTEFACT IS ITS OWN RISK, AND THIS LANE HAS BEEN BITTEN BY EXACTLY IT BEFORE.**
`Hospital_silent.db` is the DB every S7 witness measures against. It now encodes behaviour current code no
longer produces — which is the §RULES_TABLE_SOURCE trap in a different costume (a mirror that drifted from
the executed table, and every probe measuring the mirror). **RECOMMENDED: re-bake `Hospital_silent.db` and
`HHS_Office_Federated_silent.db` from current code, stamping `gen_version`, and re-run the S7 set against
the re-baked pair.** Not actioned here — re-baking a shipped artefact is a publishing decision, and it
belongs to whatever lane owns the bake, not to a UI stage.

</details>

### §S7-MULTI-TASK — the uncovered branch: RECOMMENDATION IS DO NOT WRITE THE WITNESS.
`windowForGuid`'s multi-task-per-guid branch has no test. `task_elements`' PK is `(task_id, guid)` so the
schema permits it; MEASURED max is 1 in both real DBs, i.e. it does not happen today. Covering it would
require inserting a synthetic `task_elements` row — fabricated input, which the Prime Directive forbids.
**Leave it uncovered, deliberately, and say so.** The branch is already deterministic
(`ORDER BY t.schedule_start ASC, t.task_id ASC` = the first real work the element is part of) and already
logs `§4D_ON_ELEMENT_MULTI` when it fires. That log IS the detector. If it ever appears in a real run,
THAT is the moment to write the witness — against the real data that produced it. A test built on a row no
building has ever contained would assert a behaviour nobody has observed, and would quietly become the
spec for it.

### §S7-INJECT-WHERE — WHERE AN INJECTED SCHEDULE ACTUALLY LIVES (user question, 2026-09-14: "does it
### have to be in the embedded DBs or is this just a test?"). Read before promising "one time".
**It is not a test — and it is not in the embedded DBs either. It is IndexedDB, per browser profile.**
`persistDb` (`schedule_author.js:3097`) exports the WHOLE db and `put()`s that single buffer into the
`dbs` object store of the building cache, keyed by `DbResolve.cacheKey(url)` — the same key `scene.js`'s
`cachedFetch` reads. So:
- ✅ It genuinely survives a reload, on that device, in that browser profile. Real, not a demo.
- ❌ It NEVER reaches the published/embedded DB. Those are static objects in the OCI bucket; a browser
  cannot write to them. Every user injects their own, and pays the cost themselves.
- ❌ It is evictable. `scene.js:539` says outright the browser "is free to silently evict the whole
  origin's IndexedDB, and a 251MB building blob is the first thing it" goes for; §S260b keeps only 80
  entries, LRU.

### ⚠ CORRECTION 2026-09-14 — THE ~127MiB ABORT PREDICTION BELOW WAS WRONG. MEASURED, IT DOES NOT HAPPEN.
W-S7-INJECT-PERSIST ran in a real Chromium (147.x) against the REAL full building DBs — the fixture
fetches each `.db` whole and `persistDb` resolves true only on `tx.oncomplete`, so these are genuine
full-size writes, not a trimmed stand-in:

| building | materializeMs | persistMs | wallMs | persisted |
|---|---|---|---|---|
| `Duplex_extracted.db` (9.6MB) | 80 | 49 | 130 | **true** |
| `JKR_extracted.db` (~196MB) | 509 | 498 | 1,009 | **true** |
| `Hospital_extracted.db` (~252MB) | 2,031 | 688 | 2,728 | **true** |

**Every building persisted. None aborted.** So "one time per device" is true for the WHOLE fleet, Hospital
included, and the session-only path is a fallback that did not trigger — keep it (older Chrome, quota
pressure, a loaded device), but do not present it as Hospital's expected outcome.

**HOW I GOT IT WRONG, because the error mode matters more than the number.** I extrapolated from a CODE
COMMENT (`schedule_author.js:3130`, "Chrome aborts … a single IDB value over ~127MiB") to a prediction
about Hospital, and wrote it into this spec as a measured-sounding table. It was never measured — the
section said so itself ("the ONLY remaining unknown") and I built a scope decision on it anyway. That is
the SAME failure as part 1 of W-S7-INJECT-COST timing the wrong function: a plausible number, taken from
a real source, standing in for the measurement nobody had run. The comment may predate a Chromium change,
or describe a condition these writes do not hit; either way it is evidence about the past, not a
prediction. **The rule this earns: a number that decides scope gets measured before it decides anything.**

**⛔ THE ORIGINAL, NOW-DISPROVEN PREDICTION — kept for the reasoning, not the conclusion:** `persistDb`'s own comment
(`schedule_author.js:3130`) names the mechanism: Chrome ABORTS a transaction on "a single IDB value over
~127MiB (a big building's meta.db can reach it)". Measured sizes against that cap:

| building | export size | vs ~127MiB IDB single-value cap |
|---|---|---|
| Hospital | **~260MB** (shipped `Hospital_silent.db` is **301MB**) | **~2x OVER — expect `§SCHED_PERSIST_ERR abort`** |
| JKR | ~196MB | OVER |
| Clinic | ~125MB | at the line |
| HHS | 77MB | under — persists fine |
| Duplex | 9MB | under |

~~⇒ On Hospital, injection would spend 2,515ms materializing and then fail to save.~~ **DID NOT HAPPEN —
see the correction above. Hospital persisted in 688ms.**

**⇒ ~~THIS PROMOTES THE BAKE-AT-PUBLISH FOLLOW-UP FROM OPTIMISATION TO REQUIREMENT.~~ It does not — it
stays an optimisation, worth one 2.7s wall on a first Hospital visit per device.** The paragraph below is
kept because its OTHER observation is still true and still useful:** §S7-DATA-REALITY parked
"should published DBs ship WITH a baked schedule?" as a separate lane. For Hospital-scale buildings it is
not a nicety — it is the only mechanism that works, because the client-side one is capped out. The two
shipped DBs that DO carry a schedule (`Hospital_silent.db`, `HHS_Office_Federated_silent.db`) were baked,
not injected, which is the same conclusion arrived at from the other direction.
~~**Do not build injection as the universal answer.** Scope it by export size: injection for buildings that
fit the cap, a baked schedule for the rest.~~
⚠ **SUPERSEDED the same day — the split was unnecessary, and my own measurement already disproved it.**
The ~127MiB cap bites on **SAVING**, not on the feature working. `materializeZones` writes into the
**in-memory** sql.js handle, and that is the same `A.db` the whole read path uses (`info_4d_panel.js:59`
→ `windowForGuid(A.db, …)`). The cost probe is the proof and it was sitting in front of me: it ran
`materializeZones` on a db built from a buffer, never persisted anything, and `SELECT COUNT(*) FROM tasks`
immediately returned **42 leaf tasks / 63,182 task_elements** on Hospital.

⇒ **ONE PATH, NO BUILDING-CLASS SPLIT. Injection works on every building.** What differs is only how long
the answer survives:
- **Materialize in memory** — always succeeds, 2,515ms worst case (Hospital). The panel works immediately.
- **Persist — BEST EFFORT.** Under the cap (HHS 77MB, Duplex 9MB) it saves and survives reload: one time
  per device. Over it (Hospital ~260MB, JKR ~196MB) the tx aborts and the schedule is **kept for this
  session** — the user pays 2,515ms once per session instead of once per device.
- **Say which happened.** "Saved — won't need regenerating" vs "Kept for this session (too large to cache)".
  Never a silent abort, and never a dead-end "this building needs a baked schedule" message: the feature
  is working in both cases, only its lifetime differs.

**Baking at publish time stays a real follow-up, but it is now an OPTIMISATION again, not a prerequisite** —
it saves Hospital/JKR users 2.5s per session. It does NOT gate S7. (And it remains the reason both shipped
schedule-carrying DBs were baked, not injected.)

**UI ruling (user, 2026-09-14): a progress bar, not a spinner.** At 2.5s on Hospital, and with a persist
step that can fail, the action needs to show real stages ("materializing… / saving…") and REPORT the
persist result rather than looking done when the save aborted.

**⚠ THE REMAINING UNMEASURED LEG — `persistDb`'s real write.** The 91-99ms `export()` above is serialisation
to a buffer in node. The browser then writes **~260MB** into IndexedDB/OPFS — a different cost on a real
device, and now the ONLY remaining unknown. §S7-INJECT-WHERE above now predicts the ANSWER for the big
buildings (an abort over the ~127MiB single-value cap) — so what is owed is the CONFIRMATION, in a real
browser, reading the §SCHED_PERSIST / §SCHED_PERSIST_ERR log line per building, plus the wall time for the
ones that do fit. New witness: **W-S7-INJECT-PERSIST** — for each fleet DB, injection either logs
§SCHED_PERSIST ok with a size, or logs the abort and the UI SAYS SO — and in BOTH cases `#info-4d` resolves
a real window afterwards, because the in-memory materialize already succeeded. *Proves the persist outcome
changes the schedule's LIFETIME and the message, never whether the feature works.*

### §S7-INJECT-WITNESS
- **W-S7-INJECT** — on a building with `schedules=0`, injection creates exactly ONE schedule, `#info-4d`
  then resolves for a guid that has a task, and a RELOAD still resolves it (it persisted). Re-running
  injection is a no-op. *Proves the "one time" claim, including across reload.*
- **W-S7-INJECT-GUARD** — injection REFUSES when `activeSchedule` returns a captured schedule, or one with
  a baseline; the existing rows are byte-identical afterwards. *Proves convenience cannot eat a user's
  own schedule — the data-loss case this feature would otherwise introduce.*
- **W-S7-INJECT-HONEST** — the injected row's `name` marks it generated, and `#info-4d` renders that
  distinction. *Proves a generated default never presents as the committed programme.*
- **W-S7-INJECT-COST** — ✅ PARTS 1+2 DONE (tables above). Part 2 OVERTURNED part 1's verdict: the
  template path is 2,515ms on Hospital, so injection is an explicit pill action, not a lazy trigger.
  STILL OWED: `persistDb`'s real browser write of a ~260MB DB into IndexedDB/OPFS. *Proves which trigger design is honest; a design chosen without the
  remaining two numbers is still a guess.*
- **W-S7-TASK-GRAIN** — for a real building, the number of DISTINCT `(schedule_start, schedule_finish)`
  windows is the task count, not the element count (Hospital: 41 windows over 63,415 elements), and
  `#info-4d` renders the task's NAME beside the window. *Proves the panel cannot be read as a per-element
  date — the exact misreading §S7-GRAIN was corrected to prevent.*

### §S7-DO
1. **`viewer/schedule_read_4d.js` gains `windowForGuid(db, guid, opts)`** — pure, one query, reusing the
   module's own `activeSchedule`/`execRows`. Returns `{taskId, name, startDate, finishDate, resource,
   totalFloat, isCritical}` or `null` (guid in no task / no active schedule / undated task). NO new module,
   NO recompute, NO second copy of the reader — the same reason this file exists instead of living inside
   `boq_charts.html`.
2. **`#info-panel` gains `<div id="info-4d">`** — same position/pattern as `#info-cost` (hidden by default,
   own top border), filled on pick from `windowForGuid`. Rows: task/phase · `start → finish` · trade ·
   float, with a critical marker when `is_critical`. This is the answer to "what does *add a 4D window to
   #info-panel* mean": one more sibling block in the panel that already opens on click, not a new panel.
3. **Hover label gains ONE line**, not a panel: `<name> · <phase> <startDate>`, only when `windowForGuid`
   hits. `#hover-name-label` stays `pointer-events:none` and one-line; the existing `_lastGuid` early-return
   already bounds this to one query per target change.
4. **Pill toggle** registered through `panels.js` PillBuilder (`:1303`, the declarative icon+panel wiring),
   **data-gated** in the shipped convention — icon appears only when `ScheduleAuthor.activeSchedule(db)`
   resolves (same rule as `hba_lens.js:1096` "no data → no icon, no clutter" and S2's own `§TM_VAR_GATE`).
   Per §S7-DATA-REALITY this means the icon is ABSENT on every published building until ✎ Author runs —
   that is correct, not a bug; and when the pill IS on but a given element misses, `#info-4d` states the
   reason instead of rendering an empty block.

### §S7-OPEN — the one thing legs 2-4 could not close, VERIFIED 2026-09-13 (needs a user decision)
**`#info-4d` does not fire on a plain 3D-canvas click.** Both it and S2's `#info-cost` are wired only to the
Find-panel-driven pick (`navigate_find.js:4870`). `viewer/picking.js` — the raw canvas click path — populates
the Class/Name/GUID/Building/Storey/Discipline/Material rows and calls NEITHER block (grep-verified: no
`showClassCost`/`show4DWindow`/`info-cost`/`info-4d` reference anywhere in that file).

This is **pre-existing, not introduced by S7**: `#info-cost` has had the same coverage since S2 shipped, and
§S7-DO item 2 explicitly said to follow that call site rather than invent a new one, so the leg was built
correctly. But the headline interaction of leg 2 is "click an element and see when it is built", and the most
common way a user clicks an element is the canvas — so today the feature is reachable only after the Find
panel has loaded once.

**The fix is small and the decision is not.** `picking.js:626` already has the guid (`g`) in scope on the exact
line block that fills the info rows, so wiring `_show4DWindow(g)` there is ~2 lines. The real question is
whether `_showClassCost` gets wired symmetrically at the same time — that would CHANGE EXISTING S2 BEHAVIOUR
(cost would start appearing on picks where it never has), which is a product call, not a refactor. Options:
1. wire 4D only — S7 works on a canvas click, S2's cost stays Find-only (asymmetric, but changes nothing shipped);
2. wire both — consistent, but S2's surface silently widens;
3. leave as-is — S7 stays Find-gated, matching S2 exactly.
✅ **RESOLVED 2026-09-14 — user picked option 1. bim-ootb PR #1735, W-S7-CANVAS-PICK 14/14.**
- **My "~2 lines at picking.js:626" estimate above was WRONG.** `find_erp_push.js` lives inside
  `APP.loadNavigate()`'s LAZY bundle (`main.js` ~:187), so `A._show4DWindow` does not EXIST until Find
  has been opened — calling it from `picking.js` would have no-oped exactly as before. The renderer had
  to leave the lazy bundle first. `viewer/info_4d_panel.js` is that extraction (eager in `viewer.html`);
  `_show4DWindow` is now a delegating seam. One renderer, two call sites, never a second copy.
- **Option 1's boundary is GATED, not merely intended:** the witness asserts `#info-cost` stays hidden on
  a canvas click, so S2's shipped cost surface cannot widen by accident later.
- **The load-order assertion is the whole point of that witness.** It asserts
  `APP._show4DWindow === undefined` BEFORE the click and again after. Without it the test would pass with
  the fix reverted — any incidental Find load would supply the renderer — i.e. it would gate nothing.
- Real click rendered `Architecture Envelope — Level 3 · 2026-09-28 → 2026-10-01`, Find bundle never
  loaded. Occlusion-safe: it clicks candidate pixels until one lands and asserts on whatever resolved,
  because demanding a specific guid would test camera framing, not the wire.
- **TWO PRE-EXISTING DEFECTS found on the way, neither introduced by the fix.** (a) §SQLJS_MISSING again
  (PR #1730's class): all four S7 node witnesses used a bare `require('sql.js')`, which resolves only when
  a `node_modules` happens to sit above the file — **a fresh worktree has none, so they were unrunnable
  outside the shared checkout** and had only ever been run where one existed. (b) The Node path has no
  `window`: the first cut of the delegating seam looked it up there and broke two witnesses headlessly.
  Both fixed in the same PR. Lesson worth keeping: "the witness passed" meant "passed where it was
  written", not "passed anywhere" — the full suite now runs in a CLEAN worktree, 71 checks / 0 fail.

### §S7-NOT-DOING (recorded so it isn't re-proposed)
**A pop-up panel on hover.** It must chase the cursor, re-render on every target change, and stay
`pointer-events:none` or it eats the very hover that opened it — and it duplicates `#info-panel`, which
already opens on click and already carries the cost block. Two grains of detail, ONE panel: hover = one
line, click = the block.

### §S7-WITNESS (each NAMES the issue it proves or disproves)
- **W-S7-WINDOW** — `windowForGuid` returns the SAME `schedule_start`/`schedule_finish` the persisted
  `tasks` row holds for a guid present in `task_elements`; `null` for a guid in no task; `null` with no
  active schedule. *Proves the date is READ from the record, not re-derived — the §3 doctrine breach this
  stage would otherwise be.*
- **W-S7-GRAIN** — the rendered cost row names its IFC class and match count; no element-grain money string
  is ever emitted next to the element name. *Proves a class figure cannot be misread as this element's cost.*
- **W-S7-GATE** — on a building with no `schedules` row, `#info-4d` stays `display:none` AND the pill icon
  is absent. *Proves no empty panel and no dead icon — the clutter the data-gate convention exists to stop.*
- **W-S7-HOVER-BUDGET** — hovering N distinct elements issues N `windowForGuid` calls, not N-per-frame;
  the `_lastGuid` early-return still holds with the extra lookup attached. *Proves S7 does not re-open the
  raycast/query budget `HOVER_NAME.md` already had to fix once.*

### §S7-LOG
`§4D_ON_ELEMENT guid= task= start= finish= resource= critical=` on a hit ·
`§4D_ON_ELEMENT_GATE reason=no_active_schedule|guid_not_in_task|undated` on a miss (never silent — the
same "REPORTS, never silently drops" rule `4D_template.json` states for itself).

### §S7-STATUS
⬜ **SPEC ONLY here.** Blocked on nothing; §S7-GRAIN and §S7-DATA-REALITY are both decided/measured. Do
§S7-DO 1 + its witness (W-S7-WINDOW) FIRST — it is the only leg with a new engine surface, and legs 2-4 all
consume its return shape, so building them in parallel would mean inventing that shape. 2-4 are wiring onto
surfaces that already ship and overlap on `panels.js`/`navigate_find.js` (a worktree isolates the branch,
NOT line-level conflicts on shared files).
- ✅ **§S7-INJECT DONE 2026-09-14 — bim-ootb PR #1736** (`feat/s7-inject`, off main `c0131796`). New
  `viewer/schedule_inject.js`: guards on `activeSchedule(db)===null`, materializes via `materializeZones`
  + the real live-fetched template (reused through a new `window.tm4DTemplate`, never a second fetch),
  stamps `schedules.name = 'Default Programme (auto-generated)'` with `schedule_id` left as `SCH_AUTHORED`,
  persists best-effort, reports honestly through a 2-stage progress bar. The `sched4d` pill's gate moved
  from "a schedule exists" to "engine capable", so it can offer **Generate programme** when there is none.
  Witnesses, all re-run independently: **W-S7-INJECT 24/24 · W-S7-INJECT-GUARD 17/17 · W-S7-INJECT-HONEST
  12/12 · W-S7-INJECT-PERSIST 21/21** (real Chromium, not skipped), with the existing set regression-clean
  (**W-S7-WINDOW 13 · W-S7-TASK-GRAIN 12 · W-S7-GRAIN 10 · W-S7-GATE 25 · W-S7-CANVAS-PICK 14**) —
  **148 checks, 0 fail.**
  - Judgment calls, all sound: the PILL's visibility gate had to change (an invisible pill cannot offer
    "Generate programme") while `#info-4d`'s own gate is unchanged; the progress bar is 2 real checkpoints
    rather than fake percentages (non-invent); and `activeSchedule`'s `hasBaseline` only computes when
    `currentGenVersion` is passed — which injection never does — so the guard queries `task_baseline`
    directly instead of logging an always-false field. That last one is a real trap worth remembering.
- ✅ **§S7-DO 2/3/4 DONE 2026-09-13 — bim-ootb PR #1733** (`feat/s7-panel-hover-pill`, off fresh origin/main
  833f8f25). `#info-4d` block + `_show4DWindow`, one extra `hover_name.js` label line, data-gated `sched4d`
  pill, and the cost row's match count now RENDERED (not just logged). Witnesses, all on real fleet DBs, all
  re-run independently: **W-S7-TASK-GRAIN 12/12** (Hospital_silent 41 tasks / 63,415 elements / 9,545-element
  biggest task — matches §S7-GRAIN exactly; every render carries the task name) · **W-S7-GRAIN 10/10** (class
  name + real match count 1,970 IfcBeam render together) · **W-S7-GATE 22/22** (engine layer AND real DOM) ·
  **W-S7-HOVER-BUDGET 9/9** (call counts [1..10] across 60 raw mousemoves = one call per TARGET, never per
  frame). Leg 1's W-S7-WINDOW still 13/13 against the new tree.
  - UI text, hit: hover `MEP Rough-in — Level 3 · 2026-03-20 → 2026-04-28`; panel "Construction window / Task:
    … / Window: … → … / Trade / Float". Miss with a schedule present: `Not yet assigned to a dated task in
    "<schedule>"`. No schedule at all: block hidden, pill absent. The spec's literal `<name> · <phase>
    <startDate>` was not used — the task's own name already encodes phase+storey, and a bare start date is
    exactly what §S7-GRAIN forbids. Correct call.
  - Disclosed and verified: `schedule_read_4d.js` was never loaded by `viewer.html` before this PR (only
    `boq_charts.html` had it) — a hard prerequisite, added. `windowForGuid` needed `{scheduleAuthor: SA}`
    passed explicitly (the lazy global self-resolves only in a browser) — uses the already-documented override
    seam, no browser behaviour change. The `sched4d` pill's gate poll is one-shot, mirroring
    `wh_walk.js`/`hba_lens.js`'s same limitation: a mid-session building switch won't re-probe it, though
    hover/click resolution stays live.
- ✅ **§S7-DO 1 DONE 2026-09-13 — bim-ootb PR #1732** (`feat/s7-window-for-guid`). `windowForGuid` added to
  `viewer/schedule_read_4d.js`; witness `viewer/tests/witness_s7_window.js`. **W-S7-WINDOW 13/13, fail=0**,
  re-run independently. 61 `§4D_ON_ELEMENT` hits — one guid per member-bearing task across all 41
  `Hospital_silent.db` leaf tasks + all 20 HHS tasks — each matched against an INDEPENDENT direct-SQL read,
  not against the function's own output. Both negative gates fired (`reason=guid_not_in_task`,
  `reason=no_active_schedule`). Scope held: exactly the two named files, +282/-1.
  - **Multi-task-per-guid:** `task_elements`' PK is `(task_id, guid)`, so the schema permits it; MEASURED
    max 1 in both real DBs, i.e. it never happens today. Made deterministic anyway
    (`ORDER BY t.schedule_start ASC, t.task_id ASC` = the first real work the element is part of) and logs
    `§4D_ON_ELEMENT_MULTI`. **Known gap, recorded not hidden:** that branch has no witness case, because
    covering it would mean inserting a synthetic `task_elements` row — non-invent says no. Revisit only if
    a real DB ever produces one.
  - **Spec inaccuracy this leg found, verified here:** `Hospital_extracted.db`'s `tasks` table is an OLDER
    COLUMN VINTAGE (`start_date`/`finish_date`/`duration_days`, no `schedule_start`, no `is_summary`) AND
    has 0 rows. So `activeSchedule` returns null via a CAUGHT SQL ERROR on the missing column, not via an
    honest "no dated rows" path. Same correct observable (null), different cause — and worth knowing,
    because on a hypothetical old-vintage DB that DID hold task rows they would be silently invisible.
  - **⇒ Why §S7-INJECT still works on published DBs:** `schedule_author.js` carries guarded ALTERs
    (`:228/:238/:270/:280`) and MEASURED `§AUTHOR_MIGRATE tasks→widened legacyRows=0` fired on every
    old-vintage DB in the cost probe, after which `materializeDefault` wrote its tasks successfully
    (Hospital_extracted → `tasks=8`). The migration is what makes injection viable on shipped buildings —
    do not remove it, and do not assume a published DB's `tasks` table is the current shape.

# ═════════════════════════ PHASE 2 — THE WEDGE (from twin to commercial cockpit) ═════════════════════════
## §S8 — EDIT → Δ ON THE THING  (a Modeller edit's cost + schedule consequence, on hover/click, BOTH surfaces)   ✅ BUILT + WITNESSED LIVE 2026-09-30 (bim-ootb #1796; viewer sw v1452, modeller sw v68)
```
# ⚠ DO NOT REMOVE — scope + log mandate
SCOPE: when a wall is moved or stretched in the Modeller, the edited element shows what that edit changes in
MATERIAL COST and in LABOUR TIME, on hover or click, in the Modeller AND the Viewer. ONE pure function computes it.
No new rate, no new duration formula, no copy of any owner. Read the `§S8-*` log after every run; a witness that judged
nothing prints INCONCLUSIVE, never PASS.
```
Idea + go-ahead: red1, 2026-09-30 ("a hover or click will reveal the edited artifact's change in materials cost and
schedule variance impact"). Decision change that permits the Modeller to DISPLAY it: `RATES_SOURCE_OF_TRUTH.md` §5.
Re-read before any 4D number: `4D_MODEL_INTEGRITY.md` §I (ownership table) and §E (proxies). Cached runs
(`~/.cache/bim4d/`, `scripts/cache_4d_run.js`) are NOT consulted: this Δ is closed-form on one element and reads no
solve output, so nothing needs a pipeline run (recorded so the omission is deliberate, PRIMAL LAW 5).

### §S8-QTY — which quantity changes, and where it is read
| edit (signed op) | changes | read from |
|---|---|---|
| `GEOM_MOVE {parent,dx,dy,dz}` | **no quantity** (length, area, volume, count all unchanged) → Δ = 0, printed as 0, labelled "a move changes no quantity" | the op log |
| `GEOM_SCALE {parent,fx,fy,fz}` (net, multiplicative, LOCAL axes, edge-anchored) | the element's bbox dims `[bx,by,bz] × [fx,fy,fz]` → its length / dominant-face area / volume | net per parent = `bonsai_kernel.js:311-316` (the fold's own accumulation) |
| `GEOM_GRID_MOVE` (stretch via gridline) | ~~⛔ BLOCKED: "does a command carry the new span, or only the gridline delta?"~~ **ANSWERED 2026-10-28 from code (bim-ootb DXF2BIM §D89):** the stored op keeps every command (`featureId, action, axis, delta, newScale, translateDelta, yawRad`; `bonsai_gridmove.js:387`) and the fold applies them on the WORLD axis (`bonsai_library.js foldInsert` §STRETCH-1): TRANSLATE = no quantity; SCALE = the extent on that axis × `newScale` | `netEdits` reads the commands as the fold does: SCALE on world x/y -> the local factor of the same axis (yaw 0 / 180°) or the other (yaw ±90°); an oblique yaw is named unsupported (`GEOM_GRID_MOVE(oblique)`), never guessed. Witness: W-S8-PURE P7 (exact = the same GEOM_SCALE Δ, independent SQL recompute), P7b oblique named, P7c TRANSLATE = 0 |
- "before" = the element's RECORD: `element_transforms.bbox_x/y/z` joined to `elements_meta` by guid (the same rows
  `analysis_sidecar.js compute5D` sums). "after" = before × the net scale.
- **The quantity basis is the shipped 5D basis** (`compute5D`: length = longest bbox edge; area = longest × second-longest;
  volume = bbox product; count). §E says a bbox test is a proxy — true, and it is the SAME proxy the existing 5D report and
  the duration engine already use, so the Δ is consistent with them; it is labelled `basis: bbox` and is not a claim about the
  true B-rep quantity.
- featureId → guid: the Modeller's own `window.__arcGuidByFid` (the §ARC-1 bridge). The seed op rows carry NO guid
  (measured: Duplex #82 params = bbox, color, provenance, ifc_class, realGeomHash, placement), so the Modeller adds the map
  for EDITED features to its `identity` publish (additive field `edits:[{fid,guid}]`). The Viewer never guesses a guid.

### §S8-COST — costΔ = quantity Δ × the EXISTING rate at the EXISTING grain
- Rate owner: the **ACTIVE** `RATES[ifcClass] = {rate, unit}` — `viewer/rates.js` (CIDB 2024 hardcoded) **overridden by the user's locale pack** (`locale_loader.js` `applyRateOverrides`; measured 2026-09-30: en_US IfcWallStandardCase = **48/M2**, not 145). This is the table `analysis_sidecar.js apply5DRates` bills in the Viewer. **Found by W-CONNECT-COMMIT's equality falsifier** (first run: Modeller 398.75 vs Viewer 132.00 on the same wall) — the Modeller therefore lazily loads `locale_loader.js` with `window.__TRL_NO_AUTORUN=true` (no toast / DOM translate / `_TRL` merge) and applies the same `fetchLocale`+`applyRateOverrides`, so both surfaces price with the same pack. The label says "active rate pack", never "CIDB". Unit selects the quantity: `M`→length, `M2`→area, `M3`→volume, `EA`/unmapped→count
  (an unmapped class bills rate 0 exactly as `apply5DRates` does — labelled "unpriced class", never a default rate).
- **Grain: PER ELEMENT.** Not the S7 class-line grain. S7-GRAIN said per-element cost is "out of S7" because it needed guid-grain
  pricing; the 5D quantity basis above already gives a per-element quantity from the record, and `rate × qty` is what the 5D
  report sums per class. So `costΔ(element) = rate × (qty_after − qty_before)` is the SAME arithmetic at element grain — a
  finer read of the same engine, not a new price. Labelled "material, CIDB rate table".
- Money through `erp/bigdecimal.js` (rate as a decimal STRING, qty rounded to mm-precision strings), HALF_UP to 2 dp, printed
  as decimal strings. Never `Number` money arithmetic.
- Example (Duplex wall #82, IfcWallStandardCase, M2 @ 145): dims 0.417 × 17.383 × 1.25 → area = 17.383 × 1.25 = 21.729 m²;
  `GEOM_SCALE fy=1.5` → 32.594 m² → costΔ = 145 × 10.865 = 1,575.4 (illustrative, the witness prints the measured value).

### §S8-SCHED — does an element quantity feed a duration in the shipped pipeline? ANSWER FROM THE §I OWNER
Owner: `schedule_author.js:100` `_installSecs(cls, rule, laborRates, realQty, lengthRatio)` (§I "how long does it take?"). Measured
from the code, `schedule_author.js:552-563`:
- **`realQty` (area) enters ONLY when the class is `_classFragmentation`-flagged** (avg area < `FRAGMENT_M2_FLOOR`).
- **`lengthRatio` (this element's longest edge ÷ its class's average) enters ONLY for `RATES[cls].unit === 'M'` classes**
  (beams, columns, ducts, pipes, cable trays) — `_linearWeighting`.
- **Otherwise the install time is FLAT per element** — a stretched ordinary wall (M2, not fragmented) changes cost but its
  labour time is unchanged. That is what the pipeline does, and S8 reports it as `schedΔ = 0 (flat per element: IfcWall M2)`,
  not as a missing number.
So `labourSecsΔ = _installSecs(after) − _installSecs(before)` via the owner, with `secsPerUnit = _productivity_basis_secs ÷ prod`;
shown in working days (`÷ _productivity_basis_secs`, the owner's own 28,800 s/day).
- **What S8 does NOT claim: a finish-date shift.** Labour seconds of one element → task duration → CPM start/finish goes through
  crews, `max_crews`, dependencies and `computeSchedule`/`cpm_schedule.run`. Re-solving at hover time is not spec'd.
  ⛔ **BLOCKED (finish-date Δ): "may a hover trigger a whole-programme re-solve (`computeSchedule` + `cpm_schedule.run`), or is the
  labour-seconds Δ the agreed schedule variance?"** Until answered the label says `finish date: not re-solved`.
- The class average length used by `lengthRatio` is held at its RECORD value (before the edit) for both before/after — the edit
  moves the class average by 1/N, which is the redistribution effect the owner already documents; S8 does not model it.

### §S8-LABEL — honest labels (§DOCTRINE 4)
`costΔ` = "**projected** — active rate pack × bbox quantity Δ, this element" · the record it starts from = "**from records**"
(element_transforms) · `schedΔ` = "**projected** — labour time per the shipped duration rule; finish date not re-solved".
Never a bare money string next to an element name; the line always names the class, the unit and the quantity Δ.

### §S8-FN — ONE pure function, called by both surfaces
`viewer/edit_delta.js` → `window.EditDelta` / `module.exports` (DOM-free, node-testable; loads owners, never copies them):
`netEdits(ops)` → Map fid→{dx,dy,dz,fx,fy,fz} · `readRecord(db,guid)` · `classCtx(db,env)` (calls the owners `_classFragmentation` /
`_linearWeighting`) · `deltaFor(rec, net, ctx, env)` → `{guid, cls, unit, qtyBefore, qtyAfter, rate, costBefore, costAfter, costDelta,
labourSecsBefore, labourSecsAfter, labourSecsDelta, labourDaysDelta, schedBasis, finish:'not re-solved', labels[]}`.
Two declared TWINS exist (a twin without a parity gate is a drift; both are gated below): `netEdits` mirrors the fold's net-scale
accumulation (`bonsai_kernel.js:311-316`); `qtyOf(unit,dims)` mirrors the `compute5D` / `_AREA_EXPR` SQL. `env` = the rates.js globals +
`ScheduleAuthor` + `BigDecimal`, supplied by the caller (Viewer: already loaded; Modeller: lazily `<script>`-loaded from `../viewer/`,
`../erp/`, on the first hover/click of an EDITED element — Open time unchanged).
Log: `§S8-DELTA guid= cls= unit= qty=<before>-><after> rate= costDelta= schedDelta=<secs>s(<days>d) basis= surface=modeller|viewer`.

### §S8-SURFACES
- **Modeller** (additive only, `modeller/edit_delta_ui.js` + two `dispatchEvent` lines in `modeller.html`'s `setHover`/`setSelectionIds`):
  hover → a small label near the cursor; click → the same line appended to the status line. Only for a feature with a net edit.
- **Viewer** (`viewer/main.js`-side subscriber): `Connect.subscribe('identity')` → log `§CONNECT-ID-IN viewer` → read the shared signed
  log (`localStorage bonsai_model_v1`, same origin, `kernel_ops WHERE undone=0` — what `Bonsai.oplog.reload()` reads) → `netEdits` →
  `deltaFor` per edited guid → S7's hover label (`hover_name.js`) and `#info-panel` `#info-4d` block get the Δ line. Independent of any
  persisted schedule (the S7 window line still needs one; the Δ line does not).
- ⚠ Cascade defect (finding #1, `RESUME_MODELLER_GUIDE_SCREENSHOT_FIX.md` 2026-09-30): moving a wall that HOSTS a door/window is 3 ops
  and one Ctrl+Z undoes one. S8 does not build on it: witnesses use a wall with no hosted filling (`SdgCascade.ridersFor` = []).
- Scrub position: the log store has no cursor; `undone=1` (Ctrl+Z) is honoured, a slider scrub-back is carried by the existing
  `timeline` channel and is out of S8.

### §S8-WITNESS (each NAMES what it proves or disproves; RED first — on today's main neither surface prints any Δ)
- **W-S8-PURE** (node) — `qtyOf` equals the `compute5D`/`_AREA_EXPR` SQL on every bbox of the real Duplex DB (sql.js), all four units;
  `deltaFor` with net = identity returns 0/0; an M-unit class (a beam record) returns a non-zero labourΔ, an M2 wall returns 0.
  *Disproves: a drifted quantity twin; a fabricated schedule number for a flat class.*
- **W-S8-EDIT-DELTA** (Modeller, headless vs LIVE) — pick a wall with no hosted filling → drag its scale cube → hover → `§S8-DELTA` whose
  `costDelta` equals, to the cent, the value the WITNESS recomputes independently from the DB (`rate × (area_after − area_before)`, area_after
  read from the folded mesh's REAL bbox, not from the op) → Ctrl+Z → hover again → Δ = 0. A move (not a scale) prints costΔ 0.
  *Disproves: Δ computed from the op instead of the fold; Δ surviving an undo; a move billed as a quantity change.* INCONCLUSIVE if the
  scale commit did not land (op-log length unchanged) or the wall's quantity was 0.
- **W-CONNECT-COMMIT** (Viewer, two pages one context, vs LIVE) — Modeller edit → Viewer logs `§CONNECT-ID-IN viewer tip=<the Modeller's tip>` →
  hover the same guid in the Viewer → `§S8-DELTA … surface=viewer` with **costDelta and schedDelta byte-equal to the Modeller's** (the
  cross-surface equality is the falsifier) → Ctrl+Z in the Modeller → Viewer Δ = 0 → `KernelOps.verifyChain` ok on the shared store.
  *Disproves: a Viewer that never receives the edit (the P3 half-built state on main), or two surfaces computing different numbers.*

### §S8-RESULT — MEASURED 2026-09-30 (logs: `/tmp/claude-1000/gs/{s8_pure_1,s8_edit_LIVE_green2,cc_LIVE1}.log`; RED first on the same witnesses)
| witness | result | the measured evidence |
|---|---|---|
| **W-S8-PURE** (node, real DBs) | **7/7** | qtyOf == compute5D/_AREA_EXPR on **116,928** real elements (0 mismatched); identity net → 0.00/0 on 253 elements; wall ×1.5 costΔ 3,906.83 == independent BigDecimal; wall labour 2400→2400 (flat); Clinic IfcMember length×2 → labour 3149→6299s (length-weighted); GEOM_MOVE → 0.00; GEOM_GRID_MOVE flagged unsupported |
| **W-S8-EDIT-DELTA** (Modeller, LIVE) | **9/9** (RED before deploy: D5 FAIL + D2 INCONCLUSIVE) | wall #18 `IfcWallStandardCase` M2, area 10.586→13.233 m², rate 48/M2 (en_US pack), **costΔ +127.03 == independent 127.03**, folded-mesh area Δ 2.6466 == displayed 2.6466 (netEdits twin == the fold), labour +0s (flat per element), hover label and click pin both show it, Ctrl+Z → 0.00 "edit undone", GEOM_MOVE → 0.00, owners NOT loaded until the first edited hover (lazy) |
| **W-CONNECT-COMMIT** (Modeller + Viewer, LIVE) | **10/10** (RED before deploy: Viewer had no EditDelta) | Viewer received `§CONNECT-ID-IN viewer tip=<Modeller's tip>`, logged `§S8-DELTA … surface=viewer` with costDelta **127.03 / sched 0s / qty 10.586247→13.232809 — byte-equal to the Modeller**; the Viewer's hover label text is byte-equal to the Modeller's; undo → 0.00 and the Δ line leaves the label; `verifyChain` ok; 0 page errors |
Defects the witnesses caught IN THE BUILD (each is why a witness beats a look): (1) rate mismatch 145 vs 48 (locale pack — above); (2) float32-vs-double record noise made two surfaces disagree by a cent → `readRecord` rounds dims to **0.1 mm** ("record precision"); (3) the store is per building (`mo_Duplex`), not `bonsai_model_v1` → the Modeller names its store in the `identity` payload (`store`, plus `edits:[{fid,guid}]`); (4) the first Viewer hover match compared a 12-char GUID prefix — every Duplex wall shares it — so the hover log now carries `full=<guid>` and the witness compares the whole guid; (5) `#82…#84` are BELOW-GRADE foundation walls (z −1.25..0): not hoverable; the witnesses pick above-grade walls with no hosted filling.

### §S8-DEMO-MOVIE (later — a NOTE, no movie is made now)
Beats, and the witness-proven state each shot must be cut from (a shot with no proven state is not filmed):
1. Modeller, Duplex, one wall selected — state: W-S8-EDIT-DELTA "selected fid, hostedRiders=0".
2. Drag the scale cube; hover the wall — the label reads the `§S8-DELTA` line whose numbers W-S8-EDIT-DELTA asserted (costΔ, qty before→after).
3. Cut to the Viewer tab (Connect ON) — the same element, the same Δ line — state: W-CONNECT-COMMIT byte-equal numbers.
4. Ctrl+Z in the Modeller; both labels return to 0 — state: the undo legs of both witnesses.
5. Save — state: `§SAVE_SNAPSHOT bytes>0`. The finish-date shift is NOT shown (⛔ above) — the film must not imply it.
Rule (`feedback_no_autonomous_bakes`): filming/baking needs red1's explicit go; nothing here authorises it.

### §S8/§S9-ANSWERS — red1, 2026-09-30 (verbatim, then what was applied). "This is just POC, keep it simple."
- **Q1 (VO price 81.90 vs S8 Δ 127.03), decision:** "ONE pricing basis. A VO is the priced difference of the order line it amends, so compute it with the SAME basis as the Project Order line (proj_fold), and make the S8 hover Δ use that same basis, so the user sees one number everywhere. The invariant witness: PlannedAmt(original PO) + VO == a fresh fold of the edited parts, to the cent (bigdecimal)."
  **Applied:** the basis is `proj_fold`'s line amount = per class row `round(rate × qty)` to 0 dp HALF_UP. `EditDelta.deltaFor` now prices `costBefore/After` on it (`costΔ` = the difference, integer — 127 for the stretched wall, not 127.03). `ProjOrderState.voRowsFromEdit` builds one CHANGED row per class whose `rate` IS the difference to the order LINE it amends (`readState().lines`; a class already issued at the edited quantity yields no VO), and `vo_fold` runs UNCHANGED with a neutral `voConfig` (factors 1, no loading) so `GrandTotal == Σ difference`. The old ×1.3 × 1.3125 model is no longer used by S9. Witnessed: W-S9-PURE S7 (PO 171,428 + VO 1,953.00 == fresh fold 173,381; revised contract = fresh fold only after approval), W-S9-MODELLER-PROJECT P10 (PO 635 + VO 127.00 == fresh fold 762), W-S9-IFC-KEY K3 (PO 2,614 + VO 420.00 == fresh 3,034). Caveat recorded: S8's Δ is per ELEMENT and the VO per class row over the SELECTION; they are equal when the selection is the edited part (one element), and the panel's `scopeNote` warns when the order holds more than the selection — select all parts of the order for a whole-line VO.
- **Q2 (VO approval in the Modeller):** "Approval is over at ERP side. Modeller just send and fetch by default, until a role condition is imposed from there." **Applied:** no approval UI. The panel lists the VOs on the project with their status READ from the ERP record, labelled Drafted / Approved / In progress / Reversed (`voStatusLabel`), and the send message says "approval is done on the ERP side". `vo_approve.js` stays ERP-side (W-S9-PURE S7 still exercises it as the ERP would). If the ERP later imposes a role condition the Modeller shows whatever status the record carries.
- **Q3 (resident→ERP label only for Duplex):** "Can we make such abstract so that any user IFC ARC loaded, can do so?" **Applied:** `projectKey(residentKey, db)`: (1) the measured alias table (Duplex → `Ifc2x3_Duplex_Federated`, unchanged), (2) the model's own IfcBuilding/IfcProject NAME if the opened DB carries it in `spatial_structure`, (3) the model's own loaded name (`__dwName`; MEASURED: a `.ifc` opened straight from disk has NO spatial_structure names, so a user IFC is keyed by its file base name, e.g. `SampleHouse_ARC`). The source is logged (`§S9-BUILDING … source=`). If a DB lacks `element_transforms` the quantities fall back to the signed seed rows' bboxes (`EditDeltaUI.opRecord`; not exercised because the direct-IFC DB does carry that table). Witness **W-S9-IFC-KEY** (the local-IFC open path, `SampleHouse · ARC.ifc`): K1 key = `SampleHouse_ARC`, K2 Generate → ONE project, plannedAmt 2,614 == independent, K3 stretch → variant, VO 420.00, PO + VO == fresh fold; Duplex regression = W-S9-MODELLER-PROJECT P3/P4.
- **Q4 (walked fixtures have no drag handle):** "keep the POC simple: drive the re-route with a real user gesture that exists today (a gridline drag, if W-MEP-REROUTE proves it)". **Result:** W-MEP-REROUTE does NOT prove a gridline re-routes — it commits a GEOM_MOVE on the fixture; a gridline drag moves walls and their hosted riders only (fixtures stay put), and clicking a walked fixture is identify-only (Move disabled). So no real gesture exists; the guide labels the step engine-driven, and MODELLER_MASTER row 35 records "drag handle for walked fixtures" (not built).
- **Q5 (W-MEP-OPENPATH M0 185 vs 177):** root-caused from the §-logs: 185 → 177 is FP 46 → 38, exactly the 8 sprinklers of the UNDERGROUND FP band [-2.0, -0.5] m (`§NOSPACES-ZONE … band=[-2.0065,-0.5065] placed=8` in a solo FP walk; Walk-ALL's final FP is 38 = 15+14 host-bound + 9 floats, zones=4). #1768 (§GATE-STOREY-FLOOR, "clash gate stops sinking fixtures underground") measured those sprinklers ~1 m below the floor. A legitimate product fix; M0 re-baselined to 177 with the cause named (ACMV 19 / ELEC 102 / PLB 18 unchanged), RED-first: the old 185 counted the underground fixtures.
- **Empty-grid MEP shots:** a REAL defect, not render-idle. After `Walk PLB` the group held 27 meshes, not 214 (196 ARC + walk): 214 × `§BONSAI insert fold fail … LOD400-REFUSE realGeomHash … not registered` — `bonsai_library.js ensureMesh`'s lazy catalog load replaced `_geom`, wiping the namespaced `rg:` real meshes registered at seed, so the next refold refused every ARC insert. Fixed (§GEOM-KEEP-RG: `_geom = Object.assign({}, j, this._geom)`); W-FIRST-STEPS-MEP now asserts `buildingMeshes >= 196` after the walk and after undoing it (MODELLER_MASTER row 36).

## §S9 — FROM THE MODELLER: READ AND OPEN THE ERP PROJECT ORDER OF THE SELECTED PARTS (Generate · variant · A/B · launch)   ✅ BUILT + WITNESSED LIVE 2026-09-30 (bim-ootb #1797 + #1798; viewer sw v1454, modeller sw v70)
```
# ⚠ DO NOT REMOVE — scope + log mandate
SCOPE: the Modeller reads the Project Order of the selected parts, offers Generate / (for an edited part of an existing order) A delete&re-issue or B Variation Order,
and opens the order in the ERP app. ONE owner — `viewer/proj_order_state.js` — over the existing engines; the Modeller carries no fold, no rates, no ERP schema.
Read the `§S9-*` logs after every run; a witness that judged nothing prints INCONCLUSIVE.
```
red1's decisions, 2026-09-30 (verbatim — they replace the earlier "how is a variant keyed" question):
> "The ERP link as said, is context based. If it already has a Project Order, then it is a variant item in the same PO. If not, it generates a new Project Order. That should be the flow.
> 1. User issues a PO to a selected item first.
> 2. Made a variant on the same item or its sub. Thus to save from deleting the PO and start over, it just issue a VO.
> Thus 2 options still open to the user. A. Delete the old PO, and issue a fresh one to save work as has not started. Or B. VO if Project Order already committed to vendor as a sub Purchase Order."

### §S9-GROUND — what already exists (verified in bim-ootb `main`, 2026-09-30) — nothing below is invented
- **Generate**: `viewer/proj_fold.js foldProjectOrder(db, building, pricedRows, opts)` — C_Project (find-or-create by `Value=building`) → C_ProjectPhase → C_ProjectTask → C_ProjectLine per IFC class; idempotent by natural key; money via BigDecimal. The Viewer's Find selection → "› ERP" (`find_erp_push.js _pushToErp`) calls it with `navigate_find.js _selectionPriced(set)` rows.
- **Variation Order — the construct EXISTS** (`viewer/vo_fold.js foldVariationOrder`, `vo_approve.js`, `proj_control.js`; spec `docs/BIMtoProject.md` §H1/§F5): a VO is a **C_Order** (`Description='BIM VO: <building> #n'`, `IsSOTrx='N'`, `DocStatus='DR'`, `C_Project_ID`, `Ref_Order_ID` = the project's PO) with signed C_OrderLines; approving it (`DR→CO` through `ad_docfsm`) moves `C_Project.CommittedAmt/IsCommitment` and `ProjControl.contractSum` = original + approved VOs = revised. The diff→VO mapping is `diff.js A._diffToVoRows`: one row per (status × class), an **edited element = `CHANGED`**, `count` = elements, `rate` = `getRate(cls)`, unit EA; factors `ADDED 1.0 · REMOVED 0.3 · CHANGED 1.3`, loading `(1+0.10+0.15)(1+0.05)` = 1.3125, all in `vo_fold`. **S9 uses exactly that mapping.**
- **Store**: OPFS `bim_analysis/bim_project_orders.db` — written by `find_erp_push.js` and `diff.js`, overlaid onto the seed by the ERP app at boot (`erp/bim_orders_overlay.js`, BIM PK band ≥ 990000). `diff.js _loadVoErpDb` is already OPFS-first. `find_erp_push.js _ensureErpDb` was seed-first → **changed to OPFS-first** (same helper) so an order generated by ANY surface is the one the next push amends — required by "if it already has a Project Order".
- **Launch**: the Viewer's own link `../erp/idempiere.html?client=garden&window=130&record=<C_Project_ID>` (`find_erp_push.js`); the ERP logs `§IDEMPIERE-DEEPLINK record=<id> landed` once the record is in its scoped set.
- The Modeller had none of it (0 hits for C_Project / zoomAcross in `modeller/`).

### §S9-READ — what the panel shows (`ProjOrderState.readState`) — all from records
`generated` (a C_Project with `Value=<building>` exists AND has a line for a selected class) · `projectId` · `plannedAmt` · project lines · the PO (`C_Order Description='BIM PO: <building>'`, present only when a supplier was given) · VOs (`C_Order C_Project_ID=? AND Description LIKE 'BIM VO:%'`) · `ProjControl.contractSum` (original / approved VOs / revised).
**Committed = read from records, never guessed**: a purchase C_Order (`IsSOTrx='N'`, not a VO) on that project (by `C_Project_ID` or `Description='BIM PO: <building>'`) with `DocStatus IN ('CO','CL')`, OR `C_Project.IsCommitment='Y'`, OR `CommittedAmt>0` (what `vo_approve.js` moves). The panel prints WHICH of these is true.
**Variant = the selected part carries a quantity-changing edit (S8 `netEdits`, scale ≠ 1) AND its class already has a line in the project.** A pure move changes no quantity → not a variant.
`decide(state, edited)`: not generated → **Generate**; generated, unedited → read-only "in Project Order"; generated + edited → **variant**: `B Issue Variation Order` always; `A Delete & re-issue` only when NOT committed and no VO exists (else disabled with the reason, e.g. "committed to a vendor (purchase order #991001 is CO) - issue a Variation Order instead").
Amounts: the selection's parts price via `pricedRowsFor` — the SAME `(disc,cls,storey,count,unit,qty,rate,cost)` shape as `_selectionPriced`, quantities from the S8 `qtyOf` twin (parity-gated in W-S9-PURE S1 against the SQL path) with the post-edit dims when edited.

### §S9-ACTIONS
- **Generate** → `ProjFold.foldProjectOrder` (unchanged). **A · Delete & re-issue** → deletes exactly the rows the fold wrote for that project (lines, tasks, phases, the DR PO + its lines, the project) then folds again from the **current selection** (post-edit quantities): exactly ONE project row remains. ⚠ It re-issues from the SELECTED parts: if the order held more for those classes than the selection prices at, the panel says so (`scopeNote`, from records) — the order does not record which guids it covers.
- **B · Issue Variation Order** → `VoFold.foldVariationOrder` with the shipped mapping (rows: `CHANGED × class × count × getRate`). The VO is born `DR`; the base order's `PlannedAmt` does NOT change; the revised contract sum moves only when the VO is approved.
- **Open in ERP** → the link above (new tab). Persistence after every action: OPFS, so the ERP overlay and the Viewer read the same file.

### §S9-BLOCKED / QUESTIONS FOR red1 (built the rest; these are honest gaps, not guesses)
1. ✅ ANSWERED (see §S8/§S9-ANSWERS Q1) — was: **"The PO's PlannedAmt changes by exactly the S8 cost Δ" does not hold for B under the shipped VO model, and I did not bend the model to make it.** The shipped VO prices the diff per ELEMENT: a stretched wall = 1 × CHANGED × rate 48 × 1.3 × 1.3125 = **81.90** (measured), while S8 prices the QUANTITY Δ: **+127.03** material. They answer different questions (rip-and-reinstall of the element, loaded, vs the extra m²). **Question: should a VO for a stretched element price the S8 quantity Δ (a proposal: an ADDED/REMOVED row with `count` = the Δ quantity in the class unit — needs a decision on whether `vo_fold` may carry a non-EA unit) or keep the shipped per-element CHANGED model?** S9 ships the shipped model unchanged and shows the S8 Δ beside it.
2. ✅ ANSWERED (see §S8/§S9-ANSWERS Q2) — was: **Approving a VO (DR→CO) is not offered in the Modeller.** `vo_approve.js` exists and is witnessed (W-S9-PURE S7: revised contract = original + VO GrandTotal only after approval) but approval is a governance act (who signs?). **Question: is approval an ERP-only act (the "Open in ERP" link is the route), or should the Modeller expose it?**
3. **Project Order fold semantics (existing, not changed):** `foldProjectOrder` sets `C_Project.PlannedAmt` to the sum of THIS fold's rows, so folding a subset of classes after a full one overwrites the total. S9 leaves it; recorded so it is not rediscovered.
4. ✅ ANSWERED (see §S8/§S9-ANSWERS Q3) — was: **The ERP `C_Project.Value` is the Viewer's building LABEL, and the Modeller's resident key is not always that label.** Found by W-S9-MODELLER-PROJECT P4 on LIVE (first live run, 9/10): the Modeller generated `Value='Duplex'` while the Viewer's live Duplex reports `A.activeBuilding='Ifc2x3_Duplex_Federated'` — two surfaces, two Project Orders for one building. Fixed for the measured case with `ProjOrderState.projectKey(residentKey)` (a table of labels MEASURED on the live Viewer; anything else falls back to the resident key and says so in `§S9-BUILDING source=…`). **Question: is a resident→label table the right home, or should `modeller/buildings_manifest.json` carry an `erpValue` per resident (generated from the Viewer's DB label)?** Only Duplex is measured; the other 7 residents are unmeasured.

### §S9-WITNESS (RED first: on today's live before deploy the button did not exist — P1 FAIL)
- **W-S9-PURE** (node, real `ad_seed.db` + Duplex DB): S1 priced rows == the `_selectionPriced` SQL fold (94 guids, 9 groups, cost 171,428, all equal) · S2 not-generated → only Generate · S3 Generate → ONE project row, plannedAmt == independent BigDecimal sum, 2nd Generate +0 · S4 edited part → variant, offers `deleteReissue,issueVO` · S5 A → exactly ONE project row, plannedAmt 171,428→173,381 == independent 1,953 delta · S6 committed fixture (a completed sub-PO) → committed from records, A REFUSED with its reason, 0 rows changed · S7 B → one VO, GrandTotal 247.41 == independent (145×1.3×1.3125), revised contract moves only on approval by exactly the VO total · S8 launch URL carries the C_Project id. **8/8.**
- **W-S9-MODELLER-PROJECT** (three real pages of one context: Modeller, Viewer, ERP; real clicks): P1 button visible and owners NOT loaded before the click · P2 read "not generated" · P3 Generate → 1 project, plannedAmt == independent · P4 the Viewer's own › ERP fold of the SAME guids reports the SAME plannedAmt with `lines=+0` (it SEES the order) and its `#find-erp-open` link carries the same id · P5 the clicked link == the ERP URL and the ERP page logs `§IDEMPIERE-DEEPLINK record=<id> landed` (overlay loaded the row) · P6 edit → variant, A and B offered, parts cost == independent edited cost · P7 A → exactly ONE project row, plannedAmt == independent post-edit sum, `scopeNote=more` said · P8 Ctrl+Z → parts cost back to the original · P9 committed fixture → A disabled with its reason, B enabled · P10 B → one VO, GrandTotal 81.90 == independent, the Viewer reads the same VO (`vos=1`, committed). **10/10 local; 10/10 vs LIVE** (RED first: on the pre-deploy live P1 FAILED — no button).

### §S9-RESULT — LIVE 2026-09-30 (log `/tmp/claude-1000/gs/s9_LIVE2.log`)
Duplex, two above-grade walls (#18, #16, `IfcWallStandardCase`), real clicks, three real pages (Modeller, Viewer, ERP): P1 button, owners NOT loaded before the click · P2 not generated (parts price at $765) · P3 Generate → project #990001 `Value=Ifc2x3_Duplex_Federated`, plannedAmt **765 == independent 765** · P4 the Viewer's own › ERP fold of the same guids: plannedAmt **765**, `lines=+0` (it found the Modeller's order), `#find-erp-open` → record 990001, same building key · P5 clicked link == `https://red1oon.github.io/bim-ootb/erp/idempiere.html?client=garden&window=130&record=990001`; the ERP page (auto-login) logged `§BIM_OVERLAY rows=460` and `§IDEMPIERE-DEEPLINK record=990001 landed` · P6 wall #18 stretched (fy ×1.25): variant, A and B offered, parts cost **508 → 635** == independent · P7 A: `projectRows 1->1`, plannedAmt 765 → **635** == independent post-edit, `scopeNote=more` said · P8 Ctrl+Z: parts cost back to **508** · P9 completed sub-PO (fixture) → committed from records, **A disabled: "committed to a vendor (purchase order #991001 is CO) - issue a Variation Order instead"**, B enabled · P10 B: `VO-…-001` GrandTotal **81.90 == 48 × 1.3 × 1.3125**, the Viewer reads the same order from OPFS (`vos=1`, committed). Defects the witness caught IN THE BUILD: (1) the Find/Navigate bundle is lazy (`APP.loadNavigate()` before `applyFindScope`); (2) the building-label mismatch above; (3) A re-issues from the SELECTION, so the panel now says when the order holds more than the selected parts (`scopeNote`).

## §S10 — CHANGE LEDGER: the running total of a Modeller session's edits, on the history bar   ✅ BUILT + LIVE 2026-12-02 (bim-ootb #3605 + #3606; sw v336; live witness K0-K5 PASS on the deployed page)
```
# ⚠ DO NOT REMOVE — scope + log mandate
SCOPE: one line, visible whenever the Modeller holds an edit: how many parts the session changed, what that changes in material cost and
labour-days, and how many RED/ORANGE gate findings the edits leave standing. Click opens the S9 panel on ALL the edited parts. It DISPLAYS
numbers the S8/S9 owners already compute; it adds no rate, no duration formula, no rule and no second price. Read the `§S10-*` log after
every run; a witness that judged nothing prints INCONCLUSIVE, never PASS.
```
Idea + go-ahead: red1, 2026-12-02 ("Agree, proceed" after a review of what the shipped features leave unconnected). Why: the "generate, then edit minimally"
thesis (MODELLER_MASTER §STRATEGY) has no number on screen; S8 gives one element's Δ on hover, S9 prices the SELECTED parts — nothing shows the whole session.

### §S10-GROUND — what exists (verified in bim-ootb `main`, 2026-12-02) — nothing below is invented
- **The edit list:** `Bonsai.oplog` (`modeller/bonsai_oplog.js`); `EditDelta.netEdits(ops)` (`viewer/edit_delta.js:23`) nets each guid's ops; undone ops are not active.
- **One element's Δ:** `EditDelta.deltaForEdit(db, guid, net, env)` (`:140`) — S8.
- **The class-grain sum, ONE price basis:** `ProjOrderState.voRowsFromEdit(db, guids, env, edits, fallback, existing)` (`viewer/proj_order_state.js:255`) + `rowsAmount` — S9; the
  §S8/§S9-ANSWERS Q1 invariant already holds for it (PO + VO == a fresh fold of the edited parts, to the cent). The ledger's cost IS this sum over ALL edited guids.
- **Findings:** `SdgGate.evaluate(before, after, moved, rel, opts)` (`modeller/sdg_gate.js`) is DELTA-based (a pre-existing as-extracted overlap is not a finding). `modeller.html` `_runGate`
  runs it per committed edit and keeps only the LAST result (`window.__lastGateDetail`); there is NO session tally. `revertRed` and `acceptOrange` exist (one-click revert of a RED, accept of healable ORANGE).
- **Sanity (egress / structural) is NOT per-edit:** it runs only at export (`reg_report_ui.js` → `RegReport.fromModel`). The ledger's findings column is the conformity GATE and is labelled "gate", never "Sanity".
- **Host:** `common/history_bar.js` (loaded by `modeller.html`). The §S8 Δ pin (`edit_delta_ui.js`, fixed bottom:122px) shares the corner — the ledger must not overlap it.

### §S10-RULE
1. **Shown only when ≥1 net-edited part exists** (active ops). Zero edits → no ledger, not "0 edits".
2. **Cost** = `rowsAmount(voRowsFromEdit(all net-edited guids))`. Labelled **projected — active rate pack, this session's net edits** (the S8 label, session scope).
3. **Labour** = Σ the S8 `labourSecsΔ` ÷ the owner's 28,800 s/day, shown as **labour-days**, with the S8 label **finish date not re-solved** (§S8-SCHED BLOCKED stays blocked: the ledger never says "+N days" of programme).
   A moved/flat-class edit contributes 0 and says so, as S8 does.
4. **Gate** = `SdgGate.evaluate(baselineBoxes, nowBoxes, allEditedFids, rel)` — the AABB snapshot taken at Open vs now. Computed from the CURRENT state, not accumulated per commit, so an undo, a `revertRed` or an `acceptOrange` lowers it without any bookkeeping. Shown as `RED k · ORANGE m`.
5. **Refresh** after every commit / undo / redo, debounced; never on hover. A failed owner load shows `—`, never `0`.
6. **Click** opens the existing S9 panel with every edited part selected. No second path to the ERP.
7. **Lazy:** nothing loads at Open (same lazy owners as `edit_delta_ui.js`); the ledger calls the existing `EditDeltaUI.ensure()`, it is not a new loader.
8. Log: `§S10-LEDGER edits=<n> costDelta=<amt> labourDays=<d> red=<k> orange=<m> ms=<t>`.

### §S10-WITNESS (each NAMES what it proves or disproves; RED first — on today's main no ledger exists)
- **W-S10-PURE** (node, real Duplex DB via sql.js) — scripted op list: two walls stretched + one moved. `ledger.costDelta` equals `rowsAmount(voRowsFromEdit(...all three...))` EXACTLY; the moved-only
  wall adds 0 and the ledger still counts 3 edits; an empty op list returns `null`.
  *Disproves: a ledger with its own pricing path; "0 edits" shown; a move billed as a quantity change.*
- **W-S10-UNDO** (Modeller, headless vs LIVE) — stretch a wall → ledger shows 1 edit and cost X → Ctrl+Z → ledger gone → redo → X again, byte-equal.
  *Disproves: an accumulate-only tally that survives an undo.*
- **W-S10-GATE** (Modeller) — drag a wall into its neighbour so the gate raises a RED: ledger `red` equals, independently recomputed in the witness, `SdgGate.evaluate(baseline, now, edited).red.length`;
  `revertRed` → `red=0` and the ledger hides. A pre-existing as-extracted overlap in the baseline is NOT counted.
  *Disproves: a tally that survives a revert; counting what the building shipped with.* INCONCLUSIVE if the drag raised no RED.
- **W-S10-OPEN** (Modeller → S9 panel) — click the ledger: the S9 panel lists all edited parts and its VO amount is byte-equal to the ledger's cost.
  *Disproves: two numbers for one edit set (§S8/§S9-ANSWERS Q1: "one number everywhere").*
- **W-S10-LAZY** — before the first edit no S8/S9 owner script is loaded; Open time unchanged.
- Neighbours re-run unchanged: W-S8-PURE, W-S9-PURE, W-S9-MODELLER-PROJECT, the conformity-gate witnesses.

### §S10-RESULT — MEASURED 2026-12-02 (local harness server on the worktree; logs `scratchpad/s10_green.log`, `s10_live2.log`)
- **W-S10-PURE** (node, real Duplex DB): L1-L6 PASS; RED first (module absent). Mutant "price each part, not the class rows" FAILS L1 (5766 vs 5766.505) — the reason the ledger must use the S9 class basis.
- **W-S10-LEDGER** (live Modeller, real scale cube, real Ctrl+Z / Ctrl+Shift+Z): K0 LAZY+BASELINE · K1 SCALE · K2 UNDO-REDO · K3 GATE · K3b GATE-UNDO · K4 OPEN · K5 LAYOUT all PASS.
  K1: `Δ 1 edit · material +127.056 … · +0 labour-days (finish date not re-solved) · gate RED 1 · ORANGE 0` (the part's §S8 hover Δ was 127; band <=1 is the S8 0-dp vs class-exact basis).
  K3: after a wall is pushed into a neighbour the ledger shows RED 5 · ORANGE 13 = an independent `SdgGate.evaluate(baseline taken in the witness, now, every edited fid)`; undo returns it to RED 1 · ORANGE 0. K4: the S9 panel opens on exactly the edited part; the Variation Order sent = 127.06 = the ledger cost. Refresh ms=7-12 on Duplex.
- **What these do NOT show:** K3 compares the ledger with the SAME gate engine, so it proves the tally is correct and undo-true, not that each finding is a real defect (the gate's own correctness is its own witnesses'). The single stretch raising RED 1 is what the gate says for that edit.
- **Placement:** `#s10-ledger` left:252px bottom:92px, one line (nowrap, ellipsis). First try at bottom:84px overlapped the `#hist-dots` chips — K5 caught it. K5 judges the chips (children), since `#hist-dots` is a full-width pointer-events:none strip.
- **Not measured:** Terminal-scale refresh time (§S10-QUESTIONS 2 still open); the live site; a user `.ifc` opened straight from disk (no opened DB: the line shows "cost —" and the gate, by design, untested).
- **Neighbours:** W-S8-PURE 9/0, W-S9-PURE 8/0, W-S8-EDIT-DELTA live 10/0, `gen_manifest --check` + sw audit clean.
- **RESOLVED 2026-12-02 (bim-ootb #3615):** the stale `W-S9-MODELLER-PROJECT` oracle below now follows the exact class basis and compares the VO at the cent: live 10 PASS / 0 FAIL / 0 INCONCLUSIVE. Original note:
- **PRE-EXISTING, found not caused:** `W-S9-MODELLER-PROJECT` live is **7 PASS / 3 FAIL on clean origin/main** (P3 GENERATE, P7 OPTION-A, P10 OPTION-B): its oracle still rounds the plan to whole units (independent=1004) while the order now carries the exact class amount (plannedAmt=1004.112, restated 2026-11-02, CAPEX_DASHBOARD §12.4). The witness is stale, the product is not known to be wrong. Also one flaky open (`§OPEN-SETTLE candidates=0 waitedMs=6077`) made one run INCONCLUSIVE; the re-run was identical to the control. Not touched — red1 decides.

### §S10-QUESTIONS (honest gaps — built around, not guessed)
1. Should the egress / structural Sanity engines run per edit? Today export-time only and the per-edit cost is unmeasured. Default: no; the ledger says "gate". Measure one run on Terminal before asking red1.
2. ✅ ANSWERED 2026-12-02 (W-S10-SCALE, Terminal 35,552 parts): gate snapshot 140-189 ms; first ledger refresh 775-829 ms (one-time lazy owner load), warm 219-334 ms for 10 edits and for undo; all within the 1,000 ms budget chosen in the witness (`S10_BUDGET_MS`, red1 may move it). The 80 ms post-commit debounce stays. Undo follows the right op: a wall whose stretch changes no area (22.120 -> 22.120 m2) drops cost by 0, verified, not assumed.

### §S10-NEXT — W2 slice 1 (spec'd AFTER S10 is measured, not before)
`§WEDGE-STRATEGY` W2 (a certified progress claim carrying its provenance) is the buyer-visible half of the same loop. Verified 2026-12-02: `viewer/proj_claim.js` `progressClaim` (F6: phase-granularity,
idempotent, invoice + `postingPreview`) EXISTS; what is absent is the certify step and the provenance seal (BIM guids/QTO, rate-pack id, op-log tip) — no `W-CLAIM-CERT`, `W-EAC` or `W-COCKPIT-LOOP` witness file exists in bim-ootb.
**Read 2026-12-02:** `issueVO` (a VO is a `C_Order`, Description-keyed), the oplog's demo edge signer, and `progressClaim`. Certify is ERP-side by S9 Q2, so slice 1 is the provenance SEAL — spec'd as **§S11**; sealing progress claims and W-EAC stay open.

## §S11 — SEALED VARIATION ORDER: a VO issued from the Modeller carries a seal over what it was issued from, and the panel re-checks it   ✅ BUILT + WITNESSED 2026-12-02 (bim-ootb #3616; viewer/vo_seal.js)
```
# ⚠ DO NOT REMOVE — scope + log mandate
SCOPE: W2 slice 1 (§WEDGE-STRATEGY "git for your claims", the part the Modeller can own). A VO sent from the S9 panel gets a short SEAL appended to its Description — a SHA-256 over
{building, rate pack, the VO amount, the op-hash of every ACTIVE edit op up to the tip}. The S9 panel re-computes it and says matches / edits changed / amount-or-pack changed / cannot be checked here /
not sealed. It adds no approval step (S9 Q2: approval is ERP-side), no new column, no new table, no rate and no price. Read the `§S11-*` log after every run; a witness that judged nothing prints INCONCLUSIVE.
```
Why: red1's S9 flow already sends the VO; nothing ties it to the edits it came from, so a later undo or a changed amount is invisible. The signed op-log already holds each edit's `op_hash`.
**Honest limit, stated on screen and in the guide:** the op-log's edge signer is the DEMO key (`bonsai_oplog.js` SECRET `bonsai-modeller-demo-signer`). The seal is tamper-EVIDENT (a silent change shows),
NOT an authenticated signature. The word is **sealed**, never "certified" or "signed". Certify = the ERP DocAction (S9 Q2), unchanged.

### §S11-GROUND (verified in bim-ootb main, 2026-12-02)
- A VO is a `C_Order` whose `Description` starts `BIM VO: <building>`, found by `Description LIKE 'BIM VO: <building>%'` (vo_fold.js:117,124; proj_order_state.js:188). `Description` is 255 chars (AD_Column FieldLength); `POReference` (20) holds the delta digest.
  So the seal is a short SUFFIX; the prefix the lookups use is never touched.
- `ProjOrderState.issueVO(db, building, voRows, env, now, cur)` returns `{docNo, orderId, grandTotal, …}` (proj_order_state.js:~270); the Modeller calls it from `proj_order_ui.js act('issueVO')`.
- Every Modeller edit is a `kernel_ops` row with an `op_hash`; undone rows stay in the table with `undone=1` (`bonsai_oplog.js` `_geomOps()` reads `undone=0`). The active edit ops are `GEOM_MOVE | GEOM_SCALE | GEOM_ROTATE | GEOM_GRID_MOVE`.
- sha256: `crypto.subtle` (the oplog already uses it, `sha256hex`). The pure module takes the hasher as a parameter so node can run it.

### §S11-RULE
1. **Seal input** (canonical JSON, keys sorted, no whitespace): `{v:1, building, pack, cost, ops:[op_hash …]}` — `pack` = the active rate pack name, `cost` = the VO `GrandTotal` string as written to the order,
   `ops` = the `op_hash` of every active edit op with id ≤ the tip, in id order. `seal = sha256hex(canonical)`.
2. **Stored as a suffix** on that VO's `Description`: ` | SEAL v1 <first 16 hex of seal> tip=<first 8 hex of the tip op_hash> n=<number of ops>`. Written by `UPDATE C_Order SET Description = Description || ? WHERE C_Order_ID = ?`
   in the same store write as `issueVO`, before `persist`. The total length stays <= 255 for any n (hash + counts only).
3. **Verify** (`VoSeal.verify(description, grandTotal, building, pack, opLog)`), five outcomes, never a guess:
   - `none`: no SEAL suffix (a VO from before S11) -> "not sealed".
   - `cannot-check`: the tip's op_hash is not in this op-log (another browser / a cleared session) -> "sealed — cannot be checked in this session".
   - `edits-changed`: the number of active edit ops up to the tip != `n` -> "the edits behind this VO have changed since it was sent (undone or added)".
   - `amount-or-pack-changed`: same op count, seal differs -> "the amount or the rate pack differs from when it was sent".
   - `match`: seal equal -> "sealed — matches the edits and amount it was sent with".
4. **Display:** the S9 panel's VO line (`#s9-vos`) appends the outcome after the status; the Modeller only reads and displays. Re-checked on every panel render (so after an undo / redo the line follows).
5. **One owner:** `viewer/vo_seal.js` (pure, dual-export; compose + verify + suffix parse). `proj_order_ui.js` calls it; `vo_fold.js`, `proj_fold.js` and the ERP are UNCHANGED.
6. **Not in this slice:** certify/approve (ERP-side), an authenticated signature (needs a real key; the demo signer is named above), sealing progress claims (`proj_claim.progressClaim`) and W-EAC / W-COCKPIT-LOOP.
7. Log: `§S11-SEAL issued doc=<docNo> seal=<16hex> tip=<8hex> n=<n>` and `§S11-VERIFY doc=<docNo> outcome=<…>`.

### §S11-WITNESS (each NAMES what it proves or disproves; RED first — on today's main no seal exists)
- **W-S11-PURE** (node, real `vo_fold` on the real `ad_seed.db`, a scripted op list with real-shaped hashes):
  1. COMPOSE-DETERMINISTIC: the same input -> the same seal; key order in the input object is irrelevant. *Disproves a seal that depends on insertion order.*
  2. MATCH: issue a VO through the real `vo_fold`, append the suffix, `verify` -> `match`.
  3. AMOUNT: change the stored `GrandTotal` by 0.01 -> `amount-or-pack-changed`; change the pack name -> the same. *Disproves a seal that ignores the amount or the pack.*
  4. EDITS: drop the last active op (an undo) -> `edits-changed`; add one -> `edits-changed`. *Disproves a seal that survives an undo.*
  5. CANNOT-CHECK: an op-log without the tip hash -> `cannot-check` (never `match`). *Disproves a false OK in another session.*
  6. NONE: a description with no suffix -> `none`.
  7. LOOKUP-SAFE: after the suffix, the real find-or-create (`Description LIKE 'BIM VO: <b>%'`) still finds the SAME order and a re-fold of the same delta adds 0 rows; `readState().vos` still counts 1. *Disproves a suffix that breaks idempotency.*
  8. LENGTH: Description <= 255 with n = 5000 ops.
- **W-S11-LIVE** (Modeller, real UI; extends W-S10-LEDGER as K6): after the VO is sent the panel line says `sealed — matches …`; Ctrl+Z -> the line says the edits changed; Ctrl+Shift+Z -> matches again; a fresh page (session cleared, the same persisted ERP store) -> `cannot be checked in this session`.
- Neighbours re-run unchanged: W-S9-PURE, W-S9-MODELLER-PROJECT, W-S10-PURE, W-S10-LEDGER, W-VO-FOLD.

### §S11-RESULT — MEASURED 2026-12-02 (bim-ootb #3616; logs scratchpad `s11_live1.log`)
- **W-S11-PURE** 9/9 on the real `vo_fold` + `ad_seed.db`; RED first (module absent). Mutant A "seal ignores the amount" FAILS case 3 (`amount+0.01=match`); mutant B "verify ignores the op count" FAILS cases 4 and 9. The suffix is `BIM VO: … | SEAL v1 <16hex> tip=<8hex> n=<n>`: 82 characters in the test, constant for n=5000.
- **Live K6** (inside W-S10-LEDGER): after the VO is sent the panel reads "sealed — matches the edits and amount it was sent with"; Ctrl+Z -> "the edits behind this VO have changed since it was sent"; Ctrl+Shift+Z -> matches again; `§S11-SEAL issued doc=VO-Ifc2x3_Duplex_Federated-001 seal=339c80d4e58f4bec tip=4739dcb0 n=1` logged.
- **Not covered live:** `cannot-check` (a fresh session with the same persisted ERP store): pure case 5 only. **Ops added AFTER the tip do not break the seal** (only ops up to the tip are part of what the VO was made from; pure case 4).
- **Unchanged:** `vo_fold.js`, `proj_fold.js`, the ERP. `proj_order_state.readState().vos` gained `desc`. S9 live 10/0 with the seal in place.

### §S11-HANDOFF — team relay security is another session's lane (red1, 2026-12-02)
red1: *"Another session is doing team relay security, relegate related there while here focus on main direction."* Everything about KEYS and SIGNING leaves this lane:
- **Handed over (not done here):** whose key signs a seal; turning the seal from tamper-evident into authenticated (`common/comm/team_keys.js`: ECDSA keys, `publish` role, `cosigs` quorum, signed time anchor, no device clock); whether the private key is held in the browser session when a VO is sent; the signed form of any progress-claim seal; third-party key revocation.
- **What this lane leaves for them, so they need not re-read it:** the seal is `viewer/vo_seal.js` (pure; the hasher is a parameter), suffix `| SEAL v1 <16hex> tip=<8hex> n=<n>` on `C_Order.Description`; verify has five outcomes; an authenticated version would add a signature over the same canonical input (`VoSeal.canonical`) and a sixth outcome. Witness `viewer/tests/witness_s11_pure.js`, live K6 in `modeller/tests/witness_s10_ledger.js`.
- **This lane will NOT touch** `team_keys.js`, `comm_*`, the relay, or the trust list. The word stays "sealed", never "certified".

### §S11-QUESTIONS (honest gaps)
1. Should the seal also be written to the ERP side as a first-class field (an `AD_Column` on `C_Order`) so ERP-side reports can show it? Needs a dictionary change; not done here.
2. A real signing key (the user's own, per `team_keys.js`) would turn tamper-evident into authenticated. Out of scope until red1 chooses whose key.

## §S12 — PRODUCTIVITY LINE: what the Walk generated, what it flagged, what YOU edited — on the ledger line   ✅ BUILT + WITNESSED 2026-12-02 (bim-ootb #3619)
```
# ⚠ DO NOT REMOVE — scope + log mandate
SCOPE: MODELLER_MASTER §STRATEGY's "productivity number (generated vs edits needed)" gets a surface. The §S10 ledger line already says how much YOU edited; it now also says how much a Walk
GENERATED and how many of those it FLAGGED for review. Counts only — no ratio, no "x times faster": there is no hand-modelling baseline (the honest §PRODUCTIVITY, bim-ootb #1768: "this proves
little is left to fix, not X times faster"). No new rate, rule or gate. Read the `§S12-*` log after every run; a witness that judged nothing prints INCONCLUSIVE.
```
Why: the thesis (generate, then edit minimally) is proven today only as a witness printout (`witness_mep_openpath.js` `§PRODUCTIVITY`: Duplex 206 generated / 29 flagged, Terminal 7,854 / 60). The person at the Modeller sees none of it, and the best case — a Walk
with ZERO edits needed — shows nothing at all under §S10 rule 1.

### §S12-GROUND (verified in bim-ootb main, 2026-12-02)
- Every walk-generated part is an op-log row carrying `parameters._dw = {disc, fit?}`: `GEOM_INSERT` (a fixture, or a bend fitting when `_dw.fit`) and `GEOM_SWEEP` (a drawn run). Undone rows stay in `kernel_ops` with `undone=1`.
- `window.__dwWalks[disc]` = the placed fixtures with `clash` / `gated` flags; `window.__dwChains[disc]` = the run segments. In-memory only (empty after a reload).
- §S10: `ChangeLedger.compose` (pure, `viewer/change_ledger.js`) and `refreshLedger` (`modeller/proj_order_ui.js`) own the line; edits are keyed by op id (`netEdits` -> fid = the op's id).
- The witness census (`witness_mep_openpath.js` ~l.96) already counts placed / segs / fits / clash independently of the op-log: the cross-check for this spec.

### §S12-RULE
1. **generated** = the number of ACTIVE (`undone=0`) op-log rows with `_dw`: split into **fixtures** (`GEOM_INSERT` without `_dw.fit`) and **runs and fittings** (`GEOM_SWEEP` + `GEOM_INSERT` with `_dw.fit`). Persisted and undo-true: undoing a Walk lowers it.
2. **flagged** = the placed fixtures with `clash` summed over `__dwWalks`. Session-only: when `__dwWalks` is empty (a reloaded page) flagged is `null` and shown `—`, never 0.
3. **edited on generated** = the edited parts of the ledger whose op id is one of the `_dw` rows. It is the "edits needed" half of the thesis; the ledger's own `edits` still counts every edited part.
4. **Line:** `Walk generated G (F fixtures · R runs and fittings) · flagged K for review · you edited E (k of the generated)` ahead of the existing §S10 text. No ratio, no percentage of "automation".
5. **Shown when G > 0 or E > 0.** With G > 0 and E = 0 it reads `… · you edited 0`; the §S10 cost / labour / gate figures appear only when E > 0 (unchanged).
6. **One owner:** `ChangeLedger.productivity(rows, walks, editedFids)` (pure, `viewer/change_ledger.js`); `proj_order_ui.js` reads the rows / walks and shows it. `disc_walker.js` and the gate are UNCHANGED.
7. Log: `§S12-PRODUCTIVITY generated=<G> fixtures=<F> runs=<R> flagged=<K|-> edited=<E> onGenerated=<k>`.
8. **(added after W-S12-LIVE W2 went RED, 2026-12-02)** An edited part with NO building record (a Walk's fixtures, a library insert) is COUNTED and labelled `cost — (no building record to price these parts)`; it never hides the line. Before this, §S10 hid the whole line (`compose` prices guid-keyed parts only and returned null). A mixed set says `N of M parts priced`.

### §S12-WITNESS (each NAMES what it proves or disproves; RED first — on today's main no productivity figure exists)
- **W-S12-PURE** (node): from a scripted op-row list with `_dw` rows (fixtures, runs, fittings, an undone row, rows without `_dw`): generated/fixtures/runs equal an independent recount; an undone row is excluded; non-`_dw` rows are never counted; `flagged` is null when `walks` is empty and the sum when not; `onGenerated` counts only edited ids that are `_dw` rows.
  *Disproves: counting ARC parts as generated; counting undone rows; flagged 0 where it is unknown.*
- **W-S12-LIVE** (Modeller, real UI, Duplex): click `Walk ALL Services`; the line shows `Walk generated G` with **G equal to the witness's own census** (`__dwWalks` placed + `__dwChains` segs + fittings — a source independent of the op-log) and K equal to the census's clash count; E = 0 reads `you edited 0`; move one generated fixture (`__commitMove`) -> `you edited 1 (1 of the generated)`; Ctrl+Z -> back to 0; undo the Walk (one Ctrl+Z, S-L4) -> the line goes.
  *Disproves: a figure from one source only; a Walk that shows nothing; an edit that is not attributed.* INCONCLUSIVE if the Walk placed nothing.
- Neighbours re-run unchanged: W-S10-PURE, W-S10-LEDGER, W-MEP-OPENPATH (its `§PRODUCTIVITY` line must still print the same G and K).

### §S12-RESULT — MEASURED 2026-12-02 (bim-ootb #3619; logs scratchpad `s12_live3.log`, `openpath_duplex.log`)
- **W-S12-PURE** 7/7, RED first (`productivity` absent). Mutants killed: "ignores undone" (P1/P2/P5/P6), "flagged 0 when unknown" (P4), "any edit counted as generated" (P5/P6).
- **W-S12-LIVE** (Duplex, real `Walk ALL Services` button): W0 quiet · W1 `Walk generated 177 (177 fixtures · 0 runs and fittings) · flagged 29 for review · you edited 0` equals the witness's own census (placed 177 + runs 0 + fittings 0; clashes 29), read after the census held still for 5 s · W2 moving a generated fixture -> `you edited 1 (1 of the generated) · cost — (no building record to price these parts) · gate RED 0 · ORANGE 0` · W3 Ctrl+Z -> `you edited 0`, generated unchanged · W4 a second Ctrl+Z undoes the whole Walk and the line goes. All PASS.
- **The bug it found:** the first W2 run was RED (`text=null`): moving a generated fixture hid the line. Fixed = rule 8.
- **177 versus 211 is by design.** A real user Walk gives 177 fixtures / 0 runs (§WALK-MAINS: no pattern routing on ACMV, FP, PLB). `witness_mep_openpath.js` sets `__dwKeepPatternStubs` to test the pattern ENGINE and prints `generated=211 (fixtures 177 + runs 31 + fittings 3) … flaggedForReview=29`; its fixtures and flags equal the user path's. The ledger shows the user's figure.
- **Neighbours:** S8 pure 9/0, S9 pure 8/0, S10 pure 6/6, S11 pure 9/9, S10 live K0-K6 PASS, `gen_manifest --check` clean, `witness_mep_openpath.js Duplex` exit 0.
- **Not measured:** the line after a reload (flagged reads a dash, by rule 2; the live witness does not reload); Terminal-scale cost of the `_dw` LIKE scan.

### §S12-QUESTIONS (honest gaps)
1. Should "flagged" also show after a reload? It needs the clash flags persisted with the op (`_dw.clash`): a `disc_walker.js` change, out of this lane's remit; until then it reads `—`.

## §S13 — the two faults seen while filming "Modeller, first steps" (§S9-FILM-FINDINGS, branch `film/modeller-first-steps`)

> ⚠ DO NOT REMOVE — scope: S9-F1 and S9-F2 only. Read the witness log after every run.

### §S13.1 F1 — "edited" and the scope note are judged against the order line, not against the unedited model
- **Cause (read, bim-ootb `fc8a214a6`):** `modeller/proj_order_ui.js` `render()` passed `sel.edited` (the session holds a scale on a selected part) to
  `ProjOrderState.decide`, so an order generated FROM that edit was offered A/B at once; the scope note compared the order line with the UNEDITED price,
  and that price was `Σ round(rate × qty, 0 dp)` while the line is `PlannedPrice × PlannedQty` exact (`MProjectLine.beforeSave`) — 1,043 vs 1,042.99.
- **Rule** (one owner, `ProjOrderState.orderGap`, same per-class basis as the line = `rowsAmount`, decimals compared as BigDecimal):
  1. **variant** (A/B) only when a selected part is edited AND the order lines do NOT already hold the selection as it is now (`voRowsFromEdit` against the
     lines is non-empty, i.e. B would send something).
  2. **scope note** only when the order's amount for the selected classes equals NEITHER the parts as they are now NOR the unedited parts; the figure shown
     is the parts as they are now (what A would re-issue). The "A re-issues…" clause is said only when A/B are on screen.
  3. "Not generated yet. These parts price at …" shows the same basis, so the figure before Generate is the figure after it.
  `§S9-STATE` keeps `edited=` (session edit) and `partsCost=` (unchanged meaning), and adds `pending=` and `orderAmt=` / `partsAmt=`.
- **Witness `W-S13-PURE`** (node, real Duplex DB + real seed): F1a order generated from the stretched wall → no variant, no note; F1b generated unedited,
  untouched → no note (cents); F1c generated unedited, then stretched → variant, no note; F1d order holds two walls, one selected → note "more";
  F1e generated stretched, stretched again → variant; F1f stretched order, edit undone → no variant, note "more" (true: the order still holds the stretch).

### §S13.2 F2 — the tab is legacy; the DATA the fold wrote hid the line from every tab
- **The empty Project Line tab is legacy behaviour and stays:** `AD_Tab 797 WhereClause = COALESCE(C_ProjectLine.C_ProjectTask_ID,0)=0 AND
  COALESCE(C_ProjectLine.C_ProjectPhase_ID,0)=0` (`migration-historic/354a-360lts/postgresql/588_BF2871006QualifyWhereClause.sql`).
- **Cause of the invisible line:** legacy shows these tabs by the header's line level — `AD_Tab.DisplayLogic`: Project Line `@ProjectLineLevel@=P`,
  Phase `=A|T`, Phase Line `=A`, Task / Task Line `=T`. `viewer/proj_fold.js` wrote `ProjectLineLevel='P'` (the `MProject.java:119` default) while putting
  every line under a phase AND a task. So the line was excluded from the one tab shown, and every tab that would hold it was hidden.
- **Rule** (in the fold, the data's one writer; no window code): after the lines are written, raise the level from the default `P` to `T` when lines
  carry a task, `A` when they carry only a phase — never while the project holds a project-level line of its own, never over a level a person set.
  Logged `§PROJ_LINE_LEVEL`. **Where the line is: Project ▸ Phase ▸ Task ▸ Task Line.** The header's Planned Amount is on the Project tab (it was
  there before too: measured `1,303.728`).
- **Witness:** `W-S13-PURE` F2 (the seed's own tab rows: every line is on a tab the level shows); `W-S13-LIVE` F2a/F2b (deep link, then the path).
- **Open, not built:** (1) projects folded before this keep level `P` until folded again; (2) a 4D programme's rows outside any task get a phase but
  no task, and legacy shows Phase Line only on level `A`, so on a `T` project they stay off screen; (3) `foldAuthoredPhases` (phases, no lines) still
  writes `P`; (4) whether the Modeller's link should land on the Task Line tab.

## §WEDGE-STRATEGY (decided 2026-06-22 after the "is it a killer?" analysis)
VERDICT of the analysis: the one-op-log BIM↔ERP twin is a killer *architecture* + killer *demo*; it is NOT yet a
killer *product* because (a) it is demo-grade on the seed (990000), (b) "unifies 4 tools" is a feature list, not a
buyer, (c) the F-S what-if is not a scheduler. Phase 2 = turn the architecture into a product by picking ONE wedge
and making the moat load-bearing for it. **It FITS AS-IS — no redesign.** The signed-op-log + blue-branch model is
already the right shape for forecasting + claims; the only new engine work EXTENDS existing files (proj_control.js,
proj_claim.js, whatif.js), none rewrites.
THE WEDGE (the one persona): the **QS / commercial manager** running **progress claims + cost variance + forecast**.
Sharper pain than scheduling (money disputes, claim certification, EAC accuracy) and it uses the moat DIRECTLY: every
claim/forecast is a signed op-group = a defensible audit trail ("git for your claims"); BIM quantities tie each line
to the model (no spreadsheet drift); EVM to-the-cent; what-if = forecast scenarios, reversible.
THE TRAP (explicitly DO NOT build): CPM / resource leveling / calendars / critical-path. That is out-P6-ing P6 — a
loss. Keep the minimal F-S what-if; say so in writeups. Gaps to close are the WEDGE's, not the scheduler's.
  ℹ **SCOPE OF THE TRAP — cross-note 2026-08-27, so it stops reading as a contradiction of a shipped engine.**
  This is a PRODUCT-SCOPE rule for **THIS lane's surface** (the QS/commercial ERP cockpit, W0–W3), not a repo-wide
  ban on CPM code — the final clause above draws the line itself: *"not the scheduler's."* The BIM viewer's 4D CPM
  engine (`viewer/cpm_schedule.js`) **is that scheduler**, it is SHIPPED and LIVE, and its architecture record is
  `prompts/4D_SCHEDULE_ARCHITECTURE_REDESIGN.md` — which now carries the reciprocal note. Building/refining CPM
  there does NOT breach this trap. **What WOULD breach it:** growing THIS lane's forecast/claim loop into a
  scheduler — resource leveling, calendars or critical-path in W1–W3. This lane keeps the minimal F-S what-if only
  (`viewer/whatif.js`, §S6 ✅ DONE/LIVE 2026-06-22). *(Previously reconciled only in a memory file, so each session
  rediscovered the clash.)*

## W0 (keystone) = S5 EARN THE ACTUAL — do FIRST. Without real AC the whole cockpit is seeded → not defensible.
(See S5 above: CommittedAmt = Σ real C_ProjectIssue + overhead via M_CostElement; EVM PV/EV/AC honest. W-PC-EARN.)

## W1 — FORECAST AT COMPLETION (make the what-if load-bearing)   [extends viewer/whatif.js + viewer/proj_control.js]
GOAL: the S6 what-if stops being a date toy and drives a COST re-forecast. A slip or a productivity edit on the blue
branch recomputes EAC/ETC beside the baseline: EAC = AC + (BAC−EV)/CPI (index method) AND a bottom-up re-fold (the
honest one); VAC = BAC−EAC; the forecast finish from the rippled schedule. Blue forecast vs official baseline;
accept = re-baseline the forecast. EXTRACT-only — every input is a real folded/posted number (BigDecimal).
WITNESS: **W-EAC** (EAC/ETC/VAC derive from real EV/AC/CPI + the rippled schedule; index-EAC vs bottom-up-EAC both
shown; blue forecast ≠ baseline; accept re-baselines; discard restores).

## W2 — CERTIFIED, DEFENSIBLE PROGRESS CLAIM (surface "git for your claims")   [extends viewer/proj_claim.js]
GOAL: a progress claim becomes a SIGNED op-group carrying its provenance — the BIM quantities (model guids/QTO), the
rate-pack id, the % complete per phase, the EV earned — then a **certify** step (DocAction) posts it (F-lane GL to the
cent, reuse postingPreview). The op-log IS the audit trail: re-open any past claim, see exactly what it was built
from, prove it wasn't back-edited (tamper-evident chain, kernel_ops verifyChain). This is the buyer-visible moat.
WITNESS: **W-CLAIM-CERT** (claim op-group seals qty+rate+EV provenance; certify posts to the cent; verifyChain proves
the trail; a later edit is a NEW op, never a silent rewrite).

## W3 — THE LOOP ON A REAL PUSHED PROJECT (kill "demo-grade")   [end-to-end, no seed shortcuts]
GOAL: drive the WHOLE cockpit on a project pushed live from the viewer (NOT baked 990000): select in 3D → › ERP push
→ period-1 claim → variance → W1 what-if forecast → W2 certify → period-2. Every number traces to the pushed fold or a
posted op; §-log + visual witness; the Hospital seed is only a fallback demo, never the proof.
WITNESS: **W-COCKPIT-LOOP** (a freshly-pushed project completes claim→variance→forecast→certify→next-period with
every figure sourced; round-trips into native iDempiere windows; zero invented values).

## §POSITIONING (honest — say in any writeup)
PHASE-2 SHARPENING: lead with the WEDGE, not the feature list — **"the BIM-linked commercial cockpit: your progress
claims, cost variance, and forecast-at-completion on one signed log — to the cent, reversible, no install, every line
tied to the model."** One persona (QS/commercial), one loop (claim→variance→forecast→certify).
(Underlying, still true:) Unifies what is normally FOUR tools — P6 (schedule/EVM) + Unifier (cost) + Synchro (4D) +
CostX (5D) — onto ONE signed op-log (no drift, free what-if). NOT a CPM engine (no resource leveling/calendars/
critical-path depth). Claim the unification + log-native what-if + the defensible audit trail; never the scheduling
horsepower.

### §MARKET-EVIDENCE (deep-research wf_dd45809b-abb, 2026-06-22 — VERIFIED claims only; synthesis hand-done, verify
### partially truncated by session quota — re-run the abstained "link-rots" claims after the next reset to firm up).
THE ONE-LINER (sourced): *every 5D BIM tool folds the PLAN from the model then TYPES IN the actuals; we fold the
actuals too — AC is derived from the same signed op-log as the geometry, so the cost↔model link can't rot.*
- **The AC gap is real and unclaimed.** Across commercial + 2024–2026 academic work, the PLANNED/EARNED side (PV/EV)
  is folded from the model; the ACTUAL side (AC) is ENTERED/imported. Nobody folds AC from atomic work-order/txn rows
  up a model-linked BOM. This is W0's exact target = a NAMED gap, not a solved problem.
- RIB **CostX** = "5D BIM, model live-linked to rate libraries/workbooks"; NO EVM (PV/EV/AC absent on its BIM page).
  [primary 3-0] https://www.rib-software.com/en/rib-costx/bim
- **RIB 4.0 / iTWO** = "model-oriented 5D BIM linking time/cost/design", procurement generated from the model; cost-
  control yes, but NO PV/EV/AC, NO CPI/SPI/EAC, no atomic-row AC fold. [primary 3-0] https://www.rib-software.com/en/rib-4-0
- **IFC-EVM framework** (Applied Sciences 2026) computes BCWS/BCWP/ACWP from a shared IFC model — but ACWP = "actual
  input cost recorded on site" = ENTERED, not folded. [primary 3-0 / 2-1] https://www.mdpi.com/2076-3417/16/5/2547
- **COST-BIM** (Java OpenBIM research tool) co-locates 5D+EVM in one interface; its "auto-maintained on model change,
  no data loss" claim was **REFUTED 0-3** → even the research tool's link ROTS. https://www.researchgate.net/publication/330573866
- **BIM↔ERP single substrate = "nascent stage, open research gaps"** (MDPI survey 2024, 3-0); BIM & ERP framed as
  "two separate systems". https://www.mdpi.com/2075-5309/14/10/3165 . Nearest research match = a Springer chapter
  arguing BIM should move read-only→interactive read-write shared DB (= our op-log thesis, as a proposal not a product).
- **ITcon Pishdad 2024 — NOW VERIFIED (primary PDF re-fetched 2026-06-22, was abstained):** https://itcon.org/papers/2024_24-ITcon-Pishdad.pdf
  · "Existing 5D BIM tools are used to estimate the cost of projects during the preconstruction period. There is a lack
    of integration between the 5D BIM models, existing progress monitoring tools, and payment systems." [CONFIRMED]
  · 3 linkage modes (Ramaji et al 2018): manual data mapping / cost-loaded BIM / linked models — and "the overall
    information flow still requires manual work, such as the [mapping]" → the link is NOT self-maintaining. [CONFIRMED]
  · Real case study (Georgia Tech campus-center, 8-storey): "5D BIM was not used to track actual payments… The accounting
    system is not interoperable with the 5D BIM [tool]… At present, there is no tool for tracking costs on a line-to-line
    basis… Pay certificates did not correspond to the Work Breakdown Structure." [CONFIRMED — directly validates W0]
- Nearest open-source neighbour to watch: `datadrivenconstruction/OpenConstructionERP` (GitHub, BIM+ERP, unverified-depth).
- NOVEL & defensible (verified by ABSENCE): (1) AC from atomic op-log rows not entered; (2) one signed op-log where
  geometry/BOM/work-order/cost are the SAME folded data; (3) link structurally can't rot (single substrate, not a bridge).
- ALREADY-SHIPPING (don't claim novel): 5D quantities→live-linked cost; 5D+EVM co-located; work-orders generated from model.
- COVERAGE CAVEAT: CostX + RIB primary-sourced; ITcon Pishdad 2024 now primary-VERIFIED (above). STILL unverified:
  Vico / Procore / P6+EVM not individually primary-confirmed; Nature s41598-025-27546-0
  "AC entered as aggregate, no audit trail to atomic rows" UNVERIFIED (source behind auth wall, couldn't re-fetch).
  Navisworks TimeLiner + Synchro: PARTIALLY CLOSED 2026-09-13, see §OBJECT-TO-SCHEDULE below.

### §OBJECT-TO-SCHEDULE — the S7 direction, checked 2026-09-13 (partially closed; ONE claim, narrow)
Triggered by the user's question "so no other BIM player out there has such feature?" about S7 (select/hover an
element → see when it is built). Checked ONLY the direction of the object↔task linkage, nothing else.

- **Navisworks TimeLiner — PRIMARY-SOURCED, the linkage is TASK → OBJECTS ONLY.** The Tasks Tab documentation
  describes `Attach Current Selection` — "attaches the currently selected items in the scene to the selected
  tasks" — i.e. select objects, then attach them TO a task. **No documented method goes the other way**: there
  is no way in that documentation to select a model object and discover which tasks are attached to it. The
  TimeLiner Options' `Auto Select Attached Items` also runs task→items ("select any attached items in the Scene
  View as you select each task"). [primary]
  https://help.autodesk.com/cloudhelp/2024/ENU/Navisworks-Timeliner/files/GUID-91B08CFD-0B6B-4A2B-A853-BC8E173BA78C.htm
  · Corroborating but NOT primary: an Autodesk forum thread describes bolting a Task ID onto objects via a linked
    MS Access table + TimeLiner rules — a workaround that only makes sense if there is no native reverse lookup.
  · ⚠ UNRESOLVED, do not paper over: that same thread also says "the TimeLiner properties tab displays only task
    name, dates and laps info", which could mean a per-OBJECT TimeLiner properties tab exists. It more likely
    refers to the per-TASK properties view, but this was NOT settled. **Absence of documentation is not absence
    of feature** — treat Navisworks as "no documented reverse lookup", never as "cannot do it".
- **Synchro 4D — ABSTAINED, not confirmed either way.** Every documented flow found runs the same direction
  (e.g. the Bentley wiki "How can I select all the 3D Objects that are assigned to a selected Resource?"). The
  KB article that would settle the reverse now 301s into a dynamic service-now page that could not be read.
  **Do not claim anything about Synchro on this axis.**

**WHAT THIS DOES AND DOES NOT LICENCE.** It does NOT make S7 novel — 4D object/task linkage is decades old and
stays on the ALREADY-SHIPPING list. The narrow, and only, claim it supports is about DIRECTION: the incumbent
tools are authored task-first, so "here is a task, which objects does it move" is native, while "here is this
object, when does it get built" is not the documented flow. S7 answers the second question. That is a UX
direction claim, not an architecture claim, and it is currently one-vendor-deep.
And note §S7-GRAIN cuts the other way: S7 answers at phase×storey (Hospital: 41 windows over 63,415 elements),
which is COARSER than a scheduler-authored task grid. Do not pitch S7 as finer-grained than the incumbents.

## §STARTUP READS
- this lane (act from here) · viewer/time_machine.js (renderAtTime, drawVariance, drawDashboard, injectGantt,
  _phaseVariant, _opCost) · viewer/proj_fold.js + viewer/proj_claim.js (the twin read/write) · erp/idempiere.html
  (native _zoomAcross/_zoomDestinations + the registered 'viewer' Zoom-Across destination) · erp/zoom_across.js ·
  erp/ad_seed.db (the §DATA facts) · detail cards: GW_HOSPITAL_SHOWCASE_SPEC.md, TM_SHOPFLOOR_COSTING_SPEC.md,
  ZOOM_ACROSS_SCOPE_SESSION.md.

## §WITNESS INDEX (in stage order)
S1 W-PC-TWIN-SOURCE · W-PC-DRAWER  |  S2 W-PC-PANEL · W-PC-JUNCTURE · W-PC-HONEST  |  S3 W-4DGEN  |
S4 W-SHOP-ELEMENTS · W-SHOP-BATCH · W-SHOP-SCURVE · W-SHOP-DATES · W-SHOP-SOURCE  |  S5 W-PC-EARN  |  S6 W-WHATIF ✅13/13  |
S7 W-S7-WINDOW ✅13/13 · W-S7-GRAIN · W-S7-GATE · W-S7-HOVER-BUDGET · W-S7-INJECT · W-S7-INJECT-GUARD ·
W-S7-INJECT-HONEST · W-S7-INJECT ✅24/24 · W-S7-INJECT-GUARD ✅17/17 · W-S7-INJECT-HONEST ✅12/12 ·
W-S7-INJECT-PERSIST ✅21/21 · W-S7-INJECT-COST ✅parts1+2 | S7 legs 2-4 ✅ W-S7-TASK-GRAIN 12/12 ·
W-S7-GRAIN 10/10 · W-S7-GATE 22/22 · W-S7-HOVER-BUDGET 9/9 · W-S7-CANVAS-PICK 14/14 ✅#1735
PHASE 2 (the wedge): W0=S5 W-PC-EARN (keystone) | W1 W-EAC | W2 W-CLAIM-CERT | W3 W-COCKPIT-LOOP

## §CAPEX-R1 cross-ref (2026-11-03, bim-ootb `prompts/CAPEX_DASHBOARD.md §5.1/§5.2`) — fold line grain changes WHEN a 4D programme is passed
`foldProjectOrder` with `opts.schedule` (the 4D owner's tasks) writes one C_ProjectTask per 4D task and one C_ProjectLine per (product × 4D task) — no longer one line per IFC class; phase dates are the
4D windows (overlapping). WITHOUT a programme (every browser caller today: `find_erp_push.js`, `proj_order_state.js`) the old grain holds and phases carry NO dates (`NO_4D_SCHEDULE`) — the old serial
duration loop is gone. Checked: `proj_claim.js:106` looks lines up by phase (unchanged), `proj_order_state.rowsAmount` sums per class across lines (grain-independent). When the browser is wired to pass
the Time Machine's programme (CAPEX R1-f), re-run this lane's VO/claim witnesses against product × task lines.
