# ⚠ DO NOT REMOVE — Implementing prompts/FILM_BLIND_SPOT.md §SCRIPT v1 + §V2 GRAPHICS (2x supersampled illustrations). Animated pictures, PIL frames → H.264, framework copied from
# scripts/film_ai_think/diagrams.py: each picture lasts exactly its card's voice span and every event lands on the WORD the voice says it
# (voice_words.json from voice_asr.py; §DIAG_SYNC heard|ESTIMATED). Every number/date comes from figures (logs/sources.log). Original drawn art only.
# Run AFTER voice.py + voice_asr.py. Usage: python3 diagrams.py [name ...]  → ~/Videos/film_assets/blind_spot/p_*.mp4. Read the § log.
import os, sys, subprocess, tempfile, json, re, math
from figures import M, D, about, hm
from PIL import Image, ImageDraw, ImageFont

A = os.path.expanduser('~/Videos/film_assets/blind_spot/'); os.makedirs(A, exist_ok=True)
W, H, FPS = 1344, 756, 24
BG, CORAL, OFFW, GREY, DIM, TEAL, PANEL, GOLD = '#0b0f17', '#FF6B78', '#F3EEE8', '#8a94a6', '#2a3142', '#5eead4', '#141a26', '#ffcc80'
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'; FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; FI = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Italic.ttf'
FM = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'
def font(pt, bold=False, mono=False, it=False): return ImageFont.truetype(FI if it else FM if mono else FB if bold else F, pt)
OVER, BOXES = [], None
def text(d, xy, s, f, fill, anchor='la', maxw=W - 60):
    if d.textlength(s, font=f) > maxw: OVER.append(f'"{s}" {d.textlength(s, font=f):.0f}px > {maxw:.0f}px')
    if BOXES is not None and s.strip(): BOXES.append((s, d.textbbox(xy, s, font=f, anchor=anchor)))
    d.text(xy, s, font=f, fill=fill, anchor=anchor)
def ease(u): u = min(1, max(0, u)); return u * u * (3 - 2 * u)
def ramp(t, t0, t1=None): return ease((t - t0) / ((t1 if t1 is not None else t0 + 0.6) - t0))
def mix(c1, c2, u):
    u = min(1, max(0, u)); a = [int(c1[i:i + 2], 16) for i in (1, 3, 5)]; b = [int(c2[i:i + 2], 16) for i in (1, 3, 5)]
    return '#%02x%02x%02x' % tuple(int(a[k] + (b[k] - a[k]) * u) for k in range(3))
def new(): im = Image.new('RGB', (W, H), BG); return im, ImageDraw.Draw(im)
def chip(d, xy, s, col, a, pt=17):
    f = font(pt, True); w = d.textlength(s, font=f); x, y = xy
    d.rounded_rectangle((x - w / 2 - 12, y - pt * 0.85, x + w / 2 + 12, y + pt * 0.85), 8, fill=mix(BG, col, a * 0.9))
    text(d, (x, y), s, f, BG if a > 0.5 else mix(BG, col, a), 'mm')
def box(d, r, label, col, a, pt=18, fill=PANEL, sub=None, subcol=GREY):
    d.rounded_rectangle(r, 10, fill=mix(BG, fill, a), outline=mix(BG, col, a), width=2)
    cx, cy = (r[0] + r[2]) / 2, (r[1] + r[3]) / 2
    text(d, (cx, cy - (11 if sub else 0)), label, font(pt, True), mix(BG, col, a), 'mm', maxw=r[2] - r[0] - 12)
    if sub: text(d, (cx, cy + 15), sub, font(14), mix(BG, subcol, a), 'mm', maxw=r[2] - r[0] - 12)
def arrow(d, p, q, col, a, w=3):
    if a <= 0: return
    x = p[0] + (q[0] - p[0]) * a; y = p[1] + (q[1] - p[1]) * a
    d.line([p, (x, y)], fill=mix(BG, col, min(1, a * 1.5)), width=w)
    ang = math.atan2(q[1] - p[1], q[0] - p[0])
    if a > 0.95: d.polygon([(x, y), (x - 12 * math.cos(ang - 0.4), y - 12 * math.sin(ang - 0.4)), (x - 12 * math.cos(ang + 0.4), y - 12 * math.sin(ang + 0.4))], fill=mix(BG, col, 1))
def drum(d, cx, cy, w, h, col, a, label=None, pt=15):
    c = mix(BG, col, a); f = mix(BG, PANEL, a)
    d.rectangle((cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2), fill=f)
    d.line([(cx - w / 2, cy - h / 2), (cx - w / 2, cy + h / 2)], fill=c, width=2); d.line([(cx + w / 2, cy - h / 2), (cx + w / 2, cy + h / 2)], fill=c, width=2)
    d.ellipse((cx - w / 2, cy + h / 2 - 12, cx + w / 2, cy + h / 2 + 12), fill=f, outline=c, width=2)
    d.ellipse((cx - w / 2, cy - h / 2 - 12, cx + w / 2, cy - h / 2 + 12), fill=f, outline=c, width=2)
    if label: text(d, (cx, cy + 4), label, font(pt, True), c, 'mm', maxw=w - 8)
def bar(d, x, y, wmax, frac, h, col, a):
    d.rounded_rectangle((x, y, x + wmax, y + h), 6, fill=mix(BG, DIM, a * 0.6))
    if frac > 0: d.rounded_rectangle((x, y, x + max(12, wmax * frac), y + h), 6, fill=mix(BG, col, a))
def gauge(d, cx, cy, r, val, col, a, label=None):
    d.arc((cx - r, cy - r, cx + r, cy + r), 200, 340, fill=mix(BG, DIM, a), width=6)
    ang = math.radians(200 + 140 * val); d.line([(cx, cy), (cx + r * 0.85 * math.cos(ang), cy + r * 0.85 * math.sin(ang))], fill=mix(BG, col, a), width=4)
    d.ellipse((cx - 6, cy - 6, cx + 6, cy + 6), fill=mix(BG, col, a))
    if label: text(d, (cx, cy + 26), label, font(15, True), mix(BG, GREY, a), 'mm', maxw=2 * r + 40)

