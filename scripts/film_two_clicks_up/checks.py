#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Two Clicks Up": the film's own checks. READ every line; each can say FAIL / INCONCLUSIVE. Built from scripts/film_author_on_the_fly/checks.py.
#  K2 no voice over a key, keys heard · DECODE · FRAMES = the cut list · STREAMS picture and sound the same length · BLACK · LOUD · SILENCE · ASR each spoken beat heard in its own slot
#  STRIP the top band read back by OCR holds only what the take recorded (planted failing case: a caption drawn in the band) · PRIVACY home paths and private names on screen · TRACE each beat's evidence line in its take's log
# usage: ~/.local/share/film_narration/venv/bin/python checks.py <work> <body.mp4> <compose.log> <final.mp4>
import os; os.environ['HF_HUB_OFFLINE'] = '1'
import sys, re, json, subprocess, tempfile, glob
import numpy as np
from PIL import Image, ImageDraw, ImageFont
W, F, CL, FIN = sys.argv[1], sys.argv[2], open(sys.argv[3]).read(), sys.argv[4]; H = os.path.dirname(os.path.abspath(__file__)); fails = 0; judged = 0
def v(n, ok, d):
    global fails, judged; s = 'INCONCLUSIVE' if ok is None else 'PASS' if ok else 'FAIL'; fails += s != 'PASS'; judged += 1; print(f'§CHK_{n}_VERDICT {s} {d}', flush=True)
run = lambda a: subprocess.run(a, capture_output=True, text=True)
seg = [(m[1], m[2], float(m[3]), float(m[4])) for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', CL)]; end = seg[-1][2] + seg[-1][3]
k = run([sys.executable, H + '/../film_author_on_the_fly/k2.py', W, W + '/voice_only.mp4', F]).stdout; print(k.strip()); v('K2', 'K2_VERDICT PASS' in k, k.strip().split('\n')[-1][:90])
for nm, f in (('BODY', F), ('FINAL', FIN)): e = run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'null', '-']).stderr; v('DECODE_' + nm, not e, f'errors={len(e)}')
n = int(run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', F]).stdout.strip().strip(',')); v('FRAMES', n == round(end * 24), f'{n} of {round(end * 24)}')
d = [float(run(['ffprobe', '-v', 'error', '-select_streams', s, '-show_entries', 'stream=duration', '-of', 'csv=p=0', FIN]).stdout.strip().strip(',')) for s in ('v', 'a')]; v('STREAMS', abs(d[0] - d[1]) < .1, f'video={d[0]:.3f}s audio={d[1]:.3f}s')
b = re.findall(r'black_start:\S+ black_end:\S+', run(['ffmpeg', '-i', F, '-vf', 'blackdetect=d=0.5:pix_th=0.03', '-an', '-f', 'null', '-']).stderr); v('BLACK', not b, str(b))
l = re.findall(r'I:\s+(-?[\d.]+) LUFS', run(['ffmpeg', '-i', F, '-af', 'ebur128', '-vn', '-f', 'null', '-']).stderr); v('LOUD', abs(float(l[-1]) + 16) <= 1.5, f'I={l[-1]} LUFS')
o = run(['ffmpeg', '-i', F, '-af', 'silencedetect=n=-45dB:d=2', '-vn', '-f', 'null', '-']).stderr; ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', o)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', o)] + [end]
runs = [(round(a, 1), round(z, 1)) for a, z in zip(ss, se)]; bad = [r for r in runs if r[1] - r[0] > 7]; v('SILENCE', not bad, f'runs over 2 s={runs} over 7 s={bad}')
from faster_whisper import WhisperModel
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', W + '/voice_only.mp4', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=4); cue = {c['id']: c['say'] for c in json.load(open(W + '/cues.json'))['beats']}; SAY = [('16', 'sixteen'), ('18', 'eighteen'), ('2 ', 'two ')]
def nm(s):
    s = s.lower()
    for x, y in SAY: s = s.replace(x, y)
    return set(re.sub(r"[^a-z ]", '', s.replace('-', ' ')).split())
