# ⚠ DO NOT REMOVE — Civil Works FILM 3 (planning) beat table (EN). Spec: prompts/FILM_CIVILWORKS_PLANNING_RESUME.md §2 (outline as written, no approval gate; owner reviews the film).
# Build: CW_BEATS=beats_plan python3 build_cw.py <facts|assets|voice|video|fit|mux> ~/bim-compiler/build/film_cw_plan ; cards: python3 cards_plan.py <builddir> (after facts).
# READ the §FILM_CW lines after every stage. Every range is cut at a §SEQ_BEAT time the recorder logged (take4/rec_seq.log); every spoken number is {fact:id} read from the recorder's
#   §SEQ_FACT lines, the builder's §CW-SEQ-S13 lines (build_s13.log), the two sidecar witnesses' own logs, or the legacy pilot case files (resolve_facts below refuses a missing one,
#   cross-checks the ones that must agree). No digit typed in a voiced line; no counting word typed either (a count is a fact).
# Owner rules: "Civil Works" only (no project, agency or prospect name); English; the card BEFORE the closing card affirms the data-first value chain; the Mfg process (Libero: weekly
#   works orders, routings, material plan, capacity plan) is what the film shows; honest limits voiced (§5 of the resume file).
# Nothing here is taken from an earlier plan-film script, card or narration (superseded).
import os, re, sys, json
HOME = os.path.expanduser('~')
B = HOME + '/bim-compiler/build/film_cw_plan'
TAKE = B + '/take4/seq.mp4'
TAKE_LOG = B + '/take4/rec_seq.log'
BUILD_LOG = B + '/build_s13.log'
W4D_LOG, W5D_LOG = B + '/witness_master.log', B + '/witness_5d.log'
# the CAPEX UAT dashboard leg, the way film one recorded it (rec_v3.js legDash: LEG=dash, the login's client 17, default Classic layout); the film DB is film one's (13 projects, the PA rows), not plan.db
DASH = B + '/take_dash/dash.mp4'; DASH_LOG = B + '/take_dash/rec_v3.log'
LEG = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sequel/legacy'))
STILLS = ''; SNIPS = ''; CLIP_CROP = 'null'
OUT_NAME = 'CivilWorks_Civil_Works_Project_Using_Libero_Mfg_EN_2026-12-19_dashboard.mp4'
CARDS = B + '/cards'
CRED = HOME + '/bim-compiler/build/film_cw/cards3/credentials.png'
_BT = [(m.group(1), float(m.group(2))) for m in re.finditer(r'§SEQ_BEAT id=(\S+) t=([\d.]+)', open(TAKE_LOG).read())] if os.path.exists(TAKE_LOG) else []
def t0(beat): return dict(_BT)[beat]
_DB = dict((m.group(1), float(m.group(2))) for m in re.finditer(r'§CW3_BEAT leg=dash id=(\S+) t=([\d.]+)', open(DASH_LOG).read())) if os.path.exists(DASH_LOG) else {}
def dash_range(a, b): return (_DB[a], round(_DB[b] - 0.1, 2))   # the recorder's own beat times: from the top of the page to just before the bottom beat
def seg(beat, a, b, crop=None):
    """the window [beat+a, beat+b] of the take (a, b in seconds after the beat's §SEQ_BEAT time); guarded to end 0.3 s before the next beat marker"""
    i = [k for k, _ in _BT].index(beat); end = _BT[i + 1][1] - 0.3; s = _BT[i][1] + a; e = min(_BT[i][1] + b, end)
    if e - s < 0.5: sys.exit(f'§FILM_CW GUARD range {beat} [{a},{b}] empty (beat is {end + 0.3 - _BT[i][1]:.2f} s long)')
    return (round(s, 2), round(e, 2)) + ((crop,) if crop else ())

