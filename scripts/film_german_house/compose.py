# ⚠ DO NOT REMOVE — film "A scanned house, measured" (prompts/FILM_GERMAN_HOUSE.md §BUILD SPEC v1): the PICTURE of each card, 1344x756 @ 24 fps, plus its key-sound track.
# Split cards: left the terminal (a real command typed at 24 chars/s, the real output it printed, ONE font size for the whole film, long lines wrapped, tabs expanded as a terminal shows them, a tall answer
# scrolls), right the app (the headless take on the PUBLIC sheets, or the public sheets drawn by sheets.py). App cards: the take / its close-up stills.
# The voice starts after the return key (train.py voice_after); events land on the word the voice says (voice_words.json, §COMP_SYNC heard|ESTIMATED).
# usage: python3 compose.py <work dir> [cards...]   -> <work>/comp/cardNN.mp4 (+ keys), comp.json (voice_after per card); read the §COMP lines.
import sys, os, json, math, subprocess, re
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W = sys.argv[1]; ONLY = set(int(x) for x in sys.argv[2:]); OUT = os.path.join(W, 'comp'); os.makedirs(OUT, exist_ok=True)
HERE = os.path.dirname(os.path.abspath(__file__)); FW, FH, FPS = 1344, 756, 24
VLEAD, VTAIL = 0.35, 0.75
F = json.load(open(os.path.join(W, 'figures.json'))); VI = json.load(open(os.path.join(W, 'voice', 'voice_index.json'))); VW = json.load(open(os.path.join(W, 'voice', 'voice_words.json')))
TAKE = json.load(open(os.path.join(W, 'take', 'take.json'))); MARK = {m['name']: m for m in TAKE['marks']}; FR = TAKE['frames']
SH = json.load(open(os.path.join(W, 'sheets', 'sheets.json')))
MONO = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 17); MONOB = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf', 17)
SANS = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', n); SANSB = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', n)
BG, TERM_BG, CORAL, YEL, OFFW, GREY, GREEN = (11, 15, 23), (13, 17, 23), (255, 107, 120), (240, 200, 70), (243, 238, 232), (138, 148, 166), (110, 210, 140)
TW = 600; AW = FW - TW; LH = 24; CW_ = MONO.getbbox('M')[2]; COLS = (TW - 28) // CW_; ROWS = (FH - 40) // LH
CPS = 24.0
LOG = []
def log(s): print(s, flush=True); LOG.append(s)
log(f'§COMP_TERM font=DejaVuSansMono 17px cols={COLS} rows={ROWS} (one size, every card)')

def word_t(card, *names, nth=0, default=None):
    """time (s, from the voice start) of the nth heard word matching any name; ESTIMATED default if not heard"""
    hits = [w[0] for w in VW.get(str(card), []) if w[2].lower().strip('.,:;?!') in names]
    if len(hits) > nth: log(f'§COMP_SYNC card={card} word={names[0]} t={hits[nth]:.2f} heard'); return hits[nth]
    log(f'§COMP_SYNC card={card} word={names[0]} t={default} ESTIMATED'); return default

def frame_at(ts):   # the take frame on screen at browser time ts
    lo, hi = 0, len(FR) - 1
    while lo < hi:
        m = (lo + hi + 1) // 2
        if FR[m]['ts'] <= ts: lo = m
        else: hi = m - 1
    return os.path.join(W, 'take', 'frames', FR[lo]['file'])
_cache = {}
def img(p):
    if p not in _cache:
        if len(_cache) > 60: _cache.clear()
        _cache[p] = Image.open(p).convert('RGB')
    return _cache[p]
