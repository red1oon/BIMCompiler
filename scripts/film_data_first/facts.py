#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Data First BIM Concept" (bim-compiler prompts/FILM_DATA_FIRST_BIM.md STORYBOARD v1). Every number the film voices or shows comes from HERE, read from
# the takes' own records (take A / take B json: marks + the page's § lines) — none typed. Each claim gets a verdict; cues.py CUTS a beat whose verdict is not True.
# The extra-data card's lines (brief, second panel) are kept only when their witness's recorded PASS line is found in the merged bim-ootb docs at OO (not re-run here:
# the take itself re-proves rooms + convert-once; the others are the merged witnesses' recorded verdicts, cited by file).
# usage: OO=<bim-ootb worktree> python3 facts.py <work dir>  -> <work>/figures.json ; read the §FACT lines.
import sys, os, json, re
W = sys.argv[1]; OO = os.environ.get('OO', '/tmp/wt-film-datafirst')
def tj(tag):
    p = os.path.join(W, 'take' + tag, f'take_{tag}.json')
    return json.load(open(p)) if os.path.exists(p) else None
A, B = tj('A'), tj('B'); F, V = {}, {}
def mk(j, n): return next((m for m in (j or {}).get('marks', []) if m['name'] == n), None)
def num(rx, s, cast=float):
    m = re.search(rx, s or ''); return cast(m.group(1)) if m else None
if A:
    r = A['res']; f1, f2 = r.get('first') or {}, r.get('again') or {}
    F['small_bytes'] = r.get('file_bytes'); F['small_mb'] = round((r.get('file_bytes') or 0) / 1048576)   # the app's MB (1,048,576 bytes), as the Vault dialog prints sizes
    F['revit'] = num(r'revit=(\d+)', f1.get('conv'), int)
    F['reader_s'] = num(r'secs=([\d.]+)', f1.get('conv')); F['first_s'] = f1.get('machine'); F['again_s'] = f2.get('machine')   # machine seconds: from the user's last answer to the model, minus the Merge / New prompt's wait (take §TAKE_A_TIME)
    F['elements'] = (f1.get('n') or {}).get('elements'); F['rooms'] = (f1.get('n') or {}).get('spaces'); F['outlines'] = (f1.get('n') or {}).get('outlines')
    F['small_db_mb'] = round((r.get('db_bytes') or 0) / 1048576)
    V['AFFIRM'] = any('§RVT_AFFIRM state=affirmed' in l and 'shown=true' in l for l in A.get('slog', [])) and mk(A, 'first_affirmed') is not None
    V['TAB_OPEN'] = bool(f1.get('ok')) and 'via=tab ' in (f1.get('conv') or '') and (f1.get('n') or {}).get('name_is_copy') is True
    V['ROOMS'] = bool(F['rooms']) and F['outlines'] == F['rooms'] and 'shape=outline' in (r.get('room_mark') or '')
    V['CACHE_A'] = bool(f2.get('ok')) and 'cache=hit' in (f2.get('conv') or '') and (f2.get('n') or {}).get('name_is_copy') is True
    V['FASTER_A'] = bool(F['first_s'] and F['again_s'] and F['again_s'] < F['first_s'])
