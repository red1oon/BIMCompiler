# ⚠ DO NOT REMOVE — JASAD tutorial 10: its facts (called by facts.py 10). The film's change is made in the scratch worktree, the terminal's own twin of the button is run, and the file is put back; then asked again. READ the § lines.
import json, re, subprocess
W = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split()
def go(run, verdict, guide, T, O, CF, head, V, S, HOW):
    sh = lambda c: subprocess.run(['bash', '-c', c], cwd=T, capture_output=True, text=True).stdout
    if sh('git status --short').strip(): raise SystemExit('§FACT_FAIL the filmed tree is not clean')
    try:
        sh("sed -i '36s/doc_status TEXT/docstatus TEXT/' erp/erp_kernel.js"); run('cmd_diff', 'git diff -U0'); s = run('cmd_broken', CF + ' broken --tables --base HEAD'); src = ''.join(open(f'{T}/{f}').read() for f in ('erp/erp_kernel.js', 'erp/kanban_host.js')); open(O + '/lines.txt', 'w').write('\n'.join(x.strip()[:400] for x in src.split('\n') if 'doc_status FROM documents' in x or 'docstatus TEXT' in x) + '\n')
    finally: sh('git checkout -- erp/erp_kernel.js')
    c = run('cmd_clean', CF + ' broken --tables --base HEAD'); before = sh("sed -n '36p' erp/erp_kernel.js").strip(); open(O + '/lines.txt', 'a').write(before[:400] + '\n'); n = int(re.search(r'refused_now=(\d+)', s)[1]); files = sorted({m for m in re.findall(r'^(\S+?):\d+: ', s, re.M)}); sec = re.search(r'§BROKEN_TABLES.* seconds=([\d.]+)', s)
    ext = open(f'{T}/devtools/vscode/code-facts/extension.js').read(); open(O + '/lines.txt', 'a').write(f'{n} SQL statement(s) SQLite refuses now\nnothing broken\n' if ' SQL statement(s) SQLite refuses now' in ext and 'nothing broken' in ext else '')
    w = verdict('witness', 'env -u CODE_FACTS_DICT node devtools/code-facts/tests/witness_broken.js', '§BROKEN_W') if V else open(f'{O}/witness.log').read()
    L = [('LEARNED FROM', [('Java editors', 'the list of compile errors that comes up when you rename something still in use'), ('SQLite', 'its own refusal of a statement, word for word (public domain)')]),
         ('WHAT STANDS BEHIND IT', [('W-BROKEN', (re.search(r'verdict=(\S+)', w) or [0, '?'])[1] + ': planted changes, the lines it must name and the ones it must not'), ('This change', f'{n} statements refused in {len(files)} files; put back, asked again: ' + re.findall(r'verdict=(\S+)', c)[-1]), ('Built in', 'bim-ootb #4275, #4313; filmed on ' + head)]),
         ('NOT CLAIMED', [('Run-time names', 'a table or column name put together while the program runs is not seen'), ('Tables of a data file', 'a table that a shipped database also holds is listed as "not judged"')]), ('HOW IT WAS FILMED', [HOW] + S), ('READ MORE', [('The guide', guide('55-what-did-my-change-break')), ('The course', 'red1oon.github.io/BIMCompiler/JASADCourse, exercise 3.7')])]
    json.dump(dict(refused=n, refused_words=W[n], files=files, last=L), open(O + '/facts.json', 'w'), indent=1); print(f'§FACT_BROKEN refused={n} files={files} clean_again={re.findall("verdict=(.*)", c)}')
