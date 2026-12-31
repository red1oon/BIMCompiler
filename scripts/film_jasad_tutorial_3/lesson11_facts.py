# ⚠ DO NOT REMOVE — JASAD tutorial 11: its facts (called by facts.py 11). The film's one edit is made by this script in the scratch worktree, apart from the take, every command is run and its answer kept, and the tree is put back. READ the § lines.
import json, re, subprocess
F = 'viewer/schedule_author_ui.js'; UN = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); TE = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
def say(n):
    if n >= 100: return UN[n // 100] + ' hundred' + (' and ' + say(n % 100) if n % 100 else '')
    return UN[n] if n < 20 else TE[n // 10 - 2] + ('-' + UN[n % 10] if n % 10 else '')
WIT = "node common/tests/witness_dict_save.js | grep -oE '^  FAIL.*|(moved_proved|text_same|verdict)=[^ ]*'"
OLD = 'd.run("UPDATE tasks SET name=? WHERE task_id=?", [name, tid]);'
NEW = "DictSave.update(d, 'tasks', { name: name }, { task_id: tid });"
WHY = 'moved in case study 1'
def go(run, verdict, guide, T, O, CF, head, V, S, HOW):
    sh = lambda c: subprocess.run(['bash', '-c', c], cwd=T, capture_output=True, text=True).stdout
    if sh('git status --short').strip(): raise SystemExit('§FACT_FAIL the filmed tree is not clean')
    open(O + '/lines.txt', 'w').write(sh(f"sed -n '209,211p' {F}"))
    try:
        run('cmd_keep', f'node scripts/dict_save_freeze.js {F}:211'); p = f'{T}/{F}'; s = open(p).read(); assert s.count(OLD) == 1, '§FACT_FAIL the old statement is not once in the file'; open(p, 'w').write(s.replace(OLD, NEW))
        w0 = run('cmd_w0', WIT); assert 'left beside a moved one: ' + F + ':180' in w0 and 'verdict=FAIL' in w0, '§FACT_FAIL half a move was not refused: ' + w0[-200:]
        run('cmd_stays', f'node scripts/dict_save_freeze.js --rev HEAD --stays "{WHY}" {F}:180'); w = run('cmd_w', WIT); run('cmd_diff', f'git diff -U0 {F}')
    finally: sh(f'git checkout -- {F} common/tests/dict_save_sites.json')
    m = re.search(r'moved_proved=(\d+)/(\d+)', w); vd = re.findall(r'verdict=(\S+)', w)[-1]; assert m and m[1] == m[2] and vd == 'PASS', '§FACT_FAIL the witness did not pass: ' + w[-200:]
    ts = re.search(r'text_same=(\S+)', w)[1]
    last = [('THE LESSONS IT BUILDS ON', [('Case study 01', 'Change it, and prove it: the same steps inside one real change')]),
        ('LEARNED FROM', [('iDempiere', "PO.java: a record is saved by its columns' names, never by a place in a list (GPL v2)"), ('SQLite', 'two real databases, compared row by row (public domain)')]),
        ('WHAT STANDS BEHIND IT', [('W-DICT-SAVE', f'with the move in place: moved_proved={m[1]}/{m[2]} text_same={ts}, verdict {vd}'), ('Filmed on', 'bim-ootb ' + head)]),
        ('NOT CLAIMED', [('The screen', 'the proof covers the statement and the rows, not what the page shows'), ('The practice copy', 'nothing filmed here was kept')]),
        ('HOW IT WAS FILMED', [HOW] + S), ('WITH THANKS', [('BIM engineers', 'Adithya S (India) and Syafiee MR (Malaysia), BIM engineers, sharing valuable project work experience')]),
        ('READ MORE', [('The guide', guide('6-saving-through-the-dictionary-a-pilot'))])]
    json.dump(dict(proved_words=say(int(m[1])), last=last), open(O + '/facts.json', 'w'), indent=1); print('§FACT_11 proved=' + m[1] + '/' + m[2] + ' words=' + say(int(m[1])))
