# Implementing PDF2BIM_VECTOR_PROBE.md §82.1 (b1) — window heights MEASURED on the scanned elevations (ANSICHT SUD / NORD / OST / WEST),
# not the registry's window.height. Witness: W-S82b1 (§RASTER_ELEV_WIN lines; raster_emit.py §RASTER_EMIT_WINDOW_HEIGHT).
# Rule (the same kind of box measure as the gable window, §59.5): a window on an elevation = a rectangle of the DARK ink (frames are drawn darker
# than the wall outline); its outer edges = the opening. The scale is the elevation's OWN: the plan's READ window widths against the rectangles'
# widths (a single x-map per view, fitted on the upper storey's windows), so a height is datum-free: rows / k. The vertical datum (for a sill)
# is the upper storey's READ sill (BRH label) at its matched windows; the ground storey's floor = that + the section's READ storey level.
# Falsifiers, all logged: a window whose measured width disagrees with its plan width by > 1.5 px is NOT used (FINDING); the views' scales must
# agree (spread logged); a plan window with no rectangle on its face is LISTED (NOT-VISIBLE), never guessed.
import os, json
from collections import deque
import numpy as np
from PIL import Image

VIEW = {'S': 'ANSICHT SUD', 'N': 'ANSICHT NORD', 'E': 'ANSICHT OST', 'W': 'ANSICHT WEST'}
DARK = 120      # frame ink: '#' rows of the window outlines measured 2026-12-09 are < 120; the wall outline is lighter (120..otsu)
MINS, MAXS = 12, 150   # a rectangle side in px (a 0.5 m window at ~25 px/m = 13 px; a 3 m window = 77 px)
TOLX = 3        # px: matching an edge to its predicted position
TOLW = 1.5      # px: the width check (W-S82b1 falsifier)
TPL = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'types', 'german_werkplan_efh.json')))
SERIES_MOD, SERIES_JNT = TPL['opening_series']['module_mm'], TPL['opening_series']['joint_mm']   # DIN 4172 x*125 + 10, the series the widths use (§43.16)

def _runs(v, gap=2, minlen=MINS):   # dark runs along a line, small breaks (scan dropout) closed
    out = []; s = None; last = None
    for i in np.where(v)[0]:
        if s is None: s = last = i
        elif i - last <= gap + 1: last = i
        else:
            if last - s + 1 >= minlen: out.append((s, last))
            s = last = i
    if s is not None and last - s + 1 >= minlen: out.append((s, last))
    return out

def rectangles(d):
    """Maximal closed rectangles of dark lines: a top and a bottom horizontal run of the same span joined by dark columns at both ends."""
    H = [(r, a, b) for r in range(d.shape[0]) for a, b in _runs(d[r])]
    cand = []
    for i, (r0, a0, b0) in enumerate(H):
        for r1, a1, b1 in H[i + 1:]:
            if r1 - r0 < MINS: continue
            if r1 - r0 > MAXS: break
            if abs(a0 - a1) > 2 or abs(b0 - b1) > 2: continue
            xa, xb = min(a0, a1), max(b0, b1)
            if xb - xa + 1 > MAXS: continue
            def cov(x): return max(d[r0:r1 + 1, max(0, x + dx)].mean() for dx in (-1, 0, 1))
            if cov(xa) >= 0.8 and cov(xb) >= 0.8: cand.append((xa, r0, xb, r1))
    cand = sorted(set(cand), key=lambda c: -(c[2] - c[0]) * (c[3] - c[1]))
    keep = []
    for c in cand:   # drop a rectangle inside a kept one (a pane inside its window), and near-duplicates (the inner frame line)
        if any(c[0] >= k[0] - 1 and c[1] >= k[1] - 1 and c[2] <= k[2] + 1 and c[3] <= k[3] + 1 for k in keep): continue
        keep.append(c)
    return keep

