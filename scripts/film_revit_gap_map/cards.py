# ⚠ DO NOT REMOVE — film "The Gap Map" (prompts/FILM_REVIT_GAP_MAP.md): the map (one dot an element, from map.json only), the bars by cause, the parity card (from parity_map.json only), the last card, and what the film writes over the picture (never in the hand strip).
# ISSUE it answers: does the picture hold exactly the elements the board counted (§MAPDRAW), does every text fit (§CARD_OVERFLOW = FAIL), and is the parity card refused when its numbers are not there (never zeros)? usage: python3 cards.py <work dir>
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
VW, VH = 1920, 1080; SH = 168; PH = VH - SH
BG, CORAL, OFFW, GREY, BLUE, LINE = (11, 15, 23), (255, 107, 120), (243, 238, 232), (138, 148, 166), (143, 211, 255), (52, 60, 78); RIGHT, ORANGE, LIGHT, OFF = (37, 125, 224), (244, 114, 48), (255, 196, 140), (40, 46, 58)
W = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser('~/.cache/rvt_bridge/runs/film_gap_map'); D = json.load(open(W + '/map.json')); ITSELF = json.load(open(W + '/pick.json')).get('itself', [0, 0, 0]); FD = '/usr/share/fonts/truetype/dejavu/'; _f = {}; bad = []
def F(n, bold=False):
    k = (n, bold)
    if k not in _f: _f[k] = ImageFont.truetype(FD + ('DejaVuSans-Bold.ttf' if bold else 'DejaVuSans.ttf'), n)
    return _f[k]
def text(d, xy, t, font, fill, anchor='la', maxw=1800, spacing=8):
    b = d.multiline_textbbox(xy, t, font=font, anchor=anchor, spacing=spacing); d.multiline_text(xy, t, font=font, fill=fill, anchor=anchor, spacing=spacing)
    if b[2] - b[0] > maxw or b[0] < 10 or b[2] > VW - 10 or b[3] > VH - 6: bad.append(t[:40]); print('§CARD_OVERFLOW "%s" %s' % (t[:40], [int(x) for x in b]))
    return b
def wrap(d, t, font, w):
    out, cur = [], ''
    for x in t.split():
        n = (cur + ' ' + x).strip()
        if d.textlength(n, font=font) <= w: cur = n
        else: out.append(cur); cur = x
    return '\n'.join(out + [cur])
def track(d, y, t, font, fill, sp=7):
    x = VW / 2 - (sum(d.textlength(c, font=font) for c in t) + sp * (len(t) - 1)) / 2
    for c in t: d.text((x, y), c, font=font, fill=fill); x += d.textlength(c, font=font) + sp
ease = lambda u: (lambda v: v * v * (3 - 2 * v))(min(1.0, max(0.0, u)))
# ── the map: 13 blocks on three shelves, every element one 5 px cell; in a block the right ones first, then the rest by cause ──
GROUPS = [('Drawn, but another size than Revit\'s', ["drawn from the saved shape, another size than Revit's"]), ('Only ours has it', ["not in Revit's IFC: other", "not in Revit's IFC: space"]), ('Walls', ['walls']),
          ("Only in Revit's export", ['not in ours: placed family, or lines only', 'not in ours: roof or ceiling with no solid of its own in Revit', 'not in ours: curtain wall part']), ('Right shape, another label', ['right shape, another class']),
          ('A plain box stands in', ['refused saved shape: no Hermite surface (spline edge, open trim, helix, ruled)']), ('Rooms', ['spaces: no body, or another outline']), ('The rest', None)]
