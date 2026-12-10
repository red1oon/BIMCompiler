# ⚠ DO NOT REMOVE — FILM 4 "FINDING THE HOLY GRAIL OF ERP" — SPEC STUB, 2026-12-10
Scope: plan, then (on red1's go) build the fourth red1 story documentary: WHY the kernel BIM + ERP exists, before the planned film "The Twin"
(SQLite == legacy iDempiere, zero impact on users). Method = `prompts/FILM_VIBE_TO_WITNESS.md` §PLAYBOOK; builder to copy = `scripts/film_vibe_drift/`
(guest captions + ducked voice-over). Every voiced line or on-screen number traces to a source row (S / S2 / R / I). CPU only. Read the build log after
every run — exit code is not evidence. Honour this block until the lane is DONE.

## ▶ RESUME HERE
**STATUS 2026-12-10 (2nd session close): v2 BUILT — `~/Videos/Finding_The_Holy_Grail_EN_v2_2026-12-10.mp4` (4:31, 17 cards), awaiting red1's notes.**
Rebuild: `cd scripts/film_holy_grail && python3 pwa_timeline.py && python3 diagrams.py && python3 cut_clips.py && python3 gen_cues.py &&
~/.local/share/film_narration/venv/bin/python voice.py cues_v1.json ~/.cache/film_holy_grail_work && TRAIN_WORK=~/.cache/film_holy_grail_work
python3 train.py cues_v1.json <out.mp4>` — re-run voice.py after ANY card insert (its index is by card number; v2's first build put voices on the
wrong cards). Result + logs: §V2 at the end. Open: K1 (Kleppmann) not recorded; next film = *The Twin*, built as "Cutting ERP Bloat" → `prompts/FILM_CUTTING_ERP_BLOAT.md`.

## The ask (red1, 2026-12-10, verbatim)
> "Good idea. But let's preempt with the reason we create the Kernel BIM and ERP. Let's brainstorm on some key points first: ERP is complex, bloated
> and expensive due to the needed oversight of mix of experts from code to accounting. Uber removes the need of a fleet of taxis and yet provide
> chartered rides. It extended a core idea of Amazon to do away with much middle stack (find out how and what to pinpoint). So is DHL the first to
> customize from ground up a next day delivery logistics control system. So did IPhone by redoing its firmware. SQlite effectively removes the DB
> server and BIM-OOTB goes all the way with local only to do away with the apps server. Show the progress of concurrent tech fields such as WASM, and
> oplog tamper proof and in browser kernel 0 latency lag. 90% of ops is mostly localised and need to only report to each other once one way. its the
> 10% relaying that needs to be figured out via data relay no different than how email relegate asynch. I will call this the Holy Grail of All
> Database Systems. BIM part also, we onboard it by extracting IFC schema to SQLite too."
> "'Finding the Holy Grail of ERP' can be a quest by anyone and everyone on anything. Perhas a Monty Python Holy Grail clip as opening?"

## Sources found (2026-12-10, search level = S2 until each page is opened and quoted)
| Row | Point | Source | Maps to |
|---|---|---|---|
| A1 | Aggregation Theory (Ben Thompson, 2015): Uber owns the user relationship, no COGS/distribution/transaction marginal costs; "Uber does not own cars; those are supplied by drivers" | stratechery.com/2017/defining-aggregators/ | we own no servers, no DB server; the user's device is the fleet |
| A2 | Amazon Merchant Services: Amazon owns the end user, merchants carry the marginal costs — BUT Thompson also argued Amazon is NOT an aggregator (physical goods) → voice "the same instinct", not "the same theory" | same site (2017 + reply to Tim Wu) | — |
| A3 | ⚠ "DHL first next-day control system": the record points to **FedEx** (overnight hub-and-spoke from 17 Apr 1973; COSMOS computer tracking, 1974 or 1979 — sources disagree). DHL (1969) story to VERIFY: shipping papers flown ahead so cargo clears customs before the ship lands | fedex.com/en-us/about/history.html; DHL primary source not yet found | FedEx = build your own control system; DHL = the small papers travel ahead (the relay) |
| A4 | iPhone, Macworld 9 Jan 2007: Jobs said it runs OS X (TidBITS: "not a stripped-down version"; Pogue: Apple told him "a subset"); Apple controls hardware + software | tidbits.com/2007/01/15/… | a full kernel in the tab, not a thin client; "not three separate devices" line = candidate clip |
| A5 | SQLite: no database server (film 2 used its blessing) | sqlite.org | we drop the app server too |
| A6 | WebAssembly: all major browsers 2017; W3C Recommendation 5 Dec 2019 | w3.org/press-releases/2019/wasm | the kernel runs in the tab |
| A7 | Local-first software (Ink & Switch, Apr 2019; van Hardenberg, Wiggins, Kleppmann, McGranaghan): 7 ideals incl. "the network is optional", apps outlive vendor servers; Wiggins later: the 7 ideals "aren't really a good definition" | inkandswitch.com/local-first/ | prior art to CREDIT, not claim; our twist = ERP+BIM kernel + relay |
| A8 | tamper-proof op log: our own witness `§PQSEAL-S4` "one op changed inside the period without re-sealing breaks the chain: REFUSED" | bim-compiler scripts/film_relay_security/logs_src/pq_witness_seal.log | the books can't be quietly edited |
| A9 | email = store-and-forward relay (SMTP, RFC 821, 1982) | rfc-editor.org (to open) | the 10% travels like mail, one way, async |
| A10 | IFC → SQLite extraction (BIM onboarding) | this repo's pipeline | one store for both halves |
| A11 | 90% local / 10% relayed | R — red1 2026-12-10: *"90/10 is just anedoctal. Need not measure."* → voiced as his rule of thumb, labelled "red1's own estimate" | the relay is for the 10% |
"Holy Grail of All Database Systems" / "Finding the Holy Grail of ERP" = red1's title (R), voiced as his words ("I call it…"), never printed as a fact.

## Clips (candidates)
- **OPENING — Monty Python and the Holy Grail (1975), "The Bridge of Death"** (red1's idea): "What is your quest?" "To seek the Holy Grail." … the
  bridge-keeper undone by a precise question back ("African or European swallow?") = the witness idea in one joke. Candidate upload (not the
  rights-holder): https://www.youtube.com/watch?v=0D7hFHfLEyk (3:19). Captions blocked (HTTP 429) on 2026-12-10 → red1 records the whole scene, the cut
  is found by ASR on his recording (as film 3).
- Jobs, Macworld 2007: "these are not three separate devices" (to locate). *The Founder* (2016): the tennis-court kitchen layout (to locate).

## Decisions (red1, 2026-12-10, verbatim)
- *"HG clip is nice. On DHL or was it Fedex? Whatever to prove that jump requires a reengineering from a holistic concept objective of next day
  delivery, a holy grail that beats the pack"* → **FedEx (A3a) carries the beat; DHL (A3b) dropped.** The point voiced = one goal (next-day) forced
  a whole-system redesign — planes, one hub, and its own computer — that the pack, adding to what they had, could not match. On screen only A3a's
  words: "launched the overnight delivery industry" · "hub and spoke" + "seamless integration of cutting-edge IT systems" · 1973 first night
  (186 packages, 25 cities) · 1979 COSMOS. "Beats the pack" = red1's own words (R), voiced as his, never as a FedEx claim.
- *"Monty Python Clip snipped."* → `~/Videos/simplescreenrecorder-2026-12-10_12.14.29.mp4` (13.29 s; never committed). `§RAW_ASR` small.en:
  0–3 "What is your name?" · 3–5 "It is Arthur, King of the Britons." · 5–7 "What is your quest?" · 7–9 "To seek the Holy Grail." ·
  9–13 "What is the airspeed velocity of an unladen swallow?" — ends ON the question (no "African or European" comeback): the film answers it.
  Cut with `cut_clips.py` after measuring its full-screen span (film 3 lesson: toast, play icon, page edges).
- *"90/10 is just anedoctal. Need not measure."* → row A11.
- *"On the 4. tech that made it possible. It be good to show a graph of their respective timelines moving with its label solutions that makes PWA an
  all on one."* → **chart card(s): one lane per technology, a bar from its first ship to its standard, each labelled with what it solves for us, all
  converging on "PWA: one app, one tab, offline".** Candidate lanes (EVERY date to be sourced from the standard body / vendor before drawing):
  WebAssembly (browsers 2017, W3C Rec 5 Dec 2019 — A6) → "the kernel runs at native speed"; Service Worker + "Progressive Web App" (term 2015) →
  "works offline, installs"; IndexedDB / OPFS → "storage in the tab"; SQLite compiled to WASM (sqlite.org official build) → "a real database in the
  tab"; Web Crypto → "keys never leave the device"; ML-KEM (NIST FIPS 203, 2024) → "post-quantum locks"; local-first essay 2019 (A7) → "the network
  is optional"; WebGL 2 / WebGPU → "3D in the tab"; hash-chained op log (ours, A8) → "tamper-evident books". Drawn as an animated chart (bars grow
  in time order, labels appear, then all lanes fold into the PWA box) by PIL frames → mp4, as film 3's Wi-Fi card.

## §S1 — sources opened first-hand (2026-12-10, quotes copied from the page; level S unless marked)
| Row | Verbatim | Page (read) | Use |
|---|---|---|---|
| A1 | "Uber owns the user relationship and bears no marginal costs in terms of COGS, distribution costs, or transaction costs." · "Moreover, Uber does not own cars; those are supplied by drivers who sign up for the platform directly." | stratechery.com/2017/defining-aggregators/ — "Defining Aggregators", Ben Thompson, Tuesday, September 26, 2017 | quote card, attributed |
| A2 | "Amazon, meanwhile, has Amazon Merchant Services, which is a two-sided network … where Amazon owns the end user and passes all marginal costs to merchants (i.e. suppliers)." · same page: "businesses like Apple hardware and Amazon’s traditional retail operations are not aggregators" | same page | voice "the same instinct" only; never "Amazon is an aggregator" |
| A3a | "On April 17, 1973, FedEx Corp. … then known as Federal Express, began operations at the Memphis International Airport with the delivery of 186 packages to 25 U.S. cities." · "The company that launched the overnight delivery industry is forty years old." · "…innovative "hub and spoke" approach to transportation and seamless integration of cutting-edge IT systems…" · "1979: Federal Express launches COSMOS, a centralized computer system to manage people, packages, vehicles and weather scenarios in real time." | newsroom.fedex.com — "FedEx Marks 40th Anniversary…", 17 Apr 2013 (fedex.com/history itself returns an access-denied page to this machine) | the "build your own control system" beat — FedEx, not DHL (red1's "DHL" corrected by the record) |
| A3b | ⛔ DHL 1969 documents-ahead-of-the-ship: NOT read first-hand. group.dhl.com history timed out ×2, lot.dhl.com 403, wap.dhl.com refused, dhl.com 50-years PDF timed out ×3. A search summary of DHL's own pages says the founders flew shipping documents San Francisco → Honolulu so customs cleared before the ship arrived; one DHL 2019 magazine says Honolulu ↔ Los Angeles, first customer Seatrain Lines — DHL's own materials disagree on the route. | — | S2 only. Voice without a route ("flew the papers ahead of the ship") with "as DHL tells it" on the card, or drop — red1's call |
| A4 | "MACWORLD SAN FRANCISCO—January 9, 2007—Apple® today introduced iPhone, combining three products—a revolutionary mobile phone, a widescreen iPod® with touch controls, and a breakthrough Internet communications device…" — the release does NOT say iPhone runs OS X (only that it needs a Mac with OS X 10.4.8) | apple.com/newsroom/2007/01/09Apple-Reinvents-the-Phone-with-iPhone/ | "three products in one" = S; "runs OS X" only from the keynote clip's own words (captions), not from this page |
| A6 | "World Wide Web Consortium (W3C) brings a new language to the Web as WebAssembly becomes a W3C Recommendation" · 5 December 2019 · "WebAssembly enables near-native performance, optimized load time" · page names no browsers | w3.org/press-releases/2019/wasm/ | chart lane end |
| A6b | "Firefox 52 supports WebAssembly, a new format for safe, portable, and efficient binary programs on the Web." — Posted on March 7, 2017 | hacks.mozilla.org/2017/03/firefox-52-introducing-web-assembly-css-grid-and-the-grid-inspector/ | chart lane start ("first browser" NOT claimed — one browser, dated) |
| A7 | "Local-first software — You own your data, in spite of the cloud", Martin Kleppmann, Adam Wiggins, Peter van Hardenberg, Mark McGranaghan, April 2019. Ideal 3 "The network is optional": "the user can read and write this data anytime, even while offline." Ideal 5 "The Long Now": "your work should continue to be accessible indefinitely, even after the company that produced the software is gone." | inkandswitch.com/essay/local-first/ | prior art, credited by name |
| A8 | "PASS §PQSEAL-S4 one op changed inside the period without re-sealing breaks the chain: REFUSED" | scripts/film_relay_security/logs_src/pq_witness_seal.log line 43 (added 2026-12-04, #1639) | our own witness |
| A9 | "An important feature of SMTP is its capability to relay mail across transport service environments." — RFC 821, Simple Mail Transfer Protocol, Jonathan B. Postel, August 1982 | rfc-editor.org/rfc/rfc821 | the 10% travels like mail |
| T1 | "W3C Recommendation 08 January 2015" | w3.org/TR/2015/REC-IndexedDB-20150108/ | chart lane |
| T2 | "Frances called them "Progressive Open Web Apps" and we both came around to just "Progressive Apps"." — June 15, 2015 (Alex Russell) | infrequently.org/2015/06/progressive-apps-escaping-tabs-without-losing-our-soul/ | chart lane + the PWA box |
| T3 | "W3C Recommendation 26 January 2017" | w3.org/TR/2017/REC-WebCryptoAPI-20170126/ | chart lane |
| T4 | "SQLite Release 3.40.0 On 2022-11-16" · "Add support for compiling SQLite to WASM and running it in web browsers." | sqlite.org/releaselog/3_40_0.html | chart lane |
| T5 | "Module-Lattice-Based Key-Encapsulation Mechanism Standard" (FIPS 203) · "Date Published: August 13, 2024" | csrc.nist.gov/pubs/fips/203/final | chart lane |
| — | NOT sourced, so NOT drawn: service worker first ship (Chrome 40 page 404); WebGL 2.0 date (Khronos press page 404, spec page undated); WebGPU (Chrome 113 post — page shows only "Last updated 2023-04-06"; and our viewer's 3D path is not WebGPU, so the lane would mislead). |

## §C1 — PWA timeline chart (spec, red1 decision 2026-12-10 above)
One animated card, 1344×756, 24 fps, ~11 s, PIL frames → H.264 (film 3's Wi-Fi card method). Output `~/Videos/film_assets/holy_grail/p_pwa_timeline.mp4`
(never in git) + a still of the last frame. Year axis 2015 → 2026. A playhead sweeps the axis (0.5 → 7.5 s); each lane appears when the playhead
reaches its sourced date: a dot at the date, then a bar that grows with the playhead ("in use since"), and its label (what it solves for us) fades in.
WebAssembly's bar is two-toned: first browser support (7 Mar 2017) → W3C Recommendation (5 Dec 2019). From 8.0 s the bars' right ends sweep into one
box at the right: **"PWA — one app, one tab, offline"**; holds to the end. Source footer on every frame (short form of the rows).
| Lane | Date(s) drawn | Label | Row |
|---|---|---|---|
| IndexedDB | 2015-01-08 | storage in the tab | T1 |
| Progressive Web Apps | 2015-06-15 (named) | installs · works offline | T2 |
| Web Crypto | 2017-01-26 | keys never leave the device | T3 |
| WebAssembly | 2017-03-07 → 2019-12-05 | the kernel runs near-native | A6b, A6 |
| Local-first | 2019-04 | the network is optional | A7 |
| SQLite in WASM | 2022-11-16 | a real database in the tab | T4 |
| ML-KEM (FIPS 203) | 2024-08-13 | post-quantum locks | T5 |
| Sealed op log (ours) | 2026-12-04 | tamper-evident books | A8 |
Witness lines (read the log): `§PWA_LANE <name> date=<iso> x=<px> row=<id>` per lane, x monotone in date; `§PANEL_OVERFLOW` none; `§PWA_FRAMES n=…`;
ffmpeg rc; `ffprobe` duration ≈ spec. Any lane without a row in §S1 = `§PWA_LANE FAIL unsourced`.

**§C1 RESULT 2026-12-10 (log read, run 4):** `python3 scripts/film_holy_grail/pwa_timeline.py` → `~/Videos/film_assets/holy_grail/p_pwa_timeline.mp4`
+ `p_pwa_timeline_last.png`. `§PWA_LANE` ×8 all `ok` (x 361→1006, monotone in date, every row in §S1) · `§PWA_TEXT_OVERLAP t=7.40s texts=25 none` ·
`t=10.96s texts=30 none` · `§PANEL_OVERFLOW none` · `§PWA_FRAMES n=264 fps=24 ffmpeg_rc=0` · `§PWA_DURATION 11.000000s spec=11.0s`.
Fixes the log forced: runs 1 overflow ×2 (late lanes' labels ran into the PWA box → placed under the name, left of the dot); run 3 overlap
(playhead year × title → title raised). The overlap check (`§PWA_TEXT_OVERLAP`, pairwise text bboxes at end-of-sweep and last frame) is new and
stays in the builder.

## §CL1 — clips to record (2026-12-10; times from the upload's own captions, ±2 s — red1 records with margin, the cut is found by ASR)
| # | Clip | Link (not the rights-holder) | In → out | Words (captions) | Proves |
|---|---|---|---|---|---|
| J1 | Jobs, Macworld 9 Jan 2007 | youtube.com/watch?v=MnrJzXM7a6o (John Schroter, 10:20) | 02:42 → 02:58 | "these are not three separate devices, this is one device, and we are calling it iPhone" | one whole, not parts bolted together |
| J2 | same | same | 08:33 → 08:58 | "how do we do this? well we start with a strong foundation: iPhone runs OS X … why would we want to run such a sophisticated operating system on a mobile device? well because it's got everything we need" | a full kernel on the small device, not a thin client — our kernel in the tab |
| F1 | *The Founder* (2016), the tennis-court kitchen layout | candidates: youtube.com/watch?v=omHylIF6GeM (88 s), …?v=37pqVqBJeSo (VTM Studios, 130 s) — no captions on either | red1 picks; ASR finds the cut | — (to transcribe from red1's recording) | the whole kitchen redrawn around one goal (speed). OPTIONAL: playbook #10, a feature-film clip only if red1 wants it (the opener is already one) |
Captions: `MnrJzXM7a6o.en.vtt` (auto-subs; "os 10" = OS X). The Founder uploads: yt-dlp found no subtitles (rc 0, none written).

## §SP1 — SPINE draft (order = red1's ask; every beat → its rows)
0. **Opener** — Bridge of Death, 13.3 s, ends ON the swallow question (red1's clip). Then the title card: *Finding the Holy Grail of ERP* — "a quest by
   anyone and everyone on anything" (R).
1. **Why ERP is heavy** — complex, bloated, expensive, because it needs a mix of experts from code to accounting (R, red1's own account).
2. **The jump: one goal, the whole thing redesigned** (red1: "a holy grail that beats the pack") —
   FedEx 1973: next-day was the goal; planes + one hub + its own computer (A3a, card) ·
   iPhone 2007: three devices → one; a full OS on the small device (A4 card + J1, J2) ·
   Uber: owns no cars, the drivers bring them (A1 card); Amazon "the same instinct" (A2) · [optional F1].
3. **Our jump** — SQLite took away the database server (A5); BIM-OOTB takes away the app server too: everything local, in the tab (R).
4. **What made it possible now** — the PWA timeline card (§C1, 11 s), credit local-first by name (A7).
5. **The 10%** — red1's rule of thumb (A11): 90% of the work stays local; only 10% must reach others, one way, later — relayed like email
   (A9, RFC 821 quote card); the books sealed so nobody edits them quietly (A8 witness line).
6. **The BIM half** — the IFC schema extracted into SQLite too: one store for both halves (A10).
7. **Close** — "I call it the Holy Grail of All Database Systems" (R, voiced as red1's words) → answer the swallow question with a precise question
   back (the witness idea) → one closing line pointing to the next film, *The Twin*.

## §CUT — the two guest clips (2026-12-10, red1: "Clip on IPhone done", "kitchen scene not quip enough" → F1 DROPPED; J2 not recorded → not used)
`scripts/film_holy_grail/cut_clips.py` → `~/Videos/film_assets/holy_grail_clips/` (never in git). Log read:
`§CUT A_MontyPython_BridgeOfDeath rec=12.14.29 a=0.55 b=13.2 dur=12.65 held=0.95s rc=0` (picture from 1.50 s: `§HG_CTRL` red progress bar visible
0.25–1.25 s only; windowed player rect 1278:719:86:202) · `§CUT J1_Jobs2007_OneDevice rec=12.49.15 a=9.4 b=20.55 dur=11.15 rc=0` (full screen, crop
1880:1058:20:22). `§CUT_ASR` small.en: J1 "Are you getting it?" 0.00–1.88 · "These are not three separate devices." 5.40–8.64 · "This is one device."
9.50–10.82. Monty Python: "What is your name?" 0.00–2.08 · "It is Arthur, King of the [Prisons]." 2.60–4.30 · "What is your [request]?" 5.08–6.74 ·
"To seek the Holy Grail." 7.10–8.56 · "What is the airspeed velocity of an unladen swallow?" 9.38–12.52. Tiebreak `§CUT_ASR_MEDIUM`: "quest" ✓, still
"Prisons" → caption prints "Britons" from `§RAW_ASR` of the uncut recording (same audio). `§CUT_EDGE_RMS` MP head 0.0047 tail 0.0325 (scene sound
continues under the cut, ends in a 0.12 s fade; b moved 13.30→13.20 because the recording ends at 13.29) · J1 head 0.0124 tail 0.0046.
A5 (opened 2026-12-10): sqlite.org/serverless.html — "Most SQL database engines are implemented as a separate server process." · "The main advantage is
that there is no separate server process to install, setup, configure, initialize, manage, and troubleshoot." A10: `scripts/extractIFC2DB.js` →
`deploy/buildings/*_extracted.db`.

## §SCRIPT v1 (2026-12-10) — card · voiced lines · rows. Builder: `gen_cues.py` → `cues_v1.json` → `voice.py` → `train.py`.
| # | Card | Lines (F asks · M = red1, first person) | Rows |
|---|---|---|---|
| 0 | 1975 · MONTY PYTHON — clip A | guest captions only (5) | §CUT |
| 1 | title "Finding the Holy Grail of ERP" | M: Finding the Holy Grail can be a quest by anyone, and everyone, on anything. · M: Mine is ERP. | R |
| 2 | why ERP is heavy | F: Why does ERP need a grail? · M: Because it is complex, bloated, and expensive. · M: It needs a mix of experts, from code to accounting, to watch over it. | R |
| 3 | 1973 · FEDEX | F: So how does anyone find one? · M: Set one goal, and rebuild everything around it. · M: On the seventeenth of April 1973, Federal Express began in Memphis: one hundred and eighty-six packages, to twenty-five cities. The company that launched the overnight delivery industry. · M: Hub and spoke. And in 1979, its own computer, COSMOS, tracking people, packages, vehicles and weather, in real time. · M: The pack added to what they had. FedEx redesigned the whole. That jump beats the pack. | A3a, R |
| 4 | 2007 · APPLE | F: Thirty-four years later? · M: Apple combined three products: a phone, an iPod, and an internet device. Listen. | A4 |
| 5 | J1 clip | guest captions (3) | §CUT |
| 6 | 2017 · UBER | F: And Uber? · M: A ride, without a fleet of taxis. As Ben Thompson wrote: Uber does not own cars; those are supplied by drivers. · M: Amazon has the same instinct. It owns the customer, and passes the costs to the merchants. | A1, A2 |
| 7 | OURS · NO SERVER | F: And yours? · M: SQLite took away the database server. No separate server process to install, set up, or manage. · M: We go all the way. Everything stays local, so there is no app server either. The whole ERP runs inside your browser tab. | A5, R |
| 8 | WHY NOW · chart §C1 | F: Why now, and not twenty years ago? · M: Because the pieces only arrived in the last ten years. Storage in the tab. Apps that install and work offline. Keys that never leave the device. WebAssembly. Then SQLite itself, in the browser. · M: In 2019, the local-first essay named the goal: the network is optional. Credit to them. · M: Put together: one app, one tab, offline. | T1–T5, A6, A6b, A7 |
| 9 | THE TEN PERCENT | M: My rule of thumb: ninety percent of the work stays local. Only ten percent must reach someone else, one way, and it can wait. · F: Like email? · M: Like email. Since 1982, mail has been relayed from one host to the next. Our ten percent travels the same way, through a data relay. | A11 (R, labelled), A9 |
| 10 | THE BOOKS ARE SEALED | M: And the books cannot be quietly changed. Each entry carries the hash of the one before. · M: When a period closes, the chain is sealed with two signatures, one of them built for the quantum age. · M: Change one entry, and the chain breaks. Our check says: refused. | A8, ERPSecurity §34 |
| 11 | THE BIM HALF | M: The building comes in the same way. We extract its IFC model into SQLite too. One kind of store, for both halves. | A10 |
| 12 | THE BRIDGE AGAIN | F: So. What is the airspeed velocity of an unladen swallow? · M: Ask precisely what is meant, then test the answer. That is how we cross every bridge. · M: I call it the Holy Grail of all database systems. | R |
| 13 | NEXT · THE TWIN | M: Next: the twin. The same books, and the same screens as the old system, with no server behind them. | R (CLAUDE.md TWIN CARDINAL RULE) |
| 14 | credits | — | all |
On screen, "90 / 10" carries "red1's own rule of thumb" (A11); "Holy Grail of All Database Systems" is shown as red1's words.
Witness lines to read: `§CUES`, `§VOICE` + `§VOICE_ASR` per card (reword, never respell, any line Kokoro mangles), `§TRAIN_CARD`, `§TRAIN_OVERFLOW`
(none), `§TRAIN_GUEST_CAPTIONS lines=8 cards=2`, `§TRAIN T=`, whole-film ASR: the key phrases ("one device", "unladen swallow", "refused",
"the network is optional") inside their slots.

## §CL2 — more clips (red1 2026-12-10: "no more clips to put in?"; opened in red1's browser at the in-point, he records)
| # | Clip | Link (opened) | In → out (captions) | Words | Card |
|---|---|---|---|---|---|
| K1 | Martin Kleppmann, Local-First Conf — "The past, present, and future of local-first" (the conference's OWN channel) | youtube.com/watch?v=NMq0vncHJvU&t=585s | 09:53 → 10:07 | "in my opinion, if the software doesn't work even if the original developer of the software goes out of business and shuts down all of their servers and stops paying their AWS bills, then it's not local first" | after card 7 (no app server) |
| K2 | CultRepo mini-doc "Local-First Software: Taking Back Control of Our Data" (speaker: name strap, to read from red1's recording) | youtube.com/watch?v=10d8HxS4y_g&t=445s | 07:29 → 07:48 | "less of the app run on a server and more of the app run on your local device … the server can't even see the content of your files. The server then is only involved in synchronizing some encrypted blobs from one device to another" | card 9 (the 10% relay) |
| J2 | Jobs 2007 (as §CL1) | youtube.com/watch?v=MnrJzXM7a6o&t=510s | 08:33 → 08:58 | "iPhone runs OS X … why would we want to run such a sophisticated operating system on a mobile device? … it's got everything we need" | after card 5 |
FedEx: every search hit is a third-party retelling channel, none Fred Smith or FedEx → no FedEx clip (stays a quote card).

## §C2 — three animated diagrams (same method as §C1: PIL frames → H.264, `scripts/film_holy_grail/diagrams.py`; witnesses `§DIAG_TEXT_OVERLAP`
## at the last frame + one mid frame, `§PANEL_OVERFLOW`, `§DIAG_FRAMES`/ffmpeg rc/`§DIAG_DURATION` per diagram)
- **D1 `p_stack.mp4` — the servers fold away (card 7).** Three stacked boxes: *Browser* · *App server* · *Database server*, arrows between. 1.5 s:
  "SQLite" label slides in, the Database-server box folds INTO the browser box (it becomes a file icon "SQLite" inside it) — caption "SQLite: no
  separate server process" (A5). 5 s: the App-server box folds in too — caption "BIM-OOTB: no app server either" (R). End: one box, *Your browser tab*,
  holding *ERP kernel* + *SQLite* + *IFC → SQLite* (A10). ~10 s.
- **D2 `p_relay.mp4` — 90 local, 10 relayed (card 9).** Three offices (circles), each with its own books, filling with small ticks (local work, 90 %,
  red1's rule of thumb — labelled so). Now and then ONE envelope leaves an office and hops through a relay box to another office, one way; the sender
  does not wait. Footer "like email: relayed host to host — RFC 821, 1982" (A9). Counter: local ops vs relayed ops, ratio driven by the 90/10 rule
  of thumb (an illustration, labelled "illustration"). ~10 s.
- **D3 `p_chain.mp4` — the sealed books (card 10).** A row of 8 entry blocks, each linked to the previous by a hash arrow; at "period close" a seal
  stamp with two keys (ECDSA + post-quantum) lands on the last link. Then one middle block is edited (its amount flips), the links after it turn
  coral and break, the seal cracks, and the verdict appears verbatim from A8: "one op changed inside the period without re-sealing breaks the chain:
  REFUSED". ~10 s.

## §CUT2 — clips red1 recorded from §CL2 (2026-12-10, "done the clips"): K2 + J2 (K1 Kleppmann not recorded → not used)
`§RAW_ASR` 13.00.49 = K2 (CultRepo mini-doc; no name strap on screen → credited to the film, speaker not named) · 13.02.31 = J2.
`§FS`: 13.02.31 windowed 0–1.25 s, then full screen with the controls bar 1.5–6.0 s (`§J2_CTRL` red bar y 990–1010) → crop JB 1670:940:125:0 (top rows
only) and picture from 1.50 s; 13.00.49 clean (bright scene, top band 81). J2 pause measured by 50 ms RMS: "why" 14.40, restart "why would…" 16.85 →
two pieces joined (`§CUT_JOIN`). Log: `§CUT K2_LocalFirst_EncryptedBlobs a=9.2 b=28.75 dur=19.55 rc=0` · `§CUT J2a … a=0.45 b=7.45 held=1.05s rc=0` ·
`§CUT J2b … a=16.8 b=24.85 rc=0` · `§CUT_JOIN J2_Jobs2007_RunsOSX parts=2 rc=0`. `§CUT_ASR` J2 (15.1 s): "Now, how do we do this? / Well, we start with a
strong foundation. / iPhone runs OS X. / Why would we want to run such a sophisticated operating system on a mobile device? / Well, because it's got
everything we need." · K2 (19.57 s): "So this is again something that's enabled by having less of the app run on the server and more of the app run on
your local device. It means we can actually make the data encrypted in such a way that the server can't even see the content of your files. The
server then is only involved in synchronizing some encrypted [logs] from one device to another." → caption "blobs" (source captions).
Cards: J2 after J1; K2 after THE TEN PERCENT. Voice: "unladen" said "unlaid and" (`§UNLADEN_TRY`) → voice-only respelling "un-laden" (heard right).
`§VOICE_ASR` all other cards: words present (numbers heard as digits; cards 6/7 checked per turn, `§VOICE_ASR_TURN`, whole-file ASR had stopped early).
v1 (no K2/J2): `§TRAIN cards=15 T=235.01`, `§TRAIN_GUEST_CAPTIONS lines=8 cards=2`, `§TRAIN_LOUD I=-16.8`.

## §V2 RESULT (2026-12-10, logs read)
`§CUES cards=17 voiced=12 words=452 guest_captions=17` · `§VOICE_DONE cards=12 total=178.1s` · `§TRAIN_GUEST_CAPTIONS lines=17 cards=4` ·
`§TRAIN cards=17 T=271.29` · `§TRAIN_LOUD I=-16.7 LUFS` · no `§TRAIN_OVERFLOW` (credits line split after v2-build-1 flagged 1408 px > 1284 px).
Whole-film ASR (small.en): `§FILM_ASR_SUMMARY 14/14 key phrases inside their slots` — "unladen swallow" 12.7 s (clip) and 243.3 s (voice, after the
respelling), "one device" 89.1, "runs OS" 96.5, "does not own cars" 112.7, "no app server" 136.0, "network is optional" 163.7, "data relay" 189.2,
"encrypted" 201.2, "refused" 228.0, "database systems" 252.3, "the twin" 256.0.
Diagrams (§C2): `§DIAG_TEXT_OVERLAP` none ×9 frames, `§PANEL_OVERFLOW` none ×3 (stack chip widened after 141 px > 140 px), 10.0 s each,
`§DIAG_RELAY_RATIO local=64 relayed=7 share_relayed=0.099`, `§DIAG_CHAIN op4 80→800 tip_sealed=59c8e492f382 tip_after_edit=83973013f737 match=False`.

