# ⚠ DO NOT REMOVE — Implementing prompts/FILM_4D_WHY_HARD.md §SCRIPT v1 (v2 graphics kit from film_build_up) (2x supersampled illustrations). Animated pictures, PIL frames → H.264, framework copied from
# scripts/film_ai_think/diagrams.py: each picture lasts exactly its card's voice span and every event lands on the WORD the voice says it
# (voice_words.json from voice_asr.py; §DIAG_SYNC heard|ESTIMATED). Every number/date comes from figures (logs/sources.log). Original drawn art only.
# Run AFTER voice.py + voice_asr.py. Usage: python3 diagrams.py [name ...]  → ~/Videos/film_assets/build_up/p_*.mp4. Read the § log.
import os, sys, subprocess, tempfile, json, re, math
from figures import M, about, words
from PIL import Image, ImageDraw, ImageFont

A = os.path.expanduser('~/Videos/film_assets/build_up/'); os.makedirs(A, exist_ok=True)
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

WORK = os.environ.get('TRAIN_WORK', os.path.expanduser('~/.cache/film_build_up_work'))
VLEAD, VTAIL = 0.35, 0.75   # = train.py
VI = json.load(open(f'{WORK}/voice_index.json')); VW = json.load(open(f'{WORK}/voice_words.json'))
CUES = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), os.environ.get('CUES', 'cues_v3.json'))))['cards']   # v3 = §V3 REVIEW (v2: CUES=cues_v2.json)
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

# ---------- the pictures (one per card, in film order) ----------
def box3(d, cx, cy, w, dpt, h, col, a, s=1.0):   # an isometric box (a building element) standing at (cx, cy) on the ground plane
    x0, y0 = -w / 2, -dpt / 2; pts = [(x0, y0), (x0 + w, y0), (x0 + w, y0 + dpt), (x0, y0 + dpt)]
    b = [iso(x, y, 0, cx, cy, s) for x, y in pts]; t_ = [iso(x, y, h, cx, cy, s) for x, y in pts]
    d.polygon([b[1], b[2], t_[2], t_[1]], fill=rgba(mix(col, '#000000', 0.35), a), outline=rgba('#0b0f17', a))
    d.polygon([b[2], b[3], t_[3], t_[2]], fill=rgba(mix(col, '#000000', 0.15), a), outline=rgba('#0b0f17', a))
    d.polygon(t_, fill=rgba(col, a), outline=rgba('#0b0f17', a))
def storey(d, cx, cy, z, a, colh, s=1.0, col='#c9d6ea', slab=GREY, w=240, dp=140):   # one storey: four columns of height colh, then its slab, at height z
    for lx, ly in ((-w / 2 + 12, -dp / 2 + 12), (w / 2 - 12, -dp / 2 + 12), (-w / 2 + 12, dp / 2 - 12), (w / 2 - 12, dp / 2 - 12)):
        sx, sy = iso(lx, ly, z, cx, cy, s)
        if colh > 0: box3(d, sx, sy, 18, 18, colh * s, col, a)
    if colh >= 69:
        sx, sy = iso(0, 0, z + 70, cx, cy, s); box3(d, sx, sy, w, dp, 10, slab, a, s)
def g_title(t):
    e = E['title']; im, d = new(); DUR = span(card_of('title'))
    for fl in range(5):
        u = ramp(t, 0.3 + fl * DUR / 7, 0.9 + fl * DUR / 7)
        if u > 0: storey(d, 560, 640, fl * 80, 1, 70 * u, 1.05)
    hb = ramp(t, e['order']); glow(d, 1040, 170, 90, '#f87171', hb); box3(d, 1040, 200, 150, 18, 18, '#f87171', hb)
    text(d, (1040, 270), 'a beam, before what holds it', font(18, it=True), rgba('#f87171', hb), 'mm')
    return im
def g_blurbs(t):
    e = E['blurbs']; im, d = new()
    text(d, (W / 2, 90), '!*#*@^$!', font(64, True), rgba(CORAL, ramp(t, 0, 0.5)), 'mm')
    spots = [(360, 210), (980, 230), (300, 330), (1010, 350), (420, 450), (940, 470), (380, 570), (960, 590)]
    for i, (q, (x, y)) in enumerate(zip(M['quotes'], spots)):
        u = ramp(t, 0.2 + i * 0.45, 0.5 + i * 0.45); bubble(d, (x, y), f'"{q}"', [GOLD, CORAL, TEAL, '#8ea4ff'][i % 4], u, 17, 640, 'left' if i % 2 == 0 else 'right')
    text(d, (W / 2, 700), 'all of it is in the log', font(24, it=True), rgba(OFFW, ramp(t, e['log'])), 'mm')
    return im
def g_human(t):
    e = E['human']; im, d = new(); a = ramp(t, e['critical'] - 0.4)
    nodes = [(120, 260), (300, 180), (300, 340), (480, 260), (660, 180), (660, 340)]
    edges = [(0, 1, 1), (0, 2, 0), (1, 3, 1), (2, 3, 0), (3, 4, 1), (3, 5, 0)]
    for i, j, crit in edges: arrow(d, nodes[i], nodes[j], CORAL if crit else GREY, a, 4 if crit else 2)
    for k, (x, y) in enumerate(nodes): d.ellipse((x - 22, y - 22, x + 22, y + 22), fill=rgba(PANEL, a), outline=rgba(CORAL if k in (0, 1, 3, 4) else GREY, a), width=3)
    text(d, (390, 430), 'the critical path  ·  1959', font(22, True), rgba(CORAL, a), 'mm')
    f = ramp(t, e['forms']); panel(d, (110, 480, 330, 560), GOLD, f, 10); text(d, (220, 520), 'forms built', font(22, True), rgba(OFFW, f), 'mm')
    arrow(d, (340, 520), (430, 520), GOLD, f, 4); c = ramp(t, e['poured']); panel(d, (440, 480, 680, 560), TEAL, c, 10); text(d, (560, 520), 'concrete poured', font(22, True), rgba(OFFW, c), 'mm')
    p = ramp(t, e['program'] - 0.3); panel(d, (800, 140, 1240, 420), '#8ea4ff', p, 14, '#0d1320')
    text(d, (1020, 185), 'CONSTRUCTION PLANEX  ·  1987', font(22, True, mono=True), rgba('#8ea4ff', p), 'mm')
    for k in range(6): text(d, (840, 235 + k * 30), ('> excavation', '> foundation', '> steel frame', '> concrete frame', '> erection order', '> schedule')[k], font(18, mono=True), rgba(OFFW, p * ramp(t, e['program'] + 0.3 * k)), 'lm')
    st = ramp(t, e['storeys'])
    for k in range(20): box3(d, 1020, 690 - k * 10, 120, 70, 8, mix('#8ea4ff', '#ffffff', k / 30), st * (1 if k < 2 + 18 * st else 0))
    return im
