# ⚠ DO NOT REMOVE — JASAD tutorial 09 / 10: the drawing kit and the cards. Taken from scripts/film_m2d_user_pov/cards.py (the house two-colour cover, trial card, last card); every text is measured: a text past its box prints §CARD_OVERFLOW (a FAIL).
from PIL import Image, ImageDraw, ImageFont
VW, VH = 1920, 1080
SH, BAND = 100, 176; PH = VH - SH - BAND   # the strip holds ONLY the user's hand (owner 2026-12-24: nothing that was not typed or clicked); below: the words spoken, then what it means
BG, CORAL, OFFW, GREY, BLUE, LINE, YEL, GREEN = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255), (52, 60, 78), (255, 240, 180), (150, 220, 160)
FD = '/usr/share/fonts/truetype/dejavu/'; _f = {}; bad = []
def F(n, bold=False, mono=False):
    k = (n, bold, mono)
    if k not in _f: _f[k] = ImageFont.truetype(FD + ('DejaVuSansMono' if mono else 'DejaVuSans') + ('-Bold' if bold else '') + '.ttf', n)
    return _f[k]
def over(t, why): bad.append(t[:60]); print('§CARD_OVERFLOW "%s" %s' % (t[:60], why))
def text(d, xy, t, font, fill, anchor='la', maxw=1740, spacing=10, maxy=VH - 14):
    b = d.multiline_textbbox(xy, t, font=font, anchor=anchor, spacing=spacing) if '\n' in t or anchor[1] == 'a' else d.textbbox(xy, t, font=font, anchor=anchor)
    (d.multiline_text(xy, t, font=font, fill=fill, anchor=anchor, spacing=spacing, align='center' if anchor[0] == 'm' else 'left') if '\n' in t or anchor[1] == 'a' else d.text(xy, t, font=font, fill=fill, anchor=anchor))
    if b[2] - b[0] > maxw + 1 or b[0] < 10 or b[2] > VW - 10 or b[3] > maxy: over(t, [int(x) for x in b])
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
def new(): im = Image.new('RGB', (VW, VH), BG); return im, ImageDraw.Draw(im)
def cover(c):
    im, d = new(); track(d, 300, c['kicker'], F(34, 1), CORAL); b = text(d, (960, 395), c['title'], F(c.get('size', 104), 1), OFFW, 'ma'); text(d, (960, b[3] + 60), c['sub'], F(36), GREY, 'ma'); return im
def trial(c):
    im, d = new(); track(d, 330, 'STILL ON TRIAL', F(38, 1), CORAL); text(d, (960, 430), 'Testers are welcome', F(100, 1), OFFW, 'ma'); text(d, (960, 640), 'Please contact red1org@gmail.com', F(44), BLUE, 'ma'); text(d, (960, 760), c['trial'], F(32), GREY, 'ma'); return im
def last(c):
    im, d = new(); track(d, 40, 'WHAT THIS LEARNED FROM  ·  WHAT STANDS BEHIND IT', F(27, 1), CORAL, 5); y = 104
    for h, rows in c['last']:
        text(d, (90, y), h, F(24, 1), BLUE); y += 38
        for a, b in rows:
            text(d, (90, y), a, F(23, 1), OFFW, maxw=430); q = text(d, (540, y), wrap(d, b, F(23), 1270), F(23), OFFW, maxw=1300, spacing=5); y = q[3] + 11
        y += 14
    d.line([90, y, 1830, y], fill=LINE, width=2); text(d, (90, y + 12), 'BIM OOTB  ·  MIT licence  ·  red1org@gmail.com', F(27, 1), OFFW); return im
# ---- the drawn pictures: they stand in the place of the screen (1920 x PH) and say that they are drawn ---------------------------------------------------------------------------
def stage(head):
    im = Image.new('RGB', (VW, PH), (17, 22, 33)); d = ImageDraw.Draw(im); d.text((60, 22), head, font=F(24, 1), fill=GREY); return im, d
def twin(c, n):
    """the Java and the JavaScript of one rule, pair by pair: n pairs are lit. The lines are read from the two files by facts.py (out/twin09.json), never typed here"""
    im, d = stage(c['head']); y = 76
    for i, p in enumerate(c['pairs']):
        on = i < n; cur = i == n - 1; col = [YEL, BLUE, CORAL][i] if on else (60, 68, 84); tx = OFFW if on else (84, 92, 108); d.rounded_rectangle([50, y, 1870, y + 224], 14, outline=col, width=5 if cur else 2)
        text(d, (80, y + 16), p['means'], F(32, 1), col, maxy=PH)
        for k, (who, ln) in enumerate((('java', p['java']), ('js', p['js']))): text(d, (80, y + 74 + 70 * k), c[who], F(18), GREY if on else (84, 92, 108), maxy=PH); text(d, (80, y + 98 + 70 * k), ln, F(25, mono=True), tx, maxw=1770, maxy=PH)
        y += 240
    return im
def table(c, n):
    """a recap: what you know -> what you type; n rows are lit"""
    im, d = stage(c['head']); y = 92; h = min(150, (PH - 110) // len(c['rows']))
    if c.get('small'):   # long lines of code: the words above, the code below them
        h = min(230, (PH - 90) // len(c['rows']))
        for i, (a, b) in enumerate(c['rows']):
            on = i < n; cur = i == n - 1; d.rounded_rectangle([50, y, 1870, y + h - 24], 14, outline=CORAL if cur else LINE, width=5 if cur else 2); text(d, (80, y + 20), a, F(33, 1), OFFW if on else (84, 92, 108), maxy=PH); text(d, (80, y + 84), b, F(31, mono=True), BLUE if on else (84, 92, 108), maxw=1770, maxy=PH); y += h
        return im
    for i, (a, b) in enumerate(c['rows']):
        on = i < n; text(d, (70, y + 14), a, F(33, 1 if i == n - 1 else 0), OFFW if on else (84, 92, 108), maxw=760, maxy=PH); text(d, (850, y + 14), b, F(33, mono=True), BLUE if on else (84, 92, 108), maxw=1030, maxy=PH); d.line([70, y + h - 22, 1850, y + h - 22], fill=LINE, width=2); y += h
    return im
