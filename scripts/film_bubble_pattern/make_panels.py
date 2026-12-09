#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — Scope: prompts/FILM_BUBBLE_PATTERN.md. Draws the in-frame pictures (1344x756) for the cards that were plain text:
# composites of public-domain pictures, a dialog box, a made-up feed post, the three-schools and winter-test panels, two small bar charts.
# Every number drawn is a sourced fact listed in FILM_BUBBLE_PATTERN.md RESEARCH (b). CPU only (PIL + ffmpeg). Prints §PANEL per file.
import os, subprocess
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter
D = os.path.expanduser('~/Videos/film_assets/renaissance_pd/')
W, H = 1344, 756
BG, CORAL, OFFW, GREY, DIM, SKY = '#0b0f17', '#FF6B78', '#F3EEE8', '#8a94a6', '#2a3142', '#7dd3fc'
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'; FB = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def font(pt, bold=False): return ImageFont.truetype(FB if bold else F, pt)
def canvas(): return Image.new('RGB', (W, H), BG)
def cover(im, w, h):
    return ImageOps.fit(im.convert('RGB'), (w, h), method=Image.LANCZOS)
def contain(im, w, h):
    im = im.convert('RGB'); im.thumbnail((w, h), Image.LANCZOS); return im
def text_c(d, xy, s, f, fill, anchor='mm'): d.text(xy, s, font=f, fill=fill, anchor=anchor)
def label(d, x, y, s, f, fill, pad=14):
    b = d.textbbox((x, y), s, font=f, anchor='lm'); d.rectangle((b[0] - pad, b[1] - pad // 2, b[2] + pad, b[3] + pad // 2), fill=BG); d.text((x, y), s, font=f, fill=fill, anchor='lm')
def save(im, name, note):
    im.save(D + name); print(f'§PANEL {name} {note}')

def split(left, right, l_lab, r_lab, name, grey_left=True):
    im = canvas(); half = W // 2 - 4
    a = cover(Image.open(D + left), half, H); a = ImageOps.grayscale(a).convert('RGB') if grey_left else a
    b = contain(Image.open(D + right), half, H)
    im.paste(a, (0, 0)); im.paste(b, (W // 2 + 4 + (half - b.width) // 2, (H - b.height) // 2))
    d = ImageDraw.Draw(im); label(d, 70, H - 110, l_lab, font(40, True), GREY); label(d, W // 2 + 74, H - 110, r_lab, font(40, True), CORAL)
    save(im, name, f'{left} | {right}')

split('fordline1913.jpg', 'pacioli.jpg', 'REVOLUTION', 'RENAISSANCE?', 'p_title.png')
split('fordline1913.jpg', 'leonardo_polyhedron.jpg', 'who owns the machines', 'who is free to know', 'p_answer.png')
split('gasline1973.jpg', 'civic1975.jpg', 'fuel ran short', 'small, thrifty, Japanese', 'p_1973.png', grey_left=False)

# BYD vs Tesla: two bars, one measure (fully electric cars sold in 2025), direct labels; BYD highlighted, Tesla neutral.
im = canvas(); d = ImageDraw.Draw(im)
text_c(d, (W // 2, 90), '“Have you seen their car?”', font(54, True), OFFW)
text_c(d, (W // 2, 150), 'Elon Musk on BYD, Bloomberg TV, 2011', font(28), GREY)
text_c(d, (60, 260), 'Fully electric cars sold in 2025', font(30, True), GREY, 'lm')
vals = [('BYD', 2254714, CORAL), ('Tesla', 1636129, GREY)]; x0, x1 = 230, W - 230; top = 330
for k, (n, v, c) in enumerate(vals):
    y = top + k * 150; w = (x1 - x0) * v / 2400000
    text_c(d, (x0 - 24, y + 45), n, font(40, True), OFFW, 'rm')
    d.rounded_rectangle((x0, y, x0 + w, y + 90), radius=4, fill=c)
    text_c(d, (x0 + w + 20, y + 45), f'{v / 1e6:.2f} million', font(36, True), OFFW, 'lm')
d.line((x0, top - 20, x0, top + 260), fill=DIM, width=2)
save(im, 'p_byd_tesla.png', 'BYD 2,254,714 · Tesla 1,636,129 (Electrek, 2 Jan 2026)')

# "Database unavailable" dialog, the way an old desktop app showed it.
im = canvas(); d = ImageDraw.Draw(im)
bx = (W // 2 - 470, H // 2 - 190, W // 2 + 470, H // 2 + 190)
d.rectangle((bx[0] + 14, bx[1] + 14, bx[2] + 14, bx[3] + 14), fill='#05070b')
d.rectangle(bx, fill='#d4d0c8', outline='#ffffff', width=2)
d.rectangle((bx[0] + 4, bx[1] + 4, bx[2] - 4, bx[1] + 52), fill='#0a246a')
d.text((bx[0] + 20, bx[1] + 28), 'Damage Control', font=font(26, True), fill='white', anchor='lm')
cx, cy = bx[0] + 110, bx[1] + 175
d.polygon([(cx, cy - 55), (cx - 60, cy + 50), (cx + 60, cy + 50)], fill='#f2c200', outline='#000000')
d.text((cx, cy + 12), '!', font=font(62, True), fill='black', anchor='mm')
d.text((bx[0] + 210, bx[1] + 150), 'Database unavailable.', font=font(44, True), fill='black', anchor='lm')
d.text((bx[0] + 210, bx[1] + 205), 'The database server is not responding.', font=font(26), fill='#222222', anchor='lm')
ok = (W // 2 - 70, bx[3] - 85, W // 2 + 70, bx[3] - 30)
d.rectangle(ok, fill='#d4d0c8', outline='#000000', width=2); d.text(((ok[0] + ok[2]) // 2, (ok[1] + ok[3]) // 2), 'OK', font=font(28, True), fill='black', anchor='mm')
save(im, 'p_itch_dialog.png', 'reconstruction of the message Hipp describes (Debug with Lewis, 9:37)')

# A made-up feed post (no person, no brand); the image inside is the AI result from our own film.
im = canvas(); d = ImageDraw.Draw(im)
card = (W // 2 - 360, 30, W // 2 + 360, H - 30); d.rounded_rectangle(card, radius=18, fill='#ffffff')
d.ellipse((card[0] + 28, 52, card[0] + 92, 116), fill='#c7ccd6')
d.text((card[0] + 110, 70), 'AI-BIM Visionary', font=font(28, True), fill='#111111', anchor='lm')
d.text((card[0] + 110, 102), '2h', font=font(22), fill='#666666', anchor='lm')
d.text((card[0] + 30, 160), 'I built a whole building with ONE prompt.', font=font(28, True), fill='#111111', anchor='lm')
d.text((card[0] + 30, 200), 'Comment BIM and I’ll DM you the link.', font=font(26), fill='#111111', anchor='lm')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '48.5', '-i', '/home/red1/bim-compiler/build/film_vs_ai/cut/FilmVsAI_v0_silent_1920x1080_24fps.mp4',
                '-frames:v', '1', '-vf', 'crop=1707:960:106:0', '/tmp/feed_ai_frame.png'], check=True)
pic = cover(Image.open('/tmp/feed_ai_frame.png'), 660, 372); im.paste(pic, (card[0] + 30, 235))
d.text((card[0] + 30, 650), '♥ Like      Comment      ↻ Repost', font=font(26), fill='#555555', anchor='lm')
save(im, 'p_feed_post.png', 'made-up post; picture = AI result from our film "I vs AI" (t=48.5 s)')

# Three schools: three columns, a drawn sign in each.
im = canvas(); d = ImageDraw.Draw(im); cw = W // 3
cols = [('A', 'Ask the AI', 'every time', OFFW), ('B', 'AI writes code', 'that runs on a server', OFFW), ('C', 'AI writes code once', 'it runs in your browser', CORAL)]
for k, (ltr, t1, t2, col) in enumerate(cols):
    x = k * cw + cw // 2; d.rounded_rectangle((k * cw + 20, 30, (k + 1) * cw - 20, H - 30), radius=14, outline=col if k == 2 else DIM, width=3)
    text_c(d, (x, 100), ltr, font(80, True), col)
    if k == 0:   # a speech bubble per request
        for j in range(3): d.rounded_rectangle((x - 110 + j * 30, 190 + j * 70, x + 60 + j * 30, 245 + j * 70), radius=16, outline=GREY, width=3); text_c(d, (x - 25 + j * 30, 217 + j * 70), 'AI?', font(24, True), GREY)
    if k == 1:   # a server rack
        for j in range(4): d.rectangle((x - 90, 190 + j * 50, x + 90, 230 + j * 50), outline=GREY, width=3); d.ellipse((x + 55, 203 + j * 50, x + 69, 217 + j * 50), fill=GREY)
    if k == 2:   # a browser window holding one file
        d.rectangle((x - 140, 190, x + 140, 390), outline=CORAL, width=3); d.line((x - 140, 220, x + 140, 220), fill=CORAL, width=3)
        for j in range(3): d.ellipse((x - 128 + j * 22, 199, x - 116 + j * 22, 211), fill=CORAL)
        d.polygon([(x - 40, 250), (x + 20, 250), (x + 45, 275), (x + 45, 370), (x - 40, 370)], outline=OFFW, width=3); text_c(d, (x + 2, 330), '.db', font(26, True), OFFW)
    text_c(d, (x, 480), t1, font(34, True), OFFW); text_c(d, (x, 530), t2, font(28), GREY)
save(im, 'p_three_schools.png', '')

# The winter test: a small grid.
im = canvas(); d = ImageDraw.Draw(im)
rows = ['runs without the AI', 'runs without a server', 'runs without an install']
cells = [['✗', '✓', '✓'], ['✗', 'often ✗', '✓'], ['✗', 'often ✗', '✓']]
gx, gy, colw, rowh = 520, 150, 260, 150
for j, h in enumerate(['A', 'B', 'C']): text_c(d, (gx + j * colw + colw // 2, gy - 60), h, font(56, True), CORAL if j == 2 else OFFW)
for r, name in enumerate(rows):
    y = gy + r * rowh + rowh // 2; text_c(d, (60, y), name, font(36, True), OFFW, 'lm')
    d.line((40, gy + r * rowh, W - 40, gy + r * rowh), fill=DIM, width=2)
    for j, v in enumerate(cells[r]): text_c(d, (gx + j * colw + colw // 2, y), v, font(54 if len(v) == 1 else 36, True), CORAL if j == 2 else (GREY if '✗' in v else OFFW))
text_c(d, (W // 2, H - 40), 'A and B: general, not measured here  ·  C: BIM-OOTB, start-up and import with every outside request blocked (2 Oct 2026)', font(20), GREY)
save(im, 'p_winter_test.png', '')

# November 2026: two drops from a record, same unit (% below the record), labelled as reported.
im = canvas(); d = ImageDraw.Draw(im)
text_c(d, (60, 90), 'November 2026: how far below the record', font(34, True), GREY, 'lm')
bars = [('Nasdaq', 19.0, 'as much as 19% (intraday, Reuters 30 Nov)', GREY), ('Nvidia', 47.5, '47.5% below its October record close (21 Nov)', CORAL)]
x0, x1 = 230, W - 80
for k, (n, v, lab, c) in enumerate(bars):
    y = 190 + k * 210; w = (x1 - x0) * v / 60
    text_c(d, (x0 - 24, y + 45), n, font(40, True), OFFW, 'rm'); d.rounded_rectangle((x0, y, x0 + w, y + 90), radius=4, fill=c)
    text_c(d, (x0, y + 130), lab, font(28), OFFW, 'lm')
text_c(d, (W // 2, H - 60), 'a correction, not yet a winter', font(32, True), GREY)
save(im, 'p_nov2026.png', 'Reuters via Investing.com 30 Nov 2026 · Decrypt via Yahoo 21 Nov 2026')

# Our films collage + the repo page.
films = ['NL_Tab_Part2_Voice_Control_BIM-ERP_EN_2026-12-05', 'Command_Line_ERP_CH0_CLI_In_Action_EN_rc3', 'SQL_Doctor_CH0_EN_AFTER_2026-12-04_v1',
         'When_do_I_need_E-Invoice_CH0_EN_rc3', 'PDF_and_Excel_are_killer_apps_INTO_THE_ERP_FILM2_EN_rc2', 'Help_that_answers_ERP_EN_AFTER_2026-11-16_v4',
         'Immersive_Software_CH0_EN_AFTER_2026-11-15_v1', 'ERP_Talk_Desktop_EN_v4_2026-12-05', 'Post_Quantum_Security_Checked_CH0_EN_AFTER_2026-12-04_v2']
tiles = []
for f in films:
    p = os.path.expanduser(f'~/Videos/{f}.mp4'); o = f'/tmp/tile_{len(tiles)}.png'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '1.6', '-i', p, '-frames:v', '1', o], check=True); tiles.append(o)
im = canvas(); gh = contain(Image.open(D + 'github_bimootb.png').crop((0, 160, 1600, 1000)), 640, 700)
im.paste(gh, (20, (H - gh.height) // 2))
tw, th = 220, 124
for k, t in enumerate(tiles):
    r, c = divmod(k, 3); im.paste(cover(Image.open(t), tw, th), (690 + c * (tw + 8), 60 + r * (th + 70)))
d = ImageDraw.Draw(im); text_c(d, (690 + (3 * tw + 16) // 2, H - 70), 'free films and guides, MIT licence', font(28, True), OFFW)
save(im, 'p_repo_films.png', f'github page (headless Chrome, CPU) + {len(tiles)} film title frames')

# Opening quote card: YouTube's trust & safety chief on AI content farming (verified on the TechCrunch page, 20 Jul 2026).
im = canvas(); d = ImageDraw.Draw(im)
d.text((70, 40), '“', font=font(260, True), fill=CORAL)
q = ['…content farming, and that’s', 'the stuff that we don’t want', 'to have in YPP.']
for k, line in enumerate(q): d.text((150, 175 + k * 82), line, font=font(64, True), fill=OFFW)
d.text((150, 455), '— Matt Halprin, YouTube trust & safety, on monetization', font=font(30), fill=GREY)
d.line((150, 520, W - 150, 520), fill=DIM, width=2)
d.text((150, 575), '“We’ve heard from our viewers that that’s not something that they like.', font=font(30, True), fill=CORAL)
d.text((150, 620), 'They find it off-putting.”', font=font(30, True), fill=CORAL)
d.text((150, 690), 'via TechCrunch, Sarah Perez, 20 Jul 2026', font=font(26), fill=GREY)
save(im, 'p_youtube_quote.png', 'TechCrunch 2026-07-20, quotes checked in the page html')

# Cold-open card: red1's graphic (IGNITE post; figure = Kapwing, reported Jan-Feb 2026) beside YouTube's own words.
im = canvas(); g = contain(Image.open(D + 'ytdemonetize_ignite.jpg'), 600, 716); im.paste(g, (20, 20)); d = ImageDraw.Draw(im); x = 660
d.text((x - 10, 20), '“', font=font(170, True), fill=CORAL)
for k, line in enumerate(['…content farming,', 'and that’s the stuff', 'that we don’t want', 'to have in YPP.']):
    d.text((x, 180 + k * 64), line, font=font(50, True), fill=OFFW)
d.text((x, 450), '— Matt Halprin, YouTube trust & safety', font=font(26), fill=GREY)
d.text((x, 530), '“They find it off-putting.”', font=font(40, True), fill=CORAL)
d.text((x, 585), '— the same, on what viewers told YouTube', font=font(24), fill=GREY)
d.text((x, 660), 'via TechCrunch, 20 Jul 2026', font=font(24), fill=GREY)
save(im, 'p_youtube_comp.png', 'IGNITE graphic + Halprin quotes (TechCrunch, checked)')

# Europe's underdog: Mistral. Mensch photo (Slush, CC BY 4.0) + Mistral logo (Commons, PD) + the Bloomberg anchor still from red1's recording.
im = canvas(); d = ImageDraw.Draw(im)
m = contain(Image.open(D + 'mensch.jpg'), 440, 716); im.paste(m, (20, 20))
lg = Image.open(D + 'mistral_logo.png').convert('RGBA'); lg.thumbnail((380, 230), Image.LANCZOS)
panel = Image.new('RGB', (420, 250), '#f3eee8'); panel.paste(lg, ((420 - lg.width) // 2, (250 - lg.height) // 2), lg); im.paste(panel, (500, 20))
d.text((940, 70), 'Mistral AI', font=font(48, True), fill=OFFW); d.text((940, 130), 'Paris', font=font(32), fill=GREY)
d.text((940, 190), 'Arthur Mensch, CEO', font=font(28), fill=GREY)
b = cover(Image.open(D + 'bloomberg_westin_still.png'), 824, 464); im.paste(b, (500, 290))
d.text((520, 740), '', font=font(10), fill=GREY)
save(im, 'p_mistral.png', 'Mensch (Slush, CC BY 4.0) + Mistral logo (PD) + Bloomberg still')
