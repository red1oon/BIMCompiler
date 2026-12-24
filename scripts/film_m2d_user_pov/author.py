# ⚠ DO NOT REMOVE — film M2D user POV, ALTERNATE cut: draws the author's linework (author_lines.js, private json) on white paper in the SAME place as our picture (take S7's map: two model points on the screen).
import json
from PIL import Image, ImageDraw
import cards as C
def sheets(W):
    T = json.load(open(W + '/take_S7/take.json')); A = json.load(open(W + '/author.json')); s = T['dsf']; p0, p1 = T['map']['p0'], T['map']['p1']; kx, ky = (p1[0] - p0[0]) / 10 * s, (p1[1] - p0[1]) / 10 * s
    P = lambda q: (p0[0] * s + q[0] * kx, p0[1] * s + q[1] * ky); ours = Image.open(W + '/take_S7/00001.jpg').convert('RGB'); S = 2
    im = Image.new('RGB', (ours.width * S, ours.height * S), C.PAPER); d = ImageDraw.Draw(im); q = lambda v: tuple(c * S for c in P(v)); R = 17 * S
    for a, b in A['cut']: d.line([q(a), q(b)], fill=C.INK, width=2 * S)
    for x in A['axes']: d.line([q(x['a']), q(x['b'])], fill=(120, 126, 138), width=1 * S)
    for x in A['axes']:
        for e in ('a', 'b'):
            c = q(x[e]); d.ellipse([c[0] - R, c[1] - R, c[0] + R, c[1] + R], fill=C.PAPER, outline=C.INK, width=2 * S); d.text(c, x['t'], font=C.F(15 * S, 1), fill=C.INK, anchor='mm')
    print('§AUTHOR_SHEET axes=%d cut=%d scale_px_per_m=%.3f,%.3f' % (len(A['axes']), len(A['cut']), kx, ky)); return im.resize(ours.size, Image.LANCZOS), ours
