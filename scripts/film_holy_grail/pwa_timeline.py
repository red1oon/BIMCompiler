# Implementing prompts/FILM_HOLY_GRAIL.md §C1 — animated PWA timeline card. Every lane = a §S1 row (verbatim-sourced date).
# Usage: python3 pwa_timeline.py  → ~/Videos/film_assets/holy_grail/p_pwa_timeline.mp4 + p_pwa_timeline_last.png ; read the § log.
import os, subprocess, tempfile, datetime as dt
from PIL import Image, ImageDraw, ImageFont

A = os.path.expanduser('~/Videos/film_assets/holy_grail/'); os.makedirs(A, exist_ok=True)
W, H, FPS, DUR = 1344, 756, 24, 11.0
BG, CORAL, OFFW, GREY, DIM, TEAL, PANEL = '#0b0f17', '#FF6B78', '#F3EEE8', '#8a94a6', '#2a3142', '#5eead4', '#141a26'
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'; FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def font(pt, bold=False): return ImageFont.truetype(FB if bold else F, pt)
OVER = []; BOXES = None   # BOXES = list while drawing the witnessed frame: every text bbox, for the overlap check
def text(d, xy, s, f, fill, anchor='la', maxw=W - 60):
    if d.textlength(s, font=f) > maxw: OVER.append(f'"{s}" {d.textlength(s, font=f):.0f}px > {maxw}px')
    if BOXES is not None: BOXES.append((s, d.textbbox(xy, s, font=f, anchor=anchor)))
    d.text(xy, s, font=f, fill=fill, anchor=anchor)

# (name, start, end-or-None, label, row) — dates exactly as §S1 quotes them
LANES = [
    ('IndexedDB',            '2015-01-08', None,         'storage in the tab',          'T1'),
    ('Progressive Web Apps', '2015-06-15', None,         'installs · works offline',    'T2'),
    ('Web Crypto',           '2017-01-26', None,         'keys never leave the device', 'T3'),
    ('WebAssembly',          '2017-03-07', '2019-12-05', 'the kernel runs near-native', 'A6b,A6'),
    ('Local-first',          '2019-04-01', None,         'the network is optional',     'A7'),   # essay dated "April 2019" (month only)
    ('SQLite in WASM',       '2022-11-16', None,         'a real database in the tab',  'T4'),
    ('ML-KEM (FIPS 203)',    '2024-08-13', None,         'post-quantum locks',          'T5'),
    ('Sealed op log (ours)', '2026-12-04', None,         'tamper-evident books',        'A8'),
]
SOURCED = {'T1', 'T2', 'T3', 'A6b,A6', 'A7', 'T4', 'T5', 'A8'}   # rows present in §S1
Y0, Y1 = dt.date(2015, 1, 1), dt.date(2027, 1, 1)
XL, XR = 360, 1010                     # year axis in px; the PWA box sits right of XR
TOP, ROWH = 120, 66
def yfrac(d): return (d - Y0).days / (Y1 - Y0).days
def xof(d): return XL + (XR - XL) * yfrac(d)
def iso(s): return dt.date.fromisoformat(s)
SWEEP0, SWEEP1, FOLD0, FOLD1 = 0.5, 7.5, 8.0, 9.2
def playhead(t): return Y0 + (Y1 - Y0) * min(1, max(0, (t - SWEEP0) / (SWEEP1 - SWEEP0)))
BOX = (1060, 250, 1314, 520)

prev = -1
for name, s, e, lab, row in LANES:
    x = xof(iso(s))
    ok = row in SOURCED and x > prev
    print(f'§PWA_LANE {name} date={s}{"→" + e if e else ""} x={x:.0f} row={row} {"ok" if ok else "FAIL unsourced-or-nonmonotone"}'); prev = x

def ease(u): u = min(1, max(0, u)); return u * u * (3 - 2 * u)
def mix(c1, c2, u):
    a = [int(c1[i:i + 2], 16) for i in (1, 3, 5)]; b = [int(c2[i:i + 2], 16) for i in (1, 3, 5)]
    return '#%02x%02x%02x' % tuple(int(a[k] + (b[k] - a[k]) * u) for k in range(3))