low = []
for bid, kd, s0, D in seg:
    if not cue.get(bid): continue
    want = nm(' '.join(x.split(':', 1)[1] for x in cue[bid])); h = ' '.join(s.text for s in m.transcribe(a[int(s0 * 16000):int((s0 + D) * 16000)], beam_size=5, condition_on_previous_text=False)[0]); r = len(want & nm(h)) / len(want); low += [(bid, round(r, 2))] if r < 0.7 else []; print(f'§CHK_ASR beat={bid} words_heard={r:.2f} | {h.strip()}', flush=True)
v('ASR', not low, f'under 0.70: {low}')
T = tempfile.mkdtemp(dir=W)
def grab(t, out): subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-ss', '%.3f' % t, '-i', F, '-frames:v', '1', out]); return Image.open(out).convert('RGB')
def ocr(im): p = T + '/x.png'; im.save(p); return ' '.join(run(['tesseract', p, '-', '--psm', '7']).stdout.split())
sq = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
def band(im, chips):   # what the band says, less what the take recorded: any word left over is the film's own
    t = sq(ocr(im.crop((200, 4, 1920, 106)).resize((3440, 204)))); left = t
    for c in chips:
        if c != 'click': left = left.replace(sq(c), '', 1)
    return t, left
ST = json.load(open(W + '/strip.json')); bad = []; seen = 0; im = None
for bid, s in ST.items():
    if not any(x[0] == bid and x[1] == 'take' for x in seg): continue
    im = grab(s['start'] + s['D'] - .1, T + '/b.png'); cs = [c[1] for c in s['chips']]; t, left = band(im, cs); typed = [sq(c) for c in cs if len(sq(c)) > 3]; miss = [c for c in typed if c not in t]; seen += len(cs); print(f'§CHK_STRIP beat={bid} recorded={cs} read="{t}" left_over="{left}" missing={miss}'); bad += [bid] if len(left) > 6 or miss else []
ImageDraw.Draw(im).text((1200, 40), 'your turn, try it', font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 32), fill=(255, 255, 255)); _, left = band(im, cs); v('STRIP', None if not seen or len(left) <= 6 else not bad, f'acts recorded={seen} beats not equal={bad} planted caption caught={len(left) > 6} ("{left}")')
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', FIN, '-vf', 'fps=1', T + '/o%04d.png']); fr = sorted(glob.glob(T + '/o*.png'))
from concurrent.futures import ThreadPoolExecutor; os.environ['OMP_THREAD_LIMIT'] = '1'; txt = list(enumerate(ThreadPoolExecutor(4).map(lambda p: run(['tesseract', p, '-', '--psm', '11']).stdout, fr))); subprocess.run(['rm', '-r', T])
P = re.compile(r'/home/|/tmp/|' + '|'.join(r'\b' + w + r'\b' for w in ('pj' + 'am', 'mos' + 'que', 'jela' + 'pang', 'jebe' + 'l', 'j' + 'kr')), re.I); hit = [(i, mm[0]) for i, t in txt for mm in P.finditer(t)]; v('PRIVACY', None if not txt else not hit, f'pictures read={len(txt)} hits={hit}')
lg = lambda t: open(f'{W}/logs/take_{t}.log', errors='replace').read(); need = [('a', x) for x in ('open=PASS', 'ask=PASS', 'foot=PASS', 'light=PASS', 'steps=PASS', 'hole=PASS', 'undo=PASS', 'redo=PASS')] + [('b', x) for x in ('wall=PASS', 'light=PASS', 'type=PASS', 'close=PASS')]
miss = [x for x in need if x[1] not in lg(x[0])]; v('TRACE', not miss, f'{len(need) - len(miss)} of {len(need)} missing={miss}')
print('§FILM_CHECKS ' + ('PASS' if not fails else 'FAIL') + f' judged={judged} not_passed={fails}')