def gi(w): return next((i for i, (_, k) in enumerate(GROUPS) if k and w in k), 7)
NAMES = {'S11': 'Architecture', 'S04': 'Plumbing', 'S01': 'HVAC', 'S03': 'Electrical', 'S02': 'Structure', 'S06': 'Facades', 'S07': 'Site', 'S08': 'Architecture 2', 'S09': 'Services 2', 'S05': 'Structure 2', 'S10': 'Services 3', 'S12': 'Architecture 3', 'private': 'Seven private models'}
SHELVES = [['private', 'S04', 'S11'], ['S10', 'S08', 'S09', 'S12'], ['S01', 'S03', 'S05', 'S02', 'S06', 'S07']]; CELL, X0, XW = 5, 30, 1860
B = {}
for m in D['models']: b = B.setdefault(m['k'], dict(n=0, right=0, why=[0] * 8)); b['n'] += m['n']; b['right'] += m['right']; [b['why'].__setitem__(gi(w), b['why'][gi(w)] + c) for w, c in m['why'].items()]
def layout():
    P, G, box = [], [], {}; y = 30; g = 26
    for sh in SHELVES:
        cols = (XW - g * (len(sh) - 1)) // CELL; tot = sum(B[k]['n'] for k in sh); h = int(np.ceil(tot / cols)) + (1 if len(sh) < 6 else 2)
        x = X0
        for k in sh:
            n = B[k]['n']; w = int(np.ceil(n / h)); i = np.arange(n); P.append(np.stack([x + (i // h) * CELL, y + (i % h) * CELL], 1)); G.append(np.concatenate([np.full(B[k]['right'], -1)] + [np.full(c, q) for q, c in enumerate(B[k]['why'])])); box[k] = (x, y, w * CELL, h * CELL); x += w * CELL + g
        y += h * CELL + 33
    return np.concatenate(P), np.concatenate(G), box, y - 33
POS, GRP, BOX, YEND = layout();
RNG = np.random.default_rng(5); WHEN = np.zeros(len(GRP))
for k, (x, y, w, h) in BOX.items(): m = (POS[:, 0] >= x) & (POS[:, 0] < x + w) & (POS[:, 1] >= y) & (POS[:, 1] < y + h); WHEN[m] = (POS[m, 0] - x) / max(w, 1)
def raster(pos, col, size, scale=1):
    a = np.zeros((PH * scale, VW * scale, 3), np.uint8); a[:] = BG; p = np.round(pos * scale).astype(int); s = size * scale
    for dx in range(s):
        for dy in range(s): a[np.clip(p[:, 1] + dy, 0, PH * scale - 1), np.clip(p[:, 0] + dx, 0, VW * scale - 1)] = col
    return Image.fromarray(a)
def labels(im, a=1.0):
    if a <= 0: return im
    q = im.copy(); d = ImageDraw.Draw(q)
    for k, (x, y, w, h) in BOX.items(): d.text((x, y - 27), NAMES[k], font=F(21), fill=OFFW)
    return q if a >= 1 else Image.blend(im, q, a)
_c = {}
def col(u):   # u 0..1: the sweep from grey to the verdict
    c = np.empty((len(GRP), 3), np.uint8); c[:] = OFF; on = WHEN <= u; c[on & (GRP < 0)] = RIGHT; c[on & (GRP >= 0)] = ORANGE; return c
def big():
    if 'big' not in _c: _c['big'] = labels(raster(POS, col(2), 4, 3).resize((VW * 3, PH * 3)), 0)
    return _c['big']
def final():
    if 'fin' not in _c: _c['fin'] = labels(raster(POS, col(2), 4))
    return _c['fin']
def map_frame(t, D_, go):   # go = the second the camera starts to go in to the block
    if t < go: im = labels(raster(POS, col((t - 1.0) / 2.6 if t > 1 else -1), 4), ease(t / .8)) if t < 3.8 else final(); return im.copy()
    u = ease((t - go) / max(.1, D_ - go)); x, y, w, h = BOX['S04']; ch = max(h, w * PH / VW) * .92; cw = ch * VW / PH; bx = [0 + (x + w / 2 - cw / 2) * u, (y + h / 2 - ch / 2) * u]; W_, H_ = VW + (cw - VW) * u, PH + (ch - PH) * u; s = 3
    return big().resize((VW, PH), Image.LANCZOS, box=(max(0, bx[0]) * s, max(0, bx[1]) * s, min(VW, max(0, bx[0]) + W_) * s, min(PH, max(0, bx[1]) + H_) * s)) if u > 0 else final().copy()
def why_frame(t):   # the orange dots leave the map and gather by cause; eleven dots high, one dot an element
    if 'why' not in _c:
        o = np.nonzero(GRP >= 0)[0]; T = np.zeros((len(o), 2)); cnt = []
        for q in range(8): i = np.nonzero(GRP[o] == q)[0]; j = np.arange(len(i)); T[i] = np.stack([520 + (j // 11) * CELL, 26 + q * 94 + (j % 11) * CELL], 1); cnt.append(len(i))
        c = np.empty((len(o), 3), np.uint8); c[:] = ORANGE; _c['why'] = (o, T, cnt, c)
    o, T, cnt, c = _c['why']; u = ease((t - .5) / 1.7); base = Image.blend(final(), Image.new('RGB', (VW, PH), BG), ease(t / .9)); a = np.asarray(base).copy(); p = np.round(POS[o] * (1 - u) + T * u).astype(int); k = c
    for dx in range(4):
        for dy in range(4): a[np.clip(p[:, 1] + dy, 0, PH - 1), np.clip(p[:, 0] + dx, 0, VW - 1)] = k
    im = Image.fromarray(a)
    if t > 1.9:
        q = im.copy(); d = ImageDraw.Draw(q); NOTE = {1: ('872: a second design that Revit\'s export leaves out', GREY), 3: ('594 are notes and lines, with nothing solid', GREY)}
        for r, (n, _) in enumerate(GROUPS):
            y = 26 + r * 94; text(d, (490, y + 27), n, F(26), OFFW, 'rm', 480); x = 520 + -(-cnt[r] // 11) * CELL + 18; text(d, (x, y + 27), format(cnt[r], ','), F(28, 1), OFFW, 'lm')
            if r in NOTE: x += d.textlength(format(cnt[r], ','), font=F(28, 1)) + 24 ; d.text((x, y + 27), NOTE[r][0], font=F(22), fill=GREY, anchor='lm')
        # measured apart, never added to the right ones: its own bar, the same scale (eleven high)
        n = ITSELF[1]; w = n / 11 * CELL; y = 800; d.line([30, y - 14, 1890, y - 14], fill=LINE, width=2); d.rectangle([520, y, 520 + w, y + 54], fill=LIGHT); text(d, (490, y + 27), "Measured apart, among these:\nour volume nearer to Revit's own solid", F(22), OFFW, 'rm', 480); text(d, (520 + w + 18, y + 27), format(n, ','), F(28, 1), OFFW, 'lm'); text(d, (520 + w + 130, y + 27), "nearer than Revit's export is.\nStill counted orange.", F(22), GREY, 'lm')
        im = Image.blend(im, q, ease((t - 1.9) / .5))
    return im
# ── the parity card: the lane lead's measured numbers, or no card at all ──
def parity(t=99, tools=0):
    """parity_map.json as the lane lead wrote it: two halves (against Revit's own export; against Revit itself), then EVERY tooling row; tools = the second the rows come in. No file, no card: never a zero, never an estimate"""
    p = W + '/parity_map.json'
    if not os.path.exists(p): print('§PARITY_CARD INCONCLUSIVE not rendered: parity_map.json is not there (the lane lead writes it)'); return None
    J = json.load(open(p)); A, R = J['comparison']['against_revit_ifc_export'], J['comparison']['against_revit_itself']; assert A['source'] and R['source'] and J['tooling_rows']; im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); f = lambda n: format(n, ',')
    track(d, 26, 'THE PARITY MAP: TAKING OVER A REVIT FILE', F(32, 1), CORAL, 5); EXP = (120, 132, 152)
    def bar(x, y, w, name, parts, tot, val, c=OFFW):
        text(d, (x, y), name, F(23), OFFW, 'la', w + 60); d.rounded_rectangle([x, y + 32, x + w, y + 60], 6, fill=OFF); q = x
        for v, col_ in parts: k = w * v / tot; d.rectangle([q, y + 32, q + k - (2 if len(parts) > 1 else 0), y + 60], fill=col_); q += k
        text(d, (x + w + 14, y + 46), val, F(25, 1), c, 'lm', 220)
    d.text((60, 80), "Against Revit's own export", font=F(29, 1), fill=OFFW); d.text((1000, 80), 'Against Revit itself', font=F(29, 1), fill=OFFW); n = A['elements_both_files_name']; m = R['elements_with_drawn_geometry_in_revit']
    H = J.get('held_out_live'); live = bool(H); H = H or J['held_out']; hr = H['right'] if 'right' in H else None
    bar(60, 128, 700, 'Right, of %s elements: 26 December' % f(n), [(A['right_2026_12_26'], RIGHT)], n, f(A['right_2026_12_26'])); bar(60, 208, 700, 'Right, of the same: live now', [(A['right_live_now'], RIGHT)], n, f(A['right_live_now'])); bar(60, 288, 700, '%d files kept apart as a test, of %s elements%s' % (8, f(H['elements']), '' if live else ' (bench reader)'), [(hr, RIGHT)], H['elements'], f(hr))
    bar(1000, 128, 700, 'Elements with a shape in Revit: %s. We carry' % f(m), [(R['carried_by_ours'], RIGHT)], m, f(R['carried_by_ours'])); bar(1000, 208, 700, "Revit's own IFC export carries", [(R['carried_by_revits_own_ifc_export'], EXP)], m, f(R['carried_by_revits_own_ifc_export']))
    c = R['curved_parts_judged_by_revits_own_solid']; bar(1000, 288, 700, "Of %s curved parts, nearer Revit's own solid than its export is" % f(c), [(R['ours_nearer_than_revits_export'], RIGHT), (R['same'], (70, 80, 98)), (R['revits_export_nearer'], EXP)], c, f(R['ours_nearer_than_revits_export']))
    if t >= tools:
        base = im.copy(); d = ImageDraw.Draw(im); d.line([60, 374, 1860, 374], fill=LINE, width=2); T = J['tooling_rows']; KC = {'HAVE': RIGHT, 'PART': ORANGE, 'NOT YET': (96, 106, 124)}; half = (len(T) + 1) // 2; ys = 392; step = 90
        for i, r in enumerate(T):
            x = 60 if i < half else 1000; y = ys + (i % half if i < half else i - half) * step; k = KC[r['state']]; d.rounded_rectangle([x, y + 4, x + 128, y + 44], 8, fill=k); d.text((x + 64, y + 24), r['state'], font=F(20, 1), fill=(255, 255, 255) if r['state'] != 'PART' else BG, anchor='mm'); text(d, (x + 148, y + 2), r['tool'], F(24, 1), OFFW, 'la', 760)
            if r['note']: text(d, (x + 148, y + 34), wrap(d, r['note'], F(20), 720), F(20), GREY, 'la', 740, 3)
        y = ys + half * step + 2; text(d, (60, y), 'Continue working: set a value, move, change type, delete, saved back into a copy. The original is not touched.', F(24), OFFW); text(d, (60, y + 40), 'Measured on 19 Revit files, 2026-12-30. "Carried" is not "right". Curved parts: by volume, a measure, not yet a rule of the map.', F(21), GREY); im = Image.blend(base, im, ease((t - tools) / .5))
    return im
# the owner reads this text himself (2026-12-30): each citation was checked by the lane lead against the statute text and the Copyright Office's case summaries. Not one word changes here
LAW = [('We read the file a licensed user saved. No Autodesk program is disassembled, copied or used, and no Autodesk SDK.', ''),
       ('Copyright protects expression, not an idea, system or method of operation.', '17 U.S.C. § 102(b)'),
       ('Studying a product to make an independent program work with it is fair use.', 'Sega v. Accolade, 977 F.2d 1510 (9th Cir. 1992) · Sony v. Connectix, 203 F.3d 596 (9th Cir. 2000)'),
       ('Congress wrote an interoperability exemption into the DMCA.', '17 U.S.C. § 1201(f)'),
       ('Reverse engineering is not an improper means under trade-secret law.', '18 U.S.C. § 1839(6)(B)')]
def law():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 70, 'REVERSE ENGINEERING, AND THE LAW (UNITED STATES)', F(36, 1), CORAL, 5); y = 180
    for t, c in LAW:
        d.rectangle([110, y + 4, 117, y + (92 if c else 80)], fill=BLUE); q = text(d, (146, y), wrap(d, t, F(34), 1640), F(34), OFFW); y = q[3] + 14
        if c: q = text(d, (146, y), c, F(26, 1), BLUE); y = q[3]
        y += 44
    text(d, (110, 940), 'A statement of how we work, not legal advice.', F(24), GREY); return im
def last():
    im = Image.new('RGB', (VW, VH), BG); d = ImageDraw.Draw(im); track(d, 26, 'WITH THANKS', F(34, 1), CORAL, 8); y = 84
    def block(h, rows):
        nonlocal y
        text(d, (110, y), h, F(23, 1), BLUE); y += 36
        for a, b in rows: text(d, (110, y), a, F(25, 1), OFFW, maxw=620); q = text(d, (680, y), wrap(d, b, F(25), 1130), F(25), OFFW, maxw=1150, spacing=5); y = q[3] + 9
        y += 11
    block('BIM ENGINEERS, SHARING VALUABLE PROJECT WORK EXPERIENCE', [('Adithya S', 'India'), ('Syafiee MR', 'Malaysia')])
    block('PRIOR ART: THE REVIT FILE', [('rvt-rs, DrunkOnJava', 'the clean-room reader that opens every file here  ·  Apache-2.0'), ('puzzbobb', 'found the cause of the missing electrical fixtures'), ('RvtIO, mahach666', 'our write engine, for changes saved into a copy  ·  MIT')])
    block('REFERENCE', [('Autodesk', 'its public sample files'), ('Autodesk Revit', 'Reference pictures and export files: made by Autodesk Revit 2025 and 2026 on a licensed seat, shown for comparison.')])
    block('BUILT WITH', [('web-ifc  ·  IfcOpenShell', 'the import, and the judge of every shape  ·  MPL-2.0, LGPL-3.0'), ('three.js  ·  SQLite, sql.js', 'the canvas, and the model\'s database  ·  MIT, public domain')])
    q = text(d, (110, y), wrap(d, 'The waits are cut, some parts are sped up  ·  the turn beside Revit\'s picture: our live reader\'s output of that model, read before the film  ·  the lines on the two bends are drawn by the film  ·  key sounds: eklee, qubodup, CC BY 3.0  ·  voices are synthetic, made with AI', F(20), 1700), F(20), GREY, spacing=6); y = q[3] + 12
    q = text(d, (110, y), wrap(d, 'Autodesk and Revit are registered trademarks of Autodesk, Inc. This project is independent of Autodesk and not endorsed by it.', F(22), 1700), F(22), OFFW); y = q[3] + 14
    d.line([110, y, 1810, y], fill=LINE, width=2); text(d, (110, y + 12), 'BIM OOTB  ·  MIT licence  ·  red1org@gmail.com  ·  red1oon.github.io/BIMCompiler/BIMUserGuide', F(26, 1), OFFW); return im
def panel(d, box): d.rounded_rectangle(box, 16, fill=(11, 15, 23, 232), outline=LINE + (255,), width=2)
def chip(im, big_, small, t, x=40, y=None, c=None):   # the film's one number, below the strip, over the picture
    if t < 0: return
    d = ImageDraw.Draw(im, 'RGBA'); y = y if y is not None else im.size[1] - 160; w = max(d.textlength(big_, font=F(54, 1)), d.textlength(small, font=F(25))) + 56; panel(d, [x, y, x + w, y + 132]); d.rectangle([x + 2, y + 16, x + 9, y + 116], fill=(c or BLUE) + (255,)); d.text((x + 28, y + 12), big_, font=F(54, 1), fill=OFFW); d.text((x + 28, y + 84), small, font=F(25), fill=OFFW)
    if x + w > VW - 10 or y + 132 > im.size[1] or y < 0: bad.append(small[:40]); print('§CARD_OVERFLOW chip "%s" y=%d of %d' % (small, y, im.size[1]))
if __name__ == '__main__':
    n = len(POS); uniq = len(np.unique(POS, axis=0)); T = D['total']; ok = n == T['n'] == uniq and int((GRP < 0).sum()) == T['right'] and YEND <= PH
    print('§MAPDRAW dots=%d places=%d right=%d not_right=%d by_cause=%s lowest_px=%d of %d %s' % (n, uniq, (GRP < 0).sum(), (GRP >= 0).sum(), [int((GRP == q).sum()) for q in range(8)], YEND, PH, 'PASS' if ok else 'FAIL'))
    map_frame(6, 9, 7).save(W + '/card_map.png'); map_frame(8.99, 9, 7).save(W + '/card_mapin.png'); why_frame(6).save(W + '/card_why.png'); last().save(W + '/card_last.png'); law().save(W + '/card_law.png'); p = parity(); p and p.save(W + '/card_parity.png'); p and print('§PARITY_CARD rendered tooling_rows=%d' % len(json.load(open(W + '/parity_map.json'))['tooling_rows']))
    print('§CARDS_VERDICT ' + ('FAIL ' + str(bad) if bad or not ok else 'PASS'))
