#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data First BIM Concept" (bim-compiler prompts/FILM_DATA_FIRST_BIM.md STORYBOARD v1), copied from Part VIII's cards.py (PLAYBOOK C/D typography: plain #0b0f17,
# coral letter-spaced kicker, off-white title, grey sub-line, DejaVu Sans; nothing in the bottom band of a voiced card = the subtitle band). OUR cards only: title (beat 0),
# the file card (beat 1, figures from the take), the extra-data card (beat 10, figures.extra = only the lines whose witness was found), the Data First end card (beat 11, the brief's
# draft, owner to approve), the credit card, the PRIOR ART card(s). No chapter strip in this film. Each text is measured: §CARD_OVERFLOW / §DIAG_TEXT_OVERLAP are FAILs.
# PRIVACY: no file name, project name or place appears on any card (the file is "Project model"). usage: python3 cards.py <work dir> -> <work>/cards/*.png ; read the §CARD lines.
import sys, os, json
from PIL import Image, ImageDraw, ImageFont
VW, VH = 1920, 1080
BG, CORAL, OFFW, GREY, BLUE, DIM, AMBER, GREEN = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255), (90, 98, 115), (255, 183, 77), (120, 220, 150)
FD = '/usr/share/fonts/truetype/dejavu/'
SANS = lambda n: ImageFont.truetype(FD + 'DejaVuSans.ttf', n); SANSB = lambda n: ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', n); SERIF = lambda n: ImageFont.truetype(FD + 'DejaVuSerif.ttf', n)
class Card:
    def __init__(s, name, bg=BG, size=(VW, VH)):
        s.name = name; s.im = Image.new('RGB', size, bg); s.d = ImageDraw.Draw(s.im, 'RGBA'); s.boxes = []; s.bad = []; s.W = size[0]
    def text(s, xy, txt, font, fill, anchor='ma', maxw=1700, spacing=None, track=False):
        if track:
            sp = 7; w = sum(s.d.textlength(c, font=font) for c in txt) + sp * (len(txt) - 1); x = xy[0] - w / 2
            for c in txt: s.d.text((x, xy[1]), c, font=font, fill=fill, anchor='la'); x += s.d.textlength(c, font=font) + sp
            b = (x - w, xy[1], x, xy[1] + font.size)
        else:
            b = s.d.multiline_textbbox(xy, txt, font=font, anchor=anchor, spacing=spacing or 8); s.d.multiline_text(xy, txt, font=font, fill=fill, anchor=anchor, spacing=spacing or 8, align='center' if anchor[0] == 'm' else 'left')
        w = b[2] - b[0]
        if w > maxw or b[0] < 30 or b[2] > s.W - 30: s.bad.append(('overflow', txt[:40], int(w))); print(f'§CARD_OVERFLOW {s.name} "{txt[:50]}" {int(w)}px (max {maxw}) x={int(b[0])}..{int(b[2])}')
        s.boxes.append((txt[:30], b)); return b
    def overlaps(s):
        out = []
        for i, (a, ba) in enumerate(s.boxes):
            for (c, bc) in s.boxes[i + 1:]:
                if ba[0] < bc[2] - 1 and bc[0] < ba[2] - 1 and ba[1] < bc[3] - 1 and bc[1] < ba[3] - 1: out.append((a, c))
        return out
def wrap(d, txt, font, maxw):
    out, cur = [], ''
    for w in txt.split():
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=font) <= maxw: cur = t
        else: out.append(cur); cur = w
    if cur: out.append(cur)
    return '\n'.join(out)
def title():
    c = Card('title')
    c.text((960, 330), 'A CONCEPT', SANSB(34), CORAL, 'la', track=True)
    c.text((960, 420), 'DATA FIRST BIM', SANSB(140), OFFW, 'ma', 1700)
    c.text((960, 640), 'Your Revit model, opened as data.', SERIF(58), AMBER, 'ma', 1600)
    c.text((960, 740), 'no Revit  ·  no cloud  ·  no upload', SANS(34), GREY, 'ma', 1600)
    return c
def file_card(F):
    c = Card('file')
    c.text((960, 250), 'THE FILE', SANSB(32), CORAL, 'la', track=True)
    c.text((960, 330), 'Project model', SANSB(110), OFFW, 'ma', 1700)
    c.text((960, 500), f"Revit {F.get('revit')}  ·  {F.get('small_mb')} MB  ·  a standalone file", SANS(48), AMBER, 'ma', 1700)
    c.text((960, 590), 'on a Linux computer: no Revit installed, no network needed', SANS(34), GREY, 'ma', 1700)
    return c
def extra_card(F):
    c = Card('extra')
    c.text((960, 90), 'WHAT REVIT USERS CAN NOW USE, BEYOND THE PICTURE', SANSB(30), CORAL, 'la', track=True)
    y = 190; f = SANS(36)
    for t in F.get('extra', []):
        tt = wrap(c.d, t, f, 1500); c.d.ellipse([170, y + 14, 186, y + 30], fill=GREEN); b = c.text((210, y), tt, f, OFFW, 'la', 1560, 10); y = b[3] + 30
    c.text((960, min(y + 20, 850)), 'each line has its witness; the details are in the guide', SANS(28), GREY, 'ma', 1600)
    if y > 860: c.bad.append(('overflow', 'extra rows run into the subtitle band', y)); print(f'§CARD_OVERFLOW extra rows end at y={y}')
    return c
