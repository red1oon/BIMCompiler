# ⚠ DO NOT REMOVE — scope: HUD glasses cues (arrow + label) driven by the BIM viewer; SPEC + device survey, nothing built. Read the log after every run.
Siblings (the August 2026 XR lane): `prompts/CPE_WALK_WEBXR_VR.md` (WebXR stub, never run on a headset), `prompts/EXHIBITION_VR_KILLER_DEMO.md` (draw-call budget measured), `prompts/CPE_WALK_WEBXR_FINDPANEL.md`. Talk: bim-ootb `prompts/NLP_GUIDED_CATEGORIES.md`, `prompts/NL_VOICE.md`.

## Owner's words (2026-12-06, verbatim)
- *"I did made some research on 3D googles some months ago ... what u think of ome light meta-googles that the user cand get the BIM model 3D projected in it?"*
- *"I am thinking a simple very lite META glasses which just project arrow direction with certain keyword labels as augmented vision. Not taking over entire vision."*
- *"while the phone continue its present BIM Viewer detail so user selectively confirms at certain checkpoint. Yes make the search"*

## The design (from the owner's words; nothing else assumed)
- **Glasses = a cue, never the model:** an arrow (direction), a distance, and a 1–3 word label (e.g. "→ Clash 3 · 12 m", "↑ Level 2 stair"). The rest of the wearer's vision stays theirs.
- **The phone keeps the full BIM Viewer detail** (as today). At CHECKPOINTS the wearer looks down and confirms there (the element, the clash, the snag) — the glasses never ask for a confirmation.
- **Voice stays the driver** (Talk, single words): "next" → the arrow swings to the next item; "yes" at a checkpoint on the phone.
- **One cue message**, computed by the viewer, sent only when it changes: `{ arrowDeg, distanceM, label, target: {kind, id} }` — arrowDeg = the target's bearing minus the wearer's heading.

## Where each input already exists (to READ, verify at spec-build time — not re-derived)
| input | existing source (bim-ootb) |
|---|---|
| wearer position + heading | the viewer's walk mode (GPS dot, compass, step detection) |
| target position | elements / rooms / clash pairs in the model DB |
| route (not just bearing) | the room graph the Film-Maker (Alt+C) walks |
| label | Talk's short replies (`common/talk/talk_core.js` sentence rules, ≤ 3 words for the HUD) |
| "next" target | the Clash list + "next" (§G18 (8), NOT built yet) or Find's current list |

## Device survey (web search 2026-12-06; vendor / aggregator pages, NOT independently verified — check vendor docs before buying)
| device | display | can OUR app draw on it? | browser path |
|---|---|---|---|
| **Meta Ray-Ban Display** | monocular, ~20° FOV; text, images, lists, buttons | **developer preview** since 2026-05-14: native Wearables Device Access Toolkit (iOS/Android) or **Web Apps (HTML/CSS/JS)**; motion/orientation + phone GPS available; distribution limited (password-protected URLs, ≤ 100 testers), no public store yet | Web Apps = closest to our PWA style |
| **Brilliant Labs Halo** (and Frame) | small display | **fully open source** (design + code on GitHub), official SDKs incl. **Web Bluetooth** (`brilliant-ble`, `brilliant-msg` on npm); vendor price $399 (vendor page) | Chrome/Edge on Android or desktop |
| **Even Realities G1** | green HUD, both lenses | community **Web Bluetooth** TypeScript SDK (`even-g1-web`, zero-dependency, HUD text modes); must not be held by the official app | Chrome/Edge on Android or desktop |
| **Even Realities G2** | HUD | "Even Hub" developer platform (2026-04): web apps loaded by the phone's Even App, relayed over BLE | via the vendor app |
| **Vuzix Z100** | monochrome HUD | public Ultralite SDK; IMU/location NOT exposed to third parties | native |
| **Rokid Glasses** | green micro-LED waveguide | public CXR-L SDK for phone apps | native |
| **MentraOS** | (OS, cross-vendor) | open source, display control via SDK | — |
**Constraint for every Web Bluetooth path:** Chromium on Android or desktop only — **iPhone Safari has no Web Bluetooth** (an iPhone wearer needs a vendor app path).

