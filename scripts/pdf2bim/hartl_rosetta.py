# ⚠ DO NOT REMOVE — PDF2BIM_VECTOR_PROBE.md §57: a published German house plan read against the answers it prints (room areas, overall size). Read the log after every run (§HR lines).
# Implementing PDF2BIM_VECTOR_PROBE.md §57 + §64.1 + §65.1 — Witness: W-S57a, W-S64a/b/c, W-S65a/c (style constants from types/plan_styles.json, resolution normalised) (per plan: scale axes agree, labels matched, area error), falsifier (labels of another plan must not fit)
# Usage: python3 -P hartl_rosetta.py <plan.png> [<labels_from.png>] [--style=<plan_styles.json entry, default hartl>] [--outline] [--shuffle] [--openings] [--shuffle-openings] [--open-values-from=<plan>]   -> one JSON line '§HR_JSON {...}' + § lines
#   §57.2: when the overall-size path does not give a scale, the scale comes from a CONSENSUS of (size label x outline segment) pairs; --shuffle = the falsifier (label values shuffled among the plan's own labels)
#   §64 R1 (--openings): a scale from the printed opening sizes '<w>/<h>' cm, each label paired by POSITION with the wall gap at its leader stroke; consensus of
#   gap_px / w over >= 3 labels. Falsifiers: --shuffle-openings (values shuffled among the plan's own labels), --open-values-from=<plan> (another plan's values).
#   Both scales present and > 4 % apart -> INCONCLUSIVE 'two scale sources disagree' (room areas never choose a scale).
#   READ (OCR, tesseract as §43/§54.2): the overall size labels 'x,xx m' outside the house (horizontal = width, vertical = depth), the room area labels 'xx,xx m2' inside it.
#   MEASURED (geometry, no OCR): walls = dark ink (grey < WALL_CUT) after removing strokes thinner than 3 px (text, leaders); the house = the largest wall body; scale = its
#   outer bbox / the READ size per axis; rooms = regions of the house interior the walls enclose once door gaps (<= DOOR_M along a wall line) are bridged. A region holding
#   several labels is an open-plan zone: compared with the SUM of its labels (stated). Every value logged; nothing typed from the plan.
import sys, os, re, json, subprocess, tempfile
import numpy as np
from PIL import Image
from collections import deque
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))   # -P drops the script's own folder; the helpers live beside it
from hartl_common import ocr, morph, opening3, close_line, components, runlen, house_walls, silhouette, wall_thickness_px, bridge_gaps, load_plan

WALL_CUT, DOOR_M, ZOOM = 140, 1.0, 4
def log(*a): print(*a, flush=True)
SHUFFLE = '--shuffle' in sys.argv; OUTLINE = '--outline' in sys.argv or SHUFFLE  # §57.2 RESULT: the outline consensus FAILED its falsifier -> opt-in only
STYLE_NAME = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--style=')), 'hartl')   # §65.1: the drawing office's constants
STYLE = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'types', 'plan_styles.json')))[STYLE_NAME]
SHUF_OPEN = '--shuffle-openings' in sys.argv; OPEN_FROM = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--open-values-from=')), None)
OPENINGS = '--openings' in sys.argv or SHUF_OPEN or OPEN_FROM is not None   # §64.1: default OFF until §64.3 passes
ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
src = ARGS[0]; lab_src = ARGS[1] if len(ARGS) > 1 else src
name = os.path.basename(src)

img, g, _hwr, _t, _note = load_plan(src, STYLE); H, W = g.shape
if _note: log(f"§HR_RESAMPLE {name} {'; '.join(_note)} -> wall {_t:.1f} px, page {W} x {H} (style {STYLE_NAME})")
walls, lab, info, big_c, hw, _box = _hwr
if not info: sys.exit(log(f'§HR {name} verdict=INCONCLUSIVE no wall ink'))
X0, Y0, X1, Y1 = _box
tot = sum(c['px'] for c in info)
log(f"§HR_WALLS {name} wall_components={len(info)} house_pieces={len(big_c)} ({sum(c['px'] for c in big_c)} of {tot} px) outer_bbox_px=({X0},{Y0})-({X1},{Y1}) = {X1 - X0 + 1} x {Y1 - Y0 + 1}")

