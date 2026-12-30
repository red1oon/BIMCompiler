#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "The Gap Map" (prompts/FILM_REVIT_GAP_MAP.md): the cut. From film_revit_open/compose.py; new here: several takes, the moving map and bars (cards.py), the two bends side by side, Revit's own turn beside ours.
# Two frames: ABOVE the user's hand (only what was really pressed, when it was) and the words spoken; BELOW the page or the picture. A beat with no hand shows no hand. A beat whose take did not PASS stops the build.
# usage: python3 compose.py <work> <out.mp4>     READ the §CUT lines and §COMPOSE_DONE; the exit code is not evidence.
import json, os, sys, subprocess, bisect, wave, glob
import numpy as np
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); import narration as N, cards as C
W, OUT = sys.argv[1:3]; FPS = 24; SH, PH = C.SH, C.PH; TAIL = .45; SR = 48000
if os.path.exists(OUT): sys.exit('§COMPOSE_FAIL the output exists: ' + OUT)
VO = json.load(open(W + '/voice/voice_index.json')); TK = {}
for t in ('plumb', 'cmp_ours', 'cmp_revit', 'hvac', 'str', 'arch', 'turn'):
    if f'§TAKE_RESULT {t} PASS' not in open(f'{W}/logs/take_{t}.log').read(): sys.exit('§COMPOSE_FAIL the take did not pass: ' + t)
def take(n):
    if n not in TK: t = json.load(open(f'{W}/take/take_{n}.json')); t['ts'] = [f['ts'] for f in t['frames']]; t['mt'] = [m[0] for m in t.get('mouse', [])]; t['mk'] = {m['name']: m['t'] for m in t['marks']}; TK[n] = t
    return TK[n]
def cut(v):
    for q in '+-':
        a, s, d = v.partition(q)
        if s: return a, float(q + d)
    return v, 0.0
def when(t, v): a, d = cut(v); return t['mk'][a] + d
plan, t0 = [], 0.0; keys, clicks, voices, subs = [], [], [], []
for bi, b in enumerate(N.BEATS):
    v = VO.get(str(bi)); vd = v['dur'] if v else 0; segs = []; evs = []; L = 0.0
    if b['id'] == 'parity' and not os.path.exists(W + '/parity_map.json'): print('§CUT beat=parity LEFT OUT: parity_map.json is not there'); continue
    for (tn, a, z, win, rate) in b.get('shot', []):
        t = take(tn); a, z = when(t, a), when(t, z); segs.append((tn, a, win, rate, L, (z - a) / rate))
        for k in t['keys']:
            if a - 1e-3 <= k['t'] < z: evs.append((L + (k['t'] - a) / rate, k['k'], k.get('c', ''))); keys.append({'t': t0 + L + (k['t'] - a) / rate, 'k': k['k']})
        for m in t.get('mouse', []):
            if m[3] in 'duw' and a <= m[0] < z: evs.append((L + (m[0] - a) / rate, m[3], (m[1], m[2]))); m[3] == 'd' and clicks.append(t0 + L + (m[0] - a) / rate)
        for mk in t['marks']:
            if mk['name'].endswith('_file') and a - .3 <= mk['t'] < z: evs.append((L + max(0, mk['t'] - a) / rate, 'f', mk['state']['file']))
        L += (z - a) / rate
    MK = {}
    for sg in segs:
        for mn, mt in take(sg[0])['mk'].items():
            if sg[1] - .01 <= mt < sg[1] + sg[5] * sg[3] + .01: MK.setdefault(mn, sg[4] + (mt - sg[1]) / sg[3])
    place = lambda x: x if not isinstance(x, str) else MK[cut(x)[0]] + cut(x)[1]; vs = b.get('voice', .4); at = [place(x) for x in b['turns']] if b.get('turns') else None
    if at:
        for q in range(1, len(at)): at[q] = max(at[q], at[q - 1] + v['turns'][q - 1]['end'] - v['turns'][q - 1]['start'] + .15)
    ends = [a + u['end'] - u['start'] for a, u in zip(at, v['turns'])] if at else [vs + vd]; D = max(L, ends[-1] + TAIL, b.get('hold', 0), b.get('secs', 0)) + b.get('go', 0); nf = round(D * FPS); D = nf / FPS
    lines = [(t0 + a, t0 + a + u['end'] - u['start'], u) for a, u in zip(at, v['turns'])] if at else [(t0 + vs + u['start'], t0 + vs + u['end'], u) for u in v['turns']]
    voices += [[a, v['wav'], b['id'], max(0, u['start'] - .01), u['end'] + .04] for a, _, u in lines]; subs += [(a, z, u['spk'], u['text']) for a, z, u in lines]
    plan.append(dict(b=b, segs=segs, nf=nf, t0=t0, D=D, evs=sorted(evs, key=lambda e: e[0]), chip=(place(b['chip'][0]),) + tuple(b['chip'][1:]) if b.get('chip') else None, ln=[a - t0 for a, _, _ in lines])); print('§CUT beat=%s kind=%s start=%.3f D=%.3f shot_s=%.2f held_s=%.2f voice_s=%.2f' % (b['id'], b['kind'], t0, D, L, max(0, D - L) if L else 0, vd)); t0 += D
