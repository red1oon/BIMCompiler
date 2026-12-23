#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film M2D user POV (prompts/FILM_M2D_USER_POV.md): the cut. Two frames: ABOVE the user's hand (each key / click of the take, on the frame it was made) and the words spoken; BELOW the real page, uncovered.
# Frames come from the takes only; a beat longer than its take holds its last frame. The pointer is drawn at the take's own mouse place (a headless page has none). Keys: real samples (keys.py); mouse: CC0 samples; voice after the return key.
# usage: python3 compose.py <work> <out.mp4> [alt]     READ the §CUT lines and §COMPOSE_DONE.
import json, os, sys, subprocess, re, wave
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import narration as N, cards as C
W, OUT = sys.argv[1:3]; ALT = 'alt' in sys.argv[3:]; FPS = 24; SH = 168; HERE = os.path.dirname(os.path.abspath(__file__)); TAIL = 0.55
if os.path.exists(OUT): sys.exit('§COMPOSE_FAIL the output exists: ' + OUT)
VO = json.load(open(W + '/voice/voice_index.json')); TK = {}
def take(n):
    if n not in TK: TK[n] = json.load(open(f'{W}/take_{n}/take.json')); TK[n]['n'] = len(TK[n]['frames'])
    return TK[n]
def at(t, v, end=False):
    if v is None: return t['n']
    if isinstance(v, int): return v
    if v.endswith('-keys'):   # the first key of the group that opens this view = the first key after the return before it
        rets = [e['f'] for e in t['events'] if e['kind'] == 'return']; i = [k for k in sorted(t['marks'], key=t['marks'].get)].index(v[:-5]); return next(e['f'] for e in t['events'] if e['f'] > rets[i - 1])
    return t['marks'][v]
plan, t0 = [], 0.0; keys, clicks, voices, subs = [], [], [], []
for bi, b in enumerate(N.BEATS):
    if (b.get('alt') and not ALT) or b['id'] in os.environ.get('SKIP', '').split(','): continue   # SKIP=<beats> for a draft only
    seq, evs, tk = [], [], None; v = VO.get(str(bi)); vd = v['dur'] if v else 0; mk = {}
    for (tn, a, z, rate) in b.get('shot', []):
        t = take(tn); a, z = at(t, a), at(t, z); base = len(seq); tk = tn
        for f in range(a, z): seq += [(tn, f, u / rate if b.get('carry') and str(f + 1) in t.get('cam', {}) and str(f) in t['cam'] and f + 1 < t['n'] else 0) for u in range(rate)]
        for e in t['events']:
            if a <= e['f'] < z or (e['f'] == z and z == t['n']): evs.append(dict(e, t=(base + (e['f'] - a) * rate) / FPS))
        for m, f in t['marks'].items():
            if a <= f < z: mk[m] = (base + (f - a) * rate) / FPS
    r = b.get('voice', 0.5); pressed = [e for e in evs if e['kind'] in ('key', 'return')]
    vs = r if isinstance(r, (int, float)) else (mk[r[5:]] + 0.3 if r.startswith('mark:') else ([e for e in evs if e['kind'] == 'return'][int(r[4:])]['t'] + 0.55 if r.startswith('ret:') else pressed[int(r[3:])]['t'] + 0.6))
    D = max(len(seq) / FPS, vs + vd + TAIL if v else 0, b.get('hold', 0)); nf = int(round(D * FPS)); D = nf / FPS
    for e in evs:
        if e['kind'] in ('key', 'return'): keys.append({'t': t0 + e['t'], 'k': 'r' if e['kind'] == 'return' else 'k'})
        elif e['kind'] == 'click': clicks.append(t0 + e['t'])
    if v:
        voices.append([t0 + vs, v['wav'], b['id']])
        for u in v['turns']: subs.append((t0 + vs + u['start'], t0 + vs + u['end'], u['spk'], u['text']))
    plan.append(dict(b=b, seq=seq, evs=evs, nf=nf, t0=t0)); print('§CUT beat=%s kind=%s start=%.3f D=%.3f take_s=%.2f held_s=%.2f voice_at=%.2f voice_s=%.2f' % (b['id'], 'card' if b.get('card') else 'shot', t0, D, len(seq) / FPS, max(0, D - len(seq) / FPS), t0 + vs, vd)); t0 += D
TOT = t0
def cursor(d, x, y):
    p = [(0, 0), (0, 25), (6, 19), (11, 29), (15, 27), (10, 17), (18, 17)]; d.polygon([(x + a * 1.15, y + c * 1.15) for a, c in p], fill=(255, 255, 255), outline=(0, 0, 0))
