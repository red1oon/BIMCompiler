# ⚠ DO NOT REMOVE — Implementing prompts/FILM_SHOULDERS_OF_GIANTS.md §SCRIPT v1 + §D0 THE CLIMB. Animated pictures, PIL frames → H.264, framework from
# film 5 (scripts/film_cutting_bloat/diagrams.py): each picture lasts exactly its card's voice span and every event lands on the WORD the voice says it
# (voice_words.json from voice_asr.py; §DIAG_SYNC heard|ESTIMATED). Every number comes from figures.M (logs/measure.log). Original drawn art only.
# Run AFTER voice.py + voice_asr.py. Usage: python3 diagrams.py [name ...]  → ~/Videos/film_assets/shoulders_giants/p_*.mp4. Read the § log.
import os, sys, subprocess, tempfile, json, re, math
from figures import M
from PIL import Image, ImageDraw, ImageFont

A = os.path.expanduser('~/Videos/film_assets/shoulders_giants/'); os.makedirs(A, exist_ok=True)
W, H, FPS = 1344, 756, 24
BG, CORAL, OFFW, GREY, DIM, TEAL, PANEL, GOLD, STONE = '#0b0f17', '#FF6B78', '#F3EEE8', '#8a94a6', '#2a3142', '#5eead4', '#141a26', '#ffcc80', '#6b5e52'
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

WORK = os.environ.get('TRAIN_WORK', os.path.expanduser('~/.cache/film_giants_work'))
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

# ---------- THE CLIMB (§D0): a giant in profile, the arm a ramp, a small climber with a lantern ----------
HAND, ELBOW, SHOULDER = (640, 640), (860, 470), (1060, 285)
PATH = [HAND, ELBOW, SHOULDER]
def along(u):   # point at fraction u of the hand→elbow→shoulder path
    L1 = math.dist(HAND, ELBOW); L2 = math.dist(ELBOW, SHOULDER); s = u * (L1 + L2)
    a, b, s = (HAND, ELBOW, s) if s <= L1 else (ELBOW, SHOULDER, s - L1)
    k = s / math.dist(a, b); return (a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k)
def giant(d, glow=0.0):
    if glow > 0:   # the far horizon lit
        for r in range(6): d.ellipse((1180 - 260 + r * 30, 300 - 120 + r * 12, 1180 + 260 - r * 30, 300 + 120 - r * 12), fill=mix(BG, '#3a2c18', glow * (0.25 + r * 0.12)))
    st = STONE; dk = mix(STONE, BG, 0.35)
    d.polygon([(1000, 300), (1250, 300), (1300, H), (950, H)], fill=dk)                       # torso
    d.polygon([(1080, 250), (1150, 250), (1150, 305), (1080, 305)], fill=dk)                  # neck
    d.ellipse((1060, 120, 1190, 260), fill=st)                                                # head, looking out (right)
    d.polygon([(1185, 180), (1215, 205), (1185, 210)], fill=st)                               # nose
    d.rectangle((990, 280, 1130, 302), fill=mix(STONE, OFFW, 0.15))                           # the shoulder ledge
    for (a, b) in ((SHOULDER, ELBOW), (ELBOW, HAND)):                                         # the arm: a thick ramp
        d.line([a, b], fill=st, width=46)
    d.ellipse((ELBOW[0] - 23, ELBOW[1] - 23, ELBOW[0] + 23, ELBOW[1] + 23), fill=st)
    d.ellipse((HAND[0] - 42, HAND[1] - 26, HAND[0] + 30, HAND[1] + 30), fill=st)              # the open hand
def climber(d, xy, lantern=0.0, raised=False):
    x, y = xy; y -= 34; c = OFFW
    d.ellipse((x - 7, y - 30, x + 7, y - 16), fill=c)                                          # head
    d.line([(x, y - 16), (x, y + 4)], fill=c, width=4)                                         # body
    d.line([(x, y + 4), (x - 7, y + 18)], fill=c, width=4); d.line([(x, y + 4), (x + 7, y + 18)], fill=c, width=4)
    hx, hy = (x + 14, y - 34) if raised else (x + 14, y - 4)
    d.line([(x, y - 10), (hx, hy)], fill=c, width=3)                                           # arm with the lantern
    g = 0.55 + 0.45 * lantern
    for r in (16, 11):
        d.ellipse((hx - r, hy - r + 8, hx + r, hy + r + 8), fill=mix(BG, '#5a4320', g * (0.35 if r == 16 else 0.7)))
    d.rectangle((hx - 4, hy + 2, hx + 4, hy + 13), fill=mix(BG, GOLD, g))
