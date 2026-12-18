# ▶ RESUME HERE ('resume cw'): state at session close 2026-12-18. Read this block, then §3 (beats), §8 (build log).
**Goal:** the film "How a Civil Works project is integrated to ERP and Libero" (English only, F/M voices, ~5-6 min). Not recorded yet. Record ONLY on the owner's go (GPU rule; never beside a live tab). Names: "Civil Works" only, never the project's old name or agency names, in any file.
**Owner decisions (all recorded in §5):** standard MYR rates (CIDB Malaysia 2024, nearest class, POC accuracy) · Civil Works shown as an EXISTING TENANT · Libero beat = BOM, routing, order, needs, variance only; narrate over the posting box WITHOUT pressing it · English only.
**Built and witnessed (2026-12-18):**
- Film DB `~/Projects/SYSNOVA/CivilWorksERP.db` (UAT base: 12 test projects + Hospital + seed demos; tenant Civil Works = client 17 via Genesis; project "Civil Works BOQ" 8 phases / 24 lines, MYR 29,919,836.40; 3 Libero packages PKG-EW / PKG-GT / PKG-RD with Mobilisation setup nodes (mock days); BIM link `http://localhost:8399/viewer/viewer.html?db=CivilWorks.db`). Builders and witnesses in `~/Projects/SYSNOVA/Prospect1_work/` (cw_erp_build.js, cw_libero_build.js, cw_bimlink.js, film_dry.js, witness_cw_libero.js, dash_probe.js).
- W-CW-LIBERO-PACKAGES 12/0 (break dropsnap fails 1); DRY recorder `node film_dry.js <db>`: b1-b9 judged 9, 0 inconclusive; dashboard path (45 PA rows, 0 errors, approved budget MYR 94,639,315.40 incl. Civil Works 29,919,836.40); earthworks line witness 11/0 (22,048 m3, 48 open edges).
- Affirmation box for .rvt open/save: bim-ootb PR #4067 MERGED (W-RVT-AFFIRM 13/0).
**Open, in order to the film:**
1. ✅ DONE (witness) 2026-12-18 — **Beat b6/b7 pricing defect:** cause = #1915's civil branch lost from `_selectionPriced` in the ONE-cost refactor. Fixed in bim-ootb PR #4068 (`civilPricing(disc)` in rates.js; auto-merge on): `§W-CIVIL-FIND-ERP PASS` (Lighting 485, Signage 800, Drainage/Marking/Road "rate not set", 0 lines at 280). That witness needs `viewer/buildings/CivilWorks.db` symlinked to the owner's private CivilWorks.db (outside the repos) and takes ~15 min headless here. Verify #4068 merged before the recorder run.
2. **Recorder** `scripts/film_civilworks_erp_libero.js` — ERP leg WRITTEN + DRY run 2026-12-18 (`§ERP_FILM_DRY judged=9 inconclusive=2 PARTIAL`, 0 pageerrors): b1 tenants=8 incl. Civil Works (client 17) · b2 · b3 phases=8 lines=24 CW-GT-01 7,575 / CW-EW-01 22,048.17 · b4 link · b7 match 7,575, requests=0 · b8 packages PKG-EW/GT/RD. Serves the film DB as `?seed=CivilWorksERP.db`. **Finding (changes the script of b2):** the Project window is TENANT-SCOPED, it opens on "Record 1 of 1"; Hospital and the injected projects are other tenants' (db: client 11 = 15 projects, client 17 = 1). Do NOT voice "it sits with the rest" in the ERP window; that line belongs to the dashboard beat (b9). Still open in the recorder: viewer leg b4/b5/b6 (VIEWER=1, ~15 min headless), b8 live Libero (Manufacturing Order is not in the Civil Works menu until the plugin lazy-starts, item 3), b9 dashboard page, then ONE take (`DRY=0`) on the owner's go.
3. **Libero live beat:** create the package order in the UI (window 53009 lazy start), BOM + routing + MRP needs + cost collector variance; verify the live window shows the Mobilisation setup node; confirm mfg patch re-application is harmless in the browser loader (it was 46 of 92 statements refused as duplicates, harmless, in node).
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
| b2 | **Home panel**: the projects list shows Civil Works BOQ with Hospital and the injected projects | project count · Civil Works row · currency MYR | M: It sits with the rest. All in ringgit. |
| b3 | **Project Order window**: BOQ listing by phase: Earthworks, Road, Drainage, Geotechnical, Gabion, Structures, Pipes, Road furniture; open a line (item no., code, description, unit, quantity) | phases=8 lines=24 · e.g. CW-GT-01 qty 7,575 · CW-EW-01 qty 22,048.17 | F: This is the bill, in the shape the tender gives it. |
| b4 | **Zoom across**: the "BIM Model" link on the project opens the Viewer on the Civil Works model | model elements=19,892 · load ms | M: One click, and the model is the same project. |
| b5 | **Reports**: Model Check; the earthworks volume line "≈ 22,048 m³ (48 open edges, ±2.3 m³)"; a cross section | §EW_VOLUME_SURFACE, §MC_REPORT rows | F: The volume says how sure it is. M: Open edges, plus or minus two point three. |
| b6 | **Find**: Geotech → piles; the selection bar shows count and cost; press **› ERP** | find count (piles 7,575) · selection cost | F: Find the piles. M: Seven thousand five hundred seventy five. |
| b7 | **ERP link**: back in the ERP, line CW-GT-01 shows the same 7,575; a Request per order tracks it | line qty · Request count · TaskStatus | M: The same number on both sides. The work is a Request on the order. |
| b8 | **Libero**: open the "Earthworks package" BOM: Mobilisation, then the work lines; its routing; create the package order; MRP needs; cost collector vs the recipe (section 4) | BOM lines · routing nodes · setup time · MRP rows · cost collector rows | F: A package of work is a recipe. M: Mobilisation is its setup. |
| b9 | **Dashboard**: the CAPEX dashboard (Source A = the twin) lists Civil Works with Hospital and the injected projects: planned amount (MYR), phases, open Requests | `§DASH_*` totals for Civil Works · project count | F: Now the dashboard. M: Same numbers, in ringgit, from the same rows. |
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
