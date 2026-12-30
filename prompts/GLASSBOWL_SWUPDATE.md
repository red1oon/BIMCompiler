# GLASSBOWL_SWUPDATE.md — "new version ready" toast (SPEC)

# ⚠ DO NOT REMOVE
> **Scope:** End the "please hard-refresh" era. Listen to the service worker's own
> `updatefound` signal and surface a small non-blocking TOAST ("Glassbowl updated — tap to
> refresh"); on tap, the waiting worker takes over and the page reloads ONCE. Applies to BOTH
> `glassbowl.html` (via generator) and `glassbowl_gravity.html` (hand-paste, sync-comment).
> **Pure front-end, no data, no T3, no writes.** Keep the 109 `§GLASSBOWL-WIRING` checks green
> + gen `§GLASSBOWL/§LIFECYCLE/§ORBIT` PASS `hand=0`. READ THE LOG after every run. Honour until DONE.

## The mechanism (why it works — no staleness-guessing needed)
The browser re-fetches `sw.js` on navigation and byte-compares it to the installed copy. Bumping
`CACHE_VERSION` changes a byte → the browser installs the new worker and parks it `waiting`
(old one still controls the tab). `registration.updatefound` + the new worker reaching state
`installed` WHILE `navigator.serviceWorker.controller` exists = "new code available, old showing".
That parked worker IS the signal — we only have to listen and offer the swap.

## Behaviour
1. On register, watch `reg.addEventListener('updatefound')` → the `reg.installing` worker's
   `statechange` → when `state==='installed' && navigator.serviceWorker.controller` → show toast.
2. Toast: a small fixed pill, bottom-centre, non-blocking, dismissible (✕). Tap body = "refresh".
3. On tap: `reg.waiting.postMessage({type:'skipWaiting'})`; `sw.js` `message` handler calls
   `self.skipWaiting()`; page listens once for `controllerchange` → single guarded `location.reload()`.
4. NEVER auto-reload silently (could interrupt a trace/edit) — reload only on the user's tap.
5. Soft, optional: reuse `beep()` (mute-honouring) for a quiet tick when the toast appears.

## sw.js change
Add a `message` handler: `if(e.data && e.data.type==='skipWaiting') self.skipWaiting();`
(The existing `install→skipWaiting` stays; this handles the WAITING worker swap-on-demand.)
Bump `CACHE_VERSION` so the very next deploy actually trips `updatefound` for returning users.

## Witness — W-SWUPDATE (front-end wiring; the real proof is the live byte-diff)
- The page registers the SW and attaches an `updatefound` listener; a toast element (`#swToast`)
  with a refresh action + ✕ exists; tapping it posts `skipWaiting` and guards a single reload
  (a `__reloaded` one-shot so it can't loop). `§SWUPDATE wired=Y toast=1 reload-guard=Y`.
- Test (Playwright, wiring-level): `#swToast` exists in DOM (hidden at rest); a simulated
  "installed+controller" path reveals it; clicking it calls `postMessage` (spy) exactly once and
  sets the reload guard WITHOUT a real navigation in the harness. NAME the issue each check proves.
- Honest note: true cross-version `updatefound` can only be proven by an actual v→v+1 deploy
  (two byte-different `sw.js`). The test proves the WIRING; the live deploy proves the SIGNAL.

## Discipline
- Additive; all 109 prior checks stay green. EXTRACT-only spirit (no invented state).
- Edit `scripts/system_explorer.js` (VIEWER_JS) for glassbowl.html; hand-paste the SAME snippet
  into `build/erp/glassbowl_gravity.html` with the SYNC-POINT comment; edit `build/erp/sw.js`.
- **NO DEPLOY** — regenerate + test GREEN locally; HOLD live push for explicit go.
- Loop: spec-cite → implement → regenerate (`node scripts/system_explorer.js 2>&1 | tee
  build/erp/system_explorer.log`) → extend `deploy/dev/tests/test_glassbowl.js` (check names issue)
  → run GREEN → read §-log.

## §SW_RESUME_CHECK — SPEC (2026-12-12, viewer; owner: "desktop gets auto updated well and working fine, but mobile doesn't gets auto-update. Can it happen in mobile too?")
**Issue.** The viewer's `§SWUPDATE_TOAST` (viewer.html) fires on `controllerchange`, and the browser only re-fetches `sw.js` on a
NAVIGATION (§"The mechanism" above). A phone browser / installed PWA mostly RESUMES a backgrounded tab — no navigation, so no
update check, so no toast: the phone stays on the old build until a real reload. Desktop navigates often, so it "just works".
**Change (viewer.html, the existing SW block):** keep the registration; call `registration.update()` when the page becomes visible
again (`visibilitychange` → `visible`, throttled to once a minute), when the device comes back `online`, and every 30 min while
visible. The new worker installs, `skipWaiting()`s (sw.js already does), `controllerchange` → the EXISTING toast. Still never an
automatic reload (rule 4: a tap reloads). All devices (desktop only gains it). Log: `§SW_UPDATE_CHECK why= waiting= installing=`.
**Witness W-SW-RESUME (headless, Pixel 5 emulation, own static server over the repo):** load viewer.html, get it SW-controlled;
then the server changes `sw.js` by one byte; then the tab is hidden and shown again (a second tab brought to front and back) —
no reload. PASS = `§SW_UPDATE_CHECK why=visible` then `§SWUPDATE_TOAST controllerchange` and the toast element present within 30 s.
WRONG = no toast within 30 s after the resume (expected on main before the change: that is the issue), or a page reload happened.

## §MODELLER — SPEC (2026-12-30; owner: "does Modeller updates itself in the browser?", then "yes" to adding the toast)
**The gap, read from the code that day (`modeller/sw.src.js`, `modeller/modeller.html`):** the Modeller's worker installs a new version by itself (`skipWaiting` on install, `clients.claim` on activate), but the page had no listener, so nobody was told. A tab left open kept its old code with no word. The first load after a release ran the NEW page (a navigation is network-first) with the OLD scripts (a precached file is cache-first, keyed without its `?v=`), while the new version was stored behind it; only the second load was all new. The Viewer and the ERP screens have had the toast since 2026-08-11.
**Rule: the Modeller says when a new version has taken over, and a tap reloads; nothing reloads by itself.** A port of the Viewer's three parts, in the page's own registration script (no new start-up file: the Modeller's start-up bytes are a watched number):
1. `§SWUPDATE_TOAST`: on `controllerchange`, when the page HAD a controller at load, show `#swUpdateToast` ("Update ready — tap to refresh", a close mark). A tap reloads once (`window.__swReloaded`). A page with no controller at load (first visit, or after the site's data was cleared) gets no toast: that change is the first install, not an update (`§SWUPDATE_TOAST skip reason=first-claim`).
2. `§SW_UPDATE_CHECK`: `registration.update()` when the tab becomes visible, when the network returns, and every 30 minutes while visible, at most once a minute: a tab that is resumed, not navigated, still learns of a release.
3. `§BUILD_VERSION`: the controlling worker's `CACHE_VERSION` in one line at load (the worker already answers `GET_PRECACHE`).
- **Work in progress:** the toast never reloads by itself (a drawing may be under the hand). After the tap the page restores the model's saved log as on any load (`Bonsai.oplog.restore()`, modeller.html).
- **Where it sits:** bottom centre, above the history bar.
- **Witness: W-MODELLER-SW-UPDATE** `modeller/tests/witness_sw_update.js` (bim-ootb), the shape of `viewer/tests/witness_sw_resume.js`: its own server that can serve a new `sw.js` mid-run. ISSUE: a Modeller tab was never told of a release, and the first load after one ran a new page with old scripts. Checks: U1 a first visit shows no toast (and says first-claim) · U2 a controlled page, a new build served, the tab hidden and shown: the update check runs, the toast appears, the page did not reload · U3 a tap reloads once and the page is then controlled by the new version (`§BUILD_VERSION` changed) · U4 a controlled page, a new build served, a plain reload (the first load after a release): the toast appears on that load.
- **Not in this step:** the Viewer's and the ERP shells' copies of the toast stay where they are; one shared file for all three is a JASAD move for another day.