GIANTS = [('c. 2010', 'BIMserver', 'models on a server, revisions'), ('2017', 'BIMRL', 'IFC in a relational database'),
          ('2019', 'buildingSMART forum', 'asked: IFC in SQLite'), ('2019', 'Ink & Switch', 'local-first, network optional'),
          ('2021', 'phiresky', 'SQLite over plain hosting'), ('2023', 'IfcOpenShell', 'IFC in SQLite, in the open'),
          ('2023', 'IfcGit', 'history + branches for IFC'), ('—', 'web-ifc', 'IFC in the browser, WASM'),
          ('—', 'iModel', 'a SQLite file, chained history')]
NHOLD = len(GIANTS) + 1   # + the shoulder
def holds(d, lit_n, now_i=None, a_now=1.0):
    for i in range(NHOLD - 1):
        x, y = along((i + 0.5) / NHOLD); on = i < lit_n
        col = GOLD if on else DIM
        if i == now_i: col = mix(DIM, GOLD, a_now)
        d.ellipse((x - 9, y - 9, x + 9, y + 9), fill=col, outline=BG, width=2)
def plaques(d, lit, now_i=None, a_now=1.0):   # the list on the left: year · name · what it solved
    y0 = 92
    for i, (yr, nm, what) in enumerate(GIANTS):
        y = y0 + i * 66; on = i in lit; a = (a_now if i == now_i else 1.0) if on else 0.0
        if not on and i != now_i: text(d, (40, y), f'{yr}  ·  {nm}', font(19, True), mix(BG, DIM, 1.0), maxw=520); continue
        text(d, (40, y), f'{yr}  ·  {nm}', font(19, True), mix(BG, GOLD if i == now_i else OFFW, a), maxw=520)
        text(d, (40, y + 26), what, font(17), mix(BG, GREY, a), maxw=520)
E = {}
def climb_frame(t, lit_times, first):
    im, d = new(); giant(d)
    lit = [i for i, tt in lit_times.items() if t >= tt]; cur = max(lit) if lit else first - 1
    now = max(lit_times, key=lambda i: lit_times[i]) if lit else None
    now_i = max((i for i in lit_times if t >= lit_times[i]), key=lambda i: lit_times[i], default=None)
    a_now = ramp(t, lit_times[now_i]) if now_i is not None else 1.0
    holds(d, len([i for i in range(NHOLD - 1) if i < first or i in lit]), now_i, a_now)
    plaques(d, set(range(first)) | set(lit), now_i, a_now)
    u0 = (cur + 0.5) / NHOLD if cur >= 0 else 0.0
    if now_i is not None and t < lit_times[now_i] + 0.8:
        prev = max([i for i in lit if i != now_i] + [first - 1]); u_prev = (prev + 0.5) / NHOLD if prev >= 0 else 0.0
        u0 = u_prev + (u0 - u_prev) * ramp(t, lit_times[now_i], lit_times[now_i] + 0.8)
    climber(d, along(u0))
    return im
def g_climb1(t): return climb_frame(t, E['climb1'], 0)
def g_climb2(t): return climb_frame(t, E['climb2'], 4)
def g_walkin(t):
    e = E['walkin']; im, d = new(); giant(d, glow=0.5 * ramp(t, e['paper']))
    holds(d, NHOLD - 1); plaques(d, set(range(len(GIANTS))))
    u = (len(GIANTS) - 0.5) / NHOLD + (1 - (len(GIANTS) - 0.5) / NHOLD) * ramp(t, e['fork'] - 0.3, e['fork'] + 1.4)
    p = along(min(u, 1.0)); climber(d, (p[0], p[1] - 4 * ramp(t, e['fork'] + 1.4)), lantern=ramp(t, e['fork'] + 1.4))
    a = ramp(t, e['fork']); d.rounded_rectangle((640, 40, 1000, 120), 10, fill=mix(BG, '#1c2433', a), outline=mix(BG, CORAL, a), width=2)
    text(d, (660, 52), '21 Oct 2025  ·  red1’s fork', font(19, True), mix(BG, CORAL, a), maxw=330); text(d, (660, 82), 'SQLite R-tree federation', font(17), mix(BG, OFFW, a), maxw=330)
    b = ramp(t, e['paper']); d.rounded_rectangle((640, 132, 1000, 212), 10, fill=mix(BG, '#1c2433', b), outline=mix(BG, CORAL, b), width=2)
    text(d, (660, 144), '30 Mar 2026  ·  the paper', font(19, True), mix(BG, CORAL, b), maxw=330); text(d, (660, 174), 'compile a building as a recipe', font(17), mix(BG, OFFW, b), maxw=330)
    return im
