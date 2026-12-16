#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VIII "Redemption" v1, storyboard row 21 / spec "LAST CARD = PRIOR ART" (owner: "Append last card prior art credentials").
# Every row = name — what it does here — licence — author/org, EXTRACTED from files only, never typed from memory:
#  (1) the downloaded instrument release (take A install dir): NOTICE.md table + LICENSES/*.txt copyright lines + RvtIO-THIRD-PARTY-NOTICES.md table;
#  (2) bim-ootb THIRD_PARTY_NOTICES.md rows for the libraries the CAPTURED pages actually requested (each take's `libs` = every /lib/ or .wasm path fetched), + a file's own
#      licence header for a library not in that table (Chart.js);
#  (3) the voice engine kokoro-onnx (its dist-info LICENSE + METADATA). A component whose licence cannot be read from a file is LEFT OUT and logged (the Kokoro-82M weights).
# usage: python3 prior_art.py <work dir> <bim-ootb worktree>   -> <work>/prior_art.json ; read §FILM_PRIOR_ART.
import sys, os, re, json, glob
W, OO = sys.argv[1], sys.argv[2]; rows, left, src = [], [], []
def first_copyright(p):
    for ln in open(p, errors='replace'):
        m = re.search(r'Copyright\s+(?:\(c\)\s*)?(\d{4}(?:-\d{4})?)\s+(.+)', ln, re.I)
        if m: return m.group(2).strip().rstrip('.')
    return None
def gh_owner(url): m = re.search(r'github\.com/([^/\s)]+)', url or ''); return m.group(1) if m else None
# (1) the release
rel = sorted(glob.glob(os.path.join(W, 'takeA/install/rvt-vault-*-linux-x64')))
if rel:
    R = rel[-1]; N = open(os.path.join(R, 'NOTICE.md')).read(); L = os.path.join(R, 'LICENSES'); src.append('release NOTICE.md + LICENSES/')
    for ln in N.splitlines():
        c = [x.strip() for x in ln.strip('|').split('|')]
        if len(c) != 4 or c[0] in ('component', '---') or c[0].startswith('---'): continue
        name, ver, url, lic = c
        if 'see file' in ver: continue
        what = re.search(r'\(([^)]*)\)', name); what = what.group(1) if what else ''; nm = re.sub(r'\s*\(.*', '', name).strip()
        licname = re.match(r'([A-Za-z0-9.\-]+)', lic).group(1); lf = re.search(r'LICENSES/([^,) ]+)', lic); who = first_copyright(os.path.join(L, lf.group(1))) if lf else None
        org = gh_owner(url)
        rows.append({'name': f'{nm} {ver.split(" ")[0][:10]}', 'what': what.replace(', rvtio/, self-contained .NET 8', ''), 'licence': licname, 'who': ' / '.join(x for x in (who, org) if x and x != who or x == who and x)})
    T = open(os.path.join(L, 'RvtIO-THIRD-PARTY-NOTICES.md')).read(); src.append('RvtIO THIRD-PARTY-NOTICES.md')
    for ln in T.splitlines():
        m = re.match(r'\|\s*\[([^\]]+)\]\(([^)]+)\)\s*([\d.]*)\s*\|\s*([^|]+)\|\s*([^|]+)\|', ln)
        if not m: continue
        nm, url, ver, use, lic = m.group(1), m.group(2), m.group(3), m.group(4).strip(), m.group(5).strip()
        who = re.search(r'copyright \(c\) \d{4}\s+(.+)', lic, re.I); licname = re.sub(r',.*|\s*\(.*', '', lic).strip()
        if 'Bouncy' in nm: bc = re.search(r'Copyright \(c\) [\d-]+ (The Legion of the Bouncy Castle Inc\.?)', T); who = bc.group(1).rstrip('.') if bc else None
        else: who = who.group(1).strip() if who else None
        rows.append({'name': f'{nm} {ver}'.strip(), 'what': use, 'licence': licname, 'who': who or gh_owner(url)})
    m = re.search(r'\|\s*\.NET runtime libraries[^|]*\|\s*([^|]+)\|\s*([^|]+)\|', T)
    if m: rows.append({'name': '.NET runtime libraries', 'what': m.group(1).strip(), 'licence': 'MIT', 'who': re.sub(r'.*copyright \(c\)\s*', '', m.group(2).strip(), flags=re.I)})
