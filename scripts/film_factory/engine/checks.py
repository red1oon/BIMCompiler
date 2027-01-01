#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — FILM FACTORY: ONE set of checks for every lesson's film (prompts/FILM_FACTORY.md §5). READ every line; a check that is not in the log has not passed.
#  TAKE every judged step passed in the take's own log, on the lesson and app of this film · STRIP the top band, read back by OCR, holds only keys and clicks of the record (a caption planted in it must FAIL) · K2 no word over a key
#  ASR each spoken line heard in its own place · OPENING no blank or repeated first picture · NUMBERS every number said is a fact read from the model · REFUSED words · LENGTH 45 to 120 s before the closer · LASTCARD names the two BIM engineers · DECODE, STREAMS, LOUD, SILENCE
# usage: ~/.local/share/film_narration/venv/bin/python checks.py <lesson.json> <work> <final.mp4>
import os; os.environ['HF_HUB_OFFLINE'] = '1'
import sys, re, json, subprocess, io
import numpy as np
from PIL import Image, ImageDraw, ImageFont
LF, W, FIN = sys.argv[1:4]; H = os.path.dirname(os.path.abspath(__file__)); L = json.load(open(LF)); T = json.load(open(W + '/take/take.json')); P = json.load(open(W + '/compose_plan.json')); NM = json.load(open(H + '/' + json.load(open(H + '/apps.json'))[L.get('app', 'modeller')]['names'])); B = W + '/body.mp4'; C0, TOT = P['cover'], P['total']; fails = judged = 0
def v(n, ok, d):
    global fails, judged; judged += 1; s = 'INCONCLUSIVE' if ok is None else 'PASS' if ok else 'FAIL'; fails += s != 'PASS'; print(f'§CHK_{n}_VERDICT {s} {d}', flush=True)
