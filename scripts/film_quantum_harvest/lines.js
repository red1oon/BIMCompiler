// ⚠ DO NOT REMOVE — film "Post Quantum Security? Checked!" (prompts/FILM_QUANTUM_HARVEST.md §2, built from the CLI-in-Action kit): the typed lines, ONE place. Every line is a REAL command that facts.js runs in a pty
// (cwd `ootb` = the bim-ootb checkout at origin/main, `bc` = this bim-compiler checkout) and whose real output becomes the terminal's answer. `shot` = the REAL page capture shown below while the line is typed, `after` = the
// capture shown once its answer is printed (both made by capture_ootb.js from the bim-ootb browser witnesses). `hl` = substrings of the real output that are emphasised (the build fails when one is not in the output).
// Chapter ids follow the plan: c2 Where it hit us · c3 the attack on the old lock · c4a/c4b the same attack on the double lock + the fake fix · c5 the user sees nothing · c6a/c6b old devices · c6c the closed books · c7 the cost.
'use strict';
exports.COLS = 100;   // the strip holds 100 columns of the one terminal font; the pty is told so (stty) and the build wraps the answer at exactly 100
exports.TYPED = [
  { id: 'c2', cwd: 'ootb', cmd: "git show 8b1a2a13~1:common/comm/comm_store.js | grep -n \"name: 'ECDH'\" | head -2", shot: 'team_A_open', hl: ['deriveBits'] },
  { id: 'c3', cwd: 'ootb', cmd: 'node common/tests/witness_pq_keygrant.js > pq_keygrant.log; grep -oE "control classic grants [0-9]+, opened [a-z]+" pq_keygrant.log', shot: 'team_A_open', hl: ['opened {pq.ctrl_opened}'] },
  { id: 'c4a', cwd: 'ootb', cmd: 'grep -oE "hybrid grants [0-9]+, opened [0-9]+" pq_keygrant.log', shot: 'team_B_open', hl: ['opened {pq.hyb_opened}'] },
  { id: 'c4b', cwd: 'ootb', cmd: 'grep -E "PQ-PQ1|PQ-MUTANT M1" pq_keygrant.log', shot: 'team_B_open', hl: ['{pq.pq1_hybrid} of {pq.pq1_total} hybrid', 'FAILS as it must'] },
  { id: 'c5a', cwd: 'ootb', cmd: 'node erp/tests/witness_team_so.js 2>&1 | tee team_so.log | grep PQ_GRANT', shot: 'team_B_open', after: 'team_B_synced', hl: ['mode=hybrid'] },
  { id: 'c5b', cwd: 'bc', cmd: 'cd scripts/film_relay_security/logs_src && grep -c "\u{1F7E2}" pq_team_so_browser_1024.log pq_team_so_browser_origin_main.log', shot: 'team_B_synced', after: 'team_A_edited', hl: [':{br.green_new}'] },
  { id: 'c6a', cwd: 'ootb', cmd: 'node common/tests/witness_pq_kemkey.js > pq_kemkey.log; grep -oE "old device is in classic_newest|no longer in classic_newest|attacker opened [0-9]+" pq_kemkey.log', shot: 'team_A_edited', hl: ['classic_newest', 'attacker opened {k.k3_opened}'] },
  { id: 'c6b', cwd: 'ootb', cmd: 'grep PQK-LIMIT pq_kemkey.log', shot: 'team_A_edited', hl: ['still classic', 'stays exposed'] },
  { id: 'c6c', cwd: 'ootb', cmd: 'node erp/tests/witness_pq_seal.js > pq_seal.log; grep -oE "hybrid REFUSED.*" pq_seal.log', shot: 'pc_seeded', after: 'pc_reload', hl: ['hybrid REFUSED', 'ECDSA-only OK'] },
  { id: 'c7', cwd: 'bc', cmd: 'cd scripts/film_relay_security/logs_src && grep -ohE "\\(\\+[0-9]+\\)|encapsulate_ms=[0-9.]+|sign_ms=[0-9]+" pq_witness_keygrant_1024.log pq_witness_seal.log', shot: 'pc_reload', hl: ['(+', 'encapsulate_ms', 'sign_ms'] }
];
// the captions of the real page under each capture (what the capture IS; nothing about the line above it)
exports.SHOTS = {
  team_A_open: 'ERP Sales Order · team mode · device A, just opened',
  team_B_open: 'ERP Sales Order · team mode · device B, just opened',
  team_B_synced: 'ERP Sales Order · device B after its visit: A’s order is in its grid',
  team_A_edited: 'ERP Sales Order · device A after B’s edit came back',
  team_A_conflict: 'ERP Sales Order · device A after two conflicting edits: the page says so',
  pc_seeded: 'glassbowl period close · before the close',
  pc_reload: 'glassbowl period close · after the close and a page reload'
};
// the page regions shown (CSS px of the 1400 x 900 capture): block A = the part of the window that changes, block B = the status line at the foot (the team chip / conflict line)
exports.REGION = {
  team_A_open: { kind: 'team', a: [338, 84, 822, 130] }, team_B_open: { kind: 'team', a: [338, 84, 822, 130] }, team_B_synced: { kind: 'team', a: [338, 243, 822, 160] },
  team_A_edited: { kind: 'team', a: [338, 84, 822, 130] }, team_A_conflict: { kind: 'team', a: [338, 84, 822, 130] },   // regions chosen so no seed record text (document numbers, descriptions of the demo database) is on screen: the toolbar and tabs, or the grid rows below the first
  pc_seeded: { kind: 'pc', a: [1060, 240, 340, 183] }, pc_reload: { kind: 'pc', a: [1060, 240, 340, 183] }
};
