#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — FILM FACTORY: the ONE cutter. Three bands: ABOVE the hand (only the keys and clicks of take.json, when they were made; no word of the film ever stands there), the real page, BELOW the words spoken.
# Everything is read from the take's own record; there is nothing to set for a film. Cover before, the shared closer after (build.sh joins it). READ §CUT_DONE; the exit code is not evidence.
# usage: python3 cut.py <lesson.json> <work>    writes <work>/body.mp4, voice_only.mp4, compose_plan.json, keys.json, card_last.png
import json, os, sys, subprocess, wave, bisect
import numpy as np
from PIL import Image, ImageDraw, ImageFont
L, W = json.load(open(sys.argv[1])), sys.argv[2]; H = os.path.dirname(os.path.abspath(__file__)); T = json.load(open(W + '/take/take.json')); VI = json.load(open(W + '/voice/index.json')); FPS, SR = 24, 48000
VW, VH = 1920, 1080; TOP, PH = 96, 840; BG, CORAL, OFFW, GREY, BLUE, LINE, FC, MC = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255), (52, 60, 78), (255, 240, 180), (180, 230, 255)
_f, bad = {}, []
def F(n, b=0):
    if (n, b) not in _f: _f[(n, b)] = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf' % ('-Bold' if b else ''), n)
    return _f[(n, b)]
def text(d, xy, t, f, fill, anchor='la', maxw=1740, spacing=10):
    b = d.multiline_textbbox(xy, t, font=f, anchor=anchor, spacing=spacing); d.multiline_text(xy, t, font=f, fill=fill, anchor=anchor, spacing=spacing, align='center' if anchor[0] == 'm' else 'left')
    if b[2] - b[0] > maxw or b[0] < 20 or b[2] > VW - 20 or b[3] > VH - 10: bad.append(t[:40]); print('§CUT_OVERFLOW ' + t[:50])
    return b
def wrap(d, t, f, w):
    out, cur = [], ''
    for x in t.split():
        if d.textlength((cur + ' ' + x).strip(), font=f) <= w: cur = (cur + ' ' + x).strip()
        else: out.append(cur); cur = x
    return '\n'.join(out + [cur])
def track(d, y, t, f, fill, sp=7):
    x = VW / 2 - (sum(d.textlength(c, font=f) for c in t) + sp * (len(t) - 1)) / 2
    for c in t: d.text((x, y), c, font=f, fill=fill); x += d.textlength(c, font=f) + sp
def cover():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 250, 'THE MODELLER, STEP BY STEP  ·  %d' % L['unit'], F(34, 1), CORAL); n = 150
    while d.textlength(L['title'], font=F(n, 1)) > 1700: n -= 6
    text(d, (960, 340), L['title'], F(n, 1), OFFW, 'ma'); text(d, (960, 570), wrap(d, L['sub'], F(42), 1500), F(42), GREY, 'ma')
    if L.get('address'): w = d.textlength(L['address'], font=F(50, 1)); d.rounded_rectangle([960 - w / 2 - 50, 750, 960 + w / 2 + 50, 860], 55, outline=BLUE, width=3); text(d, (960, 805), L['address'], F(50, 1), BLUE, 'mm')
    return im
def last():   # the house's last card: people by name in the owner's own words, what it is built with, licence, guide, thanks
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 70, 'WITH THANKS', F(38, 1), CORAL, 8); y = 170
    for h, rows in (('BIM ENGINEERS, SHARING VALUABLE PROJECT WORK EXPERIENCE', [('Adithya S', 'India'), ('Syafiee MR', 'Malaysia')]), ('LEARNED FROM', [('Bonsai, IfcOpenShell', 'Dion Moult and contributors: authoring straight on IFC'), ('buildingSMART', 'IFC; the sample house is its public Duplex')]),
                    ('BUILT WITH', [('Open CASCADE', 'solid shapes · LGPL-2.1'), ('three.js · web-ifc · sql.js', '3D view · IFC reader · database · MIT, MPL-2.0, MIT')])):
        text(d, (110, y), h, F(28, 1), BLUE); y += 52
        for a, b in rows: text(d, (110, y), a, F(30, 1), OFFW, maxw=560); y = text(d, (690, y), wrap(d, b, F(30), 1110), F(30), OFFW, maxw=1130)[3] + 16
        y += 26
    text(d, (110, y), 'key sounds: eklee, qubodup, CC BY 3.0   ·   voices are synthetic   ·   waiting times are cut', F(24), GREY); y += 56; d.line([110, y, 1810, y], fill=LINE, width=2)
    text(d, (110, y + 26), 'Guide: red1oon.github.io/BIMCompiler/ModellerGuide', F(32, 1), BLUE); text(d, (110, y + 82), 'BIM OOTB  ·  MIT licence  ·  red1org@gmail.com  ·  testers are welcome', F(32, 1), OFFW); return im
