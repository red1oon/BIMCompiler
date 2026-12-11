# ⚠ DO NOT REMOVE — Implementing prompts/FILM_HOW_DOES_AI_THINK.md §BUILD v1. Animated pictures, PIL frames → H.264, framework from film 6
# (scripts/film_shoulders_giants/diagrams.py): each picture lasts exactly its card's voice span and every event lands on the WORD the voice says it
# (voice_words.json from voice_asr.py; §DIAG_SYNC heard|ESTIMATED). Every number/date comes from figures (logs/sources.log). Original drawn art only.
# Run AFTER voice.py + voice_asr.py. Usage: python3 diagrams.py [name ...]  → ~/Videos/film_assets/ai_think/p_*.mp4. Read the § log.
import os, sys, subprocess, tempfile, json, re, math
from figures import M, D, dmy
from PIL import Image, ImageDraw, ImageFont

A = os.path.expanduser('~/Videos/film_assets/ai_think/'); os.makedirs(A, exist_ok=True)
W, H, FPS = 1344, 756, 24
BG, CORAL, OFFW, GREY, DIM, TEAL, PANEL, GOLD, SKY, EARTH = '#0b0f17', '#FF6B78', '#F3EEE8', '#8a94a6', '#2a3142', '#5eead4', '#141a26', '#ffcc80', '#3b6ea8', '#7a5634'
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
def chip(d, xy, s, col, a, pt=17, anchor='mm'):
    f = font(pt, True); w = d.textlength(s, font=f); x, y = xy
    x0 = x - w / 2 - 12 if anchor == 'mm' else x
    d.rounded_rectangle((x0, y - pt * 0.85, x0 + w + 24, y + pt * 0.85), 8, fill=mix(BG, col, a * 0.9))
    text(d, (x0 + 12 + w / 2, y), s, f, mix(BG, BG, 1) if a > 0.5 else mix(BG, col, a), 'mm')
def rot(pts, ang, c):
    ca, sa = math.cos(ang), math.sin(ang); return [(c[0] + (x - c[0]) * ca - (y - c[1]) * sa, c[1] + (x - c[0]) * sa + (y - c[1]) * ca) for x, y in pts]

WORK = os.environ.get('TRAIN_WORK', os.path.expanduser('~/.cache/film_ai_think_work'))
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

# ---------- shared drawings ----------
def biplane(d, x, y, s=1.0, ang=0.0, hood=0.0, hands=0.0, col=OFFW):
    c = (x, y); P = lambda pts: rot([(x + px * s, y + py * s) for px, py in pts], ang, c)
    d.polygon(P([(-150, -8), (120, -14), (150, -4), (120, 10), (-150, 6)]), fill=mix(BG, col, 0.85))          # fuselage
    d.polygon(P([(-170, -30), (-140, -8), (-150, 6), (-178, -4)]), fill=mix(BG, col, 0.7))                  # tail fin
    d.polygon(P([(-40, -58), (90, -58), (90, -48), (-40, -48)]), fill=mix(BG, col, 0.75))                   # upper wing
    d.polygon(P([(-30, 12), (80, 12), (80, 22), (-30, 22)]), fill=mix(BG, col, 0.75))                       # lower wing
    for sx in (-20, 70): d.line(P([(sx, -48), (sx + 4, 12)]), fill=mix(BG, col, 0.6), width=max(1, int(3 * s)))  # struts
    d.line(P([(152, -36), (152, 28)]), fill=mix(BG, GREY, 0.9), width=max(1, int(4 * s)))                   # propeller
    for wx in (0, 60): d.ellipse(tuple(sum(([q[0], q[1]] for q in P([(wx - 12, 26), (wx + 12, 50)])), [])), outline=mix(BG, col, 0.8), width=max(1, int(4 * s)))
    if hood > 0:   # rear cockpit (Doolittle's) under a hood
        d.chord(tuple(sum(([q[0], q[1]] for q in P([(-90, -40), (-30, 4)])), [])), 180, 360, fill=mix(BG, '#556070', hood))
    hx = 30   # front cockpit: the safety pilot, hands visible outside
    d.ellipse(tuple(sum(([q[0], q[1]] for q in P([(hx - 9, -34), (hx + 9, -16)])), [])), fill=mix(BG, GOLD, 0.9))
    if hands > 0:
        for dx in (-14, 16): d.line(P([(hx, -22), (hx + dx, -22 - 30 * hands)]), fill=mix(BG, GOLD, hands), width=max(2, int(4 * s)))
def dial(d, cx, cy, r, bank=0.0, pitch=0.0, a=1.0, label=None):
    """Attitude dial: the horizon (sky over earth) stays level in space; drawn relative to the case it tilts by -bank. The small plane is fixed to the case."""
    im2 = Image.new('RGB', (2 * r, 2 * r), BG); d2 = ImageDraw.Draw(im2)
    pitch = -pitch
    big = [(-3 * r, -3 * r), (3 * r, -3 * r), (3 * r, pitch * r), (-3 * r, pitch * r)]
    d2.polygon(rot([(px + r, py + r) for px, py in big], -bank, (r, r)), fill=mix(BG, SKY, a))
    low = [(-3 * r, pitch * r), (3 * r, pitch * r), (3 * r, 3 * r), (-3 * r, 3 * r)]
    d2.polygon(rot([(px + r, py + r) for px, py in low], -bank, (r, r)), fill=mix(BG, EARTH, a))
    d2.line(rot([(-2 * r + r, pitch * r + r), (2 * r + r, pitch * r + r)], -bank, (r, r)), fill=mix(BG, OFFW, a), width=3)
    mask = Image.new('L', (2 * r, 2 * r), 0); ImageDraw.Draw(mask).ellipse((0, 0, 2 * r - 1, 2 * r - 1), fill=255)
    d._image.paste(im2, (int(cx - r), int(cy - r)), mask)
    d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=mix(BG, GREY, a), width=6)
    d.line([(cx - r * 0.55, cy), (cx - r * 0.15, cy), (cx, cy + r * 0.12), (cx + r * 0.15, cy), (cx + r * 0.55, cy)], fill=mix(BG, GOLD, a), width=6)
    if label: text(d, (cx, cy + r + 26), label, font(16), mix(BG, GREY, a), 'mm', maxw=2 * r + 80)
