# ⚠ DO NOT REMOVE — film "Revit Outside": the cards, and what the film writes over the picture (never in the hand strip) (house style: two colours, every text measured: §CARD_OVERFLOW = a FAIL). Stills only, no film. usage: python3 cards.py <out dir>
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
PERF = 'Perf times vary: filmed on an HP Victus laptop, NVIDIA RTX 4060'   # owner, 2026-12-26: beside every time shown
READY = []   # (film second, the take's own record of a file) as each model stands drawn: filled by compose.py
def score():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 150, "CHECKED AGAINST REVIT'S OWN EXPORT", F(36, 1), CORAL)
    text(d, (960, 270), '13,496 of 14,265', F(150, 1), OFFW, 'ma'); text(d, (960, 480), 'elements match, one by one: the same shape within tolerance, and the same class', F(40), OFFW, 'ma')
    d.rounded_rectangle([310, 600, 1610, 650], 25, fill=LINE); d.rounded_rectangle([310, 600, 310 + int(1300 * 13496 / 14265), 650], 25, fill=BLUE)
    text(d, (960, 700), '94.6 %. The rest is listed, and being worked on.', F(38), GREY, 'ma'); text(d, (960, 860), 'seven models of one building  ·  measured 2026-12-26  ·  the reader is open source: rvt-rs', F(30), GREY, 'ma'); return im
def gap():
    """how close to Revit: the rows and scores of scripts/film_long_march_roadmap/revit_gap_chart.py (one source; estimates, and the card says so)"""
    import sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'film_long_march_roadmap')); import revit_gap_chart as G
    ORANGE, TRACK = (244, 114, 48), (40, 46, 58); now, tgt = G.totals(); im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 56, 'HOW CLOSE TO REVIT?', F(36, 1), CORAL)
    text(d, (960, 118), 'about %.0f % % now, about %.0f % % with what is on the roadmap'.replace('% %', '%%') % (now, tgt), F(46, 1), OFFW, 'ma')
    x = 470
    for c, t in (((37, 125, 224), 'built and tested'), (ORANGE, 'on the roadmap'), (TRACK, 'the gap to Revit')): d.rounded_rectangle([x, 206, x + 34, 230], 5, fill=c); text(d, (x + 46, 218), t, F(26), OFFW, 'lm'); x += 340
    X0, X1, y, H = 640, 1440, 292, 36; px = lambda v: X0 + (X1 - X0) * v / 100
    for name, w, n, t, _, _ in G.ROWS:
        d.rounded_rectangle([X0, y - H / 2, X1, y + H / 2], 7, fill=TRACK)
        if t: d.rounded_rectangle([px(n) - 8, y - H / 2, px(t), y + H / 2], 7, fill=ORANGE)
        d.rounded_rectangle([X0, y - H / 2, px(n), y + H / 2], 7, fill=(37, 125, 224)); text(d, (X0 - 26, y), name, F(30), OFFW, 'rm'); text(d, (X1 + 34, y), '%d %%' % n + ('  →  %d %%' % t if t else ''), F(28, 1), ORANGE if t else OFFW, 'lm'); y += 72
    text(d, (960, 940), "Our own estimate for a design firm, 2026-12-26: judged from what is built and tested, not measured.", F(26), GREY, 'ma'); return im
def last():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 44, 'WITH THANKS', F(36, 1), CORAL, 8); y = 112
    def block(h, rows):
        nonlocal y
        text(d, (110, y), h, F(25, 1), BLUE); y += 42
        for a, b in rows:
            text(d, (110, y), a, F(27, 1), OFFW, maxw=620); q = text(d, (740, y), wrap(d, b, F(27), 1060), F(27), OFFW, maxw=1080, spacing=5); y = q[3] + 11
        y += 16
    block('BIM ENGINEERS, SHARING VALUABLE PROJECT WORK EXPERIENCE', [('Adithya S', 'India'), ('Syafiee MF', 'Malaysia')])
    block('THE REVIT FILE', [('rvt-rs, DrunkOnJava', 'the clean-room reader that opens every file here  ·  Apache-2.0'), ('puzzbobb', 'found the cause of the missing electrical fixtures'), ('RvtIO, mahach666', 'the writer behind "changes go into a copy"  ·  MIT'), ('Autodesk', "its public samples, and Revit's own IFC export: what we are measured against")])
    block('BUILT WITH', [('web-ifc  ·  IfcOpenShell', 'the import, and the judge of every shape  ·  MPL-2.0, LGPL-3.0'), ('three.js  ·  SQLite, sql.js', 'the canvas, and the model\'s database  ·  MIT, public domain')])
    text(d, (110, y), wrap(d, PERF + '  ·  some parts are sped up, the waits are cut, the seconds are the recorded ones  ·  a small helper program on this computer reads the big files  ·  key sounds: eklee, qubodup, CC BY 3.0  ·  voices are synthetic, made with AI', F(22), 1700), F(22), GREY, spacing=6); y += 92
    text(d, (110, y), wrap(d, '"Revit" and "Autodesk" are trademarks of Autodesk. This project is independent, not affiliated and not endorsed. Not legal advice.', F(22), 1700), F(22), GREY); y += 42
    d.line([110, y, 1810, y], fill=LINE, width=2); text(d, (110, y + 16), 'BIM OOTB  ·  MIT licence  ·  red1org@gmail.com  ·  red1oon.github.io/BIMCompiler/ModellerGuide', F(27, 1), OFFW); return im
