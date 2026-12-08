# ⚠ DO NOT REMOVE — PDF2BIM_VECTOR_PROBE.md §57 / §64: shared raster helpers of the Hartl Haus catalogue reader (one implementation, used by hartl_rosetta.py and hartl_footprint.py).
# §77: normalize() shrinks to the band's top, not to its middle. Moved unchanged from hartl_rosetta.py (§64.3 W-S64c: the default run must equal r5). Read the log after every run.
import os, subprocess, tempfile
import numpy as np
from PIL import Image
from collections import deque
import sys

WALL_CUT, ZOOM = 140, 4

def ocr(img, psm='11', cut=WALL_CUT):
    """tesseract tsv on an upscaled copy, thresholded at `cut` (None = the grey page): [(text, x0, y0, x1, y1) in the copy's px / ZOOM]"""
    big = img.resize((img.width * ZOOM, img.height * ZOOM), Image.LANCZOS)
    if cut: big = big.point(lambda v: 0 if v < cut else 255)
    fd, p = tempfile.mkstemp(suffix='.png'); os.close(fd); big.save(p)
    r = subprocess.run(['tesseract', p, '-', '--psm', psm, 'tsv'], capture_output=True, text=True); os.remove(p)
    out = []
    for ln in r.stdout.splitlines()[1:]:
        f = ln.split('\t')
        if len(f) == 12 and f[11].strip() and float(f[10]) > 30:
            x, y, w, h = (int(f[i]) / ZOOM for i in (6, 7, 8, 9)); out.append((f[11].strip(), x, y, x + w, y + h))
    return out

def morph(M, k, axis, op):
    """1-D dilation / erosion of a bool mask with a line of k px along axis (0 = vertical, 1 = horizontal), numpy only"""
    R = M.copy(); r = k // 2
    for s in range(-r, k - r):
        if s == 0: continue
        S = np.roll(M, s, axis=axis)
        if s > 0: (S.__setitem__((slice(0, s),) if axis == 0 else (slice(None), slice(0, s)), op == 'erode'))
        else: (S.__setitem__((slice(s, None),) if axis == 0 else (slice(None), slice(s, None)), op == 'erode'))
        R = (R | S) if op == 'dilate' else (R & S)
    return R
def opening3(M): return morph(morph(morph(morph(M, 3, 0, 'erode'), 3, 1, 'erode'), 3, 0, 'dilate'), 3, 1, 'dilate')
def close_line(M, k, axis): return morph(morph(M, k, axis, 'dilate'), k, axis, 'erode')

def components(M):
    H, W = M.shape; lab = np.zeros((H, W), np.int32); n = 0; info = []
    for y in range(H):
        for x in np.where(M[y] & (lab[y] == 0))[0]:
            if lab[y, x]: continue
            n += 1; q = deque([(y, x)]); lab[y, x] = n; cnt = 0; edge = False; y0 = y1 = y; x0 = x1 = x
            while q:
                cy, cx = q.popleft(); cnt += 1; y0 = min(y0, cy); y1 = max(y1, cy); x0 = min(x0, cx); x1 = max(x1, cx)
                for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    yy, xx = cy + dy, cx + dx
                    if 0 <= yy < H and 0 <= xx < W:
                        if M[yy, xx] and not lab[yy, xx]: lab[yy, xx] = n; q.append((yy, xx))
                    else: edge = True
            info.append(dict(n=n, px=cnt, edge=edge, box=(x0, y0, x1, y1)))
    return lab, info

def runlen(M, axis):
    """per pixel: length of the run of M through it along axis"""
    A = M if axis == 0 else M.T; R = np.zeros(A.shape, int)
    for j in range(A.shape[1]):
        col = A[:, j].astype(np.int8); d = np.diff(np.concatenate(([0], col, [0]))); st = np.where(d == 1)[0]; en = np.where(d == -1)[0]
        for a_, b_ in zip(st, en): R[a_:b_, j] = b_ - a_
    return R if axis == 0 else R.T

def house_walls(g, cut=WALL_CUT):
    """the wall mask (dark ink, strokes thinner than 3 px removed) and the house = every wall piece of at least 3 % of the wall ink (windows split the outer
    walls into pieces; posts, arrows, symbols are small) -> (walls, lab, info, big_c, hw, outer bbox)"""
    walls = opening3(g < cut)
    lab, info = components(walls)
    if not info: return walls, lab, info, [], None, None
    tot = sum(c['px'] for c in info); big_c = [c for c in info if c['px'] >= 0.03 * tot]
    X0 = min(c['box'][0] for c in big_c); Y0 = min(c['box'][1] for c in big_c); X1 = max(c['box'][2] for c in big_c); Y1 = max(c['box'][3] for c in big_c)
    hw = np.isin(lab, [c['n'] for c in big_c])
    return walls, lab, info, big_c, hw, (X0, Y0, X1, Y1)

