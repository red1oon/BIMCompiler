# ⚠ DO NOT REMOVE — Implementing prompts/FILM_BLIND_SPOT.md §SCRIPT v1. Animated pictures, PIL frames → H.264, framework copied from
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
GREEN, RED = '#86efac', '#f87171'
def check(d, xy, kind, a, pt=22):   # ✔ / ◐ / ✗ drawn, not a font glyph
    x, y = xy; col = {'yes': GREEN, 'part': GOLD, 'no': RED}[kind]; c = mix(BG, col, a)
    if kind == 'yes': d.line([(x - 9, y), (x - 2, y + 8), (x + 11, y - 9)], fill=c, width=4)
    elif kind == 'no': d.line([(x - 8, y - 8), (x + 8, y + 8)], fill=c, width=4); d.line([(x - 8, y + 8), (x + 8, y - 8)], fill=c, width=4)
    else: d.ellipse((x - 10, y - 10, x + 10, y + 10), outline=c, width=3); d.pieslice((x - 10, y - 10, x + 10, y + 10), 90, 270, fill=c)
def phone(d, cx, cy, ang, col, a, s=1.0):   # a phone seen from above, rotated by ang (radians)
    w, h = 46 * s, 88 * s; pts = [(-w, -h), (w, -h), (w, h), (-w, h)]
    rot = [(cx + x * math.cos(ang) - y * math.sin(ang), cy + x * math.sin(ang) + y * math.cos(ang)) for x, y in pts]
    d.polygon(rot, outline=mix(BG, col, a), fill=mix(BG, PANEL, a)); tip = (cx + (-h - 14 * s) * -math.sin(ang) * -1, cy + (-h - 14 * s) * math.cos(ang))
    d.line([(cx, cy), (cx + (h + 18 * s) * math.sin(ang), cy - (h + 18 * s) * math.cos(ang))], fill=mix(BG, col, a), width=3)
def bubble(d, xy, s_, col, a, pt=22, maxw=560):
    f = font(pt, True); w = min(maxw, d.textlength(s_, font=f)); x, y = xy
    d.rounded_rectangle((x - w / 2 - 18, y - pt, x + w / 2 + 18, y + pt), 16, fill=mix(BG, PANEL, a), outline=mix(BG, col, a), width=2)
    d.polygon([(x - 20, y + pt), (x - 4, y + pt), (x - 26, y + pt + 18)], fill=mix(BG, col, a))
    text(d, (x, y), s_, f, mix(BG, OFFW, a), 'mm', maxw=maxw)
def tick(d, xy, a): check(d, xy, 'yes', a)

def g_title(t):
    e = E['title']; im, d = new()
    bubble(d, (W / 2, 200), '"reverse left and right"', CORAL, ramp(t, e['asked'] - 0.6), 30)
    a = ramp(t, e['asked'] - 0.2); d.rounded_rectangle((330, 330, 1014, 400), 10, fill=mix(BG, PANEL, a), outline=mix(BG, GREY, a), width=2)
    text(d, (W / 2, 365), 'const modelAzimuth = -(heading - trueNorth)', font(22, mono=True), mix(BG, TEAL, a), 'mm')
    text(d, (W / 2, 520), 'perfect English  ·  wrong result', font(30, True), mix(BG, OFFW, ramp(t, e['english'])), 'mm')
    return im
def g_ask(t):
    e = E['ask']; im, d = new()
    a = ramp(t, e['walk'] - 0.3); turn = math.sin(max(0, t - e['turn']) * 1.2) * 0.6 * ramp(t, e['turn'])
    phone(d, 330, 380, turn, TEAL, a)
    text(d, (330, 560), 'turn the phone', font(22, True), mix(BG, OFFW, a), 'mm')
    b = ramp(t, e['building'] - 0.3); cx, cy = 900, 380
    for i in range(4):
        ang = turn + i * math.pi / 2; x0 = cx + 150 * math.cos(ang); y0 = cy + 90 * math.sin(ang)
        x1 = cx + 150 * math.cos(ang + math.pi / 2); y1 = cy + 90 * math.sin(ang + math.pi / 2)
        d.line([(x0, y0), (x1, y1)], fill=mix(BG, CORAL, b), width=3); d.line([(x0, y0), (x0, y0 - 120)], fill=mix(BG, CORAL, b), width=2)
    text(d, (900, 560), 'the building turns with you', font(22, True), mix(BG, OFFW, b), 'mm')
    chip(d, (W / 2, 660), f'{D["T1"].strftime("%-d %b %H:%M")} asked  ·  {D["T2"].strftime("%-d %b %H:%M")} built', GOLD, ramp(t, e['morning']), 18)
    return im
