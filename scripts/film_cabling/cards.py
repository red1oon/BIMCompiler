#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data Centre cabling, part 1: the BIM": the cover card, the DONE / NOT YET card, the last card (thanks), and the chip over the picture.
# ISSUE it answers: does every text fit (§CARD_OVERFLOW = FAIL), is every number on a card the take's own (read from its logs), and does the last card say what was not checked and that the rates are samples? usage: python3 cards.py <work dir>
import os, re, sys
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
VW, VH = 1920, 1080; SH = 168; PH = VH - SH
BG, CORAL, OFFW, GREY, BLUE, LINE, GREEN, AMBER = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255), (52, 60, 78), (95, 210, 150), (244, 170, 60)
FD = '/usr/share/fonts/truetype/dejavu/'; _f = {}; bad = []; TEXTS = []
def F(n, bold=False):
    if (n, bold) not in _f: _f[(n, bold)] = ImageFont.truetype(FD + ('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf'), n)
    return _f[(n, bold)]
def text(d, xy, t, font, fill, anchor='la', maxw=1800, spacing=8):
    TEXTS.append(t); b = d.multiline_textbbox(xy, t, font=font, anchor=anchor, spacing=spacing); d.multiline_text(xy, t, font=font, fill=fill, anchor=anchor, spacing=spacing)
    if b[2] - b[0] > maxw or b[0] < 10 or b[2] > VW - 10 or b[3] > VH - 6: bad.append(t[:40]); print('§CARD_OVERFLOW "%s" %s' % (t[:40], [int(x) for x in b]))
    return b
def wrap(d, t, font, w):
    out, cur = [], ''
    for x in t.split():
        n = (cur + ' ' + x).strip()
        if d.textlength(n, font=font) <= w: cur = n
        else: out.append(cur); cur = x
    return '\n'.join(out + [cur])
def track(d, y, t, font, fill, sp=7):
    TEXTS.append(t); x = VW / 2 - (sum(d.textlength(c, font=font) for c in t) + sp * (len(t) - 1)) / 2
    for c in t: d.text((x, y), c, font=font, fill=fill); x += d.textlength(c, font=font) + sp
ease = lambda u: (lambda v: v * v * (3 - 2 * v))(min(1.0, max(0.0, u)))
def panel(d, box): d.rounded_rectangle(box, 16, fill=(11, 15, 23, 232), outline=LINE + (255,), width=2)
def chip(im, big_, small, t, x=40, y=None):
    if t < 0: return
    TEXTS.extend([big_, small]); d = ImageDraw.Draw(im, 'RGBA'); y = y if y is not None else im.size[1] - 160; w = max(d.textlength(big_, font=F(54, 1)), d.textlength(small, font=F(25))) + 56; panel(d, [x, y, x + w, y + 132]); d.rectangle([x + 2, y + 16, x + 9, y + 116], fill=BLUE + (255,)); d.text((x + 28, y + 12), big_, font=F(54, 1), fill=OFFW); d.text((x + 28, y + 84), small, font=F(25), fill=OFFW)
    if x + w > VW - 10 or y + 132 > im.size[1] or y < 0: bad.append(small[:40]); print('§CARD_OVERFLOW chip "%s"' % small)
def cover():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 300, 'BIM OOTB  ·  CABLING  ·  PART 1 OF 2', F(34, 1), CORAL, 7)
    text(d, (VW / 2, 470), 'Data Centre', F(150, 1), OFFW, 'mm'); text(d, (VW / 2, 620), 'Part 1: the BIM', F(62, 1), BLUE, 'mm'); text(d, (VW / 2, 730), 'Missing joints  ·  cable runs  ·  cost  ·  the hand-over to the ERP', F(34), GREY, 'mm'); return im
def notyet(N, rates):
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 40, 'PART 1: WHAT RAN, AND WHAT IS NOT DONE', F(36, 1), CORAL, 5)
    def row(y, tag, col, head, sub):
        d.rounded_rectangle([90, y, 300, y + 52], 10, fill=col); d.text((195, y + 26), tag, font=F(23, 1), fill=BG, anchor='mm'); TEXTS.append(tag); text(d, (330, y), head, F(31, 1), OFFW, maxw=1500); q = text(d, (330, y + 40), wrap(d, sub, F(24), 1500), F(24), GREY, maxw=1510, spacing=4); return max(q[3], y + 52) + 22
    y = 130
    y = row(y, 'RAN', GREEN, f"Joints walked: {N['joints']} found that the model does not state", f"{N['parts']:,} trays and fittings, in {N['networks']:,} separate networks before the walk")
    y = row(y, 'RAN', GREEN, f"Cables walked: {N['followed']} of {N['of']} followed", f"{N['from_out']} start and {N['to_out']} end at a panel that is not in this model")
    y = row(y, 'RAN', GREEN, f"Cost: USD {N['cost']:,.2f} at sample rates", f"Quantities are the engineer's list for all {N['listed']} cables, not the walked lengths. Sample rates, not RS Means data:  " + '  ·  '.join(f'{k} {v} per {u}' for k, v, u in rates))
    y = row(y, 'RAN', GREEN, f"Sent to the ERP: {N['lines']:,} lines as a Project Order", 'The ERP windows are shown in part 2')
    y = row(y, 'NOT CHECKED', AMBER, 'The crossings were not checked on site', f"The walker asked {N['confirmed']} times whether cables cross a gap in the trays. We answered yes for the demo. We also answered yes to adding {N['end_m']} m of cable at each panel.")
    y = row(y, 'PART 2', BLUE, 'The ERP', 'The Project Order and its phases, work orders to the contractors, the Dashboard')
    if y > VH - 90: bad.append('notyet too tall'); print('§CARD_OVERFLOW notyet height=%d' % y)
    return im   # the foot is left free: the spoken words stand there
