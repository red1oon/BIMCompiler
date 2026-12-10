# ⚠ DO NOT REMOVE — FILM 5 "CUTTING ERP BLOAT — HOW WE CONVERT iDEMPIERE TO SQLITE" — SPEC, 2026-12-10
Scope: the fifth red1 story documentary, the film film 4 promised as *"The Twin"*: how the SQLite twin cuts the bloat of legacy iDempiere AND keeps
parity with it (TWIN CARDINAL RULE). Method = `prompts/FILM_VIBE_TO_WITNESS.md` §PLAYBOOK; builder copied from `scripts/film_holy_grail/` →
`scripts/film_cutting_bloat/`. Every voiced line or on-screen number traces to a row below (S = read first-hand / measured, S2 = secondary page
named, R = red1's own words, I = our argument, labelled). CPU only. Read the build log after every run — exit code is not evidence.
Honour this block until the lane is DONE.

## ▶ RESUME HERE
**STATUS 2026-12-10: v1 BUILT — `~/Videos/Cutting_ERP_Bloat_EN_v1_2026-12-10.mp4` (4:47, 15 cards), 12/12 key phrases in slot; §V1 RESULT at the end. Awaiting red1's notes.**
Rebuild: `cd scripts/film_cutting_bloat && bash measure_footprint.sh && python3 diagrams.py && python3 gen_cues.py &&
~/.local/share/film_narration/venv/bin/python voice.py cues_v1.json ~/.cache/film_cutting_bloat_work && TRAIN_WORK=~/.cache/film_cutting_bloat_work
PYTHONUNBUFFERED=1 python3 train.py cues_v1.json <out.mp4>` — re-run voice.py after ANY card insert (its index is by card number).
Open: no guest clips in v1 (slots in §CL1 if red1 wants any).

## The ask (red1, 2026-12-10, verbatim)
> "resum film, the twin script but more to showing how we cut out the bloat and keep parity with legacy. "Cutting ERP Bloat" - How we convert
> iDempiere to SQLite"
Defaults taken from film 4 (same series, not re-asked): English, ~4–5 min, Kokoro dialogue (F asks · M = red1, first person), cards + animated
diagrams, voices said to be synthetic in the credits.

## §M — footprint, MEASURED 2026-12-10 (the June figures in `ERP_BOTTOM_BAR_AND_LIFECYCLE.md` APPENDIX were six months old → re-measured)
Script `scripts/film_cutting_bloat/measure_footprint.sh` → log `scripts/film_cutting_bloat/measure_footprint.log`. Lines read:
| row | § line | value |
|---|---|---|
| M1 | `§LEGACY_JAVA` (source `~/idempiere-dev-setup/idempiere` @87968daa73, `*.java` outside `target/`) | **4,465 files · 1,427,147 lines** (same as June) |
| M2 | `§PILOT_SERVER_DU` (the installed server we run the pilot on, `~/idempiere-pilot/server`) | **528 MB · 487 .jar files** |
| M3 | `§LEGACY_PGDB` (PostgreSQL, container `postgres`) | pilot database `idempiere_pilot` **988 MB**; demo `idempiere` 145 MB |
| M4 | `§LEGACY_DICT` (demo DB) | 925 base tables · **370 active windows** · 1,076 AD_Table · 26,519 AD_Column |
| M5 | `§LEGACY_DUMP` `Adempiere_pg.dmp` (the seed legacy ships) | 45,192,181 bytes |
| M6 | `§OOTB_OWN_CODE` (bim-ootb origin/main d8aac7ed6, `erp/` minus tests, sqljs, lib, *.min.js) | 393 files · **76,879 lines of JS** (89,605 incl. html/css) |
| M7 | `§OOTB_TEST_JS` (`erp/tests/**/*.js`) | **83,110 lines** — more test lines than code lines |
| M8 | `§OOTB_SEED` `erp/ad_seed.db` (the twin's whole dictionary + seed) | **27,193,344 bytes raw · 7,129,932 gzip -9** |
| M9 | `§OOTB_SQLJS` `erp/sqljs/sql-wasm.wasm` (SQLite compiled to WebAssembly) | **631,155 bytes** |
Ratio voiced: 1,427,147 / 76,879 = **18.6 → "about eighteen times less"**. Caveat (I, June appendix, still true): the twin's lines render the dictionary
and fold the paths built so far; it is NOT a re-implementation of the whole legacy server → voiced in card 8.
Not used on screen: twin seed 373 active windows vs legacy 370 (the window-parity claim is `dict_diff`'s, P3, not a raw count); twin AD_Column
26,161 vs 26,519 (same reason).

## Sources (rows)
| row | level | text used | where |
|---|---|---|---|
| Q1 | S2 | "It seems that perfection is attained, not when there is nothing more to add, but when there is nothing more to take away." — Antoine de Saint-Exupéry, *Terre des hommes* (1939), ch. III "L'Avion", tr. Lewis Galantière, *Wind, Sand and Stars* (1939). French: "Il semble que la perfection soit atteinte non quand il n'y a plus rien à ajouter, mais quand il n'y a plus rien à retrancher." | en.wikiquote.org/wiki/Antoine_de_Saint-Exupéry (lead bullet under "Terre des Hommes (1939)") · fr.wikiquote.org/wiki/Terre_des_hommes (Le Livre de Poche p. 59). Full-text 1939 copy not read (fadedpage 403) → card says "as given on Wikiquote" |
| P1 | R | "SQLite cannot be diff from legacy ops" · "Even L&F — this is the whole idea for zero impact on users." (2026-10-09) | `CLAUDE.md` TWIN CARDINAL RULE; `prompts/SQLiteIDEMPIERE.md` CARDINAL RULE |
| P2 | R | ERP UI = one generic AD engine, "so that any new model will be handled without further custom code as how iDempiere dealt with such" (2026-10-04) | `CLAUDE.md` AD-LAYER LAW |
| P3 | S | 350 of 370 windows identical before patches, 370 of 370 with the generated patches (dictionary level, scratch copy) | `docs/LegacyOracleAdapterSpec.md` §11 |
| P4 | S | own suite of 99 witnesses green throughout; the differential runner found **12 rule/data gaps, then fixed** (shipment cost-of-goods posting; deliver-later shipment; void and its tax reversal; credit hold; costed-quantity refusal; period control; price-list version by date; stray accounting schema; tax; second-currency books; zero/negative quantity) | `docs/LegacyOracleAdapterSpec.md` §11 |
| P5 | S | fresh client on both systems, 25-step shop day: **25 of 25 MATCH**, all four negative controls caught the planted 1-cent error; core corpus 20 of 20 | `docs/LegacyOracleAdapterSpec.md` §11 (update 2026-10-12) |
| P6 | S | PG→SQLite: **925/925 tables PASS, every value equals PG**, 11 GB bed **41,302,818 rows**, negative control catches 0.01 / trailing space / deleted row; 11 GB streamed in 21 min, max RSS 285 MB | `prompts/ERP_LARGE_CLIENT_SHARDING.md` "What is PROVEN" (§14, §9) |
| P7 | S | pilot client's UAT dry run **86/86 PASS**, found NO twin-code divergence (2026-11-19) | `prompts/SQLiteIDEMPIERE.md` RESUME (§UAT-LEDGER) |
| P8 | S | limits: corpus ~20 scenarios; reports, print layouts, screen runtime behaviour not measured; demo dataset, not production; volume/concurrency untested; "unknown unknowns stay unknown"; legacy defects copied unless the owner exempts | `docs/LegacyOracleAdapterSpec.md` §11 "Not proven" |
| P9 | I | removable bloat = the generic AD-interpretation engine (re-expressible leanly, the AD is self-describing) + the whole server/JVM/DB/build stack; irreducible = each transactional rule, folded one by one | `prompts/ERP_BOTTOM_BAR_AND_LIFECYCLE.md` APPENDIX (2026-06-06) |
| P10 | S | legacy is reached only through its stock WebServices, as a normal user; a difference is fixed on the SQLite side; a quirk exemption only in the owner's own words (the runner refuses it otherwise) | `prompts/SQLiteIDEMPIERE.md` CARDINAL RULE 1, §000 |
| R1 | R | "twenty years" with ADempiere/iDempiere (ADempiere 2006 → 2026) | red1's account, as film 4 credits it ("after twenty years of ERP projects"); `FILM_VIBE_TO_WITNESS.md` (red1 2006 wiki essay) |

## §SP1 — SPINE (the HOW = three cuts, then the judge)
0 opener quote (Q1) → 1 title, the promise film 4 made → 2 the promise in red1's words (P1) → 3 the weight, measured today (M1–M3) →
4 what is bloat / what is not (P9) → **CUT 1 the data** (P6, diagram D1) → **CUT 2 the screens** (M4, P2, P3) → **CUT 3 the servers** (M2, M3, M8,
M9, diagram D2) → the scale (M1, M6, M7, honest caveat, diagram D3) → **the judge: legacy is the oracle** (P10, diagram D4) → what it caught (P4) →
the shop day (P5, P7) → what is not proven (P8) → close on Q1 with the one exception (the books) → credits.

## §D — four animated diagrams (`scripts/film_cutting_bloat/diagrams.py`, PIL frames → H.264, 10 s each; witnesses `§DIAG_TEXT_OVERLAP` at the
## last frame + two mid frames, `§PANEL_OVERFLOW`, `§DIAG_FRAMES` ffmpeg rc, `§DIAG_DURATION`)
- **D1 `p_convert.mp4` (CUT 1).** Left: a PostgreSQL cylinder with table rows; rows stream right into one file icon "SQLite". A counter climbs to
  "925 of 925 tables · every value equal" and "41,302,818 rows" (P6). At 6 s three planted faults appear one by one beside the file — "0.01",
  "a trailing space", "a deleted row" — each gets a coral "CAUGHT" (P6 negative control).
- **D2 `p_servers.mp4` (CUT 3).** Two server boxes with their measured sizes — "Java app server · 528 MB · 487 jars" (M2), "PostgreSQL · 988 MB
  pilot database" (M3) — fold into one box "your browser tab", leaving chips "SQLite engine (WebAssembly) 631 KB" (M9) · "dictionary + seed 27 MB
  (7.1 MB compressed)" (M8) · "ERP kernel". Ghost labels "— gone" where the servers stood.
- **D3 `p_scale.mp4` (the scale).** Three horizontal bars grow to scale: "iDempiere · Java · 1,427,147 lines" (M1), "the twin · JavaScript ·
  76,879 lines" (M6), "the twin's tests · 83,110 lines" (M7). Footer: measured 10 Dec 2026 + "the twin covers what is built so far, not all of
  legacy" (P9).
- **D4 `p_oracle.mp4` (the judge).** "same facts" splits into two lanes: "the twin (SQLite)" and "legacy iDempiere (via its own web services)";
  both feed "compare: documents · stock · books" → green "MATCH". At 6 s a planted "+0.01" enters the twin lane only → the compare goes coral
  "DIFF — caught" (P5). Footer: "a difference is fixed on the SQLite side, never on legacy's" (P10).

## §SCRIPT v1 (2026-12-10) — card · voiced lines (F asks · M = red1) · rows. Builder: `gen_cues.py` → `cues_v1.json` → `voice.py` → `train.py`.
| # | Card | Lines | Rows |
|---|---|---|---|
| 0 | 1939 · SAINT-EXUPÉRY (quote card) | F: In 1939, a pilot wrote about the aeroplane: perfection is attained, not when there is nothing more to add, but when there is nothing more to take away. | Q1 |
| 1 | title "Cutting ERP Bloat" / how we convert iDempiere to SQLite | M: Last film ended with a promise: the twin. This is how we built it. · M: We cut away everything around the books, and kept the books exactly the same. | film 4 card 13 |
| 2 | THE PROMISE (red1's words) | F: What did you promise? · M: That the new one cannot differ from the old one. Not the operations, not the results, not the books. Not even the look and feel. · M: Zero impact on the users. That is the whole idea. | P1 |
| 3 | THE WEIGHT · measured today | F: How heavy is the old one? · M: I counted it today. One point four million lines of Java. A server of five hundred and twenty-eight megabytes, with four hundred and eighty-seven jar files. And a database server beside it. · M: It is good software. I have worked with it, and its parent, for twenty years. But most of that weight is not the books. | M1, M2, M3, R1 |
| 4 | WHAT IS BLOAT | F: So what is the bloat? · M: Not the rules. Every rule of the books stays. · M: The bloat is the machinery around them: the servers, the build, and screens written window by window. | P9 |
| 5 | CUT 1 · THE DATA (D1) | F: Where do you start? · M: With the data. A loader streams every table out of PostgreSQL, into one SQLite file. · M: Then every value of every table is checked against the original. Nine hundred and twenty-five tables of nine hundred and twenty-five. Forty-one million rows. · M: And to prove the check can fail, we hide a one-cent change, a trailing space, a deleted row. It catches each one. | P6 |
| 6 | CUT 2 · THE SCREENS | M: Next, the screens. iDempiere already describes every window as data, in its Application Dictionary. Three hundred and seventy windows. · M: So we write no window at all. One engine reads the dictionary and draws them all. A new module arrives as data, with no new code. · M: Then we compare the two dictionaries. Three hundred and fifty of three hundred and seventy windows were identical at once. With the generated patches, all three hundred and seventy. | M4, P2, P3 |
| 7 | CUT 3 · THE SERVERS (D2) | F: And the servers? · M: SQLite, built for the browser, is six hundred and thirty-one kilobytes. The whole dictionary is twenty-seven megabytes, seven once compressed. · M: It all loads into one browser tab. No app server. No database server. | M8, M9 |
| 8 | THE SCALE (D3) | F: And the code? · M: One point four million lines of Java became about seventy-seven thousand lines of JavaScript. About eighteen times less. · M: And there are more lines of tests than lines of code. · M: Fair warning: the twin does not yet do everything the old one does. That count is what we have built so far. | M1, M6, M7, P9 |
| 9 | THE JUDGE · legacy is the oracle (D4) | F: Smaller, fine. But how do you know it still adds up the same? · M: We ask the old system. The same facts go into both: into the twin, and into a live iDempiere, through its own web services. · M: Then we compare the documents, the stock, and the books. A difference is a gap, and a gap is always fixed on our side. Never on legacy's. · M: Even legacy's own defects, we copy. Unless I exempt one, in my own words. | P10, P1 |
| 10 | WHAT IT CAUGHT | M: Our own ninety-nine tests were green the whole time. The old system, as judge, found twelve gaps they had missed. · M: Cost of goods on shipments. Voids, and their tax reversal. Credit hold. Period control. Each one fixed, each one with its own record. | P4 |
| 11 | THE SHOP DAY | M: Then a whole shop day. A fresh client, set up on both systems. Twenty-five steps: buying, selling, cash, voids, returns, a stock count, the trial balance. · M: Twenty-five of twenty-five match. And a planted one-cent error was caught by all four controls. · M: Later, a client's acceptance dry run: eighty-six of eighty-six passed, and no difference from legacy was found. | P5, P7 |
| 12 | WHAT IS NOT PROVEN | F: So, it is done? · M: No. About twenty scenarios, on a demo dataset. Reports and print layouts are not measured yet. Volume and concurrency, not tested. · M: Unknown unknowns stay unknown. That is why the judge keeps running. | P8 |
| 13 | NOTHING MORE TO TAKE AWAY | M: Saint-Exupéry was right, with one exception. In ERP there is one thing you never take away: the books. · M: We took away the servers, and kept the books exactly the same. | Q1, I |
| 14 | credits | — | all |
Respellings (voice only, `pron`): iDempiere → "Eye-dempiere" (house), SQLite → "S. Q. Lite", ERP → "E. R. P.", PostgreSQL → "Postgres Q. L.",
1939 → "nineteen thirty-nine", Saint-Exupéry → "Saint Exupery". Witness lines to read: `§CUES`, `§VOICE` + `§VOICE_ASR` per card (reword, never
respell, any line Kokoro mangles), `§TRAIN_CARD`, `§TRAIN_OVERFLOW` (none), `§TRAIN T=`, `§TRAIN_LOUD`, whole-film ASR key phrases inside their
slots: "nothing more to take away", "zero impact", "one point four million", "nine hundred and twenty-five", "three hundred and seventy",
"six hundred and thirty-one", "eighteen times", "never on legacy", "twelve gaps", "twenty-five of twenty-five", "unknown unknowns", "kept the books".

## §CL1 — clip slots (optional, v1 has none; red1 records only if he wants a guest voice)
Candidates not searched yet; if red1 wants one, find it by captions (playbook #8) — e.g. a short glimpse after card 0 or card 9.

## §V1 RESULT (2026-12-10, logs read) — `~/Videos/Cutting_ERP_Bloat_EN_v1_2026-12-10.mp4` (4:47, 15 cards, never committed)
Logs in `scripts/film_cutting_bloat/`: `measure_footprint.log` (§M, run twice, same values) · `diagrams.log` → `diagrams_fix.log` (first run
`§PANEL_OVERFLOW` 2 in D1 "planted trailing space" 196 px > 180 px, 2 in D2 chip labels → labels moved/smaller, chips re-cut → none) ·
`§DIAG_TEXT_OVERLAP` none ×12 frames · `§DIAG_DURATION` 10.0 s ×4 · `cues.log` `§CUES cards=15 voiced=14 words=662` · `voice.log`
`§VOICE_DONE cards=14 total=252.0s` · `voice_asr.log`: whole-card ASR stopped early on cards 7/8 (film 4 saw the same) → per-turn check
`§VOICE_ASR_TURN`, every turn's words present; card 5 "we plant a one-cent change" heard "we plan" → REWORDED "we hide a one-cent change"
(heard right); iDempiere heard "Idempierre" (house respelling, as film 4) · `train.log` `§TRAIN cards=15 T=287.26`, `§TRAIN_LOUD I=-16.8 LUFS`,
no `§TRAIN_OVERFLOW` · `film_checks.log` decode errors 0, no black, the only > 2 s silence = the credits card (277.9–286.5 s) ·
`film_asr.log` `§FILM_ASR_SUMMARY 12/12 key phrases inside their slots` (matcher joins whisper's "1" ".4" split, which first read as MISSING).
Layout read from a one-frame-per-card contact sheet: quote cards first wrapped EVERY line in quotes → one opening/closing mark per quote (fixed).
Known v1 limits: the diagrams run 10 s while their cards' voice runs 17–27 s, so each diagram holds its last frame for the rest of the card
(the D1 planted faults appear before the voice names them); no guest clips.
