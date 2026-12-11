# ⚠ DO NOT REMOVE — Scope: prompts/FILM_UNDER_THE_HOOD.md §ROWS. Parses logs/sources.log (bash sources.sh) — the ONE source of every number and date
# in the film; gen_cues.py and diagrams.py import M and never type one. A missing line = AttributeError/KeyError (the build stops, no silent default).
# usage: python3 figures.py > logs/figures.log   → read §FIGURES.
import os, re, math, datetime as dt
HERE = os.path.dirname(os.path.abspath(__file__))
S = open(os.path.join(HERE, 'logs', 'sources.log')).read()
R = {m.group(1): m.group(2) for m in re.finditer(r'§S_ROW (\S+) .*?\n(.*?)§S_END \1', S, re.S)}
def line(tag): return re.search(rf'^{tag} (.*)$', S, re.M).group(1)
def g(r, p, cast=str): return cast(re.search(p, R[r], re.S).group(1))
def gl(tag, p, cast=str): return cast(re.search(p, line(tag)).group(1))
def when(r):
    w = re.search(r'§S_WHEN (\S+)(?: (\S+) (\S+))?', R[r])
    if w.group(1) == 'unmerged': return None   # an open PR (K4) has no date
    return dt.datetime.fromisoformat(w.group(1).replace('Z', '+00:00')) if 'T' in w.group(1) else dt.datetime.strptime(' '.join(w.groups()), '%Y-%m-%d %H:%M:%S %z')
num = lambda x: float(x.replace(',', ''))
M = dict(
    b1_obj=g('B1', r'([\d,]+) objects loaded in', lambda x: int(num(x))), b1_min=g('B1', r'objects loaded in ([\d.]+) minutes', float),
    b2_obj=g('B2', r'>(\d+)K objects hangs viewport', int) * 1000,
    b3_mil=g('B3', r'(\d+)M elements, <\d+s load', int), b3_s=g('B3', r'M elements, <(\d+)s load', int),
    s1_streaming=gl('§S_S1', r'streaming=(\d+)', int),
    s2_ver=gl('§S_S2_VER', r"'v(\d+)'", int),
    s3_off=gl('§S_S3', r'phone_false=(\d+)', int), s3_total=gl('§S_S3_TOTAL', r'modules=(\d+)', int),
    s5_rows=line('§S_S5_ROWS').split(),
    s4_a=gl('§S_S4', r'script tags ([\d.]+) →'), s4_b=gl('§S_S4', r'→ ([\d.]+) MB'), s4_t=gl('§S_S4', r'target ≤ (\d+) MB'),
    s5_kb=g('S5a', r'\(−(\d+) KB\)', int),
    s6_a=g('S6', r'longest frozen task after the DB \| ([\d.]+) s'), s6_b=g('S6', r'longest frozen task after the DB \| [\d.]+ s \| ([\d.]+) s'),
    s7_copies=gl('§S_S7_CAPS', r'Was (\d+) local copies that disagreed', int),
    k1_lines=gl('§S_K1_LINES', r'kernel_ops=(\d+)', int),
    k4_checks=g('K4', r'§W-VERIFY-IMAGE checks=(\d+)', int), k4_fail=g('K4', r'§W-VERIFY-IMAGE checks=\d+ fail=(\d+)', int),
    k4_red=g('K4', r'§W-VERIFY-IMAGE .*?red=(\w+)'), k4_live=g('K4', r'live (\d+) rows vs replay', int), k4_replay=g('K4', r'rows vs replay (\d+)', int),
    k4_state=g('K4', r'§S_STATE (\w+)'),
    r2_files=g('R2', r'\((\d+) files, [\d.]+ MB\)', int), r2_mb=g('R2', r'\(\d+ files, ([\d.]+) MB\)'),
    r2_a=g('R2', r'eager_MB=([\d.]+) tags=\d+ desk_bytes=\d+ desk_files=\d+` \(origin/main'), r2_b=g('R2', r'-> `eager_bytes=\d+ eager_MB=([\d.]+)'),
    v_prs=gl('§S_SPEED', r' prs=(\d+)', int), v_add=gl('§S_SPEED', r' add=(\d+)', int), v_del=gl('§S_SPEED', r' del=(\d+)', int), v_wo=gl('§S_SPEED', r' wo=(\d+)', int),
    o1_low=gl('§S_O1', r'≈ ([\d.]+) MB too low'), o1_a=gl('§S_O1', r'≈ ([\d.]+) MB → ≈'), o1_b=gl('§S_O1', r'→ ≈ ([\d.]+) MB really fetched'),
    o1_sw_files=gl('§S_O1', r'downloads the (\d+) `phone:false`', int), o1_sw_mb=gl('§S_O1', r'precache files \(≈ ([\d.]+) MB\)'),
    date=line('§S_DATE'),
)
D = {k: when(k) for k in R}
D['K1'] = dt.datetime.strptime(gl('§S_K1_WHEN', r'^(\S+ \S+ \S+)'), '%Y-%m-%d %H:%M:%S %z')
D['K2'] = dt.datetime.strptime(gl('§S_K2_WHEN', r'^(\S+ \S+ \S+)'), '%Y-%m-%d %H:%M:%S %z')
D['K3'] = dt.datetime.strptime(gl('§S_K3_WHEN', r'^(\S+ \S+ \S+)'), '%Y-%m-%d %H:%M:%S %z')
M['b3_h16_days'] = (D['H16'].date() - D['B3'].date()).days
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n):   # 0..999,999 in words, British "and"
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10 - 2] + ('' if n % 10 == 0 else '-' + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' and ' + words(n % 100))
    return words(n // 1000) + ' thousand' + ('' if n % 1000 == 0 else (' and ' if n % 1000 < 100 else ' ') + words(n % 1000))
def about(x):   # 9.3 -> "just over nine", 11.6 -> "nearly twelve"
    f = math.floor(x); fr = x - f
    return words(f) if fr < 0.05 else f'just over {words(f)}' if fr < 0.5 else f'nearly {words(f + 1)}'
def dmy(d): return f'{d.day} {d.strftime("%b %Y").upper()}'
if __name__ == '__main__':
    print('§FIGURES', ' '.join(f'{k}={v}' for k, v in M.items()))
    print('§FIGURES_DATES', ' '.join(f'{k}={v.date() if v else None}' for k, v in sorted(D.items())))
    print(f'§FIGURES_SPOKEN b1="{words(M["b1_obj"] // 1000 * 1000)}" b1_min="{about(M["b1_min"])}" b2="{words(M["b2_obj"])}" s3="{words(M["s3_off"])}" '
          f's5="{words(M["s5_kb"])}" days="{words(M["b3_h16_days"])}" prs="{words(M["v_prs"])}"')
