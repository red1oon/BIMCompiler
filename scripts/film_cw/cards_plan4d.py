# ⚠ DO NOT REMOVE — Civil Works PLAN film cards (spec prompts/FILM_CIVILWORKS_ERP_LIBERO.md §14.12; layout PLAYBOOK C: dark #0f172a, sky labels, heading >= 95 px from the top,
#   bottom 230 px EMPTY for captions - witnessed below). Every number and date on a card is read from <builddir>/facts.json (build_cw.py facts); none is typed here.
#   idea   : the question card (the planning chain as plain boxes, no numbers)
#   limits : what the page does not have yet (no model behind the plan), said plainly
#   chain  : the data-first chain with the film's own numbers (owner directive 2026-12-19: the card before the closing card affirms it)
# usage: python3 cards_plan4d.py <builddir>   -> <builddir>/cards/{idea,limits,chain,prior}.png ; READ the §CARDS_PLAN lines.
import sys, os, json
from PIL import Image, ImageDraw, ImageFont
B = sys.argv[1]; OUT = os.path.join(B, 'cards'); os.makedirs(OUT, exist_ok=True)
F = {k: v['value'] for k, v in json.load(open(os.path.join(B, 'facts.json'))).items()}
W, H, BG, SKY, OFF, CORAL, DIM, BOX = 1920, 1080, (15, 23, 42), (125, 211, 252), (243, 238, 232), (255, 107, 120), (148, 163, 184), (30, 41, 59)
def font(sz, bold=False): return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans' + ('-Bold' if bold else '') + '.ttf', sz)
def tk(k, dp=2): return 'Tk ' + f'{float(F[k]):,.{dp}f}'
def n(k): return f'{int(float(F[k])):,}'
def new(title):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im); d.text((110, 100), title, font=font(42, True), fill=SKY); return im, d
def ctext(d, x, y, t, f, fill): d.text((x - d.textlength(t, font=f) / 2, y), t, font=f, fill=fill)
def save(im, name):
    p = os.path.join(OUT, name + '.png'); im.save(p)
    band = im.crop((0, 850, W, H)); ok = all(px == BG for px in band.getdata())
    print(f'§CARDS_PLAN {name} -> {p} caption_band_empty={ok}')
    if not ok: sys.exit(f'§CARDS_PLAN GUARD {name}: something drawn in the caption band')
