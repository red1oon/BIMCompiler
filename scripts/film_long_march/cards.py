#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART I: the drawn cards (PLAYBOOK C chapter-card typography: plain #0b0f17, kicker coral #FF6B78
# letter-spaced, title off-white #F3EEE8, grey sub-line, DejaVu Sans; nothing in the bottom 230 px of a voiced card = the subtitle band). Every number on a card
# is read from figures.json (facts.py, the recording run's own § lines) — none typed here. Each card is checked for overflow (§CARD_OVERFLOW = a FAIL).
# usage: python3 cards.py <work dir> -> <work>/cards/<name>.png ; read §CARD lines.
import sys, os, json
from PIL import Image, ImageDraw, ImageFont
W = sys.argv[1]; OUT = os.path.join(W, 'cards'); os.makedirs(OUT, exist_ok=True)
F = json.load(open(os.path.join(W, 'figures.json')))
BG, CORAL, OFFW, GREY, BLUE, DIM = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255), (90, 98, 115)
FD = '/usr/share/fonts/truetype/dejavu/'
SANS = lambda n: ImageFont.truetype(FD + 'DejaVuSans.ttf', n); SANSB = lambda n: ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', n); MONO = lambda n: ImageFont.truetype(FD + 'DejaVuSansMono.ttf', n)
BAD = []
def spaced(d, xy, txt, font, fill, sp=6, anchor='mm'):   # letter-spaced kicker, centred
    w = sum(d.textlength(c, font=font) for c in txt) + sp * (len(txt) - 1); x = xy[0] - w / 2 if anchor == 'mm' else xy[0]
    for c in txt: d.text((x, xy[1]), c, font=font, fill=fill, anchor='lm'); x += d.textlength(c, font=font) + sp
    return w
def line(d, xy, txt, font, fill, anchor='mm', maxw=1760, name=''):
    w = d.textlength(txt, font=font)
    if w > maxw: BAD.append((name, txt[:50], int(w))); print(f'§CARD_OVERFLOW {name} "{txt[:60]}" {int(w)}px > {maxw}px')
    d.text(xy, txt, font=font, fill=fill, anchor=anchor); return w
def new(): im = Image.new('RGB', (1920, 1080), BG); return im, ImageDraw.Draw(im)
def save(im, name, voiced):
    if voiced:   # the subtitle band must stay empty
        band = im.crop((0, 850, 1920, 1080)); ex = band.getextrema()
        if any(e[1] > max(BG) + 2 for e in ex): print(f'§CARD_OVERFLOW {name} the subtitle band (y>=850) is not empty'); BAD.append((name, 'band', 0))
    im.save(os.path.join(OUT, name + '.png')); print(f'§CARD {name} voiced={voiced}')

# title (0b, silent) and the same card held for the owner's line (0c, voiced: dimmed a touch so the subtitle leads)
def title(dim=1.0):
    im, d = new(); y = 330
    spaced(d, (960, y), 'THE LONG MARCH  ·  PART I', SANSB(34), CORAL, 7)
    line(d, (960, y + 150), 'Revit — The Long March', SANSB(120), OFFW, name='title')
    line(d, (960, y + 270), 'Designer gestures, in a browser tab', SANS(40), GREY, name='title')
    if dim != 1.0: im = Image.blend(Image.new('RGB', im.size, BG), im, dim)
    return im
save(title(), 'title', False); save(title(0.55), 'title_hold', True)
# chapter cards
for k, t in [('CH 1', 'DRAW'), ('CH 2', 'CHANGE'), ('CH 3', 'HAND OFF')]:
    im, d = new(); spaced(d, (960, 420), 'REVIT — THE LONG MARCH  ·  ' + k, SANSB(34), CORAL, 7); line(d, (960, 560), t, SANSB(120), OFFW, name=k)
    save(im, 'ch_' + k.replace(' ', ''), False)
# 14: signed + speed — the recording run's own numbers, building, element count, machine
im, d = new()
spaced(d, (960, 210), 'SIGNED  ·  MEASURED ON THIS MACHINE', SANSB(32), CORAL, 6)
line(d, (960, 295), f'The op-log verifies: {F["signed_rows"]:,} signed rows', SANSB(50), OFFW, name='speed')
y = 395
def row(label, cells, col=OFFW):
    global y
    d.text((180, y), label, font=SANSB(30), fill=col, anchor='lm'); x = 640
    for c in cells: d.text((x, y), c, font=MONO(29), fill=col, anchor='lm'); x += 250
    y += 56