def silhouette(hw):
    """§57.2: the house wall pieces closed (9 px both ways) and every enclosed hole filled"""
    hwc = close_line(close_line(hw, 9, 0), 9, 1); olab, oinfo = components(~hwc); sil = hwc.copy()
    for c in oinfo:
        if not c['edge']: sil[olab == c['n']] = True
    return sil

def wall_thickness_px(hw):
    """median over the house's wall ink of min(horizontal run, vertical run) = the drawn wall thickness in px (§57.2)"""
    hr_, vr_ = runlen(hw, 1), runlen(hw, 0); thick = np.minimum(hr_, vr_)[hw]
    return float(np.median(thick)) if len(thick) else 0.0

def bridge_gaps(M, tmax, gmax, ink=None):
    """§57 opening bridge (was hartl_rosetta.bridge), limits as arguments: a gap in ONE wall line is closed when
    both ends lie in a wall band thinner than tmax across the line and the gap is <= gmax, or (ink given) the gap is drawn as glazing: >= 90 % of its pixels are ink"""
    out = M.copy(); vr = runlen(M, 0); hr = runlen(M, 1); nb = 0
    for y in range(M.shape[0]):
        xs = np.where(M[y])[0]
        for a_, b_ in zip(xs[:-1], xs[1:]):
            if 1 < b_ - a_ and vr[y, a_] <= tmax and vr[y, b_] <= tmax and (b_ - a_ <= gmax or (ink is not None and ink[y, a_:b_].mean() >= 0.9)): out[y, a_:b_] = True; nb += 1
    for x in range(M.shape[1]):
        ys = np.where(M[:, x])[0]
        for a_, b_ in zip(ys[:-1], ys[1:]):
            if 1 < b_ - a_ and hr[a_, x] <= tmax and hr[b_, x] <= tmax and (b_ - a_ <= gmax or (ink is not None and ink[a_:b_, x].mean() >= 0.9)): out[a_:b_, x] = True; nb += 1
    return out, nb

def load_plan(path, style):
    """§68: -> (page for OCR, wall grey page, house_walls result, wall px, note). A style that states `wall_ink` has its walls drawn in a colour: only the dark ink of that
    colour builds the wall mask (black furniture strokes never become wall ends); OCR reads the unfiltered page. Without the field this is normalize() unchanged."""
    ink = style.get('wall_ink')
    if not ink:
        return normalize(Image.open(path).convert('L'))
    rgb = Image.open(path).convert('RGB'); a = np.asarray(rgb).astype(int); grey = rgb.convert('L'); g0 = np.asarray(grey)
    keep = (a[..., 2] - a[..., 0]) >= ink['blue_minus_red_min']
    walls_page = Image.fromarray(np.where(keep, g0, 255).astype(np.uint8))
    wimg, g, r, t, note = normalize(walls_page)
    page = grey if grey.size == wimg.size else grey.resize(wimg.size, Image.LANCZOS)
    return page, g, r, t, note + [f"wall ink: blue - red >= {ink['blue_minus_red_min']}"]

def normalize(img, band=(3, 31), target=16, cap=3300, cheap=1600):
    """§65.1 resolution rule, generic (not a style entry): the raster rules were measured on Hartl plans (width <= 3230 px, wall 3..31 px, median 16).
    A plan wider than cap is first reduced to `cheap` px wide (a full-res BFS over 40+ Mpx is not affordable); then, when its measured wall thickness lies
    outside `band`, it is resampled so the wall is `target` px when below the band and the band's top when above it (§77: the §76 blind test, a shrink to 16 px lost
    thin interior walls). A plan inside both limits is returned UNCHANGED (Hartl stays byte-identical).
    -> (img, g, house_walls result, wall px, note)"""
    note = []
    if img.width > cap:
        w0 = img.width; img = img.resize((cheap, round(img.height * cheap / img.width)), Image.LANCZOS); note.append(f'cap {w0}->{cheap} px wide')
    g = np.asarray(img).astype(int); r = house_walls(g); t = wall_thickness_px(r[4]) if r[4] is not None else 0.0
    if t and not band[0] <= t <= band[1]:
        f = (band[1] if t > band[1] else target) / t; w0 = img.width   # §77: above the band shrink to its top (the least change), below it grow to target
        img = img.resize((max(1, round(img.width * f)), max(1, round(img.height * f))), Image.LANCZOS); note.append(f'wall {t:.1f} px outside {band} -> x{f:.3f} ({w0}->{img.width} px wide)')
        g = np.asarray(img).astype(int); r = house_walls(g); t = wall_thickness_px(r[4]) if r[4] is not None else 0.0
    return img, g, r, t, note