# READ the overall size: 'x,xx m' tokens outside the house bbox; horizontal pass -> width, the 90°-rotated pass -> depth
NUM = re.compile(r'^(\d{1,2})[,.](\d{2})$')   # §57.2 outline route (opt-in) only; the overall size uses the style's grammar
SIZE_RULES = [(re.compile(r_['value']), r_['unit']) for r_ in STYLE['overall_size']]
def overall(tokens, inside):
    out = []
    for i, (t, x0, y0, x1, y1) in enumerate(tokens):
        nxt = tokens[i + 1][0] if i + 1 < len(tokens) else ''
        for rx, unit in SIZE_RULES:
            m = rx.match(t.rstrip('.,') if unit == 'next_token' else t)
            if m and (unit == 'attached' or re.match(r'^m\b|^m$|^mM', nxt)) and not inside(x0, y0, x1, y1): out.append((float(f'{m.group(1)}.{m.group(2)}'), (x0, y0, x1, y1))); break
    return out
inside_h = lambda x0, y0, x1, y1: X0 < (x0 + x1) / 2 < X1 and Y0 < (y0 + y1) / 2 < Y1
CUTS = (WALL_CUT, 200, None)   # size text on a JPEG plan is lighter than the wall cut (measured, Avantgarde 95 F): three passes, merged
def ocr3(im): return [t for c in CUTS for t in ocr(im, cut=c) + [('', 0, 0, 0, 0)]]   # an empty separator token: a value never pairs with the next pass's first token
TH = ocr3(img)
# a depth label reads bottom-to-top (left side) or top-to-bottom (right side): both rotations. Rotated 90° CW: page (x, y) -> (H-1-y, x); 90° CCW: page (x, y) -> (y, W-1-x)
TCW = ocr3(img.rotate(-90, expand=True)); TCCW = ocr3(img.rotate(90, expand=True))
in_cw = lambda x0, y0, x1, y1: inside_h((y0 + y1) / 2, H - 1 - (x0 + x1) / 2, (y0 + y1) / 2, H - 1 - (x0 + x1) / 2)
in_ccw = lambda x0, y0, x1, y1: inside_h(W - 1 - (y0 + y1) / 2, (x0 + x1) / 2, W - 1 - (y0 + y1) / 2, (x0 + x1) / 2)
oh = overall(TH, inside_h); ov = overall(TCW, in_cw) + overall(TCCW, in_ccw)
# the OVERALL size is the largest size label on each axis (measured: an L-shaped plan also prints its segment sizes, e.g. 13,30 m with 7,20 / 5,62 / 3,99 m)
oh = sorted(oh, key=lambda o: -o[0]); ov = sorted(ov, key=lambda o: -o[0])
log(f"§HR_SIZE_LABELS {name} horizontal={[o[0] for o in oh]} vertical={[o[0] for o in ov]} -> width=max, depth=max")
def outline_scale():
    """§57.2: scale = consensus of (size label value x outline segment length) pairs. Returns (scale or None, why, detail)."""
    import random
    sil = silhouette(hw)
    ys, xs = np.where(sil)
    if not len(xs): return None, 'no silhouette', {}
    def plateaus(profile, minlen):
        """maximal runs of a profile within 2 px of the run's first value -> [(start, length)]"""
        runs = []; i = 0; n = len(profile)
        while i < n:
            if profile[i] < 0: i += 1; continue
            j = i
            while j + 1 < n and profile[j + 1] >= 0 and abs(profile[j + 1] - profile[i]) <= 2: j += 1
            if j - i + 1 >= minlen: runs.append((i, j - i + 1))
            i = j + 1
        return runs
    def lengths(profs, ext):
        L = {ext}
        for pr in profs:
            r = plateaus(pr, 15)
            for k in range(len(r)):
                tot = 0
                for m in range(k, len(r)):
                    if m > k and r[m][0] != r[m - 1][0] + r[m - 1][1]: break   # sums only of adjacent plateaus
                    tot += r[m][1]; L.add(tot)
        return sorted(L)
    colTop = np.array([np.argmax(sil[:, x]) if sil[:, x].any() else -1 for x in range(W)]); colBot = np.array([H - 1 - np.argmax(sil[::-1, x]) if sil[:, x].any() else -1 for x in range(W)])
    rowL = np.array([np.argmax(sil[y]) if sil[y].any() else -1 for y in range(H)]); rowR = np.array([W - 1 - np.argmax(sil[y, ::-1]) if sil[y].any() else -1 for y in range(H)])
    LH = lengths([colTop, colBot], int(xs.max() - xs.min() + 1)); LV = lengths([rowL, rowR], int(ys.max() - ys.min() + 1))
    out_sil = lambda cx, cy: not (0 <= int(cy) < H and 0 <= int(cx) < W and sil[int(cy), int(cx)])
    def uniq(lst):   # (value, page centre) deduped by position within 6 px and value
        res = []
        for v, c in lst:
            if not any(abs(v - u) < 1e-9 and abs(c[0] - d[0]) <= 6 and abs(c[1] - d[1]) <= 6 for u, d in res): res.append((v, c))
        return res
    def collect(tokens, to_page):
        r = []
        for i, (t_, x0, y0, x1, y1) in enumerate(tokens):
            m = NUM.match(t_.rstrip('.,')); nxt = tokens[i + 1][0] if i + 1 < len(tokens) else ''
            if m and re.match(r'^m$|^mM|^m\b', nxt) and not re.match(r'^m[2²?]', nxt):   # 'm' alone: a length (an area is followed by m2 / m² / m?)
                c = to_page((x0 + x1) / 2, (y0 + y1) / 2)
                if out_sil(*c): r.append((float(f'{m.group(1)}.{m.group(2)}'), c))
        return r
    labH = uniq(collect(TH, lambda cx, cy: (cx, cy)))
    labV = uniq(collect(TCW, lambda cx, cy: (cy, H - 1 - cx)) + collect(TCCW, lambda cx, cy: (W - 1 - cy, cx)))
    if SHUFFLE:   # falsifier: the values are shuffled among the plan's own labels (positions kept)
        vals = [v for v, _ in labH + labV]; random.Random(57).shuffle(vals); k = len(labH)
        labH = [(vals[i], labH[i][1]) for i in range(k)]; labV = [(vals[k + i], labV[i][1]) for i in range(len(labV))]
    log(f"§HR_OUTLINE {name} outside labels horizontal={[v for v, _ in labH]} vertical={[v for v, _ in labV]}; outline lengths px horizontal={LH} vertical={LV}")
    if not labH and not labV: return None, 'no size label printed', {}
    pairs = [(ax, v, c, L, L / v) for ax, labs, Ls in (('H', labH, LH), ('V', labV, LV)) for v, c in labs for L in Ls]
    best = None; second = 0
    cands = sorted({round(s, 2) for *_, s in pairs})
    clusters = []
    for s0 in cands:
        mem = [q for q in pairs if abs(q[4] - s0) / s0 <= 0.02]
        # the labels a cluster explains: distinct (axis, value, position) once each, nearest segment
        sup = {(q[0], q[1], round(q[2][0] / 6), round(q[2][1] / 6)) for q in mem}
        clusters.append((len(sup), s0, mem))
    # PLAUSIBILITY (measured, not typed from the plan): the drawn wall thickness in px = median over the house's wall ink of min(horizontal run, vertical run); a wall of the
    # chain vocabulary is 0.115 .. 0.50 m (DEFAULT, §55.3: 0.115 / 0.175 / 0.365 and exterior up to 0.5), so the scale lies in [t_px / 0.50, t_px / 0.115]. A cluster outside it is chance agreement.
    t_px = wall_thickness_px(hw); lo, hi = t_px / 0.50, t_px / 0.115
    log(f"§HR_WALLTHICK {name} median wall thickness {t_px:.1f} px -> plausible scale {lo:.1f}..{hi:.1f} px/m")
    nraw = len(clusters); clusters = [c for c in clusters if lo <= c[1] <= hi]
    log(f"§HR_OUTLINE_BAND {name} clusters {nraw} -> {len(clusters)} inside the plausible band")
    clusters.sort(key=lambda c: (-c[0], c[1]))
    if not clusters or clusters[0][0] < 3: return None, f"consensus < 3 (best support {clusters[0][0] if clusters else 0})", {}
    top = clusters[0]; med = float(np.median([q[4] for q in top[2]]))
    rivals = [c for c in clusters if c[0] >= top[0] and abs(c[1] - top[1]) / top[1] > 0.05]
    for q in sorted(top[2], key=lambda q: (q[0], q[1])): log(f"§HR_OUTLINE_PAIR {name} {q[0]} label={q[1]} m <-> segment {q[3]} px -> {q[4]:.2f} px/m")
    log(f"§HR_OUTLINE_SCALE {name} support={top[0]} scale={med:.2f} px/m spread={(max(q[4] for q in top[2]) - min(q[4] for q in top[2])) / med:.1%} rivals_at_same_support={len(rivals)}")
    if rivals: return None, 'ambiguous', {}
    return med, '', dict(support=top[0])