WORK = os.environ.get('TRAIN_WORK', os.path.expanduser('~/.cache/film_blind_spot_work'))
VLEAD, VTAIL = 0.35, 0.75   # = train.py
VI = json.load(open(f'{WORK}/voice_index.json')); VW = json.load(open(f'{WORK}/voice_words.json'))
CUES = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cues_v1.json')))['cards']
def card_of(name): return next(i for i, c in enumerate(CUES) if c['media'].get('path', '').endswith(f'p_{name}.mp4'))
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
def at(card, turn, word, nth=1):
    hits = [t for t, j, w in VW[str(card)] if j == turn and norm(w) == norm(word)]
    if len(hits) >= nth: t = VLEAD + hits[nth - 1]; print(f'§DIAG_SYNC card={card} turn={turn} "{word}" heard t={t:.2f}s'); return t
    tu = VI[str(card)]['turns'][turn]; txt = tu['text'].lower(); k = txt.find(word.lower())
    t = VLEAD + tu['start'] + (tu['end'] - tu['start']) * max(0, k) / max(1, len(txt))
    print(f'§DIAG_SYNC card={card} turn={turn} "{word}" ESTIMATED t={t:.2f}s (word not heard)'); return t
def span(card): return round(max(VLEAD + VI[str(card)]['dur'] + VTAIL, CUES[card]['media'].get('t') or 0), 3)
E = {}
MB = lambda s: float(s)

# ---------- the pictures (one per card, in film order) ----------
# ---------- v2 drawing kit (prompts/FILM_BLIND_SPOT.md §V2 GRAPHICS): 2x supersampled, RGBA blending, gradient ground ----------
SS = 2   # every picture is drawn at 2x and downscaled with LANCZOS (anti-aliased edges)
_font0 = font
def font(pt, bold=False, mono=False, it=False): return _font0(int(round(pt * SS)), bold, mono, it)
class P:   # a scaling ImageDraw proxy: callers draw in 1344x756 units, it draws at 2x
    def __init__(s, im): s.im = im; s.d = ImageDraw.Draw(im, 'RGBA')
    @staticmethod
    def sc(v):
        if isinstance(v, (int, float)): return v * SS
        if len(v) and isinstance(v[0], (list, tuple)): return [tuple(c * SS for c in p) for p in v]
        return tuple(c * SS for c in v)
    @staticmethod
    def w(x): return max(1, int(round(x * SS)))
    def line(s, xy, fill=None, width=1, joint=None): s.d.line(s.sc(xy), fill=fill, width=s.w(width), joint=joint)
    def polygon(s, xy, fill=None, outline=None, width=1): s.d.polygon(s.sc(xy), fill=fill, outline=outline, width=s.w(width))
    def ellipse(s, xy, fill=None, outline=None, width=1): s.d.ellipse(s.sc(xy), fill=fill, outline=outline, width=s.w(width))
    def rectangle(s, xy, fill=None, outline=None, width=1): s.d.rectangle(s.sc(xy), fill=fill, outline=outline, width=s.w(width))
    def rounded_rectangle(s, xy, radius=0, fill=None, outline=None, width=1):
        r = s.sc(xy); rad = max(0, min(radius * SS, (r[2] - r[0]) / 2 - 1, (r[3] - r[1]) / 2 - 1))   # Pillow refuses a radius larger than half the box
        s.d.rounded_rectangle(r, rad, fill=fill, outline=outline, width=min(s.w(width), max(1, int(rad))) if rad else s.w(width))
    def arc(s, xy, start, end, fill=None, width=1): s.d.arc(s.sc(xy), start, end, fill=fill, width=s.w(width))
    def pieslice(s, xy, start, end, fill=None, outline=None, width=1): s.d.pieslice(s.sc(xy), start, end, fill=fill, outline=outline, width=s.w(width))
    def text(s, xy, t_, font=None, fill=None, anchor=None): s.d.text(s.sc(xy), t_, font=font, fill=fill, anchor=anchor)
    def textlength(s, t_, font=None): return s.d.textlength(t_, font=font) / SS
    def textbbox(s, xy, t_, font=None, anchor=None): return tuple(c / SS for c in s.d.textbbox(s.sc(xy), t_, font=font, anchor=anchor))
    def paste_rot(s, sprite, cx, cy, deg):   # a small RGBA sprite (already at 2x), rotated, centred at (cx, cy)
        r = sprite.rotate(deg, expand=True, resample=Image.BICUBIC); s.im.paste(r, (int(cx * SS - r.width / 2), int(cy * SS - r.height / 2)), r)
class Cv:
    def __init__(s, im): s.im = im
    def save(s, path): s.im.convert('RGB').resize((W, H), Image.LANCZOS).save(path)
_GROUND = None
def ground():
    global _GROUND
    if _GROUND is None:
        g = Image.new('RGB', (W * SS, H * SS)); px = ImageDraw.Draw(g)   # RGB base: an RGBA draw then BLENDS (on an RGBA base it would overwrite)
        for y in range(H * SS):
            u = y / (H * SS); c = mix('#121a2b', '#070a11', u); px.line([(0, y), (W * SS, y)], fill=c)
        _GROUND = g
    return _GROUND
def new(): im = ground().copy(); return Cv(im), P(im)
def rgba(col, a): return tuple(int(col[i:i + 2], 16) for i in (1, 3, 5)) + (int(255 * max(0, min(1, a))),)
def shadow(d, r, a, rad=14, off=8): d.rounded_rectangle((r[0] + off, r[1] + off, r[2] + off, r[3] + off), rad, fill=rgba('#000000', 0.45 * a))
def panel(d, r, col, a, rad=14, fill=PANEL):
    shadow(d, r, a, rad); d.rounded_rectangle(r, rad, fill=rgba(fill, 0.96 * a), outline=rgba(col, a), width=2)
def glow(d, cx, cy, r, col, a):
    for k in range(6, 0, -1): d.ellipse((cx - r * k / 6, cy - r * k / 6, cx + r * k / 6, cy + r * k / 6), fill=rgba(col, 0.05 * a))
def person(d, x, y, s, col, a):
    d.ellipse((x - 18 * s, y - 70 * s, x + 18 * s, y - 34 * s), fill=rgba(col, a))
    d.pieslice((x - 38 * s, y - 28 * s, x + 38 * s, y + 48 * s), 180, 360, fill=rgba(col, a))
def bubble(d, xy, s_, col, a, pt=22, maxw=560, tail='left'):
    f = font(pt, True); w = min(maxw, d.textlength(s_, font=f)); x, y = xy
    r = (x - w / 2 - 22, y - pt - 6, x + w / 2 + 22, y + pt + 6); shadow(d, r, a, 18, 6)
    d.rounded_rectangle(r, 18, fill=rgba(PANEL, a), outline=rgba(col, a), width=2)
    tx = x - w / 2 + 10 if tail == 'left' else x + w / 2 - 10
    d.polygon([(tx, y + pt + 5), (tx + 22, y + pt + 5), (tx - 6, y + pt + 28)], fill=rgba(col, a))
    text(d, (x, y), s_, f, rgba(OFFW, a), 'mm', maxw=maxw)
