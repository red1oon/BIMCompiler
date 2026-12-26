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
def done():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 70, 'WHAT IT DOES TODAY', F(40, 1), CORAL, 7); y = 170
    # only what is built and has a recorded pass (owner, 2026-12-26: "just list What is done and remove Not Yet"); the proof of each row: prompts/FILM_M2D_USER_POV.md, DONE LIST
    for a, b in [('Move a grid line', 'columns, beams, walls, floors and footings come along'), ('Add a bay', 'to a shed, at either end: frame, sheets and doors, with the cost'),
                 ('Columns, beams', "in the building's own sections"), ('Walls', 'line, rectangle, arc · join, split, mirror, offset, copy'), ('Doors, windows', 'from your own models, the opening cut · resize · slide'),
                 ('Floors, roofs', 'floors, ceilings, flat and pitched roofs, over an L, U or T'), ('Rooms, furniture', 'a room with its area · move a room · place furniture'), ('Levels, types', 'change one, and everything on it follows'),
                 ('Big models', 'a hospital of 14,400 pieces, with its frame'), ('IFC in, IFC out', 'with its grid, names and ids · every step can be undone')]:
        text(d, (110, y), a, F(34, 1), BLUE, maxw=430); text(d, (560, y), b, F(34), OFFW, maxw=1300); y += 80
    return im
def last():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 60, 'WITH THANKS', F(38, 1), CORAL, 8); y = 145
    def block(h, rows):
        nonlocal y
        text(d, (110, y), h, F(28, 1), BLUE); y += 50
        for a, b in rows:
            text(d, (110, y), a, F(30, 1), OFFW, maxw=560); q = text(d, (690, y), wrap(d, b, F(30), 1110), F(30), OFFW, maxw=1130, spacing=6); y = q[3] + 15
        y += 24
    # people: the owner's exact words and spelling, 2026-12-26; no firm, no project name
    block('BIM ENGINEERS, SHARING VALUABLE PROJECT WORK EXPERIENCE', [('Adithya S', 'India'), ('Syafiee MF', 'Malaysia')])
    block('LEARNED FROM', [('Autodesk Revit', 'columns that move with their grid line'), ('Bonsai, IfcOpenShell', 'Dion Moult and contributors: authoring straight on IFC'), ('buildingSMART', 'IFC and its IfcGrid')])
    block('BUILT WITH', [('Open CASCADE', 'solid shapes · LGPL-2.1'), ('FreeCAD planegcs', 'sketch solver · LGPL-2.0+'), ('three.js · web-ifc · sql.js', '3D view · IFC reader · database · MIT, MPL-2.0, MIT')])
    text(d, (110, y), 'Perf times vary: filmed on an HP Victus laptop, NVIDIA RTX 4060   ·   key sounds: eklee, qubodup, CC BY 3.0   ·   voices are synthetic', F(23), GREY); y += 50
    d.line([110, y, 1810, y], fill=LINE, width=2); text(d, (110, y + 24), 'BIM OOTB  ·  MIT licence  ·  red1org@gmail.com  ·  testers are welcome', F(32, 1), OFFW); return im
if __name__ == '__main__':
    import sys
    for n, f in (('cover', cover), ('done', done), ('last', last)): f().save(os.path.join(sys.argv[1], 'card_' + n + '.png'))
    print('§CARDS_VERDICT ' + ('FAIL ' + str(bad) if bad else 'PASS') + ' cards=3')