CV = cover(); last().save(W + '/card_last.png')
# ── time: the cover holds while its line is said, then the take's own clock ──
t, voices, subs = .5, [], []
for s in L.get('cover', []): v = VI[s]; voices.append([t, v['wav'], 'cover', 0, v['dur']]); subs.append((t, t + v['dur'], s[0], s[2:].strip())); t += v['dur'] + .3
C0 = round(max(3.5, t + .4) * FPS) / FPS; key = {s[2:].strip(): v for s, v in VI.items()}
for s in T['say']: voices.append([C0 + s['t'], key[s['text']]['wav'], 'take', 0, s['dur']]); subs.append((C0 + s['t'], C0 + s['t'] + s['dur'], s['who'], s['text']))
TOT = C0 + T['length']; N = round(TOT * FPS); ft = [f['t'] for f in T['frames']]; mt = [m[0] for m in T['mouse']]; EV = T['events']; k = VW / T['view'][0]; pic = {}
def frame(u):
    i = max(0, bisect.bisect_right(ft, u + 1e-6) - 1)
    if i not in pic: pic.clear(); pic[i] = Image.open(f"{W}/take/frames/{T['frames'][i]['file']}").convert('RGB')
    return pic[i]
def window(u):   # the camera goes near and back in 0.7 s
    w, a = [0, 0, T['view'][0]], None
    for x in T['near']:
        if x['t'] > u: break
        q = min(1, (u - x['t']) / .7); q = q * q * (3 - 2 * q); w = [p + (z - p) * q for p, z in zip(a or w, x['win'])]; a = w if q == 1 else w
    return w
def cap(d, x, s, hot, big=0):
    w = max(66, int(d.textlength(s, font=F(34, 1))) + 36); d.rounded_rectangle([x, 16, x + w, 80], 11, fill=CORAL if hot else (30, 38, 54), outline=CORAL if hot else LINE, width=3); d.text((x + w / 2, 48), s, font=F(34, 1), fill=BG if hot else OFFW, anchor='mm'); return x + w + 12
def hand(d, u):   # ONLY what the record holds
    d.rectangle([0, 0, VW, TOP], fill=BG); d.line([0, TOP - 1, VW, TOP - 1], fill=LINE, width=2); d.text((40, 36), 'MY HAND', font=F(20, 1), fill=CORAL)
    E = [e for e in EV if e['t'] <= u + 1e-6]
    if not E: return
    e = E[-1]
    if u - e['t'] > 2.6 and e['k'] != 'down': return
    if e['k'] == 'key':
        run = [e]
        for p in reversed(E[:-1]):
            if p['k'] != 'key' or run[0]['t'] - p['t'] > 1 or p.get('last'): break
            run.insert(0, p)
        x = 200
        if all(r.get('typed') for r in run): cap(d, x, ''.join(r['cap'] for r in run), u - e['t'] < .25)
        else:
            for r in run: x = cap(d, x, r['cap'], u - r['t'] < .5)
        return
    dn = e['k'] == 'down'; hot = dn or u - e['t'] < .3; d.rounded_rectangle([204, 14, 246, 82], 21, fill=(30, 38, 54), outline=OFFW, width=3); d.pieslice([206, 16, 244, 56], 180, 270, fill=CORAL if hot else LINE)
    pull = e['k'] == 'let go' or (dn and any(x['k'] == 'let go' for x in EV if x['t'] > e['t']) and next(x for x in EV if x['t'] > e['t'])['k'] == 'let go')
    d.text((270, 48), 'let go' if e['k'] == 'let go' else 'press and pull' if pull else 'click', font=F(30), fill=OFFW, anchor='lm')
def words(d, t):
    d.rectangle([0, TOP + PH, VW, VH], fill=BG); d.line([0, TOP + PH, VW, TOP + PH], fill=LINE, width=2); q = [s for s in subs if s[0] - .05 <= t < s[1] + .25]
    if not q: return
    s = q[-1]; x = wrap(d, s[3], F(42), 1640); b = d.multiline_textbbox((0, 0), x, font=F(42), spacing=8)
    if x.count('\n') > 1: bad.append(x); print('§CUT_OVERFLOW ' + x[:50])
    d.multiline_text((VW / 2, TOP + PH + (VH - TOP - PH) / 2), x, font=F(42), fill=FC if s[2] == 'F' else MC, anchor='mm', align='center', spacing=8)