# §64.1 R1 — the opening labels and their wall gaps
def passes(tokens):
    """ocr3 output -> its passes (split at the empty separator token)"""
    out, cur = [], []
    for t in tokens:
        if t[0] == '': out.append(cur); cur = []
        else: cur.append(t)
    return out + ([cur] if cur else [])
def cm_of(tok):
    """an opening label token -> cm, by the style's unit rule (§65.1): cm_int '121' -> 121; din1356 '1.53' -> 153, '1.15⁵'/'1.155' -> 115.5, '80' -> 80"""
    if STYLE['opening_value'] == 'cm_int': return int(tok) if re.fullmatch(r'\d{2,3}', tok) else None
    m = re.fullmatch(r'(\d)\.(\d{2})(5|⁵)?', tok)
    if m: return int(m.group(1)) * 100 + int(m.group(2)) + (0.5 if m.group(3) else 0)
    m = re.fullmatch(r'(\d{2})(5|⁵)?', tok)
    return int(m.group(1)) + (0.5 if m.group(2) else 0) if m else None
def open_labels(th, tcw, tccw, H_, W_):
    """READ '<w>' over '<h>' (stacked, same pass) and one-line '<w>/<h>' tokens -> [dict(w, h, wall 'V'|'H', along, perp)] in page px, deduped by position (8 px)"""
    to_page = {0: lambda x, y: (x, y), -90: lambda x, y: (y, H_ - 1 - x), 90: lambda x, y: (W_ - 1 - y, x)}
    labs = []
    for rot, toks in ((0, th), (-90, tcw), (90, tccw)):
        for ps in passes(toks):
            ints = [t for t in ps if cm_of(t[0]) is not None]
            for a in ints:
                lh = a[4] - a[2]; ax = (a[1] + a[3]) / 2
                for b in ints:
                    if b is a or not (abs(ax - (b[1] + b[3]) / 2) < 1.5 * lh and 0.8 * lh < b[2] - a[2] < 2.6 * lh): continue
                    (wx, wy), (hx, hy) = to_page[rot](ax, (a[2] + a[4]) / 2), to_page[rot]((b[1] + b[3]) / 2, (b[2] + b[4]) / 2)
                    # stacked: the fraction stroke runs perpendicular to the wall; upright text -> a vertical wall, rotated -> a horizontal wall
                    labs.append(dict(w=cm_of(a[0]), h=cm_of(b[0]), wall='V' if rot == 0 else 'H', along=(wy + hy) / 2 if rot == 0 else (wx + hx) / 2, perp=(wx + hx) / 2 if rot == 0 else (wy + hy) / 2))
            for t in ps:
                m = re.fullmatch(r'([\d.⁵]+)/([\d.⁵]+)', t[0])
                if not m or cm_of(m.group(1)) is None or cm_of(m.group(2)) is None: continue
                cx, cy = to_page[rot]((t[1] + t[3]) / 2, (t[2] + t[4]) / 2)
                # one line: the label runs along the wall
                labs.append(dict(w=cm_of(m.group(1)), h=cm_of(m.group(2)), wall='H' if rot == 0 else 'V', along=cx if rot == 0 else cy, perp=cy if rot == 0 else cx))
    out = []
    for L in labs:
        if not 40 <= L['w'] <= 400: continue
        if not any(abs(L['along'] - q['along']) <= 8 and abs(L['perp'] - q['perp']) <= 8 and L['wall'] == q['wall'] for q in out): out.append(L)
    return out
