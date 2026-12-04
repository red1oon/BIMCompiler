# Source logs for the film "Data Relay Server Killer" (CH 0) — spec: prompts/FILM_RELAY_SECURITY.md
Every figure the film speaks or shows is resolved from one of these files (PRIME RULE: extract, never invent). All runs 2026-12-02 on one machine; text only (no film files are ever committed).
Kept here because the scratchpad they were produced in is not durable. Re-run the command to refresh a log; a film built from a refreshed log must be re-guarded.
| File | Command (bim-ootb at main unless noted) | Claim it carries |
|---|---|---|
| relay_metadata_CURRENT.log / relay_metadata_OPAQUE.log | `SQLJS_DIR=<sql.js> node common/tests/witness_relay_metadata.js <dir> --k 3 --rounds 2 [--opaque]` | what the carrier sees today vs after (names with a kid 18/18 -> 0/21, sizes 5 -> 1, person name, canary, rebuild equal) |
| witness_opaque_pipe.log | `node common/tests/witness_opaque_pipe.js` | the pipe itself: round trip, one size, name independence, tamper = absent, first writer wins, GitHub stand-in, name map survives a reload (O9) |
| witness_join_lane.log | `node common/tests/witness_join_lane.js <dir>` | join with only the invite, 6-digit code bound to the invite, spam refused, key ring |
| phone_page_opaque_20.log / phone_page_opaque_21_with_name_map.log / phone_page_classic_16.log | `node common/tests/witness_comm_phone_page.js [--opaque]` (real GitHub, post box hidden) | the real page, laptop + phone: pairing, sync, conflict, role refusal, carrier inspection on the real repo; reload keeps the name map |
| rotation_drill_REAL_GITHUB.log (+ _memory, _standin) | `node common/tests/witness_rotation_lane.js [--standin\|--github --gap-ms=3000]` | the rotation deadlock (control), the signed rollover note, two rotations, offline member, forged note refused + mutant |
| measure_opaque_github_REAL.log, chunk_sweep_standin_*.log | `node common/tests/measure_opaque_github.js [--chunk=N]` (stand-in: `GHM_STANDIN=1`) | cost on real GitHub: requests x1.15, commits x1.04, cold start x1.21; chunk sweep (stand-in; counts are protocol-determined) |
| scale_opaque_5_10.log, scale_opaque_10_100.log | `node common/tests/measure_opaque_scale.js --n 10,100` | what a station pays to discover, plain vs opaque (ERPSecurity §30) |
| reader_fuzz_48.log | `node pdf/tests/witness_sec_door_fuzz.js` | the e-invoice reader refuses hostile files (48/0) |
| aitrojan_demo.log | `scripts/film_ai_trojan/run_demo.sh` (bim-compiler) | a hidden order obeyed by a stand-in agent, ours: 0 network calls, identical with the cable pulled |
| pq_witness_keygrant.log | `node common/tests/witness_pq_keygrant.js` | hybrid key grants: harvest attacker with the ECDH key opens 0, control opens the classic grant; 9/9 + 2 mutants (ERPSecurity §32) |
| pq_team_so_browser.log, pq_team_so_browser_origin_main.log | `node erp/tests/witness_team_so.js` (this branch / origin/main) | real ERP page: `§PQ_GRANT mode=hybrid`, same 16 green as main; the Seatbelt click timeout is pre-existing |
| pq_witness_kemkey.log | `node common/tests/witness_pq_kemkey.js` | KEMKEY: old devices publish their KEM key; after pqRotate the harvest attacker opens 0; the pre-#3684 engine reads the new ledger unchanged; 6/6 + 2 mutants (ERPSecurity §33) |
| pq_witness_seal.log | `node erp/tests/witness_pq_seal.js` | the closed-books seal: a forger who can fake ECDSA edits a balance; ECDSA-only accepts, hybrid refuses; 6/6 + 2 mutants (ERPSecurity §34) |
| pq_period_close_browser.log | `node erp/tests/poc_period_close_wire.js` (cwd erp/) | real ERP page: close -> seal stored, verified in the page, survives reload; 8/8 |
| pq_witness_keygrant_1024.log, pq_witness_kemkey_1024.log, pq_team_so_browser_1024.log | the same commands, after §35 | key grants at ML-KEM-1024: W-PQ 11/11 + 2 mutants (incl. mixed 768/1024 and a wrong-size ciphertext refused); KEMKEY 5/5; real ERP page hybrid (ERPSecurity §35) |
Provenance of the PRs: bim-ootb #3592 (reader fix + fuzz), #3596 (executors witness needle), #3597 (opaque pipe, join lane, measurement), #3603 (phone page), #3613 (rollover), #3614 (name map), #3618 (scale measurement, open at the time of writing), #3684 (post-quantum hybrid key grants), #3689 (KEMKEY).
