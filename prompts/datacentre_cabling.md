# ⚠ DO NOT REMOVE — SCOPE: data-centre cabling, from the engineer's cable list to worksheets, and from trays in the model to routes and lengths. The project's files are PRIVATE: counts only here, no names, no lists. Read the log after every run. Honour this block until every part is ✅ or ⛔.

## ▶ START HERE, state at 2027-01-02 morning (rewrite this block in place at each close, never stack). "resume cabling" = "resume JASAD"
**WHO:** the JASAD session has this lane and its film since 2027-01-01 18:50 (owner: *"yes, and see to the Cabling Film."*). There is no cabling session any more.
**THE MAIN TASK** (owner, 2027-01-01: *"Set the Datacenter cabling walker to ERP as main task instead"*): one thread, joints → a run followed through the trays → route and length → a project line → the contractor's order, his day sheet, his receipt → the Dashboard. **Every piece of it is built.** Section per piece: B2 to B6 (walker, elements), B7.3 to B7.5 (ordering, the push), B7.6 (from a line back to the cable), B7.7 (Dashboard), B7.8 (day sheet), B7.9 (receipt taken back), B7.10 (the plugin's pack).

**bim-ootb: every piece is on main AND live** (main 9a90e2c3a, each read back from the site):
| Work | Pull request |
|---|---|
| walker, cables as elements · ordering step by step, the push to iDempiere · the panel's two mends · Zoom Across from an ERP line, Work Received | #4488 to #4491 |
| the Cabling panel never stands over the tool tray (W-CABLE-WALKER W13); W12 green (its red was the test's own click) | #4493 |
| Work Order Day Sheet; a vendor receipt reversed or voided | #4495 |
| the Dashboard shows this browser's own ERP and says whose data it is (B7.11, the old point 1b) | #4499 |
| the day sheet's rows carry legacy's own values; W-LF-SHELL M4 green again (B7.12) | #4505 |
| Viewer: Settings and the rate editor scroll, a panel no longer covers the menu, Escape closes the panel used last, a local file asks the network for nothing (faults of film rehearsal 1) | #4507 |
| The faults of film rehearsal 2: Generate PO's answer links to the order it made (every process) · the CAPEX Dashboard plugin is offered by name · the menu's Plugin Manager opens the console · a project's name in the Dashboard's lists opens its page · a report says its row count, 0 too · a cabling Project Order's Note holds no element ids. The Project Line tab at Line Level Task is NOT a fault: legacy's dictionary hides it (AD_Tab 797, `@ProjectLineLevel@=P`) | #4513 (issue #4512), live 2027-01-02, main 285e53312 |
**The real iDempiere (the pilot) holds the day sheet now:** pack 13.1.3, taken in by iDempiere's own Pack In on 2027-01-01 22:58 (`§PACKIN_PILOT_VERDICT verdict=PASS roles=11`, the two test roles kept closed; snapshot before it: `idempiere_pilot_20270101_225719.dump`). The parity gate after it: `new=[]`. The pack and its script are on master with this file (`iDempiereOOTB/org.idempiere.bimootb/`); not released as a plugin version yet.

**DO NEXT, in this order:**
1. **The film is built, as TWO drafts, both with the owner** (below, FILM). Left: his word on each, then he posts them; their scripts are on the local branch `film/cabling-part-one` (bim-compiler, tree `/tmp/wt-bc-filmcabling`, commits ec7d7849c and dea37cba5), to be pushed and merged at the close.
2. Planning many lines for a day at once (B7.8, last point): an Info Window and one class.
3. The Viewer's push from a page against a site with pack 13.1.2 (B7.10), then the plugin's release with 13.1.2 and 13.1.3.
4. A closed order leaves Committed and Work Received (Dashboard desk [15d25c5]) · a vendor invoice's reversal (parity desk [0b60ece]).
5. Small: a whole step gone from the list leaves its lines in iDempiere without a word (`viewer/erp_rest_push.js`) · a browser that already holds the day sheet's first rows keeps them (the overlay only adds) · eight pilot witnesses may count another document's rows as W-COMMITMENT-PARITY did (B7 list of the close before: inventory_diff, costing_sweep, post_matchpo_diff, post_invoice_diff, post_matchinv_diff, post_creditmemo_diff, post_movement_diff, order_paysched_diff).
6. Part C, laying a conduit or tray (not started). The owner has not tried the walker by hand.
7. One look on a real graphics card (the owner's word first).

**FILM. Two films, both built 2027-01-02 as drafts and sent to the owner's phone; nothing posted.** Owner that day, verbatim: *"At least do film in 2 parts. The BIM and ERP"* · on the rates and the contractor: *"Use std public rates by the locale you have set. This is a demo, so any sample will do"* (do not ask again) · asked whether scenes 1 to 4 may be taken on the graphics card: *"Yes"* (that take only).
| Film | Cut | Length | Checks | Shows |
|---|---|---|---|---|
| Part 1, the BIM | `~/Videos/_drafts/Cabling_part_1_BIM_EN_v3/` | 174.7 s | `§FILM_CHECKS PASS not_passed=0`; private-name scan 0 hits over 175 frames, a planted name found | Modeller: about 21,000 trays and fittings, 1,944 networks, 669 joints · one trial cable 59.9 m (list 60), all 325, 151 followed, one crossing question · the Viewer's Cabling discipline · cost USD 836,062.50 · ends on the "› ERP" press, 1,571 lines. Taken on the graphics card, headless, one browser |
| Part 2, the ERP | `~/Videos/_drafts/Cabling_part_2_ERP_EN_v3/` | 203.5 s | `§FILM_CHECKS PASS not_passed=0`; scan 0 hits over 204 frames | Project Order, 5 phases · Generate PO, its link, work order 800003 (1,571 lines, USD 836,062.50) · Complete chosen · a Request plans one line · day sheet 504 m, done 0 · receipt of 200 · Dashboard filtered to the project, Cost tab (USD 300.00 received) · ends on the day sheet: done 200, left 304, 39.68 %. No graphics card |
- **Rates:** the locale's pack `rsmeans2024_us` holds NO rate for the five cabling steps. Samples, typed in the app's own rate editor off camera and set as the purchase prices of the five step products (vendor Tree Farm Inc., price list "Purchase 2003"): cutting 1.5 and pulling 6 per metre, termination 45, testing internal 30, testing IOW 60, USD. Both films say on a card that the rates are samples.
- **Seen in the takes, not mended, each worth a look:** the cost and the order take the engineer's list quantities for all 325 cables, the 174 not followed too: the walked lengths do not feed them · the trial cable was accepted at 59.9 m and its saved route reads 49.7 m after the crossing answers; the app does not say an accepted route changed · the Project Order's "BIM Model" field shows an address that carries the model's file name (kept out of frame; any user of the window sees it) · the day sheet's report is titled "Work Order Day Sheet - Copy Record" · the Dashboard tile says "0% of ordered" after USD 300.00 received · the project is marked Red, "At risk", because the list's dates are past · each take logged page-load 404s, their addresses not captured.
- **Weak for a first-time viewer (the builder's own reading):** the crossing close-up is busy; panel and ERP text is small on a phone; the rate editor shows raw JSON; the prices that make the order work are set off camera.
**THE FILM'S STORY** (owner, 2027-01-01, verbatim): *"Probable narrative of film, 'In a data centre, we can plan out the missing joints and then the cabling thru these walkers... they can be checked how much the cost and linked to an ERP to get it's phases in a Project Order and issue work orders to contractors . All work can be monitored thru a Dashboard (based on CapexUAT)'"*. So six scenes: the joints walked · the cables walked · what it costs · the Project Order with its phases · work orders to the contractors · the Dashboard (the one of the CAPEX UAT).
**Rehearsed on the LIVE site without pictures, in the film's order** (sections FILM REHEARSAL 1 and 2 at the end of this file; script `scripts/film_cabling/rehearse.js`; only the neutral copy of the model, 0 private words in it):
| Scene | Rehearsal | What it said |
|---|---|---|
| 1 joints walked | ran | 669 joints found; the largest network 6,695 of 21,008 trays |
| 2 cables walked | ran | 151 of 325 cables followed, kept, saved for the Viewer |
| 3 the cost | ran | "rate not set": no rate is made up |
| 4 Project Order | ran | 5 phases, 1,571 lines, "contract USD 0" |
| 5 work orders, the day sheet | ran | Generate PO refuses a product without a purchase list price ("ProductNotOnPriceList", as iDempiere does); with one: ONE order of 1,571 lines, a draft. The day sheet is empty until the order is completed, then 504 m for cable 1 |
| 6 the Dashboard | ran | 200 of 504 m received; the Dashboard says "This browser's own ERP data, as it was when this page opened.", Work Received 200.00 (of the REHEARSAL price 1.00); the day sheet after it: done 200, left 304, 39.68 % |
All six in ONE browser profile, in order, on live 9a90e2c3a: 81 steps, 3 stopped (the Dashboard before its plugin was installed). The contractor and the price 1.00 of that run are REHEARSAL VALUES, never the film's.
**Before the script, in this order (ALL DONE 2027-01-02; kept for what was decided):** (a) ✅ the Viewer faults of rehearsal 1 are mended and live (#4507); (b) ✅ **the seven app faults of rehearsal 2** (live, #4513; the day sheet's "no reason" stays as legacy has it: a row count only) (its list "What must be mended before filming"): the Project Order shows no line count and no Project Line tab, and its Note holds 325 element ids (look at legacy's Project window first: the twin rule decides) · the CAPEX Dashboard plugin is not offered and "Plugin Manager" answers "Not available" · Generate PO's result has no link to the order it made · a draft order gives an empty day sheet without a reason · the Dashboard's Projects list opens no project. The film agent's advice, taken: set-up (contractors, prices, the plugin) is off camera; the Dashboard's Project filter is tried first, so that the demo projects' millions do not stand beside the cabling project; the film ENDS on the day sheet (done, left, percent), not on the Dashboard; (c) **for a REHEARSAL nothing is asked of the owner** (owner, 2027-01-02, verbatim: *"Use standard defaults just for rehearsal for everything that is not specified."*): a vendor of the shipped data, the price 1.00, the shipped contact, each named in the rehearsal's section as a rehearsal value; ✅ **for the FILM he answered (above): the locale's public rates, any sample; it was: the rates of the five steps** (Cutting and Pulling per metre; Termination, Testing internal, Testing IOW each), and the contractor's name for the order, OR his word that the film says "rate not set" and shows no money; (d) decided here, details: the trial cable is one whose list length and walked length agree; the crossing questions are shown being asked, one is answered, and the last card says the crossings were not checked on site; element ids and the list's dates are kept out of frame.
Then ONE agent builds it, `model: "sonnet"` (his word for this film), form of "The Gap Map" (`scripts/film_revit_gap_map/`, rules `prompts/FILM_NARRATION.md`), every number read from the run, a last card of what is not done. He watches it before it is posted.
**Answered by the owner, 2027-01-01:** *"fill the gaps first, yes we can show the datacentre model without any specific label other than 'Data Centre'"* and *"If possible make the joints as a walker feature, and then the film can show it in action also"*. So: pieces 2 to 4 and the small part of 5 come first; the film may show the private model, its ONLY label "Data Centre" (no file name, project, panel tag or client on screen, in the voice or in the guide); the joint walker plays on the screen, joint by joint.
**Owner on the sequence, 2027-01-01, verbatim:** *"The sequence can be to load DC in Modeller first to walk the gaps, then saved as copy DB to open in Viewer to look at the new Cabling discipline and issue Project Order."*

**The private files** (`DataCentre.db`, `_named`, `_cabled`): made again 2027-01-01 with `tools/cabling/cabling_db.py`, every table equal to the good copy; the old ones in `~/.cache/cabling/2027-01-01_c/real/old/`. W-CABLE-READ on the real file: 46 of 46.
**Folders:** this session's logs `~/.cache/jasad_2027c/` (`daypack/`, `daypack-pilot/`, `film_cabling/`, `dash/`, `sheet/`); the cabling session's `~/.cache/cabling/2027-01-01_c/`.
**The private set's three-letter folder code in public: DECIDED, it stays** (owner, 2027-01-02, asked whether to sweep it from both public repos, verbatim: *"Leave it"*). It stands on 27 lines of this file and in ten prompt files on master since July 2026, and in two tracked paths of bim-ootb. Not to be raised again. The film's rule is another matter and stands: on screen, in the voice and in the guide the model's ONLY label is "Data Centre".


**Traps met on 2027-01-01:**
- `center_*` is the placement ORIGIN. Two Viewer filters took it for the middle and hid real trays; whatever reads a place from it must add `element_box_offset`.
- A browser test under a tight CPU cap (250 %) fails on time, not on truth: "arrived=false" in W-CABLE-READ; 700 % = 93 of 93.
- The dictionary's gate counts a wrapper called with a query written inside the call as a new database handle: give the text a name first.
- Editing `viewer/` moves lines: `node scripts/gen_app_surface.js` before the CI list, or its appdef step fails.
- The pilot iDempiere is DOWN by default: `docker start postgres`, `~/idempiere-pilot/start.sh`, wait for `:8088/webui/` = 200, then 10 s. Stop both after.
- A change of `erp/model_*.js` needs the pilot UP: `bump.js` runs the parity tests against it (about 10 min) and blocks without it. `gen_manifest.js --write` refreshes codes WITHOUT that gate: do not take its PASS for the gate's.
- Parity tests sample the pilot's NEWEST documents. Snapshot before an oracle run, restore after (`scripts/bridge/pilot/snapshot.sh`), or they turn red on our test documents. The pilot stands at snapshot `idempiere_pilot_20270101_151751`; before `cabling_push_legacy.js` apply `ws_bimootb_project_header.sql` and `ws_cabling_genpo.sql` and restart it (web-service types are cached).
- A page test that reads values needs no pictures: `witness_kit/no_drawing.js`. W-CABLE-READ on the real file: no verdict in 10 minutes, 46 of 46 in 37 s with it.
- After a squash merge the next branch "conflicts" with main although nothing differs: check that main's tree equals the merged branch's tree, then `git merge -s ours origin/main`.
- `bump.js` blocks an ERP model change that differs from legacy. It was right on 2027-01-01 (W-COMMITMENT-PARITY). Never `--no-parity` past a figure.
- **`flock <lock> <command>` hands the lock to every child.** The pack-in script restarted the pilot under the pilot lock: the server kept the lock and every bridge job waited for ever (2027-01-01). `flock -o`, and a script that starts a server closes the lock first (`packin_pilot_poc.sh` does).
- Pack In of a process fills the access of EVERY role not marked Manual: the two test roles without access are marked Manual for the pack and set back (in the script).
- `oracle_legacy_shell.js` written straight over `legacy_shell.json` loses `panels` and `menuEntityType`: record to another file and carry both over (the block at the end of B7.12).
- Generate PO from Project refuses a product with a Purchasing-tab price alone ("ProductNotOnPriceList"): it wants a price on a purchase price list.

## SPEC of 2026-12-31 (nothing below is built; the study of July follows it unchanged)
**Owner, 2026-12-31, verbatim:** *"The DC project will want ie a 4D/5D schedule that can assign resources with individual worksheets"* · *"Datacenter cabling can be spec'd first. The worksheets can be along C_Order (isSoTrx='N') 'purchase' work order to contractor, under a Project Order so as to be consistent."*
**So:** A = worksheets (this needs no tray and no route) · B = the joint walker · C = lay a conduit or tray · D = lengths against the engineer's own. Order A, B, C, D. Laws that bind: AD-LAYER (no window code) · TWIN (what legacy does) · JOB = REQUEST · NL (the app asks).

### A — WORKSHEETS
**Issue.** The engineer keeps some 328 runs (22 medium voltage, 306 low voltage) in a workbook: per run its ends, cable, length, and the steps containment, cutting, pulling, termination, testing with their dates and "Done". Nobody can say from it who does what this week, what it costs, or where it stands in the model.
**The shape, all of it legacy's own tables:**
| Thing | Record | Why this one |
|---|---|---|
| the job as a whole | `C_Project`, the Project Order | as every BIM project here |
| a step (containment, cutting, pulling, termination, testing) | `C_ProjectPhase` | order, dates, planned and committed money add up by phase already |
| one run in one step | `C_ProjectLine`: service product of the step, planned quantity (metres for pulling and cutting, pieces for termination and testing), description = the run's tag and ends | carries `C_OrderPO_ID`: a line once ordered is not ordered again (`ProjectGenPO.java`, "Line was ordered previously") |
| **the worksheet** | **`C_Order`, `IsSOTrx='N'`, `C_Project_ID` set, `C_BPartner_ID` = the contractor**; one line a run | the owner's word; committed cost = the sum of these order lines (corrected 2027-01-01, §A0 RESULT: legacy writes it nowhere) |
| who and when within it | `R_Request` on the order (`C_Order_ID`, `C_Project_ID`; its line by `AD_Table_ID` + `Record_ID`): status, dates, the person, evidence | JOB = REQUEST: the order holds the business truth, the Request the work truth |
| done | receipt (`M_InOut`, vendor) against the order line: `QtyDelivered` | percent complete = delivered / ordered, not a typed figure |
| what it really cost | the contractor's invoice, matched | 5D: planned · committed · invoiced, as today |
**How it is made:** "Generate PO from Project" (`org.compiere.process.ProjectGenPO`, ported: `erp/processes/ProjectGenPO.js`), run for a phase. One order per contractor, because legacy groups by the product's vendor (`M_Product_PO`).
**Limits of that process, read from its source, not to be bent:** the contractor comes from the product, so two contractors for one step need two service products · it sets no phase or task on the order line (both columns exist, both hidden in the Purchase Order window) · no price in the list or on the product = an order line at 0: shown YELLOW, never filled in.
**Three kinds of purchase order will then stand on one project:** material, Variation Order (`viewer/vo_fold.js`, told by its Description today) and worksheet. They are told apart by the document type (a "Work Order" type on base type POO: data, not code), never by a text.
**From the workbook:** a reader that asks (which sheet, which column is what; it offers its guess, the person says yes) and writes nothing before a yes. Rows are double-spaced, some "ends" are stray numbers: such a row is listed as refused, with its reason. "Done" with no date stays without a date. The same list read again adds only what is new (key = run tag + step).
**The paper and the phone:** the day sheet = the lines of one worksheet for one day, printed (light-tier `/pdf`, `/xls`), and the same as a mission file (`viewer/mission_processor.js` takes a project's Requests today: built, WO-25 / 26). A mission task needs a place: a run whose ends are not found in the model goes on paper only and says so (about 4 in 10 runs had both ends named in July's study).
**4D / 5D:** a phase's dates and its lines' dates give the bars; the crews by trade stay as they are. Colour in the model comes after B, when a run has a route.
| Step | Proof (witness, real data where private, a made-up list of 12 runs in public) |
|---|---|
| A0 | **Oracle first, on the real iDempiere:** a service line ordered, received in part, invoiced: what do `QtyDelivered`, `CommittedAmt`, `InvoicedAmt` become? The spec follows the answer, not the other way round |
| A1 | the list read: runs, steps, refused rows add up to the workbook's rows; nothing written before yes; read twice = 0 added |
| A2 | Project Order with its phases and lines: sums by phase = the list's own sums; then Generate PO: one order a contractor, a second run adds 0; legacy given the same project makes the same orders |
| A3 | the day sheet: every line of the day once, none of another day; sheet = order lines, by value |
| A4 | a receipt of part of a line: percent complete, bar and money change, and go back when it is reversed |
**Found while reading, to use:** `C_OrderLine.S_ResourceAssignment_ID` and the Resource window (a named person or crew with a calendar) exist in legacy. Not used in A: the contractor is the resource. It is the way if the owner wants OUR own people on a calendar.

### A0 — THE ORACLE RUN (spec 2027-01-01, written before the run; result below it)
**Already answered by the parity lane, not run again** (owner, 2027-01-01: *"check with parity about PO from Project"*; `prompts/ERP_IDEMPIERE_UX_PARITY.md` §PROJ-PROCS-LEGACY, scenario SP1, 2026-11-16): Generate PO on the real iDempiere and on our side make the same orders, lines, write-back (`C_OrderPO_ID`) and log; the completed PO posts nothing; **it leaves `C_Project.CommittedAmt` as it was.** The CAPEX lane found the same and takes the contract figure from the completed orders (`docs/CapexDashboardGuide.md`).
**Issue left:** nobody has received a SERVICE line in part, invoiced the part, and taken both back, on a project's purchase order.
**Script:** `scripts/bridge/cabling_a0_legacy.js` against the pilot (:8088), writes through its WebServices only, reads by SQL. One project, one phase, one line (100 at 10); one PO on that project and phase. Expected, read from the Java before the run:
| Step | ordered / reserved / delivered / invoiced | from |
|---|---|---|
| S1 PO completed | 100 / 100 / 0 / 0 | `MOrder.reserveStock`: the line is reserved, stocked or not |
| S2 receipt of 40 | 100 / 60 / 40 / 0 | `MInOut.completeIt`, `MMatchPO.afterSave` |
| S3 invoice of the 40 | 100 / 60 / 40 / 40 | `MMatchPO` |
| S4 receipt of 70 where 60 are left | refused, nothing changed | `MMatchPO.beforeSave`, `VALIDATE_MATCHING_TO_ORDERED_QTY` = Y |
| S5 receipt of the 60 | 100 / 0 / 100 / 40 | as S2 |
| S6 S5 reversed · S7 the invoice reversed · S8 S2 reversed | 100 / 60 / 40 / 40 · 100 / 60 / 40 / 0 · 100 / 100 / 0 / 0 | reversal |
At every step `C_Project` and `C_ProjectPhase` `CommittedAmt`, `InvoicedAmt` are read: expected 0 throughout (`MInvoice.updateProjectInvoiceAmt` runs for sales invoices only). **Control, so that a 0 means something:** S9, a SALES invoice on the same project must move `InvoicedAmt`. Also read: stock, and `Fact_Acct` rows that carry the project.

**RESULT 2027-01-01: every quantity and amount as expected, 27 of 27, control included** (`build/erp/logs_cabling/a0_run1.log`; pilot snapshot taken first).
| Question | Answer of the real iDempiere |
|---|---|
| `QtyDelivered` of a service line received in part | yes: 40 of 100 received = 40, the rest stays reserved; back to 0 when the receipt is reversed. Percent complete = delivered / ordered **holds** |
| `CommittedAmt` on project, phase, project line | **stays 0** at every step: order, receipts, invoice, reversals |
| `InvoicedAmt` on project and line | **stays 0** for the contractor's invoice; a SALES invoice moved it 0 to 10 (the control) |
| more received than ordered (70 where 60 are left) | **refused**, nothing kept: "Total matched delivered qty > ordered qty". More metres pulled than ordered = the order line is raised first |
| stock | none moved |
| the books | at RECEIPT already: Dr Product Expense, Cr Not invoiced receipts, 400, **with project and phase on the row**; reversal undoes it. So the cost of work done, by phase, stands in `Fact_Acct` before any invoice |

### A0b — GENERATE PO, RUN AS THE MENU RUNS IT (owner, 2027-01-01: *"GeneratePO supposed to be run from Project Order menu. Check with legacy"*)
**Legacy's dictionary:** `Project Management > Generate PO from Project` (AD_Menu 402, process 225) is a **menu item, not a button**: no column, field or toolbar button of any window runs it. It asks Project (must), Project Phase, Project Line, Consolidate (Y). **Ours: the same item, folder and four questions**, walked on the real page; the phase list follows the project (7 of 7).
`scripts/bridge/cabling_genpo_menu_legacy.js` + `pilot/ws_cabling_genpo.sql`, 8 of 8:
| Case | Legacy |
|---|---|
| project without a **Sales Representative** | refused: "Fill mandatory fields: Sales Representative - SalesRep_ID" |
| project without a **Warehouse** | refused, although the login has one |
| no price list on the project, the vendor has one | order made, at the vendor's list price (42.75), **not** the project line's planned price (10) |
| no price list on either · no payment term on either | refused |
| one phase chosen | that phase's lines only; a second run adds nothing |
| the order line | carries **neither project nor phase** (the header has the project) |
**A real fault found and fixed on our side (bim-ootb branch `cabling/set-error-cleared`):** with no price list on the project, ours refused where legacy orders. Legacy forgets a column's "mandatory" error when a value is set later (`PO.java:972`), ours kept it. Parity's SP1 had a price list on its project, so it could not see this. Refusal texts now equal legacy's. W-PROJ-PROCS 100 of 100, mutant M35.

**WHAT THIS CHANGES IN THE SPEC (pieces 5 and 6; the table of A is read with these):**
1. **"Committed cost follows from it with no new code" was wrong.** Committed = the sum of the project's completed purchase-order lines, invoiced = the sum of its vendor invoices, both read from the documents (the CAPEX lane's way), never from `C_Project`.
2. **Money by phase cannot be read from the order lines Generate PO makes.** Two sources hold it: the project line (`C_OrderPO_ID` + phase), and `Fact_Acct` if the receipt line carries the phase. ⛔ none for the owner; the choice is made in piece 5, first with the project line.
3. **There is no link from an order line back to its project line** beyond order + product + description. One service product for many runs = the description (run tag) is the only key: it must be unique within an order.
4. **The project we create needs Sales Representative, Warehouse and payment term from birth,** else Generate PO makes nothing (the Hospital project in our seed has none of the first two).
5. **The price is the contractor's list or purchasing price, never the planned price:** without one the line is priced by the vendor's list or is 0 (YELLOW).

### B — THE JOINT WALKER (measured the same day; the scripts and logs are private, `~/.cache/rvt_bridge/runs/tray_links/`)
**Rule:** work from OPEN ENDS, not from boxes that touch (July's rule). Two ends join when they stand at one point, or face each other along one line, or their axes meet in front of both (a bend); each must be the other's best, and a tie is refused.
| Test | Result |
|---|---|
| ends of the 19,142 known joints face each other along the end's own axis | 99.8 % |
| 1,500 real parts taken out, reach 1 m: put back | 97 %; 99 % of what is proposed is right |
| on the 4,903 ends that are really open | 396 joints, 330 of them at the very same point; pieces 1,944 to 1,577, largest 2,134 to 3,441 of 21,008 parts |
**Not solved by it:** some 4,100 ends stay open. Next: an end that runs into the SIDE of a tray (a branch); then the July gate again (runs that can be followed, 8 of 119).
**Law:** an inferred joint is a proposal, YELLOW, with its rule and distance; a cable length that uses one says so. Never bridge further to make the number look better.
**In a `.rvt`:** our reader already states what a conduit or tray joins (a public Revit 2025 sample: 415 of 530 conduits, 58 joints to panels).

### B2 — THE JOINT WALKER AS A TOOL OF OURS (spec 2027-01-01, written before the code)
**Issue.** The rule of B lives in a private script nobody else can run, it does not see a tray that runs into the SIDE of another, and nothing shows it working.
**Prior art looked for:** our own (`common/room_graph.js` unions, `modeller/cross_edges.js` face touch: boxes, which §AUTHORED_VS_DERIVED showed wrong for trays; `viewer/routewalker.js`: lays routes, joins nothing). `code-facts about cable tray` / `port joint`: nothing.
**The module:** `common/joint_walk.js`, pure (no page, no database, no clock). `JointWalk.walk({ends, joints, sides}, {reach_m})`:
- `ends` `{id, part, p:[x,y,z] metres, o:[dx,dy,dz] unit, pointing out of the part}` · `joints` `[idA, idB]` as the model states them · `sides` the straight parts' boxes `{part, c, ax:[3 unit axes, the third along the run], h:[3 half sizes]}`.
- It visits each open end once and says what it did: `steps[]` = `{end, rule, to, part, distance_m, at}`; rule = `touch`, `straight`, `bend` (B's three, figures unchanged), `side` (new), or `none` / `tie` / `not_mutual`. **The steps are what the screen plays**, so picture and result cannot differ.
- `side`: only an end that got none of the three AND is not in a tie. Its line, going forward, enters the long face of one straight part (never its end face) within its OWN reach (2 cm, measured below), across it (not along it); the nearest face wins, a second within a fifth = a tie, refused.
- Result: `joined[]` (each `inferred: true`), `left[]` with the reason, pieces before and after. Nothing is written.
**Proof, `common/tests/witness_joint_walk.js`** (public model, numbers only as fixture) and the same script outside the repository on the private one, counts only:
| Claim | Test that can fail |
|---|---|
| the three rules are B's | the private model gives B's table again: 1,138 of 1,177 put back, 12 wrong, 396 joined at reach 1 m |
| `side` finds a branch | take real tees OUT, close the straight way through as one straight part: is the branch's end put back on that part? |
| `side` does not invent | the ends of the parts taken out (their true partner is another END): how many go to a side instead = wrong |
| it can say nothing was judged | no open end: `INCONCLUSIVE`, never PASS |
Red control: an end axis turned round must make the figures fall.

**RESULT 2027-01-01, private model (counts only; `jw_test.js`, `test_dc.log`, `chance_fine.log` in the private folder):**
| Question | Answer |
|---|---|
| is it B's rule | yes, all six rows of B's table equal to the figure, on the same 1,500 parts: reach 1 m 1,138 of 1,177 put back, 12 wrong, 396 joined |
| does `side` find a branch | 600 real tees taken out: 97 to 99 % of the branches put back on the right part, none on another part |
| does `side` take an end that belongs elsewhere | 7 of 3,000 at 1 m |
| **how far may `side` reach** | **2 cm, not 1 m.** Asked of the 38,284 ends whose true partner is stated, a side is met by mere chance within 1 m in 6.8 %, within 2 cm in 0.04 % (16). Of the open ends 4.2 % (206) meet one within 2 cm: about 2 of them chance. From 2 cm to 1 m the open ends gain 3.1 points, chance alone 6.8: nothing found there can be trusted |
A first figure "largest piece 9,063 parts" (side reach 1 m) was such false joining: never quote it.
**RESULT 2, the cuts that were left, same day.** With the rules above 21 of 153 runs still stopped, at six places; in most the two parts faced each other on one line but were **pushed into each other** by 4 to 59 mm, so neither was in front of the other. New rule `overlap`, up to 20 cm: 3.65 % of the open ends have such a partner, 0.06 % by chance. And a `bend` may have one end standing on the corner itself. Parts put back unchanged (97.0 %, 6 wrong). Now: 669 ends joined, pieces 1,944 to 1,323, largest 2,134 to 6,695 parts.
**Witness** `common/tests/witness_joint_walk.js` (W-JOINT-WALK) 10 of 10 on the public fixture (3,566 sprinkler parts of the Hospital), 10 of 10 on the private model; `JW_BREAK=notie`, `sidefar` and ends turned round are caught. On the public one 1 part in 5 within reach is not put back: both its neighbours point the same way (a turn back on itself).
**Traps:** ends rounded to 0.01 mm give 394 joins instead of 396: full precision for a judgement. In newer Revit exports (`Ifc4_Revit_MEP`) the end's own axis does NOT point out of its part (50 %): the reader prints `axis_out`, and below 99 % the walk may not be used on that file as it stands.

### B3 — THE CABLING WALKER: one route on trial, then all (owner, 2027-01-01)
**Owner, verbatim:** *"will the cabling be from starting panel to ending panel? How should it be managed? As a walker too i presume for cabling discipline, where there maybe settings the user need to put to the properties of such cabling layout."* · *"Or it is a trial for a route, and then user confirms to more or all routes?"* Answer given him, and the spec unless he corrects it: yes to all three.
1. **Joints** (B2) walked and shown first: proposals, YELLOW.
2. **One cable on trial, panel to panel.** From and to come from the engineer's list, so the app OFFERS the cable (NL law: a known code is never typed). Panel, nearest tray, along the trays, panel. Shown: the route, its length, the engineer's beside it, the inferred joints it uses.
3. **The app asks:** "Is this right?" yes = "Walk all the others with the same settings?" · no = change a setting, the same cable again.
3b. **Where trays stop and many routes would cross** (§B4 RESULT, the long detours), the app asks once: "Do the cables cross here?" Only a yes makes the crossing.
4. **All:** X of N followed; every other one listed with its reason (end not named, end not in the model, panel too far from a tray, a gap). A gap is never bridged to make a route.
**Settings** (one set a building, shown before the trial, kept with the result so a length can be explained):
| Setting | Start value | From |
|---|---|---|
| gap a joint may close | 1 m | B: 97 % put back, 99 % right |
| panel to its tray | 2 m | §RUN_READY: 87 % of panels within it |
| slack | 5 %, always shown apart | §SLACK |
| a branch into the side of a tray | on, 2 cm | B2 RESULT |
| which trays carry which cable | not asked: nothing in the model states it yet | later |

### B4 — ONE CABLE FOLLOWED, PANEL TO PANEL (spec 2027-01-01, written before the code; piece 3 and the route half of piece 4)
**Issue.** In July 8 of 119 runs could be followed, because the trays were in 1,944 pieces. Nobody knows what the joined trays give, nor how long such a route is beside the engineer's figure.
**The module:** `common/cable_route.js`, pure. `build(model, walked)` makes the net from the model's joints and the walker's; `follow(net, fromBox, toBox, settings)` gives one route; `followAll(net, runs, settings)` gives X of N.
**The net is in real metres, nothing weighted** (§NEXT_SESSION: the room path printed a weighted cost as metres): along a straight part = its length; through a bend = the arc between its two ends; through a tee = by its middle; over a joint = its own distance; a branch = from the face to the middle of the run, then along the run from that point, not from its end.
**Panel to tray:** every straight part whose middle line passes within the setting (2 m) of the panel's box may take the cable, at its nearest point; the drop's length is counted and shown apart. Shortest whole route wins.
**Answer for a run:** `{metres, tray_m, drops_m, joints_m, inferred: n, points, parts}` or why not: `from_not_in_model` · `to_not_in_model` · `no_tray_near_from` / `_to` (with the distance of the nearest) · `gap` (the two pieces, and how near they come to each other).
**Never:** bridge a gap, or take a panel's place from its name.
| Claim | Test that can fail |
|---|---|
| a length is the length | on a hand-made net each part's contribution is known by arithmetic; on the public model the route between two ends of one piece = the sum of its points' distances, never shorter than the straight line |
| a route uses only what is joined | every step of a route is one part, one stated joint or one inferred joint; a joint taken out of it makes the answer another route or `gap` |
| the private model | X of N, the reasons add up to N, and each length beside the engineer's |

**RESULT, the engineer's list against the joined trays, 2027-01-01 (counts only; `all.js`, `all.log`, `calib.js` in the private folder):**
| | |
|---|---|
| rows that are runs | 325 (11 more refused: an end blank or a number) |
| both panels in the model | 151; 126 lack the first, 48 the second (the plant that is not modelled, §CS_JOIN_MEASURED) |
| **followed** | **151 of 151 with the walker, 60 of them over an inferred joint; 131 of 151 with the stated joints alone** |
| panel to its tray | **3 m, not 2 m:** at 2 m cables go the long way round (route longer than the engineer's by up to 26 m at the tenth percentile; 11 m at 3 m) |
| lengths, 150 runs | engineer 7,892 m, route 6,952 m. He is longer by a nearly fixed amount, **7.6 m a run** at the middle, also where two panels stand side by side |
| how near, with the OTHER half's 7.6 m added | typical miss 3.3 m, 49 % within a tenth, 72 % within a fifth; a square line between the panels without trays: 10.3 m, 29 %, 48 % |
| still more than 10 m off | 32 runs, 17 of them longer than his. The largest group: panels of one room (two lines of it) whose route goes some 40 m round: a crossing the trays do not show there, see below |
**The long detours, found the same day (`detour.js`, a diagnosis, no rule):** 17 runs are longer than the engineer's by more than 10 m. Let every open end step to any tray within 2 m, and 14 of the 17 fall back to his length. They all want to cross in ONE area, on both floors: the trays stop there and go on 0.8 to 2 m farther. At that distance a side is met by chance in 6.8 % of cases (§B2), so **it must not become a rule.** It is a question for a person, asked once, where the trays stop: "The trays stop here, 1.5 m apart. Do the cables cross?" yes = a crossing CONFIRMED by that person, kept with the name and the day, its metres shown apart. Three runs stay too long also then (two to one named room's panel, one between two house panels).
**July's "8 of 119" counted the ONE nearest tray of each panel; this takes any tray within the setting.** So part of the gain is that, part the walker (131 to 151).
**The 7.6 m is a finding, not a rule of ours** (§SLACK): what he leaves at each panel. It becomes a setting "left at each end", start 0; the app says "his lengths are usually 7.6 m longer, shall I add 3.8 m at each end?" and a person answers.
**A bracket in an end's name names the thing the cable goes to** ("panel (chiller)"): looked for, never dropped; the July reading dropped it and had 2 wrong ends.
**Trap:** each extracted DB has its own origin, table `site_normalization` (world = DB + offset). Panels and trays taken from two files: apply both, or nothing is near anything.
**Witness** `common/tests/witness_cable_route.js` (W-CABLE-ROUTE) 10 of 10; metres measured again from the points, and searched a second way; `CR_BREAK=bridge`, `face` and metres 5 % short are caught.

### B5 — THE WALKER ON THE SCREEN (spec 2027-01-01)
**Issue.** The walker works, and nobody can see it.
**Where** (owner, 2027-01-01: *"Walker supposed to be in the Modeller, not Viewer?"* · *"I stopped other session so you have free rein. Proceed. You may use Opus agents if you deem fit."*): it WALKS in the Modeller; the Viewer READS the result (Find panel, §FIND_PANEL_CABLE).
**B5.1 One file.** `tools/cabling/cabling_db.py` makes it from the trays' file, its IFC, the panels' file and the list. Tables, all in the file's own frame:
| Table | Holds |
|---|---|
| `port_elements` (as the extractor declares it, + `dir_x, dir_y, dir_z`) | the ends: place, and the way each points out of its part |
| `port_connections` | the joints the model states |
| `port_boxes` `(element_guid, c, u, v, w, hu, hv, hw)` | the straight parts' boxes, `w` along the run |
| `cable_runs` `(run_id, label_from, label_to, from_guid, to_guid, length_m)` | the list; `length_m` = the engineer's |
| `cable_panels` `(element_guid, minX .. maxZ)` | the panels' boxes, a plain table (the page never asks its sqlite for an rtree) |
| `cable_routes` `(run_id, metres, tray_m, drops_m, joints_m, inferred, confirmed, why, gap_m, points)` | **the result**, written by the Modeller; `points` = JSON `[[x,y,z],...]`; a run not followed has `why` and no metres |
| `cable_settings` `(key, value)` | the settings the walk was made with |
`--neutral` = the film's copy: elements Tray / Tray fitting / Panel n, runs numbered, storeys numbered, no material, no offset. Checked by reading every text column. Made: `DataCentre.db` (neutral), `DataCentre_named.db`, private folder.
**B5.2 The Modeller opens it.** A `.db` without a wall or a column never got its own editable copy (a fault of its own: the `.ifc` open had the rule, the `.db` open had not), and a file's services were drawn for raw files only. Both: one line each in `str_walker_outliner.js`; a file with `port_boxes` shows its services through `file_services.js`. Measured: 21,009 trays in their real shapes + 124 panels (10.6 million triangles) in 8 s.
**B5.3 The model part,** `common/cabling_model.js`, pure: `read(db)`, `walk(model, settings, confirmed)`, `follow`, `usual(...)` (what the engineer's lengths add, the middle of them), `crossing(...)` (the next place to ask about), `write(db, result)`.
**B5.4 The screen,** `modeller/cable_walker.js`, one row "Cabling" in the Walk list when the file has `port_boxes`:
1. settings (B3) · **Walk the joints**: the largest network lit, each joint found a spark in the colour of its rule, the network growing as it is joined; counts beside it
2. one cable offered, its trays lit, its metres beside the engineer's · "Is this right?" Yes / No / Another
3. "Walk all the others with the same settings?" · X of N, the rest by reason
4. if his lengths are longer by a steady amount: "Add n m at each end?" · where many cables go the long way round and a crossing would bring them to his length: "Do the cables cross here?" (shown, one place at a time)
5. the result = ONE step in the edit log (anchor rows with `_cable`, as `_evidence` has it), undone by one Undo · **Save for the Viewer** = the opened file + `cable_routes` + `cable_settings`
**B5.5 The Viewer,** read only: `{Storey | Type | Path | Cable}` when `cable_routes` has rows; the cables by panel; one picked = lit, metres beside the engineer's, what was inferred or confirmed; no rows = no button.
**Proof:** model part on a made-up file and on the private one; the page driven by real clicks, what is drawn and said = what the module returned, by value; one Undo takes it back; the saved file read by the Viewer gives the same metres; no `port_boxes` = no row. Red controls in each.

### B6 — CABLES AS ELEMENTS, SO THAT FIND CAN ORDER THEM (spec 2027-01-01, rewritten the same day before the code; the first plan is corrected in two points, marked ⚑)
**Issue.** The Viewer orders what it can select: elements of a discipline, class or storey. A walked cable is a row of `cable_routes`, no element, so it cannot be ordered.
**Read first (bim-ootb at `cabling/joint-walk`):** Find prices a selection with `_selectionPriced` (`viewer/nf_highlight_cost.js:455`) and folds it with `ProjFold.foldProjectOrder` (`viewer/proj_fold.js:214`), a line per class and 4D task.
⚑ **A length is taken as the longest side of the element's box** (`MAX(bbox_x,bbox_y,bbox_z)`, 7 readers). For a cable that turns corners that is not its length. So an element must be able to STATE its length.
⚑ **Every run of the list becomes an element, not only the followed ones.** 174 of 325 have no route; the list is the truth and they are ordered too (rule under the pieces' table). A run not followed = an element without a shape, as many elements are today (Duplex: 1,193 named, 1,140 drawn).
**B6.1 What `write()` of `common/cabling_model.js` adds to the saved copy, per run of the list** (written again = replaced, nothing twice):
| Row | Holds |
|---|---|
| `elements_meta` | guid `cable_` + the run id, url-encoded (no blank, no comma: the project's Note is a comma list of guids) · `IfcCableSegment` · discipline `CABLE` · name `Cable <run>` · storey = its first panel's, else its last panel's, else none |
| `element_pset_common` (the table as the extractors declare it) | `Qto_CableSegmentBaseQuantities` / `Length`, IFC's own name for it: **the engineer's figure where he gave one, else the walked metres** (`told()`: way + what is left at the panels, slack apart); `source` = `list` or `walked`. Neither = no row, and the cable is named as without a length |
| same table, pset `BIMOOTB_Cable` | `Walked` (metres), `Inferred`, `Confirmed`, `Why` (not followed), `Width` = `drawing` |
| `element_transforms`, `element_instances`, the file's own geometry table | followed runs only: a pipe along `points`, box = the pipe's. **Its thickness is a drawing width**, no size: the walk does not know the diameter |
**B6.2 One owner of "the length of an element":** `common/provisional_totals.js`'s neighbour `common/stated_length.js`: with no `Qto_CableSegmentBaseQuantities` / `Length` row in the file it gives back the very text used today, so every other building's SQL and totals stay as they are, to the byte. All readers of a length go through it: `nf_highlight_cost.js`, `proj_order_state.js`, `edit_delta.js`, `analysis_sidecar.js`, `boq_charts.html`, `main.js`, `schedule_author.js`, `mep_report.html`, `capex/tools/fold_inputs.js` (`mep_qto_populate.js`: an offline tool, listed, left). A stated element without a box is counted too.
**B6.3 The discipline:** code `CABLE`, shown "Cabling", a colour of its own. `IfcCableSegment` is billed per M. **No rate pack states a price for a cable: rate not set**, said as such (the civil precedent: `civilPricing`, rate null = `unpriced`), never 0 in silence, never filled in by us.
| Claim | Test that can fail |
|---|---|
| W-CABLING-MODEL | the saved file's elements = the list's runs, lengths by value with their source; written twice = the same rows; shape only where followed, its box round its points |
| W-STATED-LENGTH | a file without the rows: each reader's SQL text and totals unchanged (Duplex, before = after); with them: metres by class = the sum of the rows, in every reader; an L-shaped cable gives its length, not its box's side (red control: the old expression) |
| W-CABLE-ERP (real page, real clicks) | Cabling in Find's disciplines with its count, picked, › ERP: one Project Order, metres on its lines = the sum of the stated lengths, "rate not set" said; pushed again adds 0 |

**RESULT so far, 2027-01-01 (B6.1, `common/cabling_model.js`):** W-CABLING-MODEL 15 of 15, six breakages caught; W-CABLE-WALKER 11 of 11. On the Data Centre: 325 cables as elements, 324 with the engineer's length (23,418 m), 1 with the walked one; 151 shapes, 95,520 triangles. **The followed ones by the old reading (longest side of the box): 3,686 m; stated: 7,978 m.** So without B6.2 less than half would be ordered.
**A fault found on the way:** the saved way held only its part along the trays. Two panels at one tray had none: 32 of the 151 cables were saved without any line, so neither the Viewer nor the Modeller's picture of all showed them. The way now runs from panel to panel (`wayOf`).

**B6.1b A RUN IS SEVERAL CABLES, AND THE LIST STATES ITS STEPS (found 2027-01-01 by reading all columns of the list; counts only).** The list gives for each run the number of cables (2 in 168 runs, 5 in 87, up to 36) and a total length; **total = length × number in 296 of 296 rows that state one.** Our reader took the single length: 23,418 m, where the list asks for **88,715 m** (MV 3,156, LV 85,559). It also states, per run: metres cut, cables pulled, terminations (2 a cable in 308 of 317), terminations done, tests done, pulling dates, outer diameter (all but none of 325), kind of cable (27 kinds). "Containment" is a STATUS there (Ready / Ongoing), no work with a quantity: **the trays are their own work, the question to the owner falls away.**
Added to the contract of B5.1: `cable_runs` + `cables`, `od_mm`, `spec` · `cable_steps (run_id, step, seq, qty, unit, done_qty, start, finish)`, one row a step the list states:
| step | planned | done |
|---|---|---|
| Cutting, M | length × cables | metres cut × cables, where stated |
| Pulling, M | length × cables | cables pulled × length; its dates |
| Termination, EA | the list's number | the list's number done |
| Testing (internal) · Testing (IOW), EA | 1 a run (LV only; MV has no such column) | 1 where "Done" |
An element's `Length` = **length × cables** (all its metres), with `Cables`, `Each`, `Diameter_mm`, `Spec` beside it in `BIMOOTB_Cable`; the number not stated (6 runs) = taken as one and named so. Its steps go into `element_steps (guid, step, seq, qty, unit, done_qty, start, finish)`: a table for any element, nothing in it says cable.

**FOUND ON THE REAL FILE, 2027-01-01: the Viewer hid 8,315 of its 21,284 parts as duplicates; 45 are.** `viewer/dup_shell.js` put every mesh in the middle of `center_*`; that is the placement ORIGIN (§SUBSTRATE_LANDMINE), and 5,615 trays of this file share one. It now judges a mesh where it is drawn (W-DUP-SHELL U10, U11). The fault is on `main` today; nine public files measured (Clinic, Duplex, HHS, LTU, Terminal): not one part was wrongly hidden there, and nothing changes for them.
**And this is why the page stood still for 400 s:** it logged a line for each of 86,671 pairs, and `common/history_tap.js` read the whole log again at every line. It reads on from where it stopped (W-DRAIN-COST: 3,000 lines, 4,501,500 reads before, 3,000 now). After both the page answers and streams.
**And Find could not list the file:** its tree reads `elements_meta.building`, which our file did not have. `tools/cabling/cabling_db.py` writes it now (`--building`, default "Data Centre"), a cable carries the name of its file's building (W-CABLING-MODEL M14), and the Project Order is called after it: "Data Centre · Cabling". The three private files need one remake with it; a copy made so stands in `~/.cache/cabling/2027-01-01_b/dc/`. Gap left in the Viewer: Find fails on ANY file without that column (`A._hasBuildingCol` is asked in one of its parts only).
**And a second filter hid 9,649 trays,** `viewer/standin_box.js` ("a box that holds a tenth of the building stands in for a lost shape"): again the shared origin taken for the middle. The code already has one owner for that fact, the table `element_box_offset` (`viewer/schedule_gate.js` §ELEMENT_BOX, read by the 4D); our file never stated it. `cabling_db.py` writes it now from the true boxes, and the filter reads it (W-RVT-STANDIN-BOXES C4; the IFC library and the Jebel scene as before). **Drawn: 11,590 of 21,284 parts before, 21,239 now.** Left: the grey boxes shown before a mesh arrives still stand at the origin.
**B6.2 / B6.3 reviewed, merged:** no cost in time on the real file (the whole model in chunks: 125 ms before, 113 ms now); 325 cables counted where the box counted 151.

### B7 — THE PROJECT ORDER WITH ITS PHASES, THE WORK ORDERS, THE DASHBOARD (pieces 5 and 6; studied 2027-01-01 by running fold, Generate PO and receipt in memory on our seed)
**Issue.** B6 gives one line a class: metres of cable. The owner's story needs the phases, a line a run, and orders to contractors who can be told apart and measured.
**What the study corrected in this file:**
1. A price on the vendor's purchasing tab alone is not enough: a product on **no** price list makes Generate PO refuse the whole run ("ProductNotOnPriceList", `MOrderLine.java:846`). On the list at 0 = the purchasing price is taken. (§A0b point 5 holds only for that case.)
2. The fold makes its products as stocked items; a receipt of 40 m of "pulling" then lies in stock as an asset. A contractor's step is a **Service, not stocked**: booked to Product Expense, as §A0 measured.
3. **A second push with another selection or a changed length replaces the whole project** (`proj_fold.js:248-262`), although the dialog says it "adds only what is not there yet" (`find_erp_push.js:149`). An ordered line comes back without its `C_OrderPO_ID` and would be ordered twice. A fault of today, for every building.
4. The push to the real iDempiere finds a line by phase + product + task (`erp_rest_push.js:272`): **the second cable of one step is taken for the first and dropped without a word.**
**The design, in build order; each part stands alone:**
| Part | What | Test that can fail |
|---|---|---|
| **1 Steps as data** | ⚑ changed the same day: the list states each run's steps and quantities, so the building file carries them (`element_steps`, B6.1b). No Project Type, no standard quantities, no row to keep equal on three sides | W-CABLING-MODEL: steps by value from the made-up list; a step the list does not state is not there |
| **2 The fold** | two optional fields on a priced row: `product` {value, name, type, stocked} and `item` (the tag): in the line's key, its lookup, its description and the version tag, **only when present**. A task without dates stays without dates (today it would get the start date). No replacement while a line is ordered (point 3) | 12 made-up cables × 5 steps = 60 lines, sums = the list's, again = 0 more; tags and lines of 3 public models unchanged; red: `item` out of the lookup |
| **3 The producer** | `common/work_steps.js`: a selection whose elements have `element_steps` gives one priced row an element and step (product = the step, a service; item = the element's name; phase = the step; dates where stated), an element without steps is priced as today. No class named in code. The rate is the rate pack's for the step; none = not set | real page: the bar = what is posted; no rate = "rate not set"; phases = the steps in their order, sums by phase = the file's own |
| **4 Asked once at the push** | Sales Representative, Warehouse, payment term (without them Generate PO refuses); the dialog's wrong sentence | push, then Generate PO works with only vendor and price added; each field blanked gives legacy's own refusal |
| **5 The push to iDempiere** | the three fields; Description in the line's key; ids read once, not 4 reads a line (325 × 5 lines = some 8,000 calls today) | pilot: 2 cables, 1 product = 2 lines; again = 0 more |
| **6 The Dashboard** | order lines as an entity; measures "Work received" (delivered × price) and its share of ordered, by phase through the project line. Committed and supply chain show right today; Actual, Physical and per-phase stay 0 after a part receipt | 40 of 100 at 4 = 160 and 40 %, the same on legacy; the reversal takes it back to 0 |
#### B7.3 — THE PRODUCER (part 3; spec 2027-01-01, written before the code)
**Issue.** A cable in Find is priced as one thing per metre. Its five steps, each with its own quantity, stand in `element_steps` and reach no order.
**One owner:** `common/work_steps.js`, pure (a database handle in, no page, no clock). `WorkSteps.split(db, guids)` gives `{steps, rest}`; `WorkSteps.priced(db, guids, rates)` gives rows and a programme:
- a row = one element and step: `cls`, `disc`, `storey` of the element · `count` 1 · `unit`, `qty` = the step's own, by value · `product` {value `<discipline>:<step>`, name = the step, type S} · `item` = the element's name · `taskId` = the step. Two elements of one name = the guid is added to the tag, so no line is lost.
- the rate = `RATES['<discipline>:<step>']`, a row of the rate pack like any other. No row, no rate or another unit = not set (`unpriced`), cost 0, said. Never made up.
- the programme = one task a step: phase = the step, in the list's order (`seq`), its days from the earliest stated start to the latest stated finish; nothing stated = no dates.
- a file without `element_steps`, or a selection without such an element: `null`, and the caller does what it did, to the byte.
**Its place:** `_pushBasis` of `viewer/find_erp_push.js`, the one place the bar and the push both read. The step's class and the word cable are named nowhere in the code.
**Its own project:** a selection in which EVERY element states steps makes the project `<building> · <discipline's label>`, beside the building's, because a push replaces what stood there. In a mixed selection the elements with steps are left out of the building's project and named on the status line ("325 Cabling items have their own Project Order: pick Cabling"), so nothing is ordered twice.
**The rate editor** (Settings > Edit Project JSON > 5D Rate Pack) lists the steps of the open file whose rate is not set, as it lists the cable's.
| Claim (W-WORK-STEPS) | Red control |
|---|---|
| lines = the list's steps, by value: quantity, unit, tag, phase; a step not stated is not there | one step dropped |
| phases in the list's order, sums by phase = the file's own, dates only where stated | `seq` ignored |
| bar = what is posted; rate not set is said; a rate a person sets is used | the class's rate taken |
| pushed again = 0 more; the building's own project untouched, by bytes of its rows | the building's key used |
| mixed selection: the rest as without steps, the left-out ones counted and said | said nothing |
| a building without steps (Duplex): rows and version tag as before | |

**RESULT 2027-01-01 (bim-ootb `cabling/work-steps`):** W-WORK-STEPS 23 of 23, eight breakages caught. The real list, folded in memory: 325 cables, 5 phases, **1,571 lines, the sums of every phase = the list's** (Cutting 89,575 m, Pulling 89,575 m, Termination 3,044, Testing 303 and 303), 1.4 s; again = 0 more.
**Until part 5, such a project is NOT sent to the real iDempiere, and the status says so:** the push there finds a line by phase, product and task and would drop the second cable of a step (correction 4).
**The start-up weight of the Viewer stood at its limit here** (4,336,345 of 4,336,441 bytes; `main` itself is at +0.75 %); B7.5 made room.

#### B7.4 — THE THREE FIELDS GENERATE PO NEEDS (part 4; spec 2027-01-01, written before the code; ⚑ the plan "asked once at the push" is dropped)
**Issue.** A project we make has no Sales Representative, no Warehouse and no payment term; legacy's Generate PO refuses it (§A0b).
⚑ **Legacy never asks for them.** In its Project window a New record gets all three by itself: `C_Project` has no default logic for them, so `GridField.getDefault` takes step 5, the login's own context (`GridField.java:990`, `Env.getPreference … "#"+column`): `#SalesRep_ID` = the signed-in user (`RolePanel.java:858`, and for web services `AbstractService.java:141`) · `#M_Warehouse_ID` = the login's warehouse (`Login.java:499`) · `#C_PaymentTerm_ID` = the term marked default (`Login.loadDefault:701-734`). A question the data answers is not asked (NL law 4; TWIN).
**So, in our store** (`viewer/proj_fold.js`, where `C_Project` is made, both folds): Sales Representative = the fold's user · Warehouse = the organisation's own (`AD_OrgInfo.M_Warehouse_ID`), else the first a login there is offered (`Login.getWarehouses:382`: active, not in transit, by name) · payment term = the default one, most specific first. A caller that knows a login gives its own (`opts.salesRepId`, `warehouseId`, `paymentTermId`). Nothing found = the field stays empty and the fold's notes say which.
**A project made before this rule** has none of the three: it gets them at its next push. One of them there = a person's hand: none is touched.
| Claim | Test that can fail |
|---|---|
| Generate PO makes the orders with only contractor and price added by hand | W-FOLD-ITEMS G without the three typed in; each of the three emptied again gives legacy's own refusal (§A0b), by its text |
| the values are legacy's | the same project made in the pilot's Project window context (B7.5) holds the same three |
| a building without steps | its rows as before but for the three columns, by value |

**RESULT 2027-01-01:** as specified. W-FOLD-ITEMS H1 to H4, G0 to G5, two breakages more caught (17 of 17). Generate PO without the payment term is refused too, by its own text.

#### B7.5 — THE PUSH TO THE REAL IDEMPIERE (part 5; spec 2027-01-01, written before the code)
**Issue.** The push finds a line by phase + product + task: the second cable of a step is taken for the first. And it asks the server 4 times a line: 1,571 lines = some 8,000 calls.
1. **The tag in the key.** `viewer/erp_push_plan.js` marks a line whose description is its tag; who can tell is the writer of the description: `ProjFold.isTag(description)`, beside the line that writes it. `viewer/erp_rest_push.js` compares the description too, for such a line only (a class line's text holds its count and changes).
2. **Read once.** The lines of a phase are read in ONE query (`BIMOOTB_Query_C_ProjectLine` by phase; it returns product, task and description) and compared here; units, categories and products are looked up once a push. Only what is missing is created.
3. **The three fields of B7.4** go as the server's own words: `@#SalesRep_ID`, `@#M_Warehouse_ID`, `@#C_PaymentTerm_ID` (`ModelADServiceImpl.parseVariable:1146`: a value that begins with `@#` is read from the login's context). No id of ours is sent, legacy fills in what its own window would.
   A site whose plugin does not list these columns refuses the whole project ("input column … not allowed"). So they are sent as SOFT fields: refused = the project is made without them, and it is said (`§ERP_REST_SOFT_FIELD`). The plugin's next pack lists them (`scripts/bridge/pilot/ws_bimootb_project_header.sql`, pilot first).
3b. **⚑ Found while specifying: a line that stands there with ANOTHER quantity or price was left as it was, and the push reported success** (a fault of today for every building: our side replaces the lines, legacy keeps the old metres; an engineer's list changes every week). Now each line read is compared: another quantity = changed there (`BIMOOTB_Update_C_ProjectLine`: PlannedQty and, for a class line, its text) · a price is written only where none is set there; one that is there may be a person's: it stays, counted and said · ordered there already (`C_OrderPO_ID` or `C_Order_ID`) = not touched, counted and said · a site without that type = counted and said. Lines there that the selection no longer has are never deleted, but counted and said.
4. **The status says how far it is** ("iDempiere: 400 of 1,571 lines"); a push that stops half way goes on where it stopped.
5. `C_Project.Value` holds 40 characters and legacy cuts a longer one in silence (`PO.java:1078`): then the next push finds nothing and makes a second project. The name of a project of its own is cut by us, the building's part, so that it fits.
| Claim (W-CABLING-PUSH-LEGACY, pilot; the list is made up) | Red control |
|---|---|
| 12 cables × 5 steps = 60 lines on legacy, by value: tag, step, quantity, unit; pushed again = 0 more | the tag left out of the key: 5 lines |
| one cable more and one length changed: 5 lines new, the changed lines hold the new metres there; one of them ordered there: kept, and said; a cable gone from the list: its lines stay, and it is said | the comparison taken out: the old metres stay and nobody is told |
| calls: under 2 a line at the first push, under 30 in all at the second | the old way |
| the project holds the login's user, warehouse and the default term; Generate PO from its menu then makes one order a contractor with vendor and price added | the soft fields refused: made without them, said |
| a building without steps: the same calls, rows and amounts as before (W-VIEWER-PUSH-LEGACY) | |

**RESULT 2027-01-01, on the real iDempiere (pilot, `scripts/bridge/cabling_push_legacy.js`): 12 of 12.** 12 cables × 5 steps = 60 lines by value, among them names with `&`, `<`, `'`, `%`, `_`, `\\` and É; 92 calls, 8 s; again = 0 made, 24 calls. The header held user 101, warehouse 103, term 105, filled in by the server. Generate PO from its menu: one order for the phase Pull, then two orders, 65 lines, each ordered once.
With today's plugin (the pilot before the SQL): the same 60 lines, the project without the three fields, and the status names them. An ordinary building (50 lines): every figure as on our side, 146 calls where it took 318.
**Found on the way:** the reader of the server's answers left `&amp;` as it came: a building or product with `&` in its name was not found again and would have been made twice. `viewer/erp_rest_push.js` left the start-up files (only Find uses it): the Viewer starts 18 KB lighter and stands 18 KB under its limit, where it stood 16 bytes under it.

**Not taken:** "Issue to Project" from a receipt as the road to Actual Cost: legacy takes the FIRST line of the same order and product, so with one product for many cables it marks the wrong cable.
**Seen for the receipt:** "Create lines from" shows neither description nor line number, so 300 pulling lines look the same there. The day sheet (A3) writes the receipt; Line No made visible is the fallback (data only).
**Decided by the session (details), said here:** cabling is its own project beside the building's, because a push replaces what stood there · one rate a step; a second product (medium / low voltage) is data, added when a contractor quotes it so · no supply of the cable itself until the list says who buys it.
The containment question (a step of each cable, or the trays' own work?) is answered by the list: a status there, see B6.1b.

#### B7.6 — THE RUN LIT IN THE MODEL FROM ITS LINE (piece 6, its last part; spec 2027-01-01, written before the code)
**Issue, three faults on one road (ERP line › Zoom Across › Viewer):**
1. **On the live site a project line lights every element of its class, not the ones that were ordered; several ticked lines light nothing.** #1933 had it right (owner, 2026-10-07: *"it does not go back to the same item"*, *"call back the selected lines"*). Nine days later the "move-only" split #1914 put an older copy of `applyFindScope` back (`viewer/nf_panel_search.js`, 23 lines lost; checked: nothing else outside the split's own files). The ERP still sends `within=` and `;`-joined keys, the Viewer no longer reads them. No witness stood on it, so nobody saw.
2. A cable's line has the product `CABLE:Pulling`: no IFC class. The Viewer takes the text for an element's id and lights nothing.
3. The line of the contractor's purchase order, the paper he works from, has no way to the model at all.
**Shape.**
- A line's key has one writer, `ProjFold.lineKey` (`viewer/proj_fold.js`): the product, and the tag between U+001F where the line names one element. Its reading side stands beside it: `ProjFold.elementsOf(db, keys, within)` = the elements those keys stand for. A class key (with its discipline, if it has one) means the elements of that class among `within`, the ones the project was made of (`C_Project.Note`). A key with a tag means the element of that name, or of that name and guid where two share it (`common/work_steps.js` writes it so). Pure, no page.
- `applyFindScope(scope, {within})` has ONE way for lines (it had two copies of the same query): class keys joined by `;` as before, or a JSON list of keys when a line names one element. Nothing found = said on the status line, nothing lit, never the whole class instead. One class = its cost box as before.
- ERP (`erp/idempiere.html _zoomScope`): a project line or an ORDER line; an order line names no project itself (§A0b), its order does. The pill still shows only for a BIM project's record.
- One element lit = its own name in the bar, not "1 item"; an element without a drawn shape (a cable that could not be followed) says so.
| Claim (W-ZOOM-LINE, real pages) | Red control |
|---|---|
| a line `IfcX` of a project that holds 2 of the N in the model lights exactly those 2; two ticked lines light both lines' elements | the code as it stands on main |
| a cable's line lights that one cable; two cables of one name are told apart; a cable without a shape is said | the tag left out of the key |
| the whole road by real pages: cables pushed from the Viewer, the ERP opened, the line zoomed, the Viewer opened by that link: that cable is lit | |
| the contractor's order line does the same; an order of no BIM project shows no pill | the order's project not asked |
| a key nobody has = nothing lit, and it is said | falls through to the class |

**RESULT 2027-01-01 (bim-ootb `cabling/line-to-model`):** W-ZOOM-LINE 8 of 8; its control "the code as it stands on main" fails as the site does. W-CABLE-ERP C7, the whole road by real pages: cables pushed in the Viewer, the ERP opened in the same browser, the project's line and the contractor's order line zoomed, and the Viewer opened by that link lights that one cable and names it; a cable without a shape says so; an order of no BIM project has no pill; without the tag in the key, or without asking the order for its project, the test fails.

#### B7.7 — WORK RECEIVED ON THE DASHBOARD (part 6), RESULT 2027-01-01 (bim-ootb `cabling/work-received`; spec and details: bim-ootb `prompts/CAPEX_DASHBOARD.md` §WORK-RECEIVED)
Received = SUM(QtyDelivered × PriceActual) of the project's completed purchase orders, ordered = SUM(LineNetAmt) of the same lines (`MOrderLine.java:365-372`), share = the one by the other; by phase through the project line (order + product + description). Seven `PA_MeasureCalc` rows at System, no formula in code; order lines = an optional entity ("not available", never 0). On the page: the card, two columns in Cost by phase, a strip in each phase's bar. W-WORK-RECEIVED: 31 judged, 0 fail, 4 of 4 controls; with the receipt reversal joined, R6a passes too.
**The real iDempiere agrees** (`scripts/bridge/cabling_received_legacy.js`, 47 of 47): 100 at 4, 40 received = 160 of 400; reversed = 0; the seven statements on PostgreSQL, a count from the raw rows and the page's own computation on the web-service read give one figure.
**Open, on the Dashboard's desk [15d25c5]:** a CLOSED order leaves Committed and so Work Received. Closing sets QtyOrdered to what was delivered, keeps LineNetAmt, and writes "Close (100)" behind the description, which breaks the road to the phase (legacy strips it: `MOrderLine.java:1101-1111`).

#### B7.8 — THE DAY SHEET (A3), RESULT 2027-01-01 (bim-ootb `cabling/day-sheet`, `erp/ad_work_sheet_overlay.js`)
**What a person does:** Purchase Order, a line, Requests › New: Start Plan = the day, User/Contact = who. Project Management › Work Order Day Sheet: Contractor, Day; print, CSV, Excel. After a Material Receipt the same sheet shows done, left, percent.
**Shape:** the day of a line = an `R_Request` on the order line (law JOB = REQUEST, `DateStartPlan`); the sheet = a report out of dictionary rows (view `RV_WorkSheet`, report view, print format, process with two questions, menu), no window code. "Start Plan" is hidden in legacy's Request windows: shown by legacy's own Window Customization, one a client (a client that has its own for window 232 keeps it and must tick the field).
**Ported on the way, for every report:** Suppress Repeats · a list question keeps to its reference's restriction · the heading shows the chosen name, not its id.
W-WORK-SHEET 18 of 18 with the reversal joined, 5 of 5 controls; W-WORK-SHEET-LIVE 6 of 6 on the real page. The view's text gives the same rows on an empty PostgreSQL.
**Open:** never run inside a real iDempiere (the rows need a 2Pack; fixed UUs, type U) · W-LF-SHELL M4 is red by nature until then: one menu item more than legacy's recording · a Search question is a bare number box in our process dialog (parity) · **many lines planned at once:** legacy has no ready way; it takes an Info Window over the order lines, its process button with Day and Person, and one class that makes the Requests (Java for legacy, a port for us).

#### B7.9 — A CONTRACTOR'S RECEIPT TAKEN BACK, RESULT 2027-01-01 (bim-ootb `cabling/receipt-reversal`)
Our ERP refused to reverse or void any vendor receipt. Ported: `MInOut.reverseMatching`, `MMatchPO.reverse`, `MMatchInv.reverse`, their posting, and `DocManager.startBackDateProcess`, which runs after EVERY posting. The judge: the real iDempiere's own rows after each step (`scripts/bridge/cabling_reversal_rows_legacy.js`, 81 of 81). W-RECEIPT-REVERSAL 27 of 27, e.g. 3,601 of 3,601 values of the item's last step.
**Mended because legacy's rows asked for it:** a cost detail changed twice in one transaction lost the second change · a vendor invoice was booked without its project and phase, and a service line was not posted.
**Not obvious, and legacy's answer:** a receipt taken back does not bring cost prices back whole (Fifo 2.975 → 3.5606); quantities and accounts do come back.
**Open:** a vendor INVOICE's reversal, an order's void with matches, reactivation, return to vendor: still refused by name · a receipt reversed while its invoice stands was never recorded on legacy · later period, Standard costing, lots, landed cost: ported, not judged.

#### B7.10 — THE PLUGIN'S PACK 13.1.2, 2027-01-01
`iDempiereOOTB/org.idempiere.bimootb/META-INF/2Pack_13.1.2.zip`, made by iDempiere's own Pack Out: 18 rows (2 update types, 6 parameters, 8 header columns, 2 accesses). W-PACK-HEADER 11 of 11 on throwaway copies, a site on 13.1.0 and an empty one; before the pack the same calls are refused. **Not run:** the Viewer's own push from a page against a site with it. Not released.

#### B7.11 — THE DASHBOARD SHOWS THIS BROWSER'S OWN ERP (point 1b; spec 2027-01-01, written before the code; bim-ootb `cabling/dash-own-work`)
**Issue.** A person pushes the cables, orders and receives in the ERP page; the Dashboard of the same site shows the shipped demo file and none of that work.
**Claim the witness proves (W-DASH-OWN).** In one browser profile an order on a project is received in part in the ERP page; the Dashboard opened next, by its plain address, shows as Work Received the figure counted by SQL from the ERP page's own rows. A profile without work shows the demo file and says so.
**Which source, when:**
| The address | The browser's ERP | Shown |
|---|---|---|
| `?db=…`, `?source=legacy`, or a site whose `CAPEX_CFG` names its own file | not looked at | as today |
| plain | holds work | this browser's ERP; the demo file stays in the "Data source" list |
| plain | holds none, or was never opened | the demo file, as today |
"Holds work" = a project pushed by the Viewer, or a signed entry on a table the Dashboard reads, or an installed pack, or a company the shipped file does not hold. Signing in alone writes entries too (the login, preferences, a goal's last run): those are not work.
**A person sees which one it is:** one line under the heading, on every view: "This browser's own ERP data, as it was when this page opened." · "Demo data that comes with the ERP, not your own." · "The database file <name>." · "A real iDempiere, read on <day>." If the browser's ERP cannot be read, the line says that and that demo data is shown instead.
**The existing layer, reused; the road is the ERP page's own start, step by step (`erp/idempiere.html` boot):**
1. the base: the cached books, IndexedDB `erp_cache` under `ERP_SEED_KEY` (`erp/seed_key.js`), else the shipped file;
2. the patches: `SeedPatch.apply` (`erp/seed_patch.js`) over `BootOverlays.PATCHES`;
3. the overlays: `BootOverlays.run` (`erp/boot_overlays.js`), with the three that touch a table the Dashboard reads: `ad_bim_link_overlay`, `bim_orders_overlay` (the Viewer's pushed projects), `ad_seed_equal_overlay`. Measured on the seed: no other overlay changes a row of those tables;
4. the packs a person installed (the CAPEX Dashboard plugin's definitions are one): the kept rows, IndexedDB `fold_plugins` key `packs`, by `PipoPackIn.replay` (`erp/pipo_packin.js`);
5. the signed work: `LedgerCore.withTipQuery` (`erp/ledger_core.js`), the reader the ERP's Home goals use (`erp/overlay/home.js`) and the Viewer's site progress (`viewer/site_progress_view.js`); inside it the Dashboard's own `fromSqlite` reads as it reads any file.
New code: one function in `capex/adapters.js`, the choice and the line in `capex/dash.js`. Modules are loaded only when this browser holds something of the ERP.
**Read-only.** All of it happens in memory. An IndexedDB store that is not there is not made (the open is taken back), the ledger is opened only when it has entries, nothing is saved.
**Red control:** the page with `adapters.js` and `dash.js` as on main must fail the first claim.
**Limits, said and not solved here:** the page reads once, when it opens · work kept in a ledger folder (the "Ledger" pill) is not read · what a plugin makes by code at its start (the BIM Document table, the BIM days of a task) is not there, those tiles say "not installed" · a pack whose kept rows do not fit a newer base is left out until the ERP page has been opened once.
**To know for the film:** the tiles are definitions that come with the CAPEX Dashboard plugin. A browser whose ERP does not have it says "no CAPEX dashboard definitions", as on a real iDempiere.

**RESULT 2027-01-01 (bim-ootb `cabling/dash-own-work`, not pushed).** W-DASH-OWN (`capex/tests/witness_dash_own.js`): 9 of 9, 3 of 3 controls; on the code before (`DASH_OWN_BASE=5211c94ee`) 8 of 9 fail. 100 m at 4 ordered and 40 received in the ERP page = Work Received 160.00 of 400.00 on the card and in the phase; all 20 tables the Dashboard reads equal the ERP page's rows; no store changed. Reading the browser's ERP took 1.6 s.
**Open:** the gate "files one app takes from another" counts 13 more (216 → 229: the modules of the ERP's start, each declared in `capex/questions.json`), so `check --ci` is red on that one step until the rise is accepted with its reason or the modules move to `common/` · the order in the witness is made by the ERP page's model layer, not by clicks, and not by Generate PO · on the live site the tiles of the DEMO file say "no CAPEX dashboard definitions": the shipped file has none (as before).

#### B7.12 — THE DAY SHEET'S ROWS ON A REAL IDEMPIERE (pack 13.1.3; spec 2027-01-01, written before the code)
**Issue.** The day sheet (B7.8) stands in the browser ERP only. On a real iDempiere the menu item, the report and the "Start Plan" field on the Request are not there, so the two differ (W-LF-SHELL M4).
**The pack:** `iDempiereOOTB/org.idempiere.bimootb/META-INF/2Pack_13.1.3.zip`, made by iDempiere's own Pack Out (AD_Process 50004) on a throwaway copy of the pilot's database, never by hand.
**One source of the rows:** `erp/ad_work_sheet_overlay.js` of bim-ootb. `tools/bimootb_daysheet_packout_poc.js` calls its `ensure()` on a recorder in place of a database and takes the statements it would run, with their values. It writes them as SQL for PostgreSQL; no id, UU or text is typed again.
| Table | Rows | How it travels |
|---|---|---|
| AD_Menu | 1 | one line of type "Application or Module"; legacy's menu handler takes all below it along |
| AD_TreeNodeMM | 1 | as Parent and SeqNo of the menu row (`MenuElementHandler.java`); legacy gives the node a UU of its own, one SQL line sets ours |
| AD_Process, AD_Process_Para | 1, 2 | below the menu item |
| AD_ReportView | 1 | below the process |
| AD_Table, AD_Column, AD_Element | 1, 24, 1 | below the report view; the other 23 elements are stock |
| AD_PrintFormat, AD_PrintFormatItem | 1, 13 | below the report view |
| AD_UserDef_Win, _Tab, _Field | 1 each a client | three SQL lines. Pack Out takes rows of the login's own client only (`GenericPOElementHandler.java`) and legacy reads a customization of the login's client only, so a System pack cannot hold them as rows. A client with its own for window 232 keeps it |
**The view** RV_WorkSheet: two lines of type "SQL Mandatory", DB type Postgres (drop if it is there, create), BEFORE the rows, with the overlay's own text. "Mandatory", because a failed plain "SQL Statement" is ignored by Pack In (`SQLStatementElementHandler.java`) and the rows would come in without their view.
**Date From** of the Pack Out definition = the rows' own date: without it legacy's print format handler takes the stock AD_PrintPaper 102 along, with the margins of the database the pack is made on, and a site would lose its own (seen in the first pack made).
**Not in the pack:** AD_Process_Access (Pack In gives every role that is not manual its access itself) · translations · a client made after the pack came in gets no "Start Plan" · Requests, orders, any business row · Oracle · the view as AD_ViewComponent rows.
**Witness W-PACK-DAYSHEET** (`tools/witness_pack_daysheet.js`), on two copies it makes and drops: the pilot's database as it stands, and an empty site (`pilot_snap`).
| Claim | Red control |
|---|---|
| pack: it holds each row of the overlay, by table and UU, and no other row | |
| before: no menu item, process, view or customization there | |
| after Pack In: every row there, same id, same UU; every column the overlay's row has is equal by value to the row our browser ERP boots, but the four audit columns ; a value legacy writes itself is named with its source line (open) and fails too | one value of our side changed: the comparison must name it |
| every role that is not manual and not of the System level may run it (`MRole.updateAccessRecords`: the report's level is 3) | |
| the same pack taken in again changes no value and adds no row (rows whose Updated moved are named) | |
| the report run by legacy's own ReportEngine, for one contractor and one day, gives the headings and the cells our generic report gives for the same orders and Requests (Suppress Repeats taken out on our side: the web service's table, `ReportEngineEx.java`, does not know it) | the day left out on our side: the rows differ |
| a site WITHOUT the pack: the same call is refused | |

**RESULT 2027-01-01:** the pack holds 45 rows (AD_Menu 1, AD_Process 1, AD_Process_Para 2, AD_ReportView 1, AD_Table 1, AD_Column 24, AD_Element 1, AD_PrintFormat 1, AD_PrintFormatItem 13) and 6 statements (the view 2, the tree node's UU 1, the customizations 3). W-PACK-DAYSHEET verdict=PASS judged=17 fails=0 open=0 (load 17.0); without the pack (`DAYPACK_BREAK=nopack`) verdict=FAIL judged=17 fails=11, as it must (load 17.2).
On a copy of the pilot and on an empty site all 49 rows (the 45, the tree node, GardenWorld's 3) stand with our ids and UUs. Legacy's ReportEngine and our report give the same 13 headings and the same cells, for two contractors on one day.
**The 28 values legacy writes itself** (AD_Table.Processing 'N' · AD_Column.IsSyncDatabase 'Y' on all 24 · the column IsActive: IsMandatory 'Y', DefaultValue 'Y' · AD_Process.IsServerProcess empty) are in our overlay now: bim-ootb `cabling/day-sheet-twin-values`. The witness fails when one of them is missing there. A browser whose own database has the older rows already keeps them (the overlay adds, it does not change); the report is the same with both (W-WORK-SHEET 18 of 18 before and after).
**Found on the way:**
- Pack In of any pack with a process fills the access of EVERY role that is not manual (`PackInHandler.updateRoleAccess`). On the pilot GardenWorld Admin gets this one process and 154 document actions of newer document types. **Two test roles that had no access of their own, 920100 WsfIncluding and 1200003 BIM Push Test, get 331 windows and 384 processes each**, and then prove nothing any more about included roles. Legacy skips a role marked Manual: the pilot's script marks the two while the pack comes in (rehearsed, below).
- Our overlay gives the report to System roles too, as legacy does when a process is made in its window (`MProcess.afterSave`); Pack In does not.
- The report through the web service prints repeated values: its own table maker (`ReportEngineEx.java`) knows no Suppress Repeats; legacy's screen does (`HTMLReportRenderer.java:396`).
**Not proven:** the day sheet and "Start Plan" on legacy's own screen (only rows and the web service were read) · Suppress Repeats on legacy's screen for this report · Oracle · the pilot itself.

**THE PILOT BLOCK, rehearsed whole on a copy (2027-01-01; nothing of it was run on the pilot).** It is now one script, `tools/packin_pilot_poc.sh`; the rehearsal ran the same lines with `PILOT_HOME`, `PILOT_DB`, `PILOT_PORT` pointing at the copy. In order: guard (the server folder is for that database, the pack is not in yet) · access read · snapshot · stop · the two test roles marked Manual · Pack In · the roles set back, whatever happened · start · access read again · verdict; a FAIL names the snapshot to restore.
1. The pack on the pilot. In a work folder of this repository that holds the pack, `scripts/bridge/` too (`tree.sh … /iDempiereOOTB/org.idempiere.bimootb/ /scripts/bridge/`):
```
D=~/.cache/jasad_2027c/daypack-pilot; mkdir -p $D
flock ~/.cache/bim_bridge/pilot.lock iDempiereOOTB/org.idempiere.bimootb/tools/packin_pilot_poc.sh iDempiereOOTB/org.idempiere.bimootb/META-INF/2Pack_13.1.3.zip $D      # last line must be §PACKIN_PILOT_VERDICT verdict=PASS
```
2. Then legacy's side of W-LF-SHELL recorded again, in a work folder of bim-ootb:
```
D=~/.cache/jasad_2027c/daypack-pilot; F=erp/tests/fixtures/legacy_shell.json; export LEGACY_DB=idempiere_pilot LEGACY_URL=http://127.0.0.1:8088/webui/
LF_OUT=$D/shell.json flock ~/.cache/bim_bridge/pilot.lock node erp/tests/oracle_legacy_shell.js > $D/oracle.log 2>&1; tail -1 $D/oracle.log      # must say: §LEGS wrote fixture
docker exec postgres psql -U postgres -d $LEGACY_DB -tAc "select json_object_agg(regexp_replace(name,'&','','g'),entitytype) from adempiere.ad_menu where isactive='Y' and entitytype<>'D'" > $D/types.json
node -e 'const fs=require("fs"),[n,t,f]=process.argv.slice(1),N=JSON.parse(fs.readFileSync(n)),T=JSON.parse(fs.readFileSync(t)),O=JSON.parse(fs.readFileSync(f));N.menuEntityType={};for(const k in T)N.menuEntityType[k.replace(/\s+/g," ").trim()]=T[k];N.panels=O.panels;fs.writeFileSync(f,JSON.stringify(N,null,1));console.log("lost: "+Object.keys(O).filter(k=>!(k in N)))' $D/shell.json $D/types.json $F
node erp/tests/witness_lf_shell.js > $D/lf_shell.log 2>&1; grep -E '§LFS(_VERDICT)?' $D/lf_shell.log | grep -E 'FAIL| M4 |VERDICT' | cut -c1-300
```
3. Only if `scripts/bridge/report_bridge.js` is to ask for this report on the pilot: `scripts/bridge/pilot/ws_reports.sql` once more (it allows the questions of the reports that are there: DateStartPlan is new), then a restart.

**Corrected by the rehearsal:** the first text let the recorder write straight over `legacy_shell.json`. It writes neither `panels` (made by `oracle_legacy_panels.js`; kept) nor `menuEntityType` (read again from AD_Menu; the same 109 entries as in main's file, and the new one): W-LF-SHELL would have stopped at M4. The snapshot, the wait for the port and the two role lines are in the script now.
**Rehearsal, counts before → after** (each role's windows and processes also by a hash over their ids): `§PACKIN_PILOT_VERDICT verdict=PASS roles=11 not_as_wanted=none import="13.1.3:Completed successfully" up=yes`.
| Role | Windows | Processes | Document actions |
|---|---|---|---|
| 920100 WsfIncluding, 1200003 BIM Push Test | 0 → 0 | 0 → 0 | 14 → 14 |
| 102 GardenWorld Admin, 200001 Admin Not Advanced | 413 → 413 | 406 → 406 + this one | 728 → 882 |
| 103 GardenWorld User | 254 → 254 | 356 → 356 + this one | 728 → 882 |
| 1000000, 1000001 ShopDay Admin, User | 331, 195: same | 383, 334 + this one each | 658 → 658 |
| 50004, 1200002 (Manual), 0 and 1200001 (System level) | same | same | same |
**W-LF-SHELL against the copy's recording:** M4 PASS (main's recording: FAIL, one entry too many on our side); the other 33 rows are the same with both: 30 PASS, and F1, F2 (no LF_FIELDS export), G2 (not recorded) INCONCLUSIVE. `§LFS_VERDICT INCONCLUSIVE pass=31 fail=0 inconclusive=3` against main's `FAIL pass=30 fail=1 inconclusive=3`. Recorded from the copy before and after the pack, legacy's frame differs in this one menu entry and in the order of recent use. The witness has no switch for another recording; it was given by a preload (`node -r`), not edited.

### C — LAY A CONDUIT OR TRAY from here to there   (Modeller, Systems tab)
Pick a panel, pick an end, choose conduit or tray and its size; the app shows the route, its length, bends and price, and asks; yes = one step in the edit log, joined end to end from birth. The Walker lays conduit mains today (`ELEC_DUPLEX_01`, 29.5 mm from 10 real pieces); tray sizes, bends and spacing are to be MINED from a real tray model first (`rule_routing`, `rule_joint_piece` hold none). It never decides what feeds what: that is the engineer's list.
**Before it:** the owner's July condition, room paths clean first: check that the straighter router (1.04 / 1.22 times the straight line) is the one that is live.

### D — LENGTHS
Route + slack (5 %, a figure the person changes, always shown apart). Judge: the engineer's own 324 lengths, run by run.

**Open, none blocks A0 and A1:** the Revit original and the plant model (chillers, pumps, air units: about half of the ends point there) may come from the BIM engineer · contractor names and rates: from the project, never made up.

---

# Datacentre Cabling — cable tray / containment pathing (the data centre)

```
# ⚠ DO NOT REMOVE
SCOPE: cable containment (tray/ladder) TOPOLOGY and PATHING for datacentre models — the authored
port graph, cable pull-length routing, tray fill/segregation. Read the log after every run; an exit
code is not evidence. EXTRACT OR COMPILE ONLY — never invent a connection the model does not carry.
This file OWNS this topic. The 2GB-IFC ingestion lane (parse ceilings, splitting, extraction) stays
in prompts/IFC_LARGE_PRIVATE_STRESS_TEST.md — do not duplicate either into the other; cross-link.
```

## §WHY — the user's actual question (2026-07-30)
The project's BIM engineer told the user they must do "something like cable tray pathing" **manually**
because *"Revit or the big tools cannot do it easily."* The user asked what he most likely meant, and
whether we can do it. The user's own steer, verbatim: **"since we have basis from rooms injection
pathing we can learn from"** — reuse the room-graph / A* substrate that already works here.

## §MEASURED — established 2026-07-30, verify before extending, do not re-derive
Every number below came from the real files on this machine, not from a run report.

**1. `CONTAINMENT.ifc` IS the cable tray model.** Not an inference — the product names say so.
`~/bim-ootb/IFC/KUL/DC-model - CONTAINMENT.ifc`, 56.7 MB, 774,041 STEP entities:

| | |
|---|---|
| elements | **21,009** — `IfcFlowSegment` 11,441 + `IfcFlowFitting` 9,568, nothing else |
| discipline | MEP = 21,009 (100%) |
| element names | `Ladder Vertical Outside Bend:Standard:…`, `Oglaend System_INS_vertical inside bend_OE FR:OE FR HDG:…` |

`Oglaend System` is a real cable-ladder manufacturer. "CONTAINMENT" is electrical-trade shorthand for
**cable containment** — tray, ladder, basket, trunking, conduit. The generic `IfcFlowSegment` /
`IfcFlowFitting` classes hide this: nothing in the class name says "cable tray", only the product
name does. **Any classifier keying off `ifc_class` alone will mis-read this file as generic MEP.**

**2. The source IFC carries a hand-authored connectivity graph — and we THROW IT AWAY.**
Counted by `grep -oE '=IFC…\('` on the raw file:

| entity | count | meaning |
|---|---|---|
| `IFCDISTRIBUTIONPORT` | 43,187 | connection points on tray segments/fittings |
| `IFCRELCONNECTSPORTTOELEMENT` | 43,187 | which port belongs to which element |
| **`IFCRELCONNECTSPORTS`** | **19,142** | **port-to-port — the actual tray network topology** |

In our extracted DB (`KUL_CONTAINMENT_extracted.db`): **`port_elements=0`, `port_connections=0`.**
The tables are CREATED and never INSERTed into, and `IfcDistributionPort` sits in
`extractIFCtoDB.py`'s own `NON_GEOMETRIC_CLASSES`. **19,142 authored edges are discarded on import.**

**3. We do have a DERIVED graph — but it is geometric, not authored.**
`rel_adjacency = 18,944` rows (all `provenance='derived:face-touch'`; axis split X 7,055 / Y 7,424 /
Z 4,465), from `extractIFCtoDB.py:derive_adjacency` reading `elements_meta ⋈ elements_rtree`.
Note **18,944 vs 19,142 — close, but not equal.** Whether the derived graph reproduces the authored
one was the pivotal open measurement — **now measured, see §AUTHORED_VS_DERIVED. Answer: no.**

> ⚠ **CORRECTION to the wording above (2026-07-30, survey):** it is not "bbox *proximity*". The rule
> is a **FACE-TOUCH** test — `_face_touch(a,b,tol=0.03,min_overlap=0.02)`: the axis with the smallest
> |overlap| must be within 30 mm AND the boxes must overlap ≥20 mm on the *other two* axes. That exact
> shape is why it fails on MEP (§AUTHORED_VS_DERIVED): it was designed for walls that abut, and a tray
> bend fitting does not abut its segment — it **interpenetrates** it.

**4. Consequence for `strip_ifc_nonessential.py`.** `IFC_LARGE_PRIVATE_STRESS_TEST.md` §KUL004 has
`--tier model` DELETE ports (13.6% of CONTAINMENT.ifc) on the stated grounds that *nothing consumes
them*. If ports turn out to be the cable-pathing substrate, **that decision must be revisited** — the
losslessness proof there is still valid, but it proved losslessness *against today's extractor*, which
ignores ports. Flagged, not yet changed.

## §WHAT_REVIT_CANNOT_DO — three candidates, ranked
Marked honestly: (M) = measured here, (I) = industry knowledge, not measured by us.

1. **Cable pull lengths through the containment network — the strongest candidate.** (I) Revit's
   electrical circuits are *logical* (panel → load); they do not physically travel through tray. So
   "how many metres of cable from this panel to that rack, following the trays" is a graph
   shortest-path problem Revit has no native answer to. Done in Excel off drawings. On a datacentre
   this is direct procurement money. (M) The graph needed to answer it exists in the IFC — 19,142
   authored edges — and we currently discard it.
2. **Auto-routing the tray itself.** (I) Revit's "Generate Layout" auto-routes pipe and duct; there is
   no equivalent for cable tray or conduit — every run is drawn by hand. (M) At 11,441 segments +
   9,568 fittings, that is the whole job, by hand.
3. **Tray fill %, segregation, bend radius.** (I) Which cables occupy which tray, fill capacity,
   power-vs-data separation, minimum bend radius — manual checks.

> ## ✅ CONFIRMED BY THE BIM ENGINEER — 2026-07-30, via the user
> **He says all THREE are true.** Not one of them, not "mostly #1" — the whole list.
> This retires the guesswork above: #1 was the prediction, but #2 and #3 are equally real to the person
> doing the work. **Do not re-open "which one did he mean" — it is answered.** The consequence for
> §SPEC is that this is not a single-feature lane; see §CONFIRMED_SCOPE below for what changes.

## §REUSE_FROM_ROOMS — the user's steer, and why it holds (MAP REPLACED 2026-07-30, verified file:symbol)
Same shape, different graph:

| rooms (works today) | cable tray (proposed) |
|---|---|
| rooms = nodes | tray segments/fittings = nodes |
| doors = edges | `IFCRELCONNECTSPORTS` = edges |
| A* over the room graph → fly path | A* over the tray graph → cable pull route |
| path length = walk distance | path length = **cable length** |

⚠ **`docs/internal/WalkerDoctrine.md` is LOCKED** — read it, do not re-litigate it.

### (a) DIRECTLY REUSABLE as-is — the whole reusable surface is four symbols
| symbol | what it gives a tray graph |
|---|---|
| **`viewer/navigate_grid.js:graphAStar` — :411-479** (exported `A.graphAStar` :537) | ★ **best reuse candidate in either repo.** `graphAStar(template, startIfc, endIfc)` over `{nodes:[{x,y,…}], edges:[{from,to,cost}]}`, index-keyed, returns the node chain or `null`. **Zero** references to rooms/doors/`IfcSpace`/storeys. Supply a tray-derived `template` and it works untouched. |
| **`viewer/navigate_grid.js:nearestNode` — :481-489** | snap a start/end pick to a graph node. **⚠ 2D only** (`dx,dy`) — see the traps below. |
| **`common/room_graph.js:_dijkstraCore` — :891-910 + `_Heap` — :1158-1161** | pure adjacency-map Dijkstra; the `graph` arg is dead. Currently **private** (not on the `API` export at :1465) — lift it to a shared module rather than exporting more of `room_graph.js`. |
| **`common/room_graph.js:fullConnectivity` — :818-861** | the island/component report, incl. its own hard-won `§NOT-EVERY-NODE-IS-A-VERTEX` lesson (:818-830): seed the node universe from *edge endpoints*, not from a node dictionary, or you invent phantom size-1 islands. Needs a one-line seed-filter parameterisation. |

### (b) REUSABLE ONLY AFTER GENERALISATION
| symbol | the coupling to parameterise out |
|---|---|
| `common/room_graph.js:_buildAdjacency` — :862-890 | keep only the `else` branch (edges carrying their own `w`). **Two traps, both must be neutralised before any number is called "cable pull length":** (1) the `E1`/`null` branch computes **XY-only** `Math.hypot(cx,cy)` (:869-871) — a vertical riser's length would vanish; (2) `UTILITY_EDGE_PENALTY = 8` (:105, applied :884) multiplies any edge touching a utility-classified room, so `shortestPath().distance` **is not metres**. Note the irony: the room graph *penalises* passing through the very cabling rooms this lane is about. |
| `viewer/navigate_find.js:_ensureRoomsCore` version-stamp block — :970-988, stamp at :1084-1098 | not code to copy, the **mandatory pattern**: `rooms_meta.version` vs the compiler constant, missing/mismatch = stale = recompile, log via `console.log` not `warn`. A tray artifact needs its own `tray_graph_meta` + `TRAY_GRAPH_V`. |
| `viewer/navigate_find.js:_roomGraphFor` — :1208-1215 | generic one-graph-per-building cache keyed on `A.activeBuilding`; only the body (`RG.buildGraph`) is room-coupled. |
| `viewer/tour.js:A._buildGraphRoute` memo — :426-436 | generic input-signature memo; only `storeyZ` is room-specific. |
| `common/room_graph.js:_astarGrid` — :1179-1223 | clean grid A* with an admissible octile heuristic (:1200), but its walkability oracle is hard-called as `_pointWalkable(graph,storey,x,y)` (:1183). Only worth generalising if a tray lane ever needs a *spatial* (clearance-aware) route; a topological pull length does not. |

### (c) ROOM-SPECIFIC — must NOT be forced onto a tray graph
- **`common/room_graph.js:buildGraph` — :217-772.** It *is* the room/door pipeline (`spatial_structure … type='IfcSpace'` :229-232; `ifc_class LIKE 'IfcDoor%' AND discipline='ARC'` :378-380). Nine edge kinds, every one a human-circulation fact. A tray graph needs its own builder; there is nothing to subclass.
- **The four island-bridging heuristics — E7 `§ORPHAN-SPINE-RESCUE` :519-534, E9 `§AMBIGUOUS-RESIDUAL-RESCUE` :487-503, E6 `§CIRC-PER-CHAIN-BRIDGE` :679-709, `§CORRIDOR-ROOM-BACKPROP` :269-326** (all log `§ISLAND_BRIDGE`). Each is justified there by real door+wall evidence for *human* circulation. **There is no equivalent evidence that two unconnected tray ends are electrically continuous. Copying any of these to reduce the 1,486 islands would be fabricating a network. The islands ARE the deliverable.**
- **`circNode` :391-399 + E2 :505-516 + `_publicHop` :941-950** — a fake `CIRC::<storey>` hub with no real position, plus the waypoint-substitution layer that exists only to hide it. A per-storey virtual hub is exactly the invented connectivity the Prime Rule forbids.
- **The door-buffer rule :465-473** (`buf = max(bx,by)/2 + DOOR_BUFFER_SLACK`) — a leaf half-span measured against Duplex. A tray joint's tolerance is a *fabrication tolerance on segment ends*, not a leaf-span buffer. Reusing 0.20 m here = a fabricated constant. Take only its **provenance discipline**: cite the measurement behind any constant.
- **The E1 two-closest tie-break :474-477** — encodes "a doorway has exactly two sides". **Measured here: tray fittings legitimately have degree 3 (992 of them) and degree 4 (37).** Forcing top-2 is the defect `§AMBIGUOUS-RESIDUAL-RESCUE` was invented to patch. Model tray fittings as multi-degree from the start.
- **E3 stair z-bridging `_e3Chain` :554-589 + `getStairGroups` :147-211** — a tray riser is a real geometric element with a real length; it needs no storey-bridging inference at all.
- **E4 exit doors :713-733, `escapeRoute` :1362-1404, `NON_ROOM_DOOR_NAMES` :107-112** — fire-escape + lift-name semantics. Nothing to do with trays.
- **The whole floor-legality stack** — `_pointWalkable` :969-1009, `_chordIllegalCount` :1016-1028, `_legalizePath` :1119-1135, `_detourCandidates/_detourDijkstra/_detourForChord` :1050-1112, `_simplifyLOS` :1228-1237, `_astarHop` :1244-1282, `_buildPolyline` :1288-1328. It answers "does a human's footstep land on real slab, per storey, in 2D". A tray is suspended and crosses slabs; its validity condition is joint continuity. `_detourCandidates` (:1063) admits only `doorwp`/`spine`/`circ` — door-portal midpoints as the entire waypoint vocabulary.
- **`common/hallway_backbone.js` — the ENTIRE module (733 lines)**: `buildBackbone` :460-531, `correlateDoorEdges` :225, `joinDoorways` :256 (`minDoorsForHallway: 3`), `growToWall` :275, `terminateAtStair` :358, `classifyCorridorRooms` :~660-712, `DEFAULT_PROFILE`. A corridor centreline *hypothesised* from ≥3 collinear doors — geometry that was never modelled. **Cable containment IS already explicitly modelled as real elements. There is nothing to infer a spine for, and inferring one would replace real geometry with a guess.**
- **`viewer/tour.js:_buildGraphRouteInner` — :437-643** — an itinerary planner for a camera (label-string room classification :453-454, area-ranked "drama" stops :494-495, per-storey budget `K` :461, `pause:'room'|'storey'` beats, `§MAJORITY-LEGAL` reject :635-640).
- **`build/room_walker.js` / `scripts/compile_rooms.py` — whole files.** Wall-raster flood-fill room compilation (`flood_rooms` py:553, `partition_by_doors` py:740, `_inscribed_rect`, `OPEN_PERIM_FACTOR`, `DOOR_SHORTFALL_RATIO 0.15`). **No nodes, no edges, no weights, no graph search** — the nearest-door BFS is over a wall-occupancy *bitmap*. Its own `§DOOR-PARTITION` guard (py:671-710) exists because flood-fill can't find rooms on sparse models — a failure mode with no tray analogue. Nothing here is a reuse candidate.

### Negative result worth recording
`grep -E 'dijkstra|astar|heapq|priority_queue|shortest_path'` across every non-vendored `.py` in both
repos returns **no graph search at all** on the Python side (only `deploy/boq_export.py`, a rate table
that happens to mention cable tray). Any compiler-side tray graph is greenfield Python; the reusable
search code is all JS.

The room precedent also carries a warning worth copying: `navigate_find.js` compiles rooms from
walls/doors and **refuses honestly (`roomsWritten=0`) if the building lacks them — never invents
rooms.** A tray walker must refuse the same way rather than bridge a gap the model does not have.

## §OPEN — ✅ items 1-3 CLOSED 2026-07-30 (survey); item 4 still open
1. ✅ **Does `rel_adjacency` reproduce the authored graph?** **NO** — precision 74.58%, recall 73.81%.
   → §AUTHORED_VS_DERIVED. The errors are *systematic*, not noise, and a better geometric rule exists.
2. ✅ **Connected-component count of the authored graph.** **1,486 components over connected nodes;
   1,945 including the 459 isolated products. Largest = 2,134 elements = 10.16% of the model.**
   → §GRAPH_MEASURED. The network is **fragmented — cables cannot be routed end to end** over the
   authored graph alone.
3. ✅ **Real pull lengths.** Measured, named pairs, in metres → §PULL_LENGTHS. **⚠ CORRECTION to this
   item's own instruction:** do **not** use `element_transforms` centres — that column is the
   placement ORIGIN, median **11.31 m** away from the element on this model. Use `elements_rtree`.
   → §SUBSTRATE_LANDMINE.
4. ✅ **CLOSED 2026-07-30 — the engineer confirmed ALL THREE of §WHAT_REVIT_CANNOT_DO are true.**
   No longer an open question. See §CONFIRMED_SCOPE.

## §STATUS
- 2026-07-30 — survey agent dispatched (graph statistics, authored-vs-derived comparison, reuse map).
  Findings land in this file. **Nothing implemented. No extractor change made.**
- 2026-07-30 — **survey COMPLETE.** §OPEN 1-3 closed with measurements; §REUSE_FROM_ROOMS replaced with
  a verified file:symbol map; four new sections appended (§GRAPH_MEASURED, §AUTHORED_VS_DERIVED,
  §PULL_LENGTHS, §SUBSTRATE_LANDMINE) plus §ANSWER and §SPEC. **Still nothing implemented; extractor,
  viewer and modeller untouched.** Logs: `§TRAY_AUTHORED`, `§TRAY_CMP`, `§TRAY_GEO`, `§TRAY_PATH`,
  `§TRAY_EDGEQ`, `§TRAY_ALTRULE`, `§TRAY_RULEC`, `§TRAY_NN`, `§TRAY_CTR`.
- Cross-references: `prompts/IFC_LARGE_PRIVATE_STRESS_TEST.md` §KUL004 (ports stripped, and why that
  may need reversing), §KUL012 (the complete 87,333-element OVERALL DB),
  `project_spatial_dependency_graph.md` (Spatial MRP — the same graph thinking, ERP side).

---

# SURVEY RESULTS — 2026-07-30 (read-only; every number below is counted, none estimated)

Scripts + logs are scratch (not committed, per the no-`.db`/no-scratch-in-repo rule); each claim
carries its `§` log line so it is re-derivable. Sources read: `CONTAINMENT.ifc` (raw STEP, streamed),
`KUL_CONTAINMENT_extracted.db` (`mode=ro`), `KUL_EQUIPMENT_extracted.db`, `Duplex_mep_extracted.db`,
`extractIFCtoDB.py`, `strip_ifc_nonessential.py`, `build/disc_walker.js`, `scripts/witness_walkback_mep.js`.

## §GRAPH_MEASURED — what the authored port graph actually is

Parsed straight from the STEP file (774,052 lines / **260,547 rooted objects** — consistent with
§KUL004's 774,041 entities + the header/footer lines). The coordinator's §MEASURED table is **exactly
right**, confirmed independently: `IFCDISTRIBUTIONPORT` 43,187 · `IFCRELCONNECTSPORTTOELEMENT` 43,187 ·
`IFCRELCONNECTSPORTS` 19,142 · `IFCFLOWSEGMENT` 11,441 · `IFCFLOWFITTING` 9,568. Nothing to correct.

```
§TRAY_AUTHORED ports=43187 rel_port_to_element=43187 rel_connects_ports=19142
§TRAY_AUTHORED ports_bound_to_element=43187 ports_unbound=0 conflicting_bindings=0
§TRAY_AUTHORED element_edges_unique=19142 port_pair_rows=19142 self_loops=0 unresolvable=0
§TRAY_AUTHORED graph_nodes=20550 product_elements=21009 products_not_in_graph=459
§TRAY_AUTHORED node_class_histogram=[["IFCFLOWSEGMENT",11111],["IFCFLOWFITTING",9439]]
```

**The graph resolves perfectly.** Every one of the 43,187 ports binds to exactly one element with zero
conflicts; every one of the 19,142 port-pairs resolves to a distinct element-to-element edge — no self
loops, no dangling references, no de-duplication needed. This is a *clean, complete, hand-authored
topology*. It is not partial data we would have to repair.

### The headline number: **1,486 components. It is NOT one navigable network.**
```
§TRAY_AUTHORED components_connected_only=1486 sizes_top15=[2134,667,458,299,298,260,251,229,218,213,211,211,182,180,171] sum=20550
§TRAY_AUTHORED components_incl_isolated=1945 singletons=459 size2=140 size_ge10=291
§TRAY_AUTHORED top1_pct_of_products=10.16
```
The largest connected run is **2,134 elements = 10.16%** of the model. 459 products are completely
isolated (no port connection at all); 140 more are lone pairs. **A cable cannot be pulled end to end
across this building on the authored graph** — any whole-building pull length would require bridging a
gap the model does not assert. That is forbidden by the Prime Rule, and it is the single most important
finding for scoping this lane.

### Shape of the network — it is a chain graph, not a mesh
```
§TRAY_AUTHORED degree_histogram=[[1,3891],[2,15622],[3,999],[4,38]]
§TRAY_AUTHORED deadends_deg1=3891 deg0_products=459 max_degree=4
§TRAY_AUTHORED ports_per_element_histogram=[[1,11],[2,19862],[3,1089],[4,45],[5,1]]
§TRAY_AUTHORED ports_with_a_connection=38284 ports_dangling=4903
```
76% of nodes have degree exactly 2 (a run passing through). **Max degree is 4** — tees (999 at degree 3)
and crosses (38 at degree 4) are the only branching. **3,891 dead ends** — these are the real cable
drop / termination candidates, and they are *data*, not a defect. **4,903 ports are authored but
connected to nothing** (11.4% of all ports) — open tray ends, i.e. where the containment stops.

### Geometric cross-validation — the authored graph is TRUE, not just present
```
§TRAY_GEO authored_AABB_gap_m n=19142 p50=0.0000 p90=0.0000 p99=0.0000 max=0.3311 zero=19139
§TRAY_GEO authored_centre_dist_via_RTREE n=19142 p05=0.091 p50=0.471 p95=4.375 max=27.864
```
**19,139 of 19,142 authored edges have a literally ZERO AABB gap** — the two elements physically touch.
Worst case in the whole file is 0.33 m. The authored topology and the geometry agree. This is the
strongest single argument for persisting ports: they are free, exact, and independently confirmed.

### The full model carries even more of it
`grep` on the 2.0 GB `OVERALL.ifc`: `IFCDISTRIBUTIONPORT` **55,561** · `IFCRELCONNECTSPORTTOELEMENT`
**55,561** · `IFCRELCONNECTSPORTS` **24,366**. So the complete E-series model has ~27% more authored
edges than CONTAINMENT alone (the extra are the EQUIPMENT-side ports — panel/busway connection points,
i.e. exactly the *sources and sinks* a pull-length query needs at the ends of a tray route).

## §AUTHORED_VS_DERIVED — geometry does NOT reproduce the authored graph, and the failure is systematic

```
§TRAY_CMP authored=19142 derived=18944 intersection=14129
§TRAY_CMP precision_derived_edges_that_are_authored=74.58% recall_authored_edges_found_by_derived=73.81%
§TRAY_CMP authored_only=5013 derived_only=4815
```
F1 = 74.19. **Answer to §OPEN 1: no.** But "18,944 ≈ 19,142" was a coincidence of totals — the two sets
differ on ~5,000 edges in *each* direction. Both error classes have a single, diagnosable cause.

### Why face-touch MISSES 5,013 real joints: MEP fittings interpenetrate, they do not abut
```
§TRAY_EDGEQ authored_only n=5013 why_face_touch_missed=[["gap_or_clash_exceeds_tol_30mm",5012],["overlap_on_other_axes_below_20mm_min_overlap",1]]
§TRAY_EDGEQ authored_only AABB_gap_m p50=0.0000 p95=0.0000 max=0.3311 zero=5011
```
**5,011 of the 5,013 missed edges have a ZERO AABB gap — the elements are touching.** `_face_touch`
rejects them anyway, because it picks the axis of *smallest* |overlap| and requires it to be ≤30 mm:
when a bend fitting's box overlaps a tray segment's box substantially on **all three** axes, no axis is
near zero, so the rule classifies a genuine coupling as a "deep clash" and discards it. The rule is
correct for its design case (two walls back to back). It is **structurally wrong for MEP**, where the
joint is a socket/flange overlap. This is a real, named defect in `derive_adjacency`, not a tolerance
that needs widening.

### Why face-touch ADDS 4,815 edges the authored graph denies: parallel trays resting on each other
Discriminator, measured per edge: is the touch axis the element's own **longest** axis (an end-butt) or
a transverse one (a tray laid across/against another)?
```
§TRAY_EDGEQ confirmed_both  n=14129 END_BUTT=12792 (90.5%) TRANSVERSE=1337 (9.5%)
§TRAY_EDGEQ confirmed_both  contact_m2 p50=0.0200  gap_mm p50=0.492 p95=1.961
§TRAY_EDGEQ confirmed_both  class_pairs=[["Seg|Fit",7112],["Fit|Seg",6700],["Fit|Fit",293],["Seg|Seg",24]]
§TRAY_EDGEQ derived_only    n=4815  END_BUTT=2262 (47.0%) TRANSVERSE=2553 (53.0%)
§TRAY_EDGEQ derived_only    contact_m2 p50=0.0171  gap_mm p50=6.832 p95=27.345
§TRAY_EDGEQ derived_only    class_pairs=[["Seg|Seg",2359],["Fit|Fit",995],["Fit|Seg",750],["Seg|Fit",711]]
```
Three independent signatures separate them:
1. **Class pair.** Real containment topology is *always* segment→fitting→segment: **13,812 of 14,129
   (97.8%)** confirmed edges are `Segment|Fitting`, and only **24** are `Segment|Segment`. The
   derived-only set is *led* by `Segment|Segment` (2,359) — parallel trays in the same cable route,
   physically touching, electrically two different runs.
2. **Touch orientation.** 90.5% end-butt when real, 47.0% when spurious.
3. **Gap.** p50 0.49 mm when real (a modelled coupling), 6.83 mm when spurious (an incidental contact
   living off the 30 mm tolerance).

### A better purely-geometric rule exists — and it nearly matches the authored graph
Scored against the 19,142 authored edges as ground truth (the first time such an oracle has existed on
this project — `witness_walkback_mep.js` states, correctly for its own substrates, that no
recorded-topology oracle was available):
```
§TRAY_ALTRULE RULE_A aabb_proximity_30mm                        edges=26629 precision=71.88% recall=99.99% F1=83.63
§TRAY_ALTRULE RULE_B  + class_pair==Segment|Fitting             edges=21166 precision=88.85% recall=98.24% F1=93.31
§TRAY_ALTRULE RULE_C  + AABBs actually intersect                edges=20106 precision=93.53% recall=98.24% F1=95.83
§TRAY_ALTRULE RULE_E  C + keep 2 nearest segments per fitting    edges=18119 precision=95.34% recall=90.25% F1=92.72
```
Shipped `derive_adjacency` = **F1 74.19**. RULE_C = **F1 95.83** from three lines of change. Note also
that RULE_A recovers **99.99%** of authored edges — i.e. **essentially every authored connection is
geometrically discoverable**; the shipped rule's low recall is entirely its own filter, not missing data.
RULE_E confirms the degree cap is the wrong lever (`§TRAY_ALTRULE authored_degree_by_class
IfcFlowFitting [[1,518],[2,7892],[3,992],[4,37]]` — capping at 2 destroys every tee and cross).

### And yet: a better geometric graph is still not the authored graph
```
§TRAY_RULEC AUTHORED         edges=19142 components=1945 largest_share=10.16% singletons=459
§TRAY_RULEC RULE_C           edges=20106 components=1540 largest_share=53.90% singletons=546
§TRAY_RULEC AUTH_UNION_RULEC edges=20442 components=1266 largest_share=57.03% singletons=307
§TRAY_EDGEQ union_components(authored ∪ shipped rel_adjacency)=589 largest_share=86.60%
```
Read that last line carefully — **the shipped rule's union looks "better connected" (86.6%) precisely
because its false positives glue unrelated runs together.** Higher connectivity is *not* the quality
metric here; a spurious side-contact between two parallel trays creates a route a cable cannot take.
This is the trap to avoid if anyone is ever tempted to tune for a bigger component.

### Verdict on §OPEN 1
**We need the ports.** They are exact (19,142/19,142 resolve), independently geometry-confirmed
(19,139 zero-gap), free (already in the file), and they carry a distinction no bbox rule can ever
recover: *this* contact is a coupling, *that* one is two trays touching. Geometry with a fixed
`derive_adjacency` (RULE_C) is a good **fallback for models that ship no ports** — and it should be
built, because most of the fleet has none — but it is a 93.5%-precision approximation of something we
are currently deleting at 100% fidelity.

## §PULL_LENGTHS — yes, the graph is metrically usable; here are real metres

Node position = `elements_rtree` AABB centre. Edge weight = Euclidean centre-to-centre (a centreline
approximation over a chain whose median hop is 0.47 m). **Not** `element_transforms.center` — see
§SUBSTRATE_LANDMINE.

```
§TRAY_PATH authored_edges_with_geometry=19142 total_centreline_sum_m=22406.3
§TRAY_PATH edge_len_m p05=0.091 p50=0.471 p95=4.375 max=27.864
§TRAY_PATH longest_elements=[[55.53,"Cable Tray with Fittings:Trunking:50354710"],[55.15,"…:98393108"],[54.09,"…:50354686"]]
```
**~22.4 km of containment centreline in this one model.** (Single longest element: a 55.53 m trunking run.)

### Largest authored component — a measured 324.71 m pull
```
§TRAY_PATH comp0 n=2134 bbox_span=(100.0,84.2,11.5)m storeys=[["Level 0",2052],["Level 0.5 Plenum - Mezzanine",77],["0.0 - G.F.L",4],["Level 1",1]]
§TRAY_PATH comp0 DIAMETER pull_len=324.71m hops=249 straight_line=41.06m tortuosity=7.91
§TRAY_PATH comp0   A=2W5MtY1$rFROvHu5DQvtiD [Cable Tray with Fittings:Trunking:50354684] storey=Level 0.5 Plenum - Mezzanine
§TRAY_PATH comp0   B=2Tm3yzBML8PRVWWPREg0ua [Cable Tray with Fittings:Trunking:71598857] storey=Level 0
§TRAY_PATH comp0   reachable_from_A=2134/2134
```
**324.71 m of cable to travel 41.06 m of straight-line distance — a tortuosity of 7.91×.** That single
number is the business case for this lane: nobody estimates a 7.9× detour factor by eye off a drawing,
and getting it wrong is the difference between a drum of cable that reaches and one that does not.

Three more named real pairs in the same component (all fully reachable, no bridging):

| from | to | straight-line | **pull length** | tortuosity |
|---|---|---|---|---|
| `…Trunking:93688505` | `…Trunking:73853020` | 100.17 m | **169.20 m** | 1.69× |
| `…Trunking:50355079` | `…Trunking:116716247` | 91.94 m | **137.76 m** | 1.50× |
| `…Cable Tray:117484455` | `…Trunking:50349760` | 94.14 m | **184.12 m** | 1.96× |

Other components (each internally 100% reachable): `comp1` n=667, diameter **141.00 m** over 140 hops
(straight 50.43 m, 2.80×); `comp2` n=458, diameter **218.65 m** over 168 hops (straight 70.28 m, 3.11×).

### Cross-component: honestly UNREACHABLE
```
§TRAY_PATH cross_component_reach: from comp0 node, reachable=2134 ; comp1 node in reach=False
§TRAY_PATH components_spanning_multiple_storeys=154/1945
```
A query between two islands must return **UNREACHABLE with the island ids**, never a number. 154
components do genuinely span storeys (real risers exist and are modelled) — so vertical routing needs
no stair-style inference, which is why room-graph E3 must not be copied.

For reference, the best *fallback* graph (authored ∪ RULE_C) reaches a single 11,981-element component
spanning 103.2 × 93.7 × 18.9 m across all six main storeys, whose diameter is a **401.30 m** pull over
209 hops (`Cable Tray:116791876` @ Level 0 → `Trunking:98393118` @ COOLING TOWER, straight 87.57 m,
4.58×). Useful as an upper bound; **not** to be presented as measured truth, since ~6.5% of RULE_C's
edges are false.

## §SUBSTRATE_LANDMINE — `element_transforms.center_*` is the placement ORIGIN, not the element

This is the most consequential incidental finding, and it invalidates a step written into §OPEN 3 itself.

```
§TRAY_GEO transform_source=[('ifc_extract',21009)]
§TRAY_GEO |et.center - rtree.center| n=21009 p50=11.3127 p95=63.3970 max=86.4332 exact_zero=0
§TRAY_GEO rtree_extent_X p50=0.200 p95=2.408 max=55.528   (elements are SMALL; the offset is not a half-length)
```
Cause, read from source not guessed: `extractIFCtoDB.py:1268` sets `center = mat4[:3, 3]` — the
**translation column of the placement matrix**. The AABB (`elements_rtree`, line 1437) is computed
separately from the rotated local vertices. For Revit-exported MEP whose family geometry is authored in
project coordinates, the two are unrelated. Both get the same `§NORMALIZE` offset (lines 1555-1566), so
this is not a normalisation bug — it is what the column *means*.

Fleet-wide, not KUL-specific:
```
§TRAY_CTR KUL_CONTAINMENT_extracted.db n=21009 p50=11.3127 p95=63.3970 max=86.4332 over1m=11536
§TRAY_CTR KUL_EQUIPMENT_extracted.db   n=292   p50=1.1425  p95=3.8556  max=15.7231 over1m=167
§TRAY_CTR Duplex_mep_extracted.db      n=1169  p50=0.0967  p95=3.6400  max=18.0301 over1m=248
```
(`Terminal_extracted.db` / `Duplex_extracted.db` under `deploy/buildings/` predate `elements_rtree` and
could not be checked this way.)

### This already breaks the existing MEP router, measurably
`build/disc_walker.js:routeChains` → `_loadXYZ` / `_loadXYZB` read
`element_transforms.center_x/y/z` (+ `bbox_*`) and nn-pair each fitting to its nearest segment. Scored
against the authored oracle on KUL_CONTAINMENT — the first time `routeChains`' strategy has had a
recorded-topology oracle at all:
```
§TRAY_NN pos=et    face=0 bound=1.0m paired=2    noNbr=9566 precision_vs_authored=0.00% edge_recall=0.00%
§TRAY_NN pos=et    face=1 bound=3.0m paired=657  noNbr=8911 precision_vs_authored=0.00% edge_recall=0.00%
§TRAY_NN pos=rtree face=0 bound=1.0m paired=9063 noNbr=505  precision_vs_authored=78.89% edge_recall=37.35%
§TRAY_NN pos=rtree face=1 bound=1.0m paired=9525 noNbr=43   precision_vs_authored=90.07% edge_recall=44.82%
```
**With the column it actually reads, the engine pairs 2 of 9,568 fittings and gets 0.00% precision. With
`elements_rtree` centres and its own `_nnPassFace` line-distance mode it gets 90.07%.** Same algorithm,
same building — the only variable is the position substrate. `routeChains` is not broken; it is being
fed a column that does not mean what it is used for. (Its `§FACE` mode, `_segLine`/`_ptSeg`/`_perpHalf`,
is the right idea and earns +11 points of precision — keep it.)

Also note the structural ceiling: nn gives **one** leg per fitting, so edge recall plateaus at ~45%
however good the positions are. `witness_walkback_mep.js` already documents this honestly as a
"junction-degree coverage" gap. A tray graph needs *all* legs — the measured degree profile is
`[[1,518],[2,7892],[3,992],[4,37]]` — so an all-pairs rule (RULE_C) or the ports, not nn.

**Scope note:** this section is a finding, not a change. No fix applied to `extractIFCtoDB.py`,
`disc_walker.js`, or any consumer. Whether other `element_transforms.center` consumers are affected is
**unknown** — not surveyed here (see §THREE_WAY (c)).

## §ANSWER — what the BIM engineer most likely meant, in plain language

He is almost certainly talking about **#1, cable pull lengths and routing through the containment**, and
he is right that the big tools do not do it. Ranked by what the measurements support:

1. **Cable pull lengths / which route a cable takes through the tray.** (I) Revit's electrical circuits
   are *logical* — a panel-to-load relationship with no physical path through containment; the tray
   model and the circuit model are separate universes in the same file. (M) So the question "how many
   metres, following the trays" is a shortest-path problem, and this building's answer is **324.71 m
   between two elements 41.06 m apart** — a **7.91×** factor no one eyeballs. (M) 22.4 km of centreline
   and **3,891 authored dead ends** (drop/termination candidates) is a spreadsheet nobody wants to keep
   by hand. This is where his manual work goes.
2. **Auto-routing the tray itself.** (I) Revit's *Generate Layout* auto-routes pipe and duct; there is
   no equivalent for cable tray or conduit — every run is drawn by hand. (M) 11,441 segments + 9,568
   fittings, and the model shows the human's fingerprints all over it: he *did* wire up the connectors
   (19,142 of them, 19,139 geometrically exact), and he left **4,903 ports open** and the network in
   **1,486 pieces**. That is what hand-drawn containment looks like.
3. **Tray fill %, power/data segregation, bend radius.** (I) Manual checks. (M) Not measurable from
   this file — CONTAINMENT carries no cables at all, only the containment. Fill% needs a cable schedule
   we do not have.

**The sharpest thing to tell him:** *"your model already contains the answer — you wired 19,142
connectors and we've been throwing them away on import. What you cannot get from Revit, you can get
from your own IFC."* And the honest caveat in the same breath: the network is in 1,486 pieces, so
today it answers "how long within this run", not "panel to rack across the building" — the two ends
must be in the same run, or the missing links have to be closed in the model first.

**Still unconfirmed with him. Ask.** (§OPEN 4)

## §SPEC — what we would build (spec-first; nothing implemented)

**Claim to witness before any code:** *W-TRAY-GRAPH — for a building whose IFC carries
`IfcRelConnectsPorts`, the compiled tray graph reproduces the authored edge set exactly (edge count
equal, set difference empty), reports its component count without bridging, and returns a pull length
in metres for two elements in the same component / `UNREACHABLE` for two in different ones.*

### T1 — persist the ports (the one extractor change, and it is small)
`extractIFCtoDB.py` already declares `port_elements` (:184) and `port_connections` (:192) and never
writes them. Fill them: walk `IfcRelConnectsPortToElement` → `port_elements(port_guid, element_guid,
flow_direction, local_x/y/z)`; walk `IfcRelConnectsPorts` → `port_connections(port_a_guid,
port_b_guid)`. `IfcDistributionPort` **stays** in `NON_GEOMETRIC_CLASSES` (it has no mesh — that list is
about geometry, and it is correct); ports are read as *relationships*, on the same footing as
`IfcRelVoidsElement` / `IfcRelFillsElement`, which the extractor already handles. Cost: 43,187 + 19,142
rows for CONTAINMENT. Justified by §GRAPH_MEASURED + §AUTHORED_VS_DERIVED, not by preference.

### T2 — REVERSE the port strip in `strip_ifc_nonessential.py --tier model`
`§KUL004`'s stated ground was *"nothing consumes them"*. After T1 something does. Remove
`'IFCDISTRIBUTIONPORT'`, `'IFCRELCONNECTSPORTTOELEMENT'`, `'IFCRELCONNECTSPORTS'` from the drop set
(the file's own line 80) — or gate them behind a flag. **The §KUL004 losslessness proof stays valid; it
proved losslessness against an extractor that ignored ports, and that premise is what changes.** Cost:
CONTAINMENT's model tier goes from -45.2% to roughly -31.6% (ports were 13.6% of the file). The
`--tier meta` (pset-only) tier is unaffected and remains the safe default for RAM-driven stripping.

### T3 — fix `derive_adjacency` for MEP (the fallback path — most of the fleet ships no ports)
Add RULE_C as an MEP branch of `_face_touch`, provenance `derived:mep-coupling` so it never masquerades
as a face-touch: candidate pairs from the rtree within 30 mm, **require** the class pair to be
segment↔fitting, **require** the AABBs to actually intersect, and **drop** the smallest-|overlap| ≤ tol
test that is currently rejecting 5,011 zero-gap real joints. Measured: F1 74.19 → **95.83**. Do **not**
cap degree (kills 1,029 tees/crosses). Do **not** widen the tolerance — the false positives live in the
existing 30 mm, they are not beyond it.

### T4 — the tray graph artifact + walker
- **Nodes** = `elements_meta` rows whose `ifc_class` ∈ {`IfcFlowSegment`,`IfcFlowFitting`,
  `IfcCableCarrierSegment`,`IfcCableCarrierFitting`}, position = **`elements_rtree` AABB centre**
  (§SUBSTRATE_LANDMINE — never `element_transforms.center`).
- **Edges** = `port_connections ⋈ port_elements` when present; else T3's derived edges; **provenance
  stamped per edge**, and the two are never silently mixed in a reported number.
- **Weight** = Euclidean centre-to-centre in **3D** metres, no penalty multiplier, no XY-only hypot.
- **Artifact** = a compiled, version-stamped table (`tray_graph` + `tray_graph_meta.version` /
  `TRAY_GRAPH_V`), following `navigate_find.js:_ensureRoomsCore`'s staleness pattern (:970-988, stamp
  :1084-1098) so consumers self-heal.
- **Search** = `viewer/navigate_grid.js:graphAStar` (:411-479) unchanged, with a tray-derived
  `template`. Two known adaptations: its heuristic is 2D (`hx,hy` at :462-463) — still **admissible**
  for a 3D metric graph (2D ≤ 3D ≤ path cost), so correctness holds, it is just less informed; and its
  open list is a linear scan, so swap in `room_graph.js:_Heap` (:1158-1161) before running 21k nodes.
  `nearestNode` (:481-489) is 2D and **must** take z for tray picking (risers stack).
- **Islands** = `room_graph.js:fullConnectivity` (:818-861), seeded from **edge endpoints** per its own
  `§NOT-EVERY-NODE-IS-A-VERTEX` lesson. **Report them. Never bridge them.**
- **Refuse honestly** — no `IfcRelConnectsPorts` and no MEP class rows → `traysWritten=0` with a reason,
  exactly as `ensureRooms` refuses a building with no walls/doors. An `UNREACHABLE` answer names both
  island ids and their sizes.
- Oracle for the witness: the authored edge set itself where present, and it must **fail loud if its own
  reference data is empty** (a building with zero `IfcCableCarrier*`/flow rows must not report
  "0 islands, all connected").

### T5 — the deliverable a BIM engineer would actually use
`pullLength(fromGuid, toGuid)` → `{metres, hops, path[], straightLine, tortuosity, provenance}` or
`{unreachable: true, islandA, islandB, sizeA, sizeB}`; plus a per-island report (element count, storeys
spanned, centreline metres, dead-end count) and the dead-end list as termination candidates. That last
one is directly the 3,891 number, and it is the cheapest useful thing in this whole spec.

### Sequencing
T1 → T4 → T5 answers the user's question on KUL with exact data. T3 is the independent, fleet-wide win
(and the only path for models with no ports). T2 must land with T1 or the strip silently re-breaks it.
**§SUBSTRATE_LANDMINE is NOT in this spec** — it is a separate finding affecting existing engines, and
it deserves its own scoped session rather than being smuggled in here.

## §THREE_WAY — measured / industry knowledge / genuinely unknown

**(a) MEASURED here, on these files, this session** — authored graph resolution (43,187 ports, 19,142
edges, zero conflicts); **1,486 / 1,945 components, largest 2,134 = 10.16%**; degree profile
`[[1,3891],[2,15622],[3,999],[4,38]]`; 4,903 dangling ports; 19,139/19,142 zero-gap geometric
confirmation; precision **74.58%** / recall **73.81%** of `rel_adjacency` vs authored, and both root
causes (5,011 zero-gap misses from the smallest-overlap test; 53% transverse + `Segment|Segment`-led
false positives); RULE_A/B/C/E scores up to **F1 95.83**; **22,406.3 m** total centreline; the named
pull lengths (**324.71 m / 41.06 m / 7.91×**, 169.20, 137.76, 184.12, 141.00, 218.65 m);
`element_transforms.center` p50 **11.31 m** off the AABB centre with the source line that causes it
(`:1268`) and the fleet spread; `routeChains`' nn strategy at **0.00%** precision on the column it reads
vs **90.07%** on rtree centres; OVERALL.ifc's 55,561 ports / 24,366 connections; ports absent from
`CONTAINMENT_model.ifc` (grep = 0) confirming §KUL004's strip; and every §REUSE_FROM_ROOMS
file:symbol/line above, spot-checked against source.

**(b) INDUSTRY KNOWLEDGE — asserted, NOT measured by us** — Revit's *Generate Layout* auto-routes pipe
and duct but has no cable-tray/conduit equivalent; Revit electrical circuits are logical (panel→load)
and do not path through containment, so pull lengths and tray fill are manual/Excel work; tray fill %,
power/data segregation and bend-radius checks are manual; `Oglaend System` is a cable-ladder
manufacturer and "containment" is electrical-trade shorthand for tray/ladder/basket/trunking/conduit.
**We ran no Revit and read no Autodesk source. Do not upgrade any of these to "measured".**

**(c) GENUINELY UNKNOWN** — (1) **Which of the three the engineer meant** — §OPEN 4, needs him. (2)
**Whether the 1,486 islands are a modelling artifact or physical reality** — some are surely real
(containment genuinely stops), some are surely unwired connectors; nothing in the file distinguishes
them, and no amount of geometry will. (3) **Whether the other `element_transforms.center` consumers are
affected** by §SUBSTRATE_LANDMINE — `routeChains` demonstrably is; every other consumer is unaudited.
(4) **Tray fill / segregation** — CONTAINMENT carries containment only, no cables; unanswerable without
a cable schedule. (5) **Whether EQUIPMENT's 292 elements + their ports connect the tray network to
panels** — the panel-to-rack query needs that join and it was not attempted here (EQUIPMENT is a
separate DB; the merged 87,333-element OVERALL DB exists per §KUL012, and its port tables must be empty
too since `grep -rn 'INSERT.*port_elements\|INSERT.*port_connections'` across the whole repo returns
**zero** write sites — that is a *code* measurement, though, not a `SELECT COUNT(*)` on that particular
DB, which was not completed). (6) **RULE_C's transferability** — it is tuned and scored on ONE building;
whether F1 ~96 holds on Terminal/Duplex MEP is untested.


## §CONFIRMED_SCOPE — the engineer confirmed all three (2026-07-30)
The user relayed it plainly: *"The engineer says your 3 issues are true."* So §WHAT_REVIT_CANNOT_DO is
not a ranked guess any more — **pull lengths, tray auto-routing, and fill/segregation are all real,
all manual today.** Three consequences, and one of them is a warning.

**1. The scope is wider than §SPEC assumes, but the SUBSTRATE is the same for all three.**
Every one of the three needs the same thing first: **the authored port graph, persisted** (T1) — or,
for the fleet-wide case with no ports, **a working geometric adjacency rule** (T3). Pull lengths need
it to traverse; fill needs it to know which cables share a segment; auto-routing needs it to know what
connects to what. **T1 + T3 do not get bigger because the scope did.** Build them once.

**2. The 1,486-component finding now bites harder, not less.** With only pull-lengths in scope, a
fragmented graph merely limits the answer to within-run. With auto-routing in scope, those 1,486
islands and 3,891 dead ends are *exactly the defects the engineer would want flagged* — a tray run
that terminates in mid-air is a modelling error or a genuinely unrouted leg, and today nothing tells
him which. **The cheapest real deliverable on this whole page is the dead-end / disconnected-island
report (T5's 3,891 number). Ship that before anything clever.**

**3. ⚠ Do NOT read "all three are true" as "build all three."** Confirmation of a pain point is not a
prioritisation, and the user has not asked for an implementation. What it authorises is treating the
substrate work (T1/T2/T3) as justified rather than speculative. Fill % in particular needs data that
**does not exist in any file we hold** — there is no cable schedule (§THREE_WAY lists it as unknown),
so #3 cannot be built from the data centre alone no matter how confirmed the need is. **Ask what he has for
cables before promising anything on fill.**

### The one thing still worth asking him
Not "which of the three" — that is settled. Ask instead: **are the 1,486 disconnected components real,
or modelling artifacts?** Nothing in the IFC distinguishes them (§THREE_WAY), and the answer decides
whether T4's router should bridge gaps under a tolerance or refuse them outright. It is the difference
between a useful tool and one that invents connections — which the PRIME RULE forbids.

## §PRIORITY — the engineer said **#2 FIRST**, and a cable schedule is coming (2026-07-30)
Relayed by the user: *"He said #2 first and cable schedule is a coming shortly."*

**My §ANSWER prediction was wrong on priority.** I argued #1 (pull lengths) was the likely meaning
because it is the clean graph problem. He wants **#2 — auto-routing the tray itself**. Correcting the
record here rather than leaving the prediction standing; the *measurements* in §GRAPH_MEASURED,
§AUTHORED_VS_DERIVED and §PULL_LENGTHS are unaffected, only the ranking was.

### Why #2 is a different KIND of problem — read this before speccing it
#1 and #3 are ANALYSIS: traverse or tally something already in the model. **#2 is GENERATIVE** — it
produces tray runs that do not exist yet. That collides directly with the PRIME RULE (*EXTRACT OR
COMPILE ONLY. Never invent*), so the framing has to be right from the start:

**Auto-routing is COMPILING, not inventing — but only if every rule it obeys was MINED, not guessed.**
That is this project's existing doctrine (`project_hba_compile_not_model.md`, and `room_walker`
compiling rooms deterministically from walls). A generated route must carry
`provenance='compiled:…'` and be presented as a **proposal**, never as extracted truth.

### The rule substrate ALREADY EXISTS — and it is measured, not invented
`build/terminal_rules.db` (mined by the RosettaStone gate runs, provenance on every row):

| table | rows | what it holds | example |
|---|---|---|---|
| `rule_routing` | 11 | per-discipline joint gaps | `PLB IfcPipeFitting→IfcPipeSegment nn avg_gap_m=0.123 min=0.014 max=0.88 n_measured=200 provenance=measured:terminal/nn-chain` |
| `rule_avoidance` | 10 | inter-discipline min clearance + who yields | `ACMV|ELEC min_clear_m=0.453 yields=ELEC n_measured=2403 provenance=measured:terminal/global-p05` |
| `rule_connector` | 2 | connector face/type/standoff | `ELEC IfcLightFixture LIGHT TOP SUPPLY_IN 20mm → ELEC_CONDUIT` |
| `rule_joint_piece` | 6 | fitting dimensions per class | `ACMV IfcDuctFitting DUCT_FITTING 347.5mm × 825mm n_measured=410` |

**⚠ The gap that matters: there is NO cable-tray/containment rule in there.** Those rows are mined from
Terminal (ACMV/PLB/ELEC/FP conduit) — nothing for ladder/tray. So #2 on KUL cannot run off today's
rules DB.

### The loop that closes — and it is the whole point
**The engineer's own 19,142 hand-authored connections ARE the training data.** Mine `rule_routing` /
`rule_joint_piece` for ELEC containment from CONTAINMENT.ifc's authored port graph, then replay those
patterns to route. The survey already measured the rows that would be written: real joints are
**97.8% `Segment|Fitting` at p50 gap 0.49 mm** (§AUTHORED_VS_DERIVED). That is a `rule_routing` row
waiting to exist, with `n_measured=19142` and provenance `measured:the data centre/authored-ports`.

So he hand-built the tray once; we extract HIS pattern and replay it. Nothing invented — his geometry,
his gaps, his fitting choices. **This makes T1 (persist the ports) a hard prerequisite for #2, not just
for #1.** Without ports there is no pattern to mine.

### Revised sequencing
1. **T1 persist ports** + **T2 stop stripping them** — now the prerequisite for the engineer's OWN
   priority, not a nice-to-have.
2. **Mine ELEC-containment rules** from the authored graph into `rule_routing`/`rule_joint_piece`
   (new: `measured:the data centre/authored-ports`). This is the RosettaStone pattern applied to a discipline
   it has never covered.
3. **T5 dead-end / island report** — still ship this first if anything ships early. 3,891 dead ends and
   1,486 components are defects he is currently finding by eye, and it needs no routing engine at all.
4. **Route** = A* over free space, obeying mined clearances (`rule_avoidance`) and replaying mined
   joints. Output labelled a proposal.
5. **Where it lands is the Modeller, NOT the Viewer** — routing WRITES geometry. That is
   `kernel_ops` / authoring territory. Do not bolt a generator into the read-only viewer path.

### Cable schedule incoming → #3 becomes real
Fill/segregation was blocked on data we do not hold (§THREE_WAY). **A schedule is coming shortly**, so:
do NOT build #3 now, but do NOT design it out either — the persisted port graph (T1) is the natural
place to hang a cable→segment assignment. **When it arrives, first question: does it name tray
segments/routes, or only from-panel/to-load?** If the latter, #3 still needs #1's pathfinding to infer
which segments a cable traverses — which is why T1 serves all three.

## §PATH_THEN_PLACE — the decomposition (user, 2026-07-30). **This is the architecture. Follow it.**
User: *"yes it belongs to the modeller.. but pathing is, so what if we just calculate pathing first,
then placement later?"*

**Adopt this.** It splits #2 at exactly the right seam and resolves the PRIME RULE tension that
§PRIORITY flagged — because the two halves have genuinely different natures:

| | PATHING | PLACEMENT |
|---|---|---|
| output | a polyline + cost, in metres | tray segments + fittings, real geometry |
| writes anything? | **NO — pure computation** | yes, authored objects |
| PRIME RULE | not generative at all; a derived measurement | generative — needs mined rules + `provenance='compiled:…'` |
| lives in | read-only analysis (Viewer / CLI) | **Modeller / `kernel_ops`** |
| verifiable by | numbers: length, clearance, bend count — asserted programmatically | needs the full authoring + undo + op-log path |
| blocked on | nothing beyond T1 | mined containment rules that DO NOT EXIST yet (§PRIORITY) |

**The payoff: pathing is deliverable NOW and placement is not.** Placement needs cable-tray
`rule_routing`/`rule_joint_piece` rows that no rules DB currently holds. Pathing needs none of them.

### Why pathing is the right shared primitive — it serves ALL THREE confirmed issues
- **#1 pull lengths** = path length over the tray graph that **already exists**
- **#2 auto-routing** = path over **free space** → hand that polyline to placement later
- **#3 fill/segregation** = *which segments a cable traverses* — that is a path, and it is how a
  from/to-only cable schedule gets turned into per-segment occupancy

**One engine, two graph sources, three consumers.** Build the engine once.

### ⚠ The two graphs are DIFFERENT — same A*, do not conflate them
| | #1 / #3 | #2 |
|---|---|---|
| nodes | existing tray segments/fittings | free-space cells / waypoints |
| edges | authored `IFCRELCONNECTSPORTS` (19,142) | clear moves between voids |
| cost | real centreline length | length + bend penalty + clearance violation |
| may it bridge a gap? | **NO** — return UNREACHABLE (1,486 components are real, §GRAPH_MEASURED) | yes, that is its job — free space is meant to be traversed |

Getting this backwards is the failure mode: a #1 query that bridges gaps invents cable that cannot be
pulled; a #2 route that refuses gaps can never route anything.

### Shared with the fly-tour lane — do not build the free-space graph twice
#2's free-space graph is **the same problem** as `FLY_TOUR_CORRIDOR_GRAPH.md` §MEP_ONLY_FREE_FLY /
§MOF-2 ("regard spaces as arbitrary corridors"), and it hits the same measured wall recorded there:
`common/storey_raster.js` + `scripts/build_storey_walkable_raster.js` exist, but the builder takes its
extent from `ifc_class LIKE 'IfcSlab%'` and **the data centre has 1 slab**; and AABB-as-obstacle over-blocks
badly because a tray's AABB dwarfs the tray. **Measure walkable fraction per storey BEFORE committing
to AABB occupancy — one measurement decides both lanes.** If it comes out near zero, both need real
mesh occupancy, not boxes.

### Order of work, revised
1. **T1 persist ports** — unblocks everything, still the one prerequisite.
2. **Pathing engine over the AUTHORED graph** (#1) — deliverable, numerically witnessable
   (`§TRAY_PATH` already proves the maths: 324.71 m / 249 hops / tortuosity 7.91), refuses across
   components. **Ship this.**
3. **T5 dead-end / island report** — 3,891 dead ends, 1,486 components; needs no engine, and it is
   what makes the graph trustworthy enough to route on.
4. **Walkable-fraction measurement** — one number, serves both this lane and §MOF-2.
5. **Free-space pathing** (#2 half one) — still read-only, still just a polyline.
6. **Placement** (#2 half two) — Modeller, after containment rules are mined. **Not before.**

Cable schedule: not yet on this machine (checked `~/Downloads` 2026-07-30 — no `*cable*`/`*master*`
match). When it lands, see §PRIORITY's question: does it name tray segments, or only from/to?

## §CABLE_SCHEDULE — it arrived, and it answers §PRIORITY's question (2026-07-30)
`Master Cable List 30.06.2026.xlsx`, 3.0 MB, 17 sheets. Copied to
`~/bim-ootb/IFC/KUL/` (private, local-only — covered by `origin/main`'s `.gitignore:72 IFC/KUL/*`).
Read-only inspection via `openpyxl`; nothing modified.

### The answer: **FROM/TO ONLY — no tray segments named.**
`MV CABLE SCHEDULE` / `LV CABLE SCHEDULE` header row (r4):
`From | Location | To | Location | Cable Specification | … | Cable Lth | Cutting Lth (m) | No. of Cable | Status Cable Contain | Status Cable Cutting | Start/End Date`

So §PRIORITY's question is settled the harder way: **#3 (fill/segregation) CANNOT be done from this
file alone — it needs pathing to infer which tray segments each cable traverses.** Confirms
§PATH_THEN_PLACE: pathing is the shared primitive, and #3 is downstream of it.

### ⭐ The most valuable thing in the file: HAND-COMPUTED LENGTHS = ground truth
| sheet | runs | runs with a length | total hand-computed |
|---|---|---|---|
| MV CABLE SCHEDULE | 22 | 21 | **1,052 m** |
| LV CABLE SCHEDULE | 306 | 303 | **22,366 m** |

`Cable Lth` is the engineer's own figure per run; `Cutting Lth` is that plus slack (e.g. HVSS→MV-A:
`Cable Lth 168.0`, `Cutting Lth 175.0`). **This is #1 (pull lengths) caught in the act being done by
hand — 324 runs of it.** It also hands us a real WITNESS rather than an assertion:

> **W-PULL-LENGTH-VS-ENGINEER** — path `HVSS → MV-A` over the authored tray graph and compare against
> his 168.0 m. Then `HVSS → MV-B` (146.0 m), `MV-A → RMU-HS` (64.0 m). Agreement within a stated
> tolerance validates the engine against the human; disagreement is a finding either way. **Do not
> ship a pathing engine without running this — the answer key already exists.**

### ⚠ A coincidence to NOT build on
LV hand-computed total **22,366 m** vs §PULL_LENGTHS' measured total tray centreline **22,406.3 m** —
within **0.18%**. Striking, and **probably coincidence**: in a datacentre a single tray carries many
cables, so total cable length should EXCEED total tray length substantially, not equal it. Flagged
because it will tempt someone. **Per-run comparison (W-PULL-LENGTH-VS-ENGINEER) is the real test;
the aggregate agreeing means nothing on its own.**

### §CS-JOIN — the join problem nobody has solved yet
Endpoints are **equipment/panel names, not GUIDs**: `HVSS`, `MV-A`, `MV-B`, `RMU-HS`, `HSSB`,
`GEN-HS`, `HUPP-XFMR`, `MEDS-XFMR-1.1A…`, `CH-1.1-01`, `CHCOP-1.1A` (MV 21 distinct, LV ~294).
`Location` is a room name: `Site Substation`, `MV Room First Floor`, `Admin Electrical Room E1.1`,
`Electrical Room E1.1/E2.1`, `Catcher Room C1.1/C2.1`.

**To path a cable we must first resolve those names to elements.** Candidate source: `EQUIPMENT.ifc`
(292 elements — the panels/transformers). **Unverified — nobody has checked whether its element names
match this vocabulary.** That is the next cheap measurement, and it gates everything downstream of it.
Note the rooms are also unresolvable today: the data centre has `IfcSpace=0`, so `Location` has nothing to bind
to either.

### Data hygiene — the LV sheet needs cleaning before use
`LV CABLE SCHEDULE`'s distinct-endpoint set contains numeric junk (`0.2772277228`, `84.0`, `1241`,
`61795`) leaking from merged/spilled cells, so **~294 is inflated** — the true count is lower. Rows are
also double-spaced (data on odd rows). Any parser must handle both. Other sheets present but not yet
read: `MV/LV Cable Drum`, `Material Tracking List`, `List of Equipment`, `Cable lug (by room)` —
`List of Equipment` may be the §CS-JOIN key and is worth reading first.

### Bonus find — a 4D hook nobody asked for
`Status Cable Contain` (containment ready?), `Status Cable Cutting`, `Start Date` / `End Date` with real
progress (`Done (25/4/2026)`, `Ongoing`). **The schedule already tracks containment readiness per cable
run** — i.e. it is a 4D progress feed keyed to the very trays we modelled. Recorded, not pursued.

## §DEFERRED_DECISION — where this surfaces (user, 2026-07-30)
User: *"decide later when put up in Find Panel as a feature or in Modeller when it stablize later in
other session."* **Do NOT decide this now and do NOT let it block the pathing work.** Pathing is
read-only and surface-agnostic (§PATH_THEN_PLACE) — build the engine, defer the UI seam. Revisit only
once pathing is stable, in its own session.

## §CS_JOIN_MEASURED — the join works, and the ceiling is a MISSING MODEL, not a naming problem
Measured 2026-07-30. Closes §CS-JOIN's "unverified".

### The join key: the MIDDLE segment of the Revit `Family:Type:Id` name
`EQUIPMENT.ifc` element names are `Family:Type:Id`, and **the Type segment IS the cable list's tag**:
```
33kV MV-A1 : MV-A : 56715819                                   -> MV-A          ✅ in the schedule
(20260511) C18_Enclosure-6000L_GEN-HS : GEN - HS : 60412595     -> GEN-HS        ✅ (space variant)
```
292 elements, 292 distinct names, 274 distinct Type tags. **The vocabularies are the same one.**

### Match rate, and what each normalisation step buys
| pass | endpoints matched | runs with BOTH ends resolvable |
|---|---|---|
| exact + hyphen-space (`GEN - HS`→`GEN-HS`) | 81 / 300 = **27.0%** | 50 / 325 = 15.4% |
| **+ strip `(…)` suffix, collapse hyphens (`CH-MEDS`→`CHMEDS`), map breaker positions `-BIB/-MIB/-MOB` to parent panel** | **137 / 298 = 46.0%** | **134 / 325 = 41.2%** |

The `-BIB/-MIB/-MOB` suffixes are breaker positions *inside* a panel (e.g. `CHUPP-1.1MA1-MIB` →
`CHUPP-1.1MA1`, which does exist) — resolving them to the parent panel is correct, not a fudge.

### The remaining 54% is MECHANICAL PLANT THAT IS NOT MODELLED — verified, not assumed
161 unmatched endpoints group cleanly by prefix, and they are all mechanical:
`EF` 28 (exhaust fans) · `DAHU` 20 · `MSDB` 18 · `CRAC` 10 · `GPP` 9 · `HTP` 6 · `CH`/`CHWP`/`CT`/`CWP` 4 each.

Searched **both** models for them:

| prefix | in OVERALL_complete | in EQUIPMENT | needed |
|---|---|---|---|
| CRAC | 3 | 0 | 10 |
| MSDB | 3 | 3 | 18 |
| DAHU · EF- · CHWP · CH-1.1 · CT- · CWP · GPP | **0** | **0** | 71 |

**So `EQUIPMENT.ifc` is the ELECTRICAL/genset plant only** (MV switchgear, RMU, GEN, UPS, distribution
panels) — the mechanical plant the LV cables feed is in **no KUL file we hold.** No amount of string
normalisation fixes that.

**⛔ ASK THE BIM PERSON: is there a mechanical-equipment IFC (chillers, CRACs, AHUs, pumps, fans)?**
That single file would take the join from 46% to potentially near-complete. Until it arrives, **41.2%
of runs are pathable end-to-end and that is the honest ceiling** — enough to build and validate the
engine (§CABLE_SCHEDULE's `W-PULL-LENGTH-VS-ENGINEER` needs only `MV-A→RMU-HS` etc., all of which
resolve), not enough to deliver a complete cable-length report.

## §CABLE_SPEC_STD — use standard cable data, per the user (2026-07-30)
User: *"BIM person shall send cable thickness if use but do use std as in practice today as we want to
address general needs."* **So: do NOT wait for KUL-specific diameters, and do NOT invent them.**

### What the schedule already gives — 100% machine-readable
`§CABLE_SPEC rows_with_spec=325 regex_parsed=325 (100.0%) distinct=27`. Format is consistent:
```
4 x 1C 300 MM.SQ CU/XLPE/LSHF + 1 x 1C 150 MM.SQ     (x86, the most common)
1 x 4C 16  MM.SQ CU/XLPE/LSHF + 1 x 1C 16  MM.SQ     (x54)
8 x 4 x 1C 300 MM.SQ CU/XLPE/LSHF + 4 x 1C 300       (x14 — nested sets)
```
Parses to `sets × [group ×] cores × area_mm² + earth`, plus conductor `CU`, insulation `XLPE`, sheath
`LSHF`, voltage class MV/LV. **Every field needed to KEY a standard lookup is already present.**

### What is MISSING and how to get it without inventing
Fill needs **overall diameter (OD)**, which the schedule does not carry. Do it the same way this project
does everything else — a lookup table with provenance, not magic numbers:

```
cable_std(voltage_class, cores, conductor_mm2, insulation, sheath) -> od_mm, weight_kg_per_m
    provenance = 'std:<published source + edition>'      -- e.g. a manufacturer/standard table
```
**Rules, non-negotiable:** every row cites its source in `provenance`; **no row is hand-guessed**; a
missing key returns UNKNOWN and the fill calc **refuses that segment** rather than estimating. This is
the same contract as `rule_routing`'s `provenance=measured:…` — the difference is `std:` (published)
vs `measured:` (mined), and both are traceable.

Fill rule itself is also standard, not ours to invent: cite the tray standard (IEC 61537 / the
manufacturer's load table) for the permitted fill basis, and record WHICH basis a given number used —
single-layer for power vs percentage-area for control/data give different answers and must not be mixed
silently.

**Why this serves "general needs":** keying on (cores, mm², insulation, voltage) rather than on KUL part
numbers means the table works for every project, and KUL-specific diameters — if the BIM person does
send them — become an OVERRIDE layer on top, not a replacement.

## §SLD — Single/One-Line Diagrams landed, and they close the NAMING gap (2026-07-30)
`~/Downloads/DC-drawings.zip` (17.8 MB) → extracted to `~/bim-ootb/IFC/KUL/SLD/`
(private, under `origin/main`'s `.gitignore IFC/KUL/*`). 9 drawings, DWG + plotted PDF, `.bak` removed:

`E-7000` MV SINGLE LINE · `E-7001` POWER ONE LINE HOUSE LINE UP · `E-7002` CATCHERS ·
`E-7003/7004` 1.1A/1.1B · `E-7015/7016` 2.1A/2.1B · **`E-7020/7021` ONE LINE MECHANICAL 1.1A/1.1B**

**Tooling note:** no DWG converter on this machine (`dwg2dxf`, `ODAFileConverter`, `dwgread` all
missing; `ezdxf` 1.4.3 is present but reads DXF, not DWG). The plotted PDFs are vector, so
`pdftotext -layout` extracts the tags cleanly — **use the PDFs, don't fight the DWGs.**

### The gain — measured against the §CS_JOIN_MEASURED baseline
| tag source | endpoints resolved | runs with BOTH ends resolved |
|---|---|---|
| `EQUIPMENT.ifc` only | 137/298 = 46.0% | 134/325 = 41.2% |
| **SLD only** | 265/298 = 88.9% | 290/325 = 89.2% |
| **EQUIPMENT + SLD** | **273/298 = 91.6%** | **299/325 = 92.0%** |

Every prefix that was missing is present: `DAHU` 20/20 · `EF-` 28/28 · `CHWP` 4/4 · `CH-1.1` 4/4 ·
`HTP` 6/6 · `CRAC` 15 (needed 10) · `MSDB` 23 (18) · `CT-` 6 (4) · `CWP` 5 (4) · `GPP` 11 (9).
The 25 stragglers are mostly free prose in the schedule, not tags — `FIRE HYD PUMP 1`,
`FUEL TRANSFER PUMP A`, plus `GEN-1.1C/2.1B/2.1C`.

### ⚠ WHAT THIS DOES **NOT** FIX — do not conflate these two ceilings
**The SLD gives IDENTITY and LOGICAL TOPOLOGY. It gives NO GEOMETRY.** A `CRAC-1.1-001` now has a
confirmed tag and a known place in the electrical hierarchy — and still has **no coordinates in any
model we hold.** So:

| capability | ceiling | why |
|---|---|---|
| cable-list validation, from/to completeness, feed-hierarchy checks | **92%** | needs identity only |
| **PATHING / pull lengths** | **still ~41%** | needs a physical position; SLD has none |

**§CS_JOIN_MEASURED's ask still stands: a MECHANICAL-EQUIPMENT IFC is what lifts pathing.** The SLD
lifts everything that is not geometry. Anyone quoting "92%" for pathing has conflated the two.

### The second, unasked-for value: an INDEPENDENT topology to cross-check against
A one-line diagram *is* the logical feed graph — which panel feeds which, through which breaker. The
cable list's `From`/`To` columns are the same graph in tabular form, authored separately. **So they can
be diffed**, and any disagreement is a real finding, not noise:
- a feed on the SLD with no cable in the schedule → **missing cable** (or missing from the schedule)
- a cable in the schedule with no feed on the SLD → **wrong tag, or an undocumented feed**
- ratings/breaker sizes on the SLD vs `Cable Specification` → **sizing cross-check**

That is a deliverable needing **no geometry, no pathing engine and no rules DB** — pure text-vs-table
diff. Cheap, and it audits two documents the engineer maintains by hand. **Candidate for shipping
before anything else on this page**, alongside the §T5 dead-end report.

### Recorded caveat on the extraction
`pdftotext` token-matching is deliberately loose (any `[A-Z][A-Z0-9]*([-.][A-Z0-9]+)*` of length ≥3),
so **88.9% "SLD only" is an UPPER BOUND** — some hits may be incidental text on the sheet (legends,
notes, revision blocks), not equipment tags. Before building the diff, parse the SLD properly (block
attributes if a DWG converter is installed, or positional/layout parsing of the PDF) rather than trusting
bag-of-tokens. **The direction of the finding is safe; the exact percentage is not yet.**

## §FIND_PANEL_CABLE — where this surfaces: the Find panel, in the VIEWER (decided 2026-07-30)
**⚠ 2027-01-01: this holds for READING a walked route. The walker itself is in the Modeller (§B5).**
**Supersedes §DEFERRED_DECISION.** User: *"putting this in Find Panel room/type/path ← can also switch
to cable path when such data is present in the DB … Later this can mature to a separate feature in
Modeller as this is not Modeller but a IFC handoff to BIM5D in Viewer."*

**The framing is the important part: this is an IFC → BIM5D HANDOFF, read-only, in the Viewer.** It is
NOT Modeller work. Placement/authoring (§PATH_THEN_PLACE's second half) may graduate to the Modeller
later; pathing and everything on this page does not.

### It slots into a control that ALREADY EXISTS — no new UI
`navigate_find.js:3028` — the **Room** facet already carries a sub-toggle
`{ Storey | Type | Path }` (`_roomGroupBy`, `:327`), with `Path` driving `_drawPathHighlight()`
(`:1264`) and `§PATH_ORANGE` highlighting. **Add `Cable` as a fourth value.** Same control, same
highlight machinery, different graph — exactly §PATH_THEN_PLACE's "one engine, two graph sources".

Facet gating is also already the house pattern (`_axes()`, `:830`): *"Storey + Discipline always;
Room/Material/Phase only when their data is present"* via `_probeLenses()`. So **`Cable` is
data-gated the same way** — it joins the `§RULE1 SINGLE TOGGLE` cycle only when the DB carries cable
data. Nothing to invent; follow `present.room` / `present.material` / `present.phase`.

```
present.cable  =  port_connections > 0        (tray topology — needs T1)
                  AND cable_runs > 0          (the schedule, ingested)
```

### The notice when it is absent — the user's exact requirement
Most DBs will never have this, because **the KUL cabling data is local-only and is never shipped to the
server/OCI** (private client data, `.gitignore IFC/KUL/*`). A silently-missing facet reads as a bug, so
instead show, verbatim:

> **Data Centre POC — where the data is local in DB only**

Precedent to copy, not reinvent: the greyed-facet / needle notice already handles "the axis exists but
your DB lacks the data" (`_needleState`, `:788-798`, and `§NEEDLE` in `_renderNeedle()`). Route this
through the same surface. Log `§FIND_CABLE_GATE present=false reason=no-cable-data` so an absent facet
is diagnosable from the console rather than guessed at.

### The feature ladder — what each piece of KUL data unlocks
Ordered by what it costs us, and marked with what it is BLOCKED on. Nothing here is built.

| # | feature in Find | needs | status |
|---|---|---|---|
| F1 | **SLD ↔ schedule diff** — feed on the one-line with no cable; cable with no feed; breaker rating vs `Cable Specification` | SLD text + xlsx only. **No geometry, no engine, no rules.** | ready to build (§SLD) |
| F2 | **Dead-end / island report** — 3,891 dead ends, 1,486 components | authored port graph (T1) | ready after T1 (§GRAPH_MEASURED) |
| F3 | **Cable path highlight** — pick two endpoints, light the tray route in `§PATH_ORANGE` | T1 + §CS-JOIN name→element | **41% of runs** (geometry ceiling, §SLD) |
| F4 | **Pull length readout** — metres along the route, vs the engineer's own figure | F3 | answer key exists: `W-PULL-LENGTH-VS-ENGINEER` |
| F5 | **Tray fill / segregation** — % occupancy per segment, power-vs-data | F3 + `cable_std` OD (§CABLE_SPEC_STD) | needs published OD table |
| F6 | **4D containment progress** — colour trays by `Status Cable Contain` + dates | schedule ingest only | free rider on F1 (§CABLE_SCHEDULE) |
| F7 | **Auto-route proposal** — the engineer's #1 priority | free-space graph + MINED containment rules | **Modeller**, not here (§PRIORITY) |

**F1, F2 and F6 need no pathing engine at all.** If anything ships first, it is those three — they are
the cheapest, they audit documents the engineer keeps by hand, and F6 turns a spreadsheet column into
BIM5D colour with no new maths.

### Two guardrails for whoever builds it
- **F3/F4 must return UNREACHABLE across the 1,486 components** (§PATH_THEN_PLACE). A path that bridges
  a gap invents cable that cannot be pulled — the PRIME RULE forbids it, and the engineer would be the
  one who discovers it on site.
- **Never quote 92% for pathing.** That is the *naming* ceiling from the SLD; the *geometry* ceiling is
  ~41% until a mechanical-equipment IFC arrives (§SLD).

## §RUN_READY — ⚠ THE REAL CEILING IS ~7%, NOT 41%. Attachment is fine; the GRAPH is too broken.
Measured 2026-07-30, `scratchpad/check_134.py`. **This supersedes the "41% pathable" figure used in
§SLD and §FIND_PANEL_CABLE for F3/F4 — 41% was the NAME-resolution ceiling, not the traversal ceiling.**

Graph rebuilt independently from CONTAINMENT.ifc and it reproduces the survey exactly — good
cross-validation of both passes:
```
§G nodes=20550 edges=19142 components=1486 largest=2134
```
⚠ Parse gotcha that cost a run: in `IFCRELCONNECTSPORTS('guid',#ownerHist,'name','Flow',#PortA,#PortB,$)`
and `IFCRELCONNECTSPORTTOELEMENT(…,#RelatingPort,#RelatedElement)` the **FIRST `#` is the owner-history
ref, not a port.** Take `ids[1]`/`ids[2]`, never `ids[0]`.

### The two numbers that matter
```
§RUN_READY  runs with both ends positioned            = 119
§RUN_READY  …of those, both ends on the SAME component =   8  (6.7%)
§ATTACH_GAP panel -> nearest tray  median=1.14m  p90=2.15m  max=10.79m  under_2m=87%
```
**Attachment is NOT the problem** — 87% of panels sit within 2 m of a tray, median 1.14 m. Panels are
where they should be. **Traversal is the problem: 93% of otherwise-ready runs cannot be walked**
because their two ends sit on different disconnected pieces of the tray graph.

### His own numbers PROVE the graph is under-connected, not the building
```
from        to          HIS length   compA  compB  same?
RMU-1.1A -> RMU-1.1B      10.0 m      c5     c1     NO
RMU-1.1B -> RMU-1.1C      38.0 m      c1     c711   NO
MV-A     -> RMU-HS        64.0 m      c52    c1     NO
```
Two panels **10 m apart**, with a cable he has already measured and installed — and the model says
there is no connected tray between them. **A physical route demonstrably exists.** So the 1,486
components are overwhelmingly *missing couplings in the model*, not separate physical runs.

**This flips §CONFIRMED_SCOPE's open question from "worth asking" to ANSWERED BY EVIDENCE**: the islands
are artifacts. It does NOT license bridging arbitrary gaps — it licenses *fixing the edge rule*, which
is a different and legitimate thing.

### So the fix is the ADJACENCY RULE, and the survey already found it
§AUTHORED_VS_DERIVED measured a corrected geometric rule at **F1 95.83 vs the shipped 74.19**, and
`RULE_A` at **99.99% recall**. The authored 19,142 ports are the *skeleton*; a corrected face/overlap
rule supplies the couplings the export never wrote. **Union of the two is what makes the network
traversable — neither alone does it.**

**The measurement that decides the feature (do this before building anything):** rebuild the graph as
`authored ports ∪ corrected-geometric edges`, then re-run `§RUN_READY`. If same-component rises from 8
toward 119, F3/F4 are viable. If it stays low, cable pathing on this model is not deliverable and we
should say so plainly rather than ship a 7% tool.

**Do not quote 41% for pathing again.** 41% = names resolve. 6.7% = a path exists today.

## §NO_CABLES + §PANEL_PORTS + §HOW_MODELLED (2026-07-30) — and a correction to my own claim

### 1. There is NO cable modelled. Anywhere.
```
IFCCABLESEGMENT  IFCCABLECARRIERSEGMENT  IFCCABLEFITTING  IFCELECTRICFLOWSTORAGEDEVICE
   0 / 0              0 / 0                  0 / 0              0 / 0        (CONTAINMENT / OVERALL)
```
Only **containment** is modelled. **A cable's route is therefore never a lookup — it can only ever be
DERIVED by pathing.** (Note the trays are `IfcFlowSegment`, not even `IfcCableCarrierSegment` — the
semantically correct class is unused, which is why `ifc_class` tells you nothing here.)

### 2. Panels DO have ports — but there is no tray↔panel handshake
```
EQUIPMENT.ifc     ports=465    portToElement=465    portToPort=0
CONTAINMENT.ifc   ports=43187  portToElement=43187  portToPort=19142
```
The panels declare **465 connection points** — where cables enter and leave. But **zero
`IFCRELCONNECTSPORTS`**: nothing joins a panel port to a tray port, and the two files were exported
separately so nothing crosses between them. **This closes §THREE_WAY's "whether EQUIPMENT's ports join
trays to panels" — they do not.** It is why §RUN_READY had to fall back on nearest-tray proximity
(median 1.14 m), and that fallback is now confirmed as the only available method, not a shortcut.

### 3. ⚠ CORRECTION — "he hand-authored 19,142 connections" is probably WRONG
I wrote that in §ANSWER/§PRIORITY and it overstates the evidence. What the element types actually show:
```
Cable Tray with Fittings:Trunking / :Cable Tray / :Cable Ladder      11,441
Cable Tray Vertical Outside/Inside Bend, Horizontal Bend/Tee : Standard
Oglaend System_INS_vertical inside bend_OE FR:OE FR HDG
Hilti_INS_endcap_MT-EC:MT-EC End Cap      20,138
Hilti_INS_channel_MT channel:MT-40         8,864
hanging Rod:M8                            12,316
```
**(inference, not measurement)** This is Revit's **parametric cable-tray tool** plus **manufacturer
content libraries** — Oglaend (cable ladder) and Hilti (channel/rod/endcap support system); the `_INS_`
prefix reads as library-inserted content. `Cable Tray with Fittings` is the Revit family that
**auto-inserts bends/tees as you draw a run** — so the fittings were generated, not copied by hand.

**Consequence: the 19,142 port links are most likely Revit's own connector model, written out by the
IFC exporter — not typed by a human.** Still his data and still faithful; but the "his hand-authored
graph is our training data" framing in §PRIORITY should be read as "Revit's connectivity, faithfully
exported", which is a weaker claim about intent and a stronger one about consistency.

**And it explains §RUN_READY's fragmentation exactly:** if ports mirror Revit *logical* connectivity,
then **1,486 components = 1,486 separately-drawn runs that were never logically joined in Revit** —
they abut visually but are not connected objects. A well-known Revit MEP modelling outcome, and it
independently corroborates §RUN_READY's conclusion that the islands are artifacts.

**Refines what Revit "cannot do" (§WHAT_REVIT_CANNOT_DO #2):** it *does* auto-insert **fittings** along
a run. What it lacks is auto-**routing** — deciding the path from A to B. Do not conflate the two when
talking to the engineer; he will know the difference immediately.

### 4. Could we resolve all cabling from ARCH + disciplines alone, with no cable info?
**No — and the distinction matters commercially.**
- **Cable LENGTH is derivable** — given endpoints and a connected tray network, it is arithmetic.
- **Cable RUNS are NOT** — "MV-A feeds RMU-HS" is electrical *design intent*. No amount of geometry
  yields it. It comes from the SLD, the schedule, or the engineer.

**But the useful middle case is strong: ARCH + trays + SLD (no cable schedule) ⇒ we could GENERATE the
schedule.** The SLD supplies from/to, the trays supply the route, so lengths and runs both fall out.
That is a bigger claim than checking his numbers — *producing* the deliverable rather than auditing it —
and it is gated on exactly the same §RUN_READY connectivity fix. Worth stating to the DC that way, but
**only after §RUN_READY's union-rule measurement passes.**

## §NEXT_SESSION — ⛔ PRECONDITION: REVIEW ROOMS PATHING FIRST (user directive, 2026-07-30)
**Do not start cable pathing. Start by reviewing rooms pathing.** User's reason, and it is the right
one: *"similar to what we done for rooms path even though i still find redundant pathing errors, but it
is a substrate to walk further on … put a precondition to review rooms pathing first as we will be
basis for here to pick up from too."*

**Cable pathing will INHERIT whatever is wrong with room pathing** — same A*, same polyline builder,
same highlight layer (§PATH_THEN_PLACE: *one engine, two graph sources*). Shipping cable paths on top of
an engine with known redundant-path defects doubles the bug surface and makes every cable complaint
ambiguous: is the route wrong, or the router?

### Step 0 — the review, before any cable work
The user reports **redundant pathing errors** in the existing room path (`_roomGroupBy === 'path'`,
`_drawPathHighlight()`, `_buildGraphRoute()`). **Nobody has measured them** — that is the gap.
- Reproduce on a building with real rooms: `~/bim-ootb/buildings/Clinic_extracted.db` (118 spaces,
  254 doors, 1,137 walls) and `Duplex_extracted.db` (5 spaces, 14 doors).
- Characterise the redundancy NUMERICALLY, not by eye: revisited nodes, doubled-back segments, path
  length vs straight-line, detours through a room the route already left. Per project law the evidence
  is `§`-tagged values and computed numbers — **never a screenshot, not even as a supplement**.
- Read `docs/internal/WalkerDoctrine.md` first. It is **LOCKED** — do not re-litigate it.
- Fix or document each defect, then hand the *clean* engine to the cable lane.

### Step 0 STATUS 2026-07-30 — ⛔ MEASURED, PRECONDITION NOT LIFTED
Done and written up in `prompts/Viewer/FindRooms/VIEWER_FIND_PANEL_ROOM_ACCURACY.md` §20-§20.7
(witnesses `witness_room_path_redundancy.js` / `_attrib.js` / `probe_redundancy_route.js`, bim-ootb
branch `review/roompath-redundancy`). The redundancy is real and measured on Clinic, Duplex and
**LTU_AHouse** (the building the user named as where the criss-crossing was seen):
- **83.2% (Clinic) / 91.3% (LTU) of routes contain a >150° reversal**; drawn line **+145.9% / +112.2%**
  over straight line; still 1.88×/2.00× on 40 m+ pairs where the baseline is robust.
- **`res.distance` is not metres** — it is Dijkstra's penalty-weighted edge cost, and the Find panel
  prints it with an `m` suffix. 3.20× over on Clinic, 0.71× *under* on LTU. **This is the one that
  matters here**: cable pathing inheriting it would put a policy-weighted number into a cable
  schedule, exactly what §SLACK forbids.
- Two candidate causes ELIMINATED by measurement (the ×8 utility penalty; SUSPECT rooms). The ~2×
  detour itself is **not yet root-caused** — surviving candidate is the per-storey `circ` hub.

**So: still do not start cable pathing.** The two tasks that lift this, in order, are named in
§20.7 — root-cause the 2× detour, then make the reported distance the drawn distance.

### Then, and only then — the cable gate
§RUN_READY's measurement stands as the gate: rebuild the graph as
**authored ports ∪ corrected-geometric edges** and re-run it. Today `same-component = 8 of 119
(6.7%)`. If that rises materially, F3/F4 are viable. If not, say so plainly rather than ship a 7% tool.

### What "shippable" means here — SOME topology, deliberately
The user's bar, and it is the correct one: **a partial substrate that is honest beats a complete
substrate that does not exist.** The room path shipped with known redundancy and is still the thing
everything else now builds on. So for cabling, ship in this order (all from §FIND_PANEL_CABLE):
1. **F1** SLD ↔ schedule diff — needs no geometry, no engine, no rules
2. **F2** dead-end / island report — 3,891 dead ends, 1,486 components; needs only T1
3. **F6** 4D containment progress from `Status Cable Contain` — a spreadsheet column becomes colour
4. *then* F3/F4 pathing, gated on §RUN_READY

### §SLACK — settled, and it is deliberately dumb
User: *"the maths slack can account for — 'allow +5% slack'."* **Adopt exactly that.** Do NOT attempt to
derive his allowance rule from the data.
- Report the **computed centreline length** and the **allowance** as two separate numbers, never one
  merged figure. `route 168.2 m · +5% slack → 176.6 m (cutting)`.
- The percentage is a **stated, editable input with a default of 5%**, not a constant and not inferred.
- Sanity anchor from his own sheet: `HVSS→MV-A` `Cable Lth 168.0` → `Cutting Lth 175.0` = **+4.2%**.
  So 5% is the right ballpark and defensible — but it is HIS policy, so it stays a knob.
- **Never present slack as derived.** A number labelled "calculated" that contains a guessed 5% is the
  one thing that would lose the engineer's trust.

### The positioning, in one line (user's framing, worth keeping)
**We are closing the long tail the giants will not touch** — partial topology, honest "unreachable",
verifiable against the engineer's own 324 measured lengths. Not out-engineering Revit; building what it
structurally cannot ship (§WHAT_REVIT_CANNOT_DO, and the four reasons in the same discussion: it becomes
a contractual quantity, their schema has no cable object, slack is judgement, and real models are too
fragmented for a global feature to look anything but broken).

## FILM REHEARSAL 1 (scenes 1 to 4, live site, 2027-01-01)
**Issue.** Which steps of the film's story run on the public site, what does each say, how long, and where would a first-time viewer be lost. Rehearsal without pictures (`FILM_NARRATION.md` point 15). No film, narration or card made; no app fault mended.
**How.** `scripts/film_cabling/rehearse.js` against `https://red1oon.github.io/bim-ootb/`, live sha **50d80932f** (v1.99.5, PR #4495), one new browser profile through all four scenes, real clicks, headless, 1600×900, locale en-US. **37 steps, 0 stopped.** Log `~/.cache/jasad_2027c/film_cabling/logs/rehearse_1234_203358.log` (private folder).
**Read the seconds with this in mind:** WebGL draw calls were off (software GL, no card), and each figure is press → next state read, with the script's own settle pauses of 0.3 to 8 s inside. A film take will not have these times. `window.showOpenFilePicker` was removed (a headless browser cancels the native dialog), as the Gap Map take does.
**The file is the neutral copy:** all 44 text columns (292,498 distinct values) against 56,305 names and labels of the private sources and 13 words of their paths: 0 hits. Control: the named copy, 22,302 hits. The neutral copy still carries, and the screens show: cable type descriptions, the step names and the list's dates. Every request of the run was a read (0 requests that send).

| scene | step | pressed | the page said | s | finding |
|---|---|---|---|---|---|
| 1 | open the Modeller | (address) | `ready — supported=true` | 5.7 | |
| 1 | Open | the Open button (tooltip "Open a building … (O)"), then "📁 Open local .db / .ifc / .rvt…" | "OPEN A BUILDING": eight residents, two "FROM IFC", the local row | 1.3 | first screen is an empty Outliner |
| 1 | the neutral file | `DataCentre.db` | Outliner "BOM Tree (21133)"; 21,009 trays drawn; status stays `ready — supported=true` | 11.0 | nothing says the file is open but the tree; the tree shows **element GUIDs** beside each panel, and the building is "DataCentre" from the file name |
| 1 | the walk row | "▶" beside "Cabling · 325 cables in the list ▶ walk", under "In the model — walk it" | "21,008 trays in 1,944 separate networks. Shall I walk the joints?" | 1.7 | **no control is called "Walk list"**: the voice must say what the screen says |
| 1 | walk the joints | "Yes, walk" | "669 joints found that the model does not state · largest network 6,695 of 21,008 trays" · 330 stand at one point, 31 face each other, 34 meet at a corner, 71 pushed into each other, 203 branch into a side | 16.8 | plays about 14 s, "Show the end" skips |
| 2 | one cable | "Yes" to "Shall I walk cable 112, from Panel 60 to Panel 66?" | "59.9 m along the trays · 60.0 m the engineer · 0.1 m shorter than his. 1 joint on this way found by the walker. Slack for cutting, apart: 3.0 m. Is this right?" | 5.5 | |
| 2 | accept | "Yes", then "Yes, all 325" | "Walk all the others with the same settings?" | 0.3 | |
| 2 | all, question 1 | "Yes" | "The engineer's lengths are usually 7.7 m longer than the way along the trays. Shall I add 3.8 m at each panel?" | 2.4 + 1.9 | **a viewer is lost:** the cable just shown was 0.1 m shorter than his |
| 2 | question 2 | "Yes" | "4 cables go a long way round. A tray stops here, 0.71 m from the next. Do the cables cross here?" | 2.3 | "yes" states a fact about the real building that nobody has checked |
| 2 | question 3 | "Yes" | the same, 3 cables, 0.17 m | 2.3 | |
| 2 | question 4 | "Yes" | the same, 3 cables, **1.01 m** | 2.3 | three near-equal questions in a row |
| 2 | Keep | "Yes, keep" | "151 of 325 cables followed. 3 crossings confirmed by you. Not followed: 126 · the panel it starts at is not in the model · 48 · what it goes to is not in the model. Kept. Undo takes it back." | 1.5 | without one sentence in the voice, 174 not followed reads as the walker failing |
| 2 | save | "Save for the Viewer" | "Saved DataCentre_cabled.db: open it in the Viewer, Find, Cable" (135,532,544 bytes) | 2.9 | 18.7 s in an earlier try on a busier machine |
| 3 | open the Viewer | (the hub's Viewer tile, `viewer.html?blank=1`) | "Blank scene — press Ctrl+O (Open Building) to load a .db file" | 10.4 | the bare `viewer.html` loads the sample house instead |
| 3 | the saved copy | Menu › "Open Building" | "DONE — Data Centre 21,235 elements (470 instanced groups). 1 building(s) rendered." | 34.1 | |
| 3 | Find | Menu › Navigate › "Find / Navigate" | tree by Storey, "Level 01" … | 7.7 | three presses to reach Find (key F does it in one) |
| 3 | by discipline | "Storey ⇄ Discipline" | "Mechanical & Electrical (21009) · Cabling (325) · Architecture (124)" | 1.3 | |
| 3 | by cable | "Discipline ⇄ Cable", a panel's ▸, "Panel 1 → Panel 3" | "Route 61.7 m. Engineer 64.0 m. The route is 2.3 m shorter. This run is 3 cables: 192.0 m to order. The route counts 3.8 m left at each end. Slack is apart: 5 % = 3.1 m more." | 7.4 | good moment. Cables are named by their panels only: "cable 112" of the Modeller cannot be looked up by number. Three more presses (Phase, Storey, Discipline) lead back |
| 3 | the cost | "Cabling (325)" | bar "Cabling · 1 disc — **rate not set**"; its tooltip: 325 elements · 1571 lines · 5 4D tasks · pack rsmeans2024_us | 3.6 | "1 disc" means nothing; nothing on the bar leads to where a rate is set |
| 3 | Settings | Menu › "Settings" › "Edit Project JSON" | the list with "5D Rate Pack (rsmeans2024_us)" | 2.9 | |
| 3 | the rate pack | folded "Pill Icons" shut, then "5D Rate Pack (rsmeans2024_us)" | six cable rows first, each `{"rate":null,…}` | 7.4 | **on a 900 px window the row is below the screen and no scroll reaches it** (panel to 1296 px); the editor shows raw JSON |
| 3 | close | Escape twice | Settings and the editor stay open | 1.4 | Escape does not close them |
| 4 | Cabling again | Find › "Cabling" | the same bar, "rate not set" | 8.8 | |
| 4 | to the ERP | Menu (folded), "› ERP" | "Project Order: 1571 lines · contract USD 0 · rate not set for 325 elements (saved)" and the link "Data Centre · Cabling #990001 ↗" | 6.3 | **with the menu open "› ERP" lies under the Share button**; "USD 0" reads as free |
| 4 | the link | "Data Centre · Cabling #990001 ↗" (new tab) | "Kernel-ERP — Sign In · Offline demo … Select a user · GardenWorld": SuperUser, GardenAdmin, GardenUser, WebService | 10.5 | a viewer cannot know whom to pick |
| 4 | sign in | "SuperUser", "OK" | "Select Role": tenant GardenWorld, role, org, warehouse | 11.0 | the project sits in the demo company "GardenWorld" |
| 4 | the Project Order | (opens on it) | "Project [ 1/1 ]", Name "BIM: Data Centre · Cabling", Line Level "Task"; below it the tab "BIM Document (Project)", 0 records | 3.0 | **the Note field is filled with 325 element ids**; the first grid under the project is empty; no line count anywhere |
| 4 | phases | tab "Phase" | 5 records: 10 Cutting, 20 Pulling, 30 Termination, 40 Testing (internal), 50 Testing (IOW); Planned Amount 0.00 | 3.9 | from the list: Cutting has only an end date, later than Pulling's end; the last three have no dates |
| 4 | into a phase | "Phase" again | Cutting opens; tab "Task": 1 record "Cutting — Cabling" | 6.6 | that a second press on the same tab opens it is not visible |
| 4 | into the task | "Task" again | tab "Task Line": **324 records**, 10 drawn, "324 Records / 33"; Description "Cable 1"…, Planned Price 0.00 | 6.6 + 5.0 | **the window has no "Project Line" tab here**: the lines are four levels down, one phase at a time, and no ERP screen met on the way shows 1,571 |

### Numbers the film may say (each from the log of this run)
| number | read from |
|---|---|
| 21,008 trays and fittings in 1,944 separate networks; 325 cables in the list | `§CABLE-WALK open parts=21008 … stated=19142 networks=1944 cables=325` |
| 669 joints found; networks 1,944 → 1,323; largest 2,134 → 6,695; 3,768 ends left open | `§CABLE-WALK joints open=4903 joined=669 … left=3768 networks=1944>1323 largest=2134>6695 reach_m=1` |
| the trial: 59.9 m, the engineer 60.0 m, 1 joint found by the walker | `§CABLE-WALK cable run=112 metres=59.85 tray=48.41 drops=11.44 inferred=1 … engineer=60` |
| 151 of 325 followed; 126 + 48 not (that panel is not in the model) | `§CABLE-WALK all followed=151 of=325 why={"from_not_in_model":126,"to_not_in_model":48}` |
| his lengths are usually 7.7 m longer; 3.8 m at each panel | `§CABLE-WALK ask=ends runs=150 middle_m=7.66 each_end_m=3.8` |
| three crossings, answered yes: 0.71, 0.17, 1.01 m; the ways of the 151, the ends not counted, 7,029.8 → 6,495.0 m | `§CABLE-WALK ask=cross … widest_m=…` · `all … metres=7029.8 confirmed=0` · `metres=6495.0 confirmed=3` |
| 325 cables, 5 steps, 1,571 lines, rate not set | `§FIND_COST scope="DISC_SELECT:Cabling" elements=325 rateNotSet=325 cost=0 … lines=1571 cur=USD pack=rsmeans2024_us` |
| a Project Order with 5 phases, 5 tasks, 1,571 lines | `§PROJ_PUSH project="Data Centre · Cabling" … phases=+5 tasks=+5 lines=+1571 products=+5 … plannedAmt=0` |
| by step: Cutting 324 lines / 89,575 m · Pulling 324 / 89,575 m · Termination 317 / 3,044 · Testing (internal) 303 · Testing (IOW) 303 | read from the ERP page's own store (step "the numbers in the ERP store"); Cutting's 324 also `§DETAILPANE … selected=Task Line rows=324` |

**Rates the owner would have to give** (none is set, none was typed): **Cutting** per M, **Pulling** per M, **Termination** per EA, **Testing (internal)** per EA, **Testing (IOW)** per EA, as rows `CABLE:<step>` of the active rate pack. The pack follows the browser's locale (`§RATE_LOCALE_MAP locale=en_US template=rsmeans2024_us`; a Malaysian locale gives `cidb2024_my`), so the take must fix the locale and the rates must go into that pack. The sixth row, `IfcCableSegment` per M, is for a cable without steps: no line of this order uses it.

**For the owner or the directing session to say before filming:** does the film answer "yes" to the three crossings and to the 3.8 m, or show the question and leave it; which trial cable (this one hides the 7.7 m the next question speaks of); may GUIDs and the list's dates be on screen.

### What must be mended before filming (faults of the app)
1. Viewer Settings panel is taller than a 900 px window and does not scroll: "5D Rate Pack" is out of reach unless "Pill Icons" is folded (it shows at 1080 px).
2. Viewer Find: the open menu rail covers "› ERP".
3. ERP: the Project Order opened from the Viewer shows no line count and no way to its lines but Phase → Task → Task Line, one phase at a time (no "Project Line" tab at Line Level "Task").
4. ERP: the project's Note is filled with the 325 element ids.
5. Viewer: Escape closes neither Settings nor the JSON editor.
6. Viewer: opening a local file asks for patches at `import://…` (5 console errors; a person sees nothing).

### What scenes 5 and 6 still wait for
Left to the directing session; not rehearsed. One fact met on the way: the site moved to 50d80932f (PR #4495, which names the Work Order Day Sheet) during this job; the day sheet was not tried.

## FILM REHEARSAL 2 (scenes 5 and 6, live site, 2027-01-01)
**How.** `scripts/film_cabling/rehearse.js`, all six scenes in order in one new browser profile, live sha **9a90e2c3a** (PR #4507), 1600×900, locale en-US, headless, no pictures, draw calls off. The run started on 2027-01-02 after midnight. **81 steps; 3 stopped**, all three the same thing: before the plugin the Dashboard gives no way to a project page. Log `~/.cache/jasad_2027c/film_cabling/logs/rehearse_123456_004934.log` (private folder). Seconds as in rehearsal 1 (they hold the script's settle pauses). Every request of the run was a read (0 requests that send). The scripted steps of 5 and 6 were first tried on a copy of the profile; the run reported here is the one in order.

**REHEARSAL VALUES, NOT THE FILM'S: THE CONTRACTOR "Tree Farm Inc." (A VENDOR OF THE SHIPPED DEMO DATA) AND THE PRICE 1.00 FOR ALL FIVE STEPS. THE OWNER GIVES THE REAL CONTRACTORS AND RATES, OR THE FILM SAYS "rate not set". EVERY MONEY FIGURE BELOW IS MADE OF THAT 1.00.**

**Scenes 1 to 4 again (the lead-in):** all ran; same figures as rehearsal 1 (669 joints, 151 of 325, "rate not set", 5 phases, 1,571 lines). What changed on the site (#4507): Settings now scrolls to "5D Rate Pack", Escape closes Settings and the editor, the menu no longer covers "› ERP", and opening a local file asks the network for nothing. **Rehearsal 1's faults 1, 2, 5 and 6 are mended; 3 and 4 stand.**

| scene | step | pressed | the page said | s | finding |
|---|---|---|---|---|---|
| 5 | Product window | search box, "Product" | find window: Search Key, Name, Description; "Records = 202" | 6.9 | |
| 5 | contractor and price, ×5 products | Lookup Record › Search Key `CABLE:<step>` › OK · tab "Purchasing" · "Save and Create New" (its tooltip) · Business Partner "Tree Farm Inc." · PO Price 1.00 · Save Changes · Parent Record | "Record saved" each time | 14.3 to 16.3 each | a viewer would not follow five of these; nothing says a step's product needs them |
| 5 | Generate PO | search "Generate PO from Project" · Project "Data Centre · Cabling" · OK | **"Failed · ProductNotOnPriceList"**, no order | 3.1 | a PO price on the Purchasing tab is not enough: the product must also stand on the purchase price list (the iDempiere rule, §B7 point 1). The words say neither which product nor which list |
| 5 | price list, ×5 | the same product, tab "Price" · new · Price List Version "Purchase 2003" · List, Standard, Limit 1.00 · Save | "Record saved" each time | 16.8 to 17.3 each | the same rehearsal price, given a second time: five more records nobody in the story asked for |
| 5 | Generate PO again | as above | "OK · Purchase Order:800003" repeated once per line; 500 shown of 1,571 | 88.3 (72.2 to the end) | **one** order for all five steps (one vendor). No line of the result is a link to the order |
| 5 | the work order | search "Purchase Order" | opens on 800003; the line tab under it: **"1571 Records / 158"** | 14.9 | the first ERP window that shows the count |
| 5 | a line | tab "PO Line" | "PO Line 1/1571" | 10.5 | |
| 5 | Request | More › "Check Requests" › "Create New Request" · Request Type "Site Task" · Summary · Start Plan · User/Contact "Joe Sales" · Save | **"Fill mandatory fields: Sales Representative"** | 7.5 + 6.8 | it is not filled in for SuperUser, who is not in its list |
| 5 | Request again | Sales Representative "GardenAdmin" · Save | "Record saved" | 5.1 | |
| 5 | day sheet, order a draft | search "Work Order Day Sheet" · Contractor, Day · run | heads only, **no row** | 10.9 | Generate PO leaves the order a draft; the sheet does not say why it is empty |
| 5 | Document Action | "Document Action" | offers "Complete, Prepare, Void" with **"Prepare" already chosen** | 13.6 | OK on what is offered does not complete it |
| 5 | complete | "Complete" · OK | "Record saved", status CO | 10.7 | |
| 5 | day sheet | as above | "BIM: Data Centre · Cabling · 800003 · line 10 · Cable 1 · Cabling Cutting · ordered 504 · done 0 · left 504 m · 0.0 % · Joe Sales · lines without a day 1,570" | 10.7 | **good moment** |
| 6 | receipt header | search "Material Receipt" · New · Purchase Order "800003" · Save | "Record saved" | 22.9 | |
| 6 | lines from the order | "Create lines from" · ReQuery | "1571 Rows found", 25 a page of 63; columns Quantity, UOM, Locator, Product, Partner Product Key, Order | 18.1 | **no line number and no description: 300 cutting lines look the same**; the first was taken on trust |
| 6 | part of one line | tick the first · Quantity 504 → 200 · "Create lines from Shipment/Receipt" · OK | "Created = 1", "1 Records" | 12.0 | |
| 6 | complete | "Document Action" · "Complete" (already chosen) · OK | "Record saved", status CO | 9.4 | |
| 6 | Dashboard, before the plugin | `capex/` | **"This browser's own ERP data, as it was when this page opened."** · "This data source has no CAPEX dashboard definitions (PA rows) … Install the CAPEX Dashboard plugin" · "no data" on Total Projects, Active Projects, Approved Budget, Actual Cost, Committed Cost, Work Received, Projects Completed, BIM Documents; "INCONCLUSIVE" on Forecast, Health, Physical vs Spent, Schedule, Budget | 8.6 | the project page is not reached: pressing the "Active Projects" card gives no project to open (the Projects list has no link, seen in a trial), so no Cost or Schedule tab |
| 6 | as System | "Log Out" · tenant System · user "System" · OK | System's Home | 18.1 | |
| 6 | the obvious menu | search "Plugin Manager" | "Not available … no renderer is registered … 3 of 53 forms are implemented" | 6.7 | dead end |
| 6 | Plugins & Releases | "Log Out" · "Plugins & Releases" (on the sign-in page only) | "Install/Update..." stands there | 6.3 | opened without signing in as System first, it is "Read-only: only the System Administrator can install…" (seen in the trials) |
| 6 | install | "Install/Update..." · Bundle URL `../capex/plugin/capex_dashboard.mjs` · "Install and start" | "CAPEX Dashboard (org.bimootb.capex) 1.1.0 Active" | 9.9 | **a person cannot know that address**: the plugin is not among "Available on this page" |
| 6 | Dashboard | `capex/` | the same line · Total Projects **4** (three are the shipped demo's) · Approved Budget USD 600.00 and MYR 64,719,479.00 · Committed Cost USD 0.00 ("contract (proposed): USD 182,800.00") · **Work Received USD 200.00, "0% of ordered USD 182,800.00"** · "no data": Forecast, BIM Documents ("not installed"), Actual Overrun | 11.7 | **a viewer is lost:** the large figures are a demo hospital's |
| 6 | the project | the number on "Active Projects" › "Data Centre · Cabling" | "No data · Delayed · No cost yet" · 5 phases · Approved USD 0.00 · Pulling is overdue and not ticked complete (the days are counted from the list's date) | 5.3 | |
| 6 | Cost tab | "Cost" | Cutting received 200.00, 0.2 %; the other four 0.00; total 200.00, 0.1 % · "From the project lines **1571 lines** · committed 0.00 · invoiced 0.00" · "Work received USD 200.00 of USD 182,800.00 ordered" | 2.6 | |
| 6 | Schedule tab | "Schedule" | Pulling "Overdue", four "To come"; "no task dates on this server (5 tasks)" | 2.6 | the list's dates are on screen |
| 6 | day sheet after the receipt | sign in as "SuperUser" · search "Work Order Day Sheet" · run | "ordered 504 · **done 200 · left 304 m · 39.68 %** · Joe Sales · lines without a day 1,570" | 15.8 + 11.0 | **the clearest end of the story** |

### Numbers the film may say (each from the log of this run; the money is of the REHEARSAL price)
| number | read from |
|---|---|
| one work order, 1,571 lines, total 182,800.00 | `§PROC_LOGS process=Generate PO from Project lines=1571` · `§PROC-COMMIT proc=225 ops=3144` · the order's row in the ERP store |
| 504 m of cutting for cable 1; 200 received; 304 left; 39.68 % | the day sheet's row · `§CREATEFROM-INOUT … qty=200.000` |
| 1,570 lines without a day | the day sheet's last column |
| Work Received USD 200.00 of USD 182,800.00 ordered (0.1 %) | the Dashboard: `work_received=100:200.00`, `work_ordered=100:182800.00`, `work_received_share=100:0.0011` |
| 4 active projects, one of them ours | `§PA_TILES_PAGE source=sqlite P=4 S=4 active=4` |

### What must be mended before filming (faults of the app)
1. ERP Project Order: no line count and no "Project Line" tab at Line Level "Task" (rehearsal 1, stands).
2. ERP Project Order: the Note shows the 325 element ids (rehearsal 1, stands).
3. Plugins: the CAPEX Dashboard is not offered; its address must be typed.
4. Plugins: the menu's "Plugin Manager" answers "Not available", and the sign-in page's console is read-only until System has signed in and out again.
5. Generate PO's result has no link to the order it made (500 lines of the same words).
6. Day sheet: an order still a draft gives an empty sheet with no reason.
7. Dashboard: the Projects list does not open a project; a project page is reached only through a tile's number.

Not counted as faults, because iDempiere itself does them (read from the spec above, not checked again here): the refusal "ProductNotOnPriceList"; "Create lines from" without line number or description; Committed 0.00 after a completed order.

### What scenes 5 and 6 still wait for
- The owner's contractors and rates (five steps), and where they come from on screen: ten records typed by hand were needed before one work order.
- A person to answer a work order: "Joe Sales" is the demo vendor's only contact.
- Off camera before the take: the CAPEX Dashboard plugin installed; the order completed or "Complete" shown being chosen.
- Not tried: the Dashboard's Project filter set to "Data Centre · Cabling" (it offers it), which may keep the demo projects off the tiles; two contractors, so two work orders; a second day on the day sheet.

### The four questions
1. **Weakest moment for a first-time viewer:** the Dashboard, the story's end: "Work Received USD 200.00, 0% of ordered" under a demo hospital's millions.
2. **Where the 1,571 lines or their count show:** the Viewer's status after "› ERP" ("1571 lines"), the Purchase Order's line tab ("1571 Records / 158"), "Create lines from" ("1571 Rows found"), the Dashboard project's Cost tab ("1571 lines"). The Project Order window shows none.
3. **Is the Note on screen in a step a film would show:** yes. On the Project Order record (scene 4) the Note field is in view (431 px down a 900 px window), full of "cable_1,cable_2,…".
4. **Order to film in:** 1 to 6 as they are, with the set-up (contractors, prices, plugin) done off camera; I would end on the day sheet after the receipt, not on the Dashboard.

## B9 — THE CABLE ON ANOTHER DEVICE: the owner's assumption, validated by reading (2027-01-02; nothing built, nothing run)
**Owner, 2027-01-02, verbatim:** *"On reaching via mobile or other devices, the DB should be localled folded. Thus it can be saved first and during meta-data relay with project management, some 'replay' perhaps is sent as an oplog script. This is just my assumption. Do validate but need not be on film. It is just our backend scheme that governs such inter-ops."*
**Read at** bim-ootb `origin/main` 93ef12351 and bim-compiler `origin/master`, by a read-only reviewer; every line is a reading of the code, none was run.
| Claim | Verdict | Where |
|---|---|---|
| a device keeps its own copy of the model and opens from it | true as built | public model: fetched once, kept in IndexedDB, freshness by a HEAD request (`viewer/scene.js:1897`, `:1844`); a private file: `import://<name>/v0` in that browser only (`scene.js:1579-1608`); over 400 MB not kept (`:1595`) |
| that copy is folded on the device (base + log) | Viewer: NO, a stored whole file · Modeller and ERP: yes | Viewer edits saved as the whole database (`erp/kernel_ops.js:159-200`); Modeller: the file untouched, a signed log a building folded over it (`modeller/bonsai_oplog.js:342-360`); ERP: seed + signed entries (`erp/ledger_core.js:109`) |
| the cabling result is kept as log entries | in the Modeller yes; it LEAVES as a new whole file | "Keep" = one gesture of `GEOM_INSERT` rows with `_cable` (`modeller/cable_walker.js:135-141`); "Save for the Viewer" downloads a new .db (`cable_walker.js:161-163`, `common/cabling_model.js:103`) |
| that step replays on another copy of the same base | code exists Modeller to Modeller; NOT proven for cabling | `bonsai_oplog.js:318`, `modeller/team_sync.js:185-236`; W-TEAM-MODELLER 33 of 33 (2026-10-24, hand-drawn shapes); W-CABLE-WALKER judges one device |
| the relay carries ERP records as ops | true as built | `erp/team_sync.js:354`; Project, Order, Order Line, Receipt, Request are in the plan (`erp/team_plan.js`); the base's hash is checked first (`team_sync.js:231`) |
| the relay carries model edits | partly: new shapes and their moves, 7 of 22 op types | `modeller/team_plan.js`, `modeller/team_sync.js:107-121` |
| the relay reaches the Viewer's model | NO | no Viewer file loads a team sync; the Viewer uses the team folder for sealed FILES only (`viewer/issues.js:370-406`, `viewer/mission_inbox.js:6-14`) |
| "his cable lit on his phone", away from the office | not built | the Viewer lights a cable from tables INSIDE the opened file (`viewer/nf_tree_lens.js:329`), never from the Modeller's log |
| the assumption is the doctrine | yes, with one split | `TEAMWORK_FRAMEWORK.md:16`: each device works on its own full copy (the BASE + its own log); the base is fetched ONCE from a store and checked by hash, the relay carries only the small ops |
**What stands against it today:** the cabling result travels as a file of about 135 MB, not as a replay · `TEAMWORK_FRAMEWORK.md:183` warns against a log-only replay for the Viewer (some features write the file's tables directly; the owner decided 2026-11-01 not to change that) · the Modeller's team space pins no base hash (`modeller/team_sync.js:425`) · the project the Viewer pushes is a local overlay of that browser, not a shared record (`erp/bim_orders_overlay.js:8-16`), so an order that travels names a project the phone does not hold and Zoom stops (`erp/idempiere.html:9009-9011`) · a private model's link is `?db=import://...`, which opens only in the browser that made it (`viewer/find_erp_push.js:327-332`).
**Missing pieces, one line each:** a store the phone may fetch the private model from, once, hash checked · the cabling result as ops the Viewer can fold into its copy · a base hash for Modeller and Viewer spaces · the pushed project as a shared record · Viewer-written Requests and replies handed to the relay · a link on the day sheet (being built 2027-01-02) · pairing: a printed link alone does not enrol a phone · a mission for a cable (`viewer/mission_processor.js:209` skips `CABLE:Pulling`).
**The shortest road that exists today is a file:** the cabled .db at an address the phone can reach, opened as `viewer.html?db=<address>&find=<line key>`; the phone keeps it after the first opening; a later cabling change means a new file.
**To be RUN before any of this is claimed:** a kept cabling walk arriving on a second Modeller (a trial team's 60-op cap would stop a 152-row walk) · a real phone opening the 135 MB file, then with no network · an order on a pushed project arriving at a second paired ERP.

## B10 — THE MODEL ON ANOTHER DEVICE: what the owner decided (2027-01-02, a design talk, one detail at a time), then the spec. Not for the film (his word).
**His words, in order:**
- *"I think the misunderstanding about my reluctance on the viewer is about changing the model, but in this case it is not. It is a safe model type of elements where we are only highlighting and giving a task."*
- *"Of course the base table will has to be the updated DB replacing the old one, and can be folded as it's an updated version. My rule was about editing design which is Modeller's domain, but I see we need to segregate more clearly. Viewer already accepts ERP variance etc."*
- To a rule of mine that split what the Viewer may load by kind: *"Actually there's no segregation when loading. The Viewers already has no editing or modelling tools."*
- Asked where a phone takes the base from the first time, the team's sealed folder or a store the project controls: *"Yes and if the mobile has old version it is asked to fetch a new one either thru given URL if the DB is given online, or it has to ask via social media file to save locally first."*
**So the scheme is:**
1. **A device saves a full base first.** From a web address when the model is given online; else the model's file, sent to the person by whatever carries files (a chat app), saved on the device and opened there. Nothing of the relay carries the base.
2. **An updated base replaces the old one.** A device that holds an older version than the one a link or an entry speaks of is ASKED to fetch the new one: by the address when there is one, else it is told to ask for the file and to save it first. It never shows a task on a model it cannot vouch for, and it never guesses.
3. **Between two bases, changes arrive as entries that are replayed** over the base the device holds (his first words, B9). **No split by kind on the loading side:** the Viewer may load and fold anything, a route included, because it has no tool to change it. The only rule is who AUTHORS design: the Modeller.
**Spec (claims first; each piece its own witness; B9's table says what exists):**
| Piece | Claim | Exists today |
|---|---|---|
| P1 a base has an identity | the saved model has one hash of its content, the same on every device that holds the same bytes; an edited copy has another | the ERP's base hash (`erp/team_sync.js:231`); the Viewer and the Modeller's team space have none |
| P2 a link names its base | the address from a day-sheet line (B7.6, and the sheet's link being built 2027-01-02) carries the page, the line's key, the base's hash, and the base's address WHEN the model is online | the key only; a private model's `?db=import://...` opens in one browser |
| P3 a device that holds that base | opens the link and lights the line's element | yes, in the browser that holds it |
| P4 a device that holds an older base of that model, or none | says so in plain words and ASKS: with an address, "Fetch the newer model now?" yes / no; without one, "Ask for the model's file, save it on this device, then open it here", with the control that opens a file; after it, the link is gone through again and the element is lit. No is no: nothing is lit and it says why | no |
| P5 entries replayed over the base | the cabling result (and any later change) sent as entries, folded by the Viewer over the base it holds; the same picture as the file that "Save for the Viewer" writes, by value | Modeller to Modeller only, not proven for cabling (B9) |
| P6 the task and its progress | a Request and a receipt reach the other device through the relay and are shown on the lit element | the ERP side yes; the Viewer hands no Request to the relay (B9) |
**Order:** P1 and P2 with the day sheet's link · P3 and P4 with the cable on a phone (slice K of the Viewer builder) · P5 and P6 after those, each with a two-device witness (B9's "to be run" list is their red controls). NL law holds for P4: the app asks, the person answers yes or no.
**Owner's question, 2027-01-02 (verbatim):** *"Internal question: A URL fetches again anew, and has to be online. Now that users can be offline or local DB op, the URL has to be dynamic and refers an internal DB. Is that viable?"* **Answer given, from the code read that hour (bim-ootb origin/main 93ef12351):** viable, and half built. The Viewer already treats an address as a NAME for a copy it keeps: `A.cachedFetch` looks the model up in the device's own store first, under a canonical key that folds several addresses of one building onto one (`viewer/scene.js:1897-1904`, `DbResolve.cacheKey`), and asks the network only whether that copy is still fresh; a file opened by hand gets an internal address that exists only on that device (`import://…`, `scene.js:1969`, "no network fallback"); the page asks the browser to keep its storage (`scene.js:575-578`) and its own cleaner never removes a hand-opened file (`:660`). What is missing is the last step, B10's P1, P2 and P4: the link names the model by its IDENTITY (one hash of the base file, with its plain name), and each device resolves that identity to the copy it holds, however that copy arrived; no copy or an older one = it asks (P4). To be measured or run, not assumed: the time to hash a 135 MB file once on a phone; that storage is per browser, so a link opened inside a chat app's own browser, or in a home-screen app on an iPhone, may see another store and ask again; what a phone does when its storage is full.

## B8, B11, B7.13, B7.14 — built 2027-01-02 on two bim-ootb branches that are PUSHED and NOT MERGED (their closing checks were not run; hand-overs: `~/.cache/jasad_2027d/jointsfind/HANDOVER.md`, `~/.cache/jasad_2027d/sheetdash/HANDOVER.md`). The builders' own spec texts, as they left them:

### B8 — THE JOINTS FOUND, KEPT AND SEEN (spec 2027-01-02, claims written before the code; bim-ootb `cabling/joints-in-find`)
**Issue** (owner, 2027-01-02, verbatim): *"What are these joints actually? Part of cables or supporting connections."* and *"Under what type are they in Find Panel later?"* A joint is the place where the ENDS of two tray parts connect: no cable, no part of its own. They were in NO type of Find: "Save for the Viewer" threw them away.
**What is saved and where.** `common/cabling_model.js write(db, model, routes, settings, walked)`, one more argument: the walk. Table `joints_found (seq, end_a, part_a, end_b, part_b, rule, distance_m, x, y, z)`, emptied and written again at every save, in the file's own frame, metres.
- rule = `touch`, `straight`, `bend`, `overlap`, `side` (the walker's, B2), or `confirmed` (a crossing a person said yes to). `end_b` is empty for `side` and `confirmed`: the end meets the side of a part, not an end.
- the place of a `confirmed` one is where its end stops (the walk gives it no other).
- the joints the MODEL states stay in `port_connections` alone.
**The Viewer.** An axis of its own beside Storey, Discipline, Room / Cable, Material, Phase, made the same way (`_probeLenses`, `_axes`, `buildTree`): "Joints found (n)", only where the file has such rows. Groups by rule, in the order and nearly the words of the Modeller's legend. A group or a joint is lit by `_drillSelect`, the one way everything in Find is lit; the camera by `_zoomToBoxFill`, given the joints' own places (never `center_*`: §SUBSTRATE_LANDMINE).
| Claim (W-JOINT-FIND, `viewer/tests/witness_joint_find.js`) | Red control |
|---|---|
| J1 the saved copy holds one row for each joint the walk found (the count the Modeller showed), each with the two ends, their two parts, the rule, the distance and the place; saved again = replaced, nothing twice; stated joints are not copied | the write left out |
| J2 the layer shows only when the file has such rows; named in plain words with its count, grouped by the rule, each group with its count; the counts equal the table's | a count one too many |
| J3 a group lights its joints' two parts; one joint moves the camera's target to the joint's place (2 cm) and says its rule and distance | the target 1 m beside |
| J4 a joint is no element: no row of `elements_meta`, no cost line, no Project Order line, the Cabling discipline's count unchanged | a joint written as an element |
| J5 a file with no found joint = INCONCLUSIVE, never PASS | |
**Not done:** the Modeller's own panel does not list them. The names are English only, as the cable view's are.

### B11 — A CABLE'S LINE OPENED ON A PHONE (the builder wrote it as its B9; renumbered here, B9 and B10 above are the owner's scheme) (slice K; spec 2027-01-02, claims written before the code; same branch)
**Issue** (owner, 2027-01-02, verbatim): *"Can show the mobile walk there, also linked from the work sheet order PDF, where the cable is highlighted along the way so contractor sees exactly where the cable is placed and runs thru. The mobile phone mock up frames showing enough detail for and of walk in action, so user can zoom by fingers on mobile screen to identify the parts waypoints."*
**Measured first (390 x 844, touch):** the address of a line (B7.6) lit the cable already. But not all of it was on the screen, and nothing was said: name and metres stand in the Find panel's bar, and that panel is closed on a phone.
**Shape.** `A.applyFindScope` asks for `APP.lazy('cableway')` on a phone, for one cable; never at page start, never on a desk.
- `common/cable_way.js` `CableWay.of(db, run_id)`, pure: the route's own points (`cable_routes.points`), each place once, with the part the cable lies in there and the metres from the first panel. A saved route names no part, so the part is read from where its ends and its middle line stand in the same file (`port_elements`, `port_boxes`). The metres are added as the walk added them: an arc by its arc, a joint by its distance in `joints_found` (B8; an overlap adds nothing), from tray to panel square.
- `viewer/cable_way_view.js`: the card. Line, zoom and words are Find's own (`A.showCable` = the pick of B5.5), lifted until the whole way stands above the card.
- the walk is the Viewer's turn-by-turn walk, `viewer/navigate_engine.js`, with one new way in, `A.walkAlong({waypoints})`: same steps, same keys; the camera looks at the waypoint itself, from the side and as near as the person has turned and zoomed it. No second walker, no film or camera file touched.
| Claim (W-CABLE-PHONE, `viewer/tests/witness_cable_phone.js`) | Red control |
|---|---|
| K1 that cable lit along its whole way, all of it on the screen above the card; its name, the engineer's and the walked metres said, 16 px and more | the route's points left out |
| K2 "Walk it": first panel to last, through the route's own points in order, each with its part's name and the metres so far | the waypoints the other way round |
| K3 two fingers zoom, one turns, the cable stays lit, the walk goes on from there; a tap on a part names it | the pinch does not reach the camera |
| K4 not followed = says why, lights nothing; a class line, a phone without an address, a desk: as before, no file asked for | |
| K5 no followed cable = INCONCLUSIVE, never PASS | |
| K6 a device that holds the model the link names (same identity) lights the line's cable, asks nothing, fetches nothing; also after the Viewer has saved into that model, and after the address began to serve a newer one | |
| K7 another version held, or none: nothing lit, nothing fetched, it says so and ASKS. By address: yes fetches, keeps it in the place of the old one, lights; no is no. Without an address: it asks for the file; another version is refused and not kept, the right one is kept under the model's own name whatever a chat app called it, and lit | the identity not compared (an old model lights the cable) · the ask skipped (it fetches without a yes) |
K6 and K7: W-LINK-BASE, `viewer/tests/witness_link_base.js`, for any element's line, on any device.
**The address, as `viewer/link_base.js` reads it (⚑ ASSUMED 2027-01-02: the ERP side's maker was not on a branch yet):** `viewer.html?find=<the line's key>&dbhash=<hex>&dbname=<the model's plain name>[&db=<web address>]`; no `db` = a local model. `dbhash` = SHA-256 of the model file's bytes, from `FileStore.sha256Hex` (`common/file_store.js`); when the one maker of a model's identity stands in `common/`, the three calls in `link_base.js` go to it.
**How a device knows what it holds.** The identity a model ARRIVED with is kept in the record beside it (`revalidation`, field `base`), because the Viewer saves into the kept file itself (compiled rooms, a schedule) and its bytes then differ. A model that was saved into and was never seen arriving by such a link cannot be vouched for: the device asks. The check runs before the page opens any model (`viewer/main.js`), and a link without `dbhash` loads nothing more than before.
**Not done:** B10's P5 and P6; a model given on the web as two files (`_meta`, `_geo`): the identity is of the one file at the address. The files of the walk are not kept for use without a network (`precache: false`, as `common/work_steps.js`). In the Viewer's walk mode (the person's own position) the steps are said and the camera is left alone.

#### B7.13 — FROM A LINE OF THE DAY SHEET TO ITS CABLE IN THE MODEL (spec 2027-01-02, written before the code; bim-ootb `cabling/sheet-link-dash-status`)
**Issue.** The contractor holds the Work Order Day Sheet on paper or as a PDF. It names his cable by its tag only. Nothing on it takes him to the place where the cable runs.
**Claim.** Every row of the sheet that stands for a line of a BIM project's order carries the address that opens the Viewer with that line's element lit, on the screen and in the printed PDF, where it can be pressed. A row of an order that belongs to no BIM project carries none and says nothing.

**Legacy first** (source read 2027-01-02, `~/idempiere-dev-setup/idempiere`):
| Question | What legacy does | Where |
|---|---|---|
| a column of display type URL in a window | an address box with a button that opens it | `DefaultEditorFactory.java:176`, `WUrlEditor.java` |
| the same column in a report, on the screen | its text, escaped; no link. The print engine never asks for display type URL; only a column whose name ends in `_ID` becomes a link, to its window | `HTMLReportRenderer.printColumn` (the `_ID` branch, then `Util.maskHTML(value)`) |
| the same column in the PDF | its text; the PDF writer makes no link of any kind | `LayoutEngine.java:1468-1481`, `org/adempiere/pdf/Document.java` |
| an item with Barcode Type QR Code | a QR of the column's value, as wide as the item's Max Width | `LayoutEngine.java:1822-1826`, `BarcodeElement.calculateSize`, `:1548-1574` |
| the same item in the HTML report | the value as text (that renderer knows no barcode) | `HTMLReportRenderer.printColumn` |
So on the real iDempiere an address on paper is a text or a QR. A text of 200 characters breaks over several lines and no reader takes it for one address. **Decision: the item is a QR Code (60 points = 21 mm).** A phone reads it from paper and from the PDF on another screen. Our page prints the same QR from the same rows, and because the column's display type is URL the picture is also a link: pressed on the screen, pressed in the PDF (our browser writes the link into it). That link is the one thing ours has and legacy's PDF has not.

**Rows:** one column more in `RV_WorkSheet`, `URL` (the stock element 983, display type URL) = AD_Column 990125; one print format item more, "Model" = 990114, Barcode Type QRC, last on the line. New rows carry the date 2027-01-02, so a new pack takes them and not the old ones.
**The address:** the project's own "BIM Model" link (`C_Project.BIM_ViewerURL`) + `&bld=` the project's key + `&find=` the line's key, and `&within=` the elements the project was made of when the line names a class and not one element.
- The rule "what is a line's key" is written once, as SQL (`AdBimLinkOverlay.LINE_KEY`, `erp/ad_bim_link_overlay.js`); the view uses it and the ERP's Zoom Across uses it, in place of its own copy. SQL, because a real iDempiere runs no code of ours.
- Zoom Across adds two things that belong to the person and not to the line: `home=` (the way back to the ERP) and `lang=`. They are not on paper.
- A line that names one element needs no `within=`; Zoom Across does not send it any more for such lines (a Note typed by a person, one word, was taken for a list of elements and nothing was lit).
- A class line of a project with more elements than an address may hold (1,500 characters, the limit Zoom Across has) gets NO address: on this browser Zoom Across hands the list over through the browser's own store, which paper cannot do, and without the list the whole class would be lit.
- A project without the "BIM Model" link gets none.

**Generic, in the report engine (no table named):** a cell whose column has display type URL and holds an http(s) address is a link; a QR item with a Max Width is drawn that wide.

| Claim (W-SHEET-LINK) | Red control |
|---|---|
| K1 the sheet on the real page: one address a row, each equal to the address Zoom Across makes for that order line: page, db, bld, find, within | the address left out of the view |
| K2 the PDF of that page, read back: one link annotation a row, the same addresses in the same order | the link left out of the page |
| K3 a row of an order of no BIM project carries none, in the page and in the PDF | the project's link not asked for: such a row gets one |
| K4 awkward tags (quote, backslash, `&`, `#`, `%`, `+`, a letter with an accent, an apostrophe) give the same key back | the tag not encoded |
| K5 a class line: `within` = the project's elements; too many = no address | |
| K6 the address opened in the real Viewer lights that element | the key taken off the address |
| K7 the QR's own text is the address | |
Nothing judged = INCONCLUSIVE.

**RESULT 2027-01-02 (bim-ootb `cabling/sheet-link-dash-status`, 203ed0501):** W-SHEET-LINK 12 of 12, 5 of 5 controls. Met on the way: the apps' SQLite takes 30 nested calls at the most (Node's hundreds), so the address codes each text in one pass, 18 deep · the rule of the line's key stands in `erp/ad_bim_link_overlay.js`, because a page must not name a report (W-WORK-SHEET S7) · a printed report was the visible part of the panel; it is the whole report now, on the paper of its format.

**ADDITION 2027-01-02: THE LINK NAMES ITS MODEL (B10, P1 and P2). NOT BUILT: spec only, no line of code written.**
**What exists, read before the code:** `common/file_store.js sha256Hex` = the SHA-256 of a file's bytes, in `common/` already; the ERP's base check for a team space (`erp/team_sync.js verifyBase`) compares a `sha256` of the database file · the Viewer hashes no model file (`viewer/clash_versions.js` hashes rows, another thing) · `DbResolve.persistTarget(APP)` says which stored file the open model came from (of a model in two halves, the `_meta` half) and `DbResolve.readCached` reads it without the network · `viewer/find_erp_push.js _viewerLink` writes page + `?db=` whatever the source, `import://` too.
**Plan.** The identity = the SHA-256 of the file's bytes, by `FileStore.sha256Hex`, no second kind. One maker, `common/model_identity.js`: `of(bytes, url)`, `link(page, id, url)`, `read(link)`, and this browser's note of which stored file a hash stands for (`localStorage`).
| Part | What | When |
|---|---|---|
| page | the Viewer's own address | always |
| `db` | the model's web address as the Viewer opened it | only when opened from the web; never `import://` |
| `model` | 64 hex digits, the hash | when the file's bytes are on this device |
| `name` | the model's plain file name | with `model` |
| `bld` `find` `within` | as above | the sheet's address, Zoom Across |
**When:** at the push, once; kept in `C_Project.BIM_ViewerURL`, which the view copies, so a report hashes nothing. Never at page start. A model over 400 MB is not kept on the device (`scene.js _CACHE_MAX_BLOB_BYTES`): not fetched again for this, its link has `db` only and the log says so.
**Pushed again:** today an existing link stays whatever is pushed (`§BIM_LINK_STORE kept=existing`), so the hash would go stale. Plan: the link follows the newest push when it is ours (it has a `model`, or the same `db`); one that somebody else wrote stays.
| Claim (W-MODEL-IDENTITY) | Red control |
|---|---|
| M1 two rows of one project carry the same base; the hash is that of the file, worked out from its bytes by the test | the identity left out |
| M2 a copy that differs by one byte: another hash | |
| M3 from the web: `db` is that address; from a local file: no `db`, no `import://` on the page or in the PDF, the plain name is there | |
| M4 the browser that pushed a local model still opens it from its line | |
| M5 the hash is worked out once a push, never at page start, never by the report | |
| M6 pushed again from another file: the link names the new one; somebody else's stays | |

#### B7.14 — §WORK-STATE (its home is bim-ootb `prompts/CAPEX_DASHBOARD.md`: move it there with the branch's pull request) (2027-01-02, cabling lane) — the work ordered from contractors at one glance: done, in progress, pending; and the project's Requests with the late ones named; spec, then `capex/tests/witness_work_state.js`
**Issue (owner, 2027-01-02):** *"During dashboard, show similar to CapexUI where high level graphs clearly showing status of different conditions ie work done, vs IP, and pending, and Request issues."* ("IP" = in progress.) §WORK-RECEIVED gives one figure and its share; what is still to be ordered is shown nowhere, and the Requests (rule JOB = REQUEST) not at all.
**Claim.** On a project's page, and on the front page when the Project filter holds one project, one graph shows the work in three parts that add up to the whole, by amount and by phase, and one graph shows the project's Requests. Every figure equals a sum the witness makes from the tables itself.
| Part | What | Row |
|---|---|---|
| Done | received on completed purchase orders | 1000090 CAPEX Work Received (there) |
| In progress | ordered on completed purchase orders, not yet received: SUM(`LineNetAmt`) less the done amount as it is shown (two places), so that done + in progress = ordered to the cent | 1000097, by phase 1000099 |
| Pending | `PlannedAmt` of the project lines whose order is not there, or neither Completed nor Closed | 1000098, by phase 1000100 |
| Requests open / closed | `R_Request` of the project; closed = its status is a closed one (`R_Status.IsClosed`) or it is processed (`MRequest.java:765-771`) | 1000101, 1000102 |
| Past their planned day | open, and the planned day (`DateCompletePlan`, else `DateStartPlan`) is before today: named on the card as issues | 1000103 |
A Request is the project's when it names the project, or its order, or stands on the project, one of its phases, lines, orders or order lines (`AD_Table_ID` + `Record_ID`, as the Requests button fills it in).
**Shape.** Seven `PA_MeasureCalc` rows at System (`202701021000_CAPEX-WORK-STATE.sql`, pack 1.1.1), no formula in code; the page adds the three parts for the length of an arc, as it does for Project Health. Bound apart (`pa_tiles.js STATE`): a source without these rows keeps every other tile, Work Received too. Asked only when one project is chosen. The donut of Project Health is one function now, used three times; the phases use the page's own `meter`. Two entities more are read, both optional: `R_Request`, `R_Status`. The late Requests are listed from the row itself (`GoalEngine.queryKeys`, as every drill).
**States:** order lines not served = "not available" · project lines read without order or amount = pending "not available", and no graph (the parts would not make the whole) · Requests not served = "not available" · rows not installed = "no data (CAPEX PA rows not installed)" · nothing ordered and nothing planned = "no data". Never 0 for what cannot be read.
**To know:** pending is at the PLANNED price, done and in progress at the contractor's · an order on the project that no project line leads to is counted in done / in progress, under "no phase" · a CLOSED order leaves done (known limit of §WORK-RECEIVED) and is not pending either · amounts of two currencies are two graphs, never added · `DateNextAction` is not a planned day: the ERP fills it in by itself.
**Source B:** read types `QueryRRequest`, `QueryRStatus` (`capex/legacy/ws/work/…/202701021010_CAPEX-WS-REQUESTS.sql`), not yet run on a server.
| Claim (W-WORK-STATE) | Red control |
|---|---|
| S0 the seven rows stand at System, no script failed | |
| S1 each part = its own sum from the raw rows, whole and by phase | pending taken without asking for the order |
| S2 the three parts = ordered + pending, whole and by phase, to the cent; the phases add up to the whole | in progress = all that is ordered |
| S3 a receipt moves its amount from in progress to done; completing an order moves its lines from pending to in progress | |
| S4 Requests open, closed, past their day = a count by hand; one closed moves; the late ones are named; another project's are not counted | the day not asked; the status not asked |
| S5 each state says what is missing, and no other tile moves | |
| S6 the page, both themes, the project page and the front page with the filter: the strings are the computation's, each arc and bar as long as its share; without the filter the cards are not there | |

**RESULT 2027-01-02 (bim-ootb `cabling/sheet-link-dash-status`, a32b6c661):** W-WORK-STATE 12 of 12, 4 of 4 controls. W-DASH-OWN O4 found that the Dashboard read 4 of the ERP's 9 Request statuses: it lays the ERP's Site Task overlay too now, or a Verified Request would stand as open. The seven statements run on PostgreSQL (read only, `pg_read_state.js`).
