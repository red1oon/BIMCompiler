# ⚠ DO NOT REMOVE — E-INVOICE MALAYSIA ('resume e-invoice'): a free, offline-first way for a business to meet LHDN's e-Invoice rules from its own books, till and PDFs
# Scope: ONE plugin ("e-Invoice Malaysia", `org.kernel.einvoice-my`) on the Kernel ERP that turns what the books already hold (invoices, POS receipts, dropped PDFs) into
#   LHDN's e-Invoice documents, hands them to LHDN through the user's OWN free MyInvois Portal account (no API, no intermediary), and takes the validated answer back.
#   Through to its user guide and its film. Country-neutral core + a Malaysia pack, each lazy-loaded; the core ERP, the till and the PDF page gain no e-invoice code.
# Rules: spec section here BEFORE code, witness first, EXTRACT ONLY (every LHDN rule cites LHDN's own document + version + section), TWIN CARDINAL RULE (the books stay legacy's),
#   AD-LAYER LAW (a plugin, dictionary rows, no per-window code), no real LHDN call without a sponsor (owner), no novelty claim (§0.4), no paid model calls.
# READ THE LOG after every run (§-tagged lines); the exit code is not evidence.
# Born from: prompts/SHEET_FRONT_DOOR.md §48 (MyInvois ideas, 2026-11-30) - its slice A (a dropped MyInvois file drafts) is DONE there (§48.3 spec, §48.4 result, bim-ootb #3573).
#   This file owns the e-invoice lane from now on; §48.1 / §48.2 are folded in below (E5, E7) and not repeated.

