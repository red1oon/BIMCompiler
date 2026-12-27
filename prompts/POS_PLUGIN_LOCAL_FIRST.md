# POS as a plugin, a local-first till (Unicenta reborn), and the head-office day close — SPEC FOR LATER

```
# ⚠ DO NOT REMOVE — Scope & protocol. Read the log after EVERY run before any conclusion.
# SCOPE: (1) package the POS lens as a plugin; (2) turn the till into a local-first app that DEPOSITS tickets
#   (it never completes core documents); (3) an opt-in one-click "branch day close" at head office that chains
#   the SAME legacy processes. Nothing is built from this file until the owner says go on a phase.
# RULES: TWIN CARDINAL RULE (the default ERP = legacy, L&F included; a friendlier op is an opt-in lens) ·
#   AD-LAYER LAW (port the mechanism, one implementation per responsibility, deletion budget, X of N) ·
#   IMMUTABLE TWIN PRINCIPLE (local first, minimal relay; TEAMWORK_FRAMEWORK top) · FL-8 (one DocAction executor).
#   Spec before code · RED first · a mutant must prove it applied, a crash is not a kill · witness, never eyes.
# RELATED (read, do not duplicate): prompts/POS_SHOWCASE_LANE.md (the register/KDS/kiosk/tender UI lane) ·
#   docs/internal/POS_ADDON_SPEC.md (the 2012 Unicenta loop as folds) · prompts/ERP_FRIENDLY_OPS_LENS.md
#   (friendlier ops = opt-in lens, measured) · prompts/TEAM_REPLICATION_PLUGIN_STUDY.md §13-§14 (the chain, the
#   owner's operating model) · prompts/TEAMWORK_FRAMEWORK.md §38 (gap register G-1…G-21).
```

## §0 The owner's words (2026-10-28)
> *"Also consider if we should have the typical ERPNext Friendlier plugin benefit of unified in single batch process. Or maintain them as part of Unicenta POS plugin. I remember back that Unicenta POS on client side is its own client touch screen app. Since we did a POS lens in our twin as a pill we can rethink this. 1. Should it be a plugin too or stay as one off demo? 2. Build a local first version of our Unicenta POS. This can be spec'd in a prompts/# for later."*

Before that (study §14): *"These are separate ops by dedicated roles … An admin or clerical person does the import of branches data already deposited by respective POS stations Orgs. Then stocks are checked via that report. A process confirm proceeds their movement or purchase order creation. … Mfg Order is optional … We merely twin them."*

**Owner correction, same day:** *"By right, if we are to follow legacy, that POS was my early days overlooked that it should be as described above - Unicenta POS with its kitchen screen standalone."* ⇒ The target is **legacy's shape: a standalone till app and a standalone kitchen screen** (Unicenta oPOS and its kitchen display), each its own app on its own device. Neither is a pill inside the ERP window. The in-ERP POS pill (M1-M4) was an early shortcut and is **superseded**, not extended. This decides Q1 below and reorders the phases.

## §1 Measured today (bim-ootb main @c2dbc70c, 2026-10-28)
| # | Fact | Where |
|---|---|---|
| M1 | The POS lens is **built-in host code**, not a plugin: two script tags plus a pill gated `showWhen: pos-station` | `erp/idempiere.html:706` `pos_core.js?v=3`, `:714` `pos_lens.js?v=11` |
| M2 | The till **completes the sale itself**: `completeOrder` → `SET_STATUS CO`, then the shipment and the invoice (WR fan-out) in one group, committed on the till. Under FL-8 and the owner's model (§0: stations *deposit*, head office *imports*), that makes every till a DocAction executor | `erp/pos_core.js:70-139` |
| M3 | The till also composes **its own engine verbs** (`erp_engine` `buildDoc/completeOrder/completeInvoice/explodeBOM`, `ALLOWED_VERBS`), not the ported legacy model classes (`model_order.js` etc.) — a second path for a core document | `erp/pos_core.js:7-8, :41` |
| M4 | `pos_core.replenishSuggest` / `buildReplenishPO` = a **second replenishment formula** beside the ported legacy Replenish Report (AD_Process 53267, `erp/processes/ReplenishReportProduction.js`, 860 legacy lines) | `pos_core.js`; AD-LAYER LAW 5 |
| M5 | The ERPNext/Odoo-style precedent already exists AS A PLUGIN: `erp/plugins/friendly_ops.mjs` (`org.kernel.friendly-ops`) stages `AD_Process`, `AD_Process_Para`, `AD_Process_Access`, `AD_ToolBarButton` rows (`manifest.dictionary`), opt-in, measured by gestures/screens/fields with books diff 0 | `friendly_ops.mjs:16-55`; `ERP_FRIENDLY_OPS_LENS.md` §1-§2 |
| M6 | The deposit path is built and live: station `I_Order` rows travel, the ported **Import Orders** (206) makes ONE completed order at head office, the order comes back. `I_Order.PriceActual` is honoured (the ticket's price is the order's price) | study §13.5; `ImportOrder.js:345-346` (= `ImportOrder.java:750-751`) |
| M7 | Payments have the same legacy shape: `I_Payment` (AD_Table 597, AccessLevel 2) + **Import Payment** (AD_Process 343, `org.compiere.process.ImportPayment`) are in the seed dictionary; **not ported** (`erp/processes/` has only `ImportOrder.js` of the Import* family). `I_BankStatement` / Import Bank Statement (221) likewise | seed `ad_table`, `ad_process` |
| M8 | Unicenta 2012 = a fat Java touch-screen client with **its own database** (tickets, payments, closed cash), an ActiveMQ queue per station, the AutoBOMOrder backflush plugin and the Replenishment Report at iDempiere | `docs/internal/POS_ADDON_SPEC.md` §0, `:36-46` |

## §2 Recommendations
### §2.1 Q1 — the POS lens: neither plugin nor demo; RETIRED in favour of the standalone apps (owner correction, §0)
**Decided by the owner's correction:** the till and the kitchen screen are **standalone apps** (own entry pages, own local store, installable, offline), as Unicenta and its kitchen display were. Each device pairs into the team as a Team device of its branch Org, so the till app is the POS "plugin" in legacy's sense: an add-on outside the ERP, connected by data, not code. The ERP side keeps only what head office needs, and that is core/legacy already (Import Orders, Import Payment, Replenish Report) plus the friendly-ops day close (§2.3). **Deletion budget:** the in-ERP POS pill (`idempiere.html:706,714` script tags, the `pos-station` pill gate), `pos_core.js`'s complete-on-the-till path (M2/M3) and `replenishSuggest` (M4) are removed once the standalone till reaches the same ring/receipt features. W-POS-OFF: the ERP page without them is byte-identical to one that never had them.
**Kitchen screen (KDS):** a second standalone app in the same branch. It receives the till's ticket lines and sends back "bumped / ready". This is a **branch-local flow** (till ⇄ kitchen) that never waits on head office: a plan row with audience = the branch, not the space. Today's KDS is a 2nd ERP tab (`POS_SHOWCASE_LANE.md` §P2); it moves into its own app. How Unicenta's kitchen display actually receives orders (shared database, printer queue or network) is **extracted from Unicenta's source in P0**, not assumed.
### §2.2 Q2 — a local-first Unicenta: the till deposits, it never completes
**The till is its own app** (as Unicenta was, owner §0): a touch-screen page with its own local store, fully offline, outside the ERP window. It keeps what Unicenta kept (the open ticket, its lines, tenders, the receipt, the cash drawer and the close-cash count). It **deposits** declarations through Team (minimal relay, FL-1):
- the ticket as `I_Order` rows (built, M6; the price paid travels as `PriceActual`; DocTypeName e.g. *POS Order*, `IsSOTrx='Y'`, study §13.5 finding 4);
- the tenders as `I_Payment` rows (needs the Import Payment port, M7 — the same pattern as Import Orders);
- the close-cash as a declaration (row shape TBD, owner Q-c).

It **reads** master data down (products, prices, taxes: read-only plan flows) to price the receipt with the core's own functions. It writes no `C_Order`/`M_InOut`/`C_Invoice`/`Fact_Acct`. **The head office owns every document** (FL-8, §14).

