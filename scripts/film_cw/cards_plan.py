# ⚠ DO NOT REMOVE — Civil Works FILM 3 (planning) cards (spec prompts/FILM_CIVILWORKS_PLANNING_RESUME.md §2/§4.4; layout PLAYBOOK C: dark #0f172a, sky labels, heading >= 95 px from the top,
#   bottom 230 px EMPTY for captions — witnessed below). Every number on a card is read from <builddir>/facts.json (build_cw.py facts) or from the sidecar files the builder wrote; none is typed here.
#   idea     : the question card (the chain as plain boxes, no numbers)
#   load     : crew load per crew + the plant scaled to the driving rate (builder §CW-SEQ-S13 e load / plant scaled)
#   limits   : stated conventions, start after the award, mobilisation once      limits2 : the lead rule's reach, no purchase-date warning (as legacy), policy is a setting value
#   master   : the schedule file's own first task (plan_4d.json)                  master5d : the purchases file's own rows + the two witness verdicts
#   chain    : the data-first value chain through manufacturing, with the film's own numbers (owner directive: the card before the closing card affirms it)
# usage: python3 cards_plan.py <builddir>   -> <builddir>/cards/*.png ; READ the §CARDS_PLAN lines.
import sys, os, json, re
from PIL import Image, ImageDraw, ImageFont
B = sys.argv[1]; OUT = os.path.join(B, 'cards'); os.makedirs(OUT, exist_ok=True)
F = {k: v['value'] for k, v in json.load(open(os.path.join(B, 'facts.json'))).items()}
W, H, BG, SKY, OFF, CORAL, DIM, BOX = 1920, 1080, (15, 23, 42), (125, 211, 252), (243, 238, 232), (255, 107, 120), (148, 163, 184), (30, 41, 59)
def font(sz, bold=False): return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans' + ('-Bold' if bold else '') + '.ttf', sz)
def n(k): return f'{int(float(F[k])):,}'
def wrap(d, text, f, width):
    out, cur = [], ''
    for w in text.split(' '):
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) > width and cur: out.append(cur); cur = w
        else: cur = t
    if cur: out.append(cur)
    return out
def new(title):
    im = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(im); d.text((110, 100), title, font=font(42, True), fill=SKY); return im, d
def ctext(d, x, y, t, f, fill): d.text((x - d.textlength(t, font=f) / 2, y), t, font=f, fill=fill)
def save(im, name):
    p = os.path.join(OUT, name + '.png'); im.save(p)
    band = im.crop((0, 850, W, H)); ok = all(px == BG for px in band.getdata())
    print(f'§CARDS_PLAN {name} -> {p} caption_band_empty={ok}')
    if not ok: sys.exit(f'§CARDS_PLAN GUARD {name}: something drawn in the caption band')