def g_flip(t):
    e = E['flip']; im, d = new()
    bubble(d, (W / 2, 160), '"reverse left and right"', CORAL, ramp(t, e['reverse'] - 0.3), 30)
    old, new_ = [x.strip() for x in re.split(r'\|(?=[-+] )', M['t4_minus'].rstrip('|'))]   # the code itself contains '||'
    a = ramp(t, e['line'] - 0.4); d.rounded_rectangle((90, 300, 1254, 470), 10, fill=mix(BG, PANEL, a), outline=mix(BG, GREY, a), width=2)
    text(d, (120, 345), old, font(19, mono=True), mix(BG, mix(OFFW, RED, 0.6), a), 'lm', maxw=1110)
    text(d, (120, 420), new_, font(19, mono=True), mix(BG, mix(OFFW, GREEN, 0.6), ramp(t, e['minus'] - 0.2)), 'lm', maxw=1110)
    m = ramp(t, e['minus']); x = 120 + d.textlength('+  const modelAzimuth = ', font=font(19, mono=True))
    d.ellipse((x - 4, 398, x + 24, 442), outline=mix(BG, GOLD, m), width=3)
    text(d, (W / 2, 560), 'one line  ·  one minus sign', font(28, True), mix(BG, GOLD, m), 'mm')
    return im
def g_done(t):
    e = E['done']; im, d = new()
    a = ramp(t, e['closed'] - 0.3); d.rounded_rectangle((260, 120, 1084, 520), 14, fill=mix(BG, PANEL, a), outline=mix(BG, OFFW, a), width=2)
    text(d, (300, 170), 'S207  ·  Mobile UX & Viewer Polish', font(24, True, mono=True), mix(BG, OFFW, a), 'lm', maxw=760)
    st = ramp(t, e['done']); d.rounded_rectangle((830, 140, 1050, 200), 8, outline=mix(BG, GREEN, st), width=4); text(d, (940, 170), 'DONE', font(32, True), mix(BG, GREEN, st), 'mm')
    l = ramp(t, e['lesson']); text(d, (300, 270), 'Lessons Learnt 4:', font(22, True), mix(BG, GREY, l), 'lm')
    text(d, (300, 330), 'Compass azimuth is inverted.', font(26, True), mix(BG, OFFW, l), 'lm', maxw=760)
    text(d, (300, 380), 'Need negative: -(heading - trueNorth)', font(22, mono=True), mix(BG, OFFW, ramp(t, e['minus'])), 'lm', maxw=760)
    text(d, (W / 2, 600), 'written as a fact', font(28, it=True), mix(BG, CORAL, ramp(t, e['fact'])), 'mm')
    return im
