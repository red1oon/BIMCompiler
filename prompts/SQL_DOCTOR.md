# ⚠ DO NOT REMOVE — SQL DOCTOR (the Kernel ERP's read-only forensic inspector / doctor, a System Admin plugin module) — PHASE 0
# Scope: PHASE 0 = this spec + prior art + a MEASUREMENT on our own kernel. NO page, NO UI, and THE DOCTOR NEVER WRITES. Code + witnesses: bim-ootb branch `feat/sql-doctor-phase0`, folder `sql/doctor/` (own subfolder; `erp/`, `pdf/`, `xls/` untouched).
# READ THE LOG after every run (the `§DOC-*` lines): the exit code is not the evidence. INCONCLUSIVE, never PASS, when nothing was judged. A mutant that makes its case throw is CRASHED, not killed.
# Spec first, witness first, EXTRACT ONLY, no invented values, no AI inside; the user's eyes are never the test instrument. Privacy: GardenWorld seed + books made by the witness only; no client or home-folder database was opened.
# Sister documents: `prompts/XLS_LOCAL_EDITOR.md` §X5 (the light-tier contract; the standalone /pdf /xls /sql keep their OWN small checks and are NOT this document), `prompts/SQLiteIDEMPIERE.md` (TWIN CARDINAL RULE), `prompts/PLUGIN_SYSTEM_LANE.md` (how a module ships), `prompts/SHEET_FRONT_DOOR.md` §6/§10 (the ONE journal / hash-chain format, bim-ootb `erp/sheet_history.js`).

## §D0 The idea, the owner's words, the grunt-work map

**Owner, 2026-12-02 (verbatim):** *"examine oplog? the mysterious event sourcing? A data model history? To debug if some data is giving wrong results? In a way it is an SQL doctor in case of common mistakes or issues."*
**Owner, 2026-12-02 (verbatim, on the unit):** *"for a meaningful SQL oplog event, it should be TRANSACTION based."*
**Owner DECISION, 2026-12-02 (verbatim):** *"let /pdf, /xls, /sql be standalone; make our forensic inspector/doctor part of our Kernel ERP System Admin domain."*

