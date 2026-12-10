# ⚠ DO NOT REMOVE — W-S82b2 (bim-ootb prompts/PDF2BIM_VECTOR_PROBE.md §82.1 (b2) + (b3); importer bim-ootb DXF2BIM_MODELLER_LANE.md §L56). Read the log after every run; exit code is not evidence.
# THE ISSUE THIS PROVES OR DISPROVES: the DE-1 writer drew a window whose height nobody measured on the elevation at the registry's window.height (a guess shown
# as a measured fact), and stated the registry's wall.height as an elevation datum. After (b2)/(b3): such a window has NO elevation box, its plan states the READ
# sill with NO height (window.height arrives yellow in the Modeller), and every @Z on the elevations is a READ level.
# §82.2 (a) (owner 2026-12-09 "Garage has a backdoor - put as default"): B5/B6 the garage opening drawn to its floor is a yellow door (A-DOOR-DFLT), not a glazing.
# Usage: python3 -P witness_elev_b2.py <34_emit.log> <std dir> [<(b1 apply) log> <std>] [<(b2) log> <std>]   (each baseline must FAIL its claims)
import os, re, sys
def blocks(t):
    L = t.split('\n'); out = []; cur = []
    for k in range(0, len(L) - 1, 2):
        if L[k].strip() == '0' and cur: out.append(cur); cur = []
        cur += [L[k].strip(), L[k + 1].strip()]
    return out + ([cur] if cur else [])
def ents(p, typ):
    return [b for b in blocks(open(p).read()) if len(b) > 1 and b[1] == typ]
