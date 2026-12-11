# ⚠ DO NOT REMOVE — Implementing prompts/FILM_UNDER_THE_HOOD.md §SCRIPT v1. Animated pictures, PIL frames → H.264, framework copied from
# scripts/film_ai_think/diagrams.py: each picture lasts exactly its card's voice span and every event lands on the WORD the voice says it
# (voice_words.json from voice_asr.py; §DIAG_SYNC heard|ESTIMATED). Every number/date comes from figures (logs/sources.log). Original drawn art only.
# Run AFTER voice.py + voice_asr.py. Usage: python3 diagrams.py [name ...]  → ~/Videos/film_assets/under_the_hood/p_*.mp4. Read the § log.
import os, sys, subprocess, tempfile, json, re, math
from figures import M, D
from PIL import Image, ImageDraw, ImageFont

A = os.path.expanduser('~/Videos/film_assets/under_the_hood/'); os.makedirs(A, exist_ok=True)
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

WORK = os.environ.get('TRAIN_WORK', os.path.expanduser('~/.cache/film_under_the_hood_work'))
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
def g_title(t):
    e = E['title']; im, d = new()
    text(d, (W / 2, 210), 'How Does AI Think?', font(70, True), mix(BG, OFFW, ramp(t, 0.1, 0.9)), 'mm')
    text(d, (W / 2, 300), 'Part 2  ·  Under the Hood', font(36), mix(BG, CORAL, ramp(t, 0.5, 1.2)), 'mm')
    text(d, (W / 2, 370), 'how it builds faster than we can read', font(24, it=True), mix(BG, GREY, ramp(t, e['faster'])), 'mm')
    for i, (lab, v) in enumerate((('census', 0.3), ('scale', 0.55), ('witness', 0.8), ('red control', 0.2), ('log', 0.65))):
        gauge(d, 352 + i * 160, 520, 54, v * ramp(t, e['instruments'] + 0.1 * i, e['instruments'] + 0.1 * i + 1.0), TEAL, ramp(t, e['instruments'] + 0.1 * i), lab)
    text(d, (W / 2, 660), 'part one: it cannot see, so it must measure', font(20), mix(BG, GREY, ramp(t, e['measure']) * (1 - ramp(t, e['instruments']))), 'mm')
    return im
