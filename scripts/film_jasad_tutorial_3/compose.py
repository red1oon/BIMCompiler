#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — JASAD tutorial 09 / 10: the cut. Taken from scripts/film_m2d_user_pov/compose.py. Three bands: ABOVE the user's hand (each key / click of the take, on the frame it was made) and the words spoken; the REAL screen, uncovered;
# BELOW what the thing in the close-up means. A close-up is the film's camera moving in on the take's own picture (taken three times larger than shown), to a text found by the editor's own layout (take.json screens).
# usage: python3 compose.py <lesson 09|10> <work> <out.mp4>     READ the §CUT, §LOOK lines and §COMPOSE_DONE.
import json, os, sys, subprocess, re, wave, importlib
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cards as C
EP, W, OUT = sys.argv[1:4]; N = importlib.import_module('lesson' + EP); FPS = 24; TAIL = 0.6; HERE = os.path.dirname(os.path.abspath(__file__)); SH, PH, BAND = C.SH, C.PH, C.BAND; DRAFT = os.environ.get('DRAFT')
if os.path.exists(OUT): sys.exit('§COMPOSE_FAIL the output exists: ' + OUT)
DRY = os.environ.get('DRY')   # DRY=1: only place the beats and the close-ups (lengths guessed from the words), nothing drawn
def guess(say):
    t, u = 0, []
    for s in say: d = 0.38 * (len(s.split()) - 1) + 0.3; u.append(dict(spk=s[0], text=s[3:], start=t, end=t + d)); t += d + 0.8
    return dict(dur=t - 0.8, turns=u, wav='')
VO = {str(i): guess(b['say']) for i, b in enumerate(N.BEATS) if b['say']} if DRY else json.load(open(f'{W}/voice{EP}/voice_index.json')); TK = {}
def take(n):
    if n not in TK: TK[n] = json.load(open(f'{W}/take_{n}/take.json'))
    return TK[n]
FULL = (0.0, 0.0, 1280.0, 1280.0 * PH / 1920); fails = []
def place(t, pic, L):
    """a look -> (the boxes of the texts it names, the camera's view), css px of the take"""
    S = t['screens'][str(pic)][L.get('k', 'term')]; boxes, seen = [], []
    for q in L['at']:   # a text of a row, or (the row, the part of it that is meant)
        rx, part = (q, L.get('part') or q) if isinstance(q, str) else q; r = next((r for r in S if re.search(rx, r['t']) and re.search(part, r['t'])), None)
        if not r: fails.append(rx); print(f'§LOOK FAIL not on the screen: {rx} / {part}'); return None
        m = re.search(part, r['t']); x0, x1 = r['x'][m.start()], r['x'][m.end()]
        if x1 <= x0: x1 = r['x'][m.end() - 1] + (r['x'][m.end() - 1] - x0) / max(1, m.end() - 1 - m.start())   # the character after it is hidden (a pick list's folded detail reports 0): one more average width
        boxes.append((x0 - 3, r['y'], x1 + 3, r['y'] + r['h'])); seen.append(m.group(0))
    if L.get('to'):   # one box from the first row named to the last
        mid = [r for r in S if boxes[0][1] - 1 <= r['y'] <= boxes[-1][1] + 1]; cols = L.get('cols')   # cols: how many of the row's columns belong to it (columns are two spaces apart)
        end = lambda r: r['x'][len(r['t'])] if not cols else r['x'][(list(re.finditer(r'\S+(?: \S+)*', r['t'])) + [None] * 9)[cols - 1].end()]
        boxes = [(min(b[0] for b in boxes), boxes[0][1], max(end(r) for r in mid) + 3, boxes[-1][3])]
    x0, y0, x1, y1 = min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes); px, py = L.get('pad', (22, 34)); w = max(x1 - x0 + 2 * px, (y1 - y0 + 2 * py) * 1920 / PH, 1280 / L.get('zoom', 2.4)); w = min(w, 1280); h = w * PH / 1920
    cx = (x0 + x1) / 2; vx = min(max(cx - w / 2, 0), 1280 - w); vy = min(max((y0 + y1) / 2 - h / 2, 0), FULL[3] - h)
    return boxes, (vx, vy, vx + w, vy + h), seen
def typed(evs):
    """the stretches where the hand types a command: (its first key, its return key), so that the camera can be near the line while it is typed"""
    out, a = [], None
    for e in evs:
        if e['kind'] == 'key' and len(e['label']) == 1 and a is None: a = e['t']
        if e['kind'] == 'return' and a is not None: out.append((a, e['t'])); a = None
    if a is not None: out.append((a, max(e['t'] for e in evs) + 0.5))
    return out