def val(b, c): return [b[k + 1] for k in range(0, len(b) - 1, 2) if b[k] == c]
def judge(logp, std, quiet=False):
    """-> list of (id, ok, msg)"""
    R = []; ok = lambda i, c, m='': R.append((i, bool(c), m))
    L = open(logp).read().split('\n')
    wl = [l for l in L if l.startswith('§RASTER_EMIT_WINDOW_HEIGHT ') and ' along ' in l]
    so = [l for l in L if l.startswith('§RASTER_EMIT_SCHED_SILL_ONLY ')]
    sheets = sorted(f for f in os.listdir(std) if f.endswith('.dxf')) if os.path.isdir(std) else []
    hl = [l for l in L if l.startswith('§RASTER_EMIT_HEIGHTS ')]
    ok('B0 not vacuous: the emit log has window-height lines and the 7 sheets exist', len(wl) >= 10 and len(sheets) == 7 and hl, f'window lines={len(wl)} sheets={len(sheets)} heights line={bool(hl)}')
    m = re.search(r'OG level=(\d+) .*roof_bottom=(\d+)', hl[0]) if hl else None
    OGL, RB = (int(m.group(1)), int(m.group(2))) if m else (None, None)
    # B1: no window keeps a registry height on the sheets: every line that ends on the registry's height is SCHEDULE-SILL-ONLY, or the window is listed REGISTRY_LEFT
    reg = [l for l in wl if re.search(r'(stays|height) [^|]*\(DEFAULT registry window\.height\)\s*$', l)]
    left = [l for l in L if l.startswith(('§RASTER_EMIT_REGISTRY_LEFT ', '§RASTER_EMIT_UNREAD n='))]
    lefts = re.findall(r"'([^']+)'", left[0]) if left else []
    key = lambda l: re.search(r'((?:EG|OG|GARAGE) [NSEW]\d+ along [\d.-]+\.\.[\d.-]+)', l).group(1)
    done = {key(l) for l in so} | set(lefts)
    reg_unlisted = [l for l in reg if key(l) not in done]
    ok('B1 no window keeps the registry window.height as a drawn fact (each is SCHEDULE-SILL-ONLY or named in REGISTRY_LEFT)', left and not reg_unlisted and len(so) >= 1,
       f'sill-only={len(so)} registry-kept unlisted={len(reg_unlisted)} left={lefts} ' + ' | '.join(l[27:90] for l in reg_unlisted[:3]))
    # B2: each sill-only window: one @TAG and one @SCHEDULE=<lab>,window,<w>,,<sill> on its storey's plan
    bad = []; boxes = []
    for l in so:
        mm = re.search(r' (EG|OG) ([NSEW])(\d+) along ([\d.]+)\.\.([\d.]+) SCHEDULE-SILL-ONLY tag=(\S+) sill (\d+)', l)
        if not mm: bad.append('unparsed'); continue
        st, f, w, a, b, lab, sill = mm.groups(); pl = os.path.join(std, 'plan_eg.dxf' if st == 'EG' else 'plan_og.dxf')
        tx = [val(e, '1')[0].split(' @BY=')[0] for e in ents(pl, 'TEXT')] if os.path.exists(pl) else []
        if tx.count(f'@TAG=window,{lab}') != 1 or tx.count(f'@SCHEDULE={lab},window,{w},,{sill}') != 1: bad.append(lab)
        boxes.append((f, int(w), (0 if st == 'EG' else (OGL or 0)) + int(sill)))
    ok('B2 every sill-only window has its @TAG and ONE @SCHEDULE=<tag>,window,<w>,,<sill> (no height) on its plan', so and not bad, f'windows={len(so)} bad={bad}')
    # B3: no elevation box at those windows (width w, bottom at level + sill), on its face sheet
    hit = []
    for f, w, z0 in boxes:
        p = os.path.join(std, f'elev_{f}.dxf')
        for e in ents(p, 'LWPOLYLINE') if os.path.exists(p) else []:
            if val(e, '8')[:1] != ['A-GLAZ']: continue
            xs = [float(v) for v in val(e, '10')]; ys = [float(v) for v in val(e, '20')]
            if abs(max(xs) - min(xs) - w) <= 2 and abs(min(ys) - z0) <= 2: hit.append((f, w, z0))
    ok('B3 the elevations draw no box for a sill-only window', boxes and not hit, f'checked={len(boxes)} boxes still drawn={hit}')
    # B4: every @Z on the elevations is 0 or a READ level (the OG level, the roof bottom from the section)
    zs = sorted({float(v.split('=')[1].split(' ')[0]) for s_ in sheets if s_.startswith('elev_') for e in ents(os.path.join(std, s_), 'TEXT') for v in val(e, '1') if v.startswith('@Z=')})
    readz = {0.0} | ({OGL / 1000, RB / 1000} if OGL else set())
    ok('B4 every elevation @Z is 0 or a READ level (no registry wall.height datum)', zs and set(zs) <= readz, f'@Z={zs} READ={sorted(readz)}')
    # B5 / B6 §82.2 (a): every garage opening the elevation draws to its floor (KIND -> DOOR) is an ARC on A-DOOR-DFLT with its tag + entry + the @LAYER marking; no glazing for it
    kd = [l for l in L if l.startswith('§RASTER_EMIT_KIND ') and '-> DOOR' in l]; fr = [l for l in L if 'DOWN TO ITS FLOOR' in l or ('-> DOOR' in l and l.startswith('§RASTER_EMIT_KIND '))]
    pe = os.path.join(std, 'plan_eg.dxf'); arcs = [e for e in ents(pe, 'ARC') if val(e, '8')[:1] == ['A-DOOR-DFLT']] if os.path.exists(pe) else []
    tx = [val(e, '1')[0].split(' @BY=')[0] for e in ents(pe, 'TEXT')] if os.path.exists(pe) else []
    dl = [l for l in L if l.startswith('§RASTER_EMIT_DOOR_DFLT ')]; fams = [re.search(r'family=(\S+)', l).group(1) for l in dl]
    okk = fr and len(kd) == len(fr) and len(arcs) == len(kd) == len(dl) and '@LAYER=A-DOOR-DFLT,opening' in tx and all(f'@TAG=door,{f}' in tx and any(t.startswith(f'@SCHEDULE={f},door,') for t in tx) for f in fams)
    ok('B5 each garage opening drawn to its floor is a yellow door: an ARC on A-DOOR-DFLT + @TAG + @SCHEDULE + @LAYER=A-DOOR-DFLT,opening on the EG plan', okk,
       f'to-floor={len(fr)} kind=door {len(kd)} arcs={len(arcs)} families={fams} layer-mark={"@LAYER=A-DOOR-DFLT,opening" in tx}')
    gl = []
    for l in dl:
        a, b = (float(x) for x in re.search(r'x_mm=([-\d.]+)\.\.([-\d.]+)', l).groups())
        for p_ in (pe, os.path.join(std, 'elev_S.dxf')):
            for e in ents(p_, 'LWPOLYLINE') if os.path.exists(p_) else []:
                if val(e, '8')[:1] != ['A-GLAZ']: continue
                xs = [float(v) for v in val(e, '10')]
                if abs(min(xs) - min(a, b)) <= 2 and abs(max(xs) - max(a, b)) <= 2: gl.append(os.path.basename(p_))
    ok('B6 no glazing is drawn for a door (EG plan, S elevation)', dl and not gl, f'doors={len(dl)} glazing found={gl}')
    # B7 §82.2 (c) / bim-ootb §L59: the KIND of each inferred door is stated as the writer's inference: one @KIND=door,inferred inside that door's swing box (no @BY: not the user's)
    km = [(float(val(e, '10')[0]), float(val(e, '20')[0]), val(e, '1')[0]) for e in ents(pe, 'TEXT') if val(e, '1')[:1] and val(e, '1')[0].startswith('@KIND=')] if os.path.exists(pe) else []
    inb = []
    for l in dl:
        hm = re.search(r'hinge=\(([-\d.]+),([-\d.]+)\)', l); xm = re.search(r'x_mm=([-\d.]+)\.\.([-\d.]+)', l)
        hx, hy, r = float(hm.group(1)), float(hm.group(2)), float(xm.group(2)) - float(xm.group(1))
        inb.append([k for k in km if k[2] == '@KIND=door,inferred' and hx <= k[0] <= hx + r and hy <= k[1] <= hy + r])
    kmd = [k for k in km if k[2] == '@KIND=door,inferred']   # §82.2 (d): the window kinds are judged by B8
    ok('B7 one @KIND=door,inferred (no @BY) inside each inferred door\'s swing box', dl and len(kmd) == len(dl) and all(len(x) == 1 for x in inb), f'door kind marks={kmd} per door={[len(x) for x in inb]}')
    # B8 §82.2 (d) / bim-ootb §L61: every window whose KIND is an inference (Fenstertür rule kept, side light) carries one @KIND=window,inferred (no @BY) inside its footprint; a READ-GEOM window none
    wk = [l for l in L if l.startswith('§RASTER_EMIT_KIND_MARK ') and '@KIND=window,inferred' in l]
    ft = [l for l in L if l.startswith('§RASTER_EMIT_FENSTERTUER ')]; ftw = [l for l in L if l.startswith('§RASTER_EMIT_WINDOW_HEIGHT ') and 'APPLIED the elevation draws a WINDOW' in l]
    sl = [l for l in L if l.startswith('§RASTER_EMIT_SIDELIGHT ')]
    kmw = [k for k in km if k[2] == '@KIND=window,inferred']
    gz = [(min(float(v) for v in val(e, '10')), min(float(v) for v in val(e, '20')), max(float(v) for v in val(e, '10')), max(float(v) for v in val(e, '20'))) for e in ents(pe, 'LWPOLYLINE') if val(e, '8')[:1] == ['A-GLAZ']] if os.path.exists(pe) else []
    inside = lambda k: [b for b in gz if b[0] <= k[0] <= b[2] and b[1] <= k[1] <= b[3]]
    per = [len(inside(k)) for k in kmw]
    at = sorted((round(float(x), 1), round(float(y), 1)) for x, y in (re.search(r'at \(([-\d.]+),([-\d.]+)\)', l).groups() for l in wk))
    one2one = at == sorted((round(k[0], 1), round(k[1], 1)) for k in kmw)   # each mark is a logged inference: none on a READ-GEOM window
    nexp = len(ft) - len(ftw) + len(sl)
    ok('B8 one @KIND=window,inferred (no @BY) inside the plan glazing of each window whose kind is inferred (Fenstertür kept + side lights), none elsewhere', wk and len(kmw) == len(wk) == nexp and one2one and all(p_ == 1 for p_ in per),
       f'kind lines={len(wk)} marks={len(kmw)} expected={nexp} (Fenstertür {len(ft)} - READ-GEOM {len(ftw)} + side lights {len(sl)}) glazing hits per mark={per} marks = logged points: {one2one}')
    return R, so, lefts
