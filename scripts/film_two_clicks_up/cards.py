# ⚠ DO NOT REMOVE — film "Two Clicks Up": the cover, the card of what is done, the last card (house style; every text measured: §CARD_OVERFLOW = a FAIL). Drawing helpers: scripts/film_author_on_the_fly/cards.py. usage: python3 cards.py <out dir>
import os, sys, importlib.util
_s = importlib.util.spec_from_file_location('aotf_cards', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'film_author_on_the_fly', 'cards.py')); A = importlib.util.module_from_spec(_s); _s.loader.exec_module(A)
from PIL import Image, ImageDraw
VW, VH, F, text, track, wrap, bad = A.VW, A.VH, A.F, A.text, A.track, A.wrap, A.bad
BG, CORAL, OFFW, GREY, BLUE, LINE = A.BG, A.CORAL, A.OFFW, A.GREY, A.BLUE, A.LINE
def cover():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 270, 'NEW IN THE MODELLER', F(34, 1), CORAL)
    text(d, (960, 360), 'Two Clicks', F(170, 1), OFFW, 'ma'); text(d, (960, 550), 'Up', F(170, 1), CORAL, 'ma'); text(d, (960, 830), 'a stair that counts its own steps, and opens the floor above', F(42), OFFW, 'ma'); return im
def done():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 90, 'WHAT THE STAIR TOOL DOES', F(40, 1), CORAL, 7); y = 220
    # only what is built and has a recorded pass: W-STAIR, W-STAIR-HOLE, W-STAIR-PAGE (bim-ootb prompts/SPEC_STAIRS.md); the row by row list: prompts/FILM_STAIRS.md, DONE LIST
    for a, b in [('Two clicks', 'the foot, then the direction it rises in'), ('Counts its steps', 'from the highest step you allow; the last one lands on the floor'),
                 ('Opens the floor above', 'slab, finish and ceiling; the opening follows the stair'), ('Tells you', 'which wall it passes through, and where it meets no floor'),
                 ('One type, every stair', 'change the step once, all of them count again'), ('Levels', 'raise a floor, and the steps are counted again'), ('IFC out', 'a stair, its flight and its openings · every step can be undone')]:
        text(d, (110, y), a, F(36, 1), BLUE, maxw=560); text(d, (690, y), b, F(34), OFFW, maxw=1190); y += 104
    return im
def last():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 60, 'WITH THANKS', F(38, 1), CORAL, 8); y = 145
    def block(h, rows):
        nonlocal y
        text(d, (110, y), h, F(28, 1), BLUE); y += 50
        for a, b in rows:
            text(d, (110, y), a, F(30, 1), OFFW, maxw=560); q = text(d, (690, y), wrap(d, b, F(30), 1110), F(30), OFFW, maxw=1130, spacing=6); y = q[3] + 15
        y += 22
    # the owner's words and spelling, 2026-12-27
    block('BIM ENGINEERS, SHARING VALUABLE PROJECT WORK EXPERIENCE', [('Adithya S', 'India'), ('Syafiee MR', 'Malaysia')])
    block('PRIOR ART, READ FOR THIS FILM', [('Autodesk Revit', 'its help: the number of risers comes from the height between two levels, under a highest riser'), ('buildingSMART', 'IFC and its IfcStairFlight: one run of steps, risers all equal')])
    block('BUILT WITH', [('Open CASCADE', 'solid shapes · LGPL-2.1'), ('three.js · web-ifc · sql.js', '3D view · IFC reader · database · MIT, MPL-2.0, MIT')])
    text(d, (110, y), 'Tests passed: stair 28 of 28, opening 26 of 26, the page 12 of 12   ·   the house: the public Duplex sample', F(23), GREY); y += 38
    text(d, (110, y), 'Filmed picture by picture, waits shortened   ·   key sounds: eklee, qubodup, CC BY 3.0   ·   voices are synthetic', F(23), GREY); y += 50
    d.line([110, y, 1810, y], fill=LINE, width=2); text(d, (110, y + 24), 'BIM OOTB  ·  MIT licence  ·  red1org@gmail.com  ·  testers are welcome', F(32, 1), OFFW); return im
if __name__ == '__main__':
    for n, f in (('cover', cover), ('done', done), ('last', last)): f().save(os.path.join(sys.argv[1], 'card_' + n + '.png'))
    print('§CARDS_VERDICT ' + ('FAIL ' + str(bad) if bad else 'PASS') + ' cards=3')
