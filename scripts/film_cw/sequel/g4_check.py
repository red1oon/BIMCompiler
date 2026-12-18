#!/usr/bin/env python3
# Implementing prompts/FILM_CIVILWORKS_ERP_LIBERO.md §12.5 (a) — Witness: W-CW-G4
# Issue it exposes: do our YELLOW recipes, rolled up by the legacy rule, land near the public PWD item rate per line?
# A big diff is a FINDING to voice on a card, never a reason to tune a recipe.
# Also FAILs if the roll-up drifts from the hand values recorded in §12.5 (the values the film DB will be witnessed against).
# Usage: python3 g4_check.py [rates_bd.json] [--break-scrap]   (--break-scrap puts scrap INTO cost: must FAIL)
import json, sys, os
from decimal import Decimal as D, ROUND_HALF_UP

args = [a for a in sys.argv[1:] if not a.startswith('--')]
BREAK_SCRAP = '--break-scrap' in sys.argv
path = args[0] if args else os.path.join(os.path.dirname(os.path.abspath(__file__)), 'rates_bd.json')
d = json.load(open(path))

HAND = {  # §12.5 "Hand roll-up (python Decimal ...)" values, verbatim
    'CON-124': D('11517.3524'), 'REB-60': D('94.0000'), 'PILE-PC-350': D('32724.6749'),
    'CW-GT-01': D('36824.6749'), 'CW-EW-01': D('157.3000'), 'CW-ST-CONC': D('18896.3524'),
}

leaf = {}
for sec in ('labour', 'plant', 'materials_estimate'):
    for k, v in d[sec].items():
        if not k.startswith('_'):
            leaf[k] = D(str(v['price']))

recipes = {k: v for k, v in d['recipes'].items() if not k.startswith('_')}
memo = {}

def cost(code, stack=()):
    if code in leaf:
        return leaf[code]
    if code in memo:
        return memo[code]
    if code not in recipes:
        raise SystemExit(f'§CW-G4-VERDICT FAIL reason=no price for child {code} (under {stack})')
    if code in stack:
        raise SystemExit(f'§CW-G4-VERDICT FAIL reason=cycle {stack + (code,)}')
    tot = D(0)
    for line in recipes[code]['lines']:
        child, qty = line[0], D(str(line[1]))
        if BREAK_SCRAP and len(line) > 2 and 'scrap_pct' in line[2]:
            qty = qty * (1 + D(str(line[2]['scrap_pct'])) / 100)
        tot += qty * cost(child, stack + (code,))
    memo[code] = tot
    return tot

q4 = lambda x: x.quantize(D('0.0001'), rounding=ROUND_HALF_UP)
q2 = lambda x: x.quantize(D('0.01'), rounding=ROUND_HALF_UP)
mk = d['markups']
factor = 1 + (D(str(mk['contractor_profit_pct'])) + D(str(mk['contractor_overhead_pct']))) / 100
print(f'§CW-G4-INPUT file={os.path.basename(path)} leaves={len(leaf)} recipes={len(recipes)} quote_factor={factor} break_scrap={BREAK_SCRAP}')

fails = 0
for code in recipes:
    own = q4(cost(code))
    hand = HAND.get(code)
    ok = (hand is None) or own == hand
    if not ok:
        fails += 1
    print(f'§CW-G4-ROLLUP {code} own={own} hand={hand} {"MATCH" if ok else "MISMATCH"}')

rows = d['anchors']['_rows']
judged = 0
for code, a in d['anchors'].items():
    if code.startswith('_'):
        continue
    if code not in recipes:
        fails += 1
        print(f'§CW-G4 {code} FAIL anchor names a recipe that does not exist')
        continue
    anchor = sum(D(str(rows[r]['rate'])) * D(str(f)) for r, f in a['rows'])
    own = cost(code)
    quote = own * factor
    diff = (quote - anchor) / anchor * 100
    judged += 1
    parts = ' + '.join(f'{r}({rows[r]["rate"]}x{f})' for r, f in a['rows'])
    print(f'§CW-G4 {code} own={q2(own)} quote={q2(quote)} anchor={q2(anchor)} diff%={diff.quantize(D("0.1"), rounding=ROUND_HALF_UP)} rows={parts}')

for code, a in d['anchors'].get('_road_no_recipe_yet', {}).items():
    if code.startswith('_'):
        continue
    anchor = sum(D(str(rows[r]['rate'])) * D(str(f)) for r, f in a['rows'])
    print(f'§CW-G4-ROAD {code} anchor_per_{a["per"]}={q2(anchor)} (no recipe yet, not judged) basis="{a["basis"]}"')

if fails:
    print(f'§CW-G4-VERDICT FAIL judged={judged} fails={fails}')
    sys.exit(1)
if judged == 0:
    print('§CW-G4-VERDICT INCONCLUSIVE judged=0')
    sys.exit(2)
print(f'§CW-G4-VERDICT PASS judged={judged} rollup_hand_match={len(HAND)}/{len(HAND)}')