def fit(im, w, h, cover=False):
    k = (max if cover else min)(w / im.width, h / im.height); im2 = im.resize((max(1, int(im.width * k)), max(1, int(im.height * k))), Image.LANCZOS)
    c = Image.new('RGB', (w, h), BG); c.paste(im2, ((w - im2.width) // 2, (h - im2.height) // 2)); return c
def crop(path, box): return img(path).crop(box)

# ---------- the terminal ----------
def wrap(line):
    line = line.expandtabs(8); out = []
    while len(line) > COLS: out.append(line[:COLS]); line = line[COLS:]
    out.append(line); return out
def term_script(steps):
    """steps: [('cmd', text) | ('out', [lines], rows_per_s)] -> timeline of (t, rows) and key cues; returns (events, keys, t_end_typing)"""
    t, rows, ev, keys = 0.05, [], [], []   # typing starts at once: the slide-in + the last card's tail already give ~1.6 s of quiet (silence check: < 2 s)
    ev.append((0.0, list(rows), '$ ', True))
    for st in steps:
        if st[0] == 'cmd':
            txt = st[1]
            for i in range(1, len(txt) + 1):
                t += 1 / CPS; keys.append({'t': round(t, 4), 'k': 'k'}); ev.append((t, list(rows), '$ ' + txt[:i], True))
            t += 0.35; keys.append({'t': round(t, 4), 'k': 'r'}); rows += wrap('$ ' + txt); ev.append((t, list(rows), None, False)); t_ret = t
        elif st[0] == 'out':
            rate = st[2]
            for ln in st[1]:
                for r in wrap(ln): t += 1 / rate; rows.append(r); ev.append((t, list(rows), None, False))
            t += 0.25; ev.append((t, list(rows), '$ ', True))
    return ev, keys
def term_frame(ev, t):
    cur = ev[0]
    for e in ev:
        if e[0] <= t: cur = e
        else: break
    rows = list(cur[1]) + ([cur[2]] if cur[2] is not None else [])
    rows = rows[-ROWS:]
    im = Image.new('RGB', (TW, FH), TERM_BG); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, TW - 1, 26], fill=(28, 33, 43)); [d.ellipse([12 + 18 * k, 8, 22 + 18 * k, 18], fill=c) for k, c in enumerate([(255, 95, 86), (255, 189, 46), (39, 201, 63)])]
    y = 34
    for k, r in enumerate(rows):
        col = (125, 220, 150) if r.startswith('$ ') else (YEL if 'YELLOW' in r or r.strip().isdigit() else (OFFW if r.startswith('§PASS') or r.startswith('§RESULT') or 'GREEN' in r or 'verdict=WRITTEN' in r else (186, 194, 208)))
        d.text((14, y), r, font=MONOB if r.startswith('$ ') else MONO, fill=col); y += LH
    if cur[3] and int(t * 2) % 2 == 0:   # the cursor blinks on a prompt
        last = rows[-1] if rows else ''; d.rectangle([14 + CW_ * len(last), y - LH + 3, 14 + CW_ * (len(last) + 1), y - 3], fill=(200, 205, 215))
    d.line([TW - 1, 0, TW - 1, FH], fill=(40, 46, 58), width=2)
    return im

# ---------- the sheets (public), drawn from their own entities ----------
def sheet(name): return img(os.path.join(W, 'sheets', name + '.png'))
def mm2px(name, x, y, W0=1200, H0=900):
    s = SH[name + '.dxf']; x0, y0 = s['extent_mm'][0], s['extent_mm'][1]; return (s['ox'] + (x - x0) * s['k'], s['H'] - s['oy'] - (y - y0) * s['k'])

def label(d, xy, txt, col, size=22, anchor='la', bg=(11, 15, 23, 220)):
    f = SANSB(size); b = d.textbbox(xy, txt, font=f, anchor=anchor); d.rounded_rectangle([b[0] - 8, b[1] - 5, b[2] + 8, b[3] + 5], 6, fill=bg); d.text(xy, txt, font=f, fill=col, anchor=anchor)

def ring(d, box, col, pulse):
    x0, y0, x1, y1 = box; g = 4 + 6 * pulse
    d.rounded_rectangle([x0 - g, y0 - g, x1 + g, y1 + g], 10, outline=col, width=4)

