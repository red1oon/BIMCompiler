# RATES_SOURCE_OF_TRUTH — does the Modeller need the Viewer's 4D/5D rates, or just a fast handoff to it?

```
# ⚠ DO NOT REMOVE
SCOPE: (1) audit which values in `bim-ootb viewer/rates/sequence_rules.json` are actually LIVE for the
Viewer's own real 4D bake (schedule_author.js / cpm_schedule.js / schedule_gate.js) vs. stale-but-committed;
(2) settle the design question this audit exists to inform — should the Modeller ever read/duplicate 4D/5D
rate data itself, or should "seeing 4D/5D" always mean switching to the Viewer (bridged by Connect Scene)?
Read the log after every measurement. Spec before code — this file is SPEC ONLY, nothing implemented here.
```

Session 2026-09-13, `red1org@gmail.com` + assistant, live discussion. Grew out of a Modeller-vs-Viewer
architecture comparison (see `[[bim-ootb-dagevu-engine]]`-adjacent session work, not yet its own memory
file) that surfaced two separate, previously-unexamined questions in the same conversation.

## §1 The two questions, kept separate on purpose

**Q1 — Rate/template consistency.** Does the Modeller's own rule data (`modeller/duplex_rules.db`,
`modeller/terminal_rules.db` — fixture placement cadence for the disc-walker) share a schema or formula
with the Viewer's 4D scheduling rates (`viewer/rates.js`, `viewer/rates/sequence_rules.json`,
`4D_template.json`, `structural_rules.json`, `egress_rules.json`)? **Measured answer: no.** Zero
cross-references either direction (`grep`-confirmed, both `modeller/*.js` → no hit on any `viewer/rates*`
path, and no reverse hit). They are not competing/duplicated implementations of the SAME concept — they
answer different questions that happen to share the English word "schedule":
- Modeller's `rule_space_schedule` table: **how many fixtures per room, where, at what anchor/offset** —
  a placement cadence, mined from real buildings for the disc-walker (`modeller/disc_walker.js`).
- Viewer's `sequence_rules.json`: **which construction phase/day an element gets built, by whom, at what
  labour rate** — a construction timeline input.

No design defect here — they were never meant to be the same thing. Nothing to unify.

**Q2 — Is `sequence_rules.json` even the Viewer's own live source of truth?** This is the one with a real,
open question. The file's own header (as of this session) says:

