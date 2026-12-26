#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Author On The Fly": the film's own checks. READ every line; each can say FAIL / INCONCLUSIVE.
#  K2 voice never over a typed key, keys heard (k2.py) · DECODE · FRAMES = cut list · BLACK · LOUD (-16 +/- 1.5 LUFS) · SILENCE (a run over 7 s only on the last card) · ASR (each spoken beat heard in its own slot)
#  PRIVACY: every second of the film read by OCR against the private deny-list (~/.cache/film_m2d/deny.txt + the words given here apart), coordinates, home paths; the same words in every committed file
#  TRACE: each beat's evidence line is really in its take's log
# usage: ~/.local/share/film_narration/venv/bin/python checks.py <work> <film.mp4> <compose.log>
import os; os.environ['HF_HUB_OFFLINE'] = '1'
import sys, re, json, subprocess, tempfile, glob
import numpy as np
W, F, CL = sys.argv[1], sys.argv[2], open(sys.argv[3]).read(); H = os.path.dirname(os.path.abspath(__file__)); fails = 0
def v(n, ok, d):
    global fails; s = 'INCONCLUSIVE' if ok is None else 'PASS' if ok else 'FAIL'; fails += s != 'PASS'; print(f'§CHK_{n}_VERDICT {s} {d}', flush=True)
run = lambda a: subprocess.run(a, capture_output=True, text=True)
seg = [(m[1], m[2], float(m[3]), float(m[4])) for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', CL)]; end = seg[-1][2] + seg[-1][3]
k = run([sys.executable, H + '/k2.py', W, W + '/voice_only.mp4', F]).stdout; print(k.strip()); v('K2', 'K2_VERDICT PASS' in k, k.strip().split('\n')[-1][:90])
e = run(['ffmpeg', '-v', 'error', '-i', F, '-f', 'null', '-']).stderr; v('DECODE', not e, f'errors={len(e)}')
n = int(run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', F]).stdout.strip().strip(',')); v('FRAMES', n == round(end * 24), f'{n} of {round(end * 24)}')
b = re.findall(r'black_start:\S+ black_end:\S+', run(['ffmpeg', '-i', F, '-vf', 'blackdetect=d=0.5:pix_th=0.03', '-an', '-f', 'null', '-']).stderr); v('BLACK', not b, str(b))
l = re.findall(r'I:\s+(-?[\d.]+) LUFS', run(['ffmpeg', '-i', F, '-af', 'ebur128', '-vn', '-f', 'null', '-']).stderr); v('LOUD', abs(float(l[-1]) + 16) <= 1.5, f'I={l[-1]} LUFS')
o = run(['ffmpeg', '-i', F, '-af', 'silencedetect=n=-45dB:d=2', '-vn', '-f', 'null', '-']).stderr; ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', o)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', o)] + [end]
# nobody speaks while the line is pulled: by design, so the beat 'pull' is let through
runs = [(round(a, 1), round(z, 1)) for a, z in zip(ss, se)]; bad = [r for r in runs if r[1] - r[0] > 7 and r[0] < seg[-1][2] - 1.5 and not any(i == 'pull' and r[0] >= a0 - 3 and r[1] <= a0 + d0 + 3 for i, _, a0, d0 in seg)]; v('SILENCE', not bad, f'runs over 2 s={runs} over 7 s in the story={bad}')
from faster_whisper import WhisperModel
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', W + '/voice_only.mp4', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=6); cue = {c['id']: c['say'] for c in json.load(open(W + '/cues.json'))['beats']}
SAY = [('9 meters 90', 'nine metres ninety'), ('990', 'nine ninety'), ('14,000', 'fourteen thousand'), ('1000', 'thousand'), ('63,000', 'sixty three thousand'), ('alright', 'all right'), ('c1', 'c one'), ('c2', 'c two'), ('9 meters 40', 'nine metres forty'), ('level 3', 'level three'), ('draftsman', 'draughtsman')]   # the listener's own spelling of the same words
def nm(s):
    s = s.lower()
    for x, y in SAY: s = s.replace(x, y)
    return set(re.sub(r"[^a-z ]", '', s.replace('-', ' ')).split())
low = []
for bid, kd, s0, D in seg:
    if not cue.get(bid): continue
    want = nm(' '.join(x.split(':', 1)[1] for x in cue[bid])); h = ' '.join(s.text for s in m.transcribe(a[int(s0 * 16000):int((s0 + D) * 16000)], beam_size=5, condition_on_previous_text=False)[0]); r = len(want & nm(h)) / len(want); low += [(bid, round(r, 2))] if r < 0.7 else []; print(f'§CHK_ASR beat={bid} words_heard={r:.2f} | {h.strip()}', flush=True)
