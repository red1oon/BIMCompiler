#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_VIBE_TO_WITNESS.md §SPINE v3 ("The Folklore of Free"). Draws the in-frame pictures (1344x756) and the
# Gates quote overlay. Every word drawn is a sourced row of that spec (quotes verbatim). CPU only (PIL + ffmpeg). Prints §PANEL per file.
# Run: python3 make_panels.py   — read the §PANEL lines after every run.
import os, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageOps
A = os.path.expanduser('~/Videos/film_assets/folklore_pd/'); C = os.path.expanduser('~/Videos/film_assets/folklore_clips/')
W, H = 1344, 756
BG, CORAL, OFFW, GREY, DIM, TEAL = '#0b0f17', '#FF6B78', '#F3EEE8', '#8a94a6', '#2a3142', '#5eead4'
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'; FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
FM = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf'; FS = '/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf'
def font(pt, bold=False, mono=False, serif=False): return ImageFont.truetype(FM if mono else FS if serif else FB if bold else F, pt)
def canvas(c=BG): return Image.new('RGB', (W, H), c)
def wrap(d, s, f, maxw):
    out, line = [], ''
    for w in s.split():
        t = (line + ' ' + w).strip()
        if d.textlength(t, font=f) > maxw and line: out.append(line); line = w
        else: line = t
    return out + ([line] if line else [])
def save(im, name, note): im.save(A + name); print(f'§PANEL {name} {note}')
def over(name, note):  # fails loudly if any text ran off the picture
    print(f'§PANEL_OVERFLOW {name} {note}')

# 1 · Gates quote overlay (1920x1080, RGBA) — composited over the bookseller's reading of the first printing
q = ['“As the majority of hobbyists must be aware,', 'most of you steal your software.', 'Hardware must be paid for,',
     'but software is something to share.', 'Who cares if the people who worked on it get paid?”']