run = lambda a: subprocess.run(a, capture_output=True, text=True); lg = open(W + '/take.log').read()
r = re.search(r'§LESSON \S+ mode=take .*', lg); v('TAKE', bool(r) and 'verdict=PASS' in r[0] and ('lesson=' + T['lesson_sha']) in r[0], r[0][:260] if r else 'no result line')
def grab(t, f=B): return Image.open(io.BytesIO(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-ss', '%.3f' % t, '-i', f, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True).stdout)).convert('RGB')
def ocr(im, psm=7): b = io.BytesIO(); im.save(b, 'png'); return ' '.join(subprocess.run(['tesseract', '-', '-', '--psm', str(psm)], input=b.getvalue(), capture_output=True).stdout.decode().split())
sq = lambda s: re.sub(r'[il1|]', 'l', re.sub(r'[^a-z0-9|]', '', s.lower()))   # the reader takes i, l and 1 for each other
def left(im, u):   # what the band says beyond the record of the 3 s before
    if np.asarray(im.crop((195, 4, 1920, 92)).convert('L')).max() < 45: return ''   # nothing is drawn there: the reader makes letters out of plain dark
    z = im.crop((195, 4, 1920, 92)).resize((3450, 176)); E = [e for e in T['events'] if u - 3 <= e['t'] <= u + .05]; s = rest(sq(ocr(z)), E)
    return s if len(s) <= 2 else min(s, rest(sq(boxes(im)), E), key=len)   # read again, box by box, before it is believed
def boxes(im):   # the same band, each key's box read by its inside: read as one line, the frames of Ctrl and A came out as letters ('cert Pa', lessons 3 and 5). What stands in no box is read as it is, so a caption is found both times
    b = np.asarray(im.crop((195, 8, 1920, 88)).convert('L')).astype(float); c = np.where((b > 45).any(0))[0]; out = []
    for g in np.split(c, np.where(np.diff(c) > 9)[0] + 1) if len(c) else []:
        x = b[:, g[0]:g[-1] + 1]; x = x[14:66, 7:-7] if x.shape[1] > 50 and (x[14:66, 1] > 45).all() and (x[14:66, -2] > 45).all() else x; x = x if np.median(x) > 90 else 255 - x; x = np.pad((x - x.min()) / max(1, x.max() - x.min()) * 255, 24, constant_values=255).astype(np.uint8); q = Image.fromarray(x); out.append(ocr(q.resize((q.width * 2, q.height * 2), Image.LANCZOS)))
    return ' '.join(out)
def rest(s, E):
    for w in [sq(x) for x in ('press and pull', 'let go', 'click')] if any(e['k'] != 'key' for e in E) else []: s = s.replace(w, '', 1)
    for c in [''.join(sq(e['cap']) for e in E if e['k'] == 'key')] + [sq(e['cap']) for e in E if e['k'] == 'key']: s = s.replace(c, '', 1) if c else s
    return s
at = sorted({round(e['t'] + d, 2) for e in T['events'] for d in (.8, 1.5)} | set(np.arange(1, T['length'], 6).round(2))); odd = [(u, x) for u in at if u < T['length'] for x in [left(grab(C0 + u), u)] if len(x) > 2]
im = grab(C0 + 1); ImageDraw.Draw(im).text((300, 30), 'Your turn: try this', font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 34), fill=(243, 238, 232)); pl = left(im, 1); v('STRIP', not odd and len(pl) > 2, f'looked at {len(at)} moments, beyond the record={odd[:4]} · planted caption read as "{pl}"')
k = run([sys.executable, H + '/../../film_author_on_the_fly/k2.py', W, W + '/voice_only.mp4', B]).stdout; v('K2', 'K2_VERDICT PASS' in k if k.strip() else None, k.strip().split('\n')[-1][:120] or 'it printed nothing')
a, b, c = (np.asarray(grab(t), float) for t in (C0 + .1, C0 + .5, .6)); v('OPENING', a.std() > 8 and c.std() > 8 and np.abs(a - c).mean() > 5, f'cover contrast={c.std():.1f} first page contrast={a.std():.1f} differ={np.abs(a - c).mean():.1f}')
W_ = 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty hundred thousand'.split(); said = [s[2:].strip() for s in L.get('cover', []) + [x for s in L['steps'] for x in s.get('say', [])]]; src = L.get('numbers', {})
NWD = NM['names_with_digits']   # names that stand on the screen, not sizes
num = [(w, s) for s in said for w in re.findall(r"[a-z]+|\d[\d.,]*", re.sub('|'.join(map(re.escape, NWD)), ' ', s).lower()) if (w in W_ or w[0].isdigit())]; bad = [x for x in num if not (x[0] in src and (src[x[0]] == 'plain' or str(T['facts'].get(src[x[0]])) in (x[0], str(W_.index(x[0]) + 1) if x[0] in W_ else '')))]; v('NUMBERS', not bad, f'numbers said={[n[0] for n in num]} without a source={bad}')
ref = NM['refused_words']; page = open(W + '/page/index.md').read().lower() if os.path.exists(W + '/page/index.md') else ''; hit = [w for w in ref if w in json.dumps(L).lower() or w in page]; v('REFUSED', not hit and bool(page), f'found={hit} page_read={bool(page)}')
v('LENGTH', 45 <= TOT <= 120, f'{TOT:.1f} s before the closer')
d = [float(run(['ffprobe', '-v', 'error', '-select_streams', s, '-show_entries', 'stream=duration', '-of', 'csv=p=0', FIN]).stdout.strip().strip(',')) for s in 'va']; v('STREAMS', abs(d[0] - d[1]) < .1, f'video={d[0]:.2f} audio={d[1]:.2f}')
z = ocr(grab(d[0] - 1.5, FIN), 6); v('LASTCARD', 'Adithya' in z and 'Syafiee' in z and 'BIM ENGINEERS' in z.upper(), z[:110])
e = run(['ffmpeg', '-v', 'error', '-i', FIN, '-f', 'null', '-']).stderr; v('DECODE', not e, f'errors={len(e)}')
l = re.findall(r'I:\s+(-?[\d.]+) LUFS', run(['ffmpeg', '-i', B, '-af', 'ebur128', '-vn', '-f', 'null', '-']).stderr); v('LOUD', abs(float(l[-1]) + 16) <= 1.5, f'I={l[-1]} LUFS')
S = [(x[0], x[0] + x[4]) for x in P['voice']]; gaps = [(round(a[1], 1), round(b[0], 1)) for a, b in zip(S, S[1:]) if b[0] - a[1] > 9]; v('SILENCE', not gaps, f'over 9 s without a word={gaps}')
from faster_whisper import WhisperModel
A = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', W + '/voice_only.mp4', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768; M = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=4); low = []; VJ = json.load(open(W + '/voice/index.json')); VI = {x['wav']: s for s, x in VJ.items()}
FIG = {w: str(i + 1) for i, w in enumerate(W_[:20])}; FIG.update(thirty='30', forty='40', fifty='50', sixty='60', centimetres='cm', centimetre='cm', metres='m', metre='m')   # the listener writes figures and units: '10 cm' is 'ten centimetres'
wd = lambda s: {FIG.get(w, w) for w in re.sub(r"[^a-z0-9 ]", '', re.sub(r'(\d)([a-z])', r'\1 \2', s.lower().replace('-', ' '))).split()}
# a name that voice.py speaks in parts (GardenAdmin = Garden Admin) counts as heard when its letters stand in what was heard, in one word or more; 'Guard and Admin' does not
for t, wav, _, _, du in P['voice']:
    w = wd(VI[wav][2:]); h = ' '.join(s.text for s in M.transcribe(A[int(max(0, t - .1) * 16000):int((t + du + .15) * 16000)], beam_size=5, condition_on_previous_text=False)[0]); g = {a.lower() for a in VJ[VI[wav]].get('names', [])}; z = re.sub('[^a-z0-9]', '', h.lower()); q = len(w & (wd(h) | {a for a in g if a in z})) / len(w); low += [(VI[wav][:40], round(q, 2), h.strip()[:60])] if q < .7 else []
v('ASR', not low, f'lines={len(P["voice"])} heard under 0.70={low}')
print(f'§FILM_CHECKS judged={judged} fails={fails} verdict={"PASS" if not fails and judged >= 13 else "FAIL"}')
