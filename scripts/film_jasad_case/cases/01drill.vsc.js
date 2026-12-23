// ⚠ DO NOT REMOVE — FILM 11, the book tour's last beat (f4): "every day, a command sets a new exercise from the real code": the developer's terminal again, a clean tree, `cf drill` typed and run once. Its own short take.
'use strict';
exports.run = async X => {
  const { vscode, openTerm, maximize, run, sleep, log, SEC } = X;
  await openTerm(); await vscode.commands.executeCommand('workbench.action.closeSidebar').then(() => {}, () => {}); await maximize(true); await sleep(500);
  await run('alias', "alias cf='node devtools/code-facts/code-facts.js'", { clear: false });
  await run('drill', 'cf drill', { finds: { head: ['term', 'viewer/\\S+|erp/\\S+|modeller/\\S+'], q: ['term', 'Which tables does it write\\?'] } });
  log(SEC + 'FILM_SESSION_END');
};