im = Image.new('RGBA', (1920, 1080), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
d.rectangle((0, 0, 1920, 1080), fill=(11, 15, 23, 170))
y = 250
for k, s in enumerate(q):
    f = font(64 if k in (1, 3) else 54, bold=k in (1, 3), serif=True)
    w = d.textlength(s, font=f)
    if w > 1800: over('gates_quote_overlay.png', s)
    d.text(((1920 - w) / 2, y), s, font=f, fill=(255, 107, 120, 255) if k == 1 else (243, 238, 232, 255)); y += 104
cite = 'Bill Gates, “An Open Letter to Hobbyists”, Homebrew Computer Club Newsletter, 3 February 1976'
d.text(((1920 - d.textlength(cite, font=font(30))) / 2, y + 40), cite, font=font(30), fill=(138, 148, 166, 255))
im.save(A + 'gates_quote_overlay.png'); print('§PANEL gates_quote_overlay.png 5 lines, letter verbatim')
src = C + 'GatesLetter_1976_Reading_cut_2026-12-09.mp4'; out = C + 'GatesLetter_1976_QuoteCard_2026-12-09.mp4'
r = subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-i', A + 'gates_quote_overlay.png', '-filter_complex',
                    '[0:v]eq=brightness=-0.10:saturation=0.6,gblur=sigma=2[b];[b][1:v]overlay=0:0:format=auto,format=yuv420p[v]',
                    '-map', '[v]', '-map', '0:a', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-c:a', 'copy', out], capture_output=True, text=True)
print('§PANEL GatesLetter_1976_QuoteCard_2026-12-09.mp4', 'ok' if r.returncode == 0 else 'FAIL ' + r.stderr[-400:])

# 2 · title
im = canvas(); d = ImageDraw.Draw(im)
d.text((W / 2, 300), 'The Folklore of Free', font=font(92, True), fill=OFFW, anchor='mm')
d.text((W / 2 - 30, 430), 'COMMERCIAL', font=font(44, True), fill=GREY, anchor='rm')
d.text((W / 2, 430), 'vs', font=font(36), fill=GREY, anchor='mm')
d.text((W / 2 + 30, 430), 'COMMUNITY', font=font(44, True), fill=CORAL, anchor='lm')
d.text((W / 2, 520), '1976 – 2026', font=font(34), fill=GREY, anchor='mm')
save(im, 'p_title.png', 'title')

# 3 · two schools
im = canvas(); d = ImageDraw.Draw(im); half = W // 2
d.rectangle((0, 0, half - 3, H), fill='#141a26'); d.rectangle((half + 3, 0, W, H), fill='#1d1418')
d.text((half / 2, 120), 'COMMERCIAL', font=font(56, True), fill=GREY, anchor='mm')
d.text((half + half / 2, 120), 'COMMUNITY', font=font(56, True), fill=CORAL, anchor='mm')
for x, lines, col in [(half / 2, ['guard the work', 'charge for every copy', 'copying is stealing'], OFFW),
                      (half + half / 2, ['give the work away', 'be everywhere first', 'copying is marketing'], OFFW)]:
    for k, s in enumerate(lines): d.text((x, 270 + k * 80), s, font=font(40), fill=col, anchor='mm')
for x, s1, s2 in [(half / 2, '“most of you steal your software”', 'Gates, Feb 1976'),
                  (half + half / 2, '“software … free or at minimal cost”', 'Apple I ad, 1976')]:
    for s, f_, c_ in [(s1, font(28, serif=True), OFFW), (s2, font(24), GREY)]:
        if d.textlength(s, font=f_) > half - 40: over('p_two_schools.png', s)
    d.text((x, 590), s1, font=font(28, serif=True), fill=OFFW, anchor='mm'); d.text((x, 640), s2, font=font(24), fill=GREY, anchor='mm')
save(im, 'p_two_schools.png', 'Gates letter | Apple I ad (Wikipedia, An Open Letter to Hobbyists)')

# 4 · Cluetrain banner, as on cluetrain.com (images/not.gif, unaltered, enlarged)
im = canvas('#ffffff'); b = Image.open(A + 'cluetrain_not.png').convert('RGB')
b = b.resize((b.width * 2, b.height * 2), Image.NEAREST); im.paste(b, ((W - b.width) // 2, 260)); d = ImageDraw.Draw(im)
d.text((W / 2, 140), 'Markets are conversations.', font=font(58, True, serif=True), fill='#111111', anchor='mm')
d.text((W / 2, 560), 'The Cluetrain Manifesto · cluetrain.com · April 1999', font=font(28), fill='#555555', anchor='mm')
d.text((W / 2, 610), 'Levine, Locke, Searls & Weinberger · CC BY-SA 4.0', font=font(24), fill='#777777', anchor='mm')
save(im, 'p_cluetrain.png', 'banner images/not.gif x2, unaltered')

# 5 · SQLite's blessing, as it stands at the top of src/main.c
im = canvas('#0d1117'); d = ImageDraw.Draw(im)
code = ['/*', '** 2001 September 15', '**', '** The author disclaims copyright to this source code.  In place of',
        '** a legal notice, here is a blessing:', '**', '**    May you do good and not evil.',
        '**    May you find forgiveness for yourself and forgive others.', '**    May you share freely, never taking more than you give.', '**', '*/']
for k, s in enumerate(code):
    col = CORAL if 'share freely' in s else OFFW if 'May you' in s else '#8b949e'
    d.text((90, 110 + k * 50), s, font=font(30, mono=True), fill=col)
    if 90 + d.textlength(s, font=font(30, mono=True)) > W - 40: over('p_blessing.png', s)
save(im, 'p_blessing.png', 'sqlite src/main.c header, verbatim')

# 6 · red1's 2006 essay, the two passages, as a page
im = canvas('#f6f6f6'); d = ImageDraw.Draw(im)
d.text((70, 60), 'Contributors Are Priceless', font=font(46, serif=True), fill='#000000')
d.line((70, 125, W - 70, 125), fill='#a2a9b1', width=2)
y = 160
for head, body in [('Price Of Not Contributing', 'Whenever you learnt of something, you should know that you are not the smartest person on the planet, and thus someone else might have also thought of it. The first person who contributes stakes the flag on the mountain … So if you do not contribute, someone else will.'),
                   ('What is Free Cannot Be Stolen', 'If you hide your work under clouds of NDAs, contracts, and lawyer fees you are not actually protecting your IP.')]:
    d.text((70, y), head, font=font(32, True), fill='#000000'); y += 52
    for ln in wrap(d, body, font(28, serif=True), W - 140): d.text((70, y), ln, font=font(28, serif=True), fill='#202122'); y += 42
    y += 24
d.text((70, H - 70), 'Red1 22:15, 8 November 2006 (EST) · ADempiere wiki, via the Internet Archive', font=font(24), fill='#54595d')
if y > H - 90: over('p_essay.png', f'y={y}')
save(im, 'p_essay.png', 'Contributors_Are_Priceless, Wayback 2023-06-01, verbatim excerpts')

# 7 · THE PROOF — places on red1's wiki page "Spreading The Word" (Wayback 2021-09-19), by year; 41 = red1's own count
im = canvas(); d = ImageDraw.Draw(im)
d.text((70, 80), '41', font=font(150, True), fill=CORAL, anchor='lm')
d.text((290, 60), 'countries', font=font(48, True), fill=OFFW, anchor='lm'); d.text((290, 112), '(red1’s count)', font=font(28), fill=GREY, anchor='lm')
rows = [('2009', 'Europe tour'), ('2010', 'Paris · Tripoli · Benghazi · Damascus · Homs · Aleppo · Singapore · Bangkok'),
        ('2011', 'the Philippines'), ('2011–12', 'Austria · Czech Rep. · Germany · France · Colombia · Ecuador · Brazil'), ('2012', 'Tokyo'),
        ('2013', 'Germany · Russia · Slovakia · Hungary · Brazil · Venezuela · Japan'), ('also', 'India · Brunei · Cebu · and home, Malaysia')]
y = 205
for yr, s in rows:
    d.text((70, y), yr, font=font(32, True), fill=CORAL)
    for ln in wrap(d, s, font(32), W - 270): d.text((230, y), ln, font=font(32), fill=OFFW); y += 43
    y += 8
d.text((70, H - 50), 'Places as listed on red1’s ADempiere wiki page, “Spreading The Word”', font=font(22), fill=GREY)
if y > H - 70: over('p_proof.png', f'y={y}')
save(im, 'p_proof.png', 'wiki User:Red1 places; 41 = red1')

# 8 · Microsoft ♥ Linux slide (Microsoft Windows Server blog, 6 May 2015 image, Wayback copy)
im = canvas(); s = Image.open(A + 'ms_loves_linux.png').convert('RGB'); s = s.resize((int(s.width * 1.9), int(s.height * 1.9)), Image.LANCZOS)
im.paste(s, ((W - s.width) // 2, (H - s.height) // 2)); save(im, 'p_ms_linux.png', 'slide x1.9')

# 9 · witness lines, real, from bim-ootb logs
im = canvas('#0d1117'); d = ImageDraw.Draw(im)
lines = [('viewer/tests/logs/sun_arc_fill/sunarc_pin_after.log:462', '§CPE_REVEAL_LENS_QUAD_OFF colorScalar=1 quads=0', '— VACUOUS: nothing staged yet, this transition proves nothing'),
         ('common/door/tests/logs/s13b_walkreg_witness_band_no_host.log:64', '§W_BAND B6 a walk with no band devices', 'prints VACUOUS PASS')]
y = 130
for path, a, b in lines:
    d.text((70, y), path, font=font(24, mono=True), fill='#8b949e'); y += 46
    d.text((70, y), a, font=font(32, mono=True), fill=TEAL); y += 50
    d.text((70, y), b, font=font(32, mono=True), fill=CORAL); y += 110
    for s in (a, b):
        if 70 + d.textlength(s, font=font(32, mono=True)) > W - 30: over('p_witness.png', s)
d.text((70, H - 80), 'A witness must be able to say: I judged nothing.', font=font(34, True), fill=OFFW)
save(im, 'p_witness.png', 'two real log lines (bim-ootb origin/main)')

# 10 · the choice: GPLv3 §5(c) vs MIT's one condition (both verbatim)
im = canvas(); d = ImageDraw.Draw(im); half = W // 2
d.text((half / 2, 90), 'GPL v3, §5(c)', font=font(44, True), fill=GREY, anchor='mm'); d.text((half + half / 2, 90), 'MIT', font=font(44, True), fill=CORAL, anchor='mm')
for x0, txt in [(50, '“You must license the entire work, as a whole, under this License to anyone who comes into possession of a copy.”'),
                (half + 40, '“The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.”')]:
    y = 190
    for ln in wrap(d, txt, font(32, serif=True), half - 100): d.text((x0, y), ln, font=font(32, serif=True), fill=OFFW); y += 50
d.line((half, 60, half, H - 60), fill=DIM, width=3)
d.text((half / 2, H - 110), 'license all of it the same way', font=font(32, True), fill=GREY, anchor='mm')
d.text((half + half / 2, H - 110), 'keep my name on it', font=font(32, True), fill=CORAL, anchor='mm')
save(im, 'p_gpl_mit.png', 'gnu.org gpl-3.0.txt §5(c) · bim-ootb LICENSE')
