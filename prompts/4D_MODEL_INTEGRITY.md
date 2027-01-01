# ⚠ DO NOT REMOVE — SCOPE: the 4D lane ("resume 4D"): the build-up order, the schedule, the Gantt editor and the Time Machine of bim-ootb. Read the log after every run.

**Cut to this form on 2027-01-01** (owner, 2026-12-31: *"revise and remove redundancy, stale, while archiving long ones"*). Nothing was lost:
every finished part stands word for word in one of three files under `prompts/archive/`. "WHERE A SECTION WENT", at the end, gives file and line for each name.
- **A** = `4D_MODEL_INTEGRITY_2026-08-26_to_2026-11-09.md` (§F to §P, §I.1, §I.3, §I.5, §I.6, §K, §SHIM-FACING; the RESUME line of 2026-11-14 to 20)
- **B** = `4D_MODEL_INTEGRITY_2026-11-14_to_2026-11-19.md` (§Q to §Q.32: the D-steps, chase to zero, harness, Gantt editor, crews, films)
- **C** = `4D_MODEL_INTEGRITY_2026-11-19_to_2026-12-18.md` (§Q.33 to §Q.69: shim-anchor model, rulings, true boxes, method x location, bakes, .rvt referee)

**Which repo a path means:** `viewer/`, `scripts/product_judge.js`, `scripts/cache_4d_run.js`, `scripts/run_4d_gates.sh` and `#NNNN` are **bim-ootb**; `prompts/`, `docs/`, `scripts/probe_4d_*`, `scripts/film_*` are **bim-compiler**.
**A `§TAG` in capitals** (`§METHOD_ORDER`, `§STOREY_DATUM_FRAME`) is a log line or a rule, not a section: `grep -n '§TAG' prompts/archive/4D_MODEL_INTEGRITY_2026-*.md`.
**Check of the cut:** `scripts/lanes/prune_check_4d.py` (its head says how to run it). **How to keep this file short:** one RESUME block, rewritten, never stacked. A finished section moves to an archive file as it is, and its name gets a row in the table.

---

## ▶▶ RESUME HERE (written 2027-01-01 from §Q.66 to §Q.70, the newest dated state; nothing was measured again)

