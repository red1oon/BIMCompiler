#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Working with the network off": the cut (form of scripts/film_author_on_the_fly/compose.py). Three bands: TOP = the user's hand ONLY (the take's own hand list: what was clicked / pressed, when);
# MIDDLE = the real live page (crop = a window of the page, so the part that changes is large); BOTTOM = the film's words (subtitles) and the "wait cut" tag. A beat longer than its shot holds the last frame.
# The closer (scripts/film_closer) is joined by build.sh. usage: python3 compose.py <work> <out.mp4>   READ the §CUT lines, §HAND and §COMPOSE_DONE; the exit code is not evidence.
import json, os, sys, subprocess, bisect, wave
import numpy as np
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); import narration as N, cards as C
W, OUT = sys.argv[1:3]; FPS = 24; TOP = 130; PH = 840; BOT = TOP + PH; TAIL = .5; SR = 48000; PW, PHH = 1440, 840; TK = None
if os.path.exists(OUT): sys.exit('§COMPOSE_FAIL the output exists: ' + OUT)
T = json.load(open(W + '/take/take_main.json')); TS = [f['ts'] for f in T['frames']]; MT = [m[0] for m in T['mouse']]; MK = {m['name']: m['t'] for m in T['marks']}
for h in T['hand']:
    if h['label'] == 'drag to turn': h['t'] = next(m[0] for m in reversed(T['mouse']) if m[3] == 'd' and m[0] <= h['t'])
T['hand'].sort(key=lambda h: h['t']); VO = json.load(open(W + '/voice/voice_index.json'))
def when(v):
    if '>' in v:
        m, rest = v.split('>'); lab, off = rest.rsplit('+', 1) if '+' in rest[1:] else (rest, 0)
        return next(h['t'] for h in T['hand'] if h['t'] >= MK[m] and h['label'] == lab) + float(off)
    for sep, sg in (('+', 1), ('-', -1)):
        if sep in v: a, d = v.split(sep); return MK[a] + sg * float(d)
    return MK[v]
plan, t0 = [], 0.0; keys, clicks, voices, subs, shown = [], [], [], [], []
for bi, b in enumerate(N.BEATS):
    if b.get('kind') == 'closer': continue
    v = VO.get(str(bi)); segs = []; evs = []; L = 0.0; prev = None
    for a, z, win, spd in b.get('shot', []):
        a, z = when(a), when(z); assert z > a, (b['id'], a, z); cut = prev is not None and a - prev > 2.0; segs.append((L, (z - a) / spd, a, win, cut, spd)); prev = z
        evs += [(L + (h['t'] - a) / spd, h) for h in T['hand'] if a - 1e-3 <= h['t'] < z]
        keys += [{'t': t0 + L + (k['t'] - a) / spd, 'k': k['k']} for k in T['keys'] if a - 1e-3 <= k['t'] < z]
        clicks += [t0 + L + (m[0] - a) / spd for m in T['mouse'] if m[3] == 'd' and a <= m[0] < z]; L += (z - a) / spd
    def local(x):
        if not isinstance(x, str): return x
        m = when(x)
        for Ls, dur, a, _, _, spd in segs:
            if a - 1e-3 <= m <= a + dur * spd + 1e-3: return Ls + (m - a) / spd
        raise SystemExit('§COMPOSE_FAIL turn %s of beat %s is in no shot' % (x, b['id']))
    turns = []
    if v:
        for x, u in zip(b['turns'], v['turns']):
            at = local(x); at = max(at, turns[-1][0] + turns[-1][1] + .25) if turns else at
            turns.append((at, u['end'] - u['start']))
    turns = [t for t, _ in turns]
    ends = [at + u['end'] - u['start'] for at, u in zip(turns, v['turns'])] if v else [0]
    D = max(L, ends[-1] + TAIL if v else 0, b.get('secs', 0)); nf = round(D * FPS); D = nf / FPS
    if v:
        assert len(turns) == len(v['turns']) and all(x >= y + .1 for x, y in zip(turns[1:], ends)), (b['id'], turns, ends)
        for at, u in zip(turns, v['turns']): voices.append([t0 + at, v['wav'], b['id'], max(0, u['start'] - .01), u['end'] + .04]); subs.append((t0 + at, t0 + at + u['end'] - u['start'], u['spk'], u['text']))
    plan.append(dict(b=b, segs=segs, nf=nf, t0=t0, evs=sorted(evs, key=lambda e: e[0])))
    print('§CUT beat=%s kind=%s start=%.3f D=%.3f shot_s=%.2f held_s=%.2f' % (b['id'], b.get('kind', 'take'), t0, D, L, max(0, D - L))); t0 += D
