#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — JASAD tutorial 09 / 10: the film's own checks (from scripts/film_m2d_user_pov/checks.py). READ every line; each can say FAIL / INCONCLUSIVE.
#  K2 · DECODE · FRAMES · BLACK · LOUD · SILENCE · ASR · PRIVACY as there, and:  HAND the corner shows the take's own record, in order · NUMBERS every number word said has a source in out/epNN and equals it ·
#  SCREEN each text a close-up names stands word for word in the log of the same command run apart (or in the file it shows) · MEANS each close-up was found on the screen at its moment and lies inside the picture · GUIDE
#  RED: a wrong number, a changed row and a key left out are planted; each must be caught, else the check itself FAILS.
# usage: ~/.local/share/film_narration/venv/bin/python checks.py <09|10> <work> <film.mp4> <compose.log> <facts.log>
import os; os.environ['HF_HUB_OFFLINE'] = '1'
import sys, re, json, subprocess, tempfile, glob, importlib
import numpy as np
EP, W, F = sys.argv[1:4]; CL = open(sys.argv[4]).read(); FL = open(sys.argv[5]).read(); H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); N = importlib.import_module('lesson' + EP); O = f'{H}/out/' + getattr(N, 'OUT', 'ep' + EP); fails = 0
def v(n, ok, d):
    global fails; s = 'INCONCLUSIVE' if ok is None else 'PASS' if ok else 'FAIL'; fails += s != 'PASS'; print(f'§CHK_{n}_VERDICT {s} {d}', flush=True)
run = lambda a: subprocess.run(a, capture_output=True, text=True); P = json.load(open(f'{W}/plan{EP}.json')); TT = {}
def take(t):
    if t not in TT: TT[t] = json.load(open(f'{W}/take_{t}/take.json'))
    return TT[t]
seg = [(m[1], m[2], float(m[3]), float(m[4])) for m in re.finditer(r'§CUT beat=(\S+) kind=(\S+) start=([\d.]+) D=([\d.]+)', CL)]; end = seg[-1][2] + seg[-1][3]
# HAND
def hand(shown):
    want = []
    for b in N.BEATS:
        for a, z in b.get('shot', []): t = take(b['take']); a, z = (t['marks'][q]['f'] if isinstance(q, str) else q for q in (a, z)); want += [(b['id'], e['kind'], e['label']) for e in t['events'] if a <= e['f'] <= z]
    return want == shown, len(want)
sh = [tuple(x) for x in P['shown']]; ok, n = hand(sh); v('HAND', None if not n else ok and not hand(sh[:3] + sh[4:])[0], f'shown={len(sh)} in_the_take={n} red(a key left out)={"caught" if not hand(sh[:3] + sh[4:])[0] else "MISSED"}')
# NUMBERS
UN = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); TE = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(); NW = re.compile(r'\b(?:(?:' + '|'.join(TE) + r')(?:-(?:' + '|'.join(UN[1:10]) + r'))?|' + '|'.join(UN[2:]) + r'|hundred|thousand|\d[\d.]*\d|\d)\b', re.I)
val = lambda w: w if w[0].isdigit() else str(UN.index(w)) if w in UN else str(20 + 10 * TE.index(w.split('-')[0]) + (UN.index(w.split('-')[1]) if '-' in w else 0))
def source(src, rx):
    if src == 'exercise': return rx
    s = open(f'{O}/{src}').read()
    if src.endswith('.json'): return str(len(json.loads(s)[rx]))
    m = re.findall(rx, s)
    if m and isinstance(m[0], tuple): return str(abs(int(m[0][0]) - int(m[0][1])))   # two numbers: their difference
    return str(m[0]) if m and re.compile(rx).groups else str(len(m))
def numbers(beats):
    bad, n = [], 0
    for b in beats:
        for w in NW.findall(' '.join(x.split(':', 1)[1] for x in b['say'])):
            n += 1; q = b.get('says', {}).get(w.lower()); s = source(*q) if q else None
            if s != val(w.lower()): bad.append((b['id'], w, s))
            print(f'§CHK_NUMBER beat={b["id"]} said={w} source={q[0] if q else None} there={s}')
    return bad, n
