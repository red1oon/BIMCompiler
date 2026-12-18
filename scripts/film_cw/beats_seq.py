# ⚠ DO NOT REMOVE — Civil Works SEQUEL film beat table (EN). Spec: prompts/FILM_CIVILWORKS_ERP_LIBERO.md §12-§13 (owner 2026-12-19: "proceed" = cards + narration).
# Build: CW_BEATS=beats_seq python3 build_cw.py <facts|assets|voice|video|fit|mux> ~/bim-compiler/build/film_cw_sequel ; cards: python3 cards_seq.py <builddir> (after facts).
# Every range is cut at a §SEQ_BEAT time the recorder logged (take1/rec_seq.log); every spoken number is {fact:id} read from the recorder's §SEQ_FACT lines or the
#   builder's §CW-SEQ lines (resolve_facts below refuses a missing one and cross-checks the ones that must agree). No digit typed in a voiced line.
# Owner rules: "Civil Works" only (no project, agency or prospect name); English; the Libero beats stop before posting (D3); the card BEFORE the closing card affirms the
#   data-first value chain (owner directive 2026-12-19). Honest limits voiced: public rates of one zone (a stated choice), recipe quantities are stated rules, reports as planned.
import os, re, sys
HOME = os.path.expanduser('~')
B = HOME + '/bim-compiler/build/film_cw_sequel'
TAKE = B + '/take1/seq.mp4'
TAKE_LOG = B + '/take1/rec_seq.log'
BUILD_LOG = B + '/build_s12.log'
STILLS = B + '/take1/stills'
SNIPS = ''
CLIP_CROP = 'null'
OUT_NAME = 'CivilWorks_Project_ERP_Setup_EN.mp4'
CARDS = B + '/cards'
CRED = HOME + '/bim-compiler/build/film_cw/cards3/credentials.png'
# beat start times of the take (§SEQ_BEAT); a sub-clip = the last <span> s of a beat (the window with its numbers in view), ending 0.3 s before the next beat
_BT = [(m.group(1), float(m.group(2))) for m in re.finditer(r'§SEQ_BEAT id=(\S+) t=([\d.]+)', open(TAKE_LOG).read())] if os.path.exists(TAKE_LOG) else []
def rng(beat, span=8.5, until=None):
    i = [k for k, _ in _BT].index(beat); end = _BT[i + 1][1] - 0.3; a = max(_BT[i][1] + 0.5, end - span)
    return [(round(a, 2), round(end if until is None else min(end, until), 2))]   # film 1's end card (the CAPEX UAT Guide film's own, reused as it is)