def g_title(t):
    e = E['title']; im, d = new(); giant(d, glow=0.35 * ramp(t, e['shoulders']))
    holds(d, 0); climber(d, along(0.02))
    text(d, (40, 250), 'On the Shoulders', font(56, True), mix(BG, OFFW, ramp(t, 0.2, 1.2)), maxw=600)
    text(d, (40, 320), 'of Giants', font(56, True), mix(BG, OFFW, ramp(t, 0.2, 1.2)), maxw=600)
    text(d, (40, 410), 'how a building fits in a browser tab', font(24), mix(BG, CORAL, ramp(t, e['tab'])), maxw=600)
    text(d, (40, 470), 'none of this is ours alone', font(20, it=True), mix(BG, GREY, ramp(t, e['alone'])), maxw=600)
    return im
def g_close(t):
    e = E['close']; im, d = new(); giant(d, glow=ramp(t, 0.3, 2.5))
    holds(d, NHOLD - 1); climber(d, (SHOULDER[0] - 10, SHOULDER[1] - 6), lantern=1.0, raised=True)
    text(d, (60, 300), 'If we see further,', font(46, True), mix(BG, OFFW, ramp(t, e['further'] - 0.2)), maxw=680)
    text(d, (60, 360), 'it is because of them.', font(46, True), mix(BG, OFFW, ramp(t, e['them'])), maxw=680)
    text(d, (60, 450), 'Now it is your turn.', font(34, True), mix(BG, CORAL, ramp(t, e['turn'] - 0.3)), maxw=680)
    return im
def g_quote(t):
    e = E['quote']; im, d = new()
    lines = [('If I have seen further', e['further']), ('it is by standing on the', e['standing']), ('shoulders of Giants.', e['giants'])]
    for k, (s, tt) in enumerate(lines): text(d, (W / 2, 250 + k * 78), s, font(52, it=True), mix(BG, OFFW, ramp(t, tt - 0.25)), 'mm')
    text(d, (W / 2, 520), 'Isaac Newton  ·  letter to Robert Hooke  ·  1676', font(24, True), mix(BG, GOLD, ramp(t, e['newton'])), 'mm')
    text(d, (W / 2, 565), 'an older image: Bernard of Chartres, 12th century, via John of Salisbury', font(18), mix(BG, GREY, ramp(t, e['giants'] + 0.6)), 'mm')
    return im

# ---------- the layout, shared meshes, bytes, three kinds of record ----------
def box(d, xy, title, rows, col, a, w=300):
    x, y = xy; h = 44 + 28 * len(rows)
    d.rounded_rectangle((x, y, x + w, y + h), 10, fill=mix(BG, PANEL, a), outline=mix(BG, col, a), width=2)
    text(d, (x + 14, y + 10), title, font(19, True, mono=True), mix(BG, col, a), maxw=w - 20)
    for i, r in enumerate(rows): text(d, (x + 14, y + 44 + 28 * i), r, font(16, mono=True), mix(BG, GREY, a), maxw=w - 20)
    return (x, y, x + w, y + h)
