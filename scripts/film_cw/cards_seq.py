# ⚠ DO NOT REMOVE — Civil Works SEQUEL film cards (spec prompts/FILM_CIVILWORKS_ERP_LIBERO.md §13; layout PLAYBOOK C: dark #0f172a, sky labels, heading >= 95 px from the top,
#   bottom 230 px EMPTY for captions — witnessed below). Every number on a card is read from <builddir>/facts.json (build_cw.py facts); none is typed here.
#   idea     : the question card (the chain as plain boxes, no numbers) - the "before" of PLAYBOOK C §1
#   actual   : priced vs made, one driven pile (the gap and what it is)
#   upstream : the two Libero faults found and sent back (prompts §12.8 LG19 / LG20; pshepetko/org.idempiere.mfg PR #13, #14)
#   chain    : the data-first value chain with its numbers (owner directive 2026-12-19: the card before the closing card affirms it)
# usage: python3 cards_seq.py <builddir>   -> <builddir>/cards/{idea,actual,upstream,chain}.png ; READ the §CARDS_SEQ lines.
import sys, os, json, subprocess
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
    print(f'§CARDS_SEQ {name} -> {p} caption_band_empty={ok}')
    if not ok: sys.exit(f'§CARDS_SEQ GUARD {name}: something drawn in the caption band')
def chain(d, steps, y0, with_values):
    # two rows of boxes joined by arrows; steps = [(label, value or None)]
    per = 5; bw, bh, gap = 320, 190 if with_values else 140, 46; x0 = (W - (per * bw + (per - 1) * gap)) // 2
    for i, (lab, val) in enumerate(steps):
        r, c = divmod(i, per); x = x0 + c * (bw + gap); y = y0 + r * (bh + 90)
        d.rounded_rectangle((x, y, x + bw, y + bh), radius=16, fill=BOX, outline=CORAL if i == len(steps) - 1 else SKY, width=3)
        lines = lab.split('\n'); ty = y + (24 if with_values else (bh - 44 * len(lines)) // 2)
        for ln in lines: ctext(d, x + bw / 2, ty, ln, font(34, True), OFF); ty += 44
        if with_values and val: ctext(d, x + bw / 2, y + bh - 56, val, font(27, True), CORAL)
        if c < per - 1 and i < len(steps) - 1: d.line((x + bw + 8, y + bh / 2, x + bw + gap - 8, y + bh / 2), fill=SKY, width=4); d.polygon([(x + bw + gap - 8, y + bh / 2), (x + bw + gap - 22, y + bh / 2 - 9), (x + bw + gap - 22, y + bh / 2 + 9)], fill=SKY)
    return y0 + 2 * (bh + 90)
STEPS = ['Model\nquantities', 'Public\nrates', 'Recipes', 'Rolled-up\ncost', 'Tender\nprice', 'The bill\n(project)', 'Project\norder', 'Works\norders', 'Materials\nbought', 'Site reports\n= actual cost']
# idea
im, d = new('The bill of quantities, priced: where does each number come from?')
y = chain(d, [(s, None) for s in STEPS], 250, False)
ctext(d, W / 2, y + 10, 'Each step is a document or a process of the ERP; each reads the one before it.', font(34), DIM); save(im, 'idea')
# chain (the affirmation, with the film's own numbers)
VAL = [n('piles') + ' piles', 'rig ' + tk('rate_rig', 0) + '/day', F['pile_qty'] + ' pile + ' + F['rig_qty'] + ' rig-day', tk('cost_pile') + '/pile', tk('quote_pile') + '/pile',
       tk('boq_total', 0), 'order ' + F['order_no'], n('n_orders') + ' orders, closed', tk('po_total', 0), tk('actual_pile') + '/pile']
im, d = new('A data-first value chain')
y = chain(d, list(zip(STEPS, VAL)), 190, True)
ctext(d, W / 2, y + 6, 'No number typed: every value above is read from the record before it.', font(38, True), OFF)
ctext(d, W / 2, y + 62, 'Public rates of one zone (a stated choice) · recipe quantities are stated rules you can switch · site reports entered as planned', font(28), DIM); save(im, 'chain')
# actual
im, d = new('Priced vs made: one driven pile')
for x, head, val, col in ((560, 'In the recipe (tender cost)', tk('cost_pile'), OFF), (1360, 'Made, as Libero costed it', tk('actual_pile'), CORAL)):
    ctext(d, x, 250, head, font(36), DIM); ctext(d, x, 310, val, font(86, True), col)
ctext(d, W / 2, 470, 'Gap: ' + tk('gap_pile') + ' a pile  =  ' + tk('gap_total') + ' on ' + n('piles') + ' piles', font(44, True), SKY)
ctext(d, W / 2, 560, '= the day to mobilise the piling crew (' + tk('crew_rate', 0) + ')  +  ' + F['idle'] + ' empty pile slots on the last day × ' + tk('res_pile', 0), font(36), OFF)
ctext(d, W / 2, 640, 'Crew days are booked by the routing; the recipe priced the rig and labour per pile.', font(30), DIM)
ctext(d, W / 2, 690, 'Site reports here are entered as planned: a real site\'s reports move this number.', font(30), DIM); save(im, 'actual')
# upstream
im, d = new('Found on the way: two faults in Libero itself')
rows = [('No cost report could be completed on iDempiere 13', 'Cost lines were written without their account date, which iDempiere 13 requires.'),
        ('A second accounting schema broke the reports', 'The cost line was looked up without its schema: two schemas, two rows, an error.')]
y = 230
for head, body in rows:
    d.text((160, y), '•  ' + head, font=font(42, True), fill=OFF); y += 64; d.text((215, y), body, font=font(32), fill=DIM); y += 90
d.text((160, y + 10), 'Measured on a legacy iDempiere 13 server with Libero.', font=font(34, True), fill=SKY)
d.text((160, y + 62), 'The fixes were sent back to the Libero project.', font=font(34, True), fill=SKY)
d.text((160, y + 126), 'The ERP twin already did both correctly. With the fixes, one works order matches legacy on ' + F['case_judged'] + ' of ' + F['case_judged'] + ' values.', font=font(30), fill=OFF); save(im, 'upstream')
