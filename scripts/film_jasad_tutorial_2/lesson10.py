# ⚠ DO NOT REMOVE — JASAD tutorial 10 "What did my change break?" (prompts/FILM_IMMERSIVE_SOFTWARE.md): the words, what each beat shows, what each close-up means (the shape is lesson09.py's). F = the user, who knows iDempiere and not this code; M = the colleague who knows the tool.
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); FX = os.path.join(HERE, 'out', 'ep10', 'facts.json')
PRON = {'iDempiere': 'i Dempiere', 'doc_status': 'doc status', 'docstatus': 'doc status', ' DR': ' D R', 'JASAD': 'Jasad', 'SQLite': 'S Q Lite', 'SQL': 'S Q L', 'ERP': 'E R P', '3.7': 'three point seven'}
STEPS = ['Change a column', 'Ask what broke', 'Go to a line', 'Put it back']
ED = 'VS CODE  ·  EDITOR'; PB = 'VS CODE  ·  PROBLEMS'
BEATS = [
 dict(id='cover', card='cover', say=['F: I rename one column in a table. Which lines of code still use the old name?']),
 dict(id='line', step=1, where=ED, take='L10', shot=[('start', 'line')], near=(320, 0, 2.0), doing='I open the file, on the line that makes the table', say=['M: This line makes a table in the ERP: its documents.', 'F: And there is the status. It starts as DR. In iDempiere that name has no underscore.', 'M: So take it out. It is a practice copy; we put it back at the end.'],
      look=[dict(k='ed', at=[(r'documents \(id TEXT', r'CREATE TABLE IF NOT EXISTS documents')], zoom=1.8, band=('CREATE TABLE documents', 'the line that makes the table, with all its columns')), dict(k='ed', at=[(r'documents \(id TEXT', r"doc_status TEXT DEFAULT \\'DR\\'")], zoom=1.8, band=("doc_status TEXT DEFAULT 'DR'", 'a text column; a new document starts as Drafted')), None]),
 dict(id='rename', step=1, where=ED, take='L10', shot=[('line', 'saved')], near=(340, 150, 2.0, 0.0), doing='I double-click the column, type its new name, and save', say=['F: Renamed, and saved. Nothing is red.', 'M: The tool looks at the file you save. But who else uses this table? To JavaScript, an SQL statement is only text.', 'M: It would fail later, in front of a user. So we ask first: what did my change break?'],
      look=[dict(k='ed', at=[(r'documents \(id TEXT', r'docstatus TEXT')], zoom=1.8, band=('docstatus', 'the new name; the lines that use this table still say doc_status')), 'keep', 'keep']),
 dict(id='ask', step=2, where=ED, take='L10', shot=[('saved', 'ask_said')], near=(320, 0, 2.0), doing='I open the command box, and ask', say=['M: It gave every statement to SQLite twice: with the table as it was, and as it is now.', 'F: And {n} of them are refused now.'],
      look=[dict(k='toast', at=[r'\d+ SQL statement\(s\) SQLite refuses now'], zoom=1.9, band=('refuses now', 'SQLite accepted it before your change, and does not any more')), 'keep'], says={'{n}': ('cmd_broken.log', r'refused_now=(\d+)')}),
 dict(id='list', step=2, where=PB, take='L10', shot=[('ask_said', 'list')], doing='I open the list of problems', say=['M: The red lines are the answer, as a compiler would give it. The ones below them are the usual notes on the file you saved.', 'F: No such column: doc_status. The old name!', "M: Those are SQLite's own words. And beside them, the file and the line."],
      look=[None, dict(k='prob', at=[(r'kanban_host', r'no such column: doc_status')], zoom=2.2, band=('no such column: doc_status', 'this statement still asks for the old name')), dict(k='prob', at=[(r'kanban_host', r'erp/kanban_host\.js')], zoom=2.0, band=('erp/kanban_host.js', 'where it is: the file; beside it, Ln is the line'))]),
 dict(id='jump', step=3, where=ED, take='L10', shot=[('list', 'jump')], doing='I click the line that names the Kanban board', say=['F: Kanban host. I never touched that file.', 'M: One click, and I am on the line. It reads the status for the Kanban board.', 'F: I would never have looked there.'],
      look=[None, dict(k='ed', at=[(r'SELECT id, doc_status FROM documents', r'SELECT id, doc_status FROM documents')], zoom=1.9, band=('SELECT id, doc_status', 'the old name, in a file you did not open')), 'keep']),
 dict(id='choose', step=4, where=ED, take='L10', shot=[('jump', 'jump')], voice=0.4, say=['M: Now you choose. Correct each line; or put the column back.'], look=[None]),
 dict(id='back', step=4, where=ED, take='L10', shot=[('jump', 'again_said')], near=(320, 0, 2.0, 1.3), doing='I undo the change, save, and ask the same question again', say=['F: I put it back, and I asked again.', 'M: Nothing broken. And the list is empty.'],
      look=[None, dict(k='toast', at=[r'nothing broken'], zoom=1.9, band=('nothing broken', 'SQLite accepts every statement that it accepted before'))]),
 dict(id='recap', where='WHAT IT SEES, AND WHAT IT DOES NOT', draw='table', voice=0.5, say=['M: It sees every statement written out in the code.', 'M: It does not see a table name that is put together while the program runs.', 'M: And it proves that the statement fits the table. Not that your idea is right.', 'M: Your turn: exercise 3.7 in the course.'],
      look=[dict(n=2), dict(n=3), dict(n=4), dict(n=4, band=('Exercise 3.7', 'JASAD course, "What did my change break?": the same change, from the terminal'))], says={'3.7': ('exercise', '3.7')}),
 dict(id='trial', card='trial', say=['M: Still on trial. Testers are welcome.']),
 dict(id='last', card='last', say=[], hold=11.0),
]
STEM = 'JASAD_Tutorial_10_What_Did_My_Change_Break'
CARDS = dict(kicker='JASAD  ·  TUTORIAL 10', title='What did my\nchange break?', sub='one column renamed, and every line that still uses the old name', trial='JASAD: JS in AD, our JavaScript described in an Application Dictionary. No AI inside.',
 recap=dict(head='DRAWN: WHAT THE ANSWER COVERS', rows=[('In the editor', 'Ctrl+Shift+P: What did my change break?'), ('In the terminal', 'cf broken --tables'), ('Not seen', 'a table name made at run time'), ('Not proved', 'that the change is a good idea')]), last=[])
if os.path.exists(FX):
    J = json.load(open(FX)); CARDS['last'] = J['last']
    for b in BEATS: b['say'] = [s.replace('{n}', J['refused_words']) for s in b['say']]; b['says'] = {k.replace('{n}', J['refused_words']): q for k, q in b.get('says', {}).items()}
TYPED = ['erp/erp_kernel.js:36', 'what did my change']
HEARD = [('sqlite', 's q lite'), ('sql', 's q l'), ('idempiere', 'i dempiere'), ('3.7', 'three point seven'), ('erp', 'e r p')]