# prior art (the owner, 2027-01-02: "What do you think of our work? Is it really useful by Datacenter BIM projects? Prior art can be shown in last card"); the names are the ones he was given, nothing is claimed about them
PRIOR = [('Routing and containment', 'Bentley Raceway and Cable Management  ·  Caneco BIM  ·  AutoCT  ·  CYPE Open BIM Cable Routing'), ('Open ends', "Revit's Show Disconnects"), ('This one', 'an aid for checking containment and for turning a cable list into orders, not a cable-design tool.')]
def last():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 24, 'WITH THANKS', F(32, 1), CORAL, 8); y = 78
    def block(h, rows):
        nonlocal y
        text(d, (110, y), h, F(21, 1), BLUE); y += 30
        for a, b in rows: text(d, (110, y), a, F(22, 1), OFFW, maxw=520); q = text(d, (560, y), wrap(d, b, F(22), 1250), F(22), OFFW, maxw=1270, spacing=4); y = q[3] + 7
        y += 10
    block('BIM ENGINEER, SHARING VALUABLE PROJECT WORK EXPERIENCE', [('Adithya S', 'India')])   # owner, 2027-01-02: one name on the Cabling films' card (checked: CHK_NAME)
    block('SIMILAR TOOLS (PRIOR ART)', PRIOR)
    block('THIS FILM, PART 1: THE BIM', [('Not checked', 'The crossings were not checked on site.'), ('Rates', 'The cabling rates are samples we typed in. They are not market prices.'), ('Part 2: the ERP', 'The Project Order and its phases, work orders to the contractors, the day sheet on a phone, the Dashboard.')])
    block('BUILT ON', [('iDempiere', 'the Project, Phase and Task model the order follows'), ('three.js  ·  SQLite, sql.js', "the canvas, and the model's database"), ('The work', 'bim-ootb pull requests #4488 to #4491, #4493, #4507, and later ones')])
    block('SOUND', [('Keys  ·  Mouse', "eklee, cut by qubodup, OpenGameArt, CC BY 3.0  ·  OpenGameArt 'mouse click', CC0"), ('Voices', 'synthetic, made with AI')])
    q = text(d, (110, y), wrap(d, 'The waits are cut and some parts are sped up. Times vary: filmed on an HP Victus laptop, NVIDIA RTX 4060. The model is shown by the name Data Centre only.', F(20), 1700), F(20), GREY, spacing=5); y = q[3] + 12
    d.line([110, y, 1810, y], fill=LINE, width=2); text(d, (110, y + 10), 'BIM OOTB  ·  MIT licence  ·  red1org@gmail.com  ·  red1oon.github.io/BIMCompiler/BIMUserGuide', F(24, 1), OFFW); return im
def rates_of(W):
    r = [(m[0].split(':')[1], m[2], 'metre' if m[1] == 'M' else 'each') for m in re.findall(r'§TAKE_SAMPLE_RATE row=(CABLE:.+?) unit=(\w+) was=null sample=([\d.]+)', open(W + '/logs/take_v.log').read())]
    return [(k, 'USD ' + v, 'metre' if u == 'metre' else 'item') for k, v, u in r]
if __name__ == '__main__':
    import narration as NR
    W = sys.argv[1]; N, _ = NR.numbers(W); R = rates_of(W)
    if len(R) != 5: sys.exit('§CARDS_FAIL sample rates in the take log: %d, not 5' % len(R))
    cover().save(W + '/card_cover.png'); notyet(N, R).save(W + '/card_notyet.png'); last().save(W + '/card_last.png'); open(W + '/card_texts.txt', 'w').write('\n'.join(t.replace('\n', ' ') for t in TEXTS))
    print('§CARDS_RATES ' + str(R)); print('§CARDS_VERDICT ' + ('FAIL ' + str(bad) if bad else 'PASS') + ' cards=3 texts=%d' % len(TEXTS))