def cap(d, x, y, s, hot):
    w = max(66, int(d.textlength(s, font=C.F(30, 1))) + 36); d.rounded_rectangle([x, y, x + w, y + 64], 12, fill=C.CORAL if hot else (30, 38, 54), outline=C.CORAL if hot else C.LINE, width=3)
    d.text((x + w / 2, y + 32), s, font=C.F(30, 1), fill=C.BG if hot else C.OFFW, anchor='mm'); return x + w + 12
def strip(im, p, i, tabs):
    d = ImageDraw.Draw(im); d.rectangle([0, 0, 1920, SH], fill=C.BG); d.line([0, SH - 1, 1920, SH - 1], fill=C.LINE, width=2); d.line([590, 24, 590, SH - 24], fill=C.LINE, width=2); t = i / FPS
    d.text((40, 20), 'MY HAND', font=C.F(20, 1), fill=C.CORAL); d.text((550, 20), p['b'].get('model', '') + '  ·  from IFC' if p['b'].get('model') else '', font=C.F(20), fill=C.GREY, anchor='ra')
    now = [e for e in p['evs'] if e['t'] <= t + 1e-6]; ks = [e for e in now if e['kind'] in ('key', 'return')]; ms = [e for e in now if e['kind'] not in ('key', 'return')]; x = 40
    if ks and (not ms or ms[-1]['t'] < ks[-1]['t'] or t - ks[-1]['t'] < 1.2):
        for e in ks[-6:]: x = cap(d, x, 64, '↵' if e['kind'] == 'return' else e['label'], t - e['t'] < 0.3)
    elif ms:
        e = ms[-1]; hot = t - e['t'] < 0.3 and e['kind'] == 'click'; d.rounded_rectangle([44, 60, 90, 130], 22, fill=(30, 38, 54), outline=C.OFFW, width=3)
        if e['kind'] == 'wheel': d.rounded_rectangle([62, 72, 72, 96], 5, fill=C.CORAL)
        else: d.pieslice([46, 62, 88, 106], *((270, 360) if e['label'] == 'slide' else (180, 270)), fill=C.CORAL if (hot or e['kind'] == 'drag') else C.LINE)
        d.text((112, 95), e['label'], font=C.F(30), fill=C.OFFW, anchor='lm')
    now_s = [s for s in tabs if s[0] - 0.05 <= p['t0'] + t < s[1] + 0.25]
    if now_s:
        s = now_s[-1]; tx = C.wrap(d, s[3], C.F(38), 1230); col = (255, 240, 180) if s[2] == 'F' else (180, 230, 255); bb = d.multiline_textbbox((0, 0), tx, font=C.F(38), spacing=8)
        if tx.count('\n') > 2: C.bad.append(tx); print('§SUB_OVERFLOW ' + tx[:60])
        d.multiline_text((630, (SH - bb[3]) / 2), tx, font=C.F(38 if tx.count('\n') < 2 else 34), fill=col, spacing=8)
silent = W + '/silent.mp4'; ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1920x1080', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', silent], stdin=subprocess.PIPE)
cache = {}; total = 0
def pic(tn, f):
    if (tn, f) not in cache:
        if len(cache) > 3: cache.clear()
        cache[(tn, f)] = Image.open(f'{W}/take_{tn}/{f:05d}.jpg').convert('RGB'); assert cache[(tn, f)].size == (1920, 1080 - SH), cache[(tn, f)].size
    return cache[(tn, f)]
UI = [(16, 8, 278, 47), (533, 504, 747, 546), (549, 559, 731, 594), (6, 562, 46, 602), (1214, 542, 1266, 594)]   # the page's own panels over the canvas: they do not move with the drawing
def carried(tn, f, u):
    """between two real frames of a slow take: the real frame f carried towards f + 1 along the take's own camera (T.cam: two model points on the screen); what it uncovers is filled from the real frame f + 1"""
    A = pic(tn, f)
    if not u: return A
    B = pic(tn, f + 1); t = take(tn); s = t['dsf']; a, z = t['cam'][str(f)], t['cam'][str(f + 1)]; r = (z[2] - z[0]) / (a[2] - a[0]); k = r ** u; w = (k - 1) / (r - 1) if abs(r - 1) > 1e-6 else u
    cx, cy = a[0] + (z[0] - a[0]) * w, a[1] + (z[1] - a[1]) * w; out = None
    for im, c, q in ((B, z, k / r), (A, a, k)):   # screen = (cx, cy) + q * (source - c)
        x0, y0 = (c[0] - cx / q) * s, (c[1] - cy / q) * s; m0 = Image.new('L', A.size, 255); [m0.paste(0, tuple(int(v * s) + e for v, e in zip(q4, (-4, -4, 4, 4)))) for q4 in UI]; m = m0.transform(A.size, Image.AFFINE, (1 / q, 0, x0, 0, 1 / q, y0), Image.NEAREST); g = im.transform(A.size, Image.AFFINE, (1 / q, 0, x0, 0, 1 / q, y0), Image.BICUBIC)
        if out is None: out = A.copy()
        out.paste(g, (0, 0), m)
    for x, y, X, Y in UI: bx = tuple(int(v * s) for v in (x, y, X, Y)); out.paste(A.crop(bx), bx[:2])
    return out
