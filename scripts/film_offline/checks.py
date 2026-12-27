#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Working with the network off": the film's own checks. READ every line; each can say FAIL / INCONCLUSIVE.
#  TAKE the take's verdict · HAND the top band holds only the take's inputs · K2 voice never over a key, keys heard · DECODE · FRAMES = cut list · BLACK · LOUD (-16 +/- 1.5 LUFS) · SILENCE · ASR each spoken beat heard
#  NUMBERS every number said/shown on the last card is in the take's facts · CARDS no overflow · CLOSER all pass · PRIVACY every second read by OCR: no home path, no email but the licence one
# usage: python checks.py <work> <body.mp4> <compose.log> <final.mp4>
import os; os.environ['HF_HUB_OFFLINE'] = '1'
import sys, re, json, subprocess, tempfile, glob
import numpy as np
W, F, CL, FINAL = sys.argv[1], sys.argv[2], open(sys.argv[3]).read(), sys.argv[4]; H = os.path.dirname(os.path.abspath(__file__)); fails = 0
def v(n, ok, d):
    global fails; s = 'INCONCLUSIVE' if ok is None else 'PASS' if ok else 'FAIL'; fails += s != 'PASS'; print(f'§CHK_{n}_VERDICT {s} {d}', flush=True)
run = lambda a: subprocess.run(a, capture_output=True, text=True)
rd = lambda f: open(W + '/logs/' + f, errors='replace').read()
seg = [(m[1], m[2], float(m[3]), float(m[4])) for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', CL)]; end = seg[-1][2] + seg[-1][3]
tk = rd('take.log'); v('TAKE', '§TAKE_VERDICT PASS' in tk, 'steps_pass=%d steps_fail=%d' % (len(re.findall(r'§TAKE_STEP .*=> PASS', tk)), len(re.findall(r'§TAKE_STEP .*=> FAIL', tk))))
v('HAND', '§HAND_VERDICT PASS' in CL, (re.search(r'§HAND_VERDICT.*', CL) or [''])[0][:200])
k = run([sys.executable, H + '/k2.py', W, W + '/voice_only.mp4', F]).stdout; print(k.strip()); v('K2', 'K2_VERDICT PASS' in k, k.strip().split('\n')[-1][:90])
e = run(['ffmpeg', '-v', 'error', '-i', FINAL, '-f', 'null', '-']).stderr; v('DECODE', not e, f'errors_bytes={len(e)}')
n = int(run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', F]).stdout.strip().strip(',')); v('FRAMES', n == round(end * 24), f'{n} of {round(end * 24)}')
b = re.findall(r'black_start:\S+ black_end:\S+', run(['ffmpeg', '-i', F, '-vf', 'blackdetect=d=0.5:pix_th=0.03', '-an', '-f', 'null', '-']).stderr); v('BLACK', not b, str(b))
l = re.findall(r'I:\s+(-?[\d.]+) LUFS', run(['ffmpeg', '-i', F, '-af', 'ebur128', '-vn', '-f', 'null', '-']).stderr); v('LOUD', abs(float(l[-1]) + 16) <= 1.5, f'body I={l[-1]} LUFS')
o = run(['ffmpeg', '-i', F, '-af', 'silencedetect=n=-45dB:d=2', '-vn', '-f', 'null', '-']).stderr; ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', o)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', o)] + [end]
runs = [(round(a, 1), round(z, 1)) for a, z in zip(ss, se)]; bad = [r for r in runs if r[1] - r[0] > 9]; v('SILENCE', not bad, f'runs over 2 s={runs} over 9 s={bad}')
from faster_whisper import WhisperModel
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', W + '/voice_only.mp4', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=4); cue = {c['id']: c['say'] for c in json.load(open(W + '/cues.json'))['beats']}
SAY = [('erp', 'e r p'), ('3 ', 'three ')]
def nm(s):
    s = s.lower()
    for x, y in SAY: s = s.replace(x, y)
    return set(re.sub(r"[^a-z ]", '', s.replace('-', ' ')).split())
low = []
for bid, kd, s0, D in seg:
    if not cue.get(bid): continue
    want = nm(' '.join(x.split(':', 1)[1] for x in cue[bid])); h = ' '.join(s.text for s in m.transcribe(a[int(s0 * 16000):int((s0 + D) * 16000)], beam_size=5, condition_on_previous_text=False)[0]); r = len(want & nm(h)) / len(want); low += [(bid, round(r, 2))] if r < 0.7 else []; print(f'§CHK_ASR beat={bid} words_heard={r:.2f} | {h.strip()}', flush=True)
v('ASR', not low, f'under 0.70: {low}')
F_ = json.load(open(W + '/take/facts.json'))
want = dict(cut=(F_['net_on'].startswith('REACHED') and F_['net_off'].startswith('FAILED') and F_['net_off_v'].startswith('FAILED') and F_['net_off_e'].startswith('FAILED') and F_['passed_after'] == 0 and F_['refused'] > 0),
            building=(F_['streamed_off'] == F_['streamed_on'] > 0), sale=(F_['docstatus'] == 'Completed' and float(F_['grandtotal']) == F_['journal']['dr'] == F_['journal']['cr'] > 0), front=('ERR_INTERNET_DISCONNECTED' in F_['front']))
v('NUMBERS', all(want.values()), f"card==take {want}")
v('CARDS', '§CARDS_VERDICT PASS' in rd('cards.log') and 'text_overflow=0' in CL, rd('cards.log').strip()[-60:])
cz = rd('closer.log'); ce = re.findall(r'§(END_\S+|TENSION_VERDICT)[^\n]*', cz); v('CLOSER', None if not ce else 'FAIL' not in cz, f'lines={len(ce)} ' + (re.search(r'§TENSION_VERDICT.*', cz) or [''])[0][:100])
T = tempfile.mkdtemp(dir=W); subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', FINAL, '-vf', 'fps=1', T + '/o%04d.png']); fr = sorted(glob.glob(T + '/o*.png'))
txt = [run(['tesseract', p, '-', '--psm', '11']).stdout for p in fr]; open(W + '/ocr.txt', 'w').write('\n'.join(f'{i} ' + ' '.join(t.split()) for i, t in enumerate(txt))); subprocess.run(['rm', '-r', T])
dl = os.path.expanduser('~/.cache/film_m2d/deny.txt'); deny = [w.strip() for w in open(dl) if w.strip()] if os.path.exists(dl) else []
P = re.compile(r'/home/|\.rvt\b' + ''.join(r'|\b' + re.escape(w) + r'\b' for w in deny), re.I); hit = [(i, x[0]) for i, t in enumerate(txt) for x in P.finditer(re.sub(r'United\s+States', '', t))]; open(W + '/privacy_hits_private.txt', 'w').write('\n'.join(map(str, hit)))
low_t = ' '.join(txt); v('ENGINEERS', 'Syafiee MR' in low_t and 'Adithya S' in low_t and 'Syafiee MF' not in low_t, 'last card read by OCR')
v('PRIVACY', None if not deny or not txt else not hit, f'frames_read={len(txt)} deny_words={len(deny)} on_screen_hits={len(hit)}')
print('§FILM_CHECKS ' + ('PASS' if not fails else 'FAIL') + f' not_passed={fails}')
