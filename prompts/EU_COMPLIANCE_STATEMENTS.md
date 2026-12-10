# ⚠ DO NOT REMOVE — EU COMPLIANCE STATEMENTS LANE (alias: **'resume EU'**)
**Scope.** Spec for the short list of compliance statements BIM-OOTB can publish (README) for European AEC firms
working under the EU AI Act, ISO 19650 audit practice, the Digital Building Logbook / Digital Product Passport,
and EPBD whole-life carbon. Also specs closing the 6D carbon gap (§5), which is **NOT** a statement yet.
**Rules.** Spec before code. Every README statement ships only with a witness that CAN FAIL (negative control,
prints `INCONCLUSIVE`/`VACUOUS` when nothing was judged), and the README line cites that witness's `§` verdict.
Wording is always "supports / provides the data for / indicative", NEVER "compliant / certified"
(`memory/project_positioning_no_ai_inside.md`). **READ THE LOG AFTER EVERY RUN**: the exit code is not evidence.
**Sourcing.** The regulatory facts in §0 come from a summary the owner pasted on 2026-12-10. They are
**UNVERIFIED** until checked at the source (EUR-Lex / the cited body); §6 lists them. No README line may cite
one until §6 marks it verified.

## ▶ RESUME HERE (2026-12-10, session close)
**NEXT (2026-12-10, saved before a machine reboot):** (a) guide PR BIMCompiler #1776 (6D renamed "Embodied Carbon", live-since note, AC11
correction) is on auto-merge; once MERGED, publish from a fresh `origin/master` tree with `scripts/safe_gh_deploy.sh`, FIRST copying the live
`glassbowl_data.db` into `docs/` (`git show origin/gh-pages:glassbowl_data.db > docs/glassbowl_data.db`; it is git-ignored and the guard ABORTS
without it), then check https://red1oon.github.io/BIMCompiler/4D5DAnalysis/#6d-embodied-carbon-tab-on-trial (old anchor kept). (b) build §5.6 material
layers. (c) owner: re-voice film card 18 (AC11 cause)? 6D tab itself MERGED (bim-ootb #3895, 0f237b1e4).
**State:** 6D tab built (bim-ootb #3895, HELD) · film v1 made, `~/Videos/Whole_Life_Carbon_6D_EN_v1_2026-12-10.mp4` (bim-ootb #3896,
`prompts/FILM_6D_CARBON.md`; owner: "need not update the film") · user guide LIVE
https://red1oon.github.io/BIMCompiler/4D5DAnalysis/#6d-whole-life-carbon-tab-on-trial (BIMCompiler #1770, safe deploy PASS).
**Owner, 2026-12-10: "yes to all"** → (1) #3895 merged with the limit on screen, then layer extraction (§5.6, NEXT TO BUILD) · (2) renamed
"Embodied carbon (EN 15978 stages)" in the tab + guide (film not updated, owner) · (3) CIDB inventory checked (§5.5: © CIDB, consent needed) ·
(4) CitaGlobal report §16 written. ⚠ §5.6 CORRECTS §5.4: AC11's aluminium is the SOURCE model's material, not layer collapse; film card 18 is wrong.
**Was:** (1) merge #3895 now or after layer extraction (below) · (2) rename "whole-life carbon" → "embodied carbon (EN 15978
stages)", since B6/B7 operational stages are never computed (§5.5) · (3) check CIDB's 2021 embodied carbon inventory (licence, per-stage values) as a
Malaysian pack · (4) add the NSRF / cost findings (§5.5) to the CitaGlobal pitch report.
**§5.4: 6D BUILT (bim-ootb PR #3895, HELD for the owner, not merged).** ⛔ One owner question: merge now with the
caveat shown, or first extract material LAYERS so a layered wall/slab is not counted as its first layer (§5.4 finding).
Still open from the start: §7 step 1 (re-run S1–S4 witnesses), §3 logbook, §4 receipt/sign-off/transparency page.
§5.2 (owner, 2026-12-10): carbon factors arrive as an ADD-ON PACK the user loads, the way iDempiere language packs do.
The pack is the official ÖKOBAUDAT CSV, UNMODIFIED (allowed to pass on with the source named, so no user needs
their own permission); our own part is the mapping. §5.3 (owner): 6D is REDONE in the JS framework, Python retired;
the report is a 6D tab beside 5D. Build order: §5.3 step list.

## §0 Origin
Owner, 2026-12-10, pasted an outside summary: EU AEC firms adopt AI through (1) data walls / local execution,
(2) approved-tool registries + "AI Transparency Sheets", (3) audit trails in the CDE (ISO 19650), (4) a
mandatory licensed-human sign-off. It also covers the EU AI Act, the amended Product Liability Directive,
EPBD whole-life GWP (stated: mandatory for new buildings >1,000 m² from Jan 2028), the revised CPR, and DPP +
Digital Building Logbook. The summary's conclusion: pair AI with a deterministic local checker that outputs an
auditable BOM.
Owner directives the same day:
- 6D carbon is **not** among the statements that can be shown right away. Keep it out of §2/§3.
- The DPP / Digital Building Logbook statement goes in the README once it is done (§3).
- If the carbon gap can be closed, spec it (§5).

## §1 What each statement must have
| field | rule |
|---|---|
| wording | one README sentence; "supports / provides", never "compliant" |
| witness | existing or new file; names the issue it proves or disproves |
| negative control | a broken input that must make the witness FAIL |
| vacuity | empty population → `INCONCLUSIVE`, never PASS |
| disclosure | anything the witness passes "with disclosed" goes into the README line itself |

## §2 Statements that can ship now (each needs a fresh re-run first)
| id | draft README wording | witness (repo) | last recorded verdict | what blocks shipping |
|---|---|---|---|---|
| S1 | Your model data stays on your device: nothing is uploaded and no model is trained on it. | `witness_no_ai_inside.js` C1+C2 (bim-ootb, landed #3884) | 2026-10-02 `PASS_WITH_DISCLOSED`: GoatCounter page counter on the landing page `index.html` only (`prompts/NO_AI_INSIDE_WITNESS.md` §8) | re-run; README must name the landing-page counter |
| S2 | No AI or language model runs in the app; the same input always gives the same output. | same witness, C1+C3 | C3 PASS after masking 1 import-timestamp cell (`§NOAI_C3_MASK`) | re-run; disclose the masked timestamp |
| S3 | Every edit is written to a signed, hash-chained log; any value's full history can be shown. | `erp/tests/witness_changelog_rule.js`; W-CHAIN/W-SIGN columns (`erp/kernel_ops.js:29`); `§FIELD-LINEAGE` (`erp/crud_core.js:1285`) | not recorded in this file | re-run; add a negative control that edits one stored op and must break the chain, if none exists |
| S4 | IFC export is checked against the IFC4 schema. | `IFC_COMPLIANCE_SELFCHECK.md` §IFCX, `witness_ifc_export_*` | 2026-10-02: viewer export spatial chain complete, but psets / materials / quantities = 0 (§8.2) | re-run; state only what passes |

S4 matters for §3: as recorded, the viewer's IFC export carries **no property sets, materials or quantities**,
so IFC cannot yet be the logbook carrier. §3 uses CSV/JSON first.

## §3 S5 — Digital Building Logbook / DPP statement (owner: README once done)
**What we can honestly claim.** As far as I know (to verify, §6), a DPP is a product-level record kept by the
**manufacturer**, and the Digital Building Logbook is a building-level record whose format the EU has not
fixed. So a building tool cannot be "DPP compliant". What it can do is deliver the **traceable building data a
logbook needs, and link a DPP id where one exists**.
Draft wording: *"Every bill-of-materials line traces back to the source IFC elements (GlobalId), with product
and quantity, and the same IFC always gives the same BOM: the building data a Digital Building Logbook needs.
A product's Digital Product Passport id can be attached per line."*

**Build.**
- B1 Export `logbook.json` + `logbook.csv` per building: per BOM line {line id, product, qty, uom, source
  GlobalIds[], dpp_id (empty unless provided)}, plus a header {source IFC SHA-256, BOM SHA-256, code version}
  (shares the receipt from §4 S6). No invented logbook schema; field names map 1:1 to our tables.
- B2 `dpp_id` is entered by the user, never generated. An empty field stays empty.

**Witness W-EU-LOGBOOK-TRACE** (issue it proves or disproves: *"a BOM line cannot be traced to the model"*):
- T1 every BOM line has ≥1 source GlobalId, and each GlobalId exists in the source IFC DB;
- T2 Σ element quantities per line = line qty (recomputed independently from `elements_meta`/QTO);
- T3 same IFC exported twice → identical BOM SHA-256;
- T4 every element counted once: Σ over lines of GlobalIds = elements in scope; orphans listed, not hidden;
- controls: delete one GlobalId → T1 FAIL; scale one qty → T2 FAIL; empty DB → `INCONCLUSIVE`.
Verdict line `§EU_LOGBOOK_VERDICT PASS|FAIL|INCONCLUSIVE`, run on ≥3 buildings including one with no materials.

## §4 Not yet built — the governance pieces from the pasted summary
- **S6 Run receipt** (summary item: audit trail in the CDE). One JSON per pipeline run: SHA-256 of the input
  IFC, of every template/rules file read, the code commit, and of each output table. Pattern already exists in
  `bim-ootb scripts/cache_4d_run.js` (content-keyed inputs). Witness W-EU-RECEIPT: same inputs → identical
  receipt; change one template byte → that hash and the output hash change; missing input → FAIL.
- **S7 Release sign-off** (summary item: licensed-human gate). A named user approves one exact BOM SHA-256; the
  approval is an op in the signed log (S3), carrying the receipt hash. Any later edit makes the approval stale,
  and the UI shows it as stale. Must reuse the ERP doc-action approve mechanism (AD-LAYER LAW, one engine),
  not a new approval path. Witness W-EU-SIGNOFF: approve → edit one element → approval reported stale; forged
  hash → rejected.
- **S8 Transparency Sheet page** (summary item: approved-tool registry). One docs page listing: what the app
  touches (S1), what it never does (S2), how it fails (witness vocabulary: FAIL / INCONCLUSIVE / VACUOUS), what
  a reviewer must check (S7). Every line links its witness; no line without one.

## §5 6D carbon — the gap and how to close it (NOT a statement until C6 is green)
**Measured current state (2026-12-10).**
- `templates/6D_carbon.json`: 33 factors **keyed by IFC class with one assumed spec**, e.g. `IfcSlab` 120
  kgCO2e/M2 "250mm RC slab, Grade 40", `IfcPile` 95/M "RC spun pile 300mm". A timber slab and a 400 mm slab get
  the same factor. Source ICE v3.0 (Bath, UK) + Malaysia grid 0.585 kgCO2/kWh.
- `scripts/nD_engine.py:539` `run_6d_carbon` writes one embodied total per class/storey: no life-cycle modules.
- `docs/4D5DAnalysis.md:130` W-6D_CARBON checks only total > 0 and the sum. `docs/ArchitectureOverview.md:220`
  notes no owner function for 6D.
- Material coverage, `elements_meta.material_name` non-empty (deploy/buildings, measured 2026-12-10):
  AC11Institute 416/986, AC90_Jasmin 41/84, AC90_Niedriha 58/136, AC9_HausGH 133/260, BimWhale_Basic 118/153,
  BimWhale_Large 101/174, BimWhale_Tall 55/81, Duplex 98/1122, **BimWhale_Advanced 0/1762, Clinic 0/16114,
  Esplanades 0/1964**. Material layers with thickness exist in `material_layers` (extractIFCtoDB.py:290).

**What the EU method needs** (to verify, §6): carbon per EN 15978 life-cycle module (A1–A3 product, A4
transport, A5 construction, B1–B7 use, C1–C4 end of life, D beyond the boundary), from factors declared per
EN 15804 (product EPDs or a generic database), reported per module, not as one total.

**Closure steps.**
- C1 **Quantity per material.** Per element: volume × material; for layered elements, area × each layer's
  `thickness_m` from `material_layers`. Mass = volume × density from the factor file. Log
  `§6D_WLC_QTY element=… material=… m3=… kg=…`.
- C2 **Factor file per material category**, new `templates_EU/6D_wlc.json`: per category {module → value},
  declared unit, density, and `source_id` + `source_url` per value. No value without a source.
  **Decided by §5.1:** the template holds ÖKOBAUDAT dataset UUIDs + version per category, NOT values; values are
  read at run time from the user's own copy of the ÖKOBAUDAT CSV, and its SHA-256 goes into the run receipt (S6).
- C3 **Material name → category**, the order from `feedback_unstated_value_best_guess_yellow.md`: evidence (IFC
  material name) → method (match table) → type convention (IFC class default) → YELLOW default the user can
  switch. Every element carries which rung decided it. Buildings with 0 materials run entirely on rung 3/4,
  and the report says so.
- C4 **Modules we cannot derive are reported as "not computed", never 0.** A4 needs transport distances (absent
  from IFC → user-entered default, YELLOW); B6 needs an energy model (out of scope, the template's operational
  factor stays separate); B1–B5 need maintenance data (out of scope for now).
- C5 **Owner function.** Add the 6D row to the ownership table (`prompts/4D_MODEL_INTEGRITY.md` §I pattern)
  so there is one implementation.
- C6 **Witness W-6D-WLC** (issue: *"a carbon figure cannot be traced to a quantity and a sourced factor"*):
  per-module total = Σ qty × factor recomputed independently of `nD_engine.py`; every factor used has a
  `source_id`; prints coverage by rung (evidence / method / convention / YELLOW) and "not computed" modules;
  `VACUOUS` when rung 1 coverage is 0 and the run claims material-specific results; controls: change one factor
  → mismatch caught, remove a source_id → FAIL.
**Then** the carbon statement can be drafted, worded "indicative whole-life carbon per EN 15978 module, with the
share of elements matched by material shown; not a certified LCA". The ICE/Malaysia template stays as is for
existing users; the EU file is a separate template set.

### §5.1 ÖKOBAUDAT — terms and data, read 2026-12-10
**Terms of use** (Manual v2.1, 28.06.2021 corr. 20.11.2023, §3.4.2; German Handbuch 2021 §3.4.2; same text on
https://oekobaudat.de/en/guidance/data-users.html). Verbatim:
- EN: "The BMWSB provides the ÖKOBAUDAT data free of charge and without any restrictions. They are primarily
  intended for performing life cycle assessment of buildings." DE (2021): "… kostenfrei und uneingeschränkt **zum
  Zwecke der** Berechnung von Gebäudeökobilanzen zur Verfügung."
- EN: "The free distribution of unmodified data is permitted, provided that the source is named." DE: "Eine
  unmodifizierte kostenfreie Weitergabe ist unter Nennung der Quelle zulässig."
- EN: "ÖKOBAUDAT is not permitted for performing life cycle assessment of building products." (changed 2023 from
  "not designed"; we do building LCA, not product LCA, so this does not touch us.)
- No liability: "A liability for deficiencies in the data, in particular also for consequential damages, is not
  taken over by BMWSB/BBSR. This also applies in the case of the transfer of data to data users (third parties)."
- **Not addressed anywhere read:** a named licence (no CC-BY / Datenlizenz Deutschland), modified or extracted
  data, commercial use, separate terms for the ecoinvent-based or Sphera/GaBi-based datasets.
**Consequence for an MIT repo.** Copying GWP values into a JSON file is an extract, i.e. modified data, which the
terms do not permit; MIT also allows paid resale, the terms say "kostenfrei" (free of charge). So the repo does
not carry values. It carries dataset UUIDs (references, not data) and a loader for the user's own download.
Fits local-first: the user fetches a free government file once, nothing is redistributed by us.
Owner option (outward action, owner's call): ask BBSR in writing for permission to ship an extract.
**The data** (CSV export of release 2024-III, downloaded 2026-12-10, 52 MB, latin-1, `;`-separated; URL
`https://www.oekobaudat.de/OEKOBAU.DAT/resource/datastocks/bca3670a-8dcf-44d0-be1f-0633d9ba1a75/exportCSV`;
generic database last updated 2024-10-02 per the downloads page):
- 45,087 rows = 4,326 datasets × their declared modules; one row per (dataset, module) in column `Modul`.
- Modules present: A1-A3 3,850 · A4 2,964 · A5 3,029 · B1-B7 1,749–2,256 each · C1 3,634 · C2 4,068 · C3 4,192 ·
  C4 3,883 · D 4,392 (plus split A1/A2/A3 on 509).
- GWP columns: `GWP` (A1 method) and `GWPtotal (A2)` / `GWPfossil (A2)` / `GWPbiogenic (A2)` / `GWPluluc (A2)`;
  4,318 of 4,326 datasets declare EN 15804+A2 conformity (2 A1 only, 6 other).
- Conversion columns we need for C1: `Bezugsgroesse`/`Bezugseinheit` (declared unit: pcs 1,827, m² 1,047, kg 785,
  m³ 503, m 102), `Rohdichte (kg/m3)`, `Flaechengewicht (kg/m2)`, `Schichtdicke (m)`, `Umrechungsfaktor auf 1kg`.
- Types: average 2,096 · specific (one maker's EPD) 1,566 · generic 589 · template 52 · representative 23.
  Background database: GaBi/Sphera 3,626, ecoinvent 699.
- Categories are German paths in `Kategorie (original)` (e.g. 'Mineralische Baustoffe' / …); `Kategorie (en)` empty.
- Example (generic, A2): "Foam concrete insulation boards", 1 m³, ρ 80: GWPtotal A1-A3 45.02, A4 0.87, A5 10.40 kgCO2e.
**C2/C3 rule from this:** map our material categories to **generic** (or average) datasets first; a specific
(manufacturer) dataset only when the user picks one, which is also where a DPP id would attach (§3 B2).

### §5.2 SPEC — the carbon factor pack (owner directive 2026-12-10)
> Owner: *"apply it into our project in add on XML manner same like how idempiere does for language XML … needs to be
> loaded by users … but for our project here we use it if it is allowed."*

**Correction to §5.1.** The terms permit "free distribution of unmodified data … provided that the source is named".
So nobody needs their own permission to USE or to PASS ON the official file unchanged. Only a file WE changed
(an extract, a conversion to our format) needs BBSR's permission. §5.1's "the user downloads it themselves" is
one delivery route, not a requirement.

**The iDempiere mechanism being copied.** `org.compiere.install.Translation.importTrl` (Translation.java:148–180,
iDempiere checkout `~/idempiere-dev-setup/idempiere`): language data is NOT in core; a pack is a separate file
per table, `<Trl_Table>_<AD_Language>.xml`, read from a directory the admin points at, parsed, written into the
`_Trl` table, reported as `Updated=<n>`. Our port of the same idea already exists: `bim-ootb erp/erp_i18n.js`
`loadPack(code)` fetches `i18n/<code>.json` only for the chosen language.
| iDempiere language pack | carbon factor pack |
|---|---|
| core ships without translations | core ships without carbon values |
| pack file per table + language | pack = official `ÖKOBAUDAT <release>` CSV, byte-for-byte as published |
| `importTrl` parses into `<Table>_Trl` | loader parses into local table `carbon_factor` on the user's device |
| `Updated=<n>` | `§CARBON_PACK release=… sha256=… rows=… mapped=<n>/<m> modules=…` |
| one pack per language, more can be added | one pack per ÖKOBAUDAT release; the run receipt (S6) names which one |

**File format decision** (owner, 2026-12-10: *"When i say XML, JSON is also OK"*). The pack FILE stays the official CSV, not XML: converting it to XML and handing that out
would be "modified data". What is copied from iDempiere is the mechanism (separate pack, user-loaded, imported into
a table, counted), not the file format. Our own mapping file `carbon_map.json` (material category → ÖKOBAUDAT
dataset UUID + version, our work, MIT) uses the JSON shape of our existing packs. If BBSR ever permits an extract,
a pre-converted pack can replace the CSV without changing the loader's output table.

**Delivery (measured 2026-12-10).**
- The official export is byte-stable: two downloads gave the same SHA-256
  `5620b15d2450a3b156c40548fd655ec2c6f841ee47173a620828d3982725f0c4` (52,188,879 B, release 2024-III).
- A browser page cannot fetch it directly: the server answers **403 when the request carries an `Origin` header**,
  200 without one. So there is no cross-origin one-click from ÖKOBAUDAT itself.
- Route A: "Get carbon pack" opens the official download page; the user drops the file into the app.
- Route B: one-click from our OCI mirror of the UNMODIFIED file, with the attribution notice next to it (allowed by
  the terms). Not in git: 52 MB, and the binary-in-git ban applies.
- Both routes: the loader checks the SHA-256 against the pinned value for that release in `carbon_map.json`; a
  mismatch is refused (`§CARBON_PACK refused reason=hash`), so a "modified" file cannot slip in either way.

**Use inside this project (owner: "use it if it is allowed").** Allowed: the terms give it free and unrestricted for
building LCA, which is what 6D is. `scripts/nD_engine.py` reads the same CSV from a local path for our own runs.
Published numbers carry the source line. Not allowed: committing an extract of values to either repo.

**Attribution (NOTICE file + pack manifest + every carbon report):** "Carbon factors: ÖKOBAUDAT, release <r>,
Federal Ministry for Housing, Urban Development and Building (BMWSB) / BBSR, https://www.oekobaudat.de, used
unmodified. BMWSB/BBSR accept no liability for the data." The NOTICE also says the repo's MIT licence does not cover
the pack.

**No pack loaded → no carbon number.** The EU 6D view reports `INCONCLUSIVE no factor pack` and shows the get-pack
step; it never falls back to the ICE/Malaysia template silently.

**Witness W-CARBON-PACK** (issue it proves or disproves: *"the carbon factors used are not the official, unmodified
ÖKOBAUDAT data"*):
- P1 loaded file SHA-256 == the pinned hash for the named release;
- P2 for every mapped UUID, the rows in `carbon_factor` equal the CSV rows (count per module, `GWPtotal (A2)` value
  recomputed straight from the CSV by a separate parser);
- P3 `mapped=<n>/<m>`: every UUID in `carbon_map.json` exists in the pack; missing ones listed, not hidden;
- P4 no pack loaded → `INCONCLUSIVE`, no number;
- controls: one changed byte → refused; a truncated file → refused; a release name that does not match the hash →
  refused; an empty map → `VACUOUS`.
Verdict line `§CARBON_PACK_VERDICT PASS|FAIL|INCONCLUSIVE|VACUOUS`.

**Order:** this pack + W-CARBON-PACK come before §5 C1–C6, since C2's values are read through it.

### §5.3 SPEC — 6D redone in JS + the carbon report (owner directive 2026-12-10)
> Owner: *"The py was something we must have done those early days, so we redo again in our JS framework."*

**Decision.** 6D lives in bim-ootb JS, beside 5D. `scripts/nD_engine.py run_6d_carbon` (bim-compiler) is RETIRED for
carbon: no new work on it, no second implementation (one owner per responsibility). Its city-wide figure in
`docs/4D5DAnalysis.md` ("434,460 tCO2e") gets a note: old per-class method, superseded by §5.3.
The witness recomputes from the CSV with its own parser; it must NOT use the Python as its oracle (different method).

**Quantity source — the one real choice (measured 2026-12-10).**
- `viewer/rates.js` 5D volume is the bounding box (`bbox_x*bbox_y*bbox_z`, rates.js:66). For carbon that is wrong
  for any sloped, L-shaped or hollow element (a box always over-counts mass). **Do not reuse it for 6D.**
- `viewer/mesh_volume.js` already computes real volume: signed-tetrahedron sum over the element's mesh, and says
  `closed=false` when the mesh is open (then it refuses rather than guess). **6D uses this.** Open meshes are counted
  and listed as "volume not derivable", never replaced by a box.
- Shipped extracted DBs carry `material_name` only. `AC11Institute_extracted.db` has no `material_layers` table and
  no IFC base quantities (tables: element_instances, element_transforms, elements_meta, surface_styles). So a layered
  wall is one material over its whole volume until layers are extracted: such elements are flagged
  "layers not extracted" in the coverage panel. (Extraction of layers is a separate later item; `modeller/lod/
  layer_pack.js` already reads `material_layers` where it exists.)
- Mass = volume × density from the pack row (`Rohdichte`), or the declared unit directly when it is m³ / m² / kg.

**Steps (each with its § log line).**
1. `carbon_pack.js` — pack loader + hash check (§5.2, W-CARBON-PACK). Pure, no DOM. `§CARBON_PACK …`
2. `carbon_map.json` — our material category → dataset UUID map; rungs evidence / method / type default / YELLOW
   (§5 C3). `§CARBON_MAP rung=<r> elements=<n>`
3. `carbon_6d.js` — per element: `mesh_volume.js` volume → mass → × `GWPtotal (A2)` per module. Writes rows
   {guid, material, rung, vol_m3, closed, dataset_uuid, module, kgco2e}. `§6D_WLC module=<m> kgco2e=<x> elements=<n>`
   and `§6D_WLC_COVERAGE rung1=… rung2=… rung3=… yellow=… open_mesh=… no_layers=…`; heap + rows in a final line (PERF BUDGET).
4. Report: a **6D tab in `viewer/boq_charts.html`**, reusing its chart code:
   - headline total + per-module totals (A1–A3, A4–A5, B, C1–C4; D shown separately); modules not computed say so;
   - by discipline / storey / material;
   - coverage panel (step 3's coverage line, as a table);
   - drill-down: number → elements → vol × density × factor → ÖKOBAUDAT dataset name + UUID;
   - footer: pack release + SHA-256 (run receipt S6) + the attribution line (§5.2);
   - **6D Excel export** button beside 4D / 5D, same pattern as `export_5d.js`.
5. Retire: note in `docs/4D5DAnalysis.md`; leave `nD_engine.py` 4D/5D/7D/8D untouched.

**Witness W-6D-WLC (replaces §5 C6's draft)**, from `bim-ootb witness_kit/contract.js`. Issue it proves or disproves:
*"a carbon number shown in the report cannot be traced to a mesh volume and an unmodified ÖKOBAUDAT factor"*.
- R1 every shown total == Σ of its drill-down lines (report vs `carbon_6d.js` rows);
- R2 each line recomputed independently: `mesh_volume.volumeOf` on the element blob × density × the CSV value read by
  a separate parser;
- R3 no line from an open mesh or a bounding box; open meshes appear in coverage, not in totals;
- R4 coverage rungs sum to the elements in scope;
- controls: change one factor → R2 FAIL; inject a bbox volume → R3 FAIL; no pack → `INCONCLUSIVE`; a building with 0
  materials (Clinic) must print rung-1 = 0 and the report must not claim material-specific results → else `VACUOUS`.
Run on ≥3 buildings: one with good material data (BimWhale_Basic 118/153), Duplex (98/1122), Clinic (0/16114).

### §5.4 RESULT — 6D built (2026-12-10, owner: "Proceed")
**Shipped on bim-ootb branch `feat/6d-wlc-carbon-pack`, PR #3895 (held, see finding).** Files (viewer/): `carbon_pack.js`,
`carbon_map.json`, `carbon_6d.js`, `carbon_report.js`, `tests/witness_6d_wlc.js`; `mesh_volume.js` gains `fromBlobs` (derive
reuses it, no second blob path); `boq_charts.html` 6D button + section; `modules.json`, `sw.js` v1976. `gen_manifest --check` PASS.
**Decisions taken while building (feature details, recorded here):**
- Map rungs as built: `material` (keyword found in `material_name`), `class_default` (YELLOW, by IFC class), `unmapped`.
- `body_classes` (walls, slabs, roofs, beams, columns, footings, piles, stairs, ramps, plates, members, coverings,
  chimneys): only these are computed. Doors, windows, furniture, fixtures, MEP, proxies = `assembly`: their enclosed mesh
  volume is not their material volume, so they are listed, not computed (need per-piece datasets, later).
- 11 datasets chosen from the pack, generic first, industry-average where no generic exists (glass, gypsum board,
  structural steel, clay brick). UUIDs in `carbon_map.json`; values only from the user's pack.
- Pack lives in memory for the session only (not stored); the user reloads it per visit. Route B (OCI mirror) not done.
**Evidence (logs read).** `witness_6d_wlc.js` with the real CSV:
`§6D_WLC_VERDICT PASS lines_judged=11333 buildings=BimWhale_Basic,Duplex,AC11Institute,Clinic contract_fail=0 extra_fail=0`
— P1 pack loads mapped=11/11; P2a/P2b/P2c/P4 refused (changed byte → `reason=hash`, truncated → `reason=size`, other hash,
no pack); R1 totals == Σ lines; R2 every line == independently recomputed mesh volume × independently parsed factor; R3 no
open mesh; R4 coverage adds up on all 4; V1 Clinic rung_material=0; contract redControl caught; C1 bbox volume injected
(11.376 vs mesh 5.676 m³) → R2 fails; C2 empty map → nothing computed. Headless Chromium on `boq_charts.html`: report totals
== witness (Duplex 72,190.2 kg, BimWhale_Basic 74,717.4 kg; BimWhale meshes from `_library.db`), export
`Duplex_6D_carbon.xlsx` with 556 lines + 1,030 not-computed rows. W-NLP-MESHVOL still 10/10 after the `fromBlobs` change.
| building | elements | assembly | material | class default | computed | open mesh | A1–C4 kgCO2e | D |
|---|---|---|---|---|---|---|---|---|
| BimWhale_Basic | 153 | 109 | 15 | 1 | 15 | 1 | 74,717 | 16,154 |
| Duplex | 1,122 | 1,007 | 54 | 56 | 92 | 16 | 72,190 | −11,263 |
| AC11Institute | 986 | 548 | 151 | 0 | 147 | 4 | 8,164,358 | −5,317,456 |
| Clinic | 16,114 | 12,982 | 0 | 2,164 | 1,665 | 494 | 784,321 | −11,018 |
**⛔ FINDING — the witness is scope-blind to material attribution.** It proves every number is traceable, not that the
material is right. `elements_meta.material_name` is the FIRST layer's material of a layer set or list
(`DAGCompiler/python/extractIFCtoDB.py` `get_material_for_element` :533-547). Measured effect: AC11Institute's 21 `IfcSlab`
read "Aluminium" → 261.9 m³ aluminium → 7,709 tCO2e of its 8,164; BimWhale_Basic's 2 roof slabs read "Takplåt" (sheet metal)
→ 10.0 m³ structural steel → 44 t of its 75 t. The report prints the caveat, but these totals are not credible.
Fix = extraction: store the association kind and every layer (material + thickness) per element, ship it as a building-DB
patch (self-heal loader), then compute layered elements as area × layer thickness. Owner decides: merge #3895 now (caveat
visible) or after that fix.

### §5.5 Owner questions answered 2026-12-10 (web research, SECONDARY sources unless marked; verify before public use)
- **Name.** EU legal term = "life-cycle Global Warming Potential" (EPBD); EN 15978 stages; "whole-life carbon" = embodied (A1–A5, B1–B5, C1–C4)
  + operational (B6 energy, B7 water); D separate. Our tab computes the embodied part only (B6/B7 need an energy model) → question (2) above.
- **Mandatory where/when:** EU 2028 (>1,000 m²) / 2030 all new (Commission page, S2) · Netherlands limits since 2018 (MPG) · France RE2020 homes
  since 2022 · Denmark limits since 2023 (12 → 7.1 kgCO2e/m²/yr, 5.8 by 2029) · Finland 2026 (conflicting) · Sweden limits proposed 2030 (conflicting) ·
  Norway proposed 2026 (unconfirmed) · UK no national rule (Part Z = proposal) · USA Buy Clean California (product GWP caps on state projects) ·
  Singapore Green Mark 2021 includes embodied carbon (rating, mandate unconfirmed) · **Malaysia: no confirmed building-level mandate**; MyCREST for
  public projects ≥ RM50m (≈2016 announcement, enforcement unconfirmed); 2026 carbon tax proposed (Turner & Townsend).
- **CitaGlobal (Bursa 7245, ~RM350m, read as Main Market → NSRF Group 2):** company-level IFRS S2 (Scope 1, 2, later Scope 3) from FY2026/FY2027
  (sources conflict); assurance deferred to 2029 for Group 2; NOT building-level carbon. 6D's A1–A3 per material = the purchased-materials slice of
  Scope 3 Category 1.
- **Costs (vendor / third-party claims, none per construction project):** Bursa CSI platform free for PLCs (Scope 1–2 calculator) · consultant first
  report Scope 1–2 RM15k–80k per report (InCorp) · Scope 3 inventory RM25k (Trexon package) to RM80k–150k (Big-4, per Trexon) · complex + assurance
  RM250k+ · One Click LCA USD 15k–120k+/yr subscription (third-party estimate; vendor quote-only) · our 6D: no licence fee.

### §5.6 SPEC — material layers (owner "yes", 2026-12-10) + CORRECTION of §5.4 (measured in the source IFCs, ifcopenshell 0.8.4)
**Correction.** §5.4 blamed AC11's 7,709 tCO2e on layer collapse. WRONG: `AC11_Institute_IFC2x3.ifc` gives its 21 `IfcSlab` ROOF "Dach-001"
(Width ≈ 0.38–0.40 m, NetVolume 14.89 m³ each) ONE `IfcMaterial` "Aluminium"; no layer set. The extractor copied it faithfully; the tab reports what
the model says. Layer collapse is real elsewhere: BimWhale_BasicHouse roof `1yETHMphv6LwABqR0Pbs5g` (+ `…4Pbs5g`) carries BOTH an `IfcMaterial`
"Takplåt - svart" AND an `IfcMaterialLayerSet` "Basic Roof:Svart plåttak" = Takplåt 20 · Tjärpapp 5 · Råspont 13 (file length unit MILLI METRE); the
extractor keeps the first association. Duplex walls record the layer-set NAME ("Basic Wall:Exterior - Brick on Block", 90 type_name elements).
Corrected already: the guide (BIMCompiler docs PR, this session). NOT corrected: the film's cards 17–18 ("until layers are extracted" for AC11):
owner said "need not update the film" before this was found → owner decides.
**Build (next):**
- L1 extractor `DAGCompiler/python/extractIFCtoDB.py`: new table `element_material_layers(guid, seq, material_name, thickness_m, source)` from
  IfcMaterialLayerSetUsage / IfcMaterialLayerSet (thickness × the file's length unit → m), IfcMaterial (seq 0, thickness NULL), IfcMaterialList /
  ConstituentSet (rows, NULL). Element with both a material and a layer set → the layer set (`§MAT_LAYERS_BOTH guid=`).
- L2 shipped DBs: one patch per building (`buildings/patches/<name>_extracted.db.sql`, CREATE + INSERT) generated from the source IFC, applied by the
  existing self-heal loader (`viewer/scene.js A._applyPendingPatch`); first check whether boq_charts' `fetchDbBuffer` sees the patched DB — if not,
  carbon_report.js calls the SAME loader (no second one). Sources: `~/Projects/bim-compiler/DAGCompiler/lib/input/IFC/{AC11_Institute_IFC2x3,
  BimWhale_BasicHouse}.ifc`, `~/bim-compiler/reference/residential/Ifc2x3_Duplex_Federated.ifc`; Clinic to locate.
- L3 `carbon_6d.js`: element with layers (Σ t = T > 0): layer volume = mesh volume × t_i / T, each layer matched by its own name; an unmatched layer's
  volume is reported, not dropped; elements without layers unchanged.
- L4 witness: Σ layer volumes == mesh volume; BimWhale roof metal share == 20/38; Duplex exterior wall splits into ≥ 2 materials; AC11 totals
  UNCHANGED (single material → the layer code must not move them); control: a layer thickness changed → R2 fails.

## §6 Facts to verify at the source before any README line cites them
- EU AI Act: whether a deterministic, no-ML tool is an "AI system" at all (Art. 3 definition); Art. 50 dates.
- Delegated Regulation (EU) 2026/52 (whole-life carbon method) and the EPBD 2028/2030 thresholds.
- Revised CPR application date; whether DPP duties fall on the manufacturer.
- Digital Building Logbook: whether any EU format or schema exists yet.
- ✅ ÖKOBAUDAT licence — read 2026-12-10, see §5.1 (unmodified redistribution only; values not shipped).
- Amended Product Liability Directive: whether it covers software as a product.

## §7 Order of work
1. Re-run S1–S4 witnesses, record verdicts + log paths in §2.
2. §6 verification (cheap, unblocks the wording).
3. S6 receipt (reused by S5 and S7).
4. S5 logbook export + W-EU-LOGBOOK-TRACE → README line (owner directive).
5. S7 sign-off, S8 transparency page.
6. §5 carbon C1–C6, after the ⛔ C2 answer.

## Changelog
- 2026-12-10 owner "yes to all": #3895 merged (renamed Embodied carbon), CIDB checked, CitaGlobal §16, §5.6 layer spec + CORRECTION (AC11 = source material).
- 2026-12-10 session close: film (bim-ootb #3896), guide live (#1770), §5.5 owner Q&A (names, mandates, CitaGlobal NSRF, costs).
- 2026-12-10 §5.4 RESULT: 6D built (bim-ootb #3895, held); W-6D-WLC PASS 11,333 lines / 4 buildings; first-layer material finding.
- 2026-12-10 §5.3 6D redone in JS (owner), mesh volume not bbox, 6D report tab + export, W-6D-WLC.
- 2026-12-10 §5.2 carbon factor pack (owner: add-on like iDempiere language packs); §5.1 corrected: unmodified pass-on allowed.
- 2026-12-10 §5.1 ÖKOBAUDAT terms (verbatim) + CSV 2024-III profile; C2 decided: ship UUIDs, user loads CSV.
- 2026-12-10 created from the owner's pasted EU summary + review; carbon kept out of statements (owner).
