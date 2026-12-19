# ▶ RESUME HERE ('resume cw'): **LATEST = session 8 (2026-12-19): §14 item (1) DONE — MRP/CRP port spec = bim-ootb `prompts/mfg/LIBERO_MRP_SPEC.md` (PR #4124 merged, #4130 auto-merge). Item (2) legacy baseline GW1 ✅ measured on 3 levels (2 MOs, 3 requisitions, 5 notices) after finding **LG22** (a cold-started legacy server writes no MRP rows: Libero's validator never registers; pilot fix = `snapshot.sh libero`). Step (3) L1 ✅ (bim-ootb PR #4132: BOM line saves set LowLevel; W-LIBERO-MRP PASS 4; CW builder PASS 49, facts identical). MRP port ✅ (bim-ootb PR #4133): GW1 twin vs legacy `DIFF judged=200 diffs=3`, every row matches; the 3 = **NUM-SCALE** (legacy prints a stored numeric with PG scale `100.000000000000`, twin `100`) = an open twin-store defect. **NUM-SCALE spec written (bim-ootb `prompts/mfg/LIBERO_MRP_SPEC.md` §NUM-SCALE, PR #4134): a KERNEL store change (`model_layer.js:48` REAL), owned by the parity lane — same class as `model_requisition.js:13`; recommendation = numerics stored as TEXT plain form, measure perf/query surface first.** **#4132 (L1) + #4133 (MRP port) + #4134 (NUM-SCALE spec) MERGED 2026-12-19 (main 17e387ef; CI needed `scripts/bump.js erp/model_master.js --write`: a worktree runs it only with node_modules linked from ~/bim-ootb). NEXT FIRST: CRP port (53020) per the spec; NUM-SCALE is picked up in the parity lane (`resume parity`), then R1-R5/C1-C2 legacy cases, then CW S13 + §14.2 master schedule → 4D5D. Read §14.1 + bim-ootb `prompts/mfg/LIBERO_MRP_SPEC.md` Order of work.** Owner: "Good film" (session 7).** — *(session 7 headline follows)* **Session 7 close 2026-12-19.** Both films DONE: film 1 `~/Videos/CivilWorks_Model_to_ERP_EN_v3b_2026-12-18.mp4`, sequel `~/Videos/CivilWorks_Project_ERP_Setup_EN_2026-12-19.mp4` (§13). Merged/sent this session: bim-ootb #4111, #4112, #4118 (whole Libero menu); Libero upstream PR #13 (LG19) + #14 (LG20) open at pshepetko/org.idempiere.mfg. Pilot: bundle 411 = `org.idempiere.mfg_12.0.0.202612190512.jar` (LG10+LG19+LG20 build fixes), oracle 410 has op `mfgchain`, case fixtures reverted. **NEXT SESSION, FIRST ITEM: §14 — MRP + capacity planning spec for the construction job (owner said yes 2026-12-19): read MRP.java / CRP.java, write the port spec, legacy baseline cases.** **Open, none blocking:** (1) collector FORM shows a blank Manufacturing Order lookup — compare with legacy (twin L&F rule); (2) LG17 on the pilot (needs the Order Receipt & Issue form path); (3) LG21 kernel per-element calculateFG (no effect on CW numbers); (4) LG15 MRP/CRP processes unported; (5) watch PR #13/#14 upstream. Earlier state follows. — *(was:)* state at session close 2026-12-18 (fourth session). FILM DONE: `~/Videos/CivilWorks_Model_to_ERP_EN_v3b_2026-12-18.mp4` (272 s master) + `_share.mp4` (29.0 MB). Shape and every fact: §9 (snips + cards), §10 (v3, BOQ boosted), §11 (v3b, Civil layers + prior art/credentials). Read §11 first. **SEQUEL PLANNED 2026-12-18: "Civil Works Project - ERP setup" = §12** (BOQ from products/BOM/price lists → Project Order → Libero set up in detail; PWD Bangladesh SoR 2022 rates). PILOT STATE 2026-12-18: snapshot `~/.cache/bim_bridge/snapshots/idempiere_pilot_20261218_202222.dump`; Libero bundle 411 ACTIVE on the pilot (built from `340e536`, the iDempiere-13 commit, = `b2adfea` minus package moves; jar `~/.cache/libero_src/build/`); 2Packs 1.0.0-1.0.2 in, 31 processes on org.libero; LG10 found + fixed in the pilot build (bundle 411 = ...2040.jar), LG1 CLOSED (legacy completes a PP_Order), LG11 recorded (§12.8). Oracle bundle 410 gained op `packin`. G1 RollUpCosts DONE = bim-ootb PR #4102 MERGED 2026-12-18 (bc510574). Prospect1.md got §1A (the chain). **OWNER FILM DIRECTIVE (2026-12-19, verbatim): "The good Mfg workings has to be shown in the film where CW truly uses a Mfg process and its closing prior card has to affirm such novelty data first value chain".** So the sequel film SHOWS the Libero beats this lane proved on Civil Works data (award → Project Order → Make-to-Order works order for the piles: BOM snapshot, 316-day routing on 12 rigs, MRP rows; then receipt/issue + cost collectors once built), every beat a `§ERP_FILM_FACT` from the builder/twin, never a mock; and the card BEFORE the closing card affirms the novelty: a DATA-FIRST value chain (model quantities + public PWD rates → recipes → rolled-up costs → quote → project → order → works orders, no number typed). **SEQUEL FILM BUILT 2026-12-19: `~/Videos/CivilWorks_Project_ERP_Setup_EN_2026-12-19.mp4` (201 s) — read §13 (recorder, take, build, witness, open items).** **SESSION 7 (2026-12-19) — read §12.5 (f) + §12.8 LG15-LG18 first.** S12 DONE on the twin: `W-CW-SEQ-COST PASS judged=49` on bim-ootb main `fbbfed43d` (#4111 + #4112 MERGED), break `noIssue` FAIL 2. Owner decided "Routing carries them" (labour + plant costed by Activity Control on 4 crews; works-order BOMs = materials). Chain: MTO MO → cast / concrete / rebar MOs (qty read off the parent) → PO 800000 + Material Receipt → Activity Control + Only Issue + Only Receipt + Close on all 4, 0 variances, 7,575 driven piles; actual Tk 36,842.54/pile vs tender 36,824.67 (+135,300 = mobilisation + 9 idle slots). Builder needs `--boq=<json>` made from the private `CivilWorks_BOQ_from_model.xlsx` (5 codes; rebuilt this session in the scratchpad, never committed). **(g) DONE same session: legacy chain case MATCH 267/267 (+2 cells LIBERO-GAP LG21), `--off` DIFF; new Libero defects LG19/LG20 (no collector completes on stock iD13; pilot build fixed, bundle 411 = ...2612190512.jar) + LG21 (FG receipt cost order-dependent); pilot fixture reverted. Read §12.5 (g).** **NEXT:** (g2) LG17 on the pilot (LG16 measured = twin); (g3) ✅ upstream PR #13/#14; (h) recorder + cards + narration (PLAYBOOK C). *(Session 6 follows.)* **SESSION 6 (2026-12-19) — read §12.5 (d)/(e)/(e2)/(e3) + §12.8 LG10-LG14 first.** Builder `scripts/film_cw/sequel/seq_build.js` now runs S0-S11: BDT tenant → resource prices → standard costs → BOMs → Rollup ×3 → own-cost + quote lists → BDT project (Tk 719,081,675.86) → **labour/plant as S_Resources** → **pile-rig routing** (Days; 12 rigs × 2 piles = 24/cycle, YELLOW) + planning → **Project Order 60000 (ProjectGenOrder, legacy case MATCH)** → switched to Standard Order (LG14) → **completed → Libero MTO MO 1000000: 7,575 piles, driving 316 days, MRP rows** (`W-CW-SEQ-COST PASS judged=39` on bim-ootb main). Legacy MTO case == twin (e3). bim-ootb merged this lane: #4102-#4107, #4109 (Libero null getters); **open, auto-merge: #4111 (ws_kernel binds the pricing runtime, legacy-measured, 84 kernel witnesses identical), #4112 (W-LIBERO-MTO M2 = legacy 707.07/10)**. Legacy MTO case: twin == legacy on EVERY compared value now. Libero LG10 sent upstream: **pshepetko/org.idempiere.mfg PR #12**. **NEXT, in order:** (1) confirm #4111 + #4112 merged (builder already PASS 39/39 on main without them); (2) builder S12: cast-pile MOs (MRP or MTO for PILE-PC-350) → receipt of cast piles → the driving MO: issue piles + Activity Control (rig/labour cost collectors 160) → receipt of driven piles → variances; one legacy case each; (5) recorder + cards + narration for the sequel film (PLAYBOOK C). Pilot NOT restored (snapshot before session 5: `idempiere_pilot_20261218_215626.dump`; session 6 left 50007 IsVerified Y, GardenWorld order 60259 + MTO probe rolled back). *(Session 5 summary follows.)* **SESSION 5 (2026-12-18) DONE — read §12.5 (a)/(b)/(c) + 'List_Base P' + '§12.4 step 1':** PWD item anchors + `g4_check.py` (W-CW-G4, piles -21.2% = driving productivity, a finding) · sequel builder `scripts/film_cw/sequel/seq_build.js` S0-S8 (BDT Civil Works tenant by Genesis, resource prices, CA standard cost, BOMs, Rollup x3, own-cost list by M_PriceList_Create base P, quote list x1.135, BDT project Tk 719,081,675.86 on 5 lines) W-CW-SEQ-COST **PASS 31/31 on bim-ootb main** · legacy cases 3/3 MATCH · bim-ootb #4103 (rollup case P) + #4104 (List_Base P) MERGED · #4105 (S_Resource makes its product) MERGED · session 6: #4106 (routing/planning save hooks, §CP-WORKFLOW-SAVE) open, auto-merge. **NEXT:** confirm #4106 merged; then builder S9 = §12.4 Libero setup in order (plant/labour as S_Resources whose products are born from them → routing on the pile rig with Mobilisation setup node → Product Planning → MO → MRP → receipt/issue → cost collector), one legacy case per feature on the pilot; then recorder + cards. Pilot NOT restored after session 5 (snapshot before: `idempiere_pilot_20261218_215626.dump`).**
**State:** the one-take screenplay of §3 is SUPERSEDED by §9-§11 (owner: snips + real-screen cards). Product fixes merged in bim-ootb: #4075 Find kinds, #4084 report for the login tenant, #4085 logos from theme/default/images + AD_SysConfig, #4091 dashboard per login client, #4092 CAPEX definitions at System (pack 1.0.9). Film DB (private) changed this session: logo keys, 12 CAPEX mock projects in client 17, §SYSTEM-DEFS applied (backups `CivilWorksERP.db.bak-20261218-*`). Builder: `CW_BEATS=beats_cw3 CW_DRY_LOG=build/film_cw/cw_dry11.out python3 scripts/film_cw/build_cw.py <stage> build/film_cw/v3`. **OPEN (only on the owner's word):** (1) re-record the ERP leg so the Project window shows the 13 projects (it was recorded before the mock projects were injected); (2) the 10-08 air-horn/trucks end bed is gone from disk — add it if the owner supplies it; (3) Libero (§4) is not in this cut; (4) other languages on the same picture; (5) the Viewer's 5D shows $ (its rate pack) beside the MYR bill — a viewer-side currency question, not voiced.
**Owner decisions (all recorded in §5):** standard MYR rates (CIDB Malaysia 2024, nearest class, POC accuracy) · Civil Works shown as an EXISTING TENANT · Libero beat = BOM, routing, order, needs, variance only; narrate over the posting box WITHOUT pressing it · English only.
**Built and witnessed (2026-12-18):**
- Film DB `~/Projects/SYSNOVA/CivilWorksERP.db` (UAT base: 12 test projects + Hospital + seed demos; tenant Civil Works = client 17 via Genesis; project "Civil Works BOQ" 8 phases / 24 lines, MYR 29,919,836.40; 3 Libero packages PKG-EW / PKG-GT / PKG-RD with Mobilisation setup nodes (mock days); BIM link `http://localhost:8399/viewer/viewer.html?db=CivilWorks.db`). Builders and witnesses in `~/Projects/SYSNOVA/Prospect1_work/` (cw_erp_build.js, cw_libero_build.js, cw_bimlink.js, film_dry.js, witness_cw_libero.js, dash_probe.js).
- W-CW-LIBERO-PACKAGES 12/0 (break dropsnap fails 1); DRY recorder `node film_dry.js <db>`: b1-b9 judged 9, 0 inconclusive; dashboard path (45 PA rows, 0 errors, approved budget MYR 94,639,315.40 incl. Civil Works 29,919,836.40); earthworks line witness 11/0 (22,048 m3, 48 open edges).
- Affirmation box for .rvt open/save: bim-ootb PR #4067 MERGED (W-RVT-AFFIRM 13/0).
**Open, in order to the film:**
1. ✅ DONE (witness) 2026-12-18 — **Beat b6/b7 pricing defect:** cause = #1915's civil branch lost from `_selectionPriced` in the ONE-cost refactor. Fixed in bim-ootb PR #4068 (`civilPricing(disc)` in rates.js; auto-merge on): `§W-CIVIL-FIND-ERP PASS` (Lighting 485, Signage 800, Drainage/Marking/Road "rate not set", 0 lines at 280). That witness needs `viewer/buildings/CivilWorks.db` symlinked to the owner's private CivilWorks.db (outside the repos) and takes ~15 min headless here. Verify #4068 merged before the recorder run.
2. **Recorder** `scripts/film_civilworks_erp_libero.js` — every beat driven in a real browser, DRY run 2026-12-18 (ERP leg `§ERP_FILM_DRY judged=20 inconclusive=1`, the 1 = viewer leg not in that run; 0 pageerrors). Serves the film DB as `?seed=CivilWorksERP.db`, the model as `/viewer/buildings/CivilWorks.db` (`MODEL_DB=`, `VIEWER=1`). Facts read:
   - b1 tenants=8 incl. Civil Works (client 17), login cwadmin · b3 phases=8 lines=24, CW-GT-01 7,575, CW-EW-01 22,048.17 · b4 link + model elements=19,892, load 891 s headless software GL (§MERGE_CONTRACT COMPLETE, 2 buildings) · b5 "≈ 22,048 m³ (48 open edges, ±2.3 m³)" + ground card PILE EMBANKMENT 7,575 · b9 16 projects, 45 PA rows 0 errors, approved budget MYR 94,639,315.40, Civil Works BOQ on the page.
   - **b2 finding (changes its line):** the Project window is TENANT-SCOPED, it opens on "Record 1 of 1"; Hospital and the injected projects are other tenants' (client 11 = 15 projects, client 17 = 1). Do NOT voice "it sits with the rest" there; that line moves to b9.
   - **b6 finding:** the Geotechnical discipline row is 9,145 elements (piles 7,575 + nails 1,338 + drains 228 + walls). Under it Find lists ONE type row, "Building Element Proxy (9145)": the piles are a PROPERTY (`element_psets` 15_Name = PILE EMBANKMENT), and Find reads no property (no `element_psets` in nf_*.js). The 7,575 is on screen only on the Alt+C ground card, which is composited inside the road-film BAKE (cpe_road_panels.js), not a live panel. The recorder selects the Geotechnical discipline (a real Find tap) and pushes it.
   - **(a) ✅ DONE 2026-12-18 (third session):** §3 lines rewritten from the measured facts: b2 = the project in its own tenant ("it sits with the rest" moved to b9), b6 = Geotechnical 9,145 → the four kinds → the piles 7,575 → › ERP, b7 = the BOQ line CW-GT-01 reads 7,575 + the Request (never "the same order").
   - **(b) ✅ DONE (witness) 2026-12-18: bim-ootb PR #4075** (§KIND_PROPERTY, `prompts/BIM_PROJECT_FINANCE_LANE.md`, auto-merge on): Find's type row lists its KINDS from the file's own property, one generic owner `viewer/find_kind_property.js` (no property name in code). Node `§W-FIND-KIND PASS (judged=14)` (fires on 1 of 17 groups; 3 data falsifiers; `BREAK=hardcode` FAIL 4); browser `LEG=kind` `§W-CIVIL-FIND-ERP PASS`: piles row 7575, bar "PILE EMBANKMENT @ GEOTECH · 7575 elements", › ERP one line "Geotech (BIM)" qty 7575 price 0 "rate not set". The bar says GEOTECH (the viewer has no friendly word for civil disciplines): the voice says "Geotechnical". The recorder's b6 now expands the type row and taps `[data-find-kind="PILE EMBANKMENT"]` (falls back to the discipline on a viewer without #4075). Verify #4075 merged before the take.
   - **(c) ✅ BAKED 2026-12-18 — and a finding that changes its beat.** 1-frame GPU probe of the road film (`CivilWorksPath.db`, its saved path, `cli_silent_bake.js --frame-range`; no live tab, GPU lock held) printed the new `§ROAD_PANELS_CARD` lines (#4075): 5 cards, ONE ground card, i=1 at 28.64-33.64 s, CH 382-682, rows `GABION:1 | Earthworks volume: ≈ 22,048 m³ (48 open edges, ±2.3 m³)`. **No road-film card carries the piles**: a card counts its ±150 m stretch only (`cpe_road_panels.js` 'ground'), and the earlier "ground card PILE EMBANKMENT 7,575" was the witness's whole-model call (`A.roadPanelsCardOf`), not a film slot. So the cut serves **b5**, not b6: it shows the same earthworks line b5 voices. Baked frames 420:515 at 1920x1080 / 15 fps (`fileOk=true`, 95 frames, film time 28.02-34.29 s from `§FLYTHRU_DIM_DRAW filmSec`; 75 frames inside the card window; first draw t=0.2909 = 28.68 s). Clip + its bake log: `~/Videos/CivilWorks_road_film_ground_card_clip_2026-12-18.mp4` / `.log` (never pushed). The 7,575 is now on screen in b6 (Find, (b)) and b7 (the BOQ line, (a)).
   - **Full DRY after (a)(b)(c), 2026-12-18 (`VIEWER=1`, ERP_REPO = the #4075 tree; #4075 since MERGED): `§ERP_FILM_DRY judged=24 inconclusive=0 PASS`, rc 0.** b6: `§FIND_KIND ... rows=[PILE EMBANKMENT:7575,SOIL NAILING:1338,HORIZONTAL DRAIN:228,REINFORCED CONCRETE WALL:4] ms=643`, tapped PILE EMBANKMENT (7575), bar "PILE EMBANKMENT @ GEOTECH · 7575 elements", › ERP `scope="KIND_SELECT:PILE EMBANKMENT @ GEOTECH" lines=+1`. Model load 956 s headless. Log: session scratchpad cw_dry10.
   - **ANSWERED 2026-12-18, owner (verbatim): "new resume to do all (a,b,c)"** — do ALL THREE, in this order next session: (a) script + narration as below; (b) Find-by-property in the viewer = a bim-ootb PR, spec first (a `15_Name` type row under the discipline, or a property axis; witness: the piles row reads 7,575 and › ERP pushes 7,575), then the recorder taps the piles row; (c) the ground-card cut from the road film: a GPU bake the owner asked for here, still under the GPU rule (never beside a live tab; check no live Alt+S/Alt+C bake first).
   - (was ⛔) b6/b7 "Find the piles: 7,575" — which real screen should carry the piles number? (a) narrate the discipline (9,145) on the Find bar and show 7,575 only on the ERP BOQ line (b3/b7); (b) add Find-by-property to the viewer (new viewer feature, a bim-ootb PR); (c) cut to the ground card from the road film (a GPU bake, needs the owner's go). **Same beat, second fact:** the viewer's › ERP pushes into the VIEWER's own ERP store (GardenWorld, USD, deep link `client=garden&window=130`), not into the film DB's Civil Works tenant: the pushed order (Geotech 9,145 ea, rate not set, MYR/USD 0) is a different record from the Civil Works BOQ project, so b7's "back in the ERP" must not imply they are one order.
   - **Full DRY 2026-12-18 (`VIEWER=1`): `§ERP_FILM_DRY judged=24 inconclusive=0 PASS`, 0 pageerrors** (log: session scratchpad cw_dry9). Model load 1,091 s headless (limit raised to 1,800 s).
   - **b7 LIVE:** More → Requests → New on the project (prefill AD_Table 203 / Record 9000013 / C_Project_ID), summary typed, type "Site Task", Save → 1 Request, SalesRep = cwadmin. Needed two fixes: (a) OFF CAMERA in memory, a Request Type for the tenant (none exists; GardenWorld's rows copied, named "Site Task"); (b) **twin defect fixed: bim-ootb PR #4071** — Genesis never made the admin a Sales Rep (legacy MSetup.java:1388-1413 does), so `R_Request.SalesRep_ID` (NOT NULL in legacy) could not be filled. W-GENESIS-SALESREP 7/0, falsifier 5 FAIL. Spec `prompts/MIGRATE_INSTALL_TENANT.md §SALESREP-SPEC`.
   - Then ONE take (`DRY=0`) on the owner's go.
3. ✅ DONE (witness) 2026-12-18 — **Libero live beat (b8):** System installs + starts the plugin off camera (Plugins & Releases, `§PLUGIN-START state=STARTING`); cwadmin opens Manufacturing Order (menu 53055): `§PLUGIN-ACTIVATE` comes BEFORE the window opens (lazy); a package order for PKG-EW typed in the form (BOM + routing filled by the product callout), saved: bomlines 1, nodes 4, first node **Mobilisation setup 5 (mock)**, MRP demand + supply rows; completed (DocAction CO, not posting). Order Receipt & Issue (form 53007) backflush: 2 collectors completed, Issue 22,048.17 = the recipe (qtydelivered == qtyrequiered), Receipt 1, cost detail MYR 11,024,085 = 22,048.17 x 500 (the BOQ rate). OFF CAMERA, in memory (film_mfg_intro.js precedent, card "set up for this demonstration"): Standard costing on the component's category, standard price = the BOQ line price, on hand = the recipe quantity.
   - **Narration decision (mine, one line):** voice "used exactly the recipe" + the standard amount; do NOT voice the rate-variance collector (140, MYR 11,024,085): its actual side is 0 only because the demo has no purchase.
   - **Data defects found + fixed in the film DB (not the twin):** (1) the 3 Libero resources were not manufacturing PLANTS (PP_Order.S_Resource_ID val rule 52002) → builder fixed (`cw_libero_build.js`) + DB updated; (2) no resource products (MResource.beforeSave makes one, MProduct.java:300-307) → `cw_resource_products.py`; (3) the tenant was merged WITHOUT `initialDefaults` (idempiere.html:1162 passes them) → AutoPeriodControl N / CostingMethod null / ... 69 columns, `@PeriodClosed@` on the collector → `cw_genesis_defaults.js` re-births the same tenant through the twin's own merge and fills only what a raw insert left (idempotent; also inserts the #4071 Sales Rep rows), and `cw_erp_build.js` now passes `initialDefaults`. Backups `CivilWorksERP.db.bak-20261218-*`. W-CW-LIBERO-PACKAGES 12/0 after each.
   - Still open to confirm, not chased: §4 notes legacy refused MO completion "under the usual accounting setting" (W-MFG-POST); the twin completes here as in film_mfg_intro.js. If the owner wants the film to stop BEFORE Complete, b8 ends at the saved order + MRP needs.
4. **Dashboard:** Source A is not tenant-scoped (no client column) and `fx.client` is null with two clients having client-info rows: amounts stay per currency (USD / MYR). Fine for the film; log a twin gap.
5. Cards (typed onto paper), English narration track (PLAYBOOK C, `film_narration_mfg_intro_en.tsv` is the layout), subtitles; no illustration, real screens, split screen + real key sounds.
**Side threads (not in the film):** Revit write-out = concept study only (`prompts/RVT_EXPORT_STUDY_CIVILWORKS.md`; raw-write PoC moved 4 columns to IFC targets, read by 3 readers; template-based export places 0 of 19,892 from the public sample); the prospect report `~/Projects/SYSNOVA/Prospect1.md` + `Prospect1_annotated.xlsx` + `CivilWorks_BOQ_from_model.xlsx` (private, outside the repos; owner has the call questions in §6 / §0.5).
**Housekeeping:** nothing in flight; worktrees pruned; these prompts files are committed on the current branch.

# ⚠ DO NOT REMOVE — FILM PLAN: "How a Civil Works project is integrated to ERP and Libero"
SCOPE: the PLAN of one product/explainer film (screenplay, beats, facts each spoken number must come from, preconditions, decisions). NOT built.
Nothing is recorded or baked until the owner approves this plan AND says go (GPU rule: never beside a live tab). Read the log after every run; a spoken
number comes from a `§ERP_FILM_FACT` line the recorder prints, never from this file. Spec before code. Honour this block until the film is DONE.
Written 2026-12-18 (owner's brief in this session). Related: `prompts/FILM_NARRATION.md` PLAYBOOK C, `prompts/ERP_DEPTH_FILM.md`, the Civil Works road-film lane spec (see `FILM_NARRATION.md` RESUME)
(road film lane), bim-ootb `prompts/CAPEX_DASHBOARD.md` (dashboard + test-data 2Pack), `~/Projects/Mfg` (Libero Manufacturing as a plugin).

## 0. Standing film rules applied (found in the repo, not invented)
One cursor-led take, nothing spliced inside it · real screens, no illustration · no movies in git (scripts only) · English first, other languages later on the same raw ·
cards typed onto paper · two voices F/M as in `film_narration_mfg_intro_en.tsv` · split screen + real key sounds, voice after the return key · say "S Q Lite" without full stops ·
films dramatise highlights, details go in the guide · every spoken number traces to a `§ERP_FILM_FACT` · say "Civil Works", never the project's internal name; no client name.

## 1. The one-line story
*One Civil Works model, one bill of quantities, one project order, one dashboard: and the works packages are recipes (BOMs) that Libero can plan, buy and cost.*
Target length 5 to 6 minutes. Audience: a contractor or consultant who has a BOQ in Excel and a drawing in CAD.

## 2. The film database (preconditions, each needs its own witness before recording)
| # | Precondition | Source | State |
|---|---|---|---|
| P1 | **Client already loaded**: Civil Works as an existing tenant the login lists with the rest | `~/Projects/SYSNOVA/CivilWorksERP.db` (seed + tenant Civil Works = client 17, born by Genesis; project "Civil Works BOQ", MYR, 8 phases, 24 lines, standard MYR rates) | BUILT (D2) |
| P2 | **Hospital and the injected projects** beside it, as in the CAPEX UAT | `capex/plugin/testdata_2pack/202611131200_GardenWorld_CAPEXTestData.zip` (12 projects) + the CIDB products pack; Hospital folded by `capex/tools/fold_demo.js` | exists; apply to the film DB, count printed |
| P3 | **Standard MYR rates** so the dashboard has money (owner 2026-12-18: *"Use std MYR rates. This is poc ... accuracy is not a big issue"*) | CIDB Malaysia 2024 pack (`viewer/rates/cidb2024_my.json`), nearest class per BOQ line, mapping in `Prospect1_work/cw_erp_build.js`; project total MYR 29,919,836.40 in `CivilWorksERP.db` | BUILT as POC; the film says "standard rates, nearest class" |
| P4 | **Libero works packages** (see section 4) in the Civil Works tenant | Libero plugin (`erp/plugins/libero_manufacturing.mjs`, `libero_pporder.mjs`); builder `Prospect1_work/cw_libero_build.js`; witness `witness_cw_libero.js` | BUILT 2026-12-18: PKG-EW / PKG-GT / PKG-RD, 3 BOMs (8 lines), 3 routings (10 nodes, Mobilisation first with setup 5 / 7 / 6 days, MOCK), 3 resources, 3 planning rows; **W-CW-LIBERO-PACKAGES 12/0 PASS, break `dropsnap` FAILs (1 of 12)** |
| P5 | **BIM link** from the project to the model | `C_Project.BIM_ViewerURL` ("BIM Model", boot overlay) = viewer origin + path + `?db=CivilWorks.db`, the rule of `viewer/find_erp_push.js _viewerLink` | BUILT: value `http://localhost:8399/viewer/viewer.html?db=CivilWorks.db`, reader parses db=CivilWorks.db (`§CW_BIMLINK` PASS); the recorder must set the real origin on the day; the model loading itself is witnessed in beat b4 |
| P6 | **Reports** that already run on the model | earthworks volume string on the report, the charts page and the ground card (witness `witness_ew_volume_surfaces` 11/0, 2026-12-18), Model Check, sections | exists |
| P7 | **Requests per order** (JOB = REQUEST RULE) | R_Request on the Project Order, Updates + TaskStatus | exists, reuse |

## 3. Screenplay (beats)
Each beat: screen · action · facts to log · draft lines (F/M, short). Lines are drafts; final numbers come from the log.
| Beat | Screen and action | `§ERP_FILM_FACT` to log | Draft spoken line |
|---|---|---|---|
| c0 | **Card**: "A Civil Works project. Already in the ERP." | none | F: A road and a bridge, in one model. M: And its bill of quantities, in the ERP. |
| b1 | **Login**: the tenant list shows Civil Works with GardenWorld and the demo tenants; pick it, sign in (D2: an existing tenant) | tenants listed (7) · client id 17 · name | F: At login we choose the client. M: Civil Works is listed with the others. |
| b2 | **Project window** (tenant-scoped: "Record 1 of 1", measured 2026-12-18): the Civil Works BOQ project, MYR | project count in the tenant · currency MYR | M: Its project is the bill. In ringgit. *("it sits with the rest" moved to b9: the other projects are other tenants')* |
| b3 | **Project Order window**: BOQ listing by phase: Earthworks, Road, Drainage, Geotechnical, Gabion, Structures, Pipes, Road furniture; open a line (item no., code, description, unit, quantity) | phases=8 lines=24 · e.g. CW-GT-01 qty 7,575 · CW-EW-01 qty 22,048.17 | F: This is the bill, in the shape the tender gives it. |
| b4 | **Zoom across**: the "BIM Model" link on the project opens the Viewer on the Civil Works model | model elements=19,892 · load ms | M: One click, and the model is the same project. |
| b5 | **Reports**: Model Check; the earthworks volume line "≈ 22,048 m³ (48 open edges, ±2.3 m³)"; a cross section; **cut (c)**: the road film's ground card (5 s, same line, `§ROAD_PANELS_CARD i=1`) | §EW_VOLUME_SURFACE, §MC_REPORT rows | F: The volume says how sure it is. M: Open edges, plus or minus two point three. |
| b6 | **Find**: Discipline lens → Geotechnical (9,145) → its type row opens on the KINDS the file names (§KIND_PROPERTY, bim-ootb: piles 7,575, soil nails 1,338, horizontal drains 228, walls 4) → tap the piles; the bar shows "PILE EMBANKMENT @ … · 7575 elements"; press **› ERP** | `§FIND_KIND` rows · bar text · `§PROJ_PUSH` lines | F: Geotechnical. Nine thousand one hundred forty five. M: The file names what they are. Piles, nails, drains, walls. F: The piles. Seven thousand five hundred seventy five. M: One tap, and they go to the ERP. |
| b7 | **ERP**: the Civil Works BOQ line CW-GT-01 reads 7,575 (b3's fact); More → Requests → New on the project, type Site Task, saved | line qty · Request count · SalesRep | F: The bill says the same. Seven thousand five hundred seventy five. M: The site work is a Request on the project. *(do NOT say the pushed order and the BOQ project are one record: the viewer's push lands in its own ERP store)* |
| b8 | **Libero**: open the "Earthworks package" BOM: Mobilisation, then the work lines; its routing; create the package order; MRP needs; cost collector vs the recipe (section 4) | BOM lines · routing nodes · setup time · MRP rows · cost collector rows | F: A package of work is a recipe. M: Mobilisation is its setup. |
| b9 | **Dashboard**: the CAPEX dashboard (Source A = the twin) lists Civil Works with Hospital and the injected projects: planned amount (MYR), phases, open Requests | `§DASH_*` totals for Civil Works · project count | F: Now the dashboard. Civil Works sits with the other projects. M: Same numbers, in ringgit, from the same rows. |
| c1 | **Closing card**: "One model. One bill. One order. One dashboard. And Libero plans the work." + "No AI inside." | none | F: Nothing typed twice. |

Facts discipline: each number above is re-read from the recorder's log on the day; a beat whose fact is absent prints INCONCLUSIVE and is not voiced.

## 4. The Libero beat: works packages as BOM (the gap you saw: "setup", "Earthworks", "mobilisation")
**Concept (verified in the Libero code, `libero_pporder.mjs`):** a Libero order snapshots a **BOM** (components) and a **routing** (AD_Workflow nodes: each with `SetupTime`, `Duration`, `UnitsCycles`, `QueuingTime`, `MovingTime`, resource); working time = Duration x cycles (RoutingService rule, `:173-175`). So **mobilisation is a routing node with a setup time**, and a **package of work is a parent product whose BOM lists its BOQ items**.
**Mock-up for Civil Works (labelled mock, not tender data):**
| Package (parent product) | BOM components (BOQ lines) | Routing nodes (setup then work) |
|---|---|---|
| PKG-EW Earthworks | CW-EW-01 earthworks volume | Mobilisation (setup: excavators, trucks) → Cut and fill → Compaction → Demobilisation |
| PKG-GT Geotechnical | CW-GT-01..06 piles, nails, drains | Mobilisation (piling rig setup) → Driving → Installation |
| PKG-RD Road pavement | CW-RD-01..05 layers | Mobilisation (plant) → Sub-base → Base → Binder → Wearing |
Setup times, durations and resources are mock values declared on screen. Their tender workbook already shows the pattern: the "Eshtablishment" sheet (site office, sheds) and the quality-control transport line are the mobilisation of that job.
**What the beat shows:** open the package BOM and routing; create the package order (BOM and routing snapshot at creation, as legacy); MRP gives the purchase needs; a cost collector books actual against the recipe. Libero is a **plugin** (lazy-started): the beat says so and the film starts it live.
**Open (from `~/Projects/Mfg/STATUS.md`, 2026-10-15; re-check):** completion/posting of manufacturing orders (W-MFG-POST) was reframed because legacy refuses completion under the usual accounting setting. Per D3 the film stops at "order created, needs and variance"; the voice narrates over the posting box without pressing it and does not claim posting.

## 5. Decisions for the owner (⛔ each is one question)
- ~~D1 Rates~~ **ANSWERED 2026-12-18: standard MYR rates (CIDB Malaysia 2024), POC accuracy.** Civil lines use the nearest building class or the pack default (earthworks), declared on screen.
- ~~D2~~ **ANSWERED 2026-12-18: show Civil Works as an existing tenant.** Built: `CivilWorksERP.db` has Civil Works as client 17 born by the ERP's own Genesis (`§CW_TENANT`), beside GardenWorld and the demo tenants; the "Open database" login entry stays a later feature.
- ~~D3~~ **ANSWERED 2026-12-18:** show BOM, routing, order, needs and variance only. No posting: the voice may narrate over the posting box **without pressing it**.
- ~~D4~~ **ANSWERED 2026-12-18: English only** (voices F/M).

## 6. Build order (after approval; one PR each, spec § first, fresh branch off origin/main in a /tmp/wt-* worktree)
1. P1 to P3 as a single film-DB builder with a verdict line (counts, currency MYR, mock list labelled), witness with a break switch that must FAIL.
2. P4 Libero packages (BOM, routing, mobilisation setup) in the film DB; witness that the order snapshot equals the package rows.
3. P5 BIM link value; witness that the click lands on the model with 19,892 elements.
4. Recorder `film_civilworks_erp_libero.js` with `DRY=1` printing every `§ERP_FILM_FACT` (no video); read the log; then one CPU take on the owner's go.
5. Narration track per PLAYBOOK C; languages later.

## 7. Limits to say, not hide
Rates are mock (labelled); pavement layer quantities are gaps in the model (thickness only); the earthworks volume is APPROXIMATE (open shell); no 4D schedule is shown unless a programme is baked; Libero is a plugin and its posting may be unfinished.

## 8. Build log (2026-12-18)
- P1 to P3: tenant Civil Works = client 17 (Genesis), project "Civil Works BOQ", MYR, standard CIDB MY rates, total MYR 29,919,836.40.
- P4: the three packages above. The order is NOT pre-created in the DB: the film creates it live (the witness creates and discards its orders in memory). The witness found, and I fixed in the DATA or the harness (no twin defect): `AD_Workflow.Author` is NOT NULL and Libero copies it (my routing lacked it); the harness must load `model_initial_defaults.js` as the app does (without it the table-sequence create lacks IncrementNo).
- The delivered DB carries `erp/patches/mfg.sql` applied (92 statements, 0 failed) so the routing columns exist; if the plugin's loader re-applies it, existing-row inserts are expected to be refused harmlessly (to confirm in the recorder DRY run).
- DONE 2026-12-18 (later): the film DB is now built on the CAPEX UAT base (12 test-data projects TD_*, Hospital and the seed demos kept) + tenant Civil Works (client 17) + project BOQ + packages + BIM link. mfg.sql re-applied on a base that already had it: 46 of 92 statements refused as duplicates, harmless (answers the earlier open question). W-CW-LIBERO-PACKAGES 12/0 on this DB, break `dropsnap` 1 FAIL.
- DRY recorder `Prospect1_work/film_dry.js`: `§ERP_FILM_FACT` b1 to b9, **9 judged, 0 inconclusive, PASS**; with the link and a BOQ line removed it prints INCONCLUSIVE for b3, b4, b7 (PARTIAL), so it can fail. Browser beats b4 (open), b5, b6 are listed as BROWSER (facts witnessed earlier: earthworks line 11/0; piles 7,575) and need the recorder on the day.
- Dashboard (the page's own number path, `capex/pa_tiles.js compute`, run in node on this DB): 45 PA rows judged, 0 errors, 16 projects, approved budget MYR 94,639,315.40 = the UAT base 64,719,479.00 + Civil Works BOQ 29,919,836.40 + the 12 test projects; health green 6 / red 6 / no EVM data 4. **Finding:** Source A is NOT filtered by tenant (the project reader carries no client column), and `fx.client = null` because two clients have client-info rows (11 and 17): amounts stay per currency (USD 100, MYR 301), no conversion to one accounting currency. Fine for the film; a real multi-tenant dashboard would need a client scope (a twin-side gap to log, not fixed here).
- Still open: the recorder run in a browser (b4 to b6), the viewer origin on the day, the film cards and voice track (English only).
- **Finding on beat b6 (2026-12-18, `witness_civil_find_erp_push.js` on main 16ec58bc6, software GL, ~12 min):** › ERP on the Civil Works model WORKS (Project Order created, 5 lines one per discipline, qty == DB count, deep link, cue) but **9 checks FAIL: the lines are priced with the BUILDING proxy-class rate 280 per element instead of the civil rate** (Lighting should be 485, Signage 800, Drainage/Marking/Road have no civil rate and must read "rate not set"). The film's › ERP beat must not show these prices as right; either fix the pricing owner first (a bim-ootb PR, not done here) or narrate the line counts only. Verdict `§W-CIVIL-FIND-ERP FAIL (fails=9)`; log kept in the session scratch.

## 9. Film v2 shape — snips + cards (owner 2026-12-18, supersedes the one-take screenplay of §3 for THIS film)
Owner, verbatim: *"The short clip is not exemplary of the CivilWorks. There are more that we did, if u can snip from but if u can redo where the model is closer and more dramatic will do. The rest can be cards showing its motions from BIM Model to ERP and Project Issues, its BOQ, and Dashboard."* · *"then arrange them in short dramatic snips assembled with proper narrations or captions"*.
- **Older clips rejected (measured):** the 2026-10-05 bakes in `~/Downloads` (BIM_*_v3c*, BIM_MaxQ_*) show the project's old name in the status box and on the BOQ page, and the camera sits far off over a flat plain; the 18 Dec ground-card clip is empty grass at day 75 and shows a mock place name (sun compass) and a 13-decimal chainage. Not used.
- **Snips = fresh GPU arc bakes** (`cli_silent_bake.js --override arcs/<n>.json`, `§FLYAROUND_ARC` = the ONE arc owner, fx_cinema_orbit.js `_arcPlan`), finished model (`--no-buildup`), HUD and the sun compass OFF (no place name), 1920x1080 / 24 fps / 8-9 s. Targets measured from the model (IFC): bridge structure cell (667-879, 157-329, z 56-62), pile field (-350..0, -70..0, z 44-49), road centre (211, 208, 59); three = (ix-162, iz-53, -(iy-111)) (`§OFFSET ifc=(162, 111, 53)`). The bakes keep a chainage status box top-right: and a Site Envelope box bottom-left: both cropped out in assembly (`crop=1460:821:400:205`).
- **Cards = PLAYBOOK C** (prompts/FILM_NARRATION.md): plain chapter cards (1 Model to ERP · 2 Project issues · 3 The bill of quantities · 4 The dashboard), composites of REAL-page stills (recorder `STILLS=<dir>`), a BOQ card read from the film DB; bottom 230 px empty (witnessed per asset). Libero is left out of this cut (owner's list names model → ERP, issues, BOQ, dashboard).
- **Narration:** F asks / M answers, Kokoro local (af_heart / am_adam), the picture waits for the voice; every spoken number is `{fact:id}` resolved from the DRY log / model / film DB (`build_cw.py facts`, refuses a typed digit and a piles ≠ BOQ mismatch).
- Builder `scripts/film_cw/build_cw.py` + `beats_cw.py` + `scripts/film_cw/bake_arc.sh` (overrides in `scripts/film_cw/arcs/`); build dir `build/film_cw/` (films never pushed).
- **BUILT 2026-12-18 (v2): `~/Videos/CivilWorks_Model_to_ERP_EN_2026-12-18.mp4`**, 115.5 s, 2,772 frames, 1920x1080 / 24 fps. 4 GPU snips (road + embankment between the two viaducts, bridge pass, the pile walls through the see-through earthworks, under the bridge onto the deck), 5 chapter cards, 5 real-screen cards (Find kinds + piles outlined, › ERP linked order, the Request, the BOQ by phase from the film DB, the dashboard). Narration 9/9 DETAIL, tones 9/9 OK (one rising WH reworded), longest silence 5.98 s, −16.7 LUFS, caption band empty on all 11 visuals, OCR of every card: no old name / place name. Facts: build/film_cw/v2/facts.json (piles 7,575 == BOQ CW-GT-01 7,575, checked by the builder). Road snip re-baked closer (the first, 420 m off, was a thin line) and starts at 2.5 s (a measure dimension clears there). Known on screen: the viewer push reads USD (the viewer's own ERP store), the BOQ reads MYR — the voice says the line has no rate yet; the dashboard is cropped above its NO_ACCT lines (item 4 twin gap). NEXT: owner's view; Libero is not in this cut (owner's list); other languages on the same picture if asked.

## 10. Film v3 — the BOQ section boosted (owner 2026-12-18: "0 to 100 secs is perfect corelation ... the BOQ at about 1:17 onwards needs boosting")
**Delivered:** `~/Videos/CivilWorks_Model_to_ERP_EN_v3_2026-12-18.mp4` — 199.0 s, 1920x1080/24, v2's first 1:17 unchanged, then: the Kernel ERP itself (Project > Phase grid >
Geotechnical > Task > Task Line, CW-GT-01 7,575; `§GRID-SELECT`), NinjaExcel called (Excel Report pill: template dropped, Run, preview; `§NINJA-PILL report done statements=10
formulaErrors=0`, client 17 from the session), the ERP's workbook in real LibreOffice Calc (Cover > Input > Process = the design > Output: Grand Summary `=SUM(H8:H15)`
29,919,836.40, Bill 4, piles 7,575, `=SUM(H40:H46)`), 3 association cards (each BOQ row beside the model element it counts + its quantity basis, from the ERP's own
Output values), the Time Machine on the GPU (Gantt + Site Resources drawers, scrub to DAY 163 / 19,559 placed) and the 4D/5D page, the Civil Works dashboard (13 projects,
MYR 29,923,904.20, 35 PA tiles 0 errors). Narration 16/16 DETAIL, tones 16/16 OK, longest silence 6.5 s, −16.7 LUFS.
**Product fixes it took (bim-ootb, each witnessed, falsifier + break):** #4084 Excel Report runs for the logged-in tenant (was the lowest client id: cross-tenant read) ·
#4085 header/sign-in logos from `theme/default/images`, set per installation by AD_SysConfig ZK_LOGO_SMALL/LARGE (legacy ThemeManager; the Sysnova logo in the film is
this key on the film DB) · #4091 CAPEX dashboard Source A runs for the login's client (`?client=`) · #4092 CAPEX tile definitions at System (pack 1.0.9), so every tenant has
its dashboard (owner chose both). #4084/#4085/#4091 MERGED; #4092 auto-merge on at close.
**Film DB changes (private, backups `CivilWorksERP.db.bak-20261218-{logo,td,sysdefs}`):** ZK_LOGO_SMALL/LARGE keys (logo file served from `Prospect1_work/brand/`); the 12
CAPEX UAT mock projects copied into client 17 (`Prospect1_work/cw_td_inject.py`, owner: "use the same CAPEXUAT mock projects"); the §SYSTEM-DEFS migration applied.
The BOQ template is PRIVATE (the prospect's form): `Prospect1_work/make_cw_boq_template.py` + witness `test_cw_boq_template.js` 13/13 (bills painted bottom-up: a growing
V list inserts rows below itself while every address is fixed before painting).
**Recorders:** `scripts/film_cw/rec_v3.js` (LEG=erp,dash,viewer; viewer on the real GPU), `scripts/film_cw/rec_calc.sh` (Calc on Xvfb, no D-Bus; needs libreoffice-calc,
installed 2026-12-18), builder `CW_BEATS=beats_cw3 build_cw.py`. NOTE the ERP clip was recorded before the mock projects were injected (its Project window shows the BOQ
project alone); re-record the erp leg if that matters (the window then opens on a 13-row grid).

## 11. v3b — "6 · Civil Works dedicated layers" + prior-art / credentials, appended (owner 2026-12-18)
Owner: *"did u forget the CW reports dedicated for CW only? ... splice into last CH as 'Civil Works Dedicated Layers' and closing card prior art/credentials"* · *"just append"*.
**Delivered:** `~/Videos/CivilWorks_Model_to_ERP_EN_v3b_2026-12-18.mp4` (272.4 s, master) + `..._share.mp4` (29.0 MB: 2-pass x264 800k + AAC 80k, 1080p kept; text legible).
v3 unchanged up to the dashboard; appended: ch6 card · civil-only layers recorded on the real GPU (`rec_v3.js LEG=civil`, 0 pageerrors): Road standards
(`§SIGN_CHECK_PANEL` OK 107 · UNKNOWN 13 · MISSING 18 — MISSING = no sign-code property, road_standards.js:8, so the voice says only "107 pass") + Speed zones (9) ·
Earthworks Cut & Fill (CUT 119,703 / FILL 278,307 m³, inferred; spoken rounded) · Section tool Cross (live popup, zoomed) + Long · Road report (CRITICAL 4, WARNING 25,
zoomed) · Night (lamps; the switch lands at ~79 s of the recording — measured luma 41 -> 6.3) · closing card · PRIOR ART card (`scripts/film_cw/cards_v3.py`: ONLY approved
wording — film_earthworks_clip_cards.py cut/fill + fees, search 2026-10-09; the civil-highway lane spec (prompts/CIVIL_HIGHWAY_*.md) §PRIOR_ART_ROAD_STANDARDS allowed claim, 8 Oct 2026; no agency name)
· CREDENTIALS card = the CAPEX UAT Guide film's own end card (reused, top credit line blanked), voiced "The contact is on screen." as that film did.
Narration 23/23 DETAIL, tones OK, longest silence 7.2 s (prior-art reading), −16.7 LUFS. The air-horn/trucks end bed (10-08 decision) is no longer on disk (WAV + CC0
sources gone): not substituted.

## 12. SEQUEL — "Civil Works Project - ERP setup" (owner 2026-12-18; PLAN, nothing built or recorded)
Owner, verbatim: *"look at the SYSNOVA/Prospect1.md its data given let's brush it up and make it as the central piece in the ERP flow ie how the BOQ comes from the
Product/BOM data, and relate to Project Order"* · *"the Libero setup as previous film is not detailed enough. So this is a sequel that follows thru"* ·
*"use standard working rates u can get from Bangladesh which we did for Shed exervise before"* · *"So the Film can be 'Civil Works Project - ERP setup'"*.

### 12.1 The one-line story
*The bill of quantities is not typed: it is the OUTPUT of products, their recipes and price lists, and on award it becomes the Project Order, the purchase
needs and the Libero works orders.* Film 1 showed the BOQ arriving from the model; the sequel shows where each PRICE comes from, and sets Libero up window by window.

### 12.2 Data rules (from the repo, not invented)
- **Rates = PWD Bangladesh SoR 2022**, the source the Shed exercise used (`bim-ootb viewer/rates/pwd2024_bd.json` meta; method in
  `bim-ootb prompts/archive/DXF2BIM_ARCHITECT_REVIEW_resume_history_s1-s13.md:15,232,297`): chapter PDFs from `https://ss.pwd.gov.bd/sor/sordownload/1`,
  every value read off the PAGE IMAGE at 250 dpi (`pdftoppm -r 250`), never the OCR text; page + item number kept per price. Currency BDT.
- **The resource book exists:** "Rates of Man, Materials and Mark-ups" (8 pages; first look at 60 dpi 2026-12-18: page 1 = MARK-UPS (contractor's profit,
  overhead, VAT, gas-line add) then LABOUR & MAN-POWER per day, four zone columns A Dhaka/Mymensingh · B Chattogram/Sylhet · C Khulna/Barisal/Gopalganj ·
  D Rajshahi/Rangpur; later pages = plant hire charges and materials). These are the BOM CHILDREN and the markup rule. Values to be re-read at 250 dpi.
- **Item chapters for the Civil Works lines:** 02 excavation/filling (CW-EW), 03 brick soling/CC, 09 piles (CW-GT-01/02), 24 road and pavement (CW-RD),
  30 concrete blocks/paving; others mapped per line in the builder with a "no SoR row" flag where none fits (never a guessed rate).
- **Zone (decided, one line):** Zone A (Dhaka, Mymensingh), the column the Shed used; the model is not a Bangladeshi site, so the zone is a stated choice on a card.
- **No prospect data.** Only the PATTERNS of Prospect1 (rate block = BOM with a basis quantity, one BOQ with several price lists, a stored quote rule,
  margin per line, recipe → purchase needs). Never its figures, sheets or names (private, outside the repos).
- **Project (decided, one line):** a NEW project in the Civil Works tenant (client 17), priced in BDT, beside film 1's MYR "Civil Works BOQ"; quantities are
  the same model quantities as film 1 (same `§ERP_FILM_FACT` sources).

### 12.3 The chain (every step a legacy process; twin status checked 2026-12-18)
| # | Step | Legacy owner (source) | Twin |
|---|---|---|---|
| 1 | Resources (cement, sand, stone chips, labour-day, mason-day, plant hire-day) as products, UOM + conversion as data | `M_Product`, `C_UOM_Conversion` | yes |
| 2 | Price list "PWD SoR 2022 Zone A — resources" (one price per resource) | `M_PriceList_Version`, `M_ProductPrice` | yes |
| 3 | BOQ item = product + BOM (recipe per unit) + Verify | `PP_Product_BOM` (CORE: `org.adempiere.base/src/org/eevolution/model/MPPProductBOM.java`), `BOMVerify` | yes (`erp/processes/BOMVerify.js`) |
| 4 | Recipe → unit cost | **`RollUpCosts`** (core, `org.adempiere.base.process/.../RollUpCosts.java`, 369 lines; AD_Process 53230 "Rollup BOM Cost"; completes a Cost Adjustment inventory doc) | **NO — the one port** |
| 5 | Own-cost list → Tender/Quote list by the book's mark-ups (profit + overhead) | `M_DiscountSchema` + `M_PriceList_Create` | yes (`erp/processes/M_PriceList_Create.js`) |
| 6 | Project = the BOQ: lines from products, planned price from the list, margin per line | `C_ProjectLine.PlannedMarginAmt` | yes |
| 7 | Award → Project Order | `ProjectGenOrder.java` (copies lines, qty = planned − invoiced, price = planned) | yes (`erp/processes/ProjectGenOrder.js`) |
| 8 | Buying: PO per line; non-stocked BOM explodes into its resources | `ProjectGenPO`, `MOrder.explodeBOM` (`MOrder.java:1854`) | yes (`erp/model_order.js:161`) |
| 9 | Libero works orders (see 12.4) | Libero plugin | yes (film 1 b8) |
| 10 | Actual cost to site, Requests per order, dashboard | `ProjectIssue`, `R_Request`, PA | yes |

### 12.4 Libero setup in detail (the gap in film 1: it showed a finished order, not how it is set up)
One window per step, each saved on screen, for ONE works unit (the piles, CW-GT-01, chapter 09) and ONE made item (a concrete/CC item):
Plugins & Releases (install, start) → **Resource** (work centre: piling rig crew; type, daily capacity, hours) → **Routing** (AD_Workflow: Mobilisation node
with SetupTime, then the work node with Duration and units per cycle) → **Product BOM** (manufacturing BOM: the resources per unit) → **Product Planning**
(BOM + routing + resource + warehouse on the product) → **standard cost** (cost element, from step 4's roll-up) → **Manufacturing Order** (BOM and routing
snapshot at creation) → **MRP** (purchase needs = recipe × quantity) → **Order Receipt & Issue** (backflush) → **cost collector** (actual vs recipe). D3 holds:
no posting is pressed.

### 12.5 Open before build (each a spec item; one is a decision)
- **G1 port RollUpCosts** — ✅ BUILT 2026-12-18 (bim-ootb `feat/rollup-bom-cost`, worktree `/tmp/wt-rollup`; spec `ERP_IDEMPIERE_UX_PARITY.md §CP-ROLLUP`).
  `erp/processes/RollUpCosts.js` + witness `erp/tests/witness_rollup_costs.js`: `§ROLLUPW-VERDICT PASS judged=12 failed=0`; breaks noRecurse / directCost /
  unported FAIL 7 / 7 / 12. **Legacy-measured on the pilot** (same fixture, AD_PInstance 1011645, M_Inventory 1010306): summary "1 Product Cost Updated.", one CA
  doc CO + Posted Y, lines 10/20/30 (50000 7.8, 50001 7.1, 133 21), M_Cost current 7.8/7.1/21 and future 11.1/9.55/43.65, cost details schema 101 21/7.8/7.1 and
  schema 200000 (EUR) 17.85/6.63/6.035, 0 Fact_Acct — the twin equals all of it (case O). **Legacy fact learned:** one run moves the CURRENT cost ONE level (the
  parent reads its children's current before the CA document completes: chair 21, then 35.9 on a second run); FUTURE climbs every level in one run.
  **Twin defect fixed on the way (twin law):** `model_post.js` Doc_Inventory CA refused with "no cost info (legacy NullPointerException)"; legacy's call is the
  `MCost.getCostInfo(product, ..)` wrapper (`MCost.java:1470-1483`) that returns a new MCost (CurrentQty 0), so it posts. Regression: costing_sweep, import_inventory,
  libero_cost, seed_cost_history, project_issue_cost_method PASS; f9_cost_history FAILs identically on main (pre-existing); inventory_diff runs inside the bump parity gate.
- **G3 FINDING 2026-12-18:** PWD publishes item RATES and resource PRICES only; ANNEXURE-B says items outside the SoR "shall be accompanied by analysis" — no
  consumption coefficients exist in the 2022 files. So recipe quantities = YELLOW default by stated convention (on a card), productivity = the pack's own
  labour productivity table (`pwd2024_bd.json labor.*.productivity`, marked unverified in its meta). PDFs downloaded (01,02,03,07,08,09,24,30,31, Annexure B, rates
  book) to the session scratch; extraction = crop the needed rows at 250 dpi.
- **G2 FINDING 2026-12-18 (page 8 read):** the PWD rates book is C1 labour/day · C2 plant hire (rollers, asphalt plant, dump truck, pile rigs, mixer,
  vibrator, excavator, pay loader, grader) · C3 work rates without materials · C4 work rates with materials · C5 bricks/blocks (ends at item 169). **It has NO
  basic material prices** (cement, sand, stone chips, MS rod, bitumen). The SoR item rates (e.g. RCC 1:2:4 07.2.x) are complete rates. So a concrete / pavement
  recipe cannot be priced from PWD alone. NEXT: look for a PUBLIC Bangladesh source of material prices and, ideally, rate analyses — RHD (Roads & Highways)
  SoR / Analysis of Rates for road works, LGED SoR, BWDB SoR (the prospect's file cites "BWDB Materials Price": the PUBLIC book is fair to use, the prospect's
  sheet is not). Until found: labour + plant children from PWD, the material child priced YELLOW (card) — never a guessed number.
- **OWNER DECISION 2026-12-18 (verbatim): "no prices, estimates can be used."** So: basic material prices = ESTIMATES from public Bangladesh market
  sources (source + date kept per price, flagged ESTIMATE on the price list and on a card); PWD stays the source for labour, plant and item rates.
- **G2/G3 DATA BUILT 2026-12-18: `scripts/film_cw/sequel/rates_bd.json`** — mark-ups + 9 labour + 20 plant rows read off the PWD rates book at 250 dpi
  (Zone A, pp 1/3/5), 6 ESTIMATE materials (cement 560/bag, sand 1,147.73/m3, chips 7,433.74/m3, rod 87/kg, diesel 135/L, bitumen 59.33/kg; source + date each;
  chips and bitumen are the weakest), YELLOW conventions, and 6 recipes (CON-124, REB-60, PILE-PC-350 = made items; CW-GT-01, CW-EW-01, CW-ST-CONC = works items).
  **Hand roll-up (python Decimal, legacy rule SUM(QtyBOM x cost), scrap NOT in cost):** CON-124 11,517.3524/m3 · REB-60 94.0000/kg · PILE-PC-350 32,724.6749 ·
  CW-GT-01 36,824.6749/pile · CW-EW-01 157.3000/m3 · CW-ST-CONC 18,896.3524/m3. **G4 check:** CON-124 x (1 + 10% + 3.5%) = 13,072.20 vs PWD 07.2.1 RCC 1:2:4
  13,504 (pack, page-read) = -3.2%. **Roll-up depth:** CW-GT-01 sits 3 levels above the leaves, so the CURRENT cost needs 3 runs of Rollup BOM Cost (§CP-ROLLUP
  legacy fact) — the film shows that honestly or runs it 3 times off camera.
- **NEXT (in order):** (a) item-rate anchors for the other lines from the chapter PDFs (02 earthwork, 09 piles, 24 road; crop rows at 250 dpi); (b) the sequel
  film-DB builder (outside the repo like `cw_erp_build.js`): products + UOM conversions, price lists (PWD resources / ESTIMATE materials / own cost / quote via
  Discount Schema with the PWD mark-ups), BOMs from `recipes`, a BDT project + lines, Rollup BOM Cost x3, witness = the hand values above; (c) Libero setup
  (resources, routings, planning) + one legacy-vs-twin case per film feature on the pilot (§12.7 step 4); (d) recorder + cards.
- **(a) SPEC — G4 anchor check (W-CW-G4), 2026-12-18 session 5.** `rates_bd.json.anchors` = the PWD item rows each recipe is compared with, each
  read off the page image at 250 dpi (chapter, item, page, unit, Zone-A rate) and a stated `basis` (how the row maps to one unit of the recipe: a factor,
  e.g. m3 per pile or layer thickness). `scripts/film_cw/sequel/g4_check.py` (python Decimal) rolls every recipe up by the legacy rule SUM(QtyBOM x child
  cost), scrap not in cost, children priced from labour/plant/materials (or a rolled-up recipe), then quote = own x (1 + profit% + overhead%) and prints
  `§CW-G4 <recipe> own= quote= anchor= diff%=` per anchored recipe, plus `§CW-G4-VERDICT judged=N`. Issue it exposes: whether our YELLOW recipes land near
  the public item rate, per line; a recipe that is far off is a FINDING to voice, not a number to tune. It must say INCONCLUSIVE when no anchor is judged,
  and a roll-up mismatch vs the hand values in this section FAILs (proves the roll-up is the one the film DB will be witnessed against).
- **(a) ✅ DONE 2026-12-18 session 5 (witness W-CW-G4, `python3 scripts/film_cw/sequel/g4_check.py`):** 13 PWD rows read off the page images at 250 dpi into
  `rates_bd.json.anchors._rows` (02.17, 07.2.1, 07.2.3, 08.1.2, 09.10, 09.14, 09.16, 24.1.1, 24.10.1, 24.10.3, 24.16, 24.17, 24.19.1). Log:
  `§CW-G4-VERDICT PASS judged=6 rollup_hand_match=6/6`; break `--break-scrap` (scrap into cost) → `FAIL fails=4` (REB-60 98.35 ≠ 94). Per line, quote = own x 1.135:
  | Recipe | quote | PWD anchor | diff | rows |
  |---|---|---|---|---|
  | CON-124 | 13,072.19 | 13,504.00 | -3.2% | 07.2.1 |
  | REB-60 | 106.69 | 100.00 | +6.7% | 08.1.2 (Grade 400) |
  | PILE-PC-350 | 37,142.51 | 38,336.83 | -3.1% | 09.10 x 1.7318 m3 + 08.1.2 x 135.946 kg |
  | CW-GT-01 | 41,796.01 | 53,042.83 | **-21.2%** | + 09.16 x 18 m |
  | CW-EW-01 | 178.54 | 201.00 | -11.2% | 24.1.1 (02.17 compaction 222/cum would add, recorded not added) |
  | CW-ST-CONC | 21,447.36 | 21,498.00 | -0.2% | 07.2.3 + 08.1.2 x 78.5 kg |
  **FINDING (voice it, do not tune):** the pile gap is all DRIVING: our convention 2 piles per rig-day = rig 0.5 day + 2 labour-days = own 4,100 → quote
  4,653.50 per pile, vs 09.16 817/m x 18 m = 14,706. Either the 36 m/day productivity is optimistic or the SoR driving rate carries more than rig + crew.
  The owner may switch the YELLOW productivity; the film shows the gap as found. Other facts read: the SoR pile mix is 1:1.25:2.5 (ours 1:2:4) and its piles
  are square; 09.14 rig mobilisation 11,964 per set per site = a Preliminaries line (Bill 1). Road anchors per m2 at the modelled thickness (no recipe yet,
  quantities are the plan-area GAP): RD-02 1,084.75 · RD-03 4,122.05 · RD-04 2,012.60 · RD-05 1,089.80; prime coat 110 and tack coat 89 per m2 are their own lines.
- **(b) DECISION (session 5, one line, supersedes §12.2 "Project ... client 17"):** the sequel DB is its OWN file — fresh `ad_seed.db` + Genesis births
  "Civil Works" in **BDT** (currency 322, country BD) — because legacy costs in the client's PRIMARY schema currency (`RollUpCosts.js:94` = MClient.getAcctSchema;
  tenant 17's is MYR, Standard), so BDT recipes there would carry a MYR label. Film 1's `CivilWorksERP.db` is untouched; "existing tenant" (D2) still holds.
- **(b) SPEC — sequel film-DB builder `scripts/film_cw/sequel/seq_build.js` + witness W-CW-SEQ-COST** (in the repo: it reads only `rates_bd.json`, public;
  the BOQ quantities for the project lines, private, come in by a path argument at a later step). Every write goes through the kernel (`ws_kernel.build` →
  `ML.Trx.insert/update` → `k.commit`) and every cost step through the twin's own process (`AP.runInTrx`), never raw INSERT. Steps, one `§CW-SEQ-<step>` line each:
  S0 seed + Genesis BDT tenant · S1 UOMs (missing ones as C_UOM rows) + C_UOM_Conversion Bag→kg 50 · S2 products: 35 resources + 6 recipe items (categories
  Resources / Made items / Works items) · S3 two purchase price lists, BDT: "PWD SoR 2022 Zone A — labour and plant" and "Material estimates 2026 (public
  sources)" · S4 leaf STANDARD cost = the list price, set by a completed Cost Adjustment document (the legacy way to set a standard cost) · S5 PP_Product_BOM +
  lines from `recipes` (scrap on the rod line), BOMVerify per parent · S6 Rollup BOM Cost (53230) run until no current moves (expect 3: CW-GT-01 is 3 levels
  up). **Witness:** M_Cost.CurrentCostPrice of the 6 recipe items == the §12.5 hand values (CON-124 11,517.3524 … CW-GT-01 36,824.6749, at the schema's
  costing precision), run count == 3; breaks that must FAIL: skip S4 (leaves uncosted) and one rollup run only (CW-GT-01 stale). S7 (own-cost list → quote
  list by M_PriceList_Create with the mark-ups) and S8 (BDT project lines from the BOQ) follow in the same builder once S0-S6 are green.
- **(b) S0-S6 ✅ DONE session 5 (W-CW-SEQ-COST, `node scripts/film_cw/sequel/seq_build.js <out.db>`, ~1 min):** `§CW-SEQ-VERDICT PASS judged=7 failed=0`.
  Log facts: S0 Genesis client 17 org 1700002, schema 1700333 **BDT** Standard/Client, costing precision 4, 881 rows · S1 5 tenant UOMs + Bag→Kg 50 ·
  S2 41 products, the model's own afterSave made 41 M_Cost + 41 M_Product_Acct + tree rows (`§MASTER-MCOST`) · S3 2 BDT purchase lists, 29 + 6 prices ·
  S4 Cost Adjustment 660000 **CO**, posted Y facts 0, 35/35 leaves costed · S5 6 BOMs / 24 lines, BOM Verify 6/6 "Product Checked", IsVerified Y ·
  S6 Rollup BOM Cost: run 1 CON-124 11517.3524, REB-60 94, CW-EW-01 157.3, CW-GT-01 4100 (pile still 0) · run 2 PILE-PC-350 32724.67488632, CW-ST-CONC
  18896.3524 · run 3 CW-GT-01 36824.67488632 · run 4 moves nothing → **3 moving runs, all 6 == hand values**. Breaks: `--break=noLeafCost` → FAIL 7/7 +
  `§CW-SEQ-VACUOUS`; `--break=oneRun` → FAIL 4 (pile, piles line, struct concrete, runs). **For (c), legacy case to add:** M_Cost after a CA whose NewCostPrice
  has 8 decimals (legacy sums in SQL, `RollUpCosts.java:279`, full scale; whether completion rounds to costing precision 4 was never exercised by the 1-decimal
  §CP-ROLLUP case). **NEXT (b) S7:** own-cost list (version prices = M_Cost current) → quote list by M_PriceList_Create (103) with a discount schema line
  -13.5% (= x1.135, legacy formula (base + add) x (1 - discount/100)); **S8:** the BDT project lines from the BOQ quantities (private path argument).
- **(b) S7 + S8 ✅ DONE session 5:** `node scripts/film_cw/sequel/seq_build.js <out.db> --boq=<json {BOQ code: model qty}>` (the json is made from the private
  `CivilWorks_BOQ_from_model.xlsx` sheet "BOQ from model", never committed) → `§CW-SEQ-VERDICT PASS judged=25 failed=0`; without `--boq` S8 says SKIPPED and
  judged=19. **S7:** own-cost list (price precision 4) = M_Cost current of the 6 recipe items (the ONE copy step; legacy's List_Base 'P' = product cost is
  UNPORTED in the twin, `M_PriceList_Create.js:66` → a parity item for (c)), quote list "Tender quote 2026" made by M_PriceList_Create (103, "Records=6"):
  list/std discount -13.5 (x1.135) = CON-124 13,072.19 · REB-60 106.69 · PILE-PC-350 37,142.51 · CW-GT-01 41,796.01 · CW-EW-01 178.54 · CW-ST-CONC 21,447.36
  (== g4_check quotes); LIMIT discount 0 → limit = own cost at 2 dp. **S8:** project "Civil Works Project (BDT, PWD SoR 2022)" on the quote list, 5 lines
  (CW-EW-01 22,048.17 m3 · CW-GT-01 7,575 nos · CW-ST-01/03/04 8,606.82 / 3,353.99 / 6,621.45 m3 as CW-ST-CONC). PlannedPrice = the quote list price (legacy:
  typed by the user, `CalloutProject.planned` only multiplies). PlannedMarginAmt = (PlannedPrice − limit) × qty = the mark-up money per line
  (`MProjectLine.java:170-225`), e.g. piles 37,657,900.50. Header PlannedAmt **Tk 719,081,675.8554** = Σ lines (amounts stored at full scale as legacy's
  beforeSave `:212`; a card rounds for display). The other 19 BOQ lines join when their recipes exist (§12.6 bills).
  **NEXT (c):** legacy-vs-twin cases on the pilot: Rollup with an 8-dp NewCostPrice (precision after CA completion), M_PriceList_Create base L with negative
  discount + limit 0, C_ProjectLine margin; then port List_Base 'P' (removes the copy step); then the Libero setup (resources, routings, planning) per §12.4.
- **(c) legacy-vs-twin cases ✅ 3 of 3 MATCH, session 5** (pilot snapshot taken first: `~/.cache/bim_bridge/snapshots/idempiere_pilot_20261218_215626.dump`; the
  pilot was NOT restored afterwards, it carries GardenWorld 50000 current 7.851817 + leaves 50016/50002/50003 at 7-dp test costs + PL 1009802 + discount schema 1009802):
  1. **Rollup full scale** (AD_PInstance 1011653, M_Inventory 1010315): legacy M_Cost current 7.8 → **7.851817** (not rounded to precision 4; SQL sum
     `RollUpCosts.java:279`), CA line 7.8 → 7.851817, CO/posted, cost details = delta 0.051817 (schema 101) / 0.044 (EUR). Twin equal (EUR current differs only
     by the start row: pilot had 6.63 from the earlier run, the seed none; same delta). Locked as case **P** in bim-ootb `witness_rollup_costs.js`, PR **#4103**:
     PASS judged=14; rounding the new cost to 4 dp in the port → FAIL 2 (only P). So the sequel's 8-dp costs (PILE-PC-350 32,724.67488632) are legacy behaviour.
  2. **Price list mark-up** (`scripts/pilot/scenarios/cp/proc_M_PriceList_Create.json` case `cp_plc_markup_negdiscount`): base PLV 103, line list/std discount
     −13.5, limit 0, rounding C → `§CP-PROC-TABLE m_productprice ins 21/21 MATCH`, `--off` → DIFF 21/0. Sample: list 60 → 68.10, limit 24 → 24.00.
  3. **Project line margin** (`scripts/film_cw/sequel/legacy/project_margin_req.json` via oracle makedoc, rolled back; twin `project_margin_twin.js`): PLV 103,
     product 123 (limit 24): line 10 qty 3 × 40.86 → amt 122.58 margin 50.58 · line 20 qty 2.5 × 36.123456 → amt 90.30864 margin 30.30864 · header 212.88864 /
     5.5 / 80.88864 — **legacy == twin, all 8 values** (full scale on both).
  **NEXT:** port List_Base 'P' (product cost) in `M_PriceList_Create.js:66` with its own legacy case (removes S7's copy step); then the Libero setup §12.4.
- **List_Base 'P' PORTED session 5 — bim-ootb PR #4104** (spec `ERP_IDEMPIERE_UX_PARITY.md §CP-PLC-COSTBASE`). Legacy fact: a 'P' base IGNORES AddAmt and
  Discount when a cost exists (`M_PriceList_Create.java:420-425`), so 'P' makes the OWN-COST list and the mark-up stays on a second list (base L). Oracle case
  `cp_plc_costbase` MATCH 21/21 (main DIFF, `--off` DIFF), parity gate PASS. **S7 now uses it:** own-cost version based on ITSELF + the 6 items put on it at 0 →
  M_PriceList_Create base P → own prices == the rolled-up costs (no copy step) → quote list as before. `W-CW-SEQ-COST PASS judged=31` with the port
  (`OOTB=/tmp/wt-plc-costbase`); on main before #4104 merges: FAIL 18/25 (own list 0) — the correct signal. Builder takes `SQLJS_DIR` for a worktree.
- **§12.4 step 1 (Resource) — twin defect found and fixed, session 5:** saving an S_Resource on the Kernel made NO M_Product (legacy `MResource.beforeSave`
  makes one; Libero reads it). Spec `ERP_IDEMPIERE_UX_PARITY.md §CP-MRESOURCE`; bim-ootb branch `feat/mresource-product` (worktree `/tmp/wt-mresource`):
  model_master.js s_resource / s_resourcetype hooks + MProduct.beforeSave IsStocked reset (rest of MProduct.beforeSave logged NP-4, unported) + generic
  `beforeDelete` in install(). Legacy measured (oracle makedoc, rolled back): product RIGPROBE type R, UOM/category/tax from the type, IsStocked N, 2 M_Cost,
  2 M_Product_Acct; rename → product follows; Plant without horizon → "Planning Horizon <= zero !". Witness W-MRESOURCE `erp/tests/witness_mresource.js`
  PASS 6/6, break (hooks unregistered) FAIL 6/6. Regression: 38 product-touching witnesses main vs branch, identical verdicts after one fix (an omitted
  ProductType = DB default 'I', caught by witness_master_save_rules); parity gate PASS (new=[]). **Then S9 of the builder:** the plant/labour resources as
  S_Resources (their products born from them), routing on the pile rig, product planning — §12.4 in order.
- **§12.4 step 2 (Routing + Planning) — twin defect fixed, session 6 (2026-12-19): bim-ootb PR #4106** (spec `ERP_IDEMPIERE_UX_PARITY.md §CP-WORKFLOW-SAVE`).
  #4105 (resource → product) MERGED. The Kernel had no save hooks for AD_Workflow / AD_WF_Node / AD_WF_NodeNext / PP_Product_Planning and no ctor defaults for
  the wf classes (a new routing was refused, NOT NULL cost; generator fixed in bim-compiler `scripts/gen_initial_defaults.js`). W-WFSAVE PASS 9/9.
  **Legacy facts for S9:** a routing is IsValid only once its start node is set; **node Duration is an INTEGER** in DurationUnit → the pile driving node is
  given in hours (4 h per pile = the recipe's 2 piles per rig-day at 8 h), Mobilisation as SetupTime; the role gets workflow access on save.
- **(d) SPEC — builder S9 = Libero setup, part 1 (resources, routing, planning) — W-CW-SEQ-COST extended (session 6).** Uses #4105/#4106 (merged).
  S2 changes: labour + plant are created as **S_Resource** rows (their products are BORN from them, legacy MResource), not as bare products; materials stay
  products. Resource types (S_ResourceType, all days Mon-Sat on, no time slot): "Labour (day)" and "Plant (day)" = UOM Day; "Plant (trip)" = UOM Trip; category
  Resources. Work centre = the pile rig PLT-PILERIG-PC (IsManufacturingResource Y, type WC); a Plant resource "Civil Works site" (type PT, PlanningHorizon 365).
  Routing CW-GT-01 (AD_Workflow, WorkflowType M, DurationUnit **h**, resource = the rig): node "Mobilisation" SetupTime 8 h (YELLOW convention: one rig-day;
  PWD 09.14 prices it, gives no time), node "Driving" Duration **4 h per pile** (= the recipe's 2 piles per 8-h rig-day), transition Mobilisation → Driving,
  start node set → IsValid Y. Product Planning: CW-GT-01 (BOM + routing + plant + warehouse, LFL, IsCreatePlan Y, IsRequiredMRP Y) and PILE-PC-350 (BOM, plant).
  **Witness adds:** 29 resource products with S_Resource_ID and the type's UOM; the S6/S7/S8 values UNCHANGED (costs, quotes, project); routing IsValid Y +
  node 4 h / setup 8 h; 2 planning rows LFL. Legacy cases: resource/routing/planning saves already measured (§CP-MRESOURCE, §CP-WORKFLOW-SAVE).
- **(d) S9 part 1 ✅ DONE session 6:** `§CW-SEQ-VERDICT PASS judged=34` on bim-ootb main (#4105 + #4106). 3 resource types; 29 labour/plant resources + the
  plant "Civil Works site" (PT, horizon 365) → 30 products BORN from them (type R, UOM Day 28 / Trip 2); costs, quotes, project UNCHANGED. Routing CW-GT-01: IsValid Y,
  AD_Table null, DurationUnit h, Mobilisation setup 8 h, Driving 4 h, one transition SeqNo 10, access for role 1700003. Planning: CW-GT-01 (BOM + routing) and
  PILE-PC-350 (BOM), both LFL on the plant. **NEXT (e):** S10 = the Libero bundle in the builder (activate `erp/plugins/libero_manufacturing.mjs` headless, as
  `witness_libero_bundle.js` does) → Project Order (ProjectGenOrder) → Make-to-Order PP_Order for CW-GT-01 (snapshot: BOM + routing) → MRP rows → receipt/issue →
  cost collector; one legacy case per feature on the pilot (bundle 411), a Libero gap reported as `LIBERO-GAP <id>`.
- **(e) S10 award ✅ session 6:** customer "Project owner (employer)" + Dhaka location; project given warehouse, payment term, sales rep, dates; **ProjectGenOrder (164)
  → Project Order 60000, DR, 5 lines = the project, total Tk 719,081,675.86** (`§CW-SEQ-VERDICT PASS judged=35`). **Legacy case** `scripts/pilot/scenarios/cp/proc_ProjectGenOrder.json`
  (GardenWorld project 101 + warehouse 103 + PLV 104, line on product 123): `c_order ins 1/1 MATCH`, `c_orderline ins 1/1 MATCH`, `--off` DIFF. Found on the way: with the
  line's own product (a resource not on the list) BOTH sides make the header and no line ("Product is not on Price List") — equal, recorded as the vacuous variant.
  **NEXT (e2):** Libero bundle started in the builder; CW-GT-01 gets a Make-To-Order manufacturing BOM (BOMType O, BOMUse M; the A/A BOM stays for costing);
  completing the Project Order → Libero MTO creates the MO (createMOMakeTo), BOM + routing snapshot, MRP rows; legacy case on the pilot (bundle 411).
- **(e2) S11 Libero ✅ session 6 (`§CW-SEQ-VERDICT PASS judged=39`, with bim-ootb #4109):** Libero bundle started headless in the builder (plugin_registry + host,
  as the Libero witnesses; `mfg.sql` loaded at S0; the chunks need the `ModelTrade/ModelCost/ModelAsi/ModelMaster` globals). Make-To-Order BOM for CW-GT-01 (O/M); the
  costing BOM renamed CW-GT-01-COST (legacy UNIQUE (client, Value) + MTO finds its BOM by Value = product key). Project Order 60000 switched to Standard Order (LG14),
  completed **CO** → **MO 1000000, 7,575 piles**, components PILE-PC-350 7,575 · rig 3,787.5 days · labour 15,150 days, routing Mobilisation setup 1 day + Driving **316 days**
  (12 rigs × 2 piles/rig-day = 24 per cycle, YELLOW `rates_bd.json conventions.pile_rigs`), CRP backward 2026-12-25 → 2027-12-30, MRP: SO demand + 3 component demands + 1 supply.
  **Facts learned on the way (all legacy behaviour, kept):** one rig is refused by CRP (MaxIterationsNo 1000 days: 30,308 h > 24,000 h); a time slot breaks date-only
  promises (LG12); UOM "Day" refused (LG13); `MOrder.prepareIt` explodes a verified NON-stocked BOM line into its components on ANY order → works items are
  **stocked** Items here (§12.3 step 8 explosion stays for purchasing). **Twin defects found:** (1) Libero BOM-line copy took raw nulls (QtyBatch NOT NULL) — FIXED,
  bim-ootb **#4109** (legacy measured); (2) the headless kernel (`ws_kernel.js`) never binds the pricing runtime's DB (`callouts/pricing.js:220` null `prepareStatement`
  in MOrder.explodeBOM → setPrice) — a web-service doc action on such an order would crash; **to fix** (spec next). **NEXT (e3):** legacy MTO case on the pilot
  (makedoc a GardenWorld Standard Order with an MTO product, compare MO / BOM lines / MRP / schedule with the twin); then receipt/issue + cost collector; then the film.
- **(e3) legacy MTO case ✅ session 6** (`scripts/film_cw/sequel/legacy/mto_order_req.json`, oracle makedoc rolled back, fixture = `witness_libero_mto.js` M1: GardenWorld Standard
  Order, product 50007 qty 10, BOM 50005 set O/M, promise 2026-10-20). **Pilot fixture drift found + aligned for the probe, then restored:** BOM 50005's two lines were
  INACTIVE on the pilot (active in the seed) and 50007 unverified; aligned by psql + the new oracle op **`cachereset`** (`scripts/pilot/oracle`, bundle 410 rebuilt +
  `update 410`; `{"op":"cachereset","tables":[...]}` → CacheMgt.reset) + BOM Verify (needs the type-A default BOM, so verify BEFORE switching to O/M). With DocAction CO set
  (as the window sets it; without it MOrder "just prepares" → IP): legacy SO **CO** and **twin == legacy on every compared value**: MO (product, qty 10, wh 50002, plant 50000,
  BOM 50005, routing 50017, planner 101, org 50001, priority 3, DR + DocAction CO, "Make-To-Order Order : <SO no>", start = finish 2026-10-19 23:59:53), SO MRP row (IP,
  23:59:53 → 2026-10-20 00:00, resource null), resource assignment ("MRP:<id> Order:<SO no>", resource 50006, from = to, qty 0, "Fertilizer #70 10"). Not yet compared:
  the MO BOM-line quantities (legacy 707.07 / 10; the twin witness does not print them) → add to W-LIBERO-MTO M2. Pilot left with 50007 IsVerified Y (the seed's state).
- **(f) SPEC — builder S12 = the works orders WORKED (session 7, 2026-12-19).** The issue it proves/disproves: can the whole pile chain be made and costed by Libero
  with NO stock or quantity typed in: purchase → batching → cut-and-bend → casting → driving, each order reported, received, closed, and its cost carried up?
  **Decisions (mine, one line each, owner rule "details inside a feature: decide yourself"):**
  1. **Orders below the piles = planner-made MOs** (Manufacturing Order window), quantity READ from the parent order's BOM line `QtyRequiered`; BOM + routing from
     the product's Product Planning row (= what `CalloutOrder.product` fills). Legacy MRP "Calculate Material Plan" (AD_Process `PP_Calculate Material Plan`) would
     make them as planned orders; the twin has **not ported it** → **LG15** (kernel gap, ours, to port as its own slice).
  2. **Raw materials bought**: vendor BP "Materials supplier" (generic), one Purchase Order on the materials list, one line per material, qty = Σ `QtyRequiered` of that
     material over the MO BOM lines (the purchase need); Material Receipt by Create-From (`CreateFromInOut`) → on hand. No opening stock typed.
  3. **Crews derived from the driving rate, not invented:** piles per day = 24 (S11); concrete per day = 24 × 1.7318 = 41.5632 m3 → **mixers = ceil(41.5632 / 10) = 5**
     (`mixer_output_m3_per_day`) → cycle 50 m3/day; rebar per day = 24 × 135.946 = 3,262.704 kg → **rod-binders = ceil(32.627) = 33** (`rodbinder_kg_per_day`) →
     cycle 3,300 kg/day; **casting keeps pace with driving: 24 piles/day** (YELLOW, the recipe has no casting resource). PLT-MIXER and LAB-RODBINDER become work
     centres (WC); casting on the plant CW-SITE. Routings in Days (LG12/LG13).
  4. **Dates = Libero's own:** each child MO's DatePromised = the parent MO's DateStartSchedule (the demand date, as MRP would set it), CRP schedules backward.
     Reports are **"as planned" (YELLOW)**: Activity Control qty = node open qty, duration by the collector callout (node Duration × ceil(qty / UnitsCycles)),
     MovementDate = the node's DateFinishSchedule; BackFlush on the order's DateFinishSchedule. Periods for every year touched are created by YearCreatePeriods.
  5. Close each order (MPPOrder.closeIt, ported slice 7) → variances by Libero's own rule. D3 holds: no posting pressed.
  **Hand values (the witness):** MO qty cast = 7,575; concrete = 7,575 × 1.7318 = 13,118.385 m3; rebar = 7,575 × 135.946 = 1,029,790.95 kg (rod line scrap 5%:
  required by the twin's BOM-line rule, read and printed); PO cement = 13,118.385 × 6.336, sand × 0.44, chips × 0.88, rod = the rebar MO's rod line; on hand after
  the receipt = the PO; after all four BackFlushes: materials, CON-124, REB-60, PILE-PC-350 on hand = 0 (all consumed), CW-GT-01 = 7,575; Activity Control durations:
  batching ceil(13,118.385 / 50) = 263 d, cut-and-bend ceil(1,029,790.95 / 3,300) = 313 d, casting ceil(7,575 / 24) = 316 d, mobilisation setup 1 d, driving 316 d;
  usage variances = 0 (reported = required); every order CL. Break: `--break=noIssue` (receipt only) MUST FAIL (intermediates left on hand / materials not consumed).
  **Legacy cases (pilot, bundle 411), one each:** PO → receipt (core, parity-covered: cite the case), manual MO save + complete (LG1 probe), BackFlush, Activity
  Control, Close with variances.
- **(f) S12 ✅ DONE session 7 (twin side): `§CW-SEQ-VERDICT PASS judged=49 failed=0` on bim-ootb main `fbbfed43d`; `--break=noIssue` FAIL 2/49 (no-usage-variance,
  onhand-after).** Owner decision 2026-12-19 (asked, answered "Routing carries them"): labour + plant are costed by the ROUTING, the works-order BOMs carry materials only, the
  A/A costing BOMs stay for Rollup/tender. **Built:** cost element "Resource" (R, method S); 4 crews (work centres, type "Crew (day)") with day rate = UnitsCycles × Σ recipe
  resource lines × standard cost: **Piling 24 piles/day = 12 rigs + 48 labourers = Tk 98,400** · **Batching 5 mixers = 50 m3/day = Tk 46,125** · **Rod-binding 33 = 3,300 kg/day =
  Tk 23,100** · Casting yard 24 piles/day = Tk 0 (no recipe resource); routings CON-124 / REB-60 / PILE-PC-350 (Days, valid); the piling routing now runs on the piling crew;
  works-order BOMs `<code>-WO` (BOMUse M) + Product Planning. **Chain (every quantity read from the previous document):** MTO MO 1000000 (7,575, now completed by the planner)
  → MO 80000 cast 7,575 → MO 80001 concrete 13,118.385 m3 + MO 80002 rebar 1,029,790.95 kg → **PO 800000 Tk 254,291,033.56**: cement 83,118.09 bags, sand 5,772.089 m3, chips
  11,544.179 m3, rod 1,083,990.47 kg (= rebar ÷ 0.95, the 5% scrap) → **Material Receipt 1000000** → on hand = the PO → per order bottom-up: Activity Control as planned,
  Order Receipt & Issue (Only Issue, then Only Receipt), Close: batching 263 d (Tk 12,130,875), cut-and-bend 313 d (Tk 7,230,300), casting 316 d (0), mobilisation 1 + driving
  316 d (Tk 31,192,800); **all 4 orders CL, 0 usage variances, materials + intermediates on hand 0, 7,575 driven piles received.** Receipts are costed by Libero calculateFG
  (issues + activity): **actual per driven pile Tk 36,842.54 vs tender standard Tk 36,824.67 → +Tk 135,300 = the mobilisation day (98,400) + 9 idle pile-slots in the last
  cycle (9 × 4,100)** (`§CW-SEQ-S12 FINDING`) — the film's "plan vs recipe" fact. Reports carry the report day as the session date (`inTrxOn`; legacy auto period control
  refuses a future MovementDate `@PeriodClosed@`, measured); 2027 periods by YearCreatePeriods (100). **Gaps found on the way: LG15-LG18 (§12.8).**
  **NEXT (g): legacy cases on the pilot (bundle 411), one each:** manual MO save + complete; Activity Control on a crew (cost detail Resource element); Only Issue + Only
  Receipt (calculateFG receipt cost); Close with 0 variance; LG16 (Work Day refused by Activity Control) and LG17 (BackFlush unscaled shortage) measured; then (h) recorder +
  cards + narration.
- **(g) legacy chain case ✅ session 7 — `§MFGCASE-VERDICT MATCH judged=267 diffs=0 libero-gaps={"LG21":2}`; `--off` (twin activity duration base off) DIFF 8.**
  Case `scripts/film_cw/sequel/legacy/mfg_chain_req.json` + runner `mfg_chain_case.js` (W-CW-MFG-CHAIN-LEGACY): GardenWorld Fertilizer MO 100 on W-LIBERO-ACTIVITY's fixture,
  dated today (2026-12-19, so neither side takes back-date costing) → **manual MO save + complete** (lines 7,070.71 / 100) → **Activity Control** on the packing step (1800 s →
  0.50083 h: Labor −6.0100, Burden −1.5025, node closed, duration required → 1800) → **Only Issue** (2 collectors) → **Only Receipt** 100 → **Close** CL: order, node, BOM lines, 4
  collectors, 36 cost details (2 schemas × 5 elements per collector, bar the gap cells), on hand — legacy == twin. Legacy side = new oracle op **`mfgchain`** (bundle 410 rebuilt:
  fixture SQL → cache reset → PP_Order → Libero's static createCollector / createIssue / getStorages / createReceipt by reflection → close, one rolled-back trx, stack frames on
  error). **The pilot fixture had to be COMMITTED** (BOM lines read through a cache ignore an in-trx UPDATE): originals recorded, applied by psql, case run, reverted by psql to the
  recorded originals (diff clean), caches reset. **Pilot Libero build now = bundle 411 ← `org.idempiere.mfg_12.0.0.202612190512.jar`** (= the LG10 jar + CostEngine patched for
  LG19 + LG20, `~/.cache/libero_src/build/LG19_LG20_costengine.patch`; earlier jars kept). **Upstream: pshepetko/org.idempiere.mfg PR #13 (LG19, branch `fix/costdetail-dateacct`) + PR #14 (LG20, `fix/costdetail-schema-filter`)**, fork red1oon, both compiled against the pilot jars, no conflict between them. Without LG19/LG20 legacy Libero cannot complete
  ANY collector on stock iDempiere 13 (measured). **NEXT:** (g2) ~~LG16~~ (measured, = twin) + LG17 measured on the pilot (LG17 needs the form path `OrderReceiptIssue`, not headless-callable as is);
  (g3) ✅ LG19/LG20 sent upstream (PR #13, #14); (h) recorder + cards + narration.
- **(h) the recorder ✅ session 7 (owner: "go ahead with the sequel film recorder") — see §13.**
- **G2 extract** the resource book + the item chapters above, page images at 250 dpi, into a BDT price-list builder with provenance per price.
- **G3 recipe quantities (consumption per unit) and productivity per day: source not yet found in the SoR files** (the PWD pages give item RATES and
  resource PRICES, not consumption). Look first in ANNEXURE-B and the chapter notes; else YELLOW default by a stated convention (e.g. dry-volume factor for
  a mix), labelled on a card, user can switch. Never the prospect's figures.
- **G4 the check the film can voice:** rolled-up own cost + book mark-ups vs the SoR item rate, per line; the difference is SHOWN as a finding, not hidden.
- G5 film DB builder + witness with a break that must FAIL; G6 recorder (DRY first, `§ERP_FILM_FACT` per beat); G7 cards + narration (PLAYBOOK C, English).
Prospect1.md restructure (chain as §1; §3/§10/§13 folded; §10's "PP_Product_BOM is plugin" corrected) is a private-file edit, done with this lane.

### 12.6 The BOQ beefed up (owner 2026-12-18: *"Beef up the BoQ given to be more complete where needed ... particularly the Libero Mfg setup ... there is
prelim works, batching, and other features from it that fits a construction job too"*)
**Quantity rule (PRIME RULE):** a measured line's quantity comes from the model (film 1's `§ERP_FILM_FACT` sources) or from a STATED formula on a model
quantity (e.g. reinforcement kg = concrete m3 × steel % × unit weight, the rule `pwd2024_bd.json material_adds` already carries, % editable); a preliminary is
an item (qty 1) or a time line (months, from the CRP schedule); a line with neither source is NOT added (or is a provisional sum, YELLOW, on a card).
Film 1's 24 lines are regrouped into standard bills; NEW lines marked ＋.
| Bill | Lines (PWD SoR 2022 chapter) | Quantity source | Libero feature it shows |
|---|---|---|---|
| 1 Preliminaries & General | ＋site establishment (office, store, labour shed, signboard), ＋site safety, ＋mobilisation/demobilisation of plant, ＋setting out and survey (Ch 01, Ch 31) | item / months from the CRP schedule | **Make-to-Kit** (the establishment kit is a BOM order, completed as one kit) · **routing setup time** = mobilisation |
| 2 Earthworks | CW-EW-01 (+ cut/fill split from film 1 §11 if the owner wants it voiced; it is INFERRED) (Ch 02) | model | **resource-priced works item**: BOM of plant-days, labour-days, diesel; **Activity Control** books labour/plant cost per routing step |
| 3 Concrete | CW-ST-01/03/04, CW-DR-01 concrete; ＋blinding/CC (Ch 07, Ch 03) | model m3 | **Batching**: concrete as a FORMULA BOM (`IsQtyPercentage` + `QtyBatch`), routing `QtyBatchSize` = the plant's batch, the order shows N batches (`libero_pporder.mjs updateQtyBatchs`); each batch a **lot** → **lot genealogy** (W-MFG-TRACE) = which batch went into which pour, for the cube test |
| 4 Reinforcement | ＋bar, kg (Ch 08) | formula on Bill 3 volume | **scrap %** on the BOM line = cutting/lap wastage; **rate variance** at issue |
| 5 Piling | CW-GT-01/02, ＋pile test (Ch 09) | model | **routing on a work centre** (piling rig): setup = rig mobilisation, duration per pile; **CRP backward scheduling** from the required date; **resource lease** refuses double booking of the rig (W-MFG-LEASE) |
| 6 Geotechnical | CW-GT-03..06 soil nails, horizontal drains | model | no SoR row expected → "no SoR row" flag (shown, not guessed) |
| 7 Drainage & pipes | CW-DR-01, CW-PL-01/02 (Ch 26) | model | **Distribution Order**: central store → site store (DD_Order → movement) |
| 8 Gabions | CW-GB-01 | model | made item (wire + stone) BOM |
| 9 Road & pavement | CW-RD-01..05 (Ch 24) | model; layer quantities are a known GAP (thickness only, film 1 §7) | **what-if** branch: bitumen/chips +10% re-prices the bill, then discarded (W-MFG-WHATIF) |
| 10 Road furniture | CW-RF-01..04 | model | purchased items (no BOM): **ProjectGenPO** straight to vendors |
| 11 Provisional / contingency | ＋per the SoR's Annexure B guidance, if it states one; else not added | Annexure B | none |
**The link to the Project Order (the owner's "relate to Project Order"):** the award runs `ProjectGenOrder` → the Project Order; its BOM lines with a
planning row make their manufacturing orders by **Make-to-Order** (`libero_mto.mjs`, MPPMRP.createMOMakeTo), so the order itself starts the works orders,
backward-scheduled by CRP from the order's dates. Purchased lines go by `ProjectGenPO`. That is one chain, no re-keying, and the film can follow it.
**Before any take:** re-run each Libero witness named above on current main (specs in `bim-ootb prompts/mfg/`: LIBERO_MTO, _BACKFLUSH_SLICE4, _COST_SLICE3,
_ACTIVITY_SLICE6, _ORDER_END_SLICE7, _TRACE_M9, _DD) and read the verdict lines; a beat whose feature is not green is cut, not narrated.

### 12.7 PARITY: kernel twin == legacy iDempiere WITH Libero (owner 2026-12-18: *"as done in parity, achieve between kernel and idempiere with Libero plugin"*)
This SUPERSEDES the 2026-10-15 scoping "Mfg/HR are outside parity scope; oracle = the Libero Java read verbatim" (`~/Projects/Mfg/RESUME.md:9`) for the
features this sequel uses: from now the oracle is the RUNNING legacy server with the Libero bundle installed, same method as the parity lane.
- **Legacy side:** pilot server `~/idempiere-pilot` (iDempiere 13.0.0.202601182106, DB `idempiere_pilot` in docker `postgres`, :8088; OSGi gogo :12612;
  oracle bundle :8097 = `scripts/pilot/oracle/`). Snapshot first (`scripts/bridge/pilot/snapshot.sh take`). Never the reference DB `idempiere`.
- **Libero bundle:** source `pshepetko/org.idempiere.mfg` @ `b2adfea0` (the same lineage the twin ports cite), cloned to `~/.cache/libero_src/` (outside
  the repos). It declares iDempiere 14 bundles; the pilot is 13: build by javac against the pilot's own plugin jars with the Require-Bundle versions set to
  the pilot's (a BUILD adaptation, recorded; any source that does not compile on 13 is a finding, not patched silently). Its `META-INF/2Pack_*.zip` carry
  its dictionary; install + start through the gogo console, read the server log for the PackIn result.
- **Witness:** `scripts/pilot/cp_process_oracle.js` (W-CP-PROC-ORACLE: same AD_Process + params on both, whole-DB diff vs our Trx ops, `--off` must DIFF)
  for RollUpCosts (core) and the Libero processes the film uses; document flows (PP_Order create/complete, cost collector, DD_Order) by the parity
  runner's doc path (`scripts/bridge/ad_client.js` composite + docAction). Per feature: ≥1 non-vacuous MATCH case, else INCONCLUSIVE and the beat is cut.
- **Order:** (1) pilot up + snapshot; (2) Libero bundle built + installed + started on the pilot (`§LIBERO-PILOT` lines from the server log); (3) RollUpCosts
  ported to the twin + oracle case MATCH; (4) one Libero case per film feature (BOM order + snapshot, batch formula, MTO from a sales order, CRP, cost
  collector issue/receipt/variance, DD order, lot trace); (5) then the film DB.

### 12.8 Libero GAP REGISTER + the kernel is the PRISTINE, FULL version (owner 2026-12-18: *"take note if Libero has gaps which we noted before under Mfg,
and our Kernel version is to be pristine that we interested to develop fully"*)
**Rule (owner's words above = the written authority the twin law asks for):** where legacy Libero WORKS, the kernel equals it (parity, §12.7). Where Libero
has a GAP (a bug, a dead path, an unported/unfinished piece), the kernel does the complete, correct thing; the row below names the legacy behaviour, the
kernel behaviour, and the witness. A gap is never hidden: the parity case for it reports `LIBERO-GAP <id>` (not MATCH, not DIFF). Core (non-Libero) stays
under the plain twin law.
| Id | Legacy Libero (source of the note) | Kernel (pristine) | State |
|---|---|---|---|
| LG1 | PP_Order / PP_Cost_Collector / DD_Order completion refused "Doc Class invalid" under CLIENT_ACCOUNTING=I (`prompts/mfg/CONVENTIONS_STUDY.md:33,64`): the pilot carried Libero's DICTIONARY but no bundle, so no doc factory | completes; posting per Libero's Doc_ classes | **CLOSED 2026-12-18 — a pilot-SETUP gap, not Libero:** with bundle 411 installed (+ LG10 fix) the oracle `makedoc` PP_Order (copy of GardenWorld order 8000, DocAction CO as the window sets it) → `docStatus CO`, BOM lines 2, node 1, MRP D×2 + S×1 (IP), CLIENT_ACCOUNTING=I (`§LG1-PROBE`, scratch lg1co.log). Without DocAction=CO the same call stops at IP (MPPOrder.completeIt "Just prepare") |
| LG2 | Doc_PPOrder / Doc_DDOrder `loadDocumentDetails` returns STATUS_Posted as p_Error → nothing posted (`libero_pporder.mjs`/`libero_dd.mjs` DEFERRED, Doc.java:611-613) | posts the order's facts | open |
| LG3 | Resource leases: legacy allows overlapping bookings (`~/Projects/Mfg/STATUS.md:15`, W-MFG-LEASE) | refuses a double booking of a rig/plant | kernel-only, opt-in (`CONVENTIONS_STUDY.md:46`) |
| LG4 | `MPPMRP` static C_Order_ID leaks into DD MRP rows (MPPMRP :635-652) | written without the leak (declared deviation, `libero_dd.mjs` DEFERRED) | done in kernel |
| LG5 | `§LIBERO-DOUBLE-EXPLODE`: a new order with QtyEntered set explodes its BOM twice (`~/Projects/Mfg/START_HERE.md:6`) | explodes once | open decision → now: pristine = once |
| LG6 | Host refusal in AFTER_SAVE does not roll back (`STATUS.md` L1) | refusal rolls back | open |
| LG7 | CRP `getAvailableDate`: S_ResourceUnAvailable never moves the date (loop recomputes from the original date; `libero_mto.mjs` header) | unavailability moves the date | kernel keeps legacy today → to fix |
| LG8 | Unported / deferred in the kernel (gaps on OUR side, to develop fully): MPPOrder.closeIt; cost collector reverseCorrect/void; Receipt scrap posting; explodePhantom; createMOMakeTo product change (void of generated MO); deleteMRP voiding MRP requisitions; createWFActivity; DD processes (DistributionRun, MovementGenerate, ReplenishReport); lot/serial generation in `newAsi` | to port in full | open, each a slice |
| LG9 | Shipped legacy demo orders 8000/8001 are 2008 data, not output of the current source (`~/Projects/Mfg/RESUME.md:60`) | the SOURCE is the oracle | decided 2026-10 |
| LG10 | **Stock install cannot save a PP_Order** (measured 2026-12-18 on the pilot): Libero's model writes `PP_Order_Node.SetupTimeRequired` / `DurationRequired`; core iDempiere 13 spells them `SetupTimeRequiered` / `DurationRequiered`. Libero's 2Pack_1.0.0 carries the rename (AD_Column 53497 + its pair), but PackIn SKIPS dictionary rows of EntityType D/EE01-EE05 unless Update Dictionary is on (`org.adempiere.pipo/src/org/adempiere/pipo2/AbstractElementHandler.java` isProcessElement; only `PackInProcess.java:123` AD_Override_Dict sets it; the bundle's Incremental2PackActivator never does). Import detail: 0 AD_Column rows applied. Of Libero's 707 I_* columns over 23 tables, exactly these 2 are missing on the pilot. `makedoc` PP_Order → `ColumnNotFound (PP_Order_Node.SetupTimeRequired)` | kernel maps the setter onto core's column (`libero_pporder.mjs:209` `setuptimerequiered`): saves | **Libero DEFECT, confirmed:** its own 2Pack renames only SetupTimeRequired (col 53497, el 53291); DurationRequired stays `-Requiered` in the 2Pack yet `MPPOrderNode.java:268` writes it → no install mode works on stock 13. **Pilot build fix (reversible):** `I_PP_Order_Node` COLUMNNAME constants → core spelling (`~/.cache/libero_src/build/LG10_core_column_names.patch`, 2 lines = the kernel's mapping), bundle 411 = `org.idempiere.mfg_12.0.0.202612182040.jar`; original jar kept beside it. **SENT UPSTREAM 2026-12-19: pshepetko/org.idempiere.mfg PR #12** (owner: "Yes send it"; fork red1oon/org.idempiere.mfg branch `fix/pp-order-node-core-column-names`; core master spells `...Requiered` too) |
| LG11 | Pack In with Override Dictionary on Libero 2Pack_1.0.0 ABORTS on iDempiere 13: a window Help translation > varchar(2000) (`CommonTranslationHandler.java:191`), whole import rolled back (oracle op `packin`, `§PACKIN-OVERRIDE`, proc 1000007). The PO path truncates Help (MWindow.set_Value), the translation path does not | n/a (kernel loads its dictionary by SQL patch) | Libero packaging defect; recorded, not needed after LG10 |
| LG12 | CRP with a resource-type TIME SLOT refuses a date-only promise: the first scheduling day "ends" at the promise's 00:00, before the slot opens → "@TimeSlotStart@ > @TimeSlotEnd@" (twin verbatim port `libero_mto.mjs` scheduleBackward, the Ferry "first day ends at the given end") | kernel = legacy today | **candidate, NOT yet run on the pilot**; sequel avoids it (routing in Days, no time slot) |
| LG13 | CRP reads the resource type's UOM **symbol** as a workflow duration code (s/m/h/D/M/Y): the system UOM "Day" (symbol `d`) is refused "@NotSupported@ @C_UOM_ID@ - d"; "Work Day" (symbol `D`) works (`DefaultRoutingServiceImpl.java:518-523`, source read; twin equal) | kernel = legacy | Libero quirk; sequel uses Work Day |
| LG14 | Make-to-Order fires ONLY for a **Standard Order** (`MPPMRP.java` C_OrderLine, the "PShepetko" gate); ProjectGenOrder makes an **On Credit** order, so a Project Order never starts works orders by itself (twin equal, `libero_pporder.mjs:353`) | kernel = legacy | observation; sequel: the user switches the draft Project Order to Standard Order |
| LG15 | MRP "Calculate Material Plan" (`PP_Calculate Material Plan`, org.eevolution.process.MRP) and "Calculate Capacity Plan" (53020, org.eevolution.process.CRP) | **NOT ported in the kernel** (gap on OUR side, LG8 class): S12's works orders below the piles are planner-made in the MO window (qty = the parent's BOM line); CRP runs only inside Make-to-Order | open, its own slice |
| LG16 | Libero's two duration readers disagree on a day UOM: CRP reads the resource type UOM **symbol** (`DefaultRoutingServiceImpl.java:519`, D accepted), Activity Control reads **X12DE355** (`getDurationBaseSec :735-760`, isDay = DA only). Stock "Day" = d/DA (CRP refuses, LG13), stock "Work Day" = D/WD (Activity Control refuses "@NotSupported@ @C_UOM_ID@=Work Day", measured on the twin, source read) | kernel = legacy | Libero defect; sequel uses a tenant UOM "Crew day" (D/DA). **MEASURED on the pilot session 7** (`legacy/mfg_lg16_req.json`: the chain case with resource product 50024 in Work Day): legacy refuses Activity Control "@NotSupported@ @C_UOM_ID@=Work Day" at `DefaultRoutingServiceImpl.getDurationBaseSec:758` ← convertDuration :792 ← getResourceBaseValue :687 = the twin's refusal; fixture reverted |
| LG17 | Order Receipt & Issue **BackFlush** issues toDeliver × QtyBOM **unscaled** (`OrderReceiptIssue.java:469-478`, "TODO: set Number scale") while QtyRequired is rounded to the UOM: 13,118.385 × 0.44 = 5,772.0894 asked of 5,772.089 bought → "Should not happen toIssue=0.00040", whole report rolled back | kernel = legacy today | Libero defect; sequel uses Only Issue + Only Receipt; **to measure on the pilot** |
| LG18 | BackFlush ignores the BOM-line **scrap**: the 5% rod allowance (bought: QtyRequired = qty ÷ 0.95) is left on hand and booked as a usage variance (120) on Close (measured twin: 54,199.52 kg) | kernel = legacy | Libero behaviour; Only Issue issues the open required quantity incl. scrap |
| LG19 | **No collector can complete on stock iDempiere 13**: Libero's CostEngine builds cost details with the 9-arg `MCostDetail` ctor, which calls `setDateAcct(null)`; M_CostDetail.DateAcct is mandatory in 13 (AD_Column updated 2024-08) → `PO.set_Value` flags FillMandatory → "Fill mandatory fields: Account Date" (measured on the pilot, `MCostDetail.saveError`) | kernel: `cdSave` fills the session day (MCostDetail.beforeSave :1243-1250) — completes | **Libero DEFECT, confirmed; pilot build fix**: the collector's DateAcct passed (11-arg ctor) at CostEngine :277 and :469. Upstream: **SENT 2026-12-19** (owner: "yes") |
| LG20 | `CostEngine.getCostDetail(cc, element)` (:377-385) filters collector + element but not the accounting schema, then `firstOnly()` → with 2 schemas (GardenWorld 101 + 200000) "The query returns more than one record" in createRateVariances (:550): every Activity Control / Component Issue completion fails (measured) | kernel takes the first row (same qty in each schema) — completes | **Libero DEFECT, confirmed; pilot build fix**: schema added to the query. Upstream: **SENT 2026-12-19** (owner: "yes") |
| LG21 | `CostEngine.calculateFG` (:199-225) costs the finished-goods receipt from ONE detail per collector by `getCostDetail(cc).first()` (:227-234: no ORDER BY, schema or element) → depends on Postgres row order (updated rows move): measured legacy receipt Material = **1.5025** (the activity's Burden; the issues' first rows were 0-amount elements) for a true 17,676.775 + 40 + 6.01 + 1.5025 | kernel: the FIRST-INSERTED detail per collector (Material per issue + Labor of the activity = 17,722.785, misses Burden). Pristine target: sum per (schema, element) | **Libero DEFECT** (non-deterministic). Case cells reported LIBERO-GAP. **Civil Works numbers unaffected**: the CW tenant has only Material + Resource elements, so first-inserted = the whole cost. Kernel per-element sum: open |
| LG22 | **Cold start kills Libero's MRP hooks.** On every cold start of iDempiere 13 + Libero (6/6 measured 2026-12-19) `EventManager.register` (core `EventManager.java:244-248`) logs `No bundle context` for every topic of MFG_Validator and returns false; the validator still logs INITIALIZED. Both bundles lazy; DS activates the validator before base's activator stores its context. Result: NO PP_MRP row for any SO/PO/MO/requisition until the Libero bundle is restarted | twin has no startup race (not business behaviour, nothing to copy) | Libero/iD13 defect, upstream fix owner TBD (bundle activation vs core EventManager); pilot: `snapshot.sh libero` (also run by `restore`) re-registers it, log-verified |
**For the film:** a beat may show a kernel-only behaviour (LG3, LG4...) only if the card/voice says it is ours ("the kernel refuses the double booking"),
never as "Libero does".

## 13. The sequel recorder (session 7, 2026-12-19; owner: "go ahead with the sequel film recorder")
**Recorder** `scripts/film_cw/sequel/rec_seq.js` + beats `rec_seq_beats.js`: the real Kernel ERP page (idempiere.html) on the sequel film DB
(`~/Projects/SYSNOVA/CivilWorksSequel.db` = `seq_build.js --boq=~/Projects/SYSNOVA/Prospect1_work/cw_sequel_boq.json`, private, never in a repo), served in place of the seed and
loaded in the browser's memory. Off camera: System installs + starts Libero in Plugins & Releases (as film 1 b8). On camera, Civil Works / cwadmin, cursor-led: each window opened
from the menu, then menu + help hidden, the record picked by its exact Document No cell (a regex on row text matched "For 1000000"), the grid scrolled to the beat's number column.
`DRY=1` (default) = facts + `STILLS=<dir>`; `DRY=0` = one CDP screencast → `seq.mp4` (headless, software GL, no GPU). **DRY on the rebuilt DB: `§SEQ_VERDICT COMPLETE facts=14
inconclusive=0`, 0 page errors.** Beats: b1 project = the BOQ (5 lines, Tk 719,081,675.86) · b2 the public rates list (rig 6,000, labourer 550, mixer 1,200, rod-binder 700) · b3 the
recipe (driven pile = 1 pile + 0.5 rig-day + 2 labour-days) · b4 rolled-up cost (Product > Costs: 36,824.67; the window opens its legacy initial Find dialog, used as a user would) ·
b5 the tender list (41,796.01) · b6 Project Order 60000 (Standard Order, CO) · b7 the 4 crews (Manufacturing Resource), routings (Manufacturing Workflows > Activity), Product
Planning Data · b8 the 4 works orders all CL, the driving order's activities (316 / 316 days, setup 1) · b9 PO 800000 (4 materials) + receipt 1000000 · b10 the collectors + their
cost (activity 31,192,800 / 12,130,875 / 7,230,300 / 0; driven piles Tk 279,082,212.37 = 36,842.54 a pile).
**Twin gap found + fixed on the way (TWIN rule, L&F): bim-ootb PR #4118** — legacy with Libero shows 88 Libero menu rows (all active, pilot measured); the twin staged a 7-row hand
list, so Manufacturing Resource / Manufacturing Workflows / Product Planning Data (and 75 more) were missing. Now the whole menu is extracted (78 staged + 10 named skips whose target
the seed lacks); W-LIBERO-BUNDLE L1m PASS 34/34, break `handmenu` FAIL; 23 related witnesses identical to main. Until #4118 merges, run the recorder with `ERP_REPO=<its worktree>`.
**Builder change:** S11p — the driven piles' Product Planning names the works-order BOM (it was set before that BOM existed); W-CW-SEQ-COST still PASS 49/49, break FAIL 2.
**Seen, not chased:** the Order Activity tab lists 2 activities ("Record 1 of 2") but the grid shows the current row only after the tab opens; fine for the film.
**TAKE 1 recorded (session 7):** `build/film_cw_sequel/take1/seq.mp4` (not pushed: films never are) — 235.3 s, 1920x1080/24, 5,648 frames, `§SEQ_VERDICT COMPLETE facts=14`,
0 page errors; beat times in `take1/rec_seq.log` (b1 4.2 s … b10 221.2 s, end 233.8 s) = the cut list; stills in `take1/stills/`. **To check (layout look, not yet measured):** the
last seconds sit on a Cost Collector record in FORM view whose "Manufacturing Order" and "BOM Line" fields read blank although the row has pp_order_id — likely the lookup's
validation (closed orders) hiding the current value; compare with legacy's display before the film shows that screen (twin L&F rule), else cut it.
**FILM BUILT (session 7, owner "proceed"): `~/Videos/CivilWorks_Project_ERP_Setup_EN_2026-12-19.mp4`** — 201.4 s, 1920x1080/24, 14.8 MB (no share copy needed:
the master is smaller than a 800k re-encode). Build: `CW_BEATS=beats_seq python3 scripts/film_cw/build_cw.py <facts|assets|voice|video|fit|mux> build/film_cw_sequel` +
`python3 scripts/film_cw/cards_seq.py build/film_cw_sequel` after facts. **Shape (PLAYBOOK C):** title · idea card (the chain as plain boxes, "Who typed the prices?" — "Nobody") ·
ch1 Where each price comes from (rates, recipe, rolled-up cost, tender price, the bill) · ch2 The award · ch3 Libero set up (crews, routing, planning) · ch4 The works, made (orders,
purchase, site reports) · Priced vs made card (Tk 36,824.67 recipe vs Tk 36,842.54 made; gap Tk 17.86 a pile = Tk 135,300.10 = mobilisation day 98,400 + 9 idle slots × 4,100)
· Found on the way (LG19/LG20, sent back; 267 of 267) · **the data-first value chain card with its numbers (owner directive: the card before the closing card)** · closing
"Priced from data. Made by Libero." · film 1's credentials card. **Witness:** 27+2 facts resolved from `take1/rec_seq.log` + `build_s12.log` + `legacy_case.log`, cross-checks pass
(receipt − recipe = booked gap; rigs × 2 = piles a day; gap = mobilisation + idle × recipe resources), no digit typed in a voiced line (guard) and none on the cards (facts.json);
narration 17/17 DETAIL, tones 11/11 OK (one rising-WH reworded: "Did it cost as priced?"), longest silence 6.7 s, −16.6 LUFS, every composite's caption band empty. Sub-clips are cut
from the take at the logged beat times (`rng()` in beats_seq.py; the collector beat starts after its form→grid toggle, so the blank-lookup form is not in the film).
**Open:** the blank Manufacturing Order lookup on the collector FORM (not in the film) — compare with legacy; LG17 on the pilot.
**Earlier plan (kept):** cards + narration (PLAYBOOK C): F asks / M answers; every spoken number a `§SEQ_FACT` / `§CW-SEQ` value; the card before the closing card =
the data-first value chain (owner directive 2026-12-19); English only; Libero beat stops before posting (D3).

## 14. SPEC (PLAN, nothing built) — MRP + capacity planning for a construction job (LG15; owner 2026-12-19: "yes" to the spec as the next session's first item)
**Why (owner asked "relevant for construction?" — answered yes, 2026-12-19):** S12 bought every material on ONE PO on day one (83,118 bags of cement, ~1,084 t rod, for 316 days of
driving) and made ONE works order per item, so the legacy dates put all casting before driving. A site buys time-phased, casts a buffer ahead of driving, plans concrete per pour,
and watches its scarce crews and plant. MRP + CRP are the legacy owners of exactly that; the twin has neither process (LG15: only the MTO path and the PP_MRP rows exist).
**Legacy owners (source, `~/.cache/libero_src/org.idempiere.mfg` @ b2adfea):** `src/org/libero/process/MRP.java` (1,517 lines; AD_Process "PP_Calculate Material Plan":
doIt :202, calculatePlan :718, getNetRequirements, order policies Lot-for-Lot / Period Order Quantity :424-530, planned MOs / requisitions / DD orders, notices createMRPNote
MRP-001/020/080/090/100/120/130/140/150 — the AD_Message rows are already in the twin seed), `process/CRP.java` (539; AD_Process 53020 "Calculate Capacity Plan"),
`process/CRPSummary.java`, forms `form/MRPDetailed.java`, `form/WCRP.java` + `form/CRPDetail.java` + `form/crp/CRPModel.java`, table `T_MRP_CRP` (`tables/X_T_MRP_CRP.java`),
view RV_PP_MRP ("MRP Details", in the seed). Read each before porting; cite file:line in the port as the Libero chunks do.
**Scope = the 6 outputs a construction planner uses (each a legacy process/view/form, X of N, no per-window code — AD-LAYER LAW):**
1. **Material requirement schedule** — per material per period: gross need, on hand, on order, net to buy (MRP.calculatePlan + RV_PP_MRP / MRPDetailed).
2. **Purchase plan** — planned requisitions (M_Requisition) with order-by date = need date − the product's purchasing lead time (MRP's requisition creation).
3. **Crew & plant load** — per resource per period, required vs available days, overloads flagged (CRP + CRPSummary / WCRP, T_MRP_CRP).
4. **Precast yard projection** — piles cast vs driven and yard stock over time: the PP_MRP supply/demand rows of PILE-PC-350 folded per period (no new process; a report on #1's rows).
5. **Exception notices** — MRP-150 Past Due Demand, MRP-100 Time Fence Conflict, MRP-080/090 etc. as legacy writes them (createMRPNote → AD_Note).
6. **Purchase cash flow** — #2's requisitions × the material price list by month; feeds the existing 4D/5D S-curve (read-only join, no new number).
**Data change in the sequel builder (S13, after S12 stays as the "one order" baseline or is replaced — decide in the spec pass):** driving MO split per period (e.g. weekly
batches of 24 × 6 = 144 piles, from the routing's own rate) so MRP has time-phased demand; Product Planning Order_Policy POQ (Order_Period 7) on the materials, LFL on the
made items; purchasing lead times = a YELLOW stated convention per material (no source in the PWD book) shown on a card. Then run Calculate Material Plan → Calculate Capacity
Plan on the twin; the planned orders + requisitions + notices are the facts.
**Witness:** W-CW-SEQ-MRP in seq_build.js (hand values: weekly net need per material = Σ batch × recipe, minus on hand/on order; requisition dates = need − lead time; crew load
= batches × routing days vs 6 days a week; the S12 one-PO case must show MRP-150/overload notices where legacy would) + **one legacy case each on the pilot** via oracle
`process` (MRP, CRP) with a rolled-back trx and a whole-diff of PP_MRP / M_Requisition / AD_Note / T_MRP_CRP (cp_process_oracle.js method), `--off` must DIFF. A Libero gap
found on the way gets an LG row (§12.8), never silently matched.
**Order of work:** (1) read MRP.java + CRP.java end to end, write the port spec (functions, cites, deferred list) into bim-ootb `prompts/mfg/` as LIBERO_MRP_SPEC.md;
(2) legacy baseline cases on the pilot on a GardenWorld fixture first (small, known), then on the CW data shape; (3) port (plugin chunk `libero_mrp.mjs`, registered by the
bundle, generic); (4) builder S13 + W-CW-SEQ-MRP; (5) the 6 outputs on screen (real windows/forms; a recorder beat each) — a possible third film or an appended chapter.

### 14.1 Session 8 (2026-12-19) — spec written, first legacy baseline measured
- **(1) ✅ spec:** bim-ootb `prompts/mfg/LIBERO_MRP_SPEC.md` (sources read end to end, file:line cites, deferred list, witness claims R1-R5/C1-C2/D1/L1 with breaks). Findings from the read: the twin has **no BOM-line LowLevel update** (core `MPPProductBOMLine.afterSave` :251-258) — shipped seed values are fine, but every BOM built in the twin (all of Civil Works) leaves its components at level 0; **FOQ is unreachable** in runMRP; **forward CRP** writes assignment duration ×1000×60 (backward ÷1000÷60); **CRPSummary is a dead no-op upstream**; the load view is node WALL TIME vs DailyCapacity × utilisation (a 12-rig resource needs stating); requisition lines are written with PriceActual 0 (so the purchase cash flow, output 6, must join the price list, as planned).
- **(2) GW1 legacy case** (`scripts/film_cw/sequel/legacy/mrp_case.js` + `mrp_gw1_req.json` → `mrp_gw1_legacy.json`; snapshot → psql fixture → oracle `process` 53016 → reads → restore, because MRP commits mid-run): **level 0 measured** (MRP-080; planned MO 100 DR, start = finish = demand; BOM exploded 7070.71 + 100). **Open:** no PP_MRP rows for that planned MO, PP_MRP sequence unmoved → nothing below level 0 planned. Details + candidate in the spec's "GW1 MEASURED".
- **Pilot drift found** (scope diff pilot vs twin seed): BOM 50005 lines left inactive by `scripts/pilot/scenarios/cp/proc_BOMVerify.json` (`cp_bomv_nolines_50007`, no reset after the last case); 6 M_Product_PO rows Order_Min/Pack 1 vs 0. Pinned inside the case window; the pilot itself is left as it was (restored to the pre-case dump `idempiere_pilot_20261219_082102.dump`). The cp scenario's missing reset is that lane's to fix.
- **`scripts/bridge/pilot/snapshot.sh` restore fixed:** first live restore started the server while Postgres refused TCP (server up, "No Database", /webui/ 503 until a manual restart); restore now waits for a TCP login as `adempiere` (3 restores since: first try).
- **Same session, after the owner's "there must be a flag that stops the MRP recs": found = LG22** (§12.8). INFO trace on the pilot showed MFG_Validator received NO event during the run; every cold start today logged `SEVERE: No bundle context` for each of its topics (core `EventManager.register` returns false when `BaseActivator.getBundleContext()` is null). Re-starting bundle 411 after the server is up registers it (log-verified). `snapshot.sh` now has `libero` (and `restore` runs it). Run 5 with the validator alive = the full 3-level plan (spec "GW1 MEASURED"): MO 100 → MO 7200 Fertilizer (pack 200) → requisitions Nitrogen 10000 / Phosphorus 10000 / Potassium 1300 dated demand − vendor lead time, priced 0.6/0.3/1.2; Bag70 MRP-130 + MRP-020; Water no document, no note (to explain at the port). **Consequence for every earlier legacy case:** any case run on a cold-started pilot before a bundle restart had dead MRP hooks — session 7's chain case was after a live install (validator alive); re-check any MRP-row claim made right after a restart.
- Pilot left: restored to the pre-case dump `idempiere_pilot_20261219_085840.dump` (only dump kept from today), validator re-registered, Libero = the `…0512` jar (its manifest still says 2040), trace level back to WARNING in `idempiere.properties` (the running server is still at INFO until its next restart).

### 14.2 Owner direction 2026-12-19 — the planner's outputs end in a master schedule that opens in the 4D/5D viewer (PLAN, nothing built)
> *"What i see, is that end of the MRP and CPM, it will result in a master schedule similar to Mfg. The Dashboard can have a 4D5D button too that leads to the BIM Viewer 4D5D HTML page. Thus it also copies to the 4D and rates JSONs. Even though the BIM spatial layout of the items may not be there. Been a single kernel that can be filled later when BoQ is mapped to its 2D or 3D model (another future feature)."*
- Adds **output 7** to §14's six: the MRP + CRP result (planned works orders, requisitions, crew/plant load) becomes a **master schedule**; the ERP dashboard gets a **4D5D button** opening the existing BIM Viewer 4D/5D page, fed by the same **4D schedule JSON and rates JSON** the viewer already reads — written even when no model geometry exists for the items (schedule + cost without the spatial layout).
- ONE kernel: the same schedule/cost rows are filled in later when a BoQ line is mapped to its 2D/3D element (that mapping = a future feature, not this lane).
- Order: after §14 steps (3)-(4) (the port + CW S13), because the schedule is the port's output. The details (JSON field mapping, which viewer page, what is shown without geometry) are read off the existing 4D/rates JSON files at that time, then proposed to the owner one detail at a time.
