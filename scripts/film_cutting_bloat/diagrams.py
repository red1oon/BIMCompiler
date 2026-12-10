# ⚠ DO NOT REMOVE — Implementing prompts/FILM_CUTTING_ERP_BLOAT.md §D + §V2 — four animated diagrams (D1 convert, D2 servers fold, D3 scale bars,
# D4 legacy-as-oracle). PIL frames → H.264. Every number on screen comes from figures.py (measured log / recorded rows). Since v2 each diagram lasts
# exactly as long as its card's voice (VLEAD + voice + VTAIL, train.py's own constants) and every event is placed on the WORD the voice says it,
# read from voice_words.json (voice_asr.py). Run AFTER voice.py + voice_asr.py. Read the § log (§DIAG_SYNC per event) after every run.
# Usage: python3 diagrams.py [d1 d2 d3 d4]  → ~/Videos/film_assets/cutting_bloat/p_*.mp4 (+ _last.png)
import os, sys, subprocess, tempfile, json, re, math
from figures import M, R
from PIL import Image, ImageDraw, ImageFont

A = os.path.expanduser('~/Videos/film_assets/cutting_bloat/'); os.makedirs(A, exist_ok=True)
W, H, FPS, DUR = 1344, 756, 24, 10.0
BG, CORAL, OFFW, GREY, DIM, TEAL, PANEL = '#0b0f17', '#FF6B78', '#F3EEE8', '#8a94a6', '#2a3142', '#5eead4', '#141a26'
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'; FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
FM = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'
def font(pt, bold=False, mono=False): return ImageFont.truetype(FM if mono else FB if bold else F, pt)
OVER, BOXES = [], None
def text(d, xy, s, f, fill, anchor='la', maxw=W - 60):
    if d.textlength(s, font=f) > maxw: OVER.append(f'"{s}" {d.textlength(s, font=f):.0f}px > {maxw:.0f}px')
    if BOXES is not None and s.strip(): BOXES.append((s, d.textbbox(xy, s, font=f, anchor=anchor)))
    d.text(xy, s, font=f, fill=fill, anchor=anchor)
def ease(u): u = min(1, max(0, u)); return u * u * (3 - 2 * u)
def ramp(t, t0, t1): return ease((t - t0) / (t1 - t0))
def mix(c1, c2, u):
    u = min(1, max(0, u)); a = [int(c1[i:i + 2], 16) for i in (1, 3, 5)]; b = [int(c2[i:i + 2], 16) for i in (1, 3, 5)]
    return '#%02x%02x%02x' % tuple(int(a[k] + (b[k] - a[k]) * u) for k in range(3))
def lerp(r0, r1, u): return tuple(a + (b - a) * u for a, b in zip(r0, r1))

# ---------- §M / P values (copied from measure_footprint.log and the spec rows; never computed here) ----------
TABLES, ROWS = R['tables'], R['rows']                                   # P6 (recorded)
JAVA, JS, TESTS = M['java'], M['js'], M['tests']                         # M1, M6, M7 (measured)
SRV_MB, SRV_JARS, PG_MB = M['srv_mb'], M['srv_jars'], M['pg_mb']         # M2, M3
WASM_KB, SEED_MB, SEED_GZ_MB = M['wasm_kb'], M['seed_mb'], M['seed_gz_mb']  # M9, M8
DSHORT = '{d.day} {d:%b %Y}'.format(d=__import__('datetime').date.fromisoformat(M['date']))

# ---------- voice anchoring (§V2: close the v1 gap — 10 s diagrams under 17–27 s of voice, events before their words) ----------
WORK = os.environ.get('TRAIN_WORK', os.path.expanduser('~/.cache/film_cutting_bloat_work'))
VLEAD, VTAIL = 0.35, 0.75   # = train.py: voice starts VLEAD into the card, the card holds VTAIL after the last word
VI = json.load(open(f'{WORK}/voice_index.json')); VW = json.load(open(f'{WORK}/voice_words.json'))
CUES = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cues_v1.json')))['cards']
def card_of(name): return next(i for i, c in enumerate(CUES) if c['media'].get('path', '').endswith(f'p_{name}.mp4'))
norm = lambda w: re.sub(r'[^a-z0-9]', '', w.lower())
def at(card, turn, word, nth=1):   # the time (s, from the card's start) the voice says `word` in turn `turn`
    hits = [t for t, j, w in VW[str(card)] if j == turn and norm(w) == norm(word)]
    if len(hits) >= nth: t = VLEAD + hits[nth - 1]; print(f'§DIAG_SYNC card={card} turn={turn} "{word}" heard t={t:.2f}s'); return t
    tu = VI[str(card)]['turns'][turn]; txt = tu['text'].lower(); k = txt.find(word.lower())
    t = VLEAD + tu['start'] + (tu['end'] - tu['start']) * max(0, k) / max(1, len(txt))
    print(f'§DIAG_SYNC card={card} turn={turn} "{word}" ESTIMATED t={t:.2f}s (word not heard)'); return t
def span(card): return round(max(VLEAD + VI[str(card)]['dur'] + VTAIL, CUES[card]['media'].get('t') or 0), 3)   # a cue's media t = a minimum (time to read)
E = {}

# ---------- D1 · CUT 1, the data (P6) ----------
def d1(t):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    text(d, (40, 30), 'Every table out of PostgreSQL, into one SQLite file', font(32, True), OFFW)
    cx, cy = 250, 330   # the PostgreSQL cylinder
    d.rectangle((cx - 130, cy - 120, cx + 130, cy + 120), fill=PANEL); d.ellipse((cx - 130, cy + 80, cx + 130, cy + 160), fill=PANEL, outline=GREY, width=3)
    d.line((cx - 130, cy - 120, cx - 130, cy + 120), fill=GREY, width=3); d.line((cx + 130, cy - 120, cx + 130, cy + 120), fill=GREY, width=3)
    d.ellipse((cx - 130, cy - 160, cx + 130, cy - 80), fill=PANEL, outline=GREY, width=3)
    text(d, (cx, cy + 10), 'PostgreSQL', font(28, True), OFFW, 'mm', maxw=240)
    text(d, (cx, cy + 50), 'legacy database', font(18), GREY, 'mm', maxw=240)
    fx, fy = 1000, 330   # the SQLite file
    d.polygon([(fx - 110, fy - 150), (fx + 70, fy - 150), (fx + 110, fy - 110), (fx + 110, fy + 150), (fx - 110, fy + 150)], fill=PANEL, outline=TEAL)
    d.line((fx + 70, fy - 150, fx + 70, fy - 110, fx + 110, fy - 110), fill=TEAL, width=3)
    text(d, (fx, fy - 20), 'SQLite', font(34, True), TEAL, 'mm', maxw=200)
    text(d, (fx, fy + 25), 'one file', font(20), GREY, 'mm', maxw=200)
    e = E['convert']; flow = ramp(t, e['count0'], e['count1'])
    for k in range(9):   # table rows streaming across, from "loader" until the count is done
        u = ((t * 0.55 + k / 9) % 1.0)
        if t < e['loader'] or t > e['count1'] + 0.5: break
        x = 400 + (850 - 400) * u; y = 260 + (k % 5) * 30
        d.rounded_rectangle((x - 34, y - 9, x + 34, y + 9), 4, fill=mix(BG, GREY, 0.9))
    n = int(TABLES * flow); r = int(ROWS * flow)
    text(d, (W / 2, 560), f'{n} of {TABLES} tables  ·  every value equal', font(30, True), mix(OFFW, TEAL, flow), 'mm')
    text(d, (W / 2, 605), f'{r:,} rows', font(26, True), OFFW, 'mm')
    for i, lab in enumerate(['planted 0.01', 'planted trailing space', 'planted deleted row']):
        a = ramp(t, e['f'][i], e['f'][i] + 0.4); c = ramp(t, e['catches'] + i * 0.3, e['catches'] + i * 0.3 + 0.3)
        if a <= 0: continue
        y = 190 + i * 70
        text(d, (1124, y), lab, font(17), mix(BG, OFFW, a), 'la', maxw=212)
        if c > 0: text(d, (1124, y + 26), 'CAUGHT', font(20, True), mix(BG, CORAL, c), 'la', maxw=212)
    text(d, (W / 2, H - 26), 'measured: GardenWorld, a pilot snapshot, and an 11 GB bed · the planted faults are the check’s own negative controls',
         font(16), GREY, 'mm')
    return im