def NEAR(q, f=1.0):   # q = (x, y, zoom[, from when[, x at the last key]]): with the last one the camera goes along a long line as it is typed (f = how much of it is typed)
    x = q[0] + (q[4] - q[0]) * f if len(q) > 4 else q[0]; return (x, q[1], x + 1280 / q[2], q[1] + 1280 / q[2] * PH / 1920)
plan, t0 = [], 0.0; keys, clicks, voices, subs, shown = [], [], [], [], []
for bi, b in enumerate(N.BEATS):
    v = VO.get(str(bi)); vd = v['dur'] if v else 0; seq, evs, mk = [], [], {}; t = take(b['take']) if b.get('take') else None
    for (a, z) in b.get('shot', []):
        a, z = (t['marks'][q]['f'] if isinstance(q, str) else q for q in (a, z)); base = len(seq); seq += t['frames'][a:z + 1]
        for e in t['events']:
            if a <= e['f'] <= z: evs.append(dict(e, t=(base + e['f'] - a) / FPS))
        for m, q in t['marks'].items():
            if a <= q['f'] <= z: mk[m] = (base + q['f'] - a) / FPS
    last_hand = max([e['t'] for e in evs], default=0)
    r = b.get('voice', 'after'); vs = (r if isinstance(r, (int, float)) else mk[r[5:]] + 0.3 if r.startswith('mark:') else max(last_hand + 0.7, len(seq) / FPS - 0.2) if evs else 0.4)
    D = max(len(seq) / FPS, vs + vd + b.get('tail', TAIL) if v else 0, b.get('hold', 0)); nf = int(round(D * FPS)); D = nf / FPS; looks = []
    for e in evs:
        if e['kind'] in ('key', 'return'): keys.append({'t': t0 + e['t'], 'k': 'r' if e['kind'] == 'return' else 'k'})
        elif e['kind'] == 'click': clicks.append(t0 + e['t'])
        shown.append((b['id'], e['kind'], e['label']))
    if v:
        voices.append([t0 + vs, v['wav'], b['id']])
        for u in v['turns']: subs.append((t0 + vs + u['start'], t0 + vs + u['end'], u['spk'], u['text']))
        LK = b.get('look', []); assert not LK or len(LK) == len(v['turns']), b['id'] + ': one look (or None) for each line said'
        for i, L in enumerate(LK):
            if L == 'keep': continue
            tm = vs + v['turns'][i]['start'] - 0.25
            if L is None: looks.append(dict(t=tm, view=FULL, boxes=[], band=None)); continue
            if t and L.get('at'):
                pi = seq[min(len(seq) - 1, int((tm + 0.3) * FPS))]['i'] if tm * FPS < len(seq) else seq[-1]['i']; q = place(t, pi, L)
                if q: looks.append(dict(t=tm, boxes=q[0], view=q[1], band=L.get('band'))); print('§LOOK beat=%s line=%d at=%.2f zoom=%.2f text=%s' % (b['id'], i, t0 + tm, 1280 / (q[1][2] - q[1][0]), json.dumps(q[2], ensure_ascii=False)))
            else: looks.append(dict(t=tm, boxes=[], view=FULL, band=L.get('band'), n=L.get('n')))
    plan.append(dict(b=b, seq=seq, evs=evs, nf=nf, t0=t0, looks=looks, until=last_hand + 0.6, near=[(max(0, q[0] - 0.2), q[1]) for q in typed(evs)] if t and b.get('near') else [])); print('§CUT beat=%s kind=%s start=%.3f D=%.3f take_s=%.2f held_s=%.2f voice_at=%.2f voice_s=%.2f' % (b['id'], b.get('card') or b.get('draw') or 'shot', t0, D, len(seq) / FPS, max(0, D - len(seq) / FPS), t0 + vs, vd)); t0 += D
