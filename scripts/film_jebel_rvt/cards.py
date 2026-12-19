#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit Reusability CH 0" (bim-compiler prompts/FILM_JEBEL_RVT_TOUR.md FINAL SCRIPT). OUR cards, house typography (FILM_NARRATION "HOUSE STYLE": two-colour chapter card = coral
# letter-spaced kicker over a large off-white title and a grey sub-line, DejaVu Sans; nothing in the bottom band of a voiced card = the subtitle band). Cards: cover CH 0 · chapter CH 1 · chapter CH 2 ·
# CARD 1 "Built on open work" (a TABLE: prior art + credentials, numbers from figures.json = this build's own logs) · CARD 2 "Interoperability is the licensed user's right (United States)" (a TABLE: the deployed
# Modeller guide's legal-basis rows, shortened, never reworded beyond it). Each text is measured: §CARD_OVERFLOW / §DIAG_TEXT_OVERLAP / a table taller than its card are FAILs (the house card check).
# PRIVACY: no place name, no file name of the second project, no agency initials on any card. usage: python3 cards.py <work dir> -> <work>/cards/*.png ; read the §CARD lines.
import sys, os, json
from PIL import Image, ImageDraw, ImageFont
VW, VH = 1920, 1080
BG, CORAL, OFFW, GREY, BLUE, DIM, AMBER, GREEN, LINE = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255), (90, 98, 115), (255, 183, 77), (120, 220, 150), (52, 60, 78)
FD = '/usr/share/fonts/truetype/dejavu/'
SANS = lambda n: ImageFont.truetype(FD + 'DejaVuSans.ttf', n); SANSB = lambda n: ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', n); SERIF = lambda n: ImageFont.truetype(FD + 'DejaVuSerif.ttf', n)
class Card:
    def __init__(s, name):
        s.name = name; s.im = Image.new('RGB', (VW, VH), BG); s.d = ImageDraw.Draw(s.im, 'RGBA'); s.boxes = []; s.bad = []
    def text(s, xy, txt, font, fill, anchor='ma', maxw=1700, spacing=None, track=False):
        if track:
            sp = 7; w = sum(s.d.textlength(c, font=font) for c in txt) + sp * (len(txt) - 1); x = xy[0] - w / 2
            for c in txt: s.d.text((x, xy[1]), c, font=font, fill=fill, anchor='la'); x += s.d.textlength(c, font=font) + sp
            b = (x - w, xy[1], x, xy[1] + font.size)
        else:
            b = s.d.multiline_textbbox(xy, txt, font=font, anchor=anchor, spacing=spacing or 8); s.d.multiline_text(xy, txt, font=font, fill=fill, anchor=anchor, spacing=spacing or 8, align='center' if anchor[0] == 'm' else 'left')
        w = b[2] - b[0]
        if w > maxw or b[0] < 30 or b[2] > VW - 30: s.bad.append(('overflow', txt[:40], int(w))); print(f'§CARD_OVERFLOW {s.name} "{txt[:50]}" {int(w)}px (max {maxw}) x={int(b[0])}..{int(b[2])}')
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
    return '\n'.join(out) if out else ''
def table(c, x0, y0, widths, header, rows, font_px=25, head_px=22, ymax=930, pad=14, bold_first=True, colours=None):
    """a real table: header row, ruled rows, each cell wrapped to its column; returns the bottom y; a table that runs past ymax is a FAIL (the house card check)"""
    f, fb, fh = SANS(font_px), SANSB(font_px), SANSB(head_px); y = y0; x = [x0]
    for w in widths: x.append(x[-1] + w)
    for i, h in enumerate(header): c.d.text((x[i] + pad, y), h.upper(), font=fh, fill=CORAL, anchor='la')
    y += head_px + 16; c.d.line([x0, y, x[-1], y], fill=GREY, width=2); y += 4
    for r in rows:
        cells = [wrap(c.d, t, (fb if (i == 0 and bold_first) else f), widths[i] - 2 * pad) for i, t in enumerate(r)]
        hts = [c.d.multiline_textbbox((0, 0), t, font=(fb if (i == 0 and bold_first) else f), spacing=6)[3] if t else 0 for i, t in enumerate(cells)]; rh = max(hts) + 2 * pad - 4
        for i, t in enumerate(cells):
            col = (colours[i] if colours else OFFW) if i < 1 else (OFFW if i != 2 else GREEN)
            c.d.multiline_text((x[i] + pad, y + pad - 2), t, font=(fb if (i == 0 and bold_first) else f), fill=col, spacing=6, anchor='la')
            for line in t.split('\n'):
                pass
            bb = c.d.multiline_textbbox((x[i] + pad, y + pad - 2), t, font=(fb if (i == 0 and bold_first) else f), spacing=6, anchor='la')
            if bb[2] > x[i + 1] - 4: c.bad.append(('cell overflow', t[:30], int(bb[2] - x[i + 1]))); print(f'§CARD_OVERFLOW {c.name} cell "{t[:30]}" runs {int(bb[2] - x[i + 1])}px past its column')
            c.boxes.append((t[:20], bb))
        y += rh; c.d.line([x0, y, x[-1], y], fill=LINE, width=1)
    if y > ymax: c.bad.append(('table too tall', c.name, int(y))); print(f'§CARD_OVERFLOW {c.name} table ends at y={int(y)} (max {ymax})')
    return y
def cover():
    c = Card('cover'); c.text((960, 330), 'REVIT REUSABILITY  ·  CH 0', SANSB(34), CORAL, 'la', track=True)
    c.text((960, 420), 'Edited .rvt files\ncan be reopened easily', SANSB(110), OFFW, 'ma', 1700, 14); c.text((960, 740), 'open  ·  merge  ·  walk  ·  save  ·  reopen', SANS(34), GREY, 'ma', 1600); return c
