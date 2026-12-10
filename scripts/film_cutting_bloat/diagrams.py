# ⚠ DO NOT REMOVE — Implementing prompts/FILM_CUTTING_ERP_BLOAT.md §D — four animated diagrams (D1 convert, D2 servers fold, D3 scale bars,
# D4 legacy-as-oracle). PIL frames → H.264. Every number on screen is a §M / P-row value of the spec. Read the § log after every run.
# Usage: python3 diagrams.py [d1 d2 d3 d4]  → ~/Videos/film_assets/cutting_bloat/p_*.mp4 (+ _last.png)
import os, sys, subprocess, tempfile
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
TABLES, ROWS = 925, 41302818                 # P6
JAVA, JS, TESTS = 1427147, 76879, 83110      # M1, M6, M7
SRV_MB, SRV_JARS, PG_MB = 528, 487, 988      # M2, M3
WASM_KB, SEED_MB, SEED_GZ_MB = 631, 27, 7.1  # M9, M8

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
    flow = ramp(t, 0.5, 5.0)
    for k in range(9):   # table rows streaming across
        u = ((t * 0.55 + k / 9) % 1.0)
        if t < 0.5 or t > 5.6: break
        x = 400 + (850 - 400) * u; y = 260 + (k % 5) * 30
        d.rounded_rectangle((x - 34, y - 9, x + 34, y + 9), 4, fill=mix(BG, GREY, 0.9))
    n = int(TABLES * flow); r = int(ROWS * flow)
    text(d, (W / 2, 560), f'{n} of {TABLES} tables  ·  every value equal', font(30, True), mix(OFFW, TEAL, flow), 'mm')
    text(d, (W / 2, 605), f'{r:,} rows', font(26, True), OFFW, 'mm')
    for i, lab in enumerate(['planted 0.01', 'planted trailing space', 'planted deleted row']):
        a = ramp(t, 6.0 + i * 0.9, 6.4 + i * 0.9); c = ramp(t, 6.5 + i * 0.9, 6.8 + i * 0.9)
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
    fapp, fdb, fend = ramp(t, 1.8, 3.8), ramp(t, 4.6, 6.6), ramp(t, 7.0, 8.0)
    tab = lerp(TAB0, TAB1, max(fapp, fdb))
    d.rounded_rectangle(tab, 16, fill=PANEL, outline=mix(OFFW, CORAL, fend), width=3)
    text(d, ((tab[0] + tab[2]) / 2, tab[1] + 40), 'Browser' if fend < 0.5 else 'your browser tab', font(30, True),
         mix(PANEL, OFFW if fend < 0.5 else CORAL, abs(fend - 0.5) * 2), 'mm', maxw=600)
    for box, lab, sub, f, chip in ((APP, 'Java app server', f'{SRV_MB} MB  ·  {SRV_JARS} jar files', fapp, 0),
                                   (DB, 'PostgreSQL server', f'{PG_MB} MB pilot database', fdb, 2)):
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
        f = 1 if (name == 'ERP kernel' and fapp >= 1) or (name.startswith('dictionary') and fdb >= 1) else (fend if name.startswith('SQLite') else 0)
        if f > 0:
            d.rounded_rectangle(r, 14, fill=PANEL, outline=mix(BG, TEAL, f), width=3)
            text(d, ((r[0] + r[2]) / 2, (r[1] + r[3]) / 2), name, font(17, True), mix(PANEL, OFFW, f), 'mm', maxw=r[2] - r[0] - 12)
    c = ramp(t, 8.0, 8.6)
    if c > 0:
        text(d, (W / 2, 650), 'no app server  ·  no database server', font(32, True), mix(BG, CORAL, c), 'mm')
        text(d, (W / 2, 695), f'SQLite compiled to WebAssembly {WASM_KB} KB  ·  dictionary + seed {SEED_MB} MB ({SEED_GZ_MB} MB compressed)',
             font(19), mix(BG, GREY, c), 'mm')
    text(d, (W / 2, H - 22), 'measured 10 Dec 2026: the pilot’s installed iDempiere server, its PostgreSQL database, and bim-ootb erp/ on main',
         font(16), GREY, 'mm')
    return im

# ---------- D3 · the scale (M1, M6, M7) ----------
BARS = [('iDempiere  ·  Java', JAVA, GREY), ('the twin  ·  JavaScript', JS, TEAL), ('the twin’s tests', TESTS, CORAL)]
def d3(t):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    text(d, (40, 30), 'Lines of code, to scale', font(34, True), OFFW)
    x0, x1 = 60, W - 60
    for i, (lab, v, col) in enumerate(BARS):
        a = ramp(t, 0.5 + i * 2.2, 2.3 + i * 2.2)
        if a <= 0: continue
        y = 150 + i * 165
        text(d, (x0, y), lab, font(26, True), mix(BG, OFFW, a), maxw=700)
        w = max(6, (x1 - x0) * v / JAVA * a)
        d.rounded_rectangle((x0, y + 45, x0 + w, y + 95), 8, fill=col)
        num = f'{int(v * a):,} lines'
        tw = d.textlength(num, font=font(26, True))
        if x0 + w + 20 + tw < x1: text(d, (x0 + w + 20, y + 70), num, font(26, True), mix(BG, OFFW, a), 'lm', maxw=600)
        else: text(d, (x0 + w - 20, y + 70), num, font(26, True), BG, 'rm', maxw=600)
    c = ramp(t, 7.4, 8.0)
    if c > 0:
        text(d, (W / 2, 640), f'about {JAVA / JS:.1f} times less  ·  more lines of tests than of code', font(28, True), mix(BG, OFFW, c), 'mm')
        text(d, (W / 2, 682), 'the twin covers what is built so far, not everything legacy does', font(20), mix(BG, GREY, c), 'mm')
    text(d, (W / 2, H - 22), 'measured 10 Dec 2026 · iDempiere *.java (4,465 files) · bim-ootb erp/ own code (393 files) and erp/tests',
         font(16), GREY, 'mm')
    return im

