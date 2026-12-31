#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — JASAD tutorial 09 / 10: the facts. Every command of the take is run again, apart from the take, and its whole answer kept (out/epNN/cmd_*.log): checks.py holds the screen and the voice against these files.
# Also: the two texts of the drawn picture of lesson 9 (read from MOrder.java and erp/ad_modelval.js by the line numbers the code itself names), the last card's proofs (the witness verdicts of this run), the guide link.
# usage: python3 facts.py <09|10|C1> [--no-witness]     needs OOTB (the filmed tree), IDEMPIERE (the legacy source, lesson 9). READ the § lines.
import json, os, re, subprocess, sys, urllib.request
EP = sys.argv[1]; H = os.path.dirname(os.path.abspath(__file__)); O = f'{H}/out/ep{EP}'; os.makedirs(O, exist_ok=True); T = os.environ.get('OOTB', '/tmp/wt-ootb-film-jasad'); CF = 'node devtools/code-facts/code-facts.js'
def run(name, cmd):
    r = subprocess.run(['bash', '-c', cmd], cwd=T, capture_output=True, text=True); s = (r.stdout + r.stderr).replace(T, '.'); open(f'{O}/{name}.log', 'w').write(s); print(f'§FACT {name} exit={r.returncode} lines={s.count(chr(10))} cmd={cmd[:90]}'); return s
head = subprocess.run(['git', '-C', T, 'rev-parse', '--short=9', 'HEAD'], capture_output=True, text=True).stdout.strip(); print('§FACT_TREE bim-ootb ' + head)
def guide(anchor):
    u = 'https://red1oon.github.io/BIMCompiler/JASADDeveloperGuide/'
    try: q = urllib.request.urlopen(u, timeout=40); s = q.read().decode(); a = f'id="{anchor}"' in s; print(f'§FILM_GUIDE url={u}#{anchor} http={q.status} anchor={"Y" if a else "N"}')
    except Exception as e: print(f'§FILM_GUIDE url={u}#{anchor} http=FAIL {e}')
    return u.replace('https://', '') + '#' + anchor
def verdict(name, cmd, tag):
    s = run(name, cmd); l = [x for x in s.split('\n') if x.startswith(tag)]; open(f'{O}/{name}.log', 'w').write('\n'.join(l) + '\n'); print(l[-1][:400] if l else f'§FACT_FAIL no {tag} line'); return l[-1] if l else ''
V = '--no-witness' not in sys.argv; S = [('The keys', "real recorded presses by eklee, cut by qubodup, OpenGameArt, CC BY 3.0"), ('The voices', 'AI-generated (Kokoro, on this machine)')]; HOW = ('The screen', 'the real VS Code and its terminal: each key and click shown is one it received; the waiting is cut; a line longer than the window is cut at its edge; the close-ups are the film\'s camera on the same picture')
if EP == '09':
    col = run('cmd_col', CF + ' ad C_Order.DocStatus'); run('cmd_tab', CF + ' ad C_Order'); run('cmd_win', CF + ' q @code-of-window "Sales Order"'); run('cmd_file', CF + ' q @window-of erp/ad_modelval.js')
    link = re.search(r'warehouseMandatory.*?(erp/ad_modelval\.js):(\d+)', col); n = int(link[2]); js = open(f'{T}/{link[1]}').read().split('\n')[n - 1:n + 5]; at = re.search(r':(\d+)-(\d+)', js[0]); a, z = int(at[1]), int(at[2])
    jf = subprocess.run(['bash', '-c', 'find "$IDEMPIERE" -name MOrder.java | head -1'], capture_output=True, text=True).stdout.strip(); ja = [x.strip() for x in open(jf).read().split('\n')[a - 1:z]]; j = lambda *w: '  '.join(next(x for x in ja if q in x) for q in w); s = lambda q: next(x.strip() for x in js if q in x)
    pairs = [dict(means='1  Is there a warehouse on the order?', java=j('getM_Warehouse_ID() == 0'), js=s('idSet(')), dict(means='2  If not: take the one from the login.', java=j('getContextAsInt', 'setM_Warehouse_ID(ii)'), js=s('ctx &&')), dict(means='3  None there either: refuse the save.', java=j('throw new'), js=s("return 'FillMandatory"))]
    w = verdict('witness', 'env -u CODE_FACTS_DICT node devtools/code-facts/tests/witness_ad_ref.js', '§AD_REF_W') if V else open(f'{O}/witness.log').read(); g = lambda k: (re.search(k + r'=(\S+)', w) or [0, '?'])[1]
    L = [('LEARNED FROM', [('iDempiere', 'Table and Column, Reference and List, the callout and model validator chain (MOrder.java, lines %d to %d on screen; GPL v2)' % (a, z)), ('IDE "go to definition"', 'a name on the screen leads to the line that makes it')]),
         ('WHAT STANDS BEHIND IT', [('W-AD-REF', '%s: %s columns answer as SQL written by hand; %s new rows staged by a test answered with nothing rebuilt; copies kept of the dictionary: %s' % (g('verdict'), g('same_as_hand_sql'), g('staged_seen'), g('copied_rows'))), ('Built in', 'bim-ootb #4324, #4327; filmed on ' + head)]),
         ('NOT CLAIMED', [('The editor', 'the answer is not yet in the hover'), ('Reads and Writes', "statements that name the table; the engine's own saves are not counted")]), ('HOW IT WAS FILMED', [HOW] + S), ('READ MORE', [('The guide', guide('45-ask-the-business-dictionary')), ('Practise it', 'JASAD course, unit 1, exercise 1.10: the same questions about an invoice')])]
    json.dump(dict(link=link[1] + ':' + link[2], java_at='MOrder.java, lines %d to %d   (iDempiere, Java)' % (a, z), js_at='%s, from line %d   (ours, JavaScript)' % (link[1], n), pairs=pairs, last=L), open(O + '/twin.json', 'w'), indent=1); print('§FACT_TWIN java=%d-%d js=%s pairs=%d' % (a, z, link[0][-24:], len(pairs)))
elif EP == '11':
    import lesson11_facts; lesson11_facts.go(run, verdict, guide, T, O, CF, head, V, S, HOW)
elif EP == '12':
    import lesson12_facts; lesson12_facts.go(run, verdict, guide, T, O, CF, head, V, S, HOW)
elif EP == '17':
    import lesson17_facts; lesson17_facts.go(run, verdict, guide, T, O, CF, head, V, S, HOW)
elif EP == 'C1':
    import lessonC_facts; lessonC_facts.go(run, verdict, guide, T, O, CF, head, V, S, HOW)
else:
    import lesson10_facts; lesson10_facts.go(run, verdict, guide, T, O, CF, head, V, S, HOW)
print('§FACT_CLEAN ' + (subprocess.run(['git', '-C', T, 'status', '--short'], capture_output=True, text=True).stdout.strip() or 'clean'))
