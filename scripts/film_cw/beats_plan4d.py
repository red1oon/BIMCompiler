# ⚠ DO NOT REMOVE — Civil Works PLAN film beat table (EN), the third film: "The job, planned". Spec: prompts/FILM_CIVILWORKS_ERP_LIBERO.md §14.12 (owner 2026-12-20: "Proceed till end").
# Build: CW_BEATS=beats_plan4d python3 build_cw.py <facts|assets|voice|video|fit|mux> ~/bim-compiler/build/film_cw_plan ; cards: python3 cards_plan4d.py <builddir> (after facts).
# Every range is cut at a §SEQ_BEAT time the recorder logged (take1/rec_seq.log, beats rec_plan4d_beats.js); every spoken number is {fact:id} read from the recorder's §SEQ_FACT lines
#   or the builder's §CW-SEQ lines (resolve_facts refuses a missing one and cross-checks the ones that must agree). No digit typed in a voiced line.
# Owner rules: "Civil Works" only; English; nothing is posted. The card before the closing card affirms the data-first chain. Honest limits voiced: stated planning rules, no model yet.
import os, re, sys, sqlite3, datetime
HOME = os.path.expanduser('~')
B = HOME + '/bim-compiler/build/film_cw_plan_s15'
TAKE = B + '/take1/seq.mp4'
TAKE_LOG = B + '/take1/rec_seq.log'
BUILD_LOG = B + '/build_plan.log'        # seq_build.js --plan (the builder's own run of the same two processes, judged by W-CW-SEQ-MRP / -START / -4D)
BUILD13_LOG = B + '/build_13rigs.log'    # the 13-rig run that did NOT fit (prompts §14.8)
GROUPS_LOG = B + '/plan_groups.log'      # plan_groups.js: the first day of each group as the page shows it (the page's own builder on the judged hand-over)
FILM_DB = HOME + '/Projects/SYSNOVA/CivilWorksPlan.db'
STILLS = B + '/take1/stills'
SNIPS = ''
CLIP_CROP = 'null'
OUT_NAME = 'CivilWorks_Civil_Works_Project_Using_Libero_Mfg_EN_2026-12-20_panels.mp4'
CARDS = B + '/cards'
CRED = HOME + '/bim-compiler/build/film_cw/cards3/credentials.png'
_BT = [(m.group(1), float(m.group(2))) for m in re.finditer(r'§SEQ_BEAT id=(\S+) t=([\d.]+)', open(TAKE_LOG).read())] if os.path.exists(TAKE_LOG) else []
def rng(beat, span=8.5, until=None):
    i = [k for k, _ in _BT].index(beat); end = _BT[i + 1][1] - 0.3; a = max(_BT[i][1] + 0.5, end - span)
    return [(round(a, 2), round(end if until is None else min(end, until), 2))]
def _days(a, b): return (datetime.date.fromisoformat(b) - datetime.date.fromisoformat(a)).days

