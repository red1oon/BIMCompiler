// ⚠ DO NOT REMOVE — scope: prompts/DOCS_DEPLOY_POLICY.md "Glassbowl retired (2026-12-23)". Read the output after every run.
// Issue it proves or disproves: "glassbowl is gone from the docs source AND a device that installed its offline worker lets go of it".
// It runs docs/sw.js (or the file given as argv[2], for the RED control) inside a fake service-worker world.
// usage: node scripts/witness_glassbowl_retired.js [SW_FILE]      exit 0 = PASS
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), swFile = process.argv[2] || path.join(root, 'docs/sw.js');
let fail = 0; const say = (id, ok, text) => { if (!ok) fail++; console.log(`§W_GLASSBOWL_RETIRED_${id} ${text} -> ${ok ? 'PASS' : 'FAIL'}`); };
// G1 the source tree: the two pages are gone; the data file is not in the tree being built
const gone = ['docs/glassbowl.html', 'docs/glassbowl_gravity.html', 'docs/glassbowl_data.db'].filter(f => fs.existsSync(path.join(root, f)));
say('G1', gone.length === 0, `pages or data still in the docs tree=${gone.length} ${JSON.stringify(gone)}`);
// G2-G4 the worker, run for real
const store = new Set(['glassbowl-offline-v8', 'glassbowl-offline-v3', 'some-other-cache']); const listeners = {}; let unregistered = 0, claimed = 0;
const self = { addEventListener: (t, f) => { (listeners[t] = listeners[t] || []).push(f); }, skipWaiting: () => {}, registration: { unregister: async () => { unregistered++; return true; } }, clients: { claim: async () => { claimed++; } } };
const caches = { keys: async () => [...store], delete: async k => store.delete(k), open: async () => ({ addAll: async () => {}, put: async () => {} }), match: async () => undefined };
vm.runInNewContext(fs.readFileSync(swFile, 'utf8'), { self, caches, URL, fetch: async () => { throw new Error('the worker must not fetch'); } });
(async () => {
  const waits = []; for (const f of listeners.install || []) f({ waitUntil: p => waits.push(p) }); for (const f of listeners.activate || []) f({ waitUntil: p => waits.push(p) });
  await Promise.all(waits);
  say('G2', ![...store].some(k => k.startsWith('glassbowl-offline')) && store.has('some-other-cache'), `caches left after activate=${JSON.stringify([...store])} (its own gone, another's kept)`);
  say('G3', unregistered === 1, `unregister called=${unregistered}`);
  say('G4', !(listeners.fetch || []).length && !(listeners.message || []).length, `fetch listeners=${(listeners.fetch || []).length} message listeners=${(listeners.message || []).length} (it answers nothing)`);
  const judged = (listeners.activate || []).length;
  console.log(`§W_GLASSBOWL_RETIRED verdict=${!judged ? 'INCONCLUSIVE (the file registers no activate step)' : fail ? 'FAIL' : 'PASS'} file=${path.relative(root, swFile)}`);
  process.exit(!judged ? 2 : fail ? 1 : 0);
})();
