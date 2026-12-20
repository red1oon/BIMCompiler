**DONE 2026-12-21: see §RESULT; live numbers: `code-facts ratchet --scorecard`** (built as JASAD roadmap letter J, bim-ootb #4239).

# ⚠ DO NOT REMOVE — SCOPE: design the RATCHETS that keep bim-ootb scalable and sustainable, done by ONE Fable 5.2 session.
# Output = §RESULT of this file + a merged PR. Static measurement only: no browser, bake or GPU runs, and no bim-ootb code changes.
# Read every log you produce before concluding.

**One-liner:** `Read prompts/SCALE_SUSTAIN_RATCHETS.md from origin/master and run ▶ TASK.`

**Goal (owner):** scalable, sustainable software. **Method:** a ratchet = a measured number + a check that fails when it gets worse.
Improvements lower the baseline. No one-off roadmap: every claim stays checkable after this session ends.
- **Scalable** = the app keeps working as buildings grow: heap and verts per building, the largest building that loads (laptop, phone),
  geometry released when off screen.
- **Sustainable** = a change stays cheap and safe as the code grows: one implementation per job, every file covered by a witness,
  one version per vendored library, files a session can read whole, files touched per typical change.

## ▶ TASK
Fable designs. Sonnet agents (`model: sonnet`) measure. Spot-check every number you rely on.

0. **Setup.** bim-ootb: `git fetch origin`, then a `/tmp/wt-*` worktree at `origin/main` (run `git worktree list` first and reuse; never
   `--force`). Record the SHA. Run anything heavier than a grep under `nice -n 19 ionice -c3`. For writing this file, use a bim-compiler
   worktree off `origin/master`.
1. **Read (you), before proposing anything.** `prompts/CODE_ARCHITECTURE_DESIGN.md`: RESUME, THE PROBLEM (P1–P5), parts A–F, F.3 + DECIDED F-2
   (size/cost ceilings are set from observed levels after 2026-11-30, so don't pick those numbers), and §M (the measuring commands; reuse them,
   don't write new ones for the same number). Also `prompts/EDITOR_MAINTAINABILITY_STUDY.md` §13 (the guard: nothing reaches the browser,
   no TS/bundler/fork) · `docs/BrowserScaleBenchmark.md` + CLAUDE.md §PERF BUDGET · `prompts/4D_MODEL_INTEGRITY.md` §I (owner table,
   known duplicates).
2. **Measure (3 Sonnet agents, parallel, read-only; each returns `metric | value | command | file:line`).**
   - A: run every §M command, plus vendored-lib versions per copy (read from each file's own header), and files over N lines.
   - B: git history over 90 days: files touched per commit (median, p90), files that are co-changed most often, churn hot spots.
   - C: harvest existing `§` heap/verts/timing lines from saved logs (bake logs, `~/.cache/bim4d/`, `deploy/dev/tests` logs). Report what
     exists and what's missing. Run nothing new.
3. **Scorecard (you).** For each candidate metric: value at SHA · is it already measured (§M)? · already guarded (witness/CI)? · which
   CODE_ARCHITECTURE part owns it. Keep only metrics that predict scale or change-cost. Drop vanity counts.
4. **Ratchet design (you).** One baseline file + one plain-node checker + CI wiring, inside §13. It must report NO-OP, VACUOUS and WRONG, not
   only PASS (CLAUDE.md PRIMAL LAW 4). It has a red control: a planted regression must fail. Fit it to F-2 rather than competing with it.
5. **Levers (you).** The top 3 changes that move the worst numbers. Each one gets a dispatch spec: goal · files · witness `W-…` + its proving
   `§` line · lines +/− · executor (default Sonnet). Implement nothing.
6. **Close.** A script checks every cited file:line at the SHA → log → read it → `cites=N ok=N`. Branch, PR, merge, confirm it's on master.
   Add a one-line pointer in the CODE_ARCHITECTURE_DESIGN RESUME block.

**4D fence:** another Fable session owns the 4D schedule lane (`prompts/4D_MODEL_INTEGRITY.md`; `schedule_*`, `support_sweep`, `cpm_schedule`,
`rates`, `4D_template.json`, the Gantt/`tm_*` editor). Measure those files, but write no levers on them. List what you find there under
`⛔ QUESTIONS` as `→ 4D lane`.

**Stop rule:** once you have the scorecard, the ratchet spec and 3 levers, write up. A number that needs a browser or bake run becomes a
lever that measures it. Don't run it.

## §RULES
Findings first. Every claim: file:line or command + `[measured]`/`[read]`/`[inferred]`. Uncertain → "unsure" + what's needed.
Don't re-propose a CODE_ARCHITECTURE part; say what this adds. Owner decisions go in `⛔ QUESTIONS`, one line each with a recommendation,
asked at the end, not mid-run.

## §DELIVERABLE
§RESULT: scorecard table (metric | scalable/sustainable | baseline@SHA | command | measured? guarded? | owner part) · ratchet spec
(`W-RATCHET`, baseline format, checker, CI job, red control) · 3 lever specs · what this adds over CODE_ARCHITECTURE_DESIGN ·
⛔ QUESTIONS · `cites=N ok=N`.
Chat report: PR link, the worst number in one line, question count. No code, no new runtime measurements, no docs page.

## §ASSESSMENT 2026-12-19 (the "resume software / VSC" session; owner: *"there is also a 'resume Fable Review' task, but i think it is overlapping your lane of codebase to review. See if it has any merit to pursue."*)
▶ TASK was never run (§RESULT is empty). Read against what exists on 2026-12-19:
- **Already done elsewhere (do not redo here):** "one implementation per job" = the writers contract (`<app>/questions.json`, W-TABLE-CONTRACT, in CI for the viewer; CODE_ARCHITECTURE_DESIGN PART G, G3 + G-4) · "every file covered by a witness" = the proof map and the CI fast tier (Part E) · the measuring commands (§M) and the code-as-data source the task lacked (the Code Dictionary: 963 files, 4,643 SQL statements as tables, asked with `code-facts q`).
- **Still unowned, and worth doing:** (1) the size and memory ceilings F-2 promised "after 2026-11-30" (CODE_ARCHITECTURE_DESIGN ▶▶ 1 item 5 still lists them as to propose); (2) the SCALE numbers as guarded baselines (heap per million vertices, the largest building that loads, release of off-screen geometry: `docs/BrowserScaleBenchmark.md`); (3) three SUSTAIN numbers nothing guards: one version per vendored library, files too long to read whole, files that always change together.
- **The method is the same one PART G arrived at** (extract what is → declare it → fail when it gets worse), so a separate Fable lane would build a second copy of it.
- **Recommendation (not decided by the owner):** fold the three unowned groups into the software lane as its next part: ONE baseline file + a `code-facts ratchet` verb in the "Ship safely" group (the checker this file's step 4 describes), F-2's ceilings first. Then retire the 'resume Fable review' trigger, or point it at that part. Static measurement only still holds; the 4D fence still holds.

## §RESULT
**2026-12-21, the task finished (JASAD J1-J3, bim-ootb #4239 → main `2b9612aa6`).** The numbers come from three libraries:
- SUSTAIN: `devtools/code-facts/sustain.js:47` (`code-facts sustain`). Its 90-day window is `devtools/code-facts/sustain.js:36`; a vendored library is named by its path under the vendor folder, `devtools/code-facts/sustain.js:19`.
- SCALE: `devtools/code-facts/scale.js:50` (`code-facts scale`), a harvester of saved logs.
- The scorecard: `devtools/code-facts/ratchet.js:126`. A command that says NOT MEASURED is never read as a 0 (`devtools/code-facts/ratchet.js:48`).

Witnesses on main: `§SUSTAIN_W numbers=7 measured=7 same_as_hand=7/7 planted=3/3 red=2/2 shallow=Y verdict=PASS` · `§SCALE_W … harvested_same=7/7 planted=Y red=1/1 empty=Y real_logs=69 verdict=PASS` · `§RATCHET_W ratchets=26 … scorecard_rows=26 red=5/5 verdict=PASS`. These supersede the "first values" paragraph below: there, 6 / 19 / 472 were the looser C1 definitions, now replaced.

**Scorecard** (`code-facts ratchet --scorecard --md`, 2026-12-20, commit `2b9612aa6`): 26 numbers, 8 gated in CI, 4 not measured.

| Metric | Scalable or Sustainable | Baseline | At commit | How it is measured | Gated in CI | Now | Verdict |
|---|---|---|---|---|---|---|---|
| `app_surface_phantom` | Sustainable | 137 | c46d63a97 (main) + the JASAD C tree | `APPSURF_OUT="$RATCHET_DIR" node scripts/gen_app_surface.js` | yes | 137 | SAME |
| `app_surface_untied` | Sustainable | 0 | c46d63a97 (main) + the JASAD C tree | `APPSURF_OUT="$RATCHET_DIR" node scripts/gen_app_surface.js` | yes | 0 | SAME |
| `code_dict_parse_errors` | Sustainable | 0 | c46d63a97 (main) + the JASAD C tree | `node scripts/gen_code_dict.js --out "$RATCHET_DIR/code_facts.db"` | yes | 0 | SAME |
| `code_dict_dynamic` | Sustainable | 360 | 307bd8f6c (main) + the JASAD C2 tree | `node scripts/gen_code_dict.js --out "$RATCHET_DIR/code_facts.db"` | yes | 360 | SAME |
| `code_dict_handles` | Sustainable | 240 | 307bd8f6c (main) + the JASAD C2 tree | `node scripts/gen_code_dict.js --out "$RATCHET_DIR/code_facts.db"` | yes | 240 | SAME |
| `code_dict_calls_ambiguous` | Sustainable | 385 | 307bd8f6c (main) + the JASAD C2 tree | `node scripts/gen_code_dict.js --out "$RATCHET_DIR/code_facts.db"` | yes | 385 | SAME |
| `functions_outlined_pct` | Sustainable | 95.78 | 307bd8f6c (main) + the JASAD C2 tree | `node scripts/gen_code_dict.js --out "$RATCHET_DIR/code_facts.db"` | yes | 95.78 | SAME |
| `table_contract_undeclared` | Sustainable | 0 | c46d63a97 (main) + the JASAD C tree | `node scripts/tests/witness_table_contract.js` | yes | 0 | SAME |
| `viewer_boot_eager_bytes` | Scalable | 4293506 | - | `node scripts/boot_weight.js` | no | 4293506 | SAME |
| `viewer_boot_fetch_bytes` | Scalable | 6819373 | - | `node scripts/boot_weight.js` | no | 6819373 | SAME |
| `witnesses_with_proves` | Sustainable | 33 | 307bd8f6c (main) + the JASAD C2 tree | `node scripts/gen_code_dict.js --out "$RATCHET_DIR/code_facts.db"` | no | 41 | BETTER |
| `functions_outlined` | Sustainable | 20217 | c46d63a97 (main) + the JASAD C tree | `node scripts/gen_code_dict.js --out "$RATCHET_DIR/code_facts.db"` | no | 20224 | BETTER |
| `f2_boot_bytes_viewer` | Scalable | 6592469 | c46d63a97 (main) + the JASAD C tree | `node devtools/code-facts/code-facts.js cost origin/main` | no | 6598563 | SAME |
| `f2_boot_bytes_modeller` | Scalable | 2136747 | c46d63a97 (main) + the JASAD C tree | `node devtools/code-facts/code-facts.js cost origin/main` | no | 2137880 | SAME |
| `f2_boot_bytes_erp` | Scalable | 6304373 | c46d63a97 (main) + the JASAD C tree | `node devtools/code-facts/code-facts.js cost origin/main` | no | 6306111 | SAME |
| `scale_heap_gb_per_million_vertices` | Scalable | 0.173 | docs/BrowserScaleBenchmark.md THRESHOLD, fitted by hand 2026-10-06 over 48 bake logs (3 reference buildings) | `node devtools/code-facts/code-facts.js scale heap_gb_per_million_vertices --value` | no | NOT MEASURED | NOT MEASURED: 69 logs, 7 buildings with a heap peak, none with a vertex count: no log prints one yet (§SCALE_SUMMARY, the bake lane) |
| `scale_largest_model_loaded_vertices` | Scalable | 21960000 | docs/BrowserScaleBenchmark.md §SCALE, 2026-10-06 (reference building 3) | `node devtools/code-facts/code-facts.js scale largest_model_loaded_vertices --value` | no | NOT MEASURED | NOT MEASURED: no saved log prints a model's vertex count yet (§SCALE_SUMMARY) |
| `scale_geometry_released_off_screen` | Scalable | none yet | never: nothing is disposed off screen today (CLAUDE.md §PERF BUDGET) | `node devtools/code-facts/code-facts.js scale geometry_released_off_screen --value` | no | NOT MEASURED | NOT MEASURED: no saved log reports geometry disposed (CLAUDE.md: nothing is disposed off screen today) |
| `f2_init_ms` | Scalable | none yet | - | `manual: a viewer page load of the reference buildings (a browser run); read its §INIT lines` | no | NOT MEASURED | NOT MEASURED |
| `sustain_own_files_over_2000_lines` | Sustainable | 17 | 3353a458d (main) + the JASAD J tree | `node devtools/code-facts/code-facts.js sustain own_files_over_2000_lines --value` | no | 17 | SAME |
| `sustain_longest_own_file_lines` | Sustainable | 4921 | 3353a458d (main) + the JASAD J tree | `node devtools/code-facts/code-facts.js sustain longest_own_file_lines --value` | no | 4921 | SAME |
| `sustain_vendored_names_with_two_versions` | Sustainable | 3 | 3353a458d (main) + the JASAD J tree | `node devtools/code-facts/code-facts.js sustain vendored_names_with_two_versions --value` | no | 3 | SAME |
| `sustain_vendored_duplicate_bytes` | Sustainable | 19372397 | 3353a458d (main) + the JASAD J tree | `node devtools/code-facts/code-facts.js sustain vendored_duplicate_bytes --value` | no | 19372397 | SAME |
| `sustain_cochanged_pairs` | Sustainable | 16 | 3353a458d (main) + the JASAD J tree window 2026-09-21..2026-12-20 (90 days of origin/main, no merges) | `node devtools/code-facts/code-facts.js sustain cochanged_pairs --value` | no | 16 | SAME |
| `sustain_files_per_commit_p90` | Sustainable | 15 | 3353a458d (main) + the JASAD J tree window 2026-09-21..2026-12-20 (90 days of origin/main, no merges) | `node devtools/code-facts/code-facts.js sustain files_per_commit_p90 --value` | no | 15 | SAME |
| `sustain_sw_commit_share_pct` | Sustainable | 50 | 3353a458d (main) + the JASAD J tree window 2026-09-21..2026-12-20 (90 days of origin/main, no merges) | `node devtools/code-facts/code-facts.js sustain sw_commit_share_pct --value` | no | 50 | SAME |

**What this adds over the code-design parts (three lines).**
1. The code-design parts keep the code READABLE by the tools: read coverage, writers, witnesses. These numbers say how hard it is to keep up (long files, two versions of one library, files that always change together, the sw.js share) and how much a tab carries (boot bytes, heap per vertex).
2. Every one is a command of the repo with one baseline and a commit; nothing is a judgement.
3. A number nothing measured says so. Heap per million vertices, the largest model and geometry released wait for one bake line, `§SCALE_SUMMARY building= verts= heap_peak= disposed=`. That lever is handed to the bake lane: no saved log of 69 prints a model's vertex count.

**⛔ QUESTIONS (the three levers, the owner's; each measured first):**
- **L1** The Viewer ships three.js **r186**, the Modeller **r184** (two builds of three.core / three.module / three.webgpu). Move both to one (r186), with both apps' render witnesses re-run, or keep them apart? *Proposal: one, as its own PR.* Open.
- **L2** Identical vendored copies repeat **19.4 MB** (`sustain_vendored_duplicate_bytes` = 19,372,397: web-ifc ×3, sql-wasm ×4, …), well above the 5 MB threshold. Serve one shared copy from `common/lib/` (three `modules.json`, new precache paths, a bump of all three apps), or leave the apps self-contained? *Proposal: yes, since N > 5 MB.* Open.
- **L3** Commits that touch a `sw.js`: 50 % over 90 days and still **49 %** after B4-HASH (374 of 766 commits since 2026-11-24). Write `sw.js` at deploy time only, not committed? *Proposal: yes, the share is above 25 %.* Open.

`cites=6 ok=6`: `node scripts/code_arch/check_cites.js prompts/SCALE_SUSTAIN_RATCHETS.md --from "**2026-12-21, the task" --to "**What this adds" --ootb <bim-ootb at 2b9612aa6>`.

_(2026-12-20: this task is folded into the JASAD roadmap, `prompts/JASAD_ROADMAP.md` items C1 (the ratchet verb and ONE baseline file, with this file's three unowned groups named) and C2 (the ratchet in CI). 'resume Fable review' now means: read C1 / C2 and their STATUS there. The first measured values are written here when C1 is on main.)_
**2026-12-20: built in the software lane, not here** (as §ASSESSMENT recommended): `code-facts ratchet` + ONE baseline file `devtools/code-facts/ratchets.json` (bim-ootb #4207), the read-coverage ratchets gated in CI next (C2). Status and numbers: `prompts/JASAD_ROADMAP.md` C1 / C2. The 'resume Fable review' trigger should point there (a memory file: the session lead's to repoint).
**First values (2026-12-20, bim-ootb main `307bd8f6c`; lines of `devtools/code-facts/ratchets.json`, the SCALE / SUSTAIN ones arrive with the C2 PR, local, not gated):**
- SCALE: heap ≈ **0.173 GB per million vertices** (read from `docs/BrowserScaleBenchmark.md` §THRESHOLD, nothing re-run) · the largest building that loads: **21.96 M vertices** (the JELAPANG row there) · geometry released off screen: **NOT MEASURED** (no log or doc states a number; evict-behind is not built).
- SUSTAIN: vendored libraries whose copies differ: **6** (`index.js` of planegcs vs the kernel's, `three.core.min.js` / `three.module.min.js` / `three.webgpu.min.js` modeller vs viewer, `SSGINode.appbound.js`, one more) · app files over 2,000 lines: **19** (largest after `common/pdfwriter/pdfkit.standalone.js` 53,499: `viewer/streaming.js` 4,916 · `viewer/cinema_path_editor.js` 4,462 · `viewer/scene.js` 4,005 · `viewer/schedule_author.js` 3,826; 2,000 is the lane's number, step 2A named none) · app file pairs changed together in more than half of either's commits over 90 days (3 commits or more; `sw.js` and sweeps over 50 files left out): **472**, top 5: `viewer/find_talk.js + viewer/main.js` 24 · `modeller/dxf2bim/dxf2marks.js + modeller/dxf2bim_import.js` 22 · `modeller/dxf2bim/dxf2qualify.js + modeller/dxf2bim_import.js` 20 · `common/door/red1.js + common/door/words_core.js` 19 · `modeller/dxf_export_ui.js + viewer/wing_2d.js` 17.
