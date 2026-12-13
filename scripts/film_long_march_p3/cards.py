#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART III (copied from Part II): the drawn cards (PLAYBOOK C chapter-card typography: plain #0b0f17, kicker coral #FF6B78
# letter-spaced, title off-white #F3EEE8, grey sub-line, DejaVu Sans; nothing in the bottom 230 px of a voiced card = the subtitle band). Every number on a card is
# read from figures.json (facts.py: the recording run's own § lines + census.log) — none typed here. Each card is checked for overflow (§CARD_OVERFLOW = a FAIL).
# The progress card (14b) is typed on row by row in compose.py (progress()), from the SAME text constants as here.
# usage: python3 cards.py <work dir> -> <work>/cards/<name>.png ; read §CARD lines.
import sys, os, json
from PIL import Image, ImageDraw, ImageFont
W = sys.argv[1]; OUT = os.path.join(W, 'cards'); os.makedirs(OUT, exist_ok=True)
F = json.load(open(os.path.join(W, 'figures.json'))); VER = F.get('verdicts') or {}
BG, CORAL, OFFW, GREY, BLUE, DIM, AMBER_, GREEN_ = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255), (90, 98, 115), (255, 183, 77), (120, 220, 150)
FD = '/usr/share/fonts/truetype/dejavu/'
SANS = lambda n: ImageFont.truetype(FD + 'DejaVuSans.ttf', n); SANSB = lambda n: ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', n); MONO = lambda n: ImageFont.truetype(FD + 'DejaVuSansMono.ttf', n)
BAD = []
def spaced(d, xy, txt, font, fill, sp=6, anchor='mm'):
    w = sum(d.textlength(c, font=font) for c in txt) + sp * (len(txt) - 1); x = xy[0] - w / 2 if anchor == 'mm' else xy[0]
    for c in txt: d.text((x, xy[1]), c, font=font, fill=fill, anchor='lm'); x += d.textlength(c, font=font) + sp
    return w
def line(d, xy, txt, font, fill, anchor='mm', maxw=1760, name=''):
    w = d.textlength(txt, font=font)
    if w > maxw: BAD.append((name, txt[:50], int(w))); print(f'§CARD_OVERFLOW {name} "{txt[:60]}" {int(w)}px > {maxw}px')
    d.text(xy, txt, font=font, fill=fill, anchor=anchor); return w
def new(): im = Image.new('RGB', (1920, 1080), BG); return im, ImageDraw.Draw(im)
def save(im, name, voiced):
    if voiced:
        band = im.crop((0, 850, 1920, 1080)); ex = band.getextrema()
        if any(e[1] > max(BG) + 2 for e in ex): print(f'§CARD_OVERFLOW {name} the subtitle band (y>=850) is not empty'); BAD.append((name, 'band', 0))
    im.save(os.path.join(OUT, name + '.png')); print(f'§CARD {name} voiced={voiced}')
f2 = lambda v: f'{v:.3f}'.rstrip('0').rstrip('.') if isinstance(v, (int, float)) else 'n/a'

# 0b: the title (silent; the morph runs under its fade, compose.py)
im, d = new(); y = 330
spaced(d, (960, y), 'THE LONG MARCH  ·  PART III', SANSB(34), CORAL, 7)
line(d, (960, y + 150), 'Revit — The Long March', SANSB(120), OFFW, name='title')
line(d, (960, y + 270), 'Scale the Great Wall', SANS(40), GREY, name='title')
save(im, 'title', False)
for k, t in [('CH 1', 'THE DOOR'), ('CH 2', 'THE RULE'), ('CH 3', 'THE TYPE'), ('CH 4', 'HAND OFF')]:
    im, d = new(); spaced(d, (960, 420), 'REVIT — THE LONG MARCH  ·  ' + k, SANSB(34), CORAL, 7); line(d, (960, 560), t, SANSB(120), OFFW, name=k)
    save(im, 'ch_' + k.replace(' ', ''), False)

