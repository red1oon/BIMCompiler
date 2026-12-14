#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART V "Blitzkrieg" (copied from Part IV): the drawn cards (PLAYBOOK C chapter-card typography: plain #0b0f17, kicker coral #FF6B78
# letter-spaced, title off-white #F3EEE8, grey sub-line, DejaVu Sans; nothing in the bottom 230 px of a voiced card = the subtitle band). Every number on a card is
# read from figures.json (facts.py: the recording run's own § lines + census.log) — none typed here. Each card is checked for overflow (§CARD_OVERFLOW = a FAIL).
# The progress card (16) is typed on row by row in compose.py (progress()), from the SAME text constants as here.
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

# 0b: the title (silent; it lies over the moving map, compose.py)
im, d = new(); y = 330
spaced(d, (960, y), 'THE LONG MARCH  ·  PART V', SANSB(34), CORAL, 7)
line(d, (960, y + 150), 'Revit — The Long March', SANSB(120), OFFW, name='title')
line(d, (960, y + 270), 'Blitzkrieg', SANS(40), GREY, name='title')
im.save(os.path.join(OUT, 'title_bg.png')); print('§CARD title_bg voiced=False')
# the same title on a transparent ground (compose lays it over the map push)
tl = Image.new('RGBA', (1920, 1080), (0, 0, 0, 0)); dt = ImageDraw.Draw(tl)
spaced(dt, (960, y), 'THE LONG MARCH  ·  PART V', SANSB(34), CORAL + (255,), 7)
dt.text((960, y + 150), 'Revit — The Long March', font=SANSB(120), fill=OFFW + (255,), anchor='mm'); dt.text((960, y + 270), 'Blitzkrieg', font=SANS(40), fill=(200, 205, 215, 255), anchor='mm')
tl.save(os.path.join(OUT, 'title_rgba.png')); print('§CARD title_rgba voiced=False')
for k, t in [('CH 1', 'SPEED'), ('CH 2', 'THE YELLOW LADDER'), ('CH 3', 'NO MORE BOXES')]:
    im, d = new(); spaced(d, (960, 420), 'REVIT — THE LONG MARCH  ·  ' + k, SANSB(34), CORAL, 7); line(d, (960, 560), t, SANSB(120), OFFW, name=k)
    save(im, 'ch_' + k.replace(' ', ''), False)

# 6: ONE ENGINE — the highlight only (house rule 2026-12-14: details in the guide): the bay and the railing size through the same engine; the takes' counted
# calls stay in the logs and the BUILD RESULT, not on the card
im, d = new()
spaced(d, (960, 200), 'ONE ENGINE', SANSB(40), CORAL, 8)
line(d, (960, 420), "a shed's bay", SANSB(64), OFFW, name='engine')
line(d, (960, 520), 'and a railing\'s balusters', SANSB(64), OFFW, name='engine')
line(d, (960, 640), 'are sized by the same engine', SANS(40), GREY, name='engine')
save(im, 'engine', True)

# 14b: THE CONQUEST TABLE (owner 2026-12-14: "a superior enemy conquest table can be used in Blitzkrieg"): ONLY this film's items (bim-ootb #3998–#4004), Revit
# framed as the stronger side. Verdicts only GROUND TAKEN / REVIT AHEAD. Wording from MODELLER_MASTER §VS-REVIT 2026-12-14; every Revit-side cell is a statement read on
# Autodesk's own Revit API pages (MODELLER_MASTER §REVIT-VAULT-STUDY table 1: a2, a3, b2–b4, d1, d2, d3, row c) — a statement not checked there is left out ("—").
CONQ = [
 ('a part resized without an editor', 'families edited in the Family Editor: parameters and types', 'a part from your own model, read as a bill of materials and sized by one engine', 'GROUND TAKEN'),
 ("a part's pieces counted as it grows", 'arrays driven by a count parameter', 'the count read off the part, or set by a cited rule', 'GROUND TAKEN'),
 ('every rule shows its evidence', "the author's own rules, not all of them readable from outside", 'each rule names where it comes from; a guess is yellow, switched as one row', 'GROUND TAKEN'),
 ('one engine, a shed bay to a baluster', '—', "the bay and the railing call the same sizing", 'GROUND TAKEN'),
 ('no placeholder boxes', '—', 'the real shape at once, or refused with the reason', 'GROUND TAKEN'),
 ('the Part IV findings', '—', 'a room saves, the fields stay clear, scale on a drawn wall says why not', 'GROUND TAKEN'),
 ('family depth', 'formulas, yes/no visibility, nested families', 'a rule read off the shape: no formulas, no switches, no nesting', 'REVIT AHEAD'),
 ('accuracy at scale', "the author's formulas and constraints decide every size", 'the yellow guess misses on big models (next card)', 'REVIT AHEAD'),
]
im, d = new()
spaced(d, (960, 64), 'THE CONQUEST TABLE  ·  REVIT, THE STRONGER SIDE', SANSB(30), CORAL, 5)
X = [70, 470, 1060, 1640]; y = 118
for k, t in enumerate(['ground', 'Revit', 'us now', 'verdict']): d.text((X[k], y), t, font=SANSB(24), fill=GREY, anchor='lm')
d.line([(60, y + 20), (1860, y + 20)], fill=DIM, width=2); y += 52
def wrapw(txt, font, mw):
    out, cur = [], ''
    for w_ in txt.split(' '):
        tt = (cur + ' ' + w_).strip()
        if d.textlength(tt, font=font) <= mw: cur = tt
        else: out.append(cur); cur = w_
    return out + [cur]