**Reuse the front end, replace the back end:** the ring UI, album cards, KDS, kiosk, modifiers and tender screens (`POS_SHOWCASE_LANE.md` P1-P5) stay. `pos_core`'s complete-on-the-till path (M2/M3) and its own replenishment formula (M4) are DELETED in the same change (deletion budget). Backflush (AutoBOMOrder) then happens where the order is completed, at head office. **Divergence named in advance:** a receipt total is the till's arithmetic; the order total is head office's (derived, FL-2). `PriceActual` keeps them equal for price, while tax rounding must be judged by a witness (receipt total == imported order GrandTotal, to the cent).
### §2.3 The ERPNext-style one-click "branch day close" — a friendly-ops op at head office, NOT inside the POS plugin
**Recommend: both, layered.** The legacy operations stay separate, each run by its own role and schedule (the default; the twin, §14). An opt-in friendly-ops process "**Branch Day Close**" (dictionary rows staged by `org.kernel.friendly-ops`, the M5 pattern) runs the SAME ported processes in legacy order for the branches chosen:

1. Import Orders (206, DocAction CO)
2. Import Payment (343, once ported)
3. Replenish Report (53267) for the branch warehouses
4. the report's confirm create (Movement / Purchase Order)

Each step is shown with its own result; the close stops at the first error; every step stays runnable alone. It belongs to friendly-ops, not the POS plugin: it is a head-office office operation by head-office roles, and a site without the POS plugin (importing from another till system) wants it too. **Acceptance (W-DAYCLOSE):** the one-click run and the four separate runs over the same deposits give identical books and stock (`fact_acct`, `m_storageonhand`, `m_movement`, `c_order` diff = 0); the gestures G and screens S are measured before and after (`ERP_FRIENDLY_OPS_LENS.md` §2).
### §2.4 Manufacturing (optional, unchanged)
LiberoMfg (`erp/plugins/libero_*`) or legacy's simple Production (e.g. Patio Furniture: components → parent in stock). Replenish Report's production create mode is already refused as named in the port (not core).

## §3 Phases (each: spec → RED witness → build → witness → log read; the owner's go per phase)
| Phase | What | Witness |
|---|---|---|
| P0 | **Extract, no code:** Unicenta oPOS's own screens, its local tables (ticket, lines, tenders, closed cash) and how its kitchen display receives orders (source, not memory); X of N `pos_lens`/`pos_core` features worth carrying into the standalone till; the tax rounding of a receipt vs an imported order; what Import Payment needs (legacy source lines, the model classes it calls) | evidence log |
| P1 | **The standalone till app** (own entry page, own store, offline cache, pairs as a Team device of its branch Org), depositing `I_Order` (+ the ring/receipt UI carried over) | W-TILL-DEPOSIT (receipt total == imported GrandTotal to the cent; the till wrote 0 core-document rows) + W-TILL-OFFLINE (a full shift with the network off; deposits arrive at the next Visit; nothing lost, nothing doubled) |
| P2 | **The standalone kitchen screen**: a branch-local flow till ⇄ kitchen (lines in, bump/ready out), never waiting on head office | W-KDS-BRANCH (a line reaches the kitchen and a bump reaches the till with head office offline) |
| P3 | **Port Import Payment** (343) verbatim, `I_Payment` boot overlay (the B1 route: base hash unchanged) | W-IMPORT-PAYMENT (the W-IMPORT-ORDER pattern) |
| P4 | **Retire the in-ERP POS pill**: script tags, pill gate, `pos_core` complete path, `replenishSuggest` deleted | W-POS-OFF (the ERP page byte-identical to one that never had them) |
| P5 | **Branch Day Close** in friendly-ops | W-DAYCLOSE (one click == four separate runs, books diff 0; G/S measured) |
| P6 | the film (till + kitchen at the branch → clerk imports at head office → day close / replenish → movement back) | follows W-HQ-CLERK (study §14) |

## §4 Owner questions (decide, or say "decide for me")
- **Q-a (tenders):** deposit tenders as `I_Payment` rows for Import Payment (legacy, recommended), or inside the ticket?
- **Q-b (stock on the till):** may the till show availability, read-only from head office's last published snapshot (offline it can be stale), or no stock display at all?
- **Q-c (close cash):** Unicenta's close-cash count: a declaration head office books (cash journal / bank statement import), or till-only?
- **Q-d (screens):** the till's screens — Unicenta's own layout (parity, the twin habit), or carry our lens design (`POS_SHOWCASE_LANE.md` P1-P5) into the standalone app? Recommendation: Unicenta's layout and flow as the base (twin), our modern touches (album cards, QR tender) only where Unicenta has an equivalent screen.

## §5 Payment tenders: POS domain or ERP concern? (owner, 2026-10-28: *"I wonder if it's a POS domain or ERP concern? How are credit card settlements resolved on ERP end? At POS end we should handle as Unicenta POS interfaces with those various machines including receipt printing."*)
**Answer: both, split at the device boundary.**
- **POS domain (the till app, local, offline-capable):** talking to the machines, as Unicenta does: the card terminal (it authorizes the card; the till never sees or stores a card number), the cash drawer, the receipt printer, the customer display. The tender UI (split tender, change due). What the till records is the tender FACT: type, amount, card brand, the terminal's approval code and batch reference. **Never a card number** (PCI: the pan never leaves the terminal).
- **ERP concern (head office, legacy documents):** recording the money and reconciling it. In the seed dictionary (measured):
  - `C_Payment` with `TenderType` (ref 214: Cash, Credit Card, Check, Direct Deposit, Direct Debit, Account);
  - `C_POSPayment` (AD_Table 200016) and `C_POSTenderType` (200017) for several tenders on one POS order;
  - `C_PaymentProcessor` (398) / `C_BankAccount_Processor` (200030) for ONLINE card processing from the ERP (web or back-office card entry, not a till).
