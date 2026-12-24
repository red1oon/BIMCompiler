# ⚠ DO NOT REMOVE — JASAD tutorial 09 "Ask the business dictionary" (prompts/FILM_IMMERSIVE_SOFTWARE.md): the words, what each beat shows, what each close-up means. F = the user, who knows iDempiere and not this code; M = the colleague who knows the tool.
# look = one entry per line said: None = the whole screen · 'keep' = stay · {at: texts on the screen, band: (the term, what it means)}. says = every number spoken -> (the log it is read from, how): checks.py FAILS on a number word that is not here or not equal.
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); TW = os.path.join(HERE, 'out', 'ep09', 'twin.json')
PRON = {'iDempiere': 'i Dempiere', 'DocStatus': 'doc status', 'MOrder.java': 'M Order dot Java', 'MOrder': 'M Order', 'CF': 'C F', 'AD': 'A D', ' DR': ' D R', ' CO,': ' C O,', 'JASAD': 'Jasad', 'C_BPartner': 'C B Partner', '1.10': 'one point ten'}
STEPS = ['One column', 'The code on it', 'Its whole table', 'The window']
TERM = 'VS CODE  ·  TERMINAL'; ED = 'VS CODE  ·  EDITOR'
BEATS = [
 dict(id='cover', card='cover', say=['F: I know the Sales Order window. I know its Document Status. But where is the code behind it?']),
 dict(id='ask', step=1, where=TERM, take='L09', shot=[('start', 'col_top')], say=['M: CF is the tool. AD is the Application Dictionary. Then the table, a dot, and the column.', 'F: Just as I would look it up in Table and Column.', "M: It is that dictionary. The app's own, read at the moment you ask."],
      look=[dict(at=[r'cf ad C_Order\.DocStatus'], band=('cf ad Table.Column', 'what does the dictionary know about this one column?')), 'keep', dict(at=[(r'^§AD_REF', r'source="[^"]*"')], zoom=1.9, band=("the app's own", 'the same dictionary the ERP page loads; no copy is kept'))]),
 dict(id='what', step=1, where=TERM, take='L09', shot=[('col_top', 'col_top')], voice=0.5, say=["M: The first row is the column's own record. A list. Mandatory. It starts as DR.", 'F: And this is the list. CO, Completed. I know these.', 'M: All twelve. One row for each value.', 'M: Then, where a user meets it. Five places. Sales Order is one.'],
      look=[dict(at=[(r'^field +dictionary', r'List · mandatory · default DR')], zoom=1.9, band=('List · mandatory · default DR', 'what you would read on the Column record')), dict(at=[r'^field +value +CO +Completed', r'^field +value +CO +Completed'], zoom=1.9, band=('value  CO  Completed', 'one entry of its Reference List: the code, then the name')),
            dict(at=[r'^field +value +\?\? +Unknown', r'^field +value +WP +Waiting Payment'], to=1, zoom=1.9, band=('value', 'one entry of its Reference List: the code, then the name')), dict(at=[r'^field +shown on +Business.*', r'^field +shown on +Sales Rep.*'], to=1, zoom=1.9, band=('shown on', 'window > tab: the places where this field is on the screen'))],
      says={'twelve': ('cmd_col.log', r'(?m)^field +value '), 'five': ('cmd_col.log', r'(?m)^field +shown on ')}),
 dict(id='save', step=2, where=TERM, take='L09', shot=[('col_top', 'col_save')], say=['F: And further down? Those are not dictionary rows.', 'M: That is the code. On save means: when a user saves the order, every one of these runs.', 'F: MOrder... warehouse mandatory. I know that rule from the Java!', 'M: And at the end of the row, where it is written: the file, and the line.'],
      look=[None, dict(at=[r'^on save +model +before.*?erp/\S+', r'^on save.*priceListImmutable.*?erp/\S+'], to=1, band=('on save', 'runs when the record is saved. One row is one rule')), dict(at=[(r'warehouseMandatory', r'^on save.*?warehouseMandatory')], zoom=2.2, band=('MOrder.warehouseMandatory', "iDempiere's own rule, moved to JavaScript")), dict(at=[(r'warehouseMandatory', r'erp/ad_modelval\.js:\d+')], zoom=2.2, band=('{link}', 'the file, then the line number'))]),
 dict(id='open', step=2, where=ED, take='L09', shot=[('col_save', 'code')], say=['M: Control and a click on it, and the editor opens that file, on that line.', 'F: The same name. And those numbers?', 'M: The place in MOrder.java that it was taken from.'],
      look=[None, dict(k='ed', at=[(r"\['MOrder\.warehouseMandatory'", r'MOrder\.warehouseMandatory')], zoom=2.0, band=('MOrder.warehouseMandatory', 'the name from the answer: you are in the right place')), dict(k='ed', at=[(r"\['MOrder\.warehouseMandatory'", r':1206-1215')], zoom=2.0, band=(':1206-1215', 'the lines of MOrder.java this rule was taken from'))]),
 dict(id='twin', step=2, where='DRAWN FROM BOTH FILES', draw='twin', voice=0.6, say=['F: So I can read it against the Java.', 'M: Is there a warehouse on the order? Then all is well.', 'M: If not, take the one from the login.', 'M: None there either? Refuse the save. Fill mandatory.', 'F: The same three steps. I can read this.'],
      look=[dict(n=0), dict(n=1), dict(n=2), dict(n=3), 'keep'], says={'three': ('twin.json', 'pairs')}),
 dict(id='table', step=3, where=TERM, take='L09', shot=[('code', 'tab_top')], say=['M: Leave the column off, and you get the whole table. One row for each column.', 'F: Business Partner. And this arrow?', 'M: The table it points to.', 'M: And beside it, the callout that runs when you pick a partner.'],
      look=[None, dict(at=[(r'^C_BPartner_ID', r'^C_BPartner_ID +Business Partner +Search +-> C_BPartner')], zoom=2.0, band=('C_BPartner_ID', 'one row: the column, its name on screen, its reference')), dict(at=[(r'^C_BPartner_ID', r'-> C_BPartner')], zoom=2.0, band=('-> C_BPartner', 'Holds: the table this column points to')), dict(at=[(r'^C_BPartner_ID', r'CalloutOrder\.bPartner')], zoom=2.0, band=('CalloutOrder.bPartner', 'OnChange: the callout that runs when the field changes'))]),
 dict(id='window', step=4, where=TERM, take='L09', shot=[('t3', 'win')], say=["F: But what if all I know is the window's name?", 'M: Then ask with the name. Each row is a tab, and the table under it.', 'M: On the Order tab, seventeen rules run on save.', 'F: The ones we just saw.', "M: Reads and Writes count only code that names the table. The engine's own saves are not in them."],
      look=[dict(at=[r'@code-of-window "Sales Order"'], zoom=1.9, band=('@code-of-window', 'a saved question: from a window to the code behind it')), dict(at=[(r'^Tab +Level', r'^Tab +Level +Table'), (r'^POS Payment', r'^POS Payment +\d +\w+')], to=1, zoom=2.0, band=('Tab · Table', 'each tab of the window, and the table it stands on')),
            dict(at=[(r'^Tab +Level', 'OnSave'), (r'^Order +0', r'\d+(?= +\d+$)')], zoom=2.0, band=('OnSave', 'how many rules run when a record of this tab is saved')), 'keep', dict(at=[(r'^Tab +Level', r'Reads +Writes'), (r'^Order +0', r'(?<=C_Order {13})\d+ +\d+')], zoom=2.0, band=('Reads · Writes', 'statements in the code that name this table; not a count of saves'))],
      says={'seventeen': ('cmd_win.log', r'(?m)^Order +0 .* (\d+) +\d+$')}),
 dict(id='recap', where='WHAT YOU TYPED', draw='table', voice=0.5, say=['F: So: from a column, from a table, or from a window, to the code.', 'M: And back, from a file to its windows.', "M: It is not yet in the editor's hover. That is the next step.", 'M: Your turn: exercise 1.10 in the course.'],
      look=[dict(n=3), dict(n=4), 'keep', dict(n=4, band=('Exercise 1.10', 'JASAD course, "Ask the business dictionary": the same steps on another column'))], says={'1.10': ('exercise', '1.10')}),
 dict(id='trial', card='trial', say=['M: Still on trial. Testers are welcome.']),
 dict(id='last', card='last', say=[], hold=11.0),
]
STEM = 'JASAD_Tutorial_09_Ask_The_Business_Dictionary'
CARDS = dict(kicker='JASAD  ·  TUTORIAL 09', title='Ask the\nbusiness dictionary', sub='from a window you know to the code behind it', trial='JASAD: JS in AD, our JavaScript described in an Application Dictionary. No AI inside.',
 twin=dict(head='DRAWN: ONE RULE, IN THE TWO FILES. The lines are the files\' own.', java='', js='', pairs=[]),
 recap=dict(head='DRAWN: WHAT YOU KNOW, AND WHAT YOU TYPE   (cf = node devtools/code-facts/code-facts.js)', rows=[('a column', 'cf ad C_Order.DocStatus'), ('a table', 'cf ad C_Order'), ('a window', 'cf q @code-of-window "Sales Order"'), ('a file', 'cf q @window-of erp/ad_modelval.js')]),
 last=[])
if os.path.exists(TW):
    T = json.load(open(TW)); CARDS['twin'].update(java=T['java_at'], js=T['js_at'], pairs=T['pairs']); CARDS['last'] = T['last']; LINK = T['link']
    for b in BEATS:
        for L in b.get('look', []):
            if isinstance(L, dict) and L.get('band', ('',))[0] == '{link}': L['band'] = (LINK, L['band'][1])
TYPED = ['cf ad C_Order.DocStatus', 'cf ad C_Order', 'cf q @code-of-window "Sales Order"']
HEARD = [('17', 'seventeen'), ('12', 'twelve'), ('1.10', 'one point ten'), ('iDempiere', 'i dempiere'), ('MOrder.java', 'm order dot java'), ('m-order', 'm order'), ('MOrder', 'm order'), ('DocStatus', 'doc status')]
