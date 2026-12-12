# ⚠ DO NOT REMOVE — film "A scanned house, measured" (prompts/FILM_GERMAN_HOUSE.md §BUILD SPEC v1): the 7 PUBLIC sheets (samples/german_house_scan) drawn as they are,
# from their own entities (a plain group-code reader: the sheets' LWPOLYLINE carry no AcDbPolyline subclass, so ezdxf refuses them). Real data, no geometry added.
# Layer colours: walls white, openings cyan, yellow (defaulted / inferred) layers yellow, the rest grey. Read the §SHEET lines.
# usage: python3 sheets.py <sheet dir> <out dir>      -> <out>/<name>.png (transparent-free, dark ground) + <out>/sheets.json (extents, entity counts)
import sys, os, json, math
from PIL import Image, ImageDraw

def parse(path):
    L = [l.rstrip('\r\n') for l in open(path, encoding='utf8', errors='replace')]
    pairs = [(L[i].strip(), L[i + 1]) for i in range(0, len(L) - 1, 2)]
    ents, cur, sec = [], None, None
    for c, v in pairs:
        if c == '0':
            if cur: ents.append(cur); cur = None
            if v == 'SECTION': sec = 'want'; continue
            if sec == 'ENTITIES' and v not in ('ENDSEC', 'EOF'): cur = {'t': v, 'pts': [], 'g': {}}
            if v == 'ENDSEC': sec = None
            continue
        if c == '2' and sec == 'want': sec = v; continue
        if cur is None: continue
        if cur['t'] == 'LWPOLYLINE' and c in ('10', '20'):
            if c == '10': cur['pts'].append([float(v), None])
            elif cur['pts']: cur['pts'][-1][1] = float(v)
            continue
        cur['g'].setdefault(c, []).append(v)
    if cur: ents.append(cur)
    return ents

def colour(layer):
    u = layer.upper()
    if 'DFLT' in u or 'INFER' in u or 'YELLOW' in u: return (240, 200, 70)
    if 'WALL' in u: return (235, 235, 240)
    if 'DOOR' in u or 'WIND' in u or 'GLAZ' in u or 'OPEN' in u: return (90, 200, 235)
    if 'AREA' in u or 'ROOM' in u: return (240, 200, 70)
    return (120, 130, 150)

def segs(e):
    g = e['g']; f = lambda k, i=0: float(g[k][i])
    if e['t'] == 'LINE': return [[(f('10'), f('20')), (f('11'), f('21'))]]
    if e['t'] == 'LWPOLYLINE':
        p = [(x, y) for x, y in e['pts'] if y is not None]; closed = int((g.get('70') or ['0'])[0]) & 1
        return [list(zip(p, p[1:] + (p[:1] if closed else [])))[i] for i in range(len(p) - (0 if closed else 1))] if len(p) > 1 else []
    if e['t'] in ('CIRCLE', 'ARC'):
        cx, cy, r = f('10'), f('20'), f('40'); a0, a1 = (f('50'), f('51')) if e['t'] == 'ARC' else (0, 360)
        if a1 < a0: a1 += 360
        n = max(6, int((a1 - a0) / 10)); pts = [(cx + r * math.cos(math.radians(a0 + (a1 - a0) * k / n)), cy + r * math.sin(math.radians(a0 + (a1 - a0) * k / n))) for k in range(n + 1)]
        return list(zip(pts, pts[1:]))
    return []

def draw(path, out, W=1200, H=900, pad=40):
    ents = parse(path); S = []
    for e in ents:
        layer = (e['g'].get('8') or ['0'])[0]
        for s in segs(e): S.append((s, colour(layer)))
    xs = [p[0] for s, _ in S for p in s]; ys = [p[1] for s, _ in S for p in s]
    x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys); k = min((W - 2 * pad) / max(x1 - x0, 1e-6), (H - 2 * pad) / max(y1 - y0, 1e-6))
    ox, oy = (W - (x1 - x0) * k) / 2, (H - (y1 - y0) * k) / 2
    im = Image.new('RGB', (W * 2, H * 2), (13, 17, 23)); d = ImageDraw.Draw(im)   # 2x, then down: anti-aliased lines
    tr = lambda p: (2 * (ox + (p[0] - x0) * k), 2 * (H - oy - (p[1] - y0) * k))
    for s, c in sorted(S, key=lambda q: q[1] == (240, 200, 70)):   # yellow drawn last, on top
        d.line([tr(s[0]), tr(s[1])], fill=c, width=3)
    im = im.resize((W, H), Image.LANCZOS); im.save(out)
    cnt = {}
    for e in ents: cnt[e['t']] = cnt.get(e['t'], 0) + 1
    return {'extent_mm': [round(x0, 1), round(y0, 1), round(x1, 1), round(y1, 1)], 'segments': len(S), 'entities': cnt, 'k': k, 'ox': ox, 'oy': oy, 'H': H}

if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]; os.makedirs(dst, exist_ok=True); info = {}
    for f in sorted(os.listdir(src)):
        if not f.endswith('.dxf'): continue
        info[f] = draw(os.path.join(src, f), os.path.join(dst, f[:-4] + '.png'))
        print(f'§SHEET {f} segments={info[f]["segments"]} extent_mm={info[f]["extent_mm"]} entities={info[f]["entities"]}')
    json.dump(info, open(os.path.join(dst, 'sheets.json'), 'w'), indent=1)
