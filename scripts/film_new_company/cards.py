#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "A new company in the ERP": the cover (two-colour chapter card) and the last card (prior art · credentials · licence + owner's contact · guide link, per prompts/FILM_NARRATION.md house style).
# Every text measured: §CARD_OVERFLOW = a FAIL. usage: python3 cards.py <work dir>
from PIL import Image, ImageDraw, ImageFont
import os, sys, json
VW, VH = 1920, 1080
BG, CORAL, OFFW, GREY, BLUE, LINE = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255), (52, 60, 78)
FD = '/usr/share/fonts/truetype/dejavu/'; _f = {}
def F(n, b=False):
    if (n, b) not in _f: _f[(n, b)] = ImageFont.truetype(FD + ('DejaVuSans-Bold.ttf' if b else 'DejaVuSans.ttf'), n)
    return _f[(n, b)]
bad = []
def text(d, xy, t, font, fill, anchor='la', maxw=1740):
    b = d.textbbox(xy, t, font=font, anchor=anchor); d.text(xy, t, font=font, fill=fill, anchor=anchor)
    if b[2] - b[0] > maxw or b[0] < 20 or b[2] > VW - 20 or b[3] > VH - 20: bad.append(t[:40]); print('§CARD_OVERFLOW "%s" %s' % (t[:40], [int(x) for x in b]))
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
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 300, 'ERP  ·  FIRST SETUP', F(36, 1), CORAL)
    text(d, (960, 400), 'A new company.', F(140, 1), OFFW, 'ma'); text(d, (960, 580), 'Its first books.', F(140, 1), CORAL, 'ma'); text(d, (960, 850), 'in a browser tab, on the live page', F(42), OFFW, 'ma'); return im
def last():
    Fx = json.load(open(os.path.join(sys.argv[1], 'take', 'facts.json'))); J, T = Fx['journal'], Fx['tb']
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 42, 'WHAT YOU JUST SAW', F(40, 1), CORAL, 7); y = 112
    def block(h, rows):
        nonlocal y
        text(d, (110, y), h, F(27, 1), BLUE); y += 42
        for a, b in rows:
            text(d, (110, y), a, F(28, 1), OFFW, maxw=480); text(d, (620, y), b, F(28), OFFW, maxw=1200); y += 39
        y += 16
    block('PROVEN ON THIS TAKE', [('New company', 'client %d: %s rows written, %d accounts, currency MYR' % (Fx['client'], f"{Fx['rows']:,}", Fx['accounts'])),
                                  ('Masters', 'a customer with an address, a vendor, a product with a price'),
                                  ('Sales order', 'Credit Order, %s: %s + tax = %s MYR' % (Fx['docstatus'], Fx['totallines'], Fx['grandtotal'])),
                                  ('Invoice journal', '%d lines, debit %.2f = credit %.2f' % (J['lines'], J['dr'], J['cr'])),
                                  ('Trial Balance', '%d accounts, debit %.2f = credit %.2f' % (T['rows'], T['dr'], T['cr']))])
    block('STANDS ON', [('iDempiere', 'Initial Client Setup (MSetup.java) and the Application Dictionary'), ('SQLite (sql.js)', 'the books, kept and queried in the browser')])
    text(d, (110, y), 'Guide:  red1oon.github.io/BIMCompiler/ERP_FirstSetup', F(33, 1), CORAL); y += 52
    text(d, (110, y), 'Adithya S (India) and Syafiee MR (Malaysia), BIM engineers, sharing valuable project work experience', F(27), OFFW); y += 48
    text(d, (110, y), 'Key sounds: eklee, qubodup, CC BY 3.0   ·   voices are synthetic   ·   times vary: filmed on an HP Victus laptop', F(23), GREY); y += 38
    d.line([110, y, 1810, y], fill=LINE, width=2); text(d, (110, y + 16), 'BIM OOTB  ·  MIT licence; GPL-2.0 for the parts ported from iDempiere  ·  Alpha  ·  red1org@gmail.com', F(28, 1), OFFW); return im
if __name__ == '__main__':
    for n, f in (('cover', cover), ('last', last)): f().save(os.path.join(sys.argv[1], 'card_' + n + '.png'))
    print('§CARDS_VERDICT ' + ('FAIL ' + str(bad) if bad else 'PASS') + ' cards=2')