for g, rv, us, vd in CONQ:
    f1, f2_ = SANSB(22), SANS(21); c1, c2, c3 = wrapw(g, f1, X[1] - X[0] - 20), wrapw(rv, f2_, X[2] - X[1] - 24), wrapw(us, f2_, X[3] - X[2] - 24); n = max(len(c1), len(c2), len(c3))
    col = GREEN_ if vd == 'GROUND TAKEN' else (255, 120, 120)
    for j in range(n):
        if j < len(c1): d.text((X[0], y + j * 27), c1[j], font=f1, fill=OFFW, anchor='lm')
        if j < len(c2): d.text((X[1], y + j * 27), c2[j], font=f2_, fill=(190, 190, 195) if rv != '—' else DIM, anchor='lm')
        if j < len(c3): d.text((X[2], y + j * 27), c3[j], font=f2_, fill=OFFW, anchor='lm')
    d.text((X[3], y), vd, font=SANSB(22), fill=col, anchor='lm'); y += n * 27 + 16
d.line([(60, y - 6), (1860, y - 6)], fill=DIM, width=2)
line(d, (70, y + 18), '"—": no Revit statement checked against Autodesk\'s own documentation for this row (left out, not assumed). The details: the guide.', SANS(20), GREY, anchor='lm', maxw=1780, name='conquest')
y += 40
if y > 845: print(f'§CARD_OVERFLOW conquest y={y} reaches the subtitle band'); BAD.append(('conquest', 'y', y))
print(f'§CARD_CONQUEST rows={len(CONQ)} taken={sum(1 for r in CONQ if r[3] == "GROUND TAKEN")} revit_ahead={sum(1 for r in CONQ if r[3] == "REVIT AHEAD")} bottom_y={y}')
save(im, 'conquest', True)

# 14c (v3, owner 2026-12-14: "It be good to use that coloured graph in the film."): WHERE THE FRONT STANDS — the coordinator's Revit-gap chart, from the ONE data
# block in revit_gap_chart.py (each row names its witness; ESTIMATES, MODELLER_MASTER §SWITCH-READINESS); orange = "next: Normandy", a teaser, not a claim
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import revit_gap_chart
im, d = new(); print(revit_gap_chart.film_card(d, SANS, SANSB, spaced, line, BG, CORAL, OFFW, GREY))
save(im, 'front', True)

# 15: the honest card — the highlight of the census (W-FAMILY-YELLOW Y7 §FAMILY-SCORE, re-run here), never softened: where the yellow guess holds and where it
# misses at scale; the full table (every model, class and level) is in the guide and the BUILD RESULT (house rule 2026-12-14)
CE = F.get('census') or []
def cell(res, cls, lev): return next((r for r in CE if r['res'] == res and r['cls'] == cls and r['level'] == lev), None)
dw, hd = cell('Duplex', 'IfcWindow', 'DEFAULT'), cell('Hospital', 'IfcDoor', 'DEFAULT')
im, d = new()
spaced(d, (960, 150), 'HOW GOOD IS THE YELLOW GUESS?', SANSB(34), CORAL, 6)
line(d, (960, 230), "each part resized to its own model's other size, then compared", SANS(32), GREY, name='honest')
if dw and hd:
    line(d, (520, 380), "Duplex's windows", SANSB(46), OFFW, name='honest'); line(d, (1400, 380), "the hospital's doors", SANSB(46), OFFW, name='honest')
    line(d, (520, 500), f'{dw["match"]:,} right', SANSB(72), GREEN_, name='honest'); line(d, (520, 600), f'{dw["miss"]:,} wrong', SANSB(72), GREEN_, name='honest')
    line(d, (1400, 500), f'{hd["match"]:,} right', SANSB(72), (255, 120, 120), name='honest'); line(d, (1400, 600), f'{hd["miss"]:,} wrong', SANSB(72), (255, 120, 120), name='honest')
    line(d, (960, 730), 'the full census, every model and class, is in the film\'s build record', SANS(30), GREY, name='honest')
