#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data Centre cabling, part 2: the ERP": the cut. Part 1's compose.py with two takes (<work>/take/take_e.json: the ERP; <work>/take_p/take_p.json: the contractor's phone), a scroll in the hand strip, typed words that fit their key,
# and the phone drawn in a frame with its card magnified beside it and the fingers where the take's own touch record puts them.
# usage: python3 compose2.py <work> <out.mp4>     READ the §CUT lines and §COMPOSE_DONE; the exit code is not evidence.
import json, os, sys, subprocess, bisect, wave
import numpy as np
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); import narration2 as NR, cards as C
W, OUT = sys.argv[1:3]; FPS = 24; SH, PH = C.SH, C.PH; TAIL = .45; SR = 48000
if os.path.exists(OUT): sys.exit('§COMPOSE_FAIL the output exists: ' + OUT)
VO = json.load(open(W + '/voice/voice_index.json')); TK = {}; NUM, BEATS = NR.beats(W)
DIRS = {'e': 'take', 'p': 'take_p'}
for s_ in 'ep':
    lg = open(f'{W}/logs/take_{s_}.log').read()
    if f'§TAKE_RESULT {s_} PASS' not in lg: sys.exit('§COMPOSE_FAIL the take did not pass: ' + s_)
    t = json.load(open(f'{W}/{DIRS[s_]}/take_{s_}.json')); t['frames'].sort(key=lambda f: f['ts']); t['ts'] = [f['ts'] for f in t['frames']]; t['mt'] = [m[0] for m in t['mouse']]; t['mk'] = {m['name']: m['t'] for m in t['marks']}; t.setdefault('touch', []); TK[s_] = t
# the waits are cut: where nothing was recorded (no picture, no pointer move, no key) for over 0.7 s — the page was busy or not being recorded — that stretch is 0.7 s
def _warp(t):
    stamps = sorted(set(t['ts'] + t['mt'] + [k['t'] for k in t['keys']] + [k['t'] for k in t['touch']])); cut_at, removed, off = [], [0.0], 0.0
    for a, b in zip(stamps, stamps[1:]):
        if b - a > .7: off += b - a - .7; cut_at.append(b); removed.append(off)
    f = lambda x: x - removed[bisect.bisect_right(cut_at, x)]
    # a mark made inside a cut stretch lands at its end
    g = lambda x: f(x) if x in stamps else f(stamps[min(len(stamps) - 1, bisect.bisect_left(stamps, x))]) if bisect.bisect_left(stamps, x) < len(stamps) and stamps[min(len(stamps) - 1, bisect.bisect_left(stamps, x))] - x > .7 else f(x)
    for fr in t['frames']: fr['ts'] = f(fr['ts'])
    for m in t['mouse']: m[0] = f(m[0])
    for k in t['keys']: k['t'] = f(k['t'])
    for k in t['touch']: k['t'] = f(k['t'])
    for n in t['mk']: t['mk'][n] = g(t['mk'][n])
    t['ts'] = [fr['ts'] for fr in t['frames']]; t['mt'] = [m[0] for m in t['mouse']]; print('§CUT_WAITS stretches=%d seconds_cut=%.1f' % (len(cut_at), off))
for s_ in TK: _warp(TK[s_])
def cut(v):
    for q in '+-':
        a, s, d = v.partition(q)
        if s: return a, float(q + d)
    return v, 0.0
