#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data Centre cabling": the privacy scan over EVERY frame of a finished film (checks.py reads one a second). ISSUE: "a private name, a file name, an element id, a list date or the name that must not
# appear flashed by between two of the frames that were read". Every frame is compared with the last one read; each picture that differs is read by OCR (a still stretch is one reading).
# usage: PRIVATE_SRC=<folder> python3 scan_all.py <work dir> <film.mp4>     READ §SCAN_ALL_VERDICT and §SCAN_ALL_CONTROL; the hits go to <work>/scan_all_hits_private.txt (never to the log).
import os, re, sys, glob, json, sqlite3, subprocess, tempfile, datetime
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFont
W, F = sys.argv[1], sys.argv[2]; H = os.path.dirname(os.path.abspath(__file__)); os.environ['OMP_THREAD_LIMIT'] = '1'
src = open(H + '/checks.py').read(); exec(src[src.index("SRC = os.environ.get('PRIVATE_SRC'"):src.index("plan = json.load(open(W + '/compose_plan.json'))")])   # the names, the allowed words and scan(): the film's own check, unchanged
FORM = re.compile(r'[a-z0-9_]\.db\b|datacentre|\bcable_\d+|\b(?=[A-Za-z_$]*\d)[0-9A-Za-z_$]{8,}(\.\.\.|…)|/home/|\bhonest', re.I); OUT_ = re.compile(r'syaf|fiee|malaysia', re.I)
ld = set()
for r in sqlite3.connect('file:%s/model/DataCentre.db?mode=ro' % W, uri=True).execute('SELECT start, finish FROM cable_steps'):
    for d_ in r:
        m_ = re.match(r'(\d{4})-(\d\d)-(\d\d)', str(d_ or ''))
        if m_: ld |= {m_[0], f'{m_[2]}/{m_[3]}/{m_[1]}', f'{m_[3]}/{m_[2]}/{m_[1]}'}
def judge(t): return [('name', h) for h in scan(t)] + [('form', m[0]) for m in FORM.finditer(t)] + [('left-out', m[0]) for m in OUT_.finditer(t)] + [('list date', d) for d in ld if d in t]
T = tempfile.mkdtemp(dir=W); p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', F, '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE); total = 0; kept = []; last = None
while True:
    b = p.stdout.read(1920 * 1080)
    if len(b) < 1920 * 1080: break
    a = np.frombuffer(b, np.uint8).reshape(1080, 1920); s = a[::4, ::4].astype(np.int16); total += 1
    if last is not None:
        d = np.abs(s - last)[:270, :480]
        if d.reshape(27, 10, 48, 10).mean(axis=(1, 3)).max() < 9: continue   # no 40x40 px square of the picture changed enough to hold new letters
    last = s; f = '%s/%05d.png' % (T, total - 1); Image.fromarray(a).save(f, compress_level=1); kept.append(f)
def read(f):
    t = subprocess.run(['tesseract', f, '-', '--psm', '11'], capture_output=True, text=True).stdout; os.remove(f); return t
txt = list(ThreadPoolExecutor(4).map(read, kept)); hits = [(int(os.path.basename(f)[:5]) / 24, k, h) for f, t in zip(kept, txt) for k, h in judge(t)]
open(W + '/scan_all_hits_private.txt', 'w').write('\n'.join('%.2f %s %s' % x for x in hits))
print('§SCAN_ALL_VERDICT %s film=%s frames=%d pictures_read=%d private_names=%d list_dates=%d hits=%d by_kind=%s' % ('INCONCLUSIVE' if len(PRIV) < 1000 or not kept or not ld else 'PASS' if not hits else 'FAIL', os.path.basename(os.path.dirname(F)), total, len(kept), len(PRIV), len(ld), len(hits), json.dumps({k: sum(1 for x in hits if x[1] == k) for _, k, _ in hits})))
# the control: a private name and the left-out name drawn onto a real picture of this film must be found by the same reading
plant = next(p_ for p_ in sorted(PRIV) if len(p_.split()) == 1 and re.search(r'\d', p_) and p_ not in ALLOW and len(p_) >= 5)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '20', '-i', F, '-frames:v', '1', T + '/c.png'], check=True); im = Image.open(T + '/c.png').convert('RGB'); d = ImageDraw.Draw(im); f_ = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 34)
d.rectangle([500, 500, 1500, 620], fill=(0, 0, 0)); d.text((520, 510), plant, font=f_, fill=(255, 255, 255)); d.text((520, 565), 'Syafiee MR', font=f_, fill=(255, 255, 255)); im.save(T + '/c.png')
got = {k for k, _ in judge(read(T + '/c.png'))}; print('§SCAN_ALL_CONTROL %s planted_private_name_found=%s planted_left_out_name_found=%s' % ('PASS' if {'name', 'left-out'} <= got else 'FAIL', 'name' in got, 'left-out' in got))
os.rmdir(T)
