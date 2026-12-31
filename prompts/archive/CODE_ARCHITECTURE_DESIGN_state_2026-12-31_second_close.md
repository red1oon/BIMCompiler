# JASAD: START HERE of 2026-12-31, second close, with the closing train of the third session: moved here word for word 2026-12-31

### ▶ 2026-12-31, second close: START HERE   (the block before it, word for word: `prompts/archive/CODE_ARCHITECTURE_DESIGN_state_2026-12-31_first_close.md`)

**What changed today: JASAD is the ONE session** (owner: *"I won't maintain more sessions only yours"*; rules: THE CONDUCTOR RULE below, points 1 to 5). Open with the desk, not with the 854 prompt files:
`node ~/.local/share/bim-lanes/lanes.js page` (every lane, newer work on branches, pull requests, open notes) and `… notes`.

**▶ THE CLOSING TRAIN of 2026-12-31** (owner: *"do the needy ie release instrument if it is needed but plan strategically to reduce time cycles"*). One pass through each slow gate, in this order:
1. **Join:** bim-ootb branch `jasad/train-2026-12-31` (`/tmp/wt-ootb-train`) = `jasad/beta-live-checks` + `feat/ribbon-judge-tabs` + `rvt/door-number-read`, joined; `fix/walk-pipes-route-export` (two known conflicts: `internal/APP_SURFACE.md`, regenerate it; `witness_first_steps_mep.js`, keep both changes)
   and `rvt/one-write-many-moves` when their agents report and are reviewed. The long checks ran early on the joined tree; after the last join only what the gate then lists.
2. **One pull request, one CI run, one merge** for bim-ootb; one for BIMCompiler (`jasad/2026-12-31-third`).
3. **One instrument release, from main, at the close.** It IS needed: the live site names 0.5.3 as the current instrument and only 0.5.2 can be downloaded. If the many-moves write is in, its version becomes 0.5.4 (`Cargo.toml` + `reader_build.json`) and 0.5.3 is never published; if it is not ready, publish 0.5.3 as tagged
   (`gh run rerun 52881520501`). About 15 minutes on GitHub, beside step 4. No agent starts it.
4. **One docs publish, on the owner's yes:** Beta sheet, Contribute, the write-back list (its line on 0.5.3 names the released version by then), one more page mark.

**▶ ORDER for the new session**
1. **Two pushes were left to finish by themselves** (owner: *"push can forget"*): bim-ootb **#4480** (the save move in the editor) and the BIMCompiler pull request of branch `film/jasad-11-12-v2`. Merged? If red, read the failed step.
   After #4480: `git -C ~/bim-ootb merge --ff-only origin/main`, `node devtools/vscode/pack.js --install` there; the owner reloads the window. Film 11 is PUBLIC and shows those commands: first thing.
2. **Publish the docs** (owner, asked for this publish: *"u as admin, handles that"*): the course page and the JASAD Developer Guide with films 10, 11, 12 and §6's three commands. From a docs-only sparse tree of master,
   `DRY_RUN=1` first (recipe: Traps, *CI and merges*); `docs/course/` is on master now, so the old publish trap is gone.
3. **RVT and Modeller, one agent each** (Sonnet, two at most in all). He said no agent there *"until we refresh new session"*: this is that session. Their first jobs are notes on the desk. **Vault releases: sparingly, at a session's end, never by an agent**
   (the tag alone starts a public release; 0.5.3's run 52881520501 is cancelled, its tag is on main, and the Viewer tells 0.5.2 users that theirs is older until it goes out).
4. **Beta, half done** (`BETA_LANE.md`, the two dated §LIVE-CHECKS sections; code on bim-ootb branch `jasad/beta-live-checks`, pushed, NO pull request: the gate and `check --ci` have not run on it). On the live site:
   V3 V5 V6 V7 · M1 to M4 · E1 E2 E4 E5 = PASS; V2 V4 INCONCLUSIVE (the building lacks the data); V1 M5 not judged; M6 FAIL (walked pipes on Duplex, told to Modeller); E3 E6 E7 read FAIL, cause not established. Go on with T2, E7, M5.
   Two questions for the owner: may the Terminal checks use the graphics card when no bake runs? · what is "the released version"?
5. **Films:** 11 (youtu.be/BY282TXJHMw) and 12 (youtu.be/taz7Ec2Jwas) are posted. **Next = 17 "Where is MInvoice here?"**, then 13, 14, 15, 16; specs at the end of `FILM_IMMERSIVE_SOFTWARE.md`.
6. **The documentation sweep** (one agent, reads only, a row per finding; owner: *"Yes"*). Done: both `README`s checked link by link, BIMCompiler's corrected, bim-ootb's three false pointers in #4480. Left there: bim-ootb's *Roadmap*, *History*
   and *Links* sections are long and partly dated: propose a cut to him first. Then the site's menu, 90 pages, page by page. Evidence = the lanes' logs; a missing artifact = a note to its lane (`§DOC-ARTIFACTS`).
7. **`prompts/` upkeep:** ours is done (`JASAD_ROADMAP.md` 446 KB to 215 KB). Next the largest whose lane is quiet: `4D_MODEL_INTEGRITY.md`, `SHEET_FRONT_DOOR.md`, `VOCAB_MESSAGE_CATALOG.md`; then `SQLiteIDEMPIERE.md`.
8. Then roadmap AB3 and AB4 (after some days with the desk) · §CI-NEXT 3, 4, 6, 7 · §J6-NEXT.
9. Carried over from the list of 2026-12-30 (each a letter of `JASAD_ROADMAP.md`, its STATUS first): Y2 promises as rows, and ONE reader shape for "a named thing and its places" before a fourth table · Z1 then Z2, the ERP's writes that no SQL string
   names (the largest hole left in "who writes table X") · a reported count of Modeller functions with a comment above · V2 rows 5, 6 and V4, then lesson 11 · small: W-MANIFEST-ROUNDTRIP C9, R4, R7b, O3, O7b, B5, N0, N1, N3, N4, M2, G2b.

**Built today:** the lane desk (AB1, AB2) · AA1 · films 11 v3 and 12 v2 · `youtube.py` (a film's YouTube text from its cut) · `~/Videos` cleaned: 6.7 GB to 6.0, everything in the Trash, nothing deleted for good.
**Waits for the owner:** may `film_m2_work`, `p2p_work` and three older UAT films in `~/Videos` go to the Trash (2.2 GB)? · keep or drop `Bake_of_3_projects`, `HospitalNarrative`, `4D.mp4`?
**Not explained, watch for it:** in one of four editor runs the save proof ended with no verdict line (terminal: never). Since #4480 the command prints why.
**Nightly:** last run 2026-12-28 21:30Z; it starts only on an idle machine (load under 10, no session for 20 min). Fewer sessions should let it run: read its `heavy:*` results first.
**Machine, measured today:** a software-drawn browser test takes 7 to 9 processors in one `jobq` slot: give every browser run `-p CPUQuota=300%`.

