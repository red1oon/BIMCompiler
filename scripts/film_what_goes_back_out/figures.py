# ⚠ DO NOT REMOVE — Scope: prompts/FILM_WHAT_GOES_BACK_OUT.md §ROWS / §SCRIPT v2. Parses logs/sources.log (bash sources.sh) — the ONE source of every number and date
# in the film; gen_cues.py and diagrams.py import M and never type one. A missing line = AttributeError (the build stops, no silent default).
# usage: python3 figures.py > logs/figures.log   → read §FIGURES.
import os, re, math, datetime as dt
HERE = os.path.dirname(os.path.abspath(__file__))
S = open(os.path.join(HERE, 'logs', 'sources.log')).read()
R = {m.group(1): m.group(2) for m in re.finditer(r'§S_ROW (\S+) .*?\n(.*?)§S_END \1', S, re.S)}
def line(tag): return re.search(rf'^{tag} (.*)$', S, re.M).group(1)
def gl(tag, p, cast=str): return cast(re.search(p, line(tag)).group(1))
def when(r): return dt.datetime.strptime(re.search(r'§S_WHEN (\S+ \S+ \S+)', R[r]).group(1), '%Y-%m-%d %H:%M:%S %z')
D = {k: when(k) for k in R}
D['G1'] = dt.datetime.strptime(gl('§S_G1_HEAD', r'\(red1 (\d{4}-\d\d-\d\d)\)'), '%Y-%m-%d')
D['P1'] = dt.datetime.strptime(gl('§S_P1', r'launched commercially (\d+ \w+ \d{4})'), '%d %b %Y')
D['E3_YEAR'] = int(gl('§S_E3', r'Dion Moult, (\d{4})'))
M = dict(
    a1_files=gl('§S_A1', r'files=(\d+)', int), a1_lines=gl('§S_A1', r'lines=(\d+)', int), a1_mb=gl('§S_A1', r'wasm_bytes=(\d+)', int) / 1e6,
    m1_n=gl('§S_M1', r'~(\d+) real elements', int), m1_act=gl('§S_M1_ACT', r'\((.*)\)').split(', '),
    e4_status=gl('§S_E4', r'status: (.*)$'), date=line('§S_DATE'),
    l_minutes=round((D['L2'] - D['L1']).total_seconds() / 60, 2),   # 05:18:40 → 05:30:14 = 11.57
)
ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
def words(n):
    if n < 20: return ONES[n]
    if n < 100: return TENS[n // 10 - 2] + ('' if n % 10 == 0 else '-' + ONES[n % 10])
    if n < 1000: return ONES[n // 100] + ' hundred' + ('' if n % 100 == 0 else ' and ' + words(n % 100))
    return words(n // 1000) + ' thousand' + ('' if n % 1000 == 0 else (' and ' if n % 1000 < 100 else ' ') + words(n % 1000))
def about(x):   # 9.3 -> "just over nine", 29.998 -> "nearly thirty"
    f = math.floor(x); fr = x - f
    return words(f) if fr < 0.05 else f'just over {words(f)}' if fr < 0.5 else f'nearly {words(f + 1)}'
def mon(d): return d.strftime('%-d %b %Y').upper()
if __name__ == '__main__':
    print('§FIGURES', ' '.join(f'{k}={v}' for k, v in M.items()))
    print('§FIGURES_DATES', ' '.join(f'{k}={v.date() if hasattr(v, "date") else v}' for k, v in sorted(D.items(), key=lambda x: str(x[0]))))
    print(f'§FIGURES_SPOKEN files="{words(M["a1_files"])}" lines="{about(M["a1_lines"] / 1000)} thousand" mb="{about(M["a1_mb"])}" m1="{words(M["m1_n"])}" minutes="{about(M["l_minutes"])}"')
