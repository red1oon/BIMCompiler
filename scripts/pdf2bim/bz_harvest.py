# ⚠ DO NOT REMOVE — PDF2BIM_VECTOR_PROBE.md §65.2: harvest ~20 Bien-Zenker house pages + plans (drawing office 2 of the horizontal plan). Read the log after every run (§BZH lines).
# Implementing PDF2BIM_VECTOR_PROBE.md §65.2 — Witness: W-S65b (the page block READ per house, Σ room areas vs printed net area, the falsifier field must read 0)
# Usage: python3 -P bz_harvest.py <out_dir> [<n houses, default 20>]   -> <out_dir>/plans/*.jpg, index.json, pages_index.json (the Hartl schema)
#   The plans are the maker's copyright: kept on this disk only, never committed or published. robots.txt (measured 2026-12-07): 'Disallow: /typo3/' only.
#   One request per 2 s, a generic client name; files already on disk are not fetched again. 20 houses chosen deterministically: sorted (category, slug), every k-th.
import sys, os, re, json, time, html, urllib.request

BASE = 'https://www.bien-zenker.de'
UA = 'Mozilla/5.0 (compatible; research-client)'
ONLY = next((a.split('=', 1)[1].split(',') for a in sys.argv if a.startswith('--only=')), None)   # §76: these house slugs instead of the every-k-th pick
ARGS = [a for a in sys.argv[1:] if not a.startswith('--')]
out = os.path.abspath(ARGS[0]); NH = int(ARGS[1]) if len(ARGS) > 1 else 20
P = os.path.join(out, 'plans'); R = os.path.join(out, 'raw'); os.makedirs(P, exist_ok=True); os.makedirs(R, exist_ok=True)
def log(*a): print(*a, flush=True)
last = [0.0]
def get(url):
    w = 2.0 - (time.time() - last[0])
    if w > 0: time.sleep(w)
    last[0] = time.time()
    with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=60) as r: return r.read()
def cached(url, name):
    p = os.path.join(R, name)
    if not os.path.exists(p): b = get(url); open(p + '.part', 'wb').write(b); os.replace(p + '.part', p)
    return open(p, 'rb').read().decode('utf-8', 'replace')

links = set()
for n in range(1, 12):
    h = cached(f'{BASE}/haeuser/?page={n}', f'listing_{n}.html')
    links |= set(re.findall(r'href="(/haeuser/[a-z0-9-]+/[a-z0-9-]+\.html)"', h))