def gap_of(L):
    """MEASURED: march from the label perpendicular to the wall; the first wall band with ink on both sides of the stroke and none on it -> gap px (median over the band)"""
    M = walls if L['wall'] == 'V' else walls.T          # columns of M are steps of the march
    a = int(round(L['along'])); R = int(0.3 * max(H, W)); best = None
    if not 0 <= a < M.shape[0]: return None, 'stroke off the page'
    for d in (1, -1):
        gaps = []
        for k in range(int(0.35 * max(H, W))):
            p = int(round(L['perp'])) + d * k
            if not 0 <= p < M.shape[1] or M[a, p]: break
            up = np.where(M[max(0, a - R):a, p])[0]; dn = np.where(M[a + 1:a + 1 + R, p])[0]
            if len(up) and len(dn): e0 = max(0, a - R) + up[-1]; e1 = a + 1 + dn[0]; gaps.append((k, e1 - e0 - 1, (e0 + e1) / 2))
            elif gaps: break
        if gaps:
            band = [x for x in gaps if x[0] - gaps[0][0] < 25]
            gp = float(np.median([x[1] for x in band])); c = float(np.median([x[2] for x in band]))
            if best is None or gaps[0][0] < best[0]: best = (gaps[0][0], gp, c, int(round(L['perp'])) + d * gaps[0][0])
    if best is None: return None, 'no wall gap at the stroke'
    if abs(best[2] - a) > 0.25 * best[1]: return None, f'gap centre off the stroke by {best[2] - a:+.1f} px (gap {best[1]:.0f})'
    L['hit'] = (best[3], best[2], best[1])   # §73: wall band position, gap centre, gap px
    return best[1], ''