- **How a card settlement resolves in legacy (the practice, to be confirmed against source in P0):**
  1. Each card tender becomes a receipt (`C_Payment` TenderType C) into a **card-clearing bank account**, allocated to the invoice. ⚠ (§12, 2026-10-28) "card-clearing" is not a legacy concept — it is only whichever bank account the receipt names.
  2. Days later the acquirer pays the batch, net of its fee, into the real bank account.
  3. That arrives as a **bank statement** (Import Bank Statement 221 / Load Bank Statement 247 from the bank's file). Its lines are matched to the receipts (Bank Statement Matcher 256, **ported**: `erp/processes/BankStatementMatcher.js`). ⚠ (§12) only the matcher SHELL is ported; legacy core ships no concrete matcher.
  4. The fee is the difference, booked on the statement line as a charge (`C_Charge`, e.g. bank fees). Cash tenders go to a cash/till account and are reconciled by the close-cash count (Q-c).
- **So the till deposits tenders as declarations** (`I_Payment` rows; Import Payment 343, legacy 572 lines, **not ported** — the same pattern as Import Orders). Head office's import creates the receipts; settlement is ordinary bank-statement work by the accounts role. **Shared prerequisite:** the Micro Finance case needs the same Import Payment port (`TEAMWORK_FRAMEWORK.md` §40).

## §6 Unicenta is a dedicated project — the owner's integration (owner, 2026-10-28)
> *"Unicenta POS also has restaurant option where there is table reservation and BPartner customer which I have imported into it in my integration together with AD_User. … Unicenta POS is a dedicated project with my integration which has setup that pulls branch info from ERP, where each POS pulls that info into its till one time first time, with products, prices, users, and loyalty list of customers. Thus this may take a when before a nice film."*

**Public record found (2026-10-28 search; the wiki pages refuse automated fetching, so their text is NOT yet read — P0 reads the source):**
- The integration began as the Openbravo POS integration "integrated to iDempiere ERP via APACHE ActiveMQ 5.5.0"; Unicenta is a fork of that project, maintained by Red1 and Eduardo Gil (Ghintech). The wiki lists version 4.6, GPLv2, with live client users in Panama.
- The POS client and a server-side `posintegration` plugin are hosted by Ghintech on Bitbucket. Setup is a standalone `POS_ACTIVEMQ` app with **POSSync** / **OrderSync** buttons.
- Wanda POS = Unicenta + ActiveMQ + iDempiere.
- Pages: [Plugin: Unicenta POS](https://wiki.idempiere.org/en/Plugin:_Unicenta_POS) · [FS Unicenta For Idempiere](https://wiki.idempiere.org/en/FS_Unicenta_For_Idempiere) · [How to activate the POSSync and OrderSync buttons](https://wiki.idempiere.org/en/How_to_activate_the_POSSync_and_OrderSync_buttons) · [Unicenta oPos to iDempiere](https://wiki.idempiere.org/en/Unicenta_oPos_to_iDempiere) · [Plugin: Openbravo POS](https://wiki.idempiere.org/en/Plugin:_Openbravo_POS) · [Plugin: Wanda POS](https://wiki.idempiere.org/en/Plugin:_Wanda_POS) · [red1 on SourceForge](https://sourceforge.net/p/red1).
- This repo already records the 2012 loop: `docs/internal/POS_ADDON_SPEC.md` §0 and the owner's thin-pipe lesson, `TEAMWORK_FRAMEWORK.md` §34.

**What the integration does, per the owner — the shape to twin:**
- **Setup pull, first time per till (ERP → POS):** branch info (the till's org, warehouse, price list — `C_POS` 748), products, prices, users (`AD_User`), customers (`C_BPartner`) with the loyalty list, and the restaurant setup.
- **In team terms these are Reference seeds (type R):** pulled once, then refreshed by an effective-dated pull (treatment table row 6, `TEAMWORK_FRAMEWORK.md` §16.17: *"Price / promo update — Reference seed (type R), pulled; effective-dated"*). This is read-only master data down; the till authors none of it.
- **Restaurant option:** places/tables and table reservations live in the till; customers come from the ERP. Whether a reservation is also an ERP record is owner Q-e.
- **Up (POS → ERP):** tickets as `I_Order`, tenders as `I_Payment`, close cash (Q-c).

**P0 adds:** read the integration's source (POS_ACTIVEMQ, posintegration, POSSync/OrderSync). Owner: the wiki blocks automated fetching here; give the source location or an export, and P0 extracts from it, never from memory. **Agreed: this is a dedicated project and its film comes later.**

## §7 Separation of concern and the team replication framework (keep an eye, owner 2026-10-28)
- **Three kinds of party, one boundary contract** (study §8.2):
  - the **apps** (till, kitchen, borrower) are Team devices that DECLARE (`I_*` rows) and read reference seeds — they run no DocAction;
  - the **head-office core** runs the legacy processes (Import Orders / Payment, Replenish Report, bank statements) by role and schedule (study §14);
  - the **comm plugin** carries and orders, and decides nothing about documents.
  - The **scriptor** compiles who receives what (the plan); a convenience such as Branch Day Close is a friendly-ops plugin over the same processes.
- **Thin pipe (§34) — a finding from §13.5 that this spec must fix, not repeat:** in W-POS-CHAIN the till received the processor's whole Complete group (**103 ops**: the order, plus the shipment, the invoice and the postings of a POS Order). That is §34 audit item (1), the fat-pipe habit. Under FL-8 the fix is **role-scoped flows** (G-6, `TEAMWORK_FRAMEWORK.md` §38.12/§38.14: the hosts read a POS star plan, a direction per role): the till receives what the plan declares for it (its ticket's status, the replenishment movement, reference seeds), never the postings. W-TILL-DEPOSIT must count bytes and ops received by the till, and judge them against the plan.
- **Branch-local flows** (till ⇄ kitchen) are plan rows with audience = the branch, so head office never sees bump events.
- **Per-role delivery is what makes all three apps scale** (§11: G-6 is a scaling requirement).

## §8 Questions added
- **Q-e (reservations):** a restaurant table reservation — till-only (as Unicenta), or also an ERP record (e.g. a resource assignment)?
- **Q-f (source):** where is the integration's source (Bitbucket Ghintech `posintegration`, the POS client, SourceForge red1)? P0 reads it.

## §9 OWNER PROPOSAL — `I_POSSales`: one view per sale, one POS import that unravels it (2026-10-28; owner: *"I would recommend a one liner 'SQLView' that joins I_Payment etc to I_Orderline. The POS import on ERP side unravels to correct models. We can rename it as I_POSSales"*)
**Measured before designing (seed):**
- **Views are read-only in the twin:** 158 `AD_Table` rows with `IsView='Y'`, 0 SQLite triggers (no INSTEAD OF write path; W-PLAN-ERP E1 says the same). ⇒ the till cannot insert INTO a view, so it still writes the two legacy import tables. `I_POSSales` is the view that presents one sale.
- **`I_Payment` (74 columns) carries no order link:** there is no `C_Order_ID` and no order document number. It has `DocumentNo`, `InvoiceDocumentNo`, `C_Invoice_ID`, `TenderType`, `CreditCardType`, `PayAmt`, `Orig_TrxID`, `TrxType`. Its card-number columns (`CreditCardNumber`, `CreditCardVV`, `CreditCardExpMM/YY`) stay EMPTY from a till (§5, PCI).
- **No `I_POSSales` exists** in the seed or the docs: it is a new dictionary object.
**Design (the owner's proposal, made concrete):**
- **Deposit (till, unchanged legacy shape):** ticket lines → `I_Order` (`DocumentNo` = the ticket key, §13.5); tenders → `I_Payment` with **`DocumentNo` = the same ticket key**, `TenderType`, `CreditCardType`, `PayAmt`, the terminal's approval code in `Orig_TrxID`. ⚠ (2026-10-28, `TEAMWORK_FRAMEWORK.md` §40.2) corrected: the approval goes in legacy's processor-response columns `R_PnRef` / `R_AuthCode` (+ `R_Result`, `R_RespMsg`, `IsApproved`), which Import Payment copies onto the receipt; `Orig_TrxID` keeps its legacy meaning (the original transaction of a void/credit).
- **`I_POSSales` = ONE SQL view:** `I_Order` lines joined to their `I_Payment` tenders on the ticket key, plus per-ticket totals (lines total vs tenders total = a visible mismatch before import). `AD_Table` IsView='Y' with its `AD_Column` rows. It gives the clerk ONE window per sale ("Import POS Sales") instead of two import windows.
- **"Import POS Sales" process (head office, a clerk role) unravels each ticket, all-or-none, through the LEGACY processes only:**
  1. Import Orders (206) for that ticket's lines → ONE completed POS order (WR also makes its shipment + invoice);
  2. the glue step: find that order's invoice and stamp `I_Payment.C_Invoice_ID` on the ticket's tenders (an id link, no business rule);
  3. Import Payment (343) for those tenders → receipts allocated to that invoice;
  4. a ticket whose tenders do not match its total, or whose step fails, is left whole (nothing posted) with `I_ErrorMsg` on its rows — legacy's own import-error convention.
- **Where it lives — the separation:** the view, its window rows and the process row are DATA staged by the **ERP-side POS integration plugin** (`ctx.dict`, removed on stop). That is the twin of the owner's server-side `posintegration` plugin (§6), so no base-hash change and no host code. The till app carries no import logic; the comm plugin only carries the two `I_*` row kinds; Branch Day Close (§2.3) then calls "Import POS Sales" in place of the separate Import Orders + Import Payment steps.
- **Thin pipe (§34) kept:** two row kinds of identifying facts per ticket travel up. The view and the unravelling happen at head office, which is model-rich.
**Witness W-POS-SALES (spec):**
- a 3-line ticket with 2 tenders (cash + card) → the view shows 1 sale, 3 lines, 2 tenders, totals equal;
- the process makes ONE completed order, ONE invoice, TWO receipts allocated to it, open amount 0;
- a ticket whose tenders total ≠ lines total is left whole with `I_ErrorMsg`, and 0 documents are made;
- the process run twice makes nothing new (`I_IsImported`);
- the card-number columns are empty on every deposited row;
- the plugin stopped → the view, window and process rows are gone and the base hash is unchanged.
- Mutants: the invoice link step off (receipts unallocated) · all-or-none off (an order without its payments) · the total check off.
**Order:** after Import Payment (§41 agent B) — the view and process are a small step on top of the two legacy ports.

## §10 What happens ON THE TILL, housekeeping by a central OK, and the concerns — with the industry's prior art (2026-10-28; owner: *"question is what actually happens on POS side. Storing it's ready to export data with legacy table exacts makes good learning curve for legacy users. After some month's export and successful reconciliation by central, it can receive an OK code to housekeep. What other concerns should we look into? … my integration around 2012 is a prior art so we have to refer how industry handles central POS systems."*)
### §10.1 The owner's model of the till
The till stores what it will export **in legacy's exact import tables** (`I_Order` lines, `I_Payment` tenders — the `I_POSSales` view of §9 reads them), so a legacy user already knows the till's data. It keeps them until head office has imported AND reconciled them. Head office then sends an **OK code**, and the till housekeeps (purges) what the code covers.
### §10.2 How the industry runs central POS (prior art; sources at the end)
- **Oracle Retail Sales Audit (ReSA):** stores send their transaction log (RTLOG). The central sales audit loads and validates it, computes totals (incl. over/short for store balancing), and holds a **store/day** until every error is corrected or overridden; the store/day status becomes *Audited* and only then is it exported (to GL etc.). A separate step prevents exporting the same totals twice.
- **Microsoft Dynamics 365 Commerce:** store transactions are pulled to headquarters (P-job), **validated**, then **calculated and posted** as statements. The trickle-feed model splits transactional statements (orders, invoices, payments, posted continuously) from financial statements (the cash/tender reconciliation of a shift).
- **ERPNext:** POS Invoices touch no ledger while the shift runs; the **POS Closing Entry** consolidates the period's invoices into ONE Sales Invoice (a Merge Log records which), turning n × 3 ledger entries into 3–4.
- **The owner's 2012 integration** (§6) is the prior art of the same loop over ActiveMQ.
- **The common pattern, in our terms:** the store captures an immutable log → the centre audits a store/day (completeness, totals, tenders vs money) → only an audited day is posted, once → the store is told. The OK code IS that last step.
### §10.3 The OK code, in the framework we have
- **The OK is a signed statement from head office:** the G-8 mechanism (`TeamSync.publishStatement`, owner-signed, judged by the engine) with a new kind, `reconciled`:
  - `{till (device kid / C_POS), business day, last ticket number, a hash of that day's deposited rows, the Z totals it balanced against}`.
  - The till **verifies the signature and the hash against its own rows** before deleting anything. It never purges on an unsigned, forged, or older-watermark code.
- **What it keeps after a purge:** the day's Z summary (the counters), so a till can still print a past day's totals.
- **Legal retention** is head office's job (the books live there; Malaysia's record-keeping period to be confirmed). The till's own retention window is a setting.
- **Close cousins already built:** the checkpoint (§13.12.3, a signed state that compacts a log) and the period close (`erp_period_close.js`). The OK code compacts the TILL's export store the same way — G-21's storage half, at the till.
### §10.4 Concerns to design for (each traced to the prior art or to our register)
1. **Business day and the Z close** (ReSA store/day, D365 shift statement, ERPNext closing, Unicenta's close-cash). One close per till per business day: totals by tender, tax, voids, discounts, and a non-resettable grand-total counter. They travel as a declaration (Q-c answered by the prior art: yes, a declaration). The business day comes from the shift open, not the wall clock (a till's clock can drift; a late-night shift crosses midnight).
2. **Central audit gate before posting.** "Import POS Sales" runs only for a till/day whose Z has arrived, whose ticket numbers have no gap, and whose lines and tenders balance the Z. Errors are corrected or overridden by an auditor role (ReSA). The import is the posting step, run once (`I_IsImported` + the unique index).
3. **Completeness: gaps and duplicates.** Ticket numbers are contiguous per till; a gap report is shown before the OK. Duplicates are already refused (ticket key + `c_order_documentno`, §13.5).
4. **Voids, returns, refunds, discounts, manager overrides, drawer opens.** Loss-prevention audit rows travel too: Unicenta keeps removed lines and drawer-open events. Returns at another store = G-11 / §39.
5. **Price and tax at the time of sale.** The ticket carries the price paid (`PriceActual`, honoured by Import Orders) and its tax. Promotions are effective-dated reference seeds. The receipt total must equal the imported order's GrandTotal to the cent (tax rounding witness).
6. **Tenders and card settlement** (§5): the terminal's batch close totals vs the acquirer's payout vs the bank statement.
7. **E-invoicing (Malaysia, LHDN MyInvois).** Sources agree that B2C sales may be submitted as a **consolidated e-invoice within 7 days after month end**, and that a buyer who asks for an individual e-invoice gets one. Frequency and thresholds differ between sources: **confirm against LHDN's current guideline before building.** In our split: head office submits (never the till); the till only captures the buyer's tax id when asked.
8. **Per ticket vs consolidated posting.** Legacy iDempiere makes one POS order per ticket (what we twin by default). ERPNext and D365 consolidate per shift/day to cut ledger volume. Consolidation is a friendly-ops option at volume, not the default (G-20/G-21 scaling).
9. **Devices from a browser till.** Receipt printer, cash drawer, scale, scanner, card terminal: a browser needs WebUSB/WebSerial or a small local bridge, and card terminals usually run "semi-integrated" (the POS sends the amount, the terminal handles the card). A P0 measurement for the standalone till.
10. **Offline capacity and device loss.** Storage quota and the number of days a till may run offline (alarm before full). A lost or stolen till: device revoke (roster), and its deposits stay signed. Training mode (tickets that never export). Customer data on the till falls under Malaysia's PDPA.
11. **Restaurant.** Open tables shared by several tills in one branch (Unicenta's shared tickets) and reservations = branch-local state (§7), never head office's.
### §10.5 Phases this adds
- **P0:** Unicenta's own tables and close-cash from source (Q-f).
- **W-TILL-Z:** a day's Z balances against its deposits.
- **W-OK-HOUSEKEEP:** a signed OK purges exactly the covered rows; a forged or older one purges nothing; the Z summary survives.
- **W-AUDIT-GATE:** an unbalanced or gapped day is not imported.
### §10.6 Sources (2026-10-28 search; vendor blogs flagged where used)
Oracle Retail Sales Audit: https://docs.oracle.com/cd/E79623_01/rms/pdf/160C/html/resa_ug/resa-import.htm · https://docs.oracle.com/cd/E79792_01/resa/pdf/141/html/user_guide/resa-totals.htm · https://docs.oracle.com/cd/E79623_01/rms/pdf/160C/html/resa_ug/resa-auditing.htm · https://docs.oracle.com/en/industries/retail/retail-merchandising-foundation-cloud/21.0/rmsoa/prevent-duplicate-export-total-values-resa-sapreexp.htm — Dynamics 365 Commerce: https://learn.microsoft.com/en-us/dynamics365/commerce/trickle-feed · https://learn.microsoft.com/en-us/dynamics365/commerce/fin-recon · https://learn.microsoft.com/en-us/dynamics365/commerce/valid-checker — ERPNext: https://docs.frappe.io/erpnext/pos-invoice-consolidation · https://docs.frappe.io/erpnext/user/manual/en/point-of-sales · https://discuss.frappe.io/t/feature-erpnext-v13-new-point-of-sale-beta-testing — MyInvois (secondary sources, to confirm with LHDN): https://vatcalc.com/?p=17543 · https://www.hashmicro.com/my/blog/consolidated-e-invoice/ · https://www.cleartax.com/my/en/consolidated-einvoicing-malaysia · https://paydibs.com/?p=30227

## §11 OWNER ANSWERS (2026-10-28)
- **Q-f (source):** *"Unicenta integration source AFAIR you can see in my integration project. There was a middleman postbox ActiveMQ now it's just a shell relay."*
  - Found: **`~/Projects/POSIntegration2`**, an OSGi plugin (`plugin.xml`, `OSGI-INF/PluginDocEvent.xml`, `lib/activemq-all-5.18.1.jar`, one commit *"POSIntegration fresh commit to bitbucket"*).
  - Java: `Export2Queue.java` (674 lines, ERP → POS master data), `ImportQueue2Order.java` (266) / `ImportQueue2Order2.java` (247) (POS → orders), `MQClient.java` (98).
  - Migrations: `01_POSActiveMQ_Synchronisation`, `02_posSynchWorkflow`, `03_handleActiveMQ`, `04_SetQueue4Customers`, `05_POSLocatorName`, **`06_ACK_EraseQueues`**. That last one is the 2012 prior art of §10.3's OK code: an acknowledgement that lets the queue be erased. ⚠ (§12) overstated: `06_ACK` adds an `ACK` parameter on export process 53271 that the Java never reads; the only real ack in 2012 is the broker ack after parse. The signed central OK has no 2012 precedent.
  - ActiveMQ (the middleman post box) = today's shell relay (the comm pipe, §34).
  - P0 (agent A, `TEAMWORK_FRAMEWORK.md` §41) extracts from these files.
- **Where the ERP side lives:** *"Must be a plugin on the admin side under SystemAdmin role."* The head-office POS integration is ONE plugin that installs and runs under **System Administrator** (role 0) — the twin of `POSIntegration2` as an iDempiere plugin. Its contents: the master-data publish for the tills' first-time pull (`Export2Queue`'s job), `I_POSSales` + "Import POS Sales" (§9), and the OK-code issue (§10.3). The till carries none of it.
- **The Micro Finance answers** (renewed certificate = recurring invoice; the phone's own unlock, the sender check already central) are in `TEAMWORK_FRAMEWORK.md` §40.

## §12 AGENT A EXTRACTION (2026-10-28) — the owner's 2012 POS integration + legacy POS payment/settlement path
Read-only extraction (`TEAMWORK_FRAMEWORK.md` §41 agent A). Every line cites a file:line. Paths: **P** = `~/Projects/POSIntegration2/src/org/adempiere/process/`, **M** = `~/Projects/POSIntegration2/migration/`, **L** = `~/idempiere-dev-setup/idempiere/` (`org.adempiere.base/src/org/compiere/model` = **LM**, `org.adempiere.base.process/src/org/compiere/process` = **LP**), **T** = `~/bim-ootb` at `origin/main` 464587bb (the checkout is at c2dbc70c; files read with `git show origin/main:`). The `idempiere` postgres was NOT reachable (connection refused, port 5432), so nothing below comes from legacy data; only from source and the twin's `erp/ad_seed.db`.

### §12.1 The 2012 integration — what it actually is
- **Transport:** ActiveMQ over STOMP, port hard-coded 61613 (`P/MQClient.java:25`, `P/ImportQueue2Order.java:69`). Messages are sent persistent, inside a STOMP transaction (`MQClient.java:32-37`). Host and queue path are process parameters `LinkURL` / `Link` / `LinkProducts` / `LinkCustomers` / `LinkUsers` (`Export2Queue.java:84-93`, `ImportQueue2Order.java:52-57`); the import default queue is `/queue/Orders` (`ImportQueue2Order.java:39`), the sample sender uses `/queue/Products`, `/queue/Customers` (`~/Projects/POSIntegration2/src/TestMQ/QueueTestSend.java:48-49`). **There are no queue tables in the ERP**: the queue is the broker. Registered processes: only `Export2Queue` and `ImportQueue2Order` (`~/Projects/POSIntegration2/plugin.xml`); `ImportQueue2Order2` is not registered.
- **The POS-side producer (Unicenta/Openbravo client) is not in this repo** (searched all of `~/Projects/POSIntegration2`, `~/Projects` top level has only this one POSIntegration dir). The order XML shape below is inferred from the consumer's parser; there is no sample order message (`TestMQ` has Products and Customers samples only).

### §12.2 ERP → POS (`Export2Queue.java`, process `AD_Process_ID=53271`, `M/01…sql:468`)
| Kind | XML `<type>` | Fields sent (exact tag names) | Source lines |
|---|---|---|---|
| Products | `openbravoPOS` | `DocType`=M_Product, `POSLocatorName` (the warehouse name), `M_Warehouse_ID`, `isInTransit`, `ProductName` (URL-encoded), `QtyOnHand`, `M_Product_Category_ID`, `CategoryName`, `M_Product_ID`, `C_TaxCategory_ID`, `TaxCategoryName`, `C_Tax_ID`, `TaxRate`, `TaxName`, `UPC` (falls back to the product id), `PriceList`, `PriceLimit` | `Export2Queue.java:312-507` |
| Customers | `openbravoPOS` | `DocType`=C_BPartner, `CustomerName`, `Value`, `IsActive`, `Description`, `C_BPartner_ID`, `Address1`, `TotalOpenBalance`, `SalesRep_ID`, `SalesRep_Name`, `EMail`, `Phone`, `Phone2`, `BPartnerBirthday`, `BPartnerGroup` | `509-631` |
| Users | `Users` | `AD_User_ID`, `Name`, `IsActive` (only users of the org whose BP is `IsSalesRep='Y'`) | `633-673`, query `276-306` |
- **Branch / till identity:** there is no `C_POS` read anywhere (searched `C_POS|MPOS` in all three Java files: not found). A till is identified by the **org** (`pAD_Org_ID`, `Export2Queue.java:98`) and its **warehouse** (locators of non-in-transit warehouses of that org, `346-348`; the warehouse **name** is the key the POS echoes back as `POSLocatorName`). Price comes from one `M_PriceList_Version_ID` parameter (`112-115`, `336-344`); products without a price in that version are skipped (`340`); products with on-hand ≤ 0 are skipped per locator (`365`).
- **Delta pull, not full:** "since last run" is the `Updated` time of the previous finished `AD_PInstance` of process 53271 (`152-159`, `229-236`, `279-286`); parameter `SendAll=Y` resets it to 2000-01-01 (`116-118`, `158`, `198-199`). Products count as changed if the product, its price, or its storage changed (`161-165`).
- **Not sent:** payment methods / tender types, tax rates beyond the product's tax, bank accounts, loyalty points, promotions (searched `payment|tender|cash|loyal` in `P/*.java`: only the single hit in §12.3).

### §12.3 POS → ERP (`ImportQueue2Order.java`, process `53272`)
- **It does NOT write `I_Order`.** It creates `MOrder` / `MOrderLine` directly (`ImportQueue2Order.java:149`, `237`, `261`). The migration text still says "write to I_Order table" and names class `org.idempiere.process.ImportQueue2AD` (`M/01…sql:558`) — stale; the Java class is `org.adempiere.process.ImportQueue2Order`. Migration `05` did add a column `I_Order.PosLocatorName` (`M/05…sql:92-93`), but nothing in the Java reads or writes it (the Java looks the warehouse up by name in `M_Warehouse`, `ImportQueue2Order.java:178-182`).
- **Message shape the parser expects** (`<detail>` elements; read as a sequential state machine, element ORDER matters — the 3rd child must be `AD_Org_ID`, `143-146`): `DocTypeName` (must equal `POS Order`, `132`, `159-160`), …, `AD_Org_ID`, `DateOrdered`, `POSLocatorName`, `BPartner` (name; empty → the partner named `Standard`, `186-196`), `UserName` (→ `SalesRep_ID`, `203-208`), `DocumentNo`, `MachineName`, `M_Product_ID`, `QtyOrdered`, `paymentType`, `PriceActual`.
- **Ticket key = a LINE key, not a header key:** `OrderLine.Description = DocumentNo + " POS:" + MachineName` (`210-214`, `239`); the code comment says it is "UUID ticket + line no + machine no" (`222`). There is no ticket-header key on the ERP order.
- **Idempotency:** only one place. When an **existing order of the same BPartner + Org with `DocStatus='IP'`** is found (`216-218`), the new line is skipped if an order line with the same `Description` exists (`223-229`). So duplicates are caught only inside that open order; for a ticket whose customer has no open IP order there is no duplicate check (the author's own `//TODO check for existing ticket ID from POS`, `120`).
- **The 2012 model merges tickets:** all lines for one BPartner+Org go into ONE running `IP` order, not one order per ticket (`216-221`). That is the opposite of legacy POS semantics (one POS order per ticket) and of our spec (§9).
- **Doc type / DocAction:** `order.setC_DocTypeTarget_ID("WR")` — the `String` overload takes the doc SUBTYPE (`LM/MOrder.java:662`), i.e. `POS Order`; `paymentType=="debt"` switches to the on-credit subtype (`ImportQueue2Order.java:248-251`, `MDocType.DOCSUBTYPESO_OnCreditOrder`); `DocStatus` is forced to `IP` and `DeliveryRule` to Force (`232-233`). **`processIt` / `DocAction` never appears** (searched `processIt|DocAction` in the file: not found): the order is never completed, so no shipment, no invoice, no payment. `doProductionPlan()` and `doReplenish()` are empty stubs (`107-116`; `Order2` drops the calls).
- **Payments / tenders:** NOT carried. The only payment datum is `paymentType` = "debt" or anything else (`248-251`). No amount, no tender type, no card brand, no approval code. (Searched `payment|tender|cash|C_Payment|C_POSPayment` in `P/*.java` and `M/*.sql`: only that one hit.) So **the 2012 integration never solved tenders** — the owner's §9 `I_Payment` design is new ground, not a port.
- **Errors:** wrong org → exception "Importing into wrong Client or Org" (`164-169`); a null warehouse/partner is an unhandled NPE (`181`, `197`); the loop ends on STOMP "Read timed out" (`88-90`); there is no per-row error column and no dead-letter. A parse that created fewer lines than records returns "WARNING!" (`79-83`) **but the message is still acknowledged** (`85-86`).
- **`ImportQueue2Order2` differs from `ImportQueue2Order` in exactly two things** (diffed): (a) `MOrder order` is a local variable of `parseXMLString` (so the running order resets per MESSAGE) instead of a field that survives across messages in one run (`Order.java:42` vs `Order2.java:109`); (b) the two stub calls `doProductionPlan()/doReplenish()` are removed. Everything else, including the TODO and the merge-by-customer behaviour, is identical.

### §12.4 The ACK / erase (`M/06_ACK_EraseQueues_postgresql.sql`) — corrects §11
- `06` does two things (`M/06…sql:3-19`): adds a process parameter **`ACK`** to process 53271 (Export to Queue), `Name='Erase Last Queues'`, default `N`, help "Erase last messages from Product/Customer queues … Keep both Products and Customer Queue Paths blank for this to work"; and sets two `AD_SysConfig` values (`50002`='pass', `50003`='remarks') — their meaning is not stated in the file (not found; searched all `M/*.sql`).
- **The Java never reads `ACK`** (searched `ACK` in `P/*.java`: only the STOMP ack-mode constants; `Export2Queue.prepare()` has no branch for it, so the parameter would fall to "Unknown Parameter", `Export2Queue.java:124-127`). It is dictionary-only; the erase is done by the migration's help text "To erase, leave them blank" (`M/03…sql`), i.e. an ERP-to-POS master-data queue housekeeping, **not** a POS-ticket housekeeping.
- **The only POS→ERP acknowledgement is the STOMP client-ack the ERP sends after it has parsed a message** (`ImportQueue2Order.java:71`, `85-86`; `IsTest=Y` skips the ack so the queue can be re-read, `85`, `M/01…sql:561`). The consumer (ERP) tells the broker to drop the message; **nobody reconciles anything, and the till is not told**.
- **So §11 is half right:** the 2012 loop has the *idea* of a central erase, but it is a transport ack at import time, not "after months of export and successful reconciliation by central, an OK to housekeep" (§10.1). The §10.3 signed `reconciled` statement has NO 2012 precedent in code; it is new design, and should be described that way.

### §12.5 Legacy iDempiere — the POS payment / settlement path
- **POS order doc subtype WR** (`LM/MOrder.java:650`). On Complete a WR order auto-creates its shipment (`2178-2191`, rule `2252-2258`) and its invoice (`2198-2209`), then `createPOSPayments()` (`2211`).
- **`C_POSPayment`** (`LM/X_C_POSPayment.java`): columns include `C_Order_ID`, `C_POSTenderType_ID`, `TenderType`, `PayAmt`, `CreditCardType`, `CreditCardNumber`, `VoiceAuthCode`, `A_Name`, `CheckNo`, `RoutingNo`, `AccountNo`, `IBAN`, `SwiftCode`, `Micr`, `IsPostDated`, `DatePromised`, `DepositGroup`, `C_Payment_ID`, `Processed`. It is written by the **mixed-payment form** only in the UI (`org.adempiere.ui.zk/WEB-INF/src/org/adempiere/webui/apps/form/WPaymentFormMixedPOS.java`, selected for `PAYMENTRULE_MixedPOSPayment`, `DefaultPaymentFormFactory.java:40`); the model refuses a new tender once the parent order is processed (`LM/MPOSPayment.java:80-88`).
- **`createPOSPayments()` rules** (`LM/MOrder.java:2291-2388`): runs only for sales, subtype WR **and `PaymentRule='M'`** (`2294-2298`); needs the order's invoice (`2301-2304`); **the sum of `C_POSPayment.PayAmt` must equal the invoice GrandTotal exactly or the order goes Invalid** with `@POSPaymentDiffers@` (`2308-2318`); the receipt goes to the **default bank account of the order's Org + Currency** (`IsDefault DESC`, error `@NoAccountOrgCurrency@`, `2320-2327`); doc type = the Org's AR Receipt doc type else the first (`2329-2340`); a tender is skipped when its `C_POSTenderType.IsGuarantee` or the row `IsPostDated` (`2344-2348`); each other tender becomes a `C_Payment` (TenderType, card type/number/auth code, routing/account/IBAN/check, `PayAmt`, `C_Invoice_ID`=the invoice, **no `C_Order_ID` to avoid the prepayment flag**, `C_POSTenderType_ID`) that is Completed at once (`2349-2395`), and the `C_POSPayment` row is stamped with `C_Payment_ID` and `Processed`.
- **`C_POS_ID` on the order:** its only effect in core is that the invoice then does NOT auto-create a cash payment (`LM/MInvoice.java:2001-2011`, `fromPOS = order.getC_POS_ID() > 0`). **Nothing in core sets it** (searched `setC_POS_ID` across `L`: only the generated `I_/X_` accessors) — an external POS client does. `C_POS` (`LM/X_C_POS.java`) holds `C_BPartnerCashTrx_ID`, `C_BankAccount_ID`, `C_CashBook_ID`, `C_DocType_ID`, `M_PriceList_ID`, `M_Warehouse_ID`, `C_POSKeyLayout_ID`, `CashDrawer`, `IsModifyPrice`, `AutoLogoutDelay`. `C_POSTenderType` (`LM/X_C_POSTenderType.java`): `TenderType`, `IsGuarantee`, `IsPostDated`, `Name`, `Value`.
- **Default payment rule is On Credit (`P`)** (`LM/MOrder.java:448`), so a WR order made WITHOUT `PaymentRule='M'` leaves an OPEN invoice and no payment.
- **Import Orders (`LP/ImportOrder.java`, 809 lines):** no `PaymentRule`, no `C_POS_ID`, no `C_POSPayment` (searched `PaymentRule|C_POS|POSPayment` in the file: only Payment*Term*); the twin's seed confirms `I_Order` has neither column. **Default `DocAction` is Prepare** (`:55`; seed default `PR`), and the WR shipment+invoice fan-out happens only in `completeIt`, so the caller MUST pass `DocAction=CO`. Header split rule: a new order starts whenever BPartner, BillTo, Location **or `DocumentNo`** changes while reading `ORDER BY C_BPartner_ID, BillTo_ID, C_BPartner_Location_ID, I_Order_ID` (`:640-641`, `:661-666`) — so a ticket's lines must be **contiguous in `I_Order_ID`** or the ticket splits into several orders with the same DocumentNo. `DocTypeName` resolves by `C_DocType.Name` (`:134-142`) — the 2012 name `POS Order` works unchanged. `PriceActual` is honoured when non-zero (`:750-751`). Idempotency = `I_IsImported` only (`:103`, `:119`). Failure model: an order whose `processIt` fails throws (`:670-675`), caught by the one outer `catch` (`:786-790`) — **the rest of the batch is abandoned and earlier orders stay**; it is NOT all-or-none per ticket.
- **Import Payment 343 (`LP/ImportPayment.java`, 572 lines):** creates one `MPayment` per `I_Payment` row (`:472-531`). **`DocAction` default is null = the payment is saved but NOT completed** (`:52`, `:543-551`) → no allocation until `DocAction=CO`. A **bank account is mandatory**: from `BankAccountNo`(+routing) or the process parameter `C_BankAccount_ID` (`:140-186`), else `ERR=Invalid Bank Account`. The invoice link: `C_Invoice_ID`, or **`InvoiceDocumentNo` → `MAX(C_Invoice_ID)` with the same DocumentNo and client** (`:268-277`; ambiguous across doc types/orgs). Defaults: `TrxType='S'` (`:368-375`), **`TenderType='K'` (Check)** (`:377-384`) — wrong default for a till, so the till must always send TenderType. Checks: payment↔invoice↔BPartner consistency (`:308-362`); `DocTypeName`/doc type required (`:386-404`); optional `ChargeName`→`C_Charge` (`:428-442`), `ChargeAmt`, `Orig_TrxID`, `R_AuthCode`, `R_PnRef`, `R_Info` copied (`:519-528`). **No order link and no duplicate check except `I_IsImported`.** Allocation to the invoice happens when the payment completes, in the credit manager (`LM/credit/CreditManagerPayment.java:74` → `LM/MPayment.java:2298-2303`, `allocateInvoice` `2369-2416`).
- **Card settlement against the bank:** `C_BankStatementLine` carries `C_Payment_ID`, `StmtAmt`, `ChargeAmt` + `C_Charge_ID` (`LM/MBankStatementLine.java:152-214`: a non-zero ChargeAmt REQUIRES a charge). Completing the statement marks each referenced payment `IsReconciled` (`LM/MBankStatement.java:423-431`; deposit-batch lines `438-444`; undone on void `569-585`). Matching imported lines to payments is done by `BankStatementMatcher` (`LP/BankStatementMatcher.java:57-174`, over `C_BankStatementMatcher` rows ordered by `SeqNo`, each naming a class); **core ships NO concrete matcher** (searched `BankStatementMatcherInterface`: only the interface, the factory, and `org.idempiere.test` fakes) — without a plugin the clerk links lines by hand. `ImportBankStatement` (`LP/ImportBankStatement.java`, 540 lines) fills `I_BankStatement` → `C_BankStatement`. Net of the acquirer's fee = the statement line's `ChargeAmt` on a `C_Charge`. **"Card clearing account" is not a core concept** — it is only "which `C_BankAccount` the receipt names", chosen by the default-account query above or by the import's bank account.

### §12.6 Map to the twin (T = `origin/main` 464587bb)
| Legacy / 2012 piece | Twin today | Missing |
|---|---|---|
| Import Orders 206 | ported: `T/erp/processes/ImportOrder.js` (379 lines), reads `AD_Process_Para` defaults, savepoint per processIt, unique-index refusal `§IMPORT_ORDER_COLLISION` (`:19-22`) | per-ticket all-or-none is partly there (savepoint per document), but a failure still stops the batch like legacy |
| `I_Order` table | physical DDL in `T/erp/ad_import_tables.js:15` (the only table there) | — |
| `I_Payment`, `I_BankStatement` | dictionary rows only (`ad_seed.db`, `I_Payment` has the 74 columns incl. `TenderType`, `Orig_TrxID`, `InvoiceDocumentNo`, `R_AuthCode`); **no physical table** (`ad_import_tables.js` lists `i_order` only) | DDL + `ad_import_tables` entry — agent B's first step |
| Import Payment 343 | seed process row only (`ad_process` 343 `org.compiere.process.ImportPayment`); no JS in `T/erp/processes/` (listing checked) | the whole port (572 Java lines) |
| Import Bank Statement 221 / Load 247 | seed rows only; no JS | not ported (§5's "Load Bank Statement" step is not available in the twin) |
| Bank Statement Matcher 256 | ported shell `T/erp/processes/BankStatementMatcher.js` — same as legacy it needs a registered matcher (`:5-8`) | a matcher plugin for acquirer payouts |
| Payment Complete → allocate to invoice | ported: `T/erp/model_invoice.js:414-447` (CreditManagerPayment/allocateIt) | — |
| WR order + invoice + `fromPOS` | ported: `T/erp/model_order.js:199-201`, `T/erp/model_invoice.js:150`, `195-196`; `pos_core.js:99-102` sets `c_pos_id` | — |
| `createPOSPayments` (C_POSPayment, PaymentRule `M`) | **named, not ported**: `T/erp/model_order.js:202` returns 'IN' so a mixed-tender WR order cannot complete; `C_POSPayment` is only a table-map entry (`ad_table_map.js:31`, `manifest.json:5188`) | the 100-line `MOrder.java:2291-2388` rule, if the mixed-tender route is wanted |
| Tenders in the POS addon | none (searched `payment|tender` in `T/erp/pos_core.js`: only the credit-gate `paymentrule`) | the whole tender capture |
| `Export2Queue` (master data down) | no code (searched `T/erp` for `Export2Queue|POSSync|openbravo|ImportQueue2`: not found); spec §6 maps it to a Reference seed | the plugin publish step |
| 2012 ACK / erase | none | new design (§10.3) |

### §12.7 What agents B and G need from this
1. **Agent B (Import Payment):** port with its two legacy traps kept: `DocAction` default null (must be passed CO to get an allocation) and `TenderType` default `K`. Needs a bank account (param) — the till has none, so head office supplies it. The seed rows for the process exist; the missing pieces are the `I_Payment` DDL and the JS port. Copy `ImportPayment.java:268-277` (`InvoiceDocumentNo` → invoice) faithfully, ambiguity included.
2. **Agent G (I_POSSales + Import POS Sales):** call Import Orders with `DocAction=CO` (not the Prepare default), otherwise no shipment and no invoice exist for the glue step. Keep each ticket's `I_Order` rows contiguous and `DocumentNo` identical on all of them. `DocTypeName='POS Order'` is the same name the 2012 integration used.
3. **Per-ticket all-or-none is NOT a legacy behaviour** (ImportOrder abandons the batch at the first failing order; ImportPayment logs and continues): it has to be built in G's process (savepoint per ticket), with `I_ErrorMsg` as the report.
4. **`I_Order` cannot carry `PaymentRule` or `C_POS_ID`** (measured in the seed), and the default `PaymentRule` is `P`, so an imported WR order's invoice is OPEN: the Import Payment route (§9) is the only importable tender route. The legacy-native route (C_POSPayment + `M`) needs the tenders in place BEFORE the order completes and demands tenders == invoice GrandTotal to the cent; it is a different design (one process, atomic in legacy itself) and would need `createPOSPayments` ported.
5. **Receipts are `C_Payment` with no `C_Order_ID`** in legacy POS (`MOrder.java:2374`, comment "to avoid the prepayment flag"). Do not link the I_POSSales receipts to the order either; the invoice is the link.
6. **The ticket key:** 2012 used a line key (`DocumentNo + " POS:" + MachineName`) and merged tickets by customer; both are weaker than §9's header key. Include the machine (till) id in the key, since DocumentNo alone is only unique per till.
7. **No card number ever:** `C_POSPayment.CreditCardNumber` and `I_Payment.CreditCardNumber` are copied verbatim into `C_Payment` by legacy (`MOrder.java:2358-2361`, `ImportPayment.java:490`); the till leaves them empty (as §9 says), and the witness should assert that on `C_Payment` after the import too.

### §12.8 Contradictions with §5–§11 as written
- **§11 "06_ACK = the 2012 prior art of the OK code"**: overstated. It is a dictionary parameter on the ERP→POS master-data export that the Java never reads; the only real acknowledgement is the broker ack at import time (§12.4). No 2012 code reconciles or tells the till.
- **§6 "tickets as I_Order, tenders as I_Payment" up** describes the TARGET design; the 2012 integration wrote `MOrder` directly, never `I_Order`, and carried no tenders (§12.3).
- **§9 step 1 "Import Orders makes ONE completed POS order"** is true only with `DocAction=CO`; the default is Prepare (§12.5).
- **§9 step 3 "Import Payment makes receipts allocated to that invoice"** is true only with `DocAction=CO` and a bank account; the default saves uncompleted payments (§12.5).
- **§5 "card-clearing bank account"** is not a legacy construct (§12.5), and **"Bank Statement Matcher ported"** is only the shell: no matcher exists in core or the twin, and Import/Load Bank Statement (221/247) are not ported.
- **§9 "2012 integration → no base-hash change" / §10.2 "2012 integration = prior art of the same loop"**: fine for master-data-down and orders-up, but not for tenders or housekeeping (§12.3-§12.4).

### §34.D FILM v2 RESULT (2026-11-05; branch `film/unicenta-till-v2`, pipeline `scripts/film_unicenta_till/`)
**Film:** `~/Videos/UnicentaPOS_SQLiteWASM_narrated_EN_AFTER_2026-11-05_v2.mp4`, **314.3 s**, 7,543 frames at 24 fps (v1 287.2 s, never overwritten). Built by `MODE=B build.sh` against bim-ootb `origin/main` (read-only worktree `/tmp/wt-film-ootb`); all ten recorded beats were re-recorded (v1's live log was not kept, so the §TILLFILM_FACT checks needed a fresh run); CPU only.
| Witness of the cut (`out/witness.log`) | Verdict |
|---|---|
| frames == silent picture | PASS 7,543 == 7,543 |
| longest silence >= 4 s | PASS 6.2 s (bar 7 s) |
| loudness | PASS -16.3 LUFS |
| subtitle zone (crop 1920x230+0+850, 629 frames at 2 fps) | PASS 0 non-empty |
| numbers guard (2 planted controls caught) | PASS |
| live facts (`livecheck.js`) | PASS 18 checked |
| `§NARR_FIT` | PASS 17/17 DETAIL |
| `§NARR_TONE` | PASS 0 WRONG of 18 |
**What changed (owner §34.C):**
- `pdfcrop.js` (new) cuts the p23 sales screen and the p50 diagram out of `~/Downloads/openbravoPOSGuide.pdf` (boxes from `pdftohtml -xml`, `pdftoppm` at 300 dpi, image box only); the PDF is not committed. It also saves `pdftotext` of p1, p23, p50 under `out/pdf/` as fact sources.
- Beat 0: the drawn BEFORE card is replaced by the owner's p50 diagram (credited at the top); AFTER is redrawn in the same three-stack layout (head office, relay, browser till; SODA / EODA / Branch Day Close / till fetch as the four processes). The voice names three stacks, the delayed relay and no server to run.
- Chapter 1: card, then new beat `b1p` (p23 original screen, label "2011 - Openbravo POS, from RED1's integration guide", subtitle zone empty), then today's till. Dialogue: F notices the same Tools tiles, Hoe and Rake; M: that was the owner's Openbravo till of 2011, two hoes and three bamboo rakes on a single ticket, here it is today in a browser tab.
- Facts added from page text: `year2011` (p1 "September 11, 2011"), `guide_two` and `guide_three` (p23 "Click on 2 ... Hoe", "Click on 3 ... Rake-Bamboo"), `stacks3` (p50 "the 3 remotely located stacks"). `guard.js` learned "twenty eleven". **The total 57.00 is NOT spoken:** it exists only inside the screen image, not in the page text, so no fact could be read from `pdftotext` (the image on the card shows it).
- Credits (card + voice): "the owner's own 2012 Openbravo POS -> ADempiere / iDempiere integration over ActiveMQ, the delayed EODA / SODA relay (copyleft RED1)". Ghintech is no longer named anywhere in the film.
- Timing: +27.1 s. b0a 15.0 -> 18.5 s, b0b 13.6 -> 19.3 s, new b1p 14.9 s plus the existing 3.6 s chapter card; recorded beats re-timed by the same measured-start rule (`out/timeline.json`).

## ⚠ AD-LAYER NOTE (owner, 2026-11-09)
*"extra process lens should be avoided to comply for consistent maintainability. It is precisely the idea of legacy plugins to be adopting the AD."* · *"I know some earlier lens adoption broke that rule, but now is the opportunity to begin getting it right."*
This file is cited by `erp/plugins/friendly_ops.mjs` (its "Receive payment" lens action). A payment taken from a lens must be the dictionary's own payment process re-presented, not behaviour living in the lens; see `ERP_FRIENDLY_OPS_LENS.md` ⚠ AD-LAYER NOTE and `ERP_IDEMPIERE_UX_PARITY.md` §LENS-REGISTER.

## §FILM-TILL-FINDINGS 2026-12-27 (found while filming FILM_GUIDE_SCRIPTS §4; NOT fixed here — for a fix session)
Live pages `red1oon.github.io/bim-ootb/erp/{till,kitchen}.html` (bim-ootb origin/main dd57ad24e when read), headless Chromium, one fresh profile, no relay (the guide's "Try it now").

### F1 — kitchen: a click on Bump is lost when a redraw falls inside the press
- **Expected:** a click on Bump marks the order done.
- **Happened:** lost in 2 of 3 film takes (takes 1 and 3): press delivered inside the button, no `§KDS_BUMP`, count stayed `1 open`, till stayed `Kitchen: waiting`. Takes 2 and 4 worked; take 4 presses right after a redraw on purpose (`§BUMP_AFTER_REDRAW`), so the film does not show this defect.
- **Measured:** `#k-cards` childList replaced 5 times in 5 s; press held 1200 ms twice -> `1 open`, `1 open`; press held 20 ms -> `§KDS_BUMP ... state=D`, `0 open`.
- **Cause (read):** `erp/kitchen.js:101` calls `render()` every 1 s while there are cards; `:30` rewrites `#k-cards.innerHTML`, so the button pressed is gone at release and no `click` fires. My estimate, not measured: a 100 ms finger press would be lost about 1 time in 10. Void and line taps sit in the same container.
- **Reproduce:** ring a line, Send Order, open kitchen.html, `mouse.down()`, wait 1200 ms, `mouse.up()` on Bump.

### F2 — one browser, no relay: an already-open page never sees the other page's writes
- **Expected** (kitchen empty state: "Orders appear here when a till presses Send Order"; guide §The kitchen: the till checks every 10 s): the open kitchen shows a new order; the open till says READY.
- **Happened:** kitchen open, Send Order on the till: after 25 s (`poll_s=10`) unchanged; after reload the order is there (`§FIND_LIVE ... kitchen_open_after_25s="0 open" kitchen_reloaded="1 open"`). Bump with the till open: no notice after 25 s (chip `waiting`); after reopening the till `§TILL_KITCHEN_NOTICE order=1 seq=1 state=ready`.
- **Cause (read, not tested):** `erp/kds_link.js:13-14` peeks the branch relay; with none `peekBranch()` gives nothing (`no-branch`), and nothing re-reads the browser's own store.
- **Guide:** "Try it now" promises only the *empty* states of the kitchen. Either refresh open pages in the trial, or say on the kitchen screen / in the guide: reopen the page to see news.
- The film therefore opens the kitchen after Send Order and reopens the till for READY, and says so. The relay set-up was not exercised.

## §KDS-PRESS 2026-12-27 — fix of §FILM-TILL-FINDINGS F1 (lost Bump) and the truthful half of F2
**F1 rule:** a redraw never replaces a control whose content did not change. `erp/kitchen.js` keeps one DOM node per card, keyed (till, order); the 1 s tick writes only the clock text and `data-age` into it. A card node is rebuilt only when its own content (lines, marks, states, flags) changed; a card that left the board is removed; an unchanged node is not moved. A press held across any number of redraws on Bump, Void or a line is a click.
Not covered: a card whose content really changes under the finger is rebuilt and that press is dropped (the cook has not seen the new content).
**F2 cause (by design, not a new sync path):** the till and kitchen learn of each other's writes only through the branch box of a joined team (§19.5): `erp/kds_link.js:13-14` calls `TeamSync.peekBranch()`, which is null without a team store and a pipe (`erp/team_sync.js:878`); each page reads the browser's own store only when its engine loads. So the one-browser trial needs a reload.
**F2 rule:** the kitchen's empty text says what is true for this page. Enrolled: unchanged ("Orders appear here when a till presses Send Order."). Not enrolled: "No orders here yet. This screen has not joined the branch team: an order sent from a till in this browser shows after you reload this page."
**Witness W-KDS-PRESS** (`erp/tests/witness_kds_press.js`, one browser, no relay): ISSUE proved/disproved = a 1.2 s press on Bump / Void / a line is lost to the redraw; the unjoined empty text promises an update that does not come. Also asserts redraws happened during each press (else vacuous), the clock still advances, and the card node survives the tick.
