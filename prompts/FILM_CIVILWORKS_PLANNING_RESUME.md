# ⚠ DO NOT REMOVE — Civil Works FILM 3 (planning). Scope: the third film of the Civil Works series only. Read this file, then the two prior films' scripts. Read the log after every run (`§SEQ_BEAT`, `§SEQ_FACT`, `§CW-SEQ-VERDICT`). A film is judged by its script and cards, never by the exit code. Honour this block until the film is DONE.

## ▶ RESUME (trigger: "resume cw film 3")
**Film series (in order):** (1) `CivilWorks_Model_to_ERP_EN_v3b_2026-12-18` — model to ERP. (2) `CivilWorks_Project_ERP_Setup_EN_2026-12-19` — project, one works order. (3) THIS film — planning: one order becomes a programme.
**Reference scripts, read first:** film 1 `scripts/film_cw/beats_cw3.py` (+ `cards_v3.py`); film 2 `scripts/film_cw/beats_seq.py` (+ `cards_seq.py`, `build_cw.py`). Copy their structure (chapter cards, `{fact:id}` narration, chain card before closing card, credentials card), not their text.
**Pipeline references:** `prompts/FILM_NARRATION.md` PLAYBOOK (steps, voices, Kokoro fit, mux, witness) and PLAYBOOK C (the explainer layout). Read both in full before writing a single line.
**Superseded:** any earlier plan-film script, card or narration file made outside this pipeline. Do not reuse their text. Do not publish them.

## 1. Owner directive (verbatim, 2026-12-19)
- "The good Mfg workings has to be shown in the film where CW truly uses a Mfg process and its closing prior card has to affirm such novelty data first value chain."
- Films dramatize highlights; details go in the guide.
- Owner rules carried from films 1-2: name "Civil Works" only (no project, agency or prospect name); English; no digit typed in a voiced line; honest limits voiced.

## 2. What film 3 must show (the gap after film 2)
Film 2 ends at one closed works order. Film 3 shows how one order becomes a planned programme, and what the planner says:
1. **Planning** — the one order is replaced by 49 weekly driving orders (Σ 7,575 piles, 156 a week = 13 rigs × 2 piles × 6 days). Source: `§SEQ_FACT p3`.
2. **Purchase by need** — requisitions dated by when each material is needed, lead time before the work. Source: `§SEQ_FACT p2`.
3. **The planner's notices** — MRP-030 × 49 (each weekly order due before the single promise), MRP-120 × 2 (no planning data). Source: `§SEQ_FACT p1`.
4. **Crew load and the plant** — the plant scaled to the driving rate (CW_PLAN_PLANT_SCALED); crew overload removed. Source: builder `§CW-SEQ-S13` lines (not yet on screen).
5. **Decisions and limits, voiced** — 13 rigs (YELLOW convention); start shifted to after award; mobilisation once; lead times are stated conventions; the lead rule measured on two shapes only (24-hour crew; Monday–Friday crew). Source: `prompts/FILM_CIVILWORKS_ERP_LIBERO.md` §14.2–§14.11.
6. **Master schedule** — 4D schedule and 5D rates as separate JSON files, no geometry. Source: `<out>_4d.json`, `<out>_5d.json`, `<out>_rates.json`; witnesses `scripts/film_cw/sequel/witness_master_sidecar.js`, `witness_5d_rates_no_db.js`.
7. **Chain card** before the closing card: the data-first value chain, as film 2 does it.
8. **Closing card** and credentials card.

## 3. Verified numbers (the only numbers allowed unless re-measured)
From `scripts/film_cw/sequel/seq_build.js --plan` (plan run, 55 of 55 checks; baseline 49 of 49): 49 driving orders, Σ 7,575 piles, 156 a week, last order 87 piles, promises Saturdays 2027-01-23 to 2027-12-25; cement 83,118.15 bags; chips 11,544.203; rod 1,083,990.75 kg; sand 5,772.101; MRP-030 × 49; MRP-120 × 2; rolled-up cost per pile 36,824.67; quote per pile 41,796.01; project order 60000, 783,799,026.69 incl. tax. Re-run to confirm before use; if a value moves, the script moves with it.

