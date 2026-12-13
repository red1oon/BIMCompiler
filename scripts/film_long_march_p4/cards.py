#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART IV (copied from Part III): the drawn cards (PLAYBOOK C chapter-card typography: plain #0b0f17, kicker coral #FF6B78
# letter-spaced, title off-white #F3EEE8, grey sub-line, DejaVu Sans; nothing in the bottom 230 px of a voiced card = the subtitle band). Every number on a card is
# read from figures.json (facts.py: the recording run's own § lines + census.log) — none typed here. Each card is checked for overflow (§CARD_OVERFLOW = a FAIL).
# The progress card (24) is typed on row by row in compose.py (progress()), from the SAME text constants as here.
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
spaced(d, (960, y), 'THE LONG MARCH  ·  PART IV', SANSB(34), CORAL, 7)
line(d, (960, y + 150), 'Revit — The Long March', SANSB(120), OFFW, name='title')
line(d, (960, y + 270), 'The railing that grows', SANS(40), GREY, name='title')
save(im, 'title', False)
for k, t, sub in [('CH 1', 'THE RAILING', None), ('CH 2', 'FOUR FRUITS', None), ('CH 3', 'LEVELS', 'from Part V'), ('CH 4', 'JOINS AND TOOLS', 'from Part V'), ('CH 5', 'HAND OFF', None)]:
    im, d = new(); spaced(d, (960, 420), 'REVIT — THE LONG MARCH  ·  ' + k, SANSB(34), CORAL, 7); line(d, (960, 560), t, SANSB(120), OFFW, name=k)
    if sub: line(d, (960, 680), sub, SANS(40), GREY, name=k)
    save(im, 'ch_' + k.replace(' ', ''), False)

# 25: honest card (storyboard wording, SPEC_DESIGNER_PARITY §6 must-NOT as amended for Parts IV / V)
im, d = new()
spaced(d, (960, 110), 'NOT YET', SANSB(34), CORAL, 7)
for k, t in enumerate(['a stair rail that grows along its slope', "moving an opened model's own storey", 'joins of rotated or arc walls, three-way corners',
                       'mirror, split, offset as a copy', 'a section box, or a section as a drawing', 'rooms from anything but a closed drawn wall chain',
                       'a schedule of other classes or of quantities']):
    line(d, (960, 205 + k * 82), t, SANS(46), OFFW, name='honest')
save(im, 'honest', True)
# 17: trial invitation (house style)
im, d = new()
line(d, (960, 330), 'Still on trial.', SANSB(80), OFFW, name='trial'); line(d, (960, 450), 'Testers are welcome.', SANSB(80), OFFW, name='trial')
line(d, (960, 590), 'Please contact red1org@gmail.com', SANS(48), CORAL, name='trial')
save(im, 'trial', True)
# 28: the last card — credentials · licence · credits (every verdict read from figures.json; 'n/m' = n PASS / m FAIL)
import re
pf = lambda k: re.sub(r'(\d+) PASS / (\d+) FAIL', r'\1/\2', str(F.get(k)))
im, d = new(); y = 92
def L(t, f, c, gap):
    global y; line(d, (110, y), t, f, c, anchor='lm', maxw=1700, name='last'); y += gap
spaced(d, (110, y), 'CREDENTIALS  (the recording runs, ' + F['date'] + ')', SANSB(30), CORAL, 5, anchor='lm'); y += 56
L('bim-ootb #3986 (the count rule) · #3987–#3990, #3993 (section, rooms, wall copy, schedule) · #3994 (the Part IV chain)', SANS(26), OFFW, 42)
L('bim-ootb #3995 (levels) · #3996 (wall joins) · #3997 (edit tools)', SANS(26), OFFW, 50)
L(f'takes: Clinic {F.get("v_C")} · Duplex {F.get("v_D")} · Hospital {F.get("v_H")} — every number on screen from their own log lines', SANS(26), OFFW, 42)
L(f're-run here (PASS/FAIL): W-FAMILY-COUNT {pf("w_count_node")} + page {pf("w_count_page")} · W-SECTION-CUT {pf("w_section")} · W-ROOM-AREA {pf("w_room")} · W-WALL-COPY {pf("w_wallcopy")}', SANS(23), GREY, 34)
L(f'W-SCHEDULE-EDIT {pf("w_sched")} · W-LEVELS {pf("w_levels")} (Duplex), {pf("w_levels_h")} (Hospital) · W-WALL-JOINS {pf("w_joins")} · W-EDIT-TOOLS {pf("w_edit")}', SANS(23), GREY, 34)
L(f'W-DESIGNER-CHAIN Part IV (Clinic) {pf("w_chain")}: its section step is red on Clinic, so the section cut is shown and proven on Duplex', SANS(24), GREY, 48)
L(f'ms on screen: the takes, on this machine: {F.get("cpu")} · {F.get("gpu")} · Chrome {F.get("chrome")}', SANS(23), GREY, 54)
L('Licence: MIT · red1org@gmail.com', SANSB(32), OFFW, 58)
L('Opening stills: Kremlin.ru, CC BY 4.0 (creativecommons.org/licenses/by/4.0), via Wikimedia Commons —', SANS(23), GREY, 34)
L('  Russian Presidential Executive Office, "Xi Jinping and Putin inspected the PLA troops", Beijing, 20 May 2026', SANS(23), GREY, 34)
L('  President of Russia, "Chinese UN Peacekeepers at the 2025 China Victory Day Parade", Beijing, 3 Sep 2025', SANS(23), GREY, 42)
L('Keys: eklee / qubodup, OpenGameArt "Single Key Press Sounds", CC BY 3.0 · voices: Kokoro (synthetic)', SANS(23), GREY, 36)
L('Revit is named as the reference experience only (clean room: public behaviour, IFC, our own code).', SANS(23), GREY, 36)
if y > 1040: print(f'§CARD_OVERFLOW last y={y}'); BAD.append(('last', 'y', y))
save(im, 'last', False)
print(f'§CARDS_VERDICT {"PASS" if not BAD else "FAIL"} overflow={len(BAD)}')
sys.exit(1 if BAD else 0)
