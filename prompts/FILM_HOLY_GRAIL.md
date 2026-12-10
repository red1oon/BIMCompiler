# ⚠ DO NOT REMOVE — FILM 4 "FINDING THE HOLY GRAIL OF ERP" — SPEC STUB, 2026-12-10
Scope: plan, then (on red1's go) build the fourth red1 story documentary: WHY the kernel BIM + ERP exists, before the planned film "The Twin"
(SQLite == legacy iDempiere, zero impact on users). Method = `prompts/FILM_VIBE_TO_WITNESS.md` §PLAYBOOK; builder to copy = `scripts/film_vibe_drift/`
(guest captions + ducked voice-over). Every voiced line or on-screen number traces to a source row (S / S2 / R / I). CPU only. Read the build log after
every run — exit code is not evidence. Honour this block until the lane is DONE.

## ▶ RESUME HERE
**STATUS 2026-12-10: brainstorm recorded; waiting on red1 for (a) the Bridge of Death recording, (b) ⛔ Q1 (measure the 90/10 split or label it his
estimate).** Then: sources opened first-hand → SPINE → clips list → script.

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
| A11 | 90% local / 10% relayed | R (red1's estimate) | ⛔ Q1 |
"Holy Grail of All Database Systems" / "Finding the Holy Grail of ERP" = red1's title (R), voiced as his words ("I call it…"), never printed as a fact.

## Clips (candidates)
- **OPENING — Monty Python and the Holy Grail (1975), "The Bridge of Death"** (red1's idea): "What is your quest?" "To seek the Holy Grail." … the
  bridge-keeper undone by a precise question back ("African or European swallow?") = the witness idea in one joke. Candidate upload (not the
  rights-holder): https://www.youtube.com/watch?v=0D7hFHfLEyk (3:19). Captions blocked (HTTP 429) on 2026-12-10 → red1 records the whole scene, the cut
  is found by ASR on his recording (as film 3).
- Jobs, Macworld 2007: "these are not three separate devices" (to locate). *The Founder* (2016): the tennis-court kitchen layout (to locate).

## ⛔ Open — only red1
1. The 90/10 split: measure it from a real team op log (share of ops that ever cross the relay) — recommended — or voice it as red1's estimate.
