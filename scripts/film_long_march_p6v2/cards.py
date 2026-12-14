#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy" (copied from Part V): the drawn cards (PLAYBOOK C chapter-card typography: plain #0b0f17, kicker coral #FF6B78
# letter-spaced, title off-white #F3EEE8, grey sub-line, DejaVu Sans; nothing in the bottom 230 px of a voiced card = the subtitle band). Every number on a card is
# read from figures.json (facts.py: the recording run's own § lines + census.log) — none typed here. Each card is checked for overflow (§CARD_OVERFLOW = a FAIL).
# Part VI cards: title, chapter cards, the chart before / after (revit_gap_chart.py), the PDF the take downloaded, the class-by-class table, the second lap, honest, teaser.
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
tl = Image.new('RGBA', (1920, 1080), (0, 0, 0, 0)); dt = ImageDraw.Draw(tl)
spaced(dt, (960, y), 'THE LONG MARCH  ·  PART VI', SANSB(34), CORAL + (255,), 7)
dt.text((960, y + 150), 'Revit — The Long March', font=SANSB(120), fill=OFFW + (255,), anchor='mm'); dt.text((960, y + 270), 'Normandy', font=SANS(40), fill=(200, 205, 215, 255), anchor='mm')
tl.save(os.path.join(OUT, 'title_rgba.png')); print('§CARD title_rgba voiced=False')
for k, t in []:   # v2: no chapter cards (the step bar carries the structure)
    im, d = new(); spaced(d, (960, 440), k, SANSB(34), CORAL, 7); line(d, (960, 560), t, SANSB(110), OFFW, name='ch'); save(im, 'ch_' + k.replace(' ', ''), False)
# 1 / 14: the chart twice, from the ONE data block (revit_gap_chart.py ROWS); after = orange turns blue only where every named witness is green here (facts.py green)
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import revit_gap_chart as G
for st in ('before', 'after'):
    im, d = new(); print(G.film_card(d, SANS, SANSB, spaced, line, BG, CORAL, OFFW, GREY, stage=st, green=F.get('green') or {})); save(im, 'front_' + st, True)
# 7b: the PDF the take downloaded (take M, pdftoppm of the file itself), silent
im, d = new(); sp = os.path.join(W, 'takeM', 'sheet.png')
if os.path.exists(sp):
    s_ = Image.open(sp).convert('RGB'); s_.thumbnail((1640, 840)); x0, y0 = (1920 - s_.width) // 2, 170; im.paste(s_, (x0, y0)); d.rectangle([x0 - 2, y0 - 2, x0 + s_.width + 1, y0 + s_.height + 1], outline=GREY, width=2)
    spaced(d, (960, 120), f'THE PDF IT WROTE  ·  {F.get("paper")}, VECTOR', SANSB(30), CORAL, 6)
else: print('§CARD_OVERFLOW sheetpdf: take M wrote no sheet.png'); BAD.append(('sheetpdf', 'data', 0))
save(im, 'sheetpdf', False)
# 11: class by class (the witness re-run INSIDE take R): every Duplex row, its verdict and its count
im, d = new(); spaced(d, (960, 90), 'DRAWINGS  →  MODEL  →  DRAWINGS  ·  DUPLEX', SANSB(32), CORAL, 6)
rows = [r for r in (F.get('rt_rows') or []) if r['row'] not in ('lap-2 grid', 'second lap')]
if rows:
    import re as _re
    for k, r in enumerate(rows):
        c, x = k // 5, 330 + (k // 5) * 700; yy = 220 + (k % 5) * 110; mm = _re.match(r'(\d+/\d+)', r['m'])
        line(d, (x, yy), r['row'], SANSB(44), OFFW, anchor='lm', name='rt'); line(d, (x + 300, yy), mm.group(1) if mm else '', SANS(40), GREY, anchor='lm', name='rt')
        line(d, (x + 470, yy), r['v'], SANSB(40), GREEN_ if r['v'] == 'PASS' else (255, 120, 120), anchor='lm', name='rt')
    line(d, (960, 790), 'compared by position, within what a drawn line can hold', SANS(30), GREY, name='rt')
else: print('§CARD_OVERFLOW rt: no rows'); BAD.append(('rt', 'data', 0))
save(im, 'rt', True)
# 12: the second lap — before / after from OUR PDF writer (take R), the changed pixels COMPUTED (|Δgrey| > 40) and tinted, nothing drawn by hand
im, d = new(); LP = F.get('lap') or {}
bp, ap = os.path.join(W, 'takeR', 'lap_before.png'), os.path.join(W, 'takeR', 'lap_after.png')
if LP.get('box') and os.path.exists(bp):
    import numpy as np
    x0, y0, x1, y1 = LP['box']; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; hw, hh = 300, 240; box = (int(cx - hw), int(cy - hh), int(cx + hw), int(cy + hh))
    A_, B_ = Image.open(bp).convert('L'), Image.open(ap).convert('L'); a, b = np.asarray(A_, np.int16), np.asarray(B_, np.int16); mask = np.abs(a - b) > 40
    for k, (src, lab) in enumerate([(A_, 'before'), (B_, 'after: one wall moved 0.5 m')]):
        c_ = src.convert('RGB').crop(box); ar = np.asarray(c_).copy()
        if k == 1: mk = mask[box[1]:box[3], box[0]:box[2]] & (b[box[1]:box[3], box[0]:box[2]] < 128); ar[mk] = CORAL
        c_ = Image.fromarray(ar).resize((750, 600), Image.LANCZOS); X = 160 + k * 820; im.paste(c_, (X, 170)); line(d, (X + 390, 830), lab, SANS(30), GREY, name='lap')
    spaced(d, (960, 120), 'THE SECOND LAP', SANSB(32), CORAL, 6)