# 0c / 14: Part II's PRIOR ART table (card 17a, built). 'red' = as built, the families row lit (the wall); 'green' = that row turned green, ONLY when take R
# asserted F12–F15 (FLEX, REFUSE, SIBLING, TYPE). Every other cell is Part II's, unchanged. Voiced (0c, 14): the table ends above the subtitle band.
F12_15 = all(VER.get(k) is True for k in ('FLEX', 'REFUSE', 'SIBLING', 'TYPE'))
def prior(mode):
    im, d = new(); RED_ = (255, 120, 120)
    spaced(d, (960, 52), 'PRIOR ART  ·  HOW WE COMPARE  (public sources only, clean room)', SANSB(28), CORAL, 5)
    C0, C1, C2 = 70, 600, 1150
    d.text((C0, 100), 'Capability', font=SANSB(24), fill=GREY, anchor='lm'); d.text((C1, 100), 'That Open Designer (public docs)', font=SANSB(24), fill=GREY, anchor='lm'); d.text((C2, 100), 'Ours (witnessed)', font=SANSB(24), fill=GREY, anchor='lm')
    d.line([(C0, 120), (1850, 120)], fill=DIM, width=2)
    fam = ('Parametric families', 'claimed by their CEO, not in docs', 'not yet', RED_) if mode == 'red' else \
          ('Parametric families', 'claimed by their CEO, not in docs', 'yes: sizes by a rule read off your own parts', GREEN_)
    ROWS = [
     ('Walls: line, rectangle, arc', 'yes: "a line, a rectangle or an arc"', 'yes, and snaps to the building\'s own walls', GREEN_),
     ('A door of a chosen type into a wall', 'yes: "a door of the chosen type"', 'yes, the type taken from your own model', GREEN_),
     ('Floors, ceilings, roofs', 'yes (docs menu)', 'yes: pick the walls, floor and hip roof follow', GREEN_),
     ('Edit a type, every one follows', 'yes (docs menu)', 'yes: one signed row, one undo', GREEN_),
     fam,
     ('Every change in the history', 'yes: "every save a version"', 'signed chain; the author shown in team mode only', AMBER_),
     ('Sync back to Revit / Rhino', 'yes: two-way, plug-ins', 'IFC hand-off only', AMBER_),
     ('Scale', '572,000 elements, ~78 s (their test)', 'largest measured ~63,000 elements', AMBER_),
     ('MEP', '"planned"', 'rule-mined walkers place and route it', GREEN_),
     ('Offline', 'not stated', 'the whole Modeller, palette included', GREEN_),
     ('Licence', 'kits open; platform paid, agents metered', 'MIT end to end, no metering', GREEN_),
    ]
    y = 150
    for cap, theirs, ours, col in ROWS:
        lit = cap == 'Parametric families'
        if lit: d.rounded_rectangle([C0 - 18, y - 22, 1870, y + 22], 8, fill=(40, 22, 28) if mode == 'red' else (18, 40, 28), outline=col, width=3)
        dim = (OFFW if lit else (150, 150, 150))
        line(d, (C0, y), cap, SANSB(24) if lit else SANS(24), dim, anchor='lm', maxw=C1 - C0 - 20, name='prior')
        line(d, (C1, y), theirs, SANS(24), dim, anchor='lm', maxw=C2 - C1 - 20, name='prior')
        d.ellipse([C2 - 4, y - 7, C2 + 10, y + 7], fill=col)
        line(d, (C2 + 26, y), ours, SANSB(24) if lit else SANS(24), col if lit else tuple(int(c * 0.7) for c in col), anchor='lm', maxw=1850 - C2 - 26, name='prior')
        y += 44
    d.line([(C0, y - 16), (1850, y - 16)], fill=DIM, width=2); y += 14
    spaced(d, (C0, y), 'ON OUR ROADMAP', SANSB(24), CORAL, 4, anchor='lm'); y += 40
    if mode == 'red': rm = 'parametric families · curtain walls, stairs, railings · floor / roof / covering palette types · a storey picker (new walls stand at height 0)'
    else: rm = 'curtain walls, stairs, railings (parts that gain pieces) · floor / roof / covering palette types · a storey picker (new walls stand at height 0)'
    line(d, (C0, y), rm, SANS(23), AMBER_, anchor='lm', maxw=1780, name='prior'); y += 36
    line(d, (C0, y), 'an author on every change · sync back to Revit · scale past the ~63,000 elements measured', SANS(23), AMBER_, anchor='lm', maxw=1780, name='prior'); y += 40
    line(d, (C0, y), 'Their side: docs.thatopen.com and AEC Magazine, read 2026-12-11 (their behaviour only). Revit is the reference experience only.', SANS(20), GREY, anchor='lm', maxw=1780, name='prior'); y += 30
    if y > 840: print(f'§CARD_OVERFLOW prior_{mode} y={y} reaches the subtitle band'); BAD.append(('prior', 'y', y))
    print(f'§CARD_PRIOR mode={mode} families_row={"green" if mode == "green" else "red"} F12_15_asserted={F12_15} bottom_y={y}')
    return im