def resolve_facts():
    T, L = open(TAKE_LOG).read(), open(BUILD_LOG).read(); F = {}
    def g(fid, src, rx, kind='int', fn=None):
        m = re.search(rx, T if src == 'take' else L)
        if not m: sys.exit(f'§FILM_CW FACT_MISSING {fid} /{rx}/ in {src}')
        v = m.group(1) if fn is None else fn(m)
        F[fid] = {'value': str(v), 'kind': kind, 'src': (TAKE_LOG if src == 'take' else BUILD_LOG) + ' /' + rx + '/'}
    g('boq_total', 'take', r'§SEQ_FACT b1 project_lines=\d+ total=([\d.]+)', 'bdt')
    g('boq_lines', 'take', r'§SEQ_FACT b1 project_lines=(\d+)')
    g('piles', 'take', r'§SEQ_FACT b1 .*?\["CW-GT-01",(\d+),')
    g('rate_rig', 'take', r'§SEQ_FACT b2 rates=.*?\["PLT-PILERIG-PC",(\d+)\]', 'bdt')
    g('rate_lab', 'take', r'§SEQ_FACT b2 rates=.*?\["LAB-ORDINARY",(\d+)\]', 'bdt')
    g('rig_qty', 'take', r'§SEQ_FACT b3 .*?\["PLT-PILERIG-PC",([\d.]+)\]', 'half')
    g('lab_qty', 'take', r'§SEQ_FACT b3 .*?\["LAB-ORDINARY",(\d+)\]')
    g('pile_qty', 'take', r'§SEQ_FACT b3 .*?\["PILE-PC-350",(\d+)\]')
    m = re.search(r'§MFGCASE-VERDICT MATCH judged=(\d+) diffs=0', open(B + '/legacy_case.log').read())   # mfg_chain_case.js, legacy pilot vs twin (prompts §12.5 (g))
    if not m: sys.exit('§FILM_CW FACT_MISSING case_judged (no MATCH verdict in legacy_case.log)')
    F['case_judged'] = {'value': m.group(1), 'kind': 'int', 'src': B + '/legacy_case.log §MFGCASE-VERDICT'}
    g('cost_pile', 'take', r'§SEQ_FACT b4 rolled_up=.*?\["CW-GT-01",([\d.]+)\]', 'bdt', lambda m: f'{float(m.group(1)):.2f}')
    g('quote_pile', 'take', r'§SEQ_FACT b5 quote=.*?\["CW-GT-01",([\d.]+)\]', 'bdt')
    g('order_no', 'take', r'§SEQ_FACT b6 order=\{"n":"(\d+)"', 'int')
    g('crew_rate', 'take', r'§SEQ_FACT b7 crews=.*?\["WC-PILING","[^"]*",(\d+)\]', 'bdt')
    g('rigs', 'take', r'Piling crew \((\d+) rigs\)')
    g('mixers', 'take', r'Batching crew \((\d+) mixers\)')
    g('binders', 'take', r'Rod-binding crew \((\d+) rod-binders\)')
    g('piles_day', 'take', r'§SEQ_FACT b7r routings=.*?\["CW-GT-01","Driving",null,1,(\d+)\]')
    g('n_orders', 'take', r'§SEQ_FACT b8 orders=.*grid_rows=(\d+)')
    g('drive_days', 'take', r'§SEQ_FACT b8a driving_mo_activities=.*?\["Driving",(\d+),')
    g('n_materials', 'take', r'§SEQ_FACT b9 (po_lines=.*?) receipt', 'int', lambda m: len(re.findall(r'\["MAT-', m.group(1))))
    g('po_total', 'build', r'§CW-SEQ-S12 PO \d+ complete ok=true +status=CO total=([\d.]+)', 'bdt')
    g('act_drive', 'take', r'§SEQ_FACT b10c activity_cost=.*?\["1000000",-?(\d+)\]', 'bdt')
    g('actual_pile', 'take', r'per_pile=([\d.]+)', 'bdt')
    g('booked_gap', 'build', r'§CW-SEQ-S12 FINDING driving booked-vs-recipe=(\d+)', 'bdt')
    g('idle', 'build', r'\+ (\d+) idle pile-slots', 'int')
    g('receipt_total', 'take', r'driven_piles_receipt_cost=([\d.]+)', 'bdt')
    raw_cost = float(re.search(r'§SEQ_FACT b4 rolled_up=.*?\["CW-GT-01",([\d.]+)\]', T).group(1))   # unrounded: the gap is computed before any rounding
    gap_total = float(F['receipt_total']['value']) - int(F['piles']['value']) * raw_cost
    F['gap_total'] = {'value': f'{gap_total:.2f}', 'kind': 'bdt', 'src': 'receipt_total - piles x rolled-up cost (unrounded)'}
    F['gap_pile'] = {'value': f'{gap_total / int(F["piles"]["value"]):.2f}', 'kind': 'bdt', 'src': 'gap_total / piles'}
    per_pile_res = float(F['rate_rig']['value']) * float(F['rig_qty']['value']) + float(F['rate_lab']['value']) * float(F['lab_qty']['value'])
    F['res_pile'] = {'value': f'{per_pile_res:.0f}', 'kind': 'bdt', 'src': 'rate_rig x rig_qty + rate_lab x lab_qty (the recipe)'}
    # cross-checks: the same number on both sides, or the film says nothing
    n = int(F['piles']['value'])
    if abs(gap_total - float(F['booked_gap']['value'])) > 1: sys.exit(f"§FILM_CW FACT_MISMATCH receipt - recipe {gap_total:.2f} != booked gap {F['booked_gap']['value']}")
    if abs(float(F['crew_rate']['value']) + int(F['idle']['value']) * per_pile_res - float(F['booked_gap']['value'])) > 0.5: sys.exit('§FILM_CW FACT_MISMATCH booked gap != mobilisation day + idle slots x recipe resources')
    if int(F['rigs']['value']) * 2 != int(F['piles_day']['value']): sys.exit('§FILM_CW FACT_MISMATCH rigs x 2 != piles a day')
    return F

