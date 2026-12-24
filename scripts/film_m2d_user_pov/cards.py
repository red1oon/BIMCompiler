# ⚠ DO NOT REMOVE — film M2D user POV: the cards (house two-colour cover, trial card, last card) and the strip's drawing kit. Every text is measured: a text past its box prints §CARD_OVERFLOW (a FAIL).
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
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 330, "FROM THE USER'S SEAT  ·  2D PLANS", F(34, 1), CORAL)
    text(d, (960, 430), 'The plan inside\nthe model', F(120, 1), OFFW, 'ma'); text(d, (960, 770), 'an IFC file in, a readable drawing out', F(36), GREY, 'ma'); return im
def trial():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 330, 'STILL ON TRIAL', F(38, 1), CORAL)
    text(d, (960, 430), 'Testers are welcome', F(100, 1), OFFW, 'ma'); text(d, (960, 640), 'Please contact red1org@gmail.com', F(44), BLUE, 'ma'); text(d, (960, 760), 'What you saw is a development build. It is not yet in the live app.', F(32), GREY, 'ma'); return im
def last(alt=False):
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 50, 'WHAT THIS LEARNED FROM  ·  WHAT STANDS BEHIND IT', F(28, 1), CORAL, 5); y = 125
    def block(h, rows):
        nonlocal y
        text(d, (90, y), h, F(25, 1), BLUE); y += 42
        for a, b in rows:
            text(d, (90, y), a, F(25, 1), OFFW, maxw=430); t = wrap(d, b, F(25), 1270); q = text(d, (540, y), t, F(25), OFFW, maxw=1300, spacing=6); y = q[3] + 13
        y += 16
    block('LEARNED FROM', [('The engineer\'s own sheets', 'the plans the authoring tool wrote of the same first model: the measure our plans are judged against'), ('IfcGrid, IfcGridAxis', 'buildingSMART\'s IFC: where a file states its own grid lines and labels'), ("Revit's project browser", 'views listed by name, plans and elevations apart'), ('three.js', 'MIT: draws what you see')])
    block('CHECKED, ON THE FIRST MODEL\'S 8 PLAN SHEETS', [('Grid lines', '217 of 217 in place, under the engineer\'s own labels'), ('Axis to axis dimensions', '172 of 173'), ('Marks and levels', '350 of 361 type tags the model can say · 71 of 74 level figures and names'), ('Lines below the cut', '11,317 of 11,533 m where the engineer drew them'), ('Witnesses', 'W-2D-ROSETTA PASS in the real page · bim-ootb #4315, #4321 (draft)')])
    block('NOT CLAIMED', [('An IFC does not hold', 'notes, reinforcement, or dimensions to walls and edges'), ('The hospital', 'its file states no grid; the lines shown are worked out from the building')])
    block('HOW IT WAS FILMED', [('The real page', 'real keys and mouse, frame by frame, no graphics card; the waiting is cut, and the hospital close-up is carried between real frames. The first model\'s level names are shortened'), ('Sounds', 'keys: eklee / qubodup, OpenGameArt, CC BY 3.0 · mouse: OpenGameArt, CC0 · voices: Kokoro')])
    d.line([90, y, 1830, y], fill=LINE, width=2); text(d, (90, y + 16), 'BIM OOTB  ·  MIT licence  ·  red1org@gmail.com', F(28, 1), OFFW); return im
if __name__ == '__main__':
    import sys
    for n, f in (('cover', cover), ('trial', trial), ('last', last)): f().save(os.path.join(sys.argv[1], 'card_' + n + '.png'))
    print('§CARDS_VERDICT ' + ('FAIL ' + str(bad) if bad else 'PASS') + ' cards=3')