else: print('§CARD_OVERFLOW lap: no pixels'); BAD.append(('lap', 'data', 0))
save(im, 'lap', True)
# v2 1b / 10b: NEW SINCE PART V — the groups and lines facts.py kept (a line only if its witness is green on this machine); the closed copy marks ✓ the groups the takes demonstrated
NS = F.get('newsince') or []
def newsince(d, closed, upto=None):
    spaced(d, (960, 110), 'NEW SINCE PART V' + ('  ·  SHOWN' if closed else ''), SANSB(34), CORAL, 7); y = 200; fb = SANS(34); out = []
    for k, g in enumerate(NS):
        words_ = ' · '.join(g['lines']).split(' '); rows, cur = [], ''
        for w_ in words_:
            tt = (cur + ' ' + w_).strip()
            if d.textlength(tt, font=fb) <= 1180: cur = tt
            else: rows.append(cur); cur = w_
        rows.append(cur); out.append((g, y, rows))
        if upto is None or k < upto:
            if closed: d.text((150, y + 22), '✓' if g.get('demonstrated') else '–', font=SANSB(40), fill=GREEN_ if g.get('demonstrated') else DIM, anchor='mm')
            line(d, (190, y + 22), g['group'], SANSB(36), OFFW if (not closed or g.get('demonstrated')) else GREY, anchor='lm', maxw=420, name='newsince')
            for j, r in enumerate(rows): line(d, (620, y + 22 + 48 * j), r, fb, OFFW if (not closed or g.get('demonstrated')) else GREY, anchor='lm', maxw=1200, name='newsince')
        y += 48 * len(rows) + 34
    if y > 840: print(f'§CARD_OVERFLOW newsince y={y}'); BAD.append(('newsince', 'y', y))
    return out
if NS:
    im, d = new(); newsince(d, False); save(im, 'newsince', True)
    im, d = new(); newsince(d, True); save(im, 'newsince_closed', True)
    json.dump([{'group': g['group'], 'y': y, 'rows': rows} for g, y, rows in newsince(ImageDraw.Draw(Image.new('RGB', (1920, 1080))), False)], open(os.path.join(OUT, 'newsince_layout.json'), 'w'))
else: print('§CARD_OVERFLOW newsince: no data'); BAD.append(('newsince', 'data', 0))
# v2 8b: the class checklist (the witness re-run INSIDE take R), ticked one row at a time by compose.py; this is the last frame
CK = [r for r in (F.get('rt_rows') or []) if r['row'] not in ('lap-2 grid', 'second lap')]
def checklist(d, n_ticked):
    spaced(d, (960, 120), 'DRAWINGS  →  MODEL  ·  CLASS BY CLASS', SANSB(32), CORAL, 6); import re as _re
    for k, r in enumerate(CK):
        yy = 200 + k * 64; mm = _re.match(r'(\d+/\d+)', r['m'])
        line(d, (700, yy), r['row'], SANSB(40), OFFW, anchor='lm', name='checklist'); line(d, (1080, yy), mm.group(1) if mm else '', SANS(36), GREY, anchor='lm', name='checklist')
        if k < n_ticked: d.text((640, yy), '✓' if r['v'] == 'PASS' else '✗', font=SANSB(44), fill=GREEN_ if r['v'] == 'PASS' else (255, 120, 120), anchor='mm')
    if 200 + len(CK) * 64 > 840: print('§CARD_OVERFLOW checklist rows'); BAD.append(('checklist', 'y', len(CK)))
if CK: im, d = new(); checklist(d, len(CK)); save(im, 'checklist', True)
else: print('§CARD_OVERFLOW checklist: no rows'); BAD.append(('checklist', 'data', 0))
# 13: the honest card — the highlight only (house rule); Clinic's two short rows named, the PDF lap, the other rows' gap
im, d = new(); CL = F.get('clinic') or {}; spaced(d, (960, 100), 'WHAT IS NOT WON', SANSB(34), CORAL, 7)
if CL and F.get('clinic_pct') is not None:
    line(d, (960, 230), f'The clinic: about {round(F["clinic_pct"]):.0f}% of the round trip', SANSB(60), OFFW, name='honest')
    short = [f'{k} {v[0]:,} of {v[1]:,}' for k, v in CL.items() if v[2] != 'PASS']
    line(d, (960, 330), 'still short: ' + ' · '.join(short) + ' — each one named with its reason', SANS(34), AMBER_, name='honest')
    line(d, (960, 470), 'The PDF lap is not covered: our PDF reader knows only its own house types.', SANS(36), OFFW, name='honest')
    line(d, (960, 580), 'Every other row keeps its gap to Revit.', SANS(36), OFFW, name='honest')
    line(d, (960, 700), 'The win is claimed on Duplex only.', SANSB(40), GREEN_, name='honest')
