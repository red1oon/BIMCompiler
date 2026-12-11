# Implementing PDF2BIM_VECTOR_PROBE.md §43.3 (moved here by §83: one owner) — the room mask of a scanned plan: its §43.2 walls rasterised over the
# body, door gaps closed (two collinear pieces of one thickness, a gap no wider than the widest measured exterior opening), the free space flooded.
# Used by raster_rooms.py (W-S10, the eye-read stamps witness) and raster_room_rings.py (§83, the product's rooms). Logs exactly what raster_rooms.py logged.
import os, json
from collections import deque
import numpy as np


def body(work):
    """-> dict(C, WA, KH, KV, X0, Y0, Wpx, Hpx, TOL) of a plan work dir (chains.json + walls_all.json)"""
    C = json.load(open(os.path.join(work, 'chains.json')))
    WA = json.load(open(os.path.join(work, 'walls_all.json')))['walls']
    KH, KV = C['scale_px_per_m']['H'], C['scale_px_per_m']['V']
    gh = max([c for c in C['chains'] if c['verdict'] == 'GREEN' and c['dir'] == 'H'], key=lambda c: len(c['segs']))
    gv = max([c for c in C['chains'] if c['verdict'] == 'GREEN' and c['dir'] == 'V'], key=lambda c: len(c['segs']))
    X0, X1 = gh['ticks_x'][0], gh['ticks_x'][-1]; Y0, Y1 = gv['ticks_y'][0], gv['ticks_y'][-1]
    F = C.get('dpi', 200) / 200.0
    return dict(C=C, WA=WA, KH=KH, KV=KV, X0=X0, Y0=Y0, Wpx=X1 - X0 + 1, Hpx=Y1 - Y0 + 1, TOL=max(1, int(round(3 * F))))