> "READ THIS BEFORE CITING A NUMBER FROM THIS FILE (corrected 2026-08-13, §RULES_TABLE_SOURCE): this file
> is NOT what Time Machine `injectGantt` runs on. `viewer.html` never calls `loadSequenceRules()` — only
> `mep_report.html` and `boq_...` [truncated in this session's view — re-read the full note before citing]."

~~But `schedule_author.js:685` DOES read one live constant from it —
`sequence_rules.json LABOR_RATES._default_max_crews_author`. So the file is **partially** live.~~

⚠ **CORRECTED by the §2 audit, 2026-09-13 — that sentence was wrong in MECHANISM, and the correction
makes the answer cleaner, not murkier.** `schedule_author.js:688` reads
`laborRates._default_max_crews_author` from its own **parameter**, not from the file. On the live path
that parameter is `time_machine.js:4601 var LR = window.LABOR_RATES`, i.e. the `rates.js` literal. The
file is not *partially* live for the viewer — it is **not live at all**. See §2-RESULT.

## §2 §AUDIT — not run yet, spec only

Before anyone (Modeller or a future Viewer refactor) treats `sequence_rules.json` as authoritative:
1. Enumerate every top-level key/value the file defines (`LABOR_RATES`, whatever else sits beside it).
2. For each, grep `schedule_author.js` / `cpm_schedule.js` / `schedule_gate.js` / `rates.js` for a live
   read (`require(...sequence_rules...)`, a destructured import, or a literal copy that was hand-kept in
   sync — distinguish "reads the file" from "the same number was pasted here once and may have drifted").
3. Report a table: `{key, live-read-from-file | hand-copied-elsewhere | dead-in-viewer}`. A "dead-in-viewer"
   row is itself a finding — either delete it from the file (it's misleading) or wire it in (it was meant
   to be live and isn't).
4. Do the same one-pass check for `4D_template.json`, `structural_rules.json`, `egress_rules.json` — the
   session that found the `sequence_rules.json` gap didn't check whether its siblings have the same
   file-says-one-thing-code-does-another problem.
**Witness claim (A-1):** for every key reported "live-read-from-file," changing that key's value in the
JSON and re-running the relevant bake/report changes the output by a traceable amount. A key that doesn't
move the output when changed is not actually live, regardless of what a grep hit suggested.

## §2-RESULT — AUDIT RUN 2026-09-13 (static trace; bim-ootb `main` @ `fc7e4ac6`)

**Verdict: `sequence_rules.json` is a MIRROR IN FULL on the viewer.html path. Zero of its keys reach the
live 4D bake.** It IS the live source on exactly two other pages.

| key | `viewer.html` (the live 4D bake) | `mep_report.html` / `boq_charts.html` |
|---|---|---|
| `meta` (3) | **dead** — no code reads it on any page | dead |
| `SEQUENCE_RULES` (58) | hand-copied → the `rates.js` literal | **live-read-from-file** |
| `SEQUENCE_DEFAULT` (3) | hand-copied | **live-read-from-file** |
| `LABOR_RATES` (10 trades + 3 constants) | hand-copied | **live-read-from-file** |
| `NAME_OVERRIDES` (7) | hand-copied | **live-read-from-file** |

**The load-path proof** (this is why no key can be live for the viewer, key by key): `loadSequenceRules()`
has exactly ONE caller, `rates.js:746 initRateTemplate()`; `initRateTemplate` has exactly TWO callers,
`boq_charts.html:974` and `mep_report.html:174`. `viewer.html:911` loads `rates.js` and calls neither.

**Witness A-1, answered without running a bake.** Change any key in the JSON and re-run: the viewer.html
programme moves by **zero** for every key (nothing reads the file), and the two report pages move for
every key. A-1 as written would have "failed" the whole file — correctly, and for the load-path reason
above rather than per-key drift.

**THE REAL FINDING — not what this audit went looking for.** `viewer/tests/witness_sequence_template_lock.js`
gates mirror↔literal equality and was **RED from 2026-09-02 to 2026-09-13**, on **prose, not values**: six
documentation keys exist only in the JSON (`LABOR_RATES._{productivity_basis_secs,zero_minute_floor_secs,
default_max_crews_author}_why` from #1616; `NAME_OVERRIDES[foundation_wall_substructure |
stair_member_architecture | finish_floor_finishes]._why` from #1551), while its `strip` only deleted
`reason`. It is not in `run_witness_suite.js`'s `KNOWN_RED`, so the suite counted it as an unexpected red
for 11 days. This is the exact failure its own `canon()` comment warns about — *"a gate that fires on it
teaches people to ignore it."* **Fixed: bim-ootb PR #1731** (exclusion by prose NAME — `reason`, `_why`,
`<key>_why` — at every depth; NOT by leading underscore, which would gut the gate since the three
functional `_`-prefixed constants must stay compared). Proven with controls: unmodified 7/7 · a real value
change `LABORER.rate_per_day` 95→96 still FAILS · a new `_why` key stays green.

**With the six prose keys excluded, all four functional keys are byte-identical — zero value drift.** So
the mirror is honest today; what had lapsed was the thing keeping it honest.

**§2 step 4 — the siblings, and `sequence_rules.json` is the odd one out, not the pattern:**
- `4D_template.json` — **genuinely live-fetched** at runtime on viewer.html (`time_machine.js:4177
  _load4DTemplate`, §TPL_WIRED, via `loadJsonWithOverrides`). No mirror, no second copy. Nothing to fix.
- `structural_rules.json` / `egress_rules.json` — **JSON is primary**, fetched via `RuleReport.loadRules`;
  the JS object (`structural_sanity.js` / `egress_sanity.js` `FALLBACK_RULES`) is only the offline
  fallback — the INVERSE of `sequence_rules.json`. Equality IS gated and IS green: `tests/test_rule_report.js`
  R13, run 2026-09-13, **85 passed / 0 failed**.

**Nothing in either data file was changed by this audit**, and no runtime module was touched — so no
schedule, duration or phase order moved. Per [[observe-document-dont-fix]], the one fix applied (#1731) is
to a test file and was authorised by the user in the same session.

## §3 The design question this audit was for

**Should the Modeller ever read `viewer/rates/*.json` (or a future shared rates file) itself, so a
resident opened in the Modeller shows real 4D/5D consequence in-app?**

**Recommendation (not yet actioned — needs the user's go-ahead before scoping real work): no — route to
the Viewer instead of duplicating scheduling machinery in the Modeller.**

Reasoning:
- The Modeller has **zero** scheduling machinery today — no `rates.js` equivalent, no `schedule_author.js`
  equivalent, confirmed by grep (nothing in `modeller/*.js` computes a construction date, a crew count, or
  a cost). Building that in from scratch is a large, separate engine, not a rates-file read.
- The Viewer already owns this, is already mature (`schedule_gate.js`/`cpm_schedule.js`/`schedule_author.js`,
  this session's own §GROUND_CONNECTED work, `witness_e2e_*` coverage across 4D), and §1/§2 above show its
  OWN rate-file story isn't even fully self-consistent yet — pointing a second consumer (the Modeller) at
  a file the Viewer itself only partially trusts would propagate an unresolved problem, not share a solved
  one.
- `Connect Scene` (`bim-compiler prompts/CONNECT_SCENE_SPEC.md`) already exists as the cross-surface bridge
  and is the RIGHT mechanism for this — not a duplicated rates read. P0 (broker), P1 (selection), P2
  (timeline/scrub) are shipped and witnessed. **P3 (a commit in one surface → the others re-fold live) is
  the one missing piece**, explicitly still "NEXT" in that spec as of this session. Once P3 ships, "edit a
  wall in the Modeller, switch to the Viewer, see the schedule already reflect it" becomes a real,
  witnessed, near-instant cross-tab handoff — without the Modeller ever needing to know what a labour rate
  is.

**What this recommendation does NOT mean:** it doesn't devalue Connect Scene's P3 — if anything this
raises its priority, since it's now the identified dependency for the cross-surface "killer" moment
discussed earlier this session (edit → see schedule/cost consequence) rather than a nice-to-have.

## §4 Status

- [x] §2 AUDIT — DONE 2026-09-13, see §2-RESULT. Table complete for all 5 keys + the 3 siblings; A-1
      answered from the load path (no key is readable by the live viewer, so none can move its output).
- [x] Fix whatever §2 finds — the finding was NOT a dead key, it was a lapsed GATE: **bim-ootb PR #1731**
      restores `witness_sequence_template_lock.js`'s mirror invariant (red 11 days on prose). Zero value
      drift was found, so no data file was edited.
- [ ] OPEN, low priority: `meta` is genuinely dead-in-viewer (no code reads it). It is not misleading —
      it is the §RULES_TABLE_SOURCE warning note itself, which is worth keeping — so "delete it" is the
      WRONG call here. Listed only so the next pass doesn't re-discover it as a defect.
- [x] Decide (user) whether §3's recommendation stands — **STANDS, user 2026-09-13**: route through the
      Viewer, "if this is better organised reuse, now by Modeller". The Modeller gets no rates machinery.
- [ ] §3 dependency: `CONNECT_SCENE_SPEC.md` **P3** (identity/commit channel, `W-CONNECT-COMMIT`) is now
      the named blocker for the cross-surface handoff. P0/P1/P2 shipped (#383, #384); P3 unbuilt.
      Not scoped here, cross-reference only.
- [ ] Related, spec'd the same day out of the same conversation: `TM_4D5D_VARIANCE_LANE.md` **S7** — the
      per-element 4D window + class-grain cost on `#info-panel` and the hover label. Uses the Viewer's own
      persisted schedule, so it is a Viewer stage, NOT a reason to teach the Modeller rates.

## §5 DECISION CHANGE — 2026-09-30 (red1, "Agree"): KEEP one engine, DROP the display separation
**Supersedes the §3 recommendation and the §4 "STANDS, user 2026-09-13" line in ONE respect only.**
- **KEPT (unchanged):** rates, durations and the cost fold have ONE owner, on the Viewer side
  (`viewer/rates.js` tables, `schedule_author.js` `_installSecs`/`_classFragmentation`/`_linearWeighting`,
  `analysis_sidecar.js` 5D quantity basis). The Modeller carries NO rate table, NO duration formula, NO copy of any of them.
- **DROPPED:** "the Modeller must never *show* a 4D/5D consequence; go to the Viewer to see it." The Modeller now
  DISPLAYS the Δ of an edit on hover/click, by loading the Viewer-side owner module READ-ONLY and LAZILY (first hover
  or click — Open time unchanged), the same way it already loads `../viewer/connect_scene.js`.
- **Why it is safe:** the Δ is ONE pure function (`viewer/edit_delta.js` `deltaForEdit`, spec `TM_4D5D_VARIANCE_LANE.md` §S8)
  called by BOTH surfaces. Same inputs → same numbers; the witness asserts cross-surface equality. There is no second engine.
- Connect Scene P3 (`W-CONNECT-COMMIT`) is still built (Viewer half), no longer the only route to see the Δ.

## §6 SPEC — 2026-10-27 (owner, "Go with your recommendation"): the Viewer's rates come from the PACK, the language sets words only
**Witness: W-RATES-PACK** (`bim-ootb viewer/tests/witness_rates_pack.js`, Node, no browser). Code in bim-ootb (`viewer/rates.js`,
`viewer/locale_loader.js`, `viewer/viewer.html`, `viewer/tm_lifecycle_api.js`, `modeller/edit_delta_ui.js`, `viewer/rates/*.json`).
Brief: bim-ootb `prompts/DXF2BIM_ARCHITECT_REVIEW.md` RESUME (session 9) "▶ FIRST".

**§6.1 MEASURED before any edit (bim-ootb main `eb1fcdb5`; scratch scripts, not committed; log read).** Booted both paths per
locale in Node (`rates.js` + the real `locale_loader.js applyRateOverrides` = today's Viewer; `rates.js` + `loadSequenceRules` +
`loadRateTemplate(LOCALE_RATE_MAP[loc])` = the pack path) and diffed the effective tables:
- Productivity (drives 4D durations): **10 of 18 locales equal** (de, en_AU, en_MY, en_US, es, fr, ja, ms, th, zh: the pack already
  carries the locale's numbers). **8 differ, 15 cells each**: af_ZA, ar_SA, bn_BD, bl_BD, en_GB, id_ID, ko_KR, pt_BR — the locale file
  has a regional table (e.g. af_ZA HVAC IfcDuct 16) and its pack carries the Malaysian base copy (18). crew_size / max_crews: 0 diffs.
- **Today's Viewer is wrong in a way the pack fixes:** a locale file prices 40 classes and 7 trades; the pack has 50 / 10 (all 16 packs,
  identical key sets). The other 10 classes + CARPENTER / FINISHER / ROOFER keep rates.js's CIDB ringgit numbers on every non-MY page
  (an en_US Viewer prices IfcRoof at 238 = the RM figure, labelled `$`; the US pack says 75). Every locale file also prices IfcFooting
  per EA (en_US 240 EA), undoing rates.js §FOOTING_M3; every pack prices it per M3.
- `RATES_DEFAULT` (the misc-element price): only the locale files carry one (en_US 180, en_MY 500, …); no pack has it, so the pack path
  alone would price a US misc element at 500.
- en_GB: the locale's 40 material rates, 5 day rates and 6 equipment day rates all differ from `bcis2024_uk` (both are placeholders).
- `initRateTemplate` runs `loadRateTemplate` and `loadSequenceRules` in parallel; the latter REPLACES each `LABOR_RATES` trade whole,
  so when it answers second the pack's labour is lost (a second race inside one call; only boq_charts / mep_report call it today).
- The Modeller's cost Δ (§5, `edit_delta_ui.js`) prices through `fetchLocale` + `applyRateOverrides` = the locale path; it must move
  with the Viewer or the cross-surface equality of §5 breaks.

**§6.2 RULE.** Numbers + currency = the pack; words = the language. Numbers: `RATES[cls].rate/unit`, `LABOR_RATES[k]` every field but
`trade`, `EQUIPMENT_RATES[k]` every field but `desc`, `RATES_DEFAULT.rate/unit`, `_TRL.cur/cur2/cur_rate` (from `meta`). Words:
`RATES[cls].desc`, `LABOR_RATES[k].trade`, `EQUIPMENT_RATES[k].desc`, `RATES_DEFAULT.desc`. Neither writer touches the other's fields,
so the result does not depend on which loads first (the race of #2411 cannot recur). A word the language lacks shows the pack's word.

**§6.3 WHICH PACK.** `?rates=` > Settings ▸ 5D Rate Pack (`bim_5d_pack`) > `LOCALE_RATE_MAP[locale]` > `cidb2024_my`, where `locale` is
locale_loader's own `detectLocale()` when the page has it (one detection, not a copy: `?lang=` exact or mapped, saved, browser, en_MY).
A language switch in place loads the new language's default pack only when neither `?rates=` nor a Settings pick is set.

**§6.4 DATA MOVED (numbers out of the locale files' reach, nothing invented: each value copied from the locale file that maps to the pack).**
(a) the 8 regional productivity tables into their packs (`asaqs2024_za`, `aramco2024_sa`, `pwd2024_bd` [bn_BD = bl_BD, checked],
`bcis2024_uk`, `sni2024_id`, `kict2024_kr`, `sinapi2024_br`); (b) each pack gains `rates_default {rate, unit}` from its locale file
(cidb: en_MY = ms_MY, pwd: bn_BD = bl_BD, checked). The locale files keep their numbers as text (not read for prices any more).

**§6.5 LOAD ORDER.** `initRateTemplate`: sequence rules first, then the pack (then words). Viewer starts it at load; the Time Machine
awaits it before its first schedule (`tm_lifecycle_api.js`, both `_load4DTemplate` sites). The Modeller's §S8 lazy load calls the same
`initRateTemplate`. rates.js resolves `rates/…` from its own script URL (the Modeller loads it from `../viewer/`).

**§6.6 CONSEQUENCES (stated, owner-approved by the rule):** a US / UK / … page shows the pack's currency code (`USD`, as boq_charts
already does) instead of the locale's symbol; en_GB prices change to `bcis2024_uk`'s; every non-MY page stops pricing 10 classes and 3
trades in ringgit; IfcFooting is per M3 everywhere. 4D durations: unchanged on all 18 locales (§6.4a is what guarantees it).

**§6.7 WITNESS W-RATES-PACK (claims; falsifier = the same script on main).**
- RP1 every locale, both load orders (language first / pack first): every number = the pack's, every word = the language's (else the pack's). Main: FAIL.
- RP2 every locale: effective productivity / crew_size / max_crews on the pack path = today's locale path (4D unchanged). Packs before §6.4a: FAIL on 8.
- RP3 every locale: `RATES_DEFAULT.rate` = the locale file's (now via its pack). Before §6.4b: FAIL on 16.
- RP4 `initRateTemplate` with `sequence_rules.json` answering AFTER the pack: the pack's labour survives. Main: FAIL.
- RP5 pack choice: `?lang=ar` (mapped) picks `aramco2024_sa` like locale_loader; `bim_5d_pack` beats the language; `?rates=` beats both.
- RP6 a language switch in place with no pick loads the new default pack; with a pick keeps it.
Plus, unchanged: W-JSON-4D5D, W-VIEWER-I18N / W-VIEWER-LANG-INPLACE, W-S8, the 4D cache witnesses on the default locale; after deploy
W-JSON-4D5D-LIVE L2 WITHOUT a pick (the finding of #2406: a reload priced with built-in rates until the pack was picked).

**§6.8 RESULT 2026-10-27 (built; every line below read from its log).** bim-ootb branch `fix/viewer-rates-from-pack`.
- **W-RATES-PACK 6 / 0**; on `eb1fcdb5` RP1 / RP4 / RP5 / RP6 FAIL; with the packs before §6.4 RP2 FAIL on exactly the 8 locales of §6.1 and
  RP3 on 16 locales × 2 orders (`misc 500 want 4500` …).
- **W-JSON-4D5D-LIVE 6 / 0** on the local tree (headless, software GL): new **L5** a fresh en-US profile with nothing picked starts on
  `rsmeans2024_us`, IfcWall 48, `USD`; **L2** now passes WITHOUT re-picking (pack at start = the Settings pick, the edited rate applied).
  Same witness on main: L5 FAIL "the page loaded NO rate pack within 60 s".
- **W-S8-EDIT-DELTA 10 / 0** locally with new **D9** (the Δ's rate = the pack file's number, pack = the language's); main: D9 FAIL `pack=null`.
- **W-VIEWER-I18N --only inplace PASS** (18 switches, 2,404 slots, 0 page errors); its page log shows the pack following each switch
  (`§RATE_LOCALE_MAP locale=en_US template=rsmeans2024_us (language switched)` → `§QTO_RATES_LOADED … cur=USD misc=180/EA words=language`).
- Unchanged and green: W-JSON-4D5D 5 / 0, W-S8 pure 7 / 0, W-S9 pure 8 / 0, `test_sequence_rules_load`, `poc_find_cost`.
- **4D:** the Node pipeline (`scripts/cache_4d_run.js`) runs rates.js's built-in tables in a sandbox with no loader; those tables are
  byte-identical before / after (`§RATES_NODE_TABLES identical=true`), so the cached 4D runs cannot move. The Viewer's effective tables
  for every locale: RP2 (labour) + the sequence mirror below.
- **Found on the way, fixed:** the Viewer now loads `sequence_rules.json` (it never did). Measured: 58 rules, the default and 7 name
  overrides identical to rates.js; LABOR_RATES lacked rates.js's 3 civil trades (`CIVIL_SURVEY/GEOTECH/GABION`, #1853) — the reason
  `witness_sequence_template_lock.js` was already RED on main (`mirror-matches-executed`, 6 / 1). Copied verbatim: 7 / 0. The JSON's
  stale note "viewer.html never calls loadSequenceRules" carries a dated correction.
- Guide (`docs/BIMUserGuide.md`): "pick the pack after opening" removed; the Modeller line corrected (its Δ prices with the same pack
  and copies); "19 national packs" → 16 (counted: 16 + `custom_template.json`).

## §7 SPEC — INSTALL RULES: IFC install metadata, by default from an industry rules JSON (owner 2026-12-09; SPEC ONLY, nothing built)
**Owner (verbatim):** *"Is there such metadata that goes with IFC such as 'measurement to apply during installation'? Or clearance etc"* · *"Inject such metadata and update the right prompts/# that handles room injection or if u find better lane to handle metadata enhancement by default to industry rules JSON"*. **Lane:** this file (it owns `bim-ootb viewer/rates/*.json` and their sourcing); the injection mechanism is `prompts/Viewer/ROOM_INJECTOR_NEEDLE.md`'s (needle -> patch SQL -> `A._applyPendingPatch`), pointed to from there, not re-specced.
**The IFC side (verified in the schema, IfcOpenShell 0.8.4, IFC4X3_ADD2, 2026-12-09):** `Pset_Tolerance` (IfcProduct / IfcTypeProduct: OverallTolerance, Horizontal / Vertical / OrthogonalTolerance, Planar / Horizontal / Elevational / SideFlatness, orthogonality, straightness, ToleranceDescription, ToleranceBasis) · `IfcSpatialZone` PredefinedType RESERVATION (space kept free: maintenance / access clearance) and INTERFERENCE · `Pset_InstallationOccurrence` (InstallationDate, AcceptanceDate, PutIntoOperationDate) · `Pset_ConstructionOccurence` (InstallationDate, ModelNumber, TagNumber, AssetIdentifier). IFC4 has none of the tolerance / zone kinds. Our extracted building DBs carry NO IFC psets today (measured).
**Rules:**
1. **Extract first (PRIME RULE):** the IFC extractor writes these psets + RESERVATION / INTERFERENCE zones from the source IFC into the building DB. An IFC value ALWAYS wins.
2. **Default from `viewer/rates/install_rules.json`** (new; the `std_values.json` / `road_rules.json` shape): per IFC class (and PredefinedType where it matters) the tolerance fields and the clearance zone (depth / width / height, which face). **Every number carries its `_source`: document, edition, clause, URL (Wayback where it moves), status primary|secondary** — a value without a clause READ by the session that wrote it is refused by the witness (no orphan numbers). Order of sources: Malaysian first (UBBL 1984 by-laws, MS 1184 accessibility, Suruhanjaya Tenaga / MS IEC 60364 electrical, JKR standard specifications, CIDB), then international where Malaysia is silent (e.g. NFPA 70 §110.26 electrical working space, ISO 4463 / BS 5606 building tolerances, ACI 117 concrete) — each only as the clause says.
3. **A default is marked as a default** (the owner's rule for unstated values, 2026-12-09: best guess + yellow marker, the person edits): written in a `BIMOOTB_Default` pset beside the IFC-named pset values, its source in the value's description, shown yellow in the viewer's info panel, editable; never presented as the model's own data.
4. **Injection = the needle** (ROOM_INJECTOR_NEEDLE mechanism): one press "Fill install data from industry rules" writes `buildings/patches/<db>.sql` (pset rows + the clearance zones as `IfcSpatialZone` elements whose box is computed from the element's own transform and the rule's depth / face — a verb, not typed coordinates) applied by the self-heal loader; no binary DB commit. Zones render as translucent boxes, toggled with the other zones.
5. **Consumers:** What's-here at a scanned spot ("Vertical tolerance 5 millimetres." · "Keep 900 millimetres clear in front.", said with "default, from <document>" when it is one); the clash run gains RESERVATION zones as a soft-clash set (a duct inside a panel's clearance = a finding).
**Witness W-INSTALL-RULES:** I1 every value in install_rules.json has doc + clause + url + status (population = every leaf) · I2 for an element whose IFC carries the pset the DB keeps the IFC value and no default is written · I3 for one without, the default == the JSON value, flagged BIMOOTB_Default, source in the description · I4 a clearance zone's box == the element's face + the rule's depth (computed independently) · I5 the patch re-applies idempotently. Mutants `orphanNumber` (a value without a source) -> I1 · `defaultOverIfc` -> I2 · `zoneWrongFace` -> I4.
**Target = construction FULLY defined (owner, 2026-12-09: *"Retain fully as the potential, as we be upgrading our IFC thru dedicated stds based scripts"*):** the upgrade path is dedicated standards-based scripts that fill `install_rules.json` class by class (Malaysian primaries first) and inject it; progress is MEASURED, never claimed: W-INSTALL-RULES prints `§INSTALL_COVERAGE model=<db> classes_defined=<k>/<n> elements_defined=<k>/<n> primary=<k>/<total values>` per POC model (n = the IFC classes the model holds). The film header's "CONSTRUCTION FULLY DEFINED" names the potential the POC exercise shows; the coverage line is an internal builder log only, never shown in a film (owner, 2026-12-09: *"No, don't worry about present measure. The potential is the POC exercise"*). POC draft 2026-12-09: 12 classes with values, 30 values (1 primary / 29 secondary).
**Order:** the JSON is filled by a research pass that reads each cited clause (the values are the documents', the session only transcribes and cites), reviewed by the owner before any injection; then extraction (1), then the needle (4), then the consumers (5).

### §7.1 GAPS — measured 2026-12-09 (owner: *"Measure gaps for the prompts/# to handle"*); the work list for the standards-based scripts, largest first
**Measured** over `bim-ootb viewer/rates/install_rules.json` (POC draft, 30 values, bim-ootb #3851) against the two POC models' `elements_meta`, with `_same_as` pointers resolved (IfcWallStandardCase -> IfcWall, IfcStairFlight -> IfcStair, IfcFurnishingElement -> IfcBuildingElementProxy — **the consumer and W-INSTALL-RULES must resolve `_same_as`; a naive read counts those classes empty**).
- **HHS Office** (`HHS_Office_Federated_extracted.db`): **10 / 19 classes, 2,057 / 6,880 elements (29.9 %) carry any value.**
- **GardenWorld warehouse** (`warehouse_gardenworld.db`): 3 / 3 classes, 26 / 26 elements — aisle clearance rules only, NO tolerance at all.
- **Sources:** 1 primary of 30 values (ADA 404.2.3); 6 Malaysian (UBBL via an OCR copy, secondary); 24 US. **No Malaysian tolerance value for any class.**
**G1 — nothing defined (by element count):** IfcMember 1,450 · IfcFlowFitting 1,381 · IfcFlowSegment 1,284 · IfcPlate 629 · IfcCovering 43 · IfcCurtainWall 33 · IfcSensorType 1 · IfcFlowInstrumentType 1 · IfcEnergyConversionDevice 1. (Members + fittings + segments + plates = 4,744 elements = 69 % of HHS.)
**G2 — half defined:** no TOLERANCE: IfcFlowTerminal 725 (1 clearance, its class fit unproven), IfcBuildingElementProxy 665 / racks 11 (aisle rules only), IfcDoor 133, IfcRailing 14 · no CLEARANCE: IfcColumn 257, IfcWallStandardCase 148 / IfcWall 12, IfcSlab 83 (+4 warehouse).
**G3 — source quality:** replace the secondary / US values with Malaysian primaries; documents NOT readable online on 2026-12-09: UBBL 1984 gazette text (JKR exam portal timed out), MS 1184:2014 + Amd 1:2017 (paywall), MS IEC 60364 / MS 1936 (paywall), Electricity Regulations 1994 reg. 37 (Suruhanjaya Tenaga PDF HTTP 400), JKR Standard Specification for Building Works Section D (404 / not renderable), CIDB CIS 7 QLASSIC; international unopened: ISO 4463, BS 5606, ISO 1803, EN 15620, ANSI MH16.1, AISC 303 (403).
**G4 — mapping review:** the draft's tolerance -> `Pset_Tolerance` field mapping (e.g. plumb -> VerticalOrthogonality, elevation -> VerticalTolerance) carries `_map_note`s; ACI 117 values cover cast-in-place concrete only (steel / precast / masonry of the same class not covered); UBBL quotes via OCR may be garbled (By-law 116 heading, 181).
**G5 — classes outside the IFC2x3-era names:** HHS uses IfcFlowSegment / IfcFlowFitting / IfcFlowTerminal (generic flow classes), so a rule must key on the class AND, where present, the type / PredefinedType (duct vs pipe) — the extractor's `discipline` column (ARC / MEP …) is the only split today.
**Next per gap (each a standards-based script, spec -> build -> W-INSTALL-RULES):** G1 by count (members, flow fittings + segments: SMACNA / MS for ductwork, plates) · G2 fill the missing half · G3 as documents become readable (owner copies welcome) · G4 owner-level review at the end of the POC · G5 the type split first (it decides G1's flow rows).

### §7.2 Owner decisions 2026-12-09 (later): Hospital as the IFC model · the rules as OUR CLIENT EXPORT STANDARD
**Owner (verbatim):** *"it is also a standard that our projects will advice clients to reach in their IFC exporting"* · *"can we use Hospital then?"*
**Hospital (measured):** `bim-ootb buildings/Hospital_extracted.db` (source `~/Downloads/Hospital 2.0.ifc`, FILE_SCHEMA IFC4) holds 63,415 elements with SPECIFIC IFC4 classes — IfcPipeSegment 14,452 · IfcPipeFitting 13,621 · IfcMember 7,127 · IfcDuctSegment 4,816 · IfcDuctFitting 4,740 · IfcPlate 2,211 · IfcBeam 1,970 · IfcFireSuppressionTerminal 1,354 · IfcWallStandardCase 1,310 · IfcLightFixture 1,272 · IfcValve 470 · IfcDoor 440 · IfcElectricAppliance 138 · IfcSwitchingDevice 113 … — so G5 (duct vs pipe) is solved by the class itself, and it is MEP-rich where tolerances / clearances matter most (valve access, panel working space, duct clearances). **Decision (coordinator, from the measurement):** Hospital = THE model for the install-rules POC (rules, injection, coverage, the client standard, the film's IFC beat at HQ / desktop). **The phone walk stays HHS Office:** Hospital is 13.5 M vertices / 2.1-2.64 GB heap on desktop (`docs/BrowserScaleBenchmark.md` row Hospital), a phone tab ~0.6 GB holds ~4 M vertices whole-model — Hospital reaches the phone only through SCOPE MODE (`prompts/MOBILE_PERF.md` "SCOPE MODE", step 1 = measure only, not built). §7.1's gaps are re-measured on Hospital before the next script.
**The client export standard:** the same `install_rules.json` is what our projects ADVISE CLIENTS to export in their IFC. It is published as an **IDS** (buildingSMART Information Delivery Specification, the standard for "what an IFC delivery must contain"): one IDS file generated from install_rules.json (per IFC class: the required `Pset_Tolerance` fields, the RESERVATION clearance zones, `Pset_ConstructionOccurence` / `Pset_InstallationOccurrence`), versioned with it, so a client's export is CHECKED, not read by eye — IfcOpenShell's `ifctester` checks an IFC against an IDS (NOT installed here today: `ModuleNotFoundError: ifctester`; installed into its own venv outside the repos on the build's go). The check report lists per class what the client's file carries vs the standard; our defaults (§7 rule 3) fill only what the client did not deliver, marked as defaults. **Witness W-CLIENT-IDS:** the generated IDS validates against the IDS schema; Hospital checked against it -> the report's per-class counts == an independent count over the IFC (IfcOpenShell); a client file WITH a tolerance pset -> that requirement PASSES and no default is written for it. Mutant `idsDropsClass` -> the report's population shrinks -> FAIL. Lane note: bim-compiler `prompts/BUILDINGSMART_IFC_CERTIFICATION.md` is the certification lane — this IDS is our delivery standard, not a certification claim.
