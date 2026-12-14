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

# 6: ONE ENGINE — the one module both the bay and the railing call, with the takes' own counted calls
CS, CC, BY = F.get('calls_S') or {}, F.get('calls_C') or {}, F.get('bay') or {}
im, d = new()
spaced(d, (960, 120), 'ONE ENGINE', SANSB(34), CORAL, 7)
line(d, (960, 250), 'viewer/bom_engine/bom_strategies.js', MONO(46), OFFW, name='engine')
line(d, (960, 330), 'REPEAT  ·  SPAN', SANSB(40), BLUE, name='engine')
d.line([(560, 380), (430, 470)], fill=DIM, width=3); d.line([(1360, 380), (1490, 470)], fill=DIM, width=3)
line(d, (430, 520), "the shed's bay (bay_add.js)", SANSB(34), OFFW, name='engine'); line(d, (1490, 520), "the railing's balusters (family_flex.js)", SANSB(34), OFFW, name='engine')
line(d, (430, 580), f'take S: REPEAT ×{CS.get("REPEAT")} · SPAN ×{CS.get("SPAN")}', MONO(30), GREY, name='engine'); line(d, (1490, 580), f'take C: REPEAT ×{CC.get("REPEAT")} · SPAN ×{CC.get("SPAN")}', MONO(30), GREY, name='engine')
line(d, (430, 630), f'one bay of {BY.get("pitch")} m · {BY.get("copies")} parts copied', SANS(26), GREY, name='engine'); line(d, (1490, 630), 'one resize: the run recounted', SANS(26), GREY, name='engine')
line(d, (960, 740), 'calls counted on the one object the page loaded (window.BomStrategies)', SANS(26), GREY, name='engine')
save(im, 'engine', True)