else: left.append('the instrument release (no take A install dir)')
# (2) the libraries the captured pages fetched
libs = set()
for jf in glob.glob(os.path.join(W, 'take*/take_*.json')):
    try: libs |= set(json.load(open(jf)).get('libs') or [])
    except Exception: pass
TP = open(os.path.join(OO, 'THIRD_PARTY_NOTICES.md')).read(); src.append('bim-ootb THIRD_PARTY_NOTICES.md'); trows = {}
for ln in TP.splitlines():
    c = [x.strip() for x in ln.strip('|').split('|')]
    if len(c) == 4 and c[0] not in ('Component', 'Font', 'Content') and not c[0].startswith('---'): trows[c[0]] = c
MAP = [(r'web-ifc', 'web-ifc', 'reads and writes IFC in the page'), (r'sql-wasm', 'sql.js', 'the building database in the page'), (r'httpvfs', 'sql.js-httpvfs', 'reads big databases in ranges'),
       (r'three-mesh-bvh', 'three-mesh-bvh', 'fast picking and measure'), (r'(three\.(module|core)|OrbitControls)', 'three.js', 'draws the 3D model'), (r'planegcs', 'planegcs', 'sketch constraints'), (r'pdfjs', 'pdf.js', 'reads PDF drawings')]
used = {}
for lib in sorted(libs):
    for rx, key, what in MAP:
        if re.search(rx, lib): used.setdefault(key, (what, [])) [1].append(lib); break
for key, (what, paths) in used.items():
    tr = next((v for k, v in trows.items() if k.startswith(key + ' ') or k.startswith(key + '(') or k == key or k.split(' (')[0] == key), None)
    if not tr: left.append(f'{key} (no THIRD_PARTY_NOTICES row)'); continue
    lic = re.sub(r'\s*\(.*', '', tr[2]).split(';')[0].strip(); rows.append({'name': re.sub(r'\s*\(.*', '', tr[0]), 'what': what, 'licence': lic, 'who': gh_owner(tr[3])})
if any('chart.umd' in l for l in libs) or os.path.exists(os.path.join(OO, 'viewer/lib/chart.umd.min.js')):
    hd = open(os.path.join(OO, 'viewer/lib/chart.umd.min.js'), errors='replace').read(1500)
    v = re.search(r'Chart\.js v([\d.]+)', hd); lic = re.search(r'Released under the (\S+) License', hd); who = re.search(r'\(c\) \d{4} (.+)', hd)
    if v and lic: rows.append({'name': f'Chart.js {v.group(1)}', 'what': 'the 5D charts page', 'licence': lic.group(1), 'who': who.group(1).strip() if who else None}); src.append('viewer/lib/chart.umd.min.js header')
# (3) the voice engine
di = glob.glob(os.path.expanduser('~/.local/share/film_narration/venv/lib/python3*/site-packages/kokoro_onnx-*.dist-info'))
if di:
    md = open(os.path.join(di[0], 'METADATA')).read(); ver = re.search(r'^Version: (\S+)', md, re.M).group(1)
    lf = glob.glob(os.path.join(di[0], 'licenses', '*')) + glob.glob(os.path.join(di[0], 'LICENSE*'))
    lic = open(lf[0]).readline().strip().replace(' License', '') if lf else None
    if lic: rows.append({'name': f'kokoro-onnx {ver}', 'what': 'speaks the two narrators', 'licence': lic, 'who': first_copyright(lf[0]).replace('github.com/', '')}); src.append('kokoro-onnx dist-info')
K = os.path.expanduser('~/.local/share/film_narration/kokoro/')
if not glob.glob(K + '*LICENSE*') and not glob.glob(K + '*.md'): left.append(f'Kokoro-82M model weights (no licence file on this machine: only {", ".join(sorted(os.listdir(K)))})')
json.dump({'rows': rows, 'left_out': left, 'sources': src, 'libs': sorted(libs)}, open(os.path.join(W, 'prior_art.json'), 'w'), indent=1, ensure_ascii=False)
for r in rows: print(f'§PRIOR_ROW {r["name"]} — {r["what"]} — {r["licence"]} — {r["who"]}')
for l in left: print(f'§PRIOR_LEFT_OUT {l}')
print(f'§FILM_PRIOR_ART n={len(rows)} left_out={len(left)} sources={src} libs={len(libs)}')