def when(t, v): a, d = cut(v); return t['mk'][a] + d
plan, t0 = [], 0.0; keys, clicks, voices, subs = [], [], [], []
for bi, b in enumerate(BEATS):
    v = VO.get(str(bi)); vd = v['dur'] if v else 0; segs = []; evs = []; L = 0.0; kt = []
    for sh in b.get('shot', []):
        sn, a, z, win, rate = sh[:5]; hold = sh[5] if len(sh) > 5 else 0.0; t = TK[sn]; a, z = when(t, a), when(t, z)
        if z < a: sys.exit('§COMPOSE_FAIL beat %s: a shot ends before it starts (%s %s)' % (b['id'], sh[1], sh[2]))
        dur = (z - a) / rate; segs.append((sn, a, win, rate, L, dur, hold))
        for k in t['keys']:
            if a - 1e-3 <= k['t'] < z: x = L + (k['t'] - a) / rate; evs.append((x, k['k'], k['c'])); keys.append({'t': t0 + x, 'k': 'r' if k['c'] in ('Esc', 'Enter') else 'k'}); kt.append(x)
        for k in t['touch']:
            if k['k'] == 'd' and a - 1e-3 <= k['t'] < z: x = L + (k['t'] - a) / rate; evs.append((x, 't', k['w'])); clicks.append(t0 + x) if k['w'] == 'tap' else None
        for m in t['mouse']:
            if m[3] in 'duw' and a <= m[0] < z: x = L + (m[0] - a) / rate; evs.append((x, m[3], (m[1], m[2]))); m[3] == 'd' and clicks.append(t0 + x)
        L += dur + hold
    MK = {}
    for sg in segs:
        for mn, mt in TK[sg[0]]['mk'].items():
            if sg[1] - .05 <= mt <= sg[1] + sg[5] * sg[3] + .05: MK.setdefault(mn, sg[4] + (mt - sg[1]) / sg[3])
    def place(x):
        if not isinstance(x, str): return x
        n, d = cut(x)
        if n in MK: return max(0.0, MK[n] + d)
        for sg in segs:   # a mark just outside the shots: its time is counted from the shot of the same take
            if n in TK[sg[0]]['mk']: return max(0.0, sg[4] + (TK[sg[0]]['mk'][n] - sg[1]) / sg[3] + d)
        sys.exit('§COMPOSE_FAIL beat %s: the mark %s is not in its takes' % (b['id'], n))
    # runs of keys (less than 1 s apart): no line is spoken over one
    runs = []
    for k in sorted(kt):
        if runs and k - runs[-1][1] < 1.0: runs[-1][1] = k
        else: runs.append([k, k])
    turns = v['turns'] if v else []; at = []; want = b.get('turns') or []; prev = None
    for q, u in enumerate(turns):
        du = u['end'] - u['start']; x = place(want[q]) if q < len(want) and want[q] is not None else (b.get('voice', .4) if prev is None else prev + .25)
        if prev is not None: x = max(x, prev + .15)
        for a_, z_ in runs:
            if x < z_ + .3 and x + du > a_ - .12: x = z_ + .3
        at.append(x); prev = x + du
    D = max(L, (prev or 0) + TAIL, b.get('hold', 0)); nf = round(D * FPS); D = nf / FPS
    for x, u in zip(at, turns): voices.append([t0 + x, v['wav'], b['id'], max(0, u['start'] - .01), u['end'] + .04]); subs.append((t0 + x, t0 + x + u['end'] - u['start'], u['spk'], u['text']))
    chip = (place(b['chip'][0]),) + tuple(b['chip'][1:]) if b.get('chip') else None
    plan.append(dict(b=b, segs=segs, nf=nf, t0=t0, D=D, evs=sorted(evs, key=lambda e: e[0]), chip=chip)); print('§CUT beat=%s kind=%s start=%.3f D=%.3f shot_s=%.2f held_s=%.2f voice_s=%.2f lines_at=%s' % (b['id'], b.get('kind', 'page'), t0, D, L, max(0, D - L) if L else 0, vd, [round(x, 2) for x in at])); t0 += D
TOT = t0; CACHE = {}
GAPS = [(round(a[1], 1), round(z[0], 1), z[0] - a[1]) for a, z in zip(sorted(subs), sorted(subs)[1:]) if z[0] - a[1] > 2.4]; print('§GAPS voice silences over 2.4 s: %s' % [(a, z, round(g, 1)) for a, z, g in GAPS])
if os.environ.get('PLAN_ONLY'): sys.exit('§PLAN_ONLY film=%.1f s beats=%d (nothing written)' % (TOT, len(plan)))
def pic(path):
    if path not in CACHE:
        if len(CACHE) > 4: CACHE.clear()
        CACHE[path] = Image.open(path).convert('RGB')
    return CACHE[path]
def frame(sn, ts): t = TK[sn]; return pic(f"{W}/{DIRS[sn]}/frames/{t['frames'][max(0, bisect.bisect_right(t['ts'], ts) - 1)]['file']}")
def cursor(d, x, y, down):
    if down: d.ellipse([x - 26, y - 26, x + 26, y + 26], outline=C.CORAL, width=5)
    p = [(0, 0), (0, 25), (6, 19), (11, 29), (15, 27), (10, 17), (18, 17)]; d.polygon([(x + a * 1.5, y + c * 1.5) for a, c in p], fill=(255, 255, 255), outline=(0, 0, 0))