## 4. Steps (spec first; no implementation without a written section)
1. **Outline = §2 of this file, as written.** It is taken from the owner's directive in §1 and film 2's pattern. No approval gate. The owner reviews the delivered film and amends it afterwards.
2. **Beat table** `scripts/film_cw/beats_plan.py` (copy the shape of `beats_seq.py`): every range cut at a `§SEQ_BEAT` time the recorder logged; every number `{fact:id}`.
3. **Recorder** for film 3's beats only (the plan's own screens). Log every `§SEQ_FACT`. A beat whose fact is absent is INCONCLUSIVE and is not voiced.
4. **Cards** from `cards_seq.py` pattern: title, one card per chapter, chain card, closing, credentials. Card text is approved by the owner before build.
5. **Narration** TSV, English, one row per beat or gap. Gap rows carry a fact; no filler. Questions per PLAYBOOK rules.
6. **Fit** (Kokoro v3) → 0 SHORT, 0 SKIP, 0 WRONG. **Mux** (`film_narration_mux.py`) → new file name; never overwrite.
7. **Witness** — every number in the script found in the log; cards present at their times; longest silence ≤ 7 s; loudness −16 ± 1 LUFS; frame count equals the recording; no name other than "Civil Works".
8. **Deliver** the film file to the owner (SendUserFile). Films are not pushed; only the scripts and this file go to git.

## 5. Open items (say so on screen or in the guide; do not hide)
- The LG27 requisition rule is shared with legacy (no Past Due on purchase dates) — say it, do not claim a warning.
- The policy dropdown in the AD window is not built; the policy is a validated sysconfig value.
- The 4D/5D page has no schedule-only mode yet; the JSON files are the output, not a playable page.
- Lead rule: measured on two shapes only.

## 6. Done when
Beats, cards and narration each pass their witness; the film is delivered; the scripts are committed to `feat/cw-plan-weekly-routing` (or its successor branch). Then update this block to ✅ DONE with the file name.

