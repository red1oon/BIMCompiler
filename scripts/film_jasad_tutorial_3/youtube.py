#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — JASAD tutorials 11 onwards: the YouTube text + thumbnail of a BUILT film. Chapter times come from out/epNN/compose.log (§CUT), never typed; refuses when the film's checks did not pass.
# usage: python3 youtube.py <NN> <film.mp4> <out folder>      python3 youtube.py <NN> --text <out folder>   (before the film is built: the words only, no chapters, named _NO_CHAPTERS_YET)
import re, subprocess, sys, os
EP, F, D = sys.argv[1:4]; TEXT = F == '--text'; O = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'ep' + EP)
if not TEXT and f'§FILM_CHECKS ep={EP} PASS' not in open(O + '/checks.log').read(): sys.exit('§YOUTUBE_FAIL the checks of this film did not pass')
at = {} if TEXT else {m[1]: float(m[2]) for m in re.finditer(r'§CUT beat=(\S+) kind=\S+ start=([\d.]+)', open(O + '/compose.log').read())}
T = {'17': dict(name='17_Where_Is_MInvoice_Here', title='JASAD tutorial 17: Where is MInvoice here? From an iDempiere Java class to our JavaScript, in VS Code',
  desc="You know iDempiere: the invoice checks itself before it is saved, in MInvoice, beforeSave. Where is that in a JavaScript ERP? Ask with the Java name. One command in VS Code lists every place that says which lines of MInvoice.java it was ported from; add the method, and only its own port is left. Click it, then hold Ctrl and Alt and click the Java name in the comment: the Java opens beside ours, at the line. Then read one step in both, the default price list. No AI inside: the answer is looked up in tables built from the source. Honest limits: it finds what a comment cites with a line, a port nobody cited is not in the list, and a citation is a claim, so read both sides. It needs your own copy of the iDempiere source, named once in a setting.",
  guide='https://red1oon.github.io/BIMCompiler/JASADDeveloperGuide/#47-concepts-and-the-java-a-function-ports', ch=[(None, 'The question, and the whole class'), ('ports', 'Ask for one method'), ('ours', 'Our place, and the Java beside it'), ('pair', 'One step, read in both'), ('recap', 'The steps, and the limit')],
  stands="iDempiere (MInvoice.java, GPL v2, a few lines on screen), VS Code's own go to definition (the reflex), SQLite.", tags="VS Code, iDempiere, ADempiere, Compiere, Java to JavaScript, porting, code navigation, open source ERP, SQLite, JASAD, BIM OOTB", hash='#iDempiere #VSCode #OpenSource'),
 '12': dict(name='12_I_Do_Not_Know_Its_Name', title="JASAD tutorial 12: I don't know its name. Finding a function by what the code says, in VS Code",
  desc="You are new to a codebase and need the function that cuts a hole in a floor for a stair. You do not know its name. A plain search for the words finds nothing. So ask what the code says about itself: one command in VS Code searches the names and the comments above them, and lists the tests that prove those files. Click the answer, read the comment, then ask who calls it. No AI inside: every answer is looked up in tables built from the source. Honest limit: a function with no comment is found by its name only.",
  guide='https://red1oon.github.io/BIMCompiler/JASADDeveloperGuide/#46-ask-first-and-who-else-answers-this', ch=[(None, 'The question, and a plain search'), ('about', 'Ask what the code says about itself'), ('jump', 'Open it, and ask who calls it'), ('recap', 'The four steps')],
  stands="iDempiere's Application Dictionary (the idea), VS Code's own symbol search (the reflex), SQLite.", tags="VS Code, code search, find function, new developer, code navigation, JavaScript, open source, iDempiere, SQLite, JASAD, BIM OOTB", hash='#VSCode #JavaScript #OpenSource'),
 '11': dict(name='11_Keep_The_Old_Prove_The_New', title='JASAD tutorial 11: Keep the old, prove the new. Changing how a line saves, safely, in VS Code',
  desc="You want to change how one line saves a record. How do you know it still saves the same thing? All inside VS Code: keep the old SQL statement, let the tool write the new save by column name, then ask for the proof. The proof runs the old and the new on two databases with the same values and compares what is left. The first time it says no: a second hand-written save of the same table sits in the same file. The Problems list names the line, and a quick fix records why it stays. Then the proof passes. No AI inside. Honest limit: it proves the saved rows are the same, not what the screen shows.",
  guide='https://red1oon.github.io/BIMCompiler/JASADDeveloperGuide/#6-saving-through-the-dictionary-a-pilot', ch=[(None, 'The line that saves'), ('keep', 'Keep the old statement'), ('write', 'Let the tool write the new one'), ('refused', 'The proof says no, and why'), ('fix', 'The quick fix: record why one stays'), ('prove', 'The proof passes, and the whole change'), ('recap', 'The four steps')],
  stands="iDempiere's PO.java (a record saved by its columns' names), SQLite.", tags="VS Code, refactoring, SQL, safe refactoring, testing, code actions, quick fix, JavaScript, open source, iDempiere, SQLite, JASAD, BIM OOTB", hash='#VSCode #SQL #OpenSource')}[EP]
rows, last = [], -99
for k, s in [] if TEXT else T['ch']:
    t = 0 if k is None else int(at[k])
    if t - last < 10 and rows: sys.exit(f'§YOUTUBE_FAIL chapter "{s}" is under ten seconds after the one before (YouTube drops the list)')
    rows.append('%d:%02d %s' % (t // 60, t % 60, s)); last = t
X = f"""TITLE
{T['title']}

DESCRIPTION
{T['desc']}

This step in the guide: {T['guide']}
Set up the tools, step by step: https://red1oon.github.io/BIMCompiler/JASADQuickStart/
Practise it (the course): https://red1oon.github.io/BIMCompiler/JASADCourse/

{chr(10).join(rows)}

JASAD means "JS in AD": our JavaScript described in an Application Dictionary, the way iDempiere describes its windows and tables. It is on trial; testers are welcome.

Source (MIT; GPL-2.0 for the parts ported from iDempiere): https://github.com/red1oon/bim-ootb
Documentation: https://red1oon.github.io/BIMCompiler/
Questions and bugs: https://github.com/red1oon/bim-ootb/issues
Contact: red1org@gmail.com

Credits
Made by Redhuan D. Oon (red1): led ADempiere (2006), paved the way for iDempiere (2010), author of Open Source ERP (Pearson Malaysia, 2010).
With thanks to Adithya S (India) and Syafiee MR (Malaysia), BIM engineers, sharing valuable project work experience.
Key sounds: eklee, qubodup, CC BY 3.0. Voices are synthetic. The real VS Code; the waiting is cut.
Stands on: {T['stands']}

{T['hash']}

TAGS
{T['tags']}
"""
assert len(T['title']) <= 100, len(T['title']); assert len(T['tags']) <= 500 and len(X) < 5000
if TEXT: G = f"{D}/{T['name']}_youtube_NO_CHAPTERS_YET.txt"; open(G, 'w').write(X.replace('\n\n\n', '\n')); sys.exit('§YOUTUBE_TEXT ' + G)
open(f"{D}/{T['name']}_youtube.txt", 'w').write(X); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '3', '-i', F, '-frames:v', '1', '-vf', 'scale=1280:720', '-q:v', '2', f"{D}/{T['name']}_thumbnail.jpg"], check=True)
print(f"§YOUTUBE ep={EP} title_chars={len(T['title'])} chapters={len(rows)} file={D}/{T['name']}_youtube.txt")
