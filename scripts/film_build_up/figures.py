# ⚠ DO NOT REMOVE — Scope: prompts/FILM_4D_WHY_HARD.md §SCRIPT v1. Parses logs/sources.log (bash sources.sh) — the ONE source of every number, date and
# quote in the film; gen_cues.py and diagrams.py import M and never type one. A missing line = AttributeError (the build stops, no silent default).
# usage: python3 figures.py > logs/figures.log   → read §FIGURES.
import os, re, math, datetime as dt
HERE = os.path.dirname(os.path.abspath(__file__))
S = open(os.path.join(HERE, 'logs', 'sources.log')).read()
def line(tag): return re.search(rf'^{tag} (.*)$', S, re.M).group(1)
def gl(tag, p, cast=str): return cast(re.search(p, line(tag)).group(1))
num = lambda x: int(x.replace(',', ''))
TB = dict(re.findall(r'(\w+)=0 → ([\d,]+)', line('§S_U11T')))
M = dict(
    quotes=re.findall(r'^§S_RQ (.*)$', S, re.M), u3=line('§S_U3'), u13=line('§S_U13'), u4=line('§S_U4'), u16=line('§S_U16'),
    true_box={k: num(v) for k, v in TB.items()}, n_wrong=gl('§S_U11N', r'^([\d,]+) of', num), n_played=gl('§S_U11N', r'of ([\d,]+) played', num),
    better=gl('§S_U14N', r'better=(\d+)', int), worse=gl('§S_U14N', r'worse=(\d+)', int), same=gl('§S_U14N', r'same=(\d+)', int),
    nine=gl('§S_U14N', r'on (\w+) buildings'), deleted=gl('§S_U14D', r'−(\d+) lines', int), added=gl('§S_U14D', r'\+(\d+) /', int),
    gates=gl('§S_U11G', r'GREEN (\d+)/', int), commits=gl('§S_U17', r'n=(\d+)', int),
    first=gl('§S_U17', r'^(\S+)'), last=gl('§S_U17', r'^\S+ (\S+)'), u1=line('§S_U1'),
    o1=gl('§S_O1', r'(all work must be performed in some well-defined order\. For example, in construction work, forms must be built before concrete can be poured)'),
    o2=gl('§S_O2', r'ranged from (two to twenty) stories'), o3b=gl('§S_O3B', r'(more than 300 hundred tasks and it became really complicated to link all elements)'),
    o5=gl('§S_O5', r'(reproducible in its inventory of steps \(three quarters shared between repetitions\) and much less so in its sequence \(a third of the predecessor relations\))'),
    o6a=re.search(r'(LLM performance falls quite short, even with the SOTA models)', S).group(1), o6b=re.search(r'(it is still far from saturating it)', S).group(1),
    duct_m=gl('§S_U6E', r'([\d.]+)m up', float), glass=gl('§S_U6D', r'\*\*(\d+) curtain', int), riser_m=gl('§S_U6B', r'a ([\d.]+)m riser', float),
    date=line('§S_DATE'),
)
M.update(
    code=dict(re.findall(r'(\w+)=(\w+)', line('§S_CODE'))), lpcard=line('§S_LPCARD'),
    t6_date=gl('§S_T6C', r'^(\S+)'), t6_n=gl('§S_T6C', r'\(([\d,]+) → 0\)'), t7=line('§S_T7'),
    b1=gl('§S_B1', r'out of order (\d+ → \d+)'), b3_hhs=gl('§S_B3', r'PASS \(([\d,]+) children'), b3_cl=gl('§S_B3', r'PASS \((\d+), 0\)$'),
    h60=gl('§S_H60', r'NO host for (\d+)'), relay=gl('§S_B6', r'up to ([\d,]+) pieces'),
    w_old=gl('§S_W1', r'coefficient \((\.\d+)\)'), w_new=gl('§S_W1', r'closer to (\.\d+)'),
)
M['worst'] = max(M['true_box'].values()); M['worst_b'] = max(M['true_box'], key=M['true_box'].get)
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
DIG = 'zero one two three four five six seven eight nine'.split()
def point(x): i, f = str(x).split('.'); return f'{words(int(i))} point {" ".join(DIG[int(c)] for c in f)}'
if __name__ == '__main__':
    print('§FIGURES', ' '.join(f'{k}={v}' for k, v in M.items() if k not in ('quotes',)))
    print('§FIGURES_QUOTES', len(M['quotes']), ' | '.join(M['quotes']))
