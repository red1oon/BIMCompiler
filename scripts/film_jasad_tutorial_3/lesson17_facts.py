# ⚠ DO NOT REMOVE — JASAD tutorial 17: its facts (called by facts.py 17). Nothing is edited: each question of the take is asked again, apart from the take, and its whole answer kept; the two texts of the
# drawn beat are read from MInvoice.java and erp/ad_modelval.js by the lines the code itself cites. Needs IDEMPIERE (the legacy checkout). READ the § lines.
import json, os, re, subprocess
def go(run, verdict, guide, T, O, CF, head, V, S, HOW):
    IDE = os.environ['IDEMPIERE']; Q = CF + ' q @ports-of %s --legacy "$IDEMPIERE"'
    c = run('cmd_class', Q % 'MInvoice'); assert '11 row(s)' in c, '§FACT_FAIL the class has another number of places: ' + c[-200:]
    m = run('cmd_method', Q % 'MInvoice.beforeSave'); hit = re.findall(r'(?m)^(erp/ad_modelval\.js) +(\d+) +(\S+) +MInvoice +(\d+) +(\d+) +beforeSave', m); assert len(hit) == 1 and '1 row(s)' in m, '§FACT_FAIL the method: ' + m[-200:]
    file, at, fn, a, z = hit[0]; at, a, z = int(at), int(a), int(z)
    jf = subprocess.run(['find', IDE, '-name', 'MInvoice.java', '-path', '*compiere/model*'], capture_output=True, text=True).stdout.split(); assert len(jf) == 1, '§FACT_FAIL MInvoice.java files: %d' % len(jf)
    J = open(jf[0]).read().split('\n'); js = open(f'{T}/{file}').read().split('\n'); n = next(i for i, l in enumerate(js) if "'MInvoice.priceListDefault'" in l); r = re.search(r':(\d+)-(\d+)', js[n]); ja, jz = int(r[1]), int(r[2]); assert a <= ja and jz <= z, '§FACT_FAIL the step lies outside the method'
    jb = [x.strip() for x in J[ja - 1:jz]]; ob = [x.strip() for x in js[n:n + 12]]; one = lambda l, q: next(x for x in l if q in x); cut = lambda x: re.sub(r'\s*//.*$', '', x)
    pairs = [dict(means='1  Is there a price list on the invoice already?', java=one(jb, 'getM_PriceList_ID() == 0'), js=cut(one(ob, "'m_pricelist_id')) > 0"))),
             dict(means='2  If not: the default one of the company.', java=one(jb, 'ORDER BY IsDefault DESC')[one(jb, 'ORDER BY IsDefault DESC').index('"'):], js=cut(one(ob, "clientDefault(")))]
    # a line of the source longer than the picture keeps its two ends; what is left out in the middle is shown as …
    short = lambda x, n=112: x if len(x) <= n else x[:44].rsplit(' ', 1)[0] + ' … ' + x[-(n - 48):].split(' ', 1)[1]
    pairs = [dict(p, java=short(p['java']), js=short(p['js'])) for p in pairs]
    open(O + '/lines.txt', 'w').write('\n'.join(js[at - 3:at + 12]) + '\n' + '\n'.join(J[a - 6:a + 14]) + '\n')
    w = verdict('witness', 'env -u CODE_FACTS_DICT node scripts/tests/witness_code_dict_ports.js', '§CODE_DICT_PORTS ') if V else open(f'{O}/witness.log').read(); vd = re.findall(r'verdict=(\S+)', w)[-1]; assert vd == 'PASS', '§FACT_FAIL W-CODE-DICT-PORTS ' + w[-300:]
    q = lambda k: (re.search(k + r'=(\S+)', w) or [0, '?'])[1]
    last = [('LEARNED FROM', [('iDempiere', 'MInvoice.java, lines %d to %d on screen (GPL v2), read from a checkout on this machine' % (ja, jz)), ('IDE "go to definition"', 'here from the Java name to the code that ports it')]),
        ('WHAT STANDS BEHIND IT', [('W-CODE-DICT-PORTS', f'{q("citations")} citations of {q("classes")} Java classes, {q("hand").replace("/", " of ")} hand-checked ones the same: verdict {vd}'), ('Filmed on', 'bim-ootb ' + head)]),
        ('NOT CLAIMED', [('A port nobody cited', 'it is not in the list'), ('A citation', 'is what the author wrote: open both sides and read')]),
        ('ONE SETTING FIRST', [('bimDevtools.legacyRoot', 'the folder of your iDempiere checkout: it was filled before the film')]),
        ('HOW IT WAS FILMED', [HOW] + S), ('WITH THANKS', [('BIM engineers', 'Adithya S (India) and Syafiee MR (Malaysia), BIM engineers, sharing valuable project work experience')]),
        ('READ MORE', [('The guide', guide('47-concepts-and-the-java-a-function-ports'))])]
    json.dump(dict(last=last, java_at='MInvoice.java, lines %d to %d   (iDempiere, Java)' % (ja, jz), js_at='%s, from line %d   (ours, JavaScript)' % (file, n + 1), pairs=pairs), open(O + '/facts.json', 'w'), indent=1); print('§FACT_17 ok java=%d-%d js=%s:%d' % (ja, jz, file, n + 1))