def g_silent(t):
    e = E['silent']; im, d = new()
    a = ramp(t, 0, 0.6); x0, x1 = 120, 1224
    d.line([(x0, 200), (x1, 200)], fill=mix(BG, DIM, a), width=4)
    for x, lab in ((x0, hm(D['T6'])), (x1, hm(D['T8']))): d.ellipse((x - 10, 190, x + 10, 210), fill=mix(BG, OFFW, a)); text(d, (x, 160), lab, font(24, True, mono=True), mix(BG, OFFW, a), 'mm')
    g = ramp(t, e['hours']); text(d, (W / 2, 240), f'{M["gap_commits"]} commits  ·  {about(M["gap_h"])} hours', font(26, True), mix(BG, CORAL, g), 'mm')
    for i, lab in enumerate(('sin / cos', 'delta', 'custom quaternion', 'Three.js DOC')):
        u = ramp(t, e['formulas'] + 0.35 * i); x = 230 + i * 295
        box(d, (x - 125, 300, x + 125, 380), lab, TEAL, u, 20); tick(d, (x, 410), ramp(t, e['tests'] + 0.15 * i))
    text(d, (W / 2, 450), 'each one passed its own tests', font(20, it=True), mix(BG, GREY, ramp(t, e['tests'])), 'mm')
    for i, (s_, k) in enumerate((('which way did it turn?', 'describe'), ('what did you see?', 'see'))): bubble(d, (420 + i * 500, 560), s_, GOLD, ramp(t, e[k]), 22, 420)
    text(d, (W / 2, 680), 'answered  ·  nothing changed', font(22, True), mix(BG, OFFW, ramp(t, e['nothing'])), 'mm')
    return im
def g_dict(t):
    e = E['dict']; im, d = new()
    a = ramp(t, e['chinese'] - 0.5); cx, cy, r = W / 2, 330, 200; rot = t * 0.25 * ramp(t, e['chinese'])
    pts = [(cx + r * math.cos(rot + i * 2 * math.pi / 8), cy + r * math.sin(rot + i * 2 * math.pi / 8)) for i in range(8)]
    for i in range(8): arrow(d, pts[i], pts[(i + 1) % 8], GREY, a, 2)
    for p in pts: d.ellipse((p[0] - 34, p[1] - 22, p[0] + 34, p[1] + 22), fill=mix(BG, PANEL, a), outline=mix(BG, GOLD, a), width=2); text(d, p, 'word', font(16, True), mix(BG, OFFW, a), 'mm')
    text(d, (cx, cy - 14), 'words explained', font(20, it=True), mix(BG, GREY, a), 'mm'); text(d, (cx, cy + 14), 'by more words', font(20, it=True), mix(BG, GREY, a), 'mm')
    text(d, (W / 2, 610), 'my descriptions were more dictionary', font(28, True), mix(BG, CORAL, ramp(t, e['more'])), 'mm')
    return im
def layer_stack(d, t, rows, e, y0=110, h=92):
    for i, (lab, sub, k, col) in enumerate(rows):
        u = ramp(t, e[k] - 0.2); y = y0 + i * (h + 16)
        d.rounded_rectangle((200, y, 1144, y + h), 12, fill=mix(BG, PANEL, u), outline=mix(BG, col, u), width=2)
        text(d, (240, y + 32), lab, font(26, True), mix(BG, col, u), 'lm', maxw=860); text(d, (240, y + 66), sub, font(19), mix(BG, OFFW, u), 'lm', maxw=860)
def g_layers12(t):
    e = E['layers12']; im, d = new()
    layer_stack(d, t, (('1  ·  trained on text', 'predict the next word, across a vast library', 'next', TEAL),
                       ('2  ·  tuned by human feedback', f'{M["h1_n"]} assistants answer to "{M["h1_quote"]}"', 'feedback', GOLD)), e, 150, 110)
    s = ramp(t, e['shelf']); chip(d, (W / 2, 440), '"reversed"  →  the shelf where reversed means: flip the sign', CORAL, s, 19)
    text(d, (W / 2, 560), 'you believed it was reversed  ·  so it reversed it', font(24, it=True), mix(BG, OFFW, ramp(t, e['reversed'])), 'mm')
    return im
def g_layers35(t):
    e = E['layers35']; im, d = new()
    layer_stack(d, t, (('3  ·  the first idea pulls the rest', f'"{M["h2_quote"]}"', 'first', CORAL),
                       ('4  ·  no self-correction without outside feedback', f'"{M["h3_quote"]}"', 'fourth', GOLD),
                       ('5  ·  it imagines a running program', f'runtime behaviour predicted: average {M["h4_acc"]}% (REval, ICSE 2025)', 'fifth', TEAL)), e, 120, 110)
    return im
