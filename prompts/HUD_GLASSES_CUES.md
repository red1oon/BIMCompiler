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
