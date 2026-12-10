# ⚠ DO NOT REMOVE — Scope: prompts/FILM_SHOULDERS_OF_GIANTS.md §SCRIPT v1. Parses logs/measure.log (bash measure.sh) — the ONE source of every number in the
# film; gen_cues.py and diagrams.py import M and never type a measured number. A missing line = KeyError (the build stops, no silent default).
import os, re, math
HERE = os.path.dirname(os.path.abspath(__file__))
def _log():
    s = open(os.path.join(HERE, 'logs', 'measure.log')).read(); g = lambda p: re.search(p, s).group(1)
    m = dict(date=g(r'§M_DATE (\S+)'), file_b=int(g(r'§M_DB path=\S+ bytes=(\d+)')), placed=int(g(r'§M_PLACED (\d+)')), shapes=int(g(r'§M_SHAPES (\d+)')),
             geo_b=int(g(r'§M_GEO_BYTES (\d+)')), ifc_b=int(g(r'§M_IFC bytes=(\d+)')),
             meta_s=float(g(r'§LOAD_TO_INTERACTIVE Hospital MEASURED meta=([\d.]+)s')), boxes_s=float(g(r'boxes=([\d.]+)s first_mesh')),
             all_s=float(g(r'all_meshes=([\d.]+)s oplog')), c1_saved_s=float(g(r'§C1_IMPORT saved=([\d.]+)s')), c1_el=int(g(r'§IMPORT_SAVED key=.*? elements=(\d+)')),
             c1_boxes_s=float(g(r'§C1_OPEN boxes=([\d.]+)s')), c1_all_s=float(g(r'§C1_OPEN boxes=[\d.]+s all_meshes=([\d.]+)s')),
             c3=g(r'§C3_VERDICT (\w+)'), c5_hits=int(g(r'§C5_RESULTS term="Plug Valve" items=(\d+)')),
             boot0=float(g(r'boot_from_mb=([\d.]+)')), boot1=float(g(r'boot_to_mb=([\d.]+)')), boot_t=float(g(r'boot_target_mb=([\d.]+)')),
             heap=float(g(r'heap_gb_per_mvert=([\d.]+)')), civil=g(r'civil_peak_gb=(\S+)'), pairs=int(g(r'§M_PAPER pairs=(\d+)')), worst=g(r'worst_mm=(\S+)'))
    lags = [float(b) - float(a) for a, b in re.findall(r'§C2_WHEEL i=\d+ sent=([\d.]+)s handled=([\d.]+)s', s)]
    q = re.search(r'§C2_QUERY_LAG canvas lookup asked=([\d.]+)s answered=([\d.]+)s', s)
    m.update(lag_min=min(lags), lag_max=max(lags), query_lag=float(q.group(2)) - float(q.group(1)),
             file_mb=m['file_b'] / 1e6, geo_mb=m['geo_b'] / 1e6, ifc_mb=m['ifc_b'] / 1e6, ratio=m['placed'] / m['shapes'], geo_pct=100 * m['geo_b'] / m['file_b'])
    return m
M = _log()
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n):   # 0..999,999 in words, British "and" (the house voice says "five hundred and twenty-eight")
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10 - 2] + ('' if n % 10 == 0 else '-' + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' and ' + words(n % 100))
    return words(n // 1000) + ' thousand' + ('' if n % 1000 == 0 else (' and ' if n % 1000 < 100 else ' ') + words(n % 1000))
def millions(n):   # 1427147 → "one point four million"
    a, b = divmod(round(n / 1e5), 10); return f'{words(a)} point {words(b)} million' if b else f'{words(a)} million'
def about_times(x):   # 18.6 → "nearly nineteen", 18.2 → "just over eighteen", 18.0 → "eighteen"
    f = math.floor(x); fr = x - f
    return words(f) if fr < 0.05 else f'just over {words(f)}' if fr < 0.5 else f'nearly {words(f + 1)}'
if __name__ == '__main__':
    print('§FIGURES', ' '.join(f'{k}={v:.2f}' if isinstance(v, float) else f'{k}={v}' for k, v in M.items()))
    print(f'§FIGURES_SPOKEN java="{millions(M["java"])}" js="{words(round(M["js"] / 1000))} thousand" ratio="{about_times(M["ratio"])}" '
          f'srv="{words(M["srv_mb"])}" jars="{words(M["srv_jars"])}" wasm="{words(M["wasm_kb"])}" seed="{words(M["seed_mb"])}" '
          f'gz="{words(round(M["seed_gz_mb"]))}" tests_gt_code={M["tests_gt_code"]}')