def edges(ink, x0, y0, x1, y1):
    """Stroke-centre edges of a window box given its outer ink boundary (x0, y0, x1, y1, right / bottom exclusive): the plan's widths are
    jamb stroke centre to centre (§43.16), so the elevation is measured the same way, both axes. Each side: from the outer boundary inward,
    the run of lines inked over >= 50 % of the box's other extent; its centre."""
    def side(fr):   # fr: fractions from the outer boundary inward
        i = 0
        while i < len(fr) and fr[i] < 0.5: i += 1
        j = i
        while j < len(fr) and fr[j] >= 0.5: j += 1
        return (i + j) / 2 if j > i else 0.5
    cols = lambda c: ink[y0:y1, c].mean() if 0 <= c < ink.shape[1] else 0
    rows = lambda r: ink[r, x0:x1].mean() if 0 <= r < ink.shape[0] else 0
    D = 5
    return (x0 + side([cols(x0 + i) for i in range(D)]), y0 + side([rows(y0 + i) for i in range(D)]),
            x1 - side([cols(x1 - 1 - i) for i in range(D)]), y1 - side([rows(y1 - 1 - i) for i in range(D)]))

def jamb_run(ink, pa, pb, r0, r1):
    """The window's vertical extent at predicted edges pa | pb (boundary px): the longest run of rows in r0..r1 where BOTH jambs carry ink,
    then pushed out to the outermost frame line (a row inked over >= 60 % of the span) within 2 px. Returns (top, bottom) boundary rows or None."""
    pa, pb = int(round(pa)), int(round(pb)); r0, r1 = max(0, int(r0)), min(ink.shape[0], int(r1))
    if pb - pa < 6 or r1 - r0 < MINS: return None
    both = np.array([ink[r, max(0, pa - 1):pa + 3].any() and ink[r, pb - 3:pb + 1].any() for r in range(r0, r1)])
    rs = _runs(both, gap=2, minlen=MINS)
    if not rs: return None
    s, e = max(rs, key=lambda t: t[1] - t[0]); top, bot = r0 + s, r0 + e + 1
    fr = lambda r: ink[r, pa:pb].mean() if 0 <= r < ink.shape[0] else 0
    tl = [r for r in range(top - 2, top + 3) if fr(r) >= 0.6]; bl = [r for r in range(bot - 3, bot + 2) if fr(r) >= 0.6]
    return (min(tl) if tl else top, (max(bl) + 1) if bl else bot)