def resolve_facts():
    T, L, L13 = open(TAKE_LOG).read(), open(BUILD_LOG).read(), open(BUILD13_LOG).read(); F = {}
    G = open(GROUPS_LOG).read()
    SRC = {'take': (T, TAKE_LOG), 'build': (L, BUILD_LOG), 'b13': (L13, BUILD13_LOG), 'groups': (G, GROUPS_LOG)}
    def g(fid, src, rx, kind='int', fn=None):
        m = re.search(rx, SRC[src][0])
        if not m: sys.exit(f'§FILM_CW FACT_MISSING {fid} /{rx}/ in {src}')
        F[fid] = {'value': str(m.group(1) if fn is None else fn(m)), 'kind': kind, 'src': SRC[src][1] + ' /' + rx + '/'}
    g('weeks', 'take', r'§SEQ_FACT p1 weekly_orders=(\d+)')
    g('piles', 'take', r'§SEQ_FACT p1 weekly_orders=\d+ total=(\d+)')
    g('week_qty', 'take', r'§SEQ_FACT p1 .*?week_qty=(\d+)')
    g('planned', 'take', r'§SEQ_FACT p2 mrp planned_orders=(\d+)')
    g('reqs', 'take', r'§SEQ_FACT p2 mrp planned_orders=\d+ requisitions=(\d+)')
    g('crp', 'take', r'§SEQ_FACT p2c crp orders=\d+ processed=(\d+)')
    g('award', 'take', r'§SEQ_FACT p0 order=\d+ ordered=([\d-]+)', 'text')
    g('promised', 'take', r'§SEQ_FACT p0 order=\d+ ordered=[\d-]+ promised=([\d-]+)', 'text')
    g('order_no', 'take', r'§SEQ_FACT p0 order=(\d+)')
    g('rod_by', 'take', r'§SEQ_FACT p4 .*?\["MAT-ROD",\d+,"([\d-]+)"', 'text')
    g('cem_by', 'take', r'§SEQ_FACT p4 .*?\["MAT-CEMENT",\d+,"([\d-]+)"', 'text')
    g('tasks', 'take', r'§SEQ_FACT p6 page tasks=(\d+)')
    g('links', 'take', r'§SEQ_FACT p6 page .*? links=(\d+)')
    g('total', 'take', r'§SEQ_FACT p6 page .*? total=([\d.]+)', 'bdt')
    g('last_end', 'take', r'§SEQ_FACT p6 page .*? span=[\d-]+\.\.([\d-]+)', 'text')
    g('drive_from', 'groups', r'§PLANFACT group="Driven piles[^"]*" tasks=\d+ start=([\d-]+)', 'text')
    g('cast_from', 'groups', r'§PLANFACT group="Precast pile[^"]*" tasks=\d+ start=([\d-]+)', 'text')
    g('make_from', 'groups', r'§PLANFACT group="Reinforcement[^"]*" tasks=\d+ start=([\d-]+)', 'text')
    g('g_rod', 'groups', r'§PLANFACT group="Buy: MS deformed bar[^"]*" tasks=\d+ start=([\d-]+)', 'text')
    g('g_total', 'groups', r'§PLANFACT plan tasks=\d+ total=([\d.]+)', 'bdt')
    g('rigs', 'build', r'§CW-SEQ-S13 b weekly routing .*? rigs=(\d+)')
    g('rod_lead', 'build', r'§CW-SEQ-S13 c vendor current for .*?\["MAT-ROD",(\d+)\]')
    FIND = r'§CW-SEQ-S14 FINDING plan cost ([\d.]+) BDT against the BoQ line ([\d.]+) [^:]*: \+([\d.]+) \(([\d.]+)%\) = rod bought for cutting waste ([\d.]+) [^+]*\+ ([\d.]+) crews'
    g('build_total', 'build', FIND, 'bdt')
    g('boq_line', 'build', FIND, 'bdt', lambda m: m.group(2))
    g('over', 'build', FIND, 'bdt', lambda m: m.group(3))
    g('over_pct_x', 'build', FIND, 'text', lambda m: m.group(4))
    g('waste', 'build', FIND, 'bdt', lambda m: m.group(5))
    g('crewpart', 'build', FIND, 'bdt', lambda m: m.group(6))
    F['over_pct'] = {'value': str(int(round(float(F['over_pct_x']['value'])))), 'kind': 'int', 'src': 'over_pct_x rounded to the whole per cent'}
    g('rigs13', 'b13', r'§CW-SEQ-S13 b weekly routing .*? rigs=(\d+)')
    g('rod13', 'b13', r'§CW-SEQ-S13 d requisitions MAT-ROD n=\d+ sum=[\d.]+ first required=([\d-]+)', 'text')
    sc = sqlite3.connect(FILM_DB).execute("SELECT DISTINCT l.scrap FROM pp_product_bomline l JOIN m_product p ON p.m_product_id=l.m_product_id JOIN ad_client c ON c.ad_client_id=l.ad_client_id WHERE p.value='MAT-ROD' AND c.name='Civil Works'").fetchall()
    if len(sc) != 1: sys.exit(f'§FILM_CW FACT_AMBIGUOUS scrap_pct {sc}')
    F['scrap_pct'] = {'value': str(int(float(sc[0][0]))), 'kind': 'int', 'src': 'film DB PP_Product_BOMLine.Scrap of the rod line'}
    F['gap_days'] = {'value': str(_days(F['award']['value'], F['rod_by']['value'])), 'kind': 'int', 'src': 'rod_by - award (days)'}
    F['d13'] = {'value': str(_days(F['rod13']['value'], F['award']['value'])), 'kind': 'int', 'src': 'award - the 13-rig run\'s first rod order date (days)'}
    # cross-checks: the same number on both sides, or the film says nothing
    w = int(F['weeks']['value'])
    def need(ok, msg):
        if not ok: sys.exit('§FILM_CW FACT_MISMATCH ' + msg)
    need(abs(float(F['total']['value']) - float(F['build_total']['value'])) < 0.011, f"the page's plan total {F['total']['value']} != the builder's {F['build_total']['value']} (the run on camera and the judged run differ)")
    need(int(F['planned']['value']) == 3 * w and int(F['reqs']['value']) == 4 * w and int(F['tasks']['value']) == 8 * w, 'planned != 3 x weeks or requests != 4 x weeks or tasks != 8 x weeks')
    need(int(F['crp']['value']) == 4 * w, 'capacity plan did not date weekly + planned orders (4 x weeks)')
    need(int(F['links']['value']) == 7 * w, 'links != 7 x weeks')
    need(F['g_rod']['value'] == F['rod_by']['value'] and abs(float(F['g_total']['value']) - float(F['total']['value'])) < 0.011, 'plan_groups.log is not the plan of the take (rod date or total differ)')
    need(re.search(r'\["MAT-ROD order-by","' + F['rod_by']['value'] + r'"\]', L) is not None, 'the take\'s first rod order date is not the builder\'s (W-CW-SEQ-START)')
    need(int(F['gap_days']['value']) >= 0 and int(F['d13']['value']) > 0, 'start-after-award story does not hold: gap_days < 0 or the 13-rig run was not early')
    need(int(F['rigs']['value']) * 2 * 6 == int(F['week_qty']['value']), 'rigs x 2 piles x 6 days != the weekly quantity')
    return F