# ---------- D2 · CUT 3, the servers fold into the tab (M2, M3, M8, M9) ----------
TAB0, TAB1 = (332, 100, 1012, 190), (332, 100, 1012, 300)
APP, DB = (332, 330, 1012, 430), (332, 480, 1012, 580)
CH = [('ERP kernel', (347, 190, 527, 280)), (f'SQLite engine · {WASM_KB} KB', (537, 190, 797, 280)),
      (f'dictionary · {SEED_MB} MB', (807, 190, 997, 280))]
def d2(t):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    text(d, (40, 30), 'Where the servers go', font(34, True), OFFW)
    e = E['servers']
    fapp, fdb, fend = ramp(t, e['app'], e['app'] + 0.9), ramp(t, e['db'], e['db'] + 0.9), ramp(t, e['loads'], e['loads'] + 0.8)
    fsq, fdict = ramp(t, e['sqlite'], e['sqlite'] + 0.6), ramp(t, e['dict'], e['dict'] + 0.6)
    tab = lerp(TAB0, TAB1, max(fsq, fdict, fapp, fdb))
    d.rounded_rectangle(tab, 16, fill=PANEL, outline=mix(OFFW, CORAL, fend), width=3)
    text(d, ((tab[0] + tab[2]) / 2, tab[1] + 40), 'Browser' if fend < 0.5 else 'your browser tab', font(30, True),
         mix(PANEL, OFFW if fend < 0.5 else CORAL, abs(fend - 0.5) * 2), 'mm', maxw=600)
    for box, lab, sub, f, chip in ((APP, 'Java app server', f'{SRV_MB} MB  ·  {SRV_JARS} jar files', fapp, 0),
                                   (DB, 'PostgreSQL server', f'{PG_MB} MB pilot database', fdb, 1)):   # the DB server folds into the SQLite engine
        if f < 1:
            r = lerp(box, CH[chip][1], f)
            d.rounded_rectangle(r, 14, fill=PANEL, outline=mix(GREY, TEAL, f), width=3)
            if f < 0.5:
                text(d, ((r[0] + r[2]) / 2, (r[1] + r[3]) / 2 - 16), lab, font(26, True), mix(PANEL, OFFW, 1 - f * 2), 'mm', maxw=r[2] - r[0] - 10)
                text(d, ((r[0] + r[2]) / 2, (r[1] + r[3]) / 2 + 20), sub, font(20), mix(PANEL, GREY, 1 - f * 2), 'mm', maxw=r[2] - r[0] - 10)
        if f > 0.6:
            g = (f - 0.6) / 0.4
            d.rounded_rectangle(box, 14, outline=mix(BG, DIM, g), width=2)
            text(d, ((box[0] + box[2]) / 2, (box[1] + box[3]) / 2), lab + ' — gone', font(24), mix(BG, GREY, g), 'mm', maxw=600)
    for name, r in CH:
        f = (1 if fapp >= 1 else 0) if name == 'ERP kernel' else fsq if name.startswith('SQLite') else fdict
        if f > 0:
            d.rounded_rectangle(r, 14, fill=PANEL, outline=mix(BG, TEAL, f), width=3)
            text(d, ((r[0] + r[2]) / 2, (r[1] + r[3]) / 2), name, font(17, True), mix(PANEL, OFFW, f), 'mm', maxw=r[2] - r[0] - 12)
    c = ramp(t, e['db'] + 0.9, e['db'] + 1.4)
    if c > 0:
        text(d, (W / 2, 650), 'no app server  ·  no database server', font(32, True), mix(BG, CORAL, c), 'mm')
        text(d, (W / 2, 695), f'SQLite compiled to WebAssembly {WASM_KB} KB  ·  dictionary + seed {SEED_MB} MB ({SEED_GZ_MB} MB compressed)',
             font(19), mix(BG, GREY, c), 'mm')
    text(d, (W / 2, H - 22), f'measured {DSHORT}: the pilot’s installed iDempiere server, its PostgreSQL database, and bim-ootb erp/ on main',
         font(16), GREY, 'mm')
    return im

# ---------- D3 · the scale (M1, M6, M7) ----------
BARS = [('iDempiere  ·  Java', JAVA, GREY), ('the twin  ·  JavaScript', JS, TEAL), ('the twin’s tests', TESTS, CORAL)]
def d3(t):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    text(d, (40, 30), 'Lines of code, to scale', font(34, True), OFFW)
    x0, x1 = 60, W - 60
    e = E['scale']
    for i, (lab, v, col) in enumerate(BARS):
        a = ramp(t, e['bar'][i], e['bar'][i] + 1.4)
        if a <= 0: continue
        y = 150 + i * 165
        text(d, (x0, y), lab, font(26, True), mix(BG, OFFW, a), maxw=700)
        w = max(18, (x1 - x0) * v / JAVA * a)   # a rounded bar needs >= 2 radii (v2: a bar starting at t>0 drew a 6 px stub → PIL error)
        d.rounded_rectangle((x0, y + 45, x0 + w, y + 95), 8, fill=col)
        num = f'{int(v * a):,} lines'
        tw = d.textlength(num, font=font(26, True))
        if x0 + w + 20 + tw < x1: text(d, (x0 + w + 20, y + 70), num, font(26, True), mix(BG, OFFW, a), 'lm', maxw=600)
        else: text(d, (x0 + w - 20, y + 70), num, font(26, True), BG, 'rm', maxw=600)
    c, c2, c3 = ramp(t, e['times'], e['times'] + 0.6), ramp(t, e['bar'][2] + 0.8, e['bar'][2] + 1.4), ramp(t, e['warning'], e['warning'] + 0.6)
    if c > 0: text(d, (W / 2, 640), f'{JAVA / JS:.1f} times less' + ('  ·  more lines of tests than of code' if c2 > 0 and TESTS > JS else ''),
                   font(28, True), mix(BG, OFFW, c), 'mm')
    if c3 > 0: text(d, (W / 2, 682), 'the twin covers what is built so far, not everything legacy does', font(20), mix(BG, GREY, c3), 'mm')
    text(d, (W / 2, H - 22), f'measured {DSHORT} · iDempiere *.java ({M["java_files"]:,} files) · bim-ootb erp/ own code ({M["js_files"]} files) and erp/tests',
         font(16), GREY, 'mm')
    return im