def resolve_facts():
    T, L = open(TAKE_LOG).read(), open(BUILD_LOG).read(); F = {}
    def g(fid, src, rx, kind='int', fn=None):
        text = {'dash': open(DASH_LOG).read(), 'take': T, 'build': L, 'w4d': open(W4D_LOG).read(), 'w5d': open(W5D_LOG).read()}[src]
        m = re.search(rx, text, re.S)
        if not m: sys.exit(f'§FILM_CW FACT_MISSING {fid} /{rx}/ in {src}')
        v = m.group(1) if fn is None else fn(m)
        F[fid] = {'value': str(v), 'kind': kind, 'src': {'take': TAKE_LOG, 'build': BUILD_LOG, 'w4d': W4D_LOG, 'w5d': W5D_LOG, 'dash': DASH_LOG}[src] + ' /' + rx + '/'}
    # recorder (the screens)
    g('n_orders', 'take', r'§SEQ_FACT pl1 driving_orders=(\d+)')
    g('piles', 'take', r'§SEQ_FACT pl1 driving_orders=\d+ piles=(\d+)')
    g('per_week', 'take', r'§SEQ_FACT pl1 .*? per_week=(\d+)')
    g('last_qty', 'take', r'§SEQ_FACT pl1 .*? last_qty=(\d+)')
    g('days', 'take', r'§SEQ_FACT pl2 weekly_order_nodes=.*?"Driving",null,(\d+),\d+\]')
    g('per_day', 'take', r'§SEQ_FACT pl2 weekly_order_nodes=.*?"Driving",null,\d+,(\d+)\]')
    g('mob_days', 'take', r'§SEQ_FACT pl2 weekly_order_nodes=\[\["80000",\d+,"Mobilisation",(\d+),')
    g('rigs', 'take', r'§SEQ_FACT pl6 config=.*?\["CW_PLAN_PILE_RIGS","(\d+)"\]')
    g('cfg_days', 'take', r'§SEQ_FACT pl6 config=.*?\["CW_PLAN_DRIVING_DAYS_WEEK","(\d+)"\]')
    g('lead_rod', 'take', r'§SEQ_FACT pl6 config=.*?\["CW_PLAN_LEAD_MAT-ROD","(\d+)"\]')
    g('lead_sand', 'take', r'§SEQ_FACT pl6 config=.*?\["CW_PLAN_LEAD_MAT-SAND","(\d+)"\]')
    g('n_mats', 'take', r'§SEQ_FACT pl3 requisitions=(.*?\]\]) grid_rows', 'int', lambda m: len(re.findall(r'\["MAT-', m.group(1))))
    g('req_rows', 'take', r'§SEQ_FACT pl3 requisitions=.*? grid_rows=(\d+)')
    g('cement', 'take', r'§SEQ_FACT pl3 requisitions=\[\["MAT-CEMENT",\d+,([\d.]+),', 'approx3')
    g('rod', 'take', r'§SEQ_FACT pl3 requisitions=.*?\["MAT-ROD",\d+,([\d.]+),', 'approx3')
    g('rod_first', 'take', r'§SEQ_FACT pl3b earliest_needs=\[\["\d+","(\d{4}-\d\d-\d\d)","MAT-ROD"\]', 'date')
    g('award', 'take', r'§SEQ_FACT pl3b .*? award=(\d{4}-\d\d-\d\d)', 'date')
    g('n_030', 'take', r'§SEQ_FACT pl4 notices=\[\["MRP-030",(\d+)\]')
    g('n_120', 'take', r'§SEQ_FACT pl4 notices=.*?\["MRP-120",(\d+)\]')
    g('promise', 'take', r'§SEQ_FACT pl4 .*? promise=(\d{4}-\d\d-\d\d)', 'date')
    # the dashboard (film one's own facts: §DASH_TILE lines of the leg's log)
    g('dash_projects', 'dash', r'§DASH_TILE source=sqlite tile=total_projects value=(\d+)')
    g('dash_budget', 'dash', r'§DASH_TILE source=sqlite tile=approved_budget value=301:([\d.]+)', 'myr')
    # builder (the plans)
    g('name_a', 'build', r'§CW-SEQ-S13 d notice MRP-120 x1 CW-EW-01 (.*?) \(BOQ line\)', 'text', lambda m: m.group(1).lower().replace('/', ' and '))
    g('name_b', 'build', r'§CW-SEQ-S13 d notice MRP-120 x1 CW-ST-CONC (.*?) \(CW-ST', 'text', lambda m: m.group(1).lower())
    g('n_crews', 'build', r'(?s)(§CW-SEQ-S13 e load.*)', 'int', lambda m: len(re.findall(r'§CW-SEQ-S13 e load \{', m.group(1))))
    g('load_days', 'build', r'§CW-SEQ-S13 e load \{"v":"WC-PILING","days":(\d+),')
    peaks = [int(x) for x in re.findall(r'§CW-SEQ-S13 e load \{[^}]*"peak":(\d+)', L)]; over = [int(x) for x in re.findall(r'§CW-SEQ-S13 e load \{[^}]*"overloaded":(\d+)', L)]
    F['peak'] = {'value': str(max(peaks)), 'kind': 'int', 'src': BUILD_LOG + ' max of §CW-SEQ-S13 e load peak'}
    F['over'] = {'value': str(sum(over)), 'kind': 'int', 'src': BUILD_LOG + ' sum of §CW-SEQ-S13 e load overloaded'}
    m = re.search(r'§CW-SEQ-S13 plant scaled x[\d.]+ (\[\[.*?\]\])', L)
    if not m: sys.exit('§FILM_CW FACT_MISSING plant_scaled')
    P = {r[1]: r for r in json.loads(m.group(1))}
    for fid, key, idx, kind in (('cast_old', 'Casting', 2, 'int'), ('cast_new', 'Casting', 3, 'int'), ('batch_old', 'Batching', 2, 'int'), ('batch_new', 'Batching', 3, 'approx3'), ('cut_old', 'Cut and bend', 2, 'int'), ('cut_new', 'Cut and bend', 3, 'approx3')):
        F[fid] = {'value': str(round(P[key][idx], 4) if kind == 'approx3' else int(round(P[key][idx]))), 'kind': kind, 'src': BUILD_LOG + ' §CW-SEQ-S13 plant scaled ' + key}
    g('over_before', 'build', r'before §14\.7: (\d+) days at 2 against 1')
    g('week1_start', 'build', r'§CW-SEQ-S13 d driving week 1 \["80000",\d+,"(\d{4}-\d\d-\d\d) ', 'date')
    g('n_mo', 'build', r'Created MO=(\d+), DO=\d+, MR=\d+, Notice=\d+')
    g('n_mr', 'build', r'Created MO=\d+, DO=\d+, MR=(\d+), Notice=\d+')
    g('n_notice', 'build', r'Created MO=\d+, DO=\d+, MR=\d+, Notice=(\d+)')
    g('checks', 'build', r'§CW-SEQ-VERDICT PASS judged=(\d+) failed=0')
    g('tasks', 'build', r'§CW-SEQ-S13 MS 4d\.v1 tasks=(\d+)')
    g('per_type', 'build', r'§CW-SEQ-S13 MS 4d\.v1 tasks=\d+ piling=(\d+)')
    g('rows5d', 'build', r'§CW-SEQ-S13 MS 5d\.v1 rows=(\d+)')
    g('w4d', 'w4d', r'§CW-MS-VERDICT PASS judged=(\d+) failed=0')
    g('w5d', 'w5d', r'§CW-5D-VERDICT PASS judged=(\d+) failed=0')
    g('cost5d', 'w5d', r'total_BDT=(\d+)', 'bdt')
    # the legacy pilot cases the limits cite (files, not typed)
    shapes = 0
    for f in ('mrp_cw_legacy.json', 'mrp_cw_sat_legacy.json'):
        d = json.load(open(f'{LEG}/{f}'))
        if d['process']['ok'] and d['rows'].get('pp_order'): shapes += 1
    F['shapes'] = {'value': str(shapes), 'kind': 'int', 'src': f'{LEG}/mrp_cw_legacy.json + mrp_cw_sat_legacy.json (legacy pilot cases that ran: process ok, a planned order written)'}
    d = json.load(open(f'{LEG}/mrp_lg27_legacy.json'))
    F['lg27_req'] = {'value': str(sum(1 for r in d['rows']['m_requisition'] if r['daterequired'][:10] < d['today'])), 'kind': 'int', 'src': f'{LEG}/mrp_lg27_legacy.json requisitions dated before the run day {d["today"]}'}
    F['lg27_pd'] = {'value': str(sum(1 for r in d['rows']['ad_note'] if r['code'] == 'MRP-150')), 'kind': 'int', 'src': f'{LEG}/mrp_lg27_legacy.json ad_note MRP-150 count'}
    F['kinds'] = {'value': str(int(F['tasks']['value']) // int(F['per_type']['value'])), 'kind': 'int', 'src': 'tasks / per_type'}
    # cross-checks: the same number on both sides, or the film says nothing
    X = lambda fid: int(F[fid]['value'])
    if X('days') != X('cfg_days'): sys.exit(f"§FILM_CW FACT_MISMATCH order driving days {X('days')} != setting {X('cfg_days')}")
    if X('rigs') * 2 != X('per_day'): sys.exit('§FILM_CW FACT_MISMATCH rigs x 2 != piles a day')
    if X('per_day') * X('days') != X('per_week'): sys.exit('§FILM_CW FACT_MISMATCH piles a day x days != piles a week')
    if (X('n_orders') - 1) * X('per_week') + X('last_qty') != X('piles'): sys.exit('§FILM_CW FACT_MISMATCH weeks x per week + last != piles')
    if X('req_rows') != X('n_mr') or X('req_rows') != X('n_mats') * X('n_orders'): sys.exit('§FILM_CW FACT_MISMATCH requisition count (grid / builder / materials x weeks)')
    if X('n_030') != X('n_orders'): sys.exit('§FILM_CW FACT_MISMATCH de-expedite notices != weekly orders')
    if X('n_030') + X('n_120') != X('n_notice') and X('n_notice') < X('n_030') + X('n_120'): sys.exit('§FILM_CW FACT_MISMATCH notices')
    if X('tasks') != X('per_type') * X('kinds') or X('kinds') != 4: sys.exit('§FILM_CW FACT_MISMATCH schedule tasks')
    if X('cast_new') != X('per_day'): sys.exit('§FILM_CW FACT_MISMATCH casting rate after scaling != piles a day driven')
    if X('n_crews') != 4 or X('peak') != 1 or X('over') != 0: sys.exit(f"§FILM_CW FACT_MISMATCH crew load crews={X('n_crews')} peak={X('peak')} over={X('over')} (the film says 'nothing overloaded')")
    if F['rod_first']['value'] >= F['award']['value']: sys.exit('§FILM_CW FACT_MISMATCH the rod need is not before the award; the limit line would be false')
    if F['week1_start']['value'] <= F['award']['value']: sys.exit('§FILM_CW FACT_MISMATCH the first driving week is not after the award')
    return F

ITEMS = [
 ("card", "title", dict(dur=3.6, kicker="", l1="Civil Works Project", l2="Using Libero Mfg", line="Planned by the ERP from its own rows \u00b7 19 December 2026")),
 ("png", "idea", dict(dur=5.0, png=CARDS + '/idea.png', lead=0.8, src="cards_plan.py idea (no number)",
   short="F: How does one order become a whole job? | M: The ERP's planner turns it into weeks of work.",
   detail="F: A works order is one order. So what does the planner do next? | M: On a site it cannot stay one order. The ERP's own planner turns it into weeks of work, purchases and crew days.")),
 ("card", "ch1", dict(dur=3.6, kicker="1", l1="One order,", l2="a programme", line="")),
 ("sub", "programme", dict(src=TAKE, ranges=[seg('pl1_programme', 0.3, 3.8), seg('pl1a_orders', 0.4, 4.4), seg('pl1b_quantity', 0.2, 3.8)], src_note="§SEQ_BEAT pl1a/pl1b; §SEQ_FACT pl1, pl2, pl6",
   short="F: What replaces the one order? | M: There are {n_orders} weekly driving orders, {piles} piles.",
   detail="F: What replaces the one order? | M: There are {n_orders} weekly driving orders, {piles} piles in all. | F: How many a week? | M: A week holds {per_week}. That is {rigs} rigs, {per_day} piles a day, {days} days a week. The last week is the remainder, {last_qty}.")),
 ("sub", "order", dict(src=TAKE, ranges=[seg('pl2_order', 0.3, 3.0), seg('pl2a_activities', 0.3, 4.0), seg('pl2b_duration', 0.2, 3.8)], src_note="§SEQ_BEAT pl2a/pl2b; §SEQ_FACT pl2",
   short="F: And inside one order? | M: Driving, {days} days. A day to mobilise, once.",
   detail="F: And what is inside one order? | M: Its activities. In the first week, {mob_days} day to mobilise, then driving for {days} days. The other weeks only drive.")),
 ("sub", "routing", dict(src=TAKE, ranges=[seg('pl5_routing', 0.3, 3.5), seg('pl5a_grid', 0.3, 4.6)], src_note="§SEQ_BEAT pl5a; §SEQ_FACT pl5",
   short="F: How does an order know that? | M: Each carries its own routing. The first week's mobilises; the weekly one only drives.",
   detail="F: Who tells each order that? | M: It carries its own routing. The first week's routing mobilises, then drives. The weekly routing only drives. It is the manufacturing module, not a spreadsheet.")),
 ("card", "ch2", dict(dur=3.6, kicker="2", l1="Purchases", l2="by need", line="")),
 ("sub", "reqs", dict(src=TAKE, ranges=[seg('pl3_requisitions', 0.3, 4.0), seg('pl3a_grid', 0.2, 2.6)], src_note="§SEQ_BEAT pl3 / pl3a; §SEQ_FACT pl3",
   short="F: Who decides when to buy? | M: The plan does. A requisition a week, each dated when it is needed.",
   detail="F: Who decides when to buy? | M: The plan does: a requisition a week for each of {n_mats} materials, over {n_orders} weeks, {req_rows} in all. Each is dated when the material is needed. Cement, {cement} bags. Rod, {rod} kilograms.")),
 ("sub", "needs", dict(src=TAKE, ranges=[seg('pl3a_grid', 2.8, 4.4), seg('pl3b_first_needs', 0.2, 3.4)], src_note="§SEQ_BEAT pl3b; §SEQ_FACT pl3b + pl6",
   short="F: Which need comes first? | M: Rod, on {rod_first}. Its requisition falls before the award.",
   detail="F: Which need comes first? | M: Rod, on {rod_first}. Rod is bought {lead_rod} days before it is cut, so its requisition falls before the award, on {award}.")),
 ("card", "ch3", dict(dur=3.6, kicker="3", l1="The planner's", l2="notices", line="")),
 ("sub", "notices", dict(src=TAKE, ranges=[seg('pl4_notices', 0.3, 3.5), seg('pl4a_grid', 0.2, 4.4)], src_note="§SEQ_BEAT pl4a; §SEQ_FACT pl4; §CW-SEQ-S13 d notice",
   short="F: Does the planner raise any notices? | M: There are {n_030} de-expedites, and {n_120} with no planning data.",
   detail="F: Does the planner raise any notices? | M: There are {n_030} that say de-expedite: each weekly order is due before the single promise, {promise}. And {n_120} that say no planning data: {name_a}, and {name_b}.")),
 ("card", "ch4", dict(dur=3.6, kicker="4", l1="Crews and", l2="the plant", line="")),
 ("png", "load", dict(dur=6.0, png=CARDS + '/load.png', lead=0.8, src="cards_plan.py load: §CW-SEQ-S13 e load + plant scaled + FINDING mobilisation once",
   short="F: Can the crews carry it? | M: There are {n_crews} crews, busiest day {peak}, overloaded days {over}.",
   detail="F: Will the crews cope? | M: There are {n_crews} crews, loaded day by day over {load_days} days. The busiest day asks {peak} crew. Overloaded days: {over}. | F: And the plant? | M: Scaled to the driving rate. Casting goes from {cast_old} to {cast_new} a day. | F: What about mobilising? | M: Once, not every week. Before, the piling crew was overloaded on {over_before} days.")),
 ("card", "ch5", dict(dur=3.6, kicker="5", l1="Decisions,", l2="and limits", line="")),
 ("sub", "config", dict(src=TAKE, ranges=[seg('pl6_config', 9.3, 12.8), seg('pl6a_grid', 0.2, 4.4)], src_note="§SEQ_BEAT pl6a; §SEQ_FACT pl6",
   short="F: Who chose these numbers? | M: The planner, as client settings. rigs {rigs}, days a week {days}.",
   detail="F: Who chose these numbers? | M: The planner, as ordinary client settings. Rigs: {rigs}. Days a week: {days}. Lead times from {lead_sand} days for sand to {lead_rod} for rod.")),
 ("png", "limits", dict(dur=5.0, png=CARDS + '/limits.png', lead=0.8, src="cards_plan.py limits: resume §5; prompts §14.7, §14.9",
   short="F: What is stated, not measured? | M: The rigs and the lead times are conventions.",
   detail="F: So where does the measuring stop? | M: The rig count and the lead times are stated conventions. The start moved to after the award: the first driving week begins {week1_start}.")),
 ("png", "limits2", dict(dur=5.0, png=CARDS + '/limits2.png', lead=0.8, src="cards_plan.py limits2: resume §5; prompts §14.9, §14.11 LG27",
   short="F: Any warnings missing? | M: None on purchase dates, as on legacy.",
   detail="F: Does the planner warn about everything? | M: The lead rule was measured on {shapes} crew calendars only. And it gives no warning for a purchase date already past, as on legacy: {lg27_req} requisitions dated before the run day, {lg27_pd} past-due notices. The order policy is a setting value, not yet a drop-down.")),
 ("card", "ch6", dict(dur=3.6, kicker="6", l1="The master", l2="schedule", line="")),
 ("png", "master", dict(dur=6.0, png=CARDS + '/master.png', lead=0.8, src="cards_plan.py master: §CW-SEQ-S13 MS 4d.v1 (the file's own first task)",
   short="F: Where does the programme go? | M: Out, as a plain schedule file: {tasks} tasks, no geometry.",
   detail="F: Where does the programme go next? | M: Out of the ERP as plain files. A schedule of {tasks} tasks, {per_type} for each of {kinds} kinds of work. No geometry, no model needed.")),
 ("png", "master5d", dict(dur=6.0, png=CARDS + '/master5d.png', lead=0.8, src="cards_plan.py master5d: §CW-SEQ-S13 MS 5d.v1 + witness_master_sidecar + witness_5d_rates_no_db",
   short="F: And the money? | M: A purchases file and a rates file, checked against the viewer's own fields.",
   detail="F: And the money? | M: A second file of purchases, {rows5d} rows, and a third of rates. Priced, {cost5d}. Both checked against the viewer's own fields: {w4d} of {w4d}, and {w5d} of {w5d}. The four D page cannot open a schedule without a model yet.")),
 ("card", "ch7", dict(dur=3.6, kicker="7", l1="The", l2="dashboard", line="")),
 ("sub", "dash", dict(src=DASH, ranges=[dash_range('dash_top', 'dash_bottom')], src_note="§DASH_SCOPE client=17; §DASH_PA judged=35 errors=0; §DASH_TILE",
   short="F: And the owner's view? | M: The Civil Works dashboard, from the same rows.",
   detail="F: And the owner's view? | M: The Civil Works dashboard. Its {dash_projects} projects, the tender beside the CAPEX test projects, about {dash_budget} approved. Health, schedule and budget, from the same rows.")),
 ("png", "chain", dict(dur=7.0, png=CARDS + '/chain.png', lead=0.8, src="cards_plan.py chain: every value a fact",
   short="M: A data-first chain. No number typed.",
   detail="M: A data-first chain, now through manufacturing. Model quantities, recipes and routings go in. Weekly orders, plans, requisitions, notices and a schedule come out. No number typed.")),
 ("card", "closing", dict(dur=4.4, kicker="Civil Works", l1="Planned from data.", l2="Made by Libero.", line="Stated conventions · limits voiced · no posting")),
 ("png", "credentials", dict(dur=7.0, png=CRED, lead=1.0, src_note="the UAT film's own line over this card",
   short="F: The contact is on screen.", detail="F: The contact is on screen.")),
]