## ▶▶ RESUME HERE — call sign **'resume e-invoice'** (opened 2026-11-30; last session closed 2026-12-02: E3b, E4, E4b, D0, E5 merged, then PARKED pending a real user case)
**State:** E0 study ✅ (§0-§3) · E1 plugin shell ✅ (§6, bim-ootb #3574) · E2 filed at Complete ✅ (§9, #3576, live): a completed sales invoice of an org in Malaysia is filed in the same
save by the plugin's after-Complete event handler (individual / the month's consolidated e-invoice), process "Prepare e-Invoices" files a period; rules are data (`erp/einvoice/my/lhdn_rules.json`).
**E2b ✅ (§10, #3577):** the e-Invoice tab on the Invoice window (dictionary rows, WhereClause link as legacy's Partner Invoices) + three GENERIC page fixes found on the way (list labels by the field's own
reference - 30 core fields were wrong too; zoom to an unsynced record; a subquery WhereClause read over the tip).
**E3a ✅ (§11, #3578; §11.5-11.6 E3a-2 #3579: prepare() pure over a facts object, the books one adapter - the PDF page can reuse it without the ERP):** each prepared e-invoice as LHDN's UBL 2.1 XML + JSON (v1.0 unsigned), read back by the ONE reader on every field; the LHDN facts the books lack are the plugin's
fields on Organization Info / Business Partner / Location / Tax Rate / Product (owner decision §11.1); a missing fact refuses the document and is named with where to type it.
Also built: the RECEIVING side (SHEET_FRONT_DOOR §48.3, #3573: a dropped MyInvois file drafts a supplier invoice). Film CH 0 EN + MS built (§7, §7.3, §7.4; not pushed).
**Owner decisions:** §8 the e-invoice flows from the invoice's Complete (legacy event intercept) - AGREED · §9.4 micro-business path = the ERP as a hidden engine ("Complete and file" on the drop
page), with the guard that keeps every other path open · bigger firms "issue first, reconcile later" = a CANDIDATE (needs the API transport, §9.4).
**E3b ✅ (§13, #3581): "Make e-Invoice batch file"** - a period's Prepared e-invoices -> LHDN's batch upload Excel (pure writer, no SheetJS, 11 sheets as LHDN's template) handed over as a real
download, each filed e-invoice Status Filed + BatchFile; a missing fact leaves that one out and names it; a month not over is held back; a late sale gets CONS-…-2. Live L7 proves it on the real page. §12's D2 (needs E3b) can now be specced.
**OWNER INPUT (§13.5): upload one generated file to the PREPROD MyInvois Portal with your own login** - the only check of LHDN's acceptance we cannot run.
**E4 ✅ (§14, #3583): LHDN's answer back** - the portal's Documents export (en / ms), the batch Upload Result, or a Get Document answer of ours, DROPPED on the ERP, updates the e-invoices
(Valid / Cancelled / Invalid / rejection requested, UUID, link; the 72 h window from Get Document) through a NEW GENERIC door claim any plugin can use (`ctx.door`, `triggers.door`); a supplier's file still
drafts as before. Live L8 proves it on the real page.
**E4b ✅ (§15, #3584): received e-invoices in the register** (owner: "as long it's part of plugin") - a supplier's MyInvois file the door drafts is also RECORDED (direction N, supplier TIN, UUID,
link, LHDN's status), shown on the purchase invoice's e-Invoice tab, and LHDN's later answers follow it (a supplier's cancellation reaches the books). Generic door notice `filed`. Live L9.
**D0 ✅ (§16, #3585): "Perlu ke saya?"** - the small-business page `einvois/` (BM first): four questions -> LHDN's own answer, cited, gaps said. **E5 ✅ (§17, #3586): the firm's OWN printed invoice carries LHDN's QR**
(generic print contribution; Print now also reads unsynced records - a generic fix). Live L10.
**PARKED 2026-12-02 (owner, verbatim): *"we need not do that last part yet until there is a real user case. For now, we leave the code as a stub."*** - E5b (the QR stamped onto the user's own PDF)
and D1 (Semak e-Invois) are NOT to be built until a real user asks; the code stays as merged (the generic door claim / filed notice / print contribution are the stubs they would plug into).
**Next only when a real user case arrives:** E5b (QR on the user's own PDF) / D1 (Semak e-Invois) -> the micro-business "Complete and file" on the drop page (§9.4; needs a one-time LHDN-facts step, §11.4) -> E8 guide update -> E9 film Part II. One slice per
session; spec section first.
**NEW 2026-12-01 (owner, read §12 next): the small-business doorway "e-Invois Mudah" - ERP-less to the user, the same pure core underneath.** §12 is a spec OUTLINE: the next session
continues its research and writes each slice's spec (D0 + D1 can start now, in parallel with E3b; S1 = the browser-to-LHDN API spike; owner inputs listed in §12.7).
**2026-12-01 later: research done + specs written (§12.8 research, §12.9 D0, §12.10 D1, §12.11 S1 - S1 step 1 DONE: LHDN's sandbox API answers a browser preflight with 404 and no CORS header - a web page cannot call it; the counter scan needs an owner choice, §12.11).** D2-D7 are
specced when their dependency lands (D2: E3b; D3: E4 + E5; D6: the owner's payment exports).
**Nothing blocked.** Witnesses to re-run first: `erp/tests/witness_einv_shell.js`, `witness_einv_month.js` (EINV_MUTANTS=1), `witness_refresolve_own.js`, `witness_einv_write.js` (EINV_MUTANTS=1), `witness_einv_batch.js` (EINV_MUTANTS=1), `witness_einv_return.js` (EINV_MUTANTS=1), `witness_einv_receive.js` (EINV_MUTANTS=1), `witness_einv_qr.js` (EINV_MUTANTS=1), `einvois/tests/witness_einv_perlu.js` (EINV_MUTANTS=1), `witness_einv_shell_live.js`.
**Read first:** §0 (LHDN, cited) · §8 + §9 (the filing design and its result) · §9.4 (the decision's guard) · §10.3 (E2b result) · §11 (E3a: the document model, the plugin fields, LHDN's codes) · §11.5 (prepare() is pure; the books are one adapter) · §13 (E3b: the batch file, §13.3 result, §13.5 what only an upload can tell) · §14 (E4: the portal's return files read from LHDN's own code, the generic door claim).

## §0 What LHDN requires — read from LHDN's OWN documents (2026-11-30)
Sources (downloaded and read with `pdftotext -layout`, never from third-party summaries; those disagreed with each other and with LHDN):
**G** = IRBM *e-Invoice Guideline* **Version 4.8**, published 30 August 2026 (hasil.gov.my/wp-content/uploads/IRBM-e-Invoice-Guideline.pdf).
**S** = IRBM *e-Invoice Specific Guideline* **Version 4.7**, published 20 April 2026 (hasil.gov.my/wp-content/uploads/irbm-e-invoice-specific-guideline.pdf).
**SDK** = sdk.myinvois.hasil.gov.my (codes, document types, Get Document, samples).
LHDN revises these documents (third-party pages already quote out-of-date thresholds): every number below is DATA in the plugin's rules file (§2.3), re-read on each new version.
### 0.1 Who must issue, and when
| Fact | Source |
|---|---|
| Phases: >RM100m 1 Aug 2024 · >RM25m-100m 1 Jan 2025 · >RM5m-25m 1 Jul 2025 · **up to RM5m 1 Jan 2026** (turnover of FY2022) | G §1.5 Table 1.1 |
| **Exempt from issuing: annual turnover or revenue below RM3,000,000** (all kinds of taxpayer), except one with a shareholder / holding / related company of RM3m+ | G §1.6.1(e), §1.6.10 |
| New businesses: from 2023-2025 with RM3m+ -> 1 Jul 2026; from 2026 -> 1 Jul 2026 or start; below RM3m in year 1 -> 1 Jan of the 2nd year after reaching RM3m | G §1.5 |
| The duty to ISSUE is the supplier's (the buyer's for a self-billed e-invoice); a buyer may receive normal receipts from a supplier not yet in scope | G §1.5 |
| **Interim relaxation, up to RM5m: until 31 December 2027** (both the 1 Jan 2026 and 1 Jul 2026 groups). During it a taxpayer MAY: consolidate ALL transactions (even Table 3.6 ones), consolidate self-billed, write anything in the description, and **not issue an individual e-invoice even when the buyer asks**; no prosecution under ITA s.120 if it does (a)/(b) | S §16, Table 16.1, §16.2-16.3 |
So: a business below RM3m does not have to issue at all (it may volunteer, G §1.6.6) but RECEIVES e-invoices from bigger suppliers; a business of RM3m-RM5m must issue since
1 Jan 2026 and, until 31 Dec 2027, **one consolidated e-invoice a month is enough**. That is the market this plugin serves first.
### 0.2 Consolidated e-invoice (sales to buyers who do not ask for one)
| Fact | Source |
|---|---|
| The buyer gets a normal receipt; the supplier aggregates such transactions **monthly** and submits a consolidated e-invoice **within 7 calendar days after month end** | S §3.6.1-3.6.2 |
| Lines: (a) one line per receipt summary, or (b) **one line per CONTINUOUS chain of receipt numbers** (a break starts a new line), or (c) per branch / location with (a) or (b) | S §3.6.3 |
| Limits: 5 MB per submission, 100 e-invoices per submission, 300 KB per e-invoice -> split into several consolidated e-invoices | S §3.6.4 |
| Buyer TIN in a consolidated e-invoice = the General Public TIN **EI00000000010** | S Appendix 1 |
| Classification code **004 "Consolidated e-Invoice"** | SDK codes/classification-codes |
| NOT consolidable (Table 3.6): sale of motor vehicles; flight tickets / charter; construction contracts; betting pay-outs; payments to agents / dealers / distributors; **any single transaction above RM10,000 (from 1 Jan 2026)**; electricity (2026); telco postpaid / devices (2026); luxury goods (on hold) — all lifted for RM≤5m firms during the relaxation (§0.1) | S §3.7, Table 3.6 |
### 0.3 The life of one e-invoice (portal route)
| Fact | Source |
|---|---|
| Create and submit **immediately** when the sale concludes (also debit / credit / refund notes); portal: one form, or **Batch Upload** of a pre-defined Excel | G §2.3.2 |
| Validation is near real time; LHDN assigns the **Unique Identifier Number (UUID)**, date-time of validation and a **validation link**; the portal returns a PDF visual | G §2.3.3 |
| The buyer may **reject** and the supplier may **cancel** within **72 hours** of validation; after that only an adjustment note (credit / debit / refund) | G §2.3.6 |
| A visual representation shared with the buyer must carry the **QR code** of the validation link; until further notice either the e-invoice or its visual may be shared | G §2.3.5, §2.4.4 |
| Document types 01 Invoice, 02 Credit, 03 Debit, 04 Refund, 11-14 the self-billed ones | SDK codes/e-invoice-types |
| Using the MyInvois Portal alone is a full route (G §2.3 is the whole portal model; the API, G §2.4, is the other) | G §2.2-2.4 |
### 0.4 What we may claim (owner rule: no novelty claim)
May say: **free to use** (our software costs nothing and uses LHDN's own free MyInvois Portal), **offline-first**, **from your own invoice layout or a printed PDF**,
**one file a month** for a business in the relaxation period. May NOT say: "first", "only", "certified", "LHDN-approved", or that it replaces professional tax advice.
Malaysian packages (SQL, AutoCount, QNE, Bukku, Qashier ...) already prepare e-invoices, mostly paid; QNE pulls received e-invoices; Qashier exports the batch Excel
(support.qashier.com) - prior art, said so.
### 0.5 The owner's direction (verbatim, 2026-11-30) and what is taken from it
*"Spec this anew so we can 'resume e-invoice' from here on. I know LHDN keeps delaying rollout because as a coder i know they cannot scale such an ops. Their design is
bloated unlike what i seen in Latin America just using a dongle to fetch invoice sequence. But we can attract maarket by claiming we have free eInvoice solution that is
hassle free from their printed Invoice etc into our PDF drop in. Just that i am not familiar. Thus take over by studying this and spec it out for implementation. Ensure
it is modular, scale well, shard lazy load separately till its user guide and film"*; earlier: *"We already got a Unicenta POS kernel version, should we make it
pluggable into that?"*
**The Latin American lesson, as read (2026-11-30):** Chile's SII issues a **CAF (Código de Autorización de Folios)** - a signed file holding a RANGE of authorised
invoice numbers (per document type) that the taxpayer loads into its own billing system, which then numbers and stamps each document LOCALLY; unused folios of an
expired CAF are annulled on the SII portal (sii.cl instructivo_emision.pdf; SII Res. 24/2016; folios valid about 6 months per a third-party guide - unverified).
MyInvois has NO such pre-authorised range: every document is validated by LHDN one by one (G §2.3.3). **Taken from it:** our users issue LOCALLY with the books'
own document sequences (our "folios" - legacy `AD_Sequence`), never wait on LHDN at the counter, and reach LHDN in as few, as large, as late-as-allowed batches as the
rules permit (the monthly consolidated file, 7 days after month end). LHDN being slow or down never blocks a sale; the plugin's queue simply waits. No claim about
LHDN's capacity goes into product text.
**The POS answer:** yes, and with NO till code. The till already DEPOSITS its tickets (`I_Order` / `I_Payment`), head office imports them into the books (prompts/
POS_PLUGIN_LOCAL_FIRST.md); the plugin reads the month's completed sales from the BOOKS. A receipt is a receipt whether it came from the till or the window.

### 0.6 The portal's Batch Upload template - FOUND (2026-11-30, owner: "Can't you find the excel template elsewhere?")
**Where:** the MyInvois Portal is a browser app; its public bundle (`myinvois.hasil.gov.my/static/js/main.937d25bf.js`, read 2026-11-30) names the download as
`/assets/docs/BatchSubmission-v2.xlsx`. Served WITHOUT a login by both `https://myinvois.hasil.gov.my/assets/docs/BatchSubmission-v2.xlsx` and the preprod host -
the same bytes, 216,249 bytes, sha256 `4721bfe4ac449ae8369de7f3b14c34cd65ed037130b37abeaee3ee1b430d8ea6`. (Third-party blogs still name `-v1`.) No licence is stated:
NOT committed; kept at `~/Projects/einvoice/lhdn_batch_template.xlsx`; the witness re-downloads by URL + sha256 (a manifest, as the SDK samples). The writer
GENERATES its own file from the column facts below - no LHDN bytes are copied. A new LHDN template = a new sha256 = the witness says so before anything is written.
**Official rules for it (MyInvois Portal FAQ, updated 9 March 2026, hasil.gov.my/media/ccwb1hnj/myinvois-portal-faqs.pdf):** Q23 the template is downloaded from
the batch upload pop-up; Q24 the file may be renamed; **Q25 at most 100 documents and 25 MB per file**; Q26 at most 1,000 draft documents per taxpayer at a time;
Q27 errors come back as an "Upload Result" to correct and re-upload; Q28 delete coloured empty rows (else "invalid or corrupt"); **Q29 Batch Upload times are UTC**
(the portal shows UTC+8); **Q30 four mandatory sheets: Documents, DocumentLineItems, LineItemsTaxes, DocumentTotalTax** (TotalNetAmount optional but advised);
Q31 accepted documents become DRAFTS, rejected ones are corrected and re-uploaded; Q32 drafts may be edited before submitting; for a consolidated e-invoice: Buyer
TIN "EI00000000010", buyer "General Public" / "NA", classification "004".
**The file itself (read with the ERP's own SheetJS, as data):** 11 visible sheets - Documents, ReferenceNumberCustomsForms, DocumentReferences (CN / DN / RN only),
DocumentLineItems, LineItemsAddClassifications, LineItemsTaxes, LineItemsDiscounts, LineItemsCharges, DocumentTotalTax, DocumentDiscounts, DocumentCharges - and 10
HIDDEN code sheets (PaymentModes, DocumentTypeVersion, CurrencyCodes, DocumentTypes, MSICSubCategoryCodes 1,176 rows, CountryCodes, TaxTypes, StateCodes,
ClassificationCodes, UnitTypes). Each data sheet: row 1 Mandatory / Optional, row 2 length / type, row 3 LHDN's comment (the rule), **row 4 the column names**, row 5 a sample
("Do not edit nor delete"); data starts at row 6. Rows 4, the four mandatory sheets:
- **Documents** (74 columns, keyed by `eInvoiceNumber`, unique in the file): eInvoiceTypeCode, eInvoiceVersion, IssuanceDateTime (`yyyy-MM-ddThh:mm:ssZ`, UTC),
  CurrencyCode, CurrencyExchangeRate, Supplier.{TIN, Name, IDType (NRIC / BRN / PASSPORT / ARMY), IDNo, SST.No, TTX.No, Email, MSIC.Code, BusinessActivityDescription,
  Address.AddressLine0-2, Address.PostalZone, Address.CityName, Address.State, Address.CountryCode, ContactNumber}, Buyer.{the same less MSIC / activity},
  TotalExcludingTax, TotalIncludingTax, TotalPayableAmount, TotalNetAmount, TotalDiscountValue, TotalChargeAmount, TotalRoundingAmount, TotalTaxAmount,
  FrequencyBilling, BillingPeriod.StartDate / EndDate, PaymentMode, SupplierBankAccountNumber, PaymentTerms, PrePayment{Amount, Date, Time, ReferenceNumber},
  BillReferenceNumber, ShippingRecipient{Name, Address.*, TIN, RegistrationNumber.Type / .Number}, Incoterms, FreeTradeAgreement, AuthorisationNumberCertifiedExporter,
  ReferenceNumberCustomsFormNo2, DetailsOtherCharges.{eInvoiceNumber, Amount, Description}.
- **DocumentLineItems**: eInvoiceNumber, ID (unique per document), Classification, DescriptionProductService, UnitPrice, Quantity, UnitOfMeasurement, Subtotal,
  TotalTaxAmount, TotalExcludingTax, ProductTariffCode, CountryofOrigin.
- **LineItemsTaxes** (one row per tax type per line): eInvoiceNumber, LineItem.ID, TaxType, **TaxRate (a FRACTION: LHDN's own sample writes 0.1 for 10 %, tax 95 on
  950)**, TaxAmount (0 for type 06; for E = the amount exempted), PerUnitAmount, BaseUnitMeasure, DetailsTaxExemption (required when type E), TaxableAmount.
- **DocumentTotalTax** (one row per tax type): eInvoiceNumber, TaxType, TotalTaxableAmount, TotalTaxAmount, DetailsTaxExemption.
The hidden code sheets are a second, LHDN-issued copy of the SDK code tables: `lhdn_codes.json` (L3) is checked against them by the witness, and a difference is
reported, never resolved by guessing.

## §1 The shape: what the user does, start to end
1. **Every day, nothing new.** Sales are made as today: invoices in the ERP window, tickets on the till, a printed or emailed supplier PDF dropped on the ERP
   (SHEET_FRONT_DOOR §34 / §40 / §48.3).
2. **Once a month (by the 7th):** the e-Invoice panel shows last month: N receipts / invoices to consolidate, M customers who need their own e-invoice (a buyer
   with a TIN in the books), K that cannot be consolidated after the relaxation (Table 3.6), and the files it will make. One press: **"Make this month's e-Invoice
   files"** -> the batch Excel file(s) for the portal (≤100 documents each), saved to the user's disk. Nothing leaves the machine.
3. **On the MyInvois Portal (the user's own login):** Drafts → Batch Upload → the file. LHDN validates.
4. **Back in the ERP:** the user downloads the validated documents from the portal and **drops them on the ERP** (the §48.3 door, already live). The plugin matches
   each to the books' document(s) by number and keeps UUID, long id, validation time and link; the 72-hour cancel / reject window is shown until it closes.
5. **Printing:** a validated invoice prints with its QR code (the report engine and the PDF page stamp it); the receipt of a consolidated sale needs none.
6. **Buying side:** a supplier's validated e-invoice dropped on the ERP drafts the purchase invoice (§48.3, live) and is recorded the same way.
Everything in 1-6 works with the network off except step 3 (LHDN's portal) and the first load of the plugin's files.

## §2 Modules, sharding, lazy loading, scale
### 2.1 Layers (each a separate file set; arrows = "uses")
| Layer | Files (bim-ootb) | Knows | Loaded |
|---|---|---|---|
| L0 the door's ONE reader (exists) | `pdf/invoice_xml.js`, `pdf/door_xml.js`, `erp/overlay/door_drop.js` | UBL / CII / MyInvois JSON, reading only | on a file drop (as today) |
| L1 the plugin bundle | `erp/plugins/einvoice_my.mjs` (`org.kernel.einvoice-my`) | its manifest, its dictionary rows (§3), activate = register the lazy loaders; nothing else | installed by the System Administrator (plugin_registry.js role gate); 0 bytes when not installed |
| L2 the country-NEUTRAL core | `erp/einvoice/einv_month.js` (a period's documents from the books), `einv_consolidate.js` (receipt chains, splitting by limits), `einv_state.js` (the record's states), `einv_panel.js` (the one panel) | the books and generic rules; no LHDN constant | on opening the panel or a matched drop |
| L3 the MALAYSIA pack | `erp/einvoice/my/lhdn_rules.json` (§2.3), `lhdn_codes.json` (types, tax types, states, classification - from the SDK code pages, cited), `lhdn_ubl.js` (writer: UBL 2.1 XML + LHDN JSON), `lhdn_batch_xlsx.js` (the portal's Excel), `lhdn_return.js` (match a validated file to the books) | LHDN only | after L2, only when the org's country is MY |
| L4 stamping | `pdf/einv_stamp.js` (QR + UUID on a PDF), reuses `erp/qrcode.min.js` (already vendored, licence `oplogpic/qrcode-generator.LICENSE`) | a link -> a QR on a page | when a validated invoice is printed or opened on the PDF page |
| L5 transports | `erp/einvoice/transport_portal.js` (files out, files in: the DEFAULT, free) · `transport_api_mock.js` (§48 slice B, concept) · `transport_api.js` (LHDN API, **disabled** until a sponsor) | how documents reach LHDN | only the selected one |
Another country later = another pack beside `my/` (e.g. Peppol `sg/`), L1-L2 unchanged. The core ERP pages (`erp/idempiere.html`, `boot.js`), the till (`erp/till*.js`) and
the PDF page core gain **no line**: W-CORE-PURE stays PASS and a witness counts the bytes each layer brings.
### 2.2 Scale
- A month is read **by period, in pages** (SQL `LIMIT/OFFSET` over `C_Invoice` by DateInvoiced), never the whole history; consolidation streams chain by chain.
- Output is split by LHDN's own limits (S §3.6.4: 100 documents / 5 MB / 300 KB each) and the batch Excel's (100 documents / 25 MB per file, 1,000 drafts
  per taxpayer at a time - MyInvois Portal FAQ Q25-Q26, §0.6). Each file is built and released before the next (no second copy of a month in memory).
- Work is **idempotent**: a source document belongs to at most ONE e-invoice (a unique index on the link table, §3); pressing "Make" twice adds only what is new.
- Every heavy pass ends with a `§EINV-COST docs= files= bytes= ms= heapMB=` line (CLAUDE.md PERF BUDGET).
- Phones: the panel and the month run on a phone (no Excel app needed to WRITE the file - SheetJS, already lazy in `erp/`); measured, not assumed.
### 2.3 LHDN's rules are DATA, not code
`lhdn_rules.json` holds every number of §0 with its source: `{ "exemptBelow": 3000000, "src": "G v4.8 §1.6.1(e)" }`, the phase table, the relaxation end per phase,
the consolidation deadline (7 days), the per-transaction limit (10000 from 2026-01-01), Table 3.6's activities (by MSIC code where LHDN gives one; else by a flag on the
org), the 72-hour window, the size limits, the General Public TIN, classification 004. A new LHDN version = a new rules file + a witness re-run, no code change.
The panel prints which guideline version it applies ("Rules: LHDN e-Invoice Guideline v4.8, Specific Guideline v4.7").

## §3 Data: where the e-invoice state lives (legacy-shaped)
The books' documents are NOT changed (twin rule). The plugin adds its OWN tables through its dictionary (as an iDempiere plugin's 2Pack does), prefix `LHDN_`:
- **`LHDN_EInvoice`** - one row per e-invoice we prepare: AD_Client_ID, AD_Org_ID, DocKind (01..14), IsConsolidated, DateFrom/DateTo (the month of a consolidated one),
  BuyerTIN (EI00000000010 when consolidated), Currency, TotalLines, TaxTotal, GrandTotal, **Status** (Prepared → Filed (in batch file X) → Valid | Rejected |
  Cancelled | Invalid), BatchFile, UUID, LongId, DateValidated, CancelUntil (= DateValidated + 72 h), ValidationURL, the LHDN error text when Invalid.
- **`LHDN_EInvoiceSource`** - one row per source document in it: AD_Table_ID + Record_ID (a `C_Invoice` normally), the receipt number, its amounts; **unique on
  (AD_Table_ID, Record_ID)** -> a sale is in at most one e-invoice.
- Access: AccessLevel 3 (client + org), the plugin's own window (Header / Sources tabs) from the dictionary - the generic AD engine shows it, no window code.
How a sale is classed (extract only, from the books): the customer's `C_BPartner.TaxID` present -> an **individual** e-invoice (the buyer asked / is a business);
absent -> **consolidated**; above RM10,000 or in a Table 3.6 activity -> individual, unless the org is in the relaxation (§0.1) -> consolidated allowed, said so.
A sale whose buyer gets an individual e-invoice but has no TIN in the books -> listed for the user to fill the TIN or the MyKad (S Table 3.3), never invented.

## §4 Slices (in order; each: its own spec section appended here first, then code, witness, live check)
| # | Slice | Proves | Witness |
|---|---|---|---|
| E0 | Study + this spec | — | ✅ 2026-11-30 |
| E1 ✅ #3574 | **The plugin shell**: `einvoice_my.mjs` installs / starts / stops / removes through `plugin_registry.js`; its dictionary makes the two tables + the window; the panel entry appears only for an org in MY; uninstall removes them; nothing is fetched before the panel opens | modular, lazy, legacy-shaped | W-EINV-SHELL (bytes per layer; core pure; install as SysAdmin only) |
| E2 | **The month**: from the books (demo books + till deposits imported) a period's sales classed individual / consolidated / blocked; receipt chains per S §3.6.3(b); split by S §3.6.4; idempotent; the panel's counts | the rules from data, scale | W-EINV-MONTH (counts = an independent SQL count; a chain break; a 101st document; RM10,000.01; relaxation on/off; twice = no duplicate) |
| E3a | **The writer, UBL 2.1 XML + JSON** per the SDK: each prepared e-invoice written, and READ BACK by the ONE reader (L0) equal on every field; the made file passes the SDK's own sample shape (the 44 samples' field set) | round trip, one reader | W-EINV-WRITE (write → read = data; mutants: a line dropped, the tax type, the TIN) |
| E3b | **The portal's batch Excel** (format §0.6) written from the same prepared e-invoices; column for column against the template | the free DIY route | W-EINV-BATCH |
| E4 | **The return**: validated files dropped -> matched to `LHDN_EInvoice` by number + issuer TIN; UUID / long id / time / link stored; 72 h window; a Cancelled / Rejected / Invalid answer recorded, never silently; an unknown document said so | the loop closes | W-EINV-RETURN (builds on W-MYINVOIS) |
| E5 | **The QR**: a Valid e-invoice prints with its QR + UUID (report engine) and the PDF page stamps it on the user's own PDF (L4, `erp/qrcode.min.js`); our own QR reader (`pdf/code_scan.js`) reads it back = the link | the printed proof | W-EINV-QR |
| E6 | **The PDF door into the month**: a sale made from a printed / scanned PDF (SHEET_FRONT_DOOR §34, marks) lands in the books and in the month like any other | "from your printed invoice" | W-EINV-MONTH case |
| E7 | **API concept**: the settings panel (Mock default, the user's own sandbox, Production disabled) + the local mock + fetch-by-UUID (SHEET_FRONT_DOOR §48 slice B, §48.2 - specs there are the source) | concept only, 0 requests leave 127.0.0.1 in Mock | W-MYINVOIS-MOCK, W-MYINVOIS-SETTINGS |
| E8 | **The user guide** (docs page, `scripts/safe_gh_deploy.sh` only): who must issue (§0.1, cited), the monthly loop §1 with screenshots taken by the guide pipeline, limits, what we do not claim | — | the guide witness (links, images exist) |
| E9 | **FILM 6 "Malaysian E-Invoice Simplest App"** (prompts/FILM_KILLER_FRONT_DOOR.md pipeline; split screen + real key sounds; never pushed, scripts only): a month of receipts -> one file -> the portal shown as the user's step (no real login filmed) -> the validated file dropped back -> a QR on the invoice | — | the film checks (INK, BANNER, ...) |
Order of value: E1 → E2 → E3a → E3b → E4 → E5 → E6 → E8 → E9; E7 only when asked.
**Agents:** one Sonnet builder per slice at most (owner: cut token-wasting agents), own `/tmp/wt-*` worktree, DRAFT PR; the coordinator re-runs its witness local + live.

## §5 Open questions (none blocks E1-E5)
- Table 3.6 by MSIC: LHDN gives activities in words; the org's MSIC code (in the e-invoice, G Appendix 1) is the only data hook - the
mapping words -> MSIC is a list to EXTRACT from LHDN's MSIC catalogue (SDK codes/msic-codes), not to invent; until then the org carries a flag. - Self-billed
(S §8: foreign suppliers, agents ...) is not in E1-E9; a later slice. - Whether the portal's validated download is the same document as the API's Get Document
(the §48.3 reader takes both) - to check on the first real file. - (E3a, §11.2 part 4) whether LHDN's API still accepts document version 1.0 (unsigned)
or only 1.1+ (signed with the taxpayer's own certificate): E7's question, checked against LHDN's SDK when E7 is sponsored.

## §6 E1 SPEC — the plugin shell (2026-11-30, written before code; Witness W-EINV-SHELL, `erp/tests/witness_einv_shell.js`)
Read before writing: `erp/plugin_registry.js` (lazy Start = dictionary staged, no code run; `need({window})` activates; uninstall = stop + drop from the store, NO
uninstall hook), `erp/plugins/pos_integration.mjs` (a view + window as dictionary data), `erp/plugins/bim_document.mjs` (a real table made `IF NOT EXISTS` in
`activate`), `erp/tests/witness_plugin_id_bands.js` (every band declared, no overlap, no seed collision).
**What is built:** ONE file `erp/plugins/einvoice_my.mjs`, `manifest.id = 'org.kernel.einvoice-my'`, **Id band 9547001-9547999** (9542xxx-9545xxx are the migrate
bundles'; 9547xxx has no seed row and no other user). Listed in `builtins.json` **installOnly** (installed, not started: the System Administrator Enables it, as legacy
ships an inactive bundle) and in `sw.js` PRECACHE (offline-first). `activation: 'lazy'`, `triggers: { windows: [9547001], tables: ['LHDN_EInvoice', 'LHDN_EInvoiceSource'] }`.
**manifest.dictionary (all data, staged at Start, refcounted, removed on Stop):** AD_Table ×2 (accesslevel 3, isview N), AD_Column for every column below, AD_Reference
×2 lists (DocKind = the SDK e-invoice types 01 Invoice, 02 Credit Note, 03 Debit Note, 04 Refund Note, 11-14 Self-billed Invoice / Credit / Debit / Refund Note; Status =
§3's states PR Prepared, FI Filed, VA Valid, RJ Rejected, CA Cancelled, IV Invalid) + their AD_Ref_List rows, AD_Window 9547001 "e-Invoice (Malaysia)" with tab
**e-Invoice** (level 0) and tab **Sources** (level 1, parent link LHDN_EInvoice_ID), an AD_Field for every column, both tabs READ-ONLY (the rows are written by the
plugin's own steps E2/E4, never typed: a hand-typed UUID would be a forged LHDN answer), one menu leaf under **Quote-to-Invoice (Sales)** (166) of tree 10.
Window access: the HOST's pass (`§PLUGIN-ROLE-ACCESS`, legacy `PackInHandler.updateRoleAccess`), no access row is hand-written.
**Columns** (§3, plus the iDempiere standard columns every table carries and `DocumentNo` = the template's `eInvoiceNumber`, unique per file, §0.6):
- `LHDN_EInvoice`: LHDN_EInvoice_ID (key), LHDN_EInvoice_UU, AD_Client_ID, AD_Org_ID, IsActive, Created, CreatedBy, Updated, UpdatedBy, DocumentNo (identifier), DocKind,
  IsConsolidated, DateFrom, DateTo, BuyerTIN, C_Currency_ID, TotalLines, TaxTotal, GrandTotal, Status, BatchFile, UUID, LongId, DateValidated, CancelUntil, ValidationURL, ErrorMsg.
- `LHDN_EInvoiceSource`: LHDN_EInvoiceSource_ID (key), LHDN_EInvoiceSource_UU, the 7 standard columns, LHDN_EInvoice_ID (parent), AD_Table_ID, Record_ID, ReceiptNo,
  TotalLines, TaxAmt, GrandTotal; **UNIQUE INDEX on (AD_Table_ID, Record_ID)** (§3: a sale is in at most one e-invoice - a database rule, not code).
**activate(ctx)** (first open of the window, or a first read of either table): `CREATE TABLE IF NOT EXISTS` both + the unique index, columns from the SAME list the
AD_Column rows come from (one list, two uses); logs `§EINV-SHELL activate tables=2 created=<n> kept=<n>`. **deactivate**: logs only. **The data tables and their rows
STAY on Stop and on Remove** - CHANGE to §4 E1's "uninstall removes them": the dictionary (window, menu, AD rows) goes, the record of what was filed with LHDN does not;
deleting a user's filed-tax record on an uninstall is a destructive op nobody asked for, and the registry has no uninstall hook (none is added). Re-Start finds the rows.
**Country:** E1 decides nothing by country; the "only for an org in MY" gate belongs to the panel (E2, the first code that has something to show). Said, not hidden.
**Claims (each a §EINV-SHELL-CHECK, verdict PASS / FAIL / INCONCLUSIVE when nothing judged):**
- S1 BAND: the file declares 9547001-9547999; every staged numeric id lies inside it; none is a seed row (W-PLUGIN-ID-BANDS re-run must stay PASS).
- S2 ROLE: install / start / stop / remove as role 102 is refused (`§PLUGIN-ROLE refused`) and changes nothing (band count, store); as role 0 it runs.
- S3 LAZY: after Start the state is STARTING, the band's dictionary rows are present (window, 2 tabs, menu leaf), `activate` has NOT run (no `§EINV-SHELL activate`
  line) and NO `lhdn_` table exists in sqlite_master.
- S4 DEMAND: `need({window: 9547001})` -> ACTIVE; both tables exist; X of N both ways: every AD_Column of each table is a physical column AND every physical column
  has an AD_Column; every AD_Field's column belongs to its tab's table; Sources tab's parent link column is LHDN_EInvoice_ID with IsParent Y.
- S5 UNIQUE: a second source row with the same (AD_Table_ID, Record_ID) is refused by the database; a different Record_ID is accepted.
- S6 STOP / REMOVE: Stop -> band rows = 0, tables and the rows of S5 still there; Remove -> not in the store; install + Start + demand again -> the same rows found,
  band rows = the S3 count (idempotent, no duplicate dictionary row).
- S7 PURE HOST: no host source names `lhdn_` / `einvoice` except the two LISTS (`plugins/builtins.json`, `sw.js` PRECACHE): idempiere.html, ad_*.js, plugin_registry.js,
  plugin_overlay.js, crud_overlay.js, boot.js, till*.js, ws_kernel.js, pdf/*.js core (the door's reader `pdf/door_xml.js` / `invoice_xml.js` already reads MyInvois
  files since #3573 and is L0 - listed, counted, not new).
- S8 COST: `§EINV-COST layer=L1 files=1 bytes=<n>`; L2-L5 `files=0 (not built yet)` - printed as ABSENT, never as a pass.
- S9 BASE: the seed + patches hash is unchanged by Start / demand / Stop.
**Mutants (EINV_MUTANTS=1, each on a COPY, the rewrite proven applied once, the named check must go FAIL in a child run that prints its verdict):** M1 activation
'lazy' removed -> S3; M2 the unique index removed -> S5; M3 one AD_Column dropped -> S4; M4 deactivate drops the tables -> S6.
**Live:** the deployed `erp/plugins/einvoice_my.mjs` on red1oon.github.io/bim-ootb is byte-equal (sha256) to the merged file, and `builtins.json` there lists it.

### §6.1 E1 RESULT (2026-11-30, bim-ootb #3574, branch feat/einvoice-e1-shell)
Built exactly §6: `erp/plugins/einvoice_my.mjs` (11 KB, 92 dictionary rows in the six counted tables, 109 with the lists / tree node), `builtins.json` installOnly,
`sw.js` PRECACHE through `erp/modules.json` + `node scripts/gen_manifest.js --write erp` (a hand edit of sw.js is refused by W-MANIFEST-ROUNDTRIP in CI - it was, first push; the generator owns CACHE_VERSION too and did not step it for a lazy .mjs with no ?v= tag). One change made while witnessing: Created / CreatedBy / Updated / UpdatedBy have AD_Field rows but IsDisplayed N (legacy shows them in Record Info).
Evidence (logs read, not exit codes):
- `node erp/tests/witness_einv_shell.js` -> `§EINV-SHELL verdict=PASS judged=28 failed=0` (S1-S9 each PASS; `§EINV-SHELL-XOFN columns=43 fields=43`;
  `§EINV-COST layer=L1 files=1 bytes=11255`, L2..L5 ABSENT). `EINV_MUTANTS=1` -> `§EINV-SHELL-MUTANTS killed=4 of=4` (M1 lazy removed -> S3, M2 unique -> S5, M3 a column -> S4,
  M4 Stop drops a table -> S6). S9 is stronger than the spec's seed-file hash: the 12 dictionary + access tables after Stop are byte-equal to before Start.
- `node erp/tests/witness_einv_shell_live.js` (the REAL page, headless, added beyond §6) -> `§EINVL verdict=PASS judged=7 failed=0`: System Administrator Starts it in
  Plugins & Releases -> STARTING, 92 of 92 declared rows, no lhdn_ table, no code run; GardenWorld Admin finds the leaf under Quote-to-Invoice (Sales), opening it is the first
  demand (`§EINV-SHELL activate tables=2 created=2`), the generic grid shows 13 of 13 IsDisplayedGrid fields, tab strip [e-Invoice, Sources], 0 page errors.
  First run was red 3 times, all in the WITNESS's oracles (a guessed row threshold, IsDisplayed vs IsDisplayedGrid, the tab strip's element) - fixed in the witness, not the product.
- Unchanged: W-PLUGIN-ID-BANDS PASS (band 9547001-9547999 judged), W-PLUGIN-LIFECYCLE 18/0, W-DOOR-PLUGINS 6/0, W-MIS-MENU 6/0.
**Live check (§6 'Live') PASS 2026-11-30:** #3574 merged (CI fast-checks / e2e / live-json-editor green); red1oon.github.io/bim-ootb/erp/plugins/einvoice_my.mjs sha256 6634d2119da3ba4d... = origin/main's; the site's builtins.json lists it, its sw.js precaches it.

## §7 FILM CH 0 — "Malaysian E-Invoice Integration" (plan 2026-12-01, written before the shoot)
Owner, verbatim (2026-12-01): *"Make this into a film, and note what be Part II next. Last card prior-art MIT License credentials as other films but keep it well organised. CH 0, 'Malaysian E-Invoice Integration'"*.
CH 0 shows ONLY what is built, merged and live: the RECEIVING side (SHEET_FRONT_DOOR §48.3, bim-ootb #3573, W-MYINVOIS live) and the E1 shell (§6, #3574, W-EINV-SHELL +
W-EINV-SHELL-LIVE). The former "FILM 6 'Malaysian E-Invoice Simplest App'" plan (FILM_KILLER_FRONT_DOOR.md) becomes this lane's **PART II** (§7.2), shot when E2-E5 are live.
**House rules exactly as Films 1-5** (FILM_NARRATION HOUSE STYLE + FILM_KILLER_FRONT_DOOR): split screen, the step typed with REAL key sounds, voice after Return, "ERP" as letters,
headless CPU-only Chrome on the LIVE site (`LIVE_EQ_MAIN` at both ends), every number from `facts.log` / the witness logs (guard), two-colour cover, English only, NEVER pushed
(`~/Videos/Malaysian_E-Invoice_Integration_CH0_EN_rc1.mp4`). Pipeline: `scripts/film_killer_front_door/onepage/` with `FILM=ei0` (stage `ei0`, driver `film_ei0.js`).
**Made data, said so on screen:** the e-invoice dropped is `erp/tests/myinvois_fixture.js` (LHDN's shape, invented names and TINs: Kedai Contoh Sdn. Bhd. -> C&W Construction,
RM 361.50, the SDK's own example UUID). Before the shot the demo books get, through the ERP's own save paths (W-MYINVOIS SETUP): an 8 % service tax, a MYR purchase price list,
and HQ's tax number = the buyer TIN of the made file (C99000000002). The strip says so.
### 7.1 Beats
| id | on screen | voice (plain) | facts |
|---|---|---|---|
| cover | kicker `E-INVOICE MALAYSIA · CH 0`, title "Malaysian E-Invoice / Integration", line "From your own books. Free to use." (§0.4 allowed words) | - | - |
| r0 | card WHO MUST ISSUE: the §0.1 rows (exempt below RM3m · RM3m-5m since 1 Jan 2026 · relaxation to 31 Dec 2027: one consolidated e-invoice a month, by the 7th), each with its LHDN source | "Who has to issue? LHDN's own guideline: below three million ringgit a year, nobody. ..." | read from §0.1 of this file (the rows cite G v4.8 / S v4.7) |
| m1 | ERP at HQ; drag the validated file (Get Document answer); the ask for the new supplier; OK; the drop's words with UUID + validation link; the draft form In Progress | "A supplier's validated e-invoice ... a draft purchase invoice, in progress, nothing posted; LHDN's identifier and link kept" | §DOOR-DROP lines, the draft's DB row |
| m2 | the same document with status Cancelled: refused in words, books unchanged | "Cancelled at LHDN: refused, nothing written" | §DOOR-DROP-SAY, sig before = after |
| m3 | System Administrator, Plugins & Releases: e-Invoice Malaysia Installed -> Start -> Starting; no lhdn_ table | "For your own sales: the e-Invoice plugin. Started, nothing loaded yet" | registry state, sqlite_master |
| m4 | GardenWorld Admin, menu Quote-to-Invoice -> e-Invoice (Malaysia): tabs e-Invoice / Sources, the grid's columns; the tables made now | "Open its window: only now are its two tables made. A sale goes into one e-invoice only" | §EINV-SHELL activate, W-EINV-SHELL S5 |
| part2 | card PART II · NEXT, NOT BUILT YET (§7.2) | "Part two, not built yet: ..." | - |
| close | the owner's line + the guide link + the limits | owner's line | links.json |
| prior | the LAST CARD, organised in framed blocks: PRIOR ART (table: area · already done by · what this adds, names checked against §0.4/§0.5) · LICENCE (MIT, the GPL-2.0-only count of erp/) · CREDENTIALS (PRs, witness verdicts from the logs, LHDN sources) · key-sound credit | - | credits.json |
### 7.2 PART II — next (the film of E2 + E3b + E4 + E5, shot when they are live; title kept from the owner's 2026-11-30 note: "Malaysian E-Invoice Simplest App")
1. **The month (E2):** last month's sales from the books - receipts consolidated (receipt chains, S §3.6.3(b)), buyers with a TIN listed for their own e-invoice, the blocked ones named; the panel only for an org in MY.
2. **The portal's batch Excel (E3b):** "Make this month's e-Invoice files" -> the four mandatory sheets, ≤100 documents per file, saved on the user's disk; the upload is the user's own step on their own MyInvois login (shown as a step, no real login filmed).
3. **The answer back (E4):** the validated file dropped on the ERP -> matched to its LHDN_EInvoice row: UUID, validation time, link, the 72-hour cancel window.
4. **The QR (E5):** a Valid invoice prints with its QR; our own reader reads it back to the same link.
Guide: the ERP guide gains a section for what CH 0 shows (house rule: a film links a guide that covers it) - `docs/ERPUserGuide.md` §"e-Invoice Malaysia", published only by `scripts/safe_gh_deploy.sh`.
### 7.3 RESULT 2026-12-01 — CH 0 rc1 built (English; NEVER pushed: `~/Videos/Malaysian_E-Invoice_Integration_CH0_EN_rc1.mp4`, 116.2 s, 2,789 frames)
Recorded LIVE against bim-ootb `9d5fe01b` (#3574), `LIVE_EQ_MAIN` equal at both ends. Build: `FILM=ei0 OOTB=<bim-ootb at origin/main> WITD=<witness logs> OUTD=out_ei0 ./build.sh`
in `scripts/film_killer_front_door/onepage/` (new stage `film_ei0.js`); text logs in `logs_ei0_rc1/`.
**Checks (logs read):** FACTS PASS 23/23 derived · GUARD voice 22/0 (the not-said list allows "e-invoice" for ei0 only) · GUARD cards 237 numbers/0 · WIN 8 stills/0 · TOP 8/0 · Z 6 steps, 0 no-op ·
T PASS · K2 PASS (keys 18.2 dB under the voice) · FILM 9 beats, frames equal · VOICE_ERP + ASR PASS · voice fit 7/7 DETAIL · CREDITS 6 lines, 0 dropped · LINKS 2/2 (the guide anchor live).
**What the film shows (all from the take):** LHDN's rules card (read from §0.1, cited per row); the made validated file -> the page asks before creating 1 supplier + 2 products -> drafted AP Invoice
MI-2026-0007, In Progress, posted N, 0 accounting entries, RM 361.50 = the file, the drop's words carry UUID F9D425P6DS7D8IU + the validation link; MI-2026-0008 status Cancelled -> refused,
books unchanged; System Administrator: e-Invoice Malaysia Installed -> Start -> Starting, 92 dictionary rows, 0 lhdn_ tables, 0 activations; GardenWorld Admin: the leaf under Quote-to-Invoice
(Sales), opening it = `§EINV-SHELL activate tables=2 created=2`, tabs e-Invoice / Sources, 13 of 13 grid columns; the PART II card (§7.2); the owner's closing line; the last card in three framed
blocks (PRIOR ART 4 rows, names checked against §0.4/§0.5 · LICENCE: MIT, 39 ERP files GPL-2.0-only · CREDENTIALS: no AI, the dated paper, LHDN G 4.8 / S 4.7 / Portal FAQ, W-MYINVOIS live 18/0,
W-EINV-SHELL 28/0 with 4 planted faults caught, W-EINV-SHELL-LIVE 7/0, bim-ootb #3573 #3574, bim-compiler #1511, key sounds) + the guide link.
**Guide gap closed first:** `docs/ERPUserGuide.md` §16 "e-Invoice Malaysia (MyInvois)" published by `scripts/safe_gh_deploy.sh` (guard PASS, canaries 200; the live-only `glassbowl_data.db`
was restored locally from gh-pages so the publish stayed a superset - it was untracked 2026-09-01 but is still served).
**Fixed while recording (the film script, not the product):** the org's tax number read back from the raw db instead of the tip; the ask dialog is position:fixed (offsetParent null) so it
was never answered; the menu leaf's text starts with its icon glyph; my own strip words "first" (novelty list) and one strip 12 px too tall (worded shorter, font kept).
**Open, for the owner:** the user guides (ERPUserGuide §1, USER_GUIDE.* in 8 languages) still link `erp/erp.html` as the ERP front door, while the landing now opens idempiere.html (bim-ootb #3575).

## §8 PROPOSAL (2026-12-01, NOT agreed yet) — e-invoice flows from the invoice's Complete (owner's UX question)
Owner, verbatim: *"User experience question: So E-Invoice is separate menu item? Doesn't it flow from a Invioce complete action?"*
Today (E1) the e-invoice is ONLY a separate window (the register); nothing happens on Complete. Proposed for E2 (the iDempiere way, AD-LAYER LAW, no host code):
1. **On Complete of a sales invoice:** the plugin registers an after-Complete model validator (legacy `ModelValidator.docValidate` TIMING_AFTER_COMPLETE; here `ctx.modelval.registerValidator`
   on C_Invoice) that CLASSES the sale (§3): buyer with a TaxID -> an individual LHDN_EInvoice row, status Prepared; no TaxID -> queued for the month's consolidated e-invoice; above RM10,000 or
   a Table 3.6 activity -> flagged (relaxation said). It gates nothing and posts nothing (A-4 seam: an observer after commit).
2. **On the Invoice window:** an **e-Invoice** tab (dictionary rows, as BIM Document adds its tab to the Project window) showing that invoice's e-invoice row: status, UUID, link, cancel window.
3. **The separate window stays** as the register and the monthly "Make this month's files" step (E2/E3b).
**AGREED 2026-12-01.** Owner, verbatim: *"Yes as long the plugin can kick in well as an EventValidate intercept as my understanding how legacy does it."*
Mechanism, the legacy one: iDempiere's event handler on the document's after-Complete topic (`IEventTopics.DOC_AFTER_COMPLETE`, the successor of `ModelValidator.docValidate`
TIMING_AFTER_COMPLETE; read the local source before E2's spec cites a line). Here: the plugin's `ctx.modelval` subscription (plugin_registry.js `subscribeScoped(topic, table, ...)`, removed
on Stop), on C_Invoice, observing after commit - it never gates the Complete. E2's spec section starts from this. Also from the owner's questions the same day: the RECEIVING drop already lands
in the Invoice window as before (§48.3); only its LHDN details (UUID, link) move from the attachment note onto the e-Invoice tab when that tab exists.
### 7.4 RESULT 2026-12-01 — CH 0 MALAY rc1 (`~/Videos/Integrasi_E-Invois_Malaysia_CH0_MS_rc1.mp4`, 141.6 s, 3,399 frames; NEVER pushed)
Owner: *"Seen the film. Do a Malay version. Make a closing statement in own card, 'Masih dalam pecubaan. Penguji dipelawa. Sila hubungi <my email>' Credentials card should have my email at the license part"*.
`FILM=ei0 FILM_LANG=ms`: the ERP recorded LIVE in Malay (`?lang=ms_MY`: the ERP's own machine translation; the menu reads "Penawaran-ke-Invoice"; the drop note, the plugin console and the plugin's own
column names stay English - the product has no Malay for them yet), voice Edge ms-MY (Yasmin / Osman), numbers spelled in Malay from the facts, LHDN's own word "e-Invois".
New: the **invite** card ("Masih dalam percubaan. Penguji dipelawa. Sila hubungi red1org@gmail.com"; "pecubaan" -> "percubaan"), and the owner's email in the LICENCE block of the last card
(house rule now: FILM_NARRATION.md). Checks (logs `logs_ei0_ms_rc1/`): FACTS 23/23 · GUARD voice 22/0, cards 239/0 · WIN 8/0 · TOP 8/0 · Z 6/0 · T · K2 (keys 15.8 dB under the voice) · FILM 10 beats ·
fit 8/8 DETAIL · VOICE_ERP text + subtitles PASS · the English-only ASR pronunciation check says N/A for ms (not judged, not PASS). Translated by the build session, not native-reviewed (said on the card).
Same day: the guides reviewed to the new front door (ERPUserGuide quick start + map + lens row, USER_GUIDE and index in 7 languages, OFFLINE_INSTALL_GUIDE): the ERP icon opens idempiere.html;
erp.html / Glass / Gravity named as archived prototypes (bim-ootb #3575).

## §9 E2 SPEC — your own sales are filed for LHDN at Complete, and by period (2026-12-01, written before code; Witness W-EINV-MONTH, `erp/tests/witness_einv_month.js`)
Starts from §8 (AGREED): the e-invoice flows from the invoice's Complete. Built in the SAME bundle `erp/plugins/einvoice_my.mjs` (band 9547001-9547999) + its lazy L2/L3 files; no host line.
### 9.1 Parts
1. **The rules as DATA** `erp/einvoice/my/lhdn_rules.json` (§2.3): every number with its LHDN source: generalPublicTin EI00000000010 (S App.1), consolidatedClassification 004 (SDK),
   perTransactionLimit 10000 MYR from 2026-01-01 (S §3.7 Table 3.6), consolidationDays 7 (S §3.6.2), relaxationUntil 2027-12-31 (S §16), docTypes 01..14 (SDK), limits 100 docs / 5 MB / 300 KB
   (S §3.6.4), cancelHours 72 (G §2.3.6). A witness check re-reads each value against §0 of THIS file (the copy of LHDN's text), so a drift between the two is caught.
2. **The classifier** `erp/einvoice/einv_month.js` (L2, country-neutral, pure; rules passed in, no LHDN constant): `classify(sale, org, rules)` -> `{ kind: 'individual'|'consolidated', why, flags[] }`:
   buyer TaxID present -> individual ("the buyer has a tax number"); else consolidated; GrandTotal in MYR above perTransactionLimit -> individual, UNLESS the org is in the relaxation (§0.1) -> consolidated
   with flag `over-limit-relaxed`; a sale in another currency with no MYR rate in the books -> consolidated with flag `no-myr-rate` (the threshold is not judged, said - never guessed).
   `chains(receiptNos)` -> the CONTINUOUS runs of receipt numbers (S §3.6.3(b)): same prefix, consecutive integer tail; a break starts a new chain.
   Table 3.6 activities are NOT judged in E2 (§5 open question: MSIC mapping) - said in the process result.
3. **The after-Complete handler** (§8): the bundle subscribes `adempiere/doc/afterComplete` on `c_invoice` (GATE topic: legacy's DOC_AFTER_COMPLETE runs inside the document's trx and may write there;
   ours writes in the SAME op group). It acts only when: IsSOTrx=Y, the doc is an invoice (DocBaseType ARI; credit notes ARC are NOT filed in E2 - said), the invoice's ORG is in Malaysia
   (AD_OrgInfo -> C_Location -> C_Country.CountryCode = 'MY'). It NEVER returns an error (an error would block the Complete, legacy fireDocValidate :581-671): every failure is caught and logged
   `§EINV-FILE-ERR`, the Complete goes on. Writes: individual -> one LHDN_EInvoice (DocKind 01, IsConsolidated N, BuyerTIN = the partner's TaxID, totals = the invoice's, Status PR) + one source row;
   consolidated -> the org's open consolidated LHDN_EInvoice for that MONTH of DateInvoiced (DateFrom/DateTo = the month, BuyerTIN EI00000000010, Status PR; made on the first sale of the month)
   gains one source row and its totals are the sum of its sources. The unique index (§3) refuses a sale twice: re-completing / re-running adds nothing. Log: `§EINV-FILE invoice=<no> kind= why= einv=<id>`.
4. **The period process** "Prepare e-Invoices" (AD_Process in the band, params Organization + Date From + Date To; dictionary rows; class in a hot chunk `erp/einvoice/einv_process.mjs`): files every
   COMPLETED sales invoice of the org and period that is in no e-invoice yet, through the SAME function as the handler (sales completed before the plugin was started; till sales imported).
   Result (the AD process message, generic UI - replaces the custom panel of §2.1): `filed=<n> individual=<n> consolidated=<n> into <m> monthly e-invoice(s) · chains=<k> · flagged: <list> ·
   already filed: <n> · not judged: Table 3.6 activities`. Idempotent.
5. **The relaxation flag**: AD_SysConfig `LHDN_EINVOICE_RELAXATION` (Y/N), org-level (legacy MSysConfig.getValue(name, default, client, org)); default **N** (the strict rule) - the user sets Y for an
   org of RM5m or less until 2027-12-31 (§0.1). After relaxationUntil the flag is ignored (rule date, from the rules file).
6. **NOT in E2** (said): the e-Invoice tab on the Invoice window (§8.2) = **E2b**, next; the batch Excel = E3b; byte-size splitting (300 KB / 5 MB) = E3a (bytes exist only once written);
   credit / debit / refund notes; self-billed.
### 9.2 Claims (W-EINV-MONTH, Node, the real model layer + the registry; each names its issue; INCONCLUSIVE when nothing judged)
- M1 RULES: every value of lhdn_rules.json equals the same value in §0 of this file (extracted), and carries a source.
- M2 GATE: an org NOT in MY: completing a sales invoice files nothing (0 rows); the Complete succeeds.
- M3 INDIVIDUAL: an MY org, a buyer WITH TaxID: Complete -> one LHDN_EInvoice (IsConsolidated N, BuyerTIN = the TaxID, GrandTotal = the invoice's, Status PR) + one source row (AD_Table_ID 318, Record_ID).
- M4 CONSOLIDATED: three buyers without TaxID in one month -> ONE consolidated e-invoice (BuyerTIN EI00000000010, DateFrom/DateTo = the month's first/last day), 3 source rows, totals = their sum
  (independent SQL oracle); a sale of the NEXT month -> a second consolidated e-invoice.
- M5 LIMIT: a sale of RM 10,000.01 without TaxID -> individual (why=over-limit) with relaxation N; with LHDN_EINVOICE_RELAXATION=Y -> consolidated, flag over-limit-relaxed. RM 10,000.00 -> consolidated.
- M6 NEVER BLOCKS: a handler fault (planted: the rules file unreadable) -> the Complete still succeeds (DocStatus CO), `§EINV-FILE-ERR` logged, nothing filed.
- M7 IDEMPOTENT: the period process over the same month again -> filed=0, already filed = n; no new row.
- M8 PROCESS: sales completed while the plugin was STOPPED are filed by the process (not by the handler), the same classes as M3/M4.
- M9 CHAINS: receipt numbers 101,102,103,105,106 -> 2 chains [101-103],[105-106]; prefix change starts a chain.
- M10 STOP: after Stop no sale is filed on Complete (the subscription is gone with the bundle); the rows filed before remain.
**Mutants (EINV_MUTANTS=1):** the MY gate removed -> M2; TaxID ignored -> M3; the limit ignored -> M5; the handler returns its error -> M6; the unique check bypassed (insert twice) -> M7.
**Live:** W-EINV-SHELL-LIVE extended: on the real page, an MY-configured org completes one sale -> the e-invoice row appears in the e-Invoice (Malaysia) window grid.
### §9.3 E2 RESULT (2026-12-01, bim-ootb #3576, branch feat/einvoice-e2-month)
Built as §9.1 with these differences, each found while witnessing: (a) the handler does NOT test DocStatus = CO - legacy fires DOC_AFTER_COMPLETE inside completeIt, before DocumentEngine sets CO;
only the period process selects CO/CL. (b) the plugin's own rows are read with `trx.find` (base + this transaction's pending writes), never `trx.q` (base only): a period run files many sales in
ONE transaction. (c) a fault rolls back ONLY the handler's own rows (`trx.setSavepoint` / `rollbackTo`) and the Complete goes on; `Prepare e-Invoices` files that sale later (proved in M8).
(d) a non-MYR sale is consolidated with flag `not-myr` (the RM limit is not judged; no currency conversion in E2). (e) the process lives in the bundle's lazy activation (no separate hot chunk:
the bundle itself is lazy); `C_Invoice` joined the bundle's trigger tables, so the first invoice activity wakes it BEFORE the save (crud_overlay `_needThen`). (f) W-EINV-SHELL S8 changed from
"L1 under 16 KB" to "no LHDN number in code" (the bundle now carries the handler glue; §2.3 is what must hold). (g) the consolidated e-invoice's own number is `CONS-<yyyy-mm>-<org id>`.
Evidence (logs read): `node erp/tests/witness_einv_month.js` -> `§EINV-MONTH verdict=PASS judged=29 failed=0` (M1-M10 each PASS); `EINV_MUTANTS=1` -> `killed=5 of=5` (MY gate off -> M2, TaxID
ignored -> M3, limit ignored -> M5, handler vetoes -> M6, filed twice -> M7). `witness_einv_shell.js` 28/0 + 4/4 mutants. `witness_einv_shell_live.js` 11/0, its new L4 on the REAL page: a fresh page
restores the plugin asleep; the window's own Complete (`__crud.process`) on a MYR sale at HQ (in MY) woke it (`§EINV-E2 ready` before `§EINV-FILE ... kind=consolidated`) and the e-Invoice window
shows `HQ CONS-2026-11-11 ... EI00000000010 42 0 42`. W-MANIFEST-ROUNDTRIP 49/49, W-PLUGIN-ID-BANDS, W-PLUGIN-LIFECYCLE 18/0.
**Seen, open (E2b):** the window's Status column shows the code `PR`, not the list name "Prepared" (the e-Invoice Type column shows its name) - fix with the Invoice tab.
**Next = E2b:** the e-Invoice tab on the Invoice window (§8.2) + the Status display; then E3a (UBL/JSON writer) and E3b (the portal's batch Excel).
**Open decision for the owner (asked 2026-12-01):** *"for micro businesses can they still operate entirely using our drop in PDF to this without iDempiere UI handling?"* Today issuing needs the
sale as an ERP invoice (drop -> draft -> one Complete). Options: (1) keep the ERP as the engine but hidden - the drop page offers "Complete and file" itself (recommended: the books stay the
truth); (2) an ERP-free path - the PDF page writes LHDN's batch Excel straight from dropped invoices (no ledger). Note: below RM3m a business need not issue at all (§0.1).
### §9.4 DECISION 2026-12-01 — the micro-business path (owner)
Owner, verbatim: *"Going with your option as long it does not hamper the other options to be used later."* -> Part II builds option (1): the ERP stays the engine but hidden - the drop page offers
"Complete and file" itself; receiving stays the everyday job of a micro business (below RM3m issuing is optional, G §1.6.1(e), §1.6.6).
**Why it hampers nothing (the guard for later):** every path writes the SAME record - LHDN_EInvoice + LHDN_EInvoiceSource keyed on (AD_Table_ID, Record_ID) - through the ONE function
`lhdn_file.mjs fileSale`; the source may be a window, the drop, the till import or a future import of another ERP's invoices. Transports stay a separate layer (§2.1 L5: portal file now, the API later
when sponsored). An ERP-free writer (option 2) or an API transport can be added later without touching the record or the filing rule. Any later slice that adds a second filing path or a second
record breaks this decision.
**Asked the same day (bigger firms, "issue first, reconcile later from the SQLite DB"):** recorded as a candidate, not decided. Facts that bound it: above RM5m there is no relaxation - each sale is
issued immediately (G §2.3.2); the portal batch takes at most 100 documents per file and 1,000 drafts at a time (FAQ Q25-Q26), so high volume needs the API transport (E7, disabled until a
sponsor); the reconcile against the other ERP is a matching report not built yet.

## §10 E2b SPEC — the e-Invoice tab on the Invoice window, and list values shown by name (2026-12-01, written before code; Witnesses W-EINV-MONTH M11, W-REFRESOLVE-OWN, W-EINV-SHELL-LIVE L5)
From §8.2 (AGREED) and the open item of §9.3 (the register's Status column shows `PR`, not "Prepared").
### 10.1 Parts
1. **The tab (dictionary rows only, AD-LAYER LAW).** The bundle adds a tab **e-Invoice** to the window **Invoice (Customer)** (AD_Window 167, after Allocation: SeqNo 55, TabLevel 1, table
   LHDN_EInvoice, read-only, no insert), band id 9547003, its fields = the register tab's LHDN_EInvoice fields (same columns, same grid flags; field band 9547401+). The link is a WhereClause,
   the mechanism legacy itself ships for a tab whose table has no column pointing at the parent - the Business Partner window's "Partner Invoices" (AD_Tab 553, `C_Invoice.C_BPartner_ID=@C_BPartner_ID@`,
   TabLevel 1, no AD_Column_ID): `LHDN_EInvoice.LHDN_EInvoice_ID IN (SELECT s.LHDN_EInvoice_ID FROM LHDN_EInvoiceSource s WHERE s.AD_Table_ID=318 AND s.Record_ID=@C_Invoice_ID@)`. Legacy evaluates it as
   GridTab.query :671-734 + GridTable :415-440 (`@ctx@` from the parent row; unresolved -> `1=2`) - our port `erp/ad_gridtab.js query`. An invoice in an individual e-invoice shows that row; a sale in a
   consolidated month shows the month's consolidated e-invoice (the one it is in); an unfiled invoice shows none. Opening the Invoice window already wakes the bundle (idempiere.html `_windowTriggers`:
   every tab's table is a trigger), so the tables exist before the tab queries - no host line. Stop removes the tab with the rest of the dictionary.
2. **List values by name - a GENERIC defect, fixed in the generic layer.** Cause (read, `erp/idempiere.html fmt` :3531-3541 -> `erp/ad_data.js resolveFK` :409 -> `_colRefMeta` :331): a grid cell's label is
   looked up by COLUMN NAME across every AD_Column of that name, not by the field's own column. `Status` also exists on AD_MigrationScript (List 53239) and MP_OT_Task (List 53407); that list wins, `PR` is not
   in it, the raw code shows. `DocKind` is unique, so it worked. Legacy resolves each cell through ITS OWN GridField's lookup (GridFieldVO AD_Reference_ID / AD_Reference_Value_ID, the AD_Field override
   winning; MLookupFactory.getLookup_List). Fix: `resolveFK(db, columnName, value, own)` takes the field's own `{ refId, valId }` (already on every field: ad_parser getFields `referenceId` /
   `referenceValueId`, the AD_Field override applied); when own is a List / Table / Search with a value, or a TableDir, ONLY that reference resolves the label (a value not in the own list shows raw, as legacy -
   never another table's label); without `own`, today's by-name lookup is unchanged (the callers that pass no field). The grid `fmt` passes it. The cache key carries the own reference.
3. **Found while witnessing L5 (2026-12-01), two GENERIC page defects, fixed in the generic layer (no table named):** (a) a zoom / `?record=` deep link to a record not yet synced (a LOCAL
   negative id, e.g. -12) quoted the id as text (`erp/idempiere.html _lit`: `/^[0-9]+$/`), `C_Invoice_ID='-12'` matched nothing, the window opened empty - fixed: `-?`. (b) A tab whose WhereClause
   READS ANOTHER TABLE (a subquery - ours, and any legacy tab of that shape) was read over the BASE only, both in the tab's SELECT and in the check that admits this session's created rows
   (`AdGridTab.admit`, §GT-ADMIT): a source row not yet synced was invisible to the subquery, so the tab showed "No records". Fixed as §VIEW-TIP already reads a VIEW tab: such a tab's SELECT
   goes through the ONE tip reader (`_tipDb()` -> `_sqlRows`, which shadows every session-written table it names), and its admit check runs inside `__crud.withTipQuery` (the same shadows).
   A WhereClause with no subquery reads exactly as before. Logged `§GT-TIPREAD tab= reason=subquery`.
4. **NOT in E2b** (said): a DisplayLogic hiding the tab for an org outside Malaysia (the country is not in the window context; the tab simply shows no row); the purchase side (Invoice (Vendor)): the
   received e-invoice's UUID / link still live in the drop's attachment note (§48.3) until E4 writes received e-invoices into LHDN_EInvoice; zoom from the tab to the register.
### 10.2 Claims (each names its issue; INCONCLUSIVE when nothing judged)
- **M11 TAB** (W-EINV-MONTH, Node, the real `ad_gridtab.js` over the staged dictionary): the tab row is on window 167, level 1, read-only, no insert; `AdGridTab.open` + `query` with the parent row's
  C_Invoice_ID return exactly the e-invoice that sale is in - M3's invoice -> its individual e-invoice; an M4 invoice -> the month's consolidated one; an unfiled invoice (M2's) -> 0 rows; no parent value
  -> `1 = 2` (0 rows). Mutant: the WhereClause dropped -> every e-invoice shows for every invoice (M11 FAIL).
- **W-REFRESOLVE-OWN** (`erp/tests/witness_refresolve_own.js`, Node, the real `ad_data.js` over ad_seed.db): DENOMINATOR = every active grid-displayed List field of an active tab in the dictionary (N from
  the seed, plus the plugin's Status field). For each: its own list's first value resolves to the OWN list's name (X of N). Names the defect: the count of those fields whose by-name lookup (no `own`)
  gives a different label or none must be > 0 on this seed (else the witness proves nothing - VACUOUS), and `Status = PR` on LHDN_EInvoice must give "Prepared". Mutant: `own` ignored -> X < N.
- **L5** (W-EINV-SHELL-LIVE, the REAL page, after L4): the Invoice (Customer) window opened on L4's sale has an "e-Invoice" tab; switching to it (no Save) shows ONE row, CONS-2026-11-11, Status
  "Prepared"; the register window's grid shows "Prepared", not `PR`; 0 page errors. The page's rows are NOT synced (local negative ids, the change log only) - the case 3(a)/(b) name.
### §10.3 E2b RESULT (2026-12-01, bim-ootb #3577, branch feat/einvoice-e2b-tab)
Built as §10.1. The tab: AD_Tab 9547003 on window 167, SeqNo 55, fields 9547401-9547427 (the register's 27 LHDN_EInvoice fields). Three generic page defects fixed (§10.1 part 2, part 3 a/b),
none naming a table. W-EINV-SHELL S7 (no host file names the plugin) caught the first draft's host comments citing this file - reworded to cite the witness.
Evidence (logs read): `witness_einv_month.js` -> `§EINV-MONTH verdict=PASS judged=34 failed=0` (M11 5/0: `where=(LHDN_EInvoice.LHDN_EInvoice_ID IN (SELECT ... Record_ID=<id>))` individual=[1] consolidated=[1]
unfiled=[] noParent=[]); `EINV_MUTANTS=1` -> `killed=6 of=6` (new MM6 WhereClause dropped -> M11 FAIL 3 of 5). `witness_refresolve_own.js` -> `§REFOWN verdict=PASS judged=5 denominator=708 ownResolved=708
byNameWrong=30` - the by-name lookup was wrong on 30 CORE grid List fields too (e.g. C_Recurring.FrequencyType D "Day" for legacy's "Daily", HR_Concept.Type C "File - Code or other" for "Concept"), a twin
L&F gain beyond e-invoice. `witness_einv_shell.js` 28/0. `witness_einv_shell_live.js` -> `§EINVL verdict=PASS judged=16 failed=0`: L5 the register shows "Prepared"; the Invoice window opened by
`?window=167&record=-12` (an UNSYNCED sale) lands (`§ZOOM ... rows=1 landed=true`, was `C_Invoice_ID='-12'` rows=0), the e-Invoice tab is read over the tip (`§GT-TIPREAD tab=e-Invoice ... reason=subquery`;
was `§GT-ADMIT ... admitted=0 rejected=1`) and shows `HQ CONS-2026-11-11 Invoice Y ... 42 0 42 Prepared`, saves=0.
Regressions: GridTab contract 265 PASS / 17 INC; tip readers 6/6 mutants; gen-tipread 8/0; POS sales 43/0 and POS live arms 18/0 (`red=none`; the run hit the 900 s cap after the last arm, it shared the
machine with the baselines); UDP4 330/330 + 62/62; plugin id bands 5/0; lifecycle 18/0. **Pre-existing, identical on origin/main (re-run there):** GridTab live GAP=4 (windows 205, 233, 297, 330:
"header left without save decision", MD-1) and `poc_refresolve_live.js` 9/16 (a stale POC: form expectations + a script-order page error). sw v1170.
**Next = E3a** (UBL 2.1 XML + LHDN JSON writer, byte-size splitting 300 KB / 5 MB) -> E3b (the portal's batch Excel, §0.6).

## §11 E3a SPEC — the writer: each prepared e-invoice as LHDN's UBL 2.1 XML + JSON, read back by the ONE reader (2026-12-01, written before code; Witness W-EINV-WRITE, `erp/tests/witness_einv_write.js`)
### 11.0 Facts read first (extract)
- **LHDN's own shape** = the SDK samples on disk (`erp/tests/myinvois_sdk_manifest.json`, 44 files, sha256): `1.0-Invoice-Consolidated-Sample.xml` writes the month as ONE line per receipt range
  ("Receipt 001 - 100"), InvoicedQuantity 1, CommodityClassification CLASS 004, buyer TIN EI00000000010, buyer BRN / SST / TTX "NA", address line "NA", phone / mail "NA"; SST / TTX of a seller
  not registered = "NA"; a line's tax = its own TaxTotal/TaxSubtotal (TaxableAmount, TaxAmount, Percent, TaxCategory ID = the LHDN tax type, TaxScheme OTH); the header TaxTotal has one TaxSubtotal per
  tax TYPE (no Percent). Version 1.1 samples add `UBLExtensions` + `Signature` (the taxpayer's own digital certificate); 1.0 samples carry none.
- **LHDN's template** (§0.6, sha256 4721bfe4…, the hidden code sheets = LHDN-issued code tables): DocumentTypeVersion lists 1.0, 1.1, 1.2, 1.3 ("1.3" for the SVDP programme); TaxTypes 01 Sales Tax,
  02 Service Tax, 03 Tourism Tax, 04 High-Value Goods Tax, 05 Sales Tax on Low Value Goods, 06 Not Applicable, E Exemption; StateCodes 00-17; ClassificationCodes 001-045; MSICSubCategoryCodes 1,176;
  UnitTypes 2,163; CountryCodes 253; ID types 'NRIC', 'BRN', 'PASSPORT', 'ARMY' (Documents!Supplier.IDType comment). Mandatory per the template's row 1: supplier TIN, name, ID type + no., MSIC,
  business activity, address line 0, city, state, country, contact number; SST no. "for SST-registrant", TTX no. "for TTX-registrant"; buyer the same less MSIC / activity; a line: classification,
  description, unit price, subtotal, tax amount, total excluding tax (quantity and unit OPTIONAL); a line tax: type, rate where a rate applies (a FRACTION in the Excel: 0.1 = 10 %), amount (0 for 06),
  exemption details when E, taxable amount (except 06).
- **What the books hold** (ad_seed.db): AD_OrgInfo.TaxID / Phone / EMail / C_Location_ID; C_BPartner.TaxID; C_BPartner_Location.Phone / C_Location_ID; C_Location Address1-3, City, Postal, C_Country
  (CountryCode, ISOCountryCodeAlpha3); C_Tax.Rate; C_InvoiceLine Line / QtyInvoiced / PriceActual / LineNetAmt / TaxAmt / IsDescription / C_Charge_ID / C_UOM_ID; C_UOM.X12DE355; C_InvoiceTax.
  **Not held** (legacy look-alikes mean something else: DUNS, NAICS, M_Product.Classification, C_Tax.TaxIndicator): the seller's MSIC, business activity, ID type + no. (BRN), SST / TTX no.; the
  buyer's ID type + no., SST no.; a location's LHDN state code (the demo books have NO Malaysian C_Region); a tax rate's LHDN tax type and exemption details; a product's LHDN classification.
### 11.1 OWNER DECISION 2026-12-01 — where the user types those facts
Asked: *"LHDN's e-invoice needs facts the books don't hold … Where should the user type them once?"* Owner chose **"New plugin fields (Recommended)"**: *"The plugin adds its own fields to existing
windows: Organization (MSIC, activity, BRN, SST/TTX no.), Tax Rate (LHDN tax type), Product (LHDN classification, with an org default). Same way BIM Document adds fields to Project Task. Legacy fields keep
their meaning; the writer refuses a document with a missing fact and names it."*
### 11.2 Parts
1. **The fields (dictionary rows + physical columns, the BIM Document pattern `bim_document.mjs ensureTaskDateColumns`: AD_Column IsSyncDatabase Y, `ALTER TABLE ADD COLUMN` when absent, at activation).**
   Prefix `LHDN_` (never clashes with a core column). Organization Info (AD_OrgInfo, tab 170): LHDN_IDType (List), LHDN_IDNo, LHDN_MSIC, LHDN_BusinessActivity, LHDN_SSTNo, LHDN_TTXNo,
   LHDN_StateCode (List), LHDN_Classification (List, the org's default for a line whose product has none, or a charge). Business Partner (C_BPartner, tab 220): LHDN_IDType, LHDN_IDNo, LHDN_SSTNo.
   Location (C_BPartner_Location, tab 222): LHDN_StateCode. Tax Rate (C_Tax, tab 174): LHDN_TaxType (List), LHDN_TaxExemption (the "details of tax exemption" LHDN requires for type E). Product
   (M_Product, tab 180): LHDN_Classification. The five tables join the bundle's trigger tables, so opening any of these windows wakes the bundle and makes the columns BEFORE the tab reads. Stop removes
   the fields; the typed values stay (as the e-invoice rows do).
2. **The code tables as DATA:** `erp/einvoice/my/lhdn_codes.json`, generated by `erp/einvoice/my/build_lhdn_codes.mjs <template.xlsx>` from LHDN's template (refused unless its sha256 is §0.6's), each list
   with its source sheet. The bundle reads it (as it reads lhdn_rules.json) for its List references; MSIC / unit / country codes are checked by the writer, not offered as lists.
   `lhdn_rules.json` gains `consolidatedBuyer` (name "General Public", ID / address / phone "NA") — FAQ Q32 (§0.6) is LHDN's guidance; the SDK sample's "Consolidated Buyers" is a sample's text.
3. **Prepare (the ONE document model; E3b's Excel renders the SAME object):** `erp/einvoice/my/lhdn_doc.mjs prepare(q, einvId, ctx)` (`q` = the books' read, `ctx` = { rules, codes, now }) ->
   `{ ok: true, doc }` or `{ ok: false, missing: [{ fact, where }] }` - EVERY missing mandatory fact named with the window and field to type it; nothing is guessed, nothing written.
   Header: number = LHDN_EInvoice.DocumentNo, type 01, version **1.0**, issue date + time = `now` in UTC (the moment the document is made, "IssuanceDateTime ... UTC"), currency = C_Currency.ISO_Code
   (a non-MYR document is refused in E3a: the exchange rate is "mandatory, where applicable" and E3a does not convert - said). Supplier: AD_Org.Name, AD_OrgInfo facts, its location (state = the
   org's LHDN_StateCode; country = ISOCountryCodeAlpha3). Buyer, individual: the partner + the invoice's bill location (state = the location's LHDN_StateCode; outside Malaysia LHDN's code 17
   "Not Applicable"), phone = the location's Phone. Buyer, consolidated: rules.consolidatedBuyer + rules.generalPublicTin.
   Lines, individual: each C_InvoiceLine (IsDescription N): classification = the product's LHDN_Classification, else the org's; description = the product's / charge's name, else the line's
   Description; quantity, unit price = PriceActual, subtotal = LineNetAmt; unit = C_UOM.X12DE355 only when it is in LHDN's unit list (optional - never mapped by guess); tax = the line's C_Tax:
   type LHDN_TaxType, rate C_Tax.Rate, amount C_InvoiceLine.TaxAmt, taxable = LineNetAmt (0 for 06), exemption details for E. Lines, consolidated: the sources' receipt numbers in CONTINUOUS chains
   (einv_month.chains, S §3.6.3(b)), ONE line per chain: "Receipt <first> - <last>" (one receipt: "Receipt <no>"), quantity 1, unit price = subtotal = the chain's sum of TotalLines, classification
   rules.consolidatedClassification, tax rows = the chain's C_InvoiceTax grouped by (LHDN tax type, rate). Header tax = the lines' tax rows grouped by type; totals: excluding = Σ subtotals,
   tax = Σ tax, including = payable = excluding + tax - and they must equal the books (LHDN_EInvoice.TotalLines / GrandTotal, which E2 summed from C_Invoice), else refused "totals disagree".
   All arithmetic in `erp/bigdecimal.js` (decimal strings in, decimal strings out; no Number on money).
4. **The writers** `erp/einvoice/my/lhdn_ubl.mjs`: `tree(doc)` -> the UBL 2.1 tree in the 1.0 samples' element order; `xml(tree)`; `json(tree)` (LHDN's JSON form `{ _D, _A, _B, Invoice: [...] }`).
   **Version 1.0, unsigned:** 1.1+ carries the taxpayer's digital signature (its own certificate), which belongs to the API transport (E7, disabled until a sponsor); the portal route (E3b) carries no
   UBL at all. Whether LHDN's API still ACCEPTS 1.0 is not checked here (no LHDN call without a sponsor) - E7's question, added to §5.
5. **Split** `split(docs, rules)`: a document over maxEinvoiceKB is refused by name; the rest in groups of at most maxDocsPerSubmission documents and maxSubmissionMB bytes (S §3.6.4), measured on
   the bytes written. `§EINV-COST docs= files= bytes= ms= heapMB=` at the end.
6. **The ONE reader extended, additive (pdf/invoice_xml.js, null when absent, existing fields unchanged):** `issueTime`; per party `regionCode` (PostalAddress/CountrySubentityCode), `ids`
   [{scheme, id}] (every PartyIdentification: TIN, BRN, NRIC, SST, TTX ...), `industry` { code, name } (IndustryClassificationCode); per line `classifications` [{ list, code }], `taxAmount` (the line's
   TaxTotal/TaxAmount), `taxes` [{ category, rate, basis, amount, exemption }] (EVERY line TaxSubtotal), `origin`. W-MYINVOIS and W-XML-DROP stay green.
7. **No user interface in E3a** (said): the first file a user saves is E3b's batch Excel; the XML / JSON feed E4's matching and E7's transport.
### 11.3 Claims (W-EINV-WRITE, Node, the real model layer + the bundle woken as the page does; each names its issue; INCONCLUSIVE when nothing judged)
- W1 CODES: lhdn_codes.json equals the template's hidden sheets row for row (template by sha256; absent -> INCONCLUSIVE), each list names its sheet.
- W2 FIELDS: after Start the fields are rows of tabs 170 / 220 / 222 / 174 / 180; after the first activity the physical columns exist; values typed through the books' own saves read back; after Stop
  the fields are gone and the values stay.
- W3 MISSING: a consolidated month and an individual invoice with NO fact typed -> refused; `missing` = exactly the facts of §11.0 not held, each with its window / field; nothing written.
- W4 INDIVIDUAL: facts typed (books' saves), a TaxID buyer's invoice with 2 lines (an 8 % service-tax product and an exempt one) -> XML and JSON; the reader's read equals `doc` on EVERY field
  (header, both parties incl. ids / state / MSIC, each line incl. classification and tax rows, header taxes, totals); totals = the books by an independent SQL (C_Invoice, C_InvoiceTax).
- W5 CONSOLIDATED: a month of five no-TaxID sales whose numbers break once -> 2 lines "Receipt a - b", class 004, buyer General Public / EI00000000010 / NA; totals = Σ sources = the e-invoice row.
- W6 XML == JSON: the reader gives the same invoice for both forms of each document.
- W7 SHAPE: every element path the writer emits occurs in LHDN's 1.0 SDK samples (samples by sha256; absent -> INCONCLUSIVE); no `UBLExtensions` / `Signature`.
- W8 SPLIT: 101 small documents -> groups of 100 + 1; a document over 300 KB refused by name; a group over 5 MB cut by bytes.
- W9 DECIMALS: amounts are written as the books' decimals (no float artefact): an 8 % tax on 0.10 x 3 and on 1,234.565 rounds as the books' C_InvoiceLine.TaxAmt.
- **Mutants (EINV_MUTANTS=1):** a line dropped -> W4 · the tax type not written -> W4 · the supplier TIN not written -> W4 · the chain break ignored -> W5 · the missing check bypassed -> W3 · a
  Signature element emitted -> W7.
- **L6** (W-EINV-SHELL-LIVE, the REAL page, added while building - the owner's decision is fields a user SEES): the window Organization, tab Organization Info, shows the plugin's fields by name
  ("LHDN MSIC Code", "LHDN State", ...) in its form, and the Tax Rate window's form shows "LHDN Tax Type"; 0 page errors.
- Kept green: W-EINV-SHELL, W-EINV-MONTH, W-EINV-SHELL-LIVE, W-MYINVOIS, W-XML-DROP, W-PLUGIN-ID-BANDS, W-PLUGIN-LIFECYCLE.
### §11.4 E3a RESULT (2026-12-01, bim-ootb #3578, branch feat/einvoice-e3a-writer)
Built as §11.2, with these differences found while witnessing: (a) LHDN writes `TaxExemptionReason` on a LINE only (all ten 1.0 samples that carry one) - the header TaxSubtotal now carries the type alone
(W7 caught the first draft); the document model keeps the header exemption for E3b's optional DocumentTotalTax column. (b) LHDN's MSIC sheet has ONE row without a code ("Manufacture of non-metallic
mineral products n.e.c.") - recorded in `lhdn_codes.json msic.blankInTemplate`, never given a code (1,175 codes). (c) The plugin reads `lhdn_codes.json` (46 KB, precached) when the bundle is LOADED,
because its four dictionary lists are LHDN's data - so a Start now reads one data file (still no table, no activation). (d) A missing fact is named once however many receipts lack it.
(e) The month witness's mutant mirror needed the codes file (its children crashed -> 0 of 6 until fixed). (f) The ERP CACHE_VERSION is the manifest tool's (`scripts/bump.js`), not a hand edit: a hand
bump broke C8 / C10 / C17 and was reverted; the press found no `?v=`-coded file changed.
Evidence (logs read): `witness_einv_write.js` -> `§EINV-WRITE verdict=PASS judged=37 failed=0`: W1 11 code lists = the template; W2 15 field rows on tabs 170 / 220 / 222 / 174 / 180, physical 0 -> 15 at
activation, values typed by the books' saves read back, Stop removes the rows and keeps the values; W3 nothing typed -> consolidated refused with exactly 7 facts, individual with exactly 13, each with its
window / field, nothing written; W4 Joe Block's invoice (8 % service tax + exempt line) round-trips XML and JSON on 86 fields with 0 diffs, totals = C_Invoice / C_InvoiceTax by SQL; W5 receipts
100002-100004 and 100006-100007 (100005 went to the US org) -> 2 lines "Receipt 100002 - 100004" / "Receipt 100006 - 100007", class 004, General Public / EI00000000010 / NA, totals 371.00 / 400.68 =
the five C_Invoice = the e-invoice row; W6 XML == JSON; W7 79 and 82 element paths, all inside LHDN's 11 1.0 samples (145 paths), no Signature; W8 101 -> 100 + 1, 300 KB + 1 refused by name, 20 x 300 KB ->
17 + 3; W9 line tax = C_InvoiceLine.TaxAmt (0.02, 98.77), 17 money values all 2-decimal. `EINV_MUTANTS=1` -> `killed=6 of=6`. `witness_einv_shell_live.js` -> `§EINVL verdict=PASS judged=19 failed=0`
incl. L6: Organization > Organization Info shows the 8 LHDN fields by name, Tax Rate the 2, 0 page errors. Kept green: W-EINV-MONTH 34/0 + 6/6, W-EINV-SHELL 28/0, W-MYINVOIS 18/0, W-XML-DROP 81/0,
W-REFRESOLVE-OWN 5/0, plugin id bands 5/0, lifecycle 18/0, sw precache audit 326/326; manifest round-trip 52/53 (C9, identical on origin/main locally).
**Asked by a peer session the same day (the micro user, §9.4):** the hidden-engine "Complete and file" must offer a one-time "your LHDN facts" step on the drop page (or show prepare()'s refusal list in
plain words) - a user who never opens the ERP windows would otherwise stop at the refusal. To be specced in that slice; nothing in E3a changes for it.
**Next = E3b** (the portal's batch Excel, §0.6) rendered from `prepare()`'s doc.
## §11.5 E3a-2 SPEC — prepare() from a PLAIN facts object; the books are one adapter (2026-12-01, written before code; Witness W-EINV-WRITE W10)
**Owner direction, relayed by the E1/E2 session (bim-compiler-61) the same day, verbatim:** *"keeps things loosely coupled but tightly cohesive ... lazily load e-invoice handling ... drop and forget
kind of thing that can grow"* - so the PDF page can make an e-invoice WITHOUT the ERP (its own marks + "My LHDN details" kept in the browser), from the same code.
**Measured on E3a as merged (#3578):** the writers (`lhdn_ubl.mjs`) already take only the prepared document and import nothing; `lhdn_doc.prepare(q, einvId, ctx)` runs SQL itself, and its refusal is
free text naming ERP windows; its BigDecimal loader (`await import('module')`) fails in a browser that has not loaded `bigdecimal.js`.
1. **`prepare(facts, { rules, codes, now })` is PURE**: no SQL, no model layer, no window name. `facts` = { number, kind, consolidated, period { from, to } | null, currency, seller { name, tin, idType,
   idNo, sst, ttx, msic, activity, phone, email, address { lines[], city, postal, state, countryIso2, country (alpha-3) } }, buyer (the same; null for a consolidated document - the rules make it),
   lines[] (individual: { id, description, qty, price, subtotal, unit, classification, tax { name, type, rate, amount, exemption } }) | receipts[] (consolidated: { no, subtotal, taxes[{ name, type,
   rate, taxable, amount, exemption }] }), books { excl, incl } | null (the totals the source already holds, checked) }. A blank is null; nothing is defaulted by the adapter - every rule (NA for no
   SST, state 17 outside Malaysia, the unit kept only when LHDN lists it, the chains, the consolidated buyer) stays in prepare().
2. **The refusal is STRUCTURED:** `{ ok: false, missing: [{ fact, label }] }` - `fact` a stable key (`seller.msic`, `buyer.idNo`, `tax:<name>.type`, `line:<description>.classification` ...), `label` the
   plain words ("Your business activity code (MSIC)"). Each source adds where to type it: the ERP adapter adds `erp: { window, field }` from ONE map keyed by fact; the PDF page will ask inline.
3. **The books adapter** `erp/einvoice/my/lhdn_facts_books.mjs`: `factsFromBooks(q, einvId)` (SQL reads only, no judgement) + `whereInErp(missing)` (the map). `prepareFromBooks(q, einvId, ctx)` =
   both, so the ERP path stays one call.
4. **Browser-safe imports:** `lhdn_doc.mjs` and the writers import only `../einv_month.mjs` and `../../bigdecimal.js` (in a browser by `import()`, which sets `self.BigDecimal`; in Node by
   `createRequire`). No model_layer / ws_kernel / crud / window global.
5. **W10 PURE (new arm of W-EINV-WRITE):** (a) the books adapter's facts for the individual sale equal a HAND-BUILT facts literal in the witness (field for field, the database ids aside); (b) a bare Node
   child imports ONLY lhdn_doc + lhdn_ubl, prepares the hand-built facts, and writes XML / JSON byte-identical to the ERP path's; (c) the child's loaded modules contain no ERP engine (model_layer,
   ws_kernel, crud_*, plugin_registry, ad_*); (d) the import specifiers of lhdn_doc / lhdn_ubl / einv_month are inside { ../einv_month.mjs, ../../bigdecimal.js, module }. Mutant: a planted
   `import '../../ws_kernel.js'` in lhdn_doc -> W10 FAIL. W3 keeps its 7 / 13 facts, now as keys + labels, each with an `erp` place from the adapter.
### §11.6 E3a-2 RESULT (2026-12-01, bim-ootb #3579, branch feat/einvoice-e3a2-facts)
Built as §11.5. `prepare(facts, ctx)` is pure; `lhdn_facts_books.mjs` is the books adapter (`factsFromBooks`, `whereInErp`, `prepareFromBooks`); refusals are `{ fact, label }` + the adapter's
`erp: { window, tab, field }`. Evidence (logs read): `witness_einv_write.js` -> `§EINV-WRITE verdict=PASS judged=42 failed=0`; W3 now names keys (consolidated: seller.idType, seller.idNo, seller.phone,
seller.address.state, seller.msic, seller.activity, tax:W-EINV Service Tax 8%.type; individual: those six + buyer.idType, buyer.idNo, buyer.phone, two line classifications, two tax types), each with a label
and an ERP place; W10: the adapter's facts = the hand-built literal (64 fields); `§EINV-WRITE-PURE child ok=true modules=["bigdecimal.js"] xmlSame=true jsonSame=true`; `§EINV-WRITE-PURE browser ok=true
xmlSame=true jsonSame=true erpGlobals=[] pageErrors=0` (a blank page of this tree); imports inside { ../einv_month.mjs, ../../bigdecimal.js, module }. `EINV_MUTANTS=1` -> `killed=7 of=7` (MW7 a planted
ws_kernel import -> W10 FAIL 2 of 4). Kept green: W-EINV-MONTH 34/0 + 6/6, W-EINV-SHELL 28/0, sw precache audit 326/326, manifest round-trip 52/53 (C9 local-only, identical on origin/main).
**For the PDF page's own e-invoice mode (to be specced with the owner, bim-compiler-61):** it needs only `lhdn_doc.mjs` + `lhdn_ubl.mjs` (+ `einv_month.mjs`, `bigdecimal.js`, `lhdn_rules.json`,
`lhdn_codes.json`), a facts adapter of its own, and the `label`s of a refusal to ask the user inline.

## §12 "e-Invois Mudah" — the door for small businesses, ERP-less to the user (owner direction 2026-12-01; SPEC OUTLINE, research + slice specs continue in the next session)
Owner, verbatim, in order: *"My intent of PDF drop is to make life easy while editing up to docs with ERP on the back silently lazily ... i am concerned of the small simple non ERP users that has
to process or issue such."* · *"My vision is to be 'ERP-less' kinda paradox as i am an ERP maker, but i care for the man on the street, not to be charged, or struggle with this new legality."* ·
*"keeps things loosely coupled but tightly cohesive. I want to keep the killer PDF simplest, non hassle as well as lazily load e-invoice handling ... drop and forget kind of thing that can grow and
extend as needed."* · *"a minimalist app without charge that can also offer CtxHelp in Bahasa Malaysia when Malaysia locale selected"* · *"I am native. U need not put any caveat."* ·
*"i agree with a different doorway to this reusing where we can."* · *"How do small businesses really operate? Via their mobile QR code payment system? ... That can be a viral killer."*
### 12.1 Principles (agreed in discussion 2026-12-01)
1. **A job-named doorway, not the PDF editor.** A small page of its own (working name **"e-Invois Mudah"**, address e.g. `/einvois`; owner may rename), Bahasa Malaysia first when the Malaysia locale is
   chosen. The PDF editor STAYS its own simplest product (no e-invoice screens inside it; at most a link "Ada e-invois? Semak di sini"). The PDF engine is reused INSIDE the doorway.
2. **ERP-less to the user, the same core underneath.** The doorway feeds the PURE core built by E3a-2 (§11.5-§11.6, bim-ootb #3579): `erp/einvoice/my/lhdn_doc.mjs` (prepare(facts)),
   `lhdn_ubl.mjs`, `einv_month.mjs`, `erp/bigdecimal.js` (import() sets self.BigDecimal), `lhdn_rules.json`, `lhdn_codes.json`, and E3b's batch Excel writer (pure, next). The doorway brings ONLY
   its own facts adapter (its sources -> the facts object). The Kernel ERP is an optional upgrade ("send to my books"), never the entry. §9.4's guard holds: one record shape, one filing rule.
3. **Lazy, zero cost when unused**: nothing e-invoice loads until a dropped/shared/scanned file is an e-invoice, the user opens the doorway, or saved "Maklumat LHDN saya" exist (bytes logged).
4. **Drop and forget**: the page decides from the input what it is and offers ONE next step; a form only for a MISSING fact, asked in plain words (the core's refusal labels, §11.5 part 2).
5. **Sends nothing** but what the user uploads with their OWN MyInvois login (or, later, submits through LHDN's API with their OWN credentials). Measured, not claimed. MIT, no account, offline.
6. **Bahasa Malaysia help at each step** (owner is native: no translation caveat), LHDN's own terms (e-Invois, TIN, MSIC), each help text citing its LHDN section. NOT the ERP's ms_MY help pack
   (parts are English or Indonesian, e.g. "akunting", "debet").
### 12.2 The market it enters (web scan 2026-12-01; re-verify before any claim)
LHDN, free: the **MyInvois Portal** (form + batch upload), the **MyInvois app** (Oct 2024, iOS/Android/Huawei), **MyInvois e-POS** (free POS for MSMEs up to RM5m: sales, accounting, stock;
issues the e-invoice on the buyer's request; needs internet). Private: Xero, QuickBooks, Shopify add-ons (envoice free to 50 docs/month; BizCare from US$15/month), the local packages of §0.4.
Pain points reported: knowing what applies (KPMG Oct 2026 "knowledge gap"; rules moved: RM3m exemption Aug 2026), getting buyers' correct TIN, rejections from data errors (a vendor's ~1/3 figure,
UNVERIFIED), portal access and file-size limits at launch, and RETYPING every sale into LHDN's screens.
**Where ours must win, or not bother:** no retyping (from the user's own invoice / Excel / payment export / a scan); the user's OWN PDF back with LHDN's QR; a PRE-CHECK before upload (the core's
refusal list in BM) so the common rejections never reach LHDN; "Perlu ke saya?" first; receiving + checking in the same place; offline, data on the device. NOT another POS: where e-POS fits
the user better, "Perlu ke saya?" says so (honesty is the trust).
### 12.3 How they take money, and the payment-export route
DuitNow QR: over 3 million acceptance points; 267,780 new MSME points in 2025; QR transactions doubled to 3 billion in 2025 (PayNet press release 2026-04-23). Also cash, bank transfer, WhatsApp
orders, marketplaces (Shopee runs its own e-invoicing). **The route:** "drop last month's payment export -> LHDN's monthly consolidated file" (for the RM3-5m group in the relaxation, §0.1).
**Bounds (said before any build):** (a) NO merchant API found (PayNet's DuitNow reconciliation report is for participants, not merchants): read the EXPORT a bank / e-wallet merchant app gives,
one small template per provider = DATA; (b) payments are not sales (refunds, personal transfers, deposits; cash absent) -> the user sees and unticks lines, never fully automatic; (c) payments
carry no tax breakdown (fine for a non-SST seller: tax type "not applicable"; else one more step); (d) **we only READ exports, we never process payments** (a payment service is BNM-licensed
territory); (e) it serves the RM3-5m group, not the exempt micro majority. **OWNER INPUT NEEDED:** real monthly export files from 1-2 merchant accounts (a bank's DuitNow QR merchant app, TNG).
### 12.4 The counter scan — LHDN's taxpayer QR, READ FROM LHDN'S OWN SDK PAGE (2026-12-01)
Buyers generate a taxpayer QR from their MyInvois profile (portal / app); LHDN's app scans it (third-party guides; menu labels vary). The SDK page `sdk.myinvois.hasil.gov.my/einvoicingapi/11-qr-code/`
states: the QR holds **only a Base64 string of an opaque id** (example `NGUxYmM5MDct...` -> `4e1bc907-25b7-45b1-9620-2d671a6f9cae`); the details come from an **AUTHENTICATED** call
`GET /api/v1.0/taxpayers/qrcodeinfo/{qrCodeText}` (standard e-Invoice API headers = the caller's OWN client credentials; 60 requests/minute per client ID recommended) returning tin, name, idType,
idNumber, sst, email, contactNumber, ttx, businessActivityDescriptionBM/EN, msic, addressLine0-2, postalZone, city, state, country, generatedTimestamp; 404 "QR Code Not Found".
**Consequences:** (1) the counter scan CANNOT be offline from LHDN's QR: it needs the seller's own API credentials (E7) and a browser -> LHDN call - **SPIKE FIRST: does LHDN's API accept calls
from a web page (CORS)?** If not, the doorway cannot make the call without a relay, and a relay is a middleman (against principle 5) unless it is the user's own. (2) The same API fills "Maklumat LHDN
saya" from the user's OWN QR (scan once, every seller fact filled: MSIC, BRN, address...). (3) Fallback without API: our own "Kad e-Invois" QR carrying the buyer's details in clear text (offline,
phone to phone, no server) - NOT official; only if the owner wants it; must never imitate LHDN's QR.
### 12.5 The page
"Perlu ke saya?" (three turnover / related-company questions -> LHDN's rule, cited; not tax advice) · **Semak e-Invois** (drop / share a received e-invoice: real? who, how much, the verify link;
kept) · **Buat e-Invois** from: the counter scan (§12.4) · my payment export (§12.3) · my Excel · my PDF · a quick form (exact; makes a PDF with the data inside) -> the pre-check -> LHDN's file ->
the user uploads with their own login -> drop LHDN's answer back -> their OWN PDF with LHDN's QR · **Fail bulanan** (only if the user chose monthly) · three lists kept in the browser: **Diterima /
Untuk difailkan / Sah** (Received / To file / Valid) · "Simpan folder e-Invois saya" (save + restore one file; browser storage can be wiped) · a reminder on opening: "last month's file is due by the 7th".
### 12.6 Slices (each: its own spec section first, then code + witness; order = owner's priorities as discussed)
| # | Slice | Needs |
|---|---|---|
| D0 | "Perlu ke saya?" + the BM/EN context-help texts of the doorway | §0 only; can start now |
| D1 | Semak e-Invois: detect + receive + the three lists' Received + lazy loading measured | the existing reader (pdf/door_xml.js, invoice_xml.js, code_scan.js) |
| D2 | Maklumat LHDN saya + Untuk difailkan + pre-check + LHDN's file | §11.5 core + E3b |
| D3 | LHDN's answer back + QR on the user's own PDF | E4 + E5 shared parts |
| D4 | Fail bulanan + reminder + save / restore the folder | D2 |
| D5 | the quick form (invoice maker) | D2 |
| D6 | payment export -> monthly file (per-provider templates as data) | D4 + the owner's sample exports |
| S1 | SPIKE: LHDN API from the browser (CORS) with the user's own credentials; then the counter scan + "scan my own QR" | owner's sandbox credentials (E7) |
| D7 | "send to my books" (the Kernel ERP, the existing drop) | D2 |
Witness ideas (each slice names its own): plain PDF editing fetches 0 e-invoice bytes; the doorway with NO ERP produces the ERP path's bytes for the same facts (W10 pattern); 0 requests to any host
but the site (and LHDN only in S1, with the user's own credentials); the lists survive a reload; save -> restore = the same folder; every BM help text cites its LHDN section.
### 12.7 Open for the owner
Name + address of the doorway · real merchant payment exports (§12.3) · sandbox API credentials for S1 · whether a non-LHDN "Kad e-Invois" fallback is wanted (§12.4 (3)) · the PDF editor's link to the doorway.

### 12.8 Research, 2026-12-01 (this session took §12 over from bim-compiler-61) — read from LHDN's own documents, re-downloaded
Sources re-read with `pdftotext -layout` (not committed): G v4.8 (sha256 af55b6a7…), S v4.7 (98b21c60…), MyInvois Portal FAQ (7e9b1bae…).
1. **Who must issue** (G §1.5 Table 1.1, verbatim bands): > RM100m 1 Aug 2024 · > RM25m-100m 1 Jan 2025 · > RM5m-25m 1 Jul 2025 · up to RM5m 1 Jan 2026. The turnover is FY2022's audited statement
   of comprehensive income, else the YA2022 tax return, pro-rated to 12 months when the accounting year changed; "any changes ... in subsequent years will not change the taxpayer's obligations"
   (G §1.5). New businesses: 2023-2025 with ≥ RM3m -> 1 Jul 2026; from 2026 -> 1 Jul 2026 or commencement; first year expected < RM3m -> 1 January of the second year after the year it reached RM3m.
2. **Exempt** (G §1.6.1): (a) foreign diplomatic office; (b) an individual not conducting business; (c)/(d) statutory bodies, international organisations (limited, before 1 Jul 2025); **(e) turnover
   or revenue < RM3,000,000** - for every category (G §1.6.10) EXCEPT a taxpayer with a non-individual shareholder, a holding company, or a related company / joint venture of ≥ RM3m. Suppliers TO
   exempt persons still issue (G §1.6.3); an exempt person MAY issue voluntarily (G §1.6.6); not required at all for employment income, pension, alimony, some dividends, zakat, listed securities,
   some share disposals, donations (G §1.6.7).
3. **GAP, said, never guessed:** G v4.8 does NOT say which year's turnover the RM3m exemption (§1.6.1(e)) is measured on. Under the earlier RM1m rule LHDN's general e-Invoice FAQ
   (hasil.gov.my/wp-content/uploads/lhdnm-e-invoice-general-faqs.pdf, found by a web search) used YA2022; trade press (VATupdate) reports no transitional guidance for RM1m-RM3m firms already issuing.
   The doorway shows both texts and says "sahkan dengan LHDN (HASiL Care) atau ejen cukai anda" - it never decides that point.
4. **Relaxation** (S §16, Table 16.1): up to RM5m (1 Jan 2026 AND 1 Jul 2026 groups) until **31 Dec 2027**; meanwhile (S §16.2) consolidate ALL transactions (incl. Table 3.6), consolidated self-billed,
   any description, and NO individual e-invoice even when the buyer asks; no prosecution under ITA s.120 when (a)/(b) are kept (S §16.3).
5. **The validated e-invoice's QR** = the validation link "used to validate the existence and status of the e-Invoice via MyInvois Portal" (G §2.3.5, §2.4.4); its form `{envbaseurl}/{uuid}/share/{longId}`
   (SDK FAQ + Get Document) is ALREADY recognised by `pdf/code_formats.js` (bim-ootb, W-MYINVOIS) with the production / sandbox hosts.
6. **CORS (S1): no public answer.** Searches (LHDN SDK, developer forums) found no statement and no report either way; only a request to LHDN's host can settle it - see §12.11.
7. Already built and reusable for the doorway (bim-ootb): `pdf/code_scan.js` (QR / barcodes in a PDF, lazy decoder), `pdf/code_formats.js` (the MyInvois link -> uuid, longId, portal + "Verify on the
   MyInvois portal"), `pdf/invoice_xml.js` + `pdf/door_xml.js` (UBL / LHDN JSON / Get Document answer, sums judged), the pure core (§11.5). D0 needs none of them.

### 12.9 D0 SPEC — "Perlu ke saya?" (do I have to?) + the doorway's BM / EN help (2026-12-01, written before code; Witness W-EINV-PERLU, `einvois/tests/witness_einv_perlu.js`)
1. **The page** `einvois/index.html` (working address; the owner names it, §12.7): Bahasa Malaysia first (browser locale ms / `?lang=ms`, a BM | EN switch), no account, no request to any host but the
   site, nothing of the ERP or the PDF editor loaded. D0 shows ONLY "Perlu ke saya?" and the help; later slices add their cards.
2. **The rule as DATA**: `lhdn_rules.json` gains `phases` (G §1.5 Table 1.1, each row: from / up to, date, src), `newBusiness` (the three G §1.5 rules), `exemptions` (G §1.6.1 (a)-(e), §1.6.10 (a)-(c),
   §1.6.6, §1.6.7), reusing `exemptBelow`, `relaxationUpTo`, `relaxationUntil`. One pure function `einvois/perlu.mjs perlu(answers, rules)` -> `{ outcome, date, relaxedUntil, cites[], gaps[] }`, no clock
   (today is an input).
3. **The questions (each with its help text and the section it cites):** Q1 "Adakah anda menjalankan perniagaan?" (G §1.6.1(b)) · Q2 "Bila perniagaan bermula?" (before 2023 / 2023-2025 / 2026 or
   later; G §1.5) · Q3 "Jualan / hasil tahunan" in G's bands, with the basis (FY2022 audited, else YA2022 return) shown for a business before 2023 · Q4 "Ada pemegang saham bukan individu, syarikat induk,
   syarikat berkaitan atau usaha sama dengan hasil RM3 juta atau lebih?" (G §1.6.10). Answers only from the choices: nothing typed, nothing stored unless the user chooses "Ingat jawapan saya".
4. **Outcomes (each states its rule and cites it; none is tax advice, said once on the page, §0.4):** TIDAK_WAJIB (exempt: §1.6.1(b) or (e)) + "anda boleh secara sukarela" (§1.6.6) + "anda tetap
   MENERIMA e-invois daripada pembekal" (§1.5, §1.6.3) + the gap of §12.8 (3) whenever (e) decided it · WAJIB_RELAKSASI (up to RM5m: required from its date; until 31 Dec 2027 one consolidated
   e-invoice a month is enough, S §16.2) + the next step "Fail bulanan" (D4; disabled until built, said) · WAJIB (> RM5m: from its phase date; relaxation over; a sale above RM10,000 or a Table 3.6
   activity gets its own e-invoice, S §3.7) + an honest pointer: LHDN's free MyInvois Portal / app / e-POS may suit better (§12.2) · BARU (new business: the G §1.5 date rule, computed from Q2 + Q3).
5. **Help texts as DATA** `einvois/help_ms.json` + `help_en.json`: one entry per question / outcome, `{ id, text, src }`, `src` = a section of G / S that exists. Written in BM by this session from LHDN's
   own BM terms (e-Invois, TIN, MSIC, hasil); NOT the ERP's ms_MY pack (§12.1 (6)).
6. **Witness W-EINV-PERLU** (Node + one Playwright page): P1 every one of the 2 x 3 x 5 x 2 = 60 answer combinations gets the outcome of an ORACLE table written in the witness from G / S text (each
   case quoting its sentence), 60 of 60; P2 the RM boundaries: RM2,999,999 -> exempt, RM3,000,000 -> not exempt (G "less than RM3,000,000"), RM5,000,000 -> relaxation (S "up to RM5 million"),
   RM5,000,001 -> not; P3 Q4 = yes overrides the exemption (§1.6.10); P4 every help / outcome text has a `src` that occurs in the guideline text (G / S downloaded by URL + sha256; absent ->
   INCONCLUSIVE) and the BM file has no word of a blacklist taken from §12.1 (6) ("akunting", "debet"); P5 the page in a browser: BM by default under `ms`, 0 requests to any other host, 0 bytes of
   `erp/` or the PDF editor fetched (bytes logged), 0 page errors. Mutants: Q4 ignored -> P3; "less than" read as "up to" -> P2; the relaxation date ignored -> P1.

### 12.10 D1 SPEC — "Semak e-Invois" (check a received e-invoice) + the Received list (2026-12-01, written before code; Witness W-EINV-SEMAK, `einvois/tests/witness_einv_semak.js`)
1. **In:** a file dropped / picked / shared to the page: a PDF (its QR codes by `pdf/code_scan.js`, its embedded XML by `invoice_xml.find`), a MyInvois XML / JSON, or the SDK's Get Document answer. All
   readers are LAZY: imported on the first file, never at page load (bytes logged `§EINVOIS-LAZY before= after=`).
2. **What it shows (BM / EN), only what the file holds:** seller (name, TIN), buyer, date, total, tax, the UUID, LHDN's status when the file is a Get Document answer, and "Sahkan di portal MyInvois"
   = the link rebuilt by `code_formats.js` (the user's click opens LHDN; the page calls nothing). Offline checks it CAN make, each named: the sums hold (`door_xml.js`, as the ERP drop); the QR's UUID equals
   the document's UUID when both are present; the document type (an invoice, a credit note ...). It never says "valid" on its own: validity is LHDN's, behind the link. A file that is not an e-invoice:
   "Ini bukan e-invois" + why (the reader's own words).
3. **Kept:** the list **Diterima** (Received) in the browser (IndexedDB: the file's bytes + the read facts + when), survives a reload; delete one; no upload. The other two lists arrive with D2 / D3.
4. **Witness W-EINV-SEMAK** (Playwright on the real page, made files from `erp/tests/myinvois_fixture.js`, LHDN's samples by manifest): S1 a made MyInvois XML -> the card's fields equal the fixture's
   (seller, buyer TIN, total, tax, date); S2 the same as JSON -> the same card; S3 a PDF carrying the made XML + a QR of a made validation link -> the same card + the link + "QR = dokumen" (UUID equal);
   S4 a Get Document answer with status Valid / Cancelled -> the status shown in words; S5 a plain PDF -> "Ini bukan e-invois"; S6 reload -> the Received list still holds S1-S4, delete removes one;
   S7 0 requests to any host but the site, the readers fetched only after the first drop (bytes logged), 0 page errors. Mutants: the QR UUID check skipped -> S3; the list not persisted -> S6.

### 12.11 S1 SPEC — the SPIKE: LHDN's API from a web page (2026-12-01; ASKS THE OWNER before any request)
**The question:** can the doorway, as a plain web page, call LHDN's API with the user's OWN credentials (identity token, then `GET /api/v1.0/taxpayers/qrcodeinfo/{id}` for the counter scan,
§12.4)? A browser allows it only when LHDN's API answers a CORS preflight with `Access-Control-Allow-Origin` (and the headers the call needs); no document says (§12.8 (6)).
**Step 1 (needs the owner's OK: it is a request to LHDN's host, against "no real LHDN call without a sponsor"):** from a localhost page, TWO preflights (`OPTIONS`, `Origin: http://localhost:8399`,
no credentials, no body) to the SANDBOX hosts named by the SDK - the identity token endpoint and `/api/v1.0/taxpayers/qrcodeinfo/x`; record the `Access-Control-*` headers verbatim. Nothing else.
**Step 2 (needs the owner's sandbox credentials, §12.7):** only if step 1 allows the origin - a token with the owner's own client id, then `qrcodeinfo` on the owner's own taxpayer QR; the secret stays in
the browser, never in a repo or a log.
**If LHDN does not allow it (owner decides then):** (a) the user's OWN relay - the Kernel ERP's localhost server or a tiny local helper the user runs, so no middleman exists; (b) no counter scan, the
buyer's details typed once and kept; (c) the non-LHDN "Kad e-Invois" QR (§12.4 (3)). The result goes in this section with the headers as evidence.
**S1 step 1 RESULT (2026-12-01T00:39Z; owner's OK: "Yes, send the two (Recommended)").** Hosts from the SDK FAQ "What are the environment URLs?": SANDBOX System API = Identity Service =
`preprod-api.myinvois.hasil.gov.my`; token `POST /connect/token` (SDK "Login as Taxpayer System"); `GET /api/v1.0/taxpayers/qrcodeinfo/{qrCodeText}` (SDK 11-qr-code). Exactly two preflights sent
(`OPTIONS`, `Origin: http://localhost:8399`, no credentials, no body), headers verbatim:
- `OPTIONS /connect/token` (Request-Method POST, Request-Headers content-type) -> **HTTP/2 404**, content-type application/json, x-frame-options deny, strict-transport-security, x-content-type-options nosniff,
  content-security-policy script-src 'self' - **no `Access-Control-Allow-*` header**.
- `OPTIONS /api/v1.0/taxpayers/qrcodeinfo/x` (Request-Method GET, Request-Headers authorization) -> **HTTP/2 404**, the same headers + `client-id: unknown` - **no `Access-Control-Allow-*` header**.
**Reading (said exactly, no more):** a browser refuses a preflighted call whose preflight is not 2xx with an allowing origin, so a web page CANNOT call `qrcodeinfo` (it needs an Authorization header ->
always preflighted) - from this origin, and with no ACAO returned at all, from none that we can know of. The token POST as form data needs no preflight, but its answer is unreadable to a page without
ACAO on the real response; that was NOT tested (it needs credentials - step 2 - and is moot while qrcodeinfo is refused). Step 2 is therefore not run.
**Consequence for the counter scan (§12.4): the doorway alone cannot do it.** Open for the owner (§12.11 options): (a) the user's OWN relay (the Kernel ERP's localhost server, or a small local helper
the user runs - not a middleman); (b) the buyer's details typed once and kept on the device; (c) the non-LHDN "Kad e-Invois" QR. Recommended: (b) first (no new moving part), (a) when the user already
runs the ERP. D0-D2 do not depend on it.

## §13 E3b SPEC — the portal's batch Excel, rendered from prepare()'s doc (2026-12-01, written before code; Witness W-EINV-BATCH, `erp/tests/witness_einv_batch.js`)
### 13.0 Facts read first (extract; template = §0.6, sha256 4721bfe4…, re-read this session with the ERP's SheetJS; FAQ = MyInvois Portal FAQ sha256 7e9b1bae…)
- **Layout:** column A carries the row labels ("Mandatory" / "Length/Type" / "Comments" / "Header" / "Sample only (Do not edit nor delete)"); the data columns start at B; row 4 = the column names, row 5 =
  LHDN's sample, data from row 6. 21 sheets: 11 visible (Documents ... DocumentCharges), 10 hidden code sheets. FAQ Q30: four mandatory sheets; Q25: ≤ 100 documents and ≤ 25 MB per file; Q24 any file
  name; Q28 no formatted empty rows; Q29 times in UTC; Q15 **the portal signs** (no taxpayer certificate on the portal route).
- **Cell types, from LHDN's own sample row:** text columns are text cells formatted `@` (eInvoiceNumber, codes like "01" / "002", TINs); money is a NUMBER cell (Documents totals formatted `0.00000`,
  line amounts `General`); **IssuanceDateTime is a DATE cell** (serial, format `yyyy-mm-ddThh:mm:ssZ`); PrePaymentDate a date cell `yyyy-mm-dd`; **TaxRate a number cell holding the FRACTION** (0.1,
  format `0%`, shown "10%").
- **Per-column rules (row 3, verbatim meaning):** TaxRate empty for type E; TaxAmount 0 for 06, for E "the Amount of Tax exempted"; TaxableAmount 0 / empty for 06, for E "the Amount Exempted";
  DetailsTaxExemption only for E; PerUnitAmount / BaseUnitMeasure only for a per-unit tax (we write rates only); AddressLine0 may be "NA", then "all other address fields would not be provided except
  the state"; eInvoiceVersion "an existing and ACTIVE document type version", the sample writes **1.1**; DocumentLineItems.ID unique per document.
- **Not stated anywhere read:** which State the consolidated buyer carries (the template says State is mandatory; LHDN's own 1.0 consolidated SDK sample leaves CountrySubentityCode, CityName and the
  country EMPTY); whether the portal limits how old IssuanceDateTime may be at upload (G / S / FAQ say nothing; only the 72 h cancel / reject window after validation, G §2.3.6). Both = §13.5.
### 13.1 Parts
1. **Column facts as DATA** `erp/einvoice/my/lhdn_batch_columns.json`, generated by `build_lhdn_codes.mjs` (the same tool, the same sha256 refusal) from the template: per visible sheet in order, per
   column `{ name (row 4), need (row 1), len (row 2), t (the sample cell's type n / s, null when the sample is empty), z (its number format) }`. Row 3's comments and row 5's sample VALUES are not copied.
   A column with no sample cell: a number when row 2 says Decimal / Number, else text `@`. **One inference, said:** BillingPeriod.StartDate / EndDate have no sample; they are written as the template's
   only other 10-character date column is (PrePaymentDate: a date cell, `yyyy-mm-dd`).
2. **The writer** `erp/einvoice/my/lhdn_batch.mjs` — PURE like `lhdn_ubl.mjs`, **imports nothing** (no SheetJS: 250 KB stays out; the PDF doorway reuses it at its own few KB):
   `rows(docs, ctx)` -> `{ <sheet>: [[cell ...] ...] }` (the mapping, testable alone) · `xlsx(rows, cols)` -> `Uint8Array` (a minimal OOXML workbook: shared strings, one styles part with the
   template's formats, a STORED zip with CRC-32 - Excel / LibreOffice / SheetJS read it) · `files(docs, ctx)` -> `{ files: [{ name, bytes, numbers[] }], refused[] }`, ≤ `batchMaxDocs` (100) documents
   per file and ≤ `batchMaxMB` (25 MB) bytes (measured on the bytes written; a single document over it refused by name), FAQ Q25 in `lhdn_rules.json`.
   All 11 visible sheets are written (rows 1, 2, 4 = the facts; row 3 = only its column-A label; row 5 = only "Sample only (Do not edit nor delete)" in column A, so the data starts at row 6 as in
   LHDN's file); the 10 hidden code sheets are NOT written (LHDN's data; the portal validates against its own tables). Nothing is formatted beyond the last data row (Q28).
3. **The mapping (the doc is the ONE model; the writer decides no fact):** Documents: eInvoiceNumber = number, TypeCode = type, **eInvoiceVersion = `rules.portalDocumentVersion` "1.1"** (src: the
   template's sample + FAQ Q15 the portal signs; the UBL writer keeps 1.0 unsigned for E7), IssuanceDateTime = issueDate + issueTime (a date cell, UTC), CurrencyCode, supplier / buyer (TIN, Name,
   IDType, IDNo, SST.No, TTX.No (supplier), Email, MSIC.Code + BusinessActivityDescription (supplier), AddressLine0-2 = address lines 1-3 (a 4th+ line joined into AddressLine2 with ", "), PostalZone,
   CityName, State, CountryCode, ContactNumber) exactly as prepare() made them (NA, state 17, the consolidated buyer: prepare()'s), TotalExcludingTax = excl, TotalIncludingTax = incl,
   TotalPayableAmount = payable, **TotalNetAmount = excl** (FAQ Q30 advises it; no document-level discount / charge exists in the model), TotalTaxAmount = tax, FrequencyBilling "Monthly" +
   BillingPeriod from / to when the doc has a period. DocumentLineItems: ID, Classification, Description, UnitPrice = price, Quantity = qty, UnitOfMeasurement = unit (when LHDN lists it),
   Subtotal = TotalExcludingTax = subtotal (no line discount in the model), TotalTaxAmount = the line's tax. LineItemsTaxes: one row per line tax: TaxType, **TaxRate = rate / 100** (decimal-string
   shift, no float; EMPTY for E), TaxAmount, DetailsTaxExemption (E only), TaxableAmount. DocumentTotalTax: one row per header tax type: TotalTaxableAmount, TotalTaxAmount, DetailsTaxExemption (E).
   Money cells carry the doc's decimal string as the cell value text (no Number on money).
4. **The process "Make e-Invoice batch file"** (`LHDN_MakeBatchFile`, AD_Process 9547502, params Organization / Date From / Date To, a menu leaf beside "Prepare e-Invoices"; dictionary rows only):
   the org's Prepared (`PR`) e-invoices whose DateFrom is in the period -> `prepareFromBooks` each -> a refused one is named in the result with its missing facts' labels and ERP places (never in a
   file) -> `files()` -> each file handed to the user by `processUI.download` (legacy IProcessUI.download, ad_process.js; the ONE way a process hands a file over) -> the filed e-invoices set
   `Status = FI`, `BatchFile = <file name>` in the process transaction. **A consolidated e-invoice whose month has not ended (DateTo ≥ today, the page's clock) is held back** and named ("its month
   is not over", S §3.6.2: the month is submitted after it ends). File name `LHDN-eInvoice-<org value>-<from>-<to>-<k>of<n>.xlsx` (Q24: any name). Running it again finds nothing Prepared.
   The writer modules load at the bundle's activation with the filing step (already lazy, §6); their bytes go in `§EINV-COST`.
5. **E2 fix found by this slice:** a sale completed AFTER its month's consolidated e-invoice was filed made a second consolidated row with the SAME DocumentNo `CONS-<yyyymm>-<org>` (fileSale looks
   for an open `PR` row only) -> two documents with one eInvoiceNumber. Fix in `lhdn_file.mjs`: the new row's number gets `-<n+1>` when the month already has n consolidated rows.
6. **`§` lines:** `§EINV-BATCH org= from= to= prepared= refused= heldBack= files= docs= bytes=` (the process) · `§EINV-BATCH-FILE name= docs= bytes= sheets=` per file · `§EINV-COST` at the end.
### 13.2 Claims (W-EINV-BATCH, Node: the real model layer + the bundle woken as the page does + the real process engine; the file READ BACK by SheetJS, a reader the writer does not use; each names
its issue; INCONCLUSIVE when nothing judged)
- B1 COLUMNS: `lhdn_batch_columns.json` = the template (by sha256; absent -> INCONCLUSIVE): the 11 visible sheets in order; each column's name / need / len / t / z.
- B2 STRUCTURE: a written file has the 11 sheets in the template's order and no other; row 4 of each = the template's row 4 cell for cell (B..); A5 = "Sample only (Do not edit nor delete)"; data
  from row 6; no row after the last data row.
- B3 INDIVIDUAL: W-EINV-WRITE's Joe Block invoice (8 % service tax + exempt line), read back column by column = the doc on every field the mapping names (Documents 1 row, DocumentLineItems 2,
  LineItemsTaxes 2: rate 0.08 / EMPTY for E + its exemption text, DocumentTotalTax 2 with the E exemption), totals = the books by SQL.
- B4 CONSOLIDATED: the November month: 2 lines "Receipt a - b", class 004, buyer General Public / EI00000000010 / NA, FrequencyBilling Monthly, BillingPeriod 2026-11-01 .. 2026-11-30.
- B5 TYPES: every written cell's type = its column's (t from the sample; text codes stay text, "01" not 1); IssuanceDateTime reads back as the doc's UTC date-time to the second; every money cell
  equals the doc's decimal (BigDecimal compare), none has a float artefact; version 1.1.
- B6 SPLIT: 101 small documents -> 2 files (100 + 1); eInvoiceNumber unique inside each file; each file ≤ 25 MB; a document alone over 25 MB refused by name.
- B7 PURE: a bare Node child importing only lhdn_doc + lhdn_batch writes the SAME bytes as the ERP path for the hand-built facts; lhdn_batch.mjs has no import.
- B8 PROCESS: through the real process engine: an e-invoice with a missing fact is refused and named (not in the file, still PR); the rest -> one file downloaded (`§PROC-DOWNLOAD`), its
  numbers = the PR rows' numbers, each now FI with BatchFile = the file name; a consolidated month not yet over is held back and named; a second run -> nothing to file, no download.
- B9 LATE SALE: a November sale completed after November's consolidated e-invoice is FI goes into a NEW consolidated e-invoice numbered `CONS-2026-11-<org>-2`; the filed one is untouched.
- **Mutants (EINV_MUTANTS=1):** two Documents columns swapped -> B3 · the rate written as a percent (8 not 0.08) -> B3 · the date written as text -> B5 · 101 documents in one file -> B6 · a planted
  import in lhdn_batch -> B7 · status not set to FI -> B8 · the late sale reuses the filed number -> B9.
- Kept green: W-EINV-WRITE, W-EINV-MONTH (+ mutants), W-EINV-SHELL, W-EINV-SHELL-LIVE, plugin id bands, lifecycle, sw precache audit.
### 13.5 Open until a real upload (owner input: one file uploaded to the PREPROD portal with the owner's own login; nothing we can witness from here)
(a) the portal ACCEPTS the generated file (structure, 1.1, the date cell); (b) the consolidated buyer's State (empty, as LHDN's own SDK sample, vs the template's "mandatory"); (c) any age limit on
IssuanceDateTime at upload. The witness proves the file equals the template's structure and the document's values - acceptance is LHDN's, and is said so in the process help.
### §13.3 E3b RESULT (2026-12-01, bim-ootb #3581, branch feat/einvoice-e3b-batch)
Built as §13.1. `lhdn_batch.mjs` (pure, no import: `rows`, `xlsx`, `files`, `kinds`, `percentToFraction`, `excelSerial`, a STORED zip with CRC-32), `lhdn_batch_columns.json` (11 sheets, written by
`build_lhdn_codes.mjs readColumns`, same sha256 refusal; `lhdn_codes.json` regenerated byte-identical), rules `portalDocumentVersion` 1.1 / `batchMaxDocs` 100 / `batchMaxMB` 25, the process
"Make e-Invoice batch file" (AD_Process 9547502, menu leaf 9547003, params 9547521-23), the late-sale number fix in `lhdn_file.mjs`, two precache entries through `erp/modules.json` (gen_manifest).
Found while witnessing: (a) **a duplicated number refused BOTH copies** (the first draft marked the number bad) - now only the second is left out (B6 "duplicate"); (b) **W-EINV-MONTH's mutant mirror was
stale again** (0 of 6 children ran: its fixed file list lacked the three files the bundle now loads; the same class as §11.4 (e)) - the mirror now copies the whole `einvoice/` folder; (c) a hand edit of
`erp/sw.js` fails `gen_manifest --check` - the precache list is generated from `erp/modules.json`; (d) the SW re-`add`s every precached URL when `sw.js` changes, so the changed plugin reaches a
returning user without a CACHE_VERSION step (`bump.js --changed`: nothing ?v=-coded changed, nothing to bump). Not available here: LibreOffice (could not load even LHDN's own template in this
sandbox) and openpyxl - the second reader is SheetJS; the package itself checks clean (`python -m zipfile -t`, all 17 parts well-formed XML).
Evidence (logs read): `witness_einv_batch.js` -> `§EINV-BATCH verdict=PASS judged=41 failed=0`: B1 11 sheets + every column = the template; B2 row 4 = the template cell for cell, A5 only in row 5, data from
row 6, no trailing row; B3 Joe Block's 100001 = the document on 85 fields, the 8 % rate read back 0.08 ("8%"), the exempt line no rate + its text, totals = C_Invoice; B4 CONS-2026-11-11 on 83 fields, lines
"Receipt 100002 - 100004" / "Receipt 100006 - 100007" class 004, General Public / EI00000000010 / NA, Monthly, 2026-11-01 .. 2026-11-30; B5 every cell its column's type + format, IssuanceDateTime a date cell
= 2026-11-25T02:00:00Z, money ≤ 2 decimals, version 1.1; B6 101 -> 100 + 1, unique, ≤ 25 MB, a 25 MB+ document refused by name, a duplicate's second refused; B7 `§EINV-BATCH-PURE child ok=true
modules=["bigdecimal.js"] bytesSame=true bytes=32025`, no import; B8 run 1 (clock 2026-11-25): one file with 100001 (now FI + BatchFile), 100008 left out and named ("The buyer's registration type ...
(Business Partner > Business Partner > LHDN ID Type)"), November held back; run 2 (2026-12-01): CONS-2026-11-11 filed; run 4: no file; B9 a late November sale -> CONS-2026-11-11-2, the filed one
untouched, run 3 files it alone. `EINV_MUTANTS=1` -> `killed=7 of=7`. **Live page** `witness_einv_shell_live.js` -> `§EINVL verdict=PASS judged=23 failed=0` incl. new **L7**: facts saved by the page's
own save path, the menu leaf opened the generic parameter form, Run gave a REAL browser download `LHDN-eInvoice-HQ-2026-11-01-2026-11-30-1of1.xlsx` (31,148 B; SheetJS: 11 sheets, CONS-2026-11-11, MSIC
46510, buyer EI00000000010), the row FI with BatchFile = that name, the page said "Filed 1 e-invoice(s) ...", 0 page errors. Kept green: W-EINV-WRITE 42/0 + 7/7, W-EINV-MONTH 34/0 + 6/6, W-EINV-SHELL 28/0,
W-REFRESOLVE-OWN 5/0, plugin id bands 5/0, lifecycle 18/0, W-MYINVOIS 18/0, sw precache audit 326/326, gen_manifest --check: erp clean (the remaining FAIL lines are modeller/viewer owner gaps, as on main).
**Still open (§13.5):** a first upload of a generated file to the PREPROD MyInvois Portal with the owner's own login - acceptance, the consolidated buyer's State, any IssuanceDateTime age limit.
**Next = E4** (the answer back) - or D0 / D1 of §12 (independent of E4).

## §14 E4 SPEC — LHDN's answer back: the portal's files dropped on the ERP update the e-invoices (2026-12-01, written before code; Witness W-EINV-RETURN, `erp/tests/witness_einv_return.js`)
### 14.0 Facts read first (extract; LHDN's own portal code and locale files, fetched 2026-12-01 as static files - no API call: `myinvois.hasil.gov.my/static/js/main.937d25bf.js` sha256 35bf9518…,
`/locales/en/documents.json` bb80db9e…, `/locales/ms/documents.json` 2c2f2a42…; not committed, re-fetched by URL + sha256 like §0.6)
- **What a portal user can bring back** (FAQ Q20, Q21, Q27): the Documents menu **Export** (≤ 100 documents) - an .xlsx; the **Print** PDF of a portal-submitted document; the batch **Upload
  Result** - an .xlsx. A JSON document comes back only from the API's Get Document (SDK), which our door already reads (SHEET_FRONT_DOOR §48.3 rule 4).
- **The Documents export** (main.js: `json_to_sheet` then row 1 overwritten by translated labels; one sheet): 19 columns in this order - UUID · e-Invoice Code / Number (= the batch file's
  eInvoiceNumber, our DocumentNo) · Status · Date And Time Received · Date And Time Issued · Request for Rejection Date · Type · Version · Currency ("RM" for MYR) · Total Amount (a localized
  number TEXT) · Supplier Name · Supplier TIN · Buyer Name · Buyer TIN · Submission ID · Submission Channel · Intermediary Name · Intermediary TIN · Validation Link (cell text "View", the hyperlink
  target `https://<portal host>/{uuid}/share/{longId}?lang=..`) (+ Classification Code under "Search All"). **Labels are the user's language:** en as above; ms "UUID", "Kod / Nombor e-Invois",
  "Status", "Tarikh dan Masa Diterima", ... "Pautan Awam" / "Lihat". **Status words:** Valid / Sah, Invalid / Tidak Sah, Cancelled / Dibatalkan, Submitted / Dihantar; LHDN's "Rejected" has NO word
  in the export (blank). **Dates** are TEXT `d/m/yyyy \n h:mm AM` in the exporting browser's own time zone, minutes only (`toLocaleString(["ban","id"] | "ms-MY")` + `toLocaleTimeString("en-US")`).
- **The Upload Result** (main.js `BatchSubmissionReports`): sheet "DataEntry", one row per error of each document: InvoiceInternalID, BatchSubmissionStatus (5 = the code the portal colours
  red), BatchSubmissionGuid, Error (the error split on ";"; an accepted document carries an empty Error).
- **The Get Document answer** (SDK; our reader `pdf/invoice_xml.js` keeps `myinvois { uuid, longId, status, validated (dateTimeValidated, UTC ISO), typeName }`): the ONLY return file that
  carries the validation time - so the 72 h window (G §2.3.6) is computed only from it.
- **The door today** (`erp/overlay/door_drop.js`): an .xlsx without `_door_tags` is refused "not marked"; a Get Document answer of OUR OWN sent e-invoice would be DRAFTED as a new customer invoice
  (a duplicate of the books' own). No way exists for a plugin to claim a dropped file.
### 14.1 Parts
1. **GENERIC: a plugin may claim a dropped file (the door's extension point; no LHDN name in it).** `door_drop.js` gains `DoorDrop.claims` (a LayeredRegistry, owner-removed like `ad_lens.js`):
   `register(id, { kinds: ['xlsx'|'json'|'xml'|'pdf'], claim(file, api) -> Promise<null | { state, text }> }, owner)`. Per dropped file, after the login check and BEFORE the door's own readers:
   the file's kind is decided as today (PDF / text '<' '{' / zip); a STARTING bundle whose manifest declares `triggers.door` with that kind is woken first (`PluginEngine.need({ door: kind })`, the
   registry's `matching` gains `door`); each registered claimer of the kind is asked in turn with `file = { name, bytes, kind, workbook (xlsx: read by the door's SheetJS), inv (json/xml: the ONE
   reader's parse) }` and `api = { save(fn(trx, ML)) -> commit result }` (the door's own write path: `__crud.withModelTrx` + `applyOpGroup`, one signed group); the first non-null answer is the
   drop's result (its words shown as any drop's); null from all = the door goes on exactly as before. A claimer that throws is logged (`§DOOR-CLAIM-ERR`) and skipped. `plugin_registry.js` gives a
   bundle `ctx.door.register` (undone on Stop) and `plugin_overlay.js` forwards to `DoorDrop.claims` (no door on the page -> `§DOOR-CLAIM-NONE`, the bundle still activates). Logged
   `§DOOR-CLAIM file= kind= by= state=`.
2. **Labels as DATA** `erp/einvoice/my/lhdn_portal_labels.json`, written by `erp/einvoice/my/build_lhdn_portal_labels.mjs <en documents.json> <ms documents.json>` (each refused unless its
   sha256 is §14.0's): per language the 19 export header labels (keys as main.js names them), the status words, "View"; plus the Upload Result's four header names and sheet "DataEntry" (main.js
   literals, cited). No other LHDN text copied.
3. **The reader** `erp/einvoice/my/lhdn_return.mjs` (PURE, imports nothing): `readAnswer(file, labels)` -> `null` (not an LHDN answer file) | `{ kind: 'export'|'upload'|'document', lang, rows: [{
   number, uuid, longId, status: 'VA'|'IV'|'CA'|'SU'|'RJ'|null, rejected, supplierTin, buyerTin, validated, link, errors[] }], skipped: [{ row, why }] }`.
   Export: row 1 must equal ONE language's 19 labels in order (a 20th "Classification Code" column allowed); status by that language's words; **a Request for Rejection Date -> RJ** (LHDN keeps the
   document Valid until the supplier cancels; "rejection requested" is what the buyer did); UUID and longId from the Validation Link's hyperlink target (`/{uuid}/share/{longId}`, the form
   `pdf/code_formats.js` already reads) - a row with no link keeps its UUID column and no longId. The export's dates are NOT stored (local text, minutes, zone unknown to the file: said).
   Upload Result: sheet DataEntry with the four headers; rows grouped by InvoiceInternalID; non-empty Errors -> IV with the errors; status 5 with no error text -> IV "refused at upload".
   Document: `file.inv` with `myinvois.uuid` -> one row: status Valid/Invalid/Cancelled/Submitted (API words) -> VA/IV/CA/SU, validated = dateTimeValidated, number = the document's own number
   (ID), supplierTin = the seller's TIN id.
   `match(answer, books)` (books = `{ orgTins: [...], einv(number) -> row | null }`) -> per row `{ number, einvId, changes, words }`: our e-invoice = DocumentNo equal AND supplier TIN one of our
   orgs' TaxID; **a row whose supplier TIN is not ours is a RECEIVED e-invoice -> not touched here** (E4b: the purchase side, said); a number we do not hold -> named "not in your e-invoices";
   changes = { Status, UUID, LongId, ValidationURL (`https://myinvois.hasil.gov.my/{uuid}/share/{longId}`, the production host as §48.3 rule 4; sandbox said), DateValidated + CancelUntil
   (= validated + rules.cancelHours, ONLY from a Get Document answer), ErrorMsg (upload errors / Invalid) }; a row whose values equal the stored ones -> no change ("already recorded").
   SU (Submitted) keeps Status FI and records the UUID. Status is never moved BACKWARD from a final answer (VA -> FI by an older export is refused by name: the newer answer stands).
4. **The plugin's claim** (kinds xlsx, json; `triggers.door`): readAnswer -> null => null (the door goes on; a SUPPLIER's MyInvois JSON still drafts, §48.3 unchanged); an answer whose rows
   are ALL received e-invoices => null too (the door drafts the purchase invoice as today); else match + ONE `api.save` writing every change through `ML.po(...).set(...).saveEx()`; the words:
   "LHDN's answer recorded: N Valid, N Cancelled, ... · not in your e-invoices: ... · received (not yours): ..." `§EINV-RETURN kind= lang= rows= changed= same= unknown= received= backward=`.
   A Get Document answer of OUR OWN e-invoice is therefore claimed - never drafted as a second customer invoice.
5. **Re-filing:** "Make e-Invoice batch file" takes Prepared AND Invalid e-invoices (an Invalid one is fixed - a fact typed - and filed again); ErrorMsg is cleared when it is filed again.
6. **Not in E4 (said):** received e-invoices into LHDN_EInvoice (E4b, §10.1 part 4); the Print PDF as an answer (its QR = UUID + longId but the internal number is only printed text - E5 reads
   QR codes; matching by the printed number is a later slice); the 72 h window from an export (no validation time in it).
### 14.2 Claims (W-EINV-RETURN, Node: the real model layer + bundle; the export / upload files BUILT with SheetJS exactly as main.js builds them - `json_to_sheet` then the translated row 1, the
link cell `{ v: "View", l: { Target } }`; each names its issue; INCONCLUSIVE when nothing judged)
- R1 LABELS: lhdn_portal_labels.json = LHDN's two locale files (by sha256; absent -> INCONCLUSIVE) and the main.js literals (absent -> INCONCLUSIVE).
- R2 EXPORT (en): five of our filed e-invoices answered Valid / Cancelled / Submitted / Invalid / rejection requested -> VA / CA / FI+UUID / IV / RJ, UUID + LongId + link from the hyperlink; one
  row with a number we do not hold -> named, nothing written for it; one row with another supplier's TIN -> "received", untouched.
- R3 EXPORT (ms): the same answers in Malay labels and words -> the same changes.
- R4 UPLOAD RESULT: a document with two errors -> IV + both errors in ErrorMsg; an accepted one -> unchanged (FI); "Make e-Invoice batch file" then files the Invalid one again (once its fact is
  typed) and clears ErrorMsg.
- R5 GET DOCUMENT of ours: Valid + dateTimeValidated -> VA, DateValidated, CancelUntil = +72 h; it is CLAIMED, no customer invoice drafted; a Cancelled answer later -> CA.
- R6 NOT OURS: a supplier's Get Document answer and a non-LHDN workbook -> the claim answers null (the door goes on).
- R7 IDEMPOTENT + NO BACKWARD: the same export twice -> 0 changes the second time ("already recorded"); an older export saying Submitted after Valid -> refused by name, VA stays.
- R8 GENERIC DOOR (Node over door_drop.js's registry + plugin_registry): a STARTING bundle declaring `triggers.door: ['xlsx']` is woken by `need({ door: 'xlsx' })`; Stop removes its claimer;
  door_drop.js names no table and no LHDN word (grep).
- **Live** (W-EINV-SHELL-LIVE L8): on the real page, after L7's file, an en export answering CONS-2026-11-11 Valid is DROPPED on the ERP -> the drop's words say it was recorded, the register row is
  VA with UUID / link; a supplier's MyInvois JSON dropped after it still drafts (the door goes on); 0 page errors. Kept green: W-MYINVOIS, W-XML-DROP, W-DOOR-DROP, W-EINV-BATCH, W-EINV-WRITE,
  W-EINV-MONTH, W-EINV-SHELL, W-PLUGIN-LIFECYCLE, W-PLUGIN-ID-BANDS.
- **Mutants (EINV_MUTANTS=1):** the rejection date ignored -> R2 · Malay labels not read -> R3 · upload errors not recorded -> R4 · CancelUntil not +72 h -> R5 · a supplier's answer claimed -> R6 ·
  status moved backward -> R7 · `need({door})` not matched -> R8.
### §14.3 E4 RESULT (2026-12-01, bim-ootb #3583, branch feat/einvoice-e4-return)
Built as §14.1: **generic door claims** - `plugin_overlay.js` `PluginDoor` (the registry lives with the bundles' host, loaded before any bundle activates), `plugin_registry.js` `ctx.door.register` +
`triggers.door` + `need({ door })`, `overlay/door_drop.js askClaims` (asked after the login check, before the door's own readers; nothing loaded when nobody claims the kind); the plugin's claim
`claimAnswer` (one transaction through the door's write path); `einvoice/my/lhdn_return.mjs` (pure reader + matcher + words); `lhdn_portal_labels.json` + `build_lhdn_portal_labels.mjs` (LHDN's en / ms
locale files + five main.js literals, all checked by sha256); rules `portalBaseUrl`, `localUtcOffsetHours` (FAQ Q29); "Make e-Invoice batch file" re-files Invalid ones and clears their error.
Found while witnessing: (a) the shell witness's no-host-code scan (S7) caught my spec citations naming the plugin's file in the three generic files - reworded to "the e-invoice lane file §14.1"
(a generic extension point names no plugin, not even in a comment); (b) **W-EINV-BATCH's own mutant mirror went stale the same way** (a fixed file list; the bundle now loads lhdn_return + labels:
0 of 7 children ran) - it now copies the whole `einvoice/` folder as W-EINV-MONTH's does; (c) the drop's words said "1 details" for a Submitted row and repeated "not in your e-invoices" - fixed;
(d) the manifest press stepped CACHE_VERSION twice (v1170 -> v1172), once per press, by its rule.
Evidence (logs read): `witness_einv_return.js` -> `§EINV-RETURN verdict=PASS judged=20 failed=0`, `EINV_MUTANTS=1` -> `killed=7 of=7`: R1 labels = LHDN's two locale files + main.js; R2 the English export ->
VA / CA / FI (UUID kept) / IV / RJ / VA, UUID + longId from the hyperlink, link rebuilt, "999999" named not ours, SUP-1 named received; R3 the Malay export reads to the same rows, then "already recorded";
R4 two upload errors -> IV "Buyer TIN is invalid; Supplier MSIC is not active", the accepted one unchanged, the batch process re-files both Invalid ones (docs=2) and clears the error; R5 a Get Document
of ours -> VA, DateValidated 2026-12-01 13:00:00, CancelUntil 2026-12-04 13:00:00, C_Invoice 27 -> 27 (no draft), later Cancelled -> CA; R6 a supplier's Get Document, an unfiled number of ours and a plain
workbook are NOT claimed; R7 the same export again changed=0, an older "Submitted" refused, VA stays; R8 STARTING -> ACTIVE by `need({ door: 'xlsx' })` (not by pdf), claim "lhdn-answer" for xlsx + json,
gone on Stop, the door's claim block names no table and no LHDN word. **Live** `witness_einv_shell_live.js` -> `§EINVL verdict=PASS judged=27 failed=0` incl. **L8**: the export dropped on the real page
-> `§DOOR-CLAIM ... by=lhdn-answer state=recorded`, words "1 e-invoice(s) updated (1 Valid)", CONS-2026-11-11 VA with UUID / longId / link; a supplier's Get Document after it -> `state=passed` and
`§DOOR-DROP-BARE` (the door read it as before); 0 page errors. Kept green: W-EINV-BATCH 41/0 + 7/7, W-EINV-WRITE 42/0 + 7/7, W-EINV-MONTH 34/0 + 6/6, W-EINV-SHELL 28/0, W-MYINVOIS 18/0, W-DOOR-DROP 72/0,
plugin lifecycle 18/0, id bands 5/0, W-REFRESOLVE-OWN 5/0, sw precache audit 326/326, gen_manifest --check 0 FAIL.
**Next:** E4b (received e-invoices into LHDN_EInvoice, §10.1 part 4) or E5 (QR on the printed invoice) - or §12's D0 / D1 / D2.

## §15 E4b SPEC — received e-invoices in the plugin's register (2026-12-01, written before code; Witness W-EINV-RECEIVE, `erp/tests/witness_einv_receive.js`)
**Owner, 2026-12-01:** *"I thot we can load received invoices before this.. but if you say so, proceed, as long it's part of plugin."* - Receiving already works (SHEET_FRONT_DOOR §48.3, bim-ootb #3573:
a supplier's MyInvois file dropped on the ERP drafts the purchase invoice; its UUID / link go into the attachment's text note). E4b only adds the PLUGIN side, so a received e-invoice can be followed:
### 15.0 Facts read first (code)
- The door (`overlay/door_drop.js one`) knows, right after a draft: the record (`rec.table`, `at.id`, `rec.documentno`), the invoice data (`pdf.data.inv`, its `myinvois { uuid, longId, status,
  validated }` from a Get Document answer) and a PDF's QR codes (`CUR.codes`: `dec.id 'myinvois'`, `facts { uuid, longId, host, portal }`, `pdf/code_formats.js`). Nothing reaches a plugin.
- `LHDN_EInvoice` has no direction and no seller TIN; E4's `match` names a supplier's row of an export "received (not recorded)". A supplier may CANCEL within 72 h of validation (G §2.3.6):
  the buyer learns it from the portal (export / Get Document), and today nothing in the books says so.
- Purchase invoice window = AD_Window 183 (tabs up to Allocation, SeqNo 90).
### 15.1 Parts
1. **GENERIC, the door's second notice: `filed`.** A claimer registered with `PluginDoor` may add `filed(file, record, api) -> Promise<null | { text }>`; after the door has DRAFTED a record from a dropped
   file (state drafted, record committed, attached), every claimer of that file's kind that has `filed` is told `file = { name, kind, inv (the invoice data, when the draft came from data), codes (the
   decoded QR codes of a PDF: `[{ id, facts }]`) }`, `record = { table, id, documentno }`, `api` = the same write path; a returned text is appended to the drop's words. A throw is logged
   (`§DOOR-FILED-ERR`), never undoes the draft. Logged `§DOOR-FILED file= by= said=`. The door names no table and no LHDN word in this block (as §14).
2. **The register knows direction:** `LHDN_EInvoice` gains `IsSOTrx` (Y issued / N received, legacy's own name for the sales side) and `SellerTIN`. The physical columns are added when absent (an
   earlier install's tables: `ALTER TABLE ADD COLUMN`, as `ensureFields` does for the plugin's fields on legacy tabs); an issued row has IsSOTrx Y (E2's filing writes it; a row with none = Y).
   Fields shown on the register and on both e-Invoice tabs.
3. **Recording** (`einvoice/my/lhdn_return.mjs receivedRow(file, invoiceRow, ctx)`, pure; the plugin's `filed` writes it): only when ALL hold - the drafted record is a `C_Invoice` with IsSOTrx N (a
   purchase invoice), the data is a MyInvois document (`inv.scheme === 'MyInvois'`) or a PDF's QR is a MyInvois link, and a UUID is known (Get Document or QR). The row: DocumentNo = the supplier's
   number (`inv.number`, else the drafted invoice's), DocKind = the data's LHDN type code, IsSOTrx N, IsConsolidated N, DateFrom = DateTo = the data's issue date (else the invoice's DateInvoiced),
   BuyerTIN = the data's buyer TIN, SellerTIN = the data's seller TIN, currency + totals = the drafted C_Invoice's, UUID, LongId, ValidationURL (the QR's own host when it came from a QR - sandbox
   stays sandbox; else `portalBaseUrl`), Status = LHDN's status from a Get Document answer (VA / CA / IV / FI for Submitted), EMPTY from a QR (a QR does not say valid, `code_formats.js` limits),
   DateValidated + CancelUntil from a Get Document. Source = AD_Table 318 + the drafted invoice. A UUID already recorded -> no second row (said). A bare UBL file without UUID -> not recorded (said in
   the drop's words: "not recorded in the e-Invoice register: the file carries no MyInvois UUID").
4. **E4's answers follow received ones:** `match` looks a supplier's row up by UUID among received rows (`books.received(uuid)`); found -> the same changes as an issued row (a CANCELLED received
   e-invoice is the case that matters: the words say "Cancelled by the supplier"); not found -> "received (not recorded)" as today. A Get Document answer of an ALREADY-RECORDED received e-invoice is
   claimed (a status update, never a second purchase draft); an unrecorded one is not claimed (the door drafts it, then `filed` records it).
5. **The tab:** "e-Invoice" on the purchase invoice window (AD_Window 183, SeqNo 95, TabLevel 1, read-only, the same WhereClause as E2b's tab), dictionary rows only, band 9547004 / fields 9547601+.
6. **Not in E4b (said):** the files dropped BEFORE E4b (their UUID stays in the attachment note; no back-fill); a received credit / debit note (the door refuses them, §48.3 rule 3).
### 15.2 Claims (W-EINV-RECEIVE, Node: the real model layer + bundle; a purchase invoice drafted through the books' own saves stands in for the door's draft, the plugin's `filed` called as the
door calls it; each names its issue; INCONCLUSIVE when nothing judged)
- V1 GET DOCUMENT: a supplier's Get Document (Valid, validated) filed on a drafted purchase invoice -> ONE LHDN_EInvoice row IsSOTrx N, SellerTIN = the supplier's, BuyerTIN = ours, UUID / LongId /
  production link, VA, DateValidated / CancelUntil (+72 h, Malaysia time), totals = the drafted C_Invoice by SQL; its source = that invoice.
- V2 QR: a PDF's MyInvois QR on the SANDBOX host + data without a UUID -> recorded with the sandbox link and NO status.
- V3 NOT RECORDED: a sales invoice filed, a bare UBL without UUID, a non-MyInvois invoice -> nothing written (and the words for the bare UBL say why).
- V4 TWICE: the same UUID filed again -> no second row.
- V5 FOLLOWED: a Documents export whose supplier row (that UUID) says Cancelled -> the received row CA, words "Cancelled by the supplier"; a Get Document of it (Cancelled) is CLAIMED (status update,
  no second draft); an unrecorded supplier's Get Document is still not claimed (E4 R6 unchanged).
- V6 UPGRADE: tables made by the E4 shape (no IsSOTrx / SellerTIN) gain the two columns at activation; their rows keep their values; an E2 filing writes IsSOTrx Y.
- V7 TAB + GENERIC: the purchase window's e-Invoice tab rows (183, SeqNo 95, the WhereClause) staged at Start and gone at Stop; the door's `filed` block names no table and no LHDN word.
- **Live** (W-EINV-SHELL-LIVE L9): a supplier's Get Document dropped on the real page (books given the purchase price list + 8 % tax through their own saves, as W-MYINVOIS) DRAFTS the purchase
  invoice and `§DOOR-FILED by=lhdn-answer` records it (words name the register); the purchase invoice window opened on it offers the e-Invoice tab showing it; then an export saying Cancelled for that
  UUID dropped -> the row CA; 0 page errors. Kept green: all of §14.2's list + W-EINV-RETURN.
- **Mutants:** a sales invoice recorded -> V3 · the QR's host ignored -> V2 · the UUID-twice guard off -> V4 · received rows not looked up by UUID -> V5 · the column upgrade off -> V6 · `filed` not
  called by the door's registry (`PluginDoor.filers` empty) -> V7.
### §15.3 E4b RESULT (2026-12-01, bim-ootb #3584, branch feat/einvoice-e4b-received)
Built as §15.1: the door's generic `filed` notice (`door_drop.js tellFiled`, `PluginDoor.filers`); `LHDN_EInvoice.IsSOTrx` + `SellerTIN` APPENDED to the column list (no earlier dictionary id moved; the
physical columns added when absent - an E4-shape table upgraded in place); `lhdn_return.mjs receivedRow` + `match` follows a received row by UUID ("Cancelled by the supplier"); the plugin's
`recordReceived` (one transaction, never twice per UUID); the e-Invoice tab on the purchase invoice window (183, SeqNo 95); E2's filing writes IsSOTrx Y. The plugin's door kinds are now xlsx, json,
xml, pdf (it must hear about a drafted PDF too) - so a PDF drop wakes it; its claim answers null at once for those.
Found while witnessing: (a) E4's R8 asserted "not woken by a PDF" - now it is, by design; its negative case moved to an undeclared kind (csv). (b) Two earlier mutants (MM6, MR4) stopped applying - the
snippets they cut now occur twice (the purchase tab's WhereClause, receivedRow's +72 h) - re-anchored on a unique line each; both kill again. (c) The privacy guard refused the new witness while its
header carried the account's email beside test names: the new witness's header carries the name only (as several witnesses already do). (d) CACHE_VERSION v1173 (the manifest press).
Evidence (logs read): `witness_einv_receive.js` -> `§EINV-RECEIVE verdict=PASS judged=17 failed=0`, `EINV_MUTANTS=1` -> `killed=6 of=6`: V1 SUP-INV-1 recorded N / C99000000777 / C99000000001 / VA / production link /
DateValidated 2026-11-20 10:00:00 / CancelUntil 2026-11-23 10:00:00, source = the drafted purchase invoice, totals = its C_Invoice; V2 a PDF's QR on preprod -> the sandbox link, no status; V3 a sales
invoice, a bare UBL (words: "the file carries no MyInvois UUID") and a non-MyInvois invoice -> nothing; V4 the same UUID again -> no second row; V5 an export Cancelled -> CA "Cancelled by the supplier:
SUP-INV-1", a Get Document of it claimed (C_Invoice count unchanged), an unrecorded one not claimed; V6 an E4-shape table 27 -> 29 columns, its row kept; V7 the tab rows, the listeners for json / xml /
pdf, the `filed` block names no LHDN word, Stop removes both. **Live** `witness_einv_shell_live.js` -> `§EINVL verdict=PASS judged=32 failed=0` incl. **L9**: a supplier's Get Document dropped on the real
page -> "Drafted: AP Invoice SUP-L9 ... Recorded in the e-Invoice register as a received e-invoice (LHDN status Valid)" (`§DOOR-DROP-DRAFT`, `§EINV-RECEIVE recorded=SUP-L9`, `§DOOR-FILED said=Y`); the
purchase invoice window opened on the draft shows the e-Invoice tab with SUP-L9 (N, C99000000888, Valid); an export saying Cancelled -> CA "Cancelled by the supplier: SUP-L9"; 0 page errors.
Kept green: W-EINV-RETURN 20/0 + 7/7, W-EINV-BATCH 41/0 + 7/7, W-EINV-WRITE 42/0 + 7/7, W-EINV-MONTH 34/0 + 6/6, W-EINV-SHELL 28/0, plugin lifecycle 18/0, id bands 5/0, W-REFRESOLVE-OWN 5/0,
sw precache 326/326, gen_manifest --check 0 FAIL, W-MYINVOIS 18/0, W-DOOR-DROP 72/0, W-XML-DROP 81/0.

## §16 D0 BUILD NOTES — "Perlu ke saya?" (2026-12-01; refines §12.9 before code, after re-reading G v4.8 §1.5-§1.6 and S v4.7 §16 verbatim; owner: "Yes, and for qualified firms, having own QR" -> D0 now, E5 next)
### 16.0 Facts re-read (verbatim meaning)
- G §1.5 Table 1.1: > RM100m 1 Aug 2024 · > RM25m-RM100m 1 Jan 2025 · > RM5m-RM25m 1 Jul 2025 · up to RM5m 1 Jan 2026; basis FY2022 audited statement, else the YA2022 return; later changes in
  turnover do not change the date. New businesses 2023-2025 "with an annual turnover or revenue of at least RM3,000,000" -> 1 Jul 2026. From 2026: 1 Jul 2026 or the commencement date; first
  year expected < RM3m -> 1 January of the second year after the year turnover reached RM3m.
- G §1.6.1 "currently exempted": (b) an individual not conducting business; (e) turnover < RM3,000,000. §1.6.2 their receipts remain proof of expense. §1.6.3 suppliers TO them still issue.
  §1.6.6 voluntary. **§1.6.8 "will be reviewed and updated from time to time".** §1.6.10 (e) does not apply with a non-individual shareholder / holding company / related company or JV of >= RM3m.
- S §16 Table 16.1: relaxation of the first three phases ENDED (31 Jan 2025 / 30 Jun 2025 / 31 Dec 2025); **row 4: up to RM5m, both the 1 Jan 2026 and the 1 Jul 2026 implementation dates,
  until 31 Dec 2027**; §16.2 (a)-(d) what is allowed (consolidate all, any description, no individual e-invoice even on request); §16.3 no prosecution under ITA s.120 while (a)/(b) are kept.
### 16.1 The page and its files (bim-ootb)
`einvois/index.html` (BM first: `?lang=ms` or a browser language starting `ms`; a BM | EN switch), `einvois/perlu.mjs` (PURE, imports nothing), `einvois/help_ms.json` + `help_en.json`. The rules are the
ONE rules file `erp/einvoice/my/lhdn_rules.json` (data; §12.9's "0 bytes of erp/" is refined to: **nothing of the ERP engine or the PDF editor** - the only file under `erp/` fetched is that rules file,
bytes logged). No service worker in D0 (offline arrives with D1's lists; said). No storage unless "Ingat jawapan saya" is ticked (localStorage, one key).
### 16.2 The rule as data + the pure function
`lhdn_rules.json` gains `bands` (lt3m `< 3,000,000` · 3to5m `3,000,000-5,000,000` · 5to25m `> 5,000,000-25,000,000` · 25to100m `> 25,000,000-100,000,000` · gt100m `> 100,000,000`, each with its
G / S source), `phases` (band -> date, Table 1.1), `relaxation` (row 4: bands up to RM5m, dates 2026-01-01 / 2026-07-01, until 2027-12-31), `newBusiness` (the three §1.5 sentences as data).
`perlu(answers, rules, today)` -> `{ outcome: 'TIDAK_WAJIB'|'WAJIB_RELAKSASI'|'WAJIB'|'BARU', date, dateRule, relaxedUntil, cites: [...], gaps: [...] }`; answers = `{ business: Y|N, started: pre2023 |
y2023to2025 | y2026on, band, related: Y|N }`; `bandOf(amount, rules)` the boundary function. **The table (every row cites):**
- business N -> TIDAK_WAJIB (§1.6.1(b)).
- pre2023, band lt3m, related N -> TIDAK_WAJIB (§1.6.1(e)) + gap A (G does not say which year's turnover the RM3m exemption is measured on).
- pre2023, (band lt3m AND related Y) or band 3to5m -> WAJIB_RELAKSASI, date 2026-01-01, until 2027-12-31 (Table 1.1 row 4, §1.6.10, Table 16.1 row 4(i)).
- pre2023, 5to25m / 25to100m / gt100m -> WAJIB, date 2025-07-01 / 2025-01-01 / 2024-08-01; their relaxation ended (Table 16.1 rows 1-3).
- y2023to2025, lt3m, related N -> TIDAK_WAJIB (§1.6.1(e)) + gap B (G gives no later date rule for this group if it reaches RM3m).
- y2023to2025, (lt3m AND related Y) -> BARU, date null + gap C (exemption lost by §1.6.10, but §1.5's date is written for >= RM3m only).
- y2023to2025, 3to5m -> BARU, 2026-07-01, until 2027-12-31 (§1.5, Table 16.1 row 4(ii)); 5to25m and up -> BARU, 2026-07-01, no relaxation (row 4 is up to RM5m).
- y2026on, lt3m (first year expected < RM3m), related N -> TIDAK_WAJIB now + dateRule "1 January of the second year after the year turnover reaches RM3m" (§1.5).
- y2026on, lt3m, related Y -> BARU, date null, dateRule the same §1.5 sentence + gap C.
- y2026on, 3to5m -> BARU, "1 Jul 2026 or the commencement date", until 2027-12-31 for the 1 Jul 2026 date + gap D (Table 16.1 names no relaxation for a commencement after 1 Jul 2026); 5to25m and up ->
  BARU, the same date, no relaxation.
Every outcome also carries: §1.6.8 (rules are reviewed from time to time), "not tax advice" (§0.4), and for TIDAK_WAJIB §1.6.6 (may volunteer) + §1.6.3 (still RECEIVES e-invoices from suppliers in scope)
+ §1.6.2 (own receipts remain proof of expense). The date is said in the past ("sejak") or future ("mulai") against `today`.
### 16.3 Witness W-EINV-PERLU (`einvois/tests/witness_einv_perlu.js`) - as §12.9 P1-P5, made exact
P1 the 60 combinations against an ORACLE written in the witness from §16.0's sentences (each row quoting its source) - 60 of 60 · P2 bandOf: 2,999,999.99 -> lt3m, 3,000,000 -> 3to5m, 5,000,000 ->
3to5m, 5,000,000.01 -> 5to25m, 25,000,000 -> 5to25m, 100,000,000.01 -> gt100m · P3 related Y removes the exemption (pre2023 lt3m -> WAJIB_RELAKSASI) · P4 every help / outcome `src` names a section
that occurs in G / S text (the PDFs by sha256 in ~/Projects/einvoice/; absent -> INCONCLUSIVE), the BM file holds none of the blacklisted words ("akunting", "debet"), BM and EN carry the same
ids · P5 the real page (Playwright): BM by default under `ms`, EN under `en`, answering four questions shows the oracle's outcome text and its sections, 0 requests to any other host, the only
`erp/` file fetched is lhdn_rules.json, 0 page errors. Mutants: related ignored -> P3; "less than" read as "up to" -> P2; the relaxation date ignored -> P1; a new-business rule dropped -> P1.
### §16.4 D0 RESULT (2026-12-01, bim-ootb #3585, branch feat/einvois-d0-perlu)
Built as §16.1-§16.2: `einvois/index.html` (BM first, BM | EN switch, radio answers only, result live, "Ingat jawapan saya" = one localStorage key), `einvois/perlu.mjs` (pure, no import, exact cents at
the boundaries), `einvois/help_ms.json` + `help_en.json` (49 ids each, every rule text with its LHDN section), `lhdn_rules.json` gains `bands`, `phases`, `relaxation`, `newBusiness`,
`exemptionsReviewed` (the ERP plugin's existing keys untouched). Not in D0 (said): a service worker (offline comes with D1's lists); the PDF editor's link to the page (§12.7, the owner's call).
Note: the ERP's service worker precaches `lhdn_rules.json` cache-first; the new keys are read only by this page, which that worker does not control (its scope is /erp/), so no ERP user is affected.
Evidence (logs read): `einvois/tests/witness_einv_perlu.js` -> `§EINV-PERLU verdict=PASS judged=13 failed=0`, `EINV_MUTANTS=1` -> `killed=4 of=4`: P1 60 of 60 combinations = the oracle (outcome, date,
relaxation end, gaps, date rule), every answer cites G §1.6.8, "since / from" by today; P2 RM2,999,999.99 exempt, RM3,000,000 not, RM5,000,000 in the up-to-RM5m band, RM5,000,000.01 the next, RM100,000,000.01
"more than RM100 million"; P3 a related company of RM3m+ turns "exempt" into WAJIB_RELAKSASI from 1 Jan 2026 (G §1.6.10); P4 BM = EN ids, no blacklisted word, the 12 cited sections all found in LHDN's own
text (G v4.8 / S v4.7 by sha256, with sub-items); P5 the real page in ms-MY: html lang ms, "Perlu ke saya?", the four answers -> "Anda wajib mengeluarkan e-Invois sejak 1 Januari 2026." + relaxation to
31 Disember 2027 (S §16.2); in English "You must issue e-Invoices since 1 January 2026."; requests: only the page's own files + `/erp/einvoice/my/lhdn_rules.json` (24,372 bytes in all), 0 to other hosts,
nothing of the PDF editor, 0 page errors. Kept green (the rules file changed): W-EINV-MONTH 34/0, W-EINV-WRITE 42/0, W-EINV-BATCH 41/0, W-EINV-RETURN 20/0, W-EINV-RECEIVE 17/0, W-EINV-SHELL 28/0;
bump.js nothing to bump; gen_manifest --check 0 FAIL.

## §17 E5 SPEC — the firm's OWN printed invoice carries LHDN's QR (2026-12-01, written before code; owner: "for qualified firms, having own QR"; Witness W-EINV-QR, `erp/tests/witness_einv_qr.js`)
### 17.0 Facts read first
- **LHDN (G v4.8):** §2.3.3 a validated e-invoice gets the UUID, the date and time of validation and a validation link; §2.3.5 the portal's own PDF "will include a QR code, which can be used to validate
  the existence and status of the e-Invoice via the MyInvois Portal"; **§2.4.4 "In the event the Supplier shares the visual representation of the e-Invoice to the Buyer, the Supplier is required to
  ensure that the QR code is embedded accordingly"**; until further notice either the e-invoice or its visual may be shared. The QR's content = the validation link `{envbaseurl}/{uuid}/share/{longId}`
  (SDK; `pdf/code_formats.js` already reads it). A consolidated e-invoice covers many receipts; a receipt of a consolidated sale carries no QR (§1 step 5).
- **Ours:** the window's Print (toolbar btnPrint) = `report_overlay.js printRecord -> render`: a receipt panel (header, lines, totals, foot); no plugin can add to it. `erp/qrcode.min.js`
  (qrcode-generator, MIT, vendored, already loaded by idempiere.html) encodes; `pdf/lib/jsqr/jsQR.js` (Apache-2.0, vendored) decodes. The register knows Status, UUID, LongId, ValidationURL,
  DateValidated (E4).
### 17.1 Parts
1. **GENERIC: print contributions.** `plugin_overlay.js` gains `PluginPrint` (the registry with the bundles' host, as `PluginDoor`): `register(id, { tables: [...], block(record, q) -> null | { title,
   lines: [string], qr: string|null, caption } }, owner)`; `plugin_registry.js` `ctx.print.register` (undone on Stop). The receipt's `render` asks every contributor of the record's table after the
   totals (`q` = the tip reader `__crud.withTipQuery`, so a row not yet synced is seen), and draws each block; a `qr` is drawn by the HOST with `qrcode.min.js` (error correction M) as an image with
   `data-qr` holding the text - one QR drawer for any plugin (another country's e-invoice QR is the same block). A contributor that throws is logged (`§PRINT-CONTRIB-ERR`) and skipped. Logged
   `§PRINT-CONTRIB table= id= by= qr=Y|N`. No LHDN word in the generic code.
2. **The plugin's block** (`einvoice/my/lhdn_print.mjs`, pure: rows in, block out; the plugin reads the rows): a SALES invoice (`C_Invoice`) whose OWN e-invoice (IsSOTrx Y, not consolidated) is
   Valid or rejection-requested and has UUID + LongId -> title "LHDN e-Invoice", lines "UUID <uuid>", "Validated <DateValidated>" (when known), "Status Valid", qr = the link rebuilt from
   `portalBaseUrl` + uuid + longId (never a stored free text), caption "Scan to verify on the MyInvois Portal"; **Cancelled -> a block WITHOUT a QR saying "This e-invoice was cancelled with LHDN"**
   (never a QR that would verify a cancelled document as if valid); a sale in a CONSOLIDATED e-invoice, a purchase invoice, Prepared / Filed / Invalid -> no block.
3. **Not in E5 (said):** the "⎙ iDempiere format" print (foldPrint over AD_PrintFormat) - a second print path, a later slice if wanted; stamping the QR onto the user's OWN PDF on the PDF page (E5b:
   the page needs the UUID from a dropped LHDN answer); a received e-invoice's QR on a purchase invoice print.
### 17.2 Claims (W-EINV-QR; Node for the registry + the block + the QR round trip; live L10 on the real page)
- Q1 BLOCK: Valid individual e-invoice -> a block with the UUID, validation time, status, the rebuilt link as qr; RJ -> the same with "Rejection requested"; CA -> a block with NO qr and the cancelled
  words; consolidated, purchase, PR / FI / IV, an invoice in no e-invoice -> null.
- Q2 ROUND TRIP: the QR the host draws (qrcode.min.js, level M) decoded by jsQR = the link, character for character; `pdf/code_formats.js` recognises it as MyInvois with that uuid / longId.
- Q3 GENERIC: Stop removes the contributor; the receipt with no contributor renders exactly as before (the same HTML); the generic code names no LHDN word.
- **Live L10:** an individual sale (a TaxID buyer with its facts) filed by "Make e-Invoice batch file", answered Valid by a dropped export (E4) -> Print on its Invoice (Customer) window shows the
  "LHDN e-Invoice" block whose QR image, drawn to a canvas IN THE PAGE and decoded by the vendored jsQR, equals the validation link; 0 page errors.
- **Mutants:** a cancelled one given a QR -> Q1 · a consolidated sale given a block -> Q1 · the stored URL used instead of the rebuilt link -> Q2 (a planted wrong stored URL) · the receipt not asking
  contributors -> Q3/L10.
### §17.3 E5 RESULT (2026-12-01, bim-ootb #3586, branch feat/einvoice-e5-qr)
Built as §17.1: the generic print contribution (`plugin_overlay.js PluginPrint`, `plugin_registry.js ctx.print`, `report_overlay.js contribHtml` + `contribBlocks` + `qrImg` - the HOST draws any plugin's QR
with qrcode.min.js level M); the plugin's block `einvoice/my/lhdn_print.mjs` (pure) registered for C_Invoice; the QR is the link REBUILT from portalBaseUrl + uuid + longId.
**Found by the live arm, fixed in the generic layer:** the window's Print read the printed record from the BASE database, so a record not yet synced (a LOCAL id; every new document on this page)
printed nothing ("§REPORT-PRINT supported=Y" and no receipt) - for ANY document, not only e-invoices. `printRecord` now reads through the ONE tip reader (`tipDb` over `__crud.withTipQuery`, as
E2b's tabs do); no tip reader -> the base as before; logged `§REPORT-PRINT-READ via=tip|base`.
Pre-existing, not E5's: `erp/tests/poc_print_toolbar_live.js` times out waiting for `table.idmp-grid` - identically on a clean origin/main (run 2026-12-01): a stale selector in that probe.
Evidence (logs read): `witness_einv_qr.js` -> `§EINV-QR verdict=PASS judged=12 failed=0`, `EINV_MUTANTS=1` -> `killed=4 of=4`: Q1 Valid -> UUID / validated / "Status Valid" / QR; rejection requested -> QR + said;
CANCELLED -> words, NO QR; consolidated / received / Filed / Invalid / no e-invoice -> none; a pre-E4b row (no IsSOTrx) -> its block; Q2 the drawn QR (41 modules) decoded by jsQR = exactly the rebuilt link
(not the planted stored "https://evil.example/..."), `code_formats.js` -> myinvois, that uuid / longId, production; the block's HTML carries data-qr; Q3 no contributor -> '' (receipt unchanged), the
generic code names no LHDN word, render asks the contributors, Stop removes it. **Live** `witness_einv_shell_live.js` -> `§EINVL verdict=PASS judged=35 failed=0` incl. **L10**: Joe Block's sale
(TaxID + facts typed through the page's saves) -> its own e-invoice (PR, individual) -> filed by the menu's process (a real download, FI) -> an export dropped -> VA with its UUID -> Print on Invoice
(Customer): "LHDN e-Invoice UUID L10OWNUUID00000000000001 Status Valid Scan to verify on the MyInvois Portal", the 180 x 180 QR image drawn to a canvas IN THE PAGE and decoded by the vendored jsQR =
the validation link (`§PRINT-CONTRIB ... block=Y qr=Y`, `§REPORT-PRINT-READ via=tip`); 0 page errors. Kept green: W-EINV-MONTH 34/0, W-EINV-WRITE 42/0, W-EINV-BATCH 41/0, W-EINV-RETURN 20/0,
W-EINV-RECEIVE 17/0, W-EINV-SHELL 28/0, W-REPSCOPE 20/0, plugin lifecycle 18/0, id bands 5/0, gen_manifest --check 0 FAIL (CACHE_VERSION v1175: two presses), W-MYINVOIS 18/0, W-DOOR-DROP 72/0, W-XML-DROP 81/0; after merging main: W-EINV-PERLU 13/0, W-EINV-QR 12/0.
**Next:** E5b (the QR stamped onto the user's OWN PDF on the PDF page) or §12's D1 (Semak e-Invois) - and still open: the owner's preprod upload (§13.5).

## §18 FILM CH 0 — "When do I need E-Invoice?" (and how to do it easily) — plan 2026-12-02, written before the shoot (FILM=ei1)
Owner, verbatim (2026-12-02): *"Make a film, CH 0: 'When do I need E-Invoice?' - and how to do it easily. Any gaps, close it mocked up."*
**House rules exactly as §7 (ei0):** split screen, the plain step typed with REAL key sounds, voice after Return, "ERP" said as letters, headless CPU-only Chrome on the LIVE site (`LIVE_EQ_MAIN` at both
ends), every number from `facts.json` / the witness logs (guard), English, two-colour cover, NEVER pushed (`~/Videos/When_do_I_need_E-Invoice_CH0_EN_rc1.mp4`), the owner's closing line, the invite
card, the last card organised (prior art · licence with the owner's contact · credentials). Pipeline `scripts/film_killer_front_door/onepage/`, `FILM=ei1`, stage `film_ei1.js`.
**What is REAL (live, merged):** D0 the "Do I have to?" page (#3585); E2 filing at Complete (#3576); E3b "Make e-Invoice batch file" (#3581); E4 LHDN's answer dropped back (#3583); E5 the printed QR (#3586).
**The GAPS, closed MOCKED UP and said so on screen (owner: "close it mocked up"):**
1. **The MyInvois Portal step** (log in, Batch Upload, LHDN validates, submit, export) - no real login is filmed and no LHDN system is called: a neutral STEP CARD labelled "MOCK-UP · YOUR OWN STEP ON THE
   MYINVOIS PORTAL", each step citing the MyInvois Portal FAQ question it is read from (Q23-Q25, Q31, Q20). It never imitates LHDN's screens or marks.
2. **LHDN's answer file** - MADE for the film exactly as the portal's own code writes its Documents export (§14.0), with INVENTED UUIDs: said in the strip.
3. **The books' LHDN facts** (MSIC, registration, state, tax type, a buyer's tax number) - typed before the shoot through the ERP's own saves: said in the strip.
### 18.1 Beats
| id | on screen | voice (plain) | facts |
|---|---|---|---|
| cover | kicker `E-INVOICE MALAYSIA · CH 0`, title "When do I need / E-Invoice?", line "And how to do it easily. Free to use." | - | - |
| a1 | the live "Do I have to?" page (English), four answers of a stall: Yes · before 2023 · less than RM3 million · No -> "You do not have to issue e-Invoices" + its notes | a stall below three million ringgit a year does not have to issue; it still receives them; LHDN reviews this from time to time | §EINVOIS-PERLU of the page, the result's text |
| a2 | the same page, turnover RM3-5 million -> "You must issue e-Invoices since 1 January 2026" + the relaxation to 31 Dec 2027 | must since January twenty twenty-six; until the end of twenty twenty-seven one combined e-invoice a month is enough | the same |
| a3 | more than RM5 million -> since 1 July 2025 + the per-sale note | bigger firms since July twenty twenty-five; a sale above ten thousand ringgit gets its own | the same |
| loop | card IF YOU MUST: ONE FILE A MONTH, FROM YOUR OWN BOOKS (sell -> the file -> your upload -> LHDN's answer back -> print with the QR) | "the easy way: from your own books, one file a month" | - |
| e1 | the ERP: a sale to a buyer with a tax number and two cash sales, completed -> the register "e-Invoice (Malaysia)": the buyer's own e-invoice + the month's combined one, Prepared | complete a sale as usual; the e-invoice is filed in the same save | register rows by SQL |
| e2 | "Make e-Invoice batch file", November -> the page's answer + the file it hands over (read back: sheets, documents) | one press makes the file the portal takes | the process answer, the file read by SheetJS |
| mock | MOCK-UP card: the portal step | "on the MyInvois portal, with your own login, you upload it; this step is drawn, not filmed" | FAQ numbers |
| e3 | LHDN's Documents export (MADE, invented UUIDs) dropped on the ERP -> "2 e-invoice(s) updated (2 Valid)"; the register shows Valid + UUID | drop LHDN's answer back; each e-invoice gets its identifier | §EINV-RETURN, register |
| e4 | Print on the buyer's invoice -> the "LHDN e-Invoice" block + QR; the QR decoded IN THE PAGE = the validation link | print it: LHDN's QR is on your own invoice | §PRINT-CONTRIB, the decoded text |
| close | the owner's line | owner's line | - |
| invite | "Still on trial. Testers are welcome." + contact | the same | - |
| vs | (owner 2026-12-02: "Before credentials, a card showing what steps we resolved in ours vs others") a framed table, one row per step - Step · Others (credited: only what §0.4 / §12.2 / the Portal FAQ record; a name not found there is DROPPED) · Ours (as this film showed it), each ours-cell marked RESOLVED or NOT DONE BY US (the upload and any API are not ours) | "here is what each step takes, elsewhere and here; one step is still yours" | the cells' sources, e1.mock |
| prior | the last card: PRIOR ART · LICENCE (MIT, the owner's contact) · CREDENTIALS (LHDN G 4.8 / S 4.7 / Portal FAQ, the PRs, witness verdicts from the logs) | - | credits.json |
**Guide (house rule: the film links a guide that covers it):** `docs/ERPUserGuide.md` §16 gains "Do I have to?", "Your own sales: one file a month" (Complete, the batch file, your upload, the answer back,
the QR) and "Received e-invoices" before the shoot; published only by `scripts/safe_gh_deploy.sh`.
### §18.2 RESULT 2026-12-02 — CH 0 "When do I need E-Invoice?" rc2 built (English; NEVER pushed: `~/Videos/When_do_I_need_E-Invoice_CH0_EN_rc2.mp4`, 133.2 s, 3,197 frames)
Recorded LIVE against bim-ootb `6b7f9152` (`LIVE_EQ_MAIN` equal at both ends: 12 files + the E4 / E5 minified markers). Build: `FILM=ei1 OOTB=<bim-ootb at origin/main> WITD=<witness logs> OUTD=out_ei1 ./build.sh`
in `scripts/film_killer_front_door/onepage/` (new stage `film_ei1.js`; logs in `logs_ei1_rc2/`). rc1 was removed unviewed: it failed check Z (a step whose picture did not change); rc2 passes.
**Checks (logs read):** FACTS PASS 17/17 derived · GUARD voice 18/0, cards 282/0 · WIN 13 stills/0 · TOP 13/0 · Z 7 steps, 0 no-op · T PASS · K2 PASS (keys 14.9 dB under the voice) · FILM 13 beats, frames equal to plan ·
VOICE_ERP + ASR PASS (n3 reworded so "ERP" sits mid-sentence: the spelled form was 0.17 s longer than a one-syllable control, 0.3 s needed) · CREDITS 6 lines, 0 dropped · LINKS 3/3 (Do-I-have-to page, ERP, the guide anchor).
**What the film shows (all from the take):** the live "Do I have to?" page in English answered for a stall (<RM3m: not required, still receives, LHDN reviews it), RM3-5m (since 1 Jan 2026, relaxation to 31 Dec 2027),
RM5-25m (since 1 Jul 2025, a sale above RM10,000 gets its own); the loop card; the ERP: three November sales completed -> 100001 (its own e-invoice) + CONS-2026-11-11 (two cash sales), Prepared; "Make e-Invoice batch file"
-> `LHDN-eInvoice-HQ-2026-11-01-2026-11-30-1of1.xlsx`, 33,350 bytes, 11 sheets, 2 documents, both Filed; LHDN's Documents export dropped -> "2 e-invoice(s) updated (2 Valid)", each with its UUID; Print on 100001 -> the "LHDN e-Invoice"
block, its QR decoded IN THE PAGE (jsQR) = the validation link; the owner's line; the invite; the last card (prior art, licence with the owner's contact, credentials: W-EINV-PERLU 13/0, BATCH 41/0, RETURN 20/0, QR 12/0, SHELL-LIVE 35/0, PRs).
**Gaps closed MOCKED UP, said on screen (owner: "close it mocked up"):** (1) the MyInvois Portal step - a MOCK-UP card (dashed frame, "NOT FILMED", each step citing its Portal FAQ question: Q23, Q25, Q31, Q20), not LHDN's look; (2) LHDN's export -
MADE as the portal's own code writes it, INVENTED UUIDs (`FILMEI1UUID...`), named "MADE" on the strip; (3) LHDN's facts typed through the ERP's own saves before the shoot, said in the strip. The voice says "drawn here, not filmed".
**Honest limits (on the closing card):** LHDN's acceptance of the generated batch file is still not confirmed by a real upload (§13.5); demo books (posting shows "No conversion rate MYR to USD" - the film claims nothing about posting); synthetic drop event; not tax advice.
**Guide gap closed first:** `docs/ERPUserGuide.md` §16 now covers "Do I have to?", the monthly loop (Complete, the batch file, your own upload, the answer back, the QR), received e-invoices and what is not covered; published by `scripts/safe_gh_deploy.sh`
(guard PASS, canaries 200; `glassbowl_data.db` copied from the local copy as the policy says).
**Not checked by a person:** the build judged pictures by numbers (WIN / TOP / T / Z), never by eye; the owner's viewing is the first human look.
### §18.3 RESULT 2026-12-02 — CH 0 rc3: the "ours vs others" card (`~/Videos/When_do_I_need_E-Invoice_CH0_EN_rc3.mp4`, 148.2 s, 3,557 frames; rc2 kept; NEVER pushed)
Owner: *"Before credentials, a card showing what steps we resolved in ours vs others."* New beat `vs` (15 s, a short voice line) between the invite and the credentials card. A framed table, seven steps - Know if you must ·
Make the e-invoice · The portal's batch file · Hand it to LHDN · LHDN's answer back · The QR on your invoice · Received e-invoices - three columns: Step · Others (credited) · Ours (as this film showed it).
**Others** is built ONLY from what this file already records (§0.4, §12.2) and the Portal FAQ it cites: LHDN's guideline documents and FAQ; the MyInvois Portal form; MyInvois e-POS (free for small firms, issues on the buyer's request, needs internet);
the packages SQL, AutoCount, QNE, Bukku, Qashier (mostly paid); LHDN's blank batch template (Q23); Qashier's batch Excel; the portal's export of up to 100 documents (Q20); the portal's PDF with the QR for documents sent through the portal, none for
one sent through an ERP (Q21); QNE pulling received e-invoices. A name not found in this file is DROPPED and logged (`§VS_CARD DROP`; none dropped). No test of anyone's product; no novelty word.
**Ours** is tagged: 6 RESOLVED (the film showed each) and 1 **NOT DONE BY US - Hand it to LHDN**: the portal login stays the user's own (a mock-up in the film); no direct link to LHDN yet; LHDN's acceptance of our file is not confirmed by a real upload.
Checks (logs `logs_ei1_rc3/`): GUARD cards 287/0 (voice 18/0), FACTS 17/17, WIN 13/0, TOP 13/0, Z 7 steps 0 no-op, T, K2, FILM 14 beats frames equal to plan, VOICE_ERP + ASR, CREDITS 6/0, LINKS 3/3; the card overflows 0 px;
`§VS_CARD rows=7 resolved=6 notDoneByUs=1`. The live site equalled main at both ends of the take (bim-ootb `6b7f9152`, unchanged since the rc2 witnesses, which are reused: W-EINV-PERLU 13/0, BATCH 41/0, RETURN 20/0, QR 12/0, SHELL-LIVE 35/0).
### §18.4 RESULT 2026-12-02 — CH 0 "Bila saya perlu E-Invois?" MALAY rc1 (`~/Videos/Bila_saya_perlu_E-Invois_BAB0_MS_rc1.mp4`, 179.1 s, 4,298 frames; NEVER pushed)
Owner: *"do Malay version of last film"* (= §18.3 rc3, with the "ours vs others" card). `FILM=ei1 FILM_LANG=ms`: the "Perlu ke saya?" page recorded LIVE in Bahasa Malaysia (`?lang=ms`), the ERP in its own machine translation (`?lang=ms_MY`; the plugin's own words stay English, as in ei0),
voice Edge ms-MY (Yasmin / Osman), numbers spelled in Malay from the facts, LHDN's word "e-Invois"; the portal step still a MOCK-UP ("dilukis di sini, tidak dirakam"). Same 14 beats and facts as the English cut. Owner's closing line, invite
("Masih dalam percubaan. Penguji dipelawa. Sila hubungi …") and the owner's contact on the licence block carried over. Live site equalled bim-ootb main `6b7f9152` at both ends; the English cut's witnesses (unchanged main) are reused: PERLU 13/0, BATCH 41/0, RETURN 20/0, QR 12/0, SHELL-LIVE 35/0.
**Found and fixed while building (the film script, not the product):** (1) the last card overflowed 40.6 px in Malay -> the "Terjemahan ... belum disemak penutur asli" row removed (the owner is a native Malay speaker: no such caveat) and one gap tightened -> 0 px; (2) `§NARR_TONE w2` WRONG (a yes/no question whose pitch would not rise, even at the 11 st cap) -> reworded as "Bagaimana dengan kedai ...?" (a WH question) -> 0 WRONG.
Checks (logs `logs_ei1_ms_rc1/`, read): GUARD voice 18/0, cards 278/0 · WIN 13/0 · TOP 13/0 · Z 7 steps 0 no-op · T PASS · K2 PASS (keys 15.0 dB under the voice) · FILM 14 beats, frames equal to plan · fit 14/14 DETAIL, 0 tone WRONG · VOICE_ERP text + subtitles PASS · CREDITS 6/0 · LINKS 3/3.
The English-only ASR pronunciation check is N/A for ms (not judged, not PASS). Judged by numbers, never by eye; the owner's viewing is the first human look.
### §18.5 RESULT 2026-12-02 — the guide's e-invoice section is its own page, in Bahasa Melayu too (owner: *"we have translation engine but for this just make a Malay version in the selector"*; scope chosen by the owner: the e-invoice section only, as its own page)
`docs/EInvoiceMalaysia.md` (section 16 of `docs/ERPUserGuide.md` moved out, word for word; section 16 stays as a heading with a pointer, so the old anchor still lands) + `docs/EInvoiceMalaysia.ms.md` (written by hand in the session, `review: machine`, LHDN's word "e-Invois", the ERP menu as its ms_MY locale reads "Penawaran-ke-Invoice") +
`ms` "Bahasa Melayu" added to the language chooser (`mkdocs.yml`, `hooks/i18n_ui.yml`) and a nav entry. Reverses the 2026-11-16 "Malay dropped" decision for this page only (DOCS_I18N.md §0), on the owner's word. The films' guide link (`links.js`) now points at the new page.
W-DOCS-I18N on a fresh `mkdocs build`: PASS 8/0/0 (I11 56=56 lines, I2-I5 diff 0, I6 not stale, I1 the guard's only offenders are the three files the deploy adds). The Malay is not read by a native speaker in this lane (the owner is one: a sign-off flips `review` to `native` per §3).
