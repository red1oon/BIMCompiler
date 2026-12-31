# ⚠ DO NOT REMOVE — JASAD tutorial 12: its facts (called by facts.py 12). Nothing is edited: each command of the take is run again, apart from the take, and its whole answer kept. READ the § lines.
import json, re
def go(run, verdict, guide, T, O, CF, head, V, S, HOW):
    import subprocess
    sh = lambda c: subprocess.run(['bash', '-c', c], cwd=T, capture_output=True, text=True).stdout
    open(O + '/lines.txt', 'w').write(sh("sed -n '108,116p' modeller/bonsai_kernel.js"))
    g = run('cmd_grep', "grep -rni 'floor hole' modeller viewer erp common --include='*.js' --exclude-dir=tests | wc -l"); assert g.strip() == '0', '§FACT_FAIL the plain search found lines: ' + g
    a = run('cmd_about', CF + ' about floor hole'); assert re.search(r'says +stairHoles +modeller/bonsai_kernel\.js +113', a), '§FACT_FAIL about no longer finds stairHoles'
    c = run('cmd_callers', CF + ' q @callers stairHoles'); assert '1 row(s)' in c and 'PROBABLE' in c, '§FACT_FAIL callers changed: ' + c[-200:]
    w = verdict('witness', 'env -u CODE_FACTS_DICT node devtools/code-facts/tests/witness_about.js', '§ABOUT_W') if V else open(f'{O}/witness.log').read(); vd = re.findall(r'verdict=(\S+)', w)[-1]; assert vd == 'PASS', '§FACT_FAIL W-ABOUT ' + w[-200:]
    q = lambda k: (re.search(k + r'=(\S+)', w) or [0, '?'])[1]
    last = [('THE LESSONS IT BUILDS ON', [('Tutorial 05', 'Who calls it, and what it calls')]),
        ('LEARNED FROM', [('IDE "find symbol"', 'here by what a comment says, not only by the name'), ('SQLite', 'the code kept as tables that a question reads (public domain)')]),
        ('WHAT STANDS BEHIND IT', [('W-ABOUT', f'comments checked against the source: says_same={q("says_same")}, verdict {vd}'), ('Filmed on', 'bim-ootb ' + head)]),
        ('NOT CLAIMED', [('Code with no comment', 'it is found by its name only'), ('The first answer', 'may not be the one you meant: open it and read')]),
        ('HOW IT WAS FILMED', [HOW] + S), ('WITH THANKS', [('BIM engineers', 'Adithya S (India) and Syafiee MR (Malaysia), BIM engineers, sharing valuable project work experience')]),
        ('READ MORE', [('The guide', guide('46-ask-first-and-who-else-answers-this'))])]
    json.dump(dict(last=last), open(O + '/facts.json', 'w'), indent=1); print('§FACT_12 ok')