def g_layout(t):
    e = E['layout']; im, d = new()
    a0 = ramp(t, e['key']); d.rounded_rectangle((532, 330, 812, 400), 14, fill=mix(BG, '#3a1f25', a0), outline=mix(BG, CORAL, a0), width=3)
    text(d, (672, 365), 'IFC GlobalId', font(26, True), mix(BG, CORAL, a0), 'mm')
    T = [((60, 60), 'elements_meta', ['guid · class · name', 'storey · discipline · material'], 'what', TEAL),
         ((984 - 40, 60), 'element_transforms', ['guid · centre · rotation', 'bounding box'], 'where', TEAL),
         ((60, 520), 'element_instances', ['guid → geometry_hash'], 'points', GOLD),
         ((944, 520), 'component_geometries', ['geometry_hash (key)', 'vertices · faces (blobs)'], 'shapes', GOLD),
         ((502, 630), 'spatial_structure', ['site → building →', 'storey → space'], 'tree', GREY)]
    for (xy, nm, rows, k, col) in T:
        a = ramp(t, e[k]); r = box(d, xy, nm, rows, col, a, w=340)
        cx, cy = (r[0] + r[2]) / 2, (r[1] + r[3]) / 2
        if nm != 'component_geometries': d.line([(cx, r[3] if cy < 365 else r[1]), (672, 330 if cy < 365 else 400)], fill=mix(BG, DIM, a), width=2)
    a = ramp(t, e['shapes']); d.line([(400, 572), (944, 572)], fill=mix(BG, GOLD, a), width=2)
    text(d, (672, 500), 'each shape stored once', font(17, it=True), mix(BG, GOLD, a), 'mm')
    return im