def check(d, xy, kind, a, pt=22):
    x, y = xy; col = {'yes': '#86efac', 'part': GOLD, 'no': '#f87171'}[kind]; c = rgba(col, a)
    if kind == 'yes': d.line([(x - 10, y), (x - 2, y + 9), (x + 12, y - 10)], fill=c, width=4, joint='curve')
    elif kind == 'no': d.line([(x - 9, y - 9), (x + 9, y + 9)], fill=c, width=4); d.line([(x - 9, y + 9), (x + 9, y - 9)], fill=c, width=4)
    else: d.ellipse((x - 10, y - 10, x + 10, y + 10), outline=c, width=3); d.pieslice((x - 10, y - 10, x + 10, y + 10), 90, 270, fill=c)
def tick(d, xy, a): check(d, xy, 'yes', a)
def iso(x, y, z, cx, cy, s=1.0): return (cx + (x - y) * 0.866 * s, cy + (x + y) * 0.5 * s - z * s)
def house(d, cx, cy, s, yaw, a):   # an isometric house turning about its vertical axis
    hw = 60; pts = [(-hw, -hw), (hw, -hw), (hw, hw), (-hw, hw)]
    rot = [(x * math.cos(yaw) - y * math.sin(yaw), x * math.sin(yaw) + y * math.cos(yaw)) for x, y in pts]
    base = [iso(x, y, 0, cx, cy, s) for x, y in rot]; top = [iso(x, y, 70, cx, cy, s) for x, y in rot]
    faces = sorted(range(4), key=lambda i: (rot[i][0] + rot[i][1] + rot[(i + 1) % 4][0] + rot[(i + 1) % 4][1]))
    for i in faces:
        j = (i + 1) % 4; shade = 0.55 + 0.4 * ((rot[i][0] + rot[j][0]) / (4 * hw) + 0.5)
        d.polygon([base[i], base[j], top[j], top[i]], fill=rgba(mix('#1d2a40', '#c9d6ea', shade * 0.6), a), outline=rgba('#0b0f17', a))
        mx = [(base[i][k] * 0.6 + base[j][k] * 0.4) for k in (0, 1)]; d.rectangle((mx[0] - 6 * s, mx[1] - 46 * s, mx[0] + 6 * s, mx[1] - 30 * s), fill=rgba(GOLD, 0.8 * a))
    apex = iso(0, 0, 120, cx, cy, s)
    for i in range(4): d.polygon([top[i], top[(i + 1) % 4], apex], fill=rgba(mix(CORAL, '#7a2b33', (i % 2) * 0.5), a), outline=rgba('#0b0f17', a))
def phone_hand(d, cx, cy, yaw, a, screen=None, s=1.0):   # a hand holding a phone; yaw squeezes the phone (it turns about its long axis)
    pw = 92 * s * max(0.25, abs(math.cos(yaw))); ph = 180 * s
    d.ellipse((cx - 70 * s, cy + 40 * s, cx + 60 * s, cy + 170 * s), fill=rgba('#c8946c', a))   # palm
    r = (cx - pw / 2, cy - ph / 2, cx + pw / 2, cy + ph / 2); shadow(d, r, a, 14, 6)
    d.rounded_rectangle(r, 16 * s, fill=rgba('#1b1f27', a), outline=rgba('#5b6475', a), width=2)
    sr = (r[0] + 7 * s, r[1] + 16 * s, r[2] - 7 * s, r[3] - 16 * s); d.rounded_rectangle(sr, 8 * s, fill=rgba('#0f1726', a))
    if screen: screen(sr)
    for k in range(3): d.rounded_rectangle((cx + pw / 2 - 6 * s, cy + (10 + k * 34) * s, cx + pw / 2 + 26 * s, cy + (36 + k * 34) * s), 12 * s, fill=rgba('#d6a17a', a))   # fingers
    d.rounded_rectangle((cx - pw / 2 - 30 * s, cy + 20 * s, cx - pw / 2 + 8 * s, cy + 52 * s), 14 * s, fill=rgba('#d6a17a', a))   # thumb
def compass(d, cx, cy, r, a, needle=None, col=OFFW):
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=rgba(PANEL, 0.85 * a), outline=rgba(GREY, a), width=3)
    for k in range(36):
        ang = math.radians(k * 10); l = 14 if k % 9 == 0 else 6
        d.line([(cx + (r - l) * math.sin(ang), cy - (r - l) * math.cos(ang)), (cx + r * math.sin(ang), cy - r * math.cos(ang))], fill=rgba(GREY, a), width=2)
    for lab, ang in (('N', 0), ('E', 90), ('S', 180), ('W', 270)):
        text(d, (cx + (r - 32) * math.sin(math.radians(ang)), cy - (r - 32) * math.cos(math.radians(ang))), lab, font(18, True), rgba(OFFW, a), 'mm')
def plate(d, cx, cy, w, col, a, lit):   # an isometric translucent plate (a layer)
    top = [(cx, cy - w * 0.28), (cx + w / 2, cy), (cx, cy + w * 0.28), (cx - w / 2, cy)]
    d.polygon([(cx - w / 2, cy), (cx, cy + w * 0.28), (cx, cy + w * 0.28 + 14), (cx - w / 2, cy + 14)], fill=rgba(mix(col, '#000000', 0.5), 0.6 * a))
    d.polygon([(cx + w / 2, cy), (cx, cy + w * 0.28), (cx, cy + w * 0.28 + 14), (cx + w / 2, cy + 14)], fill=rgba(mix(col, '#000000', 0.65), 0.6 * a))
    d.polygon(top, fill=rgba(col, (0.18 + 0.5 * lit) * a), outline=rgba(col, a), width=2)
def star(d, cx, cy, r, col, a):
    pts = [(cx + (r if k % 2 == 0 else r * 0.45) * math.sin(k * math.pi / 5), cy - (r if k % 2 == 0 else r * 0.45) * math.cos(k * math.pi / 5)) for k in range(10)]
    d.polygon(pts, fill=rgba(col, a))
def books(d, x, y, a, n=7, hl=None, pulled=0.0):
    cols = [TEAL, GOLD, CORAL, '#8ea4ff', '#86efac', GREY, '#f0abfc']
    for k in range(n):
        h = 70 + (k * 37) % 40; w = 22; dy = -pulled * 40 if k == hl else 0
        d.rectangle((x + k * 26, y - h + dy, x + k * 26 + w, y + dy), fill=rgba(cols[k % len(cols)], a), outline=rgba('#0b0f17', a))