bad, n = numbers(N.BEATS); k = next(b for b in N.BEATS if b.get('says') and 'exercise' not in str(b['says'])); w0 = next(iter(k['says'])); red, _ = numbers([dict(k, say=['M: ninety-one'], says={'ninety-one': k['says'][w0]})]); v('NUMBERS', None if not n else not bad and bool(red), f'numbers_said={n} wrong={bad} red(ninety-one)={"caught" if red else "MISSED"}')
# SCREEN
logs = re.sub(r'[ \t]+', ' ', '\n'.join(open(f).read() for f in glob.glob(O + '/*.log')) + '\n' + '\n'.join(getattr(N, 'TYPED', [])) + '\n'.join(open(f).read() for f in glob.glob(O + '/*.txt'))); sq = lambda s: re.sub(r'\s+', ' ', s).strip()
looks = [(m[1], int(m[2]), json.loads(m[3])) for m in re.finditer(r'§LOOK beat=(\S+) line=(\d+) at=\S+ zoom=\S+ text=(.*)', CL)]; UIW = getattr(N, 'UI', []); miss = [(b, t) for b, i, tx in looks for t in tx if sq(t) not in logs and t not in UIW]; print('§CHK_SCREEN_UI editor_words=' + json.dumps([t for b, i, tx in looks for t in tx if t in UIW])); r = sq(looks[1][2][0]) + ' x'; v('SCREEN', None if not looks else not miss and r not in logs, f'texts={sum(len(t) for *_, t in looks)} not_in_the_logs={miss} red(a changed row)={"caught" if r not in logs else "MISSED"}')
want = sum(1 for b in N.BEATS if b.get('take') for L in b.get('look', []) if isinstance(L, dict) and L.get('at')); v('MEANS', None if not want else len(looks) == want and '§LOOK FAIL' not in CL and '§CARD_OVERFLOW' not in CL, f'close_ups={len(looks)} of {want} text_past_its_box={CL.count("§CARD_OVERFLOW")}')
g = re.search(r'§FILM_GUIDE .*', FL); v('GUIDE', bool(g) and 'http=200' in g[0] and 'anchor=Y' in g[0], g[0] if g else 'no line')
k = run([sys.executable, H + '/k2.py', W, EP, F]).stdout; print(k.strip()); v('K2', 'K2_VERDICT PASS' in k, k.strip().split('\n')[-1][:90])
e = run(['ffmpeg', '-v', 'error', '-i', F, '-f', 'null', '-']).stderr; v('DECODE', not e, f'errors={len(e)}')
n = int(run(['ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', F]).stdout.strip().strip(',')); v('FRAMES', n == round(end * 24), f'{n} of {round(end * 24)}')
b = re.findall(r'black_start:\S+ black_end:\S+', run(['ffmpeg', '-i', F, '-vf', 'blackdetect=d=0.5:pix_th=0.03', '-an', '-f', 'null', '-']).stderr); v('BLACK', not b, str(b))
l = re.findall(r'I:\s+(-?[\d.]+) LUFS', run(['ffmpeg', '-i', F, '-af', 'ebur128', '-vn', '-f', 'null', '-']).stderr); v('LOUD', abs(float(l[-1]) + 16) <= 1.5, f'I={l[-1]} LUFS')
o = run(['ffmpeg', '-i', F, '-af', 'silencedetect=n=-45dB:d=2', '-vn', '-f', 'null', '-']).stderr; ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', o)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', o)] + [end]
runs = [(round(a, 1), round(z, 1)) for a, z in zip(ss, se)]; bad = [r for r in runs if r[1] - r[0] > 5 and r[0] < seg[-1][2] - 1.5]; v('SILENCE', not bad, f'runs over 2 s={runs} over 5 s in the story={bad}')
from faster_whisper import WhisperModel
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{W}/voice_only{EP}.mp4', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=4); low = []
def nm(s):
    s = s.lower().replace('’', "'")
    for x, y in N.HEARD: s = s.replace(x.lower(), y)
    return set(re.sub(r"[^a-z ]", ' ', s).split())
for bid, kd, s0, D in seg:
    say = next(b for b in N.BEATS if b['id'] == bid)['say']
    if not say: continue
    want = nm(' '.join(x.split(':', 1)[1] for x in say)); h = ' '.join(s.text for s in m.transcribe(a[int(s0 * 16000):int((s0 + D) * 16000)], beam_size=5, condition_on_previous_text=False)[0]); r = len(want & nm(h)) / len(want); low += [(bid, round(r, 2))] if r < 0.7 else []; print(f'§CHK_ASR beat={bid} words_heard={r:.2f} | {h.strip()}', flush=True)
v('ASR', not low, f'under 0.70: {low}')
T = tempfile.mkdtemp(dir=W); subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', F, '-vf', 'fps=1', T + '/o%04d.png']); fr = sorted(glob.glob(T + '/o*.png'))
txt = [(i, run(['tesseract', p, '-', '--psm', '11']).stdout) for i, p in enumerate(fr)]; subprocess.run(['rm', '-r', T]); deny = ['pj' + 'am', 'mos' + 'que', 'res' + 'ave', 'mina' + 'ret', 'jela' + 'pang', 'jebe' + 'l', 'j' + 'kr', 'sys' + 'nova', 'cita' + 'global']
PV = re.compile(r'/home/|/tmp/|red1@|wt-ootb|' + '|'.join(r'\b' + re.escape(w) + r'\b' for w in deny), re.I)   # whole words: "beforeSave" holds one of the names by its letters only
assert PV.search('at the ' + deny[2] + ' site') and not PV.search('beforeSave'); hit = [(i, x[0]) for i, t in txt for x in PV.finditer(t)]; tk = [(t, i) for t in TT for i, s in TT[t]['screens'].items() for k in s for r in s[k] if PV.search(r['t'])]
v('PRIVACY', None if len(txt) < 30 else not hit and not tk, f'frames_read={len(txt)} on_screen_hits={hit[:6]} in_the_takes_text={tk[:6]}')
print('§FILM_CHECKS ep=' + EP + ' ' + ('PASS' if not fails else 'FAIL') + f' not_passed={fails}')
