# ⚠ DO NOT REMOVE — bim-ootb prompts/mfg/LIBERO_MRP_SPEC.md §GW1: is the MRP case scope (warehouse 50002) the SAME on the pilot and the twin seed? Prints §SCOPE lines + §SCOPE-VERDICT EQUAL / DIFF n. Read the output.
import json, sqlite3, urllib.request, sys
def leg(sql):
    r = urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:8097/', json.dumps({'op':'sql','sql':sql}).encode(), {'Content-Type':'application/json'}), timeout=60)
    d = json.load(r); assert d.get('ok'), d; return d['rows']
tw = sqlite3.connect('/home/red1/bim-ootb/erp/ad_seed.db'); tw.row_factory = sqlite3.Row
def twin(sql): return [{k.lower(): v for k, v in dict(r).items()} for r in tw.execute(sql)]
def norm(v):
    if v is None: return None
    try: f = float(v); return round(f, 6)
    except: return str(v)
PRODS = "(SELECT m_product_id FROM pp_product_planning WHERE ad_client_id=11 AND m_warehouse_id=50002 UNION SELECT bl.m_product_id FROM pp_product_bomline bl JOIN pp_product_bom b ON b.pp_product_bom_id=bl.pp_product_bom_id WHERE b.m_product_id IN (SELECT m_product_id FROM pp_product_planning WHERE ad_client_id=11 AND m_warehouse_id=50002))"
Q = {
 'planning': ("SELECT pp_product_planning_id k, ad_org_id, m_product_id, s_resource_id, isactive, order_policy, order_period, order_min, order_max, order_pack, order_qty, safetystock, timefence, yield, deliverytime_promised, transferttime, iscreateplan, isrequiredmrp, ismps, pp_product_bom_id, ad_workflow_id, planner_id FROM pp_product_planning WHERE ad_client_id=11 AND m_warehouse_id=50002"),
 'product': ("SELECT m_product_id k, value, isactive, isbom, ispurchased, isstocked, isverified, lowlevel, c_uom_id, producttype FROM m_product WHERE m_product_id IN " + PRODS),
 'bom': ("SELECT pp_product_bom_id k, m_product_id, isactive, bomtype, bomuse, validfrom, validto FROM pp_product_bom WHERE m_product_id IN " + PRODS),
 'bomline': ("SELECT pp_product_bomline_id k, pp_product_bom_id, m_product_id, isactive, qtybom, qtybatch, isqtypercentage, scrap, componenttype, validfrom, validto FROM pp_product_bomline WHERE pp_product_bom_id IN (SELECT pp_product_bom_id FROM pp_product_bom WHERE m_product_id IN " + PRODS + ")"),
 'vendor': ("SELECT m_product_id||'/'||c_bpartner_id k, iscurrentvendor, isactive, deliverytime_promised, order_min, order_pack FROM m_product_po WHERE m_product_id IN " + PRODS),
 'onhand': ("SELECT s.m_product_id||'/'||s.m_locator_id||'/'||s.m_attributesetinstance_id k, s.qtyonhand FROM m_storageonhand s JOIN m_locator l ON l.m_locator_id=s.m_locator_id WHERE l.m_warehouse_id=50002 AND s.qtyonhand<>0"),
 'resource': ("SELECT s_resource_id k, value, isactive, manufacturingresourcetype, m_warehouse_id, planninghorizon, s_resourcetype_id FROM s_resource WHERE ad_client_id=11 AND manufacturingresourcetype='PT'"),
 'doctype': ("SELECT c_doctype_id k, ad_org_id, docbasetype, isactive FROM c_doctype WHERE ad_client_id=11 AND docbasetype IN ('POR','MOP','MOF','DOO')"),
}
diffs = 0
for name, sql in Q.items():
    L = {str(r['k']): {k: norm(v) for k, v in r.items()} for r in leg(sql)}
    T = {str(r['k']): {k: norm(v) for k, v in r.items()} for r in twin(sql)}
    d = []
    for k in sorted(set(L) | set(T)):
        if k not in L: d.append(('twin-only', k)); continue
        if k not in T: d.append(('legacy-only', k)); continue
        for c in L[k]:
            if L[k][c] != T[k].get(c): d.append((k, c, L[k][c], T[k].get(c)))
    diffs += len(d)
    print('§SCOPE', name, 'legacy=%d twin=%d diffs=%d' % (len(L), len(T), len(d)))
    for x in d[:12]: print('   ', x)
print('§SCOPE-VERDICT', 'EQUAL' if diffs == 0 else 'DIFF %d' % diffs)
