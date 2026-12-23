#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film M2D user POV: the film's own checks. READ every line; each can say FAIL / INCONCLUSIVE.
#  K2 voice never over a typed key, keys heard (k2.py) · DECODE · FRAMES = cut list · BLACK · LOUD (-16 +/- 1.5 LUFS) · SILENCE (a run over 7 s only on the last card) · ASR (each spoken beat heard in its own slot)
#  PRIVACY: every second of the film read by OCR against the private deny-list (~/.cache/film_m2d/deny.txt + the words given here apart), coordinates, home paths; the same words in every committed file
#  TRACE: each beat's evidence line is really in its take's log
# usage: ~/.local/share/film_narration/venv/bin/python checks.py <work> <film.mp4> <compose.log>
import sys, os, re, json, subprocess, tempfile, glob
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
runs = [(round(a, 1), round(z, 1)) for a, z in zip(ss, se)]; bad = [r for r in runs if r[1] - r[0] > 7 and r[0] < seg[-1][2] - 1.5]; v('SILENCE', not bad, f'runs over 2 s={runs} over 7 s in the story={bad}')
from faster_whisper import WhisperModel
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', W + '/voice_only.mp4', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=6); cue = {c['id']: c['say'] for c in json.load(open(W + '/cues.json'))['beats']}; nm = lambda s: set(re.sub(r"[^a-z ]", '', s.lower().replace('-', ' ')).split()); low = []
for bid, kd, s0, D in seg:
    if not cue.get(bid): continue
    want = nm(' '.join(x.split(':', 1)[1] for x in cue[bid])); h = ' '.join(s.text for s in m.transcribe(a[int(s0 * 16000):int((s0 + D) * 16000)], beam_size=5, condition_on_previous_text=False)[0]); r = len(want & nm(h)) / len(want); low += [(bid, round(r, 2))] if r < 0.7 else []; print(f'§CHK_ASR beat={bid} words_heard={r:.2f} | {h.strip()}', flush=True)
v('ASR', not low, f'under 0.70: {low}')
T = tempfile.mkdtemp(dir=W); subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', F, '-vf', 'fps=1', T + '/o%04d.png']); fr = sorted(glob.glob(T + '/o*.png'))
txt = [(i, run(['tesseract', p, '-', '--psm', '11']).stdout) for i, p in enumerate(fr)]; open(W + '/ocr.txt', 'w').write('\n'.join(f'{i} ' + ' '.join(t.split()) for i, t in txt)); subprocess.run(['rm', '-r', T])
dl = os.path.expanduser('~/.cache/film_m2d/deny.txt'); deny = [w.strip() for w in open(dl) if w.strip()] if os.path.exists(dl) else []; deny += ['pj' + 'am', 'mos' + 'que', 'res' + 'ave', 'mina' + 'ret', 'mine' + 'rat', 'jela' + 'pang', 'jebe' + 'l', 'j' + 'kr']
P = re.compile(r'/home/|\bS-\d{3}\b|\.(rvt|dxf|ifc)\b|' + '|'.join(r'\b' + re.escape(w) + r'\b' for w in sorted(set(deny))), re.I); CO = re.compile(r'\b\d{6,7}\b|\b\d{2,3}\.\d{4,}\b')
hit = [(i, mm[0]) for i, t in txt for mm in P.finditer(t)] + [(i, mm[0]) for i, t in txt for mm in CO.finditer(t)]; open(W + '/privacy_hits_private.txt', 'w').write('\n'.join(map(str, hit)))
fh = [(os.path.basename(f), i + 1) for f in glob.glob(H + '/*') + [H + '/../../prompts/FILM_M2D_USER_POV.md'] if os.path.isfile(f) and not f.endswith(('checks.py', 'author_lines.js')) for i, ln in enumerate(open(f, errors='replace')) if re.search('|'.join(r'\b' + re.escape(w) + r'\b' for w in sorted(set(deny))), ln, re.I)]
v('PRIVACY', None if len(deny) < 20 or not txt else not hit and not fh, f'frames_read={len(txt)} deny_words={len(set(deny))} on_screen_hits={len(hit)} (listed in the private work folder) file_hits={fh}')
lg = lambda t: open(f'{W}/take_{t}/take.log', errors='replace').read(); need = [('S2', r'§GRID_DETECT source=stated lines=29'), ('S3', r'§PLAN_CAPTION view=c:plan:GROUND FLOOR'), ('S6', r'§PLAN_CAPTION view=c:plan:BASEMENT'), ('S6', r'§PLAN_CAPTION view=c:plan:LEVEL 01'), ('S6', r'§PLAN_CAPTION view=c:plan:ROOF')]
if 'beat=hosp ' in CL: need += [('H1', r'§GRID_DETECT source=inferred'), ('H1', r'§PLAN_CAPTION view=c:plan:Level 3')]
miss = [x for x in need if not re.search(x[1], lg(x[0]))]; v('TRACE', not miss, f'{len(need) - len(miss)} of {len(need)} missing={miss}')
print('§FILM_CHECKS ' + ('PASS' if not fails else 'FAIL') + f' not_passed={fails}')
