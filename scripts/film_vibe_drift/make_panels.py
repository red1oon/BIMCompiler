#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_VIBE_DRIFT.md §SCRIPT ("How to trust AI without trusting it?"). Draws the in-frame pictures (1344x756)
# into ~/Videos/film_assets/drift_pd/. Every word drawn is a row of that spec; witness log lines are READ from the saved run logs (never typed).
# CPU only (PIL). Run: python3 make_panels.py — read the §PANEL / §PANEL_OVERFLOW lines after every run.
import os, re
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
A = os.path.expanduser('~/Videos/film_assets/drift_pd/')
W, H = 1344, 756
BG, CORAL, OFFW, GREY, DIM, TEAL, PANEL = '#0b0f17', '#FF6B78', '#F3EEE8', '#8a94a6', '#2a3142', '#5eead4', '#141a26'
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'; FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
FM = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'; FMB = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf'
FSI = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Italic.ttf'
def font(pt, bold=False, mono=False, italic=False):
    return ImageFont.truetype(FSI if italic else (FMB if bold else FM) if mono else FB if bold else F, pt)
def canvas(c=BG): return Image.new('RGB', (W, H), c)
OVER = []
def text(d, xy, s, f, fill, anchor='la', maxw=W - 60, name=''):
    if d.textlength(s, font=f) > maxw: OVER.append(f'{name}: "{s}" {d.textlength(s, font=f):.0f}px > {maxw}px')
    d.text(xy, s, font=f, fill=fill, anchor=anchor)
def save(im, name, note): im.save(A + name); print(f'§PANEL {name} {note}')
def logline(path, pat):   # one line from a saved witness run, verbatim (stripped of leading spaces)
    for l in open(A + path):
        if re.search(pat, l): return l.strip()
    raise SystemExit(f'§PANEL FAIL no line /{pat}/ in {path}')

# 1 · title
im = canvas(); d = ImageDraw.Draw(im)
text(d, (W / 2, 290), 'How to trust AI', font(88, True), OFFW, 'mm', name='title')
text(d, (W / 2, 400), 'without trusting it?', font(88, True), CORAL, 'mm', name='title')
text(d, (W / 2, 530), 'a short film from the BIM-OOTB project', font(32), GREY, 'mm', name='title')
save(im, 'p_title.png', 'title')

# 2 · vibe coding question
im = canvas(); d = ImageDraw.Draw(im)
text(d, (W / 2, 300), 'VIBE CODING', font(96, True), OFFW, 'mm', name='vibe')
text(d, (W / 2, 430), 'How do you know it didn’t drift?', font(56), CORAL, 'mm', name='vibe')
save(im, 'p_vibe.png', 'question')

# 3 · CTFL card (red1's account of his course notes)
im = canvas(); d = ImageDraw.Draw(im)
text(d, (80, 110), 'In the CTFL course I took…', font(54, True), OFFW, name='ctfl')
rows = [('every Microsoft coder', '5 testers', OFFW), ('every Adobe coder', '20 testers', OFFW), ('a vibe coder', '0', CORAL)]
y = 260
for a, b, col in rows:
    text(d, (120, y), a, font(48), GREY if col == OFFW else CORAL, name='ctfl'); text(d, (W - 120, y), b, font(60, True), col, 'ra', name='ctfl'); y += 120
text(d, (80, H - 70), 'a claim in red1’s CTFL course notes — his own account', font(26), GREY, name='ctfl')
save(im, 'p_ctfl.png', '3 rows')

# 4 · Backups are not enough (red1's caption) + the two seals (Rogers Commission Ch. IV)
im = canvas(); d = ImageDraw.Draw(im)
text(d, (W / 2, 250), 'Backups are not enough.', font(84, True), CORAL, 'mm', name='backups')
text(d, (W / 2, 400), '“Joint sealing is provided by two rubber O-rings”', font(40, italic=True), OFFW, 'mm', name='backups')
text(d, (W / 2, 460), 'a primary, and a secondary behind it', font(36), GREY, 'mm', name='backups')
text(d, (W / 2, 560), '“…the failure of the pressure seal in the aft field joint of the right Solid Rocket Motor.”', font(26, italic=True), GREY, 'mm', name='backups')
text(d, (W / 2, H - 60), 'Report of the Presidential Commission on the Space Shuttle Challenger Accident, 1986, Vol. I, Ch. IV', font(22), GREY, 'mm', name='backups')
save(im, 'p_backups.png', 'caption + 2 quotes')

