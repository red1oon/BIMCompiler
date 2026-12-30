# ⚠ DO NOT REMOVE — film "Jebel, under the ribbon" (prompts/FILM_JEBEL_UNDER_THE_RIBBON.md): the cover, the card of what is there and what is not (from gap.json only), the last card, and what the film writes over the picture.
# ISSUE it answers: does every text fit (§CARD_OVERFLOW = FAIL), and is the gap card refused when its data file is not there (never typed numbers)? Helpers from scripts/film_revit_gap_map/cards.py. usage: python3 cards.py <work dir>
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
VW, VH = 1920, 1080; SH = 168; PH = VH - SH
BG, CORAL, OFFW, GREY, BLUE, LINE = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255), (52, 60, 78); ORANGE = (244, 114, 48)
W = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser('~/.cache/rvt_bridge/runs/film_jebel'); FD = '/usr/share/fonts/truetype/dejavu/'; _f = {}; bad = []
def F(n, bold=False):
    k = (n, bold)
    if k not in _f: _f[k] = ImageFont.truetype(FD + ('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf'), n)
    return _f[k]
def text(d, xy, t, font, fill, anchor='la', maxw=1800, spacing=8):
    b = d.multiline_textbbox(xy, t, font=font, anchor=anchor, spacing=spacing); d.multiline_text(xy, t, font=font, fill=fill, anchor=anchor, spacing=spacing)
    if b[2] - b[0] > maxw or b[0] < 10 or b[2] > VW - 10 or b[3] > VH - 6: bad.append(t[:40]); print('§CARD_OVERFLOW "%s" %s' % (t[:40], [int(x) for x in b]))
    return b
def wrap(d, t, font, w):
    out, cur = [], ''
    for x in t.split():
        n = (cur + ' ' + x).strip()
        if d.textlength(n, font=font) <= w: cur = n
        else: out.append(cur); cur = x
    return '\n'.join(out + [cur])
def track(d, y, t, font, fill, sp=7, x=None):
    x = (VW / 2 - (sum(d.textlength(c, font=font) for c in t) + sp * (len(t) - 1)) / 2) if x is None else x
    for c in t: d.text((x, y), c, font=font, fill=fill); x += d.textlength(c, font=font) + sp
ease = lambda u: (lambda v: v * v * (3 - 2 * v))(min(1.0, max(0.0, u)))
def cover():   # the two-colour chapter card: a red kicker, the owner's title, a grey line
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 392, 'REVIT FILES  ·  THE MODELLER', F(30, 1), CORAL, 9, 150)
    text(d, (150, 452), 'Jebel, under the ribbon', F(104, 1), OFFW); text(d, (154, 600), 'A Revit building, opened and worked on without Revit', F(40), GREY); return im
def gap():
    f = W + '/gap.json'
    if not os.path.exists(f): print('§GAP_CARD REFUSED: no gap.json (run gap_data.py)'); return None
    G = json.load(open(f)); im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 46, 'WHAT IS THERE, AND WHAT IS NOT', F(34, 1), CORAL, 8); y = 138; C = {'HAVE': BLUE, 'PART': ORANGE, 'NOT YET': GREY}
    for k, a, b in G['rows']:
        d.rounded_rectangle([110, y, 290, y + 58], 10, fill=C[k]); d.text((200, y + 29), k, font=F(26, 1), fill=BG, anchor='mm'); text(d, (330, y - 2), a, F(31, 1), OFFW, maxw=1480); q = text(d, (330, y + 40), wrap(d, b, F(27), 1470), F(27), OFFW if k != 'NOT YET' else GREY, maxw=1480, spacing=5); y = max(y + 58, q[3]) + 30
    return im
def last():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 40, 'WITH THANKS', F(34, 1), CORAL, 8); y = 118
    def block(h, rows):
        nonlocal y
        text(d, (110, y), h, F(23, 1), BLUE); y += 38
        for a, b in rows: text(d, (110, y), a, F(26, 1), OFFW, maxw=620); q = text(d, (680, y), wrap(d, b, F(26), 1130), F(26), OFFW, maxw=1150, spacing=5); y = q[3] + 11
        y += 16
    block('BIM ENGINEERS, SHARING VALUABLE PROJECT WORK EXPERIENCE', [('Adithya S', 'India'), ('Syafiee MR', 'Malaysia')])
    block('THE REVIT FILE', [('rvt-rs, DrunkOnJava', 'the reader: the clean-room code that opens every file here  ·  Apache-2.0'), ('RvtIO, IOExtend (mahach666)', 'the writer: our engine for the changes saved into a copy  ·  MIT')])
    block('REFERENCE', [('Autodesk Revit', 'The reference picture was made by Autodesk Revit 2025 on a licensed seat, and is shown for comparison.')])
    block('BUILT WITH', [('web-ifc  ·  IfcOpenShell', 'the import, and the judge of every shape  ·  MPL-2.0, LGPL-3.0'), ('three.js  ·  SQLite, sql.js', 'the canvas, and the model\'s database  ·  MIT, public domain')])
    q = text(d, (110, y), wrap(d, 'The waits are cut and the hand is sped up  ·  each file of the building is opened by itself  ·  costs are projected from the page\'s own rate pack  ·  our picture beside Revit\'s: the reader\'s output of 30 December on Revit\'s camera  ·  filmed on a development build  ·  key sounds: eklee, qubodup, CC BY 3.0  ·  the voice is synthetic, made with AI', F(20), 1700), F(20), GREY, spacing=6); y = q[3] + 14
    q = text(d, (110, y), wrap(d, 'Autodesk and Revit are registered trademarks of Autodesk, Inc. This project is independent of Autodesk and not endorsed by it.', F(22), 1700), F(22), OFFW); y = q[3] + 16
    d.line([110, y, 1810, y], fill=LINE, width=2); text(d, (110, y + 14), 'BIM OOTB  ·  MIT licence  ·  red1org@gmail.com  ·  red1oon.github.io/BIMCompiler/BIMUserGuide', F(26, 1), OFFW); return im
def card(i): return {'cover': cover, 'gap': gap}[i]()
def panel(d, box): d.rounded_rectangle(box, 16, fill=(11, 15, 23, 232), outline=LINE + (255,), width=2)
def chip(im, big_, small, t, x=40, y=None, c=None):   # the film's one number, over the picture
    if t < 0: return
    d = ImageDraw.Draw(im, 'RGBA'); y = y if y is not None else im.size[1] - 160; w = max(d.textlength(big_, font=F(54, 1)), d.textlength(small, font=F(25))) + 56; panel(d, [x, y, x + w, y + 132]); d.rectangle([x + 2, y + 16, x + 9, y + 116], fill=(c or BLUE) + (255,)); d.text((x + 28, y + 12), big_, font=F(54, 1), fill=OFFW); d.text((x + 28, y + 84), small, font=F(25), fill=OFFW)
    if x + w > VW - 10 or y + 132 > im.size[1] or y < 0: bad.append(small[:40]); print('§CARD_OVERFLOW chip "%s" y=%d of %d' % (small, y, im.size[1]))
if __name__ == '__main__':
    cover().save(W + '/card_cover.png'); g = gap(); g and g.save(W + '/card_gap.png'); last().save(W + '/card_last.png')
    print('§CARDS_VERDICT ' + ('FAIL ' + str(bad) if bad or g is None else 'PASS cover, gap rows=%d, last' % len(json.load(open(W + '/gap.json'))['rows'])))
