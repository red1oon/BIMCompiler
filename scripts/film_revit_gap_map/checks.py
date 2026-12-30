#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "The Gap Map": the film's own checks (from film_revit_open/checks.py). READ every line; each can say FAIL / INCONCLUSIVE.
#  K2 voice never over a typed key, keys heard (k2.py) · DECODE · FRAMES = cut list · BLACK · LOUD (-16 +/- 1.5 LUFS) · SILENCE (a run over 7 s only on the last card) · ASR (each spoken beat heard in its own slot)
#  PRIVACY: every second of the film read by OCR against the private deny-list (~/.cache/film_revit_open/deny.txt), coordinates, home paths; the same words in every committed file
#  TRACE: each beat's evidence line is really in its take's log
# usage: ~/.local/share/film_narration/venv/bin/python checks.py <work> <film.mp4> <compose.log>
import os; os.environ['HF_HUB_OFFLINE'] = '1'
import sys, re, json, subprocess, tempfile, glob
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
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
# the owner: no awkward silence. A run over 2.5 s in the story is a FAIL
runs = [(round(a, 1), round(z, 1)) for a, z in zip(ss, se)]; bad = [r for r in runs if r[1] - r[0] > 2.5 and r[0] < seg[-1][2] + seg[-1][3] - 2]; v('SILENCE', not bad, f'runs over 2 s={runs} over 2.5 s in the story={bad}')
hs = re.search(r'§HAND_STRIP .*', CL); v('HAND', bool(hs) and hs[0].endswith('PASS'), hs[0][:200] if hs else 'no line')
from faster_whisper import WhisperModel
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', W + '/voice_only.mp4', '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=6); cue = {c['id']: c['say'] for c in json.load(open(W + '/cues.json'))['beats']}
SAY = [('3,051', 'three thousand and fifty one'), ('3051', 'three thousand and fifty one'), ('59 of 59', 'fifty nine of fifty nine'), ('59', 'fifty nine'), ('917', 'nine hundred and seventeen'), ('19', 'nineteen'), ('6,000', 'six thousand'), ('6000', 'six thousand'), ('2,000', 'two thousand'), ('2000', 'two thousand'), ('2 are', 'two are'), ('2 samples', 'two samples'), ('air conditioning', 'air conditioning'), ('us law', 'u s law'), ('9 meters 90', 'nine metres ninety'), ('990', 'nine ninety'), ('14,000', 'fourteen thousand'), ('1000', 'thousand'), ('63,000', 'sixty three thousand'), ('alright', 'all right'), ('c1', 'c one'), ('c2', 'c two'), ('9 meters 40', 'nine metres forty'), ('level 3', 'level three'), ('draftsman', 'draughtsman')]   # the listener's own spelling of the same words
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
dl = os.path.expanduser('~/.cache/film_revit_open/deny.txt'); deny = [w.strip() for w in open(dl) if w.strip()] if os.path.exists(dl) else []
PUBLIC = set(json.load(open(W + '/pick.json'))['S04']) | set(json.load(open(W + '/pick.json'))['finer']) | set(json.load(open(W + '/pick.json'))['S01']) | set(json.load(open(W + '/pick.json'))['S02'])   # element numbers of Autodesk's public samples, seen in the Find lists
P = re.compile(r'/home/|\bS-\d{3}\b|' + '|'.join(r'\b' + re.escape(w) + r'\b' for w in sorted(set(deny))), re.I); CO = re.compile(r'\b\d{6,7}\b|\b\d{2,3}\.\d{4,}\b')
LISTS = [(int(a_) - 1, int(a_ + b_) + 2) for n_, k_, a_, b_ in seg if k_ == 'new']; hit = [(i, mm[0]) for i, t in txt for mm in P.finditer(t)] + [(i, mm[0]) for i, t in txt for mm in CO.finditer(t) if mm[0] not in PUBLIC and not any(z <= i <= y for z, y in LISTS)]   # inside a beat that shows a public sample's own Find list the numbers are that sample's; every other second is held to the rule
# a run of 6 or 7 digits may be an element id of the private files: each is listed and must be looked at, never passed over
open(W + '/privacy_hits_private.txt', 'w').write('\n'.join(map(str, hit)))
fh = [(os.path.basename(f), i + 1) for f in glob.glob(H + '/*') + [H + '/../../prompts/FILM_REVIT_GAP_MAP.md'] if os.path.isfile(f) and not f.endswith('checks.py') for i, ln in enumerate(open(f, errors='replace')) if re.search('|'.join(r'\b' + re.escape(w) + r'\b' for w in sorted(set(deny))), ln, re.I)]
v('PRIVACY', None if len(deny) < 20 or not txt else not hit and not fh, f'frames_read={len(txt)} deny_words={len(set(deny))} on_screen_hits={len(hit)} (listed in the private work folder) file_hits={fh}')
need = dict(plumb=['open', 'pipes', 'seen_pipes', 'pipe1', 'pipe1_shell_off', 'pipe1_in_view', 'fits', 'seen_fits'], cmp_ours=['triangles', 'same_part', 'part_in_view'], cmp_revit=['triangles', 'same_part', 'part_in_view'], hvac=['open', 'ducts', 'seen_ducts', 'duct1', 'duct1_shell_off', 'duct1_in_view'], str=['open', 'beams', 'seen_beams', 'beam1', 'beam1_shell_off', 'beam1_in_view'], arch=['open', 'room', 'seen_room'], turn=['site', 'roof_said', 'full_detail', 'outline'])
lg = {t: open(f'{W}/logs/take_{t}.log', errors='replace').read() for t in need}; miss = [t + '_' + x for t in need for x in need[t] if f'§TAKE_VERDICT {t}_{x}=PASS' not in lg[t]]; tot = sum(map(len, need.values())); v('TRACE', not miss, f'{tot - len(miss)} of {tot} missing={miss}')
import cards as KC; WANT = 'We read the file a licensed user saved. No Autodesk program is disassembled, copied or used, and no Autodesk SDK.|Copyright protects expression, not an idea, system or method of operation.  17 U.S.C. § 102(b)|Studying a product to make an independent program work with it is fair use.  Sega v. Accolade, 977 F.2d 1510 (9th Cir. 1992) · Sony v. Connectix, 203 F.3d 596 (9th Cir. 2000)|Congress wrote an interoperability exemption into the DMCA.  17 U.S.C. § 1201(f)|Reverse engineering is not an improper means under trade-secret law.  18 U.S.C. § 1839(6)(B)'
spec = open(H + '/../../prompts/FILM_REVIT_GAP_MAP.md').read(); v('LAW_TEXT', '|'.join((a_ + '  ' + b_).strip() for a_, b_ in KC.LAW) == WANT and all(t_ in spec for t_ in WANT.split('|')), 'the card\'s five statements equal the given text, and stand in the spec word for word')
tn = [(a_, b_) for n_, _, a_, b_ in seg if n_ == 'turn'][0]; from PIL import Image; import io; rv = got = 0
from PIL import ImageDraw; tpl = Image.new('RGB', (1920, 912), (0, 0, 0)); d_ = ImageDraw.Draw(tpl); d_.text((56, 41), 'Reference: drawn by Autodesk Revit 2025 itself', font=KC.F(22, 1), fill=(255, 255, 255)); t_ = np.asarray(tpl.crop((40, 30, 700, 82)).convert('L')); LET = t_ > 240; PLT = np.zeros_like(LET); PLT[10:40, 14:610] = t_[10:40, 14:610] == 0   # whole-line OCR misread the caption in 3 of 21 seconds where site lines show through its plate; its pixels do not
for i in range(1, int(tn[1])):   # a Revit-drawn picture is on screen when the left edge is its white paper (ours is on dark blue); then the caption's own place, twice as large, must read back
    im = Image.open(io.BytesIO(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(tn[0] + i), '-i', F, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], capture_output=True).stdout)).convert('RGB'); e_ = np.asarray(im.crop((2, 560, 30, 900)))
    if e_.mean() < 200: continue
    rv += 1; c_ = np.asarray(im.crop((40, 198, 700, 250)).convert('L')); got += bool((c_[LET] > 150).mean() > .97 and (c_[PLT] < 90).mean() > .97)
no_cap = np.full((52, 660), 250); red = bool((no_cap[LET] > 150).mean() > .97 and (no_cap[PLT] < 90).mean() > .97)   # control that must fail: white paper with no caption on it
v('REVIT_CAPTION', None if not rv else got == rv and not red, f'seconds with a Revit-drawn picture on screen={rv}, the caption whole on it (its letters and its plate, against the caption as drawn) in {got} ; control with no caption refused={not red}')
cd = open(W + '/logs/cards.log').read(); v('SOURCES', '§MAP_VERDICT PASS' in open(W + '/logs/map_data.log').read() and '§PICK_VERDICT PASS' in open(W + '/logs/pick.log').read() and '§CARDS_VERDICT PASS' in cd and '§PARITY_CARD rendered' in cd and re.search(r'§CUT_BEND .* PASS', CL) is not None and 'text_overflow=0' in CL, 'map, pick, cards, parity card, the bend, no text cut')
print('§FILM_CHECKS ' + ('PASS' if not fails else 'FAIL') + f' not_passed={fails}')
