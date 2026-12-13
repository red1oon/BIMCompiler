#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART II (copied from Part I): the drawn cards (PLAYBOOK C chapter-card typography: plain #0b0f17, kicker coral #FF6B78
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
    spaced(d, (960, y), 'THE LONG MARCH  ·  PART II', SANSB(34), CORAL, 7)
    line(d, (960, y + 150), 'Revit — The Long March', SANSB(120), OFFW, name='title')
    line(d, (960, y + 270), 'Your own models become the palette', SANS(40), GREY, name='title')
    if dim != 1.0: im = Image.blend(Image.new('RGB', im.size, BG), im, dim)
    return im
save(title(), 'title', False); save(title(0.55), 'title_hold', True)
# chapter cards
for k, t in [('CH 1', 'HARVEST'), ('CH 2', 'DRAW WITH THEM'), ('CH 3', 'CHANGE'), ('CH 4', 'HAND OFF')]:
    im, d = new(); spaced(d, (960, 420), 'REVIT — THE LONG MARCH  ·  ' + k, SANSB(34), CORAL, 7); line(d, (960, 560), t, SANSB(120), OFFW, name=k)
    save(im, 'ch_' + k.replace(' ', ''), False)
# 14: signed + speed — the recording run's own numbers, building, element count, machine
im, d = new()
spaced(d, (960, 210), 'SIGNED  ·  MEASURED ON THIS MACHINE', SANSB(32), CORAL, 6)
line(d, (960, 295), f'The op-log verifies: {F["signed_rows"]:,} signed rows', SANSB(50), OFFW, name='speed')
y = 400
def row(cells, col, x0=150, dx=272):
    global y; x = x0
    for c in cells: d.text((x, y), c, font=MONO(29) if col != GREY else SANSB(28), fill=col, anchor='lm'); x += dx
    y += 58
K = ('add', 'walls', 'door', 'floor', 'roof', 'type')
row(['add types', 'walls', 'door', 'floor', 'roof', 'edit type'], GREY)
row([(f'{F["p_ms"][k]} ms' if F['p_ms'].get(k) is not None else 'n/a') for k in K], OFFW)
y += 10
W_, D_ = F['W'] or {}, F['D'] or {}
d.text((150, y), f'Duplex, {F["p_elements"]} elements: {F["add_entries"]} types added · wall type "{W_.get("name")}" Σ {W_.get("t")} m', font=SANS(25), fill=GREY, anchor='lm'); y += 44
d.text((150, y), f'door type "{D_.get("name")}" · the take you just saw (GPU) · the app\'s own commit lines', font=SANS(25), fill=GREY, anchor='lm'); y += 44
d.text((150, y), f'Machine: {F["cpu"]} · {F["gpu"]} · {F["ram_gb"]} GB · Chrome {F["chrome"]}', font=SANS(25), fill=GREY, anchor='lm'); y += 44
if y > 830: print(f'§CARD_OVERFLOW speed y={y} reaches the subtitle band'); BAD.append(('speed', 'y', y))
save(im, 'speed', True)
# 15: honest card (RESUME HERE "NOT built (must not be claimed)")
im, d = new()
spaced(d, (960, 230), 'NOT YET', SANSB(34), CORAL, 7)
for k, t in enumerate(['palette types for floors, roofs and coverings', 'a door standing free, outside any wall', 'a door type whose opening is baked into a raw IFC wall']):
    line(d, (960, 340 + k * 80), t, SANS(50), OFFW, name='honest')
save(im, 'honest', True)
# 16: trial invitation (house style 2026-12-01, English)
im, d = new()
line(d, (960, 330), 'Still on trial.', SANSB(80), OFFW, name='trial'); line(d, (960, 450), 'Testers are welcome.', SANSB(80), OFFW, name='trial')
line(d, (960, 590), 'Please contact red1org@gmail.com', SANS(48), CORAL, name='trial')
save(im, 'trial', True)
# 17a: PRIOR ART as a table (owner 2026-12-13: "give in table for easy comparison reference and noting of gaps that our roadmap be pending to chase, also
# our main diff novelty"). Every cell is EXTRACTED: their side = BIMCompiler prompts/MODELLER_MASTER.md §TOP-STUDY RESULT 2026-12-11 (clean room, public
# pages only: docs.thatopen.com + aecmag.com, quoted there); our side = that study's rows re-scored by what Parts I and II witnessed (W-DESIGNER-CHAIN
# Part I + PART=2, takes P / Q). Silent card.
im, d = new()
GREEN, AMBER, RED_ = (120, 220, 150), (255, 196, 90), (255, 120, 120)
spaced(d, (960, 62), 'PRIOR ART  ·  HOW WE COMPARE  (public sources only, clean room)', SANSB(30), CORAL, 5)
C0, C1, C2 = 70, 600, 1150
d.text((C0, 118), 'Capability', font=SANSB(26), fill=GREY, anchor='lm'); d.text((C1, 118), 'That Open Designer (public docs)', font=SANSB(26), fill=GREY, anchor='lm'); d.text((C2, 118), 'Ours (witnessed)', font=SANSB(26), fill=GREY, anchor='lm')
d.line([(C0, 140), (1850, 140)], fill=DIM, width=2)
ROWS = [
 ('Walls: line, rectangle, arc', 'yes: "a line, a rectangle or an arc"', 'yes, and snaps to the building\'s own walls', GREEN),
 ('A door of a chosen type into a wall', 'yes: "a door of the chosen type"', 'yes, the type taken from your own model', GREEN),
 ('Floors, ceilings, roofs', 'yes (docs menu)', 'yes: pick the walls, floor and hip roof follow', GREEN),
 ('Edit a type, every one follows', 'yes (docs menu)', 'yes: one signed row, one undo', GREEN),
 ('Parametric families', 'claimed by their CEO, not in docs', 'not yet', RED_),
 ('Every change in the history', 'yes: "every save a version"', 'signed chain; the author shown in team mode only', AMBER),
 ('Sync back to Revit / Rhino', 'yes: two-way, plug-ins', 'IFC hand-off only', AMBER),
 ('Scale', '572,000 elements, ~78 s (their test)', 'largest measured ~63,000 elements', AMBER),
 ('MEP', '"planned"', 'rule-mined walkers place and route it', GREEN),
 ('Offline', 'not stated', 'the whole Modeller, palette included', GREEN),
 ('Licence', 'kits open; platform paid, agents metered', 'MIT end to end, no metering', GREEN),
]
y = 172
for cap, theirs, ours, col in ROWS:
    line(d, (C0, y), cap, SANS(25), OFFW, anchor='lm', maxw=C1 - C0 - 20, name='prior')
    line(d, (C1, y), theirs, SANS(25), OFFW, anchor='lm', maxw=C2 - C1 - 20, name='prior')
    d.ellipse([C2 - 4, y - 7, C2 + 10, y + 7], fill=col)
    line(d, (C2 + 26, y), ours, SANS(25), col, anchor='lm', maxw=1850 - C2 - 26, name='prior')
    y += 47