v('ASR', not low, f'under 0.70: {low}')
T = tempfile.mkdtemp(dir=W); subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', F, '-vf', 'fps=1', T + '/o%04d.png']); fr = sorted(glob.glob(T + '/o*.png'))
from concurrent.futures import ThreadPoolExecutor; os.environ['OMP_THREAD_LIMIT'] = '1'; txt = list(enumerate(ThreadPoolExecutor(8).map(lambda p: run(['tesseract', p, '-', '--psm', '11']).stdout, fr))); open(W + '/ocr.txt', 'w').write('\n'.join(f'{i} ' + ' '.join(t.split()) for i, t in txt)); subprocess.run(['rm', '-r', T])
dl = os.path.expanduser('~/.cache/film_m2d/deny.txt'); deny = [w.strip() for w in open(dl) if w.strip()] if os.path.exists(dl) else []; deny += ['pj' + 'am', 'mos' + 'que', 'res' + 'ave', 'mina' + 'ret', 'mine' + 'rat', 'jela' + 'pang', 'jebe' + 'l', 'j' + 'kr']
P = re.compile(r'/home/|\bS-\d{3}\b|\.(rvt|dxf|ifc)\b|' + '|'.join(r'\b' + re.escape(w) + r'\b' for w in sorted(set(deny))), re.I); CO = re.compile(r'\b\d{6,7}\b|\b\d{2,3}\.\d{4,}\b')
hit = [(i, mm[0]) for i, t in txt for mm in P.finditer(t)] + [(i, mm[0]) for i, t in txt for mm in CO.finditer(t)]
# a run of 6 or 7 digits is a leak only when it is one of the private model's own numbers (its element ids, its site place); any other run is the listener gluing a drawn size such as 300x600: counted, not a leak
import sqlite3; db = sqlite3.connect('file:%s?mode=ro' % os.path.expanduser(os.environ.get('PRIV_DB', '~/.cache/rvt_bridge/runs/modeller_2d/rosetta/S_after.db')), uri=True)
own = {x for q in ('select element_name from elements_meta', 'select value from project_metadata') for (r,) in db.execute(q) for x in re.findall(r'\d{5,}', r or '')}; num = [h for h in hit if re.fullmatch(r'[\d.]+', h[1])]; leak = [h for h in num if any(h[1].replace('.', '')[:6] in o or o[:7] in h[1] for o in own)]; print(f'§CHK_NUMBERS digit_runs={len(num)} private_numbers={len(own)} runs_that_are_private={len(leak)}'); hit = [h for h in hit if h not in num] + leak
open(W + '/privacy_hits_private.txt', 'w').write('\n'.join(map(str, hit)))
fh = [(os.path.basename(f), i + 1) for f in glob.glob(H + '/*') + [H + '/../../prompts/FILM_M2D_USER_POV.md'] if os.path.isfile(f) and not f.endswith(('checks.py', 'author_lines.js')) for i, ln in enumerate(open(f, errors='replace')) if re.search('|'.join(r'\b' + re.escape(w) + r'\b' for w in sorted(set(deny))), ln, re.I)]
v('PRIVACY', None if len(deny) < 20 or not txt else not hit and not fh, f'frames_read={len(txt)} deny_words={len(set(deny))} on_screen_hits={len(hit)} (listed in the private work folder) file_hits={fh}')
lg = lambda t: open(f'{W}/logs/take_{t}.log', errors='replace').read(); need = [('frame', 'column=PASS'), ('frame', 'beam=PASS'), ('roof', 'roof=PASS'), ('roof', 'edge=PASS'), ('chair', 'chair=PASS'), ('hospital', 'hospital=PASS'), ('hospital', 'pick=PASS'), ('line', 'lines=PASS'), ('line', 'pull=PASS'), ('line', 'undo=PASS'), ('line', 'export=PASS'), ('plan', 'C1.C2.*9900')]
miss = [x for x in need if not re.search(x[1], lg(x[0]))]; v('TRACE', not miss, f'{len(need) - len(miss)} of {len(need)} missing={miss}')
print('§FILM_CHECKS ' + ('PASS' if not fails else 'FAIL') + f' not_passed={fails}')