def opening_scale():
    """§64.1: -> (scale or None, why, detail)"""
    import random
    labs = open_labels(TH, TCW, TCCW, H, W)
    det = dict(labels=len(labs))
    if OPEN_FROM or SHUF_OPEN:
        vals = [L['w'] for L in labs]
        if OPEN_FROM:
            oi = load_plan(OPEN_FROM, STYLE)[0]; o = open_labels(ocr3(oi), ocr3(oi.rotate(-90, expand=True)), ocr3(oi.rotate(90, expand=True)), oi.height, oi.width)
            nv = [q['w'] for q in o]; nv = [nv[i % len(nv)] for i in range(len(vals))] if nv else []
        else: nv = vals[:]; random.Random(64).shuffle(nv)
        changed = sum(1 for x, y in zip(vals, nv) if x != y); det.update(changed=changed)
        log(f"§HR_OPEN_FALSIFIER {name} mode={'other-plan' if OPEN_FROM else 'shuffle'} values {vals} -> {nv} changed={changed} of {len(vals)}")
        if not nv or changed * 2 < len(vals): det.update(vacuous=True); return None, 'VACUOUS falsifier (values barely changed)', det
        for L, x in zip(labs, nv): L['w'] = x
    t_px = wall_thickness_px(hw); lo, hi = t_px / 0.50, t_px / 0.115
    S = []
    for L in labs:
        gp, why = gap_of(L)
        if gp is None: log(f"§HR_OPEN_MISS {name} {L['w']}/{L['h']} wall={L['wall']} at along={L['along']:.0f} perp={L['perp']:.0f}: {why}"); continue
        S.append((gp / (L['w'] / 100), L, gp))
    det.update(measured=len(S))
    log(f"§HR_OPEN_LABELS {name} read={len(labs)} measured={len(S)} plausible band {lo:.1f}..{hi:.1f} px/m (wall {t_px:.1f} px)")
    S = [q for q in S if lo <= q[0] <= hi]
    clusters = sorted(((sum(1 for q in S if abs(q[0] - s0[0]) / s0[0] <= 0.04), s0[0], [q for q in S if abs(q[0] - s0[0]) / s0[0] <= 0.04]) for s0 in S), key=lambda c: (-c[0], c[1]))
    if not clusters or clusters[0][0] < 3: return None, f"opening consensus < 3 (best support {clusters[0][0] if clusters else 0})", det
    top = clusters[0]; med = float(np.median([q[0] for q in top[2]]))
    rivals = [c for c in clusters if c[0] >= top[0] and abs(c[1] - med) / med > 0.05]
    for q in sorted(top[2], key=lambda q: q[0]): log(f"§HR_OPEN_PAIR {name} {q[1]['w']}/{q[1]['h']} wall={q[1]['wall']} gap={q[2]:.0f} px -> {q[0]:.2f} px/m")
    spread = (max(q[0] for q in top[2]) - min(q[0] for q in top[2])) / med
    log(f"§HR_OPEN_SCALE {name} support={top[0]} of {len(S)} scale={med:.2f} px/m spread={spread:.1%} rivals={len(rivals)}")
    det.update(support=top[0], spread=round(spread, 4))
    if rivals: return None, 'opening consensus ambiguous', det
    return med, '', det

