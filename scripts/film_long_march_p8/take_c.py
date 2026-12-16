#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VIII "Redemption", TAKE C = chapter 3's first beat (storyboard beat 8): the REAL save-back request on Jebel's
# structure model (a workshared CLOUD model), run from a terminal through save_back.py against the downloaded instrument (started here, port 47800). Every output
# line is stamped with its wall-clock offset (the split-screen terminal replays it; the typed command is drawn before it with real key sounds). The private folder
# is passed as $JEBEL and never printed. usage: JEBEL=<Revit Models folder> VAULT=<downloaded rvt-vault> python3 take_c.py <out.json> <take log>   Read the log.
import sys, os, json, subprocess, time
OUTJ, LOG = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__)); V = os.environ['VAULT']
SHOWN = 'python3 save_back.py "$JEBEL/2. Structure/PJAM - S.rvt" W-01'
vlog = open(os.path.join(os.path.dirname(OUTJ), 'vault_c.log'), 'w')
vault = subprocess.Popen([V], cwd=os.path.dirname(V), stdout=vlog, stderr=subprocess.STDOUT); time.sleep(2.0)
env = dict(os.environ, SAVE_BACK_LOG=LOG)
t0 = time.time(); p = subprocess.Popen(['bash', '-c', f'cd "{HERE}" && {SHOWN}'], env=env, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, bufsize=1)
lines = []
for ln in p.stdout:
    ln = ln.rstrip('\n')
    if ln: lines.append({'t': round(time.time() - t0, 3), 'text': ln}); print('§TERM_OUT ' + ln, flush=True)
p.wait(); real = time.time() - t0; vault.terminate(); vault.wait(); vlog.close()
json.dump({'shown': SHOWN, 'lines': lines, 'real_seconds': round(real, 2), 'code': p.returncode}, open(OUTJ, 'w'), indent=1)
print(f'§TAKE_C_RESULT code={p.returncode} lines={len(lines)} real_s={real:.1f}')
for l in open(os.path.join(os.path.dirname(OUTJ), 'vault_c.log')):
    if l.startswith('§VAULT'): print('  vault: ' + l.strip()[:300])