# 5 · Wish backdrop + red1's line
wish = Image.open(A + 'Wish.jpg').convert('RGB'); wish = ImageEnhance.Brightness(wish).enhance(0.55)
s = 520 / wish.height; wish = wish.resize((int(wish.width * s), 520))   # leaves 236 px below for the two lines
im = canvas(); im.paste(wish, ((W - wish.width) // 2, 0)); d = ImageDraw.Draw(im)
text(d, (W / 2, wish.height + 75), 'AI inadvertently pleases you', font(50, True), OFFW, 'mm', name='wish')
text(d, (W / 2, wish.height + 150), 'by not doing certain things.', font(50, True), CORAL, 'mm', name='wish')
save(im, 'p_wish.png', f'backdrop {wish.width}x{wish.height} + red1 line')

# 6 · the witness diagram, built up one box per spoken step (5 frames)
BOX = [  # title, lines
    ('SPEC', ['the question, in the owner’s words', '“does anything check the real', 'schedule, not a number three', 'steps away?”  (Aug 2026)']),
    ('CODE', ['builds the 4D schedule', 'writes the real rows', 'and § log lines']),
    ('WITNESS', ['① real rows  (none → fail loudly)', '② shape', '③ rules: dates in order, no 1970,', '    nothing piled on day 0', '④ RED CONTROL: break a copy', '    on purpose → it MUST fail']),
    ('VERDICT', ['one line:', 'pass=7 fail=0 ran=8']),
    ('GITHUB', ['public repo red1oon/bim-ootb', '1,792 witness files', 'a fast set runs on every', 'pull request', 'clone · run one · read', 'the last line']),
]
POS = [(40, 60), (40, 400), (470, 60), (900, 60), (900, 330)]
SIZE = [(390, 290), (390, 290), (390, 640), (404, 230), (404, 370)]
ARROWS = [((235, 350), (235, 400)), ((430, 545), (470, 545)), ((860, 175), (900, 175)), ((1102, 290), (1102, 330))]
for n in range(1, 6):
    im = canvas(); d = ImageDraw.Draw(im)
    for k, ((t, lines), (x, y), (w, h)) in enumerate(zip(BOX, POS, SIZE)):
        on = k < n; cur = k == n - 1
        d.rounded_rectangle((x, y, x + w, y + h), 18, fill=PANEL if on else BG, outline=CORAL if cur else (GREY if on else DIM), width=4 if cur else 2)
        text(d, (x + 24, y + 22), t, font(34, True), CORAL if cur else (OFFW if on else DIM), maxw=w - 40, name=f'diag{n}')
        yy = y + 80
        for ln in lines:
            hot = 'RED CONTROL' in ln or 'MUST fail' in ln
            text(d, (x + 24, yy), ln, font(20, bold=hot), (CORAL if hot else OFFW) if on else DIM, maxw=w - 40, name=f'diag{n}'); yy += 31
    for k, (a, b) in enumerate(ARROWS):
        col = GREY if k < n - 1 else DIM
        d.line((a, b), fill=col, width=4)
    text(d, (W - 20, H - 18), 'viewer/tests/witness_tm_schedule_output_of_truth.js · witness_kit/contract.js', font(18), GREY, 'rs', name=f'diag{n}')
    save(im, f'p_diag_{n}.png', f'{n} of 5 boxes lit')

# 7 · the five lines a backdoor needs (the witness's own negative-control fixture, verbatim)
src = open(os.path.expanduser('~/bim-ootb/viewer/tests/witness_no_ai_inside.js')).read() if os.path.exists(os.path.expanduser('~/bim-ootb/viewer/tests/witness_no_ai_inside.js')) else open(A + 'witness_no_ai_inside.js').read()
fx = re.search(r"const fixture = \[\n(.*?)\n  \]\.join", src, re.S).group(1)
fl = [re.sub(r'^\s*"|",?$', '', l) for l in fx.splitlines()]
labels = ['a call to an AI', 'an AI library', 'data sent out', 'a tracker', 'an open line out']
im = canvas(); d = ImageDraw.Draw(im)
text(d, (60, 70), 'What a backdoor needs', font(48, True), OFFW, name='backdoor')
y = 170
for l, lab in zip(fl, labels):
    short = l if len(l) <= 56 else l[:54] + '…'
    text(d, (60, y), short, font(21, mono=True), GREY, maxw=W - 440, name='backdoor')
    text(d, (W - 60, y), '✓ caught: ' + lab, font(24, True), TEAL, 'ra', maxw=380, name='backdoor'); y += 82
text(d, (60, H - 95), 'The check must catch all five, or it reports itself WRONG.', font(30, True), CORAL, name='backdoor')
text(d, (60, H - 40), 'the negative control in viewer/tests/witness_no_ai_inside.js', font(20), GREY, name='backdoor')
save(im, 'p_backdoor.png', f'{len(fl)} fixture lines read from the witness')

# 8 · the verdict lines of today's run, read from the saved log
L = 'witness_no_ai_inside_2026-12-10.log'; B = 'witness_no_ai_inside_before_fix_2026-12-10.log'
before = logline(B, r'^§NOAI_NETWORK verdict='); after = logline(L, r'^§NOAI_NETWORK verdict='); det = logline(L, r'^§NOAI_DETERMINISM verdict=')
stat = logline(L, r'^§NOAI_STATIC verdict='); verd = logline(L, r'^§NOAI_VERDICT')
def keep(line, keys):   # show only the named fields of a § line, in its own order and wording
    head = line.split()[0]; kv = [t for t in line.split()[1:] if t.split('=')[0] in keys]
    return head + ' ' + ' '.join(kv)
im = canvas(); d = ImageDraw.Draw(im)
text(d, (50, 60), 'witness_no_ai_inside · 10 Dec 2026', font(40, True), OFFW, name='verdict')
rows = [('before the fix', keep(before, ['verdict', 'goatcounter_from_viewer', 'llm_hits']), CORAL),
        ('after the fix', keep(after, ['verdict', 'requests', 'canary_leaks', 'llm_hits']), TEAL),
        ('same input twice', keep(det, ['verdict', 'rows', 'logical_equal']), TEAL),
        ('every file we ship', keep(stat, ['verdict', 'files', 'llm_hits', 'unlisted']), CORAL),
        ('overall', verd, CORAL)]
y = 150
for lab, ln, col in rows:
    text(d, (50, y), lab, font(24), GREY, name='verdict'); text(d, (50, y + 34), ln, font(23, mono=True), col, maxw=W - 80, name='verdict'); y += 108
save(im, 'p_verdict.png', 'lines read from the two saved runs')

# 9 · pull the plug (red1 2026-12-10: "Turn off the Internet - pull the plug to go offgrid" · "use wifi connection graphics turning to off"),
#     log lines read from the two offline runs; drawn as a 3 s animation (Wi-Fi arcs go out one by one, then a slash) -> p_plug_anim.mp4
import math, subprocess, tempfile, shutil
xl = logline('witness_xls_offline_2026-12-10.log', r'^§XLSOFF-VERDICT'); dv = logline('witness_door_offline_2026-12-10.log', r'^§DOOROFFLINE-VERDICT')
dc = logline('witness_door_offline_2026-12-10.log', r'^§DOOROFFLINE-CONTROL ')
def plug_frame(t):
    im = canvas(); d = ImageDraw.Draw(im); cx, cy = W / 2, 165
    arcs = [(40, 1.0), (80, 1.4), (120, 1.8)]   # radius, time it goes out (outer first is last in list order -> reversed below)
    for (r, _), off_t in zip(arcs, [1.8, 1.4, 1.0]):
        on = t < off_t
        d.arc((cx - r, cy - r, cx + r, cy + r), 225, 315, fill=TEAL if on else DIM, width=14)
    d.ellipse((cx - 11, cy - 11, cx + 11, cy + 11), fill=TEAL if t < 2.2 else GREY)
    if t >= 2.2:
        u = min(1.0, (t - 2.2) / 0.4); x0, y0, x1, y1 = cx - 130, cy - 135, cx + 130, cy + 20
        d.line((x0, y0, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u), fill=CORAL, width=12)
    text(d, (W / 2, 250), 'Pull the plug.', font(76, True), CORAL, 'mm', name='plug')
    text(d, (W / 2, 315), 'the server is stopped · the page reloads · a workbook opens · a cell is edited', font(24), OFFW, 'mm', name='plug')
    y = 370
    for lab, ln, col in [('spreadsheet page, offline', xl, TEAL), ('ERP file drop, offline', dv, TEAL), ('the check can see offline', dc, GREY)]:
        text(d, (80, y), lab, font(22), GREY, name='plug'); text(d, (80, y + 32), ln, font(23, mono=True), col, maxw=W - 120, name='plug'); y += 100
    text(d, (W / 2, H - 30), 'xls/tests/witness_xls_offline.js · erp/tests/witness_door_offline.js · runs of 10 Dec 2026', font(19), GREY, 'mm', name='plug')
    return im
tmpd = tempfile.mkdtemp(prefix='plug_')
for k in range(72): plug_frame(k / 24).save(f'{tmpd}/f{k:03d}.png')
r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '24', '-i', f'{tmpd}/f%03d.png', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', A + 'p_plug_anim.mp4'], capture_output=True, text=True)
shutil.rmtree(tmpd); plug_frame(3.0).save(A + 'p_plug.png')
print('§PANEL p_plug_anim.mp4 72 frames, Wi-Fi off at 1.0/1.4/1.8 s, slash 2.2-2.6 s', 'ok' if r.returncode == 0 else 'FAIL ' + r.stderr[-300:])

# 10 · two locks on the data relay (red1 2026-12-10: "One card also on our 2 level Post Quantum ... encryption in data relay"); lines read from the
#      saved relay witness logs (bim-compiler scripts/film_relay_security/logs_src/, ERPSecurity §31-§35), cut to their result clause only
pq2 = logline('pq_witness_keygrant_1024.log', r'§PQ-PQ2'); m1 = logline('pq_witness_keygrant_1024.log', r'§PQ-MUTANT M1')
s2 = logline('pq_witness_seal.log', r'§PQSEAL-S2'); pv = logline('pq_witness_keygrant_1024.log', r'^§PQ-VERDICT')
r_pq2 = pq2.split(' - ', 1)[1]; r_m1 = m1.split('-> ', 1)[1]; r_s2 = s2.rsplit(' - ', 1)[1]
im = canvas(); d = ImageDraw.Draw(im)
text(d, (W / 2, 80), 'Two locks. Two kinds of maths.', font(56, True), OFFW, 'mm', name='pq')
for x, head, lines, col in [(60, 'TODAY’S LOCK', ['key exchange: ECDH', 'books seal: ECDSA', 'a quantum computer could open it'], GREY),
                            (W / 2 + 20, 'POST-QUANTUM LOCK', ['key exchange: ML-KEM-1024', 'books seal: SLH-DSA (hash-based)', 'built for the quantum age'], TEAL)]:
    d.rounded_rectangle((x, 140, x + W / 2 - 80, 330), 16, fill=PANEL, outline=col, width=3)
    text(d, (x + 24, 160), head, font(28, True), col, maxw=W / 2 - 120, name='pq'); yy = 210
    for ln in lines: text(d, (x + 24, yy), ln, font(24), OFFW, maxw=W / 2 - 120, name='pq'); yy += 36
y = 370
for lab, ln, col in [('harvest attacker, holding today’s key', r_pq2, CORAL), ('a fake fix (the ML-KEM secret dropped)', r_m1, CORAL),
                     ('a forger edits the closed books', r_s2, CORAL), ('the relay witness', pv, TEAL)]:
    text(d, (60, y), lab, font(21), GREY, name='pq'); text(d, (60, y + 28), ln, font(19, mono=True), col, maxw=W - 100, name='pq'); y += 84
text(d, (W / 2, H - 22), 'bim-ootb relay witnesses (keygrant, seal) · ERPSecurity §31-§35 · guide: PostQuantumSecurity', font(18), GREY, 'mm', name='pq')
save(im, 'p_pq.png', 'two locks + 4 lines read from the relay logs')

for o in OVER: print('§PANEL_OVERFLOW', o)
print(f'§PANELS done overflow={len(OVER)}')