SCALE_SRC = 'overall'; OLD_WHY = None
if not oh or not ov: sx = sy = None; OLD_WHY = f"overall size not read (width tokens {[o[0] for o in oh]}, depth tokens {[o[0] for o in ov]})"
else:
    WX, WY = oh[0][0], ov[0][0]; sx, sy = (X1 - X0 + 1) / WX, (Y1 - Y0 + 1) / WY; agree = abs(sx - sy) / max(sx, sy)
    log(f"§HR_SCALE {name} READ width={WX} m depth={WY} m -> px_per_m x={sx:.2f} y={sy:.2f} disagreement={agree:.1%} ({'PASS' if agree <= 0.02 else 'FAIL'} <= 2 %)")
    if agree > 0.02: sx = sy = None; OLD_WHY = f'scale axes disagree {agree:.1%}'
OPEN = dict(); CONFLICT = None
if OPENINGS:
    so, owhy, odet = opening_scale(); OPEN = dict(open_scale=round(so, 3) if so else None, open_why=owhy, **odet)
    if SHUF_OPEN or OPEN_FROM:   # W-S64a falsifier: only the acceptance and its scale matter
        log(f"§HR_OPEN_FALSIFIER_RESULT {name} accepted={so is not None} scale={so} ({owhy or 'support ' + str(odet.get('support'))})")
        print('§HR_JSON ' + json.dumps(dict(plan=name, verdict='OPEN_FALSIFIER', accepted=so is not None, **OPEN))); sys.exit(0)
    if so and sx is not None:
        k_o = (sx + sy) / 2; dd = abs(so - k_o) / k_o
        log(f"§HR_SCALE_XCHECK {name} overall={k_o:.2f} openings={so:.2f} px/m diff={dd:.1%} ({'AGREE' if dd <= 0.04 else 'DISAGREE'} <= 4 %)")
        if dd > 0.04: CONFLICT = so
    elif so: sx = sy = so; SCALE_SRC = 'openings'; WX = (X1 - X0 + 1) / so; WY = (Y1 - Y0 + 1) / so; OLD_WHY = None
if sx is None and not OUTLINE:
    log(f"§HR {name} verdict=INCONCLUSIVE {OLD_WHY}")
    print('§HR_JSON ' + json.dumps(dict(plan=name, verdict='INCONCLUSIVE', why=OLD_WHY, **OPEN))); sys.exit(0)