# ---------- D4 · the judge: legacy is the oracle (P5, P10) ----------
def d4(t):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    text(d, (40, 30), 'The old system is the judge', font(34, True), OFFW)
    src, tw, lg, cmp_ = (60, 300, 260, 400), (420, 170, 860, 270), (420, 430, 860, 530), (1000, 280, 1290, 420)
    d.rounded_rectangle(src, 14, fill=PANEL, outline=OFFW, width=3); text(d, (160, 350), 'same facts', font(24, True), OFFW, 'mm', maxw=180)
    e = E['oracle']; a1, a2 = ramp(t, e['facts'], e['facts'] + 1.0), ramp(t, e['compare'], e['compare'] + 0.8)
    for box, lab, sub in ((tw, 'the twin (SQLite)', 'in the browser tab'), (lg, 'legacy iDempiere', 'through its own web services')):
        d.rounded_rectangle(box, 14, fill=PANEL, outline=mix(BG, TEAL, a1), width=3)
        text(d, ((box[0] + box[2]) / 2, box[1] + 35), lab, font(26, True), mix(BG, OFFW, a1), 'mm', maxw=420)
        text(d, ((box[0] + box[2]) / 2, box[1] + 72), sub, font(18), mix(BG, GREY, a1), 'mm', maxw=420)
        d.line((260, 350, box[0] - 6, (box[1] + box[3]) / 2), fill=mix(BG, GREY, a1), width=3)
        d.line((box[2] + 6, (box[1] + box[3]) / 2, 994, 350), fill=mix(BG, GREY, a2), width=3)
    bad = ramp(t, e['gap'], e['gap'] + 0.6)
    oc = mix(TEAL, CORAL, bad)
    d.rounded_rectangle(cmp_, 14, fill=PANEL, outline=mix(BG, oc, a2), width=3)
    text(d, (1145, 310), 'compare', font(24, True), mix(BG, OFFW, a2), 'mm', maxw=270)
    text(d, (1145, 345), 'documents · stock · books', font(16), mix(BG, GREY, a2), 'mm', maxw=270)
    m = ramp(t, e['books'], e['books'] + 0.6)
    if m > 0: text(d, (1145, 390), 'MATCH' if bad < 0.5 else 'DIFF — caught', font(26 if bad < 0.5 else 22, True), mix(BG, oc, m), 'mm', maxw=270)
    p = ramp(t, e['difference'], e['difference'] + 0.8)
    if p > 0:   # a planted one-cent error enters the twin lane only
        x = 300 + (420 - 300) * p
        text(d, (x, 150), '+0.01 planted', font(20, True), mix(BG, CORAL, min(1, p * 2)), 'mm', maxw=200)
    c = ramp(t, e['fixed'], e['fixed'] + 0.6)
    if c > 0:
        text(d, (W / 2, 620), 'a difference is fixed on the SQLite side, never on legacy’s', font(28, True), mix(BG, OFFW, c), 'mm')
        text(d, (W / 2, 662), f'shop day on a fresh client: {R["shop"]} of {R["shop"]} steps MATCH · the planted 1-cent error caught by 4 of 4 controls', font(19),
             mix(BG, GREY, c), 'mm')
    text(d, (W / 2, H - 22), 'illustration of the parallel run · numbers from docs/LegacyOracleAdapterSpec.md §11', font(16), GREY, 'mm')
    return im

# ---------- §G (v2, red1 2026-12-10: "put some graphics for each card") — every former text card becomes an animated picture ----------
# Same rules as D1–D4: drawn shapes only (no stock images), every word/number from the spec rows or figures.py, events on the spoken word.
def window_mock(d, box, col, a, rows=4):   # a generic AD window: title bar, tab strip, field rows
    x0, y0, x1, y1 = box; c = mix(BG, col, a); g = mix(BG, GREY, a)
    d.rounded_rectangle(box, 10, fill=PANEL, outline=c, width=3)
    d.rectangle((x0 + 3, y0 + 3, x1 - 3, y0 + 26), fill=mix(BG, DIM, a))
    for k in range(3): d.ellipse((x0 + 12 + k * 18, y0 + 9, x0 + 22 + k * 18, y0 + 19), fill=g)
    tw = (x1 - x0 - 24) / 3
    for k in range(3): d.rectangle((x0 + 12 + k * tw, y0 + 36, x0 + 8 + (k + 1) * tw, y0 + 50), fill=c if k == 0 else g)
    rh = (y1 - y0 - 70) / rows
    for r in range(rows):
        y = y0 + 62 + r * rh
        d.rectangle((x0 + 14, y + rh * 0.2, x0 + 14 + (x1 - x0) * 0.25, y + rh * 0.55), fill=g)
        d.rounded_rectangle((x0 + 24 + (x1 - x0) * 0.3, y + rh * 0.1, x1 - 14, y + rh * 0.65), 4, outline=g, width=2)
def server(d, box, col, a, leds=4):
    x0, y0, x1, y1 = box; c = mix(BG, col, a)
    d.rounded_rectangle(box, 8, fill=PANEL, outline=c, width=3)
    sh = (y1 - y0 - 16) / leds
    for k in range(leds):
        y = y0 + 8 + k * sh
        d.rectangle((x0 + 10, y + 4, x1 - 10, y + sh - 4), outline=mix(BG, GREY, a), width=2)
        d.ellipse((x1 - 30, y + sh / 2 - 5, x1 - 20, y + sh / 2 + 5), fill=mix(BG, TEAL, a))
def cylinder(d, cx, cy, w, h, col, a):
    c = mix(BG, col, a)
    d.rectangle((cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2), fill=PANEL)
    d.ellipse((cx - w / 2, cy + h / 2 - h * 0.18, cx + w / 2, cy + h / 2 + h * 0.18), fill=PANEL, outline=c, width=3)
    d.line((cx - w / 2, cy - h / 2, cx - w / 2, cy + h / 2), fill=c, width=3); d.line((cx + w / 2, cy - h / 2, cx + w / 2, cy + h / 2), fill=c, width=3)
    d.ellipse((cx - w / 2, cy - h / 2 - h * 0.18, cx + w / 2, cy - h / 2 + h * 0.18), fill=PANEL, outline=c, width=3)
def ledger(d, cx, cy, s, col, a, glow=0):   # the books: an open ledger, two ruled pages
    c = mix(BG, col, a)
    if glow > 0:
        for k in range(6, 0, -1): d.ellipse((cx - s * (1 + k * 0.12), cy - s * (0.7 + k * 0.1), cx + s * (1 + k * 0.12), cy + s * (0.7 + k * 0.1)),
                                            fill=mix(BG, col, glow * 0.05 * (7 - k)))
    d.polygon([(cx, cy - s * 0.5), (cx - s, cy - s * 0.62), (cx - s, cy + s * 0.5), (cx, cy + s * 0.62)], fill=PANEL, outline=c)
    d.polygon([(cx, cy - s * 0.5), (cx + s, cy - s * 0.62), (cx + s, cy + s * 0.5), (cx, cy + s * 0.62)], fill=PANEL, outline=c)
    for k in range(5):
        y = cy - s * 0.32 + k * s * 0.17
        d.line((cx - s * 0.85, y - s * 0.05, cx - s * 0.12, y), fill=mix(BG, GREY, a), width=2)
        d.line((cx + s * 0.12, y, cx + s * 0.85, y - s * 0.05), fill=mix(BG, GREY, a), width=2)
def tick(d, cx, cy, r, col):
    d.line((cx - r, cy, cx - r * 0.3, cy + r * 0.7, cx + r, cy - r * 0.7), fill=col, width=max(2, int(r / 3)))
def aeroplane(d, cx, cy, s, col):   # a 1930s monoplane, side view
    d.ellipse((cx - s, cy - s * 0.16, cx + s * 0.9, cy + s * 0.16), fill=col)                      # fuselage
    d.polygon([(cx - s * 0.95, cy), (cx - s * 1.15, cy - s * 0.42), (cx - s * 0.75, cy - s * 0.05)], fill=col)   # fin
    d.polygon([(cx - s * 0.2, cy + s * 0.02), (cx + s * 0.25, cy + s * 0.02), (cx + s * 0.05, cy + s * 0.18), (cx - s * 0.45, cy + s * 0.18)], fill=col)  # wing
    d.line((cx + s * 0.92, cy - s * 0.32, cx + s * 0.92, cy + s * 0.32), fill=col, width=3)        # propeller
    d.line((cx - s * 0.05, cy + s * 0.16, cx - s * 0.1, cy + s * 0.38), fill=col, width=3); d.ellipse((cx - s * 0.17, cy + s * 0.34, cx - s * 0.03, cy + s * 0.46), fill=col)
def cap(d, y, s, pt, col, a, bold=True): text(d, (W / 2, y), s, font(pt, bold), mix(BG, col, a), 'mm')