save(prior('red'), 'prior_red', True)
if F12_15: save(prior('green'), 'prior_green', True)
else: print('§CARD_PRIOR green NOT drawn: take R did not assert F12–F15 (the row stays red; beat 14 is cut by cues.py)')

# 7: the rule — the door's own planes (§FAM-FLEX before / after, take R): the frame bands kept, the slice between them stretched. A still diagram to scale.
FX = F.get('flex') or {}; B0, B1 = FX.get('before') or {}, FX.get('after') or {}
def door(d, x0, ybase, pw, pz, k, label, hi):
    # pw / pz: planes from the min (m); the widest gap on each axis is the stretch slice; the rest are kept bands (frame)
    def gap(pl):
        g, gi = 0, 1
        for i in range(1, len(pl)):
            if pl[i] - pl[i - 1] > g: g, gi = pl[i] - pl[i - 1], i
        return gi
    gw, gz = gap(pw), gap(pz); Wd, Hd = pw[-1] * k, pz[-1] * k
    d.rectangle([x0, ybase - Hd, x0 + Wd, ybase], fill=(70, 78, 96))
    sx0, sx1, sz1 = x0 + pw[gw - 1] * k, x0 + pw[gw] * k, ybase - pz[gz] * k
    d.rectangle([sx0, sz1, sx1, ybase], fill=hi)                      # the stretch slice (leaf)
    for i in range(len(pw)): d.line([(x0 + pw[i] * k, ybase - Hd - 10), (x0 + pw[i] * k, ybase + 10)], fill=GREY, width=1)
    d.text((x0 + Wd / 2, ybase + 40), label, font=SANSB(28), fill=OFFW, anchor='mm')
    d.text((x0 + Wd / 2, ybase + 78), f'w {f2(pw[-1])} m: frame {f2(pw[gw - 1])} · leaf {f2(pw[gw] - pw[gw - 1])} · frame {f2(pw[-1] - pw[gw])}', font=SANS(23), fill=GREY, anchor='mm')
im, d = new()
spaced(d, (960, 90), 'THE RULE, READ OFF THE DOOR ITSELF', SANSB(32), CORAL, 6)
line(d, (960, 150), 'stretch only where nothing crosses: the frame bands keep their size', SANS(32), OFFW, name='rule')
if B0.get('pw') and B1.get('pw') and B0.get('pz'):
    k = 210; yb = 700
    door(d, 420, yb, B0['pw'], B0['pz'], k, f'"{(F.get("D") or {}).get("name")}" as harvested', (60, 110, 150))
    door(d, 1100, yb, B1['pw'], B1['pz'], k, f'typed w={f2(B1.get("w"))}', (90, 170, 220))
    d.text((960, 410), '→', font=SANSB(80), fill=CORAL, anchor='mm')
else: print('§CARD_OVERFLOW rule: no §FAM-FLEX planes'); BAD.append(('rule', 'data', 0))
save(im, 'rule', True)

