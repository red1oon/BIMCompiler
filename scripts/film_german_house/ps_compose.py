# ⚠ DO NOT REMOVE — POSTSCRIPT "Unseen houses" (prompts/FILM_GERMAN_HOUSE.md §PS SPEC): the picture of each card (1344x756 @ 24 fps) from the take's own frames
# (ps_take.js: arrange / orbit / walk / thru / blocking zooms) and the Alt+S stills (ps_bake.js). Captions only name what the page did; numbers from ps_figures.json.
# usage: python3 ps_compose.py <work dir>  -> <work>/ps_comp/cardNN.mp4 ; read the §PSCOMP lines.
import sys, os, json, glob, subprocess
from PIL import Image, ImageDraw, ImageFont
W = sys.argv[1]; OUT = os.path.join(W, 'ps_comp'); os.makedirs(OUT, exist_ok=True); PS = os.path.join(W, 'ps')
F = json.load(open(os.path.join(W, 'ps_figures.json'))); VI = json.load(open(os.path.join(W, 'ps_voice', 'voice_index.json')))
FW, FH, FPS = 1344, 756, 24; BG, CORAL, OFFW, GREEN, YEL, GREY = (11, 15, 23), (255, 107, 120), (243, 238, 232), (110, 210, 140), (240, 200, 70), (138, 148, 166)
SANSB = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', n); MONO = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 18)
CANVAS = (880, 40, 1900, 1040)       # the free canvas right of the 2D panels (arrange, blocking zooms)
MODEL = (360, 90, 1760, 1000)        # the model after the panels close (orbit)
WALK = (240, 110, 1920, 1055)        # the walk view (outliner left of 240 left out)
_c = {}
def img(p):
    if p not in _c and '#' not in p:
        if len(_c) > 80: _c.clear()
        _c[p] = Image.open(p).convert('RGB')
    return _c[p]
def fit(im, w=FW, h=FH):
    k = max(w / im.width, h / im.height); im2 = im.resize((int(im.width * k) + 1, int(im.height * k) + 1), Image.LANCZOS)
    x, y = (im2.width - w) // 2, (im2.height - h) // 2; return im2.crop((x, y, x + w, y + h))
def label(d, xy, txt, col, size=26):
    f = SANSB(size); b = d.textbbox(xy, txt, font=f, anchor='mm'); d.rounded_rectangle([b[0] - 10, b[1] - 6, b[2] + 10, b[3] + 6], 8, fill=(11, 15, 23, 215)); d.text(xy, txt, font=f, fill=col, anchor='mm')
