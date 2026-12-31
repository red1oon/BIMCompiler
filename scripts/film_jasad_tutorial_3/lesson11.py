# ⚠ DO NOT REMOVE — JASAD tutorial 11 "Keep the old, then prove the new" (prompts/FILM_IMMERSIVE_SOFTWARE.md "JASAD TUTORIAL 11"): the words, what each beat shows, what each close-up means.
# F = the user, who knows iDempiere and not this code; M = the colleague who knows the tool. {p} = the witness's proved count, filled from out/ep11/facts.json.
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); FX = os.path.join(HERE, 'out', 'ep11', 'facts.json')
PRON = {'iDempiere': 'i Dempiere', 'DictSave': 'Dict Save', 'JASAD': 'Jasad', 'SQLite': 'S Q Lite', 'SQL': 'S Q L', 'git': 'ghit'}
STEPS = ['Read the line', 'Keep the old', 'Write the new', 'Prove it']
ED = 'VS CODE  ·  EDITOR'; TM = 'VS CODE  ·  TERMINAL'
BEATS = [
 dict(id='cover', card='cover', say=['F: I want to change how a line saves a record. How do I know it still saves the same thing?']),
 dict(id='line', step=1, where=ED, take='L11', shot=[('start', 'line')], doing='I open the file on the line that saves', say=['M: This line renames a phase of the schedule, and saves it.', 'F: In iDempiere I set the column on the record, and save.', 'M: Here the SQL was written by hand: the names inside the text, and two values after it, matched by their order. We move it to a save that goes by column name.'],
      says={'two': ('lines.txt', r'\?')}, look=[dict(k='ed', at=[(r'd\.run\("UPDATE tasks', r'UPDATE tasks SET name=\? WHERE task_id=\?')], zoom=1.7, band=('UPDATE tasks', 'a column of a record')), 'keep',
            dict(k='ed', at=[(r'd\.run\("UPDATE tasks', r'\[name, tid\]')], zoom=1.3, band=('[name, tid]', 'two values, in the order of the two question marks'))]),
 dict(id='keep', step=2, where=TM, take='L11', shot=[('line', 'keep')], doing='before I touch it, I keep the old statement', say=['M: Before we touch it, we keep the old statement, as it stands.', 'F: Like the old value in the Change Log.', 'M: Frozen: the statement, and where each value came from.'],
      look=[None, 'keep', dict(k='term', at=[r'FROZEN viewer/schedule_author_ui\.js:211'], zoom=1.6, band=('FROZEN', 'written into a list that a test reads later'))]),
 dict(id='write', step=3, where=ED, take='L11', shot=[('keep', 'saved')], near=(60, 130, 1.6), doing='I select the old statement and type the new call, then save', say=['F: The table, the values by column name, and which record.', 'M: And the save engine writes the SQL from those names.'],
      look=[None, dict(k='ed', at=[(r'DictSave\.update\(d, .tasks', r"\{ name: name \}, \{ task_id: tid \}")], zoom=1.6, band=('{ column: value }', 'no place in a list to get wrong'))]),
 dict(id='refused', step=4, where=TM, take='L11', shot=[('saved', 'refused')], doing='I run the test of the save engine', say=['F: And did it change anything?', 'M: This test runs the old statement on a database and the new call on another, with the same values, and compares what is left.', 'M: And it says no. This file has a second save of the same table, still written by hand.'],
      look=[None, None, dict(k='term', at=[r'left beside a moved one'], zoom=1.7, band=('left beside a moved one', 'half a move is refused, and the other line is named'))]),
 dict(id='stays', step=4, where=TM, take='L11', shot=[('refused', 'stays')], doing='that one has its own lesson, so I write down that it stays', say=['M: Move it too, or write down why it stays. We move it in the case study, so we say so.'],
      look=[None]),
 dict(id='prove', step=4, where=TM, take='L11', shot=[('stays', 'prove')], doing='I run the test again', say=['F: Every moved save is proved the same, and ours is among them.', 'M: Old and new leave the same rows.'],
      look=[dict(k='term', at=[r'moved_proved=\d+/\d+'], zoom=2.0, band=('moved_proved', 'every moved save, old and new compared')), dict(k='term', at=[r'verdict=PASS'], zoom=2.0, band=('verdict=PASS', 'the whole list holds'))]),
 dict(id='diff', step=4, where=TM, take='L11', shot=[('prove', 'diff')], doing='I read the whole change', say=['M: And the whole change in the code: a line out, a line in.'],
      look=[dict(k='term', at=[r'^\+.*DictSave\.update'], zoom=1.3, band=('+  the new line', 'the old line is the one with the minus'))]),
 dict(id='back', step=4, where=TM, take='L11', shot=[('diff', 'back')], doing='this was a practice copy, so I put it back', say=['M: A practice copy, so we put it back.'], look=[None]),
 dict(id='recap', where='WHAT YOU DO, IN FOUR LINES', draw='table', voice=0.5, say=['M: Keep the old statement.', 'M: Write the new call by name.', 'M: Run the test.', 'M: It proves the rows are the same. It does not prove what the screen shows.'],
      look=[dict(n=1), dict(n=2), dict(n=3), dict(n=4)]),
 dict(id='trial', card='trial', say=['M: Still on trial. Testers are welcome.']),
]
STEM = 'JASAD_Tutorial_11_Keep_The_Old_Prove_The_New'
CARDS = dict(kicker='JASAD  ·  TUTORIAL 11', title='Keep the old,\nprove the new', sub='one hand-written save moved to the dictionary save, and shown to save the same', trial='JASAD: JS in AD, our JavaScript described in an Application Dictionary. No AI inside.',
 recap=dict(head='DRAWN: THE FOUR STEPS', small=True, rows=[('Keep', 'node scripts/dict_save_freeze.js <file>:<line>'), ('Write', 'DictSave.update(db, table, { column: value }, { key: id })'), ('Prove', 'node common/tests/witness_dict_save.js'), ('Not proved', 'what the screen shows: look at it yourself')]), last=[])
if os.path.exists(FX):
    J = json.load(open(FX)); CARDS['last'] = J['last']
    for b in BEATS: b['say'] = [s.replace('{p}', J['proved_words']) for s in b['say']]; b['says'] = {k.replace('{p}', J['proved_words']): q for k, q in b.get('says', {}).items()}
TYPED = ['viewer/schedule_author_ui.js:211', 'node scripts/dict_save_freeze.js viewer/schedule_author_ui.js:211', "DictSave.update(d, 'tasks', { name: name }, { task_id: tid });", 'git diff -U0 viewer/schedule_author_ui.js', 'node scripts/dict_save_freeze.js --rev HEAD --stays "moved in case study 1" viewer/schedule_author_ui.js:180']
HEARD = [('sqlite', 's q lite'), ('sql', 's q l'), ('idempiere', 'i dempiere'), ('jasad', 'ja sad')]