def cloud(d, cx, cy, s, col, a):
    for dx, dy, r in ((-40, 0, 34), (0, -18, 42), (42, 0, 32), (0, 14, 36)): d.ellipse((cx + (dx - r) * s, cy + (dy - r) * s, cx + (dx + r) * s, cy + (dy + r) * s), fill=rgba(col, a))
def braille_dot(d, x, y, r, a, on=True):
    if on:
        d.ellipse((x - r, y - r, x + r, y + r), fill=rgba(GOLD, a)); d.ellipse((x - r * 0.45, y - r * 0.6, x + r * 0.05, y - r * 0.1), fill=rgba('#fff4d6', 0.8 * a))
    else: d.ellipse((x - r * 0.5, y - r * 0.5, x + r * 0.5, y + r * 0.5), fill=rgba(GREY, 0.35 * a))
def walker(d, x, y, s, phase, a, col=OFFW):   # a walking figure with a white cane
    sw = math.sin(phase) * 0.45; c = rgba(col, a)
    d.ellipse((x - 16 * s, y - 150 * s, x + 16 * s, y - 118 * s), fill=c)
    hip = (x, y - 50 * s); neck = (x, y - 112 * s)
    d.line([neck, hip], fill=c, width=9 * s)
    for sg in (1, -1): d.line([hip, (x + 34 * s * math.sin(sw * sg), y)], fill=c, width=8 * s)
    hand = (x + 40 * s, y - 70 * s); d.line([(x, y - 100 * s), hand], fill=c, width=7 * s)
    tip = (x + 92 * s + 18 * s * math.sin(phase), y + 2); d.line([hand, tip], fill=rgba('#ffffff', a), width=4 * s); d.line([(tip[0] - 4, tip[1] - 14 * s), tip], fill=rgba(CORAL, a), width=4 * s)

# ---------- the v2 pictures (§V2 GRAPHICS), one per card, in film order ----------
def g_title(t):
    e = E['title']; im, d = new(); a = ramp(t, 0, 0.6)
    person(d, 230, 470, 2.0, GREY, a); bubble(d, (420, 250), 'reverse left and right', CORAL, ramp(t, e['asked'] - 0.8), 30)
    yaw = 0.9 * math.sin(t * 0.9)
    def scr(sr): house(d, (sr[0] + sr[2]) / 2, (sr[1] + sr[3]) / 2 + 10, 0.42, -yaw, a)
    phone_hand(d, 980, 360, yaw * 0.4, a, scr, 1.1)
    u = ramp(t, e['english'] - 0.4); d.arc((800, 170, 1160, 300), 200, 340, fill=rgba(CORAL, u), width=5)
    d.polygon([(800, 240), (818, 214), (830, 248)], fill=rgba(CORAL, u)); text(d, (980, 140), 'turns the wrong way', font(22, True), rgba(CORAL, u), 'mm')
    text(d, (W / 2, 680), 'perfect English  ·  wrong result', font(30, True), rgba(OFFW, ramp(t, e['english'])), 'mm')
    return im
def g_ask(t):
    e = E['ask']; im, d = new(); a = ramp(t, e['walk'] - 0.4)
    yaw = 0.7 * math.sin(max(0, t - e['turn']) * 1.1) * ramp(t, e['turn'])
    compass(d, 360, 380, 230, a * 0.7)
    def scr(sr): house(d, (sr[0] + sr[2]) / 2, (sr[1] + sr[3]) / 2 + 12, 0.38, yaw, a)
    phone_hand(d, 360, 360, yaw, a, scr, 1.0)
    b = ramp(t, e['building'] - 0.3); glow(d, 940, 380, 260, TEAL, b); house(d, 940, 400, 1.6, yaw, b)
    text(d, (940, 650), 'turn the phone  ·  the building turns with you', font(22, True), rgba(OFFW, b), 'mm')
    chip(d, (W / 2, 715), f'asked {D["T1"].strftime("%-d %b %H:%M")}  ·  built {D["T2"].strftime("%-d %b %H:%M")}', GOLD, ramp(t, e['morning']), 18)
    return im
def g_flip(t):
    e = E['flip']; im, d = new()
    person(d, 150, 260, 1.4, GREY, ramp(t, 0, 0.6)); bubble(d, (420, 150), 'reverse left and right', CORAL, ramp(t, e['reverse'] - 0.3), 28)
    a = ramp(t, e['line'] - 0.5); r = (80, 290, 1264, 640); panel(d, r, GREY, a, 16, '#0d1320')
    d.rectangle((82, 292, 1262, 330), fill=rgba('#1a2233', a))
    for k, c in enumerate(('#ff5f57', '#febc2e', '#28c840')): d.ellipse((102 + k * 26, 302, 118 + k * 26, 318), fill=rgba(c, a))
    text(d, (190, 311), 'rtree_browser_demo.html', font(16, mono=True), rgba(GREY, a), 'lm')
    old, new_ = [x.strip() for x in re.split(r'\|(?=[-+] )', M['t4_minus'].rstrip('|'))]
    for k, (ln, sgn, body, col, tt) in enumerate(((3934, '-', old[1:].strip(), '#f87171', a), (3935, '+', new_[1:].strip(), '#86efac', ramp(t, e['minus'] - 0.2)))):
        y = 400 + k * 80; d.rectangle((84, y - 30, 1260, y + 30), fill=rgba(col, 0.10 * tt))
        text(d, (130, y), str(ln), font(18, mono=True), rgba(GREY, tt), 'mm'); text(d, (175, y), sgn, font(20, True, mono=True), rgba(col, tt), 'mm')
        text(d, (200, y), body, font(19, mono=True), rgba(OFFW, tt), 'lm', maxw=1050)
    m = ramp(t, e['minus']); x = 200 + d.textlength('const modelAzimuth = ', font=font(19, mono=True)); glow(d, x + 6, 480, 60, GOLD, m)
    d.ellipse((x - 10, 458, x + 22, 502), outline=rgba(GOLD, m), width=3)
    text(d, (W / 2, 700), 'one line  ·  one minus sign', font(30, True), rgba(GOLD, m), 'mm')
    return im
