#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Working with the network off": the cover (two-colour chapter card) and the last card (prior art · credentials · licence + owner's contact · guide link, per prompts/FILM_NARRATION.md house style).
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
def facts(): return json.load(open(os.path.join(sys.argv[1], 'take', 'facts.json')))
def cover():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 300, 'BIM VIEWER  ·  KERNEL ERP', F(36, 1), CORAL)
    text(d, (960, 400), 'No signal.', F(140, 1), OFFW, 'ma'); text(d, (960, 580), 'Still working.', F(140, 1), CORAL, 'ma'); text(d, (960, 850), 'on the live apps, with the network cut for the recording browser', F(42), OFFW, 'ma'); return im
def switch():
    Fx = facts(); im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 110, 'THE SWITCH', F(44, 1), CORAL, 8)
    text(d, (960, 190), "drawn by the film · the values are from the recording's log", F(28), GREY, 'ma')
    for x, head, col, sw, r1, r2 in ((150, 'BEFORE', BLUE, 'ON', 'request to the internet:  reached', 'browser says:  online'), (1010, 'AFTER', CORAL, 'OFF', 'the same request:  Failed to fetch', 'browser says:  offline')):
        d.rounded_rectangle([x, 270, x + 760, 700], 24, fill=(22, 29, 43), outline=col, width=4); text(d, (x + 380, 300), head, F(40, 1), col, 'ma')
        d.rounded_rectangle([x + 270, 380, x + 490, 480], 50, fill=col); cx = x + 440 if sw == 'ON' else x + 320; d.ellipse([cx - 40, 390, cx + 40, 470], fill=OFFW)
        text(d, (x + 380, 500), 'network ' + sw, F(44, 1), OFFW, 'ma'); text(d, (x + 380, 590), r1, F(30), OFFW, 'ma', 720); text(d, (x + 380, 635), r2, F(30), OFFW, 'ma', 720)
    text(d, (960, 770), 'Only the recording browser was cut, not the machine.', F(42, 1), OFFW, 'ma'); text(d, (960, 840), "Its ordinary page cache was emptied too: only what the apps stored is left.", F(34), GREY, 'ma'); return im
def front_box(im, top, ph):
    d = ImageDraw.Draw(im); d.rounded_rectangle([330, top + 230, 1590, top + 610], 24, fill=BG, outline=CORAL, width=5)
    text(d, (960, top + 265), 'The front door, with the network off', F(48, 1), OFFW, 'ma'); text(d, (960, top + 365), "the browser's answer:", F(30), GREY, 'ma')
    text(d, (960, top + 415), 'net::ERR_INTERNET_DISCONNECTED', F(52, 1), CORAL, 'ma'); text(d, (960, top + 525), 'drawn by the film over the blank page the recording browser showed', F(26), GREY, 'ma')
def last():
    Fx = facts(); im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 42, 'WHAT YOU JUST SAW', F(40, 1), CORAL, 7); y = 112
    def block(h, rows):
        nonlocal y
        text(d, (110, y), h, F(27, 1), BLUE); y += 42
        for a, b in rows:
            text(d, (110, y), a, F(28, 1), OFFW, maxw=480); text(d, (620, y), b, F(28), OFFW, maxw=1200); y += 39
        y += 16
    block('PROVEN ON THIS TAKE, NETWORK OFF', [('Viewer', 'the bookmarked house drawn again: %s of %s elements' % (format(Fx['streamed_off'], ','), format(Fx['streamed_on'], ','))),
                                  ('ERP sale', 'order %s completed, %s' % (Fx['docno'], Fx['grandtotal'])),
                                  ('Books', 'its invoice %s posted: debit %.2f, credit %.2f' % (Fx['shown_invoice'][0], Fx['journal']['dr'], Fx['journal']['cr'])),
                                  ('Cut', '%d requests refused, %d connections got through; the front door did not open' % (Fx['refused'], Fx['passed_after']))])
    block('STANDS ON', [('The browser', 'its service worker and local storage'), ('SQLite (sql.js), three.js', 'the data and the drawing'), ('iDempiere', 'the order window and the posting')])
    text(d, (110, y), 'Guide:  red1oon.github.io/BIMCompiler/OFFLINE_INSTALL_GUIDE', F(33, 1), CORAL); y += 52
    text(d, (110, y), 'Adithya S (India) and Syafiee MR (Malaysia), BIM engineers, sharing valuable project work experience', F(27), OFFW); y += 48
    text(d, (110, y), 'Key sounds: eklee, qubodup, CC BY 3.0   ·   voices are synthetic   ·   times vary: filmed on an HP Victus laptop', F(23), GREY); y += 38
    d.line([110, y, 1810, y], fill=LINE, width=2); text(d, (110, y + 16), 'BIM OOTB  ·  MIT licence; GPL-2.0 for iDempiere ports  ·  Demo data  ·  red1org@gmail.com', F(28, 1), OFFW); return im
if __name__ == '__main__':
    for n, f in (('cover', cover), ('switch', switch), ('last', last)): f().save(os.path.join(sys.argv[1], 'card_' + n + '.png'))
    print('§CARDS_VERDICT ' + ('FAIL ' + str(bad) if bad else 'PASS') + ' cards=3')