TOT = t0; CACHE = {}
def frame(ts):
    i = max(0, bisect.bisect_right(TS, ts) - 1)
    if i not in CACHE:
        if len(CACHE) > 2: CACHE.clear()
        CACHE[i] = Image.open(W + '/take/frames/' + T['frames'][i]['file']).convert('RGB')
    return CACHE[i]
def cursor(d, x, y, down):
    if down: d.ellipse([x - 28, y - 28, x + 28, y + 28], outline=C.CORAL, width=5)
    p = [(0, 0), (0, 25), (6, 19), (11, 29), (15, 27), (10, 17), (18, 17)]; d.polygon([(x + a * 1.6, y + c * 1.6) for a, c in p], fill=(255, 255, 255), outline=(0, 0, 0))
def band(im, p, t):
    d = ImageDraw.Draw(im); d.rectangle([0, 0, 1920, TOP], fill=C.BG); d.line([0, TOP - 1, 1920, TOP - 1], fill=C.LINE, width=2)
    d.text((40, 50), 'MY HAND', font=C.F(28, 1), fill=C.CORAL); now = [e for e in p['evs'] if e[0] <= t + 1e-6]
    if now:
        at, h = now[-1]; hot = t - at < .45; lab = h['label']; shown.append(lab)
        if h['kind'] in ('type', 'pick'):
            x = 230
            if h['kind'] == 'pick': d.text((230, 65), 'chose', font=C.F(30), fill=C.GREY, anchor='lm'); x = 340
            w = int(d.textlength(lab, font=C.F(44, 1))) + 56; d.rounded_rectangle([x, 26, x + w, 104], 14, fill=(30, 38, 54), outline=C.CORAL, width=3); d.text((x + w / 2, 65), lab, font=C.F(44, 1), fill=C.OFFW, anchor='mm')
        elif h['kind'] == 'key':
            d.text((230, 65), 'key', font=C.F(30), fill=C.GREY, anchor='lm'); d.rounded_rectangle([310, 26, 400, 104], 14, fill=(30, 38, 54), outline=C.CORAL if hot else C.OFFW, width=3); d.text((355, 65), lab, font=C.F(44, 1), fill=C.OFFW, anchor='mm')
        elif h['kind'] == 'open':
            d.text((230, 65), 'opened', font=C.F(30), fill=C.GREY, anchor='lm'); w = int(d.textlength(lab, font=C.F(44, 1))) + 56; d.rounded_rectangle([370, 26, 370 + w, 104], 14, fill=(30, 38, 54), outline=C.CORAL, width=3); d.text((370 + w / 2, 65), lab, font=C.F(44, 1), fill=C.OFFW, anchor='mm')
        else:
            d.rounded_rectangle([230, 24, 282, 106], 26, fill=(30, 38, 54), outline=C.OFFW, width=3); d.pieslice([232, 26, 280, 78], 180, 270, fill=C.CORAL if hot else C.LINE)
            d.text((306, 65), (lab if lab == 'drag to turn' else 'click' if lab == 'click' else 'click  ' + lab), font=C.F(40), fill=C.OFFW, anchor='lm')
    d.rectangle([0, BOT, 1920, 1080], fill=C.BG); d.line([0, BOT, 1920, BOT], fill=C.LINE, width=2)
    q = [s for s in subs if s[0] - .05 <= p['t0'] + t < s[1] + .25]
    if q:
        s = q[-1]; tx = C.wrap(d, s[3].replace('A.I.', 'AI'), C.F(40), 1500)
        if tx.count('\n') > 1: C.bad.append(tx); print('§SUB_OVERFLOW ' + tx[:60])
        d.multiline_text((960, BOT + 55), tx, font=C.F(40), fill=(255, 240, 180) if s[2] == 'F' else (180, 230, 255), anchor='mm', align='center', spacing=8)
    cur = [s for s in p['segs'] if s[0] <= t + 1e-6]
    if cur and cur[-1][5] > 1.05: d.text((1880, BOT + 78), 'played %s× faster' % ('%g' % cur[-1][5]), font=C.F(22), fill=C.GREY, anchor='ra')
    elif any(c and 0 <= t - s[0] < 1.6 for s in p['segs'] for c in [s[4]]): d.text((1880, BOT + 78), 'wait cut', font=C.F(22), fill=C.GREY, anchor='ra')
