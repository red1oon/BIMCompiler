# ⚠ DO NOT REMOVE — Hub page dead offline: root index.html is OUTSIDE the service worker's scope
SCOPE: bim-ootb offline/PWA — make the ROOT Hub (`index.html`) openable offline so a user who
starts offline can still click into their cached buildings. The viewer-side offline engine is
PROVEN WORKING (evidence below) — do NOT rebuild caching, do NOT touch cachedFetch/IDB. This is
a service-worker SCOPE problem only. Read the log after every run. NOT URGENT — parked
2026-07-19 for a dedicated session by user instruction ("not urgent feature for later").

## ▶ THE QUESTION THIS ANSWERS (user, 2026-07-19)
"When a building is cached, clicking it while offline — will it load? I thought it was supposed
to?" Answer: **the click works; opening the Hub to click it does not** (when starting offline).

## ▶ VERIFIED WORKING — do not re-investigate (W-OFFLINE-CACHED-CLICK, localhost Playwright run 2026-07-19)
Phase 1 online full load of Duplex, then `context.setOffline(true)`, then a FRESH page navigation
to the same `viewer/viewer.html?db=…` URL (exactly what a Hub card click's `window.open` does):
- `§PHASE2_OFFLINE_VIEWER loaded=true status="DONE — Ifc2x3_Duplex_Federated 1,119 elements
  (106 instanced groups). 1 building(s) rendered." meshes="77 draw calls"` — full real-mesh load.
- All bytes from cache: `§CACHE_HIT Duplex_extracted.db 14.3MB`, `§CACHE_HIT
  Duplex_positions.bin`, sql.js/THREE from SW precache. Patch fetch failed non-fatally
  (`§PATCH_NONE`) — by design, unpatched fallback.
- Offline-safe split detection confirmed live: `streaming.js` §OFFLINE-GATEWAY-LEAK guard checks
  IndexedDB before any HEAD probe.
- Existing spec `bim-ootb/tests/specs/38-offline-pwa.spec.js` (T_3801–3805) already covers the
  viewer-URL offline reload path.
- Script: session scratchpad `offline_check.js` (2026-07-19 session); rewrite from this file's
  facts if gone — it's ~60 lines.

## ▶ THE GAP (root cause, cited)
- `viewer/viewer.html:1015` → `navigator.serviceWorker.register('sw.js?v=…')` — SW file lives at
  `viewer/sw.js`, so max scope = `viewer/`. Nothing registers any SW at the repo root, and root
  `index.html` is in no precache list.
- Empirical: same offline session, `page.goto(<root index.html>)` →
  `§PHASE3_OFFLINE_HUB FAILED: net::ERR_INTERNET_DISCONNECTED`.
- Consequence: Hub already open when you go offline → clicking a cached building WORKS (opens a
  new controlled `viewer/…` window). Starting offline → Hub won't render → no way to click.
  (`viewer.html` with no `?db=` also resumes `pwa_last_db` — main.js ~L1074 — in-scope, works.)

## ▶ FIX SHAPE (for the pickup session — decide, don't gold-plate)
SW scope is capped at the SW file's directory and GH Pages cannot send `Service-Worker-Allowed`,
so the only real options are:
1. **Root-scoped SW** — move (or mirror as a thin `importScripts` shim) `sw.js` to repo root and
   register it from `index.html`, precaching the Hub shell (index.html + its css/js/sfx). One SW
   governs all. Watch: scope change orphans the old `viewer/` registration — needs a one-time
   unregister/migrate, and CACHE_VERSION discipline stays.
2. **Second tiny root SW** — dedicated `sw_hub.js` at root precaching only the Hub shell;
   `viewer/sw.js` untouched. Smaller blast radius, two versions to bump.
Either way: bump CACHE_VERSION(s), re-run 38-offline-pwa.spec.js, and add the new witness below.

## ▶ SECONDARY FACTS (note in passing, not blockers)
- Partial download ≠ cached: a split building abandoned mid-geo-download (e.g. Terminal at 18%)
  opens offline as "bounding boxes only" — correct degradation, not a bug.
- IDB cache keys = exact fetched URL; Hub always builds the same OCI-absolute URL
  (`index.html` `openBuilding()`), so keys are stable. Don't introduce a different URL form.
- Offline patch behavior: `_applyPendingPatch` fetch fails → unpatched data silently. Fine for
  now; a pickup session MAY additionally precache `patches/*.sql` (SW cacheFirst already stores
  them once fetched online).

## ▶ WITNESS PLAN
- **W-OFFLINE-HUB-SHELL**: setOffline → `page.goto(root index.html)` renders the Hub with
  building cards (title + `§HUB opened` log), no network.
- **W-OFFLINE-HUB-CLICK-E2E**: setOffline → open Hub → click a cached building card → viewer
  reaches DONE with real meshes (reuse W-OFFLINE-CACHED-CLICK's assertions).
- **W-OFFLINE-NO-REGRESSION**: full 38-offline-pwa.spec.js green after the SW change.

## DONE WHEN
Starting fully offline, a user can open the site root, see the Hub, click a previously-loaded
building, and get the full mesh view — witnessed by the three W- entries above; CACHE_VERSION
bumped; live smoke on GH Pages.

## §2026-10-06 FINDING — no localhost bypass in any of the 3 service workers
Found by the dev-toolkit triage, `bim-ootb prompts/DEV_TOOLKIT_NO_AI.md` §7 (2026-10-06). Read from bim-ootb `origin/main` @ fb183ddf. Not fixed — this lane decides.
- Precached files are cache-first everywhere, localhost included: `viewer/sw.js:1200` (`isNetworkFirst`),
  `modeller/sw.js:121`, `erp/sw.js:11`. On `localhost:8000` a dev's save + reload can serve the OLD file
  until `CACHE_VERSION` is bumped — mistaken for "my change didn't work".
- The dev toolkit works around it without app change (launch config with SW bypassed). Whether the SWs
  should get a localhost rule is this lane's call.

## §2026-10-06 FINDING — nobody watches local-storage quota or SQLite integrity
Found by the dev-toolkit triage, `bim-ootb prompts/DEV_TOOLKIT_NO_AI.md` §7 (assigned to this lane as the
local-storage durability owner). Read from bim-ootb `origin/main` @ fb183ddf. Not fixed — this lane decides.
- No `navigator.storage.estimate()` call in app code — big imports can fill storage with no warning.
- No `PRAGMA integrity_check` / `foreign_key_check` in app code — a corrupt or half-patched local DB
  presents as an app bug. The dev toolkit's Health Monitor (T19) will report both; the app-side fix is here.

## §FIRST-VISIT (2026-12-27) — one online visit keeps every file the page loaded
**Issue:** files a page loads BEFORE its service worker takes control, and that are on no precache list, are never stored, so they fail offline after one visit (§2026-12-27 finding on `film/offline-network-off`; on two visits they pass).
**Spec:** `common/sw_backfill.js`, a boot script of `viewer/viewer.html` and `erp/idempiere.html`. Once the worker is ready and controls the page, it posts `KEEP_LOADED` with the URLs of the page's resource-timing entries. Each worker (`viewer/sw.src.js`, `erp/sw.src.js`) stores those it does not hold yet: same origin (or its own CDN list), `.js .mjs .css .json .wasm` only, never `.db`, key = URL without query (as its fetch handler looks them up). It logs `§KEEP_LOADED app= offered= held= stored= failed=`.
No per-module list to maintain; a new module is covered because the page loaded it.
**Not covered:** a file the page never asked for on that visit (a feature never opened). "Make available offline" stays the way to get those on the list. The root Hub stays outside the worker's scope (the gap at the top of this file).
**Witness:** `tests/witness_offline_first_visit.js` (W-OFFLINE-FIRST-VISIT): one visit each, server closed, both reload with `offline_failed=0`. Red on main before the change.
**DONE 2026-12-27, live** (bim-ootb #4421, merged `a4c6c8d3a`, deploy run 52114395184).
`§OFFLINE1_VERDICT PASS` (local, server closed): viewer 38 → 0, erp 8 → 0.
Live (`scripts/film_offline/findings.js`): `§FIND visits=1 app=viewer offline_failed=1` (only the optional `patches/…prebake.json`, 404 online too), `app=erp offline_failed=0`.
Not run: `tests/specs/38-offline-pwa.spec.js`.

## §GUARANTEE (2026-12-27, owner: "a purposeful user decision to go offline or install fully should guarantee that") — Viewer first, ERP next
**Gaps read in code** (bim-ootb a4c6c8d3a): 95 of 385 modules are not on the download list; `activate` deletes the old cache and `install` refills only the light set, so an update drops the large libs, staffage and kept files; no `appinstalled` handler; the building step only logs the name then says "All files cached!"; skips are only logged; "ready" checks `DEFERRED_LIBS` only.
**Spec**
- G1 LIST: `gen_manifest --sw` writes `OFFLINE_SET` `[url, hash8]` into `viewer/sw.js` from the tracked tree: every file the Viewer can serve under `viewer/` and `common/` (not tests, docs, `.db`, workers, dictionaries, `buildings/patches` of other buildings) plus every `modules.json` target outside them. CDN_ASSETS are added by the worker. No hand list. The hashes are part of CACHE_VERSION.
- G2 CHOICE: the button, the browser's install (`appinstalled`) or a start as an installed app records the choice in a cache the version purge does not touch.
- G3 VERIFY BY NAME: every entry is matched in the store; the reply names each missing one. "Ready offline" is shown only when none is missing AND the open building's data is in IndexedDB.
- G4 UPDATE: on a chosen device a new worker fills its full set during `install` (unchanged hashes are copied from the old cache, not downloaded). Any missing file rejects the install: the old worker and its full cache stay. `skipWaiting` only after that.
- G5 RECHECK: each open of a chosen device checks again and repairs when online.
- G6 HONEST LIMITS shown: browser refused persistent storage; online-only features; buildings not chosen. The first visit without the choice stays light (PRECACHE-TRIM, 2026-06-11).
- Deletion: the old download/verify path in `scene.js` (`_cacheAllAssets`, `_verifyCacheWrite`, `_ensureBuildingCached`) and `GET_OFFLINE_STATUS` go.
**One implementation:** `common/offline_set.js` (worker half, `importScripts`). **Witness** `tests/witness_offline_guarantee.js` (W-OFFLINE-GUARANTEE): choose offline and open nothing else; every OFFLINE_SET entry answers with the server closed; after an update of one file the set is still complete and only that file was downloaded; an update with one file failing keeps the old version; a removed entry is named, not "ready".
**Viewer DONE 2026-12-28, live** (bim-ootb #4425, merged `64f709988`, deploy run 52140100701). The worker half is in `common/sw_backfill.js` (not a separate `offline_set.js`: only page-loaded modules can be dependencies).
Local: `§OFFG_VERDICT PASS` (G0 G1 G2 G3 G3b G4a G4b G5), `§IMPACT_GATE ... verdict=PASS`. Live: `§LIVE said=Ready offline: 816 of 816 app files and this building`, network off `files_asked=811 failed=0 ready=true`.
Not tested live: the update cases (G4a/G4b, local only). **OPEN: ERP** has no choice button yet. The pre-existing `38-offline-pwa` / `s284` specs were not run.
**ERP DONE 2026-12-28, live** (bim-ootb #4427, merged `ee90486fc`). `§OFFG` E0-E3 PASS; live `§LIVE said=Ready offline: 842 of 842 app files and your books`, network off `files_asked=840 failed=0 ready=true`. The page half is now one copy in `common/sw_backfill.js`. Not covered: `.db` files other than the books (the ERP worker never serves `.db`).
