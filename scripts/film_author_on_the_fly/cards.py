# ⚠ DO NOT REMOVE — film "Author On The Fly": the cover and the last card (house style: two colours, every text measured: §CARD_OVERFLOW = a FAIL). Stills only, no film. usage: python3 cards.py <out dir>
from PIL import Image, ImageDraw, ImageFont
import json, os
VW, VH = 1920, 1080
BG, CORAL, OFFW, GREY, BLUE, LINE, PAPER, INK = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255), (52, 60, 78), (250, 249, 245), (28, 30, 36)
FD = '/usr/share/fonts/truetype/dejavu/'; _f = {}
def F(n, bold=False):
    k = (n, bold)
    if k not in _f: _f[k] = ImageFont.truetype(FD + ('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf'), n)
    return _f[k]
bad = []
def text(d, xy, t, font, fill, anchor='la', maxw=1740, spacing=10):
    b = d.multiline_textbbox(xy, t, font=font, anchor=anchor, spacing=spacing); d.multiline_text(xy, t, font=font, fill=fill, anchor=anchor, spacing=spacing, align='center' if anchor[0] == 'm' else 'left')
    if b[2] - b[0] > maxw or b[0] < 20 or b[2] > VW - 20 or b[3] > VH - 20: bad.append(t[:40]); print('§CARD_OVERFLOW "%s" %s' % (t[:40], [int(x) for x in b]))
    return b
def wrap(d, t, font, w):
    out, cur = [], ''
    for x in t.split():
        n = (cur + ' ' + x).strip()
        if d.textlength(n, font=font) <= w: cur = n
        else: out.append(cur); cur = x
    return '\n'.join(out + [cur])
def track(d, y, t, font, fill, sp=7):
    w = sum(d.textlength(c, font=font) for c in t) + sp * (len(t) - 1); x = VW / 2 - w / 2
    for c in t: d.text((x, y), c, font=font, fill=fill); x += d.textlength(c, font=font) + sp
def cover():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 300, "NEW IN THE MODELLER", F(34, 1), CORAL)
    text(d, (960, 390), 'Author', F(170, 1), OFFW, 'ma'); text(d, (960, 580), 'On The Fly', F(170, 1), CORAL, 'ma'); text(d, (960, 850), 'from moving a grid, adding bays, to moving a single line', F(42), OFFW, 'ma'); return im
def last():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 60, 'WHAT THIS LEARNED FROM  ·  WHAT STANDS BEHIND IT', F(28, 1), CORAL, 5); y = 150
    def block(h, rows):
        nonlocal y
        text(d, (90, y), h, F(27, 1), BLUE); y += 48
        for a, b in rows:
            text(d, (90, y), a, F(27, 1), OFFW, maxw=430); q = text(d, (540, y), wrap(d, b, F(27), 1270), F(27), OFFW, maxw=1300, spacing=6); y = q[3] + 16
        y += 22
    block('LEARNED FROM', [('Autodesk Revit', 'columns that move with their grid line ("Moves with Grids"): an old and good idea'), ('Bonsai, IfcOpenShell', 'authoring straight on an IFC file, open source'), ('IfcGrid', "buildingSMART's IFC: where a file states its own lines and names")])
    block('WHAT WE ADD', [('In a browser tab', 'on a model somebody sent, with no constraints set in it beforehand')])
    block('NOT YET', [('Pipes and cables', 'read from a file, they do not follow a grid line'), ('Slanted lines', 'a line at an angle to the page is shown, not pulled'), ('Add a bay', 'for sheds converted from drawings')])
    block('CHECKED', [('Our own tests', 'W-GRID-CARRY · W-GRID-OWN · W-GRID-EXPORT · W-COLUMN-BEAM · W-ROOF-SKELETON · W-PALETTE-FURNITURE · W-DRAW-TOGETHER')])
    d.line([90, y, 1830, y], fill=LINE, width=2); text(d, (90, y + 20), 'BIM OOTB  ·  MIT licence  ·  red1org@gmail.com  ·  still on trial, testers are welcome', F(28, 1), OFFW); return im
if __name__ == '__main__':
    import sys
    for n, f in (('cover', cover), ('last', last)): f().save(os.path.join(sys.argv[1], 'card_' + n + '.png'))
    print('§CARDS_VERDICT ' + ('FAIL ' + str(bad) if bad else 'PASS') + ' cards=2')