STRIP = []
def strip(im, p, t):
    d = ImageDraw.Draw(im); d.rectangle([0, 0, 1920, SH], fill=C.BG); d.line([0, SH - 1, 1920, SH - 1], fill=C.LINE, width=2); hand = p['b'].get('kind') != 'card'
    if hand:
        d.line([430, 24, 430, SH - 24], fill=C.LINE, width=2); d.text((40, 20), 'MY HAND', font=C.F(20, 1), fill=C.CORAL); now = [e for e in p['evs'] if e[0] <= t + 1e-6]
        if now:
            e = now[-1]; hot = t - e[0] < .3
            if e[1] == 't':
                q = e[2]; STRIP.append((q, 't')); n_ = 2 if q == 'two fingers' else 1
                for i_ in range(n_): d.ellipse([48 + i_ * 40, 72, 80 + i_ * 40, 104], fill=C.CORAL if hot else (30, 38, 54), outline=C.OFFW, width=3)
                d.text((62 + n_ * 40, 90), q, font=C.F(32), fill=C.OFFW, anchor='lm')
            elif e[1] in 'kr':
                q = e[2]; f = next((C.F(n_, 1) for n_ in (38, 34, 30, 26, 22, 20) if d.textlength(q, font=C.F(n_, 1)) <= 330), C.F(18, 1)); w = max(70, int(d.textlength(q, font=f)) + 40); d.rounded_rectangle([40, 62, 40 + w, 134], 12, fill=C.CORAL if hot else (30, 38, 54), outline=C.CORAL if hot else C.LINE, width=3); d.text((40 + w / 2, 98), q, font=f, fill=C.BG if hot else C.OFFW, anchor='mm'); STRIP.append((q, e[1]))
            else:
                dn = [x for x in now if x[1] == 'd']; pull = (e[1] == 'd' and t - e[0] > .3) or (e[1] == 'u' and dn and np.hypot(e[2][0] - dn[-1][2][0], e[2][1] - dn[-1][2][1]) > 12); word = 'scroll' if e[1] == 'w' else 'press and pull' if pull else 'click'; STRIP.append((word, e[1]))
                d.rounded_rectangle([44, 60, 92, 134], 23, fill=(30, 38, 54), outline=C.OFFW, width=3); d.pieslice([46, 62, 90, 108], 180, 270, fill=C.CORAL if hot or e[1] == 'd' else C.LINE); d.text((116, 97), word, font=C.F(32), fill=C.OFFW, anchor='lm')
    s = [s for s in subs if s[0] - .05 <= p['t0'] + t < s[1] + .25]
    if s:
        s = s[-1]; x0, wd = (470, 1400) if hand else (60, 1800); tx = C.wrap(d, s[3], C.F(38), wd); bb = d.multiline_textbbox((0, 0), tx, font=C.F(38), spacing=8)
        if tx.count('\n') > 2: C.bad.append(tx); print('§SUB_OVERFLOW ' + tx[:60])
        d.multiline_text((x0, (SH - bb[3]) / 2), tx, font=C.F(38), fill=(255, 240, 180) if s[2] == 'F' else (180, 230, 255), spacing=8)
def phone(src, T, now_, card_top):
    """the contractor's phone, whole, with the fingers where the take's record puts them; beside it the card of the same picture, magnified, so that the names of the waypoints can be read"""
    im = Image.new('RGB', (1920, PH), C.BG); d = ImageDraw.Draw(im); vw, vh = T['viewport']; hh = 872; ww = round(hh * vw / vh); x0, y0 = 330, (PH - hh) // 2; z = ww / vw
    d.rounded_rectangle([x0 - 14, y0 - 14, x0 + ww + 14, y0 + hh + 14], 44, fill=(8, 8, 10), outline=(150, 156, 170), width=3)
    scr = src.resize((ww, hh), Image.LANCZOS); mask = Image.new('L', (ww, hh), 0); ImageDraw.Draw(mask).rounded_rectangle([0, 0, ww - 1, hh - 1], 30, fill=255); im.paste(scr, (x0, y0), mask)
    live = [k for k in T['touch'] if now_ - .45 <= k['t'] <= now_ + 1e-6]
    if live:
        k = live[-1]
        for px, py in k['p']: d.ellipse([x0 + px * z - 24, y0 + py * z - 24, x0 + px * z + 24, y0 + py * z + 24], outline=C.CORAL, width=6)
    dsf = src.size[0] / vw; crop = src.crop((0, int((card_top - 6) * dsf), src.size[0], int(746 * dsf))); cw = 900; ch = round(crop.size[1] * cw / crop.size[0]); cx, cy = 880, max(150, PH - ch - 60)
    d.text((cx, cy - 92), "THE CONTRACTOR'S PHONE", font=C.F(34, 1), fill=C.CORAL); d.text((cx, cy - 46), 'the card on it, magnified', font=C.F(26), fill=C.GREY)
    im.paste(crop.resize((cw, ch), Image.LANCZOS), (cx, cy)); d.rectangle([cx - 2, cy - 2, cx + cw + 1, cy + ch + 1], outline=C.LINE, width=2)
    return im