def g_phone(t):
    e = E['phone']; im, d = new()
    rows = (('sensor alpha  ·  anticlockwise', 'sensor', False), ('compass bearing  ·  360 − alpha', 'bearing', True), ('map angle  ·  − true north', 'map', False),
            ('orbit vs look-out', 'orbit', True), (f'{hm(D["T4"])}  ·  a minus sign', 'minus', True), ('controls.update()  ·  re-aims every frame', 'frame', False))
    for i, (lab, k, flip) in enumerate(rows):
        u = ramp(t, e[k] - 0.2); y = 70 + i * 100; col = RED if i == 5 else (CORAL if flip else TEAL)
        d.rounded_rectangle((300, y, 1044, y + 76), 10, fill=mix(BG, PANEL, u), outline=mix(BG, col, u), width=2)
        text(d, (330, y + 38), lab, font(23, True), mix(BG, OFFW, u), 'lm', maxw=700)
        if flip: chip(d, (1010, y + 38), '⇄', CORAL, u, 20)
        if i < 5: arrow(d, (672, y + 76), (672, y + 100), GREY, u, 2)
    w = ramp(t, e['frame']); d.line([(1080, 90), (1080, 640)], fill=mix(BG, RED, w), width=4); text(d, (1110, 360), 'wipes', font(20, True), mix(BG, RED, w), 'lm')
    text(d, (W / 2, 705), 'which one was reversed?', font(24, it=True), mix(BG, GOLD, ramp(t, e['which'])), 'mm')
    return im
def g_braille(t):
    e = E['braille']; im, d = new()
    cx, cy, r = 400, 360, 210; a = ramp(t, e['reading'] - 0.4)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=mix(BG, GREY, a), width=3)
    for k_, val, col, lab in (('still', M['still'], OFFW, 'still'), ('right', M['right'], CORAL, 'right'), ('left', M['left'], TEAL, 'left')):
        u = ramp(t, e[k_]); ang = math.radians(-float(val) + 90)   # alpha anticlockwise
        d.line([(cx, cy), (cx + r * 0.9 * math.cos(ang), cy - r * 0.9 * math.sin(ang))], fill=mix(BG, col, u), width=4)
    for i, (k_, lab, val, col) in enumerate((('still', 'still', M['still'], OFFW), ('right', 'turn right', M['right'], CORAL), ('left', 'turn left', M['left'], TEAL))):
        u = ramp(t, e[k_]); text(d, (720, 220 + i * 80), f'{lab}', font(26, True), mix(BG, col, u), 'lm'); text(d, (1000, 220 + i * 80), f'α = {val}°', font(28, True, mono=True), mix(BG, col, u), 'lm')
    b = ramp(t, e['braille'])
    for i in range(6):
        for j in range(3): d.ellipse((760 + i * 60 + (j % 2) * 18 - 7, 520 + j * 22 - 7, 760 + i * 60 + (j % 2) * 18 + 7, 520 + j * 22 + 7), fill=mix(BG, GOLD, b * (0.4 + 0.6 * ((i + j) % 2))))
    text(d, (920, 640), 'a walking stick, and Braille', font(24, it=True), mix(BG, OFFW, ramp(t, e['stick'])), 'mm')
    return im
def g_writers(t):
    e = E['writers']; im, d = new()
    a = ramp(t, e['writes'] - 0.6); text(d, (W / 2, 100), 'one frame', font(24, True), mix(BG, GREY, a), 'mm')
    for i, (lab, col) in enumerate((('phone writes the camera', TEAL), ('orbit control writes the camera', CORAL))):
        u = ramp(t, e['writes'] - 0.3 + 0.5 * i); box(d, (180 + i * 520, 160, 640 + i * 520, 250), lab, col, u, 22)
    arrow(d, (640, 205), (700, 205), GREY, a)
    w = ramp(t, e['last']); chip(d, (930, 290), 'last one wins → the screen', CORAL, w, 19)
    f = ramp(t, e['fix'] - 0.2); text(d, (W / 2, 400), 'the fix', font(24, True), mix(BG, GREY, f), 'mm')
    for i, (lab, col) in enumerate((('orbit control: blocked in walk', GREY), ('phone reading: LAST', TEAL))):
        box(d, (180 + i * 520, 440, 640 + i * 520, 530), lab, col, f, 22)
    chip(d, (930, 580), 'nothing can write over it', TEAL, ramp(t, e['over']), 19)
    return im