links = sorted(links, key=lambda u: (u.split('/')[2], u.split('/')[3]))
k = max(1, len(links) // NH); pick = links[::k][:NH]
if ONLY: pick = [u for u in links if u.split('/')[3][:-5] in ONLY]; k = 0
log(f"§BZH listing houses={len(links)} categories={sorted({u.split('/')[2] for u in links})} picked={len(pick)} every k={k}")

def text_lines(h):
    t = re.sub(r'<script.*?</script>|<style.*?</style>', '', h, flags=re.S)
    t = html.unescape(re.sub(r'<[^>]+>', '\n', t))
    return [l.strip() for l in t.splitlines() if l.strip()]
AREA = re.compile(r'^(\d{1,3}),(\d{2})\s*m²$')
def page_block(lines):
    """the first 'DACHART … Nettogrundfläche nach DIN 277' block -> dict (only values printed; a missing field stays None)"""
    try: i = lines.index('DACHART')
    except ValueError: return None
    d = dict(forms=None, pitch=None, knee_cm=None, rooms={}, net=None, falsifier=None)
    j = i
    while j < len(lines) - 1 and j < i + 200:
        L, N = lines[j], lines[j + 1]
        if L == 'DACHART': d['forms'] = [N]
        elif L == 'DACHNEIGUNG': m = re.match(r'^(\d+(?:,\d+)?)\s*°', N); d['pitch'] = float(m.group(1).replace(',', '.')) if m else None
        elif L == 'KNIESTOCK': m = re.match(r'^(\d+(?:,\d+)?)\s*cm', N); d['knee_cm'] = float(m.group(1).replace(',', '.')) if m else None
        elif L == 'DACHFARBE-XYZ': d['falsifier'] = N   # W-S65b falsifier: a field the page does not print
        elif L.startswith('RÄUME '):
            st = L[6:].strip(); rooms = []; q = j + 1
            while q + 1 < len(lines) and AREA.match(lines[q + 1]) and not lines[q].startswith(('RÄUME ', 'Nettogrundfläche')):
                m = AREA.match(lines[q + 1]); rooms.append((lines[q], float(f'{m.group(1)}.{m.group(2)}'))); q += 2
            d['rooms'][st] = rooms; j = q - 1
        elif L.startswith('Nettogrundfläche'):
            m = AREA.match(N); d['net'] = float(f'{m.group(1)}.{m.group(2)}') if m else None; break
        j += 1
    return d

idx, pages, fails = [], [], []
for u in pick:
    cat, slug = u.split('/')[2], u.split('/')[3][:-5]
    try: h = cached(BASE + u, f'{cat}__{slug}.html')
    except Exception as e: fails.append((u, str(e))); log(f'§BZH_FAIL page={u} {e}'); continue
    blk = page_block(text_lines(h))
    # two file-name styles measured: csm_<MODEL>_EG_01_01_<hash>.jpg and csm_Bien-Zenker-Haeuser-…-Grundriss-EG_<hash>.jpg
    STO = r'(?:[_-])(KG|UG|EG|OG|DG|SG)(?=[_.-])'
    plans = sorted({u for u in re.findall(r'<a href="(/fileadmin/_processed_/[^"]+?\.jpe?g)"[^>]*class="img_block"', h) if re.search(STO, u.split('/')[-1])})
    rec = dict(page=u, category=cat, slug=slug, plans=[])
    for pu in plans:
        fn = pu.split('/')[-1]; dst = os.path.join(P, fn)
        if not os.path.exists(dst):
            try: b = get(BASE + pu); open(dst + '.part', 'wb').write(b); os.replace(dst + '.part', dst)
            except Exception as e: fails.append((fn, str(e))); log(f'§BZH_FAIL plan={fn} {e}'); continue
        st = re.search(STO, fn).group(1)
        rec['plans'].append(dict(file=fn, storey=st, bytes=os.path.getsize(dst)))
    idx.append(rec)
    if blk: pages.append(dict(slug=slug, category=cat, area=blk['net'], pitch=blk['pitch'], forms=blk['forms'], knee_cm=blk['knee_cm'], rooms=blk['rooms'], falsifier=blk['falsifier']))
    rs = sum(a for st in (blk or {}).get('rooms', {}).values() for _, a in st) if blk else None
    log(f"§BZH page={u} plans={[p['storey'] for p in rec['plans']]} block={'READ' if blk else 'NONE'}" + (f" roof={blk['forms']} pitch={blk['pitch']} knee_cm={blk['knee_cm']} storeys={list(blk['rooms'])} rooms={sum(len(v) for v in blk['rooms'].values())} Σrooms={rs:.2f} net={blk['net']} Σ/net={(rs / blk['net'] - 1) if blk['net'] else float('nan'):+.1%}" if blk else ''))
json.dump(dict(source=BASE + '/haeuser/', fetched=time.strftime('%Y-%m-%d'), note='maker copyright: private research copy, never committed', houses=idx), open(os.path.join(out, 'index.json'), 'w'), indent=1, ensure_ascii=False)
json.dump(pages, open(os.path.join(out, 'pages_index.json'), 'w'), indent=1, ensure_ascii=False)
F = lambda key: sum(1 for p in pages if p.get(key) not in (None, {}, []))
ok = [p for p in pages if p['area'] and p['rooms']]
within = sum(1 for p in ok if abs(sum(a for v in p['rooms'].values() for _, a in v) / p['area'] - 1) <= 0.03)
log(f"§BZH_FIELD of {len(pick)} houses: block {len(pages)}, roof form {F('forms')}, pitch {F('pitch')}, knee wall {F('knee_cm')}, rooms {F('rooms')}, net area {F('area')}; falsifier DACHFARBE-XYZ {F('falsifier')} (must be 0)")
log(f"§BZH_W-S65b Σ page room areas vs printed net area within 3 %: {within} / {len(ok)}")
log(f"§BZH_SUMMARY houses={len(pick)} pages read={len(idx)} plans={sum(len(r['plans']) for r in idx)} failures={len(fails)} {fails}")