def front(d, cx, cy, bank, a):   # the plane seen from behind: two wings, a body, a fin — a bank is a roll
    for dy, half in ((-26, 150), (14, 130)): d.line(rot([(cx - half, cy + dy), (cx + half, cy + dy)], bank, (cx, cy)), fill=mix(BG, OFFW, a), width=7)
    d.ellipse((cx - 18, cy - 20, cx + 18, cy + 16), fill=mix(BG, OFFW, a)); d.line(rot([(cx, cy - 20), (cx, cy - 58)], bank, (cx, cy)), fill=mix(BG, OFFW, a), width=6)
def eye(d, cx, cy, s, a, col=OFFW, slash=0.0):
    d.ellipse((cx - 30 * s, cy - 16 * s, cx + 30 * s, cy + 16 * s), outline=mix(BG, col, a), width=max(2, int(4 * s)))
    d.ellipse((cx - 9 * s, cy - 9 * s, cx + 9 * s, cy + 9 * s), fill=mix(BG, col, a))
    if slash > 0: d.line([(cx - 36 * s, cy + 26 * s), (cx - 36 * s + 72 * s * slash, cy + 26 * s - 52 * s * slash)], fill=mix(BG, CORAL, a), width=max(3, int(6 * s)))
def gauge(d, cx, cy, s, a, col=TEAL, needle=0.6):
    d.arc((cx - 28 * s, cy - 28 * s, cx + 28 * s, cy + 28 * s), 180, 360, fill=mix(BG, col, a), width=max(2, int(4 * s)))
    ang = math.pi * (1 + needle); d.line([(cx, cy), (cx + 24 * s * math.cos(ang), cy + 24 * s * math.sin(ang))], fill=mix(BG, col, a), width=max(2, int(4 * s)))
def house(d, x, y, s, a, col=OFFW, gap=0.0):   # a small 2-storey building, base at (x, y)
    g = gap * 8 * s
    d.rectangle((x - 60 * s - g, y - 60 * s, x - g, y), outline=mix(BG, col, a), width=max(1, int(3 * s)))
    d.rectangle((x + g, y - 60 * s, x + 60 * s + g, y), outline=mix(BG, col, a), width=max(1, int(3 * s)))
    d.rectangle((x - 60 * s, y - 120 * s - g, x + 60 * s, y - 60 * s - g), outline=mix(BG, col, a), width=max(1, int(3 * s)))
    d.polygon([(x - 70 * s, y - 120 * s - 2 * g), (x, y - 165 * s - 2 * g), (x + 70 * s, y - 120 * s - 2 * g)], outline=mix(BG, col, a), width=max(1, int(3 * s)))
def origin(d, x, y, a): d.line([(x - 14, y), (x + 14, y)], fill=mix(BG, CORAL, a), width=2); d.line([(x, y - 14), (x, y + 14)], fill=mix(BG, CORAL, a), width=2)

# ---------- the pictures ----------
def g_title(t):
    e = E['title']; im, d = new()
    text(d, (W / 2, 250), 'How Does AI Think?', font(70, True), mix(BG, OFFW, ramp(t, 0.1, 0.9)), 'mm')
    text(d, (W / 2, 340), 'Part 1  ·  It Cannot See', font(36), mix(BG, CORAL, ramp(t, 0.5, 1.2)), 'mm')
    eye(d, W / 2, 500, 2.2, ramp(t, e['solve'] - 0.3), slash=ramp(t, e['see'], e['see'] + 0.5))
    text(d, (W / 2, 640), 'answers without understanding', font(22, it=True), mix(BG, GREY, ramp(t, e['era'] - 0.6)), 'mm')
    return im
def g_flight(t):
    e = E['flight']; im, d = new(); T = span(card_of('flight'))
    d.line([(0, 600), (W, 600)], fill=DIM, width=3)
    text(d, (60, 640), f'Mitchel Field  ·  {CUES[card_of("flight")]["kicker"].split("·")[0].strip().title()}', font(20), mix(BG, GREY, ramp(t, 0.3)), maxw=600)
    u = ramp(t, e['pilot'], T - 1.0); x = 250 + 650 * u; y = 543 - 230 * math.sin(math.pi * u); ang = -0.18 * math.cos(math.pi * u) * (1 if u < 0.98 else 0)
    biplane(d, x, y, 1.15, ang, hood=ramp(t, e['hood']), hands=ramp(t, e['hands']))   # y: wheels (y+57) on the ground line at both ends
    if t >= e['hood']: text(d, (x - 70, y + 95), 'hood: no view out', font(18, True), mix(BG, OFFW, ramp(t, e['hood'])), 'mm', maxw=300)
    if t >= e['hands']: text(d, (x + 40, y - 110), 'hands up: not flying', font(18, True), mix(BG, GOLD, ramp(t, e['hands'])), 'mm', maxw=300)
    a = ramp(t, e['minutes'])   # the three instruments he flew by (D5)
    for i, lab in enumerate(['artificial horizon', 'directional gyro', 'altimeter']):
        cx = 1000 + i * 120; d.ellipse((cx - 40, 90, cx + 40, 170), outline=mix(BG, TEAL, a), width=4)
        text(d, (cx, 196), lab, font(14), mix(BG, TEAL, a), 'mm', maxw=118)
    text(d, (1120, 60), 'by instruments alone', font(20, True), mix(BG, TEAL, a), 'mm', maxw=360)
    return im
