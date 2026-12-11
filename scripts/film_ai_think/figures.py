# ⚠ DO NOT REMOVE — Scope: prompts/FILM_HOW_DOES_AI_THINK.md §BUILD v1. Parses logs/sources.log (bash sources.sh) — the ONE source of every number and
# date in the film; gen_cues.py and diagrams.py import M and never type one. A missing line = AttributeError/KeyError (the build stops, no silent default).
import os, re, math, datetime as dt
HERE = os.path.dirname(os.path.abspath(__file__))
def _rows():
    s = open(os.path.join(HERE, 'logs', 'sources.log')).read()
    R = {m.group(1): m.group(2) for m in re.finditer(r'§S_ROW (\S+) .*?\n(.*?)§S_END \1', s, re.S)}
    return s, R
S, R = _rows()
def when(r): return dt.datetime.strptime(re.search(r'§S_WHEN (\S+ \S+ \S+)', R[r]).group(1), '%Y-%m-%d %H:%M:%S %z')
def g(r, p, cast=str): return cast(re.search(p, R[r]).group(1))
num = lambda x: int(x.replace(',', ''))
M = dict(
    h1_x=g('H1', r'(\d+)x too large', int),                      # defaults 1000x too large
    h3_cm=g('H3', r'miniature \((\d+-\d+)cm'),                     # "3-5"
    h4_x=g('H4', r'appearing (\d+)x too large', int),
    h5_km=g('H5', r'drawing (\d+)km away', int),
    h6_err=g('H6', r'Round-trip Accuracy: ([\d.]+)mm'),
    h7_x=g('H7', r'appearing (\d+)x too small', int),
    h8_x=g('H8', r'was (\d+)x too small', int),
    h10_min=round((when('H10b') - when('H10a')).total_seconds() / 60),
    h11_origin=g('H11', r'(\d+) transforms at origin', int), h11_mis=g('H11', r'(\d+) of \d+ elements have mismatch', int), h11_of=g('H11', r'\d+ of (\d+) elements', int),
    h12_sh=g('H12', r'SH=(\d+)', int), h12_dx=g('H12', r'DX=(\d+)', int), h12_delta=g('H12', r'(\d+) delta', int),
    h13_el=g('H13', r'ALL ([\d,]+) elements shifted', num), h13_m=g('H13', r'shifted ~(\d+)m', int),
    h14_m=g('H14a', r'IN ([\d.]+)m drift', float), h14_zero=g('H14b', r'(\d+)/\d+ ZERO DRIFT', int), h14_of=g('H14b', r'\d+/(\d+) ZERO DRIFT', int),
    h14_gh=g('H14a', r'GH ([\d.]+)mm', float), h14_cs=g('H14a', r'CS worst=([\d.]+)mm', float),
    h16_obj=g('H16c', r'>(\d+)K objects hangs viewport', int) * 1000,
)
D = {k: when(k) for k in R}
M.update(h7_h8_days=(D['H8'].date() - D['H7'].date()).days, h12_h13_days=(D['H13'].date() - D['H12'].date()).days,
         r0_date=D['R0'], first_ours=dt.datetime.strptime(re.search(r'§S_FIRST_OURS (\S+)', S).group(1), '%Y-%m-%d'), date=re.search(r'§S_DATE (\S+)', S).group(1))
M.update(x3_mil=g('X3b', r'(\d+)M elements, <\d+s load', int), x3_s=g('X3b', r'M elements, <(\d+)s load', int),
         x5_fps=g('X5', r'Both combined:\s+([\d.]+) fps', float), x5_mil=g('X5', r'from ([\d.]+)M-instance scene', float),
         x4_mil=int(re.search(r'§S_X4_PLAN .*?up to (\d+) million', S).group(1)), x4_fps=int(re.search(r'§S_X4_PLAN .*?at (\d+) fps', S).group(1)),
         x1_hits=int(re.search(r'§S_X1_IFC2SQL .*?spatial_index_hits=(\d+)', S).group(1)),
         x6_n=int(re.search(r'to_20apr=(\d+)', S).group(1)), x6_c=int(re.search(r'to_20apr_claude=(\d+)', S).group(1)),
         x_days_his_start_to_our_rtree=(D['X3b'].astimezone(dt.timezone.utc).date() - D['X4b'].astimezone(dt.timezone.utc).date()).days,
         x_days_his_bench=(D['X5'].astimezone(dt.timezone.utc).date() - D['X4b'].astimezone(dt.timezone.utc).date()).days)
M['r0_years'] = (M['first_ours'] - M['r0_date'].replace(tzinfo=None)).days / 365.25
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n):   # 0..999,999 in words, British "and"
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10 - 2] + ('' if n % 10 == 0 else '-' + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' and ' + words(n % 100))
    return words(n // 1000) + ' thousand' + ('' if n % 1000 == 0 else (' and ' if n % 1000 < 100 else ' ') + words(n % 1000))
def about(x):   # 11.97 -> "nearly twelve", 160.0 -> "a hundred and sixty"
    f = math.floor(x); fr = x - f
    return words(f) if fr < 0.05 else f'just over {words(f)}' if fr < 0.5 else f'nearly {words(f + 1)}'
def dmy(d): return f'{d.day} {d.strftime("%b %Y").upper()}'
if __name__ == '__main__':
    print('§FIGURES', ' '.join(f'{k}={v}' for k, v in M.items()))
    print(f'§FIGURES_SPOKEN h13="{words(M["h13_el"])}" h13_m="{words(M["h13_m"])}" h14="{about(M["h14_m"])}" h10_min="{words(M["h10_min"])}" '
          f'h16="{words(M["h16_obj"])}" r0_years="{about(M["r0_years"])}"')