def g_done(t):
    e = E['done']; im, d = new(); a = ramp(t, e['closed'] - 0.4)
    r = (300, 90, 1044, 600); shadow(d, r, a, 6, 12); d.rectangle(r, fill=rgba('#efe6d2', a))
    for y in range(170, 600, 38): d.line([(300, y), (1044, y)], fill=rgba('#9fb6d6', 0.5 * a), width=1)
    d.line([(370, 90), (370, 600)], fill=rgba('#e06b6b', 0.7 * a), width=2); d.ellipse((660, 70, 690, 100), fill=rgba(CORAL, a))
    INK = '#22304a'; text(d, (400, 140), 'S207 · Mobile UX & Viewer Polish', font(24, True), rgba(INK, a), 'lm', maxw=600)
    l = ramp(t, e['lesson']); text(d, (400, 245), 'Lessons Learnt 4:', font(22, it=True), rgba(INK, l), 'lm')
    text(d, (400, 320), 'Compass azimuth is inverted.', font(30, True), rgba(INK, l), 'lm', maxw=620)
    text(d, (400, 395), 'Need negative: -(heading - trueNorth)', font(22, mono=True), rgba(INK, ramp(t, e['minus'])), 'lm', maxw=620)
    st = ramp(t, e['done'] - 0.1, e['done'] + 0.3)
    if st > 0:
        sz = 1.0 + 0.6 * (1 - st); sp = Image.new('RGBA', (int(360 * SS * sz), int(150 * SS * sz))); sd = ImageDraw.Draw(sp)
        sd.rounded_rectangle((8, 8, sp.width - 8, sp.height - 8), 18 * SS, outline=rgba('#d63b3b', st), width=int(8 * SS))
        sd.text((sp.width / 2, sp.height / 2), 'DONE', font=_font0(int(76 * SS * sz), True), fill=rgba('#d63b3b', st), anchor='mm')
        d.paste_rot(sp, 870, 500, 12)
    f = ramp(t, e['fact']); d.rectangle((420, 640, 924, 700), fill=rgba(CORAL, f)); text(d, (672, 670), 'written as a fact', font(28, True, it=False), rgba('#0b0f17', f), 'mm')
    return im
def g_silent(t):
    e = E['silent']; im, d = new(); DUR = span(card_of('silent'))
    u = min(1, max(0, (t - 0.3) / max(1, e['tests'] - 0.3))); m0 = 11 * 60 + 53; m1 = 21 * 60 + 4; mins = m0 + (m1 - m0) * ease(u)
    sky = mix('#3b6ea8', '#0b1020', min(1, max(0, (mins - 16 * 60) / (4 * 60))))
    d.rounded_rectangle((60, 60, 520, 520), 24, fill=rgba(sky, 1)); glow(d, 290, 290, 220, GOLD if mins < 18 * 60 else '#8ea4ff', 1)
    cx, cy, r = 290, 290, 190; d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=rgba('#f3eee8', 0.95), outline=rgba('#0b0f17', 1), width=4)
    for k in range(12):
        ang = math.radians(k * 30); d.line([(cx + (r - 24) * math.sin(ang), cy - (r - 24) * math.cos(ang)), (cx + (r - 8) * math.sin(ang), cy - (r - 8) * math.cos(ang))], fill=rgba('#0b0f17', 1), width=5)
    ha = math.radians((mins / 60 % 12) * 30); ma = math.radians((mins % 60) * 6)
    d.line([(cx, cy), (cx + 100 * math.sin(ha), cy - 100 * math.cos(ha))], fill=rgba('#0b0f17', 1), width=10); d.line([(cx, cy), (cx + 150 * math.sin(ma), cy - 150 * math.cos(ma))], fill=rgba(CORAL, 1), width=6)
    text(d, (290, 560), f'{int(mins // 60):02d}:{int(mins % 60):02d}', font(40, True, mono=True), rgba(OFFW, 1), 'mm')
    text(d, (290, 615), f'{M["gap_commits"]} commits', font(28, True), rgba(CORAL, ramp(t, e['hours'])), 'mm')
    for i, lab in enumerate(('sin / cos', 'delta', 'custom quaternion', 'Three.js DOC')):
        v = ramp(t, e['formulas'] + 0.35 * i); y = 90 + i * 100; panel(d, (600, y, 1060, y + 76), TEAL, v, 12)
        text(d, (630, y + 38), f'formula {i + 1}:  {lab}', font(22, True), rgba(OFFW, v), 'lm', maxw=380); tick(d, (1110, y + 38), ramp(t, e['tests'] + 0.15 * i))
    for i, (s_, k) in enumerate((('which way did it turn?', 'describe'), ('what did you see?', 'see'))): bubble(d, (760 + i * 250, 540 + i * 70), s_, GOLD, ramp(t, e[k]), 20, 300)
    text(d, (900, 720), 'answered  ·  nothing changed', font(22, True), rgba(OFFW, ramp(t, e['nothing'])), 'mm')
    return im
def g_dict(t):
    e = E['dict']; im, d = new(); a = ramp(t, e['chinese'] - 0.6); cx, cy = W / 2, 400
    for sgn in (-1, 1):
        pts = [(cx, cy + 120)] + [(cx + sgn * x, cy - 90 + 18 * math.sin(x / 260 * math.pi)) for x in range(0, 261, 20)] + [(cx + sgn * 260, cy + 140), (cx, cy + 160)]
        d.polygon(pts, fill=rgba('#efe6d2', a), outline=rgba('#8a7a5a', a))
        for k in range(6): y = cy - 50 + k * 30; d.line([(cx + sgn * 30, y), (cx + sgn * 230, y)], fill=rgba('#9a8f7a', 0.6 * a), width=2)
    d.line([(cx, cy - 90), (cx, cy + 160)], fill=rgba('#6b5d43', a), width=3)
    rot = t * 0.6 * ramp(t, e['chinese'])
    for k in range(10):
        ang = rot + k * 2 * math.pi / 10; x = cx + 470 * math.cos(ang); y = cy - 40 + 150 * math.sin(ang); dep = 0.55 + 0.45 * math.sin(ang)
        f = font(int(16 + 10 * dep), True); w = d.textlength('word', font=f)
        d.rounded_rectangle((x - w / 2 - 12, y - 18 * dep - 6, x + w / 2 + 12, y + 18 * dep + 6), 14, fill=rgba(PANEL, a * dep), outline=rgba(GOLD, a * dep), width=2)
        text(d, (x, y), 'word', f, rgba(OFFW, a * dep), 'mm')
    text(d, (W / 2, 110), 'every word explained by more words', font(24, it=True), rgba(GREY, a), 'mm')
    text(d, (W / 2, 700), 'my descriptions were more dictionary', font(30, True), rgba(CORAL, ramp(t, e['more'])), 'mm')
    return im
LAYERS = (('1 · trained on text', 'predicts the next word', TEAL), ('2 · tuned by people', f'answers to "{M["h1_quote"]}"', GOLD),
          ('3 · the first idea pulls', f'"{M["h2_quote"]}"', CORAL), ('4 · own tests only', 'no outside feedback', '#8ea4ff'),
          ('5 · imagines the run', f'runtime predicted: {M["h4_acc"]}% on average', '#86efac'))
