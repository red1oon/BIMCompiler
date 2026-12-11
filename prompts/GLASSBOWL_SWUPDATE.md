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