TOT = t0
if DRY: print('§COMPOSE_DRY film=%.0fs fails=%s' % (TOT, fails)); 
if DRY and not os.environ.get('STILLS'): sys.exit()   # STILLS=<folder>: with DRY, one picture for each line said, to read the cut before it is built
if fails: sys.exit('§COMPOSE_FAIL looks not found: %s' % fails)
def cursor(d, x, y): d.polygon([(x + a * 1.15, y + c * 1.15) for a, c in [(0, 0), (0, 25), (6, 19), (11, 29), (15, 27), (10, 17), (18, 17)]], fill=(255, 255, 255), outline=(0, 0, 0))
def cap(d, x, y, s, hot):
    w = max(60, int(d.textlength(s, font=C.F(28, 1))) + 30); d.rounded_rectangle([x, y, x + w, y + 62], 12, fill=C.CORAL if hot else (30, 38, 54), outline=C.CORAL if hot else C.LINE, width=3); d.text((x + w / 2, y + 31), s, font=C.F(28, 1), fill=C.BG if hot else C.OFFW, anchor='mm'); return x + w + 10
def strip(im, p, i):
    d = ImageDraw.Draw(im); d.rectangle([0, 0, 1920, SH], fill=C.BG); d.line([0, SH - 1, 1920, SH - 1], fill=C.LINE, width=2); t = i / FPS
    if not p['evs'] and not p['b'].get('draw') and i == 0: q = plan[plan.index(p) - 1]; p['old'] = [dict(e, t=e['t'] - q['nf'] / FPS) for e in q['evs']] or q.get('old', [])   # nothing pressed in this beat: the strip keeps the last keys
    d.text((30, 14), 'MY HAND', font=C.F(18, 1), fill=C.CORAL); d.text((1890, 14), p['b'].get('where', ''), font=C.F(18), fill=C.GREY, anchor='ra')
    now = [e for e in (p['evs'] or p.get('old', [])) if e['t'] <= t + 1e-6]; ks = [e for e in now if e['kind'] in ('key', 'return')]; ms = [e for e in now if e['kind'] not in ('key', 'return')]; x = 180
    if ks and (not ms or ms[-1]['t'] < ks[-1]['t']):
        g = []; w = 0
        for e in reversed(ks):   # as many of the last keys as the strip holds
            q = max(60, int(d.textlength(e['label'], font=C.F(28, 1))) + 30) + 10
            if w + q > 1420: break
            g.insert(0, e); w += q
        for e in g: x = cap(d, x, 28, e['label'], t - e['t'] < 0.25)
    elif ms:
        e = ms[-1]; hot = t - e['t'] < 0.4 and e['kind'] == 'click'; d.rounded_rectangle([184, 16, 226, 86], 21, fill=(30, 38, 54), outline=C.OFFW, width=3)
        if e['kind'] == 'wheel': d.rounded_rectangle([200, 28, 210, 52], 5, fill=C.CORAL)
        else: d.pieslice([186, 18, 224, 62], 180, 270, fill=C.CORAL if hot else C.LINE)
        d.text((250, 51), e['label'], font=C.F(30), fill=C.OFFW, anchor='lm')
SAY_H = 90   # the words spoken: the first part of the band; what it means: under them
def words(d, p, i):
    t = i / FPS; ns = [s for s in subs if s[0] - 0.05 <= p['t0'] + t < s[1] + 0.25]
    if ns:
        s = ns[-1]; tx = C.wrap(d, s[3], C.F(34), 1830); f = C.F(34 if tx.count('\n') < 2 else 26); tx = C.wrap(d, s[3], f, 1830); bb = d.multiline_textbbox((0, 0), tx, font=f, spacing=6)
        if bb[3] > SAY_H - 8: C.over(tx, 'words')
        d.multiline_text((40, SH + PH + (SAY_H - bb[3]) / 2), tx, font=f, fill=C.YEL if s[2] == 'F' else (180, 230, 255), spacing=6)
