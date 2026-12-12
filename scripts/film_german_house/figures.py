# ⚠ DO NOT REMOVE — film "A scanned house, measured" (prompts/FILM_GERMAN_HOUSE.md §BUILD SPEC v1): every number the film says or shows, parsed from ONE log each
# (PLAYBOOK D 2). A figure not found is printed MISSING and the build stops. usage: python3 figures.py <work dir>  -> <work>/figures.json; read the §FIG lines.
import sys, re, json, os, glob
W = sys.argv[1]; F = {}; miss = []
def rd(p): return open(os.path.join(W, p), encoding='utf8', errors='replace').read()
def get(name, pat, text, conv=int, grp=1):
    m = re.search(pat, text)
    if not m: miss.append(name); print(f'§FIG MISSING {name} /{pat}/'); return None
    F[name] = conv(m.group(grp)); print(f'§FIG {name}={F[name]}'); return F[name]
s = rd('run/scan2dxf.log')
F['scan_steps'] = len(re.findall(r'^§SCAN_STEP ', s, re.M)); print(f'§FIG scan_steps={F["scan_steps"]}')
get('scan_pages', r'§SCAN_PAGES (\d+)', s)
get('scan_sheets', r"§SCAN verdict=WRITTEN sheets=(\[.*\])", s, lambda x: len(eval(x)))
get('scan_real_s', r'real\s+(\d+)m([\d.]+)s', s, lambda x: x, 0); m = re.search(r'real\s+(\d+)m([\d.]+)s', s); F['scan_real_s'] = int(m.group(1)) * 60 + float(m.group(2)); F['scan_real_min'] = int(m.group(1))
t3 = rd('term/t3.txt')
F['chains_green'] = len(re.findall(r'verdict=GREEN', t3)); print(f'§FIG chains_green={F["chains_green"]}')
get('chains_yellow', r'grep -c YELLOW\n(\d+)', t3)
get('chain_w_sum', r'sum=([\d.]+) overall=[\d.]+ d=\+0mm', t3, float)
get('void_measured', r'N-S ([\d.]+) m, E-W', t3, float); get('void_printed', r'printed \[([\d.]+)\]', t3, float)
p = rd('term/page_witness.out')
get('accepted', r'§PASS P1 .*accepted=(\d+)', p); get('page_judged', r'§RESULT judged=(\d+) fails=0 PASS', p); get('page_fails', r'§RESULT judged=\d+ fails=(\d+)', p)
get('inserts', r'§CONVERTED \{"ins":(\d+)', p); get('cuts', r'"cuts":(\d+)', p); get('fills', r'"fills":(\d+)', p)
k = rd('logs/kind.log'); get('kind_judged', r'§RESULT judged=(\d+) fails=0 PASS', k)
get('kind_p6', r'§PASS (P6) ', k, str)
t = rd('logs/take.log')
get('take_steps', r'arrange_end .*"steps":(\d+)', t); get('take_blocking', r'§TAKE_MARK gate .*"blocking":(\d+)', t)
get('take_yellow_rows', r'§TAKE_MARK yellow .*"rows":(\d+)', t)
get('door36_doors', r'§TAKE_MARK converted .*"IfcDoor":(\d+)', t); get('door36_windows', r'§TAKE_MARK converted .*"IfcWindow":(\d+)', t)
get('rooms', r'§TAKE_MARK converted .*"IfcSpace":(\d+)', t); get('fixtures_drawn', r'§TAKE_MARK converted .*"IfcSanitaryTerminal":(\d+)', t)
get('walk_elec', r'"ELEC":\{"all":(\d+),"prov":0\}', t); get('walk_acmv', r'"ACMV":\{"all":(\d+),"prov":0\}', t)
get('take_errors', r'§TAKE_ERRORS page=(\d+)', t)
w = rd('logs/rooms_walk.log'); get('ws75c_judged', r'§RESULT W-S75c judged=(\d+) fails=0 PASS', w)
get('ws75c_elec', r'P ELEC places .* placed=(\d+)', w); get('ws75c_plb', r'P PLB places .* placed=(\d+)', w)
c8 = open(os.path.expanduser('~/.cache/bim-nightly/runs/2026-12-12-02-32/catalogue_eight.log')).read()
get('cat_convert', r'§CATALOGUE_EIGHT converting=(\d+) of 8', c8); F['cat_total'] = 8
blk, rdr = 0, 0
for d in sorted(glob.glob(os.path.expanduser('~/Projects/BienZenker/blind/runs/*/'))):
    pl, el = os.path.join(d, 'page.log'), os.path.join(d, 'emit.log')
    if os.path.exists(pl) and 'the gate is blocked' in open(pl).read(): blk += 1; print(f'§FIG_HOUSE blocked-at-gate rows named: ' + re.search(r'§GATE-ROWS before acceptance (.*)', open(pl).read()).group(1)[:160])
    elif not os.path.exists(pl) and os.path.exists(el) and 'wrote no masks' in open(el).read(): rdr += 1; print('§FIG_HOUSE reader stopped: "the reader wrote no masks"')
F['cat_blocked'] = blk; F['cat_reader_stop'] = rdr; print(f'§FIG cat_blocked={blk} cat_reader_stop={rdr}')
ok = F.get('cat_convert', 0) + blk + rdr == 8; print(f'§FIG_CAT_SUM {F.get("cat_convert")}+{blk}+{rdr} = 8: ' + ('OK' if ok else 'MISMATCH'))
if not ok: miss.append('cat_sum')
json.dump(F, open(os.path.join(W, 'figures.json'), 'w'), indent=1)
print('§FIG_DONE ' + (f'MISSING {miss}' if miss else f'{len(F)} figures'))
sys.exit(1 if miss else 0)