def stack(d, t, lit_at, a):
    cx = 400
    for i in range(5):
        y = 610 - i * 105; lit = ramp(t, lit_at[i]) if lit_at[i] is not None else 0.0
        plate(d, cx, y, 520, LAYERS[i][2], a, lit)
        if lit > 0: d.line([(cx + 270, y), (640, y)], fill=rgba(LAYERS[i][2], lit), width=2)
    bubble(d, (cx, 610 - 5 * 105 + 10), 'reverse left and right', CORAL, a, 20, 320)
def g_layers12(t):
    e = E['layers12']; im, d = new(); a = ramp(t, 0, 0.6)
    stack(d, t, [e['next'], e['feedback'], None, None, None], a)
    for i, k in ((0, 'next'), (1, 'feedback')):
        u = ramp(t, e[k]); y = 610 - i * 105; text(d, (660, y - 18), LAYERS[i][0], font(26, True), rgba(LAYERS[i][2], u), 'lm', maxw=640); text(d, (660, y + 16), LAYERS[i][1], font(18), rgba(OFFW, u), 'lm', maxw=640)
    s = ramp(t, e['shelf']); books(d, 900, 300, s, 9, hl=4, pulled=s); chip(d, (1020, 340), 'reversed → flip the sign', CORAL, s, 18)
    f = ramp(t, e['feedback'] + 0.4)
    for k in range(5): star(d, 920 + k * 46, 140, 18, GOLD, f)
    text(d, (W / 2 + 200, 720), 'you believed it was reversed  ·  so it reversed it', font(22, it=True), rgba(OFFW, ramp(t, e['reversed'])), 'mm')
    return im
def g_layers35(t):
    e = E['layers35']; im, d = new(); a = 1.0
    stack(d, t, [0, 0, e['first'], e['fourth'], e['fifth']], a)
    for i, k in ((2, 'first'), (3, 'fourth'), (4, 'fifth')):
        u = ramp(t, e[k]); y = 610 - i * 105; text(d, (660, y - 18), LAYERS[i][0], font(26, True), rgba(LAYERS[i][2], u), 'lm', maxw=640); text(d, (660, y + 16), LAYERS[i][1], font(18), rgba(OFFW, u), 'lm', maxw=640)
    u = ramp(t, e['fifth'] + 0.6); cloud(d, 1130, 560, 1.0, '#26324a', u); gauge(d, 1130, 575, 46, float(M['h4_acc']) / 100, '#86efac', u)
    return im
def g_phone(t):
    e = E['phone']; im, d = new()
    rows = (('sensor alpha', 'anticlockwise', 'sensor', False), ('compass bearing', '360 − alpha', 'bearing', True), ('map angle', '− true north', 'map', False),
            ('orbit vs look-out', 'opposite senses', 'orbit', True), (f'{hm(D["T4"])} minus sign', '−( … )', 'minus', True), ('controls.update()', 're-aims every frame', 'frame', False))
    phone_hand(d, 180, 330, 0.5 * math.sin(t), ramp(t, 0, 0.6), None, 0.9)
    pos = None
    for i, (lab, sub, k, flip) in enumerate(rows):
        u = ramp(t, e[k] - 0.2); y = 90 + i * 100; col = '#f87171' if i == 5 else (CORAL if flip else TEAL)
        plate(d, 600, y, 250, col, u, ramp(t, e[k]) * 0.6)
        text(d, (800, y - 12), lab, font(22, True), rgba(OFFW, u), 'lm', maxw=470); text(d, (800, y + 16), sub, font(17), rgba(col if i == 5 else GREY, u), 'lm', maxw=470)
        if flip: d.arc((740, y - 22, 780, y + 22), 200, 340, fill=rgba(CORAL, u), width=4); d.polygon([(740, y - 8), (737, y + 7), (750, y)], fill=rgba(CORAL, u))
        if t >= e[k] - 0.2: pos = (i, y)
    if pos:
        i, y = pos; dx = (-1) ** sum(1 for r in rows[:i + 1] if r[3]) * 60 * math.sin(t * 3); dx *= 0.6; glow(d, 600 + dx, y, 36, GOLD, 1); d.ellipse((590 + dx, y - 10, 610 + dx, y + 10), fill=rgba(GOLD, 1))
    w = ramp(t, e['frame']); d.line([(470, 560), (730, 620)], fill=rgba('#f87171', w), width=6); d.line([(470, 620), (730, 560)], fill=rgba('#f87171', w), width=6)
    text(d, (W / 2, 720), 'which one was reversed?', font(26, it=True), rgba(GOLD, ramp(t, e['which'])), 'mm')
    return im
