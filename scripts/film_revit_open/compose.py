#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit Outside" (prompts/FILM_REVIT_FULLY_OPEN.md): the cut. From film_author_on_the_fly/compose.py; added here: a rate per shot, what the film writes over the picture (title, the list of times, small print, labels), pinned pieces of an earlier film. Two frames: ABOVE the user's hand (only what was really pressed or typed, when it was) and the words spoken; BELOW the real page.
# Pictures: the takes (the frame shown is the last one drawn at that moment, true speed), clips of earlier films (snaps.tsv, cropped to their middle), cards. The pointer is drawn from the take's own mouse track. A beat longer than its shot holds the last frame.
# The closer (scripts/film_closer) is joined at the end by build.sh. usage: python3 compose.py <work> <out.mp4>     READ the §CUT lines and §COMPOSE_DONE; the exit code is not evidence.
import json, os, sys, subprocess, csv, bisect, wave
import numpy as np
from PIL import Image, ImageDraw
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H); import narration as N, cards as C
W, OUT = sys.argv[1:3]; FPS = 24; SH = 168; PH = 1080 - SH; TAIL = .45; SR = 48000; VID = os.path.expanduser('~/Videos/')
if os.path.exists(OUT): sys.exit('§COMPOSE_FAIL the output exists: ' + OUT)
VO = json.load(open(W + '/voice/voice_index.json')); TK = {}; SN = N.OLD
def take(n):
    if n not in TK:
        t = json.load(open(f'{W}/take/{os.environ.get("TAKE", "main")}/take_{n}.json')); t['ts'] = [f['ts'] for f in t['frames']]; t['mt'] = [m[0] for m in t.get('mouse', [])]; t['mk'] = {m['name']: m['t'] for m in t['marks']}; TK[n] = t
    return TK[n]
def when(t, v): a, _, d = v.partition('+'); return t['mk'][a] + float(d or 0)
plan, t0 = [], 0.0; keys, clicks, voices, subs = [], [], [], []
for bi, b in enumerate(N.BEATS):
    if b['kind'] == 'closer': continue
    v = VO.get(str(bi)); vd = v['dur'] if v else 0; segs = []; evs = []; L = b.get('pre', 0.0)   # pre: the first picture held while a line is said, before the hand moves
    if b['kind'] == 'old':
        for r in SN: segs.append(('old', r, L, r['use'])); L += r['use']
    elif b['kind'] == 'new':
        for (tn, a, z, win, rate) in b['shot']:
            t = take(tn); a, z = when(t, a), when(t, z); segs.append(('take', (tn, a, win, rate), L, (z - a) / rate))
            for k in t['keys']:
                if a - 1e-3 <= k['t'] < z: evs.append((L + (k['t'] - a) / rate, k['k'], k.get('c', ''))); keys.append({'t': t0 + L + (k['t'] - a) / rate, 'k': k['k']})
            for m in t.get('mouse', []):
                if m[3] == 'd' and a <= m[0] < z: evs.append((L + (m[0] - a) / rate, 'd')); clicks.append(t0 + L + (m[0] - a) / rate)
                if m[3] == 'u' and a <= m[0] < z: evs.append((L + (m[0] - a) / rate, 'u'))
            for mk in t['marks']:
                if mk['name'].endswith('_file') and a - .3 <= mk['t'] < z + .3: evs.append((L + max(0, mk['t'] - a) / rate, 'f', mk['state']['file']))
                if mk['name'].endswith('_ready') and a - .05 <= mk['t'] < z: C.READY.append((t0 + L + max(0, mk['t'] - a) / rate, mk['state']))
            L += (z - a) / rate
    MK = {}   # a turn may be placed by a mark of the take: 'erp+1.0' = one second after that mark on the film's clock
    for sg in segs:
        if sg[0] == 'take':
            for mn, mt in take(sg[1][0])['mk'].items():
                a0 = sg[1][1]; MK.setdefault(mn, sg[2] + (mt - a0) / sg[1][3]) if a0 - .01 <= mt < a0 + sg[3] * sg[1][3] + .01 else None
    vs = b.get('voice', .4); at = [x if not isinstance(x, str) else MK[x.replace('-', '+').split('+')[0]] + float(x[len(x.replace('-', '+').split('+')[0]):] or 0) for x in b['turns']] if b.get('turns') else None
    if at and v:   # never one line over another
        for q in range(1, len(at)): at[q] = max(at[q], at[q - 1] + v['turns'][q - 1]['end'] - v['turns'][q - 1]['start'] + .15)
    ends = ([a + u['end'] - u['start'] for a, u in zip(at, v['turns'])] if at else [vs + vd]) if v else [0]; D = max(L, ends[-1] + TAIL if v else 0, b.get('hold', b['secs'] if b['kind'] == 'card' else 0)); nf = round(D * FPS); D = nf / FPS
    if v:
        if at:   # each line placed by itself, so that none is spoken over a key
            assert len(at) == len(v['turns']) and all(x >= y + .1 for x, y in zip(at[1:], ends)), (b['id'], at, ends)
            for a, u in zip(at, v['turns']): voices.append([t0 + a, v['wav'], b['id'], max(0, u['start'] - .01), u['end'] + .04]); subs.append((t0 + a, t0 + a + u['end'] - u['start'], u['spk'], u['text']))
        else: voices.append([t0 + vs, v['wav'], b['id'], 0, vd]); subs += [(t0 + vs + u['start'], t0 + vs + u['end'], u['spk'], u['text']) for u in v['turns']]
    plan.append(dict(b=b, segs=segs, nf=nf, t0=t0, evs=sorted(evs))); print('§CUT beat=%s kind=%s start=%.3f D=%.3f shot_s=%.2f held_s=%.2f voice_s=%.2f' % (b['id'], b['kind'], t0, D, L, max(0, D - L), vd)); t0 += D