if B:
    r = B['res']; f1, f2 = r.get('first') or {}, r.get('again') or {}
    F['big_bytes'] = r.get('file_bytes'); F['big_mib'] = round((r.get('file_bytes') or 0) / 1048576)
    F['big_convert_s'] = num(r'secs=([\d.]+)', f1.get('conv')); F['big_first_s'] = f1.get('machine'); F['big_again_s'] = f2.get('machine')   # from the page finding the instrument (first) / the pick (again), §TAKE_B_TIME
    F['big_elements'] = (f1.get('n') or {}).get('elements'); F['big_db_mb'] = round((r.get('db_bytes') or 0) / 1048576); F['big_gb'] = round((r.get('file_bytes') or 0) / 1073741824, 1)
    dl = r.get('dialog') or ''
    V['VAULT_DIALOG'] = ('Nothing is uploaded anywhere' in dl) and ('Definitely cannot hide in vault' in dl) and str(F['big_mib']) in dl
    # the LISTEN line names the port, not the address: the address is read from the instrument's own source (main.rs binds TcpListener on 127.0.0.1)
    src = open(os.path.join(OO, 'tools/rvt-vault/src/main.rs')).read() if os.path.exists(os.path.join(OO, 'tools/rvt-vault/src/main.rs')) else ''
    F['vault_bind'] = '127.0.0.1' if re.search(r'TcpListener::bind\(\("127\.0\.0\.1", port\)\)', src) else None
    V['INSTRUMENT'] = bool(r.get('listen') and 'port=47800' in r.get('listen')) and F['vault_bind'] == '127.0.0.1' and bool(r.get('helper_found'))
    V['BIG_OPEN'] = bool(f1.get('ok')) and 'via=helper' in (f1.get('conv') or '') and (f1.get('n') or {}).get('name_is_copy') is True
    V['LIGHTER'] = bool(r.get('db_bytes') and r.get('file_bytes') and r['db_bytes'] < r['file_bytes'])
    V['CACHE_B'] = bool(f2.get('ok')) and 'via=helper+cache' in (f2.get('conv') or '') and 'by=instrument' in (f2.get('cache') or '') and (f2.get('n') or {}).get('name_is_copy') is True
    F['big_ratio'] = round(r['db_bytes'] / r['file_bytes'], 3) if V['LIGHTER'] else None
# the extra-data lines (brief, second panel): each kept only if its witness's recorded PASS is found in the merged docs (file cited)
def found(rel, rx):
    p = os.path.join(OO, rel)
    return bool(os.path.exists(p) and re.search(rx, open(p, errors='replace').read()))
X = [
 ('Rooms with their real outlines, numbers and names; search by either, route between rooms', V.get('ROOMS') and found('prompts/IMPORT_KEEPS_IFCSPACE.md', r'W-ROOM-OUTLINE.{0,200}PASS 14/14'), 'this take (67/67) + W-ROOM-OUTLINE private PASS 14/14'),
 ("Revit's own ids on every element, the same ids Navisworks uses", found('prompts/NWD_PRIOR_ART.md', r'W-NWD-R1 `PASS judged=10 fail=0`'), 'W-NWD-R1 PASS judged=10 fail=0 (NWD_PRIOR_ART.md)'),
 ('Mark and Comments: read, edit, and saved back into the .rvt', found('prompts/RVT_LANE.md', r'Marks 6 / 6 read back'), 'RVT_LANE: Revit 2026.1 opened it, Marks 6 / 6 read back'),
 ('Move, retype and delete saved back into the .rvt, on the proven element types', found('prompts/RVT_LANE.md', r'two_reader_proven'), 'RVT_LANE §RVT-ONE-APPLY, control-table cells two_reader_proven'),
 ('Railing top rails recovered from the Navisworks file', found('prompts/NWD_PRIOR_ART.md', r'W-NWD-SUPPLEMENT `PASS judged=\d+ fail=0`'), 'W-NWD-SUPPLEMENT PASS fail=0 (NWD_PRIOR_ART.md)'),
 ("The building's 4D schedule as a Navisworks Timeliner schedule", found('prompts/RVT_LANE.md', r'W-RVT-TIMELINER `PASS judged=5 fail=0`'), 'W-RVT-TIMELINER PASS judged=5 fail=0'),
 ('Convert once, reopen fast: the file is known by its fingerprint', V.get('CACHE_A') and V.get('FASTER_A'), 'this take: §RVT_CACHE hit, reopen faster'),
]
F['extra'] = [x[0] for x in X if x[1]]; F['extra_dropped'] = [x[0] for x in X if not x[1]]
json.dump({'figures': F, 'verdicts': V, 'extra_src': [[x[0], bool(x[1]), x[2]] for x in X]}, open(os.path.join(W, 'figures.json'), 'w'), indent=1)
for k, v in F.items():
    if k not in ('extra', 'extra_dropped'): print(f'§FACT {k}={v}')
for x in X: print(f'§FACT_EXTRA {"KEEP" if x[1] else "DROP"} {x[0]} | {x[2]}')
print(f'§FACT_VERDICTS {V}')
print(f'§FACTS_VERDICT {"PASS" if V and all(v is True for v in V.values()) else "PARTIAL"} true={sum(1 for v in V.values() if v is True)}/{len(V)}')
