# ⚠ DO NOT REMOVE — JASAD case study 1, v3: its facts (called by facts.py C1). The film's two edits are made by this script in the scratch worktree, apart from the take, every command is run and its answer kept, and the tree is put back. READ the § lines.
import json, re, subprocess
F = 'viewer/schedule_author_ui.js'; UN = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(); TE = 'twenty thirty forty fifty sixty seventy eighty ninety'.split()
say = lambda n: UN[n] if n < 20 else TE[n // 10 - 2] + ('-' + UN[n % 10] if n % 10 else '')
WIT = "node common/tests/witness_dict_save.js | grep -oE '^  FAIL.*|(moved_proved|text_same|verdict)=[^ ]*'"
def manifest(run): run('cmd_manifest', "node scripts/gen_manifest.js --check | grep -E 'MANIFEST_FAIL|MANIFEST_CHECK'")
def edit(T, old, new):
    p = f'{T}/{F}'; s = open(p).read(); assert s.count(old) == 1, '§FACT_FAIL not once in the file: ' + old[:60]; open(p, 'w').write(s.replace(old, new))
def go(run, verdict, guide, T, O, CF, head, V, S, HOW):
    sh = lambda c: subprocess.run(['bash', '-c', c], cwd=T, capture_output=True, text=True).stdout
    if sh('git status --short').strip(): raise SystemExit('§FACT_FAIL the filmed tree is not clean')
    a = 'd.run("UPDATE tasks SET name=? WHERE task_id=?", [name, tid]);'; b = "d.run(\"UPDATE tasks SET schedule_start=?, schedule_finish=?, schedule_duration=? WHERE task_id=?\",\n        [s, f, 'P' + dur + 'D', tid]);"; n = "DictSave.update(d, 'tasks', { nam: name }, { task_id: tid });"
    open(O + '/lines.txt', 'w').write(sh(f"sed -n '174,181p;209,211p' {F}")); i = run('cmd_impact', f'{CF} impact {F} renamePhase')
    try:
        run('cmd_keep', f'node scripts/dict_save_freeze.js {F}:211'); edit(T, a, n); run('cmd_advise', f'{CF} advise {F}'); edit(T, n, n.replace('nam:', 'name:')); manifest(run); run('cmd_w1', WIT); run('cmd_keep2', f'node scripts/dict_save_freeze.js --rev HEAD {F}:180')
        edit(T, b, "DictSave.update(d, 'tasks', { schedule_start: s, schedule_finish: f, schedule_duration: 'P' + dur + 'D' }, { task_id: tid });"); run('cmd_diff', f'git diff -U0 {F}'); w = run('cmd_w2', WIT); g = run('cmd_gate', CF + ' ratchet --gate')
    finally: sh(f'git checkout -- {F} common/tests/dict_save_sites.json')
    r = int(re.search(r'tasks: (\d+) places', i)[1]); m = re.search(r'hand_written_row_saves +(\d+) +(\d+)', g); mv = re.search(r'moved_proved=(\S+)', w)[1]; ts = re.search(r'text_same=(\S+)', w)[1]
    learned = ('LEARNED FROM', [('iDempiere', "PO.java: a record is saved by its columns' names, never by a place in a list (GPL v2)"), ('SQLite', 'its own answer about a name it does not have (public domain)')]); less = lambda *r: ('THE LESSONS IT BUILDS ON', list(r)); L3 = ('Tutorial 03', 'Ask the code: who writes a table'); L5 = ('Tutorial 05', 'Who calls it, and what it calls'); L10 = ('Tutorial 10', 'What did my change break?: SQLite asked about every name'); L8 = ('Tutorial 08', 'The writers contract: a check that refuses, and says why'); more = ('READ MORE', [('The guide', guide('6-saving-through-the-dictionary-a-pilot')), ('Practise it', 'JASAD course, unit 2, exercise 2.1 (who depends on it); unit 3, exercise 3.2 (a check goes red, then green)')])
    behind = [('W-DICT-SAVE', f'after both changes: moved_proved={mv} text_same={ts}, verdict ' + re.findall(r'verdict=(\S+)', w)[-1]), ('Built in', 'bim-ootb #4261, #4262, #4278; filmed on ' + head)]
    json.dump(dict(words=dict(readers=say(r), line=''), last=[less(L3, L5, L10), learned, ('WHAT STANDS BEHIND IT', behind), ('NOT CLAIMED', [('This part', 'only the change; the proof is part 2'), ('The practice copy', 'nothing filmed here was kept: the files were put back')]), ('HOW IT WAS FILMED', [HOW] + S), more],
        last2=[less(L8), learned, ('WHAT STANDS BEHIND IT', behind + [('The gate', f'hand-written saves {m[1]} -> {m[2]}')]), ('NOT CLAIMED', [('The screen', 'the proof covers the statement and its rows, not what the page shows'), ('Shipping', 'the page must still be given the new version code of the file before users get it')]), ('HOW IT WAS FILMED', [HOW] + S), more]), open(O + '/facts.json', 'w'), indent=1); print(f'§FACT_CASE readers={r} saves={m[1]}->{m[2]} moved={mv}')