TOT = t0; C_ = {}
print('§TIMES ' + ' '.join('%s=%s/%s' % (s['name'], s['read'], s['secs']) for _, s in C.READY[:7]))
def frame(tn, ts):
    t = take(tn); i = max(0, bisect.bisect_right(t['ts'], ts) - 1); k = (tn, i)
    if k not in C_:
        if len(C_) > 2: C_.clear()
        C_[k] = Image.open(f"{W}/take/{os.environ.get('TAKE', 'main')}/frames/{t['frames'][i]['file']}").convert('RGB')
    return C_[k]
def withheld(src, b, tn, ts):   # the chart's name column and the status line can say what kind of building this is: covered in the beat that shows them, and the film says so
    if b['id'] != 'build': return src
    K = take(tn)['mk']; st = next(m['state'] for m in take(tn)['marks'] if m['name'] == ('tm_open' if ts < K['tm_shut'] else 'scrub')); src = src.copy(); d = ImageDraw.Draw(src)
    if st.get('gantt'): x, y, w, h = st['gantt']; d.rectangle([x, y + 24, x + 88, y + h], fill=(24, 28, 44))
    if st.get('status'): x, y, w, h = st['status']; d.rectangle([x, y, x + w, y + h], fill=(24, 28, 44))
    return src
def mouse(tn, ts):
    t = take(tn); i = bisect.bisect_right(t['mt'], ts) - 1; return None if i < 0 else t['mouse'][i]
def cursor(d, x, y, down):
    if down: d.ellipse([x - 26, y - 26, x + 26, y + 26], outline=C.CORAL, width=5)
    p = [(0, 0), (0, 25), (6, 19), (11, 29), (15, 27), (10, 17), (18, 17)]; d.polygon([(x + a * 1.5, y + c * 1.5) for a, c in p], fill=(255, 255, 255), outline=(0, 0, 0))