else: print('§CARD_OVERFLOW honest: the census rows are missing'); BAD.append(('honest', 'data', 0))
print(f'§CARD_HONEST duplex_windows={dw} hospital_doors={hd}')
save(im, 'honest', True)
# 17: trial invitation (house style)
im, d = new()
line(d, (960, 330), 'Still on trial.', SANSB(80), OFFW, name='trial'); line(d, (960, 450), 'Testers are welcome.', SANSB(80), OFFW, name='trial')
line(d, (960, 590), 'Please contact red1org@gmail.com', SANS(48), CORAL, name='trial')
save(im, 'trial', True)
# 19: the last card — credentials · licence · credits (every verdict read from figures.json; 'n/m' = n PASS / m FAIL)
import re
pf = lambda k: re.sub(r'(\d+) PASS / (\d+) FAIL', r'\1/\2', str(F.get(k)))
im, d = new(); y = 96
def L(t, f, c, gap):
    global y; line(d, (110, y), t, f, c, anchor='lm', maxw=1700, name='last'); y += gap
spaced(d, (110, y), 'CREDENTIALS  (the recording runs, ' + F['date'] + ')', SANSB(30), CORAL, 5, anchor='lm'); y += 56
L('bim-ootb #3998 (a room is not a clash partner) · #3999 (the bottom-left stack) · #4000 (S on a drawn wall)', SANS(26), OFFW, 42)
L('#4001 (a family is a BOM) · #4002 (the yellow ladder) · #4003 (one engine for bay and baluster) · #4004 (no LOD-200 box)', SANS(26), OFFW, 50)
L(f'takes: the shed {pf("v_S")} · Clinic {pf("v_C")} · Duplex {pf("v_D")} (PASS/FAIL) — every number on screen from their own log lines', SANS(26), OFFW, 42)
L(f're-run here (PASS/FAIL): W-FAMILY-BOM {pf("w_bom")} · W-FAMILY-BOM-REPLAY {pf("w_replay")} · W-FAMILY-YELLOW {pf("w_yellow")} + page {pf("w_yellow_page")} · W-BOM-ONE-ENGINE {pf("w_one")}', SANS(23), GREY, 34)
L(f'W-DXF-ADD-BAY {pf("w_bay")} · W-INSERT-NO-BOX {pf("w_insert")} · W-ROOM-SAVE {pf("w_room")} · W-LEDGER-CLEAR {pf("w_ledger")} · W-SCALE-DRAWN-KEY {pf("w_scale")}', SANS(23), GREY, 46)
L(f'ms on screen: the takes, on this machine: {F.get("cpu")} · {F.get("gpu")} · Chrome {F.get("chrome")}', SANS(23), GREY, 54)
L('The details: red1oon.github.io/BIMCompiler/ModellerGuide/#how-a-part-resizes-yellow-means-a-guess-you-can-switch', SANSB(23), BLUE, 44)
L('Licence: MIT · red1org@gmail.com', SANSB(32), OFFW, 58)
L('Opening map: "Northwestern Europe, 1940 — Campaign in the West, situation on 16 May and operations since 10 May",', SANS(23), GREY, 34)
L('  The History Department, United States Military Academy (West Point atlas), public domain, via Wikimedia Commons', SANS(23), GREY, 42)
L('The shed: the BricsCAD 2D-to-BIM film\'s model (only its 3D model and "Add a bay" are shown here)', SANS(23), GREY, 36)
L('Keys: eklee / qubodup, OpenGameArt "Single Key Press Sounds", CC BY 3.0 · voices: Kokoro (synthetic)', SANS(23), GREY, 36)
L('Revit is named as the reference experience only (clean room: public behaviour, IFC, our own code).', SANS(23), GREY, 36)
if y > 1040: print(f'§CARD_OVERFLOW last y={y}'); BAD.append(('last', 'y', y))
save(im, 'last', False)
print(f'§CARDS_VERDICT {"PASS" if not BAD else "FAIL"} overflow={len(BAD)}')
sys.exit(1 if BAD else 0)