def chapter(n, title, sub):
    c = Card(f'ch{n}'); c.text((960, 360), f'REVIT REUSABILITY  ·  CH {n}', SANSB(34), CORAL, 'la', track=True); c.text((960, 450), title, SANSB(86), OFFW, 'ma', 1700, 12); c.text((960, 700), sub, SANS(34), GREY, 'ma', 1600); return c
def card1(F):
    c = Card('card1'); c.text((960, 56), 'BUILT ON OPEN WORK', SANSB(30), CORAL, 'la', track=True)
    c.text((960, 104), 'Prior art this film used, and its credentials', SANS(30), GREY, 'ma', 1700)
    rows = [['rvt-rs', 'DrunkOnJava', 'Apache-2.0', 'v0.29.0 (commit 4980cbe)', 'reads the .rvt into IFC, in the tab and in the local instrument; its Discussion #112 is where the 353-byte page trailer was documented'],
            ['RvtIO', 'IOExtend (mahach666)', 'MIT', 'v0.9.0 (commit 14db78c)', 'the container writer and its own check; the page check code (PageCodec), of which ours is a port; its add-element steps, which the copy writer follows'],
            ['Key sounds', 'eklee / qubodup, OpenGameArt "Single Key Press Sounds"', 'CC BY 3.0', '—', 'every key press heard']]
    y = table(c, 90, 170, [190, 350, 200, 270, 730], ['Source', 'Who', 'Licence', 'Version used', 'What this film takes from it'], rows, 27, 21, 640)
    c.d.line([90, y + 34, 1830, y + 34], fill=GREY, width=1)
    cred = F.get('credentials', [])
    yy = y + 56; c.text((90, yy), 'CREDENTIALS  (numbers read from this build\'s own logs)', SANSB(22), CORAL, 'la', 1700, track=False); yy += 44
    for t in cred:
        tt = wrap(c.d, t, SANS(28), 1700); b = c.text((90, yy), tt, SANS(28), OFFW, 'la', 1740, 8); yy = b[3] + 16
    nc = 'Not claimed: Revit itself has not opened the saved copy.'; b = c.text((90, yy + 8), nc, SANSB(26), AMBER, 'la', 1740)
    if b[3] > 945: c.bad.append(('overflow', 'card 1 content runs into the subtitle band', int(b[3]))); print(f'§CARD_OVERFLOW card1 content ends at y={int(b[3])}')
    return c
def card2():
    c = Card('card2'); c.text((960, 56), 'INTEROPERABILITY IS THE LICENSED USER\'S RIGHT  (UNITED STATES)', SANSB(30), CORAL, 'la', track=True)
    c.text((960, 104), 'The legal-basis rows of the Modeller guide, shortened', SANS(30), GREY, 'ma', 1700)
    rows = [['17 U.S.C. § 102(b)', 'Copyright never covers a method of operation; a file\'s layout is a functional fact, not protected expression.'],
            ['17 U.S.C. § 107 (fair use)', 'Studying files we are licensed to hold, to make our own program work with them, takes no Revit code and does not replace Revit.'],
            ['17 U.S.C. § 1201(f)', 'A person who lawfully obtained a program may analyse it to achieve interoperability of an independently created program.'],
            ['17 U.S.C. § 117(a)', 'The owner of a copy may make a copy or adaptation as an essential step in using it.'],
            ['Sega v. Accolade (1992) · Sony v. Connectix (2000) · Atari v. Nintendo (1992)', 'Copying done only to reach a program\'s functional elements, so that an independent product can work with it, can be fair use.'],
            ['Google v. Oracle (2021)', 'Copying what is needed to interoperate, with new expression of one\'s own, was fair use.']]
    y = table(c, 90, 170, [560, 1180], ['Provision', 'In short'], rows, 30, 22, 830, colours=[AMBER])
    ft = 'Not legal advice · United States only: a licence agreement and other countries\' law are not settled by this table · "Revit" and "Autodesk" are Autodesk\'s trademarks; this project is independent and not affiliated.'
    b = c.text((90, y + 28), wrap(c.d, ft, SANS(26), 1740), SANS(26), GREY, 'la', 1760, 6)
    if b[3] > 960: c.bad.append(('overflow', 'card 2 footer runs into the subtitle band', int(b[3]))); print(f'§CARD_OVERFLOW card2 footer ends at y={int(b[3])}')
    return c
if __name__ == '__main__':
    W = sys.argv[1]; OUT = os.path.join(W, 'cards'); os.makedirs(OUT, exist_ok=True); bad = 0
    FG = json.load(open(os.path.join(W, 'figures.json'))) if os.path.exists(os.path.join(W, 'figures.json')) else {'figures': {}}; F = FG['figures']
    cards = [('cover', cover()), ('ch1', chapter(1, 'Several .rvt files,\none canvas, one database', 'open  ·  merge  ·  save as a database  ·  reopen')), ('ch2', chapter(2, 'Walk the unfinished rooms,\nsave into a copy, reopen', 'a second project  ·  counts only')), ('card1', card1(F)), ('card2', card2())]
    for name, c in cards:
        ov = c.overlaps(); bad += len(c.bad) + len(ov); c.im.save(os.path.join(OUT, name + '.png')); print(f'§CARD {name} texts={len(c.boxes)} overflow={len(c.bad)} overlap={ov}')
    print(f'§PANEL_OVERFLOW {"none" if not bad else "FAIL"}'); print(f'§DIAG_TEXT_OVERLAP {"none" if not bad else "FAIL"}'); print(f'§CARDS_VERDICT {"PASS" if not bad else "FAIL"}')