if sx is None or SHUFFLE:
    s_, why, det = outline_scale()
    if SHUFFLE:   # W-S57c falsifier: does the consensus accept SHUFFLED values? (it should almost never)
        log(f"§HR_SHUFFLE {name} accepted={s_ is not None} ({why or 'support ' + str(det.get('support'))})")
        print('§HR_JSON ' + json.dumps(dict(plan=name, verdict='SHUFFLE', accepted=s_ is not None, why=why))); sys.exit(0)
    if s_ is None:
        log(f"§HR {name} verdict=INCONCLUSIVE scale not READ ({why})")
        print('§HR_JSON ' + json.dumps(dict(plan=name, verdict='INCONCLUSIVE', why=f'scale: {why}'))); sys.exit(0)
    sx = sy = s_; SCALE_SRC = 'outline'; WX = (X1 - X0 + 1) / s_; WY = (Y1 - Y0 + 1) / s_

# MEASURED rooms. An opening (door, window) is a gap in ONE wall line: in a row, a gap between two wall pixels is bridged when both ends lie in a wall band thinner than
# 0.5 m across the row (a horizontal wall, not the thick side of a perpendicular one) and the gap is <= 4 m; the same down each column. A room's interior row ends on
# perpendicular walls (long runs across the row), so it is never bridged. Footprint = the bridged walls with their holes filled, inside the outer wall faces.
K = (sx + sy) / 2; TMAX, GMAX = 0.5 * K, 4.0 * K
def bridge(M): return bridge_gaps(M, TMAX, GMAX)   # hartl_common, ink=None: the §57 rule unchanged
bb = np.zeros_like(hw); bb[Y0:Y1 + 1, X0:X1 + 1] = True
wr, nbr = bridge(walls & bb)
out_lab, out_info = components(~wr); fp = bb.copy()
for c in out_info:
    if c['edge'] or any(c['box'][i] in (X0, Y0, X1, Y1)[i:i + 1] for i in ()): fp[out_lab == c['n']] = False
# a region of ~wr that touches the outer bbox edge is outdoors (an L-shaped house's notch); inside regions are rooms
for c in out_info:
    x0_, y0_, x1_, y1_ = c['box']
    if x0_ <= X0 or y0_ <= Y0 or x1_ >= X1 or y1_ >= Y1: fp[out_lab == c['n']] = False
log(f"§HR_BRIDGE {name} opening rows/columns bridged={nbr} (gap <= 4 m, both ends in a wall band < 0.5 m thick)")
rlab, rinfo = components(fp & ~wr)

# READ the room area labels: 'xx,xx' followed by 'm2' / 'm²' / 'm' inside the house, from the LABEL plan (the plan itself, or another for the falsifier)
L_img = load_plan(lab_src, STYLE)[0] if lab_src != src else img
# room text is anti-aliased grey (measured: 108..232 on Classic 132 S), lighter than the wall cut: three passes (grey page, cut 200, cut 180), merged by position
labels = []
for TL in (ocr(L_img, cut=None), ocr(L_img, cut=200), ocr(L_img, cut=180)):
    for i, (t, x0, y0, x1, y1) in enumerate(TL):
        m = re.match(STYLE['area_label'], t); nxt = TL[i + 1][0] if i + 1 < len(TL) else ''
        if not (m and (re.match(r'^m', nxt) or re.search(r'm[2²?]?$', t)) and inside_h(x0, y0, x1, y1)): continue
        a = float(f'{m.group(1)}.{m.group(2)}'); c = ((x0 + x1) / 2, (y0 + y1) / 2)
        if any(abs(L['at'][0] - c[0]) <= 10 and abs(L['at'][1] - c[1]) <= 6 for L in labels):
            for L in labels:
                if abs(L['at'][0] - c[0]) <= 10 and abs(L['at'][1] - c[1]) <= 6: L['reads'].append(a)
            continue
        labels.append(dict(area=a, at=c, reads=[a]))
