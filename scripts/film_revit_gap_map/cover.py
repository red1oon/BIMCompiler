# ⚠ DO NOT REMOVE — film "The Gap Map" (prompts/FILM_REVIT_GAP_MAP.md, COVER): the cover card, the owner's own title (2026-12-30, verbatim: "Outside Revit - the gap map and our advantage."
# with "Use the swap of terms I put": Outside Revit, not Revit Outside). The map card, dimmed, stands behind it. Read §COVER after every run: an overflowing text is FAIL.
# usage: python3 cover.py <work dir>   -> <work dir>/card_cover.png
import sys, os
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
VW, VH = 1920, 1080; BG, CORAL, OFFW, GREY = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166)
W = sys.argv[1]; FD = '/usr/share/fonts/truetype/dejavu/'; F = lambda n, b=False: ImageFont.truetype(FD + ('DejaVuSans-Bold.ttf' if b else 'DejaVuSans.ttf'), n)
TITLE, SUB, FOOT = 'Outside Revit', 'the gap map and our advantage', '19 Revit files  ·  56,088 elements  ·  measured, 30 December 2026'
back = W + '/card_map.png'; im = Image.new('RGB', (VW, VH), BG)
if os.path.exists(back): im = Image.blend(Image.new('RGB', (VW, VH), BG), ImageEnhance.Brightness(Image.open(back).convert('RGB').resize((VW, VH))).enhance(0.9), 0.22)
d = ImageDraw.Draw(im); bad = []
def put(y, t, font, fill):
    b = d.textbbox((VW / 2, y), t, font=font, anchor='mm'); d.text((VW / 2, y), t, font=font, fill=fill, anchor='mm')
    if b[0] < 60 or b[2] > VW - 60: bad.append(t)
    return b
put(430, TITLE, F(150, True), OFFW); d.rectangle([VW / 2 - 170, 548, VW / 2 + 170, 554], fill=CORAL); put(630, SUB, F(58), CORAL); put(980, FOOT, F(26), GREY)
im.save(W + '/card_cover.png'); print('§COVER title="%s" sub="%s" background=%s %s' % (TITLE, SUB, 'the map card, dimmed' if os.path.exists(back) else 'plain', 'FAIL overflow ' + str(bad) if bad else 'PASS'))