## Build order (spec first; each with a witness that can FAIL)
1. **The cue on the PHONE first** (no glasses needed): the viewer computes the cue and shows it as a small overlay; witness = for N targets in a real building, arrowDeg / distanceM == independent maths from the positions and a given heading; a mutant with the heading sign flipped FAILS. `§HUD_CUE` log line per change.
2. **One transport, behind one adapter:** `cue → device` (first device chosen by the owner); the phone overlay stays as the fallback and the proof.
3. **A real-device test** — the August lesson: pose / controller questions cannot be settled without hardware; the same holds for HUD placement, latency and readability.

## ⛔ Open for the owner
1. Which device to pilot? Coordinator's suggestion: **Brilliant Labs Halo** (open source, official Web Bluetooth from the browser = no app install, fits the PWA) — or **Meta Ray-Ban Display** if the Meta ecosystem matters more than openness (its Web Apps path suits us, but it is preview-only and distribution-limited).
2. Android-first acceptable (Web Bluetooth)? iPhone needs the vendor-app route.

## Sources
- https://vr.org/articles/meta-ray-ban-display-developer-sdk-2026 · https://www.ghacks.net/2026/05/18/meta-opens-ray-ban-display-glasses-to-third-party-developers-through-wearables-toolkit/ · https://ppc.land/meta-opens-display-glasses-to-developers-with-two-sdk-paths/ · https://www.auganix.org/ar-news-ray-ban-display-developer-preview/
- https://docs.brilliant.xyz/halo/halo-sdk-webbluetooth/ · https://github.com/brilliantlabsAR/brilliant_sdk · https://www.arcompare.com/best/open-source/
- https://github.com/kylemontague/even-g1-web · https://androidguys.com/news/even-realities-even-hub-app-store-for-g2-smart-glasses-launches/ · https://extentos.com/docs/ecosystem/platforms/even-realities
- https://extentos.com/docs/ecosystem/platforms/vuzix · https://mentraglass.com/os · https://github.com/extentos/smart-glasses-ecosystem/ · https://www.hinty.eu/blog/smart-glasses-apps

## FILM "Augmented Display" — plan (owner 2026-12-06, verbatim: *"if this is groundbreaking. mockup the zoom to specs as part of the next film "Augmented Display" and display such side by side to the mobile phone | specs display with the header box 'OFFLINE' mode to showcase this operates air-gapped"*)
**Claim wording (settled project rule):** never "first / groundbreaking"; what is unusual is the COMBINATION — the cue computed from the user's own BIM model, driven by a small spoken vocabulary, the full detail kept on the phone for confirmation, everything offline with no AI model and no server.
**Intro (made):** `~/Videos/film_assets/Talk_intro_worker_to_specs_7s.mp4` (+ `.html` source): the cartoon worker → "Help me!" (voiced, Kokoro am_michael at 2.9 s) → earpiece → zoom into his GOGGLES; the end frame is the dark right lens filling the frame = the specs pane.
**Split screen:** LEFT the phone (the real viewer, portrait) | RIGHT the specs display MOCKUP (a dark see-through pane, green arrow + distance + 1–3 word label, a small "mockup — no device yet" tag). **Header box "OFFLINE"** across the top for the whole take.
**Truth rules:** (1) the arrow/distance/label come from the viewer's OWN computed cue (build step 1 above: the cue on the phone, `§HUD_CUE`, witness vs independent maths) — never drawn by hand; (2) OFFLINE is real: the take cuts the browser's network after the app has loaded (`context.setOffline(true)` + a route that aborts every non-local request) and the film witness FAILS if any request leaves the machine during the take (count logged); (3) Talk words = the live single-word vocabulary; (4) checkpoints are confirmed on the phone, never on the specs.
**Order:** build step 1 (the cue on the phone, with its witness) → a dry take that logs every beat + the network count → the film.

