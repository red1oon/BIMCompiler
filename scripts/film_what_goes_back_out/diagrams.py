# ⚠ DO NOT REMOVE — Implementing prompts/FILM_WHAT_GOES_BACK_OUT.md §SCRIPT v2. Animated pictures, PIL frames → H.264, framework copied from
# scripts/film_ai_think/diagrams.py: each picture lasts exactly its card's voice span and every event lands on the WORD the voice says it
# (voice_words.json from voice_asr.py; §DIAG_SYNC heard|ESTIMATED). Every number/date comes from figures (logs/sources.log). Original drawn art only.
# Run AFTER voice.py + voice_asr.py. Usage: python3 diagrams.py [name ...]  → ~/Videos/film_assets/what_goes_back_out/p_*.mp4. Read the § log.
import os, sys, subprocess, tempfile, json, re, math
from figures import M, D, about
from PIL import Image, ImageDraw, ImageFont

A = os.path.expanduser('~/Videos/film_assets/what_goes_back_out/'); os.makedirs(A, exist_ok=True)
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

WORK = os.environ.get('TRAIN_WORK', os.path.expanduser('~/.cache/film_what_goes_back_out_work'))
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
def iso(x, y, z, ox=0, oy=0, s=1.0): return (ox + (x - y) * 0.87 * s, oy + (x + y) * 0.5 * s - z * s)
PROFILE = [(0, 0), (160, 0), (160, 60), (90, 60), (90, 150), (0, 150)]   # an L-shaped outline, a drawing only (no dimensions claimed)
def prism(d, ox, oy, h, col, a, tri=False, s=1.0):
    bot = [iso(x, y, 0, ox, oy, s) for x, y in PROFILE]; top = [iso(x, y, h, ox, oy, s) for x, y in PROFILE]; c = mix(BG, col, a)
    for i in range(len(PROFILE)):
        j = (i + 1) % len(PROFILE); quad = [bot[i], bot[j], top[j], top[i]]
        d.polygon(quad, fill=mix(BG, PANEL, a), outline=c)
        if tri: d.line([bot[i], top[j]], fill=c, width=1)
    d.polygon(top, fill=mix(BG, PANEL, a), outline=c)
    if tri:
        for k in range(1, len(top) - 1): d.line([top[0], top[k]], fill=c, width=1)
    return bot, top

def g_title(t):
    e = E['title']; im, d = new()
    for i, (lab, k) in enumerate((('ERP', 'erp'), ('Viewer', 'viewer'), ('Modeller', 'now'))):
        a = ramp(t, e[k] - 0.2); col = CORAL if i == 2 else TEAL
        box(d, (172 + i * 340, 230, 492 + i * 340, 400), lab, col, a, 34)
    ak = ramp(t, e['erp'] - 0.6); d.rounded_rectangle((172, 440, 1172, 500), 10, fill=mix(BG, PANEL, ak), outline=mix(BG, GREY, ak), width=2)
    text(d, (W / 2, 470), 'one kernel  ·  one signed log', font(22, True), mix(BG, OFFW, ak), 'mm')
    h = ramp(t, e['hardest'])
    d.rounded_rectangle((852 - 6, 224 - 6, 1172 + 6, 406 + 6), 14, outline=mix(BG, CORAL, h), width=4)
    text(d, (1012, 560), 'the hardest part', font(28, it=True), mix(BG, CORAL, h), 'mm')
    return im
def g_strategy(t):
    e = E['strategy']; im, d = new()
    a = ramp(t, e['decided'])
    box(d, (60, 230, 360, 420), 'Revit · ArchiCAD', OFFW, a, 24, sub='fine design stays there')
    arrow(d, (370, 325), (520, 325), GREY, ramp(t, e['bring'], e['bring'] + 0.8)); text(d, (445, 295), 'in', font(18, True), mix(BG, GREY, ramp(t, e['bring'])), 'mm')
    b = ramp(t, e['assemble'] - 0.3); drum(d, 672, 330, 260, 150, TEAL, b, 'assemble', 26)
    arrow(d, (820, 325), (970, 325), GREY, ramp(t, e['hand'], e['hand'] + 0.8)); text(d, (895, 295), 'out', font(18, True), mix(BG, GREY, ramp(t, e['hand'])), 'mm')
    box(d, (980, 230, 1290, 420), 'hand off', CORAL, ramp(t, e['hand']), 28, sub='IFC, to everyone downstream')
    text(d, (W / 2, 560), 'We take any object, and mould it further.', font(30, it=True), mix(BG, OFFW, ramp(t, e['object'])), 'mm')
    return im
