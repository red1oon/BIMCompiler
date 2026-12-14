---
title: Post Quantum Security? Checked!
description: How the team relay and the closed books are locked against a future quantum computer, what was checked, and what is not covered yet.
---

# Post Quantum Security? Checked!

*← Back to [User Guide](USER_GUIDE.md) · [ERP guide](ERPUserGuide.md) · [What's New](WhatsNew.md)*

!!! tip "In one minute"
    - **The threat:** a future quantum computer could open today's digital locks. Data copied today can be stored and opened then ("harvest now, decrypt later").
    - **What we did:** every key the team relay stores is now **locked twice, by two different kinds of maths**, and every **closed accounting period is sealed twice**, once with the usual signature and once with a hash-based one that uses no curve and no lattice.
    - **What you notice:** nothing, except one small file to keep when you close a period.
    - **What is not covered yet** is listed plainly [below](#what-is-not-covered-yet).

## The threat, in plain words

Your team's changes travel through a shared store (in our set-up, a private GitHub repository). What sits there is locked: the changes themselves with a strong symmetric cipher (AES-256), and the keys that open them with a key exchange on an elliptic curve (ECDH P-256). The cipher is not the weak point. The curve is: a large enough quantum computer could solve it. Nobody can do that today, but **someone who copies the store today could keep the copy and open it later.**

The books have the same problem from the other side. Every entry is signed with an elliptic-curve signature (ECDSA P-256), and a future forger able to fake that signature could rewrite history and sign it again.

## This week's news

On 30 November 2026 Anthropic published four research papers on lattice cryptography, the maths behind the new post-quantum standards ML-KEM and ML-DSA. An independent group of cryptographers, the [Cryptography Incident Review Group](https://cirg.org/statements/1/), reviewed them the same day:

- the result is a **quantum** algorithm for some lattice problems, with **"no improvement in classical (non-quantum) attacks"**;
- against the real standards it **"requires vastly more computation than the best previously known attacks"**: it is "galactic", not something anyone can run;
- their advice: keep moving to post-quantum, **"choose the highest security level each application can support"**, and use **"hybrids that combine schemes based on different mathematical foundations"**.

The papers and their formal proofs are in [Anthropic's repository](https://github.com/anthropics/formal-math/tree/main/lattices). Press reports also mention an NSA advisory of 2 December urging an immediate move to post-quantum; we could not read that page, so we only note that it was reported.

## What we did

| What | Before | Now |
|---|---|---|
| **Keys on the team relay** | one lock: elliptic curve (ECDH P-256) | **two locks**: the same curve **plus** ML-KEM-1024, the highest level of the post-quantum standard. Opening a key needs both broken. |
| **Closed accounting periods** | an elliptic-curve signature, which was computed and then **thrown away** | **two seals stored in the books**: the usual ECDSA signature **plus** SLH-DSA-SHA2-256s, a hash-based signature (no curve, no lattice), at its highest level |
| **Devices made before 4 December** | no post-quantum key | they publish their own key on their next visit; the admin can then start a new key period so new data is locked twice |

Why two *different* kinds of maths: if one family is ever broken (a curve by a quantum computer, or a lattice by a better attack), the other still holds. That is exactly the review group's advice, and it is why the second seal on the books is hash-based rather than lattice-based.

## What you notice

- **The team list shows each device's locks.** Joining a team, approving a device, Visit and sync work as before; the Team panel now lists every device with a badge read from its key grant for the current key period: **2 locks · ML-KEM-1024 + ECDH**, **2 locks · ML-KEM-768** (an older device), or **1 lock (classical)** (a device without a post-quantum key upgrades at its next visit). An admin also sees *start a new key period to lock new data twice* when the current period was granted before a device got its key (limit 2 below). The badge only reads what is stored; it changes nothing. *(bim-ootb `prompts/SPEC_COORDINATION.md` §C6, witness W-PQ-BADGE, 2026-12-14. No screenshot yet.)*
- **When you close a period**, sealing takes a few seconds in the background, and the browser offers a small file, `period-<n>-seal.json`. **Keep it with the period's archive.** Its key is what an auditor checks later seals against. Without it, a seal can only be checked against the key on the device that made it.

## How it was checked

Every claim on this page is a test that must fail when the promise is broken. Each was run, its log read, and each test was itself checked by deliberately breaking the code (the test must then fail).

| Check | Result | Source |
|---|---|---|
| An attacker holding the device's broken curve key and the whole store opens a double-locked key | **opened 0**; the same attacker **does** open an old single-lock key (shows the test can see a break) | `§PQ-PQ2`, [log](https://github.com/red1oon/BIMCompiler/blob/master/scripts/film_relay_security/logs_src/pq_witness_keygrant_1024.log) |
| Every key sent to a device with a post-quantum key is double-locked; old and new levels work side by side | **11 of 11 checks**, 2 deliberate breaks caught | `§PQ-VERDICT` (same log) |
| A device made earlier upgrades itself; after a new key period the attacker opens nothing | **5 of 5 checks**, 2 deliberate breaks caught | [log](https://github.com/red1oon/BIMCompiler/blob/master/scripts/film_relay_security/logs_src/pq_witness_kemkey_1024.log) |
| A forger who can fake the curve signature adds 1,000.00 to an account in a closed period and signs again | the usual check **accepts** the forgery; the double seal **refuses** it | `§PQSEAL-S2`, [log](https://github.com/red1oon/BIMCompiler/blob/master/scripts/film_relay_security/logs_src/pq_witness_seal.log) |
| The real ERP page: close a period, the seal is stored, checks out in the page, survives a reload | **8 of 8**, no page errors | [log](https://github.com/red1oon/BIMCompiler/blob/master/scripts/film_relay_security/logs_src/pq_period_close_browser.log) |
| The real ERP page in team mode works as before | the same 16 checks pass before and after | [log](https://github.com/red1oon/BIMCompiler/blob/master/scripts/film_relay_security/logs_src/pq_team_so_browser_1024.log) |

**Cost, measured:** a double-locked key is about 3.6 KB instead of 1.5 KB, and the extra step takes about 1 ms. A period seal takes 5 to 7 seconds to make (once per close, in the background), about 15 ms to check, and adds about 60 KB to the books.

## What is not covered yet

We would rather you read the edge here than find it during an audit.

1. **Day-to-day entries, software updates and relay messages are still signed the usual way** (elliptic curve). Only the **closed periods** carry the second, hash-based seal.
2. **Data already stored under an older key period stays exposed** to anyone who copied it before the upgrade. Only key periods started after the upgrade are locked twice.
3. **The post-quantum code is an open-source library** (`@noble/post-quantum`) that has **not been independently audited**. That is why it is only ever used *beside* the old lock, never instead of it.
4. **This is our own test run**, not an outside audit or a certification.
5. Devices made before 4 December keep their older ML-KEM-768 key (still two locks, at the lower level). Pages that loaded the same-day versions of 4 December must reload before they can read a team started by a newer device.

## Sovereign software

Your books, your keys, your device. Private keys are made and kept in your own browser and never leave it; the store in between only ever holds keys that are locked (plus public keys, which are meant to be shared). In the newer "opaque" relay mode it does not even see which device wrote what (checked by the join-lane test). The store is still a service someone else runs (GitHub): it can delay or delete what it holds, so keep your period archives.

## For developers

Spec and results: `prompts/ERPSecurity.md` §31 to §35 (BIMCompiler). Code (bim-ootb): `common/comm/comm_store.js`, `comm_roster.js`, `comm_join.js` (the double-locked keys and the device upgrade), `erp/erp_pq_seal.js` and `pq_seal_worker.js` (the closed-period seal), `common/lib/noble-ml-kem.js` and `noble-slh-dsa.js` (the vendored library, with its provenance header). Tests: `common/tests/witness_pq_keygrant.js`, `witness_pq_kemkey.js`, `erp/tests/witness_pq_seal.js`, `erp/tests/poc_period_close_wire.js`.