def band(im, p, L, i):
    d = ImageDraw.Draw(im); y = SH + PH; d.rectangle([0, y, 1920, 1080], fill=C.BG); d.line([0, y, 1920, y], fill=C.LINE, width=2); words(d, p, i); y += SAY_H; d.line([40, y, 1880, y], fill=C.LINE, width=1)
    if L and L.get('band'):
        a, m = L['band']; d.text((40, y + 8), 'WHAT IT MEANS', font=C.F(16, 1), fill=C.CORAL); w = d.textlength(a, font=C.F(28, 1, True)); d.text((40, y + 34), a, font=C.F(28, 1, True), fill=C.BLUE)
        if 40 + w + 70 + d.textlength(m, font=C.F(28)) > 1890: C.over(a + ' = ' + m, 'band')
        d.text((40 + w + 24, y + 34), '=', font=C.F(28), fill=C.GREY); d.text((40 + w + 66, y + 34), m, font=C.F(28), fill=C.OFFW)
    elif not L and p['b'].get('doing') and i / FPS < p['until']:   # while the hand works: what the user is about to do, in one line
        d.text((40, y + 8), 'WHAT I DO', font=C.F(16, 1), fill=C.YEL); d.text((40, y + 34), p['b']['doing'], font=C.F(28), fill=C.OFFW)
        if 40 + d.textlength(p['b']['doing'], font=C.F(28)) > 1890: C.over(p['b']['doing'], 'band')
    else:
        x = 40; cur = p['b'].get('step')
        for k, s in enumerate(N.STEPS, 1):
            f = C.F(24, 1 if k == cur else 0); c = C.CORAL if k == cur else C.GREY; d.ellipse([x, y + 24, x + 36, y + 60], fill=c if k == cur else None, outline=c, width=3); d.text((x + 18, y + 42), str(k), font=C.F(18, 1), fill=C.BG if k == cur else c, anchor='mm'); d.text((x + 48, y + 42), s, font=f, fill=C.OFFW if k == cur else C.GREY, anchor='lm'); x += 48 + d.textlength(s, font=f) + 46
        if x - 46 > 1900: C.over(' '.join(N.STEPS), 'steps')
def footnote(im, b):   # which lesson this step builds on, by number and title: small, in the band's upper right corner
    if b.get('see'):
        d = ImageDraw.Draw(im); t = 'builds on ' + b['see']; w = d.textlength(t, font=C.F(20)); d.text((1880, SH + PH + SAY_H + 8), t, font=C.F(18), fill=C.GREY, anchor='ra')
        if w > 1500: C.over(t, 'footnote')
class Null:
    def write(self, b): pass
STILLS = os.environ.get('STILLS')
silent = f'{W}/silent{EP}.mp4'; ff = None if STILLS else subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1920x1080', '-r', str(FPS), '-i', '-', '-threads', '4', '-c:v', 'libx264', '-preset', 'veryfast' if DRAFT else 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', silent], stdin=subprocess.PIPE)
src = {}
def pic(tn, i):
    if (tn, i) not in src:
        if len(src) > 3: src.clear()
        src[(tn, i)] = Image.open(f'{W}/take_{tn}/{i:05d}.jpg').convert('RGB')
    return src[(tn, i)]
memo = {}
def screen(tn, i, view, boxes, a):
    """the real screen seen by the camera; around what is talked about the rest is dimmed by `a` (0..1), and it is outlined"""
    k = (tn, i, tuple(round(v, 2) for v in view), tuple(boxes), round(a, 2))
    if k not in memo:
        memo.clear(); P = pic(tn, i); s = P.width / 1280; im = P.resize((1920, PH), Image.LANCZOS if view != FULL else Image.BOX, box=[view[0] * s, view[1] * s, min(view[2] * s, P.width), min(view[3] * s, P.height)])
        if boxes and a > 0:
            q = 1920 / (view[2] - view[0]); m = Image.new('L', im.size, int(150 * a)); dm = ImageDraw.Draw(m); R = [[(b[0] - view[0]) * q - 6, (b[1] - view[1]) * q - 4, (b[2] - view[0]) * q + 6, (b[3] - view[1]) * q + 4] for b in boxes]
            for r in R: dm.rounded_rectangle(r, 10, fill=0)
            im.paste(Image.new('RGB', im.size, (8, 10, 16)), (0, 0), m); d = ImageDraw.Draw(im)
            for r in R: d.rounded_rectangle(r, 10, outline=tuple(int(24 + (c - 24) * a) for c in C.CORAL), width=4)
        memo[k] = im
    return memo[k]
