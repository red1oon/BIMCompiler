# ⚠ DO NOT REMOVE — JASAD tutorial 12 "I don't know its name" (prompts/FILM_IMMERSIVE_SOFTWARE.md "JASAD TUTORIAL 11 AND ONWARDS"): the words, what each beat shows, what each close-up means.
# F = the user, who knows iDempiere and not this code; M = the colleague who knows the tool. IDE first: the search box, the command palette, pick lists and clicks; nothing is typed in a terminal.
import json, os
HERE = os.path.dirname(os.path.abspath(__file__)); FX = os.path.join(HERE, 'out', 'ep12', 'facts.json')
PRON = {'iDempiere': 'i Dempiere', 'stairHoles': 'stair Holes', 'JASAD': 'Jasad', 'SQLite': 'S Q Lite', 'VS Code': 'V S Code'}
STEPS = ['Search the words', 'Ask what it is about', 'Open it', 'Who calls it']
ED = 'VS CODE  ·  EDITOR'; SE = 'VS CODE  ·  SEARCH'; CP = 'VS CODE  ·  COMMAND PALETTE'
UI = ['No results found']   # VS Code's own words: no command run apart can print them (checks.py lists them, the grep of facts12 gives the same answer: 0 lines)
BEATS = [
 dict(id='cover', card='cover', say=['F: I am new here. Where is the code that cuts a hole in a floor, for a stair? I do not know its name.']),
 dict(id='grep', step=1, where=SE, take='L12', shot=[('start', 'grep')], near=(0, 0, 2.0), doing='I search the app folders for the words', say=['M: First what anybody does: search for the words, in the folders of the app.', 'F: Nothing. No line holds them like that.'],
      look=[None, dict(k='search', at=[r'No results found'], zoom=2.0, band=('No results', 'no line holds those words together'))]),
 dict(id='about', step=2, where=CP, take='L12', shot=[('grep', 'about')], near=(320, 0, 1.8), doing='I open the command box, and ask what the code is about', say=['M: Now ask what the code says about itself: the names, and the comments above them.', 'F: Three of the answers speak of it. The first is called hole, the second stairHoles.', 'M: A third only mentions floors. Read before you trust it.', 'M: And under them, the tests that prove those files.'],
      look=[None, dict(k='quick', at=[(r'stairHolessays', r'stairHolessays · modeller/bonsai_kernel\.js')], zoom=1.6, band=('says', 'its own comment holds your words')), 'keep', dict(k='quick', at=[(r'witness_stair_hole\.js', r'proves modeller/bonsai_kernel\.js')], zoom=1.6, band=('proves', 'a test that says it proves that file'))],
      says={'three': ('cmd_about.log', r'(?m)^says ')}),
 dict(id='jump', step=3, where=ED, take='L12', shot=[('about', 'jump')], doing='I click the second answer', say=['M: A click, and we are on the line.', 'F: The comment says it: a cut tied to a stair, so a floor moved later keeps its hole.'],
      look=[None, dict(k='ed', at=[(r'STAIR-HOLE', r'§STAIR-HOLE')], zoom=1.6, band=('§STAIR-HOLE', 'the comment above the function, in its own words'))]),
 dict(id='callers', step=4, where=CP, take='L12', shot=[('jump', 'callers')], near=(320, 0, 1.8), doing='cursor on the name, and I ask who calls it', say=['F: Who calls it?', 'M: One place. And it says probable: the tool claims no more than it can see.'],
      look=[None, dict(k='quick', at=[r'PROBABLE'], zoom=1.8, band=('PROBABLE', 'matched by the parse, not proved by a run'))], says={'one': ('cmd_callers.log', r'(\d+) row\(s\)')}),
 dict(id='recap', where='WHAT YOU DO, WITHOUT KNOWING THE NAME', draw='table', voice=0.5, say=['M: Search the words, as you would.', 'M: Ask what the code is about.', 'M: Open the line it gives.', 'M: Ask who calls it. It finds what the comments say: a function with no comment stays hidden.'],
      look=[dict(n=1), dict(n=2), dict(n=3), dict(n=4)]),
 dict(id='trial', card='trial', say=['M: Still on trial. Testers are welcome.']),
]
STEM = 'JASAD_Tutorial_12_I_Do_Not_Know_Its_Name'
CARDS = dict(kicker='JASAD  ·  TUTORIAL 12', title='I don\'t know\nits name', sub='finding a function by what the code says about it, inside VS Code', trial='JASAD: JS in AD, our JavaScript described in an Application Dictionary. No AI inside.',
 recap=dict(head='DRAWN: FROM WORDS TO THE LINE', rows=[('Search', 'Ctrl+Shift+F'), ('Ask', 'What do we already have about…'), ('Open', 'click the row'), ('Who calls', 'Who calls the function under the cursor')]), last=[])
if os.path.exists(FX):
    J = json.load(open(FX)); CARDS['last'] = J['last']
TYPED = ['floor hole', 'viewer/**,modeller/**,erp/**,common/**', 'what do we already', 'who calls the function']
HEARD = [('sqlite', 's q lite'), ('idempiere', 'i dempiere'), ('stairholes', 'stair holes'), ('jasad', 'ja sad'), ('vs code', 'v s code')]
