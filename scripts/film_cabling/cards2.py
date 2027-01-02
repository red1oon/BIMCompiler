#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data Centre cabling, part 2: the ERP": the cover card, the RAN / SET BY HAND / NOT DONE card and the last card. The drawing kit is part 1's cards.py.
# ISSUE it answers: does every text fit (§CARD_OVERFLOW = FAIL), is every figure the take's own, and does the last card name the samples set off camera? usage: python3 cards2.py <work dir>
import json, sys, os
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cards as K, narration2 as NR
from cards import VW, VH, BG, CORAL, OFFW, GREY, BLUE, LINE, GREEN, AMBER, F, text, wrap, track
PRICES = 'cutting USD 1.5 and pulling USD 6 per metre, termination USD 45, testing USD 30 and USD 60 each'
def cover(N):
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 290, 'BIM OOTB  ·  CABLING  ·  PART 2 OF 2', F(34, 1), CORAL, 7)
    text(d, (VW / 2, 450), 'Data Centre', F(150, 1), OFFW, 'mm'); text(d, (VW / 2, 600), 'Part 2: the ERP', F(62, 1), BLUE, 'mm')
    text(d, (VW / 2, 720), f"Part 1 ended with one press: › ERP. {N['lines']:,} lines went across.", F(36), OFFW, 'mm'); text(d, (VW / 2, 790), 'Project Order  ·  work orders  ·  day sheet  ·  phone  ·  receipt  ·  Dashboard', F(30), GREY, 'mm'); return im
def notyet(N):
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 30, 'PART 2: WHAT RAN, WHAT WAS SET BY HAND, WHAT IS NOT DONE', F(32, 1), CORAL, 4)
    def row(y, tag, col, head, sub):
        d.rounded_rectangle([90, y, 300, y + 50], 10, fill=col); d.text((195, y + 25), tag, font=F(22, 1), fill=BG, anchor='mm'); K.TEXTS.append(tag); text(d, (330, y), head, F(28, 1), OFFW, maxw=1500); q = text(d, (330, y + 36), wrap(d, sub, F(22), 1500), F(22), GREY, maxw=1510, spacing=3); return max(q[3], y + 50) + 14
    y = 92
    y = row(y, 'RAN', GREEN, f"The Project Order: {N['phases']} phases, {N['lines']:,} lines, USD {N['amt']:,.2f}", 'Pushed again from the same model copy and rates as part 1, off camera: the same figures')
    y = row(y, 'RAN', GREEN, f"Two work orders: {N['order']} installation ({N['order_lines']:,} lines) completed, {N['test_order']} testing ({N['test_lines']:,} lines) a draft", f"Generate PO from Project, then Complete: USD {N['order_total']:,.2f} and USD {N['test_total']:,.2f}")
    y = row(y, 'RAN', GREEN, f"Day sheet printed to PDF: {N['pdf_links']} rows, {N['pdf_links']} links; the phone walked Cable 112 in {N['places']} places", f"Receipt: {N['done']} of {N['ordered']} m of Cable 1, {N['pct']} %. Dashboard: done USD {N['w_done']:,.2f}, in progress USD {N['w_progress']:,.2f}, pending USD {N['w_pending']:,.2f}")
    y = row(y, 'BY HAND', BLUE, 'Set before filming, or off camera, as samples', f"Vendors of the shipped demo data: Tree Farm Inc. installs, Seed Farm Inc. tests. Their prices are the sample rates of part 1 ({PRICES}). The second day-sheet job. An earlier receipt of {N['earlier']} lines. One request planned for yesterday. The CAPEX Dashboard plugin. Joe Sales is the demo vendor's contact. The phone was given the model's file before the walk.")
    y = row(y, 'NOT DONE', AMBER, f"{N['noday']} lines have no day yet. No invoice, no payment.", 'The crossings were not checked on site. The cost takes the quantities in the engineer\'s list, not the walked lengths.')
    y = row(y, 'NOTE', AMBER, 'The Dashboard marks the project at risk', 'The dates in the cable list lie in the past, and no phase is ticked complete.')
    if y > VH - 80: K.bad.append('notyet too tall'); print('§CARD_OVERFLOW notyet height=%d' % y)
    return im
def last():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 30, 'WITH THANKS', F(34, 1), CORAL, 8); y = 96
    def block(h, rows):
        nonlocal y
        text(d, (110, y), h, F(23, 1), BLUE); y += 36
        for a, b in rows: text(d, (110, y), a, F(25, 1), OFFW, maxw=520); q = text(d, (660, y), wrap(d, b, F(25), 1150), F(25), OFFW, maxw=1170, spacing=5); y = q[3] + 10
        y += 16
    block('BIM ENGINEER, SHARING VALUABLE PROJECT WORK EXPERIENCE', [('Adithya S', 'India')])   # owner, 2027-01-02: one name on the Cabling films' card (checked: CHK_NAME)
    block('THIS FILM, PART 2: THE ERP', [('Samples', 'The vendors, Tree Farm Inc. and Seed Farm Inc., all prices, an earlier receipt and one overdue request are samples set for this film. The prices are not market prices.'), ('Not checked', 'The crossings were not checked on site.'), ('Part 1: the BIM', 'Missing joints, cable runs, the cost, and the press that sends it to the ERP.')])
    block('BUILT ON', [('iDempiere', 'the Project Order, Generate PO, the purchase order, the receipt: its windows and its rules'), ('SQLite, sql.js', 'the ERP in the browser'), ('The work', 'bim-ootb pull requests #4493, #4495, #4499, #4505, #4513, and later ones')])
    block('SOUND', [('Keys', 'eklee, cut by qubodup, OpenGameArt, CC BY 3.0'), ('Mouse', "OpenGameArt 'mouse click', CC0"), ('Voices', 'synthetic, made with AI')])
    q = text(d, (110, y), wrap(d, 'The waits are cut and some parts are sped up. Times vary: filmed on an HP Victus laptop, NVIDIA RTX 4060 for the phone. The model is shown by the name Data Centre only.', F(22), 1700), F(22), GREY, spacing=6); y = q[3] + 16
    d.line([110, y, 1810, y], fill=LINE, width=2); text(d, (110, y + 14), 'BIM OOTB  ·  MIT licence  ·  red1org@gmail.com  ·  red1oon.github.io/BIMCompiler/BIMUserGuide', F(26, 1), OFFW); return im
if __name__ == '__main__':
    W = sys.argv[1]; N, _, _ = NR.numbers(W)
    cover(N).save(W + '/card_cover2.png'); notyet(N).save(W + '/card_notyet2.png'); last().save(W + '/card_last2.png'); open(W + '/card_texts.txt', 'w').write('\n'.join(t.replace('\n', ' ') for t in K.TEXTS))
    print('§CARDS_VERDICT ' + ('FAIL ' + str(K.bad) if K.bad else 'PASS') + ' cards=3 texts=%d' % len(K.TEXTS))