def g_horizon(t):
    e = E['horizon']; im, d = new()
    text(d, (40, 70), 'Sperry Gyroscope Co.', font(24, True), mix(BG, OFFW, ramp(t, e['sperry'])), maxw=520)
    text(d, (40, 104), 'built under Elmer Sperry Jr.', font(20), mix(BG, GREY, ramp(t, e['sperry'] + 0.4)), maxw=520)
    # the bank angle over the card: level → dive → bank, each on its word
    bank = 0.42 * ramp(t, e['tilts'], e['tilts'] + 1.0) * (1 - ramp(t, e['level'] - 0.4, e['level'] + 0.2)) + 0.5 * ramp(t, e['banking'], e['banking'] + 0.9)
    pitch = 0.32 * ramp(t, e['diving'], e['diving'] + 0.5) * (1 - ramp(t, e['banking'], e['banking'] + 0.6))
    a = ramp(t, e['horizon'])
    dial(d, 900, 360, 190, bank, pitch, a, 'drawn: the horizon stays put, the plane tilts around it')
    # outside view: the plane banking against the real horizon
    d.line([(60, 470), (560, 470)], fill=mix(BG, DIM, a), width=2)
    front(d, 310, 360 + 120 * pitch, bank, a)
    for i, (k, lab) in enumerate([('level', 'straight and level'), ('diving', 'diving'), ('banking', 'banking')]):
        on = ramp(t, e[k]); text(d, (60 + i * 200, 560), lab, font(18, True), mix(BG, mix(GREY, GOLD, on), max(a, 0.001)), maxw=200)
    text(d, (60, 210), 'gyroscope  ·  10,000 RPM  ·  fixed in space', font(18), mix(BG, TEAL, ramp(t, e['gyro'])), maxw=520)
    text(d, (60, 640), 'before: "by the seat of my pants"', font(19, it=True), mix(BG, GREY, ramp(t, e['pants'])), maxw=560)
    text(d, (60, 680), 'in fog: turn back, or cancel', font(19, True), mix(BG, CORAL, ramp(t, e['fog'])), maxw=560)
    return im
def g_suggest(t):
    e = E['suggest']; im, d = new()
    q = ['"Claude suggested extracting the IFC into an SQLite database.', 'But we hit geometry hell due to AI been a language model', 'thus physically limited."']
    for i, l in enumerate(q): text(d, (90, 130 + i * 46), l, font(27, it=True), mix(BG, OFFW, ramp(t, 0.2 + i * 0.3)), maxw=1180)
    text(d, (90, 290), '— red1, in his own words', font(19), mix(BG, GREY, ramp(t, 1.0)), maxw=600)
    a = ramp(t, e['shapes'])
    for x, lab in ((330, 'IFC  ·  a building model'), (930, 'SQLite  ·  one file')):
        d.rounded_rectangle((x - 190, 400, x + 190, 490), 12, outline=mix(BG, TEAL, a), width=3); text(d, (x, 445), lab, font(22, True), mix(BG, TEAL, a), 'mm', maxw=360)
    d.line([(530, 445), (730, 445)], fill=mix(BG, TEAL, a), width=4); d.polygon([(730, 433), (750, 445), (730, 457)], fill=mix(BG, TEAL, a))
    h = ramp(t, e['hell'])
    text(d, (W / 2, 600), 'geometry hell', font(54, True), mix(BG, CORAL, h), 'mm')
    return im