# 8: the sibling (§FAM-SIBLING, take R): the narrower door's own mesh flexed to the wider door's width, plane by plane against the wider door's own mesh
SB = F.get('sibling') or {}
im, d = new()
spaced(d, (960, 120), "THE SAME DOOR AT THE MODEL'S OTHER SIZE", SANSB(32), CORAL, 6)
if SB:
    rows = [('', 'width planes (m)', 'height planes (m)', GREY),
            (f'"{SB["d"]}" as harvested', ' '.join(f2(v) for v in SB['source']['w']), ' '.join(f2(v) for v in SB['source']['h']), OFFW),
            (f'  flexed to w = {f2(SB["sw"])}', ' '.join(f2(v) for v in SB['flexed']['w']), ' '.join(f2(v) for v in SB['flexed']['h']), BLUE),
            (f'"{SB["s"]}" from the model', ' '.join(f2(v) for v in SB['sib']['w']), ' '.join(f2(v) for v in SB['sib']['h']), OFFW)]
    y = 280
    for a, b, c, col in rows:
        d.text((150, y), a, font=SANSB(32) if col != GREY else SANSB(26), fill=col, anchor='lm'); d.text((860, y), b, font=MONO(32), fill=col, anchor='lm'); d.text((1450, y), c, font=MONO(32), fill=col, anchor='lm'); y += 90
    same = VER.get('SIBLING') is True
    line(d, (960, y + 50), ('the flexed door lands on the wider door, plane by plane (≤ 0.1 mm)' if same else 'n/a'), SANSB(36), GREEN_ if same else GREY, name='sibling')
    line(d, (960, y + 110), 'both meshes harvested from Duplex · no one entered a plane', SANS(28), GREY, name='sibling')
else: print('§CARD_OVERFLOW sibling: no §FAM-SIBLING'); BAD.append(('sibling', 'data', 0))
save(im, 'sibling', True)

# 15: honest card (storyboard wording, SPEC_DESIGNER_PARITY §6 must-NOT)
im, d = new()
spaced(d, (960, 120), 'NOT YET', SANSB(34), CORAL, 7)
for k, t in enumerate(['parts that gain pieces as they grow (glazing bars, balusters, treads:', 'railings, curtain walls, stairs)', 'round parts like pipe fittings', 'depth', 'sloped parts',
                       'furniture and beams in the palette', 'a door whose hole is baked into a raw IFC wall', "changing a door's design"]):
    line(d, (960, 210 + k * 72), t, SANS(44), OFFW, name='honest')
save(im, 'honest', True)
# 17: trial invitation (house style)
im, d = new()
line(d, (960, 330), 'Still on trial.', SANSB(80), OFFW, name='trial'); line(d, (960, 450), 'Testers are welcome.', SANSB(80), OFFW, name='trial')
line(d, (960, 590), 'Please contact red1org@gmail.com', SANS(48), CORAL, name='trial')
save(im, 'trial', True)
# 17b: the last card — credentials · licence · credits
im, d = new(); y = 150
def L(t, f, c, gap):
    global y; line(d, (120, y), t, f, c, anchor='lm', maxw=1680, name='last'); y += gap
spaced(d, (120, y), 'CREDENTIALS  (the recording run, ' + F['date'] + ')', SANSB(30), CORAL, 5, anchor='lm'); y += 60
L('bim-ootb #3982 (a harvested door becomes a family) · #3983 (door and window types) · #3984 (the family set lit)', SANS(28), OFFW, 48)
L(f'take R (Duplex, the film\'s picture): {F.get("v_R")} · same-run checks, every number on screen from its own log lines', SANS(28), OFFW, 48)
L(f're-run here: W-DESIGNER-CHAIN Part III {F.get("w_chain")} (the family set lit included)', SANS(28), OFFW, 48)
L(f'W-FAMILY-FLEX (Duplex meshes) {F.get("w_flex")} · W-FAMILY-TYPE {F.get("w_type")}', SANS(28), OFFW, 76)
L(f'every ms on screen: take R, Duplex ({F.get("elements")} elements), on this machine:', SANS(25), GREY, 40)
L(f'{F.get("cpu")} · {F.get("gpu")} · Chrome {F.get("chrome")}', SANS(25), GREY, 66)
L('Licence: MIT · red1org@gmail.com', SANSB(34), OFFW, 70)
L('Opening still: Wikimedia Commons, public domain — Sha Fei, "Battle of Chajianling, Great Wall, Laiyuan, Hebei, autumn 1937"', SANS(25), GREY, 44)
L('Keys: eklee / qubodup, OpenGameArt "Single Key Press Sounds", CC BY 3.0 · voices: Kokoro (synthetic)', SANS(25), GREY, 44)
L('Revit is named as the reference experience only (clean room: public behaviour, IFC, our own code).', SANS(25), GREY, 44)
if y > 1040: print(f'§CARD_OVERFLOW last y={y}'); BAD.append(('last', 'y', y))
save(im, 'last', False)
print(f'§CARDS_VERDICT {"PASS" if not BAD else "FAIL"} overflow={len(BAD)}')
sys.exit(1 if BAD else 0)