def g_quote(t):   # card 0 · Q1
    e = E['quote']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    for k in range(40):   # a faint cloud line the plane flies over
        x = (k * 97 + 13) % W; y = 330 + (k * 37) % 40; d.ellipse((x - 30, y - 8, x + 30, y + 8), fill=mix(BG, DIM, 0.6))
    u = min(1, t / e['end']); aeroplane(d, -120 + (W + 240) * u, 190 - 40 * math.sin(u * math.pi), 95, mix(BG, OFFW, ramp(t, 0, 0.8)))
    cap(d, 470, '“It seems that perfection is attained,', 36, OFFW, ramp(t, e['perfection'], e['perfection'] + 0.5))
    cap(d, 530, 'not when there is nothing more to add,', 36, OFFW, ramp(t, e['add'], e['add'] + 0.4))
    cap(d, 590, 'but when there is nothing more to take away.”', 36, CORAL, ramp(t, e['away'], e['away'] + 0.4))
    cap(d, 680, 'Antoine de Saint-Exupéry, 1939 · tr. Lewis Galantière', 20, GREY, ramp(t, 0.5, 1.2), False)
    return im
BRICKS = [(c, r) for r in range(5) for c in range(12) if not (4 <= c <= 7 and 1 <= r <= 3)]
def g_title(t):   # card 1
    e = E['title']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    cap(d, 95, 'Cutting', 54, OFFW, ramp(t, 0, 0.6)); cap(d, 180, 'ERP Bloat', 86, CORAL, ramp(t, 0.2, 0.9))
    cap(d, 255, 'how we convert iDempiere to SQLite', 30, GREY, ramp(t, 0.5, 1.2), False)
    bx, by, bw, bh = 252, 330, 70, 56
    for n, (c, r) in enumerate(BRICKS):   # the bloat: bricks around the books, blown off from "cut"
        f = ramp(t, e['cut'] + n * 0.025, e['cut'] + 0.6 + n * 0.025)
        if f >= 1: continue
        dx = (c - 5.5) * 60 * f; dy = (r - 2) * 50 * f + 120 * f * f
        d.rounded_rectangle((bx + c * bw + dx, by + r * bh + dy, bx + c * bw + bw - 6 + dx, by + r * bh + bh - 6 + dy), 6,
                            fill=mix(PANEL, BG, f), outline=mix(CORAL, BG, f), width=2)
    ledger(d, W / 2, by + 2.5 * bh, 90, TEAL, ramp(t, 0.3, 1.0), glow=ramp(t, e['kept'], e['kept'] + 0.6))
    cap(d, 640, 'the books', 26, TEAL, ramp(t, e['kept'], e['kept'] + 0.5))
    return im
def g_promise(t):   # card 2 · P1
    e = E['promise']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    a = ramp(t, 0.2, 1.0); lf = ramp(t, e['look'], e['look'] + 0.5)
    for x0, lab in ((150, 'legacy iDempiere'), (764, 'the twin (SQLite)')):
        window_mock(d, (x0, 70, x0 + 430, 360), mix(TEAL, CORAL, lf), a)
        text(d, (x0 + 215, 390), lab, font(24, True), mix(BG, OFFW, a), 'mm', maxw=430)
    q = ramp(t, e['differ'], e['differ'] + 0.5); text(d, (W / 2, 215), '=', font(90, True), mix(BG, CORAL, q), 'mm')
    for i, (w, lab) in enumerate((('operations', 'operations'), ('results', 'results'), ('books', 'books'), ('look', 'look & feel'))):
        f = ramp(t, e[w], e[w] + 0.4); x = 260 + i * 275
        if f > 0: tick(d, x - 70, 452, 12, mix(BG, TEAL, f)); text(d, (x - 50, 452), lab, font(24, True), mix(BG, OFFW, f), 'lm', maxw=220)
    cap(d, 545, '“SQLite cannot be diff from legacy ops.”', 32, OFFW, ramp(t, 0.6, 1.3))
    cap(d, 600, '“Even L&F — this is the whole idea for zero impact on users.”', 30, CORAL, ramp(t, e['zero'], e['zero'] + 0.5))
    cap(d, 650, 'red1, 9 October 2026 · L&F = look and feel', 19, GREY, ramp(t, e['zero'], e['zero'] + 0.5), False)
    return im
def g_weight(t):   # card 3 · M1, M2, M3
    e = E['weight']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    f = ramp(t, e['million'], e['million'] + 1.6)   # a stack of code pages, counting up
    for k in range(int(28 * f)):
        y = 520 - k * 13; d.rounded_rectangle((90 + (k % 2) * 6, y, 330 + (k % 2) * 6, y + 10), 3, fill=mix(PANEL, GREY, 0.35), outline=GREY)
    if f > 0:
        text(d, (215, 570), f'{int(JAVA * f):,}', font(34, True), OFFW, 'mm', maxw=360); text(d, (215, 610), 'lines of Java', font(22), GREY, 'mm', maxw=360)
        text(d, (215, 640), f'in {M["java_files"]:,} files', font(18), GREY, 'mm', maxw=360)
    s = ramp(t, e['server'], e['server'] + 0.6); j = ramp(t, e['jars'], e['jars'] + 1.4)
    if s > 0:
        server(d, (470, 150, 830, 540), GREY, s, leds=1)
        for n in range(int(SRV_JARS * j)):   # one tiny block per jar file
            c, r = n % 29, n // 29; d.rectangle((488 + c * 11.5, 172 + r * 20, 496 + c * 11.5, 186 + r * 20), fill=CORAL)
        text(d, (650, 570), f'{SRV_MB} MB server', font(30, True), mix(BG, OFFW, s), 'mm', maxw=360)
        text(d, (650, 610), f'{int(SRV_JARS * j)} jar files', font(22), mix(BG, GREY, s), 'mm', maxw=360)
    b = ramp(t, e['database'], e['database'] + 0.6)
    if b > 0:
        cylinder(d, 1090, 330, 220, 260, GREY, b)
        text(d, (1090, 570), 'database server', font(30, True), mix(BG, OFFW, b), 'mm', maxw=360)
        text(d, (1090, 610), f'{PG_MB} MB pilot database', font(22), mix(BG, GREY, b), 'mm', maxw=360)
    n = ramp(t, e['books'], e['books'] + 0.5)
    if n > 0: ledger(d, W - 80, 70, 34, TEAL, n); text(d, (W - 130, 70), 'the books: not where the weight is', font(20, True), mix(BG, TEAL, n), 'rm', maxw=520)
    text(d, (40, 40), f'measured {DSHORT}', font(20), GREY)
    return im
def g_screens(t):   # card 6 · M4, P2, P3
    e = E['screens']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    a = ramp(t, e['dictionary'], e['dictionary'] + 0.6)
    d.rounded_rectangle((40, 120, 330, 560), 12, fill=PANEL, outline=mix(BG, GREY, a), width=3)
    text(d, (185, 150), 'Application Dictionary', font(20, True), mix(BG, OFFW, a), 'mm', maxw=270)
    for k, row in enumerate(['AD_Window', 'AD_Tab', 'AD_Field', 'AD_Column', 'AD_Ref_List', 'AD_Val_Rule', 'AD_Process', 'AD_Message']):
        f = ramp(t, e['dictionary'] + k * 0.12, e['dictionary'] + 0.4 + k * 0.12)
        text(d, (65, 190 + k * 44), row, font(20, mono=True), mix(BG, TEAL, f), maxw=250)
    g = ramp(t, e['engine'], e['engine'] + 0.6)   # the one engine
    cx, cy = 450, 340
    for k in range(8):
        ang = k * math.pi / 4 + t * 0.8
        d.line((cx, cy, cx + 62 * math.cos(ang), cy + 62 * math.sin(ang)), fill=mix(BG, CORAL, g), width=14)
    d.ellipse((cx - 48, cy - 48, cx + 48, cy + 48), fill=PANEL, outline=mix(BG, CORAL, g), width=4)
    text(d, (cx, 440), 'one engine', font(22, True), mix(BG, OFFW, g), 'mm', maxw=200)
    d.line((335, 340, 380, 340), fill=mix(BG, GREY, g), width=3); d.line((520, 340, 560, 340), fill=mix(BG, GREY, g), width=3)
    dr = ramp(t, e['draws'], e['draws'] + 1.5); ok1 = ramp(t, e['identical'], e['identical'] + 0.8); ok2 = ramp(t, e['patches'], e['patches'] + 0.8)
    for n in range(int(R['win_all'] * dr)):   # 370 windows: 20 x 19 grid; the first 350 match at once, the last 20 after the patches
        c, r = n % 20, n // 20; x = 580 + c * 37; y = 125 + r * 23
        col = (TEAL if (n < R['win_same'] and ok1 > 0.5) or (n >= R['win_same'] and ok2 > 0.5) else CORAL if (n >= R['win_same'] and ok1 > 0.5) else GREY)
        d.rectangle((x, y, x + 31, y + 18), outline=col, width=2); d.line((x, y + 5, x + 31, y + 5), fill=col, width=2)
    if dr > 0: text(d, (950, 580), f'{int(R["win_all"] * dr)} windows, drawn from data', font(24, True), OFFW, 'mm', maxw=740)
    if ok1 > 0: text(d, (950, 625), f'{R["win_same"]} of {R["win_all"]} identical at once' if ok2 < 0.5 else f'{R["win_all"]} of {R["win_all"]} with the generated patches',
                     font(26, True), mix(BG, TEAL if ok2 >= 0.5 else OFFW, ok1), 'mm', maxw=740)
    cap(d, 60, 'no window is written by hand', 30, OFFW, ramp(t, e['write'], e['write'] + 0.5))
    return im