if len(sys.argv) < 3: sys.exit(print('usage: witness_elev_b2.py <34_emit.log> <std dir> [<baseline log> <baseline std>]') or 2)
R, so, lefts = judge(sys.argv[1], sys.argv[2])
for l in so: print('§S82b2 ' + l[len('§RASTER_EMIT_SCHED_SILL_ONLY '):].split(' | ')[0])
print(f'§S82b2 UNREAD / REGISTRY_LEFT {lefts}')
if len(sys.argv) >= 5:   # falsifier: the (b1 apply) output must FAIL B1..B4
    F, _, _ = judge(sys.argv[3], sys.argv[4])
    fb = [i for i, c, m in F if not c]
    R.append(('F1 falsifier: the (b1 apply) output fails the issue claims (B1 or B3 or B4)', any(x.startswith(('B1', 'B3', 'B4')) for x in fb), f'baseline fails={[x[:3] for x in fb]}'))
if len(sys.argv) >= 7:   # falsifier: the (b2) output (garage opening still a glazing) must FAIL B5 / B6
    F, _, _ = judge(sys.argv[5], sys.argv[6])
    fb = [i for i, c, m in F if not c]
    R.append(('F2 falsifier: the (b2) output fails B5 (the garage opening was a window)', any(x.startswith('B5') for x in fb), f'baseline fails={[x[:3] for x in fb]}'))
fails = 0
for i, c, m in R: print(('§PASS ' if c else '§FAIL ') + i + ('  ' + m if m else '')); fails += 0 if c else 1
print(f'§RESULT judged={len(R)} fails={fails} {"FAIL" if fails else "PASS"}')
sys.exit(1 if fails else 0)