TOT = t0; C_ = {}
def pic(path):
    if path not in C_:
        if len(C_) > 5: C_.clear()
        C_[path] = Image.open(path).convert('RGB')
    return C_[path]
def frame(tn, ts): t = take(tn); return pic(f"{W}/take/frames/{t['frames'][max(0, bisect.bisect_right(t['ts'], ts) - 1)]['file']}")
def cursor(d, x, y, down):
    if down: d.ellipse([x - 26, y - 26, x + 26, y + 26], outline=C.CORAL, width=5)
    p = [(0, 0), (0, 25), (6, 19), (11, 29), (15, 27), (10, 17), (18, 17)]; d.polygon([(x + a * 1.5, y + c * 1.5) for a, c in p], fill=(255, 255, 255), outline=(0, 0, 0))
STRIP = []   # every text drawn in the hand strip, for the check that it is the take's own
def strip(im, p, t):
    b = p['b']; d = ImageDraw.Draw(im); d.rectangle([0, 0, 1920, SH], fill=C.BG); d.line([0, SH - 1, 1920, SH - 1], fill=C.LINE, width=2); hand = b['kind'] == 'new'
    if hand:
        d.line([590, 24, 590, SH - 24], fill=C.LINE, width=2); d.text((40, 20), 'MY HAND', font=C.F(20, 1), fill=C.CORAL); now = [e for e in p['evs'] if e[0] <= t + 1e-6]
        if now:
            e = now[-1]; hot = t - e[0] < .3; q = None
            if e[1] in 'krf': q = e[2]; f = C.F(38 if e[1] != 'f' else 21, 1)
            else:
                dn = [x for x in now if x[1] == 'd']; pull = e[1] == 'd' and t - e[0] > .3 or e[1] == 'u' and dn and np.hypot(e[2][0] - dn[-1][2][0], e[2][1] - dn[-1][2][1]) > 12; w = 'scroll' if e[1] == 'w' else 'press and pull' if pull else 'click'; STRIP.append((w, e[1]))
                d.rounded_rectangle([44, 60, 92, 134], 23, fill=(30, 38, 54), outline=C.OFFW, width=3); d.pieslice([46, 62, 90, 108], 180, 270, fill=C.CORAL if hot or e[1] == 'd' else C.LINE); d.text((116, 97), w, font=C.F(32), fill=C.OFFW, anchor='lm')
            if q:
                w = max(70, int(d.textlength(q, font=f)) + 40); d.rounded_rectangle([40, 62, 40 + w, 134], 12, fill=C.CORAL if hot else (30, 38, 54), outline=C.CORAL if hot else C.LINE, width=3); d.text((40 + w / 2, 98), q, font=f, fill=C.BG if hot else C.OFFW, anchor='mm'); STRIP.append((q, e[1]))
                if w > 540 and q not in C.bad: C.bad.append(q)
    s = [s for s in subs if s[0] - .05 <= p['t0'] + t < s[1] + .25]
    if s:
        s = s[-1]; x0, wd = (630, 1230) if hand else (60, 1800); tx = C.wrap(d, s[3], C.F(38), wd); bb = d.multiline_textbbox((0, 0), tx, font=C.F(38), spacing=8)
        if tx.count('\n') > 2: C.bad.append(tx); print('§SUB_OVERFLOW ' + tx[:60])
        d.multiline_text((x0, (SH - bb[3]) / 2), tx, font=C.F(38), fill=(255, 240, 180) if s[2] == 'F' else (180, 230, 255), spacing=8)
