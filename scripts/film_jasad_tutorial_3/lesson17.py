# ⚠ DO NOT REMOVE — JASAD tutorial 17 "Where is MInvoice here?" (prompts/FILM_IMMERSIVE_SOFTWARE.md "17, Where is MInvoice here? — SPEC"): the words, what each beat shows, what each close-up means.
# F = the user, an iDempiere developer who knows the Java class and not this code; M = the colleague who knows the tool. IDE first: the command palette, a pick list and two clicks; nothing is typed in a terminal.
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); FX = os.path.join(HERE, 'out', 'ep17', 'facts.json')
PRON = {'iDempiere': 'i Dempiere', 'MInvoice': 'M Invoice', 'beforeSave': 'before Save', 'JASAD': 'Jasad', 'SQLite': 'S Q Lite', 'VS Code': 'V S Code'}
STEPS = ['Ask by the Java name', 'Open our place', 'The Java beside it', 'Read one step in both']
ED = 'VS CODE  ·  EDITOR'; CP = 'VS CODE  ·  COMMAND PALETTE'
UI = []
BEATS = [
 dict(id='cover', card='cover', say=['F: I know iDempiere. The invoice checks itself before it is saved, in MInvoice, beforeSave. Where is that here?']),
 dict(id='class', step=1, where=CP, take='L17', shot=[('start', 'class')], near=(320, 0, 1.8), doing='I open the command box, and ask with the name of the Java class', say=['M: Ask with the name you know: the Java class.', 'F: Eleven places here name a line of it.'],
      look=[None, dict(k='quick', at=[r'model_invoice\.js:196', r'model_invoice\.js:707'], zoom=1.6, band=('MInvoice', 'each row: our file and line, and the Java lines it cites'))], says={'eleven': ('cmd_class.log', r'(\d+) row\(s\)')}),
 dict(id='ports', step=1, where=CP, take='L17', shot=[('class', 'ports')], near=(320, 0, 1.8), doing='I ask again, with the method', say=['M: Now the class, a dot, and the method.', 'F: Only our port of that method is left.'],
      look=[None, dict(k='quick', at=[r'ad_modelval\.js:500'], zoom=1.7, band=('ad_modelval.js:500', 'our file and line, for the Java method you named'))]),
 dict(id='ours', step=2, where=ED, take='L17', shot=[('ports', 'ours')], doing='I click the answer', say=['M: A click, and we are there.', 'F: The comment names its source: the class, and the lines.'],
      look=[None, dict(k='ed', at=[r'MInvoice\.java:1144-1283'], zoom=1.7, band=('MInvoice.java:1144-1283', 'the Java this function was ported from'))]),
 dict(id='beside', step=3, where=ED, take='L17', shot=[('ours', 'beside')], doing='Ctrl and Alt held, I click the Java name in the comment', say=['M: Hold Control and Alt, and click that name.', 'F: The Java itself, beside ours, at the line.'],
      look=[None, dict(k='ed', at=[r'beforeSave \(boolean newRecord\)'], zoom=1.6, band=('beforeSave', 'the original, in your own copy of iDempiere'))]),
 dict(id='pair', step=4, where='THE SAME STEP, FROM BOTH FILES', draw='twin', say=['F: No price list on the invoice? Then take the default one.', 'M: The same step in both. The comment is a claim: read both sides.'], look=[dict(n=1), dict(n=2)]),
 dict(id='recap', where='WHAT YOU DO, KNOWING ONLY THE JAVA NAME', draw='table', voice=0.5, say=['M: Ask for the port of the Java class.', 'M: Open our place.', 'M: Open the Java beside it.', 'M: It finds what a comment cites with a line. A port nobody cited is not in the list.'],
      look=[dict(n=1), dict(n=2), dict(n=3), dict(n=4)]),
 dict(id='trial', card='trial', say=['M: Still on trial. Testers are welcome.']),
]
STEM = 'JASAD_Tutorial_17_Where_Is_MInvoice_Here'
CARDS = dict(kicker='JASAD  ·  TUTORIAL 17', title='Where is\nMInvoice here?', sub='from the iDempiere class you know to our line, inside VS Code', trial='JASAD: JS in AD, our JavaScript described in an Application Dictionary. No AI inside.',
 recap=dict(head='DRAWN: FROM THE JAVA NAME TO OUR LINE', rows=[('Ask', 'Find the port of a Java class…'), ('Open', 'click the row'), ('Beside', 'Ctrl+Alt+click the citation'), ('Limit', 'cited with a line, or not found')]), last=[])
if os.path.exists(FX):
    J = json.load(open(FX)); CARDS['last'] = J['last']; CARDS['pair'] = dict(head='DRAWN: ONE STEP, READ FROM THE TWO FILES', java=J['java_at'], js=J['js_at'], pairs=J['pairs'])
TYPED = ['find the port of', 'MInvoice', 'MInvoice.beforeSave']
HEARD = [('sqlite', 's q lite'), ('idempiere', 'i dempiere'), ('minvoice', 'm invoice'), ('beforesave', 'before save'), ('jasad', 'ja sad'), ('vs code', 'v s code')]
