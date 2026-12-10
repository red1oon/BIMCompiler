# ⚠ DO NOT REMOVE — FILM 6 "ON THE SHOULDERS OF GIANTS — how a building fits in a browser tab" — SPEC, 2026-12-10
Scope: the sixth red1 story documentary, FILM STYLE 2 (`prompts/FILM_NARRATION.md` ## ▶ PLAYBOOK D = the build standard; story method =
`prompts/FILM_VIBE_TO_WITNESS.md` §PLAYBOOK). Subject: how IFC spatial data is laid out in SQLite here, why that loads fast with WASM in a PWA, and
how the local records make history, section cut, clash, Find, Time Machine and film preview free and serverless — told as a lineage of the people
who did each piece first. Every voiced line and on-screen number traces to a row below. CPU only, except the GPU captures in §CAP (only after the
driver reboot, see §CAP). Read the build log after every run — exit code is not evidence. Honour this block until the lane is DONE.

## ▶ RESUME HERE
**STATUS 2026-12-10 late: v1 BUILT — `~/Videos/On_The_Shoulders_Of_Giants_EN_v1_2026-12-10.mp4` (6:42, 21 cards), witnesses green (§V1 RESULT at the end); awaiting red1's notes.**
Rebuild: `bash measure.sh > logs/measure.log` → `python3 gen_cues.py` → `voice.py cues_v1.json ~/.cache/film_giants_work` → `voice_asr.py` (narration venv) → `python3 diagrams.py` → `TRAIN_WORK=~/.cache/film_giants_work python3 train.py cues_v1.json <out>` → `film_checks.sh` + `film_asr.py`. Clip cuts: `logs/cuts.log`.
Older: GPU captures C1–C5 DONE and witnessed (see C2 RESULT + C1/C3/C4/C5 RESULTS under §CAP).
**Next session:** steps 4–5 DONE (see "Steps 4–5 done" under §CAP) → (6) build v1 per PLAYBOOK D in
`scripts/film_shoulders_giants/` (the film-5 builder files are already copied there; `cap_*.js` + `cap_lib.js` re-make the clips; sandbox =
`/tmp/wt-sandbox` on :8399, `refresh.sh` there). Earlier status line kept below.
~~spec + spine + harvest + capture list written; script v1 = §SCRIPT below. NOT BUILT.~~ Blocked for the GPU captures only:
`nvidia-smi` → "Driver/library version mismatch" (kernel module 595.99.02 loaded, userspace libs 595.112.07 installed by an unattended upgrade
on 2026-12-10) → GPU contexts fail until the machine is rebooted (red1's call). Everything else (cards, diagrams, harvested clips) is CPU.
Next: red1 reads §SP1 → build v1 with harvested clips + diagrams, GPU slots as titled placeholders → captures after reboot → v2.
**2026-12-10 late: red1 "will reboot"** (peer sessions on this machine asked to wrap up first). AFTER THE REBOOT, in order: (1) `nvidia-smi` must
show the GPU (no "version mismatch"); (2) `/tmp` may be wiped — recreate the worktree from the pushed branch `film/shoulders-of-giants`
(`git worktree add /tmp/wt-film6-giants film/shoulders-of-giants`) and the bim-ootb sandbox per memory `reference_bim_ootb_sandbox.md`;
(3) captures §CAP C1–C5 (C2 logs the first `§LOAD_TO_INTERACTIVE` for Hospital); (4) verify G0 (Newton) and B7 (Orlicky 1975) on source pages;
(5) re-check §LIM L3 (which phone-boot figure is current); (6) build v1 per PLAYBOOK D — copy `scripts/film_cutting_bloat/` to
`scripts/film_shoulders_giants/`, diagrams L1–L5 + D0 THE CLIMB, harvested clips §HARVEST.

## The asks (red1, 2026-12-10, verbatim)
> "Try and harvest for ready snips in done films. The main crucial eventful story is to study how the IFC spatial data is arranged in SQLite,
> showing any novelty in our approach to ensure fast loading, corelation with WASM, kernel oplog for fast free ops such as history, TM, film
> preview, section cut, Clash/Find navigation etc. Use GPU to get some snapshot or clip where needed."
> "ALso reconfirm if any prior IFC art by other BIM projects"
> "Do present the comparitive art with others in the most high quality documentary as can be, to spur rigoruos innovative spirit. Humbly it is
> not our work entirely but standing on the shoulders of giants and extrapolating around certain core ideas ie PWA and WASM"

## §TRUTH — corrections the study forced (read before writing any line)
1. **Not everything runs on the signed op-log.** `kernel_ops` (same SQLite file, SHA-256 chain + ECDSA P-256) carries edits: history/undo/branches
   and SECTION_CUT (`viewer/section_cut.js:805` commitOp). **Time Machine** writes its own schedule tables — "schedule-table writes never go
   through it" (`viewer/schedule_author.js:3635`). **Film preview (CPE)** — "recordEvent is the read-only channel, so this never touches
   kernel_ops" (`viewer/cinema_path_editor.js:1301`); **Find history** likewise (`viewer/nf_ui_history.js:369-376`). **Clash** builds an R-tree
   in the tab from `element_transforms` (`viewer/measure.js:112-124`). The true line: *one SQLite file, three kinds of record — the signed log for
   edits, tables for the schedule, read-only view logs for looking around — all local, no server.* (verified in bim-ootb origin/main 2026-12-10)
2. **HTTP range streaming is bundled (sql.js-httpvfs) but not switched on**: no assignment of `_useRangeStream`/`_rangeDb` on origin/main
   (grep 2026-12-10). Never claim it live.
3. **Hospital cold load: MEASURED by C2 on 2026-12-10** (see C2 RESULT under §CAP): meta 1.7 s, boxes 9.7 s, every mesh 25.7 s, tab busy while
   meshes stream. Voice only those, with their conditions (one laptop GPU, local static server, cold cache).
4. The project's own docs: "No single technique here is novel in isolation" (`docs/MigrateComparisonPaper.md` L602); `BrowserScaleBenchmark.md`
   §PRIOR_ART forbids "first", "only", "no one has attempted". `docs/AboutMore` says "No existing project combines them…" with no survey — NOT
   repeated in this film (flagged to red1).

## Sources — the giants (prior art, one search pass 2026-12-10; URL opened unless marked)
| row | who · what | year (source) | the film says |
|---|---|---|---|
| G0 | Isaac Newton, letter to Robert Hooke: "If I have seen further it is by standing on the shoulders of Giants" (image from Bernard of Chartres, via John of Salisbury, *Metalogicon*, 1159) | 5 Feb 1675/6 — **TO VERIFY on a primary/S2 page before the build** (Historical Society of Pennsylvania holds the letter) | opener |
| G1 | BIMserver (Beetz et al.): an IFC model server with per-object revisions, BerkeleyDB | 2010/2011 (search snippets, papers not opened → S2-) | "the building lived on a server" |
| G2 | BIMRL (Solihin et al.): IFC into a simplified relational star schema (Oracle Spatial), for rule checking | 2017 (snippet; repo `github.com/jdimyadi/BIMRL-DBETL` opened, no dates) | "in a relational database" |
| G3 | buildingSMART forum "IFC SQLite support" (an experimental SQLite form listed); ifcSQL (bsbock, MS SQL Server) | 4 Oct 2019 / 20 Jun 2019 (forums.buildingsmart.org threads 1883, 1524) | "the standard's own people asked for SQLite" |
| G4 | Ink & Switch, "Local-first software" (Kleppmann, Wiggins, van Hardenberg, McGranaghan): seven ideals, the network optional | Apr 2019 (inkandswitch.com/essay/local-first) | the umbrella idea |
| G5 | phiresky, sql.js-httpvfs: SQLite compiled to WASM reads a database from static hosting by HTTP Range requests | 17 Apr 2021 (his blog post) — we bundle it (Apache-2.0, `viewer/THIRD_PARTY_NOTICES`) | "a database with no server, over plain web hosting" |
| G6 | Dion Moult, IfcOpenShell: "Experimental support for storage of IFC in MySQL and SQLite"; "The BlenderBIM Add-on now supports loading IFCSQLite files!" | **2023-06-09 / 2023-06-26 — verified in git** (`~/IfcOpenShell` log, author Dion Moult); OSArch thread 1535 | "IFC in SQLite, done, in the open" |
| G7 | Bonsai IfcGit (+ Bruno Postle's ifcmerge): git history, branches and 3-way merge for IFC | Mar 2023 (OSArch post) / ifcmerge © 2022 (README) | "history and branches for buildings" |
| G8 | web-ifc / IFC.js / That Open Company: IFC parsed in the browser by C++ compiled to WASM; the compact Fragments format | year not found in the pages opened | "IFC in the browser, through WASM" — and our extractor is built ON web-ifc |
| G9 | xeokit (Creoox): IFC → XKT compact binary for fast browser viewing | year not found | "fast browser BIM" |
| G10 | Bentley iTwin iModel: "a standard SQLite file" with geometry; changesets chained by a hash of parent + content; local briefcases | year not found (itwinjs.org briefcases / imodelsfordevelopers) | the closest relative: a BIM model that IS a SQLite file with a chained history — hub-centred |
| G11 | Autodesk APS: model property metadata in a downloadable SQLite file | blog 10 Aug 2020 (aps.autodesk.com) | "even the giants keep metadata in SQLite" |
| G12 | Speckle: a local SQLite object cache (SQLiteTransport) | year not found | (optional) |
| G13 | PWA + WASM building blocks: the film-4 timeline `p_pwa_timeline.mp4` (W3C WebAssembly Rec 2019, Service Worker/PWA 2015, IndexedDB, SQLite-WASM 2022-11-16, Web Crypto…) | rows T1–T5/A6/A6b of `prompts/FILM_HOLY_GRAIL.md` §C1 | the two core ideas red1 names |
| R1 | **red1's own prior art**: fork `github.com/red1oon/IfcOpenShell`, branch `feature/IFC4_DB` — first commit **2025-10-21** "Add Federation module - multi-model spatial indexing" (SQLite R-tree federated queries `spatial_index.py`), DB-driven clash prefilter (2025-10-21..24), IFC4 extraction 48,428 elements (2025-10-26), FTS5 search (2025-11-09), distance LOD (2026-04-11) | verified in git 2026-12-10 | "I walked in on 21 October 2025" |
| R2 | Spatial Compilation paper, priority date 2026-03-30 (commit 28634f9): BOM decomposition + recompilation, "zero positional drift across 1,653 element pairs … worst-case 0.002 mm" | `docs/SpatialCompilationPaper.md` L12-19, L50 (its claim; it does not cite IfcSQL/BIMRL/phiresky — note, not voiced) | the compile step |

## Sources — ours, measured (verified 2026-12-10 unless dated)
| row | fact | source |
|---|---|---|
| O1 | One extractor core (JS, on web-ifc WASM) runs in Node AND in the browser tab ("same as browser Drop IFC save") | `scripts/ifc_extract_core.js` header L1-3; `scripts/extractIFC2DB.js:2-12` |
| O2 | Layout: `elements_meta` (guid PK, class, name, storey, discipline, material) · `element_transforms` (centre, rotation, bbox) · `element_instances` (guid → geometry_hash) · `component_geometries` (geometry_hash PK, vertices BLOB, faces BLOB) · `spatial_structure` (site/building/storey/space tree, parent_guid) · `rel_contained_in_space` · 4D `schedules/tasks/task_elements/task_sequences`; the IFC GlobalId is the key everywhere | `sqlite3 deploy/buildings/Duplex_extracted.db .schema` |
| O3 | Geometry hashed at extraction (FNV-1a over centred vertices + indices); vertices stored centred, placement in the transform; viewer draws `THREE.InstancedMesh` per shared shape | `ifc_extract_core.js` ~L60-70, ~L480-490; `viewer/streaming.js:567, 3032` |
| O4 | **Hospital: 63,182 placed elements share 20,609 meshes (3.1×)** | sqlite3 on `deploy/buildings/Hospital_extracted.db`, 2026-12-10 |
| O5 | **Hospital file 262.7 MB, of which 228 MB is geometry (87 %); meta.db 22.4 MB; positions.bin 1.5 MB (24 bytes/element: centre + box)** | `ls -la` + sqlite3 sum(length) 2026-12-10; `scripts/split_db.sh` L53-68 |
| O6 | Load order: positions.bin (every box at once) → meta.db (panels, queries, 4D/5D/clash ready) → geo.db (meshes, nearest first) | `viewer/streaming.js:3731` (§S260b), L484; `deploy/OCI_UPLOAD.md` |
| O7 | Scale, measured: Civil Works road + bridge (NEVER say "JELAPANG" on screen) 10,413 elements, 22.0 M vertices, 8.5 M triangles, load to COMPLETE 36.5 s headless on an RTX 4060 laptop; heap ≈ 0.173 GB per million vertices (r = 0.997, 3 buildings, indicative) | `docs/BrowserScaleBenchmark.md` L50-52, L108-109 (2026-10-06) |
| O8 | `kernel_ops` table in the same SQLite file: SHA-256 chained, ECDSA P-256 signed (non-extractable key); undo flips `undone`, nothing deleted | `erp/kernel_ops.js:11-33`, `erp/erp_signer.js:1-10`, `viewer/universal_history.js:332` |
| O9 | Clash broad phase: an R-tree built in the tab, 122,330 rows in 2,288 ms (one model) | `prompts/CPE_4D_PERF_MEM_FINDINGS.md` ~L698 (2026-09-15) |
| O10 | Phone: "Longest freeze after the model arrives: 5.6 s → 0.6 s" (phone profile, headless) | `scripts/film_phone_fast/logs/rc4/cues.tsv:2` (in `/tmp/wt-2d-film-bc`) — re-read before use |

## §SP1 — SPINE (lineage first, then ours, then the honest line)
0. **Opener** — Newton 1675/6 quote card (G0). F voices it.
1. **Title** — *On the Shoulders of Giants* · "how a building fits in a browser tab". M: "None of this is ours alone."
2. **The problem** — a hospital is 63,182 things (O4); for decades a building like that lived on a server (G1).
3. **THE GIANTS, one card each, year chips, respect** (G1 → G11 in time order): server (2010) → relational (2017) → the standard asks for SQLite
   (2019) → local-first (2019) → SQLite over plain hosting (2021) → IFC in SQLite, in the open (2023) → history for IFC (2023) → IFC in the
   browser, WASM (web-ifc) → the closest relative: a BIM model that is a SQLite file with a chained history (iModel). Each card: what they solved,
   in their words where a page gives them.
4. **The two core ideas** — PWA + WASM: the film-4 timeline (G13), voiced as the ground everything stands on.
5. **I walked in** — 21 Oct 2025, the fork's SQLite R-tree federation (R1); 30 Mar 2026 the Spatial Compilation paper (R2).
6. **What we extended — the layout** (diagram L1): IFC → one extractor in the tab (O1) → the tables (O2), GlobalId everywhere.
7. **One mesh, many places** (diagram L2): 63,182 → 20,609, 3.1× (O3, O4).
8. **Where the bytes are, and the load order** (diagram L3 + harvested phone clip H1): 87 % geometry; 1.5 MB of boxes first (O5, O6, O10).
9. **WASM and memory** — the scale card (O7); then capture C2 (Hospital load, the first `§LOAD_TO_INTERACTIVE`).
10. **One file, three kinds of record** (diagram L4, §TRUTH 1): signed log for edits · schedule tables · read-only view logs.
11. **Free and local, shown** — harvested: clash cards (H2), Time Machine (H3), "go there" to an element (H4), red1's own voice over a bake (H5);
    captured: history scroller on a building (C3), section cut today (C4), Find → jump (C5).
12. **The comparison card** — matrix: rows = G-players + ours; columns = SQL store · in the browser · WASM · range reads · shared meshes ·
    history log · signed · no server. Cells Y/P/N/? ONLY from the rows above ("?" where the search found nothing — said so on screen).
13. **What is not new / what might be different** — blunt list, then "no equal found in one search pass — not proof of absence" (§TRUTH 4).
14. **Not proven** — Hospital load (until C2), range streaming off, phone limit unverified.
15. **Close** — back to Newton: "If we see further, it is because of them. Now it is your turn." (R, red1's spirit: spur rigorous innovation)
16. Credits — every giant named again, with year.

## §HARVEST — clips from done films (inventory 2026-12-10; each cut is re-checked by `§CUT_ASR` + a frame before use)
| id | file | range | what | caveat |
|---|---|---|---|---|
| H1 | `~/Videos/Phone_fast_FILM-M1_EN_rc4.mp4` | 6.80–9.30 (+9.30–14.50) | phone: "5.6 s → 0.6 s", panels open | phone profile, headless — keep the on-screen label |
| H2 | `~/Downloads/Hospital_FULL_HIRES.mp4` | ~126–129, 158–164 | clash cards "270 mesh-true clashes", "38 Fire Protection" | silent; start after the labour counter (~126 s) |
| H3 | `~/Videos/4D.mp4` | 14–19, 48–54 | Time Machine editor, what-if | crop the browser tab strip (a messaging tab is visible) |
| H4 | `~/Videos/Site_work_clash_reply_EN_rc2.mp4` | 35.73–43.03 | open at the clash, route from the entrance | relay mocked (say so); check names on screen |
| H5 | `~/Videos/HospitalNarrative.mp4` | 169.90–187.10 | red1's own voice: "very fast, very quick, on the fly, air gap…" | raw speech, caption it |
| H6 | `~/Videos/film_assets/holy_grail/p_pwa_timeline.mp4` | whole | PWA/WASM timeline | own; reuse as is |
| H7 | `~/Videos/film_assets/holy_grail/p_stack.mp4` / `cutting_bloat/p_servers.mp4` | whole | servers fold into the tab, "IFC → SQLite" chip | own |
| — | NOT USABLE: Monty Python / Jobs clips (third party); `Bake_of_3_projects` (private client name on a card); Jebel films (private) | | | |

## §CAP — new GPU captures (after reboot; headless Chrome, Xvfb + `env -u DBUS_SESSION_BUS_ADDRESS`; nothing beside a live red1 bake)
C1 IFC dropped into the Modeller tab → extraction progress → tables (topic 1 has NO surviving clip) · C2 Hospital cold load from the sandbox
(`http://localhost:8399/viewer/viewer.html?db=/buildings/Hospital_extracted.db`): boxes → panels → meshes, with `§LOAD_TO_INTERACTIVE` logged
(fills §TRUTH 3) · C3 the history scroller over building edits + Undo (no BIM clip exists) · C4 section cut on today's UI · C5 Find → jump to an
element. Each capture logs its `§` lines; the film quotes only those. Fallback without GPU: software rendering for C1/C3/C5 on Duplex only.

**§CAP spec, written before the capture code (2026-12-10, after the reboot).** Builder `scripts/film_shoulders_giants/`; `cap_lib.js` = headless Chromium
on the real GPU (`--use-angle=gl-egl --ignore-gpu-blocklist`, NVIDIA EGL vendor file; logs `§CAP_GPU renderer=` and refuses to record on SwiftShader
unless `CAP_GPU=sw`), CDP screencast (JPEG q92, every frame time-stamped) stitched by ffmpeg into a 24 fps 1344×756 clip, every console `§` line
kept with its time since navigation in `cap_<id>.log`. A capture is done only when its log has the lines it exists for.
**C2 measurement (fills §TRUTH 3).** t = 0 at navigation. Milestones read from the viewer's own lines, none invented: `§DB_META_LOADED` (panels and
queries can run) · `§BBOX_EARLY` (every element's box on screen, the camera moves) · first `§PROGRESSIVE_FLUSH` (first real meshes) ·
`§CONTRACT_CHECK … streamed=N orphans=0` (every mesh in) · `§KERNEL_OP … BUILDING_OPEN` (the open is written to the op log). The capture prints
`§LOAD_TO_INTERACTIVE Hospital meta=… boxes=… first_mesh=… all_meshes=… oplog=…` plus the conditions (local server, cold cache, the GPU, whether
positions.bin was found). Two runs (the probe without recording + the recorded run); the film voices the recorded run and names the conditions.
Issue it proves: whether "a hospital opens in a browser tab, from a static file, in seconds" holds at all, and which part is the slow one.

**C2 RESULT (2026-12-10, `scripts/film_shoulders_giants/logs/cap_c2.log`, recorded run; GPU = RTX 4060 laptop, ANGLE gl-egl; local static server,
cold cache, positions.bin absent so boxes came from meta.db):** `§LOAD_TO_INTERACTIVE Hospital MEASURED meta=1.7s boxes=9.7s first_mesh=10.1s
all_meshes=25.7s oplog=26.0s elements=63065`. Repeat runs: boxes 9.5–9.8 s, all meshes 25.4–26.3 s (5 recorded runs); the unrecorded probe
(`logs/c2_probe_norecord.log`) 12.0 s / 30.5 s. **Honest finding — the tab is busy while meshes stream:** `§C2_QUERY_LAG` a page query asked at 9.82 s
was answered at 15.69 s; `§C2_WHEEL` six zoom steps took 0.60–3.78 s each to be handled (16.2 → 24.5 s); after 25.7 s the orbit is smooth. Before the
boxes, `§DUP_SHELL … ms=6530` (duplicate-shell check over 63,182 elements) is the single longest step. So the film may say: "panels in under two
seconds, every box in about ten, every mesh in about twenty-six — and while the meshes stream the tab answers slowly"; it may NOT say "interactive
in ten seconds". §TRUTH 3 is filled with these numbers. New limit row L7 below.

**C1 / C3 / C4 / C5 RESULTS (2026-12-10, real GPU, clips in `~/Videos/film_assets/shoulders_giants/`, logs in `scripts/film_shoulders_giants/logs/`):**
- **C1** `c1.mp4` (47 s) — the landing's Buildings/IFC hub (`index.html` openHub → `#m-import-zone`), `Hospital 2.0.ifc` 236,603,314 bytes dropped:
  `§IMPORT_SAVED … elements=40086 split=true` **22.2 s after the drop**; `§DB_SPLIT elements=39853 meta=23.3MB geo=203.1MB`; `§IMPORT_DISC MEP=17835
  STR=9642 ARC=9591 ELEC=1349 ACMV=1058 PLB=378`; auto-open → boxes 6.5 s, every mesh 19.3 s after opening (`§CONTRACT_CHECK … streamed=39717
  orphans=0`). ⚠ This IFC gives **40,086** elements; `Hospital_extracted.db` (C2, O4) has **63,182** — two different extractions of the Hospital; never
  mix the two counts on one card. Third-party sample names on the hub cards are the public manifest's own (no private client set).
- **C3** `c3.mp4` (18 s, Duplex) — zoom 4, Plan Grid on, long-press + drag grid line 3 (`§GRID_DRAG start (long-press) label=3 … pos=2.512`) →
  `§KERNEL_OP committed id=4 … type=GRID_MOVE` from 2.512 m to 4.5 m with its furniture cascade inside the op; history bar `dots=2`; Undo →
  `§KERNEL_OP undo id=4 type=GRID_MOVE`, `§GRID_REPLAY_CASCADE elements=81 direction=-1`, `§HIST_UNDO idx=1→0 label="Grid 3 move"`; kernel_ops row 4
  `undone 0 → 1`, row kept → `§C3_VERDICT PROVEN`. ⚠ the on-screen status says "61 elements cascaded", the replay line says 81 — unreconciled, so the
  film voices NO cascade count, only "one signed row; undo flips it, nothing deleted".
- **C4** `c45.mp4` 30–47 s — Section Cut tool, Y swept 90.5 → 11.7 m then X 150.9 → 0.0 m (`§C4_SWEEP`, `§SECTION ON axis=…`). The ⊕ bookmark is a
  localStorage tick (`viewer.html` addScissorsBookmark), not an op: `§C45_OPLOG BUILDING_OPEN=1` — consistent with §TRUTH 1 (a cut is a view).
- **C5** `c45.mp4` 49–56 s — Find "Plug Valve" → 4 results → first clicked → `§NAV_FIND_SELECT idx=0 guid=0LZrWit2P1XA7KfgqkyOxO
  flyTo=(27.1,12.4,-27.2)`; info panel shows class, storey, a price and the ERP link. Op log unchanged (a look, not an edit).

**Steps 4–5 done (2026-12-10).** **G0** — HSP facsimile page refused the fetch (403), so the original is NOT verified first-hand; Wikiquote (S2) gives
"If I have seen further it is by standing on ye sholders of Giants", letter to Robert Hooke dated **5 Feb 1675 Old Style = 15 Feb 1676 by today's
calendar** (Wikiquote itself is inconsistent on the label); Bernard of Chartres via John of Salisbury confirmed, but the **1159 / Metalogicon date is
unverified** → the card says "1676 · Isaac Newton, letter to Robert Hooke" and "an older image, Bernard of Chartres (12th century)", source
"as given on Wikiquote"; no 1159 on screen. **B7** — Orlicky, *Material Requirements Planning: The New Way of Life in Production and Inventory
Management*, McGraw-Hill, 1975: confirmed on two Wikipedia pages (S2, no catalogue) → voice "1975, Joseph Orlicky". **L3** — `MOBILE_PERF.md` L6
and the WO-6 row carry a witness (`§W-PHONE-AXE … verdict=PASS`, bim-ootb #3526): phone boot **9.78 → 4.89 MB**; the 3.90 MB on L19 cites a WO-10
"report" whose row is still OPEN and has no § line → voice 4.89 MB only.

## More asks (red1, 2026-12-10, verbatim)
> "also present any limitations and our notes and resolutions" · "Able to animate a dwarf climbing a giant arm and shoulders while lining out each tech"

## §LIM — limitations, our notes and resolutions (a card pair: "what bit us" → "what we did" → "still open"; every row re-read at build time)
| row | limit (our own note) | resolution | still open | source |
|---|---|---|---|---|
| L1 | memory, not drawing, is the wall: heap ≈ 0.17 GB per million vertices; Civil Works peaks 3.4–3.8 GB | DLOD (frustum cull), the meta/geo split, §MESH_SLIM 661 → 396 MB, a roof layer 10.1 s → 33 ms | DLOD saves draws, frees no memory; streaming by station = the growth path | `docs/BrowserScaleBenchmark.md` L49-63, L108-109 (2026-10-06); `CLAUDE.md` §PERF BUDGET |
| L2 | sql.js holds the whole DB in memory | split: boxes (1.5 MB) → meta (22 MB) → geometry, nearest first | HTTP range reads bundled but not switched on (§TRUTH 2) | O5, O6 |
| L3 | phones: boot JavaScript too heavy | 9.78 MB → 4.89 MB (2026-11-28) [another line of the same file says 3.90 MB — RE-VERIFY which is current] | target ≤ 3 MB not met; phone tab limit (~0.6 GB) unverified | `prompts/MOBILE_PERF.md` L19, L85 |
| L4 | first-bake speed: "ours is faster" is FALSE for a first bake | the claim is limited to the interactive viewer after load and re-use | Hospital load-to-interactive unmeasured until C2 | `prompts/FILM_VS_AI_SLOP.md` §SPEED L40-43 |
| L5 | openings carried as "ghosts" (metadata + transform, no mesh) | saves geometry | — (a design note, voiced only if it fits) | `ifc_extract_core.js` L491-497 (2026-08-03) |
| L6 | the schedule and the view logs are not on the signed log | by design: the signed log is for edits; schedule tables + read-only view logs keep looking around free | a signed schedule history is not built | §TRUTH 1 |
| L7 | while 63,065 meshes stream the tab answers slowly: a page query 5.9 s, zoom steps 0.6–3.8 s; a 6.5 s duplicate-shell check runs before the boxes | boxes and panels first, so the building is visible at ~10 s | streaming off the main thread / in smaller slices not built | C2 RESULT (`cap_c2.log`, 2026-12-10) |
Voice rule: each limit is said in one sentence, then its resolution, then "still open" — no softening.

## §D0 — THE CLIMB (the film's visual thread; `diagrams.py` job `climb`, drawn shapes only, original art)
A giant in profile (flat polygons, warm stone tone), one arm angled down like a ramp, the shoulder a ledge, the head looking out to a far horizon.
A small figure (a dwarf with a lantern) climbs from the hand up the forearm, the elbow, the upper arm, to the shoulder. Along the arm sit
HANDHOLDS, one per giant in time order (G1 2010 BIMserver · G2 2017 BIMRL · G3 2019 buildingSMART SQLite · G4 2019 local-first · G5 2021
SQLite over HTTP · G6 2023 IFC in SQLite · G7 2023 IfcGit · G8 web-ifc / WASM · G13 PWA + WASM · G10 iModel); each handhold lights up with a
plaque (year · name · what it solved, ≤ 6 words) on the word the voice names it (`at(card, turn, word)`), and the climber steps onto it.
Shown three times: (1) the lineage section — the full climb, one plaque per giant card or as one long card; (2) "I walked in" — the climber
reaches the shoulder, plaque "21 Oct 2025 · red1's fork"; (3) the close — the climber on the shoulder, lantern raised, the horizon lit:
"If we see further…". Witness: every plaque `§DIAG_SYNC heard`, `§PANEL_OVERFLOW` none, plaques never overlap (`§DIAG_TEXT_OVERLAP` none).

## More asks (red1, 2026-12-10, verbatim)
> "also the core structure of how Modelling work with the BOM concept"

## §BOM — how modelling works: the building as a recipe (sources; re-read at build time)
| row | level | fact | source |
|---|---|---|---|
| B1 | R | "A BOM is a recipe: one parent, N children, each with a quantity. Each child can itself be a BOM — building → floor → room → furniture → leaf, recursively. Each level is atomic and self-contained." Three concerns never merge: WHAT (orders, categories, products) · HOW (BOMs, attribute sets, validation) · WHERE (the output DB for 4D–8D) | `CLAUDE.md` §BOM PRINCIPLE |
| B2 | S | a real building (IFC) is "decomposed into a hierarchical Bill of Materials (BOM) with spatial tack offsets", "compiled back into 3D geometry through deterministic arithmetic", and "verified per-element against the original, with identity tracing through IFC GloballyUniqueId"; claim: zero positional drift, 1,653 element pairs, worst case 0.002 mm | `docs/SpatialCompilationPaper.md` L50, L62, L66 (priority 2026-03-30) |
| B3 | S | manufacturing BOMs (SAP, iDempiere M_BOM / M_BOM_Line) are "quantitative (how many of each part) but not spatial (where each part goes)"; the contribution = "adding spatial tack offsets to the BOM convention" | same, L106-108 |
| B4 | S | the closest relative the paper itself names: URDF (robots) — "links and joints with parent-child transforms", forward kinematics accumulating transforms | same, L88 |
| B5 | R | the Modeller's job (red1, 2026-09-27): "leave fine detail creative authoring to those models that users are familiar with but to bring to us to assemble and hand off all the rest" · "we take any object and mould it further" | memory `project_modeller_assemble_handoff_strategy.md`; `docs/RED_PILL.md` §1 |
| B6 | S | Modeller geometry = "a deterministic fold over a signed operation log" (defensive publication 2026-06-18) + a typed dependency graph over real IFC relations that gates every edit's cascade (2026-07-13) — "lets the Modeller open a complete, real, production IFC and safely edit part of it" | `docs/ModellerKernelFold.md` header |
| B7 | S2 | the giants of the BOM: Material Requirements Planning (Joseph Orlicky, *Material Requirements Planning*, 1975) — TO VERIFY on a source page; Compiere / iDempiere M_BOM (Jörg Janke → iDempiere) — the paper cites [14] | to verify before voicing B7's year |
**Beat placement (§SP1 6b, after "what we extended — the layout"):** THE RECIPE. Diagram L5: the building card unfolds into a recursive tree —
building → storey → room → furniture → leaf — each node a chip "parent · children × qty · tack offset"; the giants' handholds on the climb add
B7 (MRP 1975, M_BOM) and B4 (URDF). Then recompile: every element flies back to its place, a counter "1,653 pairs · worst 0.002 mm" (the paper's
claim, labelled so). Then the Modeller: a user's edit becomes one row on the signed log and the geometry is re-folded from it (B6); "authoring
stays in the tools people know — we assemble and hand off" (B5). Honest line: the paper's own words "not spatial" are what it adds; the
tree-of-transforms idea is URDF's, credited on screen.

## §SCRIPT v1 — the cue sheet, spec before code (2026-12-10, after the captures)
Builder `scripts/film_shoulders_giants/` (film 5's train/voice/voice_asr/film_asr unchanged; `measure.sh` → `measure.log` = the ONE log every number is
read from, `figures.py` parses it; `gen_cues.py` writes `cues_v1.json`; `diagrams.py` draws the pictures, events on the heard word). Assets
`~/Videos/film_assets/shoulders_giants/`. F asks, M = red1. Twenty cards, ~6–7 min. Numbers in brackets come from `measure.log`, never typed.
| # | kicker · headline | picture | voice (rows) |
|---|---|---|---|
| 0 | 1676 · ISAAC NEWTON · to Robert Hooke | `p_quote` drawn quote | F: Newton to Hooke, "if I have seen further…" (G0, S2 Wikiquote) |
| 1 | title · On the Shoulders of Giants | `p_title` the giant + the small climber | M: none of this is ours alone; how a building fits in a tab (R) |
| 2 | A HOSPITAL · [elements] things | `c2.mp4` orbit tail | F: how big is a building? M: [elements] things; for decades on a server (O4, G1) |
| 3 | THE GIANTS I · the database years | `p_climb1` handholds G1–G4 light on their words | M: BIMserver 2010 · BIMRL 2017 · buildingSMART forum asks for SQLite 2019 · local-first 2019 (G1–G4) |
| 4 | THE GIANTS II · the browser years | `p_climb2` handholds G5–G10 | M: SQLite over plain hosting 2021 · IFC in SQLite 2023 · IfcGit 2023 · web-ifc in WASM · iModel = a SQLite file with a chained history (G5–G8, G10) |
| 5 | THE GROUND · PWA + WASM | `p_pwa_timeline.mp4` (film 4, own, rows T1–T5/A6) | M: the two web ideas under everything (G13); no years voiced |
| 6 | 21 OCT 2025 · I walked in | `p_walkin` the climber reaches the shoulder | M: the fork, SQLite R-tree federation; 30 Mar 2026 the paper (R1, R2) |
| 7 | MEASURED TODAY · IFC into the tab | `c1.mp4` drop → saved → opened | M: one extractor, Node and tab, on web-ifc; [ifc_mb] MB file → SQLite in [c1_saved] s on a laptop; this file = [c1_elements] elements (O1, C1) |
| 8 | THE LAYOUT · GlobalId everywhere | `p_layout` the tables | M: what / where / which shape / the shapes once (O2) |
| 9 | ONE SHAPE, MANY PLACES | `p_mesh` [elements] → [shapes] | M: hashed at extraction; [elements] things share [shapes] shapes, about [ratio] times fewer (O3, O4) |
| 10 | WHERE THE BYTES ARE · small first | `p_bytes` bar + load order | M: [geo_mb] of [file_mb] MB is shape; boxes + panels first, shapes nearest first (O5, O6) |
| 11 | MEASURED TODAY · opening the hospital | `c2.mp4` from 0 | M: panels [meta] s, boxes [boxes] s, every mesh [all] s; F: and while it loads? M: the tab answers slowly — ours to fix (C2, L7) |
| 12 | ONE FILE · three kinds of record | `p_records` | M: signed log for edits (SHA-256 chain, ECDSA P-256) · schedule tables · read-only view log (§TRUTH 1, O8) |
| 13 | AN EDIT · and its undo | `c3.mp4` | M: drag a grid line, furniture follows, one signed row; undo marks it, deletes nothing (C3) |
| 14 | LOOKING AROUND · section cut | `c45.mp4` from the cut | M: a section is a view, not an edit; a query in the tab (C4) |
| 15 | FIND · one valve among [elements] | `c45.mp4` from Find | M: [c5_hits] valves found, fly to one (C5) |
| 16 | THE RECIPE · a building as a bill of materials | `p_recipe` tree + "the paper's claim" chip | M: BOM parent/children/qty + tack offset; F: whose idea? M: Orlicky 1975, URDF; we added the place (B1–B4, B7) |
| 17 | SIDE BY SIDE · what others did first | `p_matrix` Y/P/N/? from rows only | M: almost every column done before; range reads phiresky's, ours off; no equal found in one pass ≠ none (§TRUTH 2, 4) |
| 18 | WHAT BIT US · and what is open | `p_limits` 4 rows | M: memory wall (L1) · phones [boot] MB, target 3 (L3) · tab busy while streaming (L7) · range reads off (L2) |
| 19 | close · If we see further | `p_close` lantern on the shoulder | M: "If we see further, it is because of them. Now it is your turn." (R) |
| 20 | CREDITS | text | — |
Matrix cells (card 17), from the rows ONLY — columns: database file · in the browser · WASM · range reads · shared meshes · history log · signed · no server:
BIMserver Y(BerkeleyDB) ? ? ? ? Y N(a server) · BIMRL Y(Oracle) ? ? ? ? ? ? N · IfcOpenShell SQLite Y ? ? ? ? ? ? ? · IfcGit ? ? ? ? ? Y ? ? ·
web-ifc ? Y Y ? ? ? ? ? · iModel Y ? ? ? ? Y(hash chain) ? P(hub) · sql.js-httpvfs Y Y Y Y ? ? ? Y · ours Y Y Y N(bundled, off) Y Y Y Y.
"?" printed on screen as "not found in one search pass". Witnesses = PLAYBOOK D 7.

## §V1 RESULT (2026-12-10) — `~/Videos/On_The_Shoulders_Of_Giants_EN_v1_2026-12-10.mp4`, 401.7 s, −16.9 LUFS, 21 cards (§SCRIPT v1)
Witnesses (logs in `scripts/film_shoulders_giants/logs/`): `§CHK_DECODE errors=0` · `§CHK_BLACK none` · one silence > 2 s, starting 1.56 s before the
credits and running into them (allowed) · `§CHK_T_EQ_D all video cards t == D` · diagrams: 13 rendered, 57+ anchors all `heard`, 0 ESTIMATED,
`§PANEL_OVERFLOW none` ×13, `§DIAG_TEXT_OVERLAP` none · per-turn voice ASR reworded 6 lines ("placed"→"place", "his code"→"as code", "phiresky's"→
"fiery skies", "a tack offset"→"attack offset", "one SQLite"→"1S. Q.") · `§FILM_ASR_SUMMARY 21/21` key phrases inside their slots · contact sheet
(one frame per card) checked by me. Fixes made during the build: BIMserver's "yes" was under *signed* instead of *history log* (matrix, fixed before
render); recipe tree quantities were invented (× 6, × 12…) → "× n"; the hospital-load card ended at 21.4 s before "every mesh" (25.7 s) → clip
shown at 1.3× and labelled; the edit card started too late to show Undo → ss 6.0; the section card got a line so both sweeps show.
**Known v1 limits (for red1's notes):** the film-4 timeline card's own title says "a whole ERP" (it is that film's clip); the Duplex edit and the
loading hospital are small in frame; harvested clips H1–H5 not used in v1 (captures C1–C5 cover their beats).
