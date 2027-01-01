# Archive of `prompts/SQLiteIDEMPIERE.md`: §POSTING-PARITY, §DD-SCOPE, §INTERNAL-UAT, §EMAIL-REQ, §G11, §G14 to §G16
Moved here 2027-01-01, word for word, in the order of the file. Nothing below this block is rewritten; "above", "below" and "end of this file" mean the file as it was.
The binding rules, the current state and the open list are in `prompts/SQLiteIDEMPIERE.md`. A state or an order of work below is history.

---

## §POSTING-PARITY 2026-11-03 — measured: real posting (model_post) vs doc_poster vs legacy Fact_Acct, on the bundled seed
Found by the code-hygiene lane (`prompts/CODE_HYGIENE_REVIEW_2026-11.md` C2) while testing whether the Posting-Preview's
`doc_poster.derivePostings` could be retired onto `model_post`. **It cannot yet — the differences below are twin work for this
lane** (CARDINAL: fixed on the SQLite side; no accepted divergence). Harness (node, bim-ootb origin/main 3109e811, seed + patches,
per schema/account in cents; legacy = the seed's stored Fact_Acct filtered by client; only client 11 has an accounting schema):

| Doc type (client 11) | docs | w/ legacy | model_post = legacy | doc_poster = legacy | first difference |
|---|---|---|---|---|---|
| C_Invoice | 8 | 8 | 8 | 8 | — |
| C_Payment | 2 | 2 | 2 | 2 | — |
| M_Movement | 1 | 1 | 1 | 1 | — |
| M_InOut | 9 | 8 | 5 | 5 | #100 acct 430 Dr 3737 vs legacy 3000 — both sides; suspected seed m_cost drift vs pilot (fixture sync needed to confirm); #108 MP refuses AverageCostingNegativeQty, DP lists the same as absent, legacy posted 23750 |
| M_MatchInv | 18 | 18 | 17 | 17 | #100 legacy 742 Cr 7000 + 50017 (IPV) Cr 3000; MP 742 Cr 10000 (no IPV split); DP omits 742, flags IPV "not ported" |
| C_AllocationHdr | 2 | 2 | **not ported** (MP refuses) | 0 | DP #100 misses 516 Dr 5035; #101 misses 724 Cr 1 |
| C_BankStatement | 2 | 1 | **no Doc class** | 1 | — |
| GL_Journal | 2 | 2 | **no Doc class** | 0 | DP books only 508; legacy also 600 Cr / 741 Dr |
| M_Inventory | 3 | 0 | MP posts 2 | DP posts 0 | no legacy facts |

> **⚠ CORRECTION (same day, after the owner asked to check the earlier parity work first):** the "work items" below are
> NOT established. The lane's recorded proofs for these exact folds ALL PASS when re-run today (2026-11-03, logs read):
> `scripts/poc_alloc_post.js` W-FOLD-ALLOC (Doc_AllocationHdr incl. VAT tax-correction, falsifier 13c) ·
> `scripts/poc_matchinv.js` W-FOLD-MATCHINV (NIR/Clearing + avg-cost IPV split, 18/18, falsifier 3000c) ·
> `scripts/poc_gljournal.js` W-FOLD-GLJOURNAL (direct lines + per-org intercompany balancing, falsifier 10000c) ·
> `scripts/poc_post_tail.js` W-POST-TAIL (BankStatement, real fact_acct oracle) — see FOLD_MODEL_LOGIC.md, HARDEN_MATRIX.md.
> The table above measured a DIFFERENT pairing: bim-ootb's shipped `doc_poster.derivePostings` + `model_post` on bim-ootb's
> `erp/ad_seed.db` (+ patches), whose cost data the harness itself suspected had drifted from the pilot. Until the two are
> reconciled on the SAME seed and the SAME code path, nothing below is a confirmed twin defect. What IS factual: `model_post`
> (the browser's real posting) has no Doc class for BankStatement / GLJournal and refuses AllocationHdr on this seed — whether
> those doc types are meant to post via `doc_poster` in the shipped app, and whether the shipped `derive*` equal the proven
> POC folds, is the reconciliation question. **Next step = measurement only:** run the proven POC folds and the shipped
> `derivePostings` on one seed, per document, and diff.

**Candidate work items (superseded by §POSTING-PARITY — RECONCILED below):** (1) port Doc_AllocationHdr, Doc_BankStatement, Doc_GLJournal into `model_post`;
(2) Doc_MatchInv IPV split (account 50017); (3) Doc_InOut cost on #100/#108 — sync the seed cost fixture to the pilot first,
then re-measure; (4) doc_poster's allocation + GL-journal branches differ from legacy on the seed too (both copies —
bim-compiler `scripts/doc_poster.js` and bim-ootb `erp/doc_poster.js` — carry the same functions, 130 lines of drift).
**Then** the Preview can render `model_post` (one implementation) and `doc_poster.derive*` retires — EXCEPT its posting-class
registry (`docClassFor`/`legacyDocClassOf`/`registerDocClass`, used by model_post + the Libero plugins) and genesis.html's
`derivePostings` call, which stay or move first. Full tables: hygiene-lane session result `POSTER_RESULT.md` (not committed).

### §POSTING-PARITY — RECONCILED (2026-11-03, measurement only, no code changed)
Owner: *"Check back with the respective prompts/# on legacy parity before doing so."* Reconciled the recorded proofs (A) with
the same-day harness (B), on one seed and one code path per question (harness + logs: session scratchpad `recon/`, not committed).
- **(A) and (B) never judged the same code.** `poc_alloc_post` / `poc_matchinv` / `poc_gljournal` are STANDALONE folds over
  `post_resolver` on `build/erp/glassbowl_data.db` — they never call `doc_poster` or `model_post`. Only `poc_post_tail` runs
  `doc_poster` (BankStatement, MatchPO, Requisition). So the PASSes prove the fold LOGIC, not the shipped posting path. Both
  remain valid for what they test.
- **Seeds:** `m_cost` identical (362 rows); every proof `fact_acct` row exists in bim-ootb `erp/ad_seed.db`. Differences that
  matter: bim-ootb has `c_cash` 0 rows (proof 3), `m_costdetail` 0 (proof 86), + 300 client-13 duplicate fact rows reusing
  client-11 record_ids (a harness must filter by client).
- **Shipped posting path (Q3):** Complete → `model_layer.js:537-541` → `ML.setPoster(post)` (`model_post.js:842`). `DOC` covers
  c_order, m_inout, m_matchinv, m_matchpo, m_movement, m_inventory, c_invoice, c_payment, c_allocationhdr. **C_BankStatement and
  GL_Journal have no Doc class → Posted stays N** (`:784-790`); C_AllocationHdr refuses discount / write-off / cash-line / AP
  legs as not ported (`:737-739`). `doc_poster.derivePostings` is NOT a posting fallback — only the Posting-Preview
  (`erp_preview.js:78`) and `genesis.html:165` use it. ⇒ **a live gap in real posting, not only in the preview.**

| B-difference | verdict | evidence |
|---|---|---|
| Alloc #100 missing 516 Dr 5035 | SEED-DATA | bim-ootb `c_cash` empty; with the proof's 3 rows copied in, `doc_poster` == legacy in both schemas |
| Alloc #101 missing 724 Cr 1 | CODE, unproven | rounding correction named "not ported" in doc_poster; the POC itself marks schema 200000 §DEFERRED |
| GL_Journal books only 508 | CODE | `deriveGLJournal` (ootb doc_poster.js:1377-1396) lacks the per-org intercompany balancing the POC fold proves; same on both seeds |
| M_MatchInv #100 (742 / IPV 50017) | CODE | doc_poster.js:553 names IPV "not ported"; POC proves the 70/30 on-hand split |
| M_InOut #100 430 Dr 3737 vs 3000 | SEED-DATA (both seeds) | legacy used the posting-day cost history (30.00); neither seed carries that m_costhistory/m_costdetail row → current m_cost 37.37 |

**No regression of proven work. Twin work (SQLite side), in order:** (1) port the PROVEN folds into `model_post.js` (the real
posting path): Doc_GLJournal with intercompany balancing (W-FOLD-GLJOURNAL), Doc_BankStatement (W-POST-TAIL's doc_poster
derivation), Doc_MatchInv IPV split (W-FOLD-MATCHINV), Doc_AllocationHdr discount / write-off / cash legs (W-FOLD-ALLOC) —
each ported from its proof and re-witnessed against legacy Fact_Acct on the shipped path; (2) seed: add the 3 `c_cash` rows and
the M_InOut #100 cost-history row to bim-ootb's seed patch; (3) re-run parity with a client filter + per-client schema;
(4) then the Preview can render `model_post` and `doc_poster.derive*` retires (keep its plugin Doc-class registry).

**§POSTING-PARITY item 1a ✅ DONE (witness) — 2026-11-04, bim-ootb #2593 (live erp sw v976, `model_post.js?v=3`).** Doc_GLJournal
in `model_post`'s DOC registry, ported from W-FOLD-GLJOURNAL + Doc_GLJournal.java (:61-107, :140-177; line org FactLine.java
:944-990). The 600/741 intercompany legs come from the EXISTING `balanceSegments` + `balance()` `post()` already runs (Doc.java
:822-870, Fact.java :255-499) — no new balancing code. W-POST-GLJOURNAL: both client-11 journals == stored legacy Fact_Acct in
schemas 101 and 200000, maxDiff 0c, Posted=Y; 89 other seed docs byte-identical vs baseline; baseline d4d9b79d FAIL; 2 mutants
caught. Named refusals: PostingType≠A; single-currency source imbalance (suspense not ported). Note: repost delete keys
table+record+schema without client, exactly as legacy Doc.java:794 — the seed's client-13 copies reusing client-11 record_ids
are a seed artefact (seed lane). **Next: 1b Doc_BankStatement** (port W-POST-TAIL's derivation).

**§POSTING-PARITY item 1b ✅ DONE (witness) — 2026-11-04, bim-ootb #2595 (live erp sw v978, `model_post.js?v=4`).** Doc_BankStatement
in `model_post` (same shape as #2593), ported from the proven `deriveBankStatement` (W-POST-TAIL) + Doc_BankStatement.java
(:70-88, :109, :126-145, :160-285 legs, :184-198 clearing-equal, :291-298 org) + DocLine_Bank.java:49-87 per-line DateAcct under
SysConfig BANK_STATEMENT_POST_WITH_DATE_FROM_LINE (MBankStatement.java:801); charge acct per MCharge.java:51-68, no default fallback.
W-POST-BANKSTATEMENT: statement 100 (13 legacy facts) == legacy in schemas 101 and 200000, maxDiff 0c, Posted=Y; statement 101
(no lines, no legacy facts) == deriveBankStatement, labelled "no legacy oracle"; date rule both SysConfig states; 91 other docs
byte-identical; baseline 1d36c3af FAIL; 2 mutants. Named refusals: deposit-batch line; StatementDifference≠ΣStmtAmt; suspense.
**Next: 1c Doc_MatchInv IPV split** (port W-FOLD-MATCHINV), then **1d Doc_AllocationHdr discount / write-off / cash / AP legs**.

**§POSTING-PARITY item 1c ⛔ BLOCKED (2026-11-04) — the gap is DATA, not code.** `model_post`'s Doc_MatchInv ALREADY carries the full
Java port of `processInvoicePriceVariance` (AveragePO stock-coverage split, P_AverageCostVariance + P_Asset, cost detail —
Doc_MatchInv.java:433-640). Legacy's 50017 on #100 is Average Cost Variance (c_elementvalue 58800), not IPV. The only difference is
the qty: Java takes `qtyCost` from `MCost.getCostInfo(…, dateAcct)` = the **cost history as of DateAcct** (MCost.java:1542-1572);
bim-ootb's `erp/ad_seed.db` carries **no m_costhistory / m_costdetail rows**, so getCostInfo falls back to the current m_cost
snapshot (19 now vs 7 at the match date) and all IPV goes to asset. **A code fallback that rebuilds the as-of qty from
m_transaction was built and REJECTED:** with no history, legacy itself returns the current MCost snapshot (MCost.java:1567), so
that fallback would DIVERGE from legacy on any real tenant without history. **Fix = seed data:** extract the pilot's
`m_costhistory` (+ `m_costdetail`) rows for the affected products into `erp/patches/ad_seed.db.sql` — the same gap explains
M_InOut #100 (cost 37.37 vs legacy 30.00). The proof seed `build/erp/glassbowl_data.db` has m_costdetail (86) but no m_costhistory.
**⛔ The one question: bring the legacy pilot DB up (local postgres / docker `idempiere`) so the cost-history rows can be extracted
read-only** — not done autonomously (no server starts). Then re-run W-POST-MATCHINV-IPV-style parity on #100 and InOut #100.

**§POSTING-PARITY item 1d ✅ DONE (witness) — 2026-11-04, bim-ootb #2596 (live erp sw v979, `model_post.js?v=5`).** model_post's
Doc_AllocationHdr now ports the discount / write-off / cash-line / AP legs (Doc_AllocationHdr.java :193-555 incl. CashBankTransfer
skip, SO :288-379, PO :381-466, getPaymentAcct :728-783, getCashAcct :791-804), VAT tax correction (:469-490, :825-877,
Doc_AllocationTax :1991-2210), inter-org (:564-620) and balanceAccounting (:1866-1890). FX gain/loss + rounding-correction LINES
(:892-1535) are guarded: post only where Java adds no line, else a named refusal. DATA: the 3 GardenWorld `c_cash` rows (legacy
extract, ids 100-102) via the generator (`build_dict_patch.py` c_cash → TABLES, `c_cash_id < 1000000`); Team BASE hash moved on
purpose `a3eef3f5…`→`37134ec7…`, the 7 pins of #2463/#2476 moved. W-POST-ALLOCATION 5/5: #100 + #101 == legacy per schema ×
account × side at 0c (incl. #101's 724 Cr 0.01), Posted=Y; 91 other docs byte-identical; patch idempotent; baseline + 2 mutants FAIL.
**Open twin item (named):** #101's 724 rounding line — legacy's STORED AmtSource is 0.0, while Java's
`createLine(null, loss, gain, as.getC_Currency_ID(), acctDifference.negate())` (Doc_AllocationHdr.java:1885) sets source = 0.01
(ours). Accounted amount/side/account equal. Reconcile against the pilot (is the stored row from a code version that zeroes source?).
**1c UNBLOCKED (2026-11-04):** the pilot IS reachable read-only via `docker exec -i postgres psql -U postgres -d idempiere_pilot`
(the generator's own path) — 7,806 m_costhistory / 2,706 m_costdetail client-11 rows; extraction filtered to the seed's own
documents is in progress (no code change).

**§POSTING-PARITY item 1c ✅ DONE (witness) — 2026-11-04, bim-ootb #2597 (live erp sw v980). DATA only, no code change** — confirms
the 1c diagnosis. From the pilot (read-only, `docker exec -i postgres psql … idempiere_pilot`): 84 `m_costdetail` rows tied to
the seed's OWN document lines (all created 2026-06-21 = the GardenWorld costing; pilot test traffic excluded — note pilot detail
ids are ≥ 1000000 even for the original costing, so the tie is by document line, not id) + 172 `m_costhistory` rows referencing
them; generator TABLES + ROW_WHERE, only these statements spliced; unique index per table (seed DDL has no PK) for idempotency.
Team BASE hash `37134ec7…`→`38ae6753…`, same 7 pins moved. W-SEED-COST-HISTORY 5/5: **42/42 client-11 documents with stored legacy
facts now == legacy (baseline 38/42), none diverged**; newly equal: m_inout #100/#101/#108, m_matchinv #100 (742 Cr 70.00 +
50017 Cr 30.00 in 101; 59.50 + 25.50 in 200000). `witness_acct_processor` rerun check aligned to legacy AcctProcessor
`Posted IN ('N','d')` (AcctProcessor.java:161, :215 — E-status is not retried).
**§POSTING-PARITY status:** 1a ✅ 1b ✅ 1c ✅ 1d ✅ (one named residual: #101 724 AmtSource 0.0 stored vs Java 0.01). **Next:** (2) the
Posting-Preview renders `model_post` (one implementation) → (3) re-run parity client-filtered → (4) retire `doc_poster.derive*`
(keep its plugin Doc-class registry; genesis.html's derivePostings call moves first).

**§POSTING-PARITY steps 2+4 ✅ DONE (witness) — 2026-11-04, bim-ootb #2598 (live erp sw v981, `model_post.js?v=6`).** The
Posting-Preview now runs the REAL poster in the model layer's rolled-back trx (`ModelPost.previewFacts`, `dbs.withTrx` →
`__crud.withModelTrx`) — it shows exactly what Complete will write, refusals included. Baseline: the old doc_poster preview
DIFFERED from real posting on 55/168 schema×document judgements (MatchInv 36, InOut 8, Payment 4, GLJournal 2, Inventory 2,
Allocation 1) — i.e. users were shown entries that would not be written. W-PREVIEW-IS-POSTING 6/6 over 84 client-11 docs × 2
schemas (preview == real post at 0c; no write leaks; deleted names unreferenced); baseline + 2 mutants FAIL. Retired
`deriveMatchInv`/`_receiptLineAmt`, `deriveMatchPO`, `deriveGLJournal`, `deriveInventory` (doc_poster +3/−128).
**Still on doc_poster by design (no model_post Doc class):** A_Asset_*, C_ProjectIssue, M_Requisition, C_Cash, derive-only
plugin classes, the draft-order projection; and `genesis.html` (loads no model layer). **To retire the rest** (`deriveInvoice`,
`deriveInOut`, `deriveMovement`, `deriveAllocation`, `deriveBankStatement`): migrate genesis.html, the witnesses that call them
(sd16_engine_port, f9_cost_history, nc5bcd_gainloss, post_bankstatement B1b, rma_window_path, poc_install_*) and the four bim-compiler
`--engine-dir` scripts to model_post first. Residual twin item: #101 724 AmtSource (see 1d).

### §POSTING-PARITY residual #101 724 AmtSource — RE-MEASURED 2026-11-04: NOT a defect (misread of the Dr column)
Pilot (read-only, `docker exec -i postgres psql -U postgres -d idempiere_pilot`), `fact_acct` ad_table_id=735 record_id=101:
fact_acct_id 1000060, schema 200000, account 724, **AmtSourceDr 0.0 / AmtSourceCr 0.01**, AmtAcctCr 0.01, C_Currency_ID 102
(the schema currency), no line_id. bim-ootb `erp/ad_seed.db` stores the same row identically (Dr 0.0 / Cr 0.01 / 102). So legacy ==
Java `createLine(null, loss, gain, as.getC_Currency_ID(), acctDifference.negate())` (Doc_AllocationHdr.java:1885) — the "stored 0.0"
in 1d was the Dr column. **Why it survived:** W-POST-ALLOCATION A1 compared AmtAcct only, so it was scope-blind to source amounts.
**Spec — W-POST-ALLOCATION A5 (bim-ootb `erp/tests/witness_post_allocation.js`):** for each client-11 allocation with legacy facts,
twin `fact_acct` CREATE ops == stored legacy per schema × account × side × C_Currency_ID on AmtSource (integer cents, maxDiff 0);
`§WALC-A5` prints each key; the 724 key on #101 must read 200000:724:102:CR twin=1 legacy=1. Mutant `MUT=src0` (zero the source
of the 724 line, accounted amount untouched) must FAIL A5 and leave A1 PASS — proving A5 sees what A1 cannot. No legacy facts → INCONCLUSIVE.
**✅ DONE (witness) 2026-11-04 — bim-ootb `fix/alloc-source-witness`.** W-POST-ALLOCATION 6/6 PASS incl. A5 (`§WALC-A5 101 200000:724:102:CR
twin=1 legacy=1`, 2 allocations judged); `MUT=src0` → A5 FAIL (`twin=0 legacy=1`) with A1-100/A1-101 PASS (A5 sees what A1 cannot);
nocash / nodisc / GA_BASELINE FAIL. No poster change. **§POSTING-PARITY has no twin residual left.** Next: (2) retire the remaining
`doc_poster.derive*` (genesis.html + 6 witnesses + 4 bim-compiler `--engine-dir` scripts move to model_post first).

### §POSTING-PARITY step 5 — SPEC: retire doc_poster deriveInvoice / deriveInOut / deriveMovement / deriveAllocation / deriveBankStatement (2026-11-04)
Law: AD-LAYER LAW #5 (one implementation per responsibility). These five are a second posting implementation beside `model_post`;
the Preview already left them (#2598). Measured callers (bim-ootb origin/main 403aa8d6, `grep derive* | derivePostings`), each with what
its claim must be re-proved on:
| # | caller | uses | has model layer? | migration |
|---|---|---|---|---|
| 5a | `erp/tests/witness_rma_window_path.js` RW-BOOKS | derivePostings M_InOut / C_Invoice on the model-path db | YES (loads model_post) | judge the fact_acct the real Complete wrote (`ModelPost.previewFacts` for unposted) — same asserted amounts |
| 5b | `erp/tests/witness_nc5bcd_gainloss.js` | derivePostings C_AllocationHdr (FX gain/loss) | check | model_post refuses FX gain/loss lines as "not ported" (:891) → the claim cannot move until Doc_AllocationHdr createPaymentGainLoss :1045-1135 is ported; port it, then move |
| 5c | `erp/tests/witness_post_bankstatement.js` B1b | deriveBankStatement as a "no legacy oracle" comparator | YES | drop B1b (it compares the twin with the code being retired; it was never a PASS) |
| 5d | `erp/tests/poc_install_persist.js`, `poc_install_idmp.js` | derivePostings in-browser after install | check | post via the page's model layer (idempiere.html loads it) |
| 5e | `erp/tests/witness_sd16_engine_port.js` S5/S6, bim-compiler `scripts/poc_sd16.js --engine-dir` | deriveInOut / deriveInvoice on SYNTHETIC hand-built DBs | NO (no AD dictionary) | re-home the claims (return receipt at current cost, ARC mirror, draft-CM mirror, reversal skip, service line ignored) onto the seed via the model layer |
| 5f | `erp/tests/witness_f9_cost_history.js` | deriveInOut / deriveMovement on synthetic DBs | NO | same as 5e (cost-history-as-of claims; model_post already reads MCost.getCostInfo as of DateAcct, #2597) |
| 5g | `erp/genesis.html:166` (shipped page) | derivePostings C_Invoice on the born tenant | NO — the born DB has ~30 business tables, no ad_table/ad_column | the born tenant needs the dictionary rows model_layer reads (columnsOf); then the sample invoice is created + completed through the model layer and its fact_acct is what the page shows |
| 5h | `erp/erp_preview.js:121` headless fallback | derivePostings when `window.ModelPost` absent | — | after 5a-5g: route these five tables to "model layer not loaded" (no data), keep derivePostings only for tables with no model_post class |
Deletion budget: the five functions + their derivePostings branches + `convertToSchema` if unreferenced (~700 lines of doc_poster.js);
`witness_preview_is_posting` P3/P4 DELETED/NEEDED lists updated in the same PR. Order: 5c → 5a → 5d → 5e/5f → 5b → 5g → 5h → delete.
Each step: the moved witness PASSes on model_post with its original asserted values; a mutant of the model_post code it now judges FAILs it.
**Step 5 — measured blocker (2026-11-04):** 5a moved `witness_rma_window_path` RW-BOOKS onto the fact_acct the real Complete wrote:
RW-BOOKS-CM == legacy (Dr 758 100.00 / Dr 596 10.00 / Cr 518 110.00, model_post), but **RW-BOOKS-RECEIPT has no facts: model_post refuses
every customer return receipt** (`§MODEL-POST m_inout posted=N reason="Doc_InOut MMR SO (customer return :452-675) — not ported"`,
model_post.js:348) — a LIVE twin gap (returns are never posted in the app). On main the old doc_poster comparator also FAILED this
check (47.50 vs the legacy-measured 140.00). Vendor return (MMS PO :922-1120) is refused the same way.
**Spec 5a-port — Doc_InOut "Sales - Return" (Doc_InOut.java:451-675) into model_post's m_inout class:** per line, non-reversal: costs =
getProductCosts(as, org, zeroCostsOK, "M_InOutLine_ID=?") (batch-lot: per MA, summed); zero ⇒ stocked → "No Costs for <name>" (NO
zero-cost-detail exemption, unlike the shipment :240-250), service → skip. Reversal: costs 0, DR from the original via updateReverseLine;
not found ⇒ service → drop DR + skip, else "Original Shipment/Receipt not posted yet"; costs = DR acct balance. DR P_Asset (costs), loc from
locator / to BP location; cost detail = createShipment exactly as the shipment branch (MA split, sign rule, Ref_CostDetail); CR P_Cogs
(costs), Org = order-line org, Qty = −qty, reversal CR via updateReverseLine(…, dr). Witness: RW-BOOKS-RECEIPT on the real fact_acct
(value = what Java's cost lookup gives on the seed; if it is not the SD-16 140.00, the cost state is measured and the cause stated);
W-PREVIEW/W-POST byte-identity on every other doc; mutant = DR/CR accounts swapped in the new branch must FAIL.
**Step 5 progress ✅ (witness) 2026-11-04 — bim-ootb #2601 (sw v982, `model_post.js?v=7`):** **5a-port DONE** — model_post posts customer
return receipts (Doc_InOut.java:451-675). **5a DONE** — W-RMA-WINDOW-PATH PASS 25/25 (`§RW_VERDICT PASS cases=25`; was INCONCLUSIVE since
#2215 — the patch's 3 `ALTER TABLE ad_user ADD COLUMN salt…` always fail because the seed already has `Salt`/`PasswordHashAlgorithm`/
`SaltAlgorithm`; now counted as already-satisfied, any other failure still setup-bad). RW-BOOKS on the real fact_acct: receipt `742 Dr 140 |
430 Cr 140`, CM `518 Cr 110 | 596 Dr 10 | 758 Dr 100`; `LMV_BREAK=mmrswap` → RW-BOOKS-RECEIPT FAIL. Fixture: 70.00 set in m_cost AND
m_costhistory (MCost.getCurrentCost :145-162 reads history first — since #2597 a bare m_cost update is invisible to legacy too → 47.50).
**5c DONE** — W-POST-BANKSTATEMENT B1b = Java expectation (lineless statement → 0 facts), PASS 4/4, flip/notransit/BST_BASELINE FAIL.
**Pre-existing, NOT caused here (same verdict on origin/main's model_post, logs read):** `witness_asi_batchrev` FAIL 3 (lot costs 337.50/67.50
vs 100.00/28.00), `witness_post_error` FAIL 2/8 (shipment Posted=Y where E expected), `witness_post_invoice_diff` + `witness_post_matchinv_diff`
INCONCLUSIVE, `witness_shopday_model_path` INCONCLUSIVE 1; `witness_post_movement_diff` >300 s (not judged). Cause not measured; the first
two read like the same #2597 cost-history fixture staleness as RW-BOOKS — check that first.
**Remaining step 5, in order:** 5d poc_install_* → 5e/5f sd16 + f9 synthetic witnesses (+ bim-compiler poc_sd16 --engine-dir) → 5b FX
gain/loss port → 5g genesis.html (born DB has no ad_table/ad_column) → 5h → delete. Vendor return (MMS PO :922-1120) is still refused.
**Step 5 progress (2026-11-04, cont.) ✅ (witness):** bim-ootb #2605 + #2606 —
- **Bug fixed — draft invoices:** model_post THREW on every draft invoice (`C_DocType_ID 0` → `T.dt(0)` null → "reading docbasetype");
  c_invoice / m_inout now read the type through `docTypeIdOf` = Doc.getC_DocType_ID (Doc.java:1911-1925, → C_DocTypeTarget_ID). The
  Posting-Preview of a draft invoice works again (`model_post.js?v=8`, sw v985).
- **5d ✅** install POCs §D judge `ModelPost.previewFacts`. The retired fold booked client-12 (Odoo) / client-13 invoices into GardenWorld's
  schema 101 — a CROSS-TENANT booking; both shards carry NO C_AcctSchema for their client, legacy posts nothing (DocumentEngine.java:1445
  getClientAcctSchema(doc client)) and so does the real poster (`posted=Y facts=0`). Other POC FAILs (P0 bare-boot tenants=7, A dialog persist)
  identical on main — pre-existing, not judged here.
- **5e ✅** W-RMA-WINDOW-PATH PASS 30/30: + RW-BOOKS-REVERSAL (original 140.00 sides swapped — the retired fold booked NOTHING "named absent
  G-SD10"), COSTMOVE (cost 80 → 160.00), NOCOST (Posted E "No Costs for Azalea Bush"), SERVICE (no facts), DRAFTCM (mirrored; NEG ARI; nothing
  committed). Mutants `LMV_BREAK=mmrswap` FAIL 3, `mmrstocked` FAIL 2, unfixed draft rule FAIL DRAFTCM. W-SD16-ENGINE-PORT drops its 11 fold book checks.
  BIMCompiler `scripts/poc_sd16.js`: book checks gated on the module having `deriveInOut/deriveInvoice` — PASS plain / --engine-dir / a simulated
  retired engine (S5 6, S6 8 judged, `§SD16U BOOKS-MOVED` names where they went).
- **5f ✅** W-SEED-COSTHISTORY +H6 (history +0.01: shipment #100 3000→3001c, movement #100 every Dr leg +4c) +H7 (no history → m_cost 3737c), PASS 7/7;
  W-F9-COSTHISTORY keeps only its cost-engine cases (PASS 10/10). **Two pre-existing FAILs fixed (same stale-fixture class as RW-BOOKS):**
  W-POST-ERROR 8/8 (qty-0 pilot state set in m_cost only; MCost.getCostInfo reads history first → qty 50 → posted) and W-ASI-BATCHREV 13/13
  (fixture kept product 133's ASI-0 seed history; MCostHistory.get :211 takes `ASI=? OR ASI=0` → lots priced 33.75).
- **Named open gaps (real poster, not ported):** BackDateDay back-date cost RE-PROCESSING (DocManager.java:640-700; the fold only printed a named
  refusal); vendor return receipt (Doc_InOut MMS PO :922-1120); FX gain/loss lines on allocations (5b).
- **Pre-existing, noted:** `poc_review2_2026_10_11` / `poc_review_fix_2026_10_11` engine mode cannot load since bim-ootb #2585 deleted
  `erp/pos_lens.js`; their plain mode (the compiler copy) is unaffected (review_fix PASS 8/8, review2 INCONCLUSIVE 1 as before).
**Remaining:** 5b (port createPaymentGainLoss :1045-1135, then move W-NC5BCD-GAINLOSS) → 5g genesis.html → 5h → delete.
**Step 5b — SPEC + measured state (2026-11-04):** W-NC5BCD-GAINLOSS had crashed in sql.js init in every checkout (npm loader + vendored
wasm), so it never judged; fixed in bim-ootb #2608. Real state now: 24 judged — **C_AllocationHdr 8/8 == legacy** (V1 gain, V2 loss, V3
control, V5 USD receipt for a EUR invoice × schemas 101/200000) via doc_poster.deriveAllocation's gain/loss; C_Invoice 8/8; **C_Payment 8
FAIL** because #2598 deleted doc_poster's C_Payment branch (the crash hid it). The real poster (model_post Doc_AllocationHdr) still REFUSES
these documents ("foreign-currency allocation realized gain/loss lines (createPaymentGainLoss :1045-1135)" — named, model_post.js ~:891).
**Spec 5b:** port Doc_AllocationHdr.createInvoiceGainLoss (:892-1030) + createPaymentGainLoss (:1045-1135) into model_post's allocation
class, following Java line by line and cross-checked against deriveAllocation's proven arithmetic (the fold that already == legacy 8/8).
Re-home W-NC5BCD-GAINLOSS onto the seed through the model layer: per variant in `scripts/bridge/out/nc5bcd_legacy.json` build the EUR
invoice / payment / allocation with the variant's rates and dates, post via the REAL poster, compare per (schema, account, DR, CR) in
cents to the legacy facts — invoice, payment AND allocation. Mutant: drop the gain/loss line → V1/V2 FAIL; V3 (R1 == R2) books no RGL line.
Then 5g genesis.html → 5h → delete deriveInvoice/deriveInOut/deriveMovement/deriveAllocation/deriveBankStatement (+ convertToSchema if unreferenced).
**Step 5b ✅ DONE (witness) 2026-11-04 — bim-ootb #2618 (`model_post.js?v=9`, sw v991).** model_post Doc_AllocationHdr books the realized
gain/loss line pairs where the (already ported) acctDifference is non-zero — createInvoiceGainLoss :973-1029 (incl. reversed-invoice gain=loss=acct
and reversed-allocation arms, hasDebitTradeAmt) and createPaymentGainLoss :1113-1134 — in the schema currency on the allocation line, with Java's
description. Before: refused "not ported — named", Posted=N in the app. W-NC5BCD-GAINLOSS re-homed onto the seed + real poster (invoice → receipt →
allocation per legacy variant, each committed): **PASS 24/24 == legacy**; NEG V3 books no RGL; `LMV_BREAK=nogainloss` FAIL 4. Descriptions == legacy
except the allocation-source scale (legacy `273.0`, SQLite REAL `273`). Not judged: the payment-side branch (no legacy variant has a payment diff);
rounding corrections across several allocations of one invoice stay NAMED. Regression 20 witnesses: not-PASS identical on origin/main;
`witness_asi_receipt` P1b is now FAIL on main too (date-dependent: its legacy rows carry dates up to "today"). **Next: 5g genesis.html → 5h → delete.**

## §DD-SCOPE (2026-11-04, lead) — a legacy-correct WS type ignores our Filter; the parity check was scope-blind
- **Measured.** On the pilot, `QueryMProduct` answers all 82 GardenWorld rows whatever Filter is sent (`M_Product_ID < 1000000` included). Its `Filter` parameter is Constant `1=1`. iDempiere ALLOWS ONLY Constant for a parameter named Filter: `MWebServicePara.beforeSave` refuses Free "for security" (`MWebServicePara.java:114-121`, IDEMPIERE-1784). `ModelADServiceImpl.validateParameter` (`:742`) then replaces the request's Filter with that constant.
  - The CAPEX lane set 12 Query types to Constant on 2026-11-02 (bim-ootb `capex/tools/ws_capex_querykeys.sql`, #2558). That is legacy-correct and must NOT be reverted.
  - The bridge's other **109 Query types still carry a Free Filter**. They were inserted by SQL past that rule, so the harness depends on a configuration legacy itself forbids.
- **Effect.** `dict_spec.json` m_product's `keyBelow: 1000000` (pilot-created ids are not seed) never applied. The 27 pilot test rows ≥1000000 (24 "Ifc… (BIM)" CAPEX products + 3 `CP-`, all referenced by 306 CAPEX project lines) turned DD red as a "twin gap".
  - Owner, 2026-11-04: leave them on the pilot; parity must stop counting them.
- **Fix (`dict_diff.discover`).** Apply the scope the spec can judge on the rows returned: numeric key > 0, `keyBelow`, an `AD_Client_ID` equality or `IN (0,n)`.
  - Log `§DD_SCOPE_CLIENT_SIDE <table> legacy_rows= out_of_scope= kept=` whenever the WS did not apply the Filter.
  - A predicate that cannot be applied client-side is printed as `UNJUDGED_PREDICATE` (that table is INCONCLUSIVE).
  - Result: DD m_product legacy=55 local=55 onlyLegacy=0 → `§DD_VERDICT PASS` (was FAIL onlyLegacy=27). The DDS / LF / SD00 verdicts are identical to master (logs `/tmp/ddscope_logs/`).
- **OPEN (bridge lane).** Move the bridge's 109 Free-Filter types to the legacy-correct shape: a Constant Filter, with lookups by DataRow key fields (`WS_WebServiceFieldInput` → `col=?`, as the CAPEX lane did). Then every scope is applied by legacy itself.
**Step 5 delete ✅ (witness) 2026-11-04 — bim-ootb #2620 (`doc_poster.js?v=5`, sw v992), −406 lines.** Retired deriveInOut / deriveMovement /
deriveAllocation / deriveBankStatement + their now-unreferenced helpers (deriveSalesReturn, deriveReceipt, derivePayment, _apAllocLine, _orgOfLocator,
_clientOf, _stockLineAmt, costQtyRefusal, _allocBalanceAccounting) and convertToSchema's allocation arms. W-PREVIEW-IS-POSTING P3/P4 updated, PASS 6/6
(mutants + BASELINE FAIL); 21 posting witnesses + BIMCompiler poc_sd16 --engine-dir: verdicts unchanged. Genesis's sample invoice (genesis.html:131-171
replayed in node on the trimmed doc_poster): DR 12110 109.00 / CR 41000 100.00 / CR 21610 9.00, balanced, RESULT=PASS. (`poc_genesis_wizard_live.js`
times out at genesis.html's waitForFunction on origin/main too — pre-existing, not judged.)
**Kept on doc_poster:** derivePostings for C_Invoice / C_Order (genesis.html + the draft-order projection), the asset / project-issue / requisition / cash
classes (no model_post class), costQtyUpdates & co. (engine verbs; no shipped caller), the plugin Doc-class registry.
**Named follow-ups:** (a) **5g ⛔ owner decision** — genesis.html's born tenant has no ad_table/ad_column (the model layer's dictionary), so moving its
sample invoice to the real poster means either loading the seed dictionary into genesis or shipping a dictionary subset with it; until then
deriveInvoice stays. (b) doc_poster.costQtyUpdates still treats a customer-return REVERSAL as "no cost" (G-SD10) while the real poster now books it
from the original (Doc_InOut :522-537) — no shipped caller, so no user impact; align or retire with the engine verbs. (c) Pre-existing, seen in the
regression: witness_asi_receipt P1b FAIL (date-dependent legacy rows), poc_preview_demo.js and two poc_* files do not load on origin/main either.

### §POSTING-PARITY 5g — SPEC (owner 2026-11-04: "Ship a dictionary subset")
genesis.html posts its sample invoice through the REAL poster, so doc_poster.deriveInvoice (+ derivePostings' C_Invoice/C_Order branches if
nothing else needs them) can retire. **Data:** a GENERATED file `erp/genesis_dict.js` (`window.GENESIS_DICT`), written by a generator from the
shipped `ad_seed.db` + `patches/ad_seed.db.sql` — never hand-edited: (1) the seed DDL of every table the real poster reads while posting the sample
invoice, (2) their AD_Table / AD_Column rows (the model layer's dictionary: columnsOf / tableIdOf / newPO), (3) the client-0 SYSTEM rows the poster
reads (e.g. c_currency, ad_ref_list), measured, not guessed. **The read-set is MEASURED:** post the sample invoice of a born tenant merged into the
full seed with SQL logging on; every table touched and every client-0 row returned is the subset. **Page:** genesis.html builds a posting db = the
subset DDL + dictionary + system rows, merges the born tenant (mergeGenesisInto, column-intersect), creates the sample invoice with the seed's
columns, and shows `ModelPost.previewFacts` on a never-committed Trx (the same seam the Preview uses) — the §W-GENESIS-WIZARD-LIVE to-the-cent
assertion unchanged (DR 12110 109.00 / CR 41000 100.00 / CR 21610 9.00). **Witness W-GENESIS-REAL-POSTER (node):** the page's own posting code
path replayed; facts == the to-the-cent expectation AND == the same invoice posted on the FULL seed (subset loses nothing); generator idempotent
(twice → same bytes); mutant: drop one dictionary table → FAIL. Then delete deriveInvoice & co. and re-run the 21-witness regression.
**§POSTING-PARITY 5g ✅ DONE (witness) 2026-11-04 — bim-ootb #2622.** genesis.html posts its sample invoice through the REAL poster over the
GENERATED `erp/genesis_dict.js` (generator `erp/patches/build_genesis_dict.js`: runs the page's own `Genesis.postSampleInvoice` on the full seed with
every query logged → 47 tables' DDL, the AD_Table/AD_Column rows of the 7 tables the model layer asked about, fact_acct's AD_DDL_Default rows, the
client-0 C_Currency row; 193 KB; deterministic, `--check`). **Live bug fixed on the way:** genesis.html had been broken in the browser since #2016
(doc_poster.js needs layered_registry.js, never loaded → `RESULT=FAIL`); now W-GENESIS-WIZARD-LIVE 7/7, `post poster=model_post … toTheCent=true`,
zero page errors. **W-GENESIS-REAL-POSTER** PASS 4/4 (page path to the cent; == the same invoice on the FULL seed; nothing committed; dictionary in
sync); G5 INFO, measured: the dictionary rows are NOT load-bearing for this invoice (the model layer's fallbacks agree) — kept so genesis runs the app's
code path; `MUT=notaxacct` FAIL. doc_poster's invoice fold deleted (−106; **step 5 total −512 lines**); derivePostings keeps only the classes model_post
has none for + the draft-order projection. Regression 21 witnesses + poc_sd16 --engine-dir unchanged.
**§POSTING-PARITY step 5 CLOSED.** Named, not fixed: (a) the born tenant has no AD_ClientInfo → its facts carry no C_Period_ID (legacy
InitialClientSetup creates one); (b) `poc_genesis_resident_live.js` hard-codes 18 GardenWorld partners (seed has 24) and its static server cannot serve
`../common/`; (c) from step 5: vendor return receipts, BackDateDay reprocessing, costQtyUpdates' G-SD10 rule.

## Note from the code-design lane (2026-11-16): which bim-ootb tree the bridge judges
`bim-ootb scripts/bump.js` (the F-16 parity gate) now runs `scripts/bridge/run_all.sh` with `OOTB` / `BRIDGE_OOTB` = the tree being bumped
and `BRIDGE_UI_DB` = its `erp/ad_seed.db` (bim-ootb #3112, `prompts/CODE_ARCHITECTURE_DESIGN.md` §F.30). Before that, every witness judged
`~/bim-ootb` while the verdict was cached under the bumped tree. **Still reading `~/bim-ootb` (or a fixed path) only, so the gate says
`scoped=partial`:** `dict_census_stage2.js`, `run_erp_witnesses.sh`, `fn_census_legacy.js` (argv default), and the witnesses with no tree
setting. Giving them the same `BRIDGE_OOTB` setting would make the gate fully scoped. That is this lane's call, and nothing here was changed.
**Instrument trap:** a fresh bim-compiler worktree has no `node_modules`, so five witnesses print `Cannot find module 'sql.js'`, and the gate
counts that as NEW fails. Run the bridge from a checkout that has `node_modules`.

---
**2026-11-17 NOTE from the code-design lane (`prompts/CODE_ARCHITECTURE_DESIGN.md` A3-CLOCK-1 RESULT; information for this lane, nothing here was changed).**
W-FA (`scripts/bridge/witness_fa_gap.js`) now takes **~25 min** of the full bridge run (`~/.cache/bim_bridge/run_20261117_021326.log`), so a full
`run_all.sh` takes ~25 min and the bim-ootb bump parity gate (limit 15 min, bim-ootb `scripts/bump.js:185`) times out with `verdicts=0`.
**Cause, measured from its own `§FA_PENDING_SYNC` lines:** every run creates new assets in the shared legacy pilot and leaves them there, and each of
the 12 scenarios re-loads the pending depreciation rows of EVERY earlier asset (`loadHandover`, `:224`, logged `:271`). The load grows with every run:
`other_assets=0 rows_loaded=0` (2026-10-10, `run_20261010_051940.log`) → `305 / 34,680` (2026-11-17 01:06) → `319 / 36,300` (02:13, one run later: +14 assets).
12 such loads per run ≈ 435,000 rows read through the web service each run, rising ~1,700 rows per scenario per run. It never stops growing on its own.
Verdicts of that run: `§FA_VERDICT FAIL fails=1 inconclusive=1 findings=8`, `§M3_VERDICT HARNESS-FAIL fails=1 inconclusive=1 findings=18`.
**Options for this lane (not decided here):** (a) load the handover of the scenario's own asset group/period only; (b) dispose/void the witness's
own assets at the end of each run; (c) run W-FA against a pilot restored from a snapshot. Until then, a bump gate on a bim-ootb ERP file cannot finish
(the code-design lane will scope its gate to the witnesses that load the bumped tree, see `CODE_ARCHITECTURE_DESIGN.md`).
**2026-11-17 NOTE, addendum (same session; owner asked "slowness on legacy or kernel? grow each run or reset/tear down?").**
- **Mostly the LEGACY side.** Before each scenario W-FA reads, one web-service call at a time, three things per earlier asset (`witness_fa_gap.js:159-160`:
  `QueryAAsset`, `QueryADepreciationWorkfile`, `QueryADepreciationExp`). Measured: `§WS_LATENCY calls=60 ms_per_call=53 assets_in_pilot=395` → ~319 assets x 3 x
  12 loads ≈ 11,500 calls ≈ 10 of the ~25 min. Not yet measured (the log has no timestamps): legacy's own Depreciation Entry, which processes every pending row
  of the month for all those assets, and `postedOf` waits (up to 10 x 1.5 s per entry). The kernel side is a local SQLite scratch copy; it grows too
  (`expAll()` re-parses every row on each check, `:54`) but is local.
- **It should not grow.** The handover exists only because legacy's monthly entry picks up every pending asset the earlier runs left behind; from a clean
  start it is near zero. M3 shows the same drift: its NEG-* control values move between two runs an hour apart (bank-statement ending 57535 → 59089,
  stock −38 → −43) because the pilot keeps every run's documents.
- **Advice: RESET, not tear-down.** Legacy will not simply delete an asset with posted depreciation (removing it means a disposal document, which posts and
  leaves more history). Take one snapshot of the pilot DB in a known clean state and restore it at the start of `run_all.sh`; every bridge witness then
  starts equal. The pilot is shared (other lanes write into it on :8088), so the restore-on-run is this lane's and the owner's decision.

## 2026-11-22 §INTERNAL-UAT — the pilot client's UAT, run on the Kernel ERP as well, judged against legacy up to the dashboard (SPEC; owner's words below)
**Owner, 2026-11-22:** *"it is not part of UAT to have kernel in our SYSNOVA case, but u sure if applied to Kernel ERP it will also show parity up till Dashboard. Make that as our internal UAT"*. Asked first: does the test data also go into the Kernel ERP to show parity? Answer measured from the guide: no, today the Kernel ERP gets only B4's Project Order; guide *Known limits*: loading the pack into the Kernel ERP *"is not available yet"*, project issues *"are not yet posted to the books"* there.
**What it is.** The CAPEX UAT Guide (live `docs/CapexUATGuide.md`, rev 2026-11-22 (f)) is the script. Its ERP part (A3 the test pack, A4 the model check, C1–C5 every document by hand, the D read job and D1–D9) is run twice from ONE baseline: on legacy iDempiere (the oracle) and on the Kernel ERP (the twin). Every figure the guide asks a tester to confirm is read on both sides and compared. **Not for the client** (SYSNOVA's UAT has no Kernel ERP); it is ours, in this lane, under the CARDINAL RULE: a difference is fixed on the Kernel side, never accepted.
**Goal = invariant × denominator (AD-LAYER LAW 2).** Denominator: the guide's ERP steps (A3.1–A3.6, A4.1–A4.4, C1.1–C5.1, D1–D9 + the read job), counted from the guide by the Dry Run's own parser (`lib/guide.js` STEP_ID), not a hand list. Invariant per step: the Kernel ERP lets the step be done through its generic AD windows/processes (no per-window code) AND every value the step's *Confirm* column names equals legacy's on the same run. Verdict line: `§IUAT_VERDICT steps=N both_pass=a kernel_cannot=b differ=c inconclusive=d`; PASS only when b = c = d = 0. INCONCLUSIVE, never PASS, when a side was not judged.
**Order of work (each item: spec → witness RED → fix on the Kernel side → GREEN):** (0) the coverage map, step by step: can the Kernel ERP do it today (file:line, witness) — *in progress*; (1) the biggest blockers first (expected from the guide: Pack In of the 2Pack zip into the Kernel ERP; the Issue to Project process with its Work Order precheck, row 6; costing a project issue by the schema's method, row 12; posting project issues); (2) the dashboard reading the Kernel ERP's own data (CAPEX §4: PA rows both sides execute); (3) one run, both sides, one report.
**Running it** touches the shared legacy test instance (:8108) for the oracle side: each run asks the owner first and restores :8108 as found (as the Dry Run and the films did). The Kernel side runs in the browser kernel / headless, no GPU.
**(0) Coverage map, 2026-11-22 (read-only, bim-ootb origin/main debd3c0e; the two load-bearing rows re-read by the lead):**
| Guide step | Kernel today | Evidence | Gap |
|---|---|---|---|
| A3.1 Pack In the test 2Pack | **YES** | `erp/processes/PackIn.js:12-38` → `plugin_overlay.js:127`, `pipo_packin.js`; W-TD-PACK-TWIN 6/0, W-TD-PACK 3/0 (legacy and Kernel 225 records) | the guide's *Known limits* line "not available yet" is **stale** |
| A3.x PWD products + Standard costing | **NO** (by design so far) | `capex/plugin/testdata_2pack/202611141500_CAPEX-TD-CONSTRUCTION-PRODUCTS.sql:3` "Legacy PostgreSQL only"; seed schemas `costingmethod=A` | no Kernel route for the 10 products, their `M_Cost`, the schema switch to Standard |
| C1, C2, C3.1 | YES (generic) | `model_order.js:784-785`, `processes/CreateFromInOut.js`, `CreateFromInvoice.js`; W-CREATEFROM-* | not walked with the guide's data |
| C3.2 payment, half paid | YES, partly unproven | `model_invoice.js:624-625` | UAT-LEDGER row 2 (Project hidden once an Invoice is picked) not measured |
| C4.1 Set Project Type | YES | `processes/ProjectSetType.js:23-37` | — |
| **C4.2 Issue to Project process** | **NO** | AD_Process 224 in the seed, no `defineProcess`; `model_projectissue.js:3-6` *"the AD_Process ProjectIssue … is NOT in this file"*; legacy refusal `ProjectIssue.java:117-119` | row 6: the process and its Work Order/Asset refusal |
| C4.4 Project Balance | **PARTIAL, diverges** | `model_projectissue.js:22` passes costing method `null` → `model_cost.js` takes the category's first; legacy `MProjectIssue.java:577` the schema's | row 12; wrong whenever category ≠ schema |
| Posting project issues | PARTIAL | `doc_poster.js:684-715` preview only; no Doc_ProjectIssue in `model_post.js` | no Fact_Acct written |
| C5.1 | YES (generic) | `ProjInvoiceRule` mandatory, `crud_overlay.js:1345` | not walked |
| D read job / source | PARTIAL | `capex/adapters.js:26 fromSqlite` reads a served .db (`dash.js:9,15`) | no user route from the live Kernel store to the dashboard |
| D1–D8 tiles (PA measures) | YES on a served .db | `capex/pa_tiles.js:79-85` → `goal_engine.js`; W-PA-TILES 102/0 | needs the CAPEX plugin 2Pack in that .db |
| D9 Home goals | YES | `goal_engine.js:179,185` (same 30-min SysConfig); W-PA-RENDER 27/0 | — |
**(1) Work list, in blocking order** (each: spec → witness RED → fix on the Kernel side, generic layer → GREEN): **IU1** port the `ProjectIssue` process (refusal included; row 6) · **IU2** the Kernel route for the PWD products + Standard costing (a 2Pack/process the Kernel applies, not a PostgreSQL script) · **IU3** project-issue cost by the schema's method (row 12) · **IU4** a user route from the live Kernel store to the dashboard · **IU5** post project issues to Fact_Acct · **IU6** guide *Known limits*: the Pack In line is stale (fix once IU1–IU4 let a tester do C and D) · then **IU7** the run, both sides, `§IUAT_VERDICT`.
**Open, owner's call (asked 2026-11-22):** should chapter D's dashboard show the Shed beside the other projects (today B4 pushes the Shed to the Kernel ERP, which the dashboard does not read; L1–L3 push it to iDempiere AFTER D; and B4 sends one group, USD 594.36, not the whole Shed, USD 96,839)?
**Owner decision, 2026-11-22:** *"I think should because it is the main idea that from 2D it ends up in ERP and Dashboard."* → chapter D's dashboard shows the Shed beside the other projects. Measured before the next detail: the Viewer's › ERP folds the Find panel's **selection** into one Project Order keyed by the model's name (bim-ootb `viewer/find_erp_push.js` §PROJ_PUSH, `selectionPriced(set)`; a second push of the same group adds 0 lines), so today one push = one group (USD 594.36 in the film), not the Shed's USD 96,839.
**Owner decisions, 2026-11-22 (two questions, answered):** (a) **the whole Shed** reaches the ERP and the dashboard as project SHED (every group, B3.1's USD 96,839), not one group; (b) **the legacy route comes before chapter D** for the pilot client: A5 (plugin) → B4 into their iDempiere → C → D, with the Kernel-ERP B4 as the alternative (our internal UAT covers it). Next, measured before any change: can the Viewer select the whole model and push it in one go, or does it need a "send the whole model" action (bim-ootb `viewer/find_erp_push.js`, `navigate_find.js _selectionPriced`).
**Measured 2026-11-22: the whole Shed in one push, and TWO cost bases in the Viewer** (headless Viewer, swiftshader, no legacy touched; bim-ootb branch `measure/whole-shed-push` @c4d7ba47 `viewer/tests/measure_whole_shed_push.js`, log `/tmp/claude-1000/shed/run2.log`):
- Key **F** opens Find on the Storey axis: *▸ Level 1 (511) ▸ Unknown (2)*. Tapping **Level 1** → bar *Level 1 · 1 storey USD 355,097.97658 › ERP* (`§FIND_COST scope="STOREY_SELECT:Level 1" elements=511 … lines=11 basis=none (no 4D schedule) pack=rsmeans2024_us`). **› ERP** → `§PROJ_PUSH project="SHED" … phases=+6 tasks=+8 lines=+11 products=+2 plannedAmt=355097.97658`, status *Project Order: 11 lines · contract USD 355,098 (saved)*; a second push +0. ~9 s first push. The 2 *Unknown* (IfcOpeningElement) price at 0. So the whole Shed CAN be sent in one tap, no code change.
- **But B3.1's "total cost" is USD 96,839** — a different basis, re-read by the lead: Ask *total cost* = `getRate(class) × element COUNT` (bim-ootb `viewer/nlp.js:76` `calcCost`, `qty` = per-class count at `:144`); the Find bar and the push = `rate × quantity in the rate's unit` (M, M2, M3 from the element's box, `viewer/nf_highlight_cost.js:506`). Per class, count → push: IfcMember 21,000 → 135,382 · IfcColumn 49,920 → 70,478 · IfcSlab 86 → 51,933 · IfcRoof 150 → 46,089 · IfcBeam 9,975 → 28,095 · IfcWall 1,920 → 11,998; IfcFan has no rate in the push's pack (0) but 2,340 in the count total. **The same model shows two different costs in one Viewer.** B3.1 (and the Run Checker's B3.1 box, and films I–III) use the count figure. **Owner question:** which is the Shed's cost — the quantity basis (the rate pack's own units) or the count basis — and should Ask *total cost* be brought onto the push's basis (it would change B3.1's figure and the checker's reference)?
**Owner decisions, 2026-11-22 (answered with the lead's recommendations):** (1) **the Shed's cost is rate × quantity in the rate's unit** (USD 355,098 with the shipped pack; the pack's own units, e.g. slab 86 per M2, column 520 per M — the count basis prices the whole slab at USD 86): Ask *total cost* is to be brought onto the push's basis, ONE implementation; B3.1, the Run Checker's reference and the films' figure change, the signed report's B3.1 goes to the appendix · (2) **IU2 = two artifacts from one generator** (legacy PostgreSQL script unchanged + a Kernel 2Pack, a drift check in W-TD-PRODUCTS-KERNEL; A3 unchanged) · (3) **IU1's depsReview attested by the owner** (bim-ootb #3392, `erp/modules.json` tool hash 96e165c5…; `§MANIFEST_ROUNDTRIP claims=44/44`) · (4) the rolled-back W-TD-PRODUCTS transaction on `idempiere_bimdoc` (a breach of the agent's brief, disclosed by it): no action (a rollback leaves no rows; Postgres was already up 7 h; :8108 down).
**ONE COST, built then HELD (2026-11-22).** bim-ootb #3399 (89fe91c6) made Ask *total cost*, the Find bar and the push one basis (rate × unit quantity, `R[cls]`, a class without a pack rate bills 0 and is named: `billedZero=2[IfcFan,IfcOpeningElement]`); W-COST-ONE-BASIS 9/0 GREEN on the Shed and Duplex (RED before 0/5), break switch fails all 8. **Shed = USD 355,097.97658**, B3.1 text `USD 355,097.98 (RM 1,365,761) — total building cost` (was `USD 96,839 (RM 372,457)`); per class IfcMember 135,382 · IfcColumn 70,477.68 · IfcSlab 51,932.734 · IfcRoof 46,088.85 · IfcBeam 28,094.73 · IfcWall 11,997.792 · IfcDoor 5,000 · IfcCovering 4,227.08 · IfcFooting 1,023.22458 · IfcPlate 873.886. Sweep table: bim-ootb `prompts/CAPEX_DASHBOARD.md` §COST-ONE-BASIS. **Held by the owner** (revert bim-ootb #3401) before it deployed, because the live UAT would disagree with itself: the published guide's B3.1 says 96,839, `capex/uat/uat_compare.js:76` COST `/[A-Z]{2,4} \d+ \([A-Z]{2,4} \d+\)/` has no cents, and the reference pack's expected B3.1 line is the old figure.
**Re-land as ONE change set (do all, then deploy together):** (a) re-apply #3399 · (b) `uat_compare.js` COST allows cents (`\d{1,3}(,\d{3})*(\.\d+)?`), with W-UAT-CHECK re-run · (c) the reference pack rebuilt with the new B3.1 line (and its manifest hash), served where B5.1 points · (d) guide B3.1 Confirm: the new figure, and re-measure the "exclude box missed" example (was USD 97,979 at 515 elements) on the new basis · (e) films: the spoken/shown B3.1 figure (Parts I–III) — rebuild or a change-list note, owner's call · (f) change-list item + revision; the signed report's B3.1 to the appendix · (g) **check first:** after B3 the Shed may carry a 4D schedule, and the push then splits per task (`pricedPerTask`); W-FIND-CENTS B2 already shows bar ≠ door answer with a schedule (1,095,648.02 vs 1,054,482.08, pre-existing) — measure the B4 push total on the Shed AFTER B3 before writing B4's figures.
**Open from the sweep (not in #3399):** `schedule_author.foldCost` (Gantt phase costs: per-element rounding + `rates_default` fallback), variation order (`diff.js`, `variation_order.js`: count × getRate), `find_ask.js` "Total cost (5D)" (baked `qto_cache` incl. labour + equipment: owner word on what "5D total" means).
**ONE COST re-land, change set (a)-(g) status 2026-11-22 (night):** (a) ✅ #3399 re-applied, W-COST-ONE-BASIS 9/0 · (b) ✅ Run Checker COST takes cents (any decimal mark) + W-UAT-CHAIN V reads it; W-UAT-CHAIN 6/0 at clean 58c7fecd, BREAK 5 FAIL · (c) ✅ pack `uat/Shed_UAT_pack_20261122.zip` on OCI (new object, fetched back, same sha256), W-UAT-CHECK 6/0 on the fetched copy · (d) ✅ guide B3.1 `USD 355,097.98 (RM 1,365,761)`; the missed-exclude-box example re-measured: 515 elements, `USD 358,943.48` (was 97,979) · (f) ✅ change list item 26 + revision (g) · (g) ✅ after Time Machine the Shed has 5 tasks; the push splits (phases +5, tasks +5, lines +12, status *Project Order: 12 lines · contract USD 355,098*), plannedAmt still 355097.97658 = Ask; B3.4 still moves with a rate edit (wall +10 % → +1,199.7792 exactly). All held as DRAFTS, nothing deployed: bim-ootb #3403, BIMCompiler #1161. Log detail: bim-ootb `prompts/CAPEX_DASHBOARD.md` §COST-ONE-BASIS RE-LAND. · (e) ⛔ **owner's call, asked:** the films speak/show the old B3.1 figure (Film 1 `scripts/film_uat_howto/scenes.js:164,172` check the literal *USD 96,839 (RM 372,457)*): rebuild Film 1's B3.1/B5 scenes, or a change-list note only (item 26 already says "the films still show the old figure"). Also stale on the new text: the Dry Run instrument for B3.1 (`~/Projects/SYSNOVA/UAT`, pinned guide) — only matters for a Dry Run rerun.
**ONE COST LIVE, 2026-11-23.** Owner: *"As long as guide is correct, film is supporting"* → (e) = a change-list note only (item 26: the films still show USD 96,839; the guide's figure is the one to confirm). bim-ootb #3403 merged (5c2bd675; sw v1788 via `modules.json` + `gen_manifest --write`, W-MANIFEST-ROUNDTRIP claims 40/40; W-COST-ONE-BASIS 9/0 after merging main), Pages deployed; W-UAT-CHECK **6/0 on the LIVE checker** with the OCI pack 20261122. Guide rev (g) published (BIMCompiler #1161 + #1164: the cover overflowed with the new row, P6 FAIL, revisions (c)–(f) folded into one row; `§PRINT_VERDICT PASS judged=13`, `glassbowl_data.db` copied in per DOCS_DEPLOY_POLICY, `§DEPLOY-DONE`); live page + PDF (50 pages) read back: USD 355,097.98, USD 358,943.48, pack 20261122 (200). `NOTICES_since_report.md` row 26 added. **Next (this lane):** new B4 + D with the whole Shed (re-measure D on :8108: owner go) · the internal UAT IU2 code · open owner words: "5D total" in `find_ask.js`; Gantt `foldCost` and variation orders still price by count (sweep, not in #3399).
**WHOLE SHED B4 + D, LIVE 2026-11-23 (owner: "Go").** Guide rev 2026-11-23 (h) (BIMCompiler #1169 + #1170, `§PRINT_VERDICT PASS judged=13`, `§DEPLOY-DONE`; the checklist's Order line had to be cut back, P1). **Measured on :8108** in the new order — prep3 up (A2, A3.1, A3.6), prepL up (plugin bundles rebuilt from bim-ootb 5c2bd675, one cost inside), then `scenes.js` l0-l3 (legacy B4, whole Shed) → c0…c5 (chapter C by hand) → d0-d9, `FILM_MEASURE=1` (a FAIL = a reading of a figure the guide did not hold yet): L/C/D4/D6/D8-look all PASS; legacy push `{"projects":1,"phases":6,"tasks":8,"lines":11}`, Project window Planned Amount 355,097.97658; D read job `projects=15 unavailable=[] orders=18 issues=9`; D1 15/15; D2 USD 359,765.78 (panel sum of 15 rows equal); D2b Within 7 / Over 2 / Not started 6 (SHED: snapshot ProjectBalanceAmt 0); D3 2,020.45 = 1 %; D4 5 open, 6,741.25 (unchanged); D9 `pa_goal` CAPEX Total 15, Active 15, Approved Budget 359765.77658, Health Green 3 of 9 (B:READ). Kernel B4 (probe `viewer/tests/measure_kernel_b44_whole_shed.js`): *Project Order: 11 lines · contract USD 355,098*, Phase *1 of 6* (Substructure 1,023.22458), Task 1 of 1 CONCRETE_GANG, Task Line 1 of 1 1,023.22458, Project/Phase Line 0. **Harness find:** Chrome's *Save password?* window can open LATE, after c0's look, and its Password box covered the Receipt Line's Order Line button (§FILM_ZK_LISTS open=[], 3 runs); every C/D scene now first presses No thanks (`scenes3.js`). **:8108** `§PL_RESTORE_CHECK PASS`, `§P3_RESTORE_CHECK PASS`, stopped (as found). NOTICES row 27. **Next:** the internal UAT, IU2 code (Kernel route for the PWD products + Standard costing).
**IU2 ✅ DONE 2026-11-23 (bim-ootb #3407, 5a296037).** The same generator (`capex/tools/td_products_sql.js`) writes the legacy PostgreSQL script (byte-identical) AND a Kernel 2Pack `202611141500_CAPEX-TD-CONSTRUCTION-PRODUCTS_kernel.zip` applied by the generic Pack In. W-TD-PRODUCTS-KERNEL re-run by the lead: `§TDPK VERDICT PASS judged=12 fail=0 inconclusive=0` (RED before the zip); break `TDPK_BREAK=rate` → `FAIL judged=12 fail=5`; drift zip == SQL; issue of 3 × PWD-04.2 books 204.3501 with the category on Standard AND on Average PO (schema decides, IU3) = legacy C4.4's 204.3501. Spec deviations, measured: M_Product_Category_Acct and M_Cost are `<SQLStatement>`s in the pack (the model layer auto-creates those rows with random UUIDs, so Pack In cannot address them by key); the seed already has M3/M2, so no C_UOM records. Regressions: W-TD-PACK-TWIN 6/0, IU1 25/0, IU3 4/0. **Open:** the guide's *Known limits* line "Standard costing … not available in the Kernel ERP" is now stale → IU6. **Next:** IU4 (a user route from the live Kernel store to the dashboard), IU5 (post project issues to Fact_Acct).
**Legacy push twice, MEASURED 2026-11-23 (owner: "Go").** :8108 with the plugin (bundles from bim-ootb f080d545, v1790, "Push again?" inside), the served Viewer, the whole Shed (`viewer/tests/measure_legacy_push_twice.js`, iDempiere tables read after each push, B:READ): push 1 → `iDempiere Project #1000001 · created {"projects":1,"phases":6,"tasks":8,"lines":11}`, SHED 1 project / 6 / 8 / 11, PlannedAmt 355097.97658; push 2 in the same page via the in-page **Push again?** (named `SHED #1000001`) → all 0 created, tables unchanged; push 3 from a FRESH page (no link, no prompt: the legacy id is session-only by design) → all 0 created, tables unchanged. **A repeated legacy push does not duplicate.** Minor wording: the status still says *created* when it created 0 (e.g. `· created {"projects":0,…}`) — cosmetic, not changed. :8108 `§PL_RESTORE_CHECK PASS`, stopped (as found).
**GUIDE REV (i) SPEC, 2026-11-23** (UATDryRun.md ▶▶ (d) item 1). The live Viewer (bim-ootb #3408, Pages v1791) names the linked order and asks before a second push; the guide still says *open ↗*. Change ONLY the text of B4.2, B4.3, B4.4, L2, L3 to what the Viewer shows, every string taken from a measurement, none typed: (1) the link reads **SHED #… ↗** (`<model> #<C_Project_ID> ↗`, `find_erp_push.js` `_showOrderLink`; W-ERP-LINK-PUSH-AGAIN K1 `SHED #990001 ↗` on a fresh Kernel); (2) a second **› ERP** first shows the in-page box **Push again?** *SHED #… is already a Project Order. A second push adds only what is not there yet.*, buttons **Cancel** / **Push again** (K2); **Push again** → *Project Order: 0 lines* (K4); (3) a retest in the same browser shows the link on selection already (K6 + persistence reading: Kernel store in OPFS), so B4.2 may ask *Push again?* first; (4) legacy (served): no link before the push (K7a); after it the status `iDempiere Project #… · created {"projects":1,"phases":6,"tasks":8,"lines":11}` (measured above, push 1) and the link **SHED #… ↗**, the same number, opening the iDempiere Zoom (K7b); a second push in the page asks **Push again?** and creates 0 (measured above, push 2). Plus change list item 28, revision (i) row, cover Status, `NOTICES_since_report.md` row 28. No figure changes; the 80 steps keep their ids. Publish via `scripts/safe_gh_deploy.sh` (W-GUIDE-PRINT).
**GUIDE REV (i) RESULT, LIVE 2026-11-23.** BIMCompiler #1189 (a317da7d): B4.2 to B4.4, L2, L3 as specced, change list item 28; the cover overflowed (P6 FAIL twice: the new revision row, then the Status line) → rows (h),(i) folded and Status cut to a pointer at the change list. `safe_gh_deploy.sh`: `§PRINT_VERDICT PASS judged=13 fails=0` (50 pages), `§GUARD result=PASS` 992/992, canaries 200, `§STEP6b CapexUATGuide.pdf live == the checked PDF (5168380B)`, `§DEPLOY-DONE`. Live page read back: *2026-11-23 (i)* 1, *SHED #… ↗* 5, *Push again?* 5, the legacy created line 1; *open ↗* only in change-list items 21 and 28 (history). Mirrored as row 28 in `NOTICES_since_report.md`. Not changed: the films (item 28 says they still show *open ↗*), the Dry Run instruments (pinned guide; needed for the new sign-off report).
**2026-11-26 — owner: *"Yes that is a parity gap. I thot we closed all such gaps."* / *"Solved the parity gap."*** Work list resumed at IU5, then IU4, IU7.
**OWNER DECISION 2026-11-26 (item 1), recorded as a DECIDED difference, not an open gap.** Owner's words: *"Is it better to be as legacy? If so, then do it. If kernel is behaving better then leave it."* Context: on legacy, the Viewer's › ERP push opens a sign-in window (user/ids prefilled, password typed) because it writes to a server over web services; on the Kernel the push writes into the browser's own store with no sign-in (guide B4.2), and the Kernel ERP's own sign-in (B4.4) asks no password. Decision taken by the lead under that rule: **KEEP the Kernel as is** — a password prompt there would check nothing (theatre: the store is the user's own browser storage, there is no server to authenticate to), so legacy's prompt is a server-side necessity, not a better experience.
**IU5 ✅ DONE 2026-11-26 (bim-ootb #3456) — a completed project issue is posted to Fact_Acct on the Kernel, the same books as legacy.** Spec + result: bim-ootb `prompts/CAPEX_DASHBOARD.md` §INTERNAL-UAT IU5. Mechanism ported, not patched: completion already reached the generic poster (`model_layer.js` processIt → `model_post.post`, = `DocumentEngine.processIt :349-364` → `postIt :571-585`, `CLIENT_ACCOUNTING=I` on both sides) but `model_post` had no `Doc_ProjectIssue` (`§MODEL-POST … posted=N reason="no Doc class ported"`); now ported (`Doc_ProjectIssue.createFacts :125-199` + `MCostDetail.createProjectIssue :771-817`). The witness found two more twin gaps, both fixed generically: the Kernel wrote no `C_Project_Acct` for a project made on it (`MProject.afterSave :424-436`), and `Fact_Acct.M_AttributeSetInstance_ID` was NULL on every Kernel posting where legacy writes 0. W-PROJECT-ISSUE-POST: RED `§PIPOST-RESULT verdict=FAIL judged=20 failed=19` → GREEN `verdict=PASS judged=27 failed=0 inconclusive=0`; break `PIPOST_BREAK=1` → `FAIL judged=27 failed=26`. **Twin:** the same two issues on legacy :8108 (web services) recorded as `erp/tests/fixtures/iu5_legacy_pji.json`: `§PIPOST-TWIN case=P1 SAME facts=4 costdetails=2 costs=6 balance=22.95 columns=21+13`, `case=P2 SAME facts=4 … balance=5.4` (accounts 17720/17710 DR, 14120 CR; 22.95 USD + 19.51 EUR; 5.40 USD + 4.59 EUR). **:8108:** backed up (template copy), restored from it, `§IU5_FP_AFTER md5=c0f73236208121cb6f2b46779f7e3a60 same=Y` (pg_dump fingerprint before = after), backup dropped, server stopped as found. Named open: the seed's 600 older facts keep NULL ASI (a seed-patch line would change the Team BASE hash); a posting error after the C4.2 process crashes it instead of Posted=E (not reachable once projects carry their accounts).
**IU6 (owner edits the guide) — lines of *Known limits* now untrue:** (1) *"Postings in the Kernel ERP. Project issues complete but are not yet posted to the books in the browser-based Kernel ERP; in your iDempiere they post as usual."* (IU5) · (2) *"Standard costing is a PostgreSQL iDempiere set-up. The products script, and the change of GardenWorld’s accounting schema to Standard costing, are not available in the browser-based Kernel ERP."* — the second sentence is untrue since IU2 (the Kernel 2Pack `…_CAPEX-TD-CONSTRUCTION-PRODUCTS_kernel.zip`); the warning that follows (it changes how all GardenWorld products are costed, use a test copy) still holds · (3) *"This pack in the Kernel ERP. Loading this test pack into the browser-based Kernel ERP (rather than into your iDempiere) is not available yet."* (Pack In works on the Kernel: W-TD-PACK-TWIN, coverage map row A3.1).
**IU4 ⛔ BLOCKED (one owner question).** Measured: the dashboard's Kernel source is the STATIC seed file `../erp/ad_seed.db` (bim-ootb `capex/dash.js:9`, `:422` `AD.loadSqlite(SQL, CFG.erpDb)`), not the store the Kernel ERP writes (IndexedDB `erp_cache` bundle `idempiere.html:1207`, + the Viewer push store OPFS `bim_analysis/bim_project_orders.db`); no link exists from the Kernel ERP to the dashboard. The route is a topology choice, so: **Question: on the Kernel, should chapter D be reached by (a) a *Dashboard* action in the Kernel ERP that opens the dashboard on the Kernel's current data in the same browser (nothing to save or upload), or (b) the Kernel saving its data to a `.db` file that the dashboard then opens (the Kernel's version of legacy's read job)?** Recommendation (a): same browser, same store, nothing a tester can get wrong. Code starts on the answer.
**IU7 ⛔ waits on IU4** (chapter D cannot be read on the Kernel until the route exists; the run, both sides, `§IUAT_VERDICT`, is next after IU4).

## 2026-11-23 — CH 0 "BIM to ERP Variance Order" film: TRACE FIRST (owner: "Trace the steps first on how it reflects back in BIM Time Machine … or otherwise what other reporting besides the Dashboard"; an extra feature, not UAT)
Read-only trace of bim-ootb origin/main (agent), three load-bearing lines re-read by the lead (proj_fold.js:327, tm_gantt_build.js:1210, vo_fold.js has 0 phase-date refs). **OUT (issuance):** › ERP → `scheduleFromDb` (building db's active 4D schedule) → `foldProjectOrder` writes C_ProjectPhase StartDate/EndDate = min/max of the phase's 4D tasks (proj_fold.js:303-327); task dates only into BIM_StartDate/EndDate if the BIM Document plugin columns exist; C_Project DateContract/DateFinish never written. No schedule → NO_4D_SCHEDULE, null dates, and a re-push UPDATEs existing phase dates to NULL (:327, erases). Legacy: phases carry dates on create, find-or-create means a later date change never reaches legacy; task dates never sent. Modeller generate has no schedule. **VARIATION ORDER, four routes:** (A) Viewer `?diffdb=` diff panel "› VO" → vo_fold C_Order 'VO-…' draft, lines priced count × getRate × 1.3 × load (the old basis); (B) Modeller "B · Issue Variation Order" and (C) door `erp.process name="Variation Order"`: exact priced delta (order + VO = fresh fold); (D) Excel sheets only. NO route writes phase dates, PlannedAmt or CommittedAmt; only the revised contract (original + approved VOs, proj_control.js:58-79) moves. Completing a VO needs a vendor (none set). **ERP → BIM:** nothing writes ERP dates back into the Gantt / building-db tasks. Nearest: Time Machine "⚖ Budget vs Actual" drawer (read-only; reads `../erp/ad_seed.db`, NOT the pushed OPFS store, so a freshly pushed project shows no twin), and "⑂ What-if" (writes ERP phase dates in the browser store only). **BIM → ERP after a Gantt edit:** a bar drag saves the building db only; the user must press › ERP again, which REPLACES the order (deletes phases/tasks/lines/draft PO and rebuilds; refused only once a project issue exists; ignores VOs and committed state). **Other reports:** Kernel Project window "Planned vs committed" S-curve tab; `erp.project_status` (contract + EVM per phase); `erp.order_state`; Modeller ERP ▸ Project Order panel (VO list, revised contract); Find cost bar / Ask details; Excel `save5D` VO sheets. **Gaps:** VO → phase dates/amounts; ERP → Gantt; Gantt edit → ERP offer; legacy date updates; ⚖ drawer on the pushed store; two VO price bases; `vo_approve.js` unreachable (and `process.env` in a browser). Owner to choose the film's direction before any build or take.

## 2026-11-26 §EMAIL-REQ — Kernel email → Request handling vs legacy: TRIAGE (spec only, nothing built)
**Owner, 2026-11-26:** *"Triage our Kernel Email handling parity with legacy. Keeping things simple, i rather users comm freely among themselves using our BIM to Whatsapp. Then they can selectively report via email attaching those content from their whatsapp to email where the email processor channels to the Request model where ours can organise further into eventual project model."*
**The flow:** Viewer Site Camera → WhatsApp (free talk, exists: bim-ootb `viewer/sitecam.js:456-512`) → a person shares the chosen photos/messages into an email → **legacy's `RequestEMailProcessor`** turns each email into an `R_Request` → the Request is organised into the project (`R_Request.C_Project_ID`, set in the Request window as in legacy). Read-only triage of bim-ootb origin/main and the local iDempiere source; every legacy line below was read this session.

### Legacy chain (the oracle)
| # | Legacy piece | What it does | Where |
|---|---|---|---|
| L1 | `RequestEMailProcessor` (process 50012 in `erp/ad_seed.db`) over `EmailSrv` (IMAP) | Params IMAPHost/User/Pwd, Inbox/Request/Error folders, R_RequestType, SalesRep, Role, User, BPartner, confidentiality, priority, HTMLAttachmentType. Per email, own trx: **dedupe** (DocumentNo = Message-ID cut to column length, + StartDate); **reply match** (Summary `FROM: <addr>%` and DocumentNo from the subject's `<…`, OR subject `Re: %` with Summary = `FROM: addr\n`+subject[4:]) → `updateRequest` sets Result; **new**: Summary `FROM: addr\n<subject>`, Result `FROM: addr\n<text>`, type = param or default, AD_User by `UPPER(email)` in client else param, BPartner from user else param, StartDate = sent date; attachments: HTML body as `<subject>.html` (H) or inline images (I), then every attachment part → `AD_Attachment` entries; mail flagged seen/answered, copied to Request folder, deleted from Inbox; no From → Error folder | `org.adempiere.base.process/.../RequestEMailProcessor.java:150-160, 213-262, 284-470, 478-490` |
| L2 | `MRequest.beforeSave` | Request type → IsInvoiced, auto due date (`AutoDueDateDays`), status-category check, default status, DueType; open status → StartDate, clear CloseDate; closed → CloseDate; final close → Processed; ConfidentialType defaults; Priority; Record_UU from Record_ID | `org.adempiere.base/.../model/MRequest.java:725-810` |
| L3 | `MRequest.afterSave` | New with Result → `MRequestUpdate`; change-request group (manufacturing, not core) | `MRequest.java:821-876` |
| L4 | `RequestEventHandler` before/after save | On change: one `R_RequestAction` history row over ~35 columns (incl. `C_Project_ID`, `SalesRep_ID`, status, dates); SalesRep transfer message `RequestActionTransfer` appended to Result; `R_RequestUpdate` when new info; DateLastAction, LastResult; Result and response reset. On new: notices | `org.adempiere.base/.../event/RequestEventHandler.java:109-235` |
| L5 | `sendNotices` | Subject "Request Updated: <DocNo>", body = changes + summary + result + trailer with tag `[Req#<id>#ID]` (`MRequest.getMailTag`); recipients = users in `RV_RequestUpdates_Only` + SalesRep; per `AD_User.NotificationType`: E-Mail / Notice (`AD_Note`) / both / none; email via `MClient.sendEMail` (PDF attached), failure → a Notice | `RequestEventHandler.java:58-70, 268-430` |
| L6 | `R_RequestProcessor` + server `RequestProcessor` | Scheduled alerts, overdue, escalation, status timeouts | `MRequestProcessor.java`, `org.adempiere.server/.../RequestProcessor.java` — **not read yet** |
| L7 | UI | Window 201 Request (tabs Request / History / Updates), 232 Request (all). The Project window has **no** Request tab: a project's requests are reached by the toolbar **Requests** button on any record (`MRequest.getRequestCount` / `newRequest`, `MRequest.java:963-1170`) | `ad_seed.db` ad_tab; `MRequest.java` |

### Kernel today (bim-ootb origin/main)
| # | State | Evidence |
|---|---|---|
| K1 email intake | **absent** — process 50012 is in the dictionary, no port; a browser cannot read IMAP | `git grep RequestEMailProcessor erp/` = 0 |
| K2 MRequest save rules | **absent** — no `model_request.js`; `R_Request` read only by the goal count | `erp/goal_engine.js:136-137`; the generic hook registry exists (`erp/model_master.js` header: `ModelLayer.registerModel` beforeSave/afterSave per table) |
| K3 change history (L4) | **absent** | no `R_RequestAction` writer |
| K4 notices / email out (L5) | **absent** — no SMTP; `AD_Note` only has initial defaults | `erp/model_initial_defaults.js:30` |
| K5 request processor (L6) | **absent** | — |
| K6 window 201 | **open fault**: "no create form within 20 s in the sweep, not diagnosed" | `prompts/ERP_IDEMPIERE_UX_PARITY.md` §GT-RESULT (2026-10-04) |
| K7 toolbar Requests button | **in the catalogue, not wired** — only Print, Attachment, ZoomAcross, Toggle, Customize have handlers | `erp/ad_toolbar.js:17`; `erp/idempiere.html` ~2066-2100 |
| K8 attachments | **ported** (DB store + browser file store above the cap) — email photos fit | `erp/ad_attachment.js` (§ATT) |
| K9 relay | `R_Request*`, `AD_Attachment*` already in the team plan | `erp/team_plan.js` |

### Where the mail is read (the twin rule + the relay rule)
Legacy reads IMAP inside the process. A browser cannot, and the relay must not run business logic (TEAMWORK_FRAMEWORK immutable principle). **Recommended:** run the ported process on an office **device** through the Node kernel (CLI lane), with legacy's own parameters (IMAPHost, folders, …) and legacy's folder moves — same inputs, same outcome, no server added. Needs an IMAP/SMTP library in Node (a dependency choice). **Fallback:** a carrier-only bridge on the customer's server that drops each raw `.eml` into the relay folder; the twin then interprets it — this changes the process's parameters, so it is not the twin path.

### Scope note
**OWNER RULING, 2026-11-26: *"R_Request is part of core."*** Steps R0-R7 (the whole legacy Request chain, L1-L7) are CORE: built in the kernel itself through the generic model registry and process engine, under the twin rule — not as a plugin. (This replaces a note first written here the same day that wrongly placed Requests outside core.)

### Build order (each: spec § first, witness that can FAIL, oracle = real iDempiere on the pilot/test instance, read the log)
| Step | What | Witness (issue it proves) |
|---|---|---|
| R0 | Diagnose K6 | the twin's window 201 creates and saves a Request; same row as legacy for the same inputs |
| R1 | Port L2+L3 into the model registry | defaults (status, StartDate, CloseDate, Processed, ConfidentialType, Priority, DateNextAction) equal legacy over a scenario set incl. a final-close status |
| R2 | Port L4 | History and Updates tabs equal legacy after the same edit sequence (status change, SalesRep transfer, project set) |
| R3 | Port L1's logic as a pure function (raw message → Request ops) | a fixed `.eml` set (new, duplicate, `Re:` reply, unknown sender, no From, HTML body, inline images, 3 attachments, a WhatsApp chat export `.txt` + media) gives the same Requests, updates, attachment entries and error routing as legacy (legacy needs a local IMAP server for the test) |
| R4 | Mail runner on a device (IMAP read + folder moves) | a mailbox run twice makes no second Request; moves equal legacy |
| R5 | Port L5 (Notice first; E-Mail through the R4 runner; failure → Notice) | recipients and texts equal legacy per NotificationType |
| R6 | Wire K7 generically | request counts per record (incl. a Project) equal `MRequest.getRequestCount` on the same data |
| R7 | Read and inventory L6 | — |
| R8 | **The only plugin piece:** the BIM link, scope in §EMAIL-REQ-R8 below | §EMAIL-REQ-R8 W-REQ-BIMLINK |

### §EMAIL-REQ-R8 — the BIM link plugin: scope (2026-11-26, owner: *"What would you mean as later as a plugin? Define its scope."*)
**Why a plugin and not core:** legacy iDempiere has no BIM model. Everything legacy does with a Request is core (R0-R7) and must equal legacy; reading a BIM element ID out of a Request and tying it to a model is behaviour legacy does not have, so it is an extension. Precedent: the BIM Document plugin (bim-ootb `erp/plugins/bim_document.mjs`, its actions are AD processes under the gear, `prompts/ERP_IDEMPIERE_UX_PARITY.md` lens table: "0 side doors").
**IN (what it reads):** a Request made by the core email process, unchanged. Its Result text holds the email body, which carries the Site Camera caption when WhatsApp keeps it: building / storey / class, element name, `GUID: <guid>`, GPS, map link, time (`viewer/sitecam.js:467`).
**DOES (all through AD processes on the Request window's gear, no custom window code):**
1. **Find:** read `GUID: <guid>` from the Request's Summary/Result; look the GUID up in the model files attached to the project's BIM Documents (`BIM_Document`, one deliverable per row, `C_Project_ID`, the file as its attachment).
2. **Link:** on one match, set the Request's own generic record link — `AD_Table_ID` = BIM Document, `Record_ID`/`Record_UU` = that document (columns exist on `R_Request` in `erp/ad_seed.db`; legacy fills `Record_UU` from `Record_ID`, `MRequest.java:796-802`) — and set `C_Project_ID` from the document **only if the Request has none**. Each change goes through the core save path, so core history (L4) records it like any user edit.
3. **Open:** "Open in Viewer" on a linked Request opens the model at that GUID (the Viewer's share-link deep link).
**DOES NOT:** create or delete Requests; change the email process, the save rules, history, notices or the window; overwrite a project a person already set; guess when the GUID is missing, unknown or found in more than one document — it then changes nothing and logs why.
**Where the GUID lives:** in the Request's own text, as delivered. No column is added to `R_Request`. (If a stored column is later wanted, that is an owner decision, not part of this scope.)
**Depends on (unmeasured):** (a) WhatsApp keeping the photo's caption when the photo is shared on to email, Android and iPhone; (b) the Viewer exposing an element lookup by GUID inside an attached model file without opening the Viewer.
**Witness W-REQ-BIMLINK (spec):** a Request with a known GUID links to exactly that BIM Document and project · unknown GUID / no GUID / GUID in two documents → no change, logged reason · a Request that already has a project keeps it · **core drift arm:** the same email set run with and without the plugin gives byte-equal core rows apart from the link columns the plugin set · mutant: let the plugin overwrite a set project → the witness goes red.


### §EMAIL-REQ-R3 SPEC — the email → Request intake as a pure function (2026-11-26, WITNESS LEVEL ONLY)
**Owner, 2026-11-26:** *"Need not spend much resource to proof its working, just code with Witness level and leave it."* So: R3 + the minimal R1/L3/L4 pieces R3's outputs need, a witness that can fail, **NO oracle run** (no legacy iDempiere, no IMAP, no Postgres this round). Nothing here claims parity; it claims "ported from these lines, witnessed on a fixed fixture set".
**Code (bim-ootb):** `erp/request_email.js` (parser + plan + apply), `erp/model_master.js` entry `r_request` / `r_requestupdate` (the save rules, generic registry), `erp/tests/request_email_run.js` (folder runner), `erp/tests/witness_request_email.js` + `erp/tests/fixtures/request_email/*.eml`.

**Input.** One raw RFC 822 message (`.eml` text) + the process context = the legacy process parameters (`RequestEMailProcessor.prepare` :99-144): `R_RequestType_ID`, `SalesRep_ID`, `AD_Role_ID`, `AD_User_ID`, `C_BPartner_ID`, `p_DefaultPriority`, `p_DefaultConfidentiality`, `HTMLAttachmentType` (default `H`, :141-142) + the session client/org. IMAP host/user/folders are **R4** (not built): the stand-in mailbox is a folder of `.eml` files read by the Node runner; "Request folder" / "Error folder" = the runner's report lines (no file moves).
**Parse** = `EmailSrv.processMessage` :418-452 + `analysisEmailStructure` :477-541, in plain JS (no npm dependency): headers unfolded; Subject RFC 2047 decoded (javax `getSubject`); From = `InternetAddress.toString()` per address — `display <addr>` when a display name is present (quoted if it holds specials), the bare address otherwise; a value wrapped in `<…>` is unwrapped (:424-431); Message-ID = the raw header value incl. `<>` (:435-439); sent date = `Date` header. Body walk: `text/*` with disposition `attachment` → attachment; `text/html` → HTML builder; other `text/*` → text builder; `message/rfc822` → text; `multipart/*` → recurse; `application/*` or `image/*` (= `isBinaryPart` :792-794) with disposition none/inline → embedded list, `attachment` → attachment list; anything else (e.g. `video/*`, `audio/*`) → unknown, **dropped** (legacy logs "this content will miss"). Transfer encodings base64 / quoted-printable / 7bit / 8bit; charsets via TextDecoder.
**Decision (per email), in legacy order:**
1. **No From** (`fromAddress.size()==0`) → **error route**, no Request (`checkEmailHeader` :221-229). Legacy copies it to the Error folder and does NOT delete it from the Inbox (named for R4).
2. **DocumentNo** = Message-ID, cut to 30 chars when longer than the column (`:283-287`, the cut is the literal 30). No Message-ID or no Date → legacy throws a NullPointerException in `createRequest` (`:286`, `:302`) → `processEmailError` → **error route** (EmailSrv :362-371).
3. **Dedupe:** a Request of the client with that DocumentNo AND StartDate = sent date exists → nothing is written (`:289-318`); the mail still counts as a Request-folder move (`processEmailContent` :239-250).
4. **Reply:** first Request of the client with `Summary LIKE 'FROM: '||from||'%'` AND (`DocumentNo = SUBSTR(subject, INSTR(subject,'<'))` OR (`subject LIKE 'Re: %'` AND `Summary = 'FROM: '||from||CHR(10)||SUBSTR(subject,5)`)) (`:320-371`; LIKE is Postgres LIKE: case-sensitive, `%`/`_` wildcards, `\` escape; INSTR 0 → SUBSTR(s,0) = the whole subject) → **update**: `Result = 'FROM: '+from+'\n'+text` (`updateRequest` :490-498).
5. **New:** `Summary = 'FROM: '+from+'\n'+subject`, `Result = 'FROM: '+from+'\n'+text` (text = the text/plain parts only; an HTML-only mail gives `'FROM: x\n'`, legacy TODO :378), `DocumentNo`, type = parameter else `MRequestType.getDefault` (none and no parameter → the process refuses to start, `checkInputParameter` :209-212), `SalesRep_ID`/`AD_Role_ID` = parameters when > 0, `AD_User_ID` = first `AD_User` of the client with `UPPER(email)=UPPER(from)` else the parameter (:399-431), `C_BPartner_ID` = that user's BPartner else the parameter (:433-442), `StartDate` = sent date (:445), confidentiality / priority (+ their *Entry / *User twins) = parameters when given (:447-455). Strings longer than the column are cut (`PO.set_Value` :1074-1083; Summary/Result 2000).
6. **Attachments (new only)**, one `AD_Attachment` per Request (`PO.createAttachment` :5393-5399 returns the same object), entries in this order: `H` → `<subject>.html` = the HTML with every `src="cid:<id>"` replaced by ` alt="inline_image_<id>" src="data:image/jpeg;base64,…"` (`EmailSrv.embedImgToEmail` :668-735, pattern `\s+src\s*=\s*(?:3D)?\s*"cid:(.*?)"`; an image found by Content-Id or X-Attachment-Id, :940-951); `I` → each cid-referenced embedded image by its file name (:470-480); then every attachment part by its file name (:482-486). A same-named entry replaces the earlier one (`MAttachment.addEntry`, as `erp/ad_attachment.js addEntry`). Store = the DB zip (Title `zip`, `ad_attachment.js zipBuild`), in the SAME Trx as the Request (legacy: one `trxRequest`).
**Save rules ported (generic registry `ModelLayer.registerModel` via `model_master.js` MASTER — no per-window code):**
- `MRequest.beforeSave` :725-810 subset: type → IsInvoiced, DateNextAction from AutoDueDateDays; status not in the type's category → default; R_Status default = `MStatus.getDefault` (IsDefault, type's category, ORDER BY SeqNo); `setDueType` :233-248; open status → StartDate if null, CloseDate null; closed → CloseDate; final close → Processed; ConfidentialType from type else `A`; ConfidentialTypeEntry ← ConfidentialType when null; `setPriority` :609-641 (PriorityUser default `7`, BP group PriorityBase, Priority ← PriorityUser). **Not ported (named):** Record_UU from Record_ID (:796-802).
- `MRequest.afterSave` :826-832 (L3): a new Request with a Result → one `R_RequestUpdate` (`MRequestUpdate(MRequest)` :74-91 copies every non-standard, non-key, non-parent, non-UU column the two tables share; `beforeSave` :122-127).
- `RequestEventHandler.beforeSaveRequest` :109-210 (L4), **only the "Current Info" block** :193-210: on a change with a Result → `R_RequestUpdate`, then `DateLastAction` = Updated (the old value: the event fires before PO.saveUpdate stamps it), `LastResult` = Result, `ConfidentialTypeEntry` ← ConfidentialType, `EndTime` null, `R_StandardResponse_ID`/`R_MailText_ID` 0, **`Result` null**. So after a reply the Request's Result is EMPTY and the reply text lives in `LastResult` + the new `R_RequestUpdate` — that is legacy's observable outcome of "updateRequest sets Result". **Not ported (named):** the R_RequestAction change log + SalesRep transfer (R2), `sendNotices` (R5).
**Outputs** of `parseEmailToRequestOps(raw, ctx)` (reads only, writes nothing): `{route: 'error'|'duplicate'|'update'|'create', reason, documentNo, from, subject, startDate, requestId?, fields?, entries[{name, bytes}]}`; `applyRequestOps(kernel, session, plan)` writes it through `ModelLayer.save` in one Trx (R_Request + R_RequestUpdate + AD_Attachment), §-logged `§EMAILREQ`.
**Known legacy behaviours carried, not fixed (twin rule):** a display-name sender never matches an `AD_User` (lookup by the full `Name <addr>` string); a Message-ID of ≤30 chars keeps its `<>` and `PO.saveNew` :3563-3585 replaces it by the sequence number, so such a mail is never deduped; inline images not referenced from the HTML are dropped; `video/*`/`audio/*` parts are dropped; `noProcessed` is never counted.
**Witness W-EMAILREQ** (`erp/tests/witness_request_email.js`, built on `witness_kit/contract.js`, fixtures `erp/tests/fixtures/request_email/`): E1 new mail + 2 JPEG attachments → 1 Request, Summary/Result/DocumentNo/StartDate as legacy builds them, 1 AD_Attachment with exactly those 2 entries byte-equal to the decoded parts, 1 R_RequestUpdate · E2 same Message-ID again → no second Request · E3 `Re:` reply → no new Request, the original's LastResult = the reply, Result empty, a second R_RequestUpdate · E4 unknown sender → AD_User = parameter, BPartner = parameter · E4b known sender → that user + their BPartner · E5 no From → error route, nothing written · E6 HTML-only (quoted-printable, cid inline image) → Result `'FROM: x\n'`, `<subject>.html` entry with the image as a data: URI · E7 Site Camera caption → `GUID: <id>` verbatim in Result · defaults (status Open, Processed N, Priority, ConfidentialType). **Mutant arm:** dedupe off → E2 makes a second Request → the witness must go RED. Nothing judged → INCONCLUSIVE.
**R3 oracle step (NOT run this round):** the same fixture set through legacy (needs a local IMAP server) — the witness names it INCONCLUSIVE-for-parity in its log.
**Found while building (2026-11-26):** (a) `R_Request.SalesRep_ID` is NOT NULL with no DB default (`erp/ad_ddl_notnull.js` r_request) and neither MRequest nor the process sets it unless the `SalesRep_ID` parameter is given (:391-393, `setSalesRep_ID` ignores 0) — so a run WITHOUT that parameter refuses every new Request at the insert (legacy: the same NOT NULL error → error route). The witness passes SalesRep 101. (b) `PO.saveNew` :3546-3556 sets `<Table>_UU` before the insert, so `createAttachment` gets `Record_UU`; the Kernel's applier stamps the UU only at commit, so the intake sets `R_Request_UU` itself (W-EMAILREQ E1-attach went RED on this before the fix). (c) PO.set_Value string cut is done in `request_email.js` (String/Text/Memo/TextLong columns only); the model layer has no generic cut yet.
**RESULT (bim-ootb `feat/email-request-intake`):** W-EMAILREQ `§WEMAILREQ-VERDICT PASS judged=12 failed=0 contract pass=14 fail=0 (parity: INCONCLUSIVE, no oracle)`; mutant dedupe=off → `red=["E2-dedupe","RUN-counts"]`. Not built: R4 IMAP runner + folder moves, R2 change log, R5 notices, Record_UU from Record_ID, the oracle run.

## 2026-12-09 — TWIN GAP found: the welcome-panel Calendar + Activities gadgets (from the NL lane; owner: *"Request naturally appears in Idempiere calendar in its welcome panel. It has issue tracker model that is useful to fulfil the reporting layers"*)
Legacy draws open Requests on the **Calendar** gadget by DateNextAction / DateStartPlan / DateCompletePlan / StartTime / EndTime, coloured by the Request Type's HeaderColor / ContentColor (`org.adempiere.ui.zk/WEB-INF/src/org/adempiere/webui/dashboard/DPCalendar.java:285-296`), and counts my open Requests due today in **Activities** (`DPActivitiesModel.getRequestCount`, :59-65). The twin's Home draws both as **"Not ported yet"** (bim-ootb `erp/overlay/home.js:202`, `§DASH-UNPORTED kind=calendar|activities`). A divergence to close on the SQLite side (CARDINAL rule), as generic gadget kinds in `erp/overlay/home.js` — never per window. Queued in bim-ootb `prompts/NLP_GUIDED_CATEGORIES.md` RESUME 2026-12-09 NEXT (1). Parity proof to write with it: the same Requests on the pilot and the twin → the same calendar entries (dates, colours) and the same Activities count.

### §G14 SPEC: payment term validity
**Issue.** Every payment term saved on the twin is set valid, whatever its schedule says; the schedule rows never touch the term; the term's own "Validate" button has no port.
**Legacy** (`org.adempiere.base/src/org/compiere/model/`):
- `MPaymentTerm.getSchedule` :108-142 reads the ACTIVE rows of `C_PaySchedule` of the term. `validate` :148-181: no active row = the term is valid; else the sum of `Percentage` must be exactly 100 (`compareTo`), the term takes the result, and every active row whose `IsValid` differs is set and saved (`saveEx`). It returns `@OK@`, or `@Total@ = <sum> - @Difference@ = <100 - sum>`.
- `MPaymentTerm.beforeSave` :414-442: the two fixed-day refusals, the negative Net Days refusal, then `validate()` when the record is not new or not yet valid. The message is dropped here: an unbalanced schedule does not refuse the save.
- `MPaySchedule.beforeSave` :109-118: Percentage or IsActive changed (a new row counts) = the row's `IsValid` goes to N. `afterSave` :121-135: a new row, or one of those two changed = the parent's `validate()` and `saveEx()`. `afterDelete` :138-146: the same.
- `PaymentTermValidate.doIt` (`org.adempiere.base.process/.../PaymentTermValidate.java`, AD_Process 243, the term's button): `validate()`, `saveEx()`, returns "OK" or refuses with the unbalanced message (`AdempiereUserError`). This is the only place the message is shown.
**Ours before.** `erp/model_master.js paymentTermBefore` counts rows of `c_paymentschedule`, a table that does not exist; the error is caught, the count is 0, the term is valid. No `c_payschedule` rule. AD_Process 243 not ported.
**Ours after.** One function `paymentTermValidate` in `model_master.js`; `c_paymentterm` (before; and the rows after the term's write) and `c_payschedule` (before, after new / change / delete) call it; `erp/processes/PaymentTermValidate.js` calls it too.
**Witness** W-PAYTERM-VALID (`erp/tests/witness_payterm_validity.js`), against the answers recorded on the pilot by `scripts/bridge/payterm_legacy.js`; every step compares the term's `IsValid`, each row's `Percentage / IsActive / IsValid`, accepted or refused, and the button's text:
| step | issue it proves |
|---|---|
| T new, no row | no schedule = valid |
| one 50 % row | the term that must turn invalid (the defect) |
| term saved again (name) | the term's own save must not set it valid |
| button on the invalid term | the text legacy shows |
| second 50 % row | 100 % = term and both rows valid (rows written by the parent) |
| button on the valid term | OK |
| second row set to 60 | change of a row makes all invalid |
| first row 60 too (60 + 60) | above 100 is invalid too |
| a row's Net Days only | not a trigger: nothing changes |
| second row deactivated, first = 100 | inactive rows are not counted, and keep N |
| 33.33 + 33.33 + 33.34 | exact decimal sum, not a float |
| row deleted | delete re-judges |
| all rows deleted | valid again |
Falsifiers: the old read (`c_paymentschedule`) put back; the delete hook removed. Both must FAIL.

### §G15 SPEC: names an ERP statement reads that the started kernel does not have
**(a) BOM price and BOM quantity. The record's reading was wrong in one point:** legacy's functions do read `M_Product_BOM`. In legacy's database it is a VIEW over `PP_Product_BOM` / `PP_Product_BOMLine` (AD_Table row inactive, view alive), so `\sf adempiere.bompricestd` and its brothers name it today. Our ports (`erp/callouts/sqlfn.js:20-40`, `:500-530`) are faithful; the VIEW was missing in the kernel, so `R.DB` read an error and a BOM product priced 0 and had 99999 (or 0) on hand. (W-FN-PARITY never saw it: it copies the view's rows in as a table.)
Legacy functions that read the view: 7 (`bompricestd`, `bompricelist`, `bompricelimit`, `bomqtyonhand`, `bomqtyonhandforreservation`, `bomqtyordered`, `bomqtyreserved`); `bomqtyavailable` calls two of them = 8 functions of ours. The three `…asi` functions read `PP_Product_BOM` directly and have no port and no reader here.
**(b)** `X_PackageLineWeight` (`MPackage.beforeSave :218-231`, a package's Weight from its lines) is a view of legacy the kernel lacks.
**Ours after:** both views added to the generated overlay `erp/ad_views_overlay.js` by its generator (`pg_get_viewdef`, the one translator). No function is touched.
**Witnesses:** W-VIEWS-PARITY (legacy rows = twin rows on the pilot's base rows, every overlay view); W-BOM-FN `erp/tests/witness_bom_functions.js` on the STARTED kernel:
| arm | issue |
|---|---|
| K0 | the kernel has the view and its rows for each BOM product equal legacy's |
| A | seed data as shipped: the three prices of each BOM product per price list version = legacy, where the price rows are the same on both sides |
| B | the pilot's own base rows in the kernel: 8 functions, every BOM product, every price list version / warehouse / locator route |
| C | as B with every BOM product not stocked and unpriced on BOTH sides (a rolled-back transaction on the pilot), so that each of them walks its components |
| PKG | the weight PackageCreate reads is the lines' weight |
Falsifier: the view dropped from the kernel = FAIL.
**(c)** the list of the JASAD log: each ERP name classed (1) wrong or missing legacy name, (2) created by a plugin or a lazy step before the statement runs, (3) truly missing.

### §G16 SPEC: one list of boot overlays, read by every start-up path
**Issue.** The page (`erp/idempiere.html`, boot block), the headless kernel (`erp/ws_kernel.js load()`) and `erp/ws_server.js openDb()` each spell out their own list of overlays, and the lists differ. A witness on the headless kernel then judges other tables than the user's. (`ws_server.js start()` runs `Kernel.load`, so the served web service has the kernel's list too; `openDb` is called by nobody.)
**Legacy.** One database, one schema for every client (web UI, web service, server processes). The measure is therefore: the same tables, columns and overlay rows whatever started the kernel.
**First measured:** a table "overlay x path" and, for every table, its column set per path.
**After:** `erp/boot_overlays.js` = the ONE ordered list, each entry with its module, its global and what it does, and `run(db)`; the page and the headless kernel call it; `ws_server.js openDb` deleted. An entry marked `page` is left out of a headless start with its reason in the list.
**Witness** W-BOOT-ONE-LIST (`erp/tests/witness_boot_overlays.js`): B1 no start-up path names an overlay module itself; B2 every overlay file of `erp/` is in the list; B3 the column set of every table and view is the same after the page's boot (a real headless page, read before the plugins start) and after `ws_kernel.load()` and `ws_server.start()`: X of N; B4 the row counts of the dictionary tables are the same too. Falsifier: one overlay left out of one path = FAIL.

### §G14 RESULT: payment term validity
**Legacy** (recorded on the pilot, `scripts/bridge/payterm_legacy.js`, 21 steps): a term without active schedule rows is valid; with rows the percentages must add up to exactly 100; the term and every active row take the result; a new, changed, deactivated or deleted row re-judges its term; an unbalanced schedule never refuses the save; only the term's Validate button (AD_Process 243) shows the text, "Total = 50 - Difference = 50", as a refusal.
**Ours before:** every saved term valid; a row never touched its term; the button had no port. The same 21 steps with the old read put back: 7 of 21 equal.
**Ours now:** 21 of 21 steps equal on the model path (web service, imports) and 21 of 21 on the window path.
`§PAYTERM_VERDICT PASS W-PAYTERM-VALID paths_equal=2 of 2 steps=21 invalid_steps=13 falsifiers_red=2 of 2` (falsifiers: the old read 7 of 21; no re-check after a delete 18 of 21).
Text note: the pilot's web service stores 50 as 50.0, so its text prints "50.0"; numbers inside the text are compared as numbers.
Neighbours still green: W-MS 21 cases, W-NC6 24 cases, W-WOP 6 of 6.
**Open:** nothing on this item.

### §G15 RESULT: names the kernel did not have
**(a) BOM price and quantity.** Correction to the record: legacy's functions DO read `M_Product_BOM`; in its database that is a VIEW over `PP_Product_BOM` / `PP_Product_BOMLine`. Our 8 functions were right, the view was missing. It is in the generated overlay now; no function was touched.
| arm | legacy = ours |
|---|---|
| K0 the view's rows per BOM product, shipped seed | 6 of 6 products with the same BOM on both sides (the seventh, 50007, has its two lines switched off on the pilot only; a stock legacy database has them on, as the seed) |
| A three prices, shipped seed | 72 of 72 (4 of 13 price list versions hold the same price rows on both sides) |
| B 8 functions, the pilot's own rows in the kernel | 1113 of 1113 (7 of 7 BOM products) |
| C as B, every BOM product unstocked and unpriced on both sides, so each walks its components | 1113 of 1113 (240 of them an error on both sides: a component with BOM quantity 0) |
`§BOMFN_VERDICT PASS W-BOM-FN`; falsifier (view dropped): 570 of 1113 differ.
Legacy functions reading the view: 7 of 7 have a port here (`bomqtyavailable` calls two of them). The three `...asi` functions read `PP_Product_BOM` directly; no port and no reader here.
**(b) `X_PackageLineWeight`:** in the overlay; PKG arm 1 of 1 package. `§VIEWS summary views=24 PASS=24 FAIL=0 INCONCLUSIVE=0 verdict=PASS`. That witness was itself not sound and is mended: it copied `m_product_bom` in as a table (so the view was never judged), had no clock (`rv_pp_mrp` read 0 rows), and compared a time with a zone wrongly.
**(c) the ERP names of the list** (statement counts):
| class | names | what was done |
|---|---|---|
| 1 a name legacy has otherwise, or a legacy view we lacked | `c_paymentschedule` 1 (model_master.js:468), `m_product_bom` 2 (callouts/sqlfn.js:32, :510), `x_packagelineweight` 1 (processes/PackageCreate.js:38) = 3 names, 4 statements | fixed |
| 2 made before the statement runs (no defect) | `erp_search` 7 (erp_search.js:64, :97), `lhdn_einvoice` 6 + `lhdn_einvoicesource` 2 (plugins/einvoice_my.mjs:204), `bim_document` 4 (plugins/bim_document.mjs:322), `c_payment_v` 2 (callouts/views.js ensureView, called on the line before in CalloutBankStatement.js:47 and DunningRunCreate.js:218), `pos_sodaref` 3, `pos_branchdaystatement` 1, `pos_floorplan` 1, `pos_tillref` 1 (ad_import_tables.js:53-62 ensurePos), `pos_kitchenorder` 2, `pos_kitchenstatus` 2 (kds_core.js:17-18) = 11 names, 31 statements | listed |
| 3 truly missing | `ad_menu_table` 1 (report_overlay.js:1035): legacy has no such table; the branch behind it could never run | the dead branch deleted |
| not an ERP statement | `documents` 7 (viewer/handlers/construction.js), `ad_building_registry` 1 + `ad_element_placement` 1 (modeller/tools/library_audit.js, another database) | listed |
Counted again by the Code Dictionary's own witness: refused statements 111 -> 106, names 54 -> 50.

### §G16 RESULT: one list of boot overlays
**Measured before** (table and view shapes read just before the page's plugins start):
| overlay or patch | page | ws_kernel = ws_server = the witnesses' kernel | command line (erp_cli.js) |
|---|---|---|---|
| ad_seed.db.sql | yes | yes | yes |
| mfg.sql | yes | NO | yes |
| ad_bim_link, system_tenant, ad_shell, ad_message, ad_dashboard, ad_hba_seed | yes | NO | NO |
| ad_search | yes | NO | yes |
| ad_ctxhelp | yes | NO | on first use |
| ad_index | yes | yes | yes |
| ad_rule, ad_import_tables, ad_site_task, ad_mfg_routing, ad_taxcat, ad_fact_date, ad_seed_equal, ad_docvalue, ad_tables, ad_views | yes | yes | NO |
| bim_orders | yes | no | no |
| tables with the page's columns | 897 | 890 of 897 | 506 of 897 |
| tables with other row counts | - | 24 | 21 (and 390 tables absent) |
`ws_server.js openDb` had a fourth list and no caller; the served web service always ran the kernel's list.
**Now:** `erp/boot_overlays.js` holds the one ordered list (20 overlays, 2 patch files); the page, the headless kernel and the command line run it. Page-only: `bim_orders_overlay.js` alone, because it copies projects from the browser's own file store. `openDb` deleted.
`§BOOTLIST_VERDICT PASS W-BOOT-ONE-LIST overlays=20 start_up_paths=4 failed=0`: same columns 897 of 897 and same row counts 897 of 897 on each of the three headless paths against a real page. Falsifiers red: context help left out (2 tables' columns), shell rows left out (3 tables' rows).
**Not covered, listed:** four pages that open the raw seed as read-only demos (`erp.html`, `kanban_lens.html`, `pivot_lens.html`, `spike_writepath.html`) and the door's generic readers (`ops_cli.js`, `ledger_sign.js`) are not kernel start-ups and run no overlay.

### Scripts that used the removed tab strip (bim-compiler)
42 of 42 files under `scripts/` moved (0 left): 5 witnesses, 4 other tools, 33 film scripts. New `scripts/erp_tabs.js` finds bim-ootb `erp/tests/tab_nav.js` and throws when the tab was not reached. The helper itself was run on a real page: `§TABSMOKE_VERDICT PASS specs=6 of 6 absent_tab_refused=true`.
The five witnesses: none was green before the strip was removed. Their first step waited for a toolbar button titled "New record", gone since bim-ootb #2102; that selector is mended too. Run once each on today's tree, all still red, each at a step before the tabs matter: W-SO-CHILD-BIND FAIL (no §CRUD-CREATE-SEL line after Save), W-KIND2-READBACK FAIL (looks for a grid row after Save; the form stays, as legacy), W-P2P-INVOICE-MATCH FAIL (row handle gone stale), W-CALLOUT-CAMPAIGN INCONCLUSIVE, W-E2E-BUSINESS-CYCLE red from stage 1. **OPEN:** they need a rewrite of their save-and-find steps.
The other 37: `node --check` passes; not run.

### Gates
Press: `§BUMP_PARITY … verdicts=4 new=[] … verdict=PASS`, `§M3_VERDICT HARNESS-PASS fails=0 inconclusive=0 findings=0`, 16 touched witnesses `new_fail=[]`. Fast checks: `§CI_LOCAL steps=29 ran=25 passed=25 failed=0 skipped=4 verdict=PASS`. JASAD: broken CLEAN; contract first FAIL (two new view writers undeclared), declared with `--declare`, then PASS inside the fast checks; advise 0 warnings on 10 files.
By hand: every witness that starts the headless kernel (110) and every command-line one (84 with the manifest test). Each that is not green was run on main too: the same result there, except those the change itself moved, which were mended: W-MIS-ROLE (its own count ignored the demo rows the page takes out), W-PROC-SYSDATE (a fake clock exact to the minute), W-SQL-LENS X2 (a list naming the deleted openDb).
Two exceptions, not compared cleanly with main: `witness_help_peek` (ran out of its 300 s here, not repeated on main) and `witness_ws_diff_docaction` (crashed "fetch failed" here, INCONCLUSIVE with 8 differences on main; the two ran against the pilot at the same time). `witness_ws_diff_read` and `_composite` were repeated one after the other under the pilot lock: the same 2 differences each on both trees.
**A rule broken by this lane:** the by-hand list included the `witness_ws_diff_*` files, which talk to the pilot, and ran them WITHOUT the pilot lock (about 20:20 to 20:27 local, two at once). See "left on the pilot".

### Left on the pilot
Payment terms and schedule rows: none (both throwaway terms deleted through the web service). Kept: 5 web-service types (`Bridge_deleteData_C_PaymentTerm`, `Bridge_createData_ / updateData_ / deleteData_C_PaySchedule`, `Bridge_RunProcess_PaymentTermValidate`). From the unlocked `witness_ws_diff_docaction` runs: sales orders 60261 and 60262 (voided) and 60263 to 60266 (drafts), and its own set-up of product 134 (`M_Cost` quantity set to 4, its cost history and cost details deleted). The press ran after that and passed.

### §G11 SPEC (2026-12-24, written before the code)
**Issue.** Legacy declares a column NOT NULL; the twin, after its start, holds NULL there. A status line, a filter, a record link or a rule that reads the cell sees something legacy can never show.

**Re-measure (the STARTED kernel, `erp/ws_kernel.js load()`, against the stock `idempiere` database's `information_schema`; log `g11_measure_before.log`).** 337 columns hold NULL, 10,247 cells (the older figure, 10,288, was the seed + patch without the overlays; the tax-category overlay already fills 41). The denominator is 10,716 NOT NULL columns, not 6,229: the tables overlay now creates 385 more tables, empty.

**Cause, in two parts.**
1. *Seed rows written with a hand-made column list.* Nothing "loses" a value on the way: the statement or extractor that made the row never named the column, and SQLite holds no DEFAULT and no NOT NULL to object. Examples: `ad_seed.db.sql` inserts AD_SysConfig with 10 columns (no Created / CreatedBy / Updated / UpdatedBy), M_Cost the same way; Fact_Acct was extracted without its five standard columns; the demo tenants and the demo rows inside GardenWorld were made by scripts.
2. *The list of physical defaults is short.* The write path (`model_layer.js` Trx.insert; the window's New, `crud_overlay.js _fillDdlDefaults`) does fill a missing column from `ad_ddl_default`, as PostgreSQL does when PO.saveNew leaves a null column out of the INSERT. But that table was extracted only for the tables the seed held THEN: every table that came later through a boot overlay (404 of them, C_Cash and AD_ToolbarButton among them) has no row in it. So a record a user saves in those tables today gets NULL where legacy stores its default. This is a second, live defect; it is closed by completing the list, in the same overlay, and measured by creating rows.

**What legacy has → source of each value, in order.**
1. The same row in the stock database (`_UU` first, else the primary key, and then only when the row's other identifying cells agree). Stock, not the pilot: the tests write to the pilot. Differences between the two are counted by the generator.
2. The column's physical DEFAULT, when it is a constant.
3. Neither → left NULL and listed. **`now()` / `statement_timestamp()` is not a constant**: legacy's value is the moment of the insert, which the seed never recorded. Writing the start time would give a different value at each start and on each device, so such a cell is listed, not filled (only for rows legacy does not hold).

**Ours after.** `erp/ad_seed_equal_overlay.js` (already run by every start-up path) gets three generic steps: (a) the missing `ad_ddl_default` rows; (b) legacy's own values for the rows it holds, from the generated `erp/ad_notnull_rows.js` (`erp/patches/build_notnull_overlay.py`); (c) for every column of `ad_ddl_notnull.js` marked "has a default": `SET c = COALESCE(c, <ad_ddl_default>) WHERE c IS NULL`. (c) carries no data of its own and names no table: the two lists the twin already loads decide. Only NULL cells change; the hashed patches are not touched.

**Witness W-G11-NOTNULL** (`erp/tests/witness_g11_notnull.js`; oracle fixture `erp/tests/fixtures/legacy_notnull.json`):
| row | issue it proves or disproves |
|---|---|
| N1 | a cell legacy's own row gives is still NULL |
| N2 | a cell legacy's constant DEFAULT gives is still NULL |
| N3 | a cell is left NULL without a stated reason, or the reason is not true |
| N4 | a value written differs from legacy's (checked against the fixture, not against the overlay's own file) |
| N5 | a cell that was NOT NULL was changed |
| N6 | a second start changes something |
| N7 | a start-up path does not run it (kernel, web-service host, page) |
| N8 | a record saved at run time still gets NULL (three tables, two of them from the short list) |
| N9 | the hashed patches changed |
Falsifier: `G11_BREAK=<table>.<column>` keeps that column out of the overlay → N1 / N2 must FAIL and name it.
Books: `witness_post_*` before and after, and the legacy bridge inside the press.

### §G11 RESULT (2026-12-24)
**The cause.** The seed's rows were written with hand-made column lists; a column nobody named stayed NULL, because SQLite has neither legacy's DEFAULT nor its NOT NULL. That explains all of it. The same cause had a live half: the write path fills missing columns from `ad_ddl_default`, and that list was extracted before the boot overlays created their tables.

**Before → after, the started kernel** (W-G11-NOTNULL on the final branch, with the one overlay list of G16 merged in, so the kernel now loads the manufacturing patch as the page does; N = 10,729 NOT NULL columns on the tables the twin holds):
| | columns clean | cells NULL | legacy's own row gives | legacy's DEFAULT gives | neither |
|---|---|---|---|---|---|
| before | 10,387 of 10,729 | 10,392 | 2,892 | 4,543 | 2,957 |
| after | 10,604 of 10,729 | 2,957 | **0** | **0** | 2,957 |

(Before G16 was merged: N 10,716, 10,247 cells before, 2,832 after.) All four start-up paths end with nothing fillable left: kernel, web-service host and command line 2,957 NULL cells, the page 2,958 (one more document type, brought by the BIM Document plugin).

- *From the same row in legacy, 2,892 cells, 609 rows:* AD_SysConfig 202 rows, Fact_Acct 300 (GardenWorld), M_Cost 95, PA_ReportColumn 12. Read from the stock database. The pilot agrees on all of them but M_Cost (Updated on 41 rows, UpdatedBy on 1: its tests moved them), which is why stock was chosen.
- *From the column's constant DEFAULT, 4,543 cells, 846 rows.*
- *Left NULL, 2,957 cells in 125 columns, each listed as a `§G11_LEFT` line:* 2,236 cells where legacy has no DEFAULT and no such row (demo documents without a document type, price list or payment term); 686 where the DEFAULT is `now()`, the moment of an insert the seed did not record (Fact_Acct of demo tenant 13, 600; staged dictionary rows, 86); 35 where the DEFAULT is NULL (M_ProductPrice_ID). By client, counted before the manufacturing patch joined (2,832): tenant 13 1,200 · tenant 12 1,041 · no client 276 · GardenWorld 270 (its demo orders and manufacturing orders) · tenants 14 and 16 45.

**Records saved at run time were affected too.** Without the step a new Cash Journal kept 4 NULLs (BeginningBalance, Processed, Posted, IsApproved) and a Toolbar Button 5; a Product 0. `ad_ddl_default` held 1,067 of the 1,597 constant defaults, short on 235 tables; now 1,597 of 1,597 and all three records hold none. Fixed at the list both write paths read, not by a backfill. One more path had it: a plugin's dictionary rows (`plugin_registry.js ctx.dict.insert`; the BIM Document plugin starts with the page) now take the class's first value, else the DEFAULT.

**On screen.** `witness_lf_window.js` full sweep: W1 295 of 295 windows, "0 whose record has no CreatedBy" (3 before: Accounting Fact Details, Accounting Fact Balances, System Configurator). Verdict PASS 10 of 10.

**Start-up cost.** Files: `ad_notnull_rows.js` 33,291 bytes (10,392 gzipped) + about 5 KB in the overlay + 1.1 KB in `plugin_registry.js`. Time: the step takes 56 ms in the page (median of 8 starts), about 80 ms in node. The page's own boot figure was 1,930 ms before and 2,023 ms after (median of 8 each, machine busy, spread larger than the difference). Slightly over the 30 KB line in raw bytes, far under it as sent; not made lazy, because a reader needs the values at the first query.

**Books.** The nine `witness_post_*` before and after: logs identical (`matchinv` ends INCONCLUSIVE, exit 3, both times). Those witnesses read the bare seed, so they were run again on a seed with the step applied and one without: same verdicts, the only differing lines are counts of the shared pilot, which another run was writing to.
On the final branch, after G16 was merged in, all nine were run once more: the same verdict lines (eight PASS, `matchinv` INCONCLUSIVE as before); the logs differ only where they count or name documents of the shared pilot, which other runs keep adding to.

**Verdicts.** `§G11_VERDICT PASS pass=16 fail=0 inconclusive=0` · 7,435 of 7,435 written values equal legacy's, 2,722,460 filled cells compared and none changed, a second start changes 0. Falsifiers: `G11_BREAK=fact_acct.createdby` → FAIL, names 300 cells; `G11_BREAK=c_order.posted` → FAIL, names 28. Press: `§BUMP_PARITY … verdicts=4 new=[] silent=[] verdict=PASS`, `§BUMP_DONE … written=2`. An earlier press was blocked: the bridge's `witness_m3_gap` hit its 600 s limit while the machine was loaded; alone it took 304 s and passed, nothing was overridden. Fast checks: `§CI_LOCAL steps=29 ran=25 passed=25 failed=0 skipped=4 verdict=PASS`. The first run of the fast checks failed on two: the owner of the new file in `modules.json` (corrected), and the ratchet `code_dict_dynamic` 422 → 424, **accepted with a reason**: the overlay takes its table names from legacy's list, and a literal per table would be the hand list the AD-layer law forbids.

**Stays open.**
1. The 2,957 cells neither source gives. Most belong to the demo tenants (G10, the owner's). For the 686 with a `now()` default the seed holds no insert time.
2. A completed demo invoice of tenant 12 (4 of them) now reads Processed = N, Posted = N, the column's DEFAULT; legacy's own completion would have left Processed = Y. The rows never went through a completion.
3. Ninja's stage (`ninja_stage.js`) writes dictionary rows with short column lists (no client, Created, EntityType, AccessLevel). Read in the code, not changed: legacy's class constructors give other values than the column DEFAULT there (a tab's IsSingleRow N, not Y), so it needs its own item.
4. Seen on the way, not touched: 125 of the 300 GardenWorld Fact_Acct rows carry a time in DateAcct / DateTrx where the stock database now holds midnight; C_Tax_ID, M_Product_ID, C_BPartner_ID and Line_ID hold an empty text where legacy has NULL.
5. A saved change from before this step records `old: null` for such a cell. The guarded journal replay (`ws_kernel.js guardEntry`) compares `old`, so it would refuse that entry on a start that now holds the default. Read in the code, not tried.