ITEMS = [
 ("card", "title", dict(dur=3.6, kicker="", l1="Civil Works Project", l2="Using Libero Mfg", line="Planned by the ERP from its own rows \u00b7 20 December 2026")),   # the owner's cover title (2026-12-19, film 3)
 ("png", "idea", dict(dur=5.0, png=CARDS + '/idea.png', lead=0.8, src="cards_plan4d.py idea (no number)",
   short="F: The job is won. Who works out when everything happens? | M: Two processes. Watch one run plan the year.",
   detail="F: The job is won. Who works out when each crew works, and when each lorry is ordered? | M: Two processes of the ERP. Watch one run plan the whole year.")),
 ("card", "ch1", dict(dur=3.6, kicker="1", l1="The award and", l2="the weekly programme", line="")),
 ("sub", "award", dict(src=TAKE, ranges=rng('p0_award'), src_note="§SEQ_BEAT p0_award; §SEQ_FACT p0",
   short="F: Where does it start? | M: With the order. {fact:piles} driven piles, promised on its panel.",
   detail="F: Where does it start? | M: With the order, on its own panel. {fact:piles} driven piles, the day it was awarded, and the day it is promised.")),
 ("sub", "weekly", dict(src=TAKE, ranges=rng('p1_weekly'), src_note="§SEQ_FACT p1",
   short="M: The planner sets the driving: {fact:weeks} weekly orders, {fact:week_qty} piles a week.",
   detail="M: The planner sets the driving. {fact:weeks} weekly orders, {fact:week_qty} piles a week. The first week carries the day to mobilise. The others, driving only.")),
 ("card", "ch2", dict(dur=3.6, kicker="2", l1="One run", l2="plans the year", line="")),
 ("sub", "mrp", dict(src=TAKE, ranges=rng('p2_mrp', 9.5), src_note="§SEQ_FACT p2 (the result text on screen)",
   short="F: And everything under the driving? | M: Calculate Material Plan. {fact:planned} works orders, {fact:reqs} purchase requests.",
   detail="F: And everything under the driving? | M: Calculate Material Plan. It reads the recipes, level by level, and writes {fact:planned} planned works orders and {fact:reqs} purchase requests.")),
 ("sub", "crp", dict(src=TAKE, ranges=rng('p2_crp', 7.0), src_note="§SEQ_FACT p2c",
   short="M: Then Calculate Capacity Plan dates each one on its crew.",
   detail="M: Then Calculate Capacity Plan puts each order on its crew's calendar, backward from the promise date.")),
 ("sub", "planned", dict(src=TAKE, ranges=rng('p3_planned'), src_note="§SEQ_FACT p3; §SEQ_ROWS p3_planned",
   short="M: On the order panel: every start, every finish, and the crew cost of each order.",
   detail="M: On the order panel now: casting, concrete, rods, one order a week each. Every start, every finish, and the crew cost of each order.")),
 ("card", "ch3", dict(dur=3.6, kicker="3", l1="Bought", l2="in time", line="")),
 ("sub", "buying", dict(src=TAKE, ranges=rng('p4_buying'), src_note="§SEQ_FACT p4; §SEQ_ROWS p4_buying",
   short="F: And the buying? | M: One request a week for each material. The first rod, {fact:gap_days} days after the award.",
   detail="F: And the buying? | M: One request a week for each material, dated its lead time ahead. The rod needs {fact:rod_lead} days. With {fact:rigs} rigs, the first is ordered {fact:gap_days} days after the award.")),
 ("card", "ch4", dict(dur=3.6, kicker="4", l1="The plan,", l2="on one page", line="")),
 ("sub", "home", dict(src=TAKE, ranges=rng('p5_home', 9.0), src_note="§SEQ_FACT p5",
   short="F: Can I see the whole plan? | M: One button on the home page. Pick the site.",
   detail="F: Can I see the whole plan? | M: One button on the home page. Pick the site, and run.")),
 ("sub", "page", dict(src=TAKE, ranges=rng('p6_bars', 9.0), src_note="§SEQ_FACT p6",
   short="M: The whole programme: {fact:tasks} tasks, a row for each trade and each material.",
   detail="M: The whole programme. {fact:tasks} tasks, a row for each trade and each material. The dates are the plan's own.")),
 ("sub", "links", dict(src=TAKE, ranges=rng('p6_links', 5.0), src_note="§SEQ_FACT p6l",
   short="M: And what feeds what: {fact:links} links, read off the recipes.",
   detail="M: And what feeds what. {fact:links} links, read off the recipes.")),
 ("sub", "cost", dict(src=TAKE, ranges=rng('p6_cost', 6.0), src_note="§SEQ_FACT p6 total",
   short="F: And the cost? | M: Every task carries its own. {fact:total}.",
   detail="F: And the cost? | M: Every task carries its own: crew days for a works order, quantity and price for a purchase. {fact:total}.")),
 ("sub", "curve", dict(src=TAKE, ranges=rng('p6_curve', 5.0), src_note="§PLAN_VIEW curve (sums to the total)",
   short="M: And when it is spent, week by week.",
   detail="M: And when it is spent, week by week.")),
 ("png", "limits", dict(dur=6.0, png=CARDS + '/limits.png', lead=0.8, src="cards_plan4d.py limits (no number)",
   short="F: Where is the model? | M: Not behind this plan yet. Map the bill to the model, and the same tasks play on it.",
   detail="F: And where is the model? | M: Not behind this plan yet. Map each line of the bill to its model elements, and the same tasks play on the model.")),
 ("png", "chain", dict(dur=7.0, png=CARDS + '/chain.png', lead=0.8, src="cards_plan4d.py chain: every value a fact",
   short="M: A data-first chain, planned. No date typed below the weekly orders.",
   detail="M: A data-first chain, planned. The order goes in. Works orders, purchase requests, dates, links and costs come out. No date typed below the weekly orders.")),
 ("card", "closing", dict(dur=4.4, kicker="Civil Works", l1="Planned from data.", l2="Shown in 4D and 5D.", line="Stated planning rules · a six-day week · vendor lead times · no model behind the plan yet")),
 ("png", "credentials", dict(dur=7.0, png=CRED, lead=1.0, src_note="the UAT film's own line over this card",
   short="F: The contact is on screen.", detail="F: The contact is on screen.")),
 ("png", "prior", dict(dur=9.0, png=CARDS + '/prior.png', lead=0.8, src="cards_plan4d.py prior: bim-ootb README License section; Libero source headers; prompts/FILM_NARRATION.md (the mantra, red1 verbatim)",
   short="F: And what does all this stand on? | M: Open source, named on screen. And three lines he has kept since the ADempiere days.",
   detail="F: And what does all this stand on? | M: Open source, named on screen: iDempiere, and Libero. And three lines he has kept since the ADempiere days. Information is free. People are not. Contributors are priceless.")),
]
