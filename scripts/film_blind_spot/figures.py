# ⚠ DO NOT REMOVE — Scope: prompts/FILM_BLIND_SPOT.md §SCRIPT v1. Parses logs/sources.log (bash sources.sh) — the ONE source of every number, date and quote
# in the film; gen_cues.py and diagrams.py import M/D and never type one. A missing line = AttributeError (the build stops, no silent default).
# usage: python3 figures.py > logs/figures.log   → read §FIGURES.
import os, re, math, datetime as dt
HERE = os.path.dirname(os.path.abspath(__file__))
S = open(os.path.join(HERE, 'logs', 'sources.log')).read()
R = {m.group(1): m.group(2) for m in re.finditer(r'§S_ROW (\S+) .*?\n(.*?)§S_END \1', S, re.S)}
def line(tag): return re.search(rf'^{tag} (.*)$', S, re.M).group(1)
def gl(tag, p, cast=str): return cast(re.search(p, line(tag)).group(1))
def gr(r, p, cast=str): return cast(re.search(p, R[r], re.S).group(1))
def when(r): return dt.datetime.strptime(re.search(r'§S_WHEN (\S+ \S+ \S+)', R[r]).group(1), '%Y-%m-%d %H:%M:%S %z')
D = {k: when(k) for k in R if k.startswith('T')}
D['P1'] = dt.datetime.fromisoformat(gl('§S_P1', r'created=(\S+)').replace('Z', '+00:00'))
D['P2'] = dt.datetime.fromisoformat(gl('§S_P2', r'created=(\S+)').replace('Z', '+00:00'))
D['P4'] = dt.datetime.fromisoformat(gl('§S_P4', r'published=(\S+)').replace('Z', '+00:00'))
D['H7'] = dt.datetime.strptime(gl('§S_H7', r'Published:?\s*([A-Z][a-z]+ \d+, 20\d\d)'), '%B %d, %Y')
D['B1'] = int(gl('§S_B1_PAGE', r'Harnad, S\. \((\d{4})\)'))
D['H1'] = int(gr('H1', r'§S_PUB (\d{4})')); D['H2'] = int(gr('H2', r'§S_PUB (\d{4})'))
M = dict(
    still=gl('§S_W4', r'STILL: α=([\d.]+)'), right=gl('§S_W4', r'RIGHT: α=([\d.]+)'), left=gl('§S_W4', r'LEFT: α=([\d.]+)'),
    d_right=gl('§S_W4', r'RIGHT: α=[\d.]+° \(Δ=([-+\d.]+)'), d_left=gl('§S_W4', r'LEFT: α=[\d.]+° \(Δ=([-+\d.]+)'),
    formulas=gl('§S_W3', r'All (\d+) formula attempts', int), gap_commits=gl('§S_GAP_COMMITS', r'(\d+)', int),
    t8_files=gl('§S_T8_STAT', r'(\d+) files', int), t8_ins=gl('§S_T8_STAT', r'(\d+) insertions', int),
    h1_n=gr('H1', r'(\w+) state-of-the-art AI assistants'), h4_acc=gr('H4', r'average accuracy of ([\d.]+)%'), h5_up=gr('H5', r'up to ([\d.]+)%'),
    b1_quote=gr('B1', r'(analogous to trying to learn Chinese from a Chinese/Chinese dictionary alone)'),
    h2_quote=gr('H2', r'(initial information disproportionately influences judgment)'), h3_quote=gr('H3', r'(LLMs struggle to self-correct their responses without external feedback)'),
    h1_quote=gr('H1', r'(match user beliefs over truthful ones)'), p4_note=gl('§S_P4', r'- (Removed `DeviceOrientationControls`\. #\d+)'),
    p2_title=gl('§S_P2', r'title=(.*)$'), t4_minus=line('§S_T4_DIFF'), date=line('§S_DATE'),
)
M['to_done_min'] = int((D['T5'] - D['T4']).total_seconds() // 60)
M['gap_h'] = round((D['T8'] - D['T6']).total_seconds() / 3600, 2)
M['t2_h'] = D['T2'].hour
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
DIG = 'zero one two three four five six seven eight nine'.split()
def point(x): i, f = str(x).split('.'); return f'{words(int(i))} point {" ".join(DIG[int(c)] for c in f)}'
def mon(d): return d.strftime('%-d %b %Y').upper()
def hm(d): return d.strftime('%H:%M')
if __name__ == '__main__':
    print('§FIGURES', ' '.join(f'{k}={v}' for k, v in M.items() if k != 't4_minus'))
    print('§FIGURES_DATES', ' '.join(f'{k}={v}' for k, v in sorted(D.items())))