d.line([(C0, y - 18), (1850, y - 18)], fill=DIM, width=2); y += 16
spaced(d, (C0, y), 'OUR DIFFERENCE', SANSB(26), CORAL, 4, anchor='lm'); y += 44
line(d, (C0, y), 'Your own models are the palette. Every change is one signed row in ONE log that 4D, 5D cost and the ERP ledger fold from.', SANS(27), OFFW, anchor='lm', maxw=1780, name='prior'); y += 40
line(d, (C0, y), 'Offline, no server, MIT.', SANS(27), OFFW, anchor='lm', maxw=1780, name='prior'); y += 56
spaced(d, (C0, y), 'ON OUR ROADMAP  (the gaps above, and ours)', SANSB(26), CORAL, 4, anchor='lm'); y += 44
line(d, (C0, y), 'parametric families · curtain walls, stairs, railings · floor / roof / covering palette types · a storey picker (new walls stand at height 0)', SANS(25), AMBER, anchor='lm', maxw=1780, name='prior'); y += 38
line(d, (C0, y), 'an author on every change · sync back to Revit · scale past the ~63,000 elements measured', SANS(25), AMBER, anchor='lm', maxw=1780, name='prior'); y += 52
line(d, (C0, y), 'Also: Chili3D (open browser CAD on OpenCascade, AGPL-3.0, alpha), not compared row by row. Built on / checked with: OCCT · web-ifc · IfcOpenShell.', SANS(22), GREY, anchor='lm', maxw=1780, name='prior'); y += 34
line(d, (C0, y), 'Their side: docs.thatopen.com and AEC Magazine, read 2026-12-11 (their behaviour only; no account, no app code). Revit is the reference experience only.', SANS(22), GREY, anchor='lm', maxw=1780, name='prior'); y += 34
if y > 1060: print(f'§CARD_OVERFLOW prior y={y}'); BAD.append(('prior', 'y', y))
print(f'§CARD_PRIOR rows={len(ROWS)} green={sum(1 for r in ROWS if r[3] == GREEN)} amber={sum(1 for r in ROWS if r[3] == AMBER)} red={sum(1 for r in ROWS if r[3] == RED_)} bottom_y={y}')
save(im, 'prior', False)
# 17: the last card — credentials · guide · licence + contact · credits (prior art: card 17a)
im, d = new(); y = 170
def L(t, f, c, gap):
    global y; line(d, (120, y), t, f, c, anchor='lm', maxw=1680, name='last'); y += gap
spaced(d, (120, y), 'CREDENTIALS  (the recording run, ' + F['date'] + ')', SANSB(30), CORAL, 5, anchor='lm'); y += 60
L('bim-ootb #3976 #3977 #3978 #3979 (Part I: #3965 – #3975)', SANS(29), OFFW, 48)
L(f'takes: Duplex palette chain {F["v_P"]} · offline {F["v_Q"]}, outside requests {F["q_outside"]}', SANS(29), OFFW, 48)
L(f're-run here: W-DESIGNER-CHAIN Part II {F["w_chain"]} · W-PAINT-COHERENCE {F["w_paint"]}', SANS(29), OFFW, 76)
spaced(d, (120, y), 'GUIDE', SANSB(30), CORAL, 5, anchor='lm'); y += 58
L(F['guide'], SANS(29), BLUE, 76)
L('Licence: MIT · red1org@gmail.com', SANSB(34), OFFW, 70)
L('Opening still: Wikimedia Commons, public domain — "Mao Tse-tung by Edgar Snow, 1936" (Bao\'an, Shaanxi)', SANS(25), GREY, 44)
L('Keys: eklee / qubodup, OpenGameArt "Single Key Press Sounds", CC BY 3.0 · voices: Kokoro (synthetic)', SANS(25), GREY, 44)
if y > 1040: print(f'§CARD_OVERFLOW last y={y}'); BAD.append(('last', 'y', y))
save(im, 'last', False)
print(f'§CARDS_VERDICT {"PASS" if not BAD else "FAIL"} overflow={len(BAD)}')
sys.exit(1 if BAD else 0)
