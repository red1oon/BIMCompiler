#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VII "Inside Man" v1 (PLAYBOOK C/D chapter-card typography: plain #0b0f17, kicker coral letter-spaced, title off-white, grey sub-line, DejaVu Sans; nothing in the
# bottom 230 px of a voiced card = the subtitle band). OUR cards only: the owner's green card (beat 0, NOT the trailer's rating layout), the two diagrams (page -> 255 lanes -> 11 check bits; the tamper test in red),
# the dialog panel (beat 4), the title overlay (beat 1), the ledger and the credit cards. Every number is read from figures.json (facts.py); none is typed here. Each text is measured:
# §CARD_OVERFLOW (wider than its box / off the canvas) and §DIAG_TEXT_OVERLAP (two texts' boxes intersect) are FAILs. Imported by compose.py (stage-by-stage drawing) and runnable alone to write the final stages.
# usage: python3 cards.py <work dir>   -> <work>/cards/*.png ; read the §CARD lines.
import sys, os, json
from PIL import Image, ImageDraw, ImageFont
VW, VH = 1920, 1080
BG, CORAL, OFFW, GREY, BLUE, DIM, AMBER, GREEN, RED = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255), (90, 98, 115), (255, 183, 77), (120, 220, 150), (255, 77, 77)
FD = '/usr/share/fonts/truetype/dejavu/'
SANS = lambda n: ImageFont.truetype(FD + 'DejaVuSans.ttf', n); SANSB = lambda n: ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', n); MONO = lambda n: ImageFont.truetype(FD + 'DejaVuSansMono.ttf', n)
class Card:
    """a canvas that measures every text it draws (overflow + pairwise overlap)"""
    def __init__(s, name, bg=BG):
        s.name = name; s.im = Image.new('RGB', (VW, VH), bg); s.d = ImageDraw.Draw(s.im, 'RGBA'); s.boxes = []; s.bad = []
    def text(s, xy, txt, font, fill, anchor='ma', maxw=1700, spacing=None, track=False):
        if track:   # letter-spaced kicker
            sp = 7; w = sum(s.d.textlength(c, font=font) for c in txt) + sp * (len(txt) - 1); x = xy[0] - w / 2
            for c in txt: s.d.text((x, xy[1]), c, font=font, fill=fill, anchor='la'); x += s.d.textlength(c, font=font) + sp
            b = (x - w, xy[1], x, xy[1] + font.size)
        else:
            b = s.d.multiline_textbbox(xy, txt, font=font, anchor=anchor, spacing=spacing or 8); s.d.multiline_text(xy, txt, font=font, fill=fill, anchor=anchor, spacing=spacing or 8, align='center' if anchor[0] == 'm' else 'left')
        w = b[2] - b[0]
        if w > maxw or b[0] < 40 or b[2] > VW - 40: s.bad.append(('overflow', txt[:40], int(w))); print(f'§CARD_OVERFLOW {s.name} "{txt[:50]}" {int(w)}px (max {maxw}) x={int(b[0])}..{int(b[2])}')
        s.boxes.append((txt[:30], b)); return b
    def overlaps(s):
        out = []
        for i, (a, ba) in enumerate(s.boxes):
            for (c, bc) in s.boxes[i + 1:]:
                if ba[0] < bc[2] - 1 and bc[0] < ba[2] - 1 and ba[1] < bc[3] - 1 and bc[1] < ba[3] - 1: out.append((a, c))
        return out
def lerp(a, b, t): return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))
def fig():
    return json.load(open(os.path.join(sys.argv[1], 'figures.json')))['figures']
def card_green():
    c = Card('green', (16, 92, 52)); d = c.d
    c.text((960, 540), "The following parody paints the story\nof getting into Revit's vault well.", SANSB(70), (240, 250, 240), 'mm', 1500, 20)
    return c