**Consequences taken in this spec.**
1. The doctor is an **ERP-side System Admin plugin module** (AD-LAYER LAW item 6: outside the trade + accounting core, so it arrives through the plugin host with zero host code, §D9). It runs where the database is already in memory WITH its master data (partners, products, sequences, periods): the "reference pack" problem of a standalone page does not exist here.
2. The **unit of everything is the TRANSACTION** = one committed op group = one journal entry of `erp/ws_kernel.js` (`inTrx` -> `commit` -> `journalOf`: `{seq, actor, at, meta, ops:<count>, opsDigest, prev, hash, payload:{std, ops}}`). INSPECT shows transactions; REWIND, BISECT and CHECK stand ONLY on transaction boundaries; a bisect answers a transaction, never a bare op; a finding names the transaction that introduced it (§D2, §D3, §D4). A state *inside* a transaction is not a state (measured, §D7.5).
3. **Read-only.** Every FIX is spec-level only and goes through an existing ERP process or a kernel op group (Reset Accounting, Reset Allocation, Sequence Check, re-activate, import, a recorded edit in the document's own window); never a raw `UPDATE` of a ledger or document-status table (the Twin rule, and the main warning of every source in §D0b).
4. Standalone /sql (a plain SQLite file with no op-log) is another agent's lane (`prompts/SQL_LOCAL_EDITOR.md`); only the principle in §D9.3 is shared.

**The grunt-work map (what people go to the database for), and what the doctor does about each** — reading is the doctor's job; the risky writes stay with the ERP's own processes:

| # | Grunt work | What people do today | Doctor (read-only) | The write, if any, goes through |
|---|---|---|---|---|
| 1 | Find why a document is stuck | raw `SELECT` on status / processing flags | DOC-STUCK, DOC-STATUS-PROCESSED, POSTED-VS-FACT; the transaction card of the last transaction that touched it | the document action in its window (Complete / Re-Activate / Void) |
| 2 | Bulk fix with a preview | `UPDATE ... WHERE` | shows WHICH rows a rule names (the finding list), grouped by table; the preview is the list | the owning window / process, one recorded transaction |
| 3 | Repair import staging | edit `I_*` rows by SQL | IMPORT-ERROR names each failed row with the importer's own message | correct the row in its Import window, run the import process again (e.g. AD_Process 207) |
| 4 | Reset test data / remove duplicates | `DELETE` | DUP-TAXID, DUP-DOCNO, LINE-ORPHAN, DOC-NO-LINES | Reset Accounting (176), Reset Allocation (303), void / deactivate in the window |
| 5 | Reconcile (does A equal B?) | hand-written joins | DOC-TOTALS, DOC-GRAND, FACT-BALANCE, PAID-VS-ALLOC, STORAGE-VS-MOVEMENTS | the process that owns the number (posting, allocation, physical inventory) |
| 6 | Forensics ("who changed this, when, from what?") | no history in SQL; guess | INSPECT: a record's story = the transactions that touched it; transaction card; chain verified | n/a (read) |
| 7 | Developer tasks ("my query is wrong since...") | step through code | REWIND to any boundary, BISECT a predicate, BLAME a finding | n/a (read); risky writes (raw SQL on ledger tables) are NOT offered |

## §D0b Prior art (searched 2026-12-02; NO novelty claim)

| What | What it does | Gap against this idea | Source |
|---|---|---|---|
| **Dolt** ("git for data") | Row-level diff per commit, `dolt_diff_$table`, `dolt_history_$table` (a row's value at every commit), `dolt_blame_$table` (commit + author behind each row), `AS OF` queries, `dolt_query_diff` (compare the result of one query at two commits), `DOLT_HASHOF_DB` | A whole database engine whose COMMIT is the unit; ours is an existing ERP whose unit is the kernel transaction. Same idea of blame / history; no ERP invariants | https://docs.dolthub.com/sql-reference/version-control/dolt-system-tables · https://dolthub.com/docs/sql-reference/version-control/querying-history · https://www.dolthub.com/blog/2023-09-20-query-diff |
| **git bisect for data** | Dolt docs + a DEV article: run the same query `AS OF` successive commits to find when a result changed; no built-in `dolt bisect` found in the searched pages | The method is a script over `AS OF`; ours is a built-in over reversible transactions on an in-memory copy | https://dev.to/devopsdaily/git-bisect-for-your-data-12dd |
| **SQL:2011 system-versioned (temporal) tables** | Transaction-time history kept by the engine; `FOR SYSTEM_TIME AS OF` | History of ROW VERSIONS per table (what, when); no business transaction, no cross-table unit, no invariants | https://en.wikipedia.org/wiki/SQL:2011 · https://mariadb.com/kb/en/system-versioned-tables · https://learn.microsoft.com/sql/relational-databases/tables/querying-data-in-a-system-versioned-temporal-table |
| **Event-sourcing debugging / time-travel** | Replay events to a chosen sequence number, walk backwards watching the diff, "was the bad value written by this event?" One source's warning: replay shows THAT storage changed, not the business decision, so descriptive event names matter | The same method; our answer to the warning is the derived business label (§D2) and a minimal recorded label (§D1.5) | https://event-driven.io/en/fixing-bugs-in-event-sourcing-is-hard/ · https://www.eventstore.com/blog/how-event-sourcing-makes-for-a-better-debugging-experience-for-developers · https://softwaremill.com/things-i-wish-i-knew-when-i-started-with-event-sourcing-part-1/ |
| **SQLite `sqldiff` / session extension** | `sqldiff` emits SQL (or a changeset) turning one database into another; the session extension records changes into changesets that can be INVERTED to undo a session; needs declared primary keys; several updates to one row inside a session coalesce into one | Row-level, per session, no business meaning, no invariants; a useful precedent that "a batch of edits = one change set" (§D9.3) | https://sqlite.org/sqldiff.html · https://sqlite.org/sessionintro.html · https://sqlite.org/session.html |
| **cr-sqlite** | SQLite extension: tables become conflict-free replicated relations; `crsql_changes` is a virtual table of per-column changes with db_version / site id | Replication; not an inspector; no business transaction label | https://github.com/vlcn-io/cr-sqlite · https://vlcn.io/docs/cr-sqlite/api-methods/crsql_changes |
| **iDempiere** (the oracle) | Unposted Documents window over `RV_UnPosted`; period close disallowed while completed documents are unposted (NF11, IDEMPIERE-5576); Reset Accounting; Sequence Check; Verify processes | Each is one narrow screen; no history of how a book got wrong | https://wiki.idempiere.org/en/NF11_Period_Close_Disallow_When_Unposted_DocsExists · https://idempiere.atlassian.net/browse/IDEMPIERE-5576 · https://wiki.idempiere.org/en/UnPosted_Documents_(Window_ID-294) · https://wiki.idempiere.org/en/NF9_Reset_Accounting_Also_Without_Postings |
| **Openbravo** | Issue 11460: the single-document unpost checks for a closed period but the global Reset Accounting did not (silent skip); issue 5979: reset accounting resets only periods that are not closed. **Correction to the coordinator's note:** issue 28952 is "Period Not Updated in G/L Journal if the Accounting Date belongs to a closed period" (a callout + trigger fix), NOT the reset-accounting issue; the reset / closed-period issues are 11460 and 5979 | The evidence that "reset in a closed period leaves documents inconsistent" is a real, recurring defect class; our PERIOD-CLOSED-UNPOSTED names the residue | https://issues.openbravo.com/view.php?id=11460 · https://issues.openbravo.com/view.php?id=5979 · https://issues.openbravo.com/view.php?id=28952 |
| **Odoo** | Raw SQL `CREATE/UPDATE/DELETE` bypasses the ORM cache (needs `invalidate_cache`), pending ORM writes need `flush()` first, computed-field dependencies changed in the database are not recomputed, raw SQL bypasses security rules | The reason the doctor is READ-ONLY and every fix goes through the model layer | https://www.cybrosys.com/odoo/odoo-books/odoo-17-development/server-side-development/sql-execution/ · https://github.com/odoo/odoo/pull/190236 (cited by the search result as the computed-field example; not opened here) |
| **SAP SE16N / debug edit** | Table edit through the debugger; sources disagree whether it is logged (`SE16N_CD_KEY/_DATA`); where logged it keeps saved values, not before/after | The "weak logging, bypassed checks" warning the doctor answers with before/after per transaction and refusal to write | https://blogs.sap.com/2009/10/09/transaction-se16n-vulnerability/ · https://blogs.sap.com/2013/04/10/edit-mode-for-se16n-using-abap-debugger-scripting/ · https://leanx.eu/en/sap/table/se16n_cd_key.html |

**Honest remaining gap.** Blame / history / time-travel over data, event-sourcing replay and change sets all exist. What this repo adds is only: (a) the doctor reads the ERP's OWN transaction log (one entry = one business transaction, hash-chained, already there for the twin), so no second history is kept; (b) a business label derived from the ops by dictionary rules (§D2) when the caller did not record one; (c) invariants written once over the AD dictionary and judged at transaction boundaries, with each finding attributed to the transaction that introduced it; (d) measured limits (§D3) stated instead of hidden.

## §D1 The op-log anatomy as MEASURED (per TRANSACTION; numbers in §D7.1, logs `§DOC-ANATOMY`)

Two forms of the same history exist in the twin; the doctor reads both through ONE normaliser (`sql/doctor/oplog.js`):

| Form | Where | Unit | Carries |
|---|---|---|---|
| **kernel journal** | `erp/ws_kernel.js` `journalOf` (in memory; a host persists it as JSONL; `replayInto` replays it) | one entry per `inTrx` commit | `seq, actor, at (ISO, the host clock), meta, ops (count), opsDigest, prev, hash, payload:{std, ops}`; chain = `sha256(prev + JSON([seq, actor, meta, opsDigest]))`, payload bound by `opsDigest` |
| **page-tier `kernel_ops` table** | `erp/kernel_ops.js` `commitGroup` (the page / ledger) | one `gid` (group id) of N rows | per op row: `id, op_uuid, timestamp, op_type, parameters (the op JSON), prev_hash, op_hash, sig, gid, branch_id, user_tag`; `verifyChain` |

**Op kinds** (the whole vocabulary on the books measured): `CRUD_CREATE {table, fields}` (the row as written, id and kernel stamps included), `CRUD_UPDATE {table, id, idCol?, changes:{col:{old?, new}}}`, `CRUD_DELETE {table, id, tombstone:true, reversible:true}`; `{__opRef:n}` in `id`/`new` refers to the row op n of the SAME transaction created. (The page tier also has `DOC_ACTION`, `UNDO`, `REDO`, `PLUGIN_*`, `GRID_MOVE` ... ops; the doctor judges CRUD ops and lists the rest as "not rewound".)

**What a transaction carries (measured §D7.1):** ops per transaction, tables touched, rows per table, and what `meta` holds. `meta` is whatever the CALLER passes to `inTrx`: the shipped web-service paths record `{ws, type, id[, action]}` (`erp/ws_adinterface.js:346,442,456,466,507,516`), the request mailer `{process, documentNo}` (`erp/request_email.js:251`), nothing names the document number of a document action, a window or a process; the page-tier row has no `meta` at all (only `gid` and `user_tag`). The witness's own builder names every call with `{ws}`, so its 100% "meta present" is NOT representative; the share that can be labelled from the ops alone is the honest number (§D2).

**What has no before-image (the limits of rewind, measured):** an `UPDATE` carries `old` only for columns the model layer changed; the two stamps the applier adds (`updated`, `updatedby`, `erp/ws_kernel.js` applier) carry `new` only. A `DELETE` carries NO row image. A `CREATE` carries the whole row. So: rewinding a CREATE is exact, an UPDATE is exact for every business column, the stamps are restorable only when an earlier op in the same log set them, a DELETE is restorable only for a row the log itself created (the image is folded from CREATE + later UPDATEs). A seed row deleted by a transaction cannot be brought back from the log and the doctor says so (§D3). The `reversible:true` flag exists only on `CRUD_DELETE` and is true for every delete, including the ones the log cannot reverse (measured: the flag is a claim, not a proof).

### §D1.5 If `meta` is too thin: the MINIMAL label the kernel could record (SPEC ONLY; the kernel is NOT changed here)
`meta.label` = the leading business action as plain words, e.g. `"Complete C_Invoice 100001"` or `"Import I_Invoice (1 row)"`, written by the one place that already knows it (`ML.processIt` / the process runner / the window save), next to the `{ws}` the caller records. Cost measured in §D7.1 (bytes per transaction against the average journal entry). Until that exists the doctor derives the label (§D2) and says `derived` next to it.

## §D2 INSPECT rules (the transaction card; a record's story)

Files: `sql/doctor/inspect.js`, `oplog.js`. Read-only. Every value on a card is an op's value or an earlier op's value; nothing is guessed.

**Transaction card** = `{seq, actor, at (as recorded by the host clock, shown as "recorded by this clock", never as proof of when), label, labelSource, ops, tables:[{table, creates, updates, deletes, rows:[{kind, key, cols:[{col, before, beforeSource, after}]}]}]}`. The diff is GROUPED BY TABLE with counts (so a 30-op shipment reads "m_inout 1, m_inoutline 1, m_transaction 1, m_storageonhand ~1 ..."); a table expands to rows, a row to columns `before -> after`. `beforeSource` is `recorded` (the op's own `old`), `lineage` (the value an earlier op of the same log set) or `none` (said, never filled).

**Business label** (`labelOf`): (1) the caller's `meta.label`, else `meta.ws`, if present, then the derived document action appended; (2) else DERIVED from the ops by dictionary rules, `isDoc(table)` = the table has dictionary columns `DocStatus` + `DocAction` (the same rows the windows are built from; no table is named):
- D1 an UPDATE on a document table whose changes carry `docstatus` -> `<Action> <table> <DocumentNo>`; action words = the document-action list's own names (CO Complete, CL Close, VO Void, RE Reverse, IP In Progress, DR Draft, ...);
- D2 a CREATE on a document table -> `Create <table> <DocumentNo>`, or `Create and <Action>` when the created row already carries a finished status (the model layer folds create + complete into one CREATE);
- D3 a CREATE on a table that has `I_IsImported` (an import staging table) in a transaction that also acts on a document -> `Import <staging table> (<n> rows) -> <document label>`;
- D4 otherwise the first op: `Create|Edit|Delete <table> <key> (<changed columns without the stamps>)`, marked `derived-generic` (NOT a business label);
- several documents in one transaction: up to three, in op order, joined by ` + `, then `(+n more)`.
`DocumentNo` comes from the op's lineage, else a read of the books. **Share measured:** §D7.1 (`derivedBusinessLabel`). A transaction that only edits master data stays generic; that is stated, not dressed up.

**A record's story** = the list of transactions that touched `(table, key)`, in order, each reduced to its columns `before -> after` (`story()`); the cell address of a column is `<pk>:<col>` on sheet `<table>` (the mapping of `erp/sheet_history.js`, so a future record-history panel can reuse the sheet panel).
**Chain:** `chain()` = the kernel's own `verifyJournal` (hash chain) AND every payload against its `opsDigest`; broken at line N names the line and the reason (`prev-hash`, `content`, `payload`).
**Page-tier input:** `entriesFromKernelOps(rows)` groups `kernel_ops` rows by `gid` into the same entry shape; the same story comes out of either form (claim I2).

## §D3 REWIND / BISECT / BLAME rules (TRANSACTION boundaries only)

Files: `rewind.js`, `bisect.js`, `blame.js`.

**Why boundaries only (measured, §D7.5).** The kernel applies a transaction's ops one by one, and its own invariants hold only after the last op: the books INSIDE a transaction are a state the application never showed and no one may rely on. Measured on the sales cycle (order, shipment, invoice, payment, void): replaying each transaction op by op and judging the light invariants after every op, **59 of 87 interior states violate an invariant that holds at all 5 boundaries** (examples in the log: header written before its lines -> `TotalLines 185.25 but its lines sum to 0` / `Completed with no lines`; ledger rows posted one by one -> `accounted Dr 154.35 <> Cr 0` after op 27 of 30; `Posted=Y` before any ledger row). So a state inside a transaction is not shown, not judged, and the doctor refuses to stand there (`goto()` throws when the copy is flagged "inside"; `walkOps` exists only so this measurement can be repeated).

**REWIND** `goto(n)`: the books after transaction n (0 = before the first). It works on ONE in-memory COPY of the database (in the ERP page: `db.export()` + `new Database`, the page's own handle is never written); the bytes handed in are the TIP. Backwards: reverse the transaction's ops last to first (CREATE -> delete the key, or the matching row when the table has no key; UPDATE -> put back `old`, else the value an earlier op set, else NAME the cell unrestorable and leave it; DELETE -> re-insert the row image folded from the log, else NAME it). Forwards: replay the payload exactly as recorded. **Reversal granularity = the whole transaction.** What is NOT reversible, said in the answer: stamps (`updated`, `updatedby`) of a seed row's first update, a seed row's deletion, any op the log does not carry (writes outside the op path: none were found on the measured books, §D7.2), non-CRUD page ops.
**Cost bound:** §D7.3; beyond the bound the doctor refuses with a hand-off (a checkpoint, §D9.2, or an offline run).

**BISECT** `bisect(rw, good)`: `good(rw)` = a SELECT-predicate that is TRUE when the books answer right at the copy's current boundary. Preconditions: right at 0, wrong at the tip, wrong stays wrong; otherwise `INCONCLUSIVE` with the reason (never a culprit). Binary search over boundaries, `<= ceil(log2 N) + 2` probes. **The answer is a transaction** (`{seq, actor, at, ws, ops}`), never a bare op. A linear scan is the reference in the witness.
**BLAME** `blame(rw, checkId, targetKey)`: bisect with the predicate "the check no longer names this target"; returns the transaction card of the one that introduced the finding.

## §D4 CHECK rules: the invariant catalogue (`sql/doctor/checks.js`)

**Generic by construction (AD-LAYER LAW).** No check names a table. `Dict` reads the dictionary: *document tables* = physical, non-view tables with dictionary columns `DocStatus` + `DocAction`; *children of a header* = tables holding an `IsParent='Y'` column named like the header's key; *the ledger* = physical non-`T_` tables with `AmtAcctDr/Cr + AD_Table_ID + Record_ID`; *import staging* = tables with `I_IsImported + I_ErrorMsg`; a rule applies to every table carrying the columns it is written over (a column family), so a new document table is covered with no new code (measured: 65 document tables in the seed dictionary; each rule's denominator is in §D7.4). A check returns `judged` (the population looked at) and `findings`; `judged=0` is `INCONCLUSIVE`, never clean. Severity: error = the books are wrong; warning = suspicious or aged.

| id | Plain words | Dictionary-driven query (shape) | Legacy source (the oracle) | Sev. | The ERP's own process a fix would use (spec only) |
|---|---|---|---|---|---|
| DOC-TOTALS | A document's `TotalLines` = sum of its lines' `LineNetAmt` | doc tables with `totallines` × children with `linenetamt`: `ABS(h.totallines - COALESCE((SELECT SUM(linenetamt) FROM child WHERE fk=h.key),0)) > 0.005` | `MOrderLine` / `MInvoiceLine` `updateHeaderTax` -> `TaxCalculator.updateHeaderTax` (TotalLines = SUM(LineNetAmt)); `org.adempiere.base/src/org/compiere/model/MInvoice.java:1053` | error | re-save a line in the window (the model recomputes the header); a Completed one: Void + re-enter |
| DOC-GRAND | `GrandTotal` = `TotalLines` + its tax rows (not judged when `IsTaxIncluded=Y`) | children with `taxamt + taxbaseamt` (the tax-row shape, not a line that also has a TaxAmt) | same `updateHeaderTax` (MInvoice.java:1053) | error | as above |
| LINE-ORPHAN | every child row (`IsParent` column) points at a parent that exists | every `(table, column)` the dictionary marks IsParent on business tables (AccessLevel 1/2/3/7, not `AD_*`) whose parent table (the one whose key has that name) is unambiguous | dictionary `AD_Column.IsParent`; legacy enforces a foreign key | error | delete the orphan in its window (a recorded delete op) / restore the parent; never raw DELETE |
| FACT-BALANCE | per document, schema and posting type: accounted Dr = Cr | ledger family `GROUP BY ad_table_id, record_id, c_acctschema_id, postingtype HAVING ABS(SUM(amtacctdr)-SUM(amtacctcr)) > 0.005` | `org.adempiere.base/src/org/compiere/acct/Fact.java:506 isAcctBalanced`; `Doc.java:868` | error | Reset Accounting (AD_Process 176) for the document, then post again |
| POSTED-VS-FACT | a COMPLETED/CLOSED document is `Posted=Y` exactly when the ledger holds rows for it (the "Posted but no rows" direction only for tables that post at all: legacy orders carry `Posted=Y` with no ledger rows, psql: 313 `c_order` rows; a REVERSED allocation keeps `Posted=Y` with its rows deleted, `MAllocationHdr.java:915-922`) | doc tables with `posted` × the ledger's `ad_table_id` (from the dictionary) | `FactAcctReset` (AD_Process 176); `Doc.post` | error | Reset Accounting then the accounting processor |
| DOC-STATUS-PROCESSED | `CO/CL/RE/VO` => `Processed=Y`; `DR/IP` => `Processed=N` | doc tables with `processed` | `DocumentEngine.processIt` (status + `setProcessed` travel together) | error | run the document action again from the window |
| DOC-STUCK | no document `IP` longer than N days as of a date the caller gives (the doctor never reads the wall clock); says when all its lines are delivered and invoiced | doc tables with `updated`; children with `qtyordered, qtydelivered, qtyinvoiced` | `DocStatus IP`; Home "Unprocessed Documents" (`RV_Unprocessed`) | warning | Complete or Void from the window |
| SEQ-DOCNO | a document type's number sequence is ahead of the highest `DocumentNo` used with its prefix/suffix | per doc table: the doctype's `DocNoSequence_ID` (when `IsDocNoControlled=Y`) else the sequence `DocumentNo_<Table>`; strip prefix/suffix; numeric max vs `CurrentNext` | `MSequence.java:1049-1077 checkTableID` (the ID twin of this rule); unique index `c_invoice_documentno_target` | error | set the sequence Next Number in the Document Sequence window (a recorded update); Sequence Check (AD_Process 258) for ID sequences |
| DUP-DOCNO | no two documents of one client and type share a `DocumentNo` | doc tables `GROUP BY ad_client_id, c_doctype(target)_id, documentno HAVING COUNT(*)>1` | psql `pg_indexes`: `c_invoice_documentno_target` | error | renumber in the window / Void the duplicate |
| PERIOD-CLOSED-UNPOSTED | no completed document sits unposted in a period closed for its DocBaseType | doc tables with `dateacct, posted` × `c_doctype.docbasetype` × `c_period` × `c_periodcontrol.periodstatus IN ('C','P')` | `MPeriod.java:704-760 isOpen`; wiki NF11 / IDEMPIERE-5576; Openbravo 11460 | error | Open/Close Period (AD_Process 167) only if the owner decides; post; close again |
| DUP-TAXID | two active records of one client with the same non-empty TaxID | every table with a `taxid` column | none in legacy (psql: `c_bpartner` unique on (client, value) only) - the owner-listed common mistake | warning | merge / deactivate in the Business Partner window |
| IMPORT-ERROR | no staging row left `I_IsImported<>'Y'` with an error text | every `I_*` table | `ImportInvoice.java` and every importer (`I_ErrorMsg`) | warning | correct the row, run the import again (e.g. AD_Process 207) |
| STORAGE-VS-MOVEMENTS | since the log began, each change of on-hand per product/locator equals the sum of its recorded movements | needs the books at boundary 0 (REWIND) | `MStorageOnHand` / `MTransaction` (every storage change writes an M_Transaction) | error | Physical Inventory document |
| PAID-VS-ALLOC | `IsPaid=Y` exactly when allocations cover `GrandTotal` | doc tables with `ispaid, grandtotal` × the allocation line (a table with the header key + `amount, discountamt, writeoffamt`) × its header's `docstatus` | `MInvoice.testAllocation / getOpenAmt` | error | Reset Allocation (AD_Process 303), allocate again |
| DOC-NO-LINES | a completed document whose type has lines has at least one | doc tables with a children table having `line` or `linenetamt` | `MOrder.java:1567` `@NoLines@` | warning | Void in the window |

Not built, named: reconcile bank statement vs payments; cost layers vs `M_CostDetail`; tax-rate drift; period-gap; multi-currency source balance (`Fact.isSourceBalanced`, `Doc.isBalanced`: multi-currency documents are balanced by definition).

## §D5 Claims a witness judges (`sql/doctor/tests/witness_doctor.js`; each names the issue it proves or disproves)

Books are made THROUGH THE KERNEL'S OWN API (`sql/doctor/books.js`: `K.load()`, `inTrx`, `ML.save`, `ML.processIt`, `AP.runInTrx` for AD_Process 118 Generate Shipments / 119 Generate Invoices / 207 Import Invoice; the lookups of `erp/tests/witness_replay_clock.js`): sales cycle (order, shipment, invoice, payment), purchase cycle (PO, vendor invoice), inventory movement, an import through `I_Invoice`, a void (reversal). A digest of every touched table (all columns, and a "business" digest without the two kernel stamps) is taken after EVERY transaction while building.

| Case | Claim | Issue it proves or disproves |
|---|---|---|
| R1 | rewinding the whole log tip -> 0 on a COPY lands, at EVERY boundary, on the digest captured while building (business columns everywhere; full columns wherever no unrestorable cell lies) | "rewind loses an op / lands off by one / writes the wrong value" |
| R2 | replaying forward again returns the tip digest | "reverse and replay disagree" |
| R3 | the bytes handed in and the live kernel are unchanged (sha256 + table digests) | "the doctor writes" |
| R4 | a row the log created and later deleted comes back; a SEED row deleted comes back NOT and is NAMED `{table, id, no before-image}` | "a limit hidden, or a value invented" |
| I1 | the story of EVERY record the log touched == an independent SQL walk (window functions + `json_extract`) of the page-tier `kernel_ops` table filled by the real `KernelOps.commitGroup` (same group, same op position, same columns) | "the story misses a transaction or invents one" |
| I2 | the story built from `kernel_ops` rows == from the journal, before/after included | "the two op-log formats disagree" |
| I3 | a `CRUD_DELETE` appears in its record's story (judged only when the books hold one) | "a delete is invisible" |
| I4 | the chain verifies; an edited recorded amount, a removed transaction and two swapped ones are each caught at the right line | "tampering unseen" |
| B1 | on a planted history (a tampered amount, a wrong price, a status flip, each inside honest cycles) bisect == linear scan == the planted transaction; probes <= ceil(log2 N)+2 | "bisect names the wrong transaction / costs N" |
| B2 | right at the tip, or wrong at the start, is INCONCLUSIVE with its reason, no culprit | "a culprit invented" |
| C0 | honest books made by the kernel add NO finding the seed did not already have, except findings re-derived true from the rows (listed) | "the doctor cries wolf" |
| C1..C15 | one planted fault per invariant (§D4): the doctor names exactly it, and no other check accuses anything new | "a fault unseen / a bystander accused" |
| T1 | interior states of transactions violate invariants that hold at every boundary (measured §D7.5) | "a state inside a transaction is a valid thing to show" |
| T2 | `goto(n)` lands on a boundary; a copy left inside a transaction refuses to move; the bisect answer is a transaction (seq, actor, at, ws, ops; no op index) | "a bare op is returned" |
| T3 | cards: actor, recorded time, label, per-table counts add up; labels derived from the ops alone (meta ignored): order, payment, void, import; share >= 80% | "a card without a business meaning" |
| T4 | each planted fault is attributed to the transaction that introduced it (seq, actor, at, label) by bisect over boundaries; probes within the bound | "a finding with no author" |
| L1 | on the legacy iDempiere GardenWorld (psql, read-only) DOC-TOTALS, FACT-BALANCE, DOC-STATUS-PROCESSED find nothing | "a rule that false-alarms against the oracle's own books" |
| L2 | SEQ-DOCNO flags on the twin seed exactly the sequences an independent psql implementation flags on legacy | "the rule differs from the oracle" |
| L3 | a twin-vs-legacy difference a rule finds is printed as a DIVERGENCE (never fixed or hidden here; TWIN rule: fixed on the twin side) | "a divergence swallowed" |

**Mutants** (`sql/doctor/tests/mutants.js`; a mirror copy with one text rewrite, it must match exactly once; a child that throws is CRASHED, not killed): M1 rewind off by one, M2 a CREATE not undone, M3 bisect returns the neighbouring transaction, M4 a check skips a table, M5 inspect misses CRUD_DELETE, M6 chain not verified, M7 a false positive introduced (FACT-BALANCE threshold), M8 the card label not derived. Results §D7.6.

## §D6 Not done (stated)
- No page, no UI, no plugin bundle written (§D9 is the spec of how it ships). No `AD_PInstance_Log` row was written.
- Measured on the HEADLESS kernel (`erp/ws_kernel.js`: ops applied to the physical tables) through the page's own formats; the PAGE's overlay read path (`withTipQuery` tip-shadowing of base + signed tip, `erp/ledger_core.js:111`) was not run in a browser. The checks only need a `query(sql, params)`, which `withTipQuery(fn)` hands over; the first Phase 1 task is to run C0 and the planted faults through it.
- The page tier's other op kinds (`DOC_ACTION`, `UNDO`, `REDO`, `PLUGIN_*`, `GRID_MOVE`, branch ids / blue ops) are not rewound; `UNDO/REDO` markers are not folded.
- Multi-currency source balance, tax-included documents (DOC-GRAND does not judge them), costing layers, bank statement matching: not built.
- Real iDempiere was used read-only through `psql` (`idempiere` database, `default_transaction_read_only=on`); nothing was written to it; no client or home-folder database was opened.
- Timestamps are the host clock as recorded; they are labelled so and never claimed as proof of when.

## §D9 How the doctor ships as a System Admin module (and what is shared with the standalone tools)

### §D9.1 The module (zero host code; AD-LAYER LAW item 6; Twin rule: it must look and behave like a legacy System Admin process / window)
A plugin bundle `erp/plugins/sql_doctor.mjs` in the shape `erp/plugins/ninja_migrate.mjs:14-47` already ships: `manifest = { id, version, engineVersion, requires, chunks:{ hot:[<process module>] }, dictionary:[ {table, idCol, rows}, ... ] }`; the host stages the dictionary rows (refcounted) and registers the process class from the hot chunk; nothing in `erp/*.js` changes. Dictionary rows it needs:

| Table | Rows | Why / legacy twin |
|---|---|---|
| `ad_process` | `SQL Doctor` (classname `org.kernel.doctor.SQLDoctor`, not a report) | legacy System Admin processes: Sequence Check (AD_Process 258, `org.adempiere.base.process/src/org/compiere/process/SequenceCheck.java`), Reset Accounting (176, `FactAcctReset.java`), Verify Document Types (233, `DocumentTypeVerify.java`), Reset Allocation (303, `AllocationReset.java`) |
| `ad_process_para` | Check (list of check ids; empty = all), As-Of date (the doctor never reads the clock), Stuck days, Table + Record ID (a record's story / blame target), Transaction from/to | the legacy parameter dialog |
| `ad_menu` + `ad_treenodemm` | one process entry under System Admin (next to Sequence Check / Reset Accounting) | the legacy menu tree |
| `ad_process_access` | **System Administrator role only** (legacy Sequence Check has exactly one access row, role 0: psql); a tenant admin is added by one more `ad_process_access` row, the dictionary's own access rule; no code | role access via the dictionary |
| window **Transaction History** (read-only): `ad_window`, `ad_tab` (Transaction), `ad_tab` (Operations of the transaction), `ad_table` (IsView) + `ad_column` rows + `ad_window_access` (role 0) | a boot-overlay SQL **view** over `kernel_ops` grouped by `gid` (the pattern of `ad_rule.ensure`, `ad_index_overlay.ensure`: boot overlay, not a hashed patch) so the generic AD grid / form shows it with no per-window code | legacy windows over the same kind of data: Change Audit (AD_Window 270), Session Audit (264), Unposted Documents (`RV_UnPosted`) |

**Result look and feel.** A process result in legacy is a log of lines in the process dialog (`AD_PInstance_Log`: `P_Msg`, `AD_Table_ID`, `Record_ID` - the pair is the zoom link; the twin's physical table exists). The doctor's findings are exactly those lines: one line per finding `"[DOC-TOTALS] TotalLines 215.9 but its lines sum to 0"` with `AD_Table_ID + Record_ID` = the jump target; the summary line says which checks ran, which did not and why, and the judged counts. The attribution ("introduced by transaction #13, <actor>, <time>, <label>") is a second line per finding. No new widget.
**Already in the twin, to be reused not re-written (ONE implementation per responsibility):** `erp/crud_core.js` `changeLog` / `changeLogAll` (the Change Audit rows folded from the op-log), `recordInfo` (the "(i)" popup), `fieldLineage` (a column's history) read `kernel_ops` per op. The transaction card is the grouping on top of them; Phase 1 decides whether the card replaces or wraps them (measure first: they read one table scan per call).
**Read-only by default; every FIX = an existing process or a kernel op group, logged.** The process has no write path. A "Fix" button (Phase 2, owner decision) would only open the existing process / window named in §D4's last column, pre-filled; the write is then that process's own transaction, which lands in the same log with its own actor.
**Runs where the data is.** Inside the ERP page the database is already in memory with its master data (sequences, periods, partners, products), so every check in §D4 has what it needs; the checks run through `withTipQuery`'s `q` (the base + signed tip the user sees). REWIND copies the in-memory database once (`db.export()` + `new Database`; §D7.3 gives the cost); nothing of the standalone "reference pack" idea applies. The process says which checks ran and which could not (e.g. STORAGE-VS-MOVEMENTS needs the op-log; DOC-STUCK needs the As-Of date).

### §D9.2 Bounds and housekeeping
Refuse with a hand-off beyond the measured bound (§D7.3): "this log is larger than the doctor rewinds in the page; export it and run `node sql/doctor/...` offline" and "checkpoint the log" (the squash design of `prompts/XLS_LOCAL_EDITOR.md` §X5.4 (b) applies: rewind inside a squashed range is lost, said). The doctor stores nothing: it reads the log and keeps no second history.

### §D9.3 The standalone tools (alignment note for `/sql`, `/xls`, `/pdf`)
Out of this document's scope (owner decision). One principle is shared: **a history entry is a TRANSACTION, never a statement.** In the standalone `/sql` (a plain SQLite file with no op-log) one history entry per user SAVE (a batch of row edits = ONE entry, with who/when-as-recorded and a label such as "Edited 3 rows in invoice"), never one per `UPDATE`; precedent: the SQLite session extension coalesces edits of a row inside a session into one change and its changesets can be inverted (https://sqlite.org/sessionintro.html). The same boundary rule then holds there: no state inside a save is shown or judged. Those tools keep their own small checks (e.g. `integrity_check`, `foreign_key_check`, formula-pattern breaks); they do not carry the ERP dictionary invariants.

## §D7 Results (Phase 0, 2026-12-02; bim-ootb branch `feat/sql-doctor-phase0`, `sql/doctor/`; every line below is copied from a `§DOC-*` log of the run named; node 18, sql.js 3.49.1 (JSON1 + window functions), GardenWorld seed `erp/ad_seed.db` 32.4 MB in memory)

### §D7.1 Anatomy per transaction (`measure_anatomy.js`, log `anatomy.log`)
```
§DOC-ANATOMY transactions=9 opsPerTxn(min/avg/max)=6/14.8/31 tablesPerTxn(min/avg/max)=5/7.8/15 metaKeys={"ws":9} (books.js records {ws} on every call; the shipped callers record: ws_adinterface {ws,type,id[,action]}, request_email {process,documentNo}, the page kernel_ops rows none) derivedBusinessLabel=9/9 (100%) genericOnly=0
§DOC-ANATOMY total groups=9 ops=133 create=89 update=40 delete=4 opTypes={"CRUD_UPDATE":40,"CRUD_CREATE":89,"CRUD_DELETE":4} journalBytes=87904 payloadBytes=84813 bytesPerOp=661
§DOC-ANATOMY cycle=sales groups=4 ops=61 journalBytes=37948 kernelOpsBytes=44684       (order -> shipment -> invoice -> payment)
§DOC-ANATOMY cycle=purchase groups=2 ops=14 journalBytes=9810 · cycle=move groups=1 ops=16 journalBytes=12286 · cycle=imp groups=1 ops=11 journalBytes=7445 · cycle=voidc groups=1 ops=31 journalBytes=20415
§DOC-ANATOMY beforeImage updateColumns=137 withRecordedOld=61 share=44.5% noBefore=76
§DOC-ANATOMY noBeforeImage byColumn={"updated":36,"updatedby":40} distinct(table.col)=23
§DOC-ANATOMY reversibleFlag ops=133 flaggedReversible=4 (only CRUD_DELETE carries the flag; CREATE/UPDATE carry none) deletes=4 deletesWithRowImageInLog=4
§DOC-ANATOMY rewindLimits unrestorableCells=44 byColumn={"updated":22,"updatedby":22} businessColumnsLost=0
§DOC-ANATOMY pageTier kernel_ops rows=133 groups=9 verifyChain={"ok":true}
```
One transaction per business step, but a step is a process run, not a document: the shipment transaction is AD_Process 118 Generate Shipments (30 ops over 15 tables: the shipment, its line, storage, three cost tables, four ledger rows, ...), the payment transaction creates the payment AND its allocation (+ 8 ledger rows), the void is 31 ops over 11 tables (reversal documents, allocation reset, ledger history). Per table the typical transaction touches ONE row of the document tables and several of `fact_acct` / cost tables; the sequence table (`ad_sequence`) is touched by nearly every document transaction. Bytes: ~0.66 KB per op in the journal; one sales cycle = 61 ops, 37.9 KB journal, 44.7 KB as page-tier `kernel_ops` rows (parameters + hashes); `updated`/`updatedby` are 100% of the update columns without a before-image (an update carries a recorded `old` for 44.5% of its columns, all of them business columns).
**Labels.** `meta` on the measured books is 100% `{ws}` only because the witness's builder names every call; the shipped callers name the verb (`create_data`, `set_docaction`, ...) and the type, never a DocumentNo, process or window, and the page-tier rows no `meta` at all. Derived from the ops alone (meta ignored): **20 of 24 transactions get a business label (83%)** in the history witness; the 4 that stay generic are the planted raw edits (`Edit c_invoice <id> (grandtotal)` etc.), which is the intended behaviour (master-data or raw edits are not dressed up). 9 of 9 on the honest cycles. **Minimal meta** (§D1.5): `{ws, label}` = 80 bytes per transaction on average against 7,608 bytes for the average journal entry = **1.1%** (`§DOC-TXN labels ... proposedMetaBytesPerTxn=80 avgJournalLineBytes=7608`).

### §D7.2 Witness (copied from `witness.log`; final run, 83 s)
```
§DOC-R PASS judged=7 failed=0 threw=0          §DOC-REWIND steps=25 unrestorableCells=44 seedRowDeletes=1 businessColumnsLost=0
§DOC-I PASS judged=8 failed=0 threw=0          §DOC-INSPECT records=202 recordsWithDelete=6 groups=24 kernelOpsRows=278
§DOC-B PASS judged=4 failed=0 threw=0
§DOC-C PASS judged=19 failed=0 threw=0
§DOC-T PASS judged=26 failed=0 threw=0         §DOC-BLAME summary attributed=15 of 15 maxProbes=7 transactions=24
§DOC-L PASS judged=3 failed=0 threw=0
§DOC-WITNESS-ALL judged=67 failed=0 ms=83458
```
REWIND: 25 boundaries (tip -> 0) each equal to the digest captured while building, 33 tables digested, business columns at every boundary; the only cells not restorable are 44 `updated`/`updatedby` cells (22 each) of seed rows whose first update carries no `old`, and the one seed-row delete: both NAMED in the answer. INSPECT: all 202 records the log touched, equal to an independent SQL walk of the page-tier table. The first run of the digest comparison missed two tables because a table first named by a later transaction was not digested before it; `B.finish()` now fills those from the seed bytes (a blind spot found by running, fixed).

### §D7.3 Rewind / bisect cost, in the IN-ERP setting (`measure_cost.js`, log `cost.log`; the database is already in memory; the doctor takes ONE copy)
```
§DOC-COST scale=1cycles  transactions=4   ops=59   journalMB=0.04 copyMs(export+open)=73  rewindTo0Ms=27  perTxnMs=6.70 perMBlogMs=747 replayToTipMs=9   bisect(probes=4 found=#2  want=#2)Ms=17  fullCheckPassMs=1806 heapDeltaMB=15 rssMB=317
§DOC-COST scale=5cycles  transactions=20  ops=291  journalMB=0.18 copyMs(export+open)=105 rewindTo0Ms=46  perTxnMs=2.28 perMBlogMs=256 replayToTipMs=35  bisect(probes=6 found=#12 want=#12)Ms=63  fullCheckPassMs=1808 heapDeltaMB=6  rssMB=352
§DOC-COST scale=15cycles transactions=60  ops=885  journalMB=0.53 copyMs(export+open)=130 rewindTo0Ms=114 perTxnMs=1.89 perMBlogMs=212 replayToTipMs=96  bisect(probes=8 found=#36 want=#36)Ms=166 fullCheckPassMs=1854 heapDeltaMB=24 rssMB=370
§DOC-COST scale=30cycles transactions=120 ops=1785 journalMB=1.07 copyMs(export+open)=159 rewindTo0Ms=208 perTxnMs=1.73 perMBlogMs=194 replayToTipMs=197 bisect(probes=9 found=#72 want=#72)Ms=334 fullCheckPassMs=1885 heapDeltaMB=31 rssMB=396
```
Rewind ~**1.7-2.3 ms per transaction** (~200 ms per MB of log) once past the first call; the copy is ~70-160 ms for the 32 MB database (it grows with the log); a bisect over 120 transactions = 9 probes, 334 ms (a synthetic monotone predicate: this isolates the rewind cost; a real predicate adds its own SELECT time); a full pass of the 14 checks that need no log = **1.8-1.9 s, flat in the log size** (LINE-ORPHAN over 23,000 rows is ~1.4 s of it). Heap: the copy (~ the database size) + ~1x the log index; rss 396 MB at 120 transactions. **Measured scales stop at 1.07 MB / 120 transactions**; the bound below is an EXTRAPOLATION and is labelled one: the doctor refuses with a hand-off above **2,000 transactions or 16 MiB of log** (linear model: ~4 s rewind to 0, ~10 probes) or when the database copy would exceed the page's memory budget (CLAUDE.md PERF BUDGET: ~0.6 GB per phone tab, unverified; one copy of the in-memory database must fit beside the page's own). Past the bound: checkpoint the log, or export the log and run `node sql/doctor/...` offline.

### §D7.4 Invariants: clean books, planted faults (copied from `witness.log`)
```
§DOC-CHECK-SEED  checksRan=14 skipped=["STORAGE-VS-MOVEMENTS"] findings=73 ms=1846
§DOC-CHECK-CLEAN checksRan=15 newFindings=1 explainedTrue=1 unexplained=0 ["DUP-DOCNO|m_movement|100|documentno <= two m_movement rows number 10000000; the seed sequence DocumentNo_M_Movement already stood at it (SEQ-DOCNO on the seed)"]
```
| id | judged (denominator, planted books) | planted | found exactly | other checks accusing something new | false positives |
|---|---|---|---|---|---|
| DOC-TOTALS | 73 | Y | Y | 0 | 0 |
| DOC-GRAND | 72 | Y | Y | 0 | 0 |
| LINE-ORPHAN | 23,024 | Y | Y | 0 | 0 |
| FACT-BALANCE | 114 | Y | Y | 0 | 0 |
| POSTED-VS-FACT | 73 | Y | Y | 0 | 0 |
| DOC-STATUS-PROCESSED | 128 | Y | Y | 0 | 0 |
| DOC-STUCK | 25 | Y | Y | 0 | 0 |
| SEQ-DOCNO | 67 | Y | Y | 0 | 0 |
| DUP-DOCNO | 123 | Y | Y | 0 | 0 |
| PERIOD-CLOSED-UNPOSTED | 63 | Y | Y | 0 | 0 |
| DUP-TAXID | 2 | Y | Y | 0 | 0 |
| IMPORT-ERROR | 1 | Y | Y | 0 | 0 |
| STORAGE-VS-MOVEMENTS | 2 | Y | Y | 0 | 0 |
| PAID-VS-ALLOC | 23 | Y | Y | 0 | 0 |
| DOC-NO-LINES | 60 | Y | Y | 0 | 0 |
(15 checks, 15 plants: `§DOC-CHECK id=... planted=Y found=Y newFindings=1 bystanders=[] ... falsePositives=0` for each; case `C no-stray` = every check's new findings equal its own plant.) On CLEAN honest books DUP-TAXID and IMPORT-ERROR are INCONCLUSIVE (their population is empty: no tax ids, no failed import row) and are reported as such, not as clean.
**False positives, honestly.** The first run of C0 showed three: (1) a REVERSED allocation (`Posted=Y`, its ledger rows deleted) was flagged by POSTED-VS-FACT; legacy does the same by design (`MAllocationHdr.java:915-922`) - the rule now judges only completed/closed documents for "Posted but no rows"; (2) orders carry `Posted=Y` with no ledger rows in legacy too (psql: 313 `c_order`) - the direction is judged only for tables that post at all; (3) the tax-row family also matched the line table (`TaxAmt` exists there) - restricted to the tax-row shape (`taxamt + taxbaseamt`). The one finding that remains new on honest books is TRUE: the first movement the kernel made carries `DocumentNo 10000000`, the number the seed's own movement already has, because the seed sequence `DocumentNo_M_Movement` stands AT 10000000 (SEQ-DOCNO flags it on the seed; the legacy database has the same state: psql). It is counted as an explained true positive, with its explanation re-derived from the rows inside the witness.
**The seed is not clean (a finding about the twin, not about the doctor).** 73 findings on the seed as shipped: LINE-ORPHAN 12, POSTED-VS-FACT 24 (8 invoices with ledger rows but `Posted<>Y`), DOC-STUCK 24 (22 orders In Progress since 2026-06), SEQ-DOCNO 5, DOC-STATUS-PROCESSED 5 (4 Completed invoices with `Processed` NULL), PAID-VS-ALLOC 2, DOC-TOTALS 1 (a Drafted order with NULL totals and lines). Against the legacy `idempiere` database (psql, read-only): legacy has 0 `c_invoice` ledger-but-not-posted, 0 invoices with finished status and unprocessed, 0 orders In Progress, 0 total mismatches (`§DOC-LEGACY ... twinSeed=8 DIVERGENCE`). Those are twin-side fixture rows to be fixed on the twin side (TWIN rule); the doctor reports them and does not touch them. LINE-ORPHAN and PAID-VS-ALLOC were not cross-checked against legacy.

### §D7.5 A state inside a transaction (the reason for boundaries; `§DOC-TXN inside-states`)
```
§DOC-TXN inside-states judged=87 violating=59 boundaries=5 boundaryViolations=0 examples={"DOC-TOTALS":{"tx":1,"afterOp":2,"ofOps":6,"detail":"TotalLines 185.25 but its c_orderline lines sum to 0"},"DOC-NO-LINES":{"tx":1,"afterOp":2,"ofOps":6,"detail":"Completed with no lines"},"POSTED-VS-FACT":{"tx":2,"afterOp":2,"ofOps":30,"detail":"Posted=Y but the ledger holds no rows for it"},"FACT-BALANCE":{"tx":2,"afterOp":27,"ofOps":30,"detail":"accounted Dr 154.35 <> Cr 0"}}
```
59 of 87 interior states of the five sales/void transactions violate an invariant (header before its lines; `Posted=Y` before the first ledger row; ledger rows posted one at a time, Dr 154.35 vs Cr 0 after op 27 of 30) while their 5 boundaries add none. Judging inside a transaction would accuse honest books.

### §D7.6 Mutants (copied from `mutants.log`)
```
M1 rewind off by one KILLED (R) · M2 a CREATE not undone KILLED (R, the case also threw) · M3 bisect returns the neighbouring transaction KILLED (B) · M4 a check skips a table KILLED (C)
M5 inspect misses CRUD_DELETE KILLED (I) · M6 chain not verified KILLED (I) · M7 a false positive introduced KILLED (C) · M8 card label not derived KILLED (T)
§DOC-MUTANTS killed=8 survived=0 crashed=0 notApplied=0
```
### §D7.7 Legacy cross-check (psql `idempiere`, `default_transaction_read_only=on`; nothing written)
```
§DOC-LEGACY rules-on-legacy-books DOC-TOTALS found=0 judged=321 FACT-BALANCE found=0 judged=82 DOC-STATUS-PROCESSED(c_invoice) found=0
§DOC-LEGACY SEQ-DOCNO twinSeed=[M_InOutConfirm, M_Inventory, M_Movement, S_TimeExpense, Return Material] legacy=[the same five] common=[the same five]
§DOC-LEGACY twin-vs-oracle POSTED-VS-FACT(c_invoice facts-but-not-posted) legacy=0 twinSeed=8 DIVERGENCE (twin seed fixture rows; to be fixed on the twin side)
```
The rules find nothing on the oracle's own books (321 order/invoice headers, 82 ledger groups judged), and SEQ-DOCNO, implemented independently in postgres dialect, flags exactly the same five sequences on legacy as on the twin seed: legacy GardenWorld itself ships sequences standing at a number already used.

## §D8 Go / no-go

**GO for Phase 1, in the ERP as a System Admin module (§D9), in this order: (1) CHECK + INSPECT first** (the process "SQL Doctor" with findings as process-log lines, the transaction card); **(2) REWIND / BISECT / BLAME next** (preview, behind the measured bound).
- *What the numbers say.* One log entry is one business step and is rewound exactly (business columns: all 25 boundaries; the only losses are the two kernel stamps of seed rows and a seed row's deletion, named); rewind costs ~2 ms per transaction and a bisect over 120 transactions ~0.3 s; the 15 invariants found all 15 planted faults with 0 bystanders and 0 unexplained false positives on honest books; each finding is attributed to its transaction (15/15, <= 7 probes); 8/8 mutants killed; the rules agree with legacy where legacy was asked.
- *What the doctor cannot do.* On an ERP database WITHOUT an op-log (a plain `ad_seed.db`-shaped file): CHECK works (the dictionary is in the file); INSPECT, REWIND, BISECT, BLAME, STORAGE-VS-MOVEMENTS are unavailable and the process says so. On a plain SQLite file with NO dictionary (`ad_table` / `ad_column` absent): nothing of this catalogue applies; the checks refuse with "no dictionary here" (the standalone tools own their own small checks). It never repairs. It cannot restore stamps of a seed row's first update or a seed row's deletion. It cannot see a write that bypasses the op log (none found on the measured books: every digest matched at every boundary).
- *What the standalone page lacks, and the ERP has.* The ERP has the RULES (dictionary) AND the MASTER DATA (partners, products, sequences, periods) in memory, so there is no reference pack to ship; the process still prints which checks ran and which did not and why (STORAGE-VS-MOVEMENTS needs the op-log, DOC-STUCK needs an As-Of date).
- *Risks to take into Phase 1.* (a) The twin seed fails 73 doctor findings that legacy GardenWorld mostly does not: hand the list to the twin lane (do not suppress in the doctor). (b) The kernel's `reversible:true` on `CRUD_DELETE` is a claim, not a proof for seed rows. (c) `meta` is thin: record `label` (§D1.5, 1.1% of an entry) or accept the derived 83%. (d) The page's overlay read path (`withTipQuery`) and the page-tier-only op kinds were not run: Phase 1's first witness runs C0 + the planted faults through them in a browser instrument, with the `§` lines as the evidence. (e) The cost bound above is extrapolated beyond 1.07 MB / 120 transactions: measure 10,000 transactions before shipping the number.
- *Not recommended:* a Fix button before the read path is in use; any raw SQL write path.

## §D10 The doctor in the developer's editor: data meets code (SPEC, 2026-12-03; nothing built yet)

**Owner, 2026-12-03 (verbatim):** *"This maybe a great complement to our VSC enhancement. Review if it is so, that it can be in combination with the hover feature that can fly to opened VSC source code etc, and if there are prior art that make such smart setup. We want to make it dev and power user delight."* Then, on the recommended first slice: *"Agree with you."* … *"Yes do all that."* … *"Proceed on your plan. I am in full agreement."*
Sister lane: `prompts/CODE_ARCHITECTURE_DESIGN.md` (Code Facts, the provenance hovers §F.22 / §F.23, `devtools/hover/`). Binding rules from that lane: minimalism (plain JS, no fork, no bundler, nothing reaches the browser from the editor tools), read-only, no network, ONE implementation per responsibility (the editor, the terminal and the MCP front end of Code Facts all call the same `TOOLS` of `devtools/mcp/code-facts/server.js`).

### §D10.1 The idea in one table: the two halves and the join
| | Hover / Code Facts (built) | Doctor (Phase 0 built) |
|---|---|---|
| Question | what CODE made this? | what DATA CHANGE made this? |
| Source | `trace_index.json`, `erp_index.json` (static, the repo) | the kernel transaction log (dynamic, a run) |
| Unit | a layer, `file:line` | a transaction |
| Jump to the editor | keys 1-9 / V: `vscode://file/<path>:<line>` | none yet |

| Join (from -> to) | Data that owns it | Exact or derived |
|---|---|---|
| J1 a finding -> the legacy line that defines the rule | the `Legacy source` column of §D4 (already `file:line`) | exact (written by hand, checked by V1) |
| J2 a finding -> the ERP code that owns the number | `erp_index.json` layer rows of the table/column the finding names | exact when the index names the table/column, else `none` (said) |
| J3 a finding -> the ERP process that fixes it | the last column of §D4 (an AD_Process id) -> the process's registering line | exact |
| J4 a transaction -> the layers that fired in it | the derived label (§D2) -> the layer registry | **derived** (ops carry no code location; `meta` is only `{ws,type}`); shown as `derived`, never as fact |
| J5 a field value -> the transaction that wrote it | the record's story (`story()`, §D2) | exact (it is the op log) |
| J6 bisect's transaction -> the code | J4 | derived |

**What makes J4/J6 exact:** the kernel recording `meta.label` or a code key per transaction (§D1.5). Not built here; decision S6 below.

### §D10.2 Prior art for THIS combination (searched 2026-12-03, standard depth, NO novelty claim)
| What | Gives | Gap against §D10.1 |
|---|---|---|
| Vue `vite-plugin-vue-inspector` / Vue DevTools "open in editor"; `vue-click-to-component` (Alt+Click, `vscode://`) | click an element -> its source file in the editor | code side only; no data history, no layers |
| Redux DevTools (action log, diff monitor, opt-in `trace` = the dispatch's stack); Replay.io Redux panel (state diff per dispatch, jump to any dispatch) | the nearest idea to INSPECT plus code location | the location costs a stack trace per action; no VS Code integration found; no invariants |
| Temporal VS Code debugger (load an event history, breakpoints on events AND code, replay); DBOS time-travel debugger | event history replayed against the source in the editor: the nearest to J4/J6 | replays workflow code, not a business ledger; no dictionary invariants; VS Code's debugger has no back button |
| Replay.io, Undo UDB / VS Code extension, Visual Studio TTD | record the machine, step backwards | machine states, not business transactions |
| Dolt blame / `dolt_history_*` / cell history | row-level history per commit | no VS Code row inspector found; no ERP meaning |
Sources: https://github.com/temporalio/vscode-debugger-plugin · https://temporal.io/blog/temporal-for-vs-code · https://docs.dbos.dev/api-reference/time-travel-debugger · https://github.com/zalmoxisus/redux-devtools · https://docs.replay.io/framework-devtools/redux-panel · https://devtools.vuejs.org/guide/open-in-editor.html · https://github.com/click-to-component/vue-click-to-component · https://dolthub.com/blog/2020-06-05-introducing-cell-history · https://undo.io/resources/time-travel-debug-vscode-extension/
**Honest gap.** Each half exists elsewhere. No tool found joins a business transaction on an ERP record to the dictionary-defined code layers that fired it, with an invariant verdict, one key from the editor. Pages for Pernosco and the DBOS debugger were not opened; check before any public claim.

### §D10.3 Decision taken (owner, 2026-12-03)
**S1-first, no kernel change.** Order: (1) the finding -> code links (J1-J3) as DATA in the catalogue, shared by every front end; (2) Phase 1a, the System Admin process (§D9.1) emitting those links; (3) a `doctor` verb in Code Facts (terminal + editor + MCP from the one `TOOLS` entry) reading an exported journal JSONL; later, each its own decision: S4 value history in the ERP field hover (J5, needs the Transaction History window); S5 code -> data CodeLens/hover on a model hook or `§TAG` ("the last N transactions that fired this", from an exported journal); S6 bisect -> line (J6); `meta.label` in the kernel (§D1.5) only if the derived share is not enough.

### §D10.4 Slice specs (each is spec-first: the witness claim is written before the code)
**S1 link data.** `sql/doctor/checks.js` `CHECKS[i]` gains `links: {legacy:[{file,symbol,line?}], notes:[text], fix:{process,id}}`. CORRECTED 2026-12-03 after reading the real `legacy:` strings (§D10.7): they are free text of mixed kinds (a Java file with a line, a Java file with a symbol only, a class name, a psql index, a dictionary column, a wiki page), NOT uniformly `file:line`. So a Java source gets `{file, symbol}` and its line is RESOLVED by finding the symbol in the file at link time (the symbol is the anchor, the number only a cache); anything that is not Java source (psql index, dictionary column, wiki, tracker) goes to `notes` and is never turned into a link. A check with no Java source says so (`links.legacy = []`). J2 is computed, not stored: `ownerLines(finding)` asks `erp_index.json` for the layers of `finding.target.table/col` and returns `[]` when it names none. `symbol` is the function the line sits in, so a drifted number can be re-found (§0 of the Developer Guide: trust the name over the number).
**S2 Phase 1a plugin.** §D9.1 as written. Added here: each finding's process-log line carries its links in the SAME `AD_PInstance_Log` row (no new widget); the hover overlay's key-press rule (1-9 open that line, `devtools/hover/README.md`) is reused for the Process Log rows when the dev overlay is loaded (the overlay is dev-only, the shipped page gains nothing). To MEASURE at the start (do not assume): whether `sql/doctor/*.js` (CommonJS, `module.exports`) loads in the page's hot chunk as it is, or needs a thin ES wrapper; the §D9.1 risk list (d) applies: first witness = C0 + the 15 planted faults through `withTipQuery` in a browser instrument, with the `§` lines as evidence.
**S3 the `doctor` verb.** `code-facts doctor <journal.jsonl> [--check id] [--story table:key] [--as-of YYYY-MM-DD]` -> one tool entry `doctor_findings` in `devtools/mcp/code-facts/server.js` (so editor, terminal and MCP agree). Input: a journal saved by the ERP (`journalOf`, JSONL) plus the DB bytes the journal was taken against; without them it says what is missing and judges nothing (INCONCLUSIVE). Output: the findings, each with `links` and `vscode://file/` URLs; `--story` prints the record's transactions. Read-only; plain node; no network; the doctor is NOT loaded by any page or `sw.js` (the existing `network_modules=0` check of the facts server must still pass).

### §D10.5 Claims a witness judges (named issues; `sql/doctor/tests/witness_doctor_links.js`, new file; the Phase 0 witness is not edited)
| Case | Claim | Issue it proves or disproves |
|---|---|---|
| V1 | every `links.legacy` entry of the 15 checks resolves: the file exists under the legacy tree and `symbol` is found in it (the resolved line is the one the tool prints); a `notes` entry is never linked (legacy Java read from `~/idempiere-dev-setup/idempiere/`; INCONCLUSIVE with the reason when that tree is absent, never PASS). A symbol found in the wrong file is the failing case §D10.7 measured twice | "a link points at a file or symbol that does not hold what the rule cites" |
| V2 | for the 15 planted faults of Phase 0, the finding's J2 lines equal an independent read of `erp_index.json` for the same table/column; where the index names none, the answer is `[]`, not a guess | "a link is invented" |
| V3 | every link not read from a table cell carries `derived`; a J4 link without it fails | "a derived link passes as fact" |
| V4 | `code-facts doctor` output on a fixture journal == `sql/doctor/checks.run` output on the same books, finding by finding (three front ends, one answer) | "the terminal and the library disagree" |
| V5 | the sha256 of the journal and the DB bytes, and the kernel's table digests, are unchanged after a run | "the doctor writes" |
| V6 | a journal without its DB, an empty journal, and a check whose population is empty each print INCONCLUSIVE with the reason | "nothing judged reported as clean" |
| V7 | mutants: drop a link, shift a line by one, mark a derived link exact, make the verb write: each is killed (a mutant that makes its case throw is CRASHED, not killed) | "the witness cannot fail" |
The editor round trip (the key opens the line) is NOT eyeballed: the witness asserts the `vscode://file/<abs path>:<line>` string built for each finding and that `code --goto <path>:<line>` resolves to an existing file, in the same way W-ERP-HOVER does for the layer keys.

### §D10.6 Open decisions (one per message, recommendation first; none blocks S1)
- **Q1** Where does the new witness run in CI? Recommend: local only at first (it needs the iDempiere source tree for V1), like the other path-bound witnesses.
- **Q2** S4 value history: replace or wrap `changeLog / recordInfo / fieldLineage` (§D9.1 already asks). Recommend wrap; measure the scan cost first.
- **Q3** `meta.label` in the kernel (S6): recommend deciding after S2 runs on real books and the derived share is known.

### §D10.7 Measured before any code (2026-12-03, `grep`/`sed` on `~/idempiere-dev-setup/idempiere` @ 87968daa73, 278 commits behind its origin; read once, line numbers may differ upstream)
The claim V1 will judge was run by hand first, on the 15 `legacy:` strings of `checks.js`. Of the Java citations: `Fact.java:506 isAcctBalanced`, `Doc.java:868` (the call), `MOrder.java:1567` (`@NoLines@`) and the symbols `processIt`, `testAllocation`, `getOpenAmt`, `postLogic` resolve. **Two cite the wrong place, in the spec §D4 and in `checks.js` both:**
- **DOC-GRAND** says `MInvoice.java:1053 updateHeaderTax`; line 1053 is `public boolean updateHeaderTax()` in **`MInvoiceLine.java`** (`MInvoice.java` has no such method; its line 1053 is a javadoc opener). Right file, same number.
- **SEQ-DOCNO** says `MSequence.java:1049-1077 checkTableID`; lines 1049 and 1066 do hold the `SELECT MAX(<table>_ID)` queries, but the method is **`validateTableIDValue`** (declared at `MSequence.java:1026`); `checkTableID` does not occur in that file.
Also: **PERIOD-CLOSED-UNPOSTED** still cites "Openbravo issue 28952" in `checks.js`, which §D0b corrects to issues 11460 / 5979. And `MPeriod.java:704-760` is the javadoc and body of the `isOpen(String, Timestamp)` overloads (lines 696-726), not one method: a range, not a symbol. These are fixed in S1 (the data) and kept honest by V1; they are the reason links are anchored on a symbol (§D10.4).

### §D10.8 S1 RESULT (2026-12-03, bim-ootb PR #3624, issue #3623, branch `feat/sql-doctor-links`)
Built: `sql/doctor/check_links.js` (data + `resolve` + `attach(CHECKS[, links])`) and `sql/doctor/tests/witness_doctor_links.js`. **Deviation from §D10.4:** the links are joined to the checks by `attach()` instead of living inside `checks.js`, so `checks.js` stays free of `require()` for the in-page loader (S2 measures that). Log: `§DOC-LINKS … verdict=PASS judged=7 failed=0` (L1 15/15 checks linked, 16 legacy Java links + 8 notes; L2 every link resolves, each `§DOC-LINK` line prints the resolved line; L3 notes never linked; L4 four mutants caught: wrong file, renamed symbol, missing file, dropped links). A first run had the dropped-links mutant UNCAUGHT because `attach` ignored the map it was handed: the judge could not fail on that fault until `attach` took the map. Phase 0 witness after the text fixes: `§DOC-WITNESS-ALL judged=67 failed=0`. Resolved lines on the checkout @ 87968daa73: DOC-TOTALS MOrderLine 1070 / MInvoiceLine 1053, DOC-GRAND MInvoiceLine 1053, FACT-BALANCE Fact 506 / Doc 868, POSTED-VS-FACT FactAcctReset 63 / Doc 808, DOC-STATUS-PROCESSED DocumentEngine 249, SEQ-DOCNO MSequence 1016 (first of the `validateTableIDValue` overloads; 1026 is the other), PERIOD MPeriod 711, IMPORT-ERROR ImportInvoice 122, STORAGE MStorageOnHand 42 / MTransaction 33, PAID MInvoice 1461 / 1508, DOC-NO-LINES MOrder 1567. Not done: V2 (J2 via `erp_index.json`), V3-V7 (S2/S3).

## ▶ RESUME HERE - 'resume doctor' (written 2026-12-02 at Phase 0 close; read §D0, §D1, §D3, §D7, §D8, §D9, §D10)
**State.** Phase 0 done: spec (this file), prior art (§D0b), measurement + witness (bim-ootb `feat/sql-doctor-phase0`, `sql/doctor/`: `books.js oplog.js rewind.js bisect.js blame.js inspect.js checks.js tests/{witness_doctor,mutants,measure_anatomy,measure_cost}.js`). `node sql/doctor/tests/witness_doctor.js` = 67 judged / 0 failed; mutants 8/8; logs are re-creatable (nothing is stored but the numbers copied in §D7).
**Decisions already taken (owner 2026-12-02, binding):** the doctor lives in the Kernel ERP System Admin domain as a plugin module (§D9); the unit is the TRANSACTION (one committed op group); read-only; the standalone /pdf /xls /sql stay standalone with their own small checks; fixes are existing processes / kernel op groups only.
**UPDATE 2026-12-03 (owner agreed, §D10): S1 DONE (§D10.8, bim-ootb #3624).** Order is S1 link data in `checks.js` -> Phase 1a (below) emitting those links -> `code-facts doctor` verb; the value-history hover, the code->data CodeLens and bisect->line follow, each its own decision. Witness claims V1-V7 are in §D10.5. Dev environment for the hands-on tour: bim-ootb worktree `~/bim-ootb-dryrun` (`node scripts/setup.js --open --serve`).
**NEXT (owner picks order):** (1) Phase 1a: plugin bundle `erp/plugins/sql_doctor.mjs` (process + access rows + menu node, §D9.1) running CHECK through `withTipQuery`, findings as `AD_PInstance_Log` lines with zoom, witnessed in the browser instrument (C0 + the 15 planted faults); (2) the Transaction History window over a `kernel_ops` view (card, grouped by table, record story; decide replace-or-wrap of `changeLog/recordInfo/fieldLineage`); (3) REWIND/BISECT/BLAME preview with the bound (measure 10,000 transactions first); (4) record `meta.label` in the kernel (§D1.5) only if the derived share is not enough; (5) hand the twin-seed findings (§D7.4) to the twin lane.