## ✅ DONE 2026-12-19 (film 3 built; delivery to the owner = the caller's SendUserFile)
- **Film:** `~/bim-compiler/build/film_cw_plan/CivilWorks_Planning_One_Order_To_Programme_EN_2026-12-19.mp4` (258.83 s, 6,212 frames, 24 fps). Not pushed. Drafts `draft1_*`, `draft2_*` beside it (superseded by this one).
- **Run:** builder `seq_build.js <db> --plan --boq=…` → `§CW-SEQ-VERDICT PASS judged=56` (the earlier text said 55; the builder now judges 56); recorder `FILM_PLAN=only DRY=0 rec_seq.js` with `rec_plan_beats.js` (take2, 123 s, `§SEQ_VERDICT COMPLETE facts=7 inconclusive=0`); `cards_plan.py`; `build_cw.py` facts/assets/voice/video/fit/mux with `CW_BEATS=beats_plan`; narration `prompts/film_narration_civilworks_planning_film3_en.tsv`.
- **Witnesses:** fit 15 of 15 DETAIL, 0 SHORT, 0 SKIP, 0 WRONG tone; `witness_plan_film.py` PASS judged=24 failed=0 (log `~/bim-compiler/build/film_cw_plan/witness_film.log`, not committed): longest silence 6.71 s, loudness -16.7 LUFS, 39 facts each found in its named log, frames 6,212 = silent picture, cards at their times, no name but "Civil Works". Sidecar witnesses: `witness_master_sidecar.js` PASS 8 of 8, `witness_5d_rates_no_db.js` PASS 5 of 5.
- **Found while recording (not hidden):** (1) the ERP's Activity grids (Manufacturing Workflows and the order's Order Activity) show **Units by Cycles blank** although the row holds 26 (and the baseline's 24): a twin L&F gap against legacy, so the film never claims the per-day figure is visible on that screen; it is said from the order's duration and the plan cards. (2) The builder's last FINDING line ("plant crews at the 24-a-day routing rates … not yet scaled") is stale after §14.9 scaled the plant; the film does not use it. (3) The plan routings' descriptions still read "Casting 1 day per cycle of 24" (baseline text) while their nodes hold 26.

## 7. Owner direction 2026-12-19 (after DONE): the 4D5D page is a shared lens
- The 4D5D HTML page is a **graphical extraction** that takes its inputs from one of two sources: the BIM side (the building's extracted database) or the ERP side (the `4d.v1` schedule JSON and `5d.v1` quantity JSON, plus the rates JSON). It is one page, not two.
- The ERP side needs no geometry. Elements are optional; without them the page shows schedule and cost only.
- Built pieces (branch `feat/schedule-rates-json` in bim-ootb): `json4D`, `json5D`, and the Node witness `tests/witness_sep_schedule_rates_json.js` (PASS 7 of 7 on the plan's files). Not yet built: the standalone page and its browser check.

## 8. Film 3 title (proposed, for the cover card)
- Line 1: **Civil Works**
- Line 2: **From one order to a programme**
- Line 3: **Planned by the ERP from its own rows · 19 December 2026**

## ✅ REBUILD 2026-12-19 (owner: cover title, SYSNOVA logo)
- **Film:** `~/bim-compiler/build/film_cw_plan/CivilWorks_Civil_Works_Project_Using_Libero_Mfg_EN_2026-12-19.mp4` (258.83 s, 6,212 frames). The earlier `CivilWorks_Planning_One_Order_To_Programme_EN_2026-12-19.mp4` is untouched. Not pushed.
- **Cover card (owner's wording, exact):** "Civil Works Project" / "Using Libero Mfg" / "Planned by the ERP from its own rows · 19 December 2026" (`beats_plan.py` title item; no kicker). Other cards name no product; the credentials card carries the SYSNOVA mark already.
- **Logo recipe (the ERP page, `idempiere.html` W-THEME-LOGO, legacy ThemeManager):** `ZK_LOGO_SMALL` / `ZK_LOGO_LARGE` are read at **SYSTEM level (AD_Client_ID=0, AD_Org_ID=0)** and the value is a path **inside the app's folder with a leading slash stripped**: value `/theme/default/images/sysnova-logo.png`, file `erp/theme/default/images/sysnova-logo.png`. Rows at client 17, or a value starting `/erp/…`, silently fall back to the Kernel ERP default (first take3 attempts: default logos served; then `/erp/erp/…` 404). The recorder now logs `§SEQ_HTTP <logo path> -> <status>`.
- **Run:** take3 (`FILM_PLAN=only DRY=0 ERP_REPO=/tmp/wt-sep FILM_DB=<plan db copy with the two logo rows>`), 120.25 s, `§SEQ_VERDICT COMPLETE facts=7 inconclusive=0`, the seven `§SEQ_FACT` lines identical to take2; `§SEQ_HTTP /erp/theme/default/images/sysnova-logo.png -> 200`. `beats_plan.py` now reads take3. Witnesses: `witness_plan_film.py` PASS judged=24 failed=0; `witness_master_sidecar.js` PASS 8 of 8; `witness_5d_rates_no_db.js` PASS 5 of 5.

## ✅ REBUILD 2026-12-19 #2 (owner: SYSNOVA logo the way film one does it — theme images folder, not ZK_LOGO keys)
- **Method (film only, product untouched):** in the recording checkout (`/tmp/wt-sep`) `/home/red1/bim-ootb/Sysnova.png` was copied over `erp/theme/default/images/header-logo.png` and `login-logo.png` for the recording, then reverted with `git checkout` (checkout clean). The film DB copy `take4.db` (from `plan.db`) holds NO `ZK_LOGO_SMALL` / `ZK_LOGO_LARGE` rows (only the legacy `WEBUI_LOGOURL` at system level, which falls back to the theme file).
- **Run:** take4 (`FILM_PLAN=only DRY=0 ERP_REPO=/tmp/wt-sep FILM_DB=…/take4.db`), 118.68 s, 2,898 frames, `§SEQ_VERDICT COMPLETE facts=7 inconclusive=0`, seven `§SEQ_FACT` lines identical to take2. `§SEQ_HTTP /erp/theme/default/images/header-logo.png -> 200`; sha256 of the served `header-logo.png` = sha256 of `Sysnova.png` = `59c9719400f135138d510fd2d288843ae490bb98584771b28058109e352f405a`. `beats_plan.py` now reads take4.
- **Film:** `~/bim-compiler/build/film_cw_plan/CivilWorks_Civil_Works_Project_Using_Libero_Mfg_EN_2026-12-19_themelogo.mp4` (258.83 s, 6,212 frames). Earlier files untouched. Not pushed. Witnesses: `witness_plan_film.py` PASS judged=24 failed=0; `witness_master_sidecar.js` PASS 8; `witness_5d_rates_no_db.js` PASS 5; fit 15 of 15 DETAIL, tone_wrong=0.

## ✅ REBUILD 2026-12-19 #3 (owner: the CAPEX UAT dashboard segment, as film one did it; NO 4D/5D button or link in this film)
- **Database the dashboard reads:** film one's `~/Projects/SYSNOVA/CivilWorksERP.db` (client 17: 13 projects, 50 phases, 108 lines; PA goals/measures sit in the shared client-11 rows and are judged by the page: `§DASH_PA judged=35 errors=0`). `build/film_cw_plan/plan.db` / `take4.db` hold ONE client-17 project and 5 PA goals (3 projects at client 11), i.e. no CAPEX UAT set, so they were not used. Facts identical to film one: total_projects 13, approved_budget 301:29923904.20.
- **Recorder (unchanged `rec_v3.js` legDash):** `LEG=dash ERP_REPO=~/bim-ootb FILM_DB=~/Projects/SYSNOVA/CivilWorksERP.db BRAND_LOGO= node scripts/film_cw/rec_v3.js build/film_cw_plan/take_dash` (software GL, Classic layout, no `DASH_THEME`). ERP_REPO = bim-ootb main (capex at #4092, no 4D/5D nav link; the `/tmp/wt-sep` tree carries that link, so it was NOT used). Log `take_dash/rec_v3.log`: beats dash_top 1.60, dash_bottom 17.24, dash_end 20.75; `dash_pageerrors=0`.
- **Beat table:** `beats_plan.py` chapter card `ch7` (kicker "7": chapters 1-6 already exist, so "5" would repeat) + `sub` beat `dash`, one range cut at the recorder's beats (1.60 to 17.14 s), narration from `{dash_projects}` and `{dash_budget}` only; placed after the master-schedule chapter, before the chain card. Other chapters and numbers unchanged.
- **Film:** `~/bim-compiler/build/film_cw_plan/CivilWorks_Civil_Works_Project_Using_Libero_Mfg_EN_2026-12-19_dashboard.mp4` (277.96 s, 6,671 frames, 24 fps). Earlier files untouched. Not pushed. `witness_plan_film.py` PASS judged=27 failed=0 (now also: ranges against their own recording, `dashboard-leg`, `dashboard-no-4d5d`); sidecar witnesses PASS 8 and PASS 5; fit 16 of 16 DETAIL, tone_wrong=0.

## ▶ RESUME — wrap-up 2026-12-19 (read this first in a new session)
**State**
- **Film 3** ("Civil Works Project Using Libero Mfg"): built. Latest file `build/film_cw_plan/CivilWorks_Civil_Works_Project_Using_Libero_Mfg_EN_2026-12-19_dashboard.mp4` (277.96 s, has the CAPEX dashboard chapter, no 4D/5D link). Not yet sent to the owner. The header still shows the text "Kernel-ERP" beside the SYSNOVA logo; the owner has not decided its replacement.
- **Dashboard** (`capex/` in bim-ootb, branch `feat/schedule-rates-json`, head `df9021343`): title "Civil Works Dashboard" set through config; "Libero Schedule" is a standard link on every project row beside BIM, reading the dashboard's own database and client. Config `CFG.libero` points Civil Works BOQ (9000013) at the planning database project CW-SEQ (1000001). Database must be served at `capex/sample/cw_plan.db`; it is NOT committed.
- **Libero Schedule** (`capex/libero_schedule.html`): reads works orders (pp_order with c_project_id) and project lines from the ERP database; "No Mfg record" where a record is missing. Headless: 49 works orders, 5 lines, total 719,081,676.
- **Data:** CapexUAT database `~/Projects/SYSNOVA/CivilWorksERP.db`, client 17. Its Civil Works project "Civil Works BOQ" (9000013) has 24 lines and no works orders. Readme: `~/Projects/SYSNOVA/Prospect1.md` (dated section).
- **Planning builder** (`scripts/film_cw/sequel/seq_build.js`): weekly driving orders carry c_project_id (plan PASS 56 of 56).

**Open**
1. Owner decision: attach the works orders to CapexUAT project 9000013 (recommended), or keep the planning-database configuration.
2. Film 3: decide the replacement for "Kernel-ERP" text in the header; then send the dashboard-chapter film to the owner.
3. The planning database must be served for the link; decide where it lives in the deployed tree.
4. Not verified on screen: the Libero Schedule and dashboard visuals (headless numeric checks only).

**Recurring errors (do not repeat)**
1. Reporting a feature as done before it existed on main or in the film (dashboard link, 4D/5D button) — verify the artefact, then claim it.
2. Dropping an agreed design step and calling the blocked remainder finished (the JSON separation, the Libero launch).
3. Making films without reading the film pipeline, playbook and owner directive first; the result had no cards, no storyline and content not checked against the picture.
4. Trusting numeric witnesses as proof of what a viewer sees; not looking at frames when the question is about the picture.
5. Checking the wrong database (a planning database instead of the CapexUAT data) and reporting the result as the answer.
6. Pushing branches that fail CI: the cache-version bump was not run after editing served files (fixed in `df9021343`; run `node scripts/bump.js <files> --write` before every push that edits a served file).
7. Re-inventing wiring that CapexUAT already has, instead of reusing its configuration.
8. Handing work to agents without the approval/tone rules or the owner's exact words, and sending approval gates to the owner.