**State.** The build-up is ordered by METHOD x LOCATION, merged and live since 2026-11-22 (#3389; decision §Q.58, as built §Q.59, verdict on nine buildings §Q.61).
The old order code is deleted (#3404, 2026-11-22, §Q.66). There is one order path: `_methodLocationAxis` files a piece, `methodRank` orders it.
**What still runs of the old solver (§Q.66):** the solve gives each piece its DURATION; the election feeds the old support judge and the Gantt lock gate. Removing them needs its own spec.
**The verdict (§Q.61, 2026-11-22):** `compare main method` worse=1 better=48 same=26 on nine buildings. The one worse cell (HHS nopath 5 to 6) the owner accepted.
**Since then:** bakes of 2026-11-22 and 23 (§Q.62 to §Q.68), the .rvt referee of 2026-12-16 (§Q.69, run by `prompts/RVT_LANE.md`), and the storey facts of 2026-12-23 (§Q.70, below). None changed the order.

**Before any step:** §E (proxies measured wrong) and §I (who owns which question), again before each new measurement (`prompts/rules/4D.md`, point 0a).

**How to judge a change** (§Q.64, 2026-11-22):
1. Fast, processor only: `node scripts/crawl_node_copy.js main <buildings>`. It judges a node COPY, so it is not the verdict.
2. The verdict: `node scripts/product_judge.js run --root <checkout> --tag <name> <buildings>`, then `compare main <name>`.
   The GPU needs the owner's go for each run; `GPU=sw` does without it up to JKR's size. Each run at the same time needs its own `PORT`.
3. The stored tag `main` (`~/.cache/bim4d/product/main/`) is the OLD order (`7021e6cb`). Keep it as the baseline, or run today's main under a new tag.
4. NOT `scripts/run_4d_gates.sh`: its ratchets lock the old order.
5. `BLD_DIR=~/bim-compiler/deploy/buildings` is for SampleCastle only, the light test case (§Q.58.1).
6. A bake against a schedule (§Q.63): the file's offsets patch, the bake's rate pack (`RATES_PACK=rsmeans2024_us` on this machine), a regenerated schedule.

**NEXT, in order (§Q.66, 2026-11-22):**
1. Retire or re-point `run_4d_gates.sh`; put the crawler's truths in CI on the tracked HHS file. (Read 2027-01-01: no workflow of origin/main names either.)
2. Bars = step x floor: the envelope bar still holds four steps.
3. Offset patches for every served building without one. The Shed's is done (#3410, 2026-11-23); `Hospital_extracted` is the one still named.
4. Spec the removal of the solve and the election: durations from `installSecs` and the crew, a lock gate on the crawler's truths.
5. Hung work as a method statement, not a move (§Q.60.1 says why the move fails).
6. The house-style film for the seven buildings.

---

## OPEN ITEMS, each with its date (not checked again on 2027-01-01 unless it says so; read the named section first)

**Found after the new order (2026-11-22 and later), so about the code that runs:**
| date | item | where |
|---|---|---|
| 2026-11-22 | `early` leftovers: Hospital 5, LTU 48; 34 Hospital pieces with no path to the ground | §Q.64 |
| 2026-11-22 | the bake reads a few hundred pieces under the expectation: the day origin is not pinned to the hour | §Q.63, §Q.64 |
| 2026-11-22 | pacing: Terminal places 79 % of its pieces in the first 5 seconds of the film (one level holds 30,984) | §Q.66 |
| 2026-11-22 | the same four canvas paths driven through the PANEL with the camera moving: not measured | §Q.54.2 item 3 |
| 2026-11-23 | Shed: the browser authors 5 tasks / 9 days, the node copy 4 tasks / 8 days, and counts one more piece | §Q.67 |
| 2026-11-23 | JKR: film frame 0 stands 133 days before the schedule; 3 pieces lie outside the captured schedule; the bake lags the copy by up to 5.3 % | §Q.67 |
| 2026-11-23 | `§HUD_LAYOUT_STABLE panelHFormula=FAIL` on 4 of 5 bakes, cause not found | §Q.68 |
| 2026-12-16 | a database with placements 1/1000 of the building is accepted without a word: no scale gate | §Q.69R.11 item 8 |
| 2026-12-18 | Revit phases: nothing to judge until a .rvt with two or more construction phases is at hand | §Q.69R.12 |
| 2026-12-23 | Hospital's stated storeys in the geometry's frame (`storey_elevation`), through the gates | §Q.70 below, §Q.36.4 item 4 |

**Older, written for the order before 2026-11-22. Check each against today's code before any work on it:**
| date | item | where |
|---|---|---|
| 2026-08-26 | §D: the default bucket sits mid-programme; the fix needs a measured productivity for the catch-all trade | §D below |
| 2026-08-27 | no rule says what a correct sequence must satisfy beyond day 0 | §J.4 below |
| 2026-08-27 | four items found by the Time Machine trace (witnesses without `template:`, the drawer's race, …) | §L below |
| 2026-08-27 | `LevelDeriver` is wired and left OFF; 2026-11-19: the switch was ruled out (RED 4 of 16) | §I.3a, §Q.34 |
| 2026-09-04 | which programme length is the contract has no owner; productivity of a slab; re-timing across tasks | §M.5, §M.6 |
| 2026-11-17 | asked by the code-design lane: a `§LOG_STAMP` line at the head of the persisted `witness.log` | §Q.8, the note at its end |
| 2026-11-18 | `witness_day0_attribution` A2 / A4 / A5 describe September's runs: rewrite or retire | §Q.17.2 |
| 2026-11-18 | the BOQ prices every beam as steel; needs a sourced price per m³. Read 2027-01-01: `rates.js:41` still says steel | §Q.18.3 |
| 2026-11-18 | the concrete-beam rate 9.4 is not verified against the book | §Q.18.3 |
| 2026-11-18 | Gantt editor: undo is one level, no redo; the new tip strings are English only | §Q.19.15 |
| 2026-11-18 | LTU reorder witness times out; the lock gate and the schedule judge disagree on Hospital (9,313 against 0) | §Q.22.7 |
| 2026-11-18 | 12 unseen models fail on an old extraction schema; P6 export round trip not tested | §Q.22.7, §Q.25.5 |
| 2026-11-20 | LTU's four long MEP rough-in tasks: zone split; Clinic and JKR still band on compiled floors | §Q.36.4 |
| 2026-11-22 | sandbox steps on the election, bonds and phase table against standard practice | §Q.51.2 |

**⛔ The owner's:** the two ideas of 2026-11-18, discussion only (§Q.17.2). Scaffolding is WITHHELD by the owner (2026-11-18, §Q.19.15).

---

## STANDING RULES AND TRAPS (each from the section named)

1. The owner gives no further 4D rulings: *"The issue is simple. Build up properly."* (2026-11-22, §Q.58). Do not add support rules; do not ask for rulings on order.
2. *"a 4D schedule is judged by whether a site engineer would accept the order, not by whether every box touches a finished box"* (§Q.17, 2026-11-18).
3. Do not rebuild "move the hung piece behind its hanger": measured and rejected (§Q.60.1, 2026-11-22). The far-hanger rule is rejected too (§Q.50.1, 2026-11-22).
4. Do not split the judge's `early` a fourth time; do not re-lock gate numbers to get green (§Q.64, 2026-11-22).
5. A node copy is not the product. The gates judged the copy while the browser did four things the copy did not (§Q.56, 2026-11-22).
6. `center_*` is not the middle of the box on extracted databases. A building without an offsets patch schedules on boxes that are not where its meshes are (§Q.51.1, §Q.64).
7. Never add a bond edge against an existing one: it makes a loop (§Q.42, 2026-11-20).
8. No bake, GPU or headed browser run without the owner's go; work in a `/tmp/wt-*` folder (RESUME of 2026-11-14, in A).
9. Page and version tags come from `node scripts/bump.js`; `_GANTT_CACHE_VERSION` in `tm_dash.js` is bumped by hand (§Q.59, and the lane's memory note).
10. Revit questions belong to `prompts/RVT_LANE.md`; buildings that are IFC only must give identical results (§Q.69, 2026-12-16).
11. §L below (2026-08-27, "START HERE") and §A are kept whole because other files send readers there; the block that is true now is RESUME HERE above. In §L the line "'resume 4D' = implement §Q.6 + §Q.7" is history: all those steps were merged by 2026-11-17 (§Q.12).
12. §I below is the table as it was last edited (2026-11-14); rows that name `§TPL_LAYER_ORDER` or the `layerOf` argument predate #3404 (2026-11-22, §Q.66).

---

# THE PARTS THAT STAY, WORD FOR WORD

# ⁇ THE QUESTION THIS FILE OPENS WITH

## **What is wrong with Claude Code in modelling the solution?**

Asked by the user, 2026-08-26, after weeks of no progress. Answer it before you write code.
The evidence from one full session, all self-inflicted, all measured:

| what it did | what it cost |
|---|---|
| **Invented instead of extracted** when it hit a gap in the model | 5 retractions in one session; a structural-class regex that would have made 438 curtain-wall glazing panels load-bearing |
| **Re-derived a relation the codebase already owned** — four separate times | quantifier wrong (∀ for ∃): 1961 instead of 95 · missing upper bound: a 6.4m riser "bore" the whole building · dropped 2 of 3 clauses: every ceiling-hung pipe read as floating |
| **Reasoned about adjacency with tolerance constants** when the real question was containment, with exact geometry available | "63 uncountable elements" was really **10** · 209 floating was really **18** |
| **Wrote passes that could not tell it they had failed** | the layer pass returned null on a shadowed `global`, changed nothing, emitted IDENTICAL numbers, and nothing flagged it |
| **Trusted a green witness over the construct** | the whole template path shipped, was witnessed, and was NEVER CALLED — green and dead at the same time |
| **Read a stale checkout as canon** | concluded `4D_template.json` was lost when it was 14 commits away |
| **Patched symptoms in sequence** instead of asking whether the construct could express the answer | four rounds of review to reach a one-line change that was then measured wrong anyway |

**The single sentence:** it optimises the artefact in front of it and does not check whether the
*model* can represent the answer — so every fix moves the defect sideways and the loop never closes.

**The user's own diagnosis, which is the correct one:**
> *"WITNESS is moot if underlying design is poor."*

---

# 4D MODEL INTEGRITY — read this BEFORE any 4D scheduling work (opened 2026-08-26)

## ⚠ DO NOT REMOVE — why this file exists
**A witness cannot rescue a poor model.** This lane spent a full session, four review rounds and
five retractions patching a scheduler whose *design* could not express the right answer. Every fix
moved the defect sideways. The instruments were fine; the construct was wrong.

> **USER RULING 2026-08-26:** *"WITNESS is moot if underlying design is poor."* Adopted as the
> first rule of this file. A green suite over a bad construct is the failure mode, not the guard.

So: **design integrity is checked FIRST, by reasoning and by geometry — not by adding a witness.**
If a new session is asked to "fix floating" or "fix stacking", the answer is almost certainly in
this file's §A–§E, not in a new gate.

---

## §A ⛔ SUPERSEDED 2026-08-27 (user decision) — THIS MODEL IS DEAD CODE, DO NOT WIRE AGAINST IT
**Canonical model going forward: the TEMPLATE PATH — `schedule_author.js:425 instantiateTemplate(...)`**,
an explicit edge-based task graph. §I already named it as the owner of "what is the task grid?" the
day this table was built — it was never reconciled with the tree model below, which is why a later
session (2026-08-27 review, §K) re-derived the same contradiction as if new and burned three fix
cycles wiring edges into a model whose own text says "No edges emitted." Every past fix aimed at the
tree below (incl. `bar_model.js buildTree()` and its consumers) was aimed at code that does not run.
**Next work: rewrite this section to describe `instantiateTemplate()` as-built — task grid, edges,
sequencing — not retrofit the tree onto it.** The invariants below (no election / no cycles / no
edges emitted / no stacking) are the OLD model's properties; do not assume any of them hold for the
template path without re-deriving from `schedule_author.js` + `schedule_gate.js` directly. Left
in place, unedited, only as the historical record of what was designed vs. what was verified to run.

## §A [SUPERSEDED — see banner above] THE MODEL — one type, two rules
Reference implementation: **`poc4d/Poc4D.java`** (oracle) and **`poc4d/poc4d.js`** (port).
`poc4d/parity.sh` gates them byte-identical. Run `java -cp . Poc4D coherent` — must be 0/0.

```
Node { children[], work }
STRUCTURE   an element attaches at the deepest node that fully contains it
TIME        siblings run in order;  a parent spans its children
```

Tree shape — **LEVEL-major, phases inside**, which is what `4D_template.json` already declares via
`within_level` (the chain) and `across_levels` (the ladder):

```
Building → Level → Phase → Layer → Element
```

**`within_level` and `across_levels` are the same rule at two depths.** Levels are siblings under
Building; phases are siblings under a Level. They were never two mechanisms.

### What falls out, by construction — do not re-derive any of these
- **No election.** There is no place in the model to choose *which* of N contacts supports an
  element, so `supportPool` / the direction guard / `designatedSupport`'s exemptions / `des = -1`
  are all **inexpressible**, not fixed. Every 2026-08-26 defect was a defect of choosing.
- **No cycles.** A tree has none. No straggler handling, no SCC contraction, no cycle policy.
- **No edges emitted.** Sibling order IS the order, so `task_sequences` is DERIVED. This kills the
  tautology `4D_template.json` records against itself: *"25 of 25 derived zone edges have a lag
  exactly equal to the observed gap… 100% restatement, 0% logic."*
- **No stacking.** Siblings run in order, so the spread is automatic. Lanes are a **capacity**
  (`LABOR_RATES[trade].max_crews`), never a headcount. MEASURED: simultaneous starts track the cap
  exactly (cap 1→1, 2→2, 3→3, 6→4 where the layer only holds 4).
- **Both addressing holes close with one rule.** An element with no level, and an element spanning
  levels, both attach one node up. Composite's non-uniform depth is the Null Object — no call site
  tests for a missing level.

### ⛔ The two things that broke it when I got them wrong
1. **PHASE-over-LEVEL** — 17 bearing violations on a 20-element sandbox: all-Superstructure-before-
   all-Architecture puts the L2 slab before the L1 walls it rests on. Inverting to level-major: 17→10.
2. **A cell treated as a Leaf** — a Leaf is *a node with no internal order*. Treating
   `(phase × level)` as a leaf reproduced both hells at once. Recurse into ordered layers.

---

## §B SEPARATION OF CONCERNS — every 2026-08-26 defect was a boundary violation
Information flows DOWN. **No layer writes to the layer above it.** That single rule is the whole
diagnosis:

| layer | owns | must never |
|---|---|---|
| ADDRESS | what a level is; what a phase is | be inferred silently (see §C) |
| CLASSIFY | element → (phase, trade). A **lookup** | compute anything |
| DECLARE | the programme: `4D_template.json` | contain geometry |
| PRICE | `duration_rule`: work ÷ crews, per trade | be the span of a solve |
| SOLVE | place tasks honouring declared order + capacity | discover order |
| PROJECT | one visitor per consumer, **write-only** | be authoritative, or read another's output |
| AUDIT | geometry compares result vs physics; **reports** | reschedule, or author order |

**Every measured defect, as a backflow:**

| defect | violation |
|---|---|
| `_tmRescaleToTaskWindow`, 783 floating on HHS | PROJECT rewriting SOLVE's times |
| `deriveZones` — a phase bar is an envelope of its elements | PROJECT defining DECLARE |
| `grounded` altitude-blind; `des = -1`; the pool override | AUDIT authoring DECLARE |

The code says it itself, above `instantiateTemplate`: *"a phase bar was an ENVELOPE over what the
elements did, and **an envelope cannot constrain what drew it**."*

**Editor integrity follows from this and is MEASURED intact** (2026-08-26, template wired):
`witness_gantt_edit_coherence` · `_lock` · `_persist` (14/0) · `_undo` · `witness_gantt_lock_integrity`
· `witness_tm_edit_exception` (23/0) · `witness_undo_dot_spawn` · `witness_whatif_authored_sync` —
all green. An edit moves a node and every projection is RECOMPUTED, never patched. That is exactly
why the rescale cannot come back.

---

## §C ADDRESSING — total, but INFERRED. Know which.
**Phase bucketing is total and healthy.** Measured across 5 buildings / **246k elements**:
`hitDefaultBucket` 0–0.1%, and **0 rules name an undeclared phase**.

**Level bucketing is INFERRED, not read** — and the inference is doing most of the work:

| building | `storey` NULL / "Unknown" in `elements_meta` |
|---|---|
| Duplex | **86.0%** |
| Terminal | **69.9%** |
| HHS_Office_Federated | 30.8% |
| Hospital | 15.9% |
| LTU_AHouse | 3.2% |

The live log says the same thing — *"zone is a median-Z INFERENCE, not IFC truth"*. **A level is a
DATUM: its floor up to the next level's floor.** Taking the band as the envelope of its members is
wrong and was measured wrong: one 6.4m riser labelled L1 stretched L1 over L2 and every L2 element
fell out to building scope. Bands must be disjoint by construction.

---

## §D ⛔ THE DEFAULT BUCKET IS MID-PROGRAMME. OPEN, WITH THE FIX BLOCKED ON A MEASUREMENT.
`SEQUENCE_DEFAULT = {phase: 'Architecture Envelope', sequence: 6, resource: 'MASON'}`.

**A catch-all in the middle of the programme can invert.** Only 0–0.1% of elements reach it, but
what reached it was **MEP**: `IfcCableCarrierFitting` ×66 on Hospital (now mapped properly — its
sibling `IfcCableCarrierSegment` already carried the rule, so that was extraction), plus
`IfcFlowInstrumentType` and `IfcSensorType`. All landing at sequence 6, **ahead of MEP Rough-in**.

**Moving it to the terminal band was TRIED AND REVERTED, and the reason is the open item:** no trade
in `LABOR_RATES` can both sit last AND price unknown work. `LABORER` has no productivity table and
no `default_productivity`; `FINISHER`'s five class keys cannot match an unknown class by definition.
Either choice falls to `_installSecs`' silent 120s floor — the `§TPL_ZERO_MINUTE` defect §S65
removed — and `witness_sequence_template_lock` goes red on `no-zero-minute-rows`.

**To close it:** a MEASURED productivity for the catch-all trade, from real data. Not a number typed
into the repo. Until then the default stays mid-programme and `rates.js` carries this note beside it.

---

## §E ⛔ GEOMETRY — STOP DOING ADJACENCY WITH TOLERANCE BANDS
> **USER, 2026-08-26:** *"you truly have no sense of geometry WITNESSing when all the maths in the
> world is at your disposal."* Correct, and this section is the correction.

**Every proxy this lane used was measured wrong:**

| proxy | how it failed |
|---|---|
| bbox XY-overlap + Z band | a **pipe "bears" a wall** |
| support base bounded, TOP unbounded | a 6.4m riser "bears" **everything above its base** |
| bearing-below only | every **ceiling-hung pipe** read as floating |
| all-of instead of any-of | an element needs **one** support, not all — 1961 → 95 |
| structural **class** whitelist | **438 curtain-wall glazing panels** as load-bearing |
| `grounded` = footprint-local | a duct elbow **7.09m up**, 8 contacts all above, judged "ground" |

**The right question for a hung element is CONTAINMENT, and it is computable.**

> **USER RULING:** *"anything that hangs within a well formed room is no issue."*

`scripts/probe_enclosure_geometry.js` — exact ray/AABB slab test, 6 axis rays from each centroid,
12m reach, XY-gridded. No class names, no phase, no tolerance tuning:

```
Duplex   fullyEnclosed 1026/1119 (91.7%)      HHS 5217/6839 (76.3%)

                      judge says unsupported   ENCLOSED   GENUINELY OPEN
Duplex                        28                  26            2
HHS_Office_Federated          63                  53           10
```

**The 63 "uncountable" elements `4D_BAR_MODEL.md` §14.2 built a whole section around are 10.**
53 hang inside formed rooms and are not an issue at all.

**Rule for any future geometric claim here:** if the predicate is a bounding-box test with a
tolerance constant, it is a proxy and it will be wrong on some building. Compute the actual thing —
containment, occlusion, reachability. The mesh and the transforms are in the DB.

---

## G.0 ⛔ REGAIN CONTEXT FIRST. YOU KEEP FORGETTING THINGS CENTRAL TO THE FEATURE.
**User, 2026-08-26.** This is the standing complaint across weeks, not one session. The facts below
are load-bearing and were each re-discovered the hard way after being forgotten. Read them before
you touch anything; do not re-derive them.

**Where the feature actually lives**
- The scheduler is **JS in `~/bim-ootb/viewer/`** — `schedule_author.js`, `schedule_gate.js`,
  `cpm_schedule.js`, `support_sweep.js`, `time_machine.js`. `bim-compiler/viewer/` is nearly empty
  and every PR number in these prompts is a **bim-ootb** PR.
- **`git -C ~/bim-ootb fetch && merge --ff-only origin/main` BEFORE reading anything as canon.**
  A 14-commit-stale checkout made this session conclude `4D_template.json` was lost. It was not.
- Work in a `/tmp/wt-*` worktree and **use absolute paths**. A `cd` into the worktree put files in
  the wrong repo three times in one session, once deleting 33 tracked files.

**The three files that define the programme, and which one executes**
- `viewer/rates/4D_template.json` — phases, calendar, `duration_rule`, `capacity_rule`, dependencies.
- `viewer/rates/sequence_rules.json` — a **MIRROR**. Not executed.
- **`viewer/rates.js` IS the executed table.** `viewer.html` never calls `loadSequenceRules()`.
  **Edit both in the same commit** — they have drifted before and it cost real measurements.

**Facts that were forgotten and re-paid for**
- `supportPool` is `seq<=4 ∪ IfcSlab ∪ IfcStairFlight ∪ IfcWall*`. `seq<=4` is **not** a bare phase
  number — it is the classifier's OUTPUT, and `SEQUENCE_NAME_OVERRIDES.glazed_curtainwall_facade`
  is why. HHS `IfcPlate` splits **191 structural / 438 Verglasung glazing**. Any class-based
  "structural" pool re-admits the 438 as load-bearing.
- `support_sweep.js` owns the contact relation: **bearing-below ∪ carrier-above ∪ embedded**.
  Require it. Re-deriving it was wrong four times this session alone.
- `_contactGraph.grounded[i]` is footprint-local — which is **correct** for the ground-bearing
  exemption (nothing beneath me in my own column ⇒ I rest on soil) and **wrong** as an altitude test.
- `min(bz)` over all elements is **not** the ground datum. One deep outlier put every HHS
  ground-floor column 4.70m "in the air".
- This module's IIFE parameter is named `global` and is `self||this` — **in node that is NOT
  globalThis.** A bare `global.SupportSweep` silently returns null. `_writeBarSchedule`'s `_reg()`
  documents this trap; it was walked into anyway.
- `_tmRescaleToTaskWindow` runs **after** `_midairAudit`, so the judge scores a timeline the movie
  does not play. 783 of HHS's floating is manufactured there.

**What is settled and must not be re-litigated**
- Tree shape is **LEVEL-major, phases inside**. Phase-over-level was measured wrong (17 violations).
- `within_level` and `across_levels` are the **same rule at two depths**.
- No edges are emitted — sibling order IS the order.
- Lanes are `LABOR_RATES[trade].max_crews`, a capacity, never a headcount.

# §I OWNERSHIP TABLE — WHO OWNS EACH RELATION (built 2026-08-27, from the code)

**Why this exists.** The single most expensive failure in this lane is re-deriving a relation the
codebase already owns — §G.0 counts four times in one session, and a fifth happened the day after
(the ground exemption re-derived as `grounded[i]` when the shipped rule is `seq !== 1`). The cause
is not carelessness, it is that **nothing said who owns what**. This table says it.

**How to use it: find your question, call the owner, do not write a second copy.** If the answer you
need is not in this table, that is a finding — add the row rather than inventing the relation inline.

Paths are `~/bim-ootb/viewer/` unless stated. Line numbers are `origin/main` @ `6b12783`.

| the question | OWNER — call this | never |
|---|---|---|
| **does S support T?** (bearing-below ∪ carrier-above ∪ embedded) | ✅ **2026-11-14, §I.1a landed (#3018): ONE owner `cpm_schedule.js` `contactGraph`; `support_sweep.js` `_contactGraph` delegates.** Older text: `support_sweep.js:391` `_contactGraph(items)` → `{contacts, grounded, orphans, ok, groundConnected…}` *(line re-verified 2026-11-14 @ bim-ootb `cbb22300`; was `:384`)* | write a bbox/Z-band test inline. ⚠ **CORRECTED 2026-11-14: ONE more full copy exists, not two** — `cpm_schedule.js:61` `contactGraph`, the copy the SOLVE runs on, held equal by `§CPM_PARITY` (§I.1). The single-owner collapse (§I.1a) is **still unmerged** (branch `refactor/contactgraph-one-owner`, no PR). The third site (`auditFloating`'s wall pool) is a *different, bounded* test, kept on purpose (§I.5d). ⚠ The embedded clause is **symmetric** for two boxes of equal height — see §Q.3 |
| **does T rest on soil?** (ground exemption) | `schedule_gate.js:1210` — `T.seq !== 1`. Substructure legitimately rests on unmodeled soil | use `grounded[i]` for this. It is **footprint-local** and answers a *different* question — see §I.2 |
| **which ONE thing supports T?** | ✅ **2026-11-14: ONE owner `cpm_schedule.js` `designatedSupport` (#3018); `support_sweep.js` delegates.** Older text: `support_sweep.js:502` `_designatedSupport(items, G)` (twin: `cpm_schedule.js:163`) *(lines re-verified 2026-11-14; was `:432`)*. **What it does, stated here because this row never said it:** preference bearing-below → embedded → carrier-above, **but a contact inside `supportPool` replaces the unrestricted winner whatever its relation** (`:535`, §S26.2 *"structure outranks contact"*) — so a pool element ABOVE beats a non-pool element BELOW. Measured consequence for beams: §Q.2 | elect a support yourself. §A: the election is the defect |
| **what phase/trade is this element?** | `schedule_author.js` `matchNameOverride()` → `matchRule()`, tables in **`rates.js`** | read `rates/sequence_rules.json` — it is a MIRROR, never executed (§G.0) |
| **how long does it take?** | `schedule_author.js:78` `_installSecs(cls, rule, laborRates, realQty, lengthRatio)` | hand-roll it. `time_machine.js:4494` `getInstallSecs` already delegates here; its local fallback is documented as a divergence risk |
| **what is the task grid?** | `schedule_author.js:425` `instantiateTemplate(...)` from **`rates/4D_template.json`** | derive phases from what the elements did. §B: an envelope cannot constrain what drew it |
| **when does each element happen?** | `schedule_gate.js:421` `computeSchedule(...)`, then `cpm_schedule.js:796` `run(...)` | re-solve. The template path ends at `schedule_author.js:884` `remapSolveToTasks` |
| **where inside its task?** (`displaySchedule`, the AUTHORED map — **not the one that plays**, see the next row) | `schedule_author.js:924` `remapSolveToTasks(solve, tasks, startISO, layerOf)`. The `layerOf` 4th arg is **MERGED** (`§TPL_LAYER_ORDER`, 2026-08-26, on `origin/main`) — corrected 2026-08-27, and re-confirmed 2026-09-02 against `origin/main` @ `c8a6df61`; the old "exists only on unmerged `fix/tpl-layer-order`" wording is dead and must not be reintroduced. ⚠ **This verb has TWO call sites with DIFFERENT arguments**: here with the support-layer `layerOf`, and from `time_machine.js` with `layerOf = null` over the CPM display times (next row). They are different maps — measured 2026-09-02, they disagree on the START INSTANT of **99.6%** of Hospital's 63,182 elements (§CACHE_PLAYED_LAYER §K) | assume elements inside a task are in solve order — they're laid out in SUPPORT order via `layerOf` now. And do not assume this row answers "when does it appear on screen": it does not, the next row does |
| **where inside its bar does it PLAY?** (the kernel_ops timestamp the scrubber + film read) | `time_machine.js` `_tmTilePlayWithinTasks(disp, cap, displayAuthored)` → **calls** `ScheduleAuthor.remapSolveToTasks(cpmDisplay, tasksFromCap, base, null)` — same verb as the row above, **different solve input and `layerOf = null`**; `injectGantt`'s `_tmRescaleToTaskWindow` returns its interval, affine only as the fallback (§TM_REVEAL_TILED, 2026-09-02, `4D_GANTT_TM_REFACTOR.md` §FUTURE item 2 §TM_REVEAL_SHIPPED). ⚠ `displaySchedule` (the row above) has NO reader in `time_machine.js`. **Since 2026-09-02 the persisted cache carries BOTH maps and every judge PRINTS which one it read** — `CACHE.layerOf(run)`, default `played` (§CACHE_PLAYED_LAYER, bim-ootb PR #1607); `§W_D0`, `§TPL_REVEAL_SPREAD`, `§TPL_PARALLEL_REVEAL`, `§STAIR_POOL` and `§DAYBATCH_*` all judge `played` now | measure the reveal distribution on `displaySchedule` and call it the movie's (this lane did, for a week — every number so produced is struck in §J.1 and `GANTT_ACCURACY.md`); re-derive a within-bar layout in `time_machine.js` (the affine did — 44-71% of every bar dead); read a cached schedule without saying which layer it is (`layerOf` throws on an unknown id and reports MISSING rather than substituting, W-CLA C5) |
| **what level is it on?** | **OWNER: `viewer/lib/level_deriver.js` `LevelDeriver.derive/levelFor`** (T1 containment → T2 declared name → T3 geometry grid → T4 counted). Two callers: `location_axis.js` (display) and, **flag-gated**, the task grid — `schedule_author.js` `_deriverLevelAxis()` behind `opts.levelSource === 'deriver'`, **default OFF**, see §I.3a | re-derive it from `e.storey`. The OLD path (`schedule_gate.js:404` `collapsePhase` → `:338` `deriveBandRanks`) is still what runs by default and is **broken — see §I.3**; do not build new work on it |
| **which declared storey ladder bands the elements — and is it in the geometry's VERTICAL FRAME?** | `schedule_author.js` `_storeyDatumCandidates(db)` → `_chooseStoreyDatum(cands, baseZs)` (exported, pure; its report is the `§STOREY_DATUM` / `§STOREY_DATUM_FRAME` / `§STOREY_DATUM_FRAME_REJECT` lines). Witness: `viewer/tests/witness_storey_datum_frame.js`. **Added 2026-09-03, §I.6** | pick the column by which one is non-empty (#1551 did — Hospital collapsed to ONE band on the DB the viewer loads); merge the `elevation` and `center_z` families into one ladder (Hospital's are 166 m apart); judge it on `*_extracted.db` only |
| **are two storey names one floor?** | `schedule_gate.js:382` `deriveStoreyMergeMap(spatialStructure)` | ⛔ **CORRECTED 2026-09-02 (§J.6.3): it runs on NOTHING in the fleet.** Measured against the shipped bytes every cache/probe/witness reads — `§S18_STOREY_MERGE_FAIL no such column: elevation` on **Terminal AND HHS**, `no such table: spatial_structure` on Duplex and Hospital. `buildings/*_extracted.db` carry a `spatial_structure` written by `compile_rooms.py` (100% `object_type='COMPILED'`, `STC_*` guids) whose schema has `center_z` and **no `elevation` column at all**. The earlier wording — *"✅ RUNS as of 2026-08-27 (Terminal 23 names → 15 bands) … ⚠ still throws for HHS"* — is dead and must not be reintroduced; §I.3 §CLOSED addressed the OCI upload, which is a different thing from this column existing |
| **is this slab ground-bearing?** | `schedule_gate.js:201` `groundworkSlabs(els)`, one shared definition | reclassify slabs inline in a recipe |
| **is anything floating?** | `support_sweep.js:500` `_midairAudit(items)` · `schedule_gate.js:1147` `auditFloating(...)` | ⚠ **FOUR judges, not two — §I.5e**, and **the layer is the CALLER's**, not the judge's: neither takes a layer argument, so the same function judges PLAYED at `time_machine.js:4431`/`:4419` and RAW SOLVE / CPM-DISPLAY at `:5109`/`:4058`. Copy 3 (`census`/`floatingCensus`) has **five** sites, copy 4 (`witness_midair_zero.js:308`) is a deliberately INDEPENDENT judge and must not be deleted. Do not call two of them "disagreeing" before checking they judged the same layer |
| **is an edit legal?** (🔓→🔒) | `time_machine.js:4395` `verifyGanttIntegrity()` → `ScheduleGate.auditFloating` **AND** `_midairAudit`, both over the PLAYED layer (`_ops`), **delta-gated against `_lockBaseline`** — a breach is an INCREASE in either measure, never absolute zero | re-score with your own physics; and do not read this row as naming ONE judge — that stale wording is what §I.5d found. **MEASURED 2026-09-02 (§I.5d, bim-ootb PR #1627): the AND is redundant in neither direction** (Hospital onlyFloating 332 / onlyMidair 395), and porting §S64's bound into `_midairAudit`'s graph flips **0 of 32** simulated lock verdicts while adding **448** Hospital offenders. Keep both, port nothing |
| **is it on screen at cursor?** | `time_machine.js:169` — `placed` = `start_ts <= cursor && end_ts <= cursor`; `frontier` = `start_ts <= cursor < end_ts` | invent a visibility rule. A probe using `s <= cursor` is counting placed **+** frontier |
| **WHICH MODEL produced this schedule?** | `schedule_author.js:715` — the `§TPL_MODEL` line. `model=template` = CANONICAL, `model=legacy-deriveZones` = the dead model (PR #1553) | assume the canonical model ran because the code *can* pass `template:`. 24 of 35 witnesses pass none, and the fork was SILENT until 2026-08-27 |
| **what did the run actually say?** | the persisted `witness.log` — `bim-ootb scripts/cache_4d_run.js` | re-run `materializeZones`, and **never** wrap it to silence `console.log` (PRIMAL LAW clause 3) |

## §I.2 `grounded[i]` AND `seq === 1` ARE DIFFERENT QUESTIONS
`support_sweep.js:417` — `grounded[i] = (lowest < T.bz - GAP) ? 0 : 1`, where `lowest` is the min
`bz` of everything overlapping T in XY. It means **"nothing is beneath me in my own column"**.
- ✅ Correct for: *is this element resting directly on soil in its footprint?*
- ❌ Wrong for: *is this element allowed to be unsupported?* — that is `seq === 1`.

The gap between them is real and measured: Duplex's 2 `Floor:150mm Exterior Slab on Grade` (bz
−0.137) sit over an `IfcFooting` whose top is **1.113 m below** them (fill in between). Something
*is* beneath them, so `grounded = 0`; nothing *touches* them, so no bearing contact. Only
`seq === 1` exempts them, and `rates.js` §SLAB_ON_GRADE_RECLASS exists to give them that seq.

## §I.4 HOW TO ADD A ROW
A relation belongs here the moment a **second** caller needs it. The shape to copy is
`bar_model.js attachContacts` — take the computed relation as a **parameter**; never recompute it
because the module boundary made it inconvenient to pass. Both §I.1 copies exist for that reason.

# §J SESSION 2026-08-27 — WHAT IS ZERO, WHAT WAS RETRACTED, AND THE ONE GAP THAT KEEPS PRODUCING FICTION

## §J.0 ⛔ REVIEW THIS SPEC BEFORE EACH THINKING PASS — NOT ONCE AT SESSION START
**USER RULING 2026-08-27: *"Update the specs first, review each time u set out to think."***

Reading this file once and then working from memory is what produced §J.2's three retractions —
all three are errors this file ALREADY listed, and it had been read that same morning. The rule is
therefore not "read the spec at startup". It is: **before each new measurement or claim, re-open
§E and §I and check the thing you are about to compute against them.** A proxy you are about to
invent is almost certainly already in §E's table of proxies that were measured wrong.

Corollary, the user's own words: ***"If the needle has not moved, then stop and review the model
again and again. Dont put square pegs in round holes."*** A metric invented on the spot to fill a
hole where a RULE should be is the square peg. Write the rule first.

## §J.2 ⛔ THREE RETRACTIONS IN ONE SESSION — ALL THREE ALREADY IN §E
Recorded because the pattern matters more than any one of them.

| I claimed | reality | §E row it violated |
|---|---|---|
| "column before slab by 506.3h", ~80 fleet type-order inversions | **fiction** — the type buckets were filled by the bbox rule, so Hospital's 33,324 `IfcPlate` metal deck and its `IfcCovering` ceilings landed in "slab". I was timing ceilings. Hospital L1 really has 3 `IfcSlab` @293.3h vs 254 `IfcColumn` @300.3h — correctly ordered | *a proxy will be wrong on some building* |
| 92,397 bearing violations | counted every bearing PAIR as a constraint; any-of gives 6,734 | **row 4** — "an element needs ONE support, not all — 1961 → 95" |
| ground exemption = `grounded[i]` | shipped rule is `seq !== 1` (`schedule_gate.js:1210`) | §I.2 — they answer different questions |

**The common cause is not carelessness.** Each time, a number was needed and no RULE existed that
said what the number should be, so a metric was invented on the spot. An invented metric is a proxy,
and §E's whole point is that proxies here are wrong.

## §J.4 ⛔ THE GAP THAT PRODUCES THE FICTION — THE ONE THING NOT IN THIS REPO
**There is no stated rule for what a correct construction sequence must satisfy beyond DAY 0.**

DAY 0 has four written claims, so DAY 0 could be driven to zero. Past DAY 0 there is nothing, so
every measurement becomes a fresh modelling problem and §J.2 is the result.

Concretely unknown, and therefore unjudgeable today: **6,734 bearing-order violations over 106,027
judged pairs** (`scripts/knob_sweep.js`, any-of, off the shipped contact graph). That number is
REPORTED, not called a defect and not called a residue — nothing says which it is.

What the rule has to fix, in the terms it must be written in:
1. **At what granularity does precedence bind** — element, trade, task, or level?
2. **What may legitimately run concurrently** — when is an overlap a real crew working two fronts,
   and when is it a defect?
3. **Which relation carries it** — the bearing graph, the declared phase order, or the trade ladder?
   (`§KNOB_SWEEP` shows the *type* order is an EXPRESSION of the support relation, not a separate
   fact — a column stands on the slab because the slab bears it.)

Until 1–3 are written here, every number past DAY 0 is a metric someone invented, and §J.2 says what
those are worth. **Write the rule, then measure.** Not the other way round.

# §L ⛔ START HERE — SESSION HANDOFF 2026-08-27 (FINAL, end-of-session — supersedes all earlier §L
edits made during the day, which are now history, not the plan)

**Everything below "The decision that gated everything" down to "State, honestly" describes
mid-session state and is superseded by this block. Read this first.**

➡ **'resume 4D' = implement §Q.6 + §Q.7 (ORDER OF WORK: 0, D2, D5, D1, D3, D4). Hanging beams during build-up (Time Machine): read §Q (2026-11-14) — the rules, reviewed against
the shipped code and the persisted runs. It corrects §M.3/§M.5's reading of the beam population.**

## ✅ Live in production right now — verified merged, not just opened
All seven confirmed `MERGED` on `bim-ootb` (checked via `gh pr view` against the actual repo, not
recalled from chat): **#1552** storey datum is the floor · **#1554** W-PERS split-mode blind spot
closed · **#1555** the IndexedDB data-loss bug (LRU evictor deleting user edits) · **#1556**
LevelDeriver wired, flag OFF · **#1557** elevation deploy-gap closed for Hospital/Terminal/Duplex ·
**#1558** cache now persists the task grid · **#1560** the calibration-fix-equals-rejected-revert
proof. `bim-ootb`'s `deploy-pages.yml` auto-publishes on merge to `main` — no separate manual step
like this repo's docs, so all seven are live on the public site, not just merged to git.

**⚠ Loose end — CORRECTED 2026-11-14:** `bim-ootb` PR **#1551** is **not open**. `gh pr view 1551` →
`MERGED 2026-09-02` (*"§STOREY_DATUM + §TPL_LADDER_BRIDGE — DAY-0 integrity to zero"*). The earlier text
here said it was open, stale, and carried an older `buildings/patches/Duplex_extracted.db.sql` than
#1557's. **Not re-checked in this pass:** which form of that patch file `main` now carries — verify
before relying on it; do not go looking for an open PR to close.

## ⛔ Explicitly NOT done, don't assume otherwise
- **The Schedule Editor (`viewer/schedule_editor_ui.js`) has had ZERO commits and zero verification
  all day.** Still the oldest unanswered item in this whole file.
- **Live editor test (2026-08-27, HHS_Office_Federated) confirmed the INLINE TM Gantt editor works**
  (drag/clamp/cascade/persist all verified in real `§`-logs) — do not confuse this with the standalone
  Editor above, which remains untouched. One gap found and queued (not fixed): `blockedBy=TASK_X(FS)`
  is computed and logged on every clamp but never shown on screen — `4D_GANTT_TM_REFACTOR.md` §FUTURE
  item 6.
- **§I.5's design-review audit: Stage 1 and Stage 2 DONE and merged** (bim-ootb PR #1561 — the PRIMAL
  LAW witness-blindness; PR #1562 — the stair-flight support-pool gap, +204 floating fleet-wide).
  **Stage 3 hit its own stop condition** (reorders 86–98% of elements, most tasks) **and the user has
  since approved proceeding** — task windows/total days are unchanged on all three measured buildings,
  which is why. **Stages 3 (apply), 4, and 5 are NOT yet done** — they, plus the dead-air/
  reveal-distribution fix (also user-approved) and item 6 above, are all bundled into ONE task:
  ➡ **`4D_GANTT_TM_REFACTOR.md` §FUTURE item 7 — read that file, not this note, for the actual plan.**
  It requires posing a plan before any code, on purpose — don't skip that step because this note
  makes the scope sound settled.

**Read §G.0 (regain context) → §I (ownership table, now includes §I.5's audit) → §K (the mid-session
review) → `4D_GANTT_TM_REFACTOR.md` §FUTURE item 7 (the actual next task, plan-first).**

## ✅ The decision that gated everything is MADE
**USER RULING 2026-08-27: the canonical model is the TEMPLATE PATH — `schedule_author.js`
`instantiateTemplate()`.** See the banner at §A.
- `bar_model.js` / `bar_needs.js` are **not the target**. Their measured findings still read well;
  their code is not where work goes.
- **§K.1 is superseded.** It said the fixes went into the wrong model; with the ruling they went
  into the right one, and it was the SPEC (§A) that was stale. §A now carries that correction.
- **`4D_BAR_MODEL.md` §10.3 items 1-4 are no longer the plan** - they are Bar-model work. Item 5
  stands (it is about `room_walker.js`, which feeds the template path too).
- The "no edges emitted" line in §A describes the dead model. The canonical model emits edges and
  that is correct by ruling. Do not re-litigate it.

## ⛔ Therefore the plan is now, in order
1. ✅ **DONE (witness) 2026-08-27 — §K.4 datum fixed.** bim-ootb **PR #1552**, branch
   `fix/room-walker-storey-datum`, one file (`viewer/lib/room_walker.js`) + `scripts/probe_storey_datum.js`.
   - `:1191` now writes `mean(w[2] - w[5]/2)` — the FLOOR. `§STOREY_DATUM_FLOOR` logs centre and
     base side by side so the pair is never hand-re-derived again.
   - `:1353` guard removed; `§STOREY_ROW_EMIT walked/withRooms/withoutRooms` reports what the old
     guard would have dropped, and prints VACUOUS when nothing passed the >=3-wall gate.
   - **MEASURED** (`scripts/probe_storey_datum.js`, datum vs that storey's own median slab top).
     Terminal: Aras Tanah +3.072→+0.511 · Aras 01 +1.947→+0.146 · Aras 02 +1.779→+0.102 ·
     Aras 03 +1.770→**+0.001** · Aras 04 +2.374→+0.200 · Bumbung +0.638→−0.000. Fleet **22/22**
     storeys now equal mean wall BASE-z, **0/22** equal mean centre-z (was 22/22 centre).
   - Rows recovered: Terminal 6→7 (`GROUND FLOOR LEVEL`), Hospital 7→8 (`Level 7A`, a mezzanine at
     196.470 that had NO band between Level 6 @192.159 and Level 7 @199.814).
   - Guard removal verified safe: it keyed on ROOMS, not on DB presence, so it never prevented
     duplicates (Terminal already ships 6 same-name real rows per storey); those real rows carry
     `center_z` NULL on every shipped DB so the consumer's `center_z IS NOT NULL` filter never sees
     them. `stZ` only holds storeys past the >=3-wall gate, so no unwalked storey can be emitted.
   - Regression: `witness_s50_cell_engine` bad=0 · `witness_s55_identity_vs_cell` 6/0 ·
     `witness_stair_flight_assembly_merge` 4/0 · `witness_midair_zero` **10 pass/3 fail BOTH before
     and after** (run on unmodified main to confirm) with judged numbers byte-identical — those 3
     locks are item 2's re-baseline, not a regression.
   - ⛔ **Still carrying the OLD datum:** the shipped `buildings/*_meta.db` and the baked
     `buildings/patches/Terminal_meta.db.sql` (6 rows: 10.066/13.838/17.819/22.629/25.126/3.049, no
     `GROUND FLOOR LEVEL`). This PR fixes the GENERATOR only — regenerating those is a DB-content
     change and needs the patch + self-heal-loader flow.
   - ⛔ **py/js lockstep diverged:** `scripts/compile_rooms.py:1232` (bug 1) + `:1267` (bug 2) and
     the stale `build/room_walker.js:1169`/`:1253` still carry BOTH bugs. They stay in lockstep with
     *each other*, so `build/witness_room_walker_parity.js` (which compares those two, not the
     bim-ootb file) is unaffected today — but they should be mirrored, with a `ROOM_WALKER_V` bump.
2. **Re-baseline `§W_D0` after 1** - the current 14 PASS sits on a datum that is uniformly ~2m high.
3. **Write the sequence rule (§J.4)** - granularity of precedence, what may legitimately overlap,
   which relation carries it. Until it exists the 6,734 cannot be judged, and inventing a metric to
   judge it is what produced §J.2's three retractions.
4. Only then re-open anything else.

## ✅ THE TM WIRING IS SOUND — TRACED 2026-08-27, bim-ootb PR #1553
**The question "does the canonical model reach the Gantt editor?" is ANSWERED: yes. Do not
re-trace it.** `instantiateTemplate` (`schedule_author.js:425`) → `_writeTemplateSchedule` (`:965`)
persists `tasks`/`task_elements`/`task_sequences` (`:1040-1055`) → `time_machine.js
buildTaskIndex()` (`:5290`) reads those same rows back (`:5341`, `:5347`) → `gantt_model.js
buildTasks()` (`:96`) draws each bar at its **task** window (`:167-176`, `spanFrom='task'`).
The hand-off is a DB round-trip, not an object hand-off — TM never sees `instantiateTemplate`'s
return value, and it does not need to.

**§G.2's "shipped, witnessed and NEVER CALLED" is CLOSED** — `§TPL_REACHED` is green on `main`
(all four production call sites pass `template:`, replay confirms `instantiateTemplateRan=true`).
`§TPL_WIRED` (PR #1548) fixed it. Do not re-open that contradiction; it is historical.

**What was actually wrong: three holes that let the canonical model be swapped for the dead one
SILENTLY.** All three fixed in PR #1553.
1. **`schedule_author.js:715` — the fork was silent.** Falsy `opts.template` fell through to
   `SG.deriveZones` with no log line, so no downstream number was attributable to a construct.
   Both branches now emit **`§TPL_MODEL model=template|legacy-deriveZones`**. *Grep this tag
   before trusting any 4D number — it is now the cheapest way to know which model you are reading.*
2. **`rates/4D_template.json` was NOT in `sw.js PRECACHE_ASSETS`** — one failed fetch of the template
   silently drops the canonical model for a whole session. Precached; `CACHE_VERSION` → v1090.
   ➡ **FULL ACCOUNT MOVED 2026-08-27 (consolidation L2) to `prompts/4D_GANTT_TM_REFACTOR.md` §5c.**
   It is a precache/**delivery** fact; that file's 🗺 DEBUG MAP owns delivery and witness wiring.
3. **`witness_gantt_edit_coherence.js:189` passed no `template:`** — the flagship editor witness, the
   one CLAUDE.md names first, measured all 10 claims on the DEAD model. Now builds its fixture from
   the template; new claim **G-COH-10** asserts the canonical model is what was judged.
   ➡ **FULL ACCOUNT MOVED 2026-08-27 (consolidation L2) to `prompts/4D_GANTT_TM_REFACTOR.md` §5c** —
   **witness-wiring**, same reason. ⚠ **This pointer is load-bearing:**
   `viewer/tests/witness_gantt_edit_coherence.js:190` cites **this file's §L** in a live code comment,
   so the trace stays here deliberately; it is not orphaned prose.

**MEASURED (Duplex) — the two models genuinely differ under an edit:**

| | model | grid | move cascaded | result |
|---|---|---|---|---|
| before | `§AUTHOR_ZONES` | zones=21 edges=30 | **8** | 10 pass / 0 fail |
| after | `§AUTHOR_TPL` v=1.2.0 | tasks=20 edges=29 (withinLevel=16 acrossLevels=13) | **16** | 11 pass / 0 fail |

The canonical model's DECLARED edges propagate an edit to twice as many downstream tasks.
**RED CONTROL:** template moved aside → `model=legacy-deriveZones`, G-COH-10 FAILS (10/1, exit 1)
while the other ten still pass. That asymmetry is precisely why this was invisible for a session.

### ⛔ OPEN, found by this trace — do NOT re-discover
- **24 of 35 witnesses/probes that call `materializeZones` still pass no `template:`**, so they
  judge the dead model. Only `witness_gantt_edit_coherence` (this PR), the four template-specific
  tests, and 4 scripts are canonical. This is §K.2 item 2's audit with a concrete population — run
  the census with: `grep -rl materializeZones viewer/tests/*.js ./witness_*.js scripts/*.js` and
  check each for `template:`. Some may legitimately pin legacy behaviour; that is a judgement per
  file, which is why this PR did not convert them wholesale.
- **`witness_zone_cpm_duplex.js:40` hardcodes an absolute path to a DEAD scratchpad dir** from an
  old session, so it fails on unmodified `main`. Pre-existing, same bug class as the
  `38-offline-pwa.spec.js` `VIEWER_URL` item in CLAUDE.md.
- **`schedule_author_ui.js:288` reads `window._4dTemplate`**, published ONLY by `time_machine.js
  :4128` inside `_load4DTemplate()`. The author drawer is TM-owned (`time_machine.js:2912`) so the
  normal flow is safe, but the drawer opening while the template fetch is still in flight is an
  unguarded race that would silently author the dead model. Not fixed — needs a decision on whether
  the author UI should await the load or refuse.
- **`_writeTemplateSchedule`'s `displaySchedule` return (`:1144`, the `remapSolveToTasks` output)
  has NO production consumer.** The live movie re-derives its own element times via
  `_tmRescaleToTaskWindow` (`time_machine.js:4913`). Two implementations of one idea; only the DB
  task windows are shared. §B calls that rescale "PROJECT rewriting SOLVE's times" — it is still
  live on the element path, and §S8b measured it as manufacturing 100% of played floating.

## State, honestly
- ⛔ **STALE 2026-08-27 (§FUTURE item 7 stage 2, bim-ootb PR #1568) — this "DAY 0 is at zero" line no
  longer holds against current `origin/main`.** Re-run with a fresh cache: `§W_D0` now scores
  ~~`claims=13 PASS=4 FAIL=5 INCONCLUSIVE=4 RED`~~ — reproduces identically on unmodified `origin/main`
  (isolated in a clean baseline worktree), so nothing PR #1567/#1568 did caused it; something between
  whatever commit this 14/0/2 line was measured against and `a2e582b` regressed it. The "14 PASS"
  below is what this line ORIGINALLY reported and is being kept for the trail, not re-derived —
  whoever owns this lane next needs to re-baseline `§W_D0` for real (bisect the regression, don't
  assume the old table). ~~DAY 0 is at zero.~~ `§W_D0` **14 PASS / 0 FAIL / 2 INCONCLUSIVE** (`bim-ootb
  viewer/tests/witness_day0_integrity.js`). It refuses to print GREEN because two claims judged an
  empty population — both Hospital, both honest unknowns, not hidden failures.
  **⛔ RE-BASELINED 2026-09-02 (queue item A-0/A-9) — read §J.1's table, not this line.** `claims=13`
  was read off a cache covering only THREE buildings; with all four current it is
  **`claims=16 PASS=5 FAIL=8 INCONCLUSIVE=3`**, on the PLAYED layer. So the "13" figure is not a
  regression signature at all, and **B-1 must not be dispatched to bisect it** — there is nothing
  there to bisect. The genuinely open question is unchanged: C2/C3/C4's FAILs are real on the layer
  that plays, and nobody has yet attributed them to a commit.
- ✅ **0 of 718 `IfcColumn`** start before the slab/footing that bears them.
- ✅ **§K.4 FIXED 2026-08-27 (bim-ootb PR #1552)** — was: injected storey datum = mean wall
  CENTRE-z, 0.64–3.16 m above the floor, so `§STOREY_DATUM` assigned every element one level DOWN,
  uniformly (the witness passed anyway *because* the offset was uniform). Now mean wall BASE-z;
  fleet 22/22 storeys match base-z, Terminal max error 3.072 → 0.511 m. **The CODE is fixed but the
  SHIPPED DBs and baked patches still carry the old datum** — see §L item 1's two ⛔ sub-items
  before trusting any level-based number read off a shipped DB.
- ❓ **6,734 bearing-order violations / 106,027 pairs** — REPORTED, not judged. No rule exists
  saying what a correct sequence must satisfy beyond DAY 0 (§J.4). **Do not invent one to make the
  number mean something** — that is what produced §J.2's three retractions.

## Where the work is
`bim-ootb` branch **`feat/day0-unsupported-probe`** (pushed): `witness_day0_integrity.js`,
`cache_4d_run.js`, `knob_sweep.js`, `probe_day0_unsupported.js`, `probe_enclosure_geometry.js`,
`§STOREY_DATUM`, `§TPL_LADDER_BRIDGE`, 3 name overrides, `buildings/patches/Duplex_extracted.db.sql`.
`bim-compiler` **`fable/meshdb-livewire`**: this file, `CLAUDE.md` PRIMAL LAW + §I, `tools/extract.py`.

## Two habits this session paid for — keep them
1. **`node scripts/cache_4d_run.js`** runs the pipeline ONCE per building and persists
   `witness.log` + `run.json`. 119,568 elements read back in **0.43 s**. Never re-run
   `materializeZones` to answer a question a persisted run already answers, and **never wrap it to
   silence `console.log`** — the shipped `§`-log is the evidence (PRIMAL LAW clause 3).
2. **Re-read §E and §I before each new measurement**, not once at startup (§J.0). Three retractions
   in one session were all errors already listed in this file, which had been read that morning.

---

### Q.20.1 THE OBJECTIVE, RESTATED BY THE OWNER (2026-11-18, verbatim)
> *"My objective is that it is industry compliant 4D scheduling for full ERP integration that users can easily edit on screen or its JSON file. And that nothing is breaking. Not just hanging items but any model dropped into it, will get a good enough if not perfect 4D/5D rendition worked out."*
Asked *"is our objective achieved?"*, the answer given was **not yet**, measured against that sentence:
| part of the objective | state on 2026-11-18 |
|---|---|
| hanging items | played-layer midair 429 / 2,395 / 247 / 144 (Hospital / Terminal / Duplex / HHS) at the start of the lane → 3 elements out of order across the seven buildings, each named (§Q.17) |
| the editor | six steps merged (§Q.19.15); every check is node + stand-in canvas — **never a real pointer in a real browser** |
| industry-compliant 4D | **NOT ASSESSED.** No witness compares a schedule to a scheduling standard or to a planner's programme. P6 / MS Project import-export and CPM float exist in code and were not tested in this lane. "Compliant with what" is not defined yet — an owner question (§Q.20.4) |
| full ERP integration | **NOT ASSESSED** here. One known gap: the BOQ prices every beam as steel (§Q.18.3), so 5D cost is wrong for concrete frames |
| easy edit as JSON | **NOT TOUCHED, NOT TESTED** in this lane (`rates/4D_template.json`, the settings JSON editor, `witness_json_4d5d_live.js` exist) |
| nothing is breaking | the 13 gates are green when run, but **CI does not run `scripts/run_4d_gates.sh`** (0 mentions in `.github/workflows/ci.yml`), so another lane can break 4D unnoticed; seven older witnesses are red on main (§Q.19.6) |
| any model dropped in | **UNPROVEN.** Every number comes from the same seven buildings the rules were tuned on. Untried models are on disk: `~/bim-ootb/buildings/` `SampleCastle_extracted.db`, `TermRooms_extracted.db` (+ `_geo`), `BakeFilm_material_extracted.db`; cache dirs also name `SHED`, `Building_A` |
## 2026-11-20 UAT CONSTRAINT on 4D corrections (from the UAT lane; read before changing what the Shed's 4D shows)
**Owner (verbatim):** *"There is another session i stop from 'resume 4D' because i want to ask u if 4D schedule correction will affect our UAT? If so, can not fingerprint the schedule values. Qualitiative proof is enough."*
**Measured:** the UAT's answer key (`uat/Shed_UAT_pack_20261115.zip` on OCI) holds no schedule data: `schedules`, `tasks`, `task_sequences` and `task_elements` all have 0 rows. The UAT Run Checker therefore judges no 4D value, and a 4D correction does not change any checker verdict.
**What the UAT Guide (BIMCompiler `docs/CapexUATGuide.md`) asks of 4D, all qualitative:**
- B3.1: *note* the finish date (Time Machine, key T); no value is checked.
- B3.5: after the B3.2 lag edit (+5 days on each edited row), *"the finish date moved by the days you added; the day counter and the placed count rise as the parts go up in order"*.
**Keep true while correcting 4D:**
1. A lag added to an edited row still moves the Shed's finish date later. If a correction takes that row off the path that drives the finish, B3.5's words need a guide note: tell the UAT lane, do not let it silently break.
2. The parts still go up in order in Time Machine.
3. Do not write schedule rows into the Shed's Modeller/Viewer export. If that becomes necessary, the checker must leave the schedule tables out of its B2.8 count (bim-ootb `prompts/UAT_KIT.md` §3).
Exact dates and durations may change freely: no UAT step or checker stage fingerprints them.
### Q.70 POINTER 2026-12-23 (from the Modeller 2D lane; full record: `prompts/MODELLER_MASTER.md` §MODELLER-2D, the block "SESSION 2026-12-23 (fourth)") — measured, nothing in 4D changed
Three facts about the compiled storey rows (`spatial_structure`, guid `STC_*`: the owner's third candidate, `center_z`), for whoever next works §I's storey-ladder row or §Q.36.4 item 4:
1. **On the LIVE Hospital the rungs 4D bands on depend on what the user did first.** The served patch (`patches/Hospital_meta.db.sql`, §S21) gives 7 rungs at wall MID-height (168.735 … 201.429) on every load; the file's 56 stated `elevation` rows are in the file's own frame (0 to 34 m) and the owner says `OUT_OF_FRAME`.
   Once the room routine has run in the page (Find panel, Fly tour, and since 2026-12-23 the 2D panel when no storey has a stated floor), the rows are the walker's 8 rungs at mean wall BASE (166.063 … 199.814, `§STOREY_DATUM_FLOOR`). Until 2026-12-23 that lasted one visit (the patch put the old rows back and the stamp hid it); now the routine runs again on each visit that asks for rooms.
   The cure that removes the dependence is the one §Q.36.4 item 4 already names: Hospital's stated storeys in the geometry's frame (`storey_elevation`), through the gates.
2. **The walker's storey rows now say what their number is:** `predefined_type='WALL_BASE_MEAN'`. Patch rows and older compiles carry no mark. `_storeyDatumCandidates` does not read the column; its choice is the same with and without the mark (W-FLOOR-FROM-ROOMS F5).
3. **Mean against median wall base, judged by the doors a plan cut at floor + 1.2 m passes through** (the walker's own wall set, seven models, 1,616 doors; `~/.cache/rvt_bridge/runs/modeller_2d/step_floor_rooms/mean_vs_median.log`): mean 1,576, median 1,583.
   Median is better on Hospital (433 against 430 of 433; it equals the stated level to the millimetre on Level 1, 2 and 6, and sits 7 cm above it on Level 3, 4 and 5) and on JKR (38 against 31 of 65), worse on LTU (600 against 603 of 606), equal on Duplex, Clinic, Terminal, HHS.
   JKR '01 Aras Satu' fails under both (its 33 doors begin 1 m below the base of the walls that carry the same storey name: 0 of 33 by the mean, 7 of 33 by the median). No change is proposed on this evidence; it is here so the number is not measured a third time.

---

## WHERE A SECTION WENT (heading, archive file A, B or C as named at the top, line there)

| heading | file:line | inside it |
|---|---|---|
| ▶ RESUME 4D — START HERE (the owner types "resume 4D"; this block is the whole … | A:4 |  |
| §F WHAT IS ACTUALLY MEASURED TODAY (2026-08-26), so nobody re-derives it | A:27 |  |
| ⛔ RESUME | A:45 |  |
| §G RESUME — 2026-08-26 session close | A:58 |  |
| §G.1 ⚠ THE USER IS DEEPLY FRUSTRATED. READ THIS BEFORE YOU TYPE ANYTHING. | A:65 |  |
| §G.2 WHAT IS DONE | A:91 |  |
| §G.3 ⛔ OPEN, IN THEIR PRIORITY ORDER | A:111 |  |
| §H THE DAY-0 RESIDUE, RE-MEASURED 2026-08-26 — §G.3 item 1 was the wrong class | A:120 |  |
| §H.1 A 0 FROM AN EMPTY POPULATION IS NOT A PASS — the probe now says so itself | A:135 |  |
| §H.2 CAUSE — both sub-causes are rows in §E's own table of proxies | A:154 |  |
| §H.3 ⛔ §TPL_LAYER_ORDER MAKES THE NUMBER WORSE, AND ITS OWN WITNESS SAYS PASS | A:186 |  |
| §H.4 SHARED-WORKTREE HAZARD — hit live, this session | A:201 |  |
| §H.5 ONE STALE NUMBER IN §G.2 | A:213 |  |
| §H.6 ⛔ NEXT | A:221 |  |
| §I.1 ✅ CLOSED (re-verified 2026-09-15) — "S supports T" no longer disagrees, by … | A:234 |  |
| §I.3 ⛔ THE LEVEL RELATION IS THE ONE THAT IS ACTUALLY BROKEN | A:274 |  |
| §I.3a THE OWNER IS NOW LevelDeriver — WIRED, MEASURED, AND LEFT OFF (2026-08-27) | A:371 |  |
| §I.5 AUDIT OF EVERY REMAINING ROW (2026-08-27, read-only sweep) | A:462 | §I.5 476 · §I.5a 518 · §I.5b 608 · §I.5c 638 · §I.5c 692 · §I.5d 717 · §I.5d 737 · §I.5e 791 · §I.5e 803 · §I.5f 851 · §I.5g 892 · §I.5h 930 · §I.5i 961 · §I.5j 1001 · §I.5k 1106 |
| §I.6 ✅ THE DECLARED DATUM LADDER MUST BE IN THE GEOMETRY'S VERTICAL FRAME … | A:1146 | §I 1254 |
| §J.1 ✅ WHAT IS AT ZERO, AND HOW IT IS CHECKED | A:1261 |  |
| §J.3 ⛔ THERE ARE TWO MODELS AND ONLY ONE RUNS | A:1328 |  |
| §J.5 THE SWEEP HARNESS EXISTS AND IS CHEAP | A:1344 |  |
| §K THOROUGH REVIEW — SPEC vs MODEL vs PLAN (2026-08-27, user-requested) | A:1354 |  |
| §K.1 THE MODEL IN THIS FILE IS NOT THE MODEL THAT RUNS | A:1356 |  |
| §K.2 THE PLAN ALREADY EXISTS AND I DID NOT FOLLOW IT | A:1374 |  |
| §K.3 ⛔ ITEM 5 ALREADY NAMED THE FIX — AND SAID MY EXTRACTOR CHANGE WAS NOT NEEDED | A:1390 |  |
| §K.4 NEW, MEASURED IN THIS REVIEW — THE INJECTED DATUM IS MID-WALL, NOT A FLOOR | A:1407 |  |
| §K.5 ⛔ PLAN — IN THIS ORDER, AND IT IS NOT MINE | A:1430 |  |
| §J.6 §W_D0_ATTRIBUTION — EVERY ONE OF THE EIGHT PLAYED-LAYER FAILS, ATTRIBUTED … | A:1455 |  |
| §J.6.1 THE TABLE | A:1468 |  |
| §J.6.2 THE THREE WITNESS DEFECTS, EACH AGAINST AN §I ROW | A:1484 |  |
| §J.6.3 ⛔ CORRECTION TO §I — deriveStoreyMergeMap DOES NOT RUN, ON EITHER BUILDING … | A:1490 |  |
| §J.6.4 TWO REAL ITEMS THIS ATTRIBUTION SURFACED — MEASURED, DELIBERATELY NOT SHIPPED … | A:1500 |  |
| §J.6.6 ⛔ CORRECTION 2026-09-02 — ROW 8 AND ITS §W_D0A CLAIM A4 ARE NOW UNJUDGED, NOT … | A:1532 |  |
| §J.6.5 WHAT WOULD MOVE THE VERDICT, IN ORDER | A:1567 |  |
| §M REVIEW 2026-09-04 — FOUR QUESTIONS ON THE POST-#1641 BANDING (REPORT ONLY — … | A:1579 |  |
| §M.0 THE INSTRUMENTS FIRST — three things about the cache you must know before … | A:1586 |  |
| §M.1 Q1 — IS THE GENERATE/EDIT PATH INTACT? — INTACT: yes. PROVEN END-TO-END ON THE … | A:1609 |  |
| §M.2 Q2 — IS THE DISPLAY DISTORTION GONE? — The AXIS stretch is gone (0.0 d on all … | A:1637 |  |
| §M.3 Q3 — MIDAIR GOVERNANCE — 539 on Hospital META (played), of which ~22 (4 %) are … | A:1662 |  |
| §M.4 Q4 — BUILDUP: IS ANYTHING STILL ONE-SHOT? — Yes, floor slabs. And #1605's … | A:1704 |  |
| §M.5 RANKED FINDINGS (nothing fixed — what a fix would take) | A:1744 |  |
| §M.6 OWNERSHIP — rows §I lacked, surfaced by this review | A:1788 |  |
| §N _contactGraph'S OWN ORPHAN COUNT REUSES grounded[i] FOR THE EXEMPTION §I.2 ALREADY … | A:1798 |  |
| THE DEFECT THIS PROVES OR DISPROVES | A:1806 |  |
| MEASURED — via the REAL shipped owner, not a re-derivation | A:1817 |  |
| THE MECHANISM'S CONSEQUENCE FOR THE 4D BAKE | A:1874 |  |
| §FIX — proposed direction, NOT implemented, for whoever picks this up | A:1883 |  |
| WITNESS CLAIMS (for whoever implements §FIX) | A:1908 |  |
| CROSS-REFERENCE | A:1926 |  |
| §O THE "FLOATING BLUE PIECE" IN THE HHS BAKE IS A CEILING PANEL, PAINTED WITH ANOTHER … | A:1935 |  |
| §O.0 THE SIGHTING — CONFIRMED FROM THE BAKED FRAMES, NOT FROM THE REPORT | A:1940 |  |
| §O.1 IDENTIFICATION — BY CAMERA FIT, NOT BY EYE | A:1960 |  |
| §O.2 ⛔ WHY IT IS BLUE — THE BATCH BUCKET KEY OMITS ifc_class, THE BUCKET'S MATERIAL … | A:2005 |  |
| §O.3 ⛔ WHY IT IS EARLY — MEASURED, ROOT CAUSE NOT ISOLATED. OPEN. | A:2061 |  |
| §O.4 RELATION TO §N — §N IS REAL AND REPRODUCES, BUT IT IS A DIFFERENT ELEMENT | A:2111 |  |
| §FIX-O.2 — PUT ifc_class IN THE KEY THAT DECIDES THE MATERIAL | A:2132 |  |
| §PREDICTION — WRITTEN BEFORE THE FIX WAS RUN. FALSIFIABLE. | A:2142 |  |
| §WITNESS CLAIMS — viewer/tests/witness_batch_bucket_class_paint.js | A:2154 |  |
| §O.5 WHAT IS LEFT UNDONE, DELIBERATELY | A:2172 |  |
| §O.6 ⛔ RETRACTION OF METHOD — THE FRAME/CAMERA/IoU IDENTIFICATION IN §O.1 IS RETIRED … | A:2182 |  |
| §O.7 §O.3 REOPENED — SETTLE THE VISIBILITY GATE BY SLICING IT, NOT BY BAKING IT | A:2213 | §WITNESS 2232 · §TM_VIS_AUDIT 2267 · §PREDICTION 2281 |
| §P §N's ENGINE FIX SHIPPED (bim-ootb PR #1717) — TWO FOLLOW-UP DEFECTS FOUND IN ITS … | A:2299 |  |
| §FIX — proposed direction, NOT implemented | A:2340 |  |
| WITNESS CLAIMS (for whoever implements §FIX) | A:2366 |  |
| §I.1a SPEC (2026-10-06) — collapse the two "S supports T" copies onto ONE owner … | A:2385 | §I.1a 2405 · §I.1a 2406 |
| §CAPEX-R1 (2026-11-03, cross-ref from bim-ootb prompts/CAPEX_DASHBOARD.md §5.1/§5.2) … | A:2418 |  |
| §SHIM-FACING — can the walker's shim mount face fix 4D placement? MEASURED 2026-11-09 … | A:2425 |  |
| §Q HANGING BEAMS DURING BUILD-UP — THE RULES, REVIEWED (2026-11-14, user: "we have … | B:4 |  |
| §Q.0 WHAT THIS SECTION CORRECTS | B:14 |  |
| §Q.1 THE RULES THAT DECIDE WHEN A BEAM APPEARS — as shipped, one row each | B:27 |  |
| §Q.2 MEASURED — every beam, by the relation the election chose (PLAYED layer) | B:46 |  |
| §Q.3 WHAT THE NUMBERS SAY ABOUT THE RULES — three gaps, none of them "the frame" | B:69 |  |
| §Q.4 WHAT IS NOT KNOWN — do not fill these in | B:96 |  |
| §Q.5 THE DECISIONS THIS LEAVES WITH THE OWNER — ✅ all four answered 2026-11-14, see §Q.6 | B:110 |  |
| §Q.6 ▶ RESUME 4D — THE FOUR DECISIONS, ADVISED AND ADOPTED AS THE SPEC (2026-11-14) | B:128 |  |
| §Q.6 RESULTS — D2, 2026-11-14 (bim-ootb branch fix/4d-d2-struct-no-carrier, pushed, … | B:226 |  |
| §Q.7 COLUMNS BEFORE THE SLAB THEY STAND ON — MEASURED 2026-11-14 (owner: "Do floor … | B:242 |  |
| §Q.8 OPEN AFTER D2 + D5 — named, not fixed (2026-11-14) | B:318 |  |
| §Q.9 ONCE-OVER — SPEC vs CODE vs THE FOUR CONSUMERS (2026-11-17, owner: "Give it a … | B:346 | §Q.9.1 355 · §Q.9.2 373 · §Q.9.3 385 · §Q.9.4 397 |
| §Q.10 RESUME 4D, 2026-11-17 — STEP "GATE-4 REPAIR" DONE; WHAT THE REPAIRED WITNESS … | B:404 |  |
| §Q.11 RESUME 4D, 2026-11-17 — ASSEMBLY-ORDER WITNESS ✅ · D1 MEASURED AND ⛔ HELD ON … | B:428 | §Q.11.1 429 · §Q.11.2 432 · §Q.11.3 463 |
| §Q.12 RESUME 4D, 2026-11-17 — D3, D6, D1, D7, D8, D4 ALL MERGED (owner: "just proceed … | B:471 | §Q.12.1 499 · §Q.12.2 505 · §Q.12.3 511 |
| §Q.13 CHASE TO ZERO, 2026-11-17 (owner: "proceed to chase down issues till zero") — … | B:517 | §Q.13.1 531 · §Q.13.2 540 · §Q.13.3 544 |
| §Q.14 RESUME 4D, 2026-11-18 — WORKING §Q.13.3 (the still-red list), one item at a time | B:552 | §Q.14.1 553 · §Q.14.1 560 · §Q.14.2 577 · §Q.14.3 585 · §Q.14.4 592 · §Q.14.5 597 · §Q.14.6 601 · §Q.14.7 605 · §Q.14.8 611 · §Q.14.9 622 |
| §Q.15 RESUME 4D, 2026-11-18 (owner: "Proceed") — WORKING §Q.14.9, in its order | B:628 | §Q.15.1 629 · §Q.15.1 634 · §Q.15.2 636 · §Q.15.2a 650 · §Q.15.3 665 · §Q.15.4 675 |
| §Q.16 RESUME 4D, 2026-11-18 (owner: "Proceed with next. Advice on the question.") — … | B:681 | §Q.16.1 683 · §Q.16.2 690 · §Q.16.3 699 · §Q.16.4 704 |
| §Q.17 THE THREE DAY-0 QUESTIONS — ANSWERED BY THE OWNER 2026-11-18, IMPLEMENTED … | B:710 | §Q.17.1 713 · §Q.17.2 725 |
| §Q.18 THE CONCRETE-BEAM CREW RATE — RESEARCHED AND SET (owner 2026-11-18: "research … | B:730 | §Q.18.1 731 · §Q.18.2 739 · §Q.18.3 751 |
| §Q.19 THE GANTT EDITOR — OWNER'S VISION 2026-11-18, SPEC (details at Claude's … | B:757 | §Q.19.1 759 · §Q.19.2 762 · §Q.19.3 768 · §Q.19.4 775 · §Q.19.5 785 · §Q.19.6 806 · §Q.19.7 826 · §Q.19.8 842 · §Q.19.9 859 · §Q.19.10 877 · §Q.19.11 898 · §Q.19.12 918 · §Q.19.13 936 · §Q.19.14 954 · §Q.19.15 972 |
| §Q.20 ▶ RESUME HERE — SESSION HANDOVER 2026-11-18 (owner: "update prompt for new … | B:990 |  |
| §Q.20.2 IN PROGRESS WHEN THE SESSION CLOSED — the edit witnesses on the PLAYED layer, … | B:991 | §Q.20.3 1004 · §Q.20.4 1010 · §Q.20.5 1013 |
| §Q.21 ▶ RESUME HERE — SECOND HANDOVER 2026-11-18 (owner: "wrap up, resume in new … | B:1018 | §Q.21.1 1020 · §Q.21.2 1036 · §Q.21.3 1052 · §Q.21.4 1054 |
| §Q.22 RESUME 4D, 2026-11-18 (third session) — WORKING §Q.21.4 IN ITS ORDER | B:1062 | §Q.22.1 1063 · §Q.22.2 1082 · §Q.22.3 1094 · §Q.22.4 1101 · §Q.22.5 1106 · §Q.22.6 1112 · §Q.22.7 1125 |
| §Q.23 SANDBOX TRIALS OF THE THREE OWNER DECISIONS, 2026-11-18 (owner: "Help me decide … | B:1140 | §Q.23.1 1142 · §Q.23.2 1155 · §Q.23.3 1174 |
| §Q.24 THE RIGHT ANSWERS TO §Q.23, FOUND AND SANDBOX-TESTED (owner 2026-11-18: "Find … | B:1181 | §Q.24.1 1182 · §Q.24.2 1199 · §Q.24.3 1203 |
| §Q.25 APPLYING §Q.24 (owner 2026-11-18: "go") | B:1207 | §Q.25.1 1208 · §Q.25.2 1213 · §Q.25.3 1227 · §Q.25.4 1233 · §Q.25.5 1238 |
| §Q.26 RESUME 4D, 2026-11-18 — DCMA CHECK 1 CLOSED (bim-ootb #3315 MERGED) | B:1245 |  |
| §Q.27 THE LONG MEP ROUGH-IN TASKS — MEASURED, CAUSE FOUND, ONE OWNER DECISION … | B:1258 |  |
| §Q.28 PIPE WORK BY ITS OWN CREW (owner 2026-11-18: "Go" on §Q.27) | B:1273 | §Q.28.1 1274 · §Q.28.2 1285 · §Q.28.3 1293 · §Q.28.4 1302 |
| §Q.29 LTU'S LONG MEP ROUGH-IN TASKS — DUCTWORK ON THE PLUMBER CREW, FOUND BEFORE THE … | B:1320 | §Q.29.1 1321 · §Q.29.2 1330 · §Q.29.3 1341 |
| §Q.30 THE FLOATING SLAB AT 0:01 IN THE HHS FILM — THE FILM PLAYS THE STORED SEPTEMBER … | B:1358 | §Q.30.1 1359 · §Q.30.2 1381 · §Q.30.3 1388 |
| §Q.31 THE PICTURE PLAYS THE SCHEDULE THE GANTT SHOWS — SPEC (2026-11-19, owner on … | B:1395 | §Q.31.1 1396 · §Q.31.2 1401 · §Q.31.3 1411 · §Q.31.4 1421 |
| §Q.32 "STAIRS FIRST, CONNECTING FLOORS MISSING" + WHY IT KEEPS HAPPENING (2026-11-19, … | B:1439 | §Q.32.1 1440 · §Q.32.2 1450 · §Q.32.3 1460 |
| §Q.33 THE SHIM-ANCHOR MODEL — SPEC FOR A SANDBOX POC (2026-11-19, owner, worked … | C:4 | §Q.33.1 10 · §Q.33.2 19 · §Q.33.3 30 · §Q.33.4 36 · §Q.33.5 44 · §Q.33.6 53 · §Q.33.7 64 · §Q.33.8 77 · §Q.33.9 86 · §Q.33.10 106 · §Q.33.11 123 · §Q.33.11 130 · §Q.33.12 139 |
| §Q.34 RESULT — the W-FC-1x cross-task residue MEASURED (2026-11-19, §Q.33.12 item 1; … | C:159 | §Q.34.1 181 |
| §Q.35 RULINGS (2026-11-19, owner: "u make the rulings" — made by the session under … | C:189 | §Q.35.1 196 · §Q.35.2 208 · §Q.35.3 222 · §Q.35.4 231 · §Q.35.5 237 |
| §Q.36 MEASURED (2026-11-20, §Q.35.5 item 1; CPU only; probe + logs … | C:244 | §Q.36.1 259 · §Q.36.2 270 · §Q.36.3 286 · §Q.36.4 303 · §Q.36.5 312 |
| §Q.37 THE SHIM-ANCHOR MODEL — PLAN TO SHIP (2026-11-20, owner after the §Q.33 review … | C:343 | §Q.37.1 350 · §Q.37.2 361 · §Q.37.3 390 · §Q.37.4 423 · §Q.37.5 430 |
| §Q.38 LTU IS LIVE — §Q.36.5's order of work DONE (2026-11-20, owner: "send the LTU … | C:441 | §Q.38.1 461 |
| §Q.39 SPEC — S3 first reader: STANDARD PRACTICE FOR ALL, a suspended ceiling is … | C:476 | §Q.39.1 497 · §Q.39.2 516 |
| §Q.40 SPEC — S4: hung filing follows the BOND chain (2026-11-20, owner: "Proceed"; … | C:527 | §Q.40.1 540 · §Q.40.2 559 |
| §Q.41 SPEC — S3c REDESIGNED: bonds ADD carriers to the solve, behind a flag … | C:567 | §Q.41.1 579 · §Q.41.2 599 |
| §Q.42 — §E1_BOND_CARRIERS ON BY DEFAULT (2026-11-20, owner: "proceed"; §Q.41.2 item … | C:608 | §Q.42.1 623 |
| §Q.43 SPEC — the bond's above host must be the FIRST offerer above, and joins must be … | C:631 | §Q.43.1 663 · §Q.43.2 697 |
| §Q.44 SPEC — what a covering IS comes from the file: IfcCovering.PredefinedType … | C:706 | §Q.44.1 739 · §Q.44.2 765 |
| §Q.45 — Terminal's coverings carry their declared type too (2026-11-20, owner: … | C:775 | §Q.45.1 787 |
| §Q.46 SPEC — a slab that structure stands on IS structure (rule B, §Q.33.2) … | C:795 | §Q.46.1 815 · §Q.46.2 826 |
| §Q.47 — THE DECLARED COVERING TYPES ARE IN THE BUCKET (2026-11-20, owner go: "yes as … | C:836 | §Q.47.1 864 |
| §Q.48 SPEC — a slab the run files as a FINISH is a floor finish in the bond table … | C:871 | §Q.48.1 884 · §Q.48.2 894 |
| §Q.49 — OWNER, 2026-11-20: "Follow your advice" (on the four open items of §Q.48.2) — … | C:908 | §Q.49.1 931 · §Q.49.2 951 · §Q.49.3 958 |
| §Q.50 SPEC — MEASURE ONLY: "an element fixed to a side or resting on something is not … | C:973 |  |
| §Q.51 SPEC — MEASURE ONLY: every Duplex box centre against the source file … | C:987 | §Q.50.1 997 · §Q.51.1 1019 · §Q.51.2 1036 |
| §Q.52 REVIEW BACK — owner, 2026-11-22, after testing the Time Machine: "it is still … | C:1047 | §Q.52.1 1074 |
| §Q.53 REVIEW BACK, part 2 — owner, 2026-11-22: "Hospital, i ran the Time Machine" · … | C:1083 | §Q.53.1 1106 |
| §Q.54 SPEC — THE CANVAS IS A FUNCTION OF THE CURSOR (2026-11-22, owner: "Go. Stay … | C:1116 | §Q.54.1 1139 · §Q.54.2 1179 |
| §Q.55 SPEC — ONE ELEMENT BOX, ONE SCHEDULED POPULATION (2026-11-22, owner: "do what … | C:1188 |  |
| §Q.56 ▶ RESUME HERE (2026-11-22, owner: "I need to unravel this hell. Give a sane way … | C:1217 |  |
| §Q.58 ▶▶ RESUME HERE (2026-11-22, owner: "how do other software do such build up … | C:1235 | §Q.58.1 1255 |
| §Q.59 ▶▶ RESUME HERE (2026-11-22, "resume 4D" session) — METHOD x LOCATION IS BUILT; … | C:1268 | §Q.59.1 1343 · §Q.59.2 1354 · §Q.59.3 1361 |
| §Q.60 SPEC — HUNG WORK GOES IN AFTER ITS HANGER (2026-11-22, owner: "Remedy") | C:1364 | §Q.60.1 1376 |
| §Q.61 ▶▶ RESUME HERE (2026-11-22, owner: "The numbers look minimal, do you think we … | C:1397 |  |
| §Q.62 HOSPITAL BAKE ON THE NEW ORDER (2026-11-22, owner: "tell me when it lands, then … | C:1428 |  |
| §Q.63 THE BAKE FLICKER — CAUSE, FIX, AND THE REDO ON THE SAVED HOSPITAL FILE … | C:1446 |  |
| §Q.64 ▶▶▶ RESUME HERE — SESSION CLOSE 2026-11-22 (owner: "wrap up, update context in … | C:1472 |  |
| §Q.65 HHS HI-RES BAKE ON THE NEW ORDER (2026-11-22, owner: "Do a HHS bake, from saved … | C:1496 |  |
| §Q.66 ▶▶▶ RESUME HERE — DELETION DONE + TERMINAL HI-RES BAKE (2026-11-22, owner: "Do … | C:1511 |  |
| §Q.67 THREE LOW-RES BUILD-UP BAKES: SHED, JEBEL, JKR (2026-11-23, owner: "Do a silent … | C:1539 |  |
| §Q.68 HI-RES 4D5D BAKES + THE FILM "BAKE OF 3 PROJECTS" (2026-11-23, owner: "build up … | C:1563 |  |
| §Q.69 RVT REFEREE (2026-12-16) — does the .rvt CONFIRM or CORRECT the 4D pipeline's … | C:1591 | §Q.69R.0 1600 · §Q.69R.1 1605 · §Q.69R.2 1614 · §Q.69R.3 1619 · §Q.69R.4 1627 · §Q.69R.5 1632 · §Q.69R.6 1655 · §Q.69R.7 1667 · §Q.69R.8 1671 · §Q.69R.9 1683 · §Q.69R.10 1692 · §Q.69R.11 1704 · §Q.69R.12 1731 · §Q.69R.13 1742 |