def strip(im, p, t):
    b = p['b']; d = ImageDraw.Draw(im); d.rectangle([0, 0, 1920, SH], fill=C.BG); d.line([0, SH - 1, 1920, SH - 1], fill=C.LINE, width=2); d.line([590, 24, 590, SH - 24], fill=C.LINE, width=2)
    d.text((40, 20), 'MY HAND' if b['kind'] != 'old' else 'FROM OUR EARLIER FILMS', font=C.F(20, 1), fill=C.CORAL); 
    now = [e for e in p['evs'] if e[0] <= t + 1e-6]
    ks = [e for e in now if e[1] in 'kr']; ms = [e for e in now if e[1] in 'du']
    fs = [e for e in now if e[1] == 'f']; last = max(now, key=lambda e: e[0]) if now else None
    if last and last[1] in 'krf':   # the key really pressed, or the file really chosen (the take's own record)
        q = last[2] if last[1] != 'k' else '⌨'; hot = t - last[0] < .3; f = C.F(38 if last[1] != 'f' else 30, 1); w = max(70, int(d.textlength(q, font=f)) + 40); d.rounded_rectangle([40, 62, 40 + w, 134], 12, fill=C.CORAL if hot else (30, 38, 54), outline=C.CORAL if hot else C.LINE, width=3); d.text((40 + w / 2, 98), q, font=f, fill=C.BG if hot else C.OFFW, anchor='mm')
    elif ms and b['kind'] == 'new':
        dn = ms[-1][1] == 'd'; n = sum(1 for e in ms if e[1] == 'd'); d.rounded_rectangle([44, 60, 92, 134], 23, fill=(30, 38, 54), outline=C.OFFW, width=3); d.pieslice([46, 62, 90, 108], 180, 270, fill=C.CORAL if dn or t - ms[-1][0] < .25 else C.LINE)
        d.text((116, 97), 'press and pull' if b.get('pull') and dn else 'click' if not b.get('pull') else 'let go', font=C.F(32), fill=C.OFFW, anchor='lm')
    q = [s for s in subs if s[0] - .05 <= p['t0'] + t < s[1] + .25]
    if q:
        s = q[-1]; tx = C.wrap(d, s[3], C.F(38), 1230); bb = d.multiline_textbbox((0, 0), tx, font=C.F(38), spacing=8)
        if tx.count('\n') > 2: C.bad.append(tx); print('§SUB_OVERFLOW ' + tx[:60])
        d.multiline_text((630, (SH - bb[3]) / 2), tx, font=C.F(38), fill=(255, 240, 180) if s[2] == 'F' else (180, 230, 255), spacing=8)
def old_frames(r):   # the clip, its middle 72 %, laid in the page frame
    q = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(r['start']), '-t', str(r['use'] + .2), '-i', VID + r['file'], '-vf', f'fps={FPS},scale=1920:1080,crop={r['crop']},scale=1920:{PH}:flags=lanczos', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
    a = np.frombuffer(q, np.uint8); return a[:len(a) // (1920 * PH * 3) * (1920 * PH * 3)].reshape(-1, PH, 1920, 3)
silent = W + '/silent.mp4'; ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1920x1080', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', silent], stdin=subprocess.PIPE); total = 0
for p in plan:
    b = p['b']; OF = {}; base = getattr(C, b['id'])() if b['kind'] == 'card' else None
    for i in range(p['nf']):
        t = i / FPS
        if base is not None: q = min(1, (i + 1) / 10); im = base if q == 1 else Image.blend(Image.new('RGB', base.size, C.BG), base, q)
        else:
            s = next((x for x in reversed(p['segs']) if x[2] <= t + 1e-6), p['segs'][0]); u = max(0, min(t - s[2], s[3] - 1e-3)); im = Image.new('RGB', (1920, 1080), C.BG)
            if s[0] == 'old':
                r = s[1]
                if r['id'] not in OF: OF = {r['id']: old_frames(r)}
                a = OF[r['id']]; im.paste(Image.fromarray(a[min(int(u * FPS), len(a) - 1)]), (0, SH))
            else:
                tn, a, win, rate = s[1]; u *= rate; src = frame(tn, a + u); x0, y0, w = win if len(win) == 3 else [win[k] + (win[k + 3] - win[k]) * (lambda q: q * q * (3 - 2 * q))(min(1, u / rate / max(.1, s[3]))) for k in range(3)]; h = w * PH / 1920; k = 1920 / w; src = withheld(src, b, tn, a + u); im.paste(src.resize((1920, PH), Image.LANCZOS, box=(x0, y0, x0 + w, y0 + h)), (0, SH)); d = ImageDraw.Draw(im)
                m = mouse(tn, a + u)
                if m and x0 <= m[1] <= x0 + w and y0 <= m[2] <= y0 + h: cursor(d, (m[1] - x0) * k, (m[2] - y0) * k + SH, m[3] == 'd' or any(0 <= t - e[0] < .22 and e[1] == 'd' for e in p['evs']))
            C.over(im, b, t, p['t0'] + t, p['nf'] / FPS, SH); strip(im, p, t)
        ff.stdin.write(im.tobytes()); total += 1
ff.stdin.close(); ff.wait()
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
for a, o in ((W + '/voice_only.wav', W + '/voice_only.mp4'), (W + '/mix.wav', OUT)): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', silent, '-i', a, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', o], check=True)
print('§COMPOSE_DONE film=%.2fs frames=%d beats=%d keys=%d clicks=%d text_overflow=%d' % (TOT, total, len(plan), len(keys), len(clicks), len(C.bad)))