def chain(d, steps, y0, with_values):
    per = 4; bw, bh, gap = 390, 190 if with_values else 140, 52; x0 = (W - (per * bw + (per - 1) * gap)) // 2
    for i, (lab, val) in enumerate(steps):
        r, c = divmod(i, per); x = x0 + c * (bw + gap); y = y0 + r * (bh + 90)
        d.rounded_rectangle((x, y, x + bw, y + bh), radius=16, fill=BOX, outline=CORAL if i == len(steps) - 1 else SKY, width=3)
        lines = lab.split('\n'); ty = y + (24 if with_values else (bh - 44 * len(lines)) // 2)
        for ln in lines: ctext(d, x + bw / 2, ty, ln, font(34, True), OFF); ty += 44
        if with_values and val: ctext(d, x + bw / 2, y + bh - 56, val, font(27, True), CORAL)
        if c < per - 1 and i < len(steps) - 1: d.line((x + bw + 8, y + bh / 2, x + bw + gap - 8, y + bh / 2), fill=SKY, width=4); d.polygon([(x + bw + gap - 8, y + bh / 2), (x + bw + gap - 22, y + bh / 2 - 9), (x + bw + gap - 22, y + bh / 2 + 9)], fill=SKY)
    return y0 + 2 * (bh + 90)
STEPS = ['The order\n(the award)', 'Weekly\ndriving orders', 'Material\nplan', 'Capacity\nplan', 'Planned\nworks orders', 'Purchase\nrequests', 'Master\nschedule', 'The 4D / 5D\npage']
# idea
im, d = new('The job is won: who works out when everything happens?')
y = chain(d, [(s, None) for s in STEPS], 250, False)
ctext(d, W / 2, y + 10, 'Each step is a document or a process of the ERP; each reads the one before it.', font(34), DIM); save(im, 'idea')
# (the dates and the costs are shown on the ERP's own panels and on the 4D/5D page, not on cards: owner 2026-12-20, prompts §14.13)
# limits
im, d = new('What this page does not have yet')
y = 240
for head, body in [('No model behind the plan', 'The tasks are dated, costed and linked, but none has a place in 3D yet.'),
                   ('The next step', 'Map each line of the bill to its model elements: the same tasks then play on the model.'),
                   ('The casting yard costs nothing here', 'Its recipe names no labour or plant, so its orders carry no cost. Add them and the plan prices them.')]:
    d.text((160, y), '•  ' + head, font=font(42, True), fill=OFF); y += 64; d.text((215, y), body, font=font(32), fill=DIM); y += 96
save(im, 'limits')
# chain (the affirmation, with the film's own numbers)
VAL = [n('piles') + ' piles', n('weeks') + ' orders, ' + n('week_qty') + ' a week', 'one run', n('crp') + ' orders dated', n('planned') + ' orders', n('reqs') + ' requests',
       n('tasks') + ' tasks, ' + n('links') + ' links', tk('total', 0)]
im, d = new('A data-first value chain, planned')
y = chain(d, list(zip(STEPS, VAL)), 190, True)
ctext(d, W / 2, y + 6, 'No date and no quantity typed below the weekly orders: the two processes wrote them.', font(36, True), OFF)
ctext(d, W / 2, y + 62, 'Stated planning rules: rig count · six-day week · vendor lead times · weekly buying. Switch one and run again.', font(28), DIM); save(im, 'chain')
# prior (the LAST card; owner 2026-12-20: "Put in last prior art card what this project stands on (table form), licensing, and my 3 line mantra").
#   NO NEW CLAIM: the table rows and the licence lines are the README's own License section of bim-ootb (MIT for the project's own code; the ERP parts ported from
#   iDempiere / Libero stay GPL-2.0) and the licence header of the Libero source (GNU GPL version 2); the public rates book is named as film 2 names it (no agency name);
#   the mantra is red1's, verbatim from prompts/FILM_NARRATION.md.
im, d = new('What this project stands on')
COLS = [(110, 'Stands on'), (560, 'What it gives this film'), (1420, 'Licence')]
ROWS = [('iDempiere', 'the ERP: its dictionary, windows and processes', 'GPL-2.0'),
        ('Libero Manufacturing', 'the material plan, the capacity plan, works orders', 'GPL-2.0'),
        ('ADempiere / Compiere', 'the open ERP line both come from', 'GPL-2.0'),
        ('A public schedule of rates', 'every price in the bill', 'public document'),
        ('BIM OOTB (this project)', 'the kernel, the 4D/5D page, this plan', 'MIT')]
y = 176
for x, t in COLS: d.text((x, y), t, font=font(28, True), fill=SKY)
y += 44; d.line((110, y, W - 110, y), fill=SKY, width=2); y += 14
for a, b, c in ROWS:
    d.text((110, y), a, font=font(30, True), fill=OFF); d.text((560, y), b, font=font(27), fill=DIM); d.text((1420, y), c, font=font(28, True), fill=CORAL if c == 'MIT' else OFF); y += 50
y += 10; d.line((110, y, W - 110, y), fill=BOX, width=2); y += 20
d.text((110, y), 'Licensing', font=font(28, True), fill=SKY)
d.text((560, y), 'MIT for this project\'s own code.', font=font(27), fill=OFF); y += 38
d.text((560, y), 'The ERP parts ported from iDempiere and Libero stay GPL-2.0, as their origin requires.', font=font(27), fill=OFF); y += 62
d.text((110, y), 'Red1\'s three lines', font=font(28, True), fill=SKY)
for ln in ('Information is free \u2014 you have to know.', 'People are not \u2014 you have to pay.', 'Contributors are priceless \u2014 you have to be.'):
    d.text((560, y), ln, font=font(38, True), fill=OFF); y += 56
assert y < 840, 'prior card overflows: y=%d' % y
save(im, 'prior')