def encode(i, D, make, keys=None):
    path = os.path.join(OUT, f'card{i:02d}.mp4'); n = int(round(D * FPS)); silent = path[:-4] + '_v.mp4'
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{FW}x{FH}', '-r', str(FPS), '-i', '-', '-frames:v', str(n),
                          '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', silent], stdin=subprocess.PIPE)
    for k in range(n):
        im = make(k / FPS); assert im.size == (FW, FH), im.size; p.stdin.write(im.tobytes())
    p.stdin.close(); p.wait()
    if keys:
        kj = path[:-4] + '_keys.json'; json.dump(keys, open(kj, 'w')); wav = path[:-4] + '_keys.wav'
        r = subprocess.run(['python3', os.path.join(HERE, 'keys.py'), kj, f'{D:.3f}', wav], capture_output=True, text=True); log(r.stdout.strip().replace('\n', ' | '))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', silent, '-i', wav, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', path], check=True)
    else:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', silent, '-c', 'copy', path], check=True)
    os.remove(silent); log(f'§COMP card={i} D={D:.2f} frames={n} keys={len(keys or [])} -> {os.path.basename(path)}')

def need(i): return VLEAD + VI[str(i)]['dur'] + VTAIL
COMP = json.load(open(os.path.join(W, 'comp.json'))) if os.path.exists(os.path.join(W, 'comp.json')) else {}
def split(left, right):
    c = Image.new('RGB', (FW, FH), BG); c.paste(left, (0, 0)); c.paste(right, (TW, 0)); return c

# ---------- card 1: title over the converted model (the take's last orbit frame) ----------
def card1():
    D = need(1); still = crop(frame_at(MARK['orbit_end']['ts']), (420, 110, 1780, 875))
    def mk(t):
        k = 1 + 0.06 * t / D; im = still.resize((int(still.width * k), int(still.height * k)), Image.LANCZOS)
        cx, cy = im.width // 2, im.height // 2; im = im.crop((cx - still.width // 2, cy - still.height // 2, cx + still.width // 2, cy + still.height // 2))
        return fit(im, FW, FH, cover=True)
    encode(1, D, mk); COMP['1'] = {'voice_after': 0}

