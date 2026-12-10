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

## ▶ RESUME HERE (2026-12-10)
Spec written, nothing built. Next: §7 step 1 (re-run the four existing witnesses, record verdicts in §2).
Open owner question: ⛔ §5 C2, which carbon factor database.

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
  declared unit, density, and `source_id` + `source_url` per value. ⛔ **Owner question: which database.**
  Recommendation: ÖKOBAUDAT (German, publicly downloadable; licence terms to verify, §6). No value without a source.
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

## §6 Facts to verify at the source before any README line cites them
- EU AI Act: whether a deterministic, no-ML tool is an "AI system" at all (Art. 3 definition); Art. 50 dates.
- Delegated Regulation (EU) 2026/52 (whole-life carbon method) and the EPBD 2028/2030 thresholds.
- Revised CPR application date; whether DPP duties fall on the manufacturer.
- Digital Building Logbook: whether any EU format or schema exists yet.
- ÖKOBAUDAT licence for redistributing factors inside an MIT repo.
- Amended Product Liability Directive: whether it covers software as a product.

## §7 Order of work
1. Re-run S1–S4 witnesses, record verdicts + log paths in §2.
2. §6 verification (cheap, unblocks the wording).
3. S6 receipt (reused by S5 and S7).
4. S5 logbook export + W-EU-LOGBOOK-TRACE → README line (owner directive).
5. S7 sign-off, S8 transparency page.
6. §5 carbon C1–C6, after the ⛔ C2 answer.

## Changelog
- 2026-12-10 created from the owner's pasted EU summary + review; carbon kept out of statements (owner).