def panel(d, box): d.rounded_rectangle(box, 18, fill=(11, 15, 23, 232), outline=LINE + (255,), width=2)
def times(d, now, top, big):
    rows = [s for t, s in READY if t <= now]
    if not rows: return
    n = 34 if big else 25; w = 760 if big else 580; h = int(n * 1.62); x = (VW - w) // 2 if big else VW - w - 24; y = top + (60 if big else 24); H = h * (len(rows) + 1 + (len(rows) == 7)) + (96 if big else 76); panel(d, [x, y, x + w, y + H]); y += 16
    c = [x + 24, x + int(w * (.74 if big else .70)), x + w - 24]; [d.text((c[i], y), t, font=F(int(n * .72), 1), fill=CORAL, anchor=a) for i, (t, a) in enumerate((('FILE', 'la'), ('READ', 'ra'), ('ON SCREEN' if big else 'SHOWN', 'ra')))]; y += h
    for r in rows: d.text((c[0], y), '%s  %s' % (r['name'], '%.1f GB' % (r['mb'] / 1024) if r['mb'] > 1000 else '%d MB' % r['mb']), font=F(n), fill=OFFW); d.text((c[1], y), '%.1f s' % r['read'], font=F(n, 1), fill=OFFW, anchor='ra'); d.text((c[2], y), '%.0f s' % r['secs'], font=F(n, 1), fill=BLUE, anchor='ra'); y += h
    if len(rows) == 7: d.line([x + 24, y - 4, x + w - 24, y - 4], fill=GREY, width=2); d.text((c[0], y), 'All seven', font=F(n, 1), fill=OFFW); d.text((c[1], y), '%.0f s' % sum(r['read'] for r in rows), font=F(n, 1), fill=OFFW, anchor='ra'); d.text((c[2], y), '%.0f s' % sum(r['secs'] for r in rows), font=F(n, 1), fill=BLUE, anchor='ra'); y += h
    f = F(19 if big else 15); text(d, (x + 24, y + 4), wrap(d, PERF, f, w - 48), f, GREY, maxw=w, spacing=4)
def over(im, b, t, now, D, top):
    """what the film itself says over the picture, below the hand strip"""
    d = ImageDraw.Draw(im, 'RGBA'); o = b.get('over'); low = lambda s, n=26: (panel(d, [40, 1010, 80 + int(d.textlength(s, font=F(n))), 1062]), d.text((60, 1036), s, font=F(n), fill=OFFW, anchor='lm'))
    if o == 'title':
        a = int(255 * min(1, t / .5) * min(1, max(0, (D - .2 - t) / .5))); d.text((960, 470), 'Revit Outside', font=F(150, 1), fill=OFFW + (a,), anchor='mm'); d.text((960, 610), 'Read it beyond an open book', font=F(50), fill=CORAL + (a,), anchor='mm')
    if b['id'] in ('open1', 'open2', 'legal', 'back', 'arch'): times(d, now, top, False)
    if o == 'times': times(d, now, top, True)
    if o == 'legal' and t > 1.4: low('Not legal advice. United States only.')
    if o == 'build': low("Build order generated from each element's type, level and support. These Revit files hold no construction sequence. Storey names withheld.", 22)
    if o == 'earlier': low('From our earlier film, another building')
if __name__ == '__main__':
    import sys
    for n, f in (('score', score), ('gap', gap), ('last', last)): f().save(os.path.join(sys.argv[1], 'card_' + n + '.png'))
    print('§CARDS_VERDICT ' + ('FAIL ' + str(bad) if bad else 'PASS') + ' cards=3')