def g_hell(t):
    e = E['hell']; im, d = new()
    cells = [('big', 'too big, piled on the origin', f'{M["h4_x"]}×', 'H4'), ('tall', f'{M["h3_cm"].replace("-", "–")} cm tall', 'miniature', 'H3'),
             ('away', f'{M["h5_km"]} km away · "Apollo 13"', 'far off', 'H5'), ('gaps', 'gaps between parts', 'world vs local', 'H6')]
    for i, (k, lab, tag, row) in enumerate(cells):
        a = ramp(t, e[k]); cx = 340 + (i % 2) * 664; cy = 190 + (i // 2) * 300
        d.rounded_rectangle((cx - 300, cy - 150, cx + 300, cy + 130), 12, fill=mix(BG, PANEL, a), outline=mix(BG, DIM, a), width=2)
        if a <= 0: continue
        ox, oy = cx - 200, cy + 70; origin(d, ox, oy, a)
        if k == 'big':
            for dx_ in (-16, 0, 18): house(d, ox + 40 + dx_, oy, 1.3, a, CORAL)
        if k == 'tall': house(d, ox + 4, oy, 0.12, a, CORAL)
        if k == 'away':
            house(d, cx + 230, oy - 10, 0.35, a, CORAL); d.line([(ox, oy), (cx + 200, oy - 10)], fill=mix(BG, GREY, a), width=2)
        if k == 'gaps': house(d, cx, oy, 0.75, a, CORAL, gap=1.0)
        text(d, (cx - 280, cy + 92), lab, font(19, True), mix(BG, OFFW, a), maxw=420)
        text(d, (cx + 280, cy - 125), dmy(D[row]).rsplit(' ', 1)[0], font(16), mix(BG, GREY, a), 'ra', maxw=200)
    lk = ramp(t, e['looking']); eye(d, 1120, 715, 0.9, lk, GOLD)
    text(d, (1080, 715), 'found by: a person looking', font(20, True), mix(BG, GOLD, lk), 'rm', maxw=500)
    text(d, (40, 715), 'illustration of real failures', font(16, it=True), mix(BG, GREY, ramp(t, 0.5)), 'lm', maxw=420)
    return im
def g_unitwar(t):
    e = E['unitwar']; im, d = new()
    x0, x1, y = 120, 1220, 360
    d.line([(x0, y), (x1, y)], fill=mix(BG, DIM, ramp(t, 0.2)), width=3)
    t0, t1 = D['H1'], D['H10b']; X = lambda dd: x0 + (x1 - x0) * (dd - t0).total_seconds() / (t1 - t0).total_seconds()
    ev = [('big', 'H1', f'defaults {M["h1_x"]}× too big', '÷ 1000', -1), ('small', 'H7', f'÷1000 is the bug: {M["h7_x"]}× too small', 'remove ÷', 1),
          ('crashed', 'H8', 'back in the clash view: crash', 'remove ÷', -1), ('comment', 'H10a', '"# Convert to mm" → × 1000', 'mm', 1),
          ('back', 'H10b', f'{M["h10_min"]} min later: metres again', 'm', -1)]
    for k, row, lab, flip, side in ev:
        a = ramp(t, e[k]); x = X(D[row]); yy = y + side * (110 if row != 'H10b' else 210)
        d.ellipse((x - 9, y - 9, x + 9, y + 9), fill=mix(BG, CORAL, a))
        d.line([(x, y), (x, yy)], fill=mix(BG, DIM, a), width=2)
        when = D[row].strftime('%-d %b') + (D[row].strftime(' %H:%M') if row.startswith('H10') else '')
        anc = 'rs' if row == 'H10b' else ('ms' if x < 1000 else 'rs')
        text(d, (x if anc == 'ms' else x + 10, yy - 6 if side < 0 else yy + 22), when, font(16, True), mix(BG, GREY, a), anc, maxw=260)
        text(d, (x if anc == 'ms' else x + 10, yy + 20 if side < 0 else yy + 48), lab, font(17), mix(BG, OFFW, a), anc, maxw=420)
    lb = ramp(t, e['label'])
    d.rounded_rectangle((480, 620, 600, 670), 8, outline=mix(BG, GOLD, lb), width=3); text(d, (540, 645), 'mm', font(24, True), mix(BG, GOLD, lb), 'mm')
    d.rectangle((760, 610, 880, 680), outline=mix(BG, TEAL, lb), width=3); text(d, (820, 645), 'm', font(24, True), mix(BG, TEAL, lb), 'mm')
    text(d, (W / 2, 720), 'it read the label, not the thing', font(22, True), mix(BG, OFFW, lb), 'mm')
    return im
def g_walk(t):
    e = E['walk']; im, d = new()
    a = ramp(t, 0.2); cx, cy = 420, 380
    d.rounded_rectangle((cx - 130, cy - 250, cx + 130, cy + 250), 30, outline=mix(BG, OFFW, a), width=5)
    turn = ramp(t, e['wrong'], e['wrong'] + 1.0)
    ang = -math.pi / 2 - 0.9 * turn
    d.line([(cx, cy), (cx + 100 * math.cos(ang), cy + 100 * math.sin(ang))], fill=mix(BG, CORAL, a), width=8)
    text(d, (cx, cy + 285), 'turn right → view turns left', font(18, True), mix(BG, CORAL, turn), 'mm', maxw=320)
    s = ramp(t, e['sign'])
    text(d, (760, 260), f'{D["W1"].strftime("%H:%M")}  the model: flip the sign', font(22, True), mix(BG, OFFW, s), maxw=560)
    text(d, (760, 300), '-(heading - trueNorth)', font(24, mono=True), mix(BG, GOLD, s), maxw=560)
    h = ramp(t, e['holding'])
    text(d, (760, 420), f'{D["W2"].strftime("%H:%M")}  the maths was right', font(22, True), mix(BG, OFFW, h), maxw=560)
    text(d, (760, 460), 'a person holding the phone proved it', font(20), mix(BG, TEAL, h), maxw=560)
    return im
def g_turn(t):
    e = E['turn']; im, d = new()
    a = ramp(t, e['horizon'])
    text(d, (60, 80), "Doolittle's panel, 1929", font(22, True), mix(BG, GREY, a), maxw=500)
    for i, lab in enumerate(['horizon', 'gyro', 'altimeter', 'radio beam']):
        cx = 110 + i * 130; d.ellipse((cx - 44, 130, cx + 44, 218), outline=mix(BG, GOLD, a), width=4); text(d, (cx, 244), lab, font(15), mix(BG, GOLD, a), 'mm', maxw=126)
    b = ramp(t, e['instruments'])
    text(d, (700, 80), 'ours, 2026', font(22, True), mix(BG, GREY, b), maxw=500)
    for i, lab in enumerate(['check', 'test', 'log', 'witness']):
        cx = 750 + i * 130; gauge(d, cx, 200, 1.4, b, TEAL, 0.3 + 0.15 * i); text(d, (cx, 244), lab, font(15), mix(BG, TEAL, b), 'mm', maxw=126)
    c = ramp(t, e['check'])
    text(d, (W / 2, 350), 'where the element says it is  vs  where its shape actually is', font(22), mix(BG, OFFW, c), 'mm')
    o = ramp(t, e['origin'])
    text(d, (W / 2, 420), f'first run: {M["h11_origin"]} parts at the origin, shapes elsewhere  ({M["h11_mis"]} of {M["h11_of"]} mismatched)', font(22, True), mix(BG, CORAL, o), 'mm')
    m = ramp(t, e['measure'])
    text(d, (W / 2, 560), 'it cannot see  →  it must measure', font(40, True), mix(BG, TEAL, m), 'mm')
    return im
def g_rosetta(t):
    e = E['rosetta']; im, d = new()
    ap = ramp(t, e['apart'], e['apart'] + 0.9) * (1 - ramp(t, e['together'], e['together'] + 0.9))
    base = (330, 420); parts = [(-60, 0), (60, 0), (0, -60), (0, -120)]
    for i, (px, py) in enumerate(parts):
        x = base[0] + px * (1 + 1.6 * ap); y = base[1] + py * (1 + 0.8 * ap) - 30 * ap * i
        d.rectangle((x - 55, y - 55, x + 55, y), outline=mix(BG, OFFW, ramp(t, 0.2)), width=3)
    text(d, (330, 520), 'apart → recipe → together', font(19, True), mix(BG, GREY, ramp(t, e['apart'])), 'mm', maxw=400)
    c = ramp(t, e['compare'])
    for i, (px, py) in enumerate(parts):
        x = base[0] + px; y = base[1] + py; d.rectangle((x - 55, y - 55, x + 55, y), outline=mix(BG, TEAL, c * 0.8), width=1)
    z = ramp(t, e['zero'])
    chip(d, (330, 600), f'SH {M["h12_sh"]}  ·  DX {M["h12_dx"]:,}  ·  Δ = {M["h12_delta"]}', TEAL, z, 20)
    s = ramp(t, e['shifted']); sh = 200 * ramp(t, e['shifted'], e['shifted'] + 1.2)
    for k in range(5): d.rectangle((800 + k * 40, 330, 830 + k * 40, 420), outline=mix(BG, GREY, s), width=2)
    for k in range(5): d.rectangle((800 + k * 40 + sh, 330 - sh * 0.4, 830 + k * 40 + sh, 420 - sh * 0.4), outline=mix(BG, CORAL, s), width=2)
    text(d, (980, 470), f'{M["h13_el"]:,} elements  ·  ~{M["h13_m"]} m off', font(22, True), mix(BG, CORAL, s), 'mm', maxw=520)
    v = ramp(t, e['invisible'])
    text(d, (980, 560), 'invisible on screen', font(22), mix(BG, GREY, v), 'mm', maxw=520); text(d, (980, 600), 'obvious to the test', font(22, True), mix(BG, TEAL, v), 'mm', maxw=520)
    return im
def g_log(t):
    e = E['log']; im, d = new()
    a = ramp(t, e['instrument'])
    text(d, (60, 70), 'GEO log, fleet walk', font(22, True), mix(BG, GREY, a), maxw=500)
    odd = {M['h14_of'] - 2: ('IN', f'{M["h14_m"]} m', CORAL), M['h14_of'] - 1: ('GH', f'{M["h14_gh"]} mm', GOLD)}
    z = e['zero']
    for i in range(M['h14_of']):
        u = ramp(t, z - 1.2 + i * 0.05); cx = 100 + (i % 12) * 98; cy = 160 + (i // 12) * 120
        nm, val, col = odd.get(i, ('', 'drift 0', TEAL))
        d.rounded_rectangle((cx - 42, cy - 40, cx + 42, cy + 40), 8, fill=mix(BG, col, u * 0.85))
        text(d, (cx, cy - 10), nm or '✓', font(18, True), mix(BG, BG, u) if u > 0.5 else BG, 'mm', maxw=80)
        text(d, (cx, cy + 16), val, font(12, True), mix(BG, BG, u) if u > 0.5 else BG, 'mm', maxw=82)
    text(d, (60, 420), f'{M["h14_zero"]} of {M["h14_of"]}: zero drift', font(26, True), mix(BG, TEAL, ramp(t, z)), maxw=600)
    w = ramp(t, e['twice'])
    text(d, (60, 500), 'ENTER  same GUID  anchor A', font(22, mono=True), mix(BG, OFFW, w), maxw=700)
    text(d, (60, 540), 'ENTER  same GUID  anchor B', font(22, mono=True), mix(BG, CORAL, w), maxw=700)
    text(d, (60, 590), 'the same part walked twice: two ENTER lines, two anchors', font(19), mix(BG, GREY, w), maxw=900)
    s = ramp(t, e['showed'])
    text(d, (60, 680), 'diagnosed from the log, without manual debugging', font(24, True), mix(BG, TEAL, s), maxw=900)
    return im
def g_seams(t):
    e = E['seams']; im, d = new()
    boxes = [('writes', 'converter'), ('reads', 'viewer'), ('reads', 'clash view')]
    a = ramp(t, e['seams'] - 0.4)
    for i, (verb, nm) in enumerate(boxes):
        x = 200 + i * 470; d.rounded_rectangle((x - 140, 90, x + 140, 180), 12, outline=mix(BG, OFFW, a), width=3)
        text(d, (x, 122), nm, font(22, True), mix(BG, OFFW, a), 'mm', maxw=260); text(d, (x, 154), verb, font(17), mix(BG, GREY, a), 'mm', maxw=260)
    qs = [('unit', 'mm or m?'), ('origin', 'which origin?'), ('guessed', 'world or local?')]
    for i in range(2):
        x = 435 + i * 470; s = ramp(t, e['assumed'] if i == 0 else e['unit'])
        d.line([(x - 40, 135), (x + 40, 135)], fill=mix(BG, CORAL, s), width=4)
        text(d, (x, 220), qs[i][1], font(18, True), mix(BG, CORAL, s), 'mm', maxw=220)
    g = ramp(t, e['guessed']); text(d, (W / 2, 270), 'nothing said which: every reader guessed', font(22), mix(BG, GOLD, g), 'mm')
    wr = ramp(t, e['wrong']); text(d, (W / 2, 310), 'and the model could not see the guess was wrong', font(22, True), mix(BG, CORAL, wr), 'mm')
    j = ramp(t, e['june']); y = 470; xa, xb = 160, 1180
    d.line([(xa, y), (xb, y)], fill=mix(BG, DIM, j), width=3)
    d.ellipse((xa - 10, y - 10, xa + 10, y + 10), fill=mix(BG, TEAL, j)); d.ellipse((xb - 10, y - 10, xb + 10, y + 10), fill=mix(BG, CORAL, j))
    text(d, (xa, y - 30), f'{dmy(M["r0_date"]).title()}', font(18, True), mix(BG, TEAL, j), 'ls', maxw=400)
    text(d, (xa, y + 40), 'IfcOpenShell: IFC in SQLite, in the open', font(17), mix(BG, OFFW, j), 'la', maxw=500)
    text(d, (xa, y + 66), 'Dion Moult', font(17), mix(BG, GREY, j), 'la', maxw=400)
    text(d, (xb, y - 30), f'{dmy(M["first_ours"]).title()}', font(18, True), mix(BG, CORAL, j), 'rs', maxw=400)
    text(d, (xb, y + 40), 'we start', font(17), mix(BG, OFFW, j), 'ra', maxw=400)
    text(d, (W / 2, y - 30), f'{M["r0_years"]:.1f} years', font(20, True), mix(BG, GOLD, j), 'ms', maxw=300)
    v = ramp(t, e['invented']); text(d, (W / 2, 680), 'our own form  →  paid at every joint', font(28, True), mix(BG, CORAL, v), 'mm')
    return im
def g_bonsai(t):
    e = E['bonsai']; im, d = new()
    m = ramp(t, e['module'], e['module'] + 1.0)
    for i in range(3):   # three copies slide together into one module; once merged only one is drawn
        if m > 0.6 and i != 1: continue
        x = 360 + (1 - m) * (i - 1) * 230; y = 160
        d.rounded_rectangle((x - 110, y - 30, x + 110, y + 30), 8, outline=mix(BG, GREY if m < 0.95 else TEAL, 1), width=2)
        text(d, (x, y), 'get_model_offset()' if m <= 0.6 else 'coordinate_utils.py', font(16, mono=True), mix(BG, GREY if m <= 0.6 else TEAL, 1), 'mm', maxw=210)
    text(d, (360, 230), '3 copies → 1 module', font(18), mix(BG, GREY, ramp(t, 0.3)), 'mm', maxw=400)
    ts = ramp(t, e['test']); chip(d, (360, 290), '+ regression test', TEAL, ts, 17)
    u = ramp(t, e['unit'])
    d.rounded_rectangle((720, 130, 1300, 300), 12, outline=mix(BG, OFFW, u), width=2)
    text(d, (1010, 175), 'IFC file  →  LENGTHUNIT', font(24, True), mix(BG, OFFW, u), 'mm', maxw=560)
    text(d, (1010, 230), 'read once · scale everything once · never guessed', font(18), mix(BG, TEAL, u), 'mm', maxw=560)
    c = ramp(t, e['ceiling']); yc = 400 + 60 * (1 - ramp(t, e['ceiling'], e['ceiling'] + 0.8))
    d.line([(60, yc), (W - 60, yc)], fill=mix(BG, CORAL, c), width=6)
    for k in range(40):
        top = max(yc + 8, 660 - (60 + 7 * k) * (0.3 + 0.7 * ramp(t, 0.5, e['hung'])))
        d.rectangle((80 + k * 30, top, 100 + k * 30, 660), fill=mix(BG, DIM, max(c, 0.6)))
    text(d, (W / 2, yc - 30), f'Blender: more than {M["h16_obj"]:,} objects  →  the viewport hangs', font(22, True), mix(BG, CORAL, ramp(t, e['hung'])), 'mm')
    return im
def g_tao2(t):
    e = E['tao2']; im, d = new()
    q = ['"AI without validation is too unreliable', 'to be of use in any serious application."']
    for i, l in enumerate(q): text(d, (W / 2, 210 + i * 60), l, font(38, it=True), mix(BG, OFFW, ramp(t, 0.3 + i * 0.4)), 'mm')
    text(d, (W / 2, 350), 'Terence Tao, as quoted in Quanta Magazine, 13 Apr 2026', font(20), mix(BG, GREY, ramp(t, e['validation'])), 'mm')
    for i, k in enumerate(['tests', 'logs', 'witnesses']):
        chip(d, (W / 2 - 260 + i * 260, 520), k, TEAL, ramp(t, e[k]), 26)
    text(d, (W / 2, 640), 'it does not see, so it must measure', font(26, True), mix(BG, TEAL, ramp(t, e['answer'])), 'mm')
    return im
HELLROWS = [('H1', 'looking'), ('H3', 'looking'), ('H4', 'looking'), ('H5', 'looking'), ('H6', 'looking'), ('H7', 'looking'), ('H10b', 'looking'),
            ('H11', 'measuring'), ('H12', 'measuring'), ('H13', 'measuring'), ('H14a', 'measuring')]   # = §HELL "found by" (first finder; H8 left out: a crash found it, neither)
def g_close(t):
    e = E['close']; im, d = new()
    a = ramp(t, 0.2)
    text(d, (330, 70), 'found by looking', font(26, True), mix(BG, GOLD, a), 'mm', maxw=500); text(d, (1010, 70), 'found by measuring', font(26, True), mix(BG, TEAL, a), 'mm', maxw=500)
    li = [r for r, k in HELLROWS if k == 'looking']; me = [r for r, k in HELLROWS if k == 'measuring']
    for i, r in enumerate(li):
        y = 130 + i * 52; u = ramp(t, 0.3 + i * 0.12); eye(d, 200, y, 0.55, u, GOLD); text(d, (240, y), D[r].strftime('%-d %b %Y'), font(18), mix(BG, OFFW, u), 'lm', maxw=300)
    for i, r in enumerate(me):
        y = 130 + i * 52; u = ramp(t, 1.0 + i * 0.12); gauge(d, 880, y + 8, 0.6, u); text(d, (920, y), D[r].strftime('%-d %b %Y'), font(18), mix(BG, OFFW, u), 'lm', maxw=300)
    r = ramp(t, e['runway'], e['runway'] + 2.0); biplane(d, 700 + 300 * r, 400 + 150 * r, 0.5, -0.12 * (1 - r), hood=1.0)
    d.line([(820, 560), (1300, 560)], fill=mix(BG, DIM, r), width=3)
    text(d, (W / 2, 640), 'we stopped asking it to look', font(28, True), mix(BG, OFFW, ramp(t, e['look'])), 'mm')
    text(d, (W / 2, 700), 'Next: Part 2  ·  The PWA Jump', font(24, True), mix(BG, CORAL, ramp(t, e['browser'])), 'mm')
    return im

ROADS_SHOWN = {1: set(), 2: {'index', 'spatial', 'instancing', 'boxes', 'shapes'}, 3: {'index', 'spatial', 'instancing', 'boxes', 'shapes', 'started', 'orbited', 'triangle', 'claude'}}
def g_roads(t, stage):
    # one drawing revealed over three cards (v2: one 74 s card broke the 10-30 s tempo); keys of earlier cards draw as already shown
    e0 = E[f'roads{stage}']; im, d = new()
    e = {k: (e0[k] if k in e0 else (-99 if k in ROADS_SHOWN[stage] else 1e9)) for k in ('index', 'spatial', 'instancing', 'boxes', 'shapes', 'started', 'orbited', 'triangle', 'claude', 'today', 'cut')}
    st = 0.2 if stage == 1 else -99
    a0 = ramp(t, e['index'])
    text(d, (W / 2, 40), f'Ifc2Sql (2023): spatial index  —  none  ({M["x1_hits"]} hits for rtree / aabb)', font(18), mix(BG, GREY, a0), 'mm', maxw=900)
    g = ramp(t, st)   # the fork in the road: one trunk, two roads
    d.line([(W / 2, 70), (W / 2, 120)], fill=mix(BG, DIM, g), width=6)
    d.line([(W / 2, 120), (330, 170)], fill=mix(BG, CORAL, g), width=6); d.line([(W / 2, 120), (1014, 170)], fill=mix(BG, GOLD, g), width=6)
    chip(d, (W / 2, 120), f'~{M["x4_mil"]} million objects', OFFW, ramp(t, st + 0.2), 16)
    text(d, (330, 200), 'ours  ·  SQLite + R-tree', font(24, True), mix(BG, CORAL, g), 'mm', maxw=560)
    text(d, (1014, 200), 'Dion  ·  C++ + BVH  →  Bonsai Viewer', font(24, True), mix(BG, GOLD, g), 'mm', maxw=600)
    ours = [('spatial', f'{dmy(D["X2"]).title()}  ·  boxes + R-tree, for clashes'), ('instancing', f'{D["X3a"].strftime("%-d %b")}  ·  GPU instancing → hangs > {M["h16_obj"]:,}'),
            ('boxes', f'{D["X3b"].strftime("%-d %b")}  ·  R-tree: {M["x3_mil"]}M as boxes, < {M["x3_s"]} s'), ('shapes', 'real shapes only when asked')]
    his = [('started', f'{D["X4b"].strftime("%-d %b")}  ·  plan: {M["x4_fps"]} fps up to {M["x4_mil"]}M objects'),
           ('orbited', f'{D["X5"].strftime("%-d %b")}  ·  {M["x5_mil"]}M instances, {M["x5_fps"]:.0f} fps'), ('triangle', 'every triangle drawn'),
           ('triangle', 'desktop app  ·  web build from Jun 2026')]
    for col, rows, cx, c in ((0, ours, 330, CORAL), (1, his, 1014, GOLD)):
        for i, (k, lab) in enumerate(rows):
            u = ramp(t, e[k] + (0.5 if (col == 1 and i == 3) else 0)); y = 256 + i * 56
            d.ellipse((cx - 300, y - 7, cx - 286, y + 7), fill=mix(BG, c, u))
            text(d, (cx - 270, y), lab, font(19, bold=(i == 2 and col == 0) or (i == 1 and col == 1)), mix(BG, OFFW, u), 'lm', maxw=580)
    td = ramp(t, e['today'])   # how the two differ TODAY (historical cards above, red1 2026-12-11)
    text(d, (W / 2, 500), 'today', font(18, True), mix(BG, GREY, td), 'mm', maxw=200)
    text(d, (330, 540), 'one file: model · questions · 4D · 5D · ERP · in a tab', font(18), mix(BG, CORAL, td), 'mm', maxw=600)
    text(d, (1014, 540), 'viewer: every triangle  ·  Bonsai (Blender): 4D · clash', font(18), mix(BG, GOLD, td), 'mm', maxw=620)
    cl = ramp(t, e['claude'])
    chip(d, (W / 2, 610), f'both co-written with Claude  ·  his viewer: {M["x6_c"]} of {M["x6_n"]} commits to 20 Apr', TEAL, cl, 18)
    text(d, (W / 2, 695), 'two sides of the cut', font(34, True), mix(BG, OFFW, ramp(t, e['cut'])), 'mm')
    return im
GFX = {'title': g_title, 'flight': g_flight, 'horizon': g_horizon, 'suggest': g_suggest, 'hell': g_hell, 'unitwar': g_unitwar, 'walk': g_walk, 'turn': g_turn,
       'rosetta': g_rosetta, 'log': g_log, 'seams': g_seams, 'bonsai': g_bonsai, 'roads1': lambda t: g_roads(t, 1), 'roads2': lambda t: g_roads(t, 2), 'roads3': lambda t: g_roads(t, 3), 'tao2': g_tao2, 'close': g_close}
AN = {'title': dict(era=(0, 'era'), solve=(1, 'solve'), see=(1, 'see')),
      'flight': dict(pilot=(0, 'pilot'), hood=(1, 'hood'), minutes=(2, 'minutes'), hands=(4, 'hands')),
      'horizon': dict(sperry=(1, 'Sperry'), horizon=(1, 'horizon'), gyro=(2, 'gyroscope'), tilts=(2, 'tilts'), level=(2, 'level'), diving=(2, 'diving'),
                      banking=(2, 'banking'), pants=(3, 'pants'), fog=(3, 'fog')),
      'suggest': dict(shapes=(0, 'shapes'), hell=(1, 'hell')),
      'hell': dict(big=(1, 'big'), tall=(2, 'tall'), away=(3, 'away'), gaps=(4, 'gaps'), looking=(6, 'looking')),
      'unitwar': dict(big=(0, 'big'), small=(1, 'small'), crashed=(2, 'crashed'), comment=(3, 'comment'), back=(3, 'back'), label=(4, 'label')),
      'walk': dict(wrong=(0, 'wrong'), sign=(0, 'sign'), holding=(1, 'holding')),
      'turn': dict(horizon=(0, 'horizon'), instruments=(0, 'instruments'), check=(1, 'check'), origin=(1, 'origin'), measure=(3, 'measure')),
      'rosetta': dict(apart=(0, 'apart'), together=(0, 'together'), compare=(0, 'compare'), zero=(1, 'zero'), shifted=(2, 'shifted'), invisible=(3, 'invisible')),
      'log': dict(instrument=(0, 'instrument'), zero=(0, 'zero'), twice=(1, 'twice'), showed=(1, 'showed')),
      'seams': dict(seams=(0, 'seams'), assumed=(0, 'assumed'), unit=(1, 'unit'), guessed=(1, 'guessed'), wrong=(1, 'wrong'), june=(2, 'June'), invented=(3, 'invented')),
      'bonsai': dict(module=(0, 'module'), test=(0, 'test'), unit=(1, 'unit'), ceiling=(2, 'ceiling'), hung=(2, 'hung')),
      'roads1': dict(index=(0, 'index'), spatial=(1, 'spatial'), instancing=(2, 'Instancing'), boxes=(2, 'boxes'), shapes=(2, 'shapes')),
      'roads2': dict(started=(1, 'started'), orbited=(1, 'orbited'), triangle=(1, 'triangle'), claude=(2, 'Claude')),
      'roads3': dict(today=(0, 'Today'), cut=(1, 'other')),
      'tao2': dict(validation=(0, 'validation'), answer=(1, 'answer'), tests=(1, 'tests'), logs=(1, 'logs'), witnesses=(1, 'witnesses')),
      'close': dict(runway=(0, 'runway'), look=(1, 'look'), browser=(2, 'browser'))}
def anchors(name):
    k = card_of(name); E[name] = {key: at(k, tu, w) for key, (tu, w) in AN[name].items()}; return k, span(k)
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