def g_caught(t):   # card 10 · P4
    e = E['caught']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    a = ramp(t, e['tests'], e['tests'] + 1.0)
    text(d, (60, 110), f'our own {R["own_tests"]} tests', font(26, True), mix(BG, OFFW, a), maxw=500)
    for n in range(int(R['own_tests'] * a)):
        c, r = n % 33, n // 33; x = 60 + c * 37; y = 160 + r * 34; d.ellipse((x, y, x + 24, y + 24), fill=TEAL)
    j = ramp(t, e['judge'], e['judge'] + 0.5); text(d, (60, 300), 'the old system, as judge', font(26, True), mix(BG, OFFW, j), maxw=600)
    gp = ramp(t, e['gaps'], e['gaps'] + 0.8); fx = ramp(t, e['fixed'], e['fixed'] + 0.8)
    for n in range(int(R['gaps'] * gp)):
        x = 60 + n * 102; col = mix(CORAL, TEAL, fx)
        d.rounded_rectangle((x, 350, x + 86, 420), 10, outline=col, width=4)
        if fx > 0.5: tick(d, x + 43, 385, 18, TEAL)
        else: text(d, (x + 43, 385), '!', font(36, True), CORAL, 'mm', maxw=80)
    if gp > 0: text(d, (W - 60, 300), f'{R["gaps"]} gaps', font(30, True), mix(BG, CORAL, gp), 'ra', maxw=300)
    for i, (w, lab) in enumerate((('shipments', 'cost of goods on shipments'), ('reversal', 'void and its tax reversal'), ('hold', 'credit hold'), ('control', 'period control'))):
        f = ramp(t, e[w], e[w] + 0.4); text(d, (60 + (i % 2) * 640, 470 + (i // 2) * 50), '·  ' + lab, font(26), mix(BG, OFFW, f), maxw=600)
    cap(d, 640, 'each one fixed on the SQLite side, each with its own record', 26, TEAL, fx)
    return im
STEPS = ['buying', 'selling', 'cash', 'voids', 'returns', 'count', 'balance']
def g_shop(t):   # card 11 · P5, P7
    e = E['shop']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    cap(d, 60, 'a fresh client, on both systems', 30, OFFW, ramp(t, e['fresh'], e['fresh'] + 0.5))
    x0, x1, y = 80, W - 80, 200; a = ramp(t, e['steps'], e['steps'] + 0.6); m = ramp(t, e['match'], e['match'] + 1.0)
    d.line((x0, y, x0 + (x1 - x0) * a, y), fill=GREY, width=3)
    for n in range(R['shop']):
        x = x0 + (x1 - x0) * n / (R['shop'] - 1); f = ramp(t, e['steps'] + n * 0.05, e['steps'] + 0.3 + n * 0.05)
        if f <= 0: continue
        ok = m * R['shop'] > n
        d.ellipse((x - 14, y - 14, x + 14, y + 14), fill=PANEL, outline=mix(BG, TEAL if ok else GREY, f), width=3)
        if ok: tick(d, x, y, 8, TEAL)
    for i, w in enumerate(STEPS):   # the step names as the voice lists them (positions illustrative along the day)
        f = ramp(t, e[w], e[w] + 0.3); x = x0 + (x1 - x0) * (i + 0.5) / len(STEPS)
        text(d, (x, y + 45), 'trial balance' if w == 'balance' else 'stock count' if w == 'count' else w, font(20), mix(BG, GREY, f), 'mm', maxw=170)
    if m > 0: cap(d, 330, f'{R["shop"]} of {R["shop"]} MATCH', 56, TEAL, m)
    p = ramp(t, e['planted'], e['planted'] + 0.5); c = ramp(t, e['caught'], e['caught'] + 0.8)
    if p > 0:
        d.ellipse((150, 420, 250, 520), fill=mix(BG, CORAL, p)); text(d, (200, 470), '0.01', font(26, True), BG, 'mm', maxw=90)
        for k in range(4):
            x = 330 + k * 110; f = ramp(t, e['caught'] + k * 0.25, e['caught'] + 0.3 + k * 0.25)
            d.polygon([(x, 425), (x + 70, 425), (x + 70, 470), (x + 35, 515), (x, 470)], fill=PANEL, outline=mix(BG, TEAL, f))
            if f > 0.5: tick(d, x + 35, 462, 14, TEAL)
        text(d, (150, 560), 'planted 1-cent error: caught by 4 of 4 controls', font(21), mix(BG, OFFW, c), maxw=640)
    u = ramp(t, e['acceptance'], e['acceptance'] + 1.2)
    if u > 0:
        text(d, (1080, 450), f'{int(R["uat"] * u)} of {R["uat"]}', font(56, True), mix(BG, TEAL, u), 'mm', maxw=400)
        text(d, (1080, 510), 'client acceptance dry run: PASS', font(22), mix(BG, OFFW, u), 'mm', maxw=400)
        text(d, (1080, 545), 'no difference from legacy found', font(22, True), mix(BG, CORAL, ramp(t, e['difference'], e['difference'] + 0.5)), 'mm', maxw=400)
    return im
def g_notproven(t):   # card 12 · P8
    e = E['notproven']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    for i, (w, lab, sub) in enumerate((('scenarios', f'about {R["scenarios"]} scenarios', 'on a demo dataset'), ('reports', 'reports, print layouts', 'not measured'),
                                       ('volume', 'volume, concurrency', 'not tested'))):
        f = ramp(t, e[w], e[w] + 0.5); x = 90 + i * 400
        for k in range(0, 360, 24):   # a dashed box: not proven
            d.line((x + k, 120, x + min(k + 12, 360), 120), fill=mix(BG, GREY, f), width=3); d.line((x + k, 330, x + min(k + 12, 360), 330), fill=mix(BG, GREY, f), width=3)
        for k in range(0, 210, 24):
            d.line((x, 120 + k, x, 120 + min(k + 12, 210)), fill=mix(BG, GREY, f), width=3); d.line((x + 360, 120 + k, x + 360, 120 + min(k + 12, 210)), fill=mix(BG, GREY, f), width=3)
        text(d, (x + 180, 190), '?', font(64, True), mix(BG, CORAL, f), 'mm', maxw=100)
        text(d, (x + 180, 265), lab, font(24, True), mix(BG, OFFW, f), 'mm', maxw=340); text(d, (x + 180, 300), sub, font(20), mix(BG, GREY, f), 'mm', maxw=340)
    u = ramp(t, e['unknown'], e['unknown'] + 1.0)
    for k in range(70):   # fog: the unknown unknowns
        x = (k * 131 + 7) % W; y = 400 + (k * 53) % 150; r = 40 + (k * 17) % 50
        d.ellipse((x - r, y - r * 0.5, x + r, y + r * 0.5), fill=mix(BG, DIM, u * 0.5))
    cap(d, 470, 'unknown unknowns stay unknown', 40, CORAL, u)
    j = ramp(t, e['judge'], e['judge'] + 0.5)
    if j > 0:
        cx, cy = W / 2 - 230, 640; ang = t * 3
        d.arc((cx - 26, cy - 26, cx + 26, cy + 26), math.degrees(ang), math.degrees(ang) + 270, fill=TEAL, width=6)
        text(d, (cx + 50, cy), 'the judge keeps running', font(28, True), mix(BG, TEAL, j), 'lm', maxw=600)
    return im
def g_close(t):   # card 13 · Q1, I
    e = E['close']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    s = ramp(t, e['servers'], e['servers'] + 1.0)
    for x in (200, 1000):
        if s < 1: server(d, (x - s * 60, 170 + s * 120, x + 160 - s * 60, 450 + s * 120), GREY, 1 - s)
    b = ramp(t, e['books'], e['books'] + 0.8); k = ramp(t, e['kept'], e['kept'] + 0.8)
    ledger(d, W / 2, 310, 120 + 30 * k, CORAL, max(0.4, b), glow=b)
    cap(d, 560, 'we took away the servers', 34, OFFW, s)
    cap(d, 625, 'we kept the books', 54, CORAL, k); cap(d, 685, 'exactly the same', 30, GREY, ramp(t, e['exactly'], e['exactly'] + 0.5), False)
    return im
GFX = {'quote': (g_quote, [0.5, 0.97]), 'title': (g_title, [0.3, 0.7]), 'promise': (g_promise, [0.5, 0.8]), 'weight': (g_weight, [0.5, 0.7]),
       'screens': (g_screens, [0.6, 0.85]), 'caught': (g_caught, [0.5, 0.75]), 'shop': (g_shop, [0.55, 0.8]),
       'notproven': (g_notproven, [0.5, 0.8]), 'close': (g_close, [0.45, 0.8])}
def gfx_anchors(name, k):   # the word each event waits for (heard words, voice_words.json); turn numbers follow the cue sheet
    AN = {'quote': dict(perfection=(0, 'perfection'), add=(0, 'add'), away=(0, 'away')),
         'title': dict(cut=(1, 'cut'), kept=(1, 'kept')),
         'promise': dict(differ=(1, 'differ'), operations=(1, 'operations'), results=(1, 'results'), books=(1, 'books'), look=(1, 'look'), zero=(2, 'zero')),
         'weight': dict(million=(1, 'million'), server=(1, 'server'), jars=(1, 'jar'), database=(1, 'database'), books=(2, 'books')),
         'screens': dict(dictionary=(0, 'dictionary'), write=(1, 'write'), engine=(1, 'engine'), draws=(1, 'draws'), identical=(2, 'identical'), patches=(2, 'patches')),
         'caught': dict(tests=(0, 'tests'), judge=(0, 'judge'), gaps=(0, 'gaps'), shipments=(1, 'shipments'), reversal=(1, 'reversal'), hold=(1, 'hold'),
                        control=(1, 'control'), fixed=(1, 'fixed')),
         'shop': dict(fresh=(0, 'fresh'), steps=(0, 'steps'), buying=(0, 'buying'), selling=(0, 'selling'), cash=(0, 'cash'), voids=(0, 'voids'), returns=(0, 'returns'),
                      count=(0, 'count'), balance=(0, 'balance'), match=(1, 'match'), planted=(1, 'planted'), caught=(1, 'caught'), acceptance=(2, 'acceptance'),
                      difference=(2, 'difference')),
         'notproven': dict(scenarios=(1, 'scenarios'), reports=(1, 'reports'), volume=(1, 'volume'), unknown=(2, 'unknown'), judge=(2, 'judge')),
         'close': dict(books=(0, 'books'), servers=(1, 'servers'), kept=(1, 'kept'), exactly=(1, 'exactly'))}[name]  # word anchors for this card
    E[name] = {key: at(k, tu, w) for key, (tu, w) in AN.items()}
    if name == 'quote': E[name]['end'] = span(k)

# ---------- §G3 · images from our paper "The Server Is Dead" (red1 2026-12-10) ----------
IMG = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'docs', 'img')
_cache = {}
def _img(p):
    if p not in _cache: _cache[p] = Image.open(p).convert('RGB')
    return _cache[p]
def kenburns(im, src, box, z):   # paste src fitted into box, zoomed by z around its centre
    x0, y0, x1, y1 = box; bw, bh = x1 - x0, y1 - y0; s = min(bw / src.width, bh / src.height)
    w, h = int(src.width * s * z), int(src.height * s * z); r = src.resize((w, h), Image.LANCZOS)
    cw, ch = min(w, bw), min(h, bh); r = r.crop(((w - cw) // 2, (h - ch) // 2, (w - cw) // 2 + cw, (h - ch) // 2 + ch))
    im.paste(r, (x0 + (bw - cw) // 2, y0 + (bh - ch) // 2))
def g_bloat(t):   # card 4 · P9 — the paper's "Two Apps, One Kernel" infographic (its own date printed on it: measured 2026-08-07)
    e = E['bloat']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    kenburns(im, _img(os.path.join(IMG, 'two_apps_one_kernel_infographic.png')), (60, 30, W - 60, 616), 1 + 0.025 * min(1, t / e['end']))
    cap(d, 652, 'the rules: 14% code logic — every one stays', 28, TEAL, ramp(t, e['rules'], e['rules'] + 0.5))
    cap(d, 695, 'the machinery: 76% — database · utilities · UI · JVM', 28, CORAL, ramp(t, e['machinery'], e['machinery'] + 0.5))
    text(d, (W / 2, H - 16), 'infographic from our paper The Server Is Dead · measured 7 Aug 2026, ERP + BIM legacies together', font(16), GREY, 'mm')
    return im
def g_paper(t):   # card 15 · the live paper: banner + legacy-vs-ours architecture panel (captured by capture_paper.js)
    e = E['paper']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im); u = min(1, t / e['end'])
    a = ramp(t, 0, 0.8)
    kenburns(im, _img(A + 'paper_banner.png'), (40, 40, 640, 380), 1 + 0.04 * u)
    kenburns(im, _img(A + 'paper_arch.png'), (680, 20, W - 30, 700), 1 + 0.03 * u)
    cap_x = 340
    text(d, (cap_x, 450), 'legacy: a server of record', font(26, True), CORAL, 'mm', maxw=600)
    text(d, (cap_x, 495), 'ours: the browser is the server', font(26, True), mix(BG, '#9fd17a', ramp(t, 1.0, 1.6)), 'mm', maxw=600)
    text(d, (cap_x, 600), 'red1oon.github.io/BIMCompiler/', font(22), OFFW, 'mm', maxw=600)
    text(d, (cap_x, 632), 'MigrateComparisonPaper/', font(22), OFFW, 'mm', maxw=600)
    return im
GFX.update({'bloat': (g_bloat, [0.4, 0.9]), 'paper': (g_paper, [0.5, 0.95])})
_gfx_anchors0 = gfx_anchors
def gfx_anchors(name, k):
    if name == 'bloat': E[name] = dict(rules=at(k, 1, 'rules'), machinery=at(k, 2, 'machinery'), end=span(k)); return
    if name == 'paper': E[name] = dict(end=span(k)); return
    _gfx_anchors0(name, k)
# ---------- §G4 (red1 2026-12-10: "talk a bit about the migration of other ERPs and unifying with BIM and other lens") ----------
SRCS = [('Odoo 17', 'tested', '#9fd17a', 'odoo'), ('Business Central', 'alpha', '#ffcc80', 'central'), ('SAP Business One', 'alpha', '#ffcc80', 'sap')]
def g_others(t):   # card 13 · docs/MigrationGuide.md source table, docs/OdooMigration.md §4 W-NINJA-MIGRATE
    e = E['others']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    kx = (900, 250, 1290, 470)   # the kernel ERP
    k = ramp(t, e['door'], e['door'] + 0.6)
    d.rounded_rectangle(kx, 18, fill=PANEL, outline=mix(BG, TEAL, max(0.3, k)), width=4)
    text(d, (1095, 330), 'the Kernel ERP', font(30, True), mix(BG, OFFW, max(0.3, k)), 'mm', maxw=370)
    text(d, (1095, 375), 'same loader · same rules', font(20), mix(BG, GREY, k), 'mm', maxw=370)
    text(d, (1095, 410), 'iDempiere’s twin', font(20), mix(BG, GREY, k), 'mm', maxw=370)
    for i, (name, status, col, w) in enumerate(SRCS):
        f = ramp(t, e[w], e[w] + 0.6); y = 150 + i * 190
        if f <= 0: continue
        d.rounded_rectangle((60, y, 470, y + 120), 14, fill=PANEL, outline=mix(BG, GREY, f), width=3)
        text(d, (265, y + 42), name, font(28, True), mix(BG, OFFW, f), 'mm', maxw=390)
        d.rounded_rectangle((205, y + 70, 325, y + 102), 16, fill=mix(BG, col, f * 0.25), outline=mix(BG, col, f))
        text(d, (265, y + 86), status, font(18, True), mix(BG, col, f), 'mm', maxw=110)
        u = ramp(t, e[w] + 0.3, e[w] + 1.3)   # a file travels, one way: the old system is only read
        x = 480 + (890 - 480) * u; yy = y + 60 + (360 - y - 60) * u
        d.line((480, y + 60, 480 + (890 - 480) * u, y + 60 + (360 - y - 60) * u), fill=mix(BG, DIM, f), width=3)
        if 0 < u < 1: d.rectangle((x - 16, yy - 20, x + 16, yy + 20), fill=col); d.polygon([(x + 4, yy - 20), (x + 16, yy - 8), (x + 4, yy - 8)], fill=BG)
    o = ramp(t, e['odoo'] + 1.5, e['odoo'] + 2.1)
    if o > 0: text(d, (60, 92), 'Odoo 17 demo → a fresh tenant: 17 tables, 339 records, test PASS 31/31', font(22, True), mix(BG, '#9fd17a', o), maxw=1220)
    r = ramp(t, e['read'], e['read'] + 0.5); a = ramp(t, e['nothing'], e['nothing'] + 0.5)
    if r > 0: text(d, (60, 690), 'the old system is only read', font(26, True), mix(BG, OFFW, r), maxw=600)
    if a > 0: text(d, (W - 60, 690), 'all or nothing', font(26, True), mix(BG, CORAL, a), 'ra', maxw=600)
    text(d, (W / 2, H - 16), 'tested = Odoo 17 demo company · alpha = demo data only, never run on a real company (Migration User Guide)', font(16), GREY, 'mm')
    return im
LENSES = [('windows', 'windows'), ('dashboard', 'dashboard'), ('till', 'till & kitchen'), ('boards', 'task boards *'), ('chat', 'chat *'), ('leases', 'leases on the building †')]
def g_lenses(t):   # card 14 · docs/TwoAppsOneKernel.md, docs/ERPUserGuide.md "the lens family"
    e = E['lenses']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    cx, cy = W / 2, 360
    b = ramp(t, e['building'], e['building'] + 0.7)
    d.ellipse((cx - 130, cy - 130, cx + 130, cy + 130), fill=PANEL, outline=TEAL, width=4)
    text(d, (cx, cy - 30), 'one kernel', font(30, True), OFFW, 'mm', maxw=240)
    text(d, (cx, cy + 10), 'one signed log', font(22), TEAL, 'mm', maxw=240)
    text(d, (cx - 60, cy + 55), 'books', font(20, True), mix(BG, CORAL, ramp(t, 0, 0.6)), 'mm', maxw=110)
    text(d, (cx + 60, cy + 55), 'building', font(20, True), mix(BG, CORAL, b), 'mm', maxw=110)
    if b > 0:   # the building model joins: a small IFC block stack
        for k in range(4): d.rectangle((cx + 200, cy + 150 - k * 26, cx + 290, cy + 172 - k * 26), outline=mix(BG, GREY, b), width=2)   # below-right: clear of the lens arc
        text(d, (cx + 245, cy + 195), 'IFC → SQLite', font(18, True), mix(BG, OFFW, b), 'mm', maxw=170)
        d.line((cx + 100, cy + 85, cx + 195, cy + 120), fill=mix(BG, DIM, b), width=3)
    n = len(LENSES)
    for i, (w, lab) in enumerate(LENSES):
        f = ramp(t, e[w], e[w] + 0.5); ang = math.pi + i * math.pi / (n - 1)   # an arc of lenses over the kernel, left to right
        x, y = cx + 500 * math.cos(ang), cy - 30 + 230 * math.sin(ang)          # sin <= 0 on this arc: above the centre
        if f <= 0: continue
        d.line((cx + 130 * math.cos(ang), cy + 130 * math.sin(ang), x, y + 26), fill=mix(BG, DIM, f), width=2)
        d.ellipse((x - 26, y - 26, x + 26, y + 26), outline=mix(BG, TEAL, f), width=4); d.ellipse((x - 11, y - 11, x + 11, y + 11), fill=mix(BG, TEAL, f * 0.6))
        text(d, (x, y + 48), lab, font(21, True), mix(BG, OFFW, f), 'mm', maxw=300)   # the side labels have 140 px to the frame edge
    c = ramp(t, e['changes'], e['changes'] + 0.5); v = ramp(t, e['never'], e['never'] + 0.5)
    if c > 0: cap(d, 600, 'a lens changes how you see the log', 32, OFFW, c)
    if v > 0: cap(d, 648, 'never what it says', 40, CORAL, v)
    text(d, (W / 2, H - 16), '* kanban: a concept lens on demo data   † tenancy: a demonstrator (HR · BIM · Asset module)   lens family: ERP User Guide', font(16), GREY, 'mm')
    return im
GFX.update({'others': (g_others, [0.55, 0.85]), 'lenses': (g_lenses, [0.5, 0.8])})
_gfx_anchors1 = gfx_anchors
def gfx_anchors(name, k):
    if name == 'others': E[name] = dict(door=at(k, 1, 'door'), odoo=at(k, 1, 'odoo'), central=at(k, 2, 'central'), sap=at(k, 2, 'business'), read=at(k, 3, 'read'),
                                        nothing=at(k, 3, 'nothing')); return
    if name == 'lenses': E[name] = dict(building=at(k, 0, 'building'), windows=at(k, 1, 'windows'), dashboard=at(k, 1, 'dashboard'), till=at(k, 1, 'till'),
                                        boards=at(k, 1, 'boards'), chat=at(k, 1, 'chat'), leases=at(k, 1, 'leases'), changes=at(k, 2, 'changes'),
                                        never=at(k, 2, 'never')); return
    _gfx_anchors1(name, k)

# ---------- §G5 (red1 2026-12-10: "Are we also giving some measure of improvement and response times in its operation?") — rows P16–P19 ----------
from figures import S as SP
def g_speed(t):   # card 10 · HOW FAST
    e = E['speed']; im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    a = ramp(t, e['network'], e['network'] + 0.6)   # legacy lane: click → network → server → back, every click
    text(d, (60, 40), 'legacy', font(24, True), mix(BG, CORAL, max(0.4, a)), maxw=300)
    d.ellipse((90, 150, 130, 190), outline=mix(BG, OFFW, a), width=3); text(d, (110, 215), 'click', font(18), mix(BG, GREY, a), 'mm', maxw=120)
    for k in range(5): d.ellipse((250 + k * 34 - 30, 140 - (k % 2) * 16, 250 + k * 34 + 30, 190 - (k % 2) * 16), fill=mix(BG, DIM, a))
    text(d, (318, 215), 'network', font(18), mix(BG, GREY, a), 'mm', maxw=160)
    server(d, (470, 110, 580, 230), GREY, a, leds=3)
    if a > 0:
        u = ((t - e['network']) / 1.6) % 1.0; x = 130 + (470 - 130) * (u * 2 if u < 0.5 else 2 - u * 2)
        d.ellipse((x - 9, 161, x + 9, 179), fill=CORAL)
        text(d, (330, 270), 'every click: a round trip to the server', font(20, True), mix(BG, OFFW, a), 'mm', maxw=560)
        text(d, (330, 300), 'line down: blocked', font(18), mix(BG, CORAL, a), 'mm', maxw=560)
    b = ramp(t, e['tab'], e['tab'] + 0.5)   # ours: the kernel answers in the tab
    text(d, (740, 40), 'ours', font(24, True), mix(BG, TEAL, max(0.4, b)), maxw=300)
    d.ellipse((770, 150, 810, 190), outline=mix(BG, OFFW, b), width=3); text(d, (790, 215), 'click', font(18), mix(BG, GREY, b), 'mm', maxw=120)
    d.rounded_rectangle((900, 105, 1280, 235), 14, fill=PANEL, outline=mix(BG, TEAL, b), width=3)
    text(d, (1090, 140), 'your browser tab', font(20, True), mix(BG, OFFW, b), 'mm', maxw=360)
    d.rounded_rectangle((990, 165, 1190, 215), 10, outline=mix(BG, TEAL, b), width=2); text(d, (1090, 190), 'kernel', font(20, True), mix(BG, TEAL, b), 'mm', maxw=190)
    d.line((815, 170, 895, 170), fill=mix(BG, GREY, b), width=3)
    if b > 0: text(d, (1010, 270), 'answered inside the tab · no network on the way', font(20, True), mix(BG, OFFW, b), 'mm', maxw=600)
    rows = [('menu', f'the whole ERP opens to its menu: {SP["tree_cold_s"]} s cold · {SP["tree_warm_s"]} s warm', OFFW),
            ('quarter', f'a sales order window opens: {SP["so_win_cold_s"]} s', OFFW),
            ('hundredth', f'one sale folded into the books: {SP["sale_ms"]} ms ({SP["sales_per_s"]:,} sales a second)', OFFW),
            ('checkpoint', f'open the books: {SP["ckpt_ms"]:.2f} ms from a signed checkpoint · {SP["genesis_ms"]:.2f} ms replaying from the start', OFFW),
            ('counter', f'honest counter — one machine, 1,000 writes: PostgreSQL {SP["pg_1000_ms"]} ms · ours {SP["ours_1000_ms"]:.0f} ms', CORAL)]
    for i, (w, s_, col) in enumerate(rows):
        f = ramp(t, e[w], e[w] + 0.5)
        if f > 0: d.ellipse((60, 385 + i * 50, 74, 399 + i * 50), fill=mix(BG, TEAL if col != CORAL else CORAL, f)); text(d, (90, 392 + i * 50), s_, font(23, True), mix(BG, col, f), 'lm', maxw=1200)
    x = ramp(t, e['faster'], e['faster'] + 0.5)
    if x > 0: text(d, (W - 60, 542), f'{SP["ckpt_x"]}×', font(30, True), mix(BG, TEAL, x), 'rm', maxw=120)
    z = ramp(t, e['box'], e['box'] + 0.5)
    if z > 0: cap(d, 660, 'our gain is over the network, not on the box', 30, OFFW, z)
    text(d, (W / 2, H - 16), 'measured on a laptop: ERP load 12 Oct 2026 (median of 3 runs) · POS, period-close, op-log bench, Jun 2026 · legacy network time: not measured',
         font(16), GREY, 'mm')
    return im
GFX.update({'speed': (g_speed, [0.5, 0.85])})
_gfx_anchors2 = gfx_anchors
def gfx_anchors(name, k):
    if name == 'speed': E[name] = dict(network=at(k, 1, 'network'), tab=at(k, 1, 'tab'), menu=at(k, 2, 'menu'), quarter=at(k, 2, 'quarter'),
                                       hundredth=at(k, 2, 'hundredth'), checkpoint=at(k, 3, 'checkpoint'), faster=at(k, 3, 'faster'),
                                       counter=at(k, 4, 'counter'), box=at(k, 4, 'box')); return
    _gfx_anchors2(name, k)

def tills_job():   # §G3 A: trim the recorded one-pager flow to the card, from the moment its timed lines were armed (tills_ready.txt)
    k = card_of('tills'); D = span(k); ready = float(open(f'{WORK}/tills_ready.txt').read())
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{ready:.3f}', '-i', f'{WORK}/p_tills_raw.webm', '-t', f'{D:.3f}', '-vf', f'scale={W}:{H},fps={FPS}',
                        '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-an', A + 'p_tills.mp4'], capture_output=True, text=True)
    p = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', A + 'p_tills.mp4'], capture_output=True, text=True)
    print(f'§DIAG_FRAMES tills ffmpeg_rc={r.returncode} {r.stderr[-200:] if r.returncode else ""}')
    print(f'§DIAG_DURATION tills {p.stdout.strip()}s card={k} voice_span={D}s (from ready_at={ready:.2f}s of the recording)')

def anchors(name):
    if name in GFX: k = card_of(name); gfx_anchors(name, k); return k, span(k)
    k = card_of(name)
    if name == 'convert': E[name] = dict(loader=at(k, 1, 'loader'), count0=at(k, 2, 'checked'), count1=at(k, 2, 'rows'),
                                         f=[at(k, 3, 'hide'), at(k, 3, 'trailing'), at(k, 3, 'deleted')], catches=at(k, 3, 'catches'))
    if name == 'servers': E[name] = dict(sqlite=at(k, 1, 'built'), dict=at(k, 1, 'dictionary'), loads=at(k, 2, 'loads'), app=at(k, 2, 'app'),
                                         db=at(k, 2, 'database'))
    if name == 'scale': E[name] = dict(bar=[at(k, 1, 'million'), at(k, 1, 'about'), at(k, 2, 'tests')], times=at(k, 1, 'times'), warning=at(k, 3, 'warning'))
    if name == 'oracle': E[name] = dict(facts=at(k, 1, 'facts'), compare=at(k, 2, 'compare'), books=at(k, 2, 'books'), difference=at(k, 2, 'difference'),
                                        gap=at(k, 2, 'gap'), fixed=at(k, 2, 'fixed'))
    return k, span(k)
def render(name, fn, mids):
    global BOXES, DUR
    k, DUR = anchors(name); mids = [m_ * DUR for m_ in mids]
    if os.environ.get('PREVIEW'):   # layout check only: the mid + last frames, no video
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

JOBS = {**{n: (n, f, m) for n, (f, m) in GFX.items()}, 'd1': ('convert', d1, [0.45, 0.85]), 'd2': ('servers', d2, [0.4, 0.9]), 'd3': ('scale', d3, [0.45, 0.75]), 'd4': ('oracle', d4, [0.6, 0.8])}   # mids = fractions of the card
for j in (sys.argv[1:] or list(JOBS) + ['tills']):
    if j == 'tills': tills_job(); continue
    OVER.clear(); render(*JOBS[j])
    print(f'§PANEL_OVERFLOW {JOBS[j][0]}', 'none' if not OVER else f'{len(set(OVER))}: ' + ' | '.join(sorted(set(OVER))))
print(f'§DIAG_VALUES tables={TABLES} rows={ROWS} java={JAVA} js={JS} tests={TESTS} ratio={JAVA / JS:.1f} srv={SRV_MB}MB/{SRV_JARS}jars pg={PG_MB}MB wasm={WASM_KB}KB seed={SEED_MB}MB/{SEED_GZ_MB}MB')