for p in plan:
    b = p['b']; kind = b.get('card')
    if kind in ('cover', 'trial', 'last'): base = getattr(C, kind)()
    if kind == 'author': import author as AU; A_, O_ = AU.sheets(W)
    for i in range(p['nf']):
        im = Image.new('RGB', (1920, 1080), C.BG)
        if kind in ('cover', 'trial', 'last'):
            im = base.copy(); q = min(1, (i + 1) / 10)
            if q < 1: im = Image.blend(Image.new('RGB', im.size, C.BG), im, q)
            if kind == 'cover' or kind == 'trial':
                pass
        elif kind == 'author':
            k = min(1, max(0, (i / FPS - 3.4) / 2.6)); k = k * k * (3 - 2 * k); xw = int(1920 * k); im.paste(A_, (0, SH)); im.paste(O_.crop((0, 0, xw, O_.height)), (0, SH)); d = ImageDraw.Draw(im)
            if 0 < xw < 1920: d.line([xw, SH, xw, 1080], fill=C.CORAL, width=5)
            d.text((1880, 1050), "the engineer's sheet, lines only", font=C.F(26, 1), fill=C.INK, anchor='rs') if xw < 1300 else None
            if xw > 700: d.text((110, 1050), 'ours, from the IFC', font=C.F(26, 1), fill=C.OFFW, anchor='ls')
            strip(im, p, i, subs)
        else:
            tn, f, u = p['seq'][min(i, len(p['seq']) - 1)]; src = carried(tn, f, u); x, y = take(tn)['frames'][f]; s = take(tn)['dsf']; x, y = x * s, y * s; push = b.get('push')
            if push:   # a still beat: the film's own slow move in on the held picture (cx, cy, how far)
                z = 1 + (push[2] - 1) * i / p['nf']; w, h = src.width / z, src.height / z; ox, oy = (src.width - w) * push[0], (src.height - h) * push[1]; src = src.resize(src.size, Image.LANCZOS, box=(ox, oy, ox + w, oy + h)); x, y = (x - ox) * z, (y - oy) * z
            im.paste(src, (0, SH)); d = ImageDraw.Draw(im); cursor(d, x, y + SH); strip(im, p, i, subs)
        ff.stdin.write(im.tobytes()); total += 1
ff.stdin.close(); ff.wait()
json.dump({'keys': keys, 'voice': voices, 'total': TOT}, open(W + '/compose_plan.json', 'w')); json.dump(keys, open(W + '/keys.json', 'w'))
kr = subprocess.run([sys.executable, HERE + '/keys.py', W + '/keys.json', '%.3f' % TOT, W + '/keys.wav'], capture_output=True, text=True); print(kr.stdout.strip())
SR = 48000; n = int(TOT * SR)
def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, '<f4').astype(np.float64)
def lay(items):
    tr = np.zeros(n + SR); [tr.__setitem__(slice(int(t * SR), int(t * SR) + len(a)), tr[int(t * SR):int(t * SR) + len(a)] + a) for t, a in items]; return tr[:n]
def save(tr, f):
    w = wave.open(f, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(tr, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
save(lay([(t, pcm(f)) for t, f, _ in voices]), W + '/voice_raw.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', W + '/voice_raw.wav', '-af', 'loudnorm=I=-16:TP=-2:LRA=11', '-ar', str(SR), '-ac', '1', W + '/voice.wav'], check=True)
m = pcm(os.path.expanduser('~/.local/share/film_narration/mouse_cc0/mouseclick.wav')); m = m / (np.abs(m).max() or 1) * 0.25; mix = pcm(W + '/voice.wav'); mix = np.pad(mix, (0, max(0, n - len(mix))))[:n]; kk = pcm(W + '/keys.wav'); kk = np.pad(kk, (0, max(0, n - len(kk))))[:n]
save(mix, W + '/voice_only.wav'); save(np.clip(mix + kk * 0.8 + lay([(t, m) for t in clicks]), -0.98, 0.98), W + '/mix.wav')
for a, o in ((W + '/voice_only.wav', W + '/voice_only.mp4'), (W + '/mix.wav', OUT)): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', silent, '-i', a, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', o], check=True)
print('§COMPOSE_DONE film=%.2fs frames=%d beats=%d keys=%d clicks=%d text_overflow=%d alt=%s' % (TOT, total, len(plan), len(keys), len(clicks), len(C.bad), ALT))