def g_leave(t):
    e = E['leave']; im, d = new()
    drum(d, 180, 260, 170, 120, TEAL, ramp(t, 0.2), 'SQLite', 22)
    text(d, (180, 360), 'where it is stored', font(17), mix(BG, GREY, ramp(t, e['stored'])), 'mm')
    arrow(d, (290, 260), (430, 260), GREY, ramp(t, e['stored'], e['stored'] + 0.8))
    box(d, (440, 120, 1260, 520), '', OFFW, ramp(t, e['stored']), fill=PANEL)
    text(d, (460, 140), 'Blender: one object per element', font(20, True), mix(BG, OFFW, ramp(t, e['object'])), maxw=760)
    n = int(560 * ramp(t, e['object'], e['hung']))
    for i in range(n):
        x = 465 + (i % 35) * 22; y = 185 + (i // 35) * 20
        d.rectangle((x, y, x + 14, y + 12), outline=mix(BG, CORAL if t > e['hung'] else GOLD, 0.8), width=1)
    text(d, (W / 2, 590), f'{M["b1_obj"]:,} objects  ·  {M["b1_min"]} minutes to load  ({D["B1"].strftime("%-d %b %Y")})', font(24, True), mix(BG, GOLD, ramp(t, e['minutes'])), 'mm')
    text(d, (W / 2, 650), f'more than {M["b2_obj"]:,} objects  →  the viewport hangs  ({D["B2"].strftime("%-d %b %Y")})', font(24, True), mix(BG, CORAL, ramp(t, e['hung'])), 'mm')
    return im
def g_wayout(t):
    e = E['wayout']; im, d = new()
    box(d, (980, 200, 1250, 420), 'graphics card', TEAL, ramp(t, e['card'] - 0.4), pt=22, sub='boxes drawn directly')
    k = ramp(t, e['boxes'], e['card'] + 1.5)
    for i in range(240):
        u = (i / 240 + t * 0.15) % 1.0
        x = 90 + (i % 20) * 38 + 120 * ramp(t, e['card']) * u; y = 150 + (i // 20) * 34
        if i / 240 < k: d.rectangle((x, y, x + 24, y + 20), outline=mix(BG, GOLD, 0.85), width=1)
    arrow(d, (870, 310), (970, 310), TEAL, ramp(t, e['card']))
    text(d, (W / 2, 590), f'{M["b3_mil"]} million elements as boxes  ·  < {M["b3_s"]} s  ·  real shapes only when asked', font(24, True), mix(BG, OFFW, ramp(t, e['boxes'])), 'mm')
    chip(d, (W / 2, 650), 'zero Blender objects', TEAL, ramp(t, e['all']), 22)
    text(d, (W / 2, 710), 'nothing tied us to Blender', font(22, it=True), mix(BG, GREY, ramp(t, e['tied'])), 'mm')
    return im
def g_jump(t):
    e = E['jump']; im, d = new()
    a = ramp(t, e['page'] - 0.3)
    d.rounded_rectangle((180, 90, 1164, 560), 14, outline=mix(BG, OFFW, a), width=3)
    d.line([(180, 135), (1164, 135)], fill=mix(BG, OFFW, a), width=2)
    for i in range(3): d.ellipse((200 + i * 26, 104, 216 + i * 26, 120), fill=mix(BG, GREY, a))
    text(d, (300, 112), 'one web page', font(18, True), mix(BG, OFFW, a), 'lm', maxw=400)
    drum(d, 400, 330, 220, 150, TEAL, ramp(t, e['files']), 'model.db', 20); drum(d, 700, 330, 220, 150, TEAL, ramp(t, e['files'] + 0.3), 'library.db', 20)
    box(d, (880, 250, 1120, 410), 'SQLite', GOLD, ramp(t, e['compiled']), pt=26, sub='compiled to WebAssembly')
    text(d, (W / 2, 500), 'a database inside a web page', font(24, True), mix(BG, OFFW, ramp(t, e['inside'])), 'mm')
    for i, lab in enumerate(('install', 'server')):
        u = ramp(t, e['server'] - 0.6 + 0.5 * i); x = 520 + i * 300
        text(d, (x, 640), lab, font(28, True), mix(BG, GREY, u), 'mm'); d.line([(x - 70, 640), (x + 70, 640)], fill=mix(BG, CORAL, u), width=4)
    text(d, (W / 2, 710), f'{D["H16"].strftime("%-d %b %Y")}  ·  "Two DBs. One browser. Zero install."', font(18), mix(BG, GREY, ramp(t, e['server'])), 'mm')
    return im
def g_sw(t):
    e = E['sw']; im, d = new()
    box(d, (60, 230, 280, 380), 'the page', OFFW, ramp(t, 0.2), pt=22)
    box(d, (420, 230, 680, 380), 'service worker', TEAL, ramp(t, e['worker']), pt=22, sub='kept between visits')
    arrow(d, (285, 305), (415, 305), GREY, ramp(t, e['worker']))
    tg = [('network', 'code: fresh', e['fresh'], 120), ('cache', 'heavy files', e['cache'], 305), ("browser's database", 'the building', e['database'], 490)]
    for lab, sub, tt, y in tg:
        box(d, (860, y - 60, 1170, y + 60), lab, GOLD, ramp(t, tt), pt=20, sub=sub)
        arrow(d, (685, 305), (855, y), GOLD, ramp(t, tt))
    chip(d, (250, 470), 'install from a link', TEAL, ramp(t, e['install']), 19); chip(d, (520, 470), 'open offline', TEAL, ramp(t, e['offline']), 19)
    text(d, (W / 2, 600), f"CACHE_VERSION = 'v{M['s2_ver']}'", font(30, True, mono=True), mix(BG, OFFW, ramp(t, e['version'])), 'mm')
    text(d, (W / 2, 670), 'forget to raise it  →  an installed copy serves old code', font(22), mix(BG, CORAL, ramp(t, e['forget'])), 'mm')
    return im
def g_phone(t):
    e = E['phone']; im, d = new()
    text(d, (60, 60), 'viewer/modules.json', font(20, True, mono=True), mix(BG, OFFW, ramp(t, e['rule'])), maxw=500)
    rows = 24; off = round(rows * M['s3_off'] / M['s3_total'])   # the flagged share of the real module list (sources §S_S3_TOTAL)
    for i in range(rows):
        y = 100 + i * 20; flag = (i * 7) % rows < off; u = ramp(t, e['modules'] + 0.04 * i) if flag else 0
        d.rectangle((60, y, 500, y + 14), fill=mix(BG, DIM, ramp(t, e['rule'])))
        text(d, (66, y + 7), '"phone": false' if u > 0.5 else '', font(11, True, mono=True), mix(BG, BG, 1), 'lm', maxw=200)
        if u: d.rectangle((60, y, 60 + 440 * u, y + 14), fill=mix(BG, CORAL, 0.85))
    chip(d, (280, 600), f'{M["s3_off"]} of {M["s3_total"]} modules  "phone": false', CORAL, ramp(t, e['modules']), 18)
    box(d, (600, 100, 900, 200), 'census', TEAL, ramp(t, e['census']), sub='what a phone loads')
    box(d, (960, 100, 1260, 200), 'scale', TEAL, ramp(t, e['scale']), sub='the bytes it weighs')
    a, b = MB(M['s4_a']), MB(M['s4_b']); g = ramp(t, e['group'], e['megabytes'] + 0.5)
    text(d, (600, 300), 'phone start-up scripts', font(20, True), mix(BG, OFFW, ramp(t, e['group'])), maxw=660)
    bar(d, 600, 330, 660, (a - (a - b) * g) / a, 40, GOLD, ramp(t, e['group']))
    text(d, (600, 410), f'{M["s4_a"]} MB', font(22, True), mix(BG, GREY, ramp(t, e['group'])), maxw=200)
    text(d, (1260, 410), f'→ {M["s4_b"]} MB', font(26, True), mix(BG, TEAL, ramp(t, e['megabytes'])), 'ra', maxw=300)
    text(d, (930, 500), 'group by group', font(20, it=True), mix(BG, GREY, ramp(t, e['group'])), 'mm')
    return im
def g_lazy(t):
    e = E['lazy']; im, d = new()
    text(d, (W / 2, 80), 'APP.lazy(name)  —  one loader', font(30, True, mono=True), mix(BG, OFFW, ramp(t, e['loader'])), 'mm')
    d.rectangle((300, 140, 1044, 184), fill=mix(BG, DIM, ramp(t, e['loader'])))
    for x, h in ((320, 'row'), (560, 'files'), (860, 'loads when')): text(d, (x, 162), h, font(17, True), mix(BG, GREY, ramp(t, e['loader'])), 'lm', maxw=220)
    u = ramp(t, e['editor'])
    d.rectangle((300, 188, 1044, 232), outline=mix(BG, TEAL, u), width=2)
    for x, s_ in ((320, M['s5_rows'][0]), (560, 'Alt+C path editor'), (860, 'first opened')): text(d, (x, 210), s_, font(19, mono=(x == 320)), mix(BG, OFFW, u), 'lm', maxw=280)
    for i, name in enumerate(M['s5_rows'][1:]):   # every later row, by its real name (sources §S_S5_ROWS)
        x = 300 + (i % 5) * 150; y = 270 + (i // 5) * 44; v = ramp(t, e['row2'] + 0.12 * i)
        d.rectangle((x, y - 16, x + 138, y + 16), outline=mix(BG, TEAL, v), width=1); text(d, (x + 69, y), name, font(15, mono=True), mix(BG, OFFW, v), 'mm', maxw=130)
    text(d, (W / 2, 420), f'{len(M["s5_rows"])} rows  ·  one loader', font(22, True), mix(BG, TEAL, ramp(t, e['still'])), 'mm')
    chip(d, (W / 2, 500), f'−{M["s5_kb"]} KB on every start-up', TEAL, ramp(t, e['kilobytes']), 24)
    text(d, (W / 2, 590), 'later moves add rows, not loaders', font(26, it=True), mix(BG, GREY, ramp(t, e['row2'])), 'mm')
    return im
def g_freeze(t):
    e = E['freeze']; im, d = new(); a6, b6 = float(M['s6_a']), float(M['s6_b']); sc = 1000 / 6.0
    text(d, (120, 100), 'phone: longest frozen moment after the building loads', font(20, True), mix(BG, OFFW, ramp(t, e['froze'])), maxw=1100)
    d.line([(120, 200), (1220, 200)], fill=mix(BG, DIM, ramp(t, e['froze'])), width=2)
    d.rectangle((120, 160, 120 + sc * a6 * ramp(t, e['froze'], e['shaders'] + 0.5), 196), fill=mix(BG, CORAL, 0.9))
    text(d, (130 + sc * a6, 178), f'{a6} s', font(22, True), mix(BG, CORAL, ramp(t, e['shaders'])), 'lm', maxw=120)
    d.rectangle((120, 250, 120 + sc * b6 * ramp(t, e['background'], e['freeze2']), 286), fill=mix(BG, TEAL, 0.9))
    text(d, (130 + sc * b6 + 10, 268), f'{b6} s  ·  shaders prepared in the background', font(22, True), mix(BG, TEAL, ramp(t, e['freeze2'])), 'lm', maxw=900)
    box(d, (120, 380, 560, 470), '?shaderasync=0', CORAL, ramp(t, e['switch']), pt=22, sub='the old blocking path, on one switch')
    for i, (lab, res, c) in enumerate((('old path', 'RED', CORAL), ('the fix', 'PASS', TEAL))):
        y = 400 + i * 70; u = ramp(t, e['both'] + 0.4 * i)
        text(d, (700, y + 20), lab, font(22), mix(BG, OFFW, u), 'lm', maxw=200); chip(d, (1000, y + 20), res, c, ramp(t, e['passes'] - 0.4 + 0.4 * i), 22)
    text(d, (W / 2, 640), 'the witness runs both', font(24, it=True), mix(BG, GREY, ramp(t, e['both'])), 'mm')
    return im
def g_owner(t):
    e = E['owner']; im, d = new(); n = M['s7_copies']; m = ramp(t, e['owner'], e['owner'] + 1.2)
    for i in range(n):
        if i and m > 0.85: continue   # merged: one box remains (the others sit under it)
        x0 = 120 + i * 230; y0 = 120 + (i - n // 2) * 14 * m; x = x0 + (W / 2 - 100 - x0) * m
        u = ramp(t, e['places'] + 0.15 * i)
        box(d, (x, y0, x + 200, y0 + 80), 'is it a phone?', OFFW if m < 0.9 else TEAL, u * (1 - 0.0 * m), pt=17,
            sub=('yes' if i % 2 == 0 else 'no') if m < 0.5 else 'window._caps', subcol=CORAL if (m < 0.5 and ramp(t, e['disagreed']) > 0.5) else GREY)
    text(d, (W / 2, 250), 'one owner  ·  everything reads it', font(22, True), mix(BG, TEAL, ramp(t, e['owner'] + 0.8)), 'mm')
    a = ramp(t, e['sheets'] - 0.4)
    d.rounded_rectangle((540, 300, 804, 740), 30, outline=mix(BG, OFFW, a), width=4)
    s = ramp(t, e['sheets'], e['sheets'] + 1.0)
    if s > 0.08: d.rounded_rectangle((552, 740 - 260 * s, 792, 728), 18, fill=mix(BG, GOLD, 0.25 * s), outline=mix(BG, GOLD, s), width=2)
    if s > 0.08: d.line([(650, 752 - 260 * s), (694, 752 - 260 * s)], fill=mix(BG, GOLD, s), width=4)
    text(d, (1070, 520), "bottom sheet, in the browser's top layer", font(20), mix(BG, GOLD, ramp(t, e['layer'])), 'mm', maxw=480)
    text(d, (1070, 560), 'one change, in one place', font(20, it=True), mix(BG, GREY, ramp(t, e['layer'] + 0.6)), 'mm', maxw=480)
    return im
def g_oplog(t):
    e = E['oplog']; im, d = new()
    text(d, (60, 60), 'kernel_ops  —  the Kernel OpLog', font(22, True, mono=True), mix(BG, OFFW, ramp(t, e['floor'])), maxw=700)
    ops = ['wall.create', 'wall.move', 'door.place', 'slab.create', 'door.move', 'column.place', 'wall.extrude']
    for i, op in enumerate(ops):
        u = ramp(t, e['click'] + 0.35 * i); y = 110 + i * 62
        undone = i == 4 and t > e['undo']
        d.rectangle((60, y, 520, y + 46), fill=mix(BG, PANEL, u), outline=mix(BG, CORAL if undone else TEAL, u), width=2)
        text(d, (78, y + 23), f'#{i + 1}  {op}', font(18, mono=True), mix(BG, GREY if undone else OFFW, u), 'lm', maxw=300)
        if undone:
            d.line([(70, y + 23), (380, y + 23)], fill=CORAL, width=2); chip(d, (455, y + 23), 'undone', CORAL, ramp(t, e['undo']), 15)
        if i and ramp(t, e['chained']) > 0: d.line([(540, y - 40), (540, y + 22)], fill=mix(BG, GOLD, ramp(t, e['chained'] + 0.1 * i)), width=3); d.ellipse((534, y + 16, 546, y + 28), outline=mix(BG, GOLD, ramp(t, e['chained'] + 0.1 * i)), width=2)
    text(d, (560, 545), 'each row chained to the one before', font(16), mix(BG, GOLD, ramp(t, e['chained'])), 'lm', maxw=320)
    r = ramp(t, e['replaying'])
    arrow(d, (600, 300), (800, 300), TEAL, r); text(d, (700, 270), 'replay', font(18, True), mix(BG, TEAL, r), 'mm', maxw=180)
    bx = ramp(t, e['replaying'] + 0.6)
    d.polygon([(850, 300), (1030, 190), (1210, 300)], outline=mix(BG, OFFW, bx), width=3); d.rectangle((880, 300, 1180, 470), outline=mix(BG, OFFW, bx), width=3)
    text(d, (1030, 500), 'the building = the rows, replayed', font(18), mix(BG, OFFW, bx), 'mm', maxw=420)
    text(d, (W / 2, 590), '"The file is not the source of truth — the log is."', font(24, it=True), mix(BG, OFFW, ramp(t, e['floor'] + 1.0) * (1 - ramp(t, e['tree']))), 'mm')
    text(d, (W / 2, 636), 'SolidWorks: FeatureTree  ·  Revit: Regen', font(20), mix(BG, GREY, ramp(t, e['tree'])), 'mm')
    text(d, (W / 2, 680), 'new: the log is the storage, in a browser', font(24, True), mix(BG, TEAL, ramp(t, e['browser'])), 'mm')
    return im
def g_tautology(t):
    e = E['tautology']; im, d = new()
    box(d, (80, 250, 300, 360), 'the log', OFFW, ramp(t, 0.2), pt=22)
    for i, lab in enumerate(('replay A', 'replay B')):
        y = 170 + i * 200; u = ramp(t, e['twice'] + 0.4 * i)
        arrow(d, (305, 305), (440, y + 45), GREY, u); box(d, (450, y, 680, y + 90), lab, GOLD, u, pt=20)
    c = ramp(t, e['compared'])
    arrow(d, (685, 215), (790, 290), GREY, c); arrow(d, (685, 415), (790, 320), GREY, c)
    box(d, (800, 260, 960, 350), 'A == B', OFFW, c, pt=22)
    chip(d, (1110, 305), 'trust: OK', TEAL, ramp(t, e['same']), 24)
    lv = ramp(t, e['drifted'] - 0.8)
    drum(d, 1110, 520, 200, 110, CORAL, lv, 'live data', 18)
    for k in range(5):
        x = 1030 + k * 36; jitter = 10 * math.sin(t * 3 + k) * ramp(t, e['drifted'])
        d.rectangle((x, 600 + jitter, x + 24, 612 + jitter), fill=mix(BG, CORAL, lv))
    text(d, (1110, 650), 'never compared', font(18, it=True), mix(BG, CORAL, ramp(t, e['drifted'])), 'mm', maxw=300)
    text(d, (W / 2, 70), '"The only integrity self-check is a tautology."', font(24, it=True), mix(BG, GREY, ramp(t, e['audit'])), 'mm')
    text(d, (420, 640), 'a witness must be able to say WRONG', font(26, True), mix(BG, OFFW, ramp(t, e['wrong'])), 'mm', maxw=780)
    return im
def g_fix(t):
    e = E['fix']; im, d = new()
    box(d, (60, 120, 260, 220), 'the log', OFFW, ramp(t, 0.2), pt=22)
    arrow(d, (265, 170), (395, 170), GOLD, ramp(t, e['once'])); box(d, (400, 120, 620, 220), 'replay once', GOLD, ramp(t, e['once']), pt=20)
    drum(d, 510, 360, 220, 90, TEAL, ramp(t, e['live']), 'live data', 18)
    c = ramp(t, e['live'] + 0.5)
    arrow(d, (625, 170), (760, 250), GREY, c); arrow(d, (625, 360), (760, 280), GREY, c)
    box(d, (770, 215, 960, 315), 'compare', OFFW, c, pt=22)
    text(d, (1000, 250), f'§W-VERIFY-IMAGE', font(18, True, mono=True), mix(BG, OFFW, ramp(t, e['catches'] - 0.6)), 'lm', maxw=330)
    text(d, (1000, 280), f'checks={M["k4_checks"]} fail={M["k4_fail"]} red={M["k4_red"]}', font(17, mono=True), mix(BG, TEAL, ramp(t, e['catches'])), 'lm', maxw=330)
    text(d, (W / 2, 470), 'first real finding', font(20, True), mix(BG, GREY, ramp(t, e['six'] - 0.5)), 'mm')
    for i, (lab, v, col) in enumerate((('live', M['k4_live'], CORAL), ('log, replayed', M['k4_replay'], OFFW))):
        y = 520 + i * 50; u = ramp(t, e['six'] + 0.3 * i)
        text(d, (420, y), f'items · {lab}', font(22, mono=True), mix(BG, OFFW, u), 'lm', maxw=360)
        text(d, (900, y), f'{v} rows', font(22, True), mix(BG, col, u), 'rm', maxw=200)
    text(d, (W / 2, 640), 'rows written around the log', font(22, it=True), mix(BG, CORAL, ramp(t, e['around'])), 'mm')
    chip(d, (W / 2, 705), f'bim-ootb #3911  ·  {M["k4_state"]} on {M["date"]}', GOLD, ramp(t, e['merge']), 19)
    return im
def g_wrote(t):
    e = E['wrote']; im, d = new()
    box(d, (60, 60, 300, 150), 'designer model', GOLD, ramp(t, e['designed']), pt=20, sub='architecture + work orders')
    for i in range(4):
        u = ramp(t, e['orders'] + 0.2 * i); x = 400 + i * 120
        d.rectangle((x, 75, x + 90, 135), outline=mix(BG, OFFW, u), width=2); text(d, (x + 45, 105), 'WO', font(18, True), mix(BG, OFFW, u), 'mm', maxw=80)
        b = ramp(t, e['builder'] + 0.2 * i); arrow(d, (x + 45, 140), (x + 45, 200), GREY, b)
        d.ellipse((x + 20, 205, x + 70, 255), outline=mix(BG, TEAL, b), width=3)
    text(d, (930, 230), 'builder sessions, one order each', font(18), mix(BG, TEAL, ramp(t, e['builder'])), 'lm', maxw=380)
    steps = [('spec', e['spec']), ('witness that can fail', e['witness']), ('+ red control', e['red']), ('code', e['code']), ('pull request', e['request'])]
    x = 60
    for i, (s, tt) in enumerate(steps):
        f = font(19, True); w = d.textlength(s, font=f) + 30
        chip(d, (x + w / 2, 330), s, CORAL if 'red' in s else TEAL, ramp(t, tt), 19); x += w + 30
    a = ramp(t, e['six'] - 0.3)
    d.rounded_rectangle((60, 400, 1284, 720), 14, outline=mix(BG, GOLD, a), width=2)
    text(d, (90, 435), f'WO-6  ·  {M["r2_files"]} files a phone never needs  ({M["r2_mb"]} MB)', font(22, True), mix(BG, GOLD, a), maxw=1100)
    text(d, (90, 490), f'red control: phone test removed  →  the witness FAILS  (control detected)', font(20), mix(BG, CORAL, ramp(t, e['removes'])), maxw=1150)
    g = ramp(t, e['fails'] + 0.3, e['megabytes'])
    a6, b6 = MB(M['r2_a']), MB(M['r2_b'])
    bar(d, 90, 560, 900, (a6 - (a6 - b6) * g) / a6, 40, TEAL, ramp(t, e['fails']))
    text(d, (1010, 580), f'{a6} → {b6} MB', font(24, True), mix(BG, TEAL, ramp(t, e['megabytes'])), 'lm', maxw=270)
    text(d, (90, 650), 'phone start-up, by the scale', font(18, it=True), mix(BG, GREY, ramp(t, e['fails'])), maxw=600)
    return im
def g_speed(t):
    e = E['speed']; im, d = new()
    c = ramp(t, e['requests'] - 1.5, e['requests'])
    text(d, (W / 2, 160), f'{int(round(M["v_prs"] * c))}', font(120, True), mix(BG, OFFW, ramp(t, 0.2)), 'mm')
    text(d, (W / 2, 250), 'mobile pull requests  ·  26–29 Nov 2026', font(24), mix(BG, GREY, ramp(t, e['requests'])), 'mm')
    text(d, (420, 340), f'+{M["v_add"]:,}', font(44, True), mix(BG, TEAL, ramp(t, e['added'])), 'mm'); text(d, (420, 390), 'lines added', font(18), mix(BG, GREY, ramp(t, e['added'])), 'mm')
    text(d, (W / 2 + 230, 340), f'−{M["v_del"]:,}', font(44, True), mix(BG, CORAL, ramp(t, e['removed'])), 'mm'); text(d, (W / 2 + 230, 390), 'removed', font(18), mix(BG, GREY, ramp(t, e['removed'])), 'mm')
    chip(d, (W / 2, 460), f'{M["v_wo"]} work orders', GOLD, ramp(t, e['orders']), 22)
    st = ramp(t, e['read'] - 0.4, e['read'] + 0.8) * (1 - ramp(t, e['instruments']))
    for i in range(14): d.rectangle((560 + i * 4, 640 - i * 9, 760 + i * 4, 652 - i * 9), outline=mix(BG, GREY, st), fill=mix(BG, PANEL, st))
    text(d, (W / 2, 500), 'could anyone read all that?', font(20, it=True), mix(BG, GREY, st), 'mm')
    for i in range(5): gauge(d, 432 + i * 120, 610, 40, 0.3 + 0.12 * i, TEAL, ramp(t, e['instruments'] + 0.08 * i))
    text(d, (W / 2, 700), 'we read its instruments', font(24, True), mix(BG, TEAL, ramp(t, e['instruments'])), 'mm')
    return im
def g_blind(t):
    e = E['blind']; im, d = new()
    a = ramp(t, e['tags'] - 0.5)
    d.polygon([(260, 360), (300, 300), (340, 360)], fill=mix(BG, GREY, a)); d.line([(120, 300), (480, 300)], fill=mix(BG, OFFW, a), width=4)
    for i in range(5): d.rectangle((140 + i * 64, 250, 190 + i * 64, 292), outline=mix(BG, TEAL, a), width=2); text(d, (165 + i * 64, 271), '<s>', font(13, mono=True), mix(BG, TEAL, a), 'mm', maxw=48)
    text(d, (300, 400), 'the scale: <script src> tags only', font(18, True), mix(BG, OFFW, a), 'mm', maxw=420)
    m = ramp(t, e['missed'])
    for i in range(6): d.rectangle((140 + i * 56, 460, 186 + i * 56, 500), outline=mix(BG, CORAL, m), width=2, fill=mix(BG, PANEL, m))
    text(d, (300, 530), 'six graphics files, loaded by import()', font(17), mix(BG, CORAL, m), 'mm', maxw=420)
    x0, wmax = 640, 620; mx = MB(M['o1_a'])
    rows = [('counted', MB(M['s4_a']), MB(M['s4_b']), GOLD, e['tags']), ('really fetched', MB(M['o1_a']), MB(M['o1_b']), CORAL, e['low'])]
    for i, (lab, a1, b1, col, tt) in enumerate(rows):
        y = 140 + i * 150; u = ramp(t, tt)
        text(d, (x0, y), lab, font(20, True), mix(BG, OFFW, u), maxw=400)
        bar(d, x0, y + 34, wmax, a1 / mx, 24, mix(BG, col, 0.45), u); bar(d, x0, y + 66, wmax, b1 / mx, 24, col, u)
        text(d, (x0 + wmax, y + 110), f'{"≈ " if i else ""}{(M["s4_a"], M["o1_a"])[i]} → {"≈ " if i else ""}{(M["s4_b"], M["o1_b"])[i]} MB', font(18, True), mix(BG, col, u), 'ra', maxw=400)
    tx = x0 + wmax * float(M['s4_t']) / mx; tu = ramp(t, e['target'])
    for yy in range(160, 450, 16): d.line([(tx, yy), (tx, yy + 8)], fill=mix(BG, OFFW, tu), width=2)
    text(d, (tx, 470), f'target ≤ {M["s4_t"]} MB  ·  not met', font(18, True), mix(BG, OFFW, tu), 'mm', maxw=360)
    text(d, (950, 560), f'every figure ≈ {M["o1_low"]} MB too low  ·  the savings were real', font(19), mix(BG, CORAL, ramp(t, e['real'])), 'mm', maxw=640)
    text(d, (950, 600), 'found and written down by the designer', font(18, it=True), mix(BG, GREY, ramp(t, e['found'])), 'mm', maxw=640)
    chip(d, (W / 2, 690), 'a real phone: no reading yet', GREY, ramp(t, e['phone']), 20)
    return im
def g_close(t):
    e = E['close']; im, d = new()
    for i, (lab, v) in enumerate((('census', 0.3), ('scale', 0.55), ('witness', 0.8), ('red control', 0.2), ('log', 0.65))):
        gauge(d, 352 + i * 160, 300, 60, v, TEAL, ramp(t, e['instruments'] + 0.1 * i), lab)
    text(d, (W / 2, 120), "fast is the AI's part", font(34, True), mix(BG, OFFW, ramp(t, e['fast'])), 'mm')
    text(d, (W / 2, 180), 'understanding is ours', font(34, True), mix(BG, CORAL, ramp(t, e['ours'])), 'mm')
    text(d, (W / 2, 470), 'the instruments make it possible', font(26, it=True), mix(BG, GREY, ramp(t, e['instruments'])), 'mm')
    text(d, (W / 2, 640), 'Next: what goes back out', font(24, True), mix(BG, CORAL, ramp(t, e['next'])), 'mm')
    return im

GFX = {'title': g_title, 'leave': g_leave, 'wayout': g_wayout, 'jump': g_jump, 'sw': g_sw, 'phone': g_phone, 'lazy': g_lazy, 'freeze': g_freeze,
       'owner': g_owner, 'oplog': g_oplog, 'tautology': g_tautology, 'fix': g_fix, 'wrote': g_wrote, 'speed': g_speed, 'blind': g_blind, 'close': g_close}
AN = {'title': dict(insight=(0, 'insight'), measure=(1, 'measure'), faster=(2, 'faster'), instruments=(4, 'instruments')),
      'leave': dict(stored=(0, 'stored'), object=(0, 'object'), minutes=(1, 'minutes'), hung=(1, 'hung')),
      'wayout': dict(past=(0, 'past'), boxes=(1, 'boxes'), card=(1, 'card'), all=(1, 'all'), tied=(2, 'tied')),
      'jump': dict(page=(0, 'viewer'), files=(0, 'files'), compiled=(0, 'compiled'), inside=(1, 'inside'), server=(1, 'server')),
      'sw': dict(worker=(0, 'worker'), fresh=(1, 'fresh'), cache=(1, 'cache'), database=(1, 'database'), install=(1, 'install'), offline=(1, 'offline'),
                 version=(2, 'version'), forget=(2, 'Forget')),
      'phone': dict(rule=(0, 'rule'), modules=(1, 'modules'), census=(1, 'census'), scale=(1, 'scale'), group=(2, 'Group'), megabytes=(2, 'megabytes')),
      'lazy': dict(loader=(0, 'loader'), editor=(1, 'editor'), kilobytes=(1, 'kilobytes'), row2=(1, 'row', 2), still=(2, 'still')),
      'freeze': dict(froze=(0, 'froze'), shaders=(0, 'shaders'), background=(1, 'background'), freeze2=(1, 'freeze'), switch=(3, 'switch'), both=(3, 'both'), passes=(3, 'passes')),
      'owner': dict(places=(0, 'places'), disagreed=(0, 'disagreed'), owner=(0, 'owner'), sheets=(1, 'sheets'), layer=(1, 'layer')),
      'oplog': dict(floor=(0, 'floor'), click=(1, 'click'), replaying=(1, 'replaying'), undo=(1, 'Undo'), chained=(1, 'chained'), tree=(2, 'tree'), browser=(2, 'browser')),
      'tautology': dict(audit=(0, 'audit'), twice=(0, 'twice'), compared=(0, 'compared'), same=(1, 'Same'), drifted=(1, 'drifted'), wrong=(3, 'wrong')),
      'fix': dict(once=(0, 'once'), live=(0, 'live'), catches=(0, 'catches'), six=(1, 'six'), around=(1, 'around'), merge=(2, 'merge')),
      'wrote': dict(designed=(0, 'designed'), orders=(0, 'orders'), builder=(0, 'Builder'), spec=(1, 'spec'), witness=(1, 'witness'), red=(1, 'red'), code=(1, 'code'),
                    request=(1, 'request'), six=(2, 'six'), removes=(2, 'removes'), fails=(2, 'fails'), megabytes=(2, 'megabytes')),
      'speed': dict(requests=(0, 'requests'), added=(0, 'added'), removed=(0, 'removed'), orders=(0, 'orders'), read=(1, 'read'), instruments=(2, 'instruments')),
      'blind': dict(tags=(0, 'tags'), missed=(1, 'missed'), low=(1, 'low'), real=(1, 'real'), found=(1, 'found'), target=(2, 'target'), phone=(2, 'phone')),
      'close': dict(fast=(0, 'Fast'), ours=(0, 'ours'), instruments=(1, 'instruments'), next=(2, 'Next'))}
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