def g_hand(t):
    e = E['hand']; im, d = new(); a = ramp(t, e['attach'] - 0.4)
    panel(d, (60, 90, 640, 640), GREY, a, 14, '#0d1320')
    for k in range(12):
        y = 120 + k * 42; x0 = 120 + (k * 53) % 260; w = 80 + (k * 37) % 140
        text(d, (80, y + 12), f'T{k + 1}', font(13, mono=True), rgba(GREY, a), 'lm'); d.rounded_rectangle((x0, y, x0 + w, y + 24), 6, fill=rgba([TEAL, GOLD, CORAL][k % 3], a))
    for k in range(6): box3(d, 820 + (k % 3) * 150, 300 + (k // 3) * 220, 90, 90, 60 + 30 * (k % 2), '#c9d6ea', a)
    m = ramp(t, e['complicated'] - 1.0, e['complicated'] + 1.5)
    for k in range(int(30 * m)):
        y = 132 + (k % 12) * 42; xe = 820 + (k * 7 % 3) * 150; ye = 280 + (k * 5 % 2) * 220
        d.line([(520, y), (xe, ye)], fill=rgba(GOLD, 0.35), width=2)
    text(d, (980, 640), 'one task, one link, by hand  ·  300+ tasks', font(22, True), rgba(OFFW, ramp(t, e['complicated'])), 'mm')
    return im
def g_rules(t):
    e = E['rules']; im, d = new(); a = ramp(t, e['rules'] - 0.4)
    for lv in range(3):
        u = ramp(t, e['lower'] + lv * 0.8)
        if u > 0: storey(d, 420, 600, lv * 80, a, 70 * u, 1.2)
    s = ramp(t, e['stable']); text(d, (1045, 140), 'lower columns before upper ones', font(24, True), rgba(OFFW, a), 'mm'); check(d, (880, 260), 'yes', s); text(d, (910, 260), 'stays stable', font(22, True), rgba('#86efac', s), 'lm')
    n = ramp(t, e['method']); panel(d, (820, 420, 1270, 600), CORAL, n, 12); text(d, (1045, 470), 'one study:', font(18, it=True), rgba(GREY, n), 'mm')
    text(d, (1045, 520), '"no method properly utilized', font(18), rgba(OFFW, n), 'mm', maxw=430); text(d, (1045, 550), 'relationships between building elements"', font(18), rgba(OFFW, n), 'mm', maxw=430)
    return im
def g_ambition(t):
    e = E['ambition']; im, d = new(); a = ramp(t, e['model'] - 0.4)
    d.polygon([(420, 200), (920, 200), (720, 430), (620, 430)], fill=rgba(PANEL, a), outline=rgba(TEAL, a), width=3); d.rectangle((620, 430, 720, 500), fill=rgba(PANEL, a), outline=rgba(TEAL, a), width=3)
    for k in range(5):
        u = ramp(t, e['model'] + k * 0.5, e['model'] + k * 0.5 + 1.4); x = 470 + k * 100; y = 60 + 260 * u
        if u < 1: house(d, x + (670 - x) * u * u, y, 0.5, k, a)
    for k in range(8): u = ramp(t, e['itself'] + 0.1 * k); d.rounded_rectangle((470 + k * 50, 560, 470 + k * 50 + 30 + (k % 3) * 20, 590), 6, fill=rgba([TEAL, GOLD, CORAL][k % 3], u))
    text(d, (670, 625), 'a 4D, by itself', font(22, True), rgba(OFFW, ramp(t, e['itself'])), 'mm')
    st = ramp(t, e['unproven'] - 0.1, e['unproven'] + 0.3)
    if st > 0:
        sp = Image.new('RGBA', (int(420 * SS), int(130 * SS))); sd = ImageDraw.Draw(sp)
        sd.rounded_rectangle((8, 8, sp.width - 8, sp.height - 8), 18 * SS, outline=rgba('#d63b3b', st), width=int(8 * SS)); sd.text((sp.width / 2, sp.height / 2), 'UNPROVEN', font=_font0(int(62 * SS), True), fill=rgba('#d63b3b', st), anchor='mm')
        d.paste_rot(sp, 1050, 420, -10)
    return im
def g_wall(t):
    e = E['wall']; im, d = new(); a = ramp(t, e['wall'] - 0.4)
    box3(d, 380, 560, 40, 40, 260, '#c9d6ea', a); box3(d, 380, 300, 360, 40, 30, GOLD, a)
    q = ramp(t, e['holds']); 
    for y in range(330, 540, 22): d.line([(470, y), (470, y + 11)], fill=rgba(CORAL, q), width=4)
    text(d, (520, 430), 'stands on?', font(28, True), rgba(CORAL, q), 'lm'); text(d, (760, 400), '?', font(90, True), rgba(CORAL, q), 'mm')
    f = ramp(t, e['relation'] - 0.3); panel(d, (820, 150, 1270, 600), TEAL, f, 14, '#0d1320'); text(d, (1045, 195), 'what an IFC file states', font(20, True), rgba(TEAL, f), 'mm')
    for k, (lab, has) in enumerate((('contained in storey', 1), ('aggregates', 1), ('fills / voids', 1), ('connects (ports)', 1), ('stands on', 0))):
        y = 260 + k * 62; (check if True else None)(d, (870, y), 'yes' if has else 'no', f); text(d, (900, y), lab, font(22, mono=True), rgba(OFFW if has else '#f87171', f), 'lm')
    s = ramp(t, e['shapes']); text(d, (W / 2, 690), 'so it must be worked out, from the shapes', font(24, it=True), rgba(GOLD, s), 'mm')
    return im
def g_guesses(t):
    e = E['guesses']; im, d = new()
    panels = [('a pipe "bears" a wall', 'pipe'), (f'a {M["riser_m"]} m riser "bears" all above', 'riser'), ('every ceiling-hung pipe "floats"', 'hung'),
              (f'{M["glass"]} glass panels "load-bearing"', 'glass'), (f'a duct bend {M["duct_m"]} m up "on the ground"', 'duct'), ('needs ALL supports, not one', 'ground')]
    for i, (lab, k) in enumerate(panels):
        u = ramp(t, e[k] - 0.2); x = 70 + (i % 3) * 415; y = 90 + (i // 3) * 320; panel(d, (x, y, x + 380, y + 290), CORAL, u, 14, '#0d1320')
        cx, cy = x + 190, y + 150
        if i == 0: d.rectangle((cx - 20, cy - 90, cx + 20, cy + 60), fill=rgba('#c9d6ea', u)); d.line([(cx - 140, cy + 70), (cx + 140, cy + 70)], fill=rgba(TEAL, u), width=12)
        elif i == 1: d.line([(cx, cy + 90), (cx, cy - 90)], fill=rgba(TEAL, u), width=12); [d.rectangle((cx + 40, cy - 80 + k2 * 40, cx + 120, cy - 60 + k2 * 40), fill=rgba(GREY, u)) for k2 in range(4)]
        elif i == 2: d.line([(cx - 150, cy - 90), (cx + 150, cy - 90)], fill=rgba(GREY, u), width=6); d.line([(cx - 120, cy - 10), (cx + 120, cy - 10)], fill=rgba(TEAL, u), width=12); [d.line([(cx + dx, cy - 90), (cx + dx, cy - 10)], fill=rgba(GREY, u), width=2) for dx in (-90, 0, 90)]
        elif i == 3: [d.rectangle((cx - 120 + k2 * 60, cy - 90, cx - 70 + k2 * 60, cy + 60), fill=rgba('#8ec5ff', 0.5 * u), outline=rgba('#8ec5ff', u)) for k2 in range(4)]
        elif i == 4: d.line([(cx - 120, cy - 60), (cx, cy - 60), (cx, cy + 20)], fill=rgba(TEAL, u), width=14, joint='curve'); d.line([(cx - 150, cy + 80), (cx + 150, cy + 80)], fill=rgba('#6b4a2b', u), width=6)
        else: [d.line([(cx - 90 + k2 * 60, cy + 60), (cx - 90 + k2 * 60, cy - 30)], fill=rgba(GREY, u), width=8) for k2 in range(4)]; d.rectangle((cx - 120, cy - 50, cx + 120, cy - 30), fill=rgba(GOLD, u))
        text(d, (cx, y + 260), lab, font(16, True), rgba(OFFW, u), 'mm', maxw=360); check(d, (x + 350, y + 30), 'no', u)
    return im
def g_green(t):
    e = E['green']; im, d = new(); a = ramp(t, e['checks'] - 0.6)
    for k in range(M['gates']): tick(d, (90 + (k % 9) * 52, 120 + (k // 9) * 48), ramp(t, e['checks'] - 0.6 + 0.05 * k))
    text(d, (300, 230), f'{M["gates"]} / {M["gates"]} green  ·  0 floating', font(24, True), rgba('#86efac', a), 'mm')
    h = ramp(t, e['horrible']); bubble(d, (300, 330), 'it is still horrible', CORAL, h, 24, 400)
    m = ramp(t, e['drawn'] - 0.2); mx = M['worst']; names = list(M['true_box'])
    for i, nm in enumerate(names):
        v = M['true_box'][nm]; y = 120 + i * 62; u = ramp(t, e['drawn'] + 0.15 * i)
        text(d, (760, y + 14), nm, font(19, True), rgba(OFFW, m), 'rm'); bar(d, 780, y, 440, (math.log10(1 + v) / math.log10(1 + mx)) * u, 28, '#f87171', m)
        text(d, (1240, y + 14), f'0 → {v:,}', font(18, True, mono=True), rgba('#f87171', u), 'lm', maxw=110)
    s = ramp(t, e['box']); panel(d, (80, 560, 640, 700), GOLD, s, 12); text(d, (360, 605), 'solver and judge: the same wrong box', font(21, True), rgba(GOLD, s), 'mm', maxw=540)
    text(d, (360, 655), f'{M["n_wrong"]:,} of {M["n_played"]:,} elements', font(19), rgba(OFFW, s), 'mm'); chip(d, (980, 640), 'the checks judged a copy, not the product', CORAL, ramp(t, e['copy']), 18)
    return im
def g_predicate(t):
    e = E['predicate']; im, d = new(); a = ramp(t, e['notes'] - 0.4)
    panel(d, (80, 140, 560, 560), '#86efac', a, 14, '#0d1320'); text(d, (320, 185), 'the test', font(24, True), rgba('#86efac', a), 'mm')
    for k in range(6): tick(d, (130, 250 + k * 50), ramp(t, e['notes'] + 0.2 * k)); d.rounded_rectangle((165, 240 + k * 50, 500, 260 + k * 50), 6, fill=rgba(GREY, 0.4 * a))
    b = ramp(t, e['satisfies'] - 0.4); lean = 0.25 * b
    for k in range(5):
        y = 600 - k * 80; x = 900 + k * 80 * math.sin(lean); box3(d, x, y, 180, 120, 70, '#c9d6ea', b)
    text(d, (W / 2, 690), f'"{M["u4"]}"', font(24, it=True), rgba(GOLD, ramp(t, e['satisfies'])), 'mm')
    p = ramp(t, e['phone']); phone_hand(d, 1210, 220, 0.4, p, None, 0.5); text(d, (1050, 120), 'Part 3: its own tests', font(18, it=True), rgba(GREY, p), 'mm')
    return im
def g_amnesia(t):
    e = E['amnesia']; im, d = new()
    for k in range(5):
        u = ramp(t, e['wrote'] + 0.4 * k); x = 80 + k * 240; panel(d, (x, 120, x + 210, 360), TEAL, u, 12, '#0d1320')
        text(d, (x + 105, 150), f'session {k + 1}', font(16, True), rgba(GREY, u), 'mm')
        for j, ln in enumerate(('function supports(a, b) {', '  // what holds what?', '  …', '}')): text(d, (x + 14, 195 + j * 34), ln, font(12, mono=True), rgba(OFFW, u), 'lm', maxw=190)
    l = ramp(t, e['list'])
    for k in range(7): d.rounded_rectangle((120 + k * 160, 420, 250 + k * 160, 470), 8, fill=rgba(GOLD, l * ramp(t, e['list'] + 0.15 * k)))
    text(d, (W / 2, 500), 'SEQUENCE_DEFAULT, typed out seven times', font(19, mono=True), rgba(GOLD, l), 'mm')
    m = ramp(t, e['memory']); text(d, (W / 2, 620), 'each session starts with no memory', font(28, True), rgba(CORAL, m), 'mm')
    text(d, (W / 2, 670), 'it rebuilds instead of finding', font(24, it=True), rgba(OFFW, ramp(t, e['finding'])), 'mm')
    return im
def g_properly(t):
    e = E['properly']; im, d = new(); a = ramp(t, e['rulings'] - 0.4)
    person(d, 200, 470, 2.2, GREY, a)
    bubble(d, (720, 260), 'I cannot afford to give further rulings.', GOLD, a, 24, 760)
    b = ramp(t, e['simple'] - 0.3); bubble(d, (760, 380), 'The issue is simple.', CORAL, b, 30, 700)
    c = ramp(t, e['properly']); glow(d, 780, 520, 160, CORAL, c); bubble(d, (780, 510), 'Build up properly.', CORAL, c, 44, 760)
    return im
def g_method(t):
    e = E['method']; im, d = new(); a = ramp(t, e['trade'] - 0.5)
    rows = ('structure', 'rough-in', 'close-up', 'MEP final', 'finishes'); cols = 6
    for r, lab in enumerate(rows): text(d, (220, 130 + r * 70), lab, font(19, True), rgba(OFFW, a), 'rm')
    for c in range(cols): text(d, (270 + c * 95 + 40, 95), f'L{c + 1}', font(17, True), rgba(GREY, a), 'mm')
    k = 0
    for c in range(cols):
        for r in range(len(rows)):
            u = ramp(t, e['location'] + 0.12 * k); k += 1
            d.rounded_rectangle((270 + c * 95, 108 + r * 70, 350 + c * 95, 152 + r * 70), 8, fill=rgba([GREY, TEAL, GOLD, '#8ea4ff', CORAL][r], u), outline=rgba(GREY, a))
    s = ramp(t, e['buildings'])
    for i, (lab, col) in enumerate(((f'better {M["better"]}', '#86efac'), (f'worse {M["worse"]}', '#f87171'), (f'same {M["same"]}', GREY))): chip(d, (950 + i * 120, 220), lab, col, s, 20)
    text(d, (1070, 280), f'on {M["nine"]} buildings, the real viewer', font(18, it=True), rgba(OFFW, s), 'mm')
    dl = ramp(t, e['deleted']); panel(d, (900, 360, 1240, 470), '#f87171', dl, 12, '#0d1320'); text(d, (1070, 415), f'−{M["deleted"]} lines', font(34, True, mono=True), rgba('#f87171', dl), 'mm')
    text(d, (W / 2, 690), 'ordered by method and location  ·  not by which boxes touch', font(22, it=True), rgba(OFFW, ramp(t, e['touch'])), 'mm')
    return im
def g_open(t):
    e = E['open']; im, d = new(); a = ramp(t, e['guarantee'] - 0.5)
    text(d, (W / 2, 110), 'not a guarantee', font(36, True), rgba(CORAL, a), 'mm')
    i1 = ramp(t, e['insulation']); panel(d, (110, 190, 620, 560), GOLD, i1, 14, '#0d1320')
    d.line([(160, 380), (570, 380)], fill=rgba(TEAL, i1), width=18); d.line([(160, 380), (570, 380)], fill=rgba(GOLD, 0.5 * i1), width=34)
    text(d, (365, 260), 'pipe insulation', font(24, True), rgba(GOLD, i1), 'mm'); text(d, (365, 480), 'where in the order?', font(22, it=True), rgba(OFFW, i1), 'mm'); text(d, (365, 525), 'undecided', font(22, True), rgba('#f87171', i1), 'mm')
    i2 = ramp(t, e['drop']); panel(d, (720, 190, 1230, 560), TEAL, i2, 14, '#0d1320'); house(d, 975, 360, 1.0, t * 0.5, i2)
    text(d, (975, 480), 'any model you drop in', font(22, it=True), rgba(OFFW, i2), 'mm'); text(d, (975, 525), 'unproven', font(22, True), rgba('#f87171', ramp(t, e['unproven'])), 'mm')
    return im
def g_outside(t):
    e = E['outside']; im, d = new(); a = ramp(t, e['maps'] - 0.5)
    import random; rnd = random.Random(7); pts = [(90 + (k % 5) * 110 + rnd.randint(-20, 20), 140 + (k // 5) * 110 + rnd.randint(-20, 20)) for k in range(20)]
    edges = [(k, k + 1) for k in range(19) if k % 5 != 4] + [(k, k + 5) for k in range(15)]
    lit = ramp(t, e['third'])
    for n, (i, j) in enumerate(edges): d.line([pts[i], pts[j]], fill=rgba(TEAL if (n % 3 == 0 and lit > 0.5) else GREY, a * (1.0 if (n % 3 == 0 and lit > 0.5) else 0.35)), width=3)
    for k, p in enumerate(pts): d.ellipse((p[0] - 12, p[1] - 12, p[0] + 12, p[1] + 12), fill=rgba(GOLD if (k % 4) else GREY, a * ramp(t, e['quarters'])))
    text(d, (330, 600), 'three quarters of the steps come back', font(19, True), rgba(GOLD, ramp(t, e['quarters'])), 'mm', maxw=520)
    text(d, (330, 640), 'a third of what must come before what', font(19, True), rgba(TEAL, lit), 'mm', maxw=520)
    b = ramp(t, e['blocks'] - 0.3)
    for k, (lab, col, dx) in enumerate((('C', CORAL, 0), ('B', GOLD, 0), ('A', TEAL, 0))):
        u = ramp(t, e['blocks'] + 0.4 * k); d.rounded_rectangle((900 + dx, 520 - k * 100, 1060 + dx, 610 - k * 100), 10, fill=rgba(col, u * b)); text(d, (980 + dx, 565 - k * 100), lab, font(40, True), rgba('#0b0f17', u * b), 'mm')
    text(d, (980, 640), 'stacking blocks in order', font(19, True), rgba(OFFW, b), 'mm'); chip(d, (980, 160), '"falls quite short"', CORAL, ramp(t, e['short']), 18)
    chip(d, (980, 210), '"still far from saturating it"', GOLD, ramp(t, e['saturating']), 18)
    return im
def g_question(t):
    e = E['question']; im, d = new(); a = ramp(t, 0, 0.8)
    d.line([(300, 640), (300, 150)], fill=rgba(GOLD, a), width=12); d.line([(240, 160), (980, 160)], fill=rgba(GOLD, a), width=10); d.line([(300, 240), (420, 160)], fill=rgba(GOLD, a), width=6)
    sw = math.sin(t * 0.8) * 10; d.line([(860, 160), (860 + sw, 330)], fill=rgba(GREY, a), width=3)
    box3(d, 860 + sw, 420, 300, 40, 40, '#c9d6ea', a); text(d, (860 + sw, 470), 'a beam', font(18, True), rgba(OFFW, a), 'mm')
    q = ramp(t, e['textual']); text(d, (W / 2 + 100, 560), f'"{M["u16"]}"', font(26, it=True), rgba(GOLD, q), 'mm')
    l = ramp(t, e['alone']); text(d, (W / 2 + 100, 640), 'can a language model nail it alone?', font(30, True), rgba(CORAL, l), 'mm')
    return im

GFX = {k: globals()['g_' + k] for k in ('title', 'blurbs', 'human', 'hand', 'rules', 'ambition', 'wall', 'guesses', 'green', 'predicate', 'amnesia', 'properly', 'method', 'open', 'outside', 'question')}
AN = {'title': dict(order=(1, 'order')), 'blurbs': dict(log=(1, 'log')),
      'human': dict(critical=(0, 'critical'), forms=(0, 'forms'), poured=(0, 'poured'), program=(1, 'program'), storeys=(1, 'stories')),
      'hand': dict(attach=(0, 'attach'), complicated=(1, 'complicated')),
      'rules': dict(rules=(0, 'rules'), lower=(0, 'lower'), stable=(0, 'stable'), method=(1, 'method')),
      'ambition': dict(model=(0, 'model'), itself=(0, 'itself'), unproven=(1, 'unproven')),
      'wall': dict(wall=(0, 'wall'), holds=(0, 'holds'), relation=(0, 'relation'), shapes=(1, 'shapes')),
      'guesses': dict(pipe=(0, 'wall'), riser=(0, 'riser'), hung=(0, 'floating'), glass=(1, 'glass'), duct=(1, 'duct'), ground=(1, 'ground')),
      'green': dict(checks=(0, 'checks'), horrible=(0, 'horrible'), drawn=(1, 'drawn'), box=(2, 'box'), copy=(2, 'copy')),
      'predicate': dict(notes=(0, 'notes'), satisfies=(0, 'satisfies'), phone=(1, 'phone')),
      'amnesia': dict(wrote=(0, 'wrote'), list=(0, 'list'), memory=(2, 'memory'), finding=(2, 'finding')),
      'properly': dict(rulings=(0, 'rulings'), simple=(0, 'simple'), properly=(0, 'Build')),
      'method': dict(trade=(0, 'trade'), location=(0, 'location'), touch=(0, 'touch'), buildings=(1, 'buildings'), deleted=(1, 'deleted')),
      'open': dict(guarantee=(0, 'guarantee'), insulation=(0, 'insulation'), drop=(0, 'drop'), unproven=(0, 'unproven')),
      'outside': dict(maps=(0, 'maps'), quarters=(0, 'quarters'), third=(0, 'third'), blocks=(1, 'blocks'), short=(1, 'short'), saturating=(1, 'saturating')),
      'question': dict(textual=(0, 'textual'), alone=(1, 'alone'))}

# ---------- v2 pictures (§V2 SOLUTION-ORIENTED, the trail, §DEV CUT) ----------
def trail_row(d, t, y, when, tried, why, fail, k, e, col=CORAL):
    u = ramp(t, e[k] - 0.3); a2 = ramp(t, e[k] + 0.8)
    panel(d, (60, y, 1284, y + 132), col, u, 12, '#0d1320')
    text(d, (90, y + 30), when, font(16, True, mono=True), rgba(GREY, u), 'lm')
    text(d, (90, y + 66), tried, font(22, True), rgba(OFFW, u), 'lm', maxw=560); text(d, (90, y + 102), why, font(17, it=True), rgba(GREY, u), 'lm', maxw=560)
    arrow(d, (680, y + 66), (740, y + 66), col, a2, 3); check(d, (770, y + 66), 'no', a2); text(d, (800, y + 66), fail, font(19, True), rgba(col, a2), 'lm', maxw=460)
def g_trail1(t):
    e = E['trail1']; im, d = new()
    trail_row(d, t, 40, 'MAY 2026', 'sort by height', 'lower goes first', 'hung pipes break it', 'height', e)
    trail_row(d, t, 200, M['t6_date'], 'nothing before what it touches', f'{M["t6_n"]} → 0', 'its test was dead, on a copy', 'touches', e)
    trail_row(d, t, 360, 'AUG 2026', 'elect one support, from shapes', 'one carrier per piece', 'a pipe "carried" a wall', 'elect', e)
    trail_row(d, t, 520, 'AUG 2026', 'a template: location × trade', 'the industry grid', 'never called: green and dead', 'template', e, GOLD)
    return im
def g_trail2(t):
    e = E['trail2']; im, d = new()
    trail_row(d, t, 60, 'NOV 2026', 'eight site rules (D1–D8)', 'what engineers say', 'floating down, never zero', 'rules', e)
    trail_row(d, t, 240, 'NOV 2026', 'the shim anchor: fixed to what?', 'needs meet offers', 'face alone ≈ 0; big-bang failed', 'shim', e, GOLD)
    trail_row(d, t, 420, '22 NOV 2026', 'hung piece behind its hanger', 'move what hangs', 'needs a cascade: a solver again', 'cascade', e)
    text(d, (W / 2, 610), '→ then the turn: order by method × location', font(24, True), rgba(TEAL, ramp(t, e['cascade'] + 1.5)), 'mm')
    return im
def g_bom(t):
    e = E['bom']; im, d = new(); a = ramp(t, e['bill'] - 0.4)
    px, py = 220, 150; panel(d, (px - 120, py - 40, px + 120, py + 40), TEAL, a, 12); text(d, (px, py), 'parent', font(24, True), rgba(TEAL, a), 'mm')
    for k in range(4):
        x = 80 + k * 95; d.line([(px, py + 40), (x, 300)], fill=rgba(GREY, a), width=2); panel(d, (x - 38, 300, x + 38, 350), GREY, a, 8); text(d, (x, 325), 'child', font(14, True), rgba(OFFW, a), 'mm')
    rows = (('stairs go up with their frame', f'out of order {M["b1"]}', 'stairs'), ("a curtain wall's glass after its own frame", 'rel_aggregates parent', 'glass'), ('insulation goes with its pipe', '3 versions failed, the 4th: 0 floating', 'insulation'))
    for i, (lab, sub, k) in enumerate(rows):
        u = ramp(t, e[k] - 0.2); y = 140 + i * 170; panel(d, (560, y, 1280, y + 130), [GOLD, TEAL, CORAL][i], u, 12, '#0d1320')
        text(d, (590, y + 45), lab, font(24, True), rgba(OFFW, u), 'lm', maxw=660); text(d, (590, y + 90), sub, font(19), rgba([GOLD, TEAL, CORAL][i], u), 'lm', maxw=660)
    text(d, (220, 460), 'one parent, its children', font(22, it=True), rgba(OFFW, a), 'mm'); text(d, (220, 500), '(our BOM principle)', font(18), rgba(GREY, a), 'mm')
    return im
def g_carry(t):
    e = E['carry']; im, d = new(); a = ramp(t, e['source'] - 0.4)
    panel(d, (60, 160, 420, 520), TEAL, a, 14, '#0d1320'); text(d, (240, 200), 'source IFC', font(24, True), rgba(TEAL, a), 'mm')
    for k in range(5): text(d, (100, 260 + k * 46), ('IfcCurtainWall', '  ├ IfcMember', '  ├ IfcPlate', 'IfcStair', '  └ IfcStairFlight')[k], font(18, mono=True), rgba(OFFW, a), 'lm')
    x = ramp(t, e['dropped'] - 0.2); arrow(d, (430, 340), (590, 340), GREY, x, 4); text(d, (510, 300), 'extract', font(18, True), rgba(GREY, x), 'mm')
    panel(d, (600, 160, 940, 520), CORAL, x, 14, '#0d1320'); text(d, (770, 200), 'our DB', font(24, True), rgba(CORAL, x), 'mm')
    for k in range(5): text(d, (640, 260 + k * 46), ('—', 'IfcMember', 'IfcPlate', '—', 'IfcStairFlight')[k], font(18, mono=True), rgba(OFFW if k in (1, 2, 4) else '#f87171', x), 'lm')
    text(d, (770, 560), 'links dropped in 4 of 8', font(20, True), rgba('#f87171', x), 'mm')
    p = ramp(t, e['patch'] - 0.2); panel(d, (990, 220, 1290, 460), '#86efac', p, 14, '#0d1320'); text(d, (1140, 260), 'a small patch', font(22, True), rgba('#86efac', p), 'mm')
    text(d, (1140, 320), f'HHS: {M["b3_hhs"]} children', font(18), rgba(OFFW, p), 'mm'); text(d, (1140, 360), f'Clinic: {M["b3_cl"]}', font(18), rgba(OFFW, p), 'mm')
    text(d, (1140, 410), 'cannot tell → PASS', font(20, True), rgba('#86efac', p), 'mm')
    i_ = ramp(t, e['invent']); text(d, (W / 2, 660), 'one building: parents missing  ·  we do not invent them', font(22, it=True), rgba(GOLD, i_), 'mm')
    return im
def g_judge(t):
    e = E['judge']; im, d = new(); a = ramp(t, e['product'] - 0.4)
    box3(d, 380, 520, 200, 140, 160, GREY, a * 0.5); d.rectangle((250, 260, 520, 520), outline=rgba(GOLD, a), width=3); text(d, (385, 240), 'a box that agrees with itself', font(18, True), rgba(GOLD, a), 'mm')
    b = ramp(t, e['drawn'] - 0.2); house(d, 960, 470, 1.6, 0.3, b); text(d, (960, 640), 'where it is really drawn', font(22, True), rgba(TEAL, b), 'mm')
    c = ramp(t, e['copy']); d.line([(250, 260), (520, 520)], fill=rgba('#f87171', c), width=5); text(d, (385, 600), 'never a copy', font(22, True), rgba('#f87171', c), 'mm')
    return im
def g_devmap(t):
    e = E['devmap']; im, d = new(); C = M['code']
    rows = (('where it goes', f'_methodLocationAxis  :{C["methodLocationAxis"]}', 'IS', 'where'), ('order in a bar', f'methodRank  :{C["methodRank"]}', 'IS', 'where'), ('fit-out start', f'deck_over  :{C["deckOver"]}', 'IS', 'deck'),
            ('how long', f'computeSchedule  :{C["computeSchedule"]}', 'TOUCHES', 'long'), ('what holds it', f'designatedSupport  cpm:{C["designatedSupport"]}', 'TOUCHES', 'holds'),
            ('load path card', f'lp_build :{C["lpBuild"]} → lp_hud :{C["lpCard"]}', 'TOUCHES', 'card'), ('Gantt lock', 'verifyGanttIntegrity', 'TOUCHES', 'lock'), ('the judge', 'product_judge / crawler', 'TOUCHES', 'judge'))
    text(d, (90, 60), 'question', font(18, True), rgba(GREY, 1), 'lm'); text(d, (380, 60), 'code (bim-ootb ' + C['head'] + ')', font(18, True), rgba(GREY, 1), 'lm'); text(d, (1150, 60), 'from', font(18, True), rgba(GREY, 1), 'mm')
    for i, (q_, code, side, k) in enumerate(rows):
        u = ramp(t, e[k] - 0.2 + 0.08 * (i % 3)); y = 100 + i * 72; col = TEAL if side == 'IS' else CORAL
        d.rounded_rectangle((70, y, 1270, y + 58), 10, fill=rgba(PANEL, u), outline=rgba(col, u * 0.6), width=1)
        text(d, (90, y + 29), q_, font(20, True), rgba(OFFW, u), 'lm', maxw=270); text(d, (380, y + 29), code, font(17, mono=True), rgba(col, u), 'lm', maxw=650)
        chip(d, (1150, y + 29), 'what it ' + side, col, u, 16)
    t2 = ramp(t, e['two']); text(d, (W / 2, 705), 'two models of one building, side by side', font(24, it=True), rgba(GOLD, t2), 'mm')
    return im
def g_next(t):
    e = E['next']; im, d = new(); a = ramp(t, e['step'] - 0.4)
    panel(d, (60, 90, 640, 400), TEAL, a, 14, '#0d1320'); text(d, (350, 130), 'the next step (§Q.66)', font(22, True), rgba(TEAL, a), 'mm')
    for k, ln in enumerate(('durations from install time and crews', 'locks judged by the crawler\'s truths', 'a design step, not a deletion')): check(d, (100, 200 + k * 60), 'part', ramp(t, e['step'] + 0.4 * k)); text(d, (130, 200 + k * 60), ln, font(20), rgba(OFFW, a), 'lm', maxw=490)
    s = ramp(t, e['shim'] - 0.3); panel(d, (700, 90, 1284, 400), GOLD, s, 14, '#0d1320'); text(d, (992, 130), 'the shim anchor: "fixed to what?"', font(22, True), rgba(GOLD, s), 'mm', maxw=560)
    for k, (lab, kind) in enumerate((('S1 bond table', 'yes'), ('S2 persisted', 'yes'), ('S3 / S4 added carriers', 'yes'), ('S5 card · lock · film read bonds', 'no'), ('S6 mesh faces', 'no'))):
        check(d, (740, 190 + k * 42), kind, s); text(d, (770, 190 + k * 42), lab, font(18), rgba(OFFW, s), 'lm', maxw=500)
    h = ramp(t, e['host']); text(d, (W / 2, 470), f'{M["h60"]} of 21 hung pieces: the file names no host', font(26, True), rgba('#f87171', h), 'mm')
    m_ = ramp(t, e['question']); text(d, (W / 2, 560), 'the right question  ·  the data is not there yet', font(26, it=True), rgba(OFFW, m_), 'mm')
    return im
def g_open(t):
    e = E['open']; im, d = new(); a = ramp(t, e['guarantee'] - 0.5)
    text(d, (W / 2, 100), 'still not a guarantee', font(36, True), rgba(CORAL, a), 'mm')
    i1 = ramp(t, e['drop']); panel(d, (60, 170, 440, 560), TEAL, i1, 14, '#0d1320'); house(d, 250, 360, 1.0, t * 0.5, i1); text(d, (250, 470), 'any model you drop in', font(19, it=True), rgba(OFFW, i1), 'mm'); text(d, (250, 515), 'unproven', font(22, True), rgba('#f87171', i1), 'mm')
    i2 = ramp(t, e['valves']); panel(d, (482, 170, 862, 560), GOLD, i2, 14, '#0d1320')
    d.line([(540, 300), (800, 300)], fill=rgba(TEAL, i2), width=14); d.polygon([(650, 280), (690, 320), (690, 280), (650, 320)], fill=rgba(GOLD, i2)); text(d, (672, 470), 'valves and fittings', font(19, it=True), rgba(OFFW, i2), 'mm'); text(d, (672, 515), 'no host in the file', font(22, True), rgba('#f87171', i2), 'mm')
    i3 = ramp(t, e['assembly']); panel(d, (904, 170, 1284, 560), CORAL, i3, 14, '#0d1320')
    for k in range(40): d.rectangle((960 + (k % 10) * 26, 240 + (k // 10) * 40, 980 + (k % 10) * 26, 270 + (k // 10) * 40), fill=rgba(GREY, i3 * 0.8))
    text(d, (1094, 470), f'one assembly, {M["relay"]} pieces', font(19, it=True), rgba(OFFW, i3), 'mm'); text(d, (1094, 515), 'gives no order', font(22, True), rgba('#f87171', i3), 'mm')
    return im
def g_recipe(t):
    e = E['recipe']; im, d = new()
    steps = (('order by what a piece IS', 'order', TEAL), ('keep parts with their PARENT', 'parent', GOLD), ('check by what it TOUCHES', 'touches', CORAL), ('carry what the file already KNOWS', 'knows', '#8ea4ff'))
    for i, (lab, k, col) in enumerate(steps):
        u = ramp(t, e[k] - 0.2); y = 90 + i * 92; panel(d, (240, y, 1104, y + 72), col, u, 12, '#0d1320'); text(d, (290, y + 36), f'{i + 1}', font(30, True), rgba(col, u), 'mm'); text(d, (330, y + 36), lab, font(26, True), rgba(OFFW, u), 'lm', maxw=740)
    q = ramp(t, e['textual']); text(d, (W / 2, 520), f'"{M["u16"]}"', font(24, it=True), rgba(GOLD, q), 'mm')
    l = ramp(t, e['alone']); text(d, (W / 2, 590), 'can a language model nail it alone?', font(28, True), rgba(CORAL, l), 'mm')
    w = ramp(t, e['tunnel']); d.rectangle((520, 640, 824, 700), outline=rgba(GREY, w), width=3); [d.line([(530, 650 + k * 12), (700 + 20 * math.sin(t * 2 + k), 650 + k * 12)], fill=rgba(TEAL, w * 0.6), width=2) for k in range(4)]
    text(d, (920, 670), 'its own wind tunnel', font(20, it=True), rgba(OFFW, w), 'lm')
    return im
GFX = {k: globals()['g_' + k] for k in ('title', 'blurbs', 'human', 'hand', 'rules', 'ambition', 'wall', 'trail1', 'trail2', 'green', 'predicate', 'amnesia', 'properly', 'method', 'bom', 'carry', 'judge', 'devmap', 'next', 'open', 'outside', 'recipe')}
AN.update({'trail1': dict(height=(0, 'height'), touches=(1, 'touches'), elect=(2, 'elect'), template=(3, 'template')),
           'trail2': dict(rules=(0, 'rules'), shim=(1, 'shim'), cascade=(2, 'cascade')),
           'bom': dict(bill=(0, 'bill'), stairs=(1, 'Stairs'), glass=(1, 'glass'), insulation=(1, 'insulation')),
           'carry': dict(source=(0, 'source'), dropped=(0, 'dropped'), patch=(1, 'patch'), invent=(1, 'invent')),
           'judge': dict(product=(0, 'product'), drawn=(0, 'drawn'), copy=(0, 'copy')),
           'devmap': dict(where=(0, 'goes'), deck=(0, 'deck'), long=(1, 'long'), holds=(1, 'holds'), card=(1, 'card'), lock=(1, 'lock'), judge=(1, 'judge'), two=(2, 'Two')),
           'next': dict(step=(0, 'step'), shim=(1, 'shim'), host=(1, 'host'), question=(3, 'question')),
           'open': dict(guarantee=(0, 'guarantee'), drop=(0, 'drop'), valves=(0, 'valves'), assembly=(0, 'assembly')),
           'recipe': dict(order=(0, 'Order'), parent=(0, 'parent'), touches=(0, 'touches'), knows=(0, 'knows'), textual=(1, 'textual'), alone=(2, 'alone'), tunnel=(3, 'tunnel'))})

# ---------- v3 pictures (prompts/FILM_4D_WHY_HARD.md §V3 REVIEW): the holy grail, the pipeline, the field, the hybrids, the report-card house, the closure ----------
GREEN, RED = '#86efac', '#f87171'
def gantt(d, x, y, w, rows, a, cols=(TEAL, GOLD, CORAL, '#8ea4ff'), grow=1.0, rh=22):
    for k in range(rows):
        x0 = x + (k * 0.13 % 0.6) * w; bw = w * (0.22 + (k * 0.07 % 0.2)) * grow
        d.rounded_rectangle((x0, y + k * (rh + 8), x0 + max(4, bw), y + k * (rh + 8) + rh), 5, fill=rgba(cols[k % len(cols)], a))
def doc(d, r, a, lines, col=GREY):
    x0, y0, x1, y1 = r; panel(d, r, col, a, 10, '#0d1320'); d.polygon([(x1 - 40, y0), (x1, y0 + 40), (x1 - 40, y0 + 40)], fill=rgba(DIM, a))
    for k, ln in enumerate(lines): text(d, (x0 + 22, y0 + 60 + k * 34), ln, font(16, mono=True), rgba(OFFW if k % 3 else TEAL, a), 'lm', maxw=x1 - x0 - 40)
def g_grail(t):
    e = E['grail']; im, d = new(); a = ramp(t, 0.2)
    doc(d, (60, 110, 330, 560), a, ['#12=IFCWALL(', '#15=IFCSLAB(', '#21=IFCBEAM(', '#28=IFCCOLUMN(', '#33=IFCDOOR(', '#40=IFCPIPESEGMENT(', '#41=IFCDUCTFITTING(', '#57=IFCSTAIR(', '#62=IFCROOF(', '#70=IFCSPACE('])
    text(d, (195, 590), 'the IFC file', font(20, True), rgba(OFFW, a), 'mm')
    f = ramp(t, e['finished'] - 0.6, e['finished'] + 0.6); arrow(d, (345, 340), (400, 340), GREY, f)
    if f > 0: house(d, 590, 500, 1.7, 0.6 + 0.08 * t, f)
    chip(d, (500, 640), 'what  ✓', GREEN, ramp(t, e['finished'])); chip(d, (660, 640), 'where  ✓', GREEN, ramp(t, e['where']))
    q = ramp(t, e['stopping'] - 0.3); panel(d, (850, 110, 1290, 470), CORAL, q, 14, '#0d1320'); text(d, (1070, 150), 'what a schedule needs', font(21, True), rgba(CORAL, q), 'mm')
    for k, lab in enumerate(('what holds what?', 'what is it fixed to?', 'who builds it, how long?', 'in what order?')):
        u = ramp(t, e['stopping'] + 0.5 + 0.45 * k); check(d, (895, 215 + k * 64), 'no', u); text(d, (925, 215 + k * 64), lab, font(21), rgba(OFFW, u), 'lm', maxw=350)
    c = ramp(t, e['counted']); text(d, (1070, 525), f'{M["ifc_files"]} IFC files on our disk', font(24, True), rgba(OFFW, c), 'mm', maxw=440)
    for k, lab in enumerate((f'IfcTask  {M["ifc_task"]}', f'IfcWorkSchedule  {M["ifc_sched"]}', f'IfcRelSequence  {M["ifc_seq"]}')):
        chip(d, (1070, 572 + k * 40), lab, RED, ramp(t, e['task'] + 0.35 * k), 17)
    n = ramp(t, e['nothing']); text(d, (W / 2, 712), 'what to build: all of it  ·  how to build it: nothing', font(22, it=True), rgba(GOLD, n), 'mm')
    return im
def g_pipeline(t):
    e = E['pipeline']; im, d = new(); a = ramp(t, e['critical'] - 0.5)
    nodes = [(80, 150), (170, 105), (170, 195), (260, 150), (350, 105), (350, 195)]
    for i, j, crit in ((0, 1, 1), (0, 2, 0), (1, 3, 1), (2, 3, 0), (3, 4, 1), (3, 5, 0)): arrow(d, nodes[i], nodes[j], CORAL if crit else GREY, a, 3 if crit else 2)
    for k, (x, y) in enumerate(nodes): d.ellipse((x - 13, y - 13, x + 13, y + 13), fill=rgba(PANEL, a), outline=rgba(CORAL if k in (0, 1, 3, 4) else GREY, a), width=3)
    text(d, (215, 240), '1959  ·  the critical path', font(18, True), rgba(CORAL, a), 'mm')
    p = ramp(t, e['poured']); chip(d, (540, 130), 'forms built', GOLD, p, 17); arrow(d, (612, 130), (672, 130), GOLD, p); chip(d, (780, 130), 'concrete poured', TEAL, p, 17)
    text(d, (660, 185), '"all work must be performed in some well-defined order"', font(15, it=True), rgba(GREY, p), 'mm', maxw=560)
    c = ramp(t, e['frames'] - 0.3); panel(d, (980, 90, 1290, 250), '#8ea4ff', c, 12, '#0d1320'); text(d, (1060, 125), '1987', font(20, True, mono=True), rgba('#8ea4ff', c), 'mm')
    text(d, (1060, 160), 'PLANEX', font(18, True, mono=True), rgba(OFFW, c), 'mm'); text(d, (1075, 200), f'{M["o2"]} storeys', font(14), rgba(GREY, c), 'mm', maxw=180)
    for k in range(20): d.rectangle((1190, 232 - k * 7, 1260, 237 - k * 7), fill=rgba(mix('#8ea4ff', '#ffffff', k / 30), c * (1 if k < 2 + 18 * c else 0)))
    steps = (('1', 'name the tasks', 'Name'), ('2', 'link parts to tasks', 'Link'), ('3', 'put in order', 'order'), ('4', 'give durations', 'duration'), ('5', 'check it', 'Check'), ('6', 'a planner fixes it', 'fix'))
    for k, (n_, lab, key) in enumerate(steps):
        u = ramp(t, e[key] - 0.15); x0 = 64 + k * 205; col = [TEAL, GOLD, CORAL, '#8ea4ff', GREEN, OFFW][k]
        panel(d, (x0, 300, x0 + 190, 420), col, u, 12, '#0d1320'); text(d, (x0 + 95, 335), n_, font(28, True), rgba(col, u), 'mm'); text(d, (x0 + 95, 385), lab, font(17, True), rgba(OFFW, u), 'mm', maxw=176)
        if k < 5: arrow(d, (x0 + 192, 360), (x0 + 203, 360), GREY, u, 2)
    m = ramp(t, e['Name'] - 0.4); house(d, 170, 590, 0.75, 0.5 + t * 0.15, m); text(d, (170, 690), 'a model in', font(18, it=True), rgba(GREY, m), 'mm')
    arrow(d, (300, 580), (880, 580), GREY, ramp(t, e['Name'], e['fix']), 4)
    s = ramp(t, e['fix']); panel(d, (900, 480, 1290, 700), TEAL, s, 12, '#0d1320'); gantt(d, 925, 505, 340, 5, s, grow=s); text(d, (1095, 680), 'a schedule out', font(18, it=True), rgba(GREY, s), 'mm')
    return im
def g_tools(t):
    e = E['tools']; im, d = new(); a = ramp(t, e['rules'] - 0.5)
    parts = ('Level 1', 'Level 2', 'Roof', 'Stair-A', 'Duct-07', 'Wall 3F'); tasks = ('Level 1', 'Level 2', 'Roof', 'Stairs', 'MEP rough-in', 'Walls, floor 3')
    panel(d, (60, 90, 520, 600), GREY, a, 14, '#0d1320'); text(d, (290, 125), 'the model', font(20, True), rgba(OFFW, a), 'mm')
    panel(d, (824, 90, 1284, 600), GREY, a, 14, '#0d1320'); text(d, (1054, 125), 'the planner\'s tasks', font(20, True), rgba(OFFW, a), 'mm')
    for k, (p_, t_) in enumerate(zip(parts, tasks)):
        y = 185 + k * 68; box3(d, 120, y + 18, 34, 34, 26, '#c9d6ea', a); chip(d, (330, y), p_, GREY, a, 17)
        d.rounded_rectangle((850, y - 18, 1000, y + 18), 6, fill=rgba([TEAL, GOLD, CORAL][k % 3], a)); text(d, (1020, y), t_, font(17, True), rgba(OFFW, a), 'lm', maxw=250)
        if k < 3: arrow(d, (420, y), (842, y), TEAL, ramp(t, e['names'] + 0.4 * k, e['names'] + 0.4 * k + 0.8), 3)
        else:
            u = ramp(t, e['nothing'] + 0.3 * (k - 3)); d.line([(420, y), (560, y)], fill=rgba(GREY, 0.5 * u), width=2); check(d, (600, y), 'no', u)
    l = ramp(t, e['layers']); text(d, (W / 2, 632), '"use task names, which correspond to Selection Tree layers"', font(17, it=True), rgba(GREY, l), 'mm', maxw=1200)
    pl = ramp(t, e['planner']); person(d, 110, 740, 0.62, GOLD, pl); text(d, (150, 700), 'the order, the durations: still the planner', font(20, True), rgba(GOLD, pl), 'lm', maxw=560)
    h = ramp(t, e['hospital']); chip(d, (1060, 700), '300+ tasks, "really complicated"', CORAL, h, 16)
    return im
def g_field(t):
    e = E['field']; im, d = new()
    fams = (('hand-written rules', 'rules', TEAL), ('reusing past projects', 'past', GOLD), ('learning from old schedules', 'learning', '#8ea4ff'))
    for k, (lab, key, col) in enumerate(fams):
        u = ramp(t, e[key] - 0.2); x0 = 60 + k * 412; panel(d, (x0, 90, x0 + 396, 300), col, u, 14, '#0d1320'); text(d, (x0 + 198, 270), lab, font(20, True), rgba(OFFW, u), 'mm', maxw=380)
        cx = x0 + 198
        if k == 0:
            for j in range(5): text(d, (cx - 120, 125 + j * 24), ('IF beam ON column', 'THEN column FIRST', 'IF slab ON beam', 'THEN beam FIRST', '…')[j], font(14, mono=True), rgba(col, u), 'lm')
        elif k == 1:
            for j in range(3): panel(d, (cx - 90 + j * 22, 120 + j * 14, cx + 70 + j * 22, 220 + j * 14), col, u, 8, PANEL); gantt(d, cx - 80 + j * 22, 130 + j * 14, 140, 3, u * 0.8, rh=14)
        else:
            pts = [(cx - 120 + i * 80, 130 + j * 40) for i in range(4) for j in range(3)]
            for p in pts:
                for q_ in pts:
                    if q_[0] == p[0] + 80: d.line([p, q_], fill=rgba(col, 0.25 * u), width=1)
            for p in pts: d.ellipse((p[0] - 7, p[1] - 7, p[0] + 7, p[1] + 7), fill=rgba(col, u))
    w = ramp(t, e['templates'] - 0.3)
    for r in range(3):
        for c in range(14 - r % 2): d.rectangle((60 + c * 88 + (44 if r % 2 else 0), 330 + r * 26, 60 + c * 88 + (44 if r % 2 else 0) + 84, 352 + r * 26), fill=rgba(mix('#7a2b33', CORAL, 0.3), w * 0.9))
    text(d, (W / 2, 448), '"do not scale to real projects … manual generation of work templates"  — review, 2021', font(18, it=True), rgba(OFFW, ramp(t, e['scale'])), 'mm', maxw=1240)
    for k, (lab, key) in enumerate((('physical relations', 'physical'), ('paths in the way', 'paths'), ('trades together', 'trades'), ('the codes', 'codes'))):
        u = ramp(t, e[key]); x = 190 + k * 320; chip(d, (x, 520), lab, TEAL if k == 0 else GREY, u, 18)
        fs = ramp(t, e['first']); check(d, (x, 568), 'yes' if k == 0 else 'no', fs)
    text(d, (W / 2, 612), 'four reasons for an order (1991)  ·  only the first is in the shapes', font(18, True), rgba(GOLD, ramp(t, e['first'])), 'mm')
    g = ramp(t, e['limited']); gauge(d, 600, 690, 40, 0.18, CORAL, g); text(d, (660, 690), '"limited adoption of automated scheduling"  — review, 2025', font(18, it=True), rgba(OFFW, g), 'lm', maxw=640)
    return im
def g_hybrids(t):
    e = E['hybrids']; im, d = new(); a = ramp(t, e['maps'] - 0.5)
    panel(d, (60, 90, 640, 250), GREY, a, 12, '#0d1320'); text(d, (350, 118), 'a language model, three runs, one input', font(17, True), rgba(OFFW, a), 'mm', maxw=560)
    text(d, (90, 165), 'steps', font(17), rgba(GOLD, a), 'lm'); bar(d, 210, 152, 400, 0.75 * ramp(t, e['quarters']), 24, GOLD, a)
    text(d, (90, 212), 'what comes before what', font(15), rgba(TEAL, a), 'lm', maxw=195); bar(d, 300, 199, 310, 0.33 * ramp(t, e['third']), 24, TEAL, a)
    b = ramp(t, e['bluntly']); panel(d, (700, 90, 1284, 250), CORAL, b, 12, '#0d1320')
    text(d, (992, 140), '"cannot, by themselves, do planning', font(18, it=True), rgba(OFFW, b), 'mm', maxw=560); text(d, (992, 175), 'or self-verification"', font(18, it=True), rgba(OFFW, b), 'mm'); text(d, (992, 220), 'planning researchers, 2024', font(15), rgba(GREY, b), 'mm')
    c = ramp(t, e['checkers'] - 0.4); wrong = ramp(t, e['wrong']); wit = ramp(t, e['witnesses'])
    box(d, (90, 340, 370, 430), 'language model', '#8ea4ff', c, 20, sub='proposes')
    arrow(d, (375, 385), (520, 385), GREY, c); kc = mix(mix(TEAL, GOLD, wit), RED, wrong)
    box(d, (530, 340, 810, 430), 'checker' if wit < 0.5 else 'our witnesses', kc, c, 20, sub='decides' if wrong < 0.5 else 'itself wrong?')
    if wit > 0: glow(d, 670, 385, 150, GOLD, wit * (1 - wrong))
    arrow(d, (815, 385), (960, 385), GREEN, c); box(d, (970, 340, 1250, 430), 'the plan', GREEN, c, 20, sub='passes')
    d.arc((200, 420, 690, 540), 20, 160, fill=rgba(RED, c), width=3); text(d, (445, 555), 'fails → sent back', font(16, True), rgba(RED, c), 'mm')
    p = ramp(t, e['planner']); chip(d, (330, 630), 'the model writes the problem → a classical planner solves', '#8ea4ff', p, 16)
    g = ramp(t, e['engine']); chip(d, (1000, 630), 'the model reasons → a fixed engine outputs (4D, 2026)', TEAL, g, 16)
    if wrong > 0: text(d, (W / 2, 700), 'a wrong checker passes a wrong plan', font(24, True), rgba(RED, wrong), 'mm')
    return im
def dash(d, p, q, col, w=2, n=10):   # col = an rgba fill
    for k in range(n):
        if k % 2 == 0: d.line([(p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n), (p[0] + (q[0] - p[0]) * (k + 1) / n, p[1] + (q[1] - p[1]) * (k + 1) / n)], fill=col, width=w)
def g_report(t):
    e = E['report']; im, d = new(); cx, cy, s = 400, 560, 1.0; hw, hd, ch = 150, 100, 150
    P_ = lambda x, y, z: iso(x, y, z, cx, cy, s)
    text(d, (400, 100), 'how well we fare', font(26, True), rgba(OFFW, ramp(t, e['house'] - 0.4)), 'mm')
    fo = ramp(t, e['foundation'] - 0.2); box3(d, cx, cy, 2 * hw + 30, 2 * hd + 30, 16, mix(GREEN, '#000000', 0.25), fo)
    ex = ramp(t, e['extension']); exc = rgba(RED, ex)   # the extension: drawn in dashes, behind the house's right side
    if ex > 0:
        X0, X1, Y0, Y1, Z = hw + 15, hw + 175, -hd, hd - 40, 110
        cs = [(X0, Y0), (X1, Y0), (X1, Y1), (X0, Y1)]
        for i in range(4):
            j = (i + 1) % 4; dash(d, P_(*cs[i], 0), P_(*cs[j], 0), exc); dash(d, P_(*cs[i], Z), P_(*cs[j], Z), exc); dash(d, P_(*cs[i], 0), P_(*cs[i], Z), exc)
    fr = ramp(t, e['frame'] - 0.2)
    for x, y in ((-hw, -hd), (hw, -hd), (hw, hd), (-hw, hd)):
        if fr > 0: sx, sy = P_(x, y, 16); box3(d, sx, sy, 16, 16, ch * fr, GREEN, 1)
    if fr > 0.95:
        for (x0, y0), (x1, y1) in (((-hw, -hd), (hw, -hd)), ((hw, -hd), (hw, hd)), ((-hw, hd), (hw, hd)), ((-hw, -hd), (-hw, hd))): d.line([P_(x0, y0, 16 + ch), P_(x1, y1, 16 + ch)], fill=rgba(GREEN, 1), width=7)
    wa = ramp(t, e['walls'] - 0.2); wz = 16 + ch * 0.5
    for (x0, y0), (x1, y1) in (((hw, -hd), (hw, hd)), ((-hw, hd), (hw, hd))):
        d.polygon([P_(x0, y0, 16), P_(x1, y1, 16), P_(x1, y1, wz), P_(x0, y0, wz)], fill=rgba(GOLD, 0.55 * wa), outline=rgba(GOLD, wa))
        for k in range(1, 4): d.line([P_(x0 + (x1 - x0) * k / 4, y0 + (y1 - y0) * k / 4, wz), P_(x0 + (x1 - x0) * k / 4, y0 + (y1 - y0) * k / 4, 16 + ch)], fill=rgba(GOLD, 0.6 * wa), width=2)   # scaffold poles above the half wall
    do = ramp(t, e['door'] - 0.2); dx0, dx1 = -40, 20
    d.polygon([P_(dx0, hd, 16), P_(dx1, hd, 16), P_(dx1, hd, 110), P_(dx0, hd, 110)], fill=rgba(GREEN, do), outline=rgba('#0b0f17', do))
    ro = ramp(t, e['roof'] - 0.2)
    if ro > 0:
        tz = 16 + ch; ap = P_(0, 0, tz + 100 * ro); cs = [P_(-hw - 15, -hd - 15, tz), P_(hw + 15, -hd - 15, tz), P_(hw + 15, hd + 15, tz), P_(-hw - 15, hd + 15, tz)]
        for i in range(4): d.polygon([cs[i], cs[(i + 1) % 4], ap], fill=rgba(mix(GREEN, '#1f5132', (i % 2) * 0.5), ro), outline=rgba('#0b0f17', ro))
    ho = ramp(t, e['host']); vx, vy = P_(-hw - 15, hd + 15, 16 + ch)
    if ho > 0:
        d.line([(vx, vy), (vx, vy + 60)], fill=rgba(GREY, ho), width=2); dash(d, (vx, vy + 60), (vx, vy + 100), rgba(RED, ho))
        d.polygon([(vx - 12, vy + 112), (vx, vy + 100), (vx + 12, vy + 112), (vx, vy + 124)], fill=rgba(RED, ho)); text(d, (vx - 20, vy + 112), '?', font(22, True), rgba(RED, ho), 'rm')
    rows = ((GREEN, 'yes', 'foundation', 'tasks come from the model', 'foundation'),
            (GREEN, 'yes', 'frame', f'the order: better {M["better"]}, worse {M["worse"]}', 'frame'),
            (GREEN, 'yes', 'roof', 'auditors\' test: logic 0 %, no task too long', 'roof'),
            (GREEN, 'yes', 'door', f'edit: drag, swap, undo ({M["undo"]})', 'door'),
            (GOLD, 'part', 'walls', 'durations: crew rates, one not checked', 'walls'),
            (RED, 'no', 'extension', 'any model dropped in: unproven', 'extension'),
            (RED, 'no', 'hung parts', f'{M["h60"]} of 21 have no host in the file', 'host'))
    pa = ramp(t, e['house']); panel(d, (760, 90, 1290, 700), GREY, pa, 14, '#0d1320'); text(d, (1025, 125), 'REPORT CARD', font(22, True, mono=True), rgba(OFFW, pa), 'mm')
    for k, (col, kind, part, lab, key) in enumerate(rows):
        u = ramp(t, e[key]); y = 185 + k * 74; check(d, (795, y + 8), kind, u)
        text(d, (825, y), part.upper(), font(15, True, mono=True), rgba(col, u), 'lm'); text(d, (825, y + 26), lab, font(17), rgba(OFFW, u), 'lm', maxw=445)
    return im
def g_closure(t):
    e = E['closure']; im, d = new()
    q = ramp(t, e['perfection'] - 0.5); text(d, (W / 2, 105), f'"{M["r1"]}"', font(20, it=True), rgba(GOLD, q), 'mm', maxw=1240); text(d, (W / 2, 140), '— red1, 2026', font(15), rgba(GREY, q), 'mm')
    a1 = ramp(t, e['drafts'] - 0.2); panel(d, (60, 190, 450, 470), TEAL, a1, 14, '#0d1320'); text(d, (255, 225), 'the machine drafts', font(22, True), rgba(TEAL, a1), 'mm')
    for k in range(8):   # a gear
        ang = k * math.pi / 4 + t * 0.6; d.line([(130, 330), (130 + 46 * math.cos(ang), 330 + 46 * math.sin(ang))], fill=rgba(GREY, a1), width=12)
    d.ellipse((96, 296, 164, 364), fill=rgba(GREY, a1)); d.ellipse((118, 318, 142, 342), fill=rgba(PANEL, a1)); gantt(d, 200, 280, 220, 5, a1, grow=ramp(t, e['drafts'], e['drafts'] + 2.5), rh=18)
    a2 = ramp(t, e['guard'] - 0.2); panel(d, (477, 190, 867, 470), GOLD, a2, 14, '#0d1320'); text(d, (672, 225), 'the checks guard', font(22, True), rgba(GOLD, a2), 'mm')
    d.polygon([(560, 270), (620, 255), (680, 270), (675, 350), (620, 395), (565, 350)], fill=rgba(mix(GOLD, '#000000', 0.5), a2), outline=rgba(GOLD, a2), width=3)
    for k, lab in enumerate(('the order', 'the audit', 'the editor')): check(d, (715, 285 + k * 45), 'yes', ramp(t, e['guard'] + 0.3 * k)); text(d, (740, 285 + k * 45), lab, font(17), rgba(OFFW, a2), 'lm', maxw=120)
    a3 = ramp(t, e['finishes'] - 0.2); panel(d, (894, 190, 1284, 470), GREEN, a3, 14, '#0d1320'); text(d, (1089, 225), 'the planner finishes', font(22, True), rgba(GREEN, a3), 'mm')
    person(d, 960, 440, 0.9, GREEN, a3); mv = 50 * ramp(t, e['finishes'] + 0.4, e['finishes'] + 2.0)
    gantt(d, 1020, 280, 230, 4, a3, rh=18); d.rounded_rectangle((1040 + mv, 400, 1140 + mv, 420), 5, fill=rgba(GOLD, a3)); arrow(d, (1150 + mv, 410), (1200 + mv * 0.5, 410), GOLD, a3 * ramp(t, e['finishes'] + 0.4), 2)
    b = ramp(t, e['blank']); panel(d, (160, 530, 620, 700), GREY, b, 12, '#0d1320'); text(d, (390, 560), 'the tools: a blank page, waiting for links', font(17, True), rgba(GREY, b), 'mm', maxw=440)
    for k in range(4): d.line([(190, 600 + k * 24), (590, 600 + k * 24)], fill=rgba(DIM, b), width=1)
    r = ramp(t, e['draft']); panel(d, (724, 530, 1184, 700), GREEN, r, 12, '#0d1320'); text(d, (954, 560), 'ours: a checked draft, dragged into place', font(17, True), rgba(GREEN, r), 'mm', maxw=440)
    gantt(d, 754, 590, 360, 3, r, rh=18); check(d, (1150, 630), 'yes', ramp(t, e['dragged']))
    return im
def g_recipe(t):
    e = E['recipe']; im, d = new()
    steps = (('order by what a piece IS', 'order', TEAL), ('keep parts with their PARENT', 'parent', GOLD), ('check by what it TOUCHES', 'touches', CORAL),
             ('carry what the file already KNOWS', 'knows', '#8ea4ff'), ('leave the last word to the PLANNER', 'planner', GREEN))
    for i, (lab, k, col) in enumerate(steps):
        u = ramp(t, e[k] - 0.2); y = 80 + i * 76; panel(d, (240, y, 1104, y + 62), col, u, 12, '#0d1320'); text(d, (290, y + 31), f'{i + 1}', font(28, True), rgba(col, u), 'mm'); text(d, (330, y + 31), lab, font(24, True), rgba(OFFW, u), 'lm', maxw=740)
    q = ramp(t, e['textual']); text(d, (W / 2, 495), f'"{M["u16"]}"', font(22, it=True), rgba(GOLD, q), 'mm')
    l = ramp(t, e['alone']); text(d, (W / 2, 550), 'can a language model nail it alone?', font(28, True), rgba(CORAL, l), 'mm')
    n = ramp(t, e['itself']); text(d, (W / 2, 605), 'not by itself  ·  with a sound checker and a planner\'s hand: good enough', font(20), rgba(OFFW, n), 'mm', maxw=1200)
    s = ramp(t, e['sound']); text(d, (W / 2, 670), 'what would make the checker sound?', font(30, True), rgba(GOLD, s), 'mm')
    return im
GFX = {k: globals()['g_' + k] for k in ('title', 'blurbs', 'grail', 'pipeline', 'tools', 'field', 'ambition', 'wall', 'trail1', 'trail2', 'green', 'predicate', 'amnesia', 'properly',
                                         'method', 'bom', 'carry', 'judge', 'devmap', 'next', 'open', 'hybrids', 'report', 'closure', 'recipe')}
AN.update({'grail': dict(finished=(0, 'finished'), where=(0, 'where'), stopping=(1, 'stopping'), counted=(2, 'counted'), task=(2, 'task'), nothing=(4, 'nothing')),
           'pipeline': dict(critical=(0, 'critical'), poured=(0, 'poured'), Name=(1, 'Name'), Link=(1, 'Link'), order=(1, 'order'), duration=(1, 'duration'), Check=(1, 'Check'), fix=(1, 'fix'), frames=(2, 'frames')),
           'tools': dict(rules=(0, 'rules'), names=(0, 'names'), layers=(1, 'layers'), nothing=(1, 'nothing'), planner=(2, 'planner'), hospital=(2, 'hospital')),
           'field': dict(rules=(0, 'rules'), past=(0, 'past'), learning=(0, 'learning'), scale=(1, 'scale'), templates=(1, 'templates'), physical=(2, 'physical'), paths=(2, 'paths'), trades=(2, 'trades'), codes=(2, 'codes'), first=(2, 'first'), limited=(3, 'limited')),
           'hybrids': dict(maps=(0, 'maps'), quarters=(0, 'quarters'), third=(0, 'third'), bluntly=(1, 'bluntly'), checkers=(2, 'checkers'), planner=(2, 'planner'), engine=(2, 'engine'), witnesses=(3, 'witnesses'), wrong=(4, 'wrong')),
           'report': dict(house=(0, 'house'), foundation=(1, 'foundation'), frame=(2, 'frame'), roof=(3, 'roof'), door=(4, 'door'), walls=(5, 'walls'), extension=(6, 'extension'), host=(6, 'host')),
           'closure': dict(perfection=(0, 'perfection'), drafts=(1, 'drafts'), guard=(1, 'guard'), finishes=(1, 'finishes'), blank=(2, 'blank'), draft=(2, 'draft'), dragged=(2, 'dragged')),
           'recipe': dict(order=(0, 'Order'), parent=(0, 'parent'), touches=(0, 'touches'), knows=(0, 'knows'), planner=(0, 'planner'), textual=(1, 'textual'), alone=(2, 'alone'), itself=(3, 'itself'), sound=(3, 'sound'))})

# ---------- v3.1 (red1: "make all fully text only slides to have good illustration like the rest"): an illustration on every text-heavy card ----------
def ic_height(d, cx, cy, a):   # a pipe hung under a slab — "lower goes first" puts it first
    d.rectangle((cx - 70, cy - 46, cx + 70, cy - 34), fill=rgba(GREY, a)); d.line([(cx, cy - 34), (cx, cy + 10)], fill=rgba(GREY, a), width=3)
    d.line([(cx - 60, cy + 16), (cx + 60, cy + 16)], fill=rgba(TEAL, a), width=12); chip(d, (cx - 40, cy + 44), '1st', RED, a, 13)
def ic_copy(d, cx, cy, a):   # a test monitor, flat-lined, wired to a COPY
    d.rounded_rectangle((cx - 70, cy - 44, cx + 10, cy + 10), 6, fill=rgba(PANEL, a), outline=rgba(GREY, a), width=2)
    d.line([(cx - 62, cy - 16), (cx + 2, cy - 16)], fill=rgba(RED, a), width=2); text(d, (cx - 30, cy + 26), 'its test', font(12), rgba(GREY, a), 'mm')
    doc(d, (cx + 22, cy - 46, cx + 72, cy + 18), a, []); text(d, (cx + 47, cy + 34), 'a copy', font(12, True), rgba(RED, a), 'mm')
def ic_elect(d, cx, cy, a):   # a wall standing on a pipe
    d.line([(cx - 64, cy + 30), (cx + 64, cy + 30)], fill=rgba(TEAL, a), width=14); d.rectangle((cx - 40, cy - 46, cx + 40, cy + 22), fill=rgba('#c9d6ea', a), outline=rgba('#0b0f17', a))
    text(d, (cx, cy - 12), 'wall', font(13, True), rgba(BG, a), 'mm'); text(d, (cx, cy + 50), 'carries it?', font(12, True), rgba(RED, a), 'mm')
def ic_plug(d, cx, cy, a):   # a green grid, its cable unplugged
    for i in range(3):
        for j in range(3): d.rectangle((cx - 70 + i * 22, cy - 40 + j * 22, cx - 52 + i * 22, cy - 22 + j * 22), fill=rgba(GREEN, a))
    d.line([(cx - 4, cy - 8), (cx + 28, cy - 8)], fill=rgba(GREY, a), width=3); d.rectangle((cx + 28, cy - 18, cx + 44, cy + 2), fill=rgba(GOLD, a))
    d.rectangle((cx + 58, cy - 24, cx + 74, cy + 8), outline=rgba(GREY, a), width=2); text(d, (cx, cy + 42), 'never called', font(12, True), rgba(GOLD, a), 'mm')
def ic_rules(d, cx, cy, a):   # D1–D8: floating goes down, never to zero
    for k, h in enumerate((70, 52, 40, 30, 24, 18, 14, 11)): d.rectangle((cx - 72 + k * 18, cy + 30 - h, cx - 60 + k * 18, cy + 30), fill=rgba(CORAL, a))
    dash(d, (cx - 76, cy + 34), (cx + 76, cy + 34), rgba(GREEN, a), 2, 14); text(d, (cx + 70, cy - 40), '0?', font(14, True), rgba(GREEN, a), 'mm')
def ic_shim(d, cx, cy, a):   # what is it fixed to, by which face?
    d.rectangle((cx - 70, cy - 46, cx + 70, cy - 34), fill=rgba(GREY, a)); d.line([(cx - 30, cy - 34), (cx - 30, cy + 6)], fill=rgba(GREY, a), width=3)
    d.line([(cx - 64, cy + 12), (cx + 40, cy + 12)], fill=rgba(TEAL, a), width=12); d.rectangle((cx - 40, cy - 38, cx - 20, cy - 32), fill=rgba(GOLD, a))
    text(d, (cx + 56, cy + 12), '?', font(26, True), rgba(GOLD, a), 'mm')
def ic_domino(d, cx, cy, a, t=0):   # move one, and the rest must follow
    for k in range(5):
        tilt = min(1, max(0, (t * 0.8) - k * 0.25)); x = cx - 80 + k * 24; ang = math.radians(60 * tilt)
        pts = [(x, cy + 34), (x + 10, cy + 34), (x + 10 + 56 * math.sin(ang), cy + 34 - 56 * math.cos(ang)), (x + 56 * math.sin(ang), cy + 34 - 56 * math.cos(ang))]
        d.polygon(pts, fill=rgba(mix(CORAL, GOLD, k / 5), a))
def trail_row(d, t, y, when, tried, why, fail, k, e, col=CORAL, icon=None):
    u = ramp(t, e[k] - 0.3); a2 = ramp(t, e[k] + 0.8)
    panel(d, (60, y, 1094, y + 132), col, u, 12, '#0d1320')
    text(d, (90, y + 30), when, font(16, True, mono=True), rgba(GREY, u), 'lm')
    text(d, (90, y + 66), tried, font(22, True), rgba(OFFW, u), 'lm', maxw=520); text(d, (90, y + 102), why, font(17, it=True), rgba(GREY, u), 'lm', maxw=520)
    arrow(d, (630, y + 66), (680, y + 66), col, a2, 3); check(d, (708, y + 66), 'no', a2); text(d, (735, y + 66), fail, font(18, True), rgba(col, a2), 'lm', maxw=345)
    if icon: panel(d, (1110, y, 1284, y + 132), col, u, 12, '#0d1320'); icon(d, 1197, y + 66, u)
def g_trail1(t):
    e = E['trail1']; im, d = new()
    trail_row(d, t, 40, 'MAY 2026', 'sort by height', 'lower goes first', 'hung pipes break it', 'height', e, icon=ic_height)
    trail_row(d, t, 200, M['t6_date'], 'nothing before what it touches', f'{M["t6_n"]} → 0', 'its test was dead, on a copy', 'touches', e, icon=ic_copy)
    trail_row(d, t, 360, 'AUG 2026', 'elect one support, from shapes', 'one carrier per piece', 'a pipe "carried" a wall', 'elect', e, icon=ic_elect)
    trail_row(d, t, 520, 'AUG 2026', 'a template: location × trade', 'the industry grid', 'never called: green and dead', 'template', e, GOLD, icon=ic_plug)
    return im
def g_trail2(t):
    e = E['trail2']; im, d = new()
    trail_row(d, t, 60, 'NOV 2026', 'eight site rules (D1–D8)', 'what engineers say', 'floating down, never zero', 'rules', e, icon=ic_rules)
    trail_row(d, t, 240, 'NOV 2026', 'the shim anchor: fixed to what?', 'needs meet offers', 'face alone ≈ 0; big-bang failed', 'shim', e, GOLD, icon=ic_shim)
    trail_row(d, t, 420, '22 NOV 2026', 'hung piece behind its hanger', 'move what hangs', 'needs a cascade: a solver again', 'cascade', e,
              icon=lambda d_, x, y, a: ic_domino(d_, x, y, a, t - e['cascade']))
    text(d, (W / 2, 610), '→ then the turn: order by method × location', font(24, True), rgba(TEAL, ramp(t, e['cascade'] + 1.5)), 'mm')
    return im
def g_amnesia(t):
    e = E['amnesia']; im, d = new()
    for k in range(5):
        u = ramp(t, e['wrote'] + 0.4 * k); x = 80 + k * 240; panel(d, (x, 90, x + 210, 300), TEAL, u, 12, '#0d1320')
        text(d, (x + 105, 118), f'session {k + 1}', font(16, True), rgba(GREY, u), 'mm')
        for j, ln in enumerate(('function supports(a, b) {', '  // what holds what?', '  …', '}')): text(d, (x + 14, 160 + j * 30), ln, font(12, mono=True), rgba(OFFW, u), 'lm', maxw=190)
    l = ramp(t, e['list'])
    for k in range(7): d.rounded_rectangle((120 + k * 160, 330, 250 + k * 160, 372), 8, fill=rgba(GOLD, l * ramp(t, e['list'] + 0.15 * k)))
    text(d, (W / 2, 398), 'SEQUENCE_DEFAULT, typed out seven times', font(19, mono=True), rgba(GOLD, l), 'mm')
    m = ramp(t, e['memory']); f_ = ramp(t, e['finding'])
    books(d, 110, 690, m, 7, hl=3, pulled=0.0); glow(d, 199, 640, 60, GOLD, m * (0.5 + 0.5 * math.sin(t * 3)))
    text(d, (200, 715), 'the code already had it', font(15, it=True), rgba(GOLD, m), 'mm')
    walker_x = 470 + 60 * f_; person(d, walker_x, 700, 1.1, GREY, m); cloud(d, walker_x + 70, 560, 0.7, mix(PANEL, GREY, 0.4), m)
    text(d, (walker_x + 70, 560), '?', font(34, True), rgba(OFFW, m), 'mm')
    text(d, (960, 560), 'each session starts with no memory', font(27, True), rgba(CORAL, m), 'mm', maxw=640)
    text(d, (960, 620), 'it rebuilds instead of finding', font(23, it=True), rgba(OFFW, f_), 'mm', maxw=640)
    return im
def cwall(d, x, y, a, glass=True, frame=True, loose=False, col=TEAL):   # a small curtain wall: frame (parent) + glass (children)
    w, h = 180, 110
    if glass:
        for i in range(3):
            for j in range(2):
                dx, dy = (10 * math.sin(i + j * 2) + i * 6, 14 + j * 8) if loose else (0, 0)
                d.rectangle((x + 6 + i * 58 + dx, y + 6 + j * 52 + dy, x + 58 + i * 58 + dx, y + 52 + j * 52 + dy), fill=rgba('#8ec5ff', 0.55 * a), outline=rgba(RED if loose else '#8ec5ff', a))
    if frame:
        for i in range(4): d.line([(x + i * 58, y), (x + i * 58, y + h)], fill=rgba(col, a), width=5)
        for j in range(3): d.line([(x, y + j * 52), (x + 174, y + j * 52)], fill=rgba(col, a), width=5)
def g_carry(t):
    e = E['carry']; im, d = new(); a = ramp(t, e['source'] - 0.4)
    panel(d, (60, 90, 420, 360), TEAL, a, 14, '#0d1320'); text(d, (240, 122), 'source IFC', font(24, True), rgba(TEAL, a), 'mm')
    for k in range(5): text(d, (100, 170 + k * 38), ('IfcCurtainWall', '  ├ IfcMember', '  ├ IfcPlate', 'IfcStair', '  └ IfcStairFlight')[k], font(17, mono=True), rgba(OFFW, a), 'lm')
    x = ramp(t, e['dropped'] - 0.2); arrow(d, (430, 230), (590, 230), GREY, x, 4); text(d, (510, 196), 'extract', font(18, True), rgba(GREY, x), 'mm')
    panel(d, (600, 90, 940, 360), CORAL, x, 14, '#0d1320'); text(d, (770, 122), 'our DB', font(24, True), rgba(CORAL, x), 'mm')
    for k in range(5): text(d, (640, 170 + k * 38), ('—', 'IfcMember', 'IfcPlate', '—', 'IfcStairFlight')[k], font(17, mono=True), rgba(OFFW if k in (1, 2, 4) else RED, x), 'lm')
    p = ramp(t, e['patch'] - 0.2); panel(d, (990, 90, 1290, 360), GREEN, p, 14, '#0d1320'); text(d, (1140, 122), 'a small patch', font(22, True), rgba(GREEN, p), 'mm')
    text(d, (1140, 190), f'HHS: {M["b3_hhs"]} children', font(18), rgba(OFFW, p), 'mm'); text(d, (1140, 230), f'Clinic: {M["b3_cl"]}', font(18), rgba(OFFW, p), 'mm')
    text(d, (1140, 290), 'cannot tell → PASS', font(20, True), rgba(GREEN, p), 'mm')
    cwall(d, 150, 410, a); text(d, (240, 560), 'a frame and its glass', font(16, it=True), rgba(GREY, a), 'mm')
    cwall(d, 680, 410, x, frame=False, loose=True); text(d, (770, 560), 'glass with no frame', font(16, it=True), rgba(RED, x), 'mm')
    cwall(d, 1050, 410, p, col=GREEN); text(d, (1140, 560), 'the link carried back', font(16, it=True), rgba(GREEN, p), 'mm')
    text(d, (770, 610), 'links dropped in 4 of 8', font(20, True), rgba(RED, x), 'mm')
    i_ = ramp(t, e['invent']); text(d, (W / 2, 680), 'one building: parents missing  ·  we do not invent them', font(22, it=True), rgba(GOLD, i_), 'mm')
    return im
def g_devmap(t):
    e = E['devmap']; im, d = new(); C = M['code']
    rows = (('where it goes', f'_methodLocationAxis  :{C["methodLocationAxis"]}', 'IS', 'where'), ('order in a bar', f'methodRank  :{C["methodRank"]}', 'IS', 'where'), ('fit-out start', f'deck_over  :{C["deckOver"]}', 'IS', 'deck'),
            ('how long', f'computeSchedule  :{C["computeSchedule"]}', 'TOUCHES', 'long'), ('what holds it', f'designatedSupport  cpm:{C["designatedSupport"]}', 'TOUCHES', 'holds'),
            ('load path card', f'lp_build :{C["lpBuild"]} → lp_hud :{C["lpCard"]}', 'TOUCHES', 'card'), ('Gantt lock', 'verifyGanttIntegrity', 'TOUCHES', 'lock'), ('the judge', 'product_judge / crawler', 'TOUCHES', 'judge'))
    text(d, (80, 60), 'question', font(17, True), rgba(GREY, 1), 'lm'); text(d, (290, 60), 'code (bim-ootb ' + C['head'] + ')', font(17, True), rgba(GREY, 1), 'lm'); text(d, (800, 60), 'from', font(17, True), rgba(GREY, 1), 'mm')
    for i, (q_, code, side, k) in enumerate(rows):
        u = ramp(t, e[k] - 0.2 + 0.08 * (i % 3)); y = 100 + i * 72; col = TEAL if side == 'IS' else CORAL
        d.rounded_rectangle((60, y, 880, y + 58), 10, fill=rgba(PANEL, u), outline=rgba(col, u * 0.6), width=1)
        text(d, (78, y + 29), q_, font(18, True), rgba(OFFW, u), 'lm', maxw=200); text(d, (290, y + 29), code, font(15, mono=True), rgba(col, u), 'lm', maxw=420)
        chip(d, (800, y + 29), side, col, u, 15)
    s1 = ramp(t, e['where'] - 0.2); panel(d, (910, 90, 1290, 380), TEAL, s1, 14, '#0d1320'); text(d, (1100, 120), 'what it IS', font(20, True), rgba(TEAL, s1), 'mm')
    box3(d, 1040, 330, 30, 140, 150, '#c9d6ea', s1)
    d.polygon([(1110, 200), (1270, 200), (1270, 290), (1110, 290), (1090, 245)], fill=rgba('#0f2a2a', s1), outline=rgba(TEAL, s1), width=2)
    for k, ln in enumerate(('a wall', 'structure', 'level 2')): text(d, (1185, 220 + k * 26), ln, font(15, True), rgba(TEAL, s1), 'mm')
    s2 = ramp(t, e['long'] - 0.2); panel(d, (910, 410, 1290, 690), CORAL, s2, 14, '#0d1320'); text(d, (1100, 440), 'what it TOUCHES', font(20, True), rgba(CORAL, s2), 'mm')
    box3(d, 1100, 660, 20, 20, 120, '#c9d6ea', s2); bx, by = 1100, 540; box3(d, bx, by, 200, 24, 18, GREY, s2)
    for k in range(3): glow(d, 1100, 545, 26 + 8 * math.sin(t * 4 + k), CORAL, s2)
    star(d, 1100, 545, 12, GOLD, s2); text(d, (1200, 610), 'contact', font(15, it=True), rgba(CORAL, s2), 'mm')
    t2 = ramp(t, e['two']); text(d, (470, 705), 'two models of one building, side by side', font(22, it=True), rgba(GOLD, t2), 'mm')
    return im
def g_next(t):
    e = E['next']; im, d = new(); a = ramp(t, e['step'] - 0.4)
    panel(d, (60, 70, 640, 360), TEAL, a, 14, '#0d1320'); text(d, (350, 108), 'the next step (§Q.66)', font(22, True), rgba(TEAL, a), 'mm')
    for k, ln in enumerate(('durations from install time and crews', 'locks judged by the crawler\'s truths', 'a design step, not a deletion')): check(d, (100, 175 + k * 60), 'part', ramp(t, e['step'] + 0.4 * k)); text(d, (130, 175 + k * 60), ln, font(20), rgba(OFFW, a), 'lm', maxw=490)
    s = ramp(t, e['shim'] - 0.3); panel(d, (700, 70, 1284, 360), GOLD, s, 14, '#0d1320'); text(d, (992, 108), 'the shim anchor: "fixed to what?"', font(22, True), rgba(GOLD, s), 'mm', maxw=560)
    for k, (lab, kind) in enumerate((('S1 bond table', 'yes'), ('S2 persisted', 'yes'), ('S3 / S4 added carriers', 'yes'), ('S5 card · lock · film read bonds', 'no'), ('S6 mesh faces', 'no'))):
        check(d, (740, 160 + k * 40), kind, s); text(d, (770, 160 + k * 40), lab, font(18), rgba(OFFW, s), 'lm', maxw=500)
    h = ramp(t, e['host'] - 0.6)   # a slab; a pipe on its hanger (host ✓); a valve with no hanger (?)
    d.rectangle((260, 400, 1080, 422), fill=rgba(GREY, h)); text(d, (240, 411), 'slab', font(15, it=True), rgba(GREY, h), 'rm')
    for x in (360, 560): d.line([(x, 422), (x, 500)], fill=rgba(GREY, h), width=4); d.rectangle((x - 10, 418, x + 10, 426), fill=rgba(GOLD, h))
    d.line([(300, 506), (1020, 506)], fill=rgba(TEAL, h), width=16); check(d, (400, 545), 'yes', h); text(d, (420, 545), 'fixed to its hanger', font(15, True), rgba(GREEN, h), 'lm')
    d.polygon([(820, 486), (850, 506), (820, 526), (790, 506)], fill=rgba(RED, h)); d.polygon([(850, 486), (880, 506), (850, 526)], fill=rgba(RED, h))
    text(d, (835, 455), '?', font(30, True), rgba(RED, h * (0.6 + 0.4 * math.sin(t * 4))), 'mm'); text(d, (900, 470), 'a valve: host?', font(15, True), rgba(RED, h), 'lm')
    hh = ramp(t, e['host']); text(d, (W / 2, 600), f'{M["h60"]} of 21 hung pieces: the file names no host', font(26, True), rgba(RED, hh), 'mm')
    m_ = ramp(t, e['question']); text(d, (W / 2, 670), 'the right question  ·  the data is not there yet', font(26, it=True), rgba(OFFW, m_), 'mm')
    return im
def g_properly(t):
    e = E['properly']; im, d = new(); a = ramp(t, e['rulings'] - 0.4)
    person(d, 140, 470, 2.0, GREY, a)
    bubble(d, (560, 250), 'I cannot afford to give further rulings.', GOLD, a, 24, 620)
    b = ramp(t, e['simple'] - 0.3); bubble(d, (560, 370), 'The issue is simple.', CORAL, b, 30, 600)
    c = ramp(t, e['properly']); glow(d, 560, 510, 150, CORAL, c); bubble(d, (560, 500), 'Build up properly.', CORAL, c, 42, 620)
    for fl in range(4):   # the ask, drawn: footing, then each floor on the one below
        u = ramp(t, e['simple'] + fl * 0.55, e['simple'] + 0.5 + fl * 0.55)
        if u > 0: storey(d, 1060, 560, fl * 80, 1, 70 * u, 0.95); check(d, (1290, 540 - fl * 76), 'yes', u)
    text(d, (1060, 712), 'from the ground up, each floor on the last', font(16, it=True), rgba(GREY, ramp(t, e['properly'] + 0.3)), 'mm')
    return im
def ri(d, k, x, y, col, a):   # recipe icons
    if k == 0: d.polygon([(x - 22, y - 12), (x + 14, y - 12), (x + 24, y), (x + 14, y + 12), (x - 22, y + 12)], outline=rgba(col, a), width=2); d.ellipse((x - 16, y - 4, x - 8, y + 4), fill=rgba(col, a))
    elif k == 1:
        d.rectangle((x - 8, y - 20, x + 8, y - 10), fill=rgba(col, a))
        for dx in (-18, 0, 18): d.line([(x, y - 10), (x + dx, y + 6)], fill=rgba(col, a), width=2); d.rectangle((x + dx - 5, y + 6, x + dx + 5, y + 16), fill=rgba(col, a))
    elif k == 2: d.rectangle((x - 24, y - 4, x, y + 18), fill=rgba(col, a)); d.rectangle((x, y - 18, x + 24, y + 18), outline=rgba(col, a), width=2); star(d, x, y + 4, 7, GOLD, a)
    elif k == 3: doc(d, (x - 18, y - 22, x + 18, y + 22), a, [], col)
    else: person(d, x, y + 22, 0.5, col, a)
def g_recipe(t, _base=g_recipe):
    im = _base(t); d = P(im.im); e = E['recipe']
    for i, (k, col) in enumerate((('order', TEAL), ('parent', GOLD), ('touches', CORAL), ('knows', '#8ea4ff'), ('planner', GREEN))):
        u = ramp(t, e[k] - 0.2); y = 80 + i * 76 + 31; ri(d, i, 190, y, col, u)
    return im
GFX = {k: globals()['g_' + k] for k in GFX}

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
