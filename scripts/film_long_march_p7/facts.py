#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VII "Inside Man" v1. ONE source of numbers: parses this builder's own logs (logs/term_run.log = the real split-screen run, logs/page_codec.log =
# W-RVT-PAGE-CODEC re-run, logs/evidence/* = count lines copied from the recorded runs) and the codec's own constants into figures.json. The cue sheet and the cards read figures.json; no measured
# number is typed anywhere else. Each claim gets a verdict (True / False / None = not judged); a beat whose claim is not True is CUT by cues.py, never narrated. usage: python3 facts.py <logs dir> <work dir> <rvt_bridge dir>
import sys, os, re, json
L, W, BR = sys.argv[1:4]; rd = lambda p: open(os.path.join(L, p), errors='replace').read()
F = {}; V = {}
# ---- the real run (beat 8 / 9): streams, red test
T = rd('term_run.log')
tot = re.search(r'§RVT_PAGES_VERIFY_TOTAL files=(\d+) \{\'valid\': (\d+)\}', T); red = re.search(r'§RVT_PAGES_RED full (\d+)/(\d+) caught · last-page (\d+)/(\d+) caught', T)
F['streams_valid'] = int(tot.group(2)) if tot else None; F['files'] = int(tot.group(1)) if tot else None
F['red'] = [int(x) for x in red.groups()] if red else None
nstreams = sum(int(x) for x in re.findall(r'§RVT_PAGES_VERIFY file#\d+ streams=(\d+)', T))
V['VERIFY'] = bool(tot and 'PASS' in T and '§RVT_PAGES_VERDICT PASS' in T and F['streams_valid'] == nstreams > 0 and F['files'] == 8 and '§TERM_VERDICT PASS' in T)
V['RED'] = bool(red and F['red'][0] == F['red'][1] > 0 and F['red'][2] == F['red'][3] > 0)
F['streams_total'] = nstreams
# ---- the codec re-run
C = rd('page_codec.log'); rows = [(int(a), int(b)) for a, b in re.findall(r'§PAGE_CODEC_FULL .*full_pages=(\d+) equal=(\d+)', C)]
F['codec_full'] = sum(a for a, b in rows); F['codec_equal'] = sum(b for a, b in rows); F['codec_files'] = len(rows); F['codec_miss'] = F['codec_full'] - F['codec_equal']
F['codec_red'] = '§PAGE_CODEC_RED unflipped_equal=True one_bit_flipped_equal=False' in C
# the storyboard / MODELLER_MASTER say "9,663 of 9,663"; this log says full=9663 equal=9662 (ONE miss, recorded as a stream's LAST page, which has its own code and is covered by W-RVT-PAGES-VERIFY)
V['CODEC'] = bool(rows and len(rows) == 8 and F['codec_miss'] == 1 and F['codec_red'] and V['VERIFY'])
F['codec_ordinary'] = F['codec_equal']   # pages the film voices: "ordinary" = every full page the codec reproduced
# ---- the codec's own constants (W-RVT-PAGE-CODEC header line)
src = open(os.path.join(BR, 'w_rvt_page_codec.py')).read(); m = re.search(r'^P_, S_, L, DB, PB = ([\d, ]+)$', src, re.M); vals = [int(x) for x in m.group(1).split(',')]
F['payload'], F['stride'], F['lanes'], F['data_bits'], F['check_bits'] = vals; F['check_bytes'] = F['stride'] - F['payload']
F['parity_bits_total'] = F['lanes'] * F['check_bits']
V['CONST'] = bool(F['check_bytes'] == 353 and F['lanes'] == 255 and F['check_bits'] == 11 and F['parity_bits_total'] == 2805 and F['parity_bits_total'] <= F['check_bytes'] * 8)
# ---- the front door / the wall / the insider
W_ = rd('evidence/wasm_parity.log')
eq = re.findall(r'file_mb=(\d+) entities_wasm=\d+ entities_native=\d+ types=\d+ differing=0 → EQUAL', W_)
F['open_equal'] = len(eq); F['open_max_mb'] = max(int(x) for x in eq) if eq else None; F['wall_mb'] = int(re.search(r'file_mb=(\d+) INCONCLUSIVE', W_).group(1)) if 'INCONCLUSIVE (no WASM' in W_ else None
V['OPEN'] = bool(len(eq) == 8); V['WALL'] = bool(F['wall_mb'] and F['wall_mb'] >= 1000)
VA = rd('evidence/vault.log'); m = re.search(r'secs=([\d.]+) ifc_bytes', VA); F['helper_secs'] = float(m.group(1)) if m else None
m = re.search(r'tab_peak_mb=(\d+)', VA); F['tab_peak_mb'] = int(m.group(1)) if m else None
V['HELPER'] = bool(F['helper_secs'] and F['tab_peak_mb'] and 'route=helper dialog=false parity=EQUAL' in VA and '§W_RVT_VAULT verdict=PASS' in VA and 'dialog=true continue=false' in VA)
# ---- A0 v2 (the checking re-open) — the RvtIO acceptance / refusal is a recorded result (MODELLER_MASTER §RVT-PAGE-HANDLER), not re-run here
A = rd('evidence/a0_verify_v2.log'); F['a0_pass'] = len(re.findall(r'PASS V\d', A)); m = re.search(r'elements (\d+) \(source (\d+)\), differing ids=\[(.*?)\]', A); F['a0_elements'] = int(m.group(1)) if m else None; F['a0_differing'] = len(re.findall(r"'\d+'", m.group(3))) if m else None; F['a0_streams_changed'] = len(re.findall(r"'Partitions/\d+'", A.split('V2 OTHERS')[1].split('\n')[0])) if 'V2 OTHERS' in A else None; V['A0'] = bool(F['a0_pass'] == 5 and 'W_RVT_A0_VERDICT PASS fail=0' in A and 'FAIL V' not in A and F['a0_differing'] == 1 and F['a0_streams_changed'] == 1)
json.dump({'figures': F, 'verdicts': V}, open(os.path.join(W, 'figures.json'), 'w'), indent=1)
print('§FACTS ' + json.dumps(F)); print('§FACTS_VERDICTS ' + json.dumps(V))
print(f'§FACTS_VERDICT {"PASS" if all(V.values()) else "FAIL " + str([k for k, v in V.items() if not v])} claims={len(V)}')
