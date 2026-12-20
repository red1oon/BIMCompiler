// ⚠ DO NOT REMOVE — JASAD tutorial episode 1: inside the real VS Code (the add-on INSTALLED from its .vsix into the throwaway profile): the Extensions view searched @installed Code Facts, the folder in the Explorer, the palette typed Code Facts.
'use strict';
exports.run = async X => { const { vscode, sleep, shoot, fire, pageFrame, ext, log, SEC, open, closeQuick } = X, ex = c => vscode.commands.executeCommand(c).then(() => {}, () => {});
  log(SEC + 'FILM_INSTALLED_COPY path=' + ext.extensionPath + ' id=' + ext.id + ' version=' + ext.packageJSON.version);
  await ex('workbench.view.extensions'); fire('workbench.extensions.search', '@installed Code Facts'); await sleep(4000);
  const pf = await pageFrame(), rows = pf ? await pf.evaluate(() => [...document.querySelectorAll('.extensions-list .monaco-list-row')].map(r => r.textContent.replace(/\s+/g, ' ').trim())) : [];
  await shoot('e_ext', { kind: 'extensions', rows, from: ext.extensionPath, version: ext.packageJSON.version, id: ext.id, name: ext.packageJSON.displayName });
  await ex('workbench.view.explorer'); const { doc } = await open('devtools/vscode/pack.js'); await ex('workbench.files.action.showActiveFileInExplorer'); await sleep(1800);
  await shoot('e_open', { kind: 'explorer', file: 'devtools/vscode/pack.js', lines: doc.lineCount });
  await ex('workbench.action.closeSidebar'); fire('workbench.action.quickOpen', '>Code Facts: '); await sleep(2200);
  const top = pf ? await pf.evaluate(() => { const r = document.querySelector('.quick-input-list .monaco-list-row.focused') || document.querySelector('.quick-input-list .monaco-list-row'); return r ? r.textContent.replace(/\s+/g, ' ').trim() : ''; }) : '';
  await shoot('e_palette', { kind: 'palette', typed: 'Code Facts: ', top_item: top, commands: ext.packageJSON.contributes.commands.length }); await closeQuick(); };