silent = W + '/silent.mp4'; ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1920x1080', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-threads', '4', silent], stdin=subprocess.PIPE); total = 0
prevwin = None
for p in plan:
    b = p['b']; base = getattr(C, b['id'])() if b.get('kind') == 'card' else None
    for i in range(p['nf']):
        t = i / FPS
        if base is not None: q = min(1, (i + 1) / 10); im = base if q == 1 else Image.blend(Image.new('RGB', base.size, C.BG), base, q)
        else:
            k, s = next((k, s) for k, s in reversed(list(enumerate(p['segs']))) if s[0] <= t + 1e-6); L, dur, a, win, _, spd = s; u = max(0, min(t - L, dur - 1e-3)); ts = a + u * spd; p['ts'] = ts
            frm = p['segs'][k - 1][3] if k else (prevwin or win); e = min(1, (t - L) / .7); e = e * e * (3 - 2 * e)
            x0, y0, w = [frm[j] + (win[j] - frm[j]) * e for j in range(3)]; h = w * PH / 1920
            x0 = (PW - w) / 2 if w > PW else max(0, min(x0, PW - w)); y0 = (PHH - h) / 2 if h > PHH else max(0, min(y0, PHH - h)); z = 1920 / w
            src = frame(ts); pad = Image.new('RGB', (PW + 1000, PHH + 600), C.BG); pad.paste(src, (500, 300))
            im = Image.new('RGB', (1920, 1080), C.BG); im.paste(pad.resize((1920, PH), Image.LANCZOS, box=(x0 + 500, y0 + 300, x0 + 500 + w, y0 + 300 + h)), (0, TOP))
            if b['id'] == 'front' and ts >= MK['front']: C.front_box(im, TOP, PH)
            mi = bisect.bisect_right(MT, ts) - 1
            if mi >= 0:
                m = T['mouse'][mi]
                if x0 <= m[1] <= x0 + w and y0 <= m[2] <= y0 + h:
                    layer = Image.new('RGBA', (1920, PH)); cursor(ImageDraw.Draw(layer), (m[1] - x0) * z, (m[2] - y0) * z, m[3] == 'd'); im.paste(layer, (0, TOP), layer)
            band(im, p, t)
        ff.stdin.write(im.tobytes()); total += 1
    if p['segs']: prevwin = p['segs'][-1][3]
ff.stdin.close(); ff.wait()
rec = [h['label'] for h in T['hand']]; print('§HAND_VERDICT %s labels_drawn=%s take_labels=%d foreign=%s' % ('PASS' if shown and not set(shown) - set(rec) else 'FAIL', sorted(set(shown)), len(rec), sorted(set(shown) - set(rec))))
json.dump({'keys': keys, 'voice': voices, 'total': TOT}, open(W + '/compose_plan.json', 'w')); json.dump(keys, open(W + '/keys.json', 'w')); print(subprocess.run([sys.executable, H + '/keys.py', W + '/keys.json', '%.3f' % TOT, W + '/keys.wav'], capture_output=True, text=True).stdout.strip())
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
# the mix is brought to -16 LUFS as a whole (one gain, peaks limited): a long quiet film pulls the integrated figure down
def lufs(f): return float(__import__('re').findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
lu = lufs(W + '/mix.wav'); gain = -16 - lu
for _ in range(5):   # the limiter takes level back off the key peaks: the gain is corrected until the measured figure is at -16
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', W + '/mix.wav', '-af', 'volume=%.2fdB,alimiter=limit=0.89:level=false' % gain, '-ar', str(SR), W + '/mix_lufs.wav'], check=True); out = lufs(W + '/mix_lufs.wav'); print('§MIX_GAIN in=%.1f LUFS gain=%.2f dB out=%.1f' % (lu, gain, out))
    if abs(out + 16) <= .5: break
    gain += -16 - out
for a, o in ((W + '/voice_only.wav', W + '/voice_only.mp4'), (W + '/mix_lufs.wav', OUT)): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', silent, '-i', a, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', o], check=True)
print('§COMPOSE_DONE film=%.2fs frames=%d beats=%d keys=%d clicks=%d text_overflow=%d' % (TOT, total, len(plan), len(keys), len(clicks), len(C.bad)))