def pointer(d, x, y, on):
    if on: d.ellipse([x - 28, y - 28, x + 28, y + 28], outline=CORAL, width=5)
    d.polygon([(x + a * 1.6, y + c * 1.6) for a, c in [(0, 0), (0, 25), (6, 19), (11, 29), (15, 27), (10, 17), (18, 17)]], fill=(255, 255, 255), outline=(0, 0, 0))
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{VW}x{VH}', '-r', str(FPS), '-i', '-', '-threads', '4', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', W + '/silent.mp4'], stdin=subprocess.PIPE); keep = (None, None)
for i in range(N):
    t = i / FPS; u = t - C0
    if u < 0:
        im = CV if i >= 10 else Image.blend(Image.new('RGB', CV.size, BG), CV, (i + 1) / 10); im = im.copy(); d = ImageDraw.Draw(im); q = [s for s in subs if s[0] <= t < s[1] + .2]
        if q: d.text((960, 1000), q[-1][3], font=F(42), fill=FC if q[-1][2] == 'F' else MC, anchor='mm')
    else:
        x0, y0, w = window(u); src = frame(u); sig = (id(src), round(x0, 2), round(y0, 2), round(w, 2))
        if keep[0] != sig: z = T['dsf']; keep = (sig, src.resize((VW, PH), Image.LANCZOS, box=(x0 * z, y0 * z, (x0 + w) * z, (y0 + w * PH / VW) * z)))
        im = Image.new('RGB', (VW, VH), BG); im.paste(keep[1], (0, TOP)); d = ImageDraw.Draw(im); m = T['mouse'][max(0, bisect.bisect_right(mt, u) - 1)]; s = VW / w; E = [e for e in EV if e['k'] != 'key' and e['t'] <= u + 1e-6]
        px, py = (m[1] - x0) * s, (m[2] - y0) * s + TOP
        if 0 <= px <= VW and TOP <= py <= TOP + PH: pointer(d, px, py, bool(E) and (E[-1]['k'] == 'down' or u - E[-1]['t'] < .2))
        hand(d, u); words(d, t)
    ff.stdin.write(im.tobytes())
ff.stdin.close(); ff.wait()
# ── sound: the voice, real key presses, mouse clicks ──
keys = [{'t': C0 + e['t'], 'k': 'r' if e.get('last') else 'k'} for e in EV if e['k'] == 'key']; json.dump({'keys': keys, 'voice': voices, 'total': TOT, 'cover': C0}, open(W + '/compose_plan.json', 'w')); json.dump(keys, open(W + '/keys.json', 'w'))
print(subprocess.run([sys.executable, H + '/../../film_author_on_the_fly/keys.py', W + '/keys.json', '%.3f' % TOT, W + '/keys.wav'], capture_output=True, text=True).stdout.strip()); n = int(TOT * SR)
def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, '<f4').astype(np.float64)
def lay(items):
    a = np.zeros(n + 5 * SR)
    for t, x in items: j = int(t * SR); x = x[:max(0, len(a) - j)]; a[j:j + len(x)] += x
    return a[:n]
def save(a, f): w = wave.open(f, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(a, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
save(lay([(v[0], pcm(v[1])) for v in voices]), W + '/raw.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', W + '/raw.wav', '-af', 'loudnorm=I=-16:TP=-2:LRA=11', '-ar', str(SR), '-ac', '1', W + '/voice.wav'], check=True)
m = pcm(os.path.expanduser('~/.local/share/film_narration/mouse_cc0/mouseclick.wav')); m = m / np.abs(m).max() * .25; vo = np.pad(pcm(W + '/voice.wav'), (0, SR))[:n]; kk = np.pad(pcm(W + '/keys.wav'), (0, SR))[:n] if keys else np.zeros(n)
save(vo, W + '/voice_only.wav'); save(np.clip(vo + kk * .8 + lay([(C0 + e['t'], m) for e in EV if e['k'] == 'down']), -.98, .98), W + '/mix.wav')
for a, o in (('voice_only.wav', 'voice_only.mp4'), ('mix.wav', 'body.mp4')): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', W + '/silent.mp4', '-i', W + '/' + a, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', W + '/' + o], check=True)
print('§CUT_DONE film_s=%.2f frames=%d cover_s=%.2f lines=%d keys=%d clicks=%d overflow=%d' % (TOT, N, C0, len(voices), len(keys), sum(e['k'] == 'down' for e in EV), len(bad)))
