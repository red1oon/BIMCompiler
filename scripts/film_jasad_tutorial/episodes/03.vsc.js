// ⚠ DO NOT REMOVE — JASAD tutorial episode 3: inside the real VS Code: the command "Code Facts: Ask a saved question": its pick list of the saved names, then @writers element_transforms and @touches (grid_drag.js onPointerUp) answered as a list.
// Each still's facts are what the add-on's own askSaved answered (rows, first row), never read off the picture.
'use strict';
exports.run = async X => { const { vscode, sleep, shoot, fire, log, SEC, open, cursor, api, closeQuick, WORK, path } = X, S = require(path.join(WORK, 'devtools', 'code-facts', 'saved.js')).list();
  const { ed } = await open('viewer/grid_drag.js'); await cursor(ed, 682);
  fire('codeFacts.askSaved'); await sleep(2500);
  await shoot('v_savedlist', { kind: 'savedlist', questions: S.length, names: S.map(q => '@' + q.name).join(' ') }); await closeQuick();
  const w = await api.askSaved('writers', ['element_transforms'], false);
  fire('codeFacts.askSaved', 'writers', ['element_transforms']); await sleep(2800);
  await shoot('v_saved_writers', { kind: 'saved', question: '@writers element_transforms', rows: w.rows.length, first: w.rows[0].File + ':' + w.rows[0].Line }); await closeQuick();
  const t = await api.askSaved('touches', ['viewer/grid_drag.js', 'onPointerUp'], false);
  fire('codeFacts.askSaved', 'touches', ['viewer/grid_drag.js', 'onPointerUp']); await sleep(2800);
  await shoot('v_saved_touches', { kind: 'saved', question: '@touches viewer/grid_drag.js onPointerUp', rows: t.rows.length, first: t.rows[0].Line + ' ' + t.rows[0].What + ' ' + t.rows[0].Name }); await closeQuick(); };