def g_prior(t):
    e = E['prior']; im, d = new()
    d.line([(120, 300), (1224, 300)], fill=mix(BG, DIM, ramp(t, 0, 0.6)), width=4)
    for x, yr, lab, sub, k, col in ((260, D['P1'].year, 'Full-Tilt', 'a library to tame the differences', 'library', TEAL),
                                    (560, D['P2'].year, 'three.js #9047', f'"{M["p2_title"]}"', 'question', GOLD),
                                    (860, D['P4'].year, 'three.js r134', 'removed DeviceOrientationControls', 'removed', CORAL),
                                    (1130, D['T4'].year, '21 Apr', 'a minus sign', 'shelf', OFFW)):
        u = ramp(t, e[k] - 0.2); d.ellipse((x - 10, 290, x + 10, 310), fill=mix(BG, col, u))
        text(d, (x, 255), str(yr), font(26, True), mix(BG, col, u), 'mm'); text(d, (x, 345), lab, font(20, True), mix(BG, OFFW, u), 'mm', maxw=280)
        for k2, part in enumerate(sub.split(' and ') if len(sub) > 34 else [sub]):   # a long issue title goes on two lines (overlap witness, v1)
            text(d, (x, 380 + 22 * k2), part + (' and' if k2 == 0 and ' and ' in sub and len(sub) > 34 else ''), font(15), mix(BG, GREY, u), 'mm', maxw=290)
    text(d, (W / 2, 560), '"reversed" opened the wrong shelf', font(28, it=True), mix(BG, CORAL, ramp(t, e['shelf'])), 'mm')
    return im
def g_since(t):
    e = E['since']; im, d = new()
    rows = (('values inside the running program', f'LDB  ·  up to {M["h5_up"]}% better', 'values', TEAL), ('a debugger it can use', 'debug-gym  ·  pdb for agents', 'debugger', GOLD),
            (f'{D["H7"].strftime("%-d %b %Y")}  ·  a live browser', 'Chrome DevTools for agents 1.0', 'released', CORAL))
    for i, (lab, sub, k, col) in enumerate(rows):
        u = ramp(t, e[k] - 0.2); y = 110 + i * 130
        d.rounded_rectangle((200, y, 1144, y + 100), 12, fill=mix(BG, PANEL, u), outline=mix(BG, col, u), width=2)
        text(d, (240, y + 36), lab, font(26, True), mix(BG, col, u), 'lm', maxw=860); text(d, (240, y + 72), sub, font(19), mix(BG, OFFW, u), 'lm', maxw=860)
    o = ramp(t, e['hand']); phone(d, W / 2, 610, 0.4 * math.sin(t), GREY, o, 0.6)
    text(d, (W / 2 + 140, 620), 'still outside it', font(22, it=True), mix(BG, GREY, o), 'lm')
    return im
def g_close(t):
    e = E['close']; im, d = new()
    text(d, (W / 2, 150), 'it understands the words', font(34, True), mix(BG, OFFW, ramp(t, e['words'])), 'mm')
    text(d, (W / 2, 220), 'it cannot see what they are about', font(34, True), mix(BG, CORAL, ramp(t, e['about'])), 'mm')
    s = ramp(t, e['stick']); d.line([(560, 620), (700, 330)], fill=mix(BG, OFFW, s), width=6); d.arc((690, 300, 740, 350), 180, 360, fill=mix(BG, OFFW, s), width=6)
    for i in range(3):
        for j in range(2): d.ellipse((800 + j * 26 - 8, 420 + i * 26 - 8, 800 + j * 26 + 8, 420 + i * 26 + 8), fill=mix(BG, GOLD, s * (1 if (i + j) % 2 == 0 else 0.4)))
    text(d, (W / 2, 690), 'a reading from the real thing, every time', font(24, it=True), mix(BG, TEAL, ramp(t, e['real'])), 'mm')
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
