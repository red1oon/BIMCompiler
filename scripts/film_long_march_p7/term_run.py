#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VII "Inside Man" v1, beat 8 (the split-screen codec run). Runs the REAL command
#     python3 scripts/rvt_bridge/w_rvt_pages_verify.py "${SET1[@]}"
# where SET1 holds the eight private .rvt paths (found by RVT_DIR, sorted; never printed, never logged), and records every output line with its wall-clock time
# (term_run.json). The film draws the terminal from THIS record (what it prints, when it printed it); the typed command shows `$SET1`-style, no path or file name.
# The script prints only file#0..7 and counts: this runner REFUSES (FAIL) if any output line contains a path separator of the private dir, or a '.rvt' name.
# usage: python3 term_run.py <rvt_bridge dir> <out term_run.json>   env RVT_DIR (required: the folder of the eight .rvt; never committed). READ THE LOG.
import sys, os, time, json, glob, subprocess, selectors
BR, OUT = sys.argv[1], sys.argv[2]; D = os.environ['RVT_DIR']
SET1 = sorted(glob.glob(os.path.join(D, '*.rvt')))
print(f'§TERM_SET files={len(SET1)}')
if len(SET1) != 8: print('§TERM_VERDICT FAIL set1 is not eight files'); sys.exit(1)
t0 = time.time(); lines = []
p = subprocess.Popen(['python3', os.path.join(BR, 'w_rvt_pages_verify.py')] + SET1, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, bufsize=1)
for ln in p.stdout: lines.append({'t': round(time.time() - t0, 3), 'text': ln.rstrip('\n')})
rc = p.wait(); T = round(time.time() - t0, 3)
base = [os.path.basename(f) for f in SET1] + [os.path.dirname(SET1[0]), 'Downloads', '/home/']
leak = [l['text'][:40] for l in lines if any(b in l['text'] for b in base) or '.rvt' in l['text']]
json.dump({'real_seconds': T, 'rc': rc, 'lines': lines}, open(OUT, 'w'), indent=0)
print(f'§TERM_RUN rc={rc} real_seconds={T} lines={len(lines)} first_line_at={lines[0]["t"] if lines else None}')
for l in lines: print(f'§TERM_LINE t={l["t"]:.2f} {l["text"]}')
print(f'§TERM_VERDICT {"FAIL private name/path in the output " + str(leak) if leak else ("FAIL rc" if rc else ("INCONCLUSIVE no output" if not lines else "PASS"))} output_has_no_path_or_name={not leak}')
