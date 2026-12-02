# ⚠ DO NOT REMOVE — ERP SECURITY LANE (alias: **'resume security'**)
**Scope:** defensive security of the ERP (iDempiere/ADempiere legacy AND the SQLite twin) with emphasis on
**business-logic and data-borne code**, not only code-level CVEs. **Read the log after every run** (exit code is
not evidence). Spec-first: no implementation, including test code, without a section below. Honour this block
until the lane is DONE. Everything here is for systems the owner controls; no tool in this lane is pointed at a
third party.

Prime rule inherited from `CLAUDE.md`: **EXTRACT, never invent.** Every inventory row traces to a DB row or a
`file:line`; every invariant is derived from legacy behaviour or the documented iDempiere model, not authored
from imagination. Twin rule applies: a divergence between SQLite and legacy is fixed on the SQLite side.

---
## ▶ RESUME HERE (2026-12-02)
State: **built and witnessed:** W-SEC-7 slice 1 (reader fuzz, 4 defects found and fixed, bim-ootb #3592 MERGED, §15-§16); W-SEC-1/2 inventory + baseline diff on a real legacy Postgres (§17); sink map (§17); legacy sweep (§18) and legacy code-level password/email audit (§19, read-only, unwitnessed live); **relay threat model paper + data-minimisation design (§20-§21, spec only).** **Next:** W-SEC-9c on the CURRENT relay (expected FAIL: it proves the metadata leak T2), then D-1 behind a flag; W-SEC-8 on the Pack In path; W-SEC-12 (legacy reset flaws on a scratch DB); fuzz the other 13 dropped-file sinks. `witness_team_executors` X5 was a stale needle, repaired in bim-ootb PR #3596 (the executor gate is data and intact). Read §13 for the plan, §20 for the latest paper, the NEXT list for order. Film lane: `prompts/FILM_AI_TROJAN.md`.
Docker `postgres` (databases `idempiere`, `idempiere_pilot`, ...) was up 2026-12-02: read-only SELECTs only.

---
## §1 Origin and evidence (what is verified, what is not)
- **Trigger (owner, 2026-11-22):** asked whether ARTEX (GitHub) helps beyond common code security, into business
  logic; and whether iDempiere "backdoors" are created ingeniously through its customisation layers.
- **ARTEX** — [StepSecurity, 2026-11-12](https://www.stepsecurity.io/blog/artex-ai-pentesting-tool-attackers-leaked-secrets):
  open-source AI-agent pentest framework (Autumn-27/ARTEX, AGPL-3.0), withdrawn by its author 2026-10-08 after
  criminal and state-aligned abuse. A re-published copy kept the source clean but shipped a **prebuilt Docker
  image** that ran any command typed in the login form as root, before the password check. Lesson for this lane:
  *the repository can be clean while the behaviour lives somewhere review does not look.* That is the same shape as
  §2. The post says ARTEX's techniques are mostly old (scan, password-guess, known exploits); it does not claim
  business-logic testing. (Vendor post; figures not verified against primary sources.)
- **Owner-confirmed precedent:** CVE-2007-4050 / ADempiere SourceForge bug #644, "access to system-level windows
  without authentication" (WebUI). Owner agrees this is an example of such an exploit. It concerns the WebUI, not
  rules/callouts. **No published iDempiere backdoor via rules/callouts/validators was found in a web search
  (2026-11-22); the claim is UNVERIFIED as a historical fact. The mechanism below IS verified in source.**

## §2 Surface inventory — executable-in-data (verified in source, iDempiere checkout `87968daa73`, 2026-01-16)
Root: `~/idempiere-dev-setup/idempiere/org.adempiere.base/src/`. "Data" = rows an admin/import can write, not code.

| ID | Surface | Runs when | Source evidence |
|---|---|---|---|
| S1 | `AD_Rule` JSR223 script (groovy / jython / beanshell) | stored; engine-name check only | `org/compiere/model/MRule.java:220-229` (`beforeSave` validates engine name, not script body) |
| S2 | Login-event rule (`ModelValidatorLoginEvent`) | **every login** | `org/compiere/model/ModelValidationEngine.java:263-297` |
| S3 | `AD_Table_ScriptValidator` (before/after save of any table) | every save of that table | `ModelValidationEngine.java:412-420`, `:611` |
| S4 | Callout `script:<rule>` on a column | field change in UI | `org/compiere/model/GridTab.java:3016-3067` |
| S5 | Script process (`AD_Process` → rule) | process start | `org/adempiere/util/ProcessUtil.java:214-234` (`startScriptProcess`) |
| S6 | `@SQL=` default / virtual-UI column SQL stored in column definition | form open / load | `org/compiere/model/MColumn.java:56`; example `MRequisitionLine.java:157` |
| S7 | 2Pack import carrying S1–S6 | package import | `org.adempiere.pipo.handlers/.../ScriptJSR223ElementHandler.java` |
| S8 | Compiled-script cache (`Core.getCompiledScript`) | edits may not show until cache clears | `org/adempiere/base/Core.java` (to be read before W-SEC-1 relies on it) |

**Not yet verified (must be read/measured before any claim):** who may write `AD_Rule` / `AD_Table_ScriptValidator`
by default (role/table access); `AD_Process.Classname` and `AD_Column.Callout` Java class-name loading; workflow
node/Java class loading; `AD_Val_Rule` SQL; `AD_InfoWindow`/`AD_ReportView` SQL; OSGi plugin installation path;
`FactReconcile` / `MMeasure` script use (they reference the script engine).

**Measured in the SQLite twin (`build/erp/post_poc/ad_seed.db`, 12.7 MB, 2026-11-22):**
no `AD_Rule`, no `AD_Table_ScriptValidator`, no `Callout` column on `AD_Column`; `AD_Column.DefaultValue LIKE '@SQL=%'`
= 148 rows. The default `build/erp/ad_seed.db` in this checkout is a **0-byte file**, not usable. Meaning: the twin
currently **does not model S1–S5**, so the twin's own exposure there is nil, but so is parity (see W-SEC-3).

## §3 The layer above (design)
Existing scanners (CodeQL, the GitHub Security Lab Taskflow agent, GitLab's analyzer, VulnHawk — **named from search
snippets, not verified**) read code. This layer reads the **dictionary and the books**.
- **L1 Inventory + baseline.** Enumerate S1–S8 rows from a DB; store a content hash per row in a baseline file;
  diff between environments / over time. A row not in the baseline is a finding. *Witness-shaped: pure extraction.*
- **L2 Parallel-run divergence.** `prompts/SQLiteIDEMPIERE.md` already runs the twin against legacy as oracle. A
  data-borne script that changes legacy behaviour only shows up as a diff in that run. Extend the runner's report to
  name "a row in L1 inventory touches this table" next to each diff, so a divergence is attributable.
- **L3 Business-logic invariants over the ledger.** Checks run on documents/Fact_Acct, e.g. candidates (each must
  be derived from legacy before it becomes a witness, §5).

## §4 Witness claims (spec before code; each names the issue it proves or disproves)
Each must be able to print **NO-OP / VACUOUS / WRONG / INCONCLUSIVE** (`WITNESS_INTERFACE_FRAMEWORK.md`); empty
population ⇒ `INCONCLUSIVE`, never PASS.
- **W-SEC-1 `§SEC_SURFACE_INVENTORY`** — proves/disproves: "every executable-in-data row in a given DB is listed with
  a hash". Run on a real legacy DB, then on the SQLite seed. Vacuous if the DB lacks the tables (print which).
- **W-SEC-2 `§SEC_BASELINE_DIFF`** — proves/disproves: "an added/edited S1–S7 row is detected". Self-test by
  inserting a known benign marker rule into a scratch copy; must flag exactly 1 added row (no-op/scope-blind check).
- **W-SEC-3 `§SEC_TWIN_SURFACE_PARITY`** — proves/disproves: "the twin models the same data-borne surfaces as
  legacy". Current expected result: FAIL (S1–S5 absent). Per twin rule the fix is on the SQLite side or a recorded
  decision by the owner's own words.
- **W-SEC-4 `§SEC_WRITE_ACCESS`** — proves/disproves: "only intended roles can write S1–S3 tables" (extract from
  `AD_Table_Access`/`AD_Window_Access` of a real DB; not asserted from memory).
- **W-SEC-5.. `§SEC_INV_*`** — one per invariant in §5 once derived.

## §5 Invariant candidates (NOT yet derived — do not implement from this list as-is)
Document debits = credits per posting; no document-status transition that skips the legacy state machine; creator ≠
approver where the legacy config requires it; no price/discount/qty change after completion without a reversal
document; payment allocation ≤ invoice open amount; period-closed postings absent. Each needs: (a) the legacy
source/DB fact it comes from, (b) a denominator (X of N doctypes) per the AD-LAYER LAW, not a hand-picked document.

## §6 Pentest tooling decision (answer given to owner 2026-11-22, summarised)
Question: is ARTEX useful run **locally** against a **single application on an isolated LAN**, driven by a local LLM
on a Mac Studio? Findings:
1. **No clean source.** The original repo is gone; the only copies are forks, one with a backdoored image. Using it
   means auditing a fork end-to-end and building from source (never a prebuilt image). Cost is high, benefit low.
2. **Isolation removes ARTEX's real-world edge, not its weakness.** On a private LAN the secret-hunting and scope
   risks disappear, but what remains is generic scan/guess/exploit, which standard tools do without an LLM.
3. **Local-model fit is unverified.** Search found only a fork (ScopeWeaver) mentioning Ollama config; nothing
   confirms ARTEX's endpoint settings. Small local models are reported to struggle with agentic workflows.
4. **It does not test the thing we care about** (business logic / data-borne code): that needs the app's own
   invariants (§3 L3), which no generic agent has.
Recommended instead (tool names from search/prior knowledge — **verify each before install**): OWASP ZAP with an
authenticated context (its docs show an LLM-support add-on), Nuclei, nmap, sqlmap, ffuf for the web surface;
OWASP Dependency-Check / Semgrep / SpotBugs+find-sec-bugs / CodeQL for the Java code and libraries; for an optional
AI assist on the LAN, PentAGI / PentestGPT-style projects that list Ollama support (read their source for telemetry
before use). Keep the LLM out of the verdict: it may propose, the witnesses in §4 decide.

## §7 Do-not list
- Do not install or run ARTEX or its forks/images. Do not pull `tomicdd/artex` or `congdonglinux/artex`.
- Do not point any scanner at hosts the owner does not control; no scope enforcement lives in the tool, use network
  controls.
- Do not write invariants from memory; do not claim an iDempiere "backdoor" as established history.
- No LFS / binary DB commits; DB fixes ship as migration/patch + loader (`CLAUDE.md`).

## §8 Open questions
- ✅ (owner, 2026-11-22) Which application? **None — the LAN scenario was hypothetical.** Intent: a tester that runs
  against BOTH the twin and legacy, for comparison, and may be offered to the community / as consultancy (§9).
- ⛔ Is a real legacy iDempiere Postgres available locally for W-SEC-1? (`psql` found no running server on
  2026-11-22; `~/bim-ootb/erp/13-idempiere.db` exists as a candidate source, not yet inspected.)
- Which "Mac Studio" model/memory (decides what local model class is realistic)? Informational only.

## §9 Offer to the community / consultancy (owner intent 2026-11-22; proposal, not built)
Differentiator = what generic scanners and AI pentest agents do not do. Claims may only be made for what a §4
witness proves; prior art / market not yet searched (differential testing as a technique is established; its use
as an ERP security oracle is unchecked).
1. **Data-borne code audit** — "what runs from your database that your repo does not show" (S1–S8): inventory,
   baseline, drift report. Free-tier candidate: the W-SEC-1 script.
2. **Business-logic invariant pack** — ledger conservation, state machine, separation of duties; each witnessed with
   an honest INCONCLUSIVE when the population is empty.
3. **Differential (twin) testing** — same operation on two implementations; a divergence is a bug or a backdoor.
   Fits upgrades, migrations off a legacy ERP, forks, and plugin vetting.
4. **Plugin / 2Pack pre-install report** — what executable surface a package adds before it is imported.
5. **Artifact-vs-source verification** — prebuilt image/binary vs the repo it claims to come from (the ARTEX lesson).
6. **Pre-go-live gate** — one report before a system leaves a private network.
7. **Deterministic verdicts, AI optional** — AI may propose test ideas; witnesses decide (project positioning:
   no AI inside the judge).
Boundary: defensive only. Inventory/baseline/invariants/diff read the owner's own data; the lane ships no exploit
generation and no scanning of third-party hosts. Offer source + reproducible build, never a prebuilt image.

## §10 UAT vs security, and the threat list (owner questions 2026-11-22)
**UAT (SYSNOVA Dry Run, `~/Projects/SYSNOVA/UAT/UATDryRun.md`, 86/86 PASS) is functional acceptance, not security.**
Read 2026-11-22: its "roles" are tester roles; the guide has no step on iDempiere access roles, permissions, login
abuse or script surfaces. It does hold a few refusal checks (binary DXF and R12 refused; damaged pack refused, K2).
What it gives this lane: a reusable harness (cold start, restore, honest judge R1-R8), a tamper-evident report
(`verify`: report == raw.log), and the twin ledger. Gap: `verify` proves the report matches the log, not that the
log is genuine; a signed attestation would close that. The signature and chop images in the report are a forgery
risk if `assets/` is ever public (location of the folder's remote not checked).
Threat list to worry about, ranked by the ARTEX evidence (StepSecurity, vendor post): (1) secrets in public repos and
git history; (2) dev/default credentials on test or internal tools; (3) prebuilt artifacts (images, plugins, 2Pack,
deployed JS) not matching source; (4) long-lived tokens, speed of exploitation; (5) our own AI agents reading
untrusted content with shell access (prompt injection); (6) where authorization is enforced when there is no
app server (design question, unanswered). Familiarity with attacker tooling comes from known tools in a lab plus
replaying the documented behaviours against our own repos, not from running ARTEX or a fork.

## §11 RESULT — secrets scan of both repos' full history (2026-11-22, owner said yes)
Tool: gitleaks v8.30.1 (official release, sha256 checked against the published checksums), `--redact`,
`--max-target-megabytes 5`; reports in the session scratchpad only (redacted, paths only). Both GitHub repos are
**PUBLIC** (`gh repo view`).
- bim-compiler: 9,298 commits, 4.02 GB, 3m02s → 1,903 findings, all rule `generic-api-key`, 11 files.
- bim-ootb: 5,622 commits, 348 MB, 29s → 30 findings, all `generic-api-key`, 8 files.
- **Triage:** every finding's redacted context names an identifier, not a credential: iDempiere `*_uu` UUID columns
  (1,886 of the 1,903 are one file, `scripts/bridge/out/docstatus_legacy.json`), building `key`s, log tokens
  (`key=<id>`), a file sha256, a name list. Values were masked and inspected for 7 files; the other files were judged
  from the redacted match text. **Credible secrets found by the generic rules: none.**
- **Not clean (targeted search, tracked files at HEAD):** `internal/OCI_SETUP.md` (public) publishes the OCI tenancy
  OCID, user OCID, namespace, API-key fingerprint, key file paths and the account email. Not a credential alone (the
  private key is not there) but it is the recon half. Default-looking `PGPASSWORD=` values in
  `scripts/bench_oplog_pg.js`, `bim-ootb erp/idempiere_agent/README.md`, `erp/plugins/idempiere_migrate.mjs`
  (8-9 characters, first two letters `po`/`ad`; judged default dev credentials from length, not proven).
- **Untracked, not ignored:** `odoo_export/` (3 CSVs, content not inspected) could be committed by an accidental `git add`.
- **Limits (INCONCLUSIVE for these):** blobs over 5 MB (the DBs) skipped; gitleaks has no rule for OCI, the Teamwork
  relay keys or mailbox passwords; the OCID/PGPASSWORD patterns were searched at HEAD only, not through history.
- **Owner decisions (not actioned):** make `internal/OCI_SETUP.md` private or redact it (history keeps the old
  content; rewriting history is not done without the owner's word); ignore `odoo_export/`.

## §12 LEARNING POINTS (session close, 2026-11-22)
1. **Clean repo ≠ clean behaviour.** ARTEX's backdoor lived only in a prebuilt image; iDempiere's equivalent lives in
   database rows (§2). Review the artifact and the data, not only the source.
2. **ARTEX backdoor facts (BadByte + Kodem, not independently verified):** inbound-only web shell on
   `POST /api/auth/login`, extra `captcha` field, `sh -c` as root, before the password check, output in the HTTP
   response; never calls out; no proxy involvement stated. A private LAN does not protect an exposed console.
   Host IOCs: sha256 of `/app/artex` `d5070f52…1573`, `sh -c` spawned by `/app/artex`, `captcha` key in login bodies.
3. **A friend's "finds more, no false positives" is an anecdote.** Only a planted-flaw benchmark (known list,
   same model, same budget) can compare tools. Not yet specced (proposed W-SEC-6).
4. **UAT is functional acceptance, not security** (§10); its harness and tamper-evident report are reusable, its
   `verify` does not prove the log is genuine.
5. **Public-repo hygiene:** generic secret rules gave ~1,900 findings, all identifiers (UUID `*_uu` columns). Noise
   hides the real item: `internal/OCI_SETUP.md` (account identifiers, public). Triage by masked inspection, never by
   printing values. Gitleaks has no OCI/relay/mailbox rules.
6. **Method:** sub-agents fetched the web sources and reported; model-extracted summaries contradicted verbatim text
   in places (v0.3.15 vs v0.3.26) — flag them, rely on verbatim.
7. **Positioning:** the differentiator is data-borne code audit + twin differential testing + ledger invariants (§9),
   not "AI pentest". Defensive only.

## §13 SPEC — pentesting OUR framework: where the surface is, and the witnesses (2026-12-02, owner asked "is it important to pentest our framework?" then "yes"; written before any code)
**Verdict (reasoned from the architecture; nothing here was tested yet):** yes, defensive and on our own code, but a classic network/server pentest has almost nothing to hit (no app server, data stays in the
browser). The surface is **hostile input the app is built to accept** and **code carried as data**. Why it is worth doing now: the public claim "no AI inside, your data never leaves your browser" (positioning) only
holds if someone hostile has tried to break it; e-invoice / accounting buyers will ask; the plugin host and the drop door are still young, so it is cheap now.
**Surface, ranked (each row says how it is known; "TO VERIFY" = stated from memory of the lane files, not re-read):**
| # | Surface | Why it matters | Known from |
|---|---|---|---|
| 1 | Drop-door parsers: a dropped MyInvois XML / JSON / Get Document answer / portal Excel export / PDF (QR scan, `pdf/code_scan.js`) | the file comes from a third party (a supplier, LHDN's export): untrusted by definition | EINVOICE_MY.md §14, §15, §48 (SHEET_FRONT_DOOR) |
| 2 | Plugin host: a staged plugin gets windows, model and doc-actions with zero host code (AD-LAYER LAW §6) | code-as-data: the ARTEX lesson (§12.1) in our own twin; §2's inventory covers legacy iDempiere only | CLAUDE.md AD-LAYER LAW; §2 |
| 3 | Relay and signed op-log (Teamwork "server is dead": GitHub pipe + mailbox, encrypted) | a design flaw here is systemic, not local | TEAMWORK_FRAMEWORK.md (TO VERIFY threat model) |
| 4 | Deploy and hosting path: docs `gh-deploy` force-pushes the shared `gh-pages` branch; app served from GitHub Pages and OCI buckets; any third-party script the pages load (TO VERIFY which) | one bad upload or dependency reaches every user's browser | DOCS_DEPLOY_POLICY.md; deploy/OCI_UPLOAD.md |
Low value here (say so, do not spend on it): remote server exploitation, SQL injection into a hosted DB, login brute force.
**Witnesses (claims first; each names the issue it proves or disproves; each can say NO-OP, VACUOUS, WRONG, never PASS on an empty population - CLAUDE.md PRIMAL LAW 4):**
- **W-SEC-7 door-parser fuzz.** Issue: a hostile or malformed dropped file crashes the page, writes to the books, hangs it, or is trusted. Claim: for EVERY door claim registered in the ERP (the denominator is the registry, not a hand list),
  a corpus of malformed / hostile inputs (truncated, wrong encoding, XML entity expansion, huge nesting, 100 MB, a zip bomb in an xlsx, a QR payload with a script or a javascript: link, a UUID or tax number with control characters) is dropped
  and each yields EXACTLY one of: refused in words with nothing written, or accepted with the same effect as a clean file; never an uncaught error, a write before the ask, or a hang over a time budget. Falsifier: plant a parser that writes
  before validating -> W-SEC-7 FAILS. VACUOUS if the registry is empty or a claim's corpus is empty.
- **W-SEC-8 plugin-host inventory (browser twin of W-SEC-1).** Issue: what in a staged plugin runs as code (scripts, handlers, callouts, defaults, print contributions) and with what reach. Claim: list every executable-in-data surface the plugin host
  evaluates, X of N from the host's own registry, each with who can write it and when it runs; then show what a plugin with NO granted capability can still do. Falsifier: add a surface the host evaluates but the inventory lacks -> FAILS.
- **W-SEC-9 relay + op-log threat model (paper first).** Issue: an unwritten threat model. Claim: one page naming assets, actors, what a forged / replayed / dropped op does, each row tied to the code that stops it or marked NOT STOPPED. No attack code until the paper is read.
- **W-SEC-10 dependency and deploy audit (one-off).** Issue: a compromised third-party script or a bad upload. Claim: every script and stylesheet any shipped page loads from outside the origin is listed with its pinned version (or "unpinned"), and every upload path
  (`gh-pages`, OCI) is listed with what guards it. Output is a table, not a verdict.
**Order:** W-SEC-7 first (cheapest, highest-ranked surface, reuses the door registry), then W-SEC-8, W-SEC-9, W-SEC-10; W-SEC-1 (legacy inventory) and W-SEC-6 (planted-flaw benchmark) stay as listed in NEXT.
**Rules for this lane:** defensive only, on our own repos and sandboxes; no real LHDN or third-party system is called; no paid model call; the hostile corpus is generated, never copied from a real person's file; findings go in this file as dated sections.

## §14 SPEC - W-SEC-7 slice 1: the e-invoice reader fuzzed (2026-12-02, written before code)
**Finding that changes §13:** there is NO door-claim registry to take a denominator from (searched bim-ootb `common/door` = the CLI verb door, not file drops; `pdf/`, `erp/`: no list of file parsers).
So the denominator is derived mechanically, and the witness prints how much of it it did NOT cover, so narrowing the target cannot make it green.
**Slice 1 target:** `pdf/invoice_xml.js` (`parse`, `find`, `decode`, `xmlTree`): it reads a dropped XML / JSON / Get Document answer from a third party; its own XML reader is hand-written (no library).
**Read-only suspects, stated from reading the code, NOT yet run (each is what the corpus must confirm or clear):** `String.fromCodePoint` on a numeric entity above U+10FFFF (RangeError); recursion in `descs` / `jsonTree`
on deep nesting (stack overflow); `parse` re-entered through a Get Document answer whose `document` is itself a Get Document answer (unbounded depth).
**Witness `pdf/tests/witness_sec_door_fuzz.js` (bim-ootb), verdict `§SEC7-VERDICT PASS|FAIL|INCONCLUSIVE judged=N failed=M uncovered=U of T`.**
Corpus = GENERATED in the witness (never a real person's file): truncated at every tenth byte of a valid sample; wrong encoding labels; numeric entities 0 / surrogate / 0x110000 / 99999999; nesting depth 10, 1e3, 1e5 (XML and JSON);
Get-Document-in-Get-Document depth 50 / 5000; 5 MB of `<a>` siblings; unclosed quote and unclosed comment / CDATA; control characters in an ID; a billion-laughs-shaped entity DOCTYPE; a `<script>` and `javascript:` value in a text field.
**Rule per input (the claim):** the call returns an object (`error` set = refused in words, or a parsed invoice) within a 2 s budget and throws nothing; a thrown error or a budget overrun is FAILED. For a parsed result with a hostile
string, the string must come back as DATA (equal to the input), never evaluated. **Falsifier (mutant, must flip FAIL):** a copy of the reader with `parse` made to write to a global before validating. **Control:** the clean sample must parse
(a witness that refuses everything proves nothing). **VACUOUS/INCONCLUSIVE:** empty corpus, or the clean control fails to parse.
**Coverage line (anti scope-blind):** `T` = files under `pdf/` and `erp/` (not tests) containing a text-to-structure sink (`JSON.parse(`, `DOMParser`, `xmlTree(`, `new Uint8Array(` from a dropped file is NOT counted); `U` = those not exercised by this
witness, listed by name. Slice 1 is expected to print a large `U`; later slices (report_reader, sheet_door, code_scan, the migrate plugins) bring it down. Nothing here calls the network or a model.

## §15 RESULT - W-SEC-7 slice 1 (2026-12-02; log read: `§SEC7-*` lines, 47 cases judged, run from bim-ootb branch `sec/w-sec-7-door-fuzz`, `pdf/tests/witness_sec_door_fuzz.js`)
`§SEC7-VERDICT FAIL judged=47 failed=4 uncovered=82 of 83`. Control (clean CII parses) = true; mutant (writes a global before validating) caught = true, so the witness can say NO. Four REAL defects in `pdf/invoice_xml.js`, each an uncaught throw on a hostile dropped file:
| Case | Throw | Where (read in source) | Effect |
|---|---|---|---|
| `entity-cp-0x110000`, `entity-cp-99999999` | `RangeError: Invalid code point` | `xmlTree` `un()`: `String.fromCodePoint(parseInt(...))` with no range check | one `&#x110000;` in any text or attribute makes the whole read throw instead of refuse in words |
| `xml-nest-1e5` | `RangeError: Maximum call stack size exceeded` | recursive `descs` / `at` on a 100,000-deep tree (~600 KB file) | uncaught throw |
| `json-nest-1e5` | same | recursive `jsonTree` (JSON.parse itself survives it) | uncaught throw |
Cleared (judged ok): numeric entities 0 and a surrogate; entity in an attribute; 1e3 nesting both formats; Get-Document-in-Get-Document at depth 10 and 18 (my first corpus used 50 / 5000 and failed on its OWN generator: JSON escaping doubles per level, so the depth is bounded by file size; corrected, spec §14 numbers superseded); 5 MB of siblings (658 ms); unclosed quote / comment / CDATA; DOCTYPE entity bomb (entities are not expanded: "&c;" stays literal); control and bidi characters in an ID; `<script>` / `javascript:` text returned as DATA; `__proto__` key (no pollution); 19 truncations; three lying encoding labels. No hang, no global written, no prototype pollution.
**Not fixed in this entry** (production reader; the fix is: range-check the code point, make the two walks iterative or cap depth with a refusal in words; each fix needs its mutant). **Coverage honesty:** 83 files under `pdf/` and `erp/` contain a `JSON.parse`/`xmlTree` sink; this slice exercises 1. Many of the 82 read the app's OWN stored data, not a dropped file; separating "dropped file" from "own data" is the next derivation step, not yet done.

## §16 RESULT - the four reader crashes fixed (2026-12-02; bim-ootb PR #3592, branch `sec/w-sec-7-door-fuzz`, auto-merge requested)
`pdf/invoice_xml.js`: a numeric entity outside Unicode reads as U+FFFD (was a throw); nesting beyond 256 levels is refused in words (was a stack overflow at 1e5 in XML and JSON); a Get-Document answer wrapped inside more than 4 others is refused. `§SEC7-VERDICT PASS judged=48 failed=0`. The witness proves the FIX, not just the green: it rebuilds the pre-fix reader in memory by reverting each fix in the live source (no second copy in the repo: `witness_myinvois` N6 "ONE reader" failed when I first stored a copy, which is why) and requires it to fail the 4 known cases (`§SEC7-MUTANT pre-fix reader fails 4 of 4`). Dependent witnesses re-run, all PASS: invoice_codes (40), hand_marks_oracle (78), einv_receive (17), einv_return (20), einv_write (42), myinvois (18). `witness_xml_drop`: headless-browser crash ("Navigating frame was detached"), no verdict, INCONCLUSIVE here. Behaviour change to state: a Get-Document answer wrapped 5+ deep, which parsed before, is now refused (a real answer wraps once).
## §17 RESULT - sink map, W-SEC-1 / W-SEC-2 on a real legacy DB, and the 2Pack finding (2026-12-02)
**Sink map** (`bim-ootb erp/tests/sec_sink_map.js`, heuristic by same-file signals; `OWN` = no signal found, NOT safe): `sinks=83 DROP=14 NET=6 OWN=63`. The 14 DROP files are the next fuzz denominator: ad_attachment, bim_orders_overlay, erp_persist_ui, erp_picker, ledger_file, pipo_packin, plugins/einvoice_my.mjs, sap_agent/agent + open_reader, sheet_addin/file_it + history, team_sync, till, xlsx.mini.min.js. Slice 1 covered pdf/invoice_xml.js (not in the DROP list: it has no file API of its own; callers hand it text). HTML inline scripts are not scanned.
**W-SEC-1 / W-SEC-2** (`scripts/security/sec_surface_inventory.sh`, READ-ONLY SELECTs; the Postgres container `postgres` was up; the 2026-11-22 "no Postgres" blocker is gone). `idempiere` (stock): 778 rows = AD_Rule 4, AD_Table_ScriptValidator 0, column callouts 284, `@SQL=` defaults 150, process classnames 337, model validators 3. Deterministic (identical on re-run). It fails loudly: a bad DB name prints `ERROR cannot query` and the verdict is not LISTED; a broken query is "not counted", never counted as rows (my first S3 query used a wrong column and its 3 error lines were counted as rows; caught by comparing with a direct count of 0, fixed). **Baseline diff, natural experiment:** `idempiere` vs `idempiere_pilot` = exactly 1 ADDED, 0 removed, 0 changed: `AD_Rule groovy:TeamStationUserValue`, a **login-event** Groovy rule (surface S2: runs at every login), created 2026-10-30, entity type U. Read: it sets the context variable `#AD_User_Value` from the user's own Value (6 lines, no network, no file, no SQL). Traced to a committed source: `scripts/bridge/pilot/ws_team_login_rule.sql`. So the one executable-in-data row the pilot has beyond stock is ours and explained. Planted-row self-test: `planted_flagged=1 PASS`, identical input = 0/0/0. Limit: the self-test plants into the TSV, not into a scratch DB copy (not created; `createdb -T` would write to the server).
**W-SEC-4 (who can reach the dangerous windows), legacy `idempiere`, extracted:** Rule window 53017: **System Administrator only** (read-write). Pack In window 50005: GardenWorld Admin, GardenWorld Admin Not Advanced, System Administrator (all read-write). **Process `PackIn` (50008) access also lists role 103 `GardenWorld User`**; whether that role can reach the process without the window is NOT measured (no claim). AD_Table_ScriptValidator is empty, so S3 has no live rows.
**2Pack finding (from reading `erp/pipo_packin.js`; NOT yet witnessed; legacy parity):** for a dropped pack, `sqlStatement()` runs the element's SQL with `db.run(convert(sql))` (after the function and view special cases) against the page's whole database: no allowlist of statement types. The same is true of legacy iDempiere's `SQLStatementElementHandler`, so under the twin rule this is parity, not a defect to patch away. What matters is the gate in front of it and what the user is shown. Open claims for W-SEC-8: (a) a pack carrying `DELETE FROM <ledger table>` changes rows when run through the twin's Pack In path (reach, via `erp/tests/witness_packin.js`'s page harness); (b) the Pack In screen lists the SQL statements and other executable rows of a zip BEFORE it applies (the "plugin / 2Pack pre-install report", §9 item 4): unknown, to read in `erp/processes/PackIn.js` and `plugin_overlay.js packInClient`; (c) the twin's role gate for window 50005 matches legacy's three roles above (twin rule). Expected: (a) true (parity), (b) and (c) unmeasured.

## §18 RESULT - "does legacy have holes?" sweep of OUR legacy iDempiere (2026-12-02; owner asked; read-only: SELECTs, `ss`, HEAD probes on localhost, source reads; NO login attempted, NO setting changed)
Target: iDempiere 13.0.0 source checkout + Postgres container `postgres` (DBs `idempiere`, `idempiere_pilot`) + the Jetty instance on this host. Evidence level per row: **DB** = extracted from the database; **HOST** = measured on this machine; **SRC** = read in source (a LEAD, not a finding, until a witness confirms).
| # | Finding | Evidence | Severity (my reading) |
|---|---|---|---|
| 1 | **Default credentials on administrator accounts.** `system` and `superusr` (both hold a client-0 System Administrator role) have plaintext passwords that match the well-known GardenWorld defaults and are shorter than 8 characters; `gardenusr` matches too, and in the pilot `gardenad` and a second `superusr` role line. Checked as booleans in SQL; no secret printed. | DB (`idempiere`, `idempiere_pilot`) | **High if the login is reachable** (row 3) |
| 2 | **Passwords stored in plaintext; no lockout.** `USER_PASSWORD_HASH=N` (source: `MUser.setPassword` stores the clear value when it is false, `MUser.java:526-533`); 5 users with a password in `idempiere`, 7 in the pilot, none a 128-hex hash, none salted. `USER_LOCKING_MAX_LOGIN_ATTEMPT=0`, `..._MAX_PASSWORD_AGE_DAY=0`, `..._MAX_INACTIVE_PERIOD_DAY=0`: unlimited guesses, no expiry. Two other sysconfig rows named `*_ID_PASSWORD` hold credential-like strings in clear (values not repeated here). | DB + SRC | High (anyone who can read `ad_user` or a backup reads every password) |
| 3 | **The login is reachable from the LAN and nothing filters it.** Jetty serves the WebUI on `*:8088` (HTTP, answers 200 with a session cookie) and `*:8444`; Hazelcast cluster port `*:5701`; Postgres `0.0.0.0:5432` + `[::]:5432` (Docker publish); host firewall `ufw` inactive and `iptables INPUT ACCEPT`; the host has a LAN address. | HOST | **High on any shared network** |
| 4 | **The chain this opens (reasoned from rows 1 and 3 and §17, NOT exercised):** LAN reach -> WebUI login as `system` with a default password -> System Administrator -> the Rule window 53017 (Groovy/Jython script run by the server, §2 S1/S2) and Pack In 50005 (SQL, §17). That is server-side code execution for anyone on the LAN. No login was attempted to prove it. | DB + HOST + §2/§17 | **Critical as a chain** |
| 5 | **Postgres is better than the web side:** remote hosts need `scram-sha-256` (`pg_hba` line 100; trust only for loopback and local socket); `password_encryption=scram-sha-256`. Weak points: `ssl=off` while published on all interfaces (traffic in clear on the LAN); both login roles `postgres` and `adempiere` are superusers; their password strength was NOT tested. | DB | Medium |
| 6 | Pack In process `PackIn` is also granted to the non-admin role `GardenWorld User` (carried from §17; reachability without the window still unmeasured). | DB | Open |
| LEADS (SRC only) | XML parsers without any hardening feature in the same file (XXE candidates; newer parsers may default safe, NOT checked): `PrintData.java:724`, `ImageFileStorageImpl.java:117`, `PO.java:5709`, `ArchiveFileSystem.java:68`, `Translation.java:164`, **`OFXBankStatementHandler.java:188`** (imports a bank-statement file: the one on a dropped-file path). Hardened: `AttachmentFileSystem.java:67`, `AttachmentDBLOB.java:127`. Java deserialization: `SerializableMatrixImpl.java:224`, `MIssue.java:111`. Process execution: `Ini.java:884`, `Task.java:115`, `EnvLoader.java:86`, `OSTask.java:116` (OS commands; what feeds them not read). The 2Pack handlers directory has no `*.newInstance` parser in this grep: its XML path was not read here. | SRC | Unverified |
**Not done, by choice:** no default-credential login against the WebUI, no password guessing against Postgres, no port scan beyond local `ss`, no third-party host, no dependency-CVE lookup (no network CVE source used; Jetty/Hazelcast versions not checked).
**Fixes (none applied: they change the live pilot, and the parallel run `scripts/bridge/run_all.sh` / `prompts/SQLiteIDEMPIERE.md` logs in to legacy over its web services, so a password change breaks the oracle until the runner's config is updated; owner's call):** (1) change the passwords of `system`, `superusr`, `gardenad`, `gardenusr` (and the web-service user's if default) and set `USER_PASSWORD_HASH=Y` so they are stored hashed; (2) set `USER_LOCKING_MAX_LOGIN_ATTEMPT` and a password age; (3) bind Jetty and Hazelcast to loopback, or switch the host firewall on and allow only what is needed; publish Postgres as `127.0.0.1:5432:5432` or turn SSL on; (4) for the 2Pack / Rule windows: keep the role grants of §17, and W-SEC-8 will say what Pack In shows before it runs. Rows 1-3 are the ones that matter; everything else waits on them.

## §19 RESULT - code-level audit of legacy iDempiere: password reset / retrieval and email (2026-12-02; owner: "not concerned about vanilla settings ... more concerned about code level where email processing or such retrieval of password")
Method: READ the source (checkout `~/idempiere-dev-setup/idempiere`, 13.0.0), file:line each; the DB used only to size a claim. **Nothing here was run against a live login** (a reset overwrites the password: it must be tried on a scratch DB, W-SEC-12). Level: SRC = read in source, unwitnessed.
| # | Finding | Where | Reach | Severity (my reading) |
|---|---|---|---|---|
| C1 | **Forgot-password resets with only a user name and its email, both low-secret.** When the account has no security question (step 1 finds none: `ResetPasswordPanel.java:304-317` goes straight to `validateResetPassword()`), a match of `COALESCE(LDAPUser,Name)=? AND EMail=?` (`:366-380`) overwrites the password and sets `IsExpired` (`:480-484`), no token, no mail-link confirmation first. The new password goes to the DB's email, not to anything the requester typed (good: the attacker cannot redirect it). So an outsider who knows a login name and its email can **lock out any account, administrators included**; it becomes takeover only if they can read that mailbox. | `ResetPasswordPanel.java:304-317, 366-380, 480-484` | unauthenticated (login screen, if `LOGIN_SHOW_RESETPASSWORD` is on; it is `N` in our DB, so not shown here, but the panel code is the same on any install that turns it on) | **High where the link is enabled** |
| C2 | **No server-side limit on reset attempts.** The only throttle is `protected int counter` (`:86`), an instance field of the panel, reset to 0 after 3 (`:451-455`) and the panel is built per login window (`LoginWindow.java:319`). Opening a new login session starts at 0 again. With a security question the answer is guessable at the speed of new sessions. | `ResetPasswordPanel.java:86, 451-455` | unauthenticated | High (compounds C1, C3) |
| C3 | **Security-question mode resets every account with that email, across tenants, and the answer is stored and compared in plaintext.** The query is `EMail=? AND SecurityQuestion=? AND Answer=?` (`:411-419`): no user name in it, and the answer is matched as stored text. The loop then resets all hits (`:476-490`; the message "Passwords for all tenants using (email) have been reset"). A database or backup read also yields every answer. Step 1 also hands the security question to anyone who supplies a valid name + email pair (`:312-320`): an oracle that confirms the pair exists. | `ResetPasswordPanel.java:312-320, 411-419, 476-490` | unauthenticated | Medium-High |
| C4 | **The email "verification code" is not a secret.** `MUser.getEMailVerifyCode()` returns `"C" + abs(AD_User_ID + Name.hashCode()) + "C"` (`MUser.java:737-741`): a function of two public values. Computed from first principles for 4 real users (`§SEC_VERIFYCODE`: System -> C1803461031C, SuperUser -> C1671150122C, GardenAdmin -> C335408735C, GardenUser -> C1928232922C), no secret input. `setEMailVerifyCode` accepts it and stamps the user's email as verified (`:749-759`), compared with a non-constant-time `equals`. **Reach: no caller of the setter/getter in this checkout outside `WebUser` (only `WebUtil` references it): LATENT**, live only if a web-store or plugin calls it. | `MUser.java:737-759` | latent | Medium (by construction), Low (reach found) |
| C5 | **Generated reset password is ~44 bits, and sent in clear.** Without a password rule: `BigInteger.probablePrime(50, SecureRandom).toString(36)` (`:466-468`): primes of 50 bits are ~1.6e13 (~2^44) values, from a secure RNG (good), but mailed as text and valid until changed. | `ResetPasswordPanel.java:462-468` | needs the mailbox | Low |
| C6 | **Mail-account passwords are stored in clear.** `AD_Client.RequestUserPW` / `EMailUserPW` are the credentials the server uses for SMTP/IMAP; in our DB 0 columns are flagged `IsEncrypted` and `RequestUserPW` holds a value on 2 clients, none `~`-prefixed (encrypted values carry the marker). Encryption is opt-in per column: code default, not only a setting. A DB read or backup yields the mail account. | DB + `Secure`/column flag | needs DB read | Medium |
| C7 | Smaller: legacy hash path when no algorithm is set is salted SHA-512 x **1000** iterations (`Secure.java:458-462`; our sysconfig is `SHA-512` = 310,000, and PBKDF2 600,000 / Argon2 exist); unhashed mode compares `getPassword().equals(password)` (`MUser.java:277-280`, non-constant-time). | `Secure.java:458-475`, `MUser.java:277-280` | needs DB read / timing | Low |
| OK | **Inbound email is not an attack surface:** `EMailProcessor.processMessage` is a stub that dumps the envelope and body to the log and returns `ERROR` (`EMailProcessor.java:320-338`), so a received message never becomes a request, a workflow action or code; it logs the body (`dumpBody`, `printOut`), so mail text lands in logs. Reset SQL is fully parameterised (`:307-312, 378-380`), the reset recipient comes from the DB (`:508-560`), password writes go through `saveEx` (hashing when enabled). | `EMailProcessor.java:320-338` | n/a | no finding |
**Twin rule:** the SQLite twin must equal legacy, including these behaviours, unless an owner decision says otherwise; whether the twin has any reset flow, verify-code or security-question path at all is NOT checked here (W-SEC-3 parity). A twin that reproduces C1-C3 would carry the same exposure; one that has no such path has no exposure and is a divergence only if the owner wants the legacy behaviour.
**Fixes (suggested, none applied; upstream code, so these are patches or plugin-level overrides, not settings):** C1/C3: send a one-time, expiring, single-use link first and change the password only on click; match on a random token, not on name+email+answer; do not reset more than the one requested account. C2: count attempts server-side per account and per source, with a lock-out window. C4: make the code `HMAC(secret, userId||email||nonce)` with an expiry, or remove it if unused. C6: enable column encryption for the credential columns. Raise upstream through iDempiere's security contact rather than a public issue (these are not yet public findings from this lane).
**Witness to write (W-SEC-12, spec only):** on a scratch DB copy and a local login window, (a) a reset with name+email on an account without a question changes the password row without any prior confirmation (C1), (b) 20 resets across 20 fresh sessions are all accepted (C2), (c) the §SEC_VERIFYCODE code for a user is accepted by `setEMailVerifyCode` (C4, in a unit harness). Each must print INCONCLUSIVE if the login link is disabled or the scratch DB is absent.

## §20 W-SEC-9 - the relay and signed op-log threat model, plus the data-minimisation design (2026-12-02; owner: "ok proceed" after "reduce the relay to only chunks that won't make sense ... anyone who has most data is not a server but own local first"). PAPER: no attack code was written. Code read: bim-ootb `common/comm/` (`comm_envelope.js`, `comm_store.js`, `comm_pipe.js`).
**Assets:** A1 business ops (orders, ledger rows); A2 roster / identity ops (who is in the space, public keys); A3 heads and sequence numbers; A4 the per-epoch space key; A5 each device's private key and its local copy of the data; A6 availability of the carrier. **Actors:** X1 carrier operator, passive (GitHub, the mailbox provider); X2 carrier, active (modify, delete, reorder, withhold, replay); X3 holder of a stolen carrier token; X4 on-path network attacker; X5 former or revoked member; X6 malicious current member (valid key); X7 compromised device; X8 a hostile dropped file reaching a device (the §14-§17 fuzz lane).
**What the design does, read in code:** ops are sealed `AES-GCM-256` per epoch, carried as `enc:<epoch>:<b64(iv||ct)>`; the space key reaches each device as a KEYGRANT wrapped by ECDH(P-256) -> HKDF-SHA256 -> AES-KW, "no symmetric key is ever stored" (`comm_store.js:19-22, 61-73`); the AAD binds `bim-comm-op|space|epoch|audience`. **In the clear by design:** `op_hash`, identity ops and heads (`comm_store.js:20-21`).
| # | Threat | Stopped by (code) | Evidence run 2026-12-02 | Status |
|---|---|---|---|---|
| T1 | X1 reads op content | AES-GCM per epoch, keys only via grants (`comm_store.js:19-22, 61-73`) | `witness_read_scope` PASS 41/41, mutants 10/10; `witness_f1_mailbox` PASS 21 | STOPPED (content) |
| T2 | X1 learns who talks, when, how much | **nothing**: object names carry the writer's key id and a path per device (`s/<space>/o/<kid>/...`, `h/<kid>`, `r/<kid>`, mailbox `m/...`, `comm_pipe.js:71, 80`); on GitHub each device is its own branch `dev/<kid>`; sizes are the sealed op's own length; no padding or chunking found by grep | none | **NOT STOPPED (metadata)** |
| T3 | forged op (X3 / X4 / X6 impersonating another author) | ECDSA P-256 over the canonical envelope (`comm_envelope.js:93-97`); fold refuses a bad signature (`comm_store.js:135, 164-165`, `REFUSED reason=signature`) | `witness_team_keys`: R5 "a statement edited after signing is still refused", T4 "a forged cosignature is ignored" green; the witness's overall verdict is **INCONCLUSIVE** (its L1 needs `KW_OLD`, not given) | STOPPED at fold, witness partly inconclusive |
| T4 | op written under another device's name (one-writer rule) | **client side only**: each device writes only its own branch/prefix (`comm_pipe.js:69-72`); the `gate` wrapper checks writes per token (`:180-192`). A holder of the real GitHub token is not stopped by client code | `witness_pipe_retry` PASS 6 (retry only) | **partly**: the signature check (T3) is the real stop; the pipe rule is a convenience |
| T5 | replay of an old valid op | ops are self-identifying by hash with `seq` and `prev` (`comm_envelope.js:6, 59`); processor idempotency G-2 (framework doc) | not re-run this session (no replay witness found beside `erp/tests/witness_replay_clock.js`, not run) | UNVERIFIED today |
| T6 | X2 deletes or withholds ops; serves an old head (rollback) | restore from own ops + signed head `h/<kid>` seq > 0 (`§52`); tables `cl_head_seen`, `cl_head_boxes` exist | `witness_restore_drill` PASS 11 (loss and restore); a rule that REFUSES a head older than the last one seen: **not found by grep, to read** | restore STOPPED; rollback detection UNKNOWN |
| T7 | X2 reorders ops | `seq` + `prev` chain per author, deps, deterministic fold (`comm_store.js:214-230`) | not re-run | UNVERIFIED today |
| T8 | non-executor posts a DocAction (X6) | fold refuses `not-executor` (`comm_store.js:190`); the UI list is the login role's **Document Action Access ROWS** (data: the executor map is rows, `erp/doc_actions.js:48 rc.checkActionAccess`; by design there is no `TeamSync.notExecutor` and no team branch in the host) | `witness_team_executors`: X5 part 2 was RED on main only because its source needle `function _docActionAccess(` no longer exists (refactored into `_roleCtxFor` + `doc_actions.js`; block=0 bytes). Repaired (bim-ootb PR #3596): X5 part 2 green, same-worktree fails 11 -> 10. **CORRECTION 2026-12-02: my first reading of this row said "UI gate ABSENT"; that was wrong, the gate is data and intact.** | STOPPED (fold + role rows); stale witness repaired |
| T9 | X5 revoked member keeps reading new data | new epoch, new KEYGRANTs only to current members | `witness_team_keys` T1: "ONE signature on a rotation is REFUSED" (threshold); G-7 in the framework: a key a rotation drops "stays loaded on old devices" | **cannot recall delivered data**; rotation correctness gap G-7 open |
| T10 | X7 device compromise | none (the data and the key live in the browser) | none | **NOT STOPPED, inherent to local-first** |
| T11 | X2 / X3 destroys availability | restore from any one copy (`§52`, W-RESTORE-DRILL) | PASS 11 | STOPPED up to "no copy survives" |
| T12 | X8 hostile data on a device | the §14-§17 lane: e-invoice reader fixed and fuzzed (merged, bim-ootb #3592); `team_sync.js` and 13 other dropped-file sinks not yet fuzzed | `§SEC7-VERDICT PASS judged=48` (reader only) | partly; 14 targets, 1 done |
**Findings from the paper:** (a) T2 is the largest unaddressed leak and exactly what the owner's idea targets; (b) T8: a red witness on main was a stale needle, not a missing gate (corrected above; PR #3596); (c) T6 rollback detection and T5/T7 replay and reorder are not verified today; (d) `witness_team_keys` cannot give a verdict without `KW_OLD`.
## §21 DESIGN D-1 / D-2 - "the relay holds only pieces that mean nothing; whoever holds most is a device" (owner direction 2026-12-02)
**Principle:** local-first devices hold the whole record; the carrier holds sealed, uniform, unlabelled pieces. Chunking is not confidentiality (encryption already is, T1); it removes T2 (who / when / how much) and makes a single carrier breach worthless.
**D-1 (works with the one carrier we have):** (1) seal as now; (2) pad each sealed op to a fixed bucket (e.g. 4 KiB multiples, bucket list to be measured, not guessed) and split larger ones into fixed-size chunks; (3) name every chunk by a random 128-bit id, never by author, seq or hash prefix; no `o/<kid>/` path, no per-device GitHub branch name that equals a kid (use opaque lanes); (4) the chunk map (op -> chunk ids, order) lives only inside the signed, sealed op log on the devices; (5) a device fetches by a fixed schedule plus decoys, not "only when something changed", so fetch timing carries less. Heads (`h/<kid>`) move into the sealed log or become one fixed-size opaque object per lane. **Costs to state:** more objects, small overhead from padding, fetch schedule uses requests (GitHub API rate), restore must walk the map.
**D-2 (only if the threat is one carrier compromised or compelled):** threshold secret sharing of each sealed chunk across n carriers (GitHub, mailbox, an object store), any k rebuild, k-1 reveal nothing (information-theoretic for Shamir). Collusion of k carriers defeats it; availability needs k reachable; complexity and the reassembly map are the price. Do D-1 first; D-2 is optional.
**Witnesses (specs, canary style; each prints INCONCLUSIVE if it judged nothing):**
- **W-SEC-9a canary leak:** plant a record with a unique marker (a fresh random string and number in a name field and a total); run a scripted day; then take EVERYTHING one carrier stores (every object, every path, every commit/branch name). The marker must not occur as text, as base64 of text, or in any path; no stored object may decode as JSON; a keyless attacker model (the test, holding no grant) must recover 0 planted fields. Falsifier: a mutant that writes the author kid into a chunk name must FAIL the path check; a mutant storing one field in the clear must FAIL the marker check.
- **W-SEC-9b uniform size:** every stored object has a size from the bucket list; the distribution of sizes for a small op and a 100x larger op is the same set. Falsifier: remove padding -> FAIL.
- **W-SEC-9c no author in the carrier's view:** no object name, branch name or commit message contains any device kid or a prefix of one. Falsifier: the current layout (T2) must FAIL today, which is the proof the witness can see the leak (run it on the CURRENT code first: expected FAIL).
- **W-SEC-9d restore through the map:** the existing restore drill (`witness_restore_drill`, 11/11 today) re-run on D-1 storage must stay green; lose the relay, lose one device's last ops, restore from one copy; chunk map recovered from a device's own log.
- **W-SEC-9e (D-2 only):** k-1 shares of a chunk give no byte of it (test: distribution of k-1 shares of two different chunks is not distinguishable, and the planted marker is absent); k shares rebuild; losing one carrier of n keeps restore green.
**Order:** W-SEC-9c on the current code first (expected FAIL, quantifies T2), then D-1 build behind a flag, then 9a, 9b, 9d. Nothing is built yet.

## §22 RESULT - W-SEC-9c on the CURRENT relay (2026-12-02; bim-ootb branch `sec/w-sec-9c-relay-metadata`, `common/tests/witness_relay_metadata.js`, pushed, NO PR: it FAILS by design until D-1 exists)
World = the W-RESTORE-DRILL world (hub + 3 stations + a deputy, 2 rounds, real engine and WebCrypto, in-memory pipe); two canaries planted (a business field value, a person name). The carrier's whole store: **18 objects, 211,143 bytes.** `§RELMETA-CONTROL` the scanner finds a canary as text, hex and base64 at 3 offsets and nothing in a clean object; `§RELMETA-MUTANT` one business field stored in clear is caught by C3 (hits 1).
| Claim | Result | Number |
|---|---|---|
| C1 no object name carries a device key id | **FAIL** (expected) | 18 of 18 names carry one of the 5 device kids (`s/<space>/h/<kid>`, `s/<space>/o/<kid>/...`) |
| C2 sizes carry no information (<= 3 distinct) | **FAIL** (expected) | 5 distinct sizes over 18 objects, 395 B to 61,440 B |
| C3 a planted BUSINESS field value is in no stored byte (text, base64, hex) | **PASS** | 0 of 18 objects contain it: content confidentiality holds |
| C4 a planted PERSON NAME is in no stored byte | **FAIL** (expected) | 1 of 18 objects (the plaintext identity ops, `comm_store.js:20-21`) |
`§RELMETA-INFO` (what the carrier can read as JSON keys): `author`, `seq`, `hash`, `ts`, `frontier` (a map keyed by kid), `sig`, `space`, `boxes` with audience lane names (`hub`, `p_<person uuid>`), 13 of 18 objects not JSON (sealed). So the carrier sees who authored, in which order, **when (plaintext timestamps)**, the writers' key ids and each person's lane id. `§RELMETA-VERDICT FAIL judged=4 failed=3`. This is the baseline D-1 must move: C1, C2, C4 to PASS with C3 staying PASS and the restore drill (W-SEC-9d) staying green. **New leak found beyond the design notes:** timestamps and person lane ids are readable by the carrier.

## §23 RESULT - D-1 built behind a flag, witnessed (2026-12-02; bim-ootb PR #3597, branch `sec/d1-opaque-pipe`; **MERGED 2026-12-02 by the git admin after CI went green, see §28**)
**What exists:** `common/comm/comm_opaque_pipe.js` wraps any pipe (`opaquePipe(base, {laneKey, chunk})`): every stored object is exactly one size (small ones padded with random bytes, large ones split), sealed AES-GCM-256 under a key derived from `laneKey` (AAD = the object's own name), named `s/<space>/x/<HMAC-SHA256 hex>`; the logical name lives inside chunk 0's seal. `comm_pipe.js` gained 2 opt-in lines: `ghPipe({opaque:true, branch:<opaque id>})` (opaque branch name instead of `dev/<kid>`, kid-prefix check skipped). Off by default: no caller uses it, default `ghPipe` behaviour is unchanged (W-OPAQUE G3).
**W-OPAQUE (`witness_opaque_pipe.js`) PASS 16/16:** round trip at 9 size boundaries; absent reads null; 1 object size; names `s/<space>/x/<64 hex>` with no kid/logical segment; **name independence** across two lane keys (a mutant that hex-encodes 10 characters of the logical name into the stored name PASSED the first, textual version of the check, caught by the independence check: 554 equal positions vs limit 221); wrong key reads nothing; a flipped byte in any of 4 chunks reads as absent, never as wrong data; first writer wins and the winner reads intact; `list` exact and sorted; a withheld chunk reads absent; over the real `ghPipe` against the in-process GitHub stand-in: device B reads device A's 3-chunk object, no kid in any of 4 tree paths or 2 branch names. Mutants run: putIfAbsent overwrite -> FAIL, no padding -> FAIL (6 claims), name leak -> FAIL.
**W-SEC-9c/9d (`witness_relay_metadata.js`, same scripted day, real engine):**
| | current relay | `--opaque` (D-1) |
|---|---|---|
| C1 names carry a kid | FAIL 18/18 | **PASS 0/21** |
| C2 sizes (<=3 distinct) | FAIL 5 (395..61,440 B) | **PASS 1 (16,384 B)** |
| C3 business canary hidden | PASS 0/18 | PASS 0/21 |
| C4 person name hidden | FAIL 1/18 | **PASS 0/21** |
| JSON keys the carrier can read | author, seq, ts, frontier, sig, audience lanes ... | **none (21 of 21 objects not JSON)** |
| D1-D3 rebuild from keys + a carrier copy equals the fold before (hub, station 1, deputy) | PASS 37/37, 29/29, 31/31 | **PASS 37/37, 29/29, 31/31** |
Existing relay witnesses unchanged on the branch: pipe_retry 6, restore_drill 11, read_scope 41 (10/10 mutants), f1_mailbox 21. Cost on this day: 18 objects / 211,143 B -> 21 objects / 344,064 B (1.6x); `list` opens each unseen object once (cached).
**Residuals, stated (nothing here is claimed solved):** (1) **the lane key must reach a device before it can discover anything**: it has to ride with the invite; not designed, so D-1 is not usable end to end yet; (2) verified on the stand-in, **not on real GitHub** (ref propagation, rate limits, 5,000 req/h: `list` opening objects and 16 KiB chunks raise request and byte counts, measure before use); (3) a re-written logical name (a head) re-uses one chunk-0 name, so the carrier sees WHICH object is re-written and how often; a re-put leaves its old tails orphaned; (4) object count, request timing and who-fetches-when still leak volume (decoys / fixed fetch schedule not built); (5) a revoked member keeps the lane key until it is rotated (no rotation); a lane-key holder sees names and timestamps inside no object (they are sealed) but can read the carrier's store as plaintext metadata, never content (the epoch key's job); (6) D-2 (threshold sharing across carriers) not built.

## §24 DESIGN (paper, nothing built) - how the lane key reaches a device (2026-12-02; owner: "yes" to designing it after §23). Read first, in bim-ootb: `common/comm/comm_phone.html:158-176` (join + approve), `comm_store.js:657-666` (`enroll`: ENROLL op + KEYGRANT per epoch to the device's `dh_jwk`), `comm_roster.js:14` ("the space id IS sha256(GENESIS params), so an invite pins the founder key").
**Today's join, read in code:** (1) an invite is the 64-hex space id (link `#join=<space>`, `comm_phone.html:107, 200`); the GitHub token is typed in separately and kept only in IndexedDB; (2) the invitee posts a join request in the CLEAR at `s/<space>/r/<kid>` carrying `{space, kid, jwk, dh_jwk, person_uu, name}` (`:161`); (3) an admin lists `s/<space>/r/`, approves and picks a role (`:164-175`): ENROLL + `grantKey` of every epoch key wrapped to the invitee's `dh_jwk` (ECDH -> HKDF -> AES-KW). **The gap D-1 leaves:** a device cannot read or even find any opaque object without the lane key, and the grants that would give it keys live in the log it cannot yet read; and the join request itself (kid, key, name, person id) is plaintext on the carrier today.
**Options weighed**
| Option | How | For | Against |
|---|---|---|---|
| A1 lane key inside the invite | `#join=<space>.<laneKey>` | one step | a leaked invite (chat, clipboard, history, a screenshot) gives a stranger the carrier's whole metadata view for good; no way to take it back without rotating |
| A2 separate lane key, delivered wrapped after approval | like a KEYGRANT, ECDH-wrapped to the device | lane key never in an invite | a second key type with its own rotation; still needs the front door |
| **B (recommended)** lane key DERIVED from the epoch key (`HKDF(epochKey, "bim-opaque-lane")`), plus a one-time JOIN LANE for the front door | invite = `<space>.<J>`, J a random 128-bit secret; epoch grants reach the device on the join lane | one secret per purpose; lanes rotate exactly when epoch keys rotate (the existing rotation story, G-7); nothing extra to revoke | needs the join lane and a multi-epoch key ring in `opaquePipe` |
**Design B, step by step**
1. **Invite** = `#join=<space64>.<J22>` (J = 16 random bytes, base64url, 22 chars). The admin's device creates J, remembers it locally with an expiry, one J per invite. A plain 64-hex invite still means a classic (non-opaque) space: both link forms live side by side, so existing spaces and `witness_comm_phone_page` are untouched. Mode and default chunk (16,384) are implied by the `.J` form; the founder's GENESIS stays pinned by the space id as today.
2. **Join lane** (front door): from J derive `joinName` and `joinSeal` keys (HKDF, labels `join-name`, `join-seal`). Objects: `s/<space>/j/<HMAC(joinName, "req"|n)>` and `.../<HMAC(joinName, "res"|kid)>`, fixed size, sealed, exactly as the main lane. The invitee seals its request (`{kid, jwk, dh_jwk, person_uu, name}`) under `joinSeal` and posts it. Nothing readable, no kid in any name, same size as every other object.
3. **Approval**: the admin lists the join lane (opens objects with J), and shows the pending request with a short code **bound to the invite**: `SAS = first 6 digits of SHA-256(J | kid)` shown on BOTH screens, to be read out between the two people (today the code is `codeOf(kid)` alone, which does not bind to the invite). On approve: ENROLL + KEYGRANTs as today, AND a join RESPONSE for that kid on the join lane: the epoch grants (already wrapped to the device's `dh_jwk`) sealed under `joinSeal`. The device computes its response name from J and its own kid, fetches it, unwraps the epoch keys, derives the lane key, and from then on reads the main lane like any member.
4. **After approval** the admin deletes J's local record; J is single-use. Anything left on the join lane is sealed under a key nobody holds any more. A J leaked BEFORE use lets a stranger post bogus requests (they still need an admin's approval, as now, and the SAS mismatch exposes a swapped invite), and read other pending requests under the same J; it never yields a lane key (that needs a device DH private key the grant was wrapped to).
5. **Rotation and revocation**: a new epoch key is granted to the remaining members' `dh_jwk`s inside the log, written under the CURRENT lane; members read it, derive the next lane key and write under it. A revoked member cannot derive the next lane and sees nothing new; what it already read stays read (same as epoch keys: delivered data cannot be recalled). A member offline across two rotations reads the grants in order. `opaquePipe` takes a key ring `[{epoch, key}]` provider: seal with the newest; `get` and `list` try newest first, then older (cost x epochs, small).
6. **Existing members** need nothing at join time; they already hold their epoch ring in local storage and derive their lane keys from it.
**Threats the design must answer (each becomes a witness)**
| Threat | Answer in the design |
|---|---|
| invite leaked after use | J is single-use and dead; lane key is not derivable from J |
| invite leaked before use | spam requests need admin approval; SAS mismatch; no lane key from J |
| carrier operator reads the front door | join lane is sealed and fixed-size; sees nothing but counts |
| admin approves the wrong requester | the SAS binds invite and key; a swapped request shows a different code |
| revoked member keeps reading | cannot derive the next lane; old data stays readable (stated) |
| a device loses its ring | restore path (`§52`): re-request through a fresh invite; no lane-key escrow |
**Witnesses (specs; each prints INCONCLUSIVE if it judged nothing):** **W-JOIN-1** a new device given only `space.J` joins an opaque space through the carrier and folds to the same ledger as the founder (the §23 D1 check), never holding the lane key before approval (assert: before the response, `get` and `list` return nothing). **W-JOIN-2** after approval, J alone reads nothing from the main lane (canary check against the carrier store). **W-JOIN-3** the §22 carrier-view claims (C1-C4) extended to the join lane: no kid, name, jwk, person id in any name or byte; one object size. **W-JOIN-4** a spam J (N bogus requests) produces zero ENROLL ops without approval; a request signed for another invite shows a different SAS. **W-JOIN-5** rotate epoch with one member removed: the removed device cannot read new objects (and CAN read old ones, asserted and stated), the rest read both. **W-JOIN-6** a plain 64-hex invite still joins a classic space (existing phone-page witness unchanged). Falsifiers: a mutant that puts the lane key in the invite must FAIL W-JOIN-2; a mutant that reuses J after approval must FAIL W-JOIN-4.
**What would change in code (not done):** `comm_opaque_pipe.js` key ring + derive-from-epoch; a small `comm_join.js` (J derivation, join-lane names, request/response seal, SAS); `comm_phone.html` invite parse for `.J`, approve step writes the response, request step posts to the join lane; the store keeps the epoch ring where it already does. No change to ops, signatures or the fold.
**Owner decisions needed (2):** (1) accept option B (lane key derived from the epoch key, one front-door secret J) over A1/A2; (2) accept a longer invite (`space.J`, 87 characters instead of 64) with plain 64-hex invites kept for classic spaces.

## §25 RESULT - the join lane built and witnessed; the "hassle free and transparent" test (2026-12-02; owner accepted §24 option B and the longer invite on one condition: "as long it is hassle free and transparent to usage")
**Built (bim-ootb PR #3597, branch `sec/d1-opaque-pipe`, not merged, `comm_phone.html` NOT changed):** `common/comm/comm_join.js` (invite `space.J`, plain 64-hex still classic, join-lane key from J, lane key from the epoch key, 6-digit code `sas(J, kid)`, epoch-key wrap to the invitee's DH key, single-use `Invites` book) and `multiOpaquePipe` (key ring: seal newest, read all). **W-JOIN (`witness_join_lane.js`) PASS 12/12, mutants 2/2:** a new device given ONLY the invite joins through the REAL engine over the opaque carrier and folds equal to the founder (10/10 ops; the founder had 7 before the approval, the approval adds person, enrol and grant); before approval the invitee reads nothing from the main lane; after approval J alone lists 0 main-lane names while the true lane key lists 5 (positive control); the WHOLE carrier including the join lane has one object size, every name `s/<space>/x/<64 hex>`, and the joiner's name, key and kid appear in no byte; 20 bogus requests and 1 kid/key mismatch (named like the invited person) enrol nobody and add no op; the short code is bound to the invite (20 fresh invites, 20 distinct codes; both sides compute the same code); the approved invite is consumed; key-ring rotation (member [new, old] reads both, removed member [old] reads old not new, a keyless device reads nothing and cannot write); invite forms (87-character `space.J`, plain 64-hex and `#join=` links parse as classic, garbage as null). **Mutants caught:** M1 lane key placed in the invite (the J2 measurement would then list 3 main-lane names -> J2 fails); M2 J not consumed (J4c fails). Two witness bugs of mine fixed on the way (compared against the founder's ledger from before the approval; a positive-control threshold set above what the carrier holds). Regression on the branch, unchanged: opaque_pipe 16/16, restore_drill 11/11, read_scope 41 (10/10 mutants), pipe_retry 6, relay_metadata `--opaque` 7/7.
**The test the owner set, step by step (what a person does today vs with D-1 + join lane):**
| Who / step | Today | With the join lane | What the person notices |
|---|---|---|---|
| Admin makes an invite | taps the invite link (`#join=<space>`) | same tap; the link is `#join=<space>.<J>` (87 chars, J made and remembered by the admin's device, expiring) | nothing, if it is shared as a link or QR |
| Invitee opens it | opens the link, taps Join; a request is posted | opens the link, taps Join; the request is posted on the join lane (sealed) | nothing |
| Admin approves | list of requests shows a device code; picks a role; taps Approve | same list and role pick; the code shown is the 6-digit invite-bound code on BOTH screens | the number differs; the "read it out" step becomes a real check, no new step |
| Invitee gets in | next visit pulls the grants and the ledger | next visit finds its response on the join lane, unwraps the keys, derives the lane key, then the same sync | nothing (the same visit) |
| Existing members | nothing | nothing: lane keys derive from the epoch ring they already hold | nothing |
| Epoch rotation (member removed) | admin rotates | same; lanes move with the epoch, no extra key to hand out | nothing |
| Old invites / classic spaces | plain 64-hex invite | still accepted for classic spaces | nothing |
**Where it would NOT be transparent (stated, not hidden):** (1) **typing an invite by hand**: 87 characters instead of 64: share it as a link, QR or paste, never to be read out; (2) approval still needs an admin online (as today); (3) cost: 1.6x bytes on the scripted day and one `get` per unseen object on the first `list` after joining (a cold start slower than today); on real GitHub the request count against the 5,000/hour limit is UNMEASURED; (4) a founder must choose "opaque" when creating a space (default off), because an opaque space cannot be read by an older client.
**Still not done (so users see no change yet):** the phone page (`comm_phone.html`) does not call any of this; to wire: invite parse for `.J`, request to the join lane, approve writes the response, sync builds its pipe from `multiOpaquePipe` with the key-ring provider, and the per-space opaque switch. Then: the phone-page witness must stay green in classic mode and a new one must run a join in the real page; real-GitHub measurement; engine-level epoch rotation drill (J5 proves the ring only); head-rewrite and timing residuals of §23 remain.

## §26 MEASURED - the opaque relay on REAL GitHub (2026-12-02; owner: "Agree" to measuring before wiring; script `bim-ootb common/tests/measure_opaque_github.js`, PR #3597 branch)
**Method:** the W-READ-SCOPE-GH world (hub H + stations X, Y, one `ghPipe` per device) and its traffic day (X sends 2 ops, Y 1, H 2 downs, 5 syncs), run twice on the project's private test relay `red1oon/bim-teams-pipe` with a token from `gh auth token`, a FRESH space and fresh keys per mode, `minGapMs` 3,000, only the branches this run created deleted afterwards (7 deleted, 1 was never created; two older `dev/<16-hex>` branches in the repo are not this run's and were left alone). Mode PLAIN = `ghPipe` as shipped; mode OPAQUE = `ghPipe({opaque, branch: random 64 hex})` under `multiOpaquePipe`, chunk 16,384, the stations' keys taken from the hub's ring (the join protocol is W-JOIN's job, §25). Data sent: sealed synthetic test ops, no user data. History check per mode: hub 19 / X 17 / Y 16 ops (stations hold partial ledgers by design), and a fresh device with a new pipe and an empty store rebuilt to equal its own earlier fold (`folds_equal=true`, both modes).
| | PLAIN | OPAQUE (16 KiB) | ratio |
|---|---|---|---|
| requests (all pipes) | 152 | 175 | **x1.15** |
| writes / commits | 45 / 10 | 47 / 10 | **x1.04** |
| puts / gets / lists | 15 / 35 / 32 | 17 / 71 / 32 | gets x2.03 |
| bytes put | 94,340 | 278,528 | x2.95 |
| bytes got | 230,568 | 1,130,496 | x4.90 |
| wall (3 s gap between commits) | 71.1 s | 77.9 s | x1.10 |
| cold start of a fresh device: requests / ms / bytes got | 34 / 15.5 s / 67,846 | 41 / 19.0 s / 327,680 | x1.21 / x1.23 / x4.83 |
| GitHub core API calls this day (`/rate_limit` delta) | 165 | 198 | of 5,000 per hour |
| carrier view on GitHub: names with a device kid / branches with a kid / distinct object sizes | 8 of 8 / 3 of 3 / 4 (422 B to 40,960 B) | **0 of 10 / 0 of 3 / 1 (16,384 B)** | the leak is real on GitHub, not only on the stand-in, and D-1 removes it there too |
**Chunk sweep (stand-in; request and byte counts are set by the pipe protocol, not by GitHub, so they carry over; latency and rate headers do not):** requests x2.31 / x1.71 / x1.35 / **x1.16** / x1.10 for chunk 2 / 4 / 8 / **16** / 64 KiB; commits x1.98 / x1.49 / x1.20 / **x1.04** / x1.00; bytes put x1.28 / x1.61 / x2.08 / **x2.95** / x10.4; bytes got x2.64 / x3.14 / x3.80 / **x4.90** / x16.2. **Choice: 16 KiB**, because GitHub's limits bind on requests (5,000 per hour per token) and content-creating commits (published: 80 per minute, 500 per hour), not on bytes; 4 KiB is the fallback if bytes ever bind (x1.71 requests, x1.49 commits).
**Reading it against "hassle free and transparent" (§25):** (1) request and commit overhead is small (x1.15, x1.04): the day used 198 of 5,000 hourly calls; (2) the wall-clock cost here is x1.10 and dominated by the 3 s gap between commits, not by the layout; a user would not see it; (3) a cold start costs x1.21 requests and +3.5 s here, and reads x4.8 the bytes: the one place it is noticeable, growing with the number of objects (each is read at 16 KiB); (4) bytes are inflated x2.95 / x4.90 mainly because THIS day's objects are tiny (422 B and 522 B padded to 16 KiB); the drill with larger bundles measured x1.6; (5) none of this is a limit risk at this scale; a real fleet needs `visit` cadence numbers (calls per device-hour), which this day does not give.
**Not measured / still open:** per-visit steady-state request count under a real cadence; secondary-limit behaviour at high commit rates (the 3 s gap hides it); a large-history cold start (objects x 16 KiB); engine-level epoch rotation over GitHub; phone-page wiring (`comm_phone.html`), then a real-page witness; the §23 residuals (head-rewrite pattern, timing, volume).

## §27 RESULT - the phone page wired to the opaque relay, real clicks on real GitHub (2026-12-02; owner: "Agree proceed"; bim-ootb PR #3603, stacked on #3597; **MERGED 2026-12-02 by the git admin after CI went green, see §28**)
**What changed in `common/comm/comm_phone.html` (default OFF; classic code path untouched):** a "Private relay" checkbox at space creation; with it ticked, the founder's link is `#join=<space>.<J>` (one open single-use invite, a new one appears after each approval); the joiner posts a sealed request on the join lane and is shown a 6-digit code bound to the invite (the founder's request row shows the same number, replacing the device code); on its next Visit the joiner picks up the founder's response (the epoch keys wrapped to its DH key), unwraps them AT USE and derives the lane key (the wrapped response is kept, no raw key is ever stored, as the store's own rule says); approve writes the response and spends the invite; the pipe is `multiOpaquePipe` over `ghPipe({opaque, branch: random lane})`. A joiner that has not been admitted yet only polls the join lane (nothing to sync). A space is opaque from creation; it cannot be switched later.
**Witness `witness_comm_phone_page.js` (the project's real-click laptop + Pixel 7 scenario on the real relay, token from `gh auth token`), `--opaque` mode PASS 20/20, classic mode PASS 16/16** (classic judged 18 on the earlier run; the 2 Gmail visit-log checks are skipped when the post box file is hidden, which I did for the opaque and the second classic run so no further notes went to your Gmail log; the first classic run did post them, as that witness always does). Same scenario in both modes: pairing shows the same code on both screens (opaque: 915-715), one visit enrols, an order and an edit sync, a conflict shows on both, role 103's refused order is refused with its reason, reload keeps code, team and order, zero page errors. **Opaque-only carrier check on the REAL repo (`§PHONE-OPAQUE`):** the 2 devices' lane branches hold 12 blobs; every tree path is `s/<space>/x/<64 hex>`; no path or branch name carries a device kid or the invite secret; every blob is 16,384 bytes; no blob contains a kid, the words "device " or "dh_jwk", or the invite secret in the clear (the join request is sealed). Cleanup deleted only the lane branches the run created; the test repo is back to its 2 older `dev/` branches.
**Found by the witness and fixed:** after admission the code on the phone changed from the 6-digit code to the device code (`after a reload the phone keeps its code` failed); the code is now stored as shown (`cfg.mycode`) so it never changes under the person.
**The owner's condition, re-checked on the real page:** the person does the same things as in classic mode (open link, Join, approve, Visit); the visible differences are the checkbox at creation (off by default), a longer link, and a different number on the approval row. **Not done:** switching an existing space to opaque; the engine-level epoch-rotation drill over GitHub (J5 proves the ring only); a fleet cadence number (calls per device-hour); head-rewrite and timing residuals (§23); the owner's review of PRs #3597 and #3603.

## §28 MERGE RECORD (2026-12-02; owner: "U got admin" = the standing git-admin rule: merge own verified PRs after reading the witness logs and CI, verify the merged head, clean up with verification)
**Merged on bim-ootb main, each with the PR head equal to the branch tip checked first:** #3592 (reader fuzz + fixes, `3b810ec1`), #3596 (witness_team_executors X5 needle, `0cb38154`), #3597 (opaque pipe, join lane, key ring, measurement, `424b731c`), #3603 (phone page, `99fa6a98`). Their branches were deleted (heads matched); the superseded `sec/w-sec-9c-relay-metadata` (one commit, no PR, private-name scan 0 hits, its witness superseded by the merged 121-line version) was ARCHIVED to `archive/sec-w-sec-9c-relay-metadata` and its old name removed. Local worktree `/tmp/wt-sec7` removed without `--force`, after checking no process sat in it (the 6 hits were my own `readlink` loop).
**What CI caught that my local runs did not (#3597 `fast-checks`, claim C26):** the repo keeps a cache-busting manifest: pages load `common/comm/comm_pipe.js?v=<hash of the file>` and `erp/sw.js` carries a `CACHE_VERSION`. My 2-line `ghPipe` option changed the file, so `erp/branch_admin.html:39` and `erp/till.html:137` still pointed at the old hash: a user's browser could have kept serving the old `comm_pipe.js`. Fix = `node scripts/bump.js common/comm/comm_pipe.js --write` (page tags `5956fa36 -> ba0cf009`, `CACHE_VERSION v1178 -> v1179`); `node scripts/gen_manifest.js --check` then reads `verdict=PASS identical=64/64`. The tools need `espree` at `<repo>/node_modules` (a worktree has none): a symlink to the shared checkout's `node_modules` (git-ignored) worked without installing anything. **CHECKLIST ITEM for every future edit of a shipped module: run `scripts/bump.js <file> --write` and `scripts/gen_manifest.js --check` BEFORE pushing, not after CI.** A second miss: `gh pr edit --base` fails here on a deprecated-Projects GraphQL error; `gh api -X PATCH repos/<o>/<r>/pulls/<n> -f base=main` works. The bot auto-merges a PR when CI is green (observed on #3592, #3596, #3597, #3603), so "not auto-merged" in my PR text was not in my control.
**State on main now:** reader fuzz fixed and witnessed; the opaque pipe, join lane, key ring and the phone-page switch are IN the shipped tree, OFF by default (nothing changes for existing spaces); witnesses `witness_opaque_pipe` (16), `witness_join_lane` (12), `witness_relay_metadata` (current relay FAIL by design, `--opaque` PASS 7), `witness_comm_phone_page --opaque` (20), `measure_opaque_github`. **Still open:** engine-level epoch-rotation drill over GitHub; a fleet cadence number (calls per device-hour); head-rewrite and timing residuals (§23); the Pack In SQL reach (W-SEC-8) and the legacy reset flaws on a scratch DB (W-SEC-12); the other 13 dropped-file parsers; the owner's decisions on the legacy hardening of §18 and on `internal/OCI_SETUP.md`.

## NEXT (in order)
00. (2026-12-02, §23) D-1 witnessed (W-OPAQUE 16/16; metadata 7/7 on `--opaque`). Open: engine-level rotation drill (the ring is proven, §25), real-GitHub measurement (requests, bytes, rate), head-rewrite pattern, volume/timing leak, lane-key rotation, D-2 optional. Owner review of PR #3597 before merge. Decide D-2 only if the owner wants one-carrier-compromise defence.
0. (2026-12-02, §16-§17) W-SEC-8 on the Pack In path: witness (a) reach, (b) pre-install report present or absent, (c) twin role gate = legacy's three roles. Then W-SEC-7 slice 2 over the 14 DROP files (pipo_packin first, then ledger_file, file_it, xlsx.mini.min.js, sap_agent). Then W-SEC-9 (relay + op-log paper), W-SEC-10 (dependency / deploy table).
1. Owner decisions (not actioned, unchanged from §11): make `internal/OCI_SETUP.md` private or redact it; ignore `odoo_export/`.
2. Spec W-SEC-6 planted-flaw benchmark only if the owner wants tool comparison. History search for OCID / PGPASSWORD patterns.
3. Check the `GardenWorld User` PackIn process grant (reachable without the window?). 4. (§19) W-SEC-12 witnesses for C1/C2/C4 on a scratch DB; decide whether to report C1-C4 upstream to the iDempiere security contact (not public yet). 5. (§18) Owner decision on the legacy hardening fixes (passwords, hash flag, lockout, bind/firewall); then W-SEC-11 witness = re-run the §18 checks as a script and require the default-credential and exposure rows to read clean.

## Changelog
- 2026-11-22 — created from the ARTEX / ADempiere discussion; §2 surfaces verified in source; SQLite seed measured.
- 2026-12-02 — §13 added: pentesting our own framework (surface ranked, W-SEC-7..10 specced, nothing built). File committed to master for the first time this day.
- 2026-12-02 - §14 added: W-SEC-7 slice 1 spec (e-invoice reader fuzz); no door registry exists, denominator derived + uncovered count printed.
- 2026-12-02 - §15: W-SEC-7 slice 1 result, 4 real defects (code point range, two recursion depths), witness can fail (control + mutant).
- 2026-12-02 - §16 reader crashes fixed (PR bim-ootb #3592); §17 sink map (83: 14 DROP), W-SEC-1/2 run on real legacy DB (778 rows; pilot has exactly 1 extra: a login rule, traced), W-SEC-4 access extracted, 2Pack SQLStatement reach read from code (unwitnessed).
- 2026-12-02 - §18: sweep of our legacy iDempiere: default admin credentials + plaintext storage + no lockout + LAN-reachable unfiltered WebUI = a critical chain (reasoned, not exercised); Postgres OK except ssl off / superusers; source leads listed. Nothing changed.
- 2026-12-02 - §19: code-level audit of legacy password reset + email: C1 reset on name+email only (lock-out of any known account), C2 no server-side attempt limit, C3 security-question reset hits all tenants + plaintext answers, C4 email verify code is a public function of id+name (latent), C5-C7 smaller; inbound mail is a stub (no finding). Read-only, nothing run live.
- 2026-12-02 - §20 relay threat model (12 rows tied to code; metadata T2 NOT STOPPED, device compromise inherent, UI executor gate absent + witness RED on main) and §21 data-minimisation design D-1/D-2 with canary witness specs W-SEC-9a-e. Paper only.
- 2026-12-02 - §22: W-SEC-9c measured on the current relay (C1/C2/C4 FAIL, C3 PASS; timestamps + person lane ids readable); §20 T8 corrected (gate is data and intact; stale needle repaired, bim-ootb #3596).
- 2026-12-02 - §23: D-1 opaque pipe built behind a flag (bim-ootb #3597): W-OPAQUE PASS 16/16 incl. over the GitHub stand-in; metadata witness current FAIL C1/C2/C4 -> opaque PASS 7/7, rebuild equal; residuals listed (lane-key distribution, real GitHub, head rewrite, timing).
- 2026-12-02 - §24: lane-key distribution designed (paper): invite `space.J`, one-time join lane, lane key derived from the epoch key, SAS bound to the invite; threats + W-JOIN-1..6 specs; 2 owner decisions.
- 2026-12-02 - §25: join lane built and witnessed (W-JOIN 12/12, 2 mutants; bim-ootb #3597); owner condition "hassle free and transparent" checked step by step (no visible change for link/QR invites; typed invites, cold start, real-GitHub rate are the stated exceptions); phone page not wired yet.
- 2026-12-02 - §26: opaque relay measured on real GitHub (requests x1.15, commits x1.04, wall x1.10, cold start x1.21, bytes x2.95/x4.90 on a tiny-op day; carrier leak confirmed on GitHub and removed); chunk sweep -> 16 KiB.
- 2026-12-02 - §27: phone page wired to the opaque relay; real-click witness on real GitHub: opaque 20/20, classic 16/16; carrier holds 12 blobs of 16,384 B with no kid/secret/plaintext; one UX flaw found (code changed after admission) and fixed; PR bim-ootb #3603 (stacked on #3597).
- 2026-12-02 - §28: owner "U got admin": PRs #3592, #3596, #3597, #3603 merged on bim-ootb after CI (one cache-bust manifest miss caught by CI, fixed with scripts/bump.js); branches cleaned, one archived; checklist item added; spec redacted of the LAN address.
