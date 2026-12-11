# ⚠ DO NOT REMOVE — Scope: film 8.2 "How Does AI Think? Part 2 — Under the Hood: how it builds faster than we can read".
# FILM STYLE 2 (prompts/FILM_NARRATION.md ▶ PLAYBOOK D), story method prompts/FILM_VIBE_TO_WITNESS.md §PLAYBOOK. Builder: scripts/film_under_the_hood/.
# Read the log after every run (logs/*.log); a beat is voiced only from a § line or a sources.log row. History only on the cards (Part 1 rule).

## ▶ RESUME HERE
**STATUS (2026-12-11): v1 BUILT — `~/Videos/How_Does_AI_Think_P2_Under_The_Hood_EN_v1_2026-12-11.mp4` (5:53.7, 18 cards) + `…_v1_phone.mp4` (9.5 MB), all witnesses green (§BUILD RESULT at the END). Next: red1 watches it in ONE shot, gives notes → v2.** Parent: `prompts/FILM_HOW_DOES_AI_THINK.md`
▶ BUILD-NEXT + add-on K1–K4 (the owner's asks, verbatim, live there) + §8.2 PRE-CHECK. Owner, 2026-12-11: *"actually, i thot u be doing the mobile film.. so get on with it."*

## §ROWS — every voiced fact, its source (re-read 2026-12-11; `logs/sources.log` is the copy every number is read from)
| row | fact | source |
|---|---|---|
| T0c | Tao: "Now we have these machines that can give us answers, but we have to really work much harder than normal to extract out the useful insights from them." (clip 16.84–25.40 s) | parent file §BUILD v1 T0c; red1's screen recording |
| B1 | 30 Oct 2025: "46,199 objects loaded in 9.3 minutes" (Blender viewport) | IfcOpenShell fork f410e32a1 |
| B2 | 12 Apr 2026: "GN Collection Info >7K objects hangs viewport" · "Non-GN per-element loader stable for 60K buildings" | bim-compiler 2bb9335ed |
| B3 | 12 Apr 2026: R-tree viewer, "1M elements, <13s load", "zero Blender objects" | bim-compiler 5c26801b3, docs/internal/RTree.md L42 |
| B4 | WHY: Bonsai still makes ONE Blender object per element whatever the store (`import_ifc.py` L869 `bpy.data.objects.new`) | parent file "Beat for 8.2 — WHY the jump" |
| H16 | 20 Apr 2026: "Single HTML viewer (Three.js + sql.js WASM) streams IFC geometry from SQLite BLOBs. No server, no .blend" · "Two DBs. One browser. Zero install." | bim-compiler 7a19d6e25 |
| S1 | `initSqlJs` — SQLite compiled to WebAssembly, opened in the page | bim-ootb `viewer/streaming.js:3773`, `viewer/main.js:1122` |
| S2 | service worker: "Network-first for .html/.js … Cache-first for heavy assets … DB files skip SW (IndexedDB handles them)"; `CACHE_VERSION = 'v1982'`; "without this bump an installed service worker keeps serving the …" | bim-ootb `viewer/sw.js` L6–8, L12–13, L312 |
| S3 | `viewer/modules.json`: 157 rows `"phone": false` | bim-ootb origin/main, counted by sources.sh |
| S4 | phone boot script tags 9.78 → 3.90 MB; target ≤ 3 MB NOT met | bim-compiler `prompts/MOBILE_PERF.md` L19 |
| S5 | 27 Nov 2026: `APP.lazy(name)` — "ONE table-driven loader"; Alt+C editor off every boot (−308 KB); "Later moves add rows, not loaders." | bim-ootb #3499, #3503 |
| S6 | 26 Nov 2026: phone, longest frozen task after the DB 5.6 s → 0.6 s; shader wait 4.5 s → 0.09 s; `?shaderasync=0` = the old blocking path (red control) | bim-ootb #3460 |
| S7 | `window._caps` "Was 5 local copies that disagreed"; phone panels → bottom sheets in the browser top layer, "One generic change under `A.sheets`" | bim-ootb `viewer/config.js:13`, #3458, #3469 |
| K1 | 9 May 2026: "The file is not the source of truth — the log is. Exporting to IFC is rendering to a format, not saving your work." · "SolidWorks has the FeatureTree. Revit has Regen." · what is new: "the log the primary storage … in a browser"; `erp/kernel_ops.js` 1,048 lines | bim-compiler `docs/BIM_Modeller_OOTB.md` L83, L100 (added afed96c59); bim-ootb origin/main |
| K2 | 3 Jul 2026 audit: "genuinely sound at op-creation time" · "The only integrity self-check is a tautology" · replays "the SAME op-log twice into two fresh DBs" · "'trust: OK' is displayed no matter how far the live state, the peers, or the tabs have diverged" | bim-compiler `prompts/KERNEL_TIMEBOMB_AUDIT_2026-07-03.md` L11, L21–25 (92289d5bd) |
| K3 | `erp/erp_seam.js:175-181` `verify()` = replay ×2, compare; unchanged since d64d5aad6 (3 Jun 2026) | `git blame` on bim-ootb origin/main |
| K4 | fix bim-ootb #3911: one replay vs the LIVE projection; `§W-VERIFY-IMAGE checks=16 fail=0 inconclusive=0 red=detected verdict=PASS`; red control = the OLD verify; first real finding: the mfg seed writes BOM rows straight into `items`, "live 6 rows vs replay 0"; state on build day read by `gh pr view` | bim-ootb #3911 body |
| R1 | 28 Nov 2026 ROLES: *"Tell Fable to be the designer as that requires heavy thinking and alot Sonnet sessions to carry out its instructions"* (owner) | `prompts/MOBILE_PERF.md` ▶ ROLES L41 |
| R2 | WO-6 (#3526, 28 Nov 2026): "the still group is never requested on a phone (14 files, 1.19 MB)"; `eager_MB=6.02` → `eager_MB=4.89`; red control R1: "with the phone test removed the phone requested 14 group file(s): P1 would FAIL (control detected)" | bim-ootb #3526 body |
| V1 | the speed: `gh pr list -R red1oon/bim-ootb --state merged --search "merged:2026-11-26..2026-11-29"`, titles matching `mobile|phone|WO-<n>` (case-insensitive) → count, +lines, −lines, distinct WO ids | sources.sh `§S_SPEED` |
| O1 | 29 Nov 2026, the designer's own correction: `scripts/boot_weight.js` counts `<script src>` tags only; six three.js-family files loaded by `import()` are fetched at boot too → every boot MB ≈ 1.84 MB too low; really fetched ≈ 11.6 → ≈ 5.7 MB; the service worker still downloads the 130 `phone:false` precache files (≈ 6.25 MB) in the background | `prompts/MOBILE_PERF.md` L369–371 ("THE DIRECTION CHANGED AGAIN, and three things I had reported as done were not what I said") |
| O2 | no real-phone frame-rate or memory reading yet (all phone numbers = Lighthouse Moto G Power profile on a laptop) | `prompts/MOBILE_PERF.md` L102 |

NOT claimed: "seven panel systems" (no source found — S7 says five copies of the phone test); the 47 PRs / +26,062 of the parent note (filter
unknown — V1 is voiced from its own logged filter).

## §SCRIPT v1 — cards (kicker · headline · picture · voice); every number from figures.py (sources.log), none typed
| # | kicker · headline | picture (drawn, no app recording) | voice |
|---|---|---|---|
| 0 | NOV 2026 · TERENCE TAO · Conversations with Tyler, Ep. 296 | Tao clip T0c, his own voice, guest captions | (Tao) [T0c] |
| 1 | BIM-OOTB · A SHORT FILM — "How Does AI Think? Part 2 · Under the Hood" | title: eye → gauge | M: Machines that give answers, and the hard work of getting the insight out. M: In part one, the model could not see, so it had to measure. M: Part two: it builds faster than we can read. F: Then how do you understand what it built? M: We read its instruments. |
| 2 | 30 OCT 2025 – 12 APR 2026 · WHY WE LEFT BLENDER · one object per element | counter of Blender objects; 46,199 → 9.3 min; > 7,000 → hang | M: Keeping the model in SQLite changed where it was stored, not how Blender showed it. Every element still became one Blender object. M: Forty-six thousand objects took over nine minutes to load. In April 2026, more than seven thousand objects hung the viewport. [B1, B2, B4] |
| 3 | 12 APR 2026 · THE WAY OUT · stop making an object per element | million boxes → GPU, "zero Blender objects" | F: So how do you get past that? M: Stop making an object per element. The R-tree viewer drew a million elements as boxes, straight to the graphics card, with no Blender objects at all. M: Once drawing no longer needed Blender, nothing tied us to it. [B3] |
| 4 | 20 APR 2026 · THE JUMP · one page, two databases | page box containing a DB drum + WASM chip | M: Eight days later the viewer became one web page and two database files, read by SQLite compiled to WebAssembly. A database inside a web page. No install, no server. [H16, S1] |
| 5 | THE SERVICE WORKER · a link you can install | page → SW → network / cache / IndexedDB; version counter | M: A small script, the service worker, sits between the page and the network. Code comes fresh, heavy files come from the cache, and the building stays in the browser's own database. That is what lets a link install like an app and open offline. M: Its version number read nineteen eighty-two on the day we made this. Forget to raise it, and a phone keeps running yesterday's code. [S2] |
| 6 | NOV 2026 · ONE PROGRAM, A PHONE PROGRAM · one rule in one file | modules list, 157 rows flagged off; MB bar 9.78 → 3.90 | M: The same page had to become a phone app. Not a second program: one rule in one file. M: One hundred and fifty-seven modules are marked "not on a phone". A census prints what a phone loads, and a scale weighs it. Group by group, the scripts a phone starts with went from 9.78 to 3.90 megabytes. [S3, S4] |
| 7 | 27 NOV 2026 · LOAD IT LATER · one loader | loader table; rows added, not loaders | M: What you may never use loads later, through one loader. The first row took the path editor off every start-up, three hundred and eight kilobytes. Every later move added a row, not a loader. [S5] |
| 8 | 26 NOV 2026 · THE 5.6-SECOND FREEZE · shaders in the background | timeline bar 5.6 s → 0.6 s; red switch | M: On a phone the screen froze for five point six seconds while the graphics card prepared its shaders. Now they are prepared in the background, and the longest freeze is zero point six seconds. F: How do you know the fix is what helped? M: One switch brings the old blocking path back. The witness runs both, and only the fix passes. [S6] |
| 9 | 26–27 NOV 2026 · ONE OWNER · five answers became one | five "is it a phone?" boxes → one; panels → bottom sheets | M: The code asked "is this a phone?" in five places, and they disagreed. Now one owner answers, and everything reads it. M: Panels became bottom sheets in the browser's top layer, through one change in one place. [S7] |
| 10 | 9 MAY 2026 · THE LOG IS THE MODEL · the Kernel OpLog | rows appended; fold → building; undo flag; chain links | M: Now under the floor. The Kernel OpLog. Every click is a row in a log, and the building is what you get by replaying the rows. Undo is a flag, not a delete. Each row is chained to the one before it. M: SolidWorks has its feature tree and Revit regenerates, so the idea is not new. What is new is the log as the only storage, in a browser. [K1] |
| 11 | 3 JUL 2026 · A CHECK THAT COULD NOT FAIL · trust: OK | two replays of one log → equal → "trust: OK" while live drifts | M: In July an audit found the mystery. The log itself was sound. But its only self-check replayed the same log twice and compared the two results. Same input, same answer, every time. M: So "trust OK" showed, however far the live data had drifted. F: The A.I. wrote a check that could not fail? M: Yes. Part one's lesson, one floor down: a witness must be able to say wrong. [K2, K3] |
| 12 | 11 DEC 2026 · THE FIX, IN FLIGHT · replay once, compare with the live data | replay vs live → diff → "items: 6 vs 0" | M: The fix replays the log once and compares it with the live data. Its witness runs the old check too, and catches it. M: On its first run it found something real: six rows written straight into the data, around the log. On the day we made this, the fix was still waiting to merge. [K4, K3] |
| 13 | 28 NOV 2026 · HOW IT WROTE IT · designer, builders, orders | designer → work orders → builders; WO-6 end to end | M: How was all this written? One model designed: the architecture and the work orders. Builder sessions took one order each. M: Every order went spec, then a witness that can fail with a red control, then code, then a pull request. M: Work order six: fourteen files a phone never needs. Its witness removes the phone test and checks that it fails. The phone start shrank from 6.02 to 4.89 megabytes. [R1, R2] |
| 14 | 26–29 NOV 2026 · THE SPEED · N pull requests in four days | PR counter + line counts | M: Twenty-sixth to twenty-ninth of November: N mobile pull requests, +A lines added, −B removed, W work orders. F: Could anyone read all that? M: No. We read its instruments. [V1] |
| 15 | 29 NOV 2026 · WHEN THE SCALE WAS BLIND · honest | scale counts tags only; hidden imports; 3 MB target line not reached | M: And the instruments must be read too. The scale counted only script tags. Six graphics files loaded another way were missed, so every figure was about 1.84 megabytes too low. The designer found it and wrote it down. M: The 3-megabyte target is not met, and no reading has yet come from a real phone. [O1, O2] |
| 16 | THE PATTERN · fast is its part · understanding is ours | gauge cluster | M: Fast is the A.I.'s part. Understanding is ours. The instruments make it possible. M: Next: what goes back out. |
| 17 | CREDITS · Sources | text | — |
Respellings (pron only, subtitles keep the written form): SQLite → "S. Q. Lite" · OpLog → "Op Log" · WebAssembly as is · AI stays plain
(written "A.I." in this script's two lines only if the per-turn ASR shows "AI" mangled; FILM_VIBE_DRIFT §AI_TRY: "A. I." breaks Kokoro → write AI).
Tempo: 10–30 s per card; ASR rewordings recorded in §BUILD RESULT.

## §BUILD — steps (PLAYBOOK D)
`bash sources.sh > logs/sources.log` → `python3 figures.py > logs/figures.log` → `python3 gen_cues.py` → `PY voice.py cues_v1.json $W` →
`PY voice_asr.py $W` → `python3 diagrams.py` → `python3 train.py cues_v1.json <out>` → `bash film_checks.sh <out> logs/train.log <sheet>` →
`PY film_asr.py <out> logs/train.log`. `W=TRAIN_WORK=~/.cache/film_under_the_hood_work`, PY = `~/.local/share/film_narration/venv/bin/python`.
Clip: `~/Videos/film_assets/under_the_hood_pd/tao_insight.mp4` = red1's recording 16.6–25.75 s, the same face crop as Part 1 (300×266 at 236,310).

## §BUILD RESULT v1 (2026-12-11)
**Film:** `~/Videos/How_Does_AI_Think_P2_Under_The_Hood_EN_v1_2026-12-11.mp4` (353.7 s, 18 cards, -16.9 LUFS) + phone copy (9,490,875 bytes).
**Witnesses (logs/, read):** `§DIAG_SYNC` 96 heard / 0 ESTIMATED (full run) + 29 / 0 (re-render of lazy, phone, owner, fix, blind) · `§DIAG_TEXT_OVERLAP`
none · `§PANEL_OVERFLOW` none · `§CHK_DECODE errors=0` · `§CHK_BLACK none` · silence only 1.6 s into the credits · `§CHK_T_EQ_D all video cards t == D` ·
`§FILM_ASR_SUMMARY 17/17` · contact sheet 18 cards checked.
**Changes vs §SCRIPT v1, from the per-turn ASR and the witnesses:** "the insight out" → "finding the insight" (heard "inside out") · decimals get a
spoken respelling in `pron` (`5.6` → "five point six"; Kokoro's "5.6" was heard "five, six") · "the old check too" → "as well" (heard "Check 2") ·
"What you may" → "Anything you may" · "Kernel" heard "Colonel" = homophone, kept. Card 7 gains one line, extracted: `_LAZY` has 14 rows on build day
(`§S_S5_ROWS`) — the drawing shows the real row names (a "chart" row does NOT exist; the first cut drew one, removed). The phone card's flagged share
= 157 of 375 modules (`§S_S3_TOTAL`; the first cut used an invented denominator, removed). Overlap witness caught three collisions (merged boxes,
OpLog quote, speed captions) → moved.
**Read on build day (bim-ootb origin/main d8507455d):** `CACHE_VERSION` v1984 (was v1982 in the parent note) · `initSqlJs` streaming.js:3892 ·
#3911 OPEN → card 12 says "still waiting to merge" (gen_cues switches the line automatically when the log says MERGED).
**Rebuild:** §BUILD steps above; `TRAIN_WORK=~/.cache/film_under_the_hood_work`.
