#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Two Clicks Up" (prompts/FILM_STAIRS.md): the cut. Three bands: TOP the user's hand, ONLY what the take's record holds (clicks, keys), on the picture where it was made (owner, 2026-12-24) ·
# MIDDLE the real page · BOTTOM the words spoken. Built from scripts/film_author_on_the_fly/compose.py. Each beat = one take from its mark <id> to <id>_end, no cut inside. The voice starts where the take marked it.
# The closer (scripts/film_closer) is joined at the end by build.sh. usage: python3 compose.py <work> <out.mp4>     READ the §CUT, §SAY, §STRIP lines and §COMPOSE_DONE; the exit code is not evidence.
import json, os, sys, subprocess, bisect, wave
import numpy as np
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); import narration as N, cards as C
W, OUT = sys.argv[1:3]; FPS = 24; TOP, PH, BOT = 112, 840, 128; SR = 48000; TAIL = .5
if os.path.exists(OUT): sys.exit('§COMPOSE_FAIL the output exists: ' + OUT)
VO = json.load(open(W + '/voice/voice_index.json')); TK = {}
def take(n):
    if n not in TK: t = json.load(open(f'{W}/take/{n}/take_{n}.json')); t['ts'] = [f['ts'] for f in t['frames']]; t['mt'] = [m[0] for m in t['mouse']]; t['mk'] = {m['name']: m['t'] for m in t['marks']}; t['k'] = t['dsf']; TK[n] = t
    return TK[n]
def chips(evs):   # the hand, one chip per act: a click · a run of typed characters · a single key; nothing else can enter
    out = []
    for t, k, c in evs:
        if k == 'click': out.append([t, 'click', 'click'])
        elif len(c) == 1 and k == 'k' and out and out[-1][1] == 'text' and t - out[-1][3] < 1.2: out[-1][2] += c; out[-1][3] = t
        elif len(c) == 1 and k == 'k': out.append([t, 'text', c, t])
        else: out.append([t, 'key', c])
    return out
plan, t0 = [], 0.0; keys, clicks, voices, subs, strip_log = [], [], [], [], {}
for bi, b in enumerate(N.BEATS):
    if b['kind'] == 'closer': continue
    v = VO.get(str(bi)); evs = []; says = []
    if b['kind'] == 'card': D = max(b['secs'], (v['dur'] + .5 + TAIL) if v else 0); a = 0; says = [(.5 + u['start'], u) for u in v['turns']] if v else []
    else:
        t = take(b['take']); a, z = t['mk'][b['id']], t['mk'][b['id'] + '_end']; D = z - a
        for k in t['keys']:
            if a - 1e-6 <= k['t'] < z: evs.append((k['t'] - a, k['k'], k['c'])); keys.append({'t': t0 + k['t'] - a, 'k': k['k']})
        for c in t['clicks']:
            if a - 1e-6 <= c < z: evs.append((c - a, 'click', 'click')); clicks.append(t0 + c - a)
        for i, u in enumerate(v['turns'] if v else []): says.append((t['mk'][f"say_{b['id']}_{i}"] - a, u))
        D = max(D, max([s + u['end'] - u['start'] for s, u in says] or [0]) + TAIL)
    nf = round(D * FPS); D = nf / FPS; evs.sort(key=lambda e: e[0]); strip_log[b['id']] = dict(start=t0, D=D, chips=[[round(c[0], 3), c[2]] for c in chips(evs)])
    for i, (s, u) in enumerate(says):
        if i and s < says[i - 1][0] + says[i - 1][1]['end'] - says[i - 1][1]['start']: sys.exit('§COMPOSE_FAIL two lines overlap in ' + b['id'])
        voices.append([t0 + s, v['wav'], b['id'], max(0, u['start'] - .01), u['end'] + .04]); subs.append((t0 + s, t0 + s + u['end'] - u['start'], u['spk'], u['text'])); print('§SAY beat=%s at=%.2f to=%.2f %s: %s' % (b['id'], t0 + s, subs[-1][1], u['spk'], u['text']))
    plan.append(dict(b=b, a=a, nf=nf, t0=t0, evs=evs)); print('§CUT beat=%s kind=%s start=%.3f D=%.3f' % (b['id'], b['kind'], t0, D)); print('§STRIP beat=%s %s' % (b['id'], strip_log[b['id']]['chips'])); t0 += D
