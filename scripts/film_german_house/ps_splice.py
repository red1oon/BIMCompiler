# ⚠ DO NOT REMOVE — POSTSCRIPT v2 (prompts/FILM_GERMAN_HOUSE.md §PS v2): splice = v1's opening card (the owner's spoken line) + the 4 Viewer takes (ps_fly.js, 5 s
# each, the house's public name stamped on) + v1's not-converting part and credits, cut at v1's own §TRAIN_SLOT times. Owner: "Just splice together".
# usage: python3 ps_splice.py <work dir> <v1.mp4> <v1 train.log> <out.mp4> ; read the §SPLICE lines.
import sys, os, re, glob, subprocess, json
from PIL import Image, ImageDraw, ImageFont
W, V1, TL, OUT = sys.argv[1:5]; T = os.path.join(W, 'ps_splice'); os.makedirs(T, exist_ok=True)
slots = {int(m.group(1)): (float(m.group(2)), float(m.group(3))) for m in re.finditer(r'§TRAIN_SLOT (\d+) play=([\d.]+)-([\d.]+)', open(TL).read())}
def run(c): r = subprocess.run(c, capture_output=True, text=True); assert r.returncode == 0, r.stderr[-800:]
dur = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
ENC = ['-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', '24', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2']
parts = []
a = os.path.join(T, 'a_open.mp4'); OPEN = os.path.join(W, 'ps_open.mp4')   # the opening card rendered ALONE (train.py on card 0 only): v1's next card no longer peeks in
run(['ffmpeg', '-v', 'error', '-y', '-i', OPEN] + ENC + [a]); parts.append(a); print(f'§SPLICE open {OPEN} dur={dur(a):.2f}s (card 0 alone, the spoken line)')
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 46)
for h, name in [('compact-42', 'Compact 42'), ('compact-45', 'Compact 45'), ('ambience-bungalows-110-v2', 'Ambience 110 V2'), ('compact-60', 'Compact 60')]:
    fr = sorted(glob.glob(os.path.join(W, 'ps', h, 'fly', '*.jpg'))); d = os.path.join(T, h); os.makedirs(d, exist_ok=True)
    for k, f in enumerate(fr):
        im = Image.open(f).convert('RGB'); dr = ImageDraw.Draw(im, 'RGBA'); b = dr.textbbox((960, 50), name, font=F, anchor='mt')
        dr.rounded_rectangle([b[0] - 18, b[1] - 10, b[2] + 18, b[3] + 12], 10, fill=(11, 15, 23, 200)); dr.text((960, 50), name, font=F, fill=(255, 107, 120), anchor='mt'); im.save(os.path.join(d, f'{k:03d}.png'))
    o = os.path.join(T, f'b_{h}.mp4'); run(['ffmpeg', '-v', 'error', '-y', '-framerate', '24', '-i', os.path.join(d, '%03d.png'), '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-shortest'] + ENC + [o]); parts.append(o)
    print(f'§SPLICE take {name} frames={len(fr)} dur={dur(o):.2f}s')
s6 = slots[6][0] - 0.8; c = os.path.join(T, 'c_rest.mp4'); run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{s6:.3f}', '-i', V1] + ENC + [c]); parts.append(c)
print(f'§SPLICE rest {s6:.2f}s-end from v1 (cards 6-9: blocked, stopped, credits) dur={dur(c):.2f}s')
lst = os.path.join(T, 'list.txt'); open(lst, 'w').write(''.join(f"file '{p}'\n" for p in parts))
run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', '-movflags', '+faststart', OUT])
print(f'§SPLICE_DONE {OUT} dur={dur(OUT):.2f}s parts={len(parts)} sum={sum(dur(p) for p in parts):.2f}s')