def body(p, t):
    s = next((x for x in reversed(p['segs']) if x[4] <= t + 1e-6), p['segs'][0]); sn, a, win, rate, s0, sl, hold = s
    u = max(0, min(t - s0, sl - 1e-3)); src = frame(sn, a + u * rate); T = TK[sn]; dsf = src.size[0] / T['viewport'][0]
    if win == 'PHONE':
        top = min(m_['rect']['card'][1] for m_ in T['marks'] if 'card' in m_['rect']); im = phone(src, T, a + u * rate, top)
        if p['chip']: C.chip(im, p['chip'][1], p['chip'][2], t - p['chip'][0], 880, 30)
        return im
    q = C.ease(u / max(.1, min(1.4, sl))); x0, y0, w = win if len(win) == 3 else [win[j] + (win[j + 3] - win[j]) * q for j in range(3)]; h = w * PH / 1920; z = 1920 / w
    x0 = max(0, min(x0, T['viewport'][0] - w)); y0 = max(0, min(y0, T['viewport'][1] - h)); im = src.resize((1920, PH), Image.LANCZOS, box=(x0 * dsf, y0 * dsf, (x0 + w) * dsf, (y0 + h) * dsf))
    j = bisect.bisect_right(T['mt'], a + u * rate) - 1; m = T['mouse'][j] if j >= 0 else None
    if m and x0 <= m[1] <= x0 + w and y0 <= m[2] <= y0 + h: cursor(ImageDraw.Draw(im), (m[1] - x0) * z, (m[2] - y0) * z, any(0 <= t - e[0] < .22 and e[1] == 'd' for e in p['evs']))
    if p['chip']: C.chip(im, p['chip'][1], p['chip'][2], t - p['chip'][0], 40, None if len(p['chip']) > 3 else 30)
    return im
silent = W + '/silent.mp4'; ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1920x1080', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-threads', '4', '-pix_fmt', 'yuv420p', silent], stdin=subprocess.PIPE); total = 0; prev = None
for p in plan:
    card = p['b'].get('kind') == 'card'; still_ = pic(f"{W}/card_{p['b']['card']}.png").copy() if card else None
    for i in range(p['nf']):
        t = i / FPS
        if card:
            im = still_.copy(); s = [s for s in subs if s[0] - .05 <= p['t0'] + t < s[1] + .25]
            if s:
                d = ImageDraw.Draw(im); tx = C.wrap(d, s[-1][3], C.F(30), 1800); d.multiline_text((960, 1040), tx, font=C.F(30), fill=(255, 240, 180) if s[-1][2] == 'F' else (180, 230, 255), anchor='md', spacing=6, align='center')
        else: im = Image.new('RGB', (1920, 1080), C.BG); im.paste(body(p, t), (0, SH)); strip(im, p, t)
        if prev is not None and i < 7: im = Image.blend(prev, im, (i + 1) / 8)
        if i == p['nf'] - 1: prev = im.copy()
        ff.stdin.write(im.tobytes()); total += 1
ff.stdin.close(); ff.wait()
own = {str(k['c']) for t in TK.values() for k in t['keys']}; print('§PHONE_TOUCHES shown=%s in_the_take=%s' % (sorted({q for q, e in STRIP if e == 't'}), sorted({k['w'] for k in TK['p']['touch']}))); alien = sorted({q for q, e in STRIP if e in 'kr' and q not in own}); print('§HAND_STRIP texts=%s not_from_the_take=%s %s' % (sorted({q for q, _ in STRIP}), alien, 'FAIL' if alien else 'PASS' if STRIP else 'INCONCLUSIVE'))
json.dump({'keys': keys, 'voice': voices, 'total': TOT, 'subs': subs}, open(W + '/compose_plan.json', 'w')); json.dump(keys, open(W + '/keys.json', 'w'))
print(subprocess.run([sys.executable, H + '/../film_revit_gap_map/keys.py', W + '/keys.json', '%.3f' % TOT, W + '/keys.wav'], capture_output=True, text=True).stdout.strip())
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