ITEMS = [
 ("card", "title", dict(dur=3.6, kicker="Civil Works", l1="Project", l2="ERP setup", line="Where each price comes from, and how the works get made")),
 ("png", "idea", dict(dur=5.0, png=CARDS + '/idea.png', lead=0.8, src="cards_seq.py idea (no number)",
   short="F: Who typed the prices in this bill? | M: Nobody. Watch where they come from.",
   detail="F: Who typed the prices in this bill? | M: Nobody. Each price comes out of a recipe and a public list of rates. And once the job is won, the same data makes the works orders.")),
 ("card", "ch1", dict(dur=3.6, kicker="1", l1="Where each", l2="price comes from", line="")),
 ("sub", "rates", dict(src=TAKE, ranges=rng('b2_rates'), src_note="§SEQ_BEAT b2_rates; §SEQ_FACT b2",
   short="F: Where do the rates come from? | M: A public schedule of rates. A pile rig, {fact:rate_rig} a day.",
   detail="F: Where do the rates come from? | M: A public schedule of rates, the twenty twenty-two book, one zone, stated on the list. A pile rig, {fact:rate_rig} a day. A labourer, {fact:rate_lab}.")),
 ("sub", "recipe", dict(src=TAKE, ranges=rng('b3_recipe'), src_note="§SEQ_FACT b3",
   short="F: And the recipe? | M: One driven pile: the pile, {fact:rig_qty} a rig-day, {fact:lab_qty} labour-days.",
   detail="F: And the recipe? | M: One driven pile: the precast pile, {fact:rig_qty} a rig-day, and {fact:lab_qty} labour-days. The quantities are stated rules, and you can switch them.")),
 ("sub", "cost", dict(src=TAKE, ranges=rng('b4_cost'), src_note="§SEQ_FACT b4",
   short="F: Who adds it up? | M: Rollup BOM Cost. {fact:cost_pile} a driven pile.",
   detail="F: Who adds it up? | M: Rollup BOM Cost, the same process legacy runs, level by level. {fact:cost_pile} for one driven pile.")),
 ("sub", "quote", dict(src=TAKE, ranges=rng('b5_quote'), src_note="§SEQ_FACT b5",
   short="M: The tender list adds the mark-ups: {fact:quote_pile} a pile.",
   detail="M: Then the tender list adds the book's mark-ups. {fact:quote_pile} a pile.")),
 ("sub", "bill", dict(src=TAKE, ranges=rng('b1_project'), src_note="§SEQ_FACT b1",
   short="F: So the bill? | M: A project, {fact:boq_lines} lines, about {fact:boq_total}.",
   detail="F: So the bill? | M: A project of {fact:boq_lines} lines. The quantities come from the model, the prices from the tender list. {fact:boq_total}.")),
 ("card", "ch2", dict(dur=3.6, kicker="2", l1="The", l2="award", line="")),
 ("sub", "award", dict(src=TAKE, ranges=rng('b6_order'), src_note="§SEQ_FACT b6",
   short="F: And when the job is won? | M: One click makes the order.",
   detail="F: And when the job is won? | M: One click turns the project into its order, line for line. Completed as a standard order, it starts the works orders by itself.")),
 ("card", "ch3", dict(dur=3.6, kicker="3", l1="Libero", l2="set up", line="")),
 ("sub", "crews", dict(src=TAKE, ranges=rng('b7_crews'), src_note="§SEQ_FACT b7",
   short="F: Who does the work? | M: Crews. The piling crew, {fact:rigs} rigs, {fact:crew_rate} a day.",
   detail="F: Who does the work? | M: Crews, sized from the driving rate. The piling crew is {fact:rigs} rigs and their labourers, {fact:crew_rate} a day. Then {fact:mixers} mixers, and {fact:binders} rod-binders.")),
 ("sub", "routing", dict(src=TAKE, ranges=rng('b7_routing'), src_note="§SEQ_FACT b7r",
   short="M: A routing: one day to mobilise, then {fact:piles_day} piles a day.",
   detail="M: Each made item gets a routing. For the piles: a day to mobilise, then {fact:piles_day} piles a day.")),
 ("sub", "planning", dict(src=TAKE, ranges=rng('b7_planning', 5.6), src_note="§SEQ_FACT b7p",
   short="M: Planning ties recipe, routing and site together.",
   detail="M: And product planning ties the recipe, the routing and the site together.")),
 ("card", "ch4", dict(dur=3.6, kicker="4", l1="The works,", l2="made", line="")),
 ("sub", "orders", dict(src=TAKE, ranges=rng('b8_orders', 12.5), src_note="§SEQ_FACT b8 + b8a",
   short="F: And the works orders? | M: {fact:n_orders}, each from the one above. All closed.",
   detail="F: And the works orders? | M: {fact:n_orders} of them, each read off the one above: batching, rods, casting, driving. Driving takes {fact:drive_days} days. All closed.")),
 ("sub", "purchase", dict(src=TAKE, ranges=rng('b9_purchase'), src_note="§SEQ_FACT b9",
   short="F: And the materials? | M: Bought, in the quantities the orders need.",
   detail="F: And the materials? | M: Bought. The order quantity is what the works orders need: cement, sand, stone and rod. Then received into the store.")),
 ("sub", "reports", dict(src=TAKE, ranges=rng('b10_collectors', 4.0), src_note="§SEQ_FACT b10 + b10c",
   short="M: Then the site reports: crew days, materials, piles.",
   detail="M: Then the site reports: the crew days, the materials issued, the piles received. Here they are entered as planned.")),
 ("png", "actual", dict(dur=6.0, png=CARDS + '/actual.png', lead=0.8, src="cards_seq.py actual: §SEQ_FACT b4/b10c + §CW-SEQ-S12 FINDING",
   short="F: Did it cost as priced? | M: Close. The gap is the mobilisation day and {fact:idle} empty slots.",
   detail="F: And did it cost as priced? | M: Close. {fact:actual_pile} a pile, against {fact:cost_pile} in the recipe. The gap is the day to mobilise, and {fact:idle} empty slots on the last day.")),
 ("png", "upstream", dict(dur=5.0, png=CARDS + '/upstream.png', lead=0.8, src="cards_seq.py upstream: prompts §12.8 LG19/LG20, PR #13/#14",
   short="F: Any surprises? | M: Two faults in Libero itself. The fixes went back to its project.",
   detail="F: Any surprises? | M: Two faults in Libero itself, found on the way. The fixes went back to its project.")),
 ("png", "chain", dict(dur=7.0, png=CARDS + '/chain.png', lead=0.8, src="cards_seq.py chain: every value a fact",
   short="M: A data-first chain. No number typed.",
   detail="M: A data-first chain. Model quantities and public rates go in. Recipes, costs, the quote, the order and the works orders come out. No number typed.")),
 ("card", "closing", dict(dur=4.4, kicker="Civil Works", l1="Priced from data.", l2="Made by Libero.", line="Public rates · stated recipe rules · reports as planned · no posting")),
 ("png", "credentials", dict(dur=7.0, png=CRED, lead=1.0, src_note="the UAT film's own line over this card",
   short="F: The contact is on screen.", detail="F: The contact is on screen.")),
]