for L in labels: L['area'] = max(set(L['reads']), key=L['reads'].count)   # the passes' majority read
log(f"§HR_LABELS {name} " + ' '.join(f"{L['area']}@({L['at'][0]:.0f},{L['at'][1]:.0f}){'' if len(set(L['reads'])) == 1 else ' reads=' + str(L['reads'])}" for L in labels))
by = {}
for L in labels:
    cx, cy = int(L['at'][0]), int(L['at'][1]); n = 0
    for r in range(0, 12):   # the label's own pixels are not walls; search a small ring for the region it sits in
        win = rlab[max(0, cy - r):cy + r + 1, max(0, cx - r):cx + r + 1]; v = win[win > 0]
        if len(v): n = int(np.bincount(v).argmax()); break
    if n: by.setdefault(n, []).append(L['area'])
    else: log(f"§HR_LABEL {name} area={L['area']} at={L['at']} -> in no room region (on a wall or outside)")
rooms = []
for n, areas in by.items():
    px = int((rlab == n).sum()); m2 = px / (sx * sy); pr = sum(areas); err = (m2 - pr) / pr
    rooms.append(dict(labels=areas, printed=round(pr, 2), measured=round(m2, 2), err=round(err, 4)))
    log(f"§HR_ROOM {name} labels={areas} printed={pr:.2f} m2 measured={m2:.2f} m2 err={err:+.1%}" + (' (open-plan zone: sum of labels)' if len(areas) > 1 else ''))
errs = [abs(r['err']) for r in rooms]
MASKS = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--masks=')), None)   # §70: the masks and the traced regions, for plan_walls.py (writes a file, logs nothing)
if MASKS:
    seeds = []
    for n_ in by:
        ys_, xs_ = np.where(rlab == n_); seeds.append([int(ys_[len(ys_) // 2]), int(xs_[len(xs_) // 2]), int(len(ys_))])
    ol = []   # §73: [w cm, h cm, 1 = horizontal wall, label along, label perp, measured (1/0), wall band px, gap centre px, gap px]
    for L_ in open_labels(TH, TCW, TCCW, H, W):
        gp_, _why = gap_of(L_)
        ol.append([L_['w'], L_['h'], 1 if L_['wall'] == 'H' else 0, L_['along'], L_['perp'], 0 if gp_ is None else 1, *(L_.get('hit') or (0, 0, 0))])
    np.savez_compressed(MASKS, walls=walls & bb, bridged=wr, fp=fp, box=np.array([X0, Y0, X1, Y1]), K=np.array([sx, sy]), seeds=np.array(seeds).reshape(-1, 3), labels=np.array([json.dumps(by[n_]) for n_ in by]),
                        at=np.array([[L['area'], L['at'][0], L['at'][1]] for L in labels], float).reshape(-1, 3), openlabels=np.array(ol, float).reshape(-1, 9))   # §71: every area label read, with its place
if CONFLICT:   # diagnostic only: the same regions under the opening scale (the bridge used the overall scale); the verdict is INCONCLUSIVE either way
    f = (sx * sy) / CONFLICT ** 2
    for r in rooms: log(f"§HR_ROOM_DIAG {name} under openings scale: printed={r['printed']} measured={r['measured'] * f:.2f} err={(r['measured'] * f - r['printed']) / r['printed']:+.1%}")
v = dict(plan=name, labels_from=os.path.basename(lab_src), verdict='JUDGED' if rooms else 'INCONCLUSIVE', scale_src=SCALE_SRC, width=round(WX, 2), depth=round(WY, 2), sx=round(sx, 3), sy=round(sy, 3),
         labels=len(labels), labels_matched=sum(len(r['labels']) for r in rooms), rooms=rooms,
         median_abs_err=round(float(np.median(errs)), 4) if errs else None, worst_abs_err=round(max(errs), 4) if errs else None)
v.update(OPEN)
if CONFLICT: v.update(verdict='INCONCLUSIVE', why='two scale sources disagree')
log(f"§HR_W-S57a {name} labels={v['labels']} matched={v['labels_matched']} regions={len(rooms)} median|err|={v['median_abs_err']} worst|err|={v['worst_abs_err']} verdict={v['verdict']}")
print('§HR_JSON ' + json.dumps(v))