def g_learned(t):
    e = E['learned']; im, d = new()
    d.line([(120, 250), (1224, 250)], fill=mix(BG, DIM, ramp(t, 0, 0.6)), width=4)
    for x, hhmm, lab, sub, k, col in ((300, D['L1'].strftime('%H:%M'), 'OpenCascade', 'solid kernel, compiled for the browser (occt-wasm)', 'cascade', TEAL),
                                      (1000, D['L2'].strftime('%H:%M'), 'FreeCAD planegcs', 'sketch solver (LGPL)', 'solver', GOLD)):
        a = ramp(t, e[k] - 0.3); d.ellipse((x - 12, 238, x + 12, 262), fill=mix(BG, col, a))
        text(d, (x, 205), hhmm, font(26, True, mono=True), mix(BG, OFFW, a), 'mm')
        box(d, (x - 230, 290, x + 230, 400), lab, col, a, 28, sub=sub)
    m = ramp(t, e['minutes'] - 0.2); d.line([(312, 165), (988, 165)], fill=mix(BG, CORAL, m), width=2)
    text(d, (650, 140), f'{about(M["l_minutes"])} minutes', font(22, True), mix(BG, CORAL, m), 'mm')
    r = ramp(t, e['rules']); text(d, (W / 2, 470), 'its own rules', font(24, True), mix(BG, GREY, r), 'mm')
    for i, (s_, k) in enumerate((('write a geometry kernel', 'kernel'), ('lift code whose licence would bind us (AGPL)', 'bind'))):
        u = ramp(t, e[k]); check(d, (360, 530 + i * 60), 'no', u); text(d, (390, 530 + i * 60), s_, font(24), mix(BG, OFFW, u), 'lm', maxw=850)
    return im
def g_gridengine(t):
    e = E['gridengine']; im, d = new()
    a = ramp(t, e['grid'] - 0.3)
    box(d, (90, 240, 450, 420), 'the Viewer', TEAL, a, 30, sub='Grid Kinematics engine')
    box(d, (894, 240, 1254, 420), 'the Modeller', CORAL, ramp(t, e['viewer']), 30, sub='bonsai_gridmove.js adapter')
    u = ramp(t, e['viewer'], e['viewer'] + 1.4); arrow(d, (460, 330), (884, 330), GOLD, u, 4)
    chip(d, (672, 200), 'a pure function: drag → move / stretch', GOLD, ramp(t, e['viewer']), 18)
    d.ellipse((460 + 424 * u - 9, 321, 460 + 424 * u + 9, 339), fill=mix(BG, GOLD, ramp(t, e['viewer'])))
    text(d, (W / 2, 560), "learning from yesterday's self", font(32, it=True), mix(BG, OFFW, ramp(t, e['yesterday'])), 'mm')
    return im