total = 0; ease = lambda t: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, t)))
for p in plan:
    b = p['b']; kind = b.get('card'); base = getattr(C, kind)(N.CARDS) if kind else None; drawn = {}
    want = {min(p['nf'] - 1, int((l['t'] + 1.4) * FPS)) for l in p['looks']} | {p['nf'] - 1} | ({int((p['near'][0][0] + (p['near'][-1][1] - p['near'][0][0]) * f) * FPS) for f in (.25, .6, .9)} if p['near'] else set()) if STILLS else None
    for i in range(p['nf']):
        if want is not None and i not in want: continue
        t = i / FPS
        if kind:
            q = min(1, (i + 1) / 10); im = base if q == 1 else Image.blend(Image.new('RGB', base.size, C.BG), base, q)
        else:
            im = Image.new('RGB', (1920, 1080), C.BG); L = [l for l in p['looks'] if l['t'] <= t]; cur = L[-1] if L else None; stay = len(b.get('near') or ()) > 3; prev = L[-2]['view'] if len(L) > 1 else NEAR(b['near']) if stay else FULL   # near with a start time: the camera stays there until the first close-up
            if b.get('draw'):
                n = (cur or {}).get('n') or 0
                if n not in drawn: drawn[n] = getattr(C, b['draw'])(N.CARDS[b['id']], n)
                im.paste(drawn[n], (0, SH))
            else:
                fr = p['seq'][min(i, len(p['seq']) - 1)]; e = ease((t - cur['t']) / 0.7) if cur else 1; view = tuple(u + (v - u) * e for u, v in zip(prev, cur['view'])) if cur else FULL
                if e >= 1 and cur: view = tuple(cur['view'])
                if not cur and p['near']:   # near the line while it is typed, back for the answer
                    a, z = b['near'][3] if len(b['near']) > 3 else p['near'][0][0], p['near'][-1][1]; g = ease((t - a) / 0.6) * (1 if stay else 1 - ease((t - z - 0.15) / 0.7)); view = tuple(u + (v - u) * g for u, v in zip(FULL, NEAR(b['near'], min(1, max(0, (t - p['near'][0][0]) / max(0.1, p['near'][-1][1] - 0.5 - p['near'][0][0])))))) if g > 0 else FULL
                im.paste(screen(b['take'], fr['i'], view, cur['boxes'] if cur else [], round(ease((t - cur['t'] - 0.25) / 0.5), 1) if cur else 0), (0, SH)); q = 1920 / (view[2] - view[0]); x, y = (fr['x'] - view[0]) * q, (fr['y'] - view[1]) * q
                if not cur and 0 <= x < 1920 and 0 <= y < PH - 30: cursor(ImageDraw.Draw(im), x, SH + y)
            strip(im, p, i); band(im, p, cur, i); footnote(im, b)
        if STILLS: im.resize((960, 540)).save(f'{STILLS}/{EP}_{total:03d}_{b["id"]}.png'); total += 1; continue
        ff.stdin.write(im.tobytes()); total += 1
if STILLS: sys.exit('§STILLS %d in %s' % (total, STILLS))
ff.stdin.close(); ff.wait()
json.dump({'keys': keys, 'voice': voices, 'total': TOT, 'shown': shown}, open(f'{W}/plan{EP}.json', 'w')); json.dump(keys, open(f'{W}/keys{EP}.json', 'w'))
kr = subprocess.run([sys.executable, HERE + '/keys.py', f'{W}/keys{EP}.json', '%.3f' % TOT, f'{W}/keys{EP}.wav'], capture_output=True, text=True); print(kr.stdout.strip())
SR = 48000; n = int(TOT * SR)
def pcm(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout, '<f4').astype(np.float64)
def lay(items):
    tr = np.zeros(n + SR)
    for t, a in items: s = int(t * SR); a = a[:max(0, len(tr) - s)]; tr[s:s + len(a)] += a
    return tr[:n]
def save(tr, f): w = wave.open(f, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(tr, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
save(lay([(t, pcm(f)) for t, f, _ in voices]), f'{W}/vraw{EP}.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{W}/vraw{EP}.wav', '-af', 'loudnorm=I=-16:TP=-2:LRA=11', '-ar', str(SR), '-ac', '1', f'{W}/v{EP}.wav'], check=True)
fit = lambda a: np.pad(a, (0, max(0, n - len(a))))[:n]; m = pcm(os.path.expanduser('~/.local/share/film_narration/mouse_cc0/mouseclick.wav')); m = m / (np.abs(m).max() or 1) * 0.25; vo, kk = fit(pcm(f'{W}/v{EP}.wav')), fit(pcm(f'{W}/keys{EP}.wav'))
save(vo, f'{W}/vonly{EP}.wav'); save(np.clip(vo + kk * 0.8 + lay([(t, m) for t in clicks]), -0.98, 0.98), f'{W}/mix{EP}.wav')
for a, o in ((f'{W}/vonly{EP}.wav', f'{W}/voice_only{EP}.mp4'), (f'{W}/mix{EP}.wav', OUT)): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', silent, '-i', a, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', o], check=True)
print('§COMPOSE_DONE film=%.2fs frames=%d beats=%d keys=%d clicks=%d hand_events=%d text_overflow=%d' % (TOT, total, len(plan), len(keys), len(clicks), len(shown), len(C.bad)))