def seq(folder): return sorted(glob.glob(os.path.join(folder, '*.jpg')))
def segment(files, box, dur, cap=None, col=OFFW):
    """a segment = frames spread evenly over dur seconds, each cropped to box"""
    n = max(1, int(round(dur * FPS)))
    def mk(k):
        im = fit(img(files[min(len(files) - 1, int(k / n * len(files)))]).crop(box)) if files else Image.new('RGB', (FW, FH), BG)
        if cap: d = ImageDraw.Draw(im, 'RGBA'); label(d, (FW // 2, FH - 40), cap, col)
        return im
    return [mk(k) for k in range(n)]
def still(path, box, dur, cap=None, col=OFFW, push=0.0):
    base = img(path).crop(box) if box else img(path); n = int(round(dur * FPS)); out = []
    for k in range(n):
        s = 1 + push * k / n; im = base.resize((int(base.width * s), int(base.height * s)), Image.LANCZOS); x, y = (im.width - base.width) // 2, (im.height - base.height) // 2
        im = fit(im.crop((x, y, x + base.width, y + base.height)))
        if cap: d = ImageDraw.Draw(im, 'RGBA'); label(d, (FW // 2, FH - 40), cap, col)
        out.append(im)
    return out
def encode(i, frames):
    path = os.path.join(OUT, f'card{i:02d}.mp4')
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{FW}x{FH}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '16', '-preset', 'medium', '-pix_fmt', 'yuv420p', path], stdin=subprocess.PIPE)
    for im in frames: p.stdin.write(im.tobytes())
    p.stdin.close(); p.wait(); print(f'§PSCOMP card={i} D={len(frames) / FPS:.2f} frames={len(frames)}', flush=True)
def H(h): return os.path.join(PS, h)
def steps(h): return json.load(open(os.path.join(H(h), 'house.json'))).get('arrange_steps')
BAKE = (0, 34, 1920, 1080)   # the bake overlay's top bar left out
# 0 title: the Alt+S still of Compact 60, the owner's line spoken over it
encode(0, still(os.path.join(H('compact-60'), 'bake', 'bake_0.png'), BAKE, 0.35 + VI['0']['dur'] + 0.9, push=0.05))
# 1-3 converted: arrange, then convert + a turn
for i, h in [(1, 'compact-42'), (2, 'compact-45'), (3, 'ambience-bungalows-110-v2')]:
    encode(i, segment(seq(os.path.join(H(h), 'arrange')), CANVAS, 3.6, f'Arrange · {steps(h)} placing steps') + segment(seq(os.path.join(H(h), 'orbit')), MODEL, 3.6, f'Convert · {F[h]["inserts"]} elements', GREEN))
# 4 Compact 60: arrange, convert, the walk, the walk-through
h = 'compact-60'; wk = F['walk']
encode(4, segment(seq(os.path.join(H(h), 'arrange')), CANVAS, 3.0, f'Arrange · {steps(h)} placing steps') + segment(seq(os.path.join(H(h), 'orbit')), MODEL, 3.0, f'Convert · {F[h]["inserts"]} elements', GREEN)
          + segment(seq(os.path.join(H(h), 'walk')), WALK, 4.5, f'Walk ALL · {wk["placed"]} placed', YEL) + segment(seq(os.path.join(H(h), 'thru')), (250, 40, 1860, 1000), 6.0, 'up close, at eye height', OFFW))
# 5 Alt+S stills
fr = []
for h in ['compact-60', 'compact-42', 'ambience-bungalows-110-v2']:
    for b in sorted(glob.glob(os.path.join(H(h), 'bake', 'bake_*.png')))[:1 if h != 'compact-60' else 2]: fr += still(b, BAKE, 2.6, push=0.04)
encode(5, fr)
# 6-7 blocked: arrange, the Blocking list, each blocking row's zoom onto its marking
for i, h in [(6, 'ambience-bungalows-209-satteldach'), (7, 'ambience-bungalows-77-v2')]:
    z = sorted(glob.glob(os.path.join(H(h), 'zoom_*.png'))); n = F[h]['blocking']
    fr = segment(seq(os.path.join(H(h), 'arrange')), CANVAS, 2.8, f'Arrange · {steps(h)} placing steps') + still(os.path.join(H(h), 'panel_blocking.png'), None, 1.8, f'Blocking {n}', CORAL)
    zs = json.load(open(os.path.join(H(h), 'house.json'))).get('zooms', [])
    for k, zp in enumerate(z):
        zz = zs[k]['zoom'] if k < len(zs) else {}; code = (zz or {}).get('code', '').replace('GAP:', '')
        base = img(zp).copy(); sc = (zz or {}).get('screen')
        if sc: dd = ImageDraw.Draw(base); [dd.ellipse([sc[0] - r, sc[1] - r, sc[0] + r, sc[1] + r], outline=CORAL, width=5) for r in (46,)]
        _c[zp + '#r'] = base; fr += still(zp + '#r', CANVAS, 1.5, f'{k + 1} of {n}: {code}', CORAL)
        print(f'§PSCOMP_RING {h} row={k} code={code} screen={sc}', flush=True)
    encode(i, fr)
# 8 the two the reader stopped: its own verdict lines
lines = open(os.path.join(W, 'term', 'ps_t5.txt'), encoding='utf8').read().rstrip('\n').split('\n')
def card8():
    im = Image.new('RGB', (FW, FH), (13, 17, 23)); d = ImageDraw.Draw(im, 'RGBA'); y = 200
    for ln in lines:
        while ln:
            d.text((40, y), ln[:118], font=MONO, fill=(125, 220, 150) if ln.startswith('$') else (240, 200, 70)); ln = ln[118:]; y += 28
        y += 10
    label(d, (FW // 2, 560), 'Ambience 100 V2 · Ambience 88 V2: nothing written, so nothing reaches the Modeller', OFFW, 24); return im
encode(8, [card8()] * int(4.5 * FPS))