def g_mesh(t):
    e = E['mesh']; im, d = new(); n_left, per = 120, round(M['ratio'])
    for i in range(n_left):
        x, y = 90 + (i % 12) * 36, 170 + (i // 12) * 36; a = ramp(t, 0.2 + i * 0.01)
        d.rectangle((x, y, x + 24, y + 24), fill=mix(BG, TEAL, 0.8 * a))
    a = ramp(t, e['share']); n_right = n_left // per
    for i in range(n_right):
        x, y = 830 + (i % 8) * 50, 170 + (i // 8) * 50; d.rectangle((x, y, x + 36, y + 36), fill=mix(BG, GOLD, a))
    d.line([(560, 340), (790, 340)], fill=mix(BG, OFFW, ramp(t, e['hashed'])), width=4)
    d.polygon([(790, 328), (812, 340), (790, 352)], fill=mix(BG, OFFW, ramp(t, e['hashed'])))
    text(d, (318, 610), f'{M["placed"]:,} placed things', font(28, True), mix(BG, TEAL, ramp(t, 0.3, 1.0)), 'mm')
    text(d, (1030, 610), f'{M["shapes"]:,} shapes', font(28, True), mix(BG, GOLD, a), 'mm')
    text(d, (W / 2, 690), f'{M["ratio"]:.1f}× fewer  ·  stored once, drawn where needed', font(22), mix(BG, OFFW, ramp(t, e['fewer'])), 'mm')
    text(d, (W / 2, 80), f'drawn to the measured ratio: {per} places per shape', font(17, it=True), mix(BG, GREY, ramp(t, e['share'])), 'mm')
    return im
def g_bytes(t):
    e = E['bytes']; im, d = new(); x0, x1, y = 80, 1264, 190; geo = M['geo_mb'] / M['file_mb']
    a = ramp(t, e['weight']); xg = x0 + (x1 - x0) * (1 - geo)
    d.rectangle((x0, y, xg, y + 70), fill=mix(BG, TEAL, a)); d.rectangle((xg, y, x1, y + 70), fill=mix(BG, GOLD, a * 0.85))
    text(d, (x0, y - 40), f'Hospital file  {M["file_mb"]:.0f} MB', font(22, True), mix(BG, OFFW, a), maxw=600)
    text(d, (x0, y + 86), 'what + where', font(18, True), mix(BG, TEAL, a), maxw=300)
    text(d, (xg + 20, y + 86), f'shapes  {M["geo_mb"]:.0f} MB  ({M["geo_pct"]:.0f} %)', font(18, True), mix(BG, GOLD, a), maxw=700)
    steps = [('1', 'a box for every thing', 'small'), ('2', 'what each thing is: panels, search, 4D, cost', 'what'), ('3', 'the shapes, nearest first', 'nearest')]
    for k, (n, s, w) in enumerate(steps):
        b = ramp(t, e[w]); yy = 420 + k * 82
        d.ellipse((90, yy, 140, yy + 50), fill=mix(BG, CORAL, b)); text(d, (115, yy + 25), n, font(24, True), mix(BG, BG, b), 'mm')
        text(d, (170, yy + 10), s, font(26, True), mix(BG, OFFW, b), maxw=1000)
    return im
def g_records(t):
    e = E['records']; im, d = new()
    cols = [(60, 'EDITS', 'the signed log', CORAL, 'signed'), (500, 'THE SCHEDULE', 'its own tables', GOLD, 'schedule'), (940, 'LOOKING AROUND', 'a read-only view log', TEAL, 'looking')]
    d.rounded_rectangle((40, 60, 1304, 700), 18, outline=mix(BG, DIM, ramp(t, e['single'])), width=3)
    text(d, (W / 2, 95), 'one SQLite file', font(26, True), mix(BG, OFFW, ramp(t, e['single'])), 'mm')
    for x, k, sub, col, w in cols:
        a = ramp(t, e[w]); text(d, (x + 170, 160), k, font(24, True), mix(BG, col, a), 'mm'); text(d, (x + 170, 196), sub, font(19), mix(BG, GREY, a), 'mm')
    a = ramp(t, e['signed'])
    for i in range(4):   # chained rows
        y = 250 + i * 100; d.rounded_rectangle((90, y, 370, y + 66), 8, fill=mix(BG, PANEL, a), outline=mix(BG, CORAL, a), width=2)
        text(d, (106, y + 10), f'row {i + 1}  ·  signed', font(17, True, mono=True), mix(BG, OFFW, a), maxw=250)
        text(d, (106, y + 36), 'hash of the row before', font(15, mono=True), mix(BG, GREY, ramp(t, e['chained'])), maxw=250)
        if i: d.line([(230, y - 34), (230, y)], fill=mix(BG, CORAL, ramp(t, e['chained'])), width=3)
    text(d, (230, 670), 'key never leaves the browser', font(16, it=True), mix(BG, CORAL, ramp(t, e['key'])), 'mm')
    a = ramp(t, e['schedule'])
    for i, s in enumerate(['schedules', 'tasks', 'task_elements', 'task_sequences']): box(d, (540, 250 + i * 100), s, [], GOLD, a, w=260)
    a = ramp(t, e['looking'])
    for i, s in enumerate(['section cut', 'search', 'film preview', 'go there']):
        y = 250 + i * 100; d.rounded_rectangle((980, y, 1260, y + 66), 8, outline=mix(BG, TEAL, a), width=2)
        text(d, (1000, y + 20), s, font(19, True), mix(BG, TEAL, a), maxw=240)
    return im

# ---------- the recipe, the comparison, the limits ----------
def g_recipe(t):
    e = E['recipe']; im, d = new()
    N = [('Building', 670, 70, 'recipe'), ('Floor × n', 400, 200, 'floors'), ('Floor', 940, 200, 'floors'), ('Room × n', 260, 330, 'rooms'), ('Room', 540, 330, 'rooms'),
         ('Furniture × n', 180, 460, 'furniture'), ('Fixture × n', 420, 460, 'furniture')]
    E2 = [(0, 1), (0, 2), (1, 3), (1, 4), (3, 5), (3, 6)]
    for a_, b_ in E2:
        aa = ramp(t, e[N[b_][3]]); d.line([(N[a_][1], N[a_][2] + 22), (N[b_][1], N[b_][2] - 22)], fill=mix(BG, DIM, aa), width=3)
    for nm, x, y, w in N:
        a = ramp(t, e[w]); d.rounded_rectangle((x - 105, y - 24, x + 105, y + 24), 10, fill=mix(BG, PANEL, a), outline=mix(BG, TEAL, a), width=2)
        text(d, (x, y), nm, font(19, True), mix(BG, OFFW, a), 'mm', maxw=200)
    a = ramp(t, e['offset'])
    for (_, x, y, _) in N[1:]: text(d, (x, y + 40), '+ offset (x, y, z)', font(14, mono=True), mix(BG, CORAL, a), 'mm', maxw=200)
    text(d, (180, 560), 'the paper adds: where each child goes', font(18, it=True), mix(BG, CORAL, a), 'lm', maxw=560)
    b = ramp(t, e['checked']); d.rounded_rectangle((760, 300, 1300, 400), 12, outline=mix(BG, GOLD, b), width=2)
    text(d, (1030, 330), f'{M["pairs"]:,} element pairs · worst {M["worst"]} mm', font(20, True), mix(BG, GOLD, b), 'mm', maxw=520)
    text(d, (1030, 368), 'the paper’s own claim (30 Mar 2026)', font(16, it=True), mix(BG, GREY, b), 'mm', maxw=520)
    c = ramp(t, e['orlicky']); text(d, (1030, 470), '1975  ·  Joseph Orlicky  ·  the bill of materials (MRP)', font(18, True), mix(BG, OFFW, c), 'mm', maxw=540)
    c2 = ramp(t, e['robots']); text(d, (1030, 512), 'URDF  ·  robots as a tree of transforms', font(18, True), mix(BG, OFFW, c2), 'mm', maxw=540)
    c3 = ramp(t, e['place']); text(d, (1030, 570), 'ours: the place, inside the recipe', font(20, True), mix(BG, CORAL, c3), 'mm', maxw=540)
    return im
COLS = ['database file', 'in the browser', 'WASM', 'range reads', 'shared meshes', 'history log', 'signed', 'no server']
ROWS = [('BIMserver', 'Y????Y?N'), ('BIMRL', 'Y??????N'), ('IfcOpenShell SQLite', 'Y???????'), ('IfcGit', '?????Y??'), ('web-ifc', '?YY?????'),
        ('iModel', 'Y????Y?P'), ('sql.js-httpvfs', 'YYYY???Y'), ('BIM-OOTB (ours)', 'YYYNYYYY')]
def g_matrix(t):
    e = E['matrix']; im, d = new(); x0, y0, cw, rh = 300, 120, 128, 60
    for j, c in enumerate(COLS):
        a = ramp(t, 0.2, 0.9); words_ = c.split(' ')
        for k, wd in enumerate(words_): text(d, (x0 + j * cw + cw / 2, y0 - 50 + k * 22 - 11 * (len(words_) - 1)), wd, font(16, True), mix(BG, GREY, a), 'mm', maxw=cw - 6)
    C = {'Y': (TEAL, 'yes'), 'N': (CORAL, 'no'), 'P': (GOLD, 'partly'), '?': (DIM, '?')}
    for i, (nm, cells) in enumerate(ROWS):
        ours = nm.startswith('BIM-OOTB'); tt = e['different'] if ours else e['column'] + i * 0.35; a = ramp(t, tt)
        y = y0 + i * rh
        if ours: d.rounded_rectangle((20, y - 6, x0 + cw * 8 + 6, y + rh - 10), 8, outline=mix(BG, CORAL, a), width=2)
        text(d, (40, y + 20), nm, font(18, True), mix(BG, CORAL if ours else OFFW, a), 'lm', maxw=250)
        for j, ch in enumerate(cells):
            col, lab = C[ch]; cx = x0 + j * cw + cw / 2
            d.rounded_rectangle((cx - 50, y + 4, cx + 50, y + 38), 6, fill=mix(BG, col if ch != '?' else PANEL, a * (0.9 if ch != '?' else 1)))
            text(d, (cx, y + 21), lab, font(15, True), mix(BG, BG if ch != '?' else GREY, a), 'mm', maxw=96)
    text(d, (W / 2, 640), 'range reads: bundled in ours, not switched on  ·  iModel: hub-centred', font(17), mix(BG, GOLD, ramp(t, e['phiresky'])), 'mm')
    text(d, (W / 2, 680), '? = not found in one search pass (10 Dec 2026) — not proof of absence', font(18, True), mix(BG, OFFW, ramp(t, e['search'])), 'mm')
    return im
LIMS = [('memory, not drawing, is the wall', f'~{M["heap"]} GB per million vertices', 'split · slimmer meshes · cull', 'streaming by station', 'wall'),
        ('phones: start-up code too heavy', f'{M["boot0"]} MB of boot JavaScript', f'{M["boot0"]} → {M["boot1"]} MB', f'target {M["boot_t"]:.0f} MB: not met', 'phones'),
        ('the tab is busy while shapes stream', f'a zoom step up to {M["lag_max"]:.1f} s', f'boxes + panels first (~{M["boxes_s"]:.0f} s)', 'streaming off the main thread', 'busy'),
        ('the whole database in memory', 'sql.js holds it all', 'boxes → meta → shapes, split', 'range reads: bundled, off', 'range')]
def g_limits(t):
    e = E['limits']; im, d = new(); xs = [40, 540, 900]
    for j, hd in enumerate(['WHAT BIT US', 'WHAT WE DID', 'STILL OPEN']): text(d, (xs[j], 60), hd, font(20, True), mix(BG, [CORAL, TEAL, GOLD][j], ramp(t, 0.2, 0.9)), maxw=440)
    for i, (lim, det, did, opn, w) in enumerate(LIMS):
        a = ramp(t, e[w]); y = 120 + i * 150
        d.line([(40, y - 14), (1300, y - 14)], fill=mix(BG, DIM, a), width=1)
        text(d, (xs[0], y), lim, font(19, True), mix(BG, OFFW, a), maxw=460); text(d, (xs[0], y + 32), det, font(16), mix(BG, GREY, a), maxw=460)
        text(d, (xs[1], y + 16), did, font(18), mix(BG, TEAL, a), maxw=340)
        if i == 0: text(d, (xs[0], y + 58), f'Civil Works peaks {M["civil"]} GB', font(16), mix(BG, GREY, a), maxw=460); text(d, (xs[2], y + 16), opn, font(18, True), mix(BG, GOLD, a), maxw=440)
    text(d, (W / 2, 725), 'memory figures: BrowserScaleBenchmark.md, 6 Oct 2026, 3 buildings, indicative', font(15, it=True), mix(BG, GREY, ramp(t, e['wall'])), 'mm')
    return im

GFX = {'quote': g_quote, 'title': g_title, 'climb1': g_climb1, 'climb2': g_climb2, 'walkin': g_walkin, 'layout': g_layout, 'mesh': g_mesh, 'bytes': g_bytes,
       'records': g_records, 'recipe': g_recipe, 'matrix': g_matrix, 'limits': g_limits, 'close': g_close}
AN = {'quote': dict(further=(0, 'further'), standing=(0, 'standing'), giants=(0, 'giants'), newton=(0, 'Newton')),
      'title': dict(alone=(0, 'alone'), tab=(1, 'tab'), shoulders=(1, 'shoulders')),
      'walkin': dict(fork=(0, 'fork'), paper=(1, 'paper')),
      'layout': dict(key=(0, 'keyed'), what=(1, 'what'), where=(1, 'where'), points=(1, 'points'), shapes=(2, 'shapes'), tree=(2, 'tree')),
      'mesh': dict(hashed=(0, 'hashed'), share=(0, 'share'), fewer=(0, 'fewer')),
      'bytes': dict(weight=(0, 'weight'), small=(1, 'small'), what=(1, 'what'), nearest=(1, 'nearest')),
      'records': dict(single=(0, 'single'), signed=(1, 'signed'), chained=(1, 'chained'), key=(1, 'key'), schedule=(2, 'schedule'), looking=(2, 'looking')),
      'recipe': dict(recipe=(0, 'recipe'), floors=(0, 'floors'), rooms=(0, 'rooms'), furniture=(0, 'furniture'), offset=(1, 'offset'), checked=(1, 'checked'),
                     orlicky=(3, 'material'), robots=(3, 'robots'), place=(3, 'place')),
      'matrix': dict(column=(0, 'column'), phiresky=(1, 'switched'), different=(1, 'different'), search=(2, 'search')),
      'limits': dict(wall=(0, 'wall'), phones=(1, 'phones'), busy=(2, 'busy'), range=(2, 'range')),
      'close': dict(further=(0, 'further'), them=(0, 'them'), turn=(1, 'turn'))}
CLIMB = {'climb1': [(0, 1, 'server'), (1, 2, 'relational'), (2, 3, 'forum'), (3, 3, 'essay')],
         'climb2': [(4, 0, 'hosting'), (5, 1, 'shell'), (6, 1, 'history'), (7, 2, 'browser'), (8, 3, 'chained')]}
def anchors(name):
    k = card_of(name)
    if name in CLIMB: E[name] = {i: at(k, tu, w) for i, tu, w in CLIMB[name]}
    else: E[name] = {key: at(k, tu, w) for key, (tu, w) in AN[name].items()}
    return k, span(k)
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