def _page_bar(c, y, F, flip=None, alpha=255):
    d = c.d; x0, x1 = 160, 1760; split = x0 + int((x1 - x0) * 0.86)
    d.rounded_rectangle([x0, y, split, y + 84], 10, fill=(40, 90, 140, alpha), outline=BLUE + (alpha,), width=3)
    d.rounded_rectangle([split + 6, y, x1, y + 84], 10, fill=(150, 105, 30, alpha), outline=AMBER + (alpha,), width=3)
    c.text(((x0 + split) // 2, y + 42), f'page payload  ·  {F["payload"]:,} bytes', SANS(30), OFFW, 'mm', 1200)
    c.text(((split + x1) // 2 + 6, y + 42), f'{F["check_bytes"]} B', SANSB(30), OFFW, 'mm', 280)
    if flip:   # one bit flipped in the payload
        fx = x0 + 380; d.rectangle([fx, y - 12, fx + 22, y + 96], fill=RED + (255,), outline=(255, 200, 200, 255), width=2)
    return x0, split, x1
def seal(stage, F):
    """stage 1: the page + its check bytes · 2: split into 255 lanes · 3: one lane = data bits + 11 check bits, and the sum"""
    c = Card('seal'); d = c.d
    c.text((960, 96), 'THE SEAL', SANSB(34), CORAL, 'la', track=True)
    c.text((960, 160), 'Every page carries its own check', SANSB(62), OFFW, 'ma', 1700)
    x0, split, x1 = _page_bar(c, 320, F)
    c.text((split + (x1 - split) // 2, 424), f'{F["check_bytes"]} check bytes', SANS(30), AMBER, 'ma', 400)
    if stage >= 2:
        n = F['lanes']; ys, ye = 560, 650
        for i in range(n): d.line([(x0 + (x1 - x0) * (i + 0.5) / n, ys), (x0 + (x1 - x0) * (i + 0.5) / n, ye)], fill=(BLUE if i % 2 == 0 else (110, 170, 215)) + (255,), width=3)
        c.text((960, 500), f'{F["lanes"]} lanes  ·  bit k goes to lane k mod {F["lanes"]}', SANS(32), OFFW, 'ma', 1500)
    if stage >= 3:
        yy = 800; lx = 380; w = 1160; dw = int(w * 0.93)
        d.rounded_rectangle([lx, yy, lx + dw, yy + 56], 8, fill=(40, 90, 140, 255), outline=BLUE + (255,), width=2); d.rounded_rectangle([lx + dw + 5, yy, lx + w, yy + 56], 8, fill=(150, 105, 30, 255), outline=AMBER + (255,), width=2)
        c.text((lx + dw // 2, yy + 28), f'{F["data_bits"]:,} data bits', SANS(26), OFFW, 'mm', 900); c.text((lx + dw + 5 + (w - dw) // 2, yy + 28), f'{F["check_bits"]}', SANSB(26), OFFW, 'mm', 80)
        c.text((960, yy + 76), f'each lane keeps {F["check_bits"]} check bits', SANS(30), AMBER, 'ma', 1200)
        d.line([(x0 + (x1 - x0) * 100.5 / F['lanes'], 650), (lx + w // 2, yy - 6)], fill=AMBER + (170,), width=2)
    return c
def tamper(stage, F):
    """stage 1: a sealed page · 2: one bit flipped (red) · 3: the check says WRONG, the red test's count"""
    c = Card('tamper', (24, 11, 14)); d = c.d
    c.text((960, 96), 'THE TAMPER TEST', SANSB(34), RED, 'la', track=True)
    c.text((960, 160), 'Flip one bit', SANSB(72), OFFW, 'ma', 1700)
    _page_bar(c, 360, F, flip=stage >= 2)
    if stage >= 2: c.text((160 + 380 + 11, 480), 'one bit flipped', SANS(32), RED, 'ma', 500)
    if stage >= 3:
        c.text((960, 610), 'the seal says  WRONG', SANSB(84), RED, 'ma', 1700)
        r = F['red']; c.text((960, 740), f'full pages  {r[0]} of {r[1]} caught    ·    last pages  {r[2]} of {r[3]} caught', SANS(40), OFFW, 'ma', 1700)
        c.text((960, 800), 'and the untouched page is read as valid', SANS(30), GREY, 'ma', 1500)
    return c
def dialog():
    c = Card('dialog', (0, 0, 0)); d = c.d; c.im = Image.new('RGBA', (VW, VH), (0, 0, 0, 0)); d = c.d = ImageDraw.Draw(c.im, 'RGBA')
    x0, y0, x1, y1 = 330, 360, 1590, 640
    d.rounded_rectangle([x0, y0, x1, y1], 18, fill=(11, 15, 23, 238), outline=AMBER + (255,), width=4)
    c.text((960, y0 + 36), 'THE VAULT', SANSB(26), AMBER, 'la', track=True)
    c.text((960, y0 + 120), 'Definitely cannot hide in vault.\nInstall local instrument.', SANSB(56), OFFW, 'ma', 1150, 14)
    return c
def title():
    c = Card('title'); c.im = Image.new('RGBA', (VW, VH), (0, 0, 0, 0)); d = c.d = ImageDraw.Draw(c.im, 'RGBA')
    d.rectangle([0, 700, VW, 1000], fill=(11, 15, 23, 160))
    c.text((960, 740), 'REVIT  —  THE LONG MARCH  ·  PART VII', SANSB(32), CORAL, 'la', track=True)
    c.text((960, 800), 'Inside Man', SANSB(110), OFFW, 'ma', 1500)
    return c
def ledger(F, upto=3):
    c = Card('ledger'); d = c.d
    c.text((960, 120), 'THE HONEST LEDGER', SANSB(34), CORAL, 'la', track=True)
    c.text((960, 186), 'What we have not claimed', SANSB(64), OFFW, 'ma', 1700)
    rows = [('One text value, the same length, in an ordinary page', 'the only edit proven so far'),
            ('Revit itself has not yet opened the written file', 'our re-open and a second reader say yes; Revit is optional evidence'),
            ('Any other kind of value, or a value in a last page', 'not built')]
    for i, (a, b) in enumerate(rows[:upto]):
        y = 360 + i * 190; d.ellipse([200, y + 8, 240, y + 48], outline=AMBER + (255,), width=4)
        c.text((280, y), a, SANSB(40), OFFW, 'la', 1500); c.text((280, y + 62), b, SANS(30), GREY, 'la', 1500)
    return c
def credit(F):
    c = Card('credit'); d = c.d
    c.text((960, 130), 'REVIT  —  THE LONG MARCH  ·  PART VII', SANSB(30), CORAL, 'la', track=True)
    c.text((960, 190), 'Inside Man', SANSB(84), OFFW, 'ma', 1500)
    L = ["Stills from the Inside Man (2006) trailer © Universal Pictures, used for parody and commentary.\nNo connection with or endorsement by the film's makers or cast.",
         'Page code: RvtIO (MIT, mahach666); reviter.',
         'Voices are synthetic.  Key sounds: eklee, OpenGameArt "Single Key Press Sounds", CC BY 3.0.',
         'Not monetised.  Removed on request.']
    y = 380
    for i, t in enumerate(L):
        b = c.text((960, y), t, SANS(34) if i else SANS(34), OFFW if i < 2 else GREY, 'ma', 1700, 10); y = b[3] + 44
    return c
if __name__ == '__main__':
    W = sys.argv[1]; F = fig(); OUT = os.path.join(W, 'cards'); os.makedirs(OUT, exist_ok=True); bad = 0
    for name, c in [('green', card_green()), ('seal1', seal(1, F)), ('seal2', seal(2, F)), ('seal3', seal(3, F)), ('tamper1', tamper(1, F)), ('tamper2', tamper(2, F)), ('tamper3', tamper(3, F)),
                    ('dialog', dialog()), ('title', title()), ('ledger', ledger(F)), ('credit', credit(F))]:
        ov = c.overlaps(); bad += len(c.bad) + len(ov); c.im.save(os.path.join(OUT, name + '.png'))
        print(f'§CARD {name} texts={len(c.boxes)} overflow={len(c.bad)} overlap={ov}')
    print(f'§PANEL_OVERFLOW {"none" if not bad else "FAIL"}'); print(f'§DIAG_TEXT_OVERLAP {"none" if not bad else "FAIL"}'); print(f'§CARDS_VERDICT {"PASS" if not bad else "FAIL"}')