# ---------- card 2: one command ----------
def card2():
    lines = open(os.path.join(W, 'run', 'scan2dxf.log'), encoding='utf8').read().rstrip('\n').split('\n')
    ev, keys = term_script([('cmd', 'time python3 -P scan2dxf.py DE-1.pdf scan'), ('out', lines, 14.0)])
    t_ret = max(k['t'] for k in keys if k['k'] == 'r'); va = t_ret; D = va + need(2)
    t_written = next(e[0] for e in ev if any('verdict=WRITTEN' in r for r in e[1]))
    t7 = va + VLEAD + word_t(2, 'seven', default=5.7)
    names = ['plan_eg', 'plan_og', 'roof', 'elev_N', 'elev_E', 'elev_S', 'elev_W']
    thumbs = [fit(sheet(n), 230, 172) for n in names]
    def mk(t):
        R = Image.new('RGB', (AW, FH), BG); d = ImageDraw.Draw(R, 'RGBA')
        d.text((AW // 2, 40), 'DE-1.pdf  ·  4 scanned pages  ·  private', font=SANSB(22), fill=GREY, anchor='mm')
        for k in range(4):   # the scan: blank outlines only (privacy)
            x = 40 + k * 168; d.rectangle([x, 70, x + 140, 268], outline=(90, 98, 115), width=2); d.text((x + 70, 170), f'p{k + 1}', font=SANS(26), fill=(70, 78, 95), anchor='mm')
        d.text((AW // 2, 300), '↓  one command', font=SANSB(24), fill=CORAL if t >= t_ret else (60, 66, 80), anchor='mm')
        start = min(t_written, t7 - 1.2)
        for k, th in enumerate(thumbs):
            ts = start + 0.22 * k
            if t < ts: continue
            a = min(1.0, (t - ts) / 0.3); x = 18 + (k % 3) * 238; y = 330 + (k // 3) * 140 if k < 6 else 330 + 2 * 140
            if k == 6: x = 18 + 238
            th2 = th.resize((230, 130)) if True else th; th2 = fit(sheet(names[k]), 230, 128)
            R.paste(Image.blend(Image.new('RGB', th2.size, BG), th2, a), (x, y)); d.rectangle([x, y, x + 230, y + 128], outline=(60, 70, 88), width=1)
            d.text((x + 6, y + 4), names[k] + '.dxf', font=SANS(15), fill=(200, 205, 215))
        if t >= start + 0.22 * 7: d.text((AW // 2, FH - 26), '7 sheets  ·  public: samples/german_house_scan', font=SANSB(22), fill=OFFW, anchor='mm')
        return split(term_frame(ev, t), R)
    encode(2, D, mk, keys); COMP['2'] = {'voice_after': round(va, 3)}

# ---------- card 3: a second opinion ----------
def card3():
    txt = open(os.path.join(W, 'term', 't3.txt'), encoding='utf8').read().rstrip('\n').split('\n')
    c1, o1, c2, o2 = txt[0][2:], txt[1:4], txt[4][2:], txt[5:]
    ev, keys = term_script([('cmd', c1), ('out', o1, 30.0), ('cmd', c2), ('out', o2, 30.0)])
    rets = [k['t'] for k in keys if k['k'] == 'r']; va = rets[-1] + 0.4; D = va + need(3)
    ty = va + VLEAD + word_t(3, 'yellow', default=13.5)
    base = sheet('plan_og'); s = SH['plan_og.dxf']
    def mk(t):
        R = fit(base, AW, FH - 60); C = Image.new('RGB', (AW, FH), BG); C.paste(R, (0, 60)); d = ImageDraw.Draw(C, 'RGBA')
        k = min(AW / 1200, (FH - 60) / 900); ox, oy = (AW - 1200 * k) / 2, 60 + ((FH - 60) - 900 * k) / 2
        P = lambda x, y: (ox + mm2px('plan_og', x, y)[0] * k, oy + mm2px('plan_og', x, y)[1] * k)
        d.text((AW // 2, 30), 'plan_og.dxf (public sheet)', font=SANS(18), fill=GREY, anchor='mm')
        if t >= rets[0] + 0.2:
            a, b = P(0, 0), P(12490, 0); d.line([a[0], a[1] - 18, b[0], b[1] - 18], fill=GREEN, width=5)
            label(d, ((a[0] + b[0]) / 2, a[1] - 40), f'7 printed parts = 12.49 m printed  ✓', GREEN, 20, 'mm')
            a, b = P(0, 0), P(0, -11990); d.line([a[0] - 18, a[1], b[0] - 18, b[1]], fill=GREEN, width=5)
            label(d, (a[0] + 6, (a[1] + b[1]) / 2 + 60), '11.99 ✓', GREEN, 20, 'lm')
            v0, v1 = P(4043.7, -359.4), P(7446.9, -2612.7); d.rectangle([v0[0], v0[1], v1[0], v1[1]], outline=CORAL, width=4)
            label(d, ((v0[0] + v1[0]) / 2, v1[1] + 30), f'void: {F["void_measured"]} measured · {F["void_printed"]} printed', CORAL, 18, 'mm')
        if t >= ty - 0.3:
            label(d, (AW // 2, FH - 30), f'{F["chains_yellow"]} chains not read whole: left yellow', YEL, 22, 'mm')
        return split(term_frame(ev, t), C)
    encode(3, D, mk, keys); COMP['3'] = {'voice_after': round(va, 3)}

# ---------- card 4: the yellow list (the panel, close-up stills, with the public sheet's yellow layers) ----------
def card4():
    D = need(4); yv = img(os.path.join(W, 'take', 'still_yellow_verdict.png')); win = yv.crop((0, 0, yv.width, min(yv.height, int(yv.width * 1.25))))
    ty = VLEAD + word_t(4, 'yellow', default=6.0)
    pl = fit(sheet('plan_og'), AW - 20, FH - 80)
    def mk(t):
        C = Image.new('RGB', (FW, FH), BG); y = int((yv.height - win.height) * 0.25 * min(1, t / D)); im = yv.crop((0, y, yv.width, y + win.height))
        C.paste(fit(im, TW - 20, FH - 20), (10, 10)); d = ImageDraw.Draw(C, 'RGBA')
        C.paste(pl, (TW + 10, 60)); d.text((TW + AW // 2, 32), 'plan_og.dxf: yellow = a best guess (rooms)', font=SANS(18), fill=YEL, anchor='mm')
        if t >= ty: label(d, (TW + AW // 2, FH - 30), 'our best guess, you decide', YEL, 24, 'mm')
        return C
    encode(4, D, mk); COMP['4'] = {'voice_after': 0}

# ---------- card 5: keep or switch ----------
def card5():
    D = need(5); strip = img(os.path.join(W, 'take', 'still_door36_strip.png')); after = img(os.path.join(W, 'take', 'still_door36_after.png'))
    tc = VLEAD + word_t(5, 'click', default=2.4); r = MARK['door36_before_click']['state']['rect']; sx = 541; sc = strip.width / 360
    bx = ((r['x'] - sx) * sc, 40 * sc, (r['x'] - sx + r['w']) * sc, (40 + r['h']) * sc)
    ev = MARK['door36_after']['state']['evidence_row']; pc = after.width / 374
    def mk(t):
        C = Image.new('RGB', (FW, FH), BG); d0 = ImageDraw.Draw(C, 'RGBA')
        if t < tc + 0.9:
            s2 = strip.copy(); d = ImageDraw.Draw(s2, 'RGBA'); pulse = 0.5 + 0.5 * math.sin(t * 6) if t < tc else 1.0
            ring(d, bx, CORAL if t >= tc else YEL, pulse); C.paste(fit(s2, FW - 40, 420), (20, 150))
            d0.text((FW // 2, 80), 'the kind row: #36 was read as a window (inferred, yellow)', font=SANS(26), fill=YEL, anchor='mm')
            if t >= tc: d0.text((FW // 2, 640), 'Make it a door  ✓  (your marking: @KIND=door)', font=SANSB(30), fill=CORAL, anchor='mm')
        else:
            a2 = after.copy(); d = ImageDraw.Draw(a2, 'RGBA'); y0 = (ev['y'] - 60) * pc
            d.rounded_rectangle([4 * pc, y0 - 6, 370 * pc, y0 + 36 * pc], 8, outline=CORAL, width=5)
            top = max(0, int(y0 - 330)); a2 = a2.crop((0, top, a2.width, min(a2.height, top + 900)))
            C.paste(fit(a2, 700, FH - 20), (20, 10))
            label(d0, (1040, 300), f'#36  window  →  door', CORAL, 30, 'mm'); label(d0, (1040, 370), f'windows 22 → {F["door36_windows"]}', OFFW, 24, 'mm')
            label(d0, (1040, 420), f'doors 13 → {F["door36_doors"]}', OFFW, 24, 'mm'); label(d0, (1040, 490), 'gate: qualifies, 0 blocking', GREEN, 24, 'mm')
        return C
    encode(5, D, mk); COMP['5'] = {'voice_after': 0}

# ---------- cards 6, 7: check, convert (the witness typed on the left, the take on the right) ----------
T6 = None
def t6_ev():
    global T6
    if T6: return T6
    cmd = open(os.path.join(W, 'term', 't6_cmd.txt')).read().strip(); out = open(os.path.join(W, 'term', 't6.txt'), encoding='utf8').read().rstrip('\n').split('\n')
    k = next(i for i, l in enumerate(out) if l.startswith('§CONVERTED')); T6 = (cmd, out[:k], out[k:]); return T6
def take_clip(a, b, t, t0, t1, box):
    ta, tb = MARK[a]['ts'], MARK[b]['ts']; u = 0 if t <= t0 else (1 if t >= t1 else (t - t0) / (t1 - t0))
    return fit(crop(frame_at(ta + (tb - ta) * u), box), AW, FH, cover=True)
def card6():
    cmd, o1, _ = t6_ev(); ev, keys = term_script([('cmd', cmd), ('out', o1, 6.0)])
    t_ret = max(k['t'] for k in keys if k['k'] == 'r'); va = t_ret; D = va + need(6); tq = va + VLEAD + word_t(6, 'qualifies', default=3.6)
    def mk(t):
        R = take_clip('arrange_start', 'gate', t, t_ret, tq - 0.2, (860, 40, 1900, 1080)); d = ImageDraw.Draw(R, 'RGBA')
        label(d, (AW // 2, 30), f'Arrange: {F["take_steps"]} placing steps', OFFW, 20, 'mm')
        if t >= tq - 0.2: label(d, (AW // 2, FH - 40), f'Qualifies  ·  {F["take_blocking"]} blocking', GREEN, 26, 'mm')
        return split(term_frame(ev, t), R)
    encode(6, D, mk, keys); COMP['6'] = {'voice_after': round(va, 3)}; return ev
def card7():
    cmd, o1, o2 = t6_ev(); ev0, _ = term_script([('cmd', cmd), ('out', o1, 1000.0)]); rows0 = ev0[-1][1]
    ev = [(0.0, list(rows0), None, False)]; t = 0.3; rows = list(rows0)
    for ln in o2:
        for r in wrap(ln): t += 1 / 4.0; rows.append(r); ev.append((t, list(rows), None, False))
    D = need(7)
    def mk(t):
        R = take_clip('convert_click', 'orbit_end', t, 0.2, D - 0.6, (520, 40, 1560, 1080)); d = ImageDraw.Draw(R, 'RGBA')
        if t >= 1.5: label(d, (AW // 2, FH - 40), f'{F["inserts"]} elements · {F["cuts"]} openings cut · {F["fills"]} filled', OFFW, 22, 'mm')
        return split(term_frame(ev, t), R)
    encode(7, D, mk); COMP['7'] = {'voice_after': 0}

# ---------- card 8: rooms, the walk ----------
def card8():
    D = need(8); tp = VLEAD + word_t(8, 'power', default=5.5)
    def mk(t):
        ta, tw, te = MARK['db_opened']['ts'], MARK['walk_click']['ts'], MARK['walk_inside']['ts']
        if t < tp - 0.3: ts = ta + (tw - ta) * min(1, t / max(0.1, tp - 0.3))
        else: ts = tw + (te - tw) * min(1, (t - tp + 0.3) / max(0.1, D - tp - 0.3))
        return fit(crop(frame_at(ts), (240, 135, 1920, 1080)), FW, FH, cover=True)
    encode(8, D, mk); COMP['8'] = {'voice_after': 0}

# ---------- card 9: unseen houses, as numbers only ----------
def house(d, x, y, col, fill):
    d.polygon([(x, y + 60), (x + 60, y), (x + 120, y + 60)], outline=col, fill=fill, width=4); d.rectangle([x + 12, y + 60, x + 108, y + 150], outline=col, fill=fill, width=4)
def card9():
    D = need(9); tf = VLEAD + word_t(9, 'four', default=4.2); tw = VLEAD + word_t(9, 'four', nth=1, default=5.6)
    kinds = ['ok'] * F['cat_convert'] + ['gate'] * F['cat_blocked'] + ['reader'] * F['cat_reader_stop']
    def mk(t):
        C = Image.new('RGB', (FW, FH), BG); d = ImageDraw.Draw(C, 'RGBA')
        d.text((FW // 2, 60), 'catalogue houses of another maker, never seen by the reader (drawings not shown)', font=SANS(24), fill=GREY, anchor='mm')
        for k, kd in enumerate(kinds):
            x = 90 + k * 148; y = 200
            show = t >= (tf if kd == 'ok' else tw) - 0.3
            col = GREEN if kd == 'ok' else (YEL if kd == 'gate' else GREY)
            if not show: col = (60, 66, 80)
            house(d, x, y, col, (col[0], col[1], col[2], 40) if show else None)
            if show: d.text((x + 60, y + 190), '✓' if kd == 'ok' else ('blocked' if kd == 'gate' else 'stopped'), font=SANSB(26), fill=col, anchor='mm')
        if t >= tf - 0.3: label(d, (FW // 2, 500), f'{F["cat_convert"]} of {F["cat_total"]} convert end to end', GREEN, 34, 'mm')
        if t >= tw - 0.3:
            label(d, (FW // 2, 580), f'{F["cat_blocked"]} blocked at the gate: every blocking row named', YEL, 26, 'mm')
            label(d, (FW // 2, 640), f'{F["cat_reader_stop"]} stopped by the reader: "the reader wrote no masks"', OFFW, 26, 'mm')
        return C
    encode(9, D, mk); COMP['9'] = {'voice_after': 0}

for i, f in [(1, card1), (2, card2), (3, card3), (4, card4), (5, card5), (6, card6), (7, card7), (8, card8), (9, card9)]:
    if ONLY and i not in ONLY: continue
    f()
COMP['0'] = {'voice_after': 7.0}
json.dump(COMP, open(os.path.join(W, 'comp.json'), 'w'), indent=1)
log('§COMP_DONE ' + json.dumps(COMP))
