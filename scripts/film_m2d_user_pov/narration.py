# ⚠ DO NOT REMOVE — film M2D user POV (prompts/FILM_M2D_USER_POV.md): the words, and what each beat shows. F = the user, M = the colleague who knows the tool.
# shot = [(take, from mark or frame, to mark or frame, film frames per take frame)]; voice = 'mark:<name>' or 'ev:<n>' (after the n-th key of the beat) or a second; src = the evidence line (never on screen).
PRON = {'IFC': 'I F C', '2D': 'two D'}
BEATS = [
 dict(id='cover', card='cover', say=['F: They sent me a model. What I needed... was a plan.']),
 dict(id='model', model='STRUCTURE', shot=[('S1', 0, None, 1)], voice=0.8, say=['F: It is a fine model. I can turn it round all day. But where do I put my tape measure?', 'M: No drawings came with it?', 'F: None. Just the IFC file.'],
      src='rosetta/NOTE.txt: the DB is the IFC (Reference View) through the normal import route'),
 dict(id='grid', model='STRUCTURE', shot=[('S2', 0, None, 1)], voice='ev:0', say=['M: One key. Two, for 2D.', 'F: Oh! Labels, all round the building.', "M: That is the engineer's own grid. The file was carrying it all along."], src='S2/take.log §GRID_DETECT source=stated lines=29'),
 dict(id='plan', model='STRUCTURE', shot=[('S3', 0, None, 1)], voice='ev:1', say=['F: G, for ground floor. And there it is. A proper plan!', 'M: Cut a little above the floor, the way a draughtsman would. The title says where.'], src='S3/take.log §VIEW_LOCK, §PLAN_CAPTION'),
 dict(id='dim', model='STRUCTURE', push=(0.3, 0.75, 1.10), shot=[('S4', 0, None, 1)], voice='mark:row', say=['F: So, from C one across to C two...', 'M: Nine metres forty.', 'F: I can set out from that. And those are the names the engineer uses.'],
      src='rs_page_final.log RS1 217 of 217, RS3 172 of 173; the figure 9400 is drawn on the take'),
 dict(id='cut', model='STRUCTURE', shot=[('S5', 0, None, 1)], voice=1.2, say=['F: What is solid white, I would walk into.', 'M: Walls and columns, right where the cut goes through. And in yellow, each piece says what it is.', 'F: So I can read a beam, without asking anyone.'],
      src='rs_page_final.log RS5 906 of 906, RS6 311 of 323'),
 dict(id='author', alt=True, card='author', say=['F: But is it right?', "M: This is the engineer's own sheet. And this... is ours, cut from the file.", 'F: The same grid. The same walls. In the same place.'], src='rs_page_final.log RS1, RS4 4716 of 4823 m'),
 dict(id='basement', model='STRUCTURE', shot=[('S6', 0, 'level1-keys', 1)], voice='ret:0', say=['M: The basement.']),
 dict(id='level1', model='STRUCTURE', shot=[('S6', 'level1-keys', 'roof-keys', 1)], voice='ret:0', say=['F: The first floor.']),
 dict(id='roof', model='STRUCTURE', shot=[('S6', 'roof-keys', None, 1)], voice='ret:0', say=['F: The roof. Who drew all these?', 'M: Nobody. Each one is cut from the model, the moment you ask.'], src='S6/take.log one §PLAN_CAPTION per plan'),
 dict(id='hosp', model='HOSPITAL', push=(0.5, 0.5, 1.12), shot=[('H1', 'model', 'two', 1)], voice=0.8, say=['F: All right. That one was tidy. Now try this!', 'M: A whole hospital. Sixty-four thousand pieces.'], src='H1/take.log the page status: element count'),
 dict(id='hplan', model='HOSPITAL', shot=[('H1', 'two', 'zoom', 5)], voice='mark:plan', say=['F: Level three. The whole floor, on one sheet.']),
 dict(id='hzoom', model='HOSPITAL', shot=[('H1', 'zoom', None, 3)], voice=1.0, say=['F: And I can walk my finger down the corridor. Rooms, walls, and which way every door swings.'], src='rs_page_hospital.log plan 8: 102 doors in the cut'),
 dict(id='honest', model='HOSPITAL', push=(0.5, 0.45, 1.10), shot=[('H1', 'clean', 'zoom', 4)], voice=0.6, say=["M: One thing. This file never stated a grid. These few lines are worked out from the building. They are not the designer's.", 'F: Good to know. Next time, I ask for the grid with the model.'], src='H1/take.log §GRID_DETECT source=inferred; MODELLER_MASTER: no Hospital source IFC holds an IfcGrid'),
 dict(id='close', model='STRUCTURE', shot=[('S3', 'clean', None, 1)], voice=0.6, say=['F: They sent me a model.', 'M: And?', 'F: And I have my plans.']),
 dict(id='trial', card='trial', say=['M: Still on trial. Testers are welcome.']),
 dict(id='last', card='last', say=[], hold=9.0),
]