def mask(B, log, curtain=None):
    """-> (wall mask over the body px, R = [dict(w, r)]): the walls, the body edge, the door gaps closed (each logged as raster_rooms.py did).
    curtain = [dict(x0, x1, y0, y1) body mm] (§85, the rooms only): glazed walls the emit writes (notch.json curtain), drawn into the mask AFTER the gap
    closing, so a glazed corner closes its rooms and the door-gap pass (and raster_rooms.py, which passes none) is unchanged."""
    WA, KH, KV, Wpx, Hpx, TOL = B['WA'], B['KH'], B['KV'], B['Wpx'], B['Hpx'], B['TOL']

    def px(w):  # mm -> body px rectangle (inclusive)
        return (int(round(w['x0'] / 1000 * KH)), int(round(w['x1'] / 1000 * KH)),
                int(round(w['y0'] / 1000 * KV)), int(round(w['y1'] / 1000 * KV)))

    wall = np.zeros((Hpx, Wpx), bool)
    R = [dict(w=w, r=px(w)) for w in WA]
    for q in R:
        x0, x1, y0, y1 = q['r']
        wall[max(0, y0):min(Hpx, y1 + 1), max(0, x0):min(Wpx, x1 + 1)] = True
    # the body edge is the outer face of the exterior ring: everything outside is not a room
    wall[0, :] = wall[-1, :] = True; wall[:, 0] = wall[:, -1] = True

    # close door gaps: two pieces, same axis + thickness, bands aligned (faces within 3 px), gap along the axis
    gaps = []
    for i in range(len(R)):
        for j in range(len(R)):
            a, b = R[i], R[j]
            if i == j or a['w']['axis'] != b['w']['axis'] or a['w']['thk_chain_m'] != b['w']['thk_chain_m']: continue
            ax0, ax1, ay0, ay1 = a['r']; bx0, bx1, by0, by1 = b['r']
            if a['w']['axis'] == 'H':
                if abs(ay0 - by0) > TOL or abs(ay1 - by1) > TOL or not (ax1 < bx0): continue
                between = [q for q in R if q is not a and q is not b and q['w']['axis'] == 'H' and abs(q['r'][2] - ay0) <= TOL
                           and q['r'][0] < bx0 and q['r'][1] > ax1]
                if between: continue
                gaps.append(('H', a['w']['thk_chain_m'], (bx0 - ax1) / KH, (ax1, bx0, min(ay0, by0), max(ay1, by1))))
            else:
                if abs(ax0 - bx0) > TOL or abs(ax1 - bx1) > TOL or not (ay1 < by0): continue
                between = [q for q in R if q is not a and q is not b and q['w']['axis'] == 'V' and abs(q['r'][0] - ax0) <= TOL
                           and q['r'][2] < by0 and q['r'][3] > ay1]
                if between: continue
                gaps.append(('V', a['w']['thk_chain_m'], (by0 - ay1) / KV, (min(ax0, bx0), max(ax1, bx1), ay1, by0)))
    # opening evidence on this sheet = widths of the gaps in the EXTERIOR ring (measured openings, §43.1)
    ext_t = max(w['thk_chain_m'] for w in WA)
    OPEN_MAX = max(g[2] for g in gaps if g[1] == ext_t)
    log(f"§RASTER_ROOMS_OPENMAX widest_exterior_opening_m={OPEN_MAX:.2f} (gaps wider than this are not closed)")
    gaps.sort(key=lambda g: g[2]); nclosed = 0
    for o, t, wm, (p0, p1, q0, q1) in gaps:
        where = (f"x={p0/KH*1000:.0f}..{p1/KH*1000:.0f} y={q0/KV*1000:.0f}..{q1/KV*1000:.0f}" if o == 'H'
                 else f"x={p0/KH*1000:.0f}..{p1/KH*1000:.0f} y={q0/KV*1000:.0f}..{q1/KV*1000:.0f}")
        if wm > OPEN_MAX + 1e-9:
            log(f"§RASTER_ROOMS_GAP_SKIP {o} thk={t} width={wm:.2f}m at {where} (wider than any measured opening)"); continue
        if o == 'H': wall[max(0, q0):q1 + 1, p0:p1 + 1] = True
        else: wall[q0:q1 + 1, max(0, p0):p1 + 1] = True
        nclosed += 1
        log(f"§RASTER_ROOMS_GAP {o} thk={t} width={wm:.2f}m at {where}")
    log(f"§RASTER_ROOMS_GAPS closed={nclosed} of {len(gaps)}")
    for c_ in (curtain or []):
        wall[max(0, int(round(c_['y0'] / 1000 * KV))):int(round(c_['y1'] / 1000 * KV)) + 1, max(0, int(round(c_['x0'] / 1000 * KH))):int(round(c_['x1'] / 1000 * KH)) + 1] = True
        log(f"§RASTER_ROOMS85_CURTAIN x={c_['x0']:.0f}..{c_['x1']:.0f} y={c_['y0']:.0f}..{c_['y1']:.0f} (a glazed wall closes the rooms)")
    return wall, R


def flood(m, B):
    """free space of a wall mask, 4-connectivity -> (label array, [dict(n, area m2, per m, bbox_mm, fill)])"""
    Hpx, Wpx, KH, KV = B['Hpx'], B['Wpx'], B['KH'], B['KV']
    lab = np.zeros((Hpx, Wpx), np.int32); comps = []
    for y in range(Hpx):
        for x in range(Wpx):
            if m[y, x] or lab[y, x]: continue
            n = len(comps) + 1; q = deque([(y, x)]); lab[y, x] = n; cnt = 0; ex = ey = 0
            while q:
                cy, cx = q.popleft(); cnt += 1
                for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    yy, xx = cy + dy, cx + dx
                    if 0 <= yy < Hpx and 0 <= xx < Wpx:
                        if m[yy, xx]:
                            if dx: ex += 1
                            else: ey += 1
                        elif not lab[yy, xx]:
                            lab[yy, xx] = n; q.append((yy, xx))
            comps.append(dict(n=n, area=cnt / (KH * KV), per=ex / KV + ey / KH))
    for c in comps:
        ys, xs = np.where(lab == c['n'])
        c['bbox_mm'] = (round(xs.min() / KH * 1000), round(ys.min() / KV * 1000), round((xs.max() + 1) / KH * 1000), round((ys.max() + 1) / KV * 1000))
        c['fill'] = len(xs) / ((xs.max() - xs.min() + 1) * (ys.max() - ys.min() + 1))
    return lab, comps