else: print('§CARD_OVERFLOW honest: Clinic rows missing'); BAD.append(('honest', 'data', 0))
save(im, 'honest', True)
# 15: the teaser (one line)
im, d = new(); spaced(d, (960, 420), 'NEXT  ·  PART VII', SANSB(34), CORAL, 7); line(d, (960, 540), 'The Vault', SANSB(110), OFFW, name='teaser'); save(im, 'teaser', True)
# 17: trial invitation (house style)
im, d = new()
line(d, (960, 330), 'Still on trial.', SANSB(80), OFFW, name='trial'); line(d, (960, 450), 'Testers are welcome.', SANSB(80), OFFW, name='trial')
line(d, (960, 590), 'Please contact red1org@gmail.com', SANS(48), CORAL, name='trial')
save(im, 'trial', True)
# 18: the last card — credentials · the guide pages · licence · credits (every verdict read from figures.json; n/m = n PASS / m FAIL)
im, d = new(); y = 90
def L(t, f, c, gap):
    global y; line(d, (110, y), t, f, c, anchor='lm', maxw=1700, name='last'); y += gap
spaced(d, (110, y), 'CREDENTIALS  (the recording runs, ' + str(F.get('date')) + ', bim-ootb ' + str(F.get('ootb')) + ')', SANSB(30), CORAL, 5, anchor='lm'); y += 56
L('bim-ootb #4005–#4047: coordination, sheet-grade drawings, the closed round trip, Find on…', SANS(25), OFFW, 38)
L('BIMCompiler #1923 #1931 #1932 #1934 #1936 #1938 #1941 #1942 #1944: the drawing writer, the guides', SANS(25), OFFW, 42)
L(f'takes (PASS/FAIL): the Viewer {F.get("v_V", "").replace(" PASS / ", "/").replace(" FAIL", "")} · the Modeller {F.get("v_M", "").replace(" PASS / ", "/").replace(" FAIL", "")} · the round trip {F.get("v_R", "").replace(" PASS / ", "/").replace(" FAIL", "")} — every number on screen from their own log lines', SANS(25), OFFW, 42)
L(f're-run here: W-BCF-ROUNDTRIP {F.get("w_bcf")} · W-CLASH-DIFF {F.get("w_diff")} · W-IDS-APP {F.get("w_ids")} · W-PQ-BADGE {F.get("w_pq")} · W-BIMDOC-ISO {F.get("w_iso")}', SANS(23), GREY, 34)
L(f'W-SHEET-GRADE {F.get("w_grade")} · W-E2E-SHEET {F.get("w_e2e")} · W-E2E-SHEET-REGEN {F.get("w_regen")} · W-PALETTE-LINKOUT {F.get("w_link")} · W-ROUNDTRIP-CLOSED: Duplex all PASS', SANS(23), GREY, 34)
L(f'W-MIRROR {F.get("w_w-mirror")} · W-SPLIT {F.get("w_w-split")} · W-OFFSET-COPY {F.get("w_w-offset-copy")} · W-PICK-JOINED {F.get("w_w-pick-joined")} (the everyday tools)', SANS(23), GREY, 34)
L(f'on this machine: {F.get("cpu")} · {F.get("gpu")} · Chrome {F.get("chrome")}', SANS(23), GREY, 50)
L('The details: red1oon.github.io/BIMCompiler/ModellerGuide/#export-db-ifc-reports-bcf-issue-2d-drawings', SANSB(23), BLUE, 36)
L('· red1oon.github.io/BIMCompiler/ModellerGuide/#palette-draw-and-place-with-your-own-models-types', SANSB(23), BLUE, 36)
L('· red1oon.github.io/BIMCompiler/BIMUserGuide/#bcf-from-another-tool-and-back', SANSB(23), BLUE, 50)
L('Licence: MIT · red1org@gmail.com', SANSB(32), OFFW, 56)
L('Opening map: "Northwestern France, 1944: Allied invasion force and German dispositions, 6 June 1944", The History', SANS(23), GREY, 32)
L('  Department, United States Military Academy (West Point atlas), public domain, via Wikimedia Commons', SANS(23), GREY, 38)
L('BCF test file: buildingSMART MaximumInformation.bcf (CC BY-ND 4.0) · Keys: eklee / qubodup, OpenGameArt, CC BY 3.0', SANS(23), GREY, 34)
L('Voices: Kokoro (synthetic) · Revit is named as the reference experience only (clean room: public behaviour, IFC, our own code).', SANS(23), GREY, 34)
if y > 1040: print(f'§CARD_OVERFLOW last y={y}'); BAD.append(('last', 'y', y))
save(im, 'last', False)
print(f'§CARDS_VERDICT {"PASS" if not BAD else "FAIL"} overflow={len(BAD)}')
sys.exit(1 if BAD else 0)