def g_alien(t):
    e = E['alien']; im, d = new()
    n = M['a1_files']; cols = 14; u = ramp(t, e['files'] - 0.4, e['files'] + 1.6)
    for i in range(n):
        if i / n > u: break
        cx, cy = 80 + (i % cols) * 50, 90 + (i // cols) * 56
        d.rectangle((cx, cy, cx + 40, cy + 46), fill=PANEL, outline=mix(BG, GREY, 0.8), width=1)
        for k in range(4): d.line([(cx + 6, cy + 9 + k * 9), (cx + 6 + (17 + (i * 7 + k * 5) % 17), cy + 9 + k * 9)], fill=DIM, width=2)
    text(d, (420, 520), f'{n} files  ·  {M["a1_lines"]:,} lines', font(26, True), mix(BG, OFFW, ramp(t, e['lines'])), 'mm')
    g = ramp(t, e['engine'] - 0.3); d.rounded_rectangle((850, 110, 1260, 430), 14, fill=mix(BG, PANEL, g), outline=mix(BG, TEAL, g), width=3)
    text(d, (1055, 240), 'occt-wasm', font(34, True, mono=True), mix(BG, TEAL, g), 'mm'); text(d, (1055, 300), f'{M["a1_mb"]:.1f} MB engine', font(24), mix(BG, OFFW, g), 'mm')
    th = ramp(t, e['thread'] - 0.2, e['thread'] + 2.0)
    if th > 0:
        pts = [(60 + 1200 * k / 80, 330 + 120 * math.sin(k / 6.0)) for k in range(int(81 * th))]
        if len(pts) > 1: d.line(pts, fill=CORAL, width=3)
    text(d, (420, 590), 'I did not write them', font(22, it=True), mix(BG, GREY, ramp(t, e['write'])), 'mm')
    for i, lab in enumerate(('census', 'witness', 'red control', 'log')):
        gauge(d, 850 + i * 125, 610, 44, 0.3 + 0.17 * i, TEAL, ramp(t, e['instruments'] + 0.1 * i), lab)
    return im
def g_drag(t):
    e = E['drag']; im, d = new()
    a = ramp(t, 0, 0.6); mv = ramp(t, e['drag'], e['drag'] + 1.2) * 110
    xs = [200, 420, 640]; gx = 420 + mv
    for x in (200, 640): d.line([(x, 90), (x, 520)], fill=mix(BG, DIM, a), width=2)
    d.line([(gx, 90), (gx, 520)], fill=mix(BG, CORAL, a), width=3); chip(d, (gx, 70), 'B', CORAL, a, 16)
    for x, lab in ((200, 'A'), (640, 'C')): chip(d, (x, 70), lab, GREY, a, 16)
    for y in (160, 300, 440):   # walls spanning A–B stretch, B–C stretch the other way, walls on B translate
        d.rectangle((200, y - 8, gx, y + 8), fill=mix(BG, TEAL, a * 0.8)); d.rectangle((gx, y + 40, 640, y + 56), fill=mix(BG, GOLD, a * 0.7))
    d.rectangle((gx - 8, 150, gx + 8, 460), fill=mix(BG, OFFW, a * 0.9))
    s = ramp(t, e['stretch']); text(d, (420, 580), 'walls on B move · walls from B stretch', font(20), mix(BG, OFFW, s), 'mm', maxw=560)
    el = ramp(t, e['elements']); text(d, (980, 180), f'~{M["m1_n"]} elements', font(34, True), mix(BG, OFFW, el), 'mm')
    sg = ramp(t, e['signed']); d.rounded_rectangle((760, 250, 1220, 330), 10, fill=mix(BG, PANEL, sg), outline=mix(BG, CORAL, sg), width=2)
    text(d, (990, 290), 'GEOM_GRID_MOVE  ·  1 signed row', font(22, True, mono=True), mix(BG, CORAL, sg), 'mm', maxw=440)
    for i, (lab, k) in enumerate((('undo', 'undo'), ('replay', 'replay'), ('tamper check', 'tamper'))): chip(d, (840 + i * 150, 400), lab, TEAL, ramp(t, e[k]), 18)
    return im
def g_door(t):
    e = E['door']; im, d = new()
    a = ramp(t, 0, 0.6); w1 = ramp(t, e['wall'], e['wall'] + 1.0) * 160; s1 = ramp(t, e['slide'], e['slide'] + 1.0) * 220
    wx = 260 + w1
    d.rectangle((wx, 300, wx + 700, 340), fill=mix(BG, TEAL, a))
    dx = wx + 150 + s1; d.rectangle((dx, 280, dx + 90, 360), fill=mix(BG, CORAL, a)); d.arc((dx, 250, dx + 180, 430), 180, 270, fill=mix(BG, CORAL, a), width=2)
    text(d, (W / 2, 160), 'the wall moves → its door rides with it', font(26, True), mix(BG, OFFW, ramp(t, e['ride'])), 'mm')
    text(d, (W / 2, 500), 'the door slides → the wall stays put', font(26, True), mix(BG, GOLD, ramp(t, e['put'] - 0.4)), 'mm')
    text(d, (W / 2, 600), 'a host drags its fillings; a filling does not drag its host', font(20, it=True), mix(BG, GREY, ramp(t, e['put'])), 'mm')
    return im
def g_drawn(t):
    e = E['drawn']; im, d = new()
    a = ramp(t, e['outline'] - 0.4); hgt = ramp(t, e['far'] - 0.6, e['far'] + 0.6) * 150
    bot = [iso(x, y, 0, 360, 280) for x, y in PROFILE]; d.polygon(bot, outline=mix(BG, GOLD, a), fill=mix(BG, PANEL, a * 0.5))
    if hgt > 2: prism(d, 360, 280, hgt, TEAL, 1.0)
    d.line([(560, 360), (560, 360 - hgt)], fill=mix(BG, CORAL, a), width=3); text(d, (580, 360 - hgt / 2), 'depth', font(20, True), mix(BG, CORAL, ramp(t, e['far'])), 'lm')
    r = ramp(t, e['recipe']); d.rounded_rectangle((760, 150, 1270, 400), 12, fill=mix(BG, PANEL, r), outline=mix(BG, TEAL, r), width=2)
    text(d, (1015, 200), 'the recipe', font(26, True), mix(BG, TEAL, r), 'mm')
    for i, s_ in enumerate(('IfcExtrudedAreaSolid', '  profile  (this outline)', '  depth    (this far)')): text(d, (790, 250 + i * 42), s_, font(21, mono=True), mix(BG, OFFW, r), 'lm', maxw=470)
    text(d, (1015, 480), 'another tool gets the dimensions', font(22, True), mix(BG, OFFW, ramp(t, e['dimensions'])), 'mm', maxw=520)
    text(d, (1015, 520), 'not just the look', font(22, it=True), mix(BG, GREY, ramp(t, e['look'])), 'mm')
    return im
def g_opened(t):
    e = E['opened']; im, d = new()
    a = ramp(t, e['triangles'] - 0.5); prism(d, 360, 280, 150, GOLD, a, tri=True)
    text(d, (360, 600), 'IfcTriangulatedFaceSet', font(22, True, mono=True), mix(BG, GOLD, ramp(t, e['triangles'])), 'mm')
    m = ramp(t, e['measure']); chip(d, (360, 650), 'looks the same · measurable', TEAL, m, 17)
    r = 1 - 0.75 * ramp(t, e['dropped'], e['dropped'] + 0.8); x0 = 780
    d.rounded_rectangle((x0, 150, 1270, 330), 12, fill=mix(BG, PANEL, r), outline=mix(BG, TEAL, r), width=2)
    text(d, ((x0 + 1270) / 2, 200), 'the recipe from their file', font(24, True), mix(BG, TEAL, r), 'mm', maxw=470)
    text(d, ((x0 + 1270) / 2, 260), 'profile · depth · parameters', font(20, mono=True), mix(BG, OFFW, r), 'mm', maxw=470)
    dr = ramp(t, e['dropped']); d.line([(x0 + 20, 320), (1250, 160)], fill=mix(BG, RED, dr), width=4)
    text(d, ((x0 + 1270) / 2, 370), 'dropped when we read it in', font(20, it=True), mix(BG, RED, dr), 'mm', maxw=470)
    g = ramp(t, e['back']); arrow(d, (1100, 460), (880, 460), GREY, g); text(d, (990, 500), 'triangles → recipe?', font(22, True), mix(BG, OFFW, g), 'mm')
    gu = ramp(t, e['guessing']); check(d, (900, 560), 'no', gu); text(d, (930, 560), 'only by guessing, and we do not guess', font(20), mix(BG, OFFW, gu), 'lm', maxw=420)
    return im
def g_road(t):
    e = E['road']; im, d = new()
    a = ramp(t, e['design'] - 0.4)
    box(d, (80, 120, 640, 210), f'Ifc2Sql  ·  Dion Moult, {D["E3_YEAR"]}', GOLD, a, 26)
    for i, k in enumerate(('IfcWall', 'IfcDoor', 'IfcSlab', 'IfcSpace', '…')):
        u = ramp(t, e['table'] + 0.12 * i); d.rectangle((100 + i * 106, 240, 190 + i * 106, 330), outline=mix(BG, GOLD, u), width=2); text(d, (145 + i * 106, 285), k, font(15, mono=True), mix(BG, OFFW, u), 'mm', maxw=86)
    text(d, (360, 360), 'one table per kind of thing: the whole IFC', font(19), mix(BG, OFFW, ramp(t, e['table'])), 'mm', maxw=560)
    s = ramp(t, e['shapes']); d.rectangle((100, 400, 620, 450), outline=mix(BG, TEAL, s), width=2); text(d, (360, 425), '+ shapes, added on top', font(19, True), mix(BG, TEAL, s), 'mm')
    b = ramp(t, e['browser'] - 0.3)
    box(d, (704, 120, 1264, 210), 'ours  ·  viewer-first', CORAL, b, 26)
    for i, k in enumerate(('what', 'where', 'shape (triangles)')): chip(d, (800 + i * 170 + (30 if i == 2 else 0), 285), k, CORAL, b, 17)
    text(d, (984, 360), 'built to view fast in a browser', font(19), mix(BG, OFFW, b), 'mm', maxw=560)
    sd = ramp(t, e['sides']); c_ = mix(BG, GREY, sd)   # a balance: one beam, two pans, level
    d.polygon([(672, 500), (652, 560), (692, 560)], outline=c_, width=3); d.line([(440, 500), (904, 500)], fill=c_, width=3)
    for x_, col_ in ((440, GOLD), (904, CORAL)): d.line([(x_, 500), (x_, 560)], fill=c_, width=2); d.arc((x_ - 60, 520, x_ + 60, 600), 0, 180, fill=mix(BG, col_, sd), width=3)
    text(d, (W / 2, 670), 'two sides of the same trade', font(24, it=True), mix(BG, OFFW, sd), 'mm')
    return im
def g_order(t):
    e = E['order']; im, d = new()
    a = ramp(t, e['order'] - 0.4); d.rounded_rectangle((200, 80, 1144, 470), 14, fill=mix(BG, PANEL, a), outline=mix(BG, OFFW, a), width=2)
    text(d, (240, 130), 'WORK ORDER  §EXPORT-SHAPE', font(26, True, mono=True), mix(BG, CORAL, a), 'lm', maxw=860)
    for i, (s_, k) in enumerate((('keep each element\'s source shape when it is read in', 'shape'), ('write it back for elements nobody edited', 'untouched'))):
        text(d, (260, 200 + i * 50), '· ' + s_, font(23), mix(BG, OFFW, ramp(t, e[k] - 0.3)), 'lm', maxw=860)
    steps = (('spec', 'yes', 'order'), ('red control first', 'no', 'red'), ('code', 'no', 'code'))
    for i, (lab, kind, k) in enumerate(steps):
        u = ramp(t, e[k]); x = 280 + i * 290
        if lab == 'red control first': d.ellipse((x - 14, 336, x + 14, 364), fill=mix(BG, RED, u))
        else: check(d, (x, 350), kind if lab == 'spec' else 'no', u)
        text(d, (x + 26, 350), lab, font(22, True), mix(BG, OFFW, u), 'lm', maxw=250)
    st = ramp(t, e['code']); text(d, (W / 2, 560), f'status on {M["date"]}:  {M["e4_status"]}', font(24, True), mix(BG, GOLD, st), 'mm')
    return im
def g_theory(t):
    e = E['theory']; im, d = new()
    rows = (('geometry', 'OpenCascade', 'yes', 'engine'), ('input constraints', 'planegcs, 2D sketches only', 'part', 'solver'),
            ('relationships', 'door rides wall, grid stretch · no wall joins', 'part', 'relations'), ('types', 'arrays share a type · no family editor', 'part', 'families'),
            ('documentation', 'partial · no full drawings', 'part', 'drawings'))
    a = ramp(t, e['regenerated'] - 0.3)
    text(d, (90, 90), 'layer', font(20, True), mix(BG, GREY, a)); text(d, (370, 90), 'ours', font(20, True), mix(BG, GREY, a)); text(d, (1160, 90), 'Revit', font(20, True), mix(BG, GREY, a), 'ma')
    for i, (lay, ours, kind, k) in enumerate(rows):
        y = 150 + i * 82; u = ramp(t, e[k]); v = ramp(t, e['regenerated'] + 0.15 * i)
        d.rounded_rectangle((80, y - 30, 1260, y + 34), 8, fill=mix(BG, PANEL, max(u, v) * 0.8))
        text(d, (100, y), lay, font(22, True), mix(BG, OFFW, v), 'lm', maxw=250); check(d, (1160, y), 'yes', v)
        check(d, (350, y), kind, u); text(d, (380, y), ours, font(20), mix(BG, OFFW, u), 'lm', maxw=640)
    text(d, (W / 2, 610), 'the gap is breadth, not the idea', font(28, it=True), mix(BG, CORAL, ramp(t, e['breadth'])), 'mm')
    text(d, (W / 2, 660), 'Revit has Regen: parameters and rules, regenerated', font(18), mix(BG, GREY, ramp(t, e['regenerated'])), 'mm')
    return im
def g_others(t):
    e = E['others']; im, d = new()
    a = ramp(t, e['december'] - 0.3)
    box(d, (80, 110, 640, 200), 'That Open Platform', TEAL, a, 28, sub=f'That Open Company  ·  {D["P1"].strftime("%-d %b %Y")}')
    for i, (lab, k, col) in enumerate((('open-source kits', 'kits', TEAL), ('"accelerated with AI coding"', 'coding', GOLD), ('platform: paid service', 'paid', CORAL))):
        chip(d, (360, 250 + i * 54), lab, col, ramp(t, e[k]), 18)
    c = ramp(t, e['chili'] - 0.3)
    box(d, (704, 110, 1264, 200), 'Chili3D', GOLD, c, 28, sub='open source (AGPL) browser CAD')
    for i, (lab, k) in enumerate((('OpenCascade, like ours', 'chili'), ('alpha', 'alpha'))): chip(d, (984, 250 + i * 54), lab, GOLD, ramp(t, e[k]), 18)
    q = ramp(t, e['ready']); text(d, (W / 2, 450), 'ready to replace Revit?', font(30, True), mix(BG, OFFW, q), 'mm')
    m = ramp(t, e['magazine']); text(d, (W / 2, 530), '"…something the industry will have to establish for itself."', font(22, it=True), mix(BG, OFFW, m), 'mm')
    text(d, (W / 2, 568), 'AEC Magazine, on That Open Platform', font(16), mix(BG, GREY, m), 'mm')
    chip(d, (W / 2, 640), 'that goes for us too', CORAL, ramp(t, e['too']), 20)
    return im
def g_opendoor(t):
    e = E['opendoor']; im, d = new()
    a = ramp(t, 0, 0.8); o = ramp(t, e['open'] - 0.3, e['open'] + 1.2)
    d.rectangle((520, 110, 824, 560), outline=mix(BG, OFFW, a), width=4)
    if o > 0: d.polygon([(524, 114), (824, 114), (824, 556), (524, 556)], fill=mix(BG, GOLD, 0.35 * o))
    lw = 300 * (1 - 0.55 * o); d.polygon([(524, 114), (524 + lw, 114 + 30 * o), (524 + lw, 556 - 30 * o), (524, 556)], fill=mix(BG, PANEL, a), outline=mix(BG, GREY, a))
    text(d, (W / 2, 620), 'the Grail not reached  ·  the door left open', font(24, it=True), mix(BG, OFFW, ramp(t, e['chase'])), 'mm')
    for i, (lab, k) in enumerate((('AI as the builder', 'builder'), ('the free software world', 'software'), ('together', 'together'))):
        chip(d, (250 + i * 420, 680), lab, CORAL, ramp(t, e[k]), 18)
    return im
def g_close(t):
    e = E['close']; im, d = new()
    for i, (lab, k) in enumerate((('learned from others', 'learned'), ('read by its instruments', 'instruments'), ('out as good as in', 'came'))):
        u = ramp(t, e[k] - 0.2); text(d, (W / 2, 170 + i * 90), lab, font(34, True), mix(BG, (OFFW, TEAL, CORAL)[i], u), 'mm')
    for i, lab in enumerate(('census', 'witness', 'red control', 'log')): gauge(d, 432 + i * 160, 560, 50, 0.3 + 0.17 * i, TEAL, ramp(t, e['instruments'] + 0.1 * i), lab)
    return im

GFX = {k: globals()['g_' + k] for k in ('title', 'strategy', 'learned', 'gridengine', 'alien', 'drag', 'door', 'drawn', 'opened', 'road', 'order', 'theory', 'others', 'opendoor', 'close')}
AN = {'title': dict(erp=(0, 'ERP'), viewer=(0, 'viewer'), now=(0, 'now'), hardest=(0, 'hardest')),
      'strategy': dict(decided=(0, 'decided'), bring=(0, 'bring'), assemble=(0, 'assemble'), hand=(0, 'hand'), object=(1, 'object')),
      'learned': dict(cascade=(0, 'Cascade'), solver=(0, 'Solver'), minutes=(0, 'minutes'), rules=(1, 'rules'), kernel=(1, 'kernel'), bind=(1, 'bind')),
      'gridengine': dict(grid=(0, 'grid'), viewer=(0, 'viewer'), yesterday=(2, "yesterday's")),
      'alien': dict(files=(0, 'files'), lines=(0, 'lines'), engine=(0, 'engine'), write=(0, 'write'), thread=(1, 'thread'), instruments=(3, 'instruments')),
      'drag': dict(drag=(0, 'Drag'), stretch=(0, 'stretch'), elements=(0, 'elements'), signed=(0, 'signed'), undo=(1, 'Undo'), replay=(1, 'replay'), tamper=(1, 'tamper')),
      'door': dict(wall=(0, 'wall'), ride=(0, 'ride'), slide=(0, 'Slide'), put=(0, 'put')),
      'drawn': dict(recipe=(0, 'recipe'), outline=(0, 'outline'), far=(0, 'far'), dimensions=(0, 'dimensions'), look=(0, 'look')),
      'opened': dict(triangles=(0, 'triangles'), measure=(0, 'measure'), dropped=(1, 'dropped'), back=(2, 'back'), guessing=(3, 'guessing')),
      'road': dict(design=(0, 'design'), table=(0, 'table'), shapes=(0, 'shapes'), browser=(1, 'browser'), sides=(1, 'sides')),
      'order': dict(order=(0, 'order'), shape=(0, 'shape'), untouched=(0, 'untouched'), red=(1, 'red'), code=(2, 'code')),
      'theory': dict(regenerated=(1, 'regenerated'), engine=(2, 'engine'), solver=(2, 'solver'), relations=(2, 'relations'), families=(2, 'families'), drawings=(2, 'drawings'), breadth=(3, 'breadth')),
      'others': dict(december=(0, 'December'), kits=(0, 'kits'), coding=(0, 'coding'), paid=(0, 'paid'), chili=(1, 'Chili'), alpha=(1, 'alpha'), ready=(2, 'ready'),
                     magazine=(3, 'magazine'), too=(3, 'too')),
      'opendoor': dict(chase=(0, 'chase'), open=(0, 'open'), builder=(1, 'builder'), software=(1, 'software'), together=(1, 'together')),
      'close': dict(learned=(0, 'learned'), instruments=(0, 'instruments'), came=(1, 'came'))}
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