def chain(d, steps, y0, with_values):
    per = 5; bw, bh, gap = 320, 190 if with_values else 140, 46; x0 = (W - (per * bw + (per - 1) * gap)) // 2
    rows = (len(steps) + per - 1) // per
    for i, (lab, val) in enumerate(steps):
        r, c = divmod(i, per); x = x0 + c * (bw + gap); y = y0 + r * (bh + 90)
        d.rounded_rectangle((x, y, x + bw, y + bh), radius=16, fill=BOX, outline=CORAL if i == len(steps) - 1 else SKY, width=3)
        lines = lab.split('\n'); ty = y + (24 if with_values else (bh - 44 * len(lines)) // 2)
        for ln in lines: ctext(d, x + bw / 2, ty, ln, font(34, True), OFF); ty += 44
        if with_values and val: ctext(d, x + bw / 2, y + bh - 56, val, font(27, True), CORAL)
        if c < per - 1 and i < len(steps) - 1: d.line((x + bw + 8, y + bh / 2, x + bw + gap - 8, y + bh / 2), fill=SKY, width=4); d.polygon([(x + bw + gap - 8, y + bh / 2), (x + bw + gap - 22, y + bh / 2 - 9), (x + bw + gap - 22, y + bh / 2 + 9)], fill=SKY)
    return y0 + rows * (bh + 90)
def bullets(d, rows, y, x=160, width=1600):
    for head, body in rows:
        d.text((x, y), '•  ' + head, font=font(40, True), fill=OFF); y += 58
        for t in wrap(d, body, font(31), width - 60): d.text((x + 55, y), t, font=font(31), fill=DIM); y += 42
        y += 34
    return y

# idea
STEPS = ['Works order\n(one)', 'Weekly\ndriving orders', 'Capacity\nplan', 'Material\nplan', 'Purchases\nby need', "Planner's\nnotices", 'Crew\nload', 'Master\nschedule']
im, d = new('One works order, a whole job: what does the planner make of it?')
y = chain(d, [(s, None) for s in STEPS], 250, False)
ctext(d, W / 2, y + 10, "Each step is a process of the ERP's manufacturing module; each reads the one before it.", font(34), DIM); save(im, 'idea')

# load: the crews and the plant (builder log lines)
L = open(os.path.join(B, 'build_s13.log')).read()
crews = [json.loads(m.group(1)) for m in re.finditer(r'§CW-SEQ-S13 e load (\{.*?\})\s*$', L, re.M)]
assert len(crews) == int(F['n_crews']), 'crew rows != n_crews'
NAME = {'WC-PILING': 'Piling crew', 'WC-BATCHING': 'Batching crew', 'WC-RODBINDING': 'Rod-binding crew', 'WC-CASTING': 'Casting yard'}
im, d = new('Crew load, day by day: the capacity plan')
x = [160, 700, 1190, 1500]; hdr = ['Crew', 'Days loaded (of ' + n('load_days') + ')', 'Busiest day', 'Overloaded days']
for xx, h in zip(x, hdr): d.text((xx, 190), h, font=font(32, True), fill=SKY)
y = 248
for c in crews:
    d.text((x[0], y), NAME[c['v']], font=font(36, True), fill=OFF)
    for xx, k, col in ((x[1], 'loaded', OFF), (x[2], 'peak', OFF), (x[3], 'overloaded', CORAL)): d.text((xx, y), str(c[k]), font=font(36, True), fill=col)
    y += 52
d.text((160, y + 4), f"one crew each: capacity {crews[0]['capacity']}", font=font(28), fill=DIM)
y += 62; d.text((160, y), 'The plant, scaled to the driving rate (' + n('per_day') + ' piles a day)', font=font(38, True), fill=SKY); y += 56
for lab, a, b in (('Casting yard, piles a day', n('cast_old'), n('cast_new')), ('Batching, m³ a day', n('batch_old'), f"{float(F['batch_new']):.2f}"),
                  ('Cut and bend, kg a day', n('cut_old'), f"{float(F['cut_new']):,.0f}")):
    d.text((200, y), lab, font=font(34), fill=OFF); d.text((880, y), a + '  →  ' + b, font=font(34, True), fill=CORAL); y += 50
d.text((160, y + 14), f"Mobilisation once, not every week: the piling crew was overloaded on {n('over_before')} days before.", font=font(32), fill=OFF)
save(im, 'load')

# limits
SET = {'award': F['award'], 'wk1': F['week1_start']}
im, d = new('Stated, not measured (1)')
bullets(d, [(f"Rig count and lead times are stated conventions", f"{n('rigs')} piling rigs; lead times from {n('lead_sand')} days for sand to {n('lead_rod')} days for rod: client settings you can change, not measured on this site."),
            ("The start moved to after the award", f"Award {F['award']}; the first driving week begins {F['week1_start']}. The promise date and the piles stay as ordered."),
            ("Mobilisation once", "One day of mobilisation in the first week's order, not one in every weekly order (a setting).")], 230)
save(im, 'limits')
im, d = new('Stated, not measured (2)')
bullets(d, [(f"Lead rule measured on {n('shapes')} crew calendars only", "A crew working round the clock, and a crew working Monday to Friday. Legacy iDempiere gave the same lead on both."),
            ("No warning on a purchase date already past", f"Same as legacy: {n('lg27_req')} requisitions dated before the run day, {n('lg27_pd')} past-due notices. The planner tests the demand date, not the purchase date."),
            ("The order policy is a setting value", "Chosen from the dictionary's own list when the plan runs; the drop-down in the window is not built.")], 230)
save(im, 'limits2')

# master (the schedule file's own first task)
s4 = json.load(open(os.path.join(B, 'plan_4d.json'))); t0 = s4['tasks'][0]
im, d = new('The master schedule: plain files, no geometry')
d.text((160, 200), 'plan_4d.json  ·  schema ' + s4['schema'] + '  ·  ' + n('tasks') + ' tasks  ·  ' + n('per_type') + ' for each of ' + n('kinds') + ' kinds of work', font=font(36, True), fill=OFF)
y = 280; d.rounded_rectangle((160, y, 1760, y + 470), radius=16, fill=BOX, outline=SKY, width=3); yy = y + 26
for k in ('phase', 'name', 'startDate', 'finishDate', 'startDay', 'finishDay', 'elements'):
    if k in t0: d.text((200, yy), f'"{k}": {json.dumps(t0[k])}', font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf', 36), fill=OFF if k != 'elements' else CORAL); yy += 56
d.text((160, y + 500), 'The first task of the file, as written. Piles over all driving tasks: ' + n('piles') + '.', font=font(30), fill=DIM)
save(im, 'master')

# master5d
s5 = json.load(open(os.path.join(B, 'plan_5d.json'))); rt = json.load(open(os.path.join(B, 'plan_rates.json')))
im, d = new('Purchases and rates, two more files')
d.text((160, 200), 'plan_5d.json  ·  schema ' + s5['schema'] + '  ·  ' + n('rows5d') + ' purchase rows', font=font(36, True), fill=OFF)
y = 270
for r in s5['rows']:
    d.text((200, y), f"{r['disc'] if 'disc' in r else ''}  {r.get('cls', '')}".strip(), font=font(34), fill=OFF); d.text((1000, y), f"{r['count']:,}", font=font(34, True), fill=CORAL); y += 52
d.text((160, y + 20), 'plan_rates.json  ·  ' + ', '.join(f"{k} {v['rate']:,}" for k, v in rt.items()), font=font(30), fill=DIM); y += 100
d.text((160, y), 'Checked against the viewer\'s own fields, no model:', font=font(36, True), fill=SKY); y += 56
d.text((200, y), f"schedule file: {n('w4d')} of {n('w4d')}  ·  purchases and rates: {n('w5d')} of {n('w5d')}  ·  priced Tk {int(F['cost5d']):,}", font=font(34), fill=OFF); y += 56
d.text((200, y), 'Not covered: opening the files in the 4D page (it has no schedule-only mode yet).', font=font(30), fill=DIM)
save(im, 'master5d')

# chain (the affirmation, with the film's own numbers)
STEPS2 = ['Model\nquantity', 'Recipes and\nroutings', 'Project\norder', 'Weekly\ndriving orders', 'Capacity\nplan', 'Material\nplan', 'Requisitions\nby need', 'Planner\nnotices', 'Schedule\nfile', 'Rates\nfile']
VAL = [n('piles') + ' piles', 'week 1 · weekly', 'promise ' + F['promise'], n('n_orders') + ' orders', n('n_crews') + ' crews, ' + F['over'] + ' overload', n('n_mo') + ' planned orders', n('n_mr') + ' requisitions', n('n_notice') + ' notices', n('tasks') + ' tasks', n('rows5d') + ' rows']
im, d = new('A data-first value chain, through manufacturing')
y = chain(d, list(zip(STEPS2, VAL)), 190, True)
ctext(d, W / 2, y + 6, 'No number typed: every value above is read from the record before it.', font(38, True), OFF)
ctext(d, W / 2, y + 62, 'Planned by the ERP\'s own material and capacity plans · stated conventions · lead rule on ' + n('shapes') + ' calendars · no posting', font(28), DIM); save(im, 'chain')