def tag(im, t, x, y, a='la', c=C.OFFW, n=26): d = ImageDraw.Draw(im, 'RGBA'); w = d.textlength(t, font=C.F(n, 1)); x = x if a == 'la' else x - w - 32; C.panel(d, [x, y, x + w + 32, y + n + 26]); d.text((x + 16, y + 11), t, font=C.F(n, 1), fill=c)
CJ = [json.load(open(f'{W}/cmp_{k}.json')) for k in ('ours', 'revit')]; VOL = json.load(open(W + '/pick.json'))['finer'][json.load(open(W + '/cmp.json'))['id']]; RV = sorted(glob.glob(W + '/revit_turn/film/*/frame_*.png')); NT = len(take('turn')['frames'])
print('§CUT_BEND triangles ours=%d export=%d ; off Revit\'s own solid by volume, %%: ours=%s export=%s %s' % (CJ[0]['tri'], CJ[1]['tri'], VOL[2], VOL[3], 'PASS' if [CJ[0]['tri'], CJ[1]['tri']] == VOL[:2] and VOL[2] < VOL[3] else 'FAIL'))
def body(p, t):
    b, D = p['b'], p['D']; k = b['kind']
    if k == 'map':
        im = C.map_frame(t, D, D - b['go'])
        if p['ln'][3] < t < D - b['go']: C.chip(im, '50,099 of 56,088', "right, held against Revit's own export", 0, 700, 390)
        return im
    if k == 'why': return C.why_frame(t)
    if k == 'cmp':
        im = Image.new('RGB', (1920, PH), C.BG); i = min(95, int(95 * t / D)); [im.paste(pic(f'{W}/take/frames/cmp_{q}_{i:05d}.jpg'), (x, 0)) for q, x in (('ours', 0), ('revit', 960))]; ImageDraw.Draw(im).line([960, 0, 960, PH], fill=C.OFFW, width=3)
        tag(im, 'OURS, from the .rvt', 40, 30); tag(im, "REVIT'S OWN EXPORT", 1000, 30)
        for q, x, c, n in ((0, 40, C.BLUE, 'ours'), (1, 1000, C.ORANGE, 'the export')): C.chip(im, '%d triangles' % CJ[q]['tri'], "%s: %.1f %% off Revit's own solid" % (n, VOL[2 + q]), t - .6, x, None, c)
        return im
    if k == 'turn':
        i = min(NT - 1, int(t * FPS / 2)); r, o = pic(RV[i]), pic(f'{W}/take/frames/turn_{i:05d}.jpg'); a, c, e = p['ln'][2], p['ln'][4], p['ln'][5]; x = int(1920 - 960 * C.ease((t - a) / 1.0) - 960 * C.ease((t - a - 1.6) / 1.0) + 1060 * C.ease((t - c + .3) / 1.1) + 860 * C.ease((t - e + .4) / 1.1)); y0 = 60; q = o.crop((0, y0, 1920, y0 + PH))
        if x > 0:
            q.paste(r.crop((0, y0, x, y0 + PH)), (0, 0))
            if x < 1920: ImageDraw.Draw(q).line([x, 0, x, PH], fill=C.CORAL, width=5)
        if x > 0: tag(q, 'Reference: drawn by Autodesk Revit 2025 itself', 40, 30, n=22)   # owner, 2026-12-30: fixed on every Revit-drawn frame
        if x < 1500: tag(q, 'OURS, IN THE BROWSER', 1880, 30, 'ra')
        if c < t < e - .4: tag(q, '5 large curved roof pieces: refused by our reader for now, left out. The tower: a plain box in its place. Next work.', 40, PH - 80, 'la', C.OFFW, 25)
        if t > e: tag(q, "The roads: a CAD drawing stored in the Revit file. Not in Revit's own export, not read by us yet. Next work.", 40, PH - 80, 'la', C.OFFW, 25)
        return q
    s = next((x for x in reversed(p['segs']) if x[4] <= t + 1e-6), p['segs'][0]); tn, a, win, rate, s0, sl = s; u = max(0, min(t - s0, sl - 1e-3)); src = frame(tn, a + u * rate); q = C.ease(u / max(.1, min(1.2, sl))); x0, y0, w = win if len(win) == 3 else [win[j] + (win[j + 3] - win[j]) * q for j in range(3)]; h = w * PH / 1920; z = 1920 / w; im = src.resize((1920, PH), Image.LANCZOS, box=(x0, y0, x0 + w, min(912, y0 + h))) if w < 1920 else src.copy()
    T = take(tn); j = bisect.bisect_right(T['mt'], a + u * rate) - 1; m = T['mouse'][j] if j >= 0 else None
    if m and x0 <= m[1] <= x0 + w and y0 <= m[2] <= y0 + h: cursor(ImageDraw.Draw(im), (m[1] - x0) * z, (m[2] - y0) * z, any(0 <= t - e[0] < .22 and e[1] == 'd' for e in p['evs']))
    if p['chip']: C.chip(im, p['chip'][1], p['chip'][2], t - p['chip'][0])
    return im