def measure(vdir, ST, BW, BD, OGL, ROOF0, log, garage_wins=()):
    """ST: raster_emit's storeys (tag, level, glaz). Returns {id(g): dict(verdict, h_raw, sill_raw, ...)} for every plan window on a face."""
    C = json.load(open(os.path.join(vdir, 'chains.json'))); RF = json.load(open(os.path.join(vdir, 'roof.json')))
    L = np.load(os.path.join(vdir, 'views_label.npy')); g = np.asarray(Image.open(C['clean']).convert('L')).astype(int); ink = g < C['otsu']
    upper = max(ST, key=lambda q: q['level']); res = {}; V = {}
    for face, vname in VIEW.items():   # pass 1: per view, the rectangles and the upper-storey matches (x-map hypotheses)
        if vname not in RF['views']: log(f"§RASTER_ELEV_WIN face={face} view={vname} ABSENT on the page"); continue
        ys, xs = np.where(L == list(RF['views']).index(vname) + 1); x0, y0, x1, y1 = xs.min(), ys.min(), xs.max(), ys.max()
        R = [edges(ink, a + x0, b + y0, c + x0 + 1, e + y0 + 1) for a, b, c, e in rectangles(ink[y0:y1 + 1, x0:x1 + 1])]   # stroke centres
        def drawn(v, face=face): return {'S': v, 'N': BW - v, 'E': BD - v, 'W': v}[face]   # = raster_emit's elevation x (seen from outside)
        W_ = [(q, gg) for q in ST for gg in q['glaz'] if gg['face'] == face] + [(dict(tag='GARAGE', level=0), gg) for gg in garage_wins if face == 'S']
        def span(gg, drawn=drawn): return tuple(sorted((drawn(gg['a']), drawn(gg['b']))))
        best = (None, None, [])
        for q, gg in W_:
            if q is not upper: continue
            a_, b_ = span(gg)
            for r in R:
                k = (r[2] - r[0]) / ((b_ - a_) / 1000); X0 = r[0] - k * a_ / 1000; m = []
                for q2, g2 in W_:
                    if q2 is not upper: continue
                    a2, b2 = span(g2); pa, pb = X0 + k * a2 / 1000, X0 + k * b2 / 1000
                    hit = [r2 for r2 in R if abs(r2[0] - pa) <= TOLX and abs(r2[2] - pb) <= TOLX]
                    if hit: m.append((g2, min(hit, key=lambda r2: r2[1])))   # the topmost: the upper storey is above the lower at the same x
                if len(m) > len(best[2]): best = (k, X0, m)
        V[face] = dict(vname=vname, R=R, W_=W_, span=span, m=best[2], k0=best[0], box=(x0, y0, x1, y1))
        log(f"§RASTER_ELEV_WIN face={face} view={vname} rectangles={len(R)} plan_windows={len(W_)} upper_matched={len(best[2])} of {sum(1 for q, _ in W_ if q is upper)}")
    # one drawing scale for the four elevations: k fitted on every matched upper window of the views with >= 2 matches (both edges, least squares per view offset)
    kv = {}
    for face, v in V.items():
        if len(v['m']) < 2: continue
        A = []; B = []
        for g2, r2 in v['m']: a2, b2 = v['span'](g2); A += [[a2 / 1000, 1], [b2 / 1000, 1]]; B += [r2[0], r2[2]]
        (kf, _), *_ = np.linalg.lstsq(np.array(A), np.array(B), rcond=None); kv[face] = kf
    if not kv: log("§RASTER_ELEV_WIN verdict=INCONCLUSIVE no view has 2 matched upper windows: no scale, every window NOT-VISIBLE"); return res
    K = float(np.median(list(kv.values())))
    log(f"§RASTER_ELEV_WIN scale k={K:.3f} px/m (median of " + ' '.join(f"{f}={x:.3f}" for f, x in kv.items()) + f"; spread {(max(kv.values()) - min(kv.values())) / K * 100:.1f} %)")
    for face, v in V.items():
        tag0 = f"§RASTER_ELEV_WIN face={face}"
        if not v['m']: log(f"{tag0} verdict=INCONCLUSIVE no upper window matched: its {len(v['W_'])} windows NOT-VISIBLE"); [res.__setitem__(id(gg), dict(verdict='NOT-VISIBLE')) for _, gg in v['W_']]; continue
        X0 = float(np.median([x for g2, r2 in v['m'] for x in (r2[0] - K * v['span'](g2)[0] / 1000, r2[2] - K * v['span'](g2)[1] / 1000)]))
        sills = [(r2[3] + g2['sill'] / 1000 * K) for g2, r2 in v['m'] if str(g2.get('sill_src', '')).startswith('READ')]
        if not sills: log(f"{tag0} verdict=INCONCLUSIVE no READ sill on the matched upper windows: no vertical datum"); continue
        Yup = float(np.median(sills)); Y0 = Yup + OGL / 1000 * K; Ytop = Yup - (ROOF0 - OGL) / 1000 * K
        log(f"{tag0} x-map X0={X0:.1f} | datum: upper floor row {Yup:.1f} (READ sills of {len(sills)}, spread {max(sills) - min(sills):.1f} px), ground floor row {Y0:.1f} (+ READ storey level {OGL}), roof bottom row {Ytop:.1f}")
        for q, gg in v['W_']:
            a_, b_ = v['span'](gg); pa, pb = X0 + K * a_ / 1000, X0 + K * b_ / 1000
            up_ = q is upper; Yf = Yup if up_ else Y0; band = (Ytop - 2, Yup + 2) if up_ else (Yup + 2, Y0 + 2)
            name = f"{q['tag']} {face}{round(gg['b'] - gg['a'])} along {gg['a']:.0f}..{gg['b']:.0f}"
            jr = jamb_run(ink, pa, pb, *band)
            if jr is None:
                res[id(gg)] = dict(verdict='NOT-VISIBLE', view=v['vname'])
                log(f"§RASTER_ELEV_WIN {name} x {pa:.0f}..{pb:.0f} rows {band[0]:.0f}..{band[1]:.0f} verdict=NOT-VISIBLE (no jamb pair on {v['vname']}): listed, not guessed"); continue
            ex0, top, ex1, bot = edges(ink, int(round(pa - 1)), jr[0], int(round(pb + 1)), jr[1]); hm = (bot - top) / K * 1000; sm = (Yf - bot) / K * 1000
            r = next((r2 for g2, r2 in v['m'] if g2 is gg), None)
            chk = f" | its rectangle ({r[0]:.1f},{r[1]:.1f})-({r[2]:.1f},{r[3]:.1f}) width {(r[2] - r[0]) / K * 1000:.0f} vs plan {b_ - a_:.0f} (d={(r[2] - r[0]) - (pb - pa):+.1f} px)" if r else ''
            ok = not r or abs((r[2] - r[0]) - (pb - pa)) <= TOLW
            res[id(gg)] = dict(verdict='READ-GEOM' if ok else 'FINDING', view=v['vname'], h_raw=round(hm), sill_raw=round(sm), rows=(round(top, 1), round(bot, 1)), cols=(round(pa, 1), round(pb, 1)),
                               storey=q['tag'], width=round(gg['b'] - gg['a']), name=name, K=K, own='h' in gg, why='' if ok else 'width disagrees > %.1f px' % TOLW,
                               floor_reached=abs(sm) <= 2 * 1000 / K)
            log(f"§RASTER_ELEV_WIN {name} x {pa:.1f}..{pb:.1f} (stroke centres {ex0:.1f}..{ex1:.1f}) rows {top:.1f}..{bot:.1f} height {hm:.0f} sill {sm:.0f} (above the {q['tag']} floor){chk} verdict={'READ-GEOM' if ok else 'FINDING width disagrees: not used'}")
    # size class: windows of one storey and one plan width are one group (scatter ±1.5 px at ~25 px/m), median classed to the type's opening series
    G = {}
    for gid, r in res.items():
        if r['verdict'] == 'READ-GEOM' and r.get('storey') and not r['floor_reached']: G.setdefault((r['storey'], r['width'], r['own']), []).append(gid)   # a box down to its floor is a door, not a window: not grouped
    for (st, w, own), ids in sorted(G.items()):
        hs = [res[i]['h_raw'] for i in ids]; med = float(np.median(hs)); K = res[ids[0]]['K']; px = 1000 / K
        out = [i for i in ids if abs(res[i]['h_raw'] - med) > 2 * px]; keep = [i for i in ids if i not in out]
        med = float(np.median([res[i]['h_raw'] for i in keep])) if keep else med
        cls = SERIES_MOD * round((med - SERIES_JNT) / SERIES_MOD) + SERIES_JNT; mg = med - cls; acc = abs(mg) <= px
        for i in keep: res[i]['h_group'] = round(med); res[i]['h_class'] = cls if acc else None
        for i in out: res[i]['verdict'] = 'FINDING'; res[i]['why'] = f'{abs(res[i]["h_raw"] - med) / px:.1f} px from its group median'
        log(f"§RASTER_ELEV_WIN_GROUP {st} width {w}{' (own rule today)' if own else ''}: n={len(ids)} heights {sorted(hs)} median {med:.0f} -> class {cls} (margin {mg:+.0f} mm = {mg / px:+.2f} px, limit 1 px) "
            f"{'ACCEPTED' if acc else 'NOT ACCEPTED: raw median kept'}" + (f" | FINDING outliers > 2 px: {[res[i]['h_raw'] for i in out]}" if out else ''))
    return res