def g_braille(t):
    e = E['braille']; im, d = new(); a = ramp(t, e['reading'] - 0.5)
    cx, cy, r = 360, 380, 250; compass(d, cx, cy, r, a)
    vals = [(e['still'], float(M['still']), OFFW), (e['right'], float(M['right']), CORAL), (e['left'], float(M['left']), TEAL)]
    cur = None
    for k_, (tt, val, col) in enumerate(vals):
        if t >= tt - 0.3: cur = (val, col, tt)
    if cur:
        prev = vals[max(0, [v[0] for v in vals].index(cur[2]) - 1)][1]; u = ramp(t, cur[2] - 0.3, cur[2] + 0.5); val = prev + (cur[0] - prev) * u
        ang = math.radians(-val)   # alpha counts anticlockwise from north
        tip = (cx + (r - 40) * math.sin(ang), cy - (r - 40) * math.cos(ang)); glow(d, tip[0], tip[1], 50, cur[1], 1)
        d.line([(cx, cy), tip], fill=rgba(cur[1], 1), width=7); d.ellipse((cx - 12, cy - 12, cx + 12, cy + 12), fill=rgba(OFFW, 1))
    for i, (lab, (tt, val, col)) in enumerate(zip(('still', 'turn right', 'turn left'), vals)):
        u = ramp(t, tt); y = 150 + i * 90; panel(d, (700, y - 36, 1260, y + 36), col, u, 12)
        text(d, (730, y), lab, font(26, True), rgba(col, u), 'lm'); text(d, (1230, y), f'α = {val}°', font(30, True, mono=True), rgba(OFFW, u), 'rm')
    b = ramp(t, e['braille'])
    for cell in range(4):
        for k in range(6): braille_dot(d, 760 + cell * 120 + (k // 3) * 36, 470 + (k % 3) * 36, 13, b, on=((cell * 7 + k * 3) % 5) < 3)
    walker(d, 1160, 700, 0.7, t * 2.2, ramp(t, e['stick']))
    text(d, (920, 650), 'a walking stick, and Braille', font(24, it=True), rgba(OFFW, ramp(t, e['stick'])), 'mm')
    return im
def pen(d, x, y, col, a, s=1.0):
    d.polygon([(x, y), (x + 14 * s, y - 14 * s), (x + 84 * s, y - 84 * s), (x + 70 * s, y - 98 * s), (x - 0 * s, y - 28 * s)], fill=rgba(col, a), outline=rgba('#0b0f17', a))
    d.polygon([(x, y), (x - 8 * s, y + 8 * s), (x + 4 * s, y - 4 * s)], fill=rgba(OFFW, a))
def g_writers(t):
    e = E['writers']; im, d = new(); a = ramp(t, e['writes'] - 0.6)
    d.rectangle((60, 90, 1284, 330), fill=rgba('#141a26', a), outline=rgba(GREY, a))
    for k in range(18): d.rectangle((80 + k * 68, 100, 104 + k * 68, 116), fill=rgba('#0b0f17', a)); d.rectangle((80 + k * 68, 304, 104 + k * 68, 320), fill=rgba('#0b0f17', a))
    fix = ramp(t, e['fix'])
    for f_ in range(4):
        x0 = 90 + f_ * 300; d.rectangle((x0, 128, x0 + 270, 292), fill=rgba('#0d1320', a), outline=rgba(GREY, a))
        first, last = ((TEAL, 'phone'), (CORAL, 'orbit')) if fix < 0.5 else ((CORAL, 'orbit'), (TEAL, 'phone'))
        if fix >= 0.5 and first[1] == 'orbit': first = (GREY, 'orbit: off')
        pen(d, x0 + 50, 262, first[0], a * 0.6, 0.6); pen(d, x0 + 150, 262, last[0], a, 0.9)
        text(d, (x0 + 60, 280), '1st: ' + first[1], font(13), rgba(GREY, a), 'mm', maxw=110); text(d, (x0 + 195, 280), 'last: ' + last[1], font(13, True), rgba(last[0], a), 'mm', maxw=120)
        text(d, (x0 + 135, 148), f'frame {f_ + 1}', font(15), rgba(GREY, a), 'mm')
    w = ramp(t, e['last'])
    if fix < 0.5: text(d, (W / 2, 390), 'two writers  ·  the last one wins the screen', font(28, True), rgba(CORAL, w * (1 - 2 * fix)), 'mm')   # one line at a time (overlap witness)
    else: text(d, (W / 2, 390), "the fix: orbit off in walk  ·  the phone's reading LAST", font(28, True), rgba(TEAL, 2 * fix - 1), 'mm')
    o = ramp(t, e['over']); glow(d, W / 2, 560, 140, TEAL, o); phone_hand(d, W / 2, 540, 0.0, o, None, 0.7)
    text(d, (W / 2, 720), 'nothing can write over it', font(24, it=True), rgba(TEAL, o), 'mm')
    return im
def g_prior(t):
    e = E['prior']; im, d = new(); a = ramp(t, 0, 0.6)
    for y in (300, 560): d.rectangle((90, y, 1254, y + 16), fill=rgba('#6b4a2b', a)); d.rectangle((90, y + 16, 1254, y + 24), fill=rgba('#3d2a18', a))
    text(d, (110, 110), 'filed under: "two controls fight over the camera"', font(20, it=True), rgba(TEAL, a), 'lm')
    for i, (yr, lab, k, col) in enumerate(((D['P1'].year, 'Full-Tilt', 'library', TEAL), (D['P2'].year, 'three.js #9047', 'question', GOLD), (D['P4'].year, 'three.js r134', 'removed', CORAL))):
        u = ramp(t, e[k] - 0.2); x = 160 + i * 230; h = 150
        d.rectangle((x, 300 - h, x + 190, 300), fill=rgba(mix(col, '#0b0f17', 0.25), u), outline=rgba('#0b0f17', u), width=3)
        text(d, (x + 95, 300 - h + 40), str(yr), font(34, True), rgba('#0b0f17', u), 'mm'); text(d, (x + 95, 300 - h + 95), lab, font(18, True), rgba('#0b0f17', u), 'mm', maxw=180)
    books(d, 860, 300, a * 0.8, 12)
    text(d, (110, 380), 'filed under: "reversed"', font(20, it=True), rgba(CORAL, a), 'lm')
    s = ramp(t, e['shelf'] - 0.6, e['shelf'] + 0.6); bx = 520; by = 560 - s * 70
    d.rectangle((bx, by - 170, bx + 230, by), fill=rgba('#8a3b44', a), outline=rgba('#0b0f17', a), width=3); text(d, (bx + 115, by - 85), 'flip the sign', font(24, True), rgba(OFFW, a), 'mm')
    books(d, 160, 560, a * 0.7, 12); books(d, 800, 560, a * 0.7, 14)
    d.ellipse((bx + 80, by - 40 - 10, bx + 160, by + 30), fill=rgba('#c8946c', s))
    text(d, (W / 2, 690), '"reversed" opened the wrong shelf', font(30, True), rgba(CORAL, ramp(t, e['shelf'])), 'mm')
    return im
def g_since(t):
    e = E['since']; im, d = new()
    u = ramp(t, e['values'] - 0.2); panel(d, (60, 120, 420, 470), TEAL, u, 16, '#0d1320')
    for k, ln in enumerate(('alpha = 261.6', 'heading = 98.4', 'quat = (…)', 'frame = 4812')): text(d, (90, 190 + k * 44), ln, font(19, mono=True), rgba(OFFW, u * 0.8), 'lm')
    d.ellipse((230, 260, 360, 390), outline=rgba(TEAL, u), width=8); d.line([(345, 375), (400, 440)], fill=rgba(TEAL, u), width=12)
    text(d, (240, 520), f'runtime values: up to {M["h5_up"]}% better', font(19, True), rgba(TEAL, u), 'mm', maxw=380)
    g = ramp(t, e['debugger'] - 0.2); panel(d, (490, 120, 850, 470), GOLD, g, 16, '#0d1320'); cx = 670
    d.ellipse((cx - 50, 230, cx + 50, 360), fill=rgba('#3a2f12', g), outline=rgba(GOLD, g), width=4); d.ellipse((cx - 30, 200, cx + 30, 245), fill=rgba(GOLD, g))
    for k in range(3):
        for sg in (-1, 1): d.line([(cx + sg * 48, 260 + k * 35), (cx + sg * 90, 245 + k * 40)], fill=rgba(GOLD, g), width=5)
    text(d, (cx, 520), 'a debugger it can use', font(20, True), rgba(GOLD, g), 'mm')
    b = ramp(t, e['released'] - 0.2); panel(d, (920, 120, 1284, 470), CORAL, b, 16, '#0d1320'); d.rectangle((922, 122, 1282, 170), fill=rgba('#1a2233', b))
    d.rounded_rectangle((990, 132, 1260, 160), 12, fill=rgba('#0b0f17', b)); text(d, (1000, 146), 'localhost · live page', font(14, mono=True), rgba(GREY, b), 'lm')
    for k in range(3): d.ellipse((938 + k * 16, 140, 948 + k * 16, 150), fill=rgba(('#ff5f57', '#febc2e', '#28c840')[k], b))
    house(d, 1102, 360, 0.9, t * 0.4, b)
    text(d, (1102, 520), f'{D["H7"].strftime("%-d %b %Y")}: a live browser', font(20, True), rgba(CORAL, b), 'mm', maxw=380)
    h = ramp(t, e['hand']); 
    for x in range(60, 1290, 24): d.line([(x, 590), (x + 12, 590)], fill=rgba(GREY, h), width=2)
    phone_hand(d, W / 2, 680, 0.6 * math.sin(t * 1.3), h, None, 0.45); text(d, (W / 2 + 120, 690), 'a phone in a hand: still outside', font(20, it=True), rgba(GREY, h), 'lm')
    return im
def g_close(t):
    e = E['close']; im, d = new()
    text(d, (W / 2, 120), 'it understands the words', font(36, True), rgba(OFFW, ramp(t, e['words'])), 'mm')
    text(d, (W / 2, 185), 'it cannot see what they are about', font(36, True), rgba(CORAL, ramp(t, e['about'])), 'mm')
    s = ramp(t, e['stick'] - 0.4); x = 300 + 700 * min(1, max(0, (t - e['stick'] + 0.4) / 6))
    for k in range(12):
        px = 300 + k * 60
        if px < x - 40: braille_dot(d, px, 640 + (k % 3) * 10, 10, s, on=(k % 4) != 1)
    walker(d, x, 640, 1.4, t * 2.4, s)
    text(d, (W / 2, 720), 'a reading from the real thing, every time', font(24, it=True), rgba(TEAL, ramp(t, e['real'])), 'mm')
    return im

GFX = {k: globals()['g_' + k] for k in ('title', 'ask', 'flip', 'done', 'silent', 'dict', 'layers12', 'layers35', 'phone', 'braille', 'writers', 'prior', 'since', 'close')}
AN = {'title': dict(english=(1, 'English'), asked=(1, 'opposite')),
      'ask': dict(walk=(0, 'walk'), turn=(0, 'turn'), building=(0, 'building'), morning=(1, 'morning')),
      'flip': dict(reverse=(0, 'reverse'), line=(1, 'line'), minus=(1, 'minus')),
      'done': dict(closed=(0, 'closed'), done=(0, 'done'), lesson=(0, 'lesson'), fact=(0, 'fact'), minus=(0, 'minus')),
      'silent': dict(hours=(0, 'hours'), formulas=(0, 'formulas'), tests=(0, 'tests'), describe=(1, 'describe'), see=(1, 'see'), nothing=(1, 'nothing')),
      'dict': dict(chinese=(0, 'Chinese'), more=(1, 'more')),
      'layers12': dict(next=(0, 'next'), shelf=(0, 'shelf'), feedback=(1, 'feedback'), reversed=(3, 'reversed')),
      'layers35': dict(first=(0, 'first'), fourth=(1, 'fourth'), fifth=(2, 'fifth')),
      'phone': dict(sensor=(0, 'sensor'), bearing=(0, 'bearing'), map=(0, 'map'), orbit=(0, 'orbit'), minus=(1, 'minus'), frame=(1, 'frame'), which=(2, 'which')),
      'braille': dict(reading=(0, 'reading'), still=(0, 'Still'), right=(0, 'right'), left=(0, 'left'), stick=(1, 'stick'), braille=(1, 'Braille')),
      'writers': dict(writes=(0, 'wrote'), last=(0, 'won'), fix=(1, 'fix'), over=(1, 'over')),
      'prior': dict(library=(0, 'library'), question=(0, 'question'), removed=(0, 'removed'), shelf=(1, 'shelf')),
      'since': dict(values=(0, 'values'), debugger=(0, 'debugger'), released=(1, 'released'), hand=(1, 'hand')),
      'close': dict(words=(0, 'words'), about=(0, 'about'), stick=(2, 'stick'), real=(2, 'real'))}

def anchors(name):
    k = card_of(name); E[name] = {key: at(k, *v) for key, v in AN[name].items()}; return k, span(k)
def render(name, fn, mids=(0.5, 0.85)):
    global BOXES
    k, DUR = anchors(name); mids = [m_ * DUR for m_ in mids]
    if os.environ.get('PREVIEW'):
        for i_, tt in enumerate(mids + [DUR - 1 / FPS]): fn(tt).save(f'{os.environ["PREVIEW"]}/pv_{name}_{i_}.png')
        return
    N = int(round(DUR * FPS))
    with tempfile.TemporaryDirectory() as tmpd:
        for n in range(N): fn(n / FPS).save(f'{tmpd}/f{n:04d}.png')
        fn((N - 1) / FPS).save(A + f'p_{name}_last.png')
        r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{tmpd}/f%04d.png', '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
                            '-crf', '16', A + f'p_{name}.mp4'], capture_output=True, text=True)
    for tt in mids + [(N - 1) / FPS]:
        BOXES = []; fn(tt)
        hits = [f'"{a}"x"{b}"' for i, (a, p1) in enumerate(BOXES) for b, p2 in BOXES[i + 1:]
                if p1[0] < p2[2] and p2[0] < p1[2] and p1[1] < p2[3] and p2[1] < p1[3]]
        print(f'§DIAG_TEXT_OVERLAP {name} t={tt:.2f}s texts={len(BOXES)}', 'none' if not hits else f'{len(hits)}: ' + ' | '.join(hits))
    BOXES = None
    p = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', A + f'p_{name}.mp4'], capture_output=True, text=True)
    print(f'§DIAG_FRAMES {name} n={N} ffmpeg_rc={r.returncode} {r.stderr[-200:] if r.returncode else ""}')
    print(f'§DIAG_DURATION {name} {p.stdout.strip()}s card={k} voice_span={DUR}s')
for j in (sys.argv[1:] or list(GFX)):
    OVER.clear(); render(j, GFX[j])
    print(f'§PANEL_OVERFLOW {j}', 'none' if not OVER else f'{len(set(OVER))}: ' + ' | '.join(sorted(set(OVER))))
