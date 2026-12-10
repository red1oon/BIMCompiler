# ⚠ DO NOT REMOVE — Scope: prompts/FILM_CUTTING_ERP_BLOAT.md §M + §V2. The ONE place the film's numbers come from:
# MEASURED = parsed from measure_footprint.log (re-run measure_footprint.sh before every build); RECORDED = results of past runs, quoted from their
# spec rows (they change only if that run is repeated). gen_cues.py and diagrams.py import this; neither types a number of its own.
import os, re, math
HERE = os.path.dirname(os.path.abspath(__file__))
def _log():
    s = open(os.path.join(HERE, 'measure_footprint.log')).read()
    g = lambda pat: re.search(pat, s).group(1)
    return dict(date=g(r'§MEASURE date=(\S+)'), ootb_head=g(r'§OOTB_HEAD (\S+)'),
                java=int(g(r'§LEGACY_JAVA files=\d+ loc=(\d+)')), java_files=int(g(r'§LEGACY_JAVA files=(\d+)')),
                srv_mb=int(g(r'§PILOT_SERVER_DU (\d+)M')), srv_jars=int(g(r'§PILOT_SERVER_DU \S+ jars=(\d+)')),
                pg_mb=int(g(r'§LEGACY_PGDB idempiere_pilot\|(\d+) MB')), windows=int(g(r'§LEGACY_DICT \S+ \d+\|(\d+)\|')),
                js=int(g(r'lines_js=(\d+)')), js_files=int(g(r'§OOTB_OWN_CODE files=(\d+)')), tests=int(g(r'§OOTB_TEST_JS lines=(\d+)')),
                seed=int(g(r'§OOTB_SEED bytes=(\d+)')), seed_gz=int(g(r'gzip9=(\d+)')), wasm=int(g(r'sql-wasm\.wasm (\d+)')))
M = _log()
M['ratio'] = M['java'] / M['js']; M['seed_mb'] = round(M['seed'] / 1e6); M['seed_gz_mb'] = round(M['seed_gz'] / 1e6, 1)
M['wasm_kb'] = round(M['wasm'] / 1000); M['tests_gt_code'] = M['tests'] > M['js']
# RECORDED results (spec rows P3–P7), not measured by this build:
R = dict(tables=925, rows=41302818, win_same=350, win_all=370, gaps=12, own_tests=99, shop=25, uat=86, scenarios=20)
# §V2 SPEED (rows P16–P19), recorded runs: build/erp/logs_load/erp_load_20261011T214229.log (12 Oct 2026, 3 runs, medians) ·
# build/erp/poc_remote_pos.log §RPOS-LOCAL (Jun 2026) · build/erp/period_close_drive.log §PCLOSE-BROWSER (Jun 2026) · build/erp/bench_oplog_pg.log §BENCH (Jun 2026)
S = dict(tree_cold_s=0.92, tree_warm_s=0.57, so_win_cold_s=0.25, sale_ms=0.01, sales_per_s=167219, ckpt_ms=0.90, genesis_ms=47.70, ckpt_x=53,
         pg_1000_ms=5.24, ours_1000_ms=208.45)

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