TOT = t0; C_ = {}; json.dump(strip_log, open(W + '/strip.json', 'w'))
def frame(tn, ts):
    t = take(tn); i = max(0, bisect.bisect_right(t['ts'], ts + 1e-6) - 1); k = (tn, i)
    if k not in C_:
        if len(C_) > 2: C_.clear()
        C_[k] = Image.open(f"{W}/take/{tn}/frames/{t['frames'][i]['file']}").convert('RGB')
    return C_[k]
def window(b, ts):   # the part of the page in view (page pixels, 1920 wide), eased over .9 s from one window to the next
    t = take(b['take']); cur = (0, 0, 1920)
    for ref, w in b.get('win', []):
        n, _, off = ref.partition('+'); s = t['mk'][n] + float(off or 0)
        if ts >= s: q = min(1, (ts - s) / .9); q = q * q * (3 - 2 * q); cur = tuple(x + (y - x) * q for x, y in zip(cur, w))
    return cur
def cursor(d, x, y, down):
    if down: d.ellipse([x - 26, y - 26, x + 26, y + 26], outline=C.CORAL, width=5)
    p = [(0, 0), (0, 25), (6, 19), (11, 29), (15, 27), (10, 17), (18, 17)]; d.polygon([(x + a * 1.6, y + c * 1.6) for a, c in p], fill=(255, 255, 255), outline=(0, 0, 0))
def strip(d, evs, t):
    d.rectangle([0, 0, 1920, TOP], fill=C.BG); d.line([0, TOP - 1, 1920, TOP - 1], fill=C.LINE, width=2); d.text((40, TOP / 2), 'MY HAND', font=C.F(22, 1), fill=C.CORAL, anchor='lm')
    row = chips([e for e in evs if e[0] <= t + 1e-6]); f = C.F(34, 1); w = lambda c: 58 if c[1] == 'click' else max(62, int(d.textlength(c[2], font=f)) + 38)
    row = row[next((i for i in range(len(row)) if sum(w(c) + 16 for c in row[i:]) <= 1600), len(row)):]; x = 210
    for c in row:
        hot = t - (c[3] if c[1] == 'text' else c[0]) < .3; cw = w(c)
        if c[1] == 'click': d.rounded_rectangle([x + 8, 22, x + 50, 90], 20, fill=(30, 38, 54), outline=C.OFFW, width=3); d.pieslice([x + 10, 24, x + 48, 66], 180, 270, fill=C.CORAL if hot else (120, 128, 145))
        else: d.rounded_rectangle([x, 24, x + cw, 88], 12, fill=C.CORAL if hot else (30, 38, 54), outline=C.CORAL if hot else C.LINE, width=3); d.text((x + cw / 2, 56), c[2], font=f, fill=C.BG if hot else C.OFFW, anchor='mm')
        x += cw + 16
def words(d, t):
    y0 = TOP + PH; d.rectangle([0, y0, 1920, 1080], fill=C.BG); d.line([0, y0, 1920, y0], fill=C.LINE, width=2); q = [s for s in subs if s[0] - .05 <= t < s[1] + .3]
    if q:
        s = q[-1]; f = C.F(38); tx = C.wrap(d, s[3], f, 1760)
        if tx.count('\n') > 1: C.bad.append(tx); print('§SUB_OVERFLOW ' + tx[:60])
        d.multiline_text((960, y0 + BOT / 2), tx, font=f, fill=(255, 240, 180) if s[2] == 'F' else (180, 230, 255), spacing=8, anchor='mm', align='center')
