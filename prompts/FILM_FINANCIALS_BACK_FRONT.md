# ⚠ DO NOT REMOVE — FILM "Financials ERP, fully web based — a glimpse of the back and the front" (spec 2026-12-11, written before the build)
**Scope:** one English film (v1), Style 1 "CLI in Action" split screen (`prompts/FILM_NARRATION.md` HOUSE STYLE 1–6) at the FAST DOCUMENTARY tempo, about the financials work merged on 2026-12-11. **Read every log after every run; an exit code is not evidence.** Honour this block until the film is ✅ DONE or ⛔ BLOCKED.

## 0. The ask (owner, verbatim, 2026-12-11)
*"Can make a FILM_NARRATION on this, "Financials ERP fully web based - a glimpse of the back and front."*
"This" = the session that answered FINANCIALS_GROUNDING Q1–Q10 and merged bim-ootb **#3900** (Doc_Requisition posting), **#3901** (period test + Matching form follow the tenant), **#3904** (Kanban board on any list field, legacy's KDB_CompletedCard refusal), each pressed through `scripts/bump.js` with its legacy parity gate PASS against the local pilot.
**Reading of "back and front" (coordinator's detail, said in one line to the owner):** the BACK is the upper terminal strip — the real checks typed and run on bim-ootb main; the FRONT is the lower frame — the real ERP page (`erp/idempiere.html`) in a headless browser, on the data that check used, cropped to the part that changes. The two are not linked live; each frame is captured on the same data (say so nowhere as "live").

## 1. Build standard (copy, don't reinvent)
- Copy `scripts/film_cli_in_action/` → `scripts/film_financials_back_front/` (facts → guard → cards → voice measure → beat lengths → record → fit → two-pass mux → real key sounds → K2). Real key samples `~/.local/share/film_narration/keys_eklee/` (CC BY 3.0, credited). CPU only (`CUDA_VISIBLE_DEVICES=""`, Chrome `--disable-gpu`): the owner may be baking on the GPU.
- Voice: local Kokoro English, as film_cli_in_action (no paid call, no Edge TTS for English). Synthetic voice said on the last card.
- House style 4 cover (two-colour chapter card), 5 (front cropped to the changing DOM region, scaled to fill; check Z), 6 (one large terminal font, pty columns = strip columns, slow scroll; check T), the LAST CARD rule, the owner's email in the licence block, the trial invitation card, the guide link (`§FILM_GUIDE url= http= anchor=`).
- Fast tempo: one spoken sentence per beat; the voice says WHAT and WHY, never the clicks. Total 2:00–3:30.
- Output `~/Videos/Financials_ERP_Web_Back_And_Front_EN_v1_2026-12-11.mp4` (never overwritten, never committed) + a phone copy `…_mobile.mp4` (`-vf scale=1280:-2 -crf 25`). Scripts + this spec + logs (force-added) in ONE bim-compiler PR from branch `film/financials-back-front`.
- bim-ootb is read from a FRESH worktree at origin/main (never the shared `~/bim-ootb`; `git worktree list` first). The legacy server is NOT started and NOT asked anything: the parity beat shows a log recorded on 2026-12-11, with its date on screen.

## 2. Source rows (every voiced line and on-screen number names one)
| Row | Source | Used for |
|---|---|---|
| S1 | `sqlite3 -readonly erp/ad_seed.db "SELECT count(*) FROM ad_table"` on main (run in facts) | the dictionary size |
| S2 | `node erp/tests/witness_repscope.js` verdict line (run in facts) | each company sees only its own books |
| S3 | `node erp/tests/witness_matchscope.js` CHECK + VERDICT lines | Matching form shows the session company's documents |
| S4 | `node erp/tests/witness_periodscope.js` P1/P2 + VERDICT | the period test follows the company's calendar |
| S5 | `node erp/tests/witness_reqpost.js` VERDICT | a completed requisition is posted as legacy |
| S6 | `node erp/tests/witness_kanban_field.js` VERDICT (+ the KF3 refusal text) | Kanban move on a list field; completed card refused |
| S7 | `grep '§BUMP_PARITY ' scripts/film_financials_back_front/evidence/bump_2026-12-11.log` (the press's own lines, recorded 2026-12-11 against the local pilot; the bridge's verdict lines beside it in `evidence/bridge_verdicts_2026-12-11.log`) | the legacy gate before shipping. **Exact claim:** the gate ran 2 bridge witnesses; `new=[]` (no NEW difference); `M3:HARNESS-FAIL` is a KNOWN harness failure listed in `scripts/bump_parity.json` — so the voice says "no new difference", never "identical to iDempiere", and the honesty card names the known M3 harness failure |
| S8 | `ls -lh erp/idempiere.html erp/ad_seed.db` + the static file server the recorder itself uses | "a web page and a file; no app or database server in this recording" |
| R1 | the owner's ask (§0) | title |
| L1–L4 | legacy source READ this lane: `MPeriod.java:106-115,981-997`, `apps/form/Match.java:371-372`, `acct/Doc_Requisition.java:121-152`, `org.red1.ninja …/MKanbanCard.java:159-171` | last card prior art |
A typed line shows its REAL output from the facts run; the build refuses (guard) any number in the narration not found in facts.json.

## 3. Beats (draft; the builder may merge/split for tempo, never invent a claim)
| # | Upper (BACK, typed) | Lower (FRONT, real page, cropped) | One sentence (voice) | Row |
|---|---|---|---|---|
| 0 | — | cover: kicker `FINANCIALS ERP · WEB`, title "Financials ERP, fully web based", sub "A glimpse of the back and the front" | (none, or the title) | R1 |
| 1 | `ls -lh erp/idempiere.html erp/ad_seed.db` | the ERP page after login (GardenWorld), the window area | "The whole ERP is one web page and one SQLite file — no application server, no database server in this recording." | S8 |
| 2 | `sqlite3 … count(*) FROM ad_table` | a Sales Order grid | "Behind it sits iDempiere's own dictionary, N tables, read by one generic engine." (N spoken from facts) | S1 |
| 3 | `node erp/tests/witness_repscope.js \| grep VERDICT` | Trial Balance for GardenWorld (totals row) | "Two companies share the file; each one sees only its own books." | S2 |
| 4 | `node erp/tests/witness_matchscope.js \| grep -E 'CHECK\|VERDICT'` | Matching PO-Receipt-Invoice, its "headers in scope" line | "The matching form now lists only your company's invoices and orders, as iDempiere does." | S3 |
| 5 | `node erp/tests/witness_periodscope.js \| grep -E 'P1\|P2\|VERDICT'` | the Document Action list of a completed invoice | "Whether a document may be reversed depends on your company's own calendar, not on another company's closed month." | S4 |
| 6 | `node erp/tests/witness_reqpost.js \| grep VERDICT` | a Requisition record showing Posted after completion | "A completed requisition is now posted, exactly as iDempiere posts it." | S5 |
| 7 | `node erp/tests/witness_kanban_field.js \| grep -E 'KF[0-9]\|VERDICT'` | Kanban board grouped by Priority: the card in its new column; then the refusal message on a completed order | "On the task board a card moves between priorities, and a completed document refuses to move, with iDempiere's own message." | S6 |
| 8 | `grep '§BUMP_PARITY ' evidence/bump_2026-12-11.log` | (front = the same board, held) or a small card "recorded 2026-12-11" | "Before any change ships, it is run beside the real iDempiere, and no new difference is allowed." | S7 |
| 9 | — | honesty card "What is not proven yet" | one sentence: e.g. "Not yet: commitment posting for orders, one legacy comparison that still fails in its own harness, and two demo companies with no books of their own." | FINANCIALS_GROUNDING §Q-ANSWERS open list |
| 10 | — | trial invitation card: "Still on trial. Testers are welcome. Please contact red1org@gmail.com" | the first two sentences | house style |
| 11 | — | LAST CARD: prior art L1–L4 (what each taught); credentials = #3900 #3901 #3904 + the verdict lines from facts; parity line S7 with date; key-sound credit; synthetic voice; guide link; MIT licence + red1org@gmail.com | "The link is on the screen." | house style |
"In depth:" lower caption where a beat touches an existing film, only for files present in `~/Videos` (e.g. "In depth: Cutting ERP Bloat" on beat 2).

## 4. Front capture rules
- Headless Chromium on the CPU, page served from the bim-ootb worktree root by the recorder's own static server, `?client=garden`, the first login user, as `erp/tests/witness_kanban_legacy.js` / `witness_matchscope.js` do (they are the working recipes for login, the Kanban pill, the Matching form leaf).
- Each beat's picture is captured on the state its check describes (e.g. beat 7: drive the same drop the witness drives; beat 4: the I>S direction). A state that cannot be reached in the page is ⛔ for that beat (say why in the log), never a drawing.
- Crop to the region that changes (house style 5); check Z measures the change between beats; NO-OP logged.

## 5. Film checks (the build's own witness; red1's eyes are never the test)
K2 (no voice over typing, keys audible) · T (one font, no cut row) · Z (each front differs) · guard (every number in narration ∈ facts) · cards no overflow · decode errors 0 · no black · silence > 2 s only on the last card · whole-film ASR: each beat's key phrase inside its slot · §FILM_GUIDE HTTP 200 + anchor · a one-frame-per-beat contact sheet checked by the builder.

## STATUS
2026-12-11: spec written; build dispatched.
2026-12-11 BUILT v1 (`scripts/film_financials_back_front/build.sh`, logs in `logs_v1/`). Decisions, one line each (owner: details within a feature are the coordinator's):
- **Builder base:** copied `film_cli_in_action` (build/facts/guard/cards/narr/tsv/beatlen/record/keys/k2) but took the real-pty recorder (`rec.py`), `render.js` and the scrolled-strip/cropped-page `cards.js` frame logic from `film_inside_record`, because CLI-in-Action predates house styles 5 and 6 (crop, one font, scroll, check T).
- **Typed lines** run for real in a pty whose cwd is a scratch folder with `erp` -> the bim-ootb worktree's `erp/` and `evidence` -> this folder's `evidence/` (so the spec's `evidence/bump_2026-12-11.log` path is literal). Three filters were shortened so the answer fits the strip: periodscope `grep -E 'CHECK P[12] |VERDICT'` (not `P1|P2|VERDICT`, which also prints the long SETUP/P1/P2 JSON lines), kanban `grep -E 'KF[23] a |VERDICT'` (not `KF[0-9]`, ten long lines), parity `grep -o '§BUMP_PARITY mode.* known=[^ ]*'` (the evidence lines carry the recorder's scratch path and a `log=` path; -o prints the verdict part only, 3 lines, one per press). All three still print the witness's own verdict/check lines.
- **Beat 3 wording:** spec said "Two companies share the file"; the REPSCOPE verdict line on screen lists `tenants=GW,SEED13,BORN,MIG` (four), so the voice says "In this check four companies share the file" (number from the printed line, guard-checked).
- **Beat 4:** the voice adds the printed counts (`got:4`, `allTenants:8`): "four invoices here, not the eight in the whole file".
- **Beat 9:** spec said "two demo companies with no books of their own"; the shipped seed has five clients (12-16) with no schema/calendar/doctype (independent SQL, `§FACTS demo`), so the voice says "five demo companies with no accounting setup of their own".
- **Beat 3 front:** the Trial Balance is the `report_overlay.js` panel (`window.__report.trialBalance()`, the surface W-REPSCOPE judges; its totals row `46574.97 / 46574.97` equals the witness's GW `shownDr/shownCr`, check P3), not the AD_Process 310 form (a different, schema-picked report: 25175.69).
- **Beat 6 front:** the page has no Posted field on a Requisition form but has its `Posted` button (`.idmp-posted-btn is-posted`); shown with the status chip, stacked. The requisition is made by the door and completed with the exact engine path W-REQPOST uses (`reqcomplete.js`), because the door's engine list lacks `model_requisition.js`.
- **Beat 7 front:** after the refused drag the refusal text lives in the page's status line, which the Kanban overlay covers while the board is open (`§FACTS FINDING Kanban refusal ... covered=true`); the second picture is the status line after the board is closed. A UX gap, not fixed here.
- **Beat 8 front:** a labelled card of the three recorded `§BUMP_PARITY` lines (the spec's "small card"), not an app picture; the bar says so.
- **Beat 0** is voiced (title) so the cover is not a >2 s silence. The "In depth: Cutting ERP Bloat" lower caption is on beat 2 (the file `Cutting_ERP_Bloat_EN_v2_*.mp4` is in `~/Videos`, D3).
- **Guide link:** `https://red1oon.github.io/BIMCompiler/ERPUserGuide/#8-financial-reporting` (HTTP 200, anchor present, `§FILM_GUIDE`). **Guide gaps:** the guide does not describe the Kanban board on a list field / the completed-card refusal (its Kanban row says "document states ... concept, demo data"), the Matching form's tenant scope, or the period test's calendar rule. Not edited here.
- **Spec found wrong / unmeasured:** "two companies" (four), "two demo companies" (five); FINANCIALS_GROUNDING's own Q6 says 12-16. Also: completing a Purchase Requisition with the page's own Complete button stops at `§MODEL-WF ... abort="node action C not modeled"` and the record stays Drafted (`§FACTS FINDING`, on the honesty card), so the film claims only what W-REQPOST proves (engine-level completion posts).
- **RESULT v1 (2026-12-11, bim-ootb `origin/main` @ 5038e6d5d):** `~/Videos/Financials_ERP_Web_Back_And_Front_EN_v1_2026-12-11.mp4` (142.5 s, 1920x1080 24 fps) + `…_mobile.mp4` (1280 wide, crf 25). Checks, all from `logs_v1/`: K2 PASS 8/0 audible · T `fonts=[30] pty_cols=102 strip_cols=102` · Z 7 of 7 changed (NO-OP none) · guard PASS · cards overflow 0 · ASR 12/12 key phrases in their slots · `§FILM_GUIDE http=200 anchor=Y` · decode errors 0 · no black · silence >2 s only on the last card · contact sheet looked at (`logs_v1/contact_sheet.png`). facts: 24 checks, 0 bad, 0 inconclusive; five witnesses PASS unfiltered (20/0, 4/0, 6/0, 37/0, 5/0). Voice: local Kokoro, CPU only; the legacy server was not started or asked. Video never committed.