## Step 1 BUILD NOTES (2026-12-06, spec first; bim-ootb `viewer/hud_cue.js`; owner: "Yes, build the phone cue in parallel")
Read before writing code (file:line = bim-ootb `origin/main` ec395bfa).
- **Axes.** The model's world is IFC: X east, Y north, Z up (`viewer/scene.js:522`). Three.js space = `x, y=up, z=-(iy)` with only a translation `A.modelOffset` (`scene.js:523-531`), so a Three direction `d` is IFC `(d.x, -d.z)`. **Model north = IFC +Y** (the project's true-north angle `window._trueNorthAngle`, used by the GPS dot at `walk.js:280`, is NOT applied: the cue is in the model's own frame, like the walk trace's `_walkYaw` = `atan2(d.x,-d.z)` at `walk.js:477`).
- **Heading** = `atan2(d.x, -d.z)` in degrees, clockwise from model north, with `d` = `camera.getWorldDirection`. **Bearing** to the target = `atan2(tx-px, ty-py)` (same convention). **arrowDeg** = bearing − heading, normalised to (−180, 180]; **0 = straight ahead, +90 = to the right, 180 = behind**. **distanceM** = horizontal `hypot(dx,dy)` in metres (the model's unit); the height difference rides along as `dzM` (target − pose, not part of the glasses text).
- **Pose.** Walk mode on (`A.walkModeActive`): the walk's own camera. In walk mode the phone's orientation drives the camera quaternion (`walk.js:131-141`) and the Drive-Thru steps move `camera.position` (`walk.js:518`); the GPS dot only moves the blue dot (`walk.js:296`), and `_walkTraceMark` records the same camera pose (`walk.js:497`). So walk pose = camera position + camera yaw, logged `pose=walk`. Walk off: the orbit camera, same maths, logged `pose=camera`. Looking straight down (horizontal part of `d` < 1e-3) keeps the last heading.
- **Target.** `A.findSelection()` (`nf_panel_search.js:877`) = `{set: Set<guid>, label}`, written by `_updateSelCost` (`nf_highlight_cost.js:508`) for a tapped, spoken (`find_talk.js` `runCategory` → `A.findCategoryTap`, `nf_isolate_drill.js:174`) or listed selection. The centroid = the mean of `element_transforms.center_x/y/z` over the set (SUM/COUNT in chunks of 400 guids, memoised per selection); one element = its own centre. Empty selection → no cue (overlay hidden). `find_talk.js` is NOT touched: the cue reads Find's own getter.
- **Label (≤ 3 words)** = the selection label's own text without its `TAG:` prefix (`STOREY:Level 2` → "Level 2", `ITEM:<name>` → the name's first 3 words), never invented. `target.kind` = the lower-cased tag (`storey`, `item`, `disc`, else `selection`), `target.id` = the single element's guid, else the label text.
- **Change rule.** An interval (200 ms) runs only while the overlay is on; it reads the camera and the selection, calls the pure `cueOf`, and emits only if the target/label changed or arrowDeg moved ≥ 2° (circular) or distanceM moved ≥ 0.5 m since the last emit. An emit paints the DOM once, sets `A.hudCue()`, dispatches `window` event `hudcue` (detail = the cue) and logs `§HUD_CUE`. Nothing is drawn per frame; off = no timer, no DOM, no module bytes.
- **Overlay.** `<div id="hud-cue">` (NOT `.bim-panel`, so §PANEL-AUTOPLACE leaves it): an arrow (SVG, `transform: rotate(arrowDeg)`), the distance text ("12 m") and the label, `pointer-events:none`, top centre. **Off by default; on with `?hud=1`** in the viewer URL (a lazy row `hudcue` is loaded then: 0 boot bytes except the one trigger line). No new spoken word (NL_VOICE Part D owns the vocabulary).
- **Not in step 1:** the route (room graph) and clash targets; the glasses transport; a real-phone compass test.
- **Witnesses.** W-HUD-CUE (node, pure + real HHS centroids via sql.js; mutants: heading sign flipped, degrees/radians mixed, wrap broken) · P-HUD-CUE (real viewer page on HHS, headless software GL: overlay on, a Find category → target == independent-SQL centroid, camera rotated 90° → arrowDeg changes by ≈ 90°, overlay text == `§HUD_CUE`, 0 page errors, a perf line).
