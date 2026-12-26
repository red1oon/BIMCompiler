#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — THE CLOSER of every film (owner 2026-12-26: "make that as the repeating closer for future reuse"; FILM_NARRATION.md HOUSE STYLE — THE CLOSER): revolving collage -> collapse into the landing page's own matrix -> a big pointer clicks its centre -> fade to the last card.
# ISSUE it answers: does the collage end INSIDE the matrix, and does the pointer hit the centre icon? Read the § lines; the exit code is not evidence. Pictures only: tension.py adds the sound. CPU only.
# usage: python3 closer.py <kit dir: tiles/*.png (16:9, 8 or more), round01.jpg, icons.png (the real page, vortex hidden); kept in ~/.local/share/film_narration/closer> <last card.png | -> <out.mp4> [height, default 1080] [seconds the card stays, default 5]
import sys, os, glob, math, subprocess
from PIL import Image, ImageDraw, ImageChops, ImageFont
D, CARD, OUT = sys.argv[1:4]; H = int(sys.argv[4]) if len(sys.argv) > 4 else 1080; W = H * 16 // 9; FPS = 24; CX, CY = W / 2, H / 2; BG = (0, 0, 0)
if os.path.exists(OUT): sys.exit('§END_FAIL the output exists: ' + OUT)
T = [Image.open(p).convert('RGB') for p in sorted(glob.glob(D + '/tiles/*.png'))]; N = len(T)
if N < 8: sys.exit('§END_FAIL tiles=%d (needs 8 or more)' % N)
TW = int(W * .27); SM = [t.resize((TW, TW * 9 // 16), Image.LANCZOS) for t in T]
VS = int(min(1.5 * W, 1600 * H / 1080)); VOR = Image.open(D + '/round01.jpg').convert('RGB').resize((VS, VS), Image.LANCZOS); ICO = Image.open(D + '/icons.png').convert('RGB').resize((W, H), Image.LANCZOS)
SPIN, FALL, REST, POINT, FADE, LAST = 4.5, 2.0, 1.0, 1.4, 1.0, float(sys.argv[5]) if len(sys.argv) > 5 else 5.0
ease = lambda u: (lambda v: v * v * (3 - 2 * v))(min(1, max(0, u)))
def matrix(t, a):
    im = Image.new('RGB', (W, H), BG); r = VOR.rotate(-t * 360 / 48, Image.BICUBIC); im.paste(r, (int(CX - VS / 2), int(CY - VS / 2))); im = ImageChops.lighter(im, ICO); return Image.blend(Image.new('RGB', (W, H), BG), im, a) if a < 1 else im
def collage(im, t, fall):
    """two rings of tiles on tilted circles, far ones smaller and darker, drawn back to front; fall 0..1 pulls every tile to the centre while it turns faster"""
    k = 1 - ease(fall); out = []; ang = t * 0.9 + 5.0 * fall ** 2; far = 0.0
    for i in range(N):
        ring = i % 2; a = ang * (1 if ring else -1) + 2 * math.pi * (i // 2) / math.ceil(N / 2) + ring * .35; z = math.sin(a); rx, ry = (W * .40, H * .17) if ring else (W * .33, H * .12); oy = (H * .19 if ring else -H * .19)
        x, y = CX + math.cos(a) * rx * k, CY + (z * ry + oy) * k; s = (.62 + .38 * (z + 1) / 2) * (.03 + .97 * k); out.append((z, i, x, y, s)); far = max(far, math.hypot(x - CX, y - CY) + TW * s / 2)
    for z, i, x, y, s in sorted(out):
        w, h = max(2, int(TW * s)), max(2, int(TW * s * 9 / 16)); q = SM[i].resize((w, h), Image.BILINEAR); q = Image.blend(Image.new('RGB', q.size, BG), q, .45 + .55 * (z + 1) / 2); d = ImageDraw.Draw(q); d.rectangle([0, 0, w - 1, h - 1], outline=(95, 250, 203)); im.paste(q, (int(x - w / 2), int(y - h / 2)))
    return far
def pointer(im, x, y, s):
    d = ImageDraw.Draw(im); p = [(0, 0), (0, 25), (6, 19), (11, 29), (15, 27), (10, 17), (18, 17)]; d.polygon([(x + a * s, y + b * s) for a, b in p], fill=(255, 255, 255), outline=(0, 0, 0), width=max(2, int(s / 2)))
if CARD == '-':
    last = Image.new('RGB', (W, H), (11, 15, 23)); d = ImageDraw.Draw(last); f = lambda n: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', n * H // 1080)
    d.text((CX, H * .42), 'the prior art and credits card', font=f(64), fill=(243, 238, 232), anchor='mm'); d.text((CX, H * .53), 'placeholder in this test', font=f(34), fill=(255, 107, 120), anchor='mm')
else: last = Image.open(CARD).convert('RGB').resize((W, H), Image.LANCZOS)
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '%dx%d' % (W, H), '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
t2 = SPIN; t3 = t2 + FALL; t4 = t3 + REST; t5 = t4 + POINT; t6 = t5 + FADE; TOT = t6 + LAST; n = int(TOT * FPS); reach = None; tip = None
for i in range(n):
    t = i / FPS
    if t < t3:
        fall = max(0, (t - t2) / FALL); im = matrix(t, .25 + .75 * ease(fall)) if t > .6 else Image.blend(Image.new('RGB', (W, H), BG), matrix(t, .25), t / .6)
        if fall < .98: reach = collage(im, t, fall)
    elif t < t6:
        im = matrix(t, 1)
        if t >= t4:
            u = ease((t - t4) / (POINT - .35)); s = 7 * H / 1080; x, y = W * .93 + (CX - W * .93) * u, H * .95 + (CY - H * .95) * u; press = t > t5 - .3
            if press: r = (t - t5 + .3) * H * .5; ImageDraw.Draw(im).ellipse([CX - r, CY - r, CX + r, CY + r], outline=(95, 250, 203), width=max(2, H // 200))
            pointer(im, x, y, s * (.86 if press else 1)); tip = (x, y)
        if t >= t5: im = Image.blend(im, last, ease((t - t5) / FADE))
    else: im = last
    ff.stdin.write(im.tobytes())
ff.stdin.close(); ff.wait(); off = math.hypot(tip[0] - CX, tip[1] - CY)
print('§END_COLLAGE tiles=%d last_reach_px=%.0f hole_radius_px=%.0f %s' % (N, reach, H * .213, 'PASS' if reach <= H * .213 else 'FAIL'))
print('§END_POINTER tip_to_centre_px=%.1f icon_radius_px=%.0f %s' % (off, 37 * H / 1080, 'PASS' if off < 37 * H / 1080 else 'FAIL')); print('§END_DONE frames=%d secs=%.2f ffmpeg_exit=%d' % (n, TOT, ff.returncode))