def datafirst():
    c = Card('datafirst')
    c.text((960, 120), 'DATA FIRST', SANSB(110), OFFW, 'ma', 1700)
    c.text((960, 280), 'Your model, your data.', SERIF(60), AMBER, 'ma', 1600)
    t = ("US law recognises a licensed user's right to access their own files for interoperability "
         "(17 U.S.C. §1201(f); §107, §117).")   # the brief's end-card draft, verbatim (owner to approve the wording)
    b = c.text((960, 400), wrap(c.d, t, SANS(40), 1500), SANS(40), OFFW, 'ma', 1600, 14)
    c.text((960, b[3] + 50), 'No Revit, no cloud, no upload.', SANSB(46), GREEN, 'ma', 1600)
    c.text((960, b[3] + 140), wrap(c.d, 'US law only; contract terms and other countries are not settled. The legal basis: Modeller guide, "Revit files (.rvt) — alpha, and the legal basis".', SANS(28), 1500), SANS(28), GREY, 'ma', 1600, 10)
    return c
def card_line(txt):
    """the owner's card line: a band across the lower picture (no subtitle under it: the line IS the card)"""
    c = Card('line', (0, 0, 0), (VW, 300)); im = Image.new('RGBA', (VW, 300), (0, 0, 0, 0)); d = ImageDraw.Draw(im, 'RGBA'); f = SERIF(50)
    t = wrap(d, txt, f, 1560); b = d.multiline_textbbox((960, 150), t, font=f, anchor='mm', spacing=14)
    d.rounded_rectangle([b[0] - 40, b[1] - 26, b[2] + 40, b[3] + 26], 18, fill=(11, 15, 23, 205)); d.multiline_text((960, 150), t, font=f, fill=OFFW + (255,), anchor='mm', spacing=14, align='center')
    c.im = im; c.boxes = [(txt[:30], b)]
    if b[2] - b[0] > 1640: c.bad.append(('overflow', txt[:40], b[2] - b[0]))
    return c
def credit():
    c = Card('credit')
    c.text((960, 120), 'DATA FIRST BIM  ·  A CONCEPT', SANSB(30), CORAL, 'la', track=True)
    c.text((960, 180), 'Credits', SANSB(80), OFFW, 'ma', 1500)
    L = ['Revit files on screen: a team project model (its names withheld). The reading is a trial (YELLOW: check before relying on it); IFC stays the standard route.',
         'Revit file reading: rvt-rs (Apache-2.0). Writing back and Navisworks: RvtIO and NwcIO (MIT, IOExtend / mahach666).',
         'Autodesk, Revit and Navisworks are trademarks of Autodesk, Inc. None of these projects is affiliated with Autodesk.',
         'Voices are synthetic.  Key sounds: eklee, OpenGameArt "Single Key Press Sounds", CC BY 3.0.  Not monetised.']
    y = 340
    for i, t in enumerate(L):
        f = SANS(33); tt = wrap(c.d, t, f, 1600); b = c.text((960, y), tt, f, OFFW if i < 2 else GREY, 'ma', 1650, 12); y = b[3] + 46
    return c
def priorart(rows, part, parts):
    c = Card(f'priorart{part}')
    c.text((960, 70), 'PRIOR ART  ·  THE WORK THIS FILM STANDS ON' + (f'  ({part} of {parts})' if parts > 1 else ''), SANSB(30), CORAL, 'la', track=True)
    c.text((960, 125), 'name  —  what it does here  —  licence  —  author / org   (read from the shipped notices)', SANS(28), GREY, 'ma', 1700)
    y = 205; f = SANS(31); fb = SANSB(31)
    for r in rows:
        nm = r['name']; rest = f"  —  {r['what']}  —  {r['licence']}  —  {r['who']}"
        wn = c.d.textlength(nm, font=fb); x0 = 960 - (wn + c.d.textlength(rest, font=f)) / 2
        if x0 < 60:   # too wide: two lines
            c.text((120, y), nm + '  —  ' + r['what'], fb, OFFW, 'la', 1700); y += 44; c.text((160, y), f"{r['licence']}  —  {r['who']}", f, GREY, 'la', 1660); y += 58
        else:
            c.d.text((x0, y), nm, font=fb, fill=OFFW, anchor='la'); b = c.d.textbbox((x0, y), nm + rest, font=fb, anchor='la'); c.d.text((x0 + wn, y), rest, font=f, fill=GREY, anchor='la')
            c.boxes.append((nm, (x0, b[1], x0 + wn + c.d.textlength(rest, font=f), b[3]))); y += 62
    if y > VH - 60: c.bad.append(('overflow', 'rows run off the card', y)); print(f'§CARD_OVERFLOW {c.name} rows end at y={y}')
    return c
def all_cards(W):
    PA = json.load(open(os.path.join(W, 'prior_art.json'))); rows = PA['rows']; per = 8; parts = (len(rows) + per - 1) // per
    F = json.load(open(os.path.join(W, 'figures.json')))['figures']
    out = [('title', title()), ('file', file_card(F)), ('extra', extra_card(F)), ('datafirst', datafirst()), ('credit', credit())]
    for p in range(parts): out.append((f'priorart{p + 1}', priorart(rows[p * per:(p + 1) * per], p + 1, parts)))
    return out, parts
if __name__ == '__main__':
    W = sys.argv[1]; OUT = os.path.join(W, 'cards'); os.makedirs(OUT, exist_ok=True); bad = 0
    cards, parts = all_cards(W)
    for name, c in cards:
        ov = c.overlaps(); bad += len(c.bad) + len(ov); c.im.save(os.path.join(OUT, name + '.png'))
        print(f'§CARD {name} texts={len(c.boxes)} overflow={len(c.bad)} overlap={ov}')
    print(f'§CARD_PRIORART parts={parts}')
    print(f'§PANEL_OVERFLOW {"none" if not bad else "FAIL"}'); print(f'§DIAG_TEXT_OVERLAP {"none" if not bad else "FAIL"}'); print(f'§CARDS_VERDICT {"PASS" if not bad else "FAIL"}')