# ---------- D4 · the judge: legacy is the oracle (P5, P10) ----------
def d4(t):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    text(d, (40, 30), 'The old system is the judge', font(34, True), OFFW)
    src, tw, lg, cmp_ = (60, 300, 260, 400), (420, 170, 860, 270), (420, 430, 860, 530), (1000, 280, 1290, 420)
    d.rounded_rectangle(src, 14, fill=PANEL, outline=OFFW, width=3); text(d, (160, 350), 'same facts', font(24, True), OFFW, 'mm', maxw=180)
    a1, a2 = ramp(t, 0.5, 1.5), ramp(t, 1.5, 2.5)
    for box, lab, sub in ((tw, 'the twin (SQLite)', 'in the browser tab'), (lg, 'legacy iDempiere', 'through its own web services')):
        d.rounded_rectangle(box, 14, fill=PANEL, outline=mix(BG, TEAL, a1), width=3)
        text(d, ((box[0] + box[2]) / 2, box[1] + 35), lab, font(26, True), mix(BG, OFFW, a1), 'mm', maxw=420)
        text(d, ((box[0] + box[2]) / 2, box[1] + 72), sub, font(18), mix(BG, GREY, a1), 'mm', maxw=420)
        d.line((260, 350, box[0] - 6, (box[1] + box[3]) / 2), fill=mix(BG, GREY, a1), width=3)
        d.line((box[2] + 6, (box[1] + box[3]) / 2, 994, 350), fill=mix(BG, GREY, a2), width=3)
    bad = ramp(t, 6.0, 6.6)
    oc = mix(TEAL, CORAL, bad)
    d.rounded_rectangle(cmp_, 14, fill=PANEL, outline=mix(BG, oc, a2), width=3)
    text(d, (1145, 310), 'compare', font(24, True), mix(BG, OFFW, a2), 'mm', maxw=270)
    text(d, (1145, 345), 'documents · stock · books', font(16), mix(BG, GREY, a2), 'mm', maxw=270)
    m = ramp(t, 3.0, 3.6)
    if m > 0: text(d, (1145, 390), 'MATCH' if bad < 0.5 else 'DIFF — caught', font(26 if bad < 0.5 else 22, True), mix(BG, oc, m), 'mm', maxw=270)
    p = ramp(t, 4.8, 5.8)
    if p > 0:   # a planted one-cent error enters the twin lane only
        x = 300 + (420 - 300) * p
        text(d, (x, 150), '+0.01 planted', font(20, True), mix(BG, CORAL, min(1, p * 2)), 'mm', maxw=200)
    c = ramp(t, 7.2, 7.8)
    if c > 0:
        text(d, (W / 2, 620), 'a difference is fixed on the SQLite side, never on legacy’s', font(28, True), mix(BG, OFFW, c), 'mm')
        text(d, (W / 2, 662), 'shop day on a fresh client: 25 of 25 steps MATCH · the planted 1-cent error caught by 4 of 4 controls', font(19),
             mix(BG, GREY, c), 'mm')
    text(d, (W / 2, H - 22), 'illustration of the parallel run · numbers from docs/LegacyOracleAdapterSpec.md §11', font(16), GREY, 'mm')
    return im

def render(name, fn, mids):
    global BOXES
    N = int(DUR * FPS)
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
    print(f'§DIAG_DURATION {name} {p.stdout.strip()}s spec={DUR}s')

JOBS = {'d1': ('convert', d1, [3.0, 8.5]), 'd2': ('servers', d2, [3.0, 6.0]), 'd3': ('scale', d3, [4.0, 7.0]), 'd4': ('oracle', d4, [3.5, 6.8])}
for j in (sys.argv[1:] or list(JOBS)):
    OVER.clear(); render(*JOBS[j])
    print(f'§PANEL_OVERFLOW {JOBS[j][0]}', 'none' if not OVER else f'{len(set(OVER))}: ' + ' | '.join(sorted(set(OVER))))
print(f'§DIAG_VALUES tables={TABLES} rows={ROWS} java={JAVA} js={JS} tests={TESTS} ratio={JAVA / JS:.1f} srv={SRV_MB}MB/{SRV_JARS}jars pg={PG_MB}MB wasm={WASM_KB}KB seed={SEED_MB}MB/{SEED_GZ_MB}MB')