silent = W + '/silent.mp4'; ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1920x1080', '-r', str(FPS), '-i', '-', '-threads', '6', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', silent], stdin=subprocess.PIPE); total = 0
for p in plan:
    b = p['b']; base = getattr(C, b['id'])() if b['kind'] == 'card' else None
    for i in range(p['nf']):
        t = i / FPS
        if base is not None: q = min(1, (i + 1) / 10); im = base if q == 1 else Image.blend(Image.new('RGB', base.size, C.BG), base, q)
        else:
            tk = take(b['take']); ts = min(p['a'] + t, tk['mk'][b['id'] + '_end']); src = frame(b['take'], ts); x0, y0, w = window(b, ts); h = w * PH / 1920; k = 1920 / w; g = src.size[0] / 1920; im = Image.new('RGB', (1920, 1080), C.BG)
            im.paste(src if w == 1920 and src.size == (1920, PH) else src.resize((1920, PH), Image.LANCZOS, box=(x0 * g, y0 * g, min(src.size[0], (x0 + w) * g), min(src.size[1], (y0 + h) * g))), (0, TOP)); d = ImageDraw.Draw(im); j = bisect.bisect_right(tk['mt'], ts + 1e-6) - 1
            if j >= 0:
                m = tk['mouse'][j]; mx, my = m[1] * tk['k'], m[2] * tk['k']
                if x0 <= mx <= x0 + w and y0 <= my <= y0 + h: cursor(d, (mx - x0) * k, (my - y0) * k + TOP, any(0 <= t - e[0] < .25 and e[1] == 'click' for e in p['evs']))
            words(d, p['t0'] + t); strip(d, p['evs'], t)
        ff.stdin.write(im.tobytes()); total += 1
ff.stdin.close(); ff.wait()
json.dump({'keys': keys, 'voice': voices, 'total': TOT}, open(W + '/compose_plan.json', 'w')); json.dump(keys, open(W + '/keys.json', 'w')); print(subprocess.run([sys.executable, H + '/../film_author_on_the_fly/keys.py', W + '/keys.json', '%.3f' % TOT, W + '/keys.wav'], capture_output=True, text=True).stdout.strip())
n = int(TOT * SR)
def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, '<f4').astype(np.float64)
def fit(a): return np.pad(a, (0, max(0, n - len(a))))[:n]
def lay(items):
    tr = np.zeros(n + 5 * SR)
    for t, a in items: j = int(t * SR); a = a[:max(0, len(tr) - j)]; tr[j:j + len(a)] += a
    return tr[:n]
def save(tr, f):
    w = wave.open(f, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(tr, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
save(lay([(t, pcm(f)[int(a * SR):int(z * SR) + 1]) for t, f, _, a, z in voices]), W + '/voice_raw.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', W + '/voice_raw.wav', '-af', 'loudnorm=I=-16:TP=-2:LRA=11', '-ar', str(SR), '-ac', '1', W + '/voice.wav'], check=True)
m = pcm(os.path.expanduser('~/.local/share/film_narration/mouse_cc0/mouseclick.wav')); m = m / (np.abs(m).max() or 1) * .25; mix = fit(pcm(W + '/voice.wav')); kk = fit(pcm(W + '/keys.wav'))
save(mix, W + '/voice_only.wav'); save(np.clip(mix + kk * .8 + lay([(t, m) for t in clicks]), -.98, .98), W + '/mix.wav')
for a, o in ((W + '/voice_only.wav', W + '/voice_only.mp4'), (W + '/mix.wav', OUT)): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', silent, '-i', a, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', o], check=True)
print('§COMPOSE_DONE film=%.2fs frames=%d beats=%d keys=%d clicks=%d text_overflow=%d' % (TOT, total, len(plan), len(keys), len(clicks), len(C.bad)))