# 14b: THE CONQUEST TABLE (owner 2026-12-14: "a superior enemy conquest table can be used in Blitzkrieg"): ONLY this film's items (bim-ootb #3998–#4004), Revit
# framed as the stronger side. Verdicts only GROUND TAKEN / REVIT AHEAD. Wording from MODELLER_MASTER §VS-REVIT 2026-12-14; every Revit-side cell is a statement read on
# Autodesk's own Revit API pages (MODELLER_MASTER §REVIT-VAULT-STUDY table 1: a2, a3, b2–b4, d1, d2, d3, row c) — a statement not checked there is left out ("—").
CONQ = [
 ('a part resized without an editor', 'families edited in the Family Editor: parameters, types (FamilyManager)', 'a harvested part read as a bill of materials, sized by one engine (#4001)', 'GROUND TAKEN'),
 ("a part's pieces counted as it grows", 'arrays driven by a count parameter (BaseArray.Label)', 'the count read off the part: keep pitch, fixed number, max gap by a cited rule (#4002)', 'GROUND TAKEN'),
 ('every rule shows its evidence', "the author's rules; the API gives parameters, formulas, labelled and locked dimensions — not the editor's own sketch constraints", 'sibling · IFC · shape · convention · default (yellow), switched as one row (#4002)', 'GROUND TAKEN'),
 ('one engine, a shed bay to a baluster', '—', "the bay and the railing call the same REPEAT / SPAN (#4003)", 'GROUND TAKEN'),
 ('no placeholder boxes', '—', 'a real mesh at once, or refused with the reason (#4004)', 'GROUND TAKEN'),
 ('the Part IV findings', '—', 'a room is not a clash partner · the fields clear of the ledger · S on a drawn wall refused (#3998–#4000)', 'GROUND TAKEN'),
 ('family depth', 'formulas (FamilyParameter.Formula), yes/no visibility (associated parameters), nested families', 'a rule read off the mesh: no formulas, no visibility switches, no nesting', 'REVIT AHEAD'),
 ('accuracy at scale', "the author's formulas and constraints decide every size", 'the yellow default misses at scale (the census, next card)', 'REVIT AHEAD'),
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
line(d, (70, y + 18), '"—": no Revit statement checked against Autodesk\'s own documentation for this row (left out, not assumed).', SANS(20), GREY, anchor='lm', maxw=1780, name='conquest')
y += 40
if y > 845: print(f'§CARD_OVERFLOW conquest y={y} reaches the subtitle band'); BAD.append(('conquest', 'y', y))
print(f'§CARD_CONQUEST rows={len(CONQ)} taken={sum(1 for r in CONQ if r[3] == "GROUND TAKEN")} revit_ahead={sum(1 for r in CONQ if r[3] == "REVIT AHEAD")} bottom_y={y}')
save(im, 'conquest', True)

# 15: the honest card — the accuracy census as measured (W-FAMILY-YELLOW Y7 §FAMILY-SCORE, re-run here): held-out sibling pairs, match / mismatch
CE = F.get('census') or []
im, d = new()
spaced(d, (960, 70), 'THE ACCURACY CENSUS, AS MEASURED', SANSB(32), CORAL, 6)
line(d, (960, 118), 'a part resized to its own model\'s other size, compared plane by plane (held-out sibling pairs: match / mismatch)', SANS(25), GREY, name='honest')
rows = [r for r in CE if r['level'] in ('SHAPE', 'DEFAULT') and (r['match'] + r['miss']) > 0]
order = {'Duplex': 0, 'Clinic': 1, 'HHS': 2, 'Hospital': 3, 'SampleCastle': 4}
rows.sort(key=lambda r: (r['level'] != 'SHAPE', order.get(r['res'], 9), r['cls']))
x0, y = 150, 175; d.text((x0, y), 'level', font=SANSB(24), fill=GREY, anchor='lm'); d.text((x0 + 200, y), 'model', font=SANSB(24), fill=GREY, anchor='lm'); d.text((x0 + 480, y), 'class', font=SANSB(24), fill=GREY, anchor='lm'); d.text((x0 + 900, y), 'match', font=SANSB(24), fill=GREY, anchor='rm'); d.text((x0 + 1100, y), 'mismatch', font=SANSB(24), fill=GREY, anchor='rm')
y += 34; LH = 31 if len(rows) <= 21 else 26; FS = 23 if len(rows) <= 21 else 20
for r in rows:
    holds = r['miss'] == 0; col = GREEN_ if holds else ((255, 120, 120) if r['miss'] > r['match'] else AMBER_)
    d.text((x0, y), r['level'], font=SANS(FS), fill=AMBER_ if r['level'] == 'DEFAULT' else OFFW, anchor='lm'); d.text((x0 + 200, y), r['res'], font=SANS(FS), fill=OFFW, anchor='lm'); d.text((x0 + 480, y), r['cls'], font=SANS(FS), fill=OFFW, anchor='lm')
    d.text((x0 + 900, y), f'{r["match"]:,}', font=MONO(FS), fill=col, anchor='rm'); d.text((x0 + 1100, y), f'{r["miss"]:,}', font=MONO(FS), fill=col, anchor='rm'); y += LH
d.text((x0 + 1180, 215), 'green: holds', font=SANS(22), fill=GREEN_, anchor='lm'); d.text((x0 + 1180, 245), 'red: misses more than it matches', font=SANS(22), fill=(255, 120, 120), anchor='lm'); d.text((x0 + 1180, 275), 'amber: mixed', font=SANS(22), fill=AMBER_, anchor='lm')
d.text((x0 + 1180, 335), 'SHAPE: the part leaves no other choice', font=SANS(22), fill=GREY, anchor='lm'); d.text((x0 + 1180, 365), 'DEFAULT: our guess (yellow)', font=SANS(22), fill=GREY, anchor='lm')
d.text((x0 + 1180, 425), 'pairs refused by the rule are left out', font=SANS(22), fill=GREY, anchor='lm')
if y > 845: print(f'§CARD_OVERFLOW honest y={y} reaches the subtitle band'); BAD.append(('honest', 'y', y))
print(f'§CARD_HONEST rows={len(rows)} bottom_y={y}')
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
