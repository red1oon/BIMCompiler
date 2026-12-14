# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VI "Normandy" v2: the STEP BAR (PART VI v2 STORYBOARD): five pills — a project day in five steps — joined by a dashed
# arrow in the map's Force-line blue (morph.json 'blue', §FILM_BLUE), the current step lit coral. Drawn by compose.py on every app beat and on the step cards; its
# geometry (bar_points) is also the morph's target (the opening's Force line lands on step ①).
from PIL import ImageFont
FD = '/usr/share/fonts/truetype/dejavu/'
STEPS = ['① coordinate', '② check the rules', '③ issue drawings', '④ bring drawings back', '⑤ libraries']
CORAL, OFFW, BG = (255, 107, 120), (243, 238, 232), (11, 15, 23)
def layout(d, y=30, gap=46, size=22):
    f = ImageFont.truetype(FD + 'DejaVuSans-Bold.ttf', size); ws = [d.textlength(s, font=f) + 30 for s in STEPS]; W = sum(ws) + gap * (len(STEPS) - 1); x = 960 - W / 2; boxes = []
    for w in ws: boxes.append((x, y, x + w, y + 38)); x += w + gap
    return f, boxes
def bar_points(d):
    _, bx = layout(d); return [((b[0] + b[2]) / 2, (b[1] + b[3]) / 2) for b in bx]
def draw(d, cur, blue, alpha=255):
    f, bx = layout(d)
    for i in range(len(bx) - 1):   # the dashed arrow between pills
        x0, x1, yy = bx[i][2] + 4, bx[i + 1][0] - 4, (bx[i][1] + bx[i][3]) / 2; x = x0
        while x < x1 - 8: d.line([(x, yy), (min(x + 7, x1 - 8), yy)], fill=tuple(blue) + (alpha,), width=3); x += 12
        d.polygon([(x1 - 1, yy), (x1 - 9, yy - 5), (x1 - 9, yy + 5)], fill=tuple(blue) + (alpha,))
    for i, (b, s) in enumerate(zip(bx, STEPS)):
        on = (i + 1 == cur); d.rounded_rectangle(b, 19, fill=(CORAL if on else BG) + (int(alpha * (0.95 if on else 0.82)),), outline=(CORAL if on else tuple(blue)) + (alpha,), width=2)
        d.text(((b[0] + b[2]) / 2, (b[1] + b[3]) / 2), s, font=f, fill=(BG if on else OFFW) + (alpha,), anchor='mm')