silent = W + '/silent.mp4'; ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1920x1080', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-threads', '6', '-pix_fmt', 'yuv420p', silent], stdin=subprocess.PIPE); total = 0; prev = None
for p in plan:
    card = p['b']['kind'] == 'card'; still_ = {}
    for i in range(p['nf']):
        t = i / FPS
        if card:   # the words spoken stand at the foot of the card; the tooling rows come in with the second line
            z = p['ln'][1]; q = min(1, max(0, (t - z) / .5)) if p['b']['id'] == 'parity' else 0
            if q not in still_: still_[q] = C.law() if p['b']['id'] == 'law' else C.parity(z + q * .5 + (1e-6 if t >= z else -1e-3), z)
            im = still_[q].copy(); s = [s for s in subs if s[0] - .05 <= p['t0'] + t < s[1] + .25]
            if s: ImageDraw.Draw(im).text((960, 1046), s[-1][3], font=C.F(27), fill=(255, 240, 180) if s[-1][2] == 'F' else (180, 230, 255), anchor='mm')
        else: im = Image.new('RGB', (1920, 1080), C.BG); im.paste(body(p, t), (0, SH)); strip(im, p, t)
        if prev is not None and i < 7: im = Image.blend(prev, im, (i + 1) / 8)
        if i == p['nf'] - 1: prev = im.copy()
        ff.stdin.write(im.tobytes()); total += 1
ff.stdin.close(); ff.wait()
own = {str(k.get('c')) for t in TK.values() for k in t['keys']} | {m['state']['file'] for t in TK.values() for m in t['marks'] if m['name'].endswith('_file')}; alien = sorted({q for q, e in STRIP if e in 'krf' and q not in own}); print('§HAND_STRIP texts=%s not_from_the_take=%s %s' % (sorted({q for q, _ in STRIP}), alien, 'FAIL' if alien else 'PASS' if STRIP else 'INCONCLUSIVE'))
json.dump({'keys': keys, 'voice': voices, 'total': TOT}, open(W + '/compose_plan.json', 'w')); json.dump(keys, open(W + '/keys.json', 'w')); print(subprocess.run([sys.executable, H + '/keys.py', W + '/keys.json', '%.3f' % TOT, W + '/keys.wav'], capture_output=True, text=True).stdout.strip())
n = int(TOT * SR)
def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, '<f4').astype(np.float64)
def fit(a): return np.pad(a, (0, max(0, n - len(a))))[:n]
def lay(items):
    tr = np.zeros(n + 5 * SR)
    for t, a in items: j = int(t * SR); a = a[:max(0, len(tr) - j)]; tr[j:j + len(a)] += a
    return tr[:n]
def save(tr, f): w = wave.open(f, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(tr, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
save(lay([(t, pcm(f)[int(a * SR):int(z * SR) + 1]) for t, f, _, a, z in voices]), W + '/voice_raw.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', W + '/voice_raw.wav', '-af', 'loudnorm=I=-16:TP=-2:LRA=11', '-ar', str(SR), '-ac', '1', W + '/voice.wav'], check=True)
m = pcm(os.path.expanduser('~/.local/share/film_narration/mouse_cc0/mouseclick.wav')); m = m / (np.abs(m).max() or 1) * .25; mix = fit(pcm(W + '/voice.wav')); kk = fit(pcm(W + '/keys.wav'))
save(mix, W + '/voice_only.wav'); save(np.clip(mix + kk * .8 + lay([(t, m) for t in clicks]), -.98, .98), W + '/mix.wav')
for a, o in ((W + '/voice_only.wav', W + '/voice_only.mp4'), (W + '/mix.wav', OUT)): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', silent, '-i', a, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', o], check=True)
print('§COMPOSE_DONE film=%.2fs frames=%d beats=%d keys=%d clicks=%d text_overflow=%d %s' % (TOT, total, len(plan), len(keys), len(clicks), len(C.bad), C.bad))