def frame(t):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im)
    text(d, (40, 22), 'The pieces that make a whole ERP fit in one browser tab', font(36, True), OFFW)
    ph = playhead(t); fold = ease((t - FOLD0) / (FOLD1 - FOLD0))
    ybase = TOP + ROWH * len(LANES) + 10
    for yr in range(2015, 2027):                      # axis
        x = xof(dt.date(yr, 1, 1)); d.line((x, TOP - 10, x, ybase), fill=DIM, width=1)
        if yr % 2 == 1 or yr == 2026: text(d, (x, ybase + 22), str(yr), font(20), GREY, 'mm')
    for i, (name, s, e, lab, row) in enumerate(LANES):
        y = TOP + ROWH * i + ROWH / 2; d0 = iso(s)
        if ph < d0: continue
        age = (ph - d0).days / 365.0                     # years the playhead is past the lane's date → label fade
        a = min(1, age / 0.8) if ph < Y1 else 1
        x0 = xof(d0); xe = xof(min(ph, Y1)) - 2
        tx = XR + (BOX[0] + 10 - XR) * fold          # fold: bar ends slide into the box, bars narrow toward its middle
        ty = y + ((BOX[1] + BOX[3]) / 2 - y) * fold * 0.85
        xend = xe + (tx - xe) * fold
        col = TEAL if 'ours' not in name else CORAL
        if e and ph >= d0:                           # WebAssembly: first support → W3C Recommendation, two-toned
            xm = xof(min(ph, iso(e)))
            d.line((x0, y, xm, y), fill=mix(BG, GREY, a), width=10)
            if ph >= iso(e): d.line((xm, y, xend, ty), fill=mix(BG, col, a), width=10)
        else:
            d.line((x0, y, xend, ty), fill=mix(BG, col, a), width=10)
        d.ellipse((x0 - 8, y - 8, x0 + 8, y + 8), fill=mix(BG, OFFW, a))
        text(d, (x0 - 16, y - 2), name, font(22, True), mix(BG, OFFW, a), 'rm', maxw=x0 - 30)
        la = mix(BG, GREY if fold < 1 else DIM, a * (1 - 0.6 * fold))
        if d.textlength(lab, font=font(18)) <= XR + 40 - (x0 + 14):   # room right of the dot (box starts at XR+50)
            text(d, (x0 + 14, y - 26), lab, font(18), la, maxw=XR - x0 + 40)
        else:                                                          # late lanes: under the name, left of the dot
            text(d, (x0 - 16, y + 22), lab, font(18), la, 'rm', maxw=x0 - 30)
    if ph < Y1:
        xp = xof(ph); d.line((xp, TOP - 20, xp, ybase), fill=CORAL, width=2)
        text(d, (xp, TOP - 34), str(ph.year), font(22, True), CORAL, 'mm')
    bx = ease((t - (FOLD0 + 0.4)) / 0.8)              # the PWA box arrives as the bars land
    if bx > 0:
        d.rounded_rectangle(BOX, 22, fill=mix(BG, PANEL, bx), outline=mix(BG, CORAL, bx), width=4)
        cx = (BOX[0] + BOX[2]) / 2
        text(d, (cx, BOX[1] + 60), 'PWA', font(56, True), mix(BG, CORAL, bx), 'mm', maxw=BOX[2] - BOX[0] - 20)
        for k, ln in enumerate(['one app', 'one tab', 'offline']):
            text(d, (cx, BOX[1] + 140 + 44 * k), ln, font(30, True), mix(BG, OFFW, bx), 'mm', maxw=BOX[2] - BOX[0] - 20)
    text(d, (W / 2, H - 52), 'W3C (IndexedDB 2015, Web Crypto 2017, WebAssembly 2019) · Mozilla Hacks 2017 · A. Russell 2015 · Ink & Switch 2019',
         font(16), GREY, 'mm')
    text(d, (W / 2, H - 28), 'sqlite.org release 3.40.0 · NIST FIPS 203 · BIM-OOTB seal witness §PQSEAL-S4, 4 Dec 2026', font(16), GREY, 'mm')
    return im

N = int(DUR * FPS)
with tempfile.TemporaryDirectory() as tmpd:
    for n in range(N):
        im = frame(n / FPS); im.save(f'{tmpd}/f{n:04d}.png')
    im.save(A + 'p_pwa_timeline_last.png')
    for tt in (SWEEP1 - 0.1, N / FPS - 1 / FPS):   # end of the sweep (all labels up) and the held last frame
        BOXES = []; frame(tt)
        hits = [f'"{a}"x"{b}"' for i, (a, p1) in enumerate(BOXES) for b, p2 in BOXES[i + 1:]
                if p1[0] < p2[2] and p2[0] < p1[2] and p1[1] < p2[3] and p2[1] < p1[3]]
        print(f'§PWA_TEXT_OVERLAP t={tt:.2f}s texts={len(BOXES)}', 'none' if not hits else f'{len(hits)}: ' + ' | '.join(hits))
    BOXES = None
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{tmpd}/f%04d.png', '-c:v', 'libx264',
                        '-pix_fmt', 'yuv420p', '-crf', '16', A + 'p_pwa_timeline.mp4'], capture_output=True, text=True)
print(f'§PWA_FRAMES n={N} fps={FPS} ffmpeg_rc={r.returncode}', r.stderr[-300:] if r.returncode else '')
OVER = sorted(set(OVER))
print('§PANEL_OVERFLOW', 'none' if not OVER else f'{len(OVER)}: ' + ' | '.join(OVER))
p = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', A + 'p_pwa_timeline.mp4'], capture_output=True, text=True)
print(f'§PWA_DURATION {p.stdout.strip()}s spec={DUR}s')