row('', ['walls', 'floor', 'roof', 'h=3.2', 'edit type'], GREY)
row(f'Duplex · {F["d_elements"]} elements', [f'{F["d_ms"][k]} ms' for k in ('walls', 'floor', 'roof', 'param', 'type')])
row(f'Hospital · {F["h_elements"]:,} elements', [f'{F["hw_ms"][k]} ms' for k in ('walls', 'floor', 'roof', 'param', 'type')])
y += 6
d.text((180, y), f'Duplex: the take you just saw (GPU). Hospital: W-DESIGNER-CHAIN re-run on this machine, {F["hw_date"]} (software GL).', font=SANS(25), fill=GREY, anchor='lm'); y += 44
rc = F.get('h_rider_classes') or []; RW = ' + '.join(x for x in [f'{rc.count("IfcDoor")} door' + ('s' if rc.count('IfcDoor') != 1 else '') if rc.count('IfcDoor') else '', f'{rc.count("IfcWindow")} window' + ('s' if rc.count('IfcWindow') != 1 else '') if rc.count('IfcWindow') else ''] if x)
if F.get('h_move_ms'): d.text((180, y), f'Hospital teaser take (GPU): a 0.5 m wall move carrying its {RW}, the slowest of three {F["h_move_ms"]} ms', font=SANS(25), fill=GREY, anchor='lm'); y += 44
d.text((180, y), f'Machine: {F["cpu"]} · {F["gpu"]} · {F["ram_gb"]} GB · Chrome {F["chrome"]}', font=SANS(25), fill=GREY, anchor='lm'); y += 44
if y > 830: print(f'§CARD_OVERFLOW speed y={y} reaches the subtitle band'); BAD.append(('speed', 'y', y))
for t in [F['cpu'], F['gpu']]: pass
save(im, 'speed', True)
# 15: honest card (SPEC_DESIGNER_PARITY §6 must-NOT list, as the storyboard words it)
im, d = new()
spaced(d, (960, 190), 'NOT IN PART I', SANSB(34), CORAL, 7)
for k, t in enumerate(['curtain walls, stairs, railings', 'parametric families', 'joins beyond one chain', 'doors in curved walls', '100k+ element models']):
    line(d, (960, 290 + k * 68), t, SANS(48), OFFW, name='honest')
spaced(d, (960, 680), 'PART II', SANSB(34), CORAL, 7)
line(d, (960, 750), 'your own models become the palette', SANSB(56), OFFW, name='honest')
save(im, 'honest', True)
# 16: trial invitation (house style 2026-12-01, English)
im, d = new()
line(d, (960, 330), 'Still on trial.', SANSB(80), OFFW, name='trial'); line(d, (960, 450), 'Testers are welcome.', SANSB(80), OFFW, name='trial')
line(d, (960, 590), 'Please contact red1org@gmail.com', SANS(48), CORAL, name='trial')
save(im, 'trial', True)
# 17: the last card — prior art read · credentials · guide · licence + contact · credits
im, d = new(); y = 170
def L(t, f, c, gap):
    global y; line(d, (120, y), t, f, c, anchor='lm', maxw=1680, name='last'); y += gap
spaced(d, (120, y), 'WHAT THIS LEARNED FROM  (read, clean room)', SANSB(30), CORAL, 5, anchor='lm'); y += 60
L('OCCT · web-ifc · IfcOpenShell · That Open Platform Designer (its public behaviour only) · Chili3D (public docs only)', SANS(29), OFFW, 48)
L('Revit is named only as the reference experience (a trademark of Autodesk, Inc.; no affiliation, nothing of it reverse engineered).', SANS(25), GREY, 76)
spaced(d, (120, y), 'CREDENTIALS  (the recording run, ' + F['date'] + ')', SANSB(30), CORAL, 5, anchor='lm'); y += 60
L('bim-ootb #3965 #3968 #3969 #3970 #3971 #3972 #3973 #3974 #3975', SANS(29), OFFW, 48)
L(f'takes: Hospital teaser {F["v_H"]} · Duplex chain {F["v_D"]} · offline {F["v_B"]}, outside requests {F["b_outside"]}', SANS(29), OFFW, 48)
L(f're-run here: W-DESIGNER-CHAIN Duplex {F["w_chain_d"]} · Hospital {F["w_chain_h"]} · W-WALL-SNAP {F["w_snap"]}', SANS(29), OFFW, 76)
spaced(d, (120, y), 'GUIDE', SANSB(30), CORAL, 5, anchor='lm'); y += 58
L(F['guide'], SANS(29), BLUE, 76)
L('Licence: MIT · red1org@gmail.com', SANSB(34), OFFW, 70)
L('Opening stills: Wikimedia Commons, public domain — "1967-10 红军时期夹金山" (1935) and "Long march Mao" (1947, R. Bury)', ImageFont.truetype('/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc', 25), GREY, 44)
L('Keys: eklee / qubodup, OpenGameArt "Single Key Press Sounds", CC BY 3.0 · voices: Kokoro (synthetic)', SANS(25), GREY, 44)
if y > 1040: print(f'§CARD_OVERFLOW last y={y}'); BAD.append(('last', 'y', y))
save(im, 'last', False)
print(f'§CARDS_VERDICT {"PASS" if not BAD else "FAIL"} overflow={len(BAD)}')
sys.exit(1 if BAD else 0)
