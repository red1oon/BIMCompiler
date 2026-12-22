#!/usr/bin/env node
// # ⚠ DO NOT REMOVE — SPEC (W-JASAD-GUIDES-SPLIT). Scope: the 2026-12-22 split of docs/DeveloperGuide.md (§4.1, §4.4, §4.5) into
//   docs/JASADDeveloperGuide.md and docs/JASADTechnicalGuide.md. Read the log after every run: the exit code is not evidence.
// ISSUE THIS PROVES OR DISPROVES: "moving the JASAD text out of the Developer Guide lost a paragraph, left two copies of one, or broke a link".
// BEFORE = docs/DeveloperGuide.md at the commit the split started from (BASE below; --before <ref> for another).
// RULES: R1 every line of BEFORE that holds a word stands in the three pages together exactly as often as before (whitespace, heading level and
//   number, and the number of a cited section are normalised), or is on the REWORDED list with its reason and its new text is there.
//   A passage rewritten as a whole is on the REWRITTEN list instead (first line, last line, why): every code span, § tag and number of the old passage must
//   still stand in the three pages, or be named there as dropped with the passage's reason.
//   R2 every relative link and every #anchor of the three pages resolves (mkdocs heading slugs, raw HTML ids). R3 the nav names both pages.
//   R4 no machine path. R5 INCONCLUSIVE when BEFORE cannot be read or nothing was judged.
// RED: a fact of a rewritten passage taken out of the pages -> facts lost > 0 · a moved paragraph deleted from a copy -> lost > 0 · a moved paragraph copied twice -> doubled > 0 · a link and an anchor broken in a copy -> broken > 0.
// RUN: node scripts/tests/witness_jasad_guides_split.js [--before <ref>] | tee logs/witness_jasad_guides_split.log     exit 0 PASS · 1 FAIL · 2 INCONCLUSIVE
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..', '..'), DOCS = path.join(ROOT, 'docs'), say = l => console.log(l);
const BASE = 'c1d49bd18f04307d4bb8c3b966a1d1ee1c9d47e4', bi = process.argv.indexOf('--before'), REF = bi > 0 ? process.argv[bi + 1] : BASE;
const PAGES = ['DeveloperGuide.md', 'JASADDeveloperGuide.md', 'JASADTechnicalGuide.md'], NEW = PAGES.slice(1);

// The lines whose words changed on purpose: [a piece of the OLD line, the words that stand there now, why].
const REWORDED = [
  ['The tools of this section have one name: **JASAD', 'The tools of this guide have one name: **JASAD', 'the paragraph moved: "this section" is now "this guide"'],
  ['It is read-only except `bump`, which is', 'It writes only when you tell it to', 'no longer true: new --write, advise --fix, ratchet --write also write'],
  ['The dictionary has four such coded columns; everything else is', 'The coded columns are explained in', 'there are more than four; the new page lists them'],
  ['Nothing here writes anything except', 'Nothing here changes a file of the code except', 'the same correction'],
  ['`bump --write` and `dict --declare`.', '`bump --write`, `dict --declare`, `new … --write`', 'the same correction'],
  ['`this.m()`, matched by name in the same file', '`this.m()`, matched by name in the same file | `PROBABLE`, or `AMBIGUOUS` |', 'the built dictionary holds such rows (47 on 2026-12-22)'],
  ['a top-level function of another file of the app', 'a top-level function of another file of the app | `PROBABLE`, or `AMBIGUOUS` |', 'the built dictionary holds such rows (2 on 2026-12-22)'],
  // 2026-12-22, later: four rows of the Developer Guide whose counts were stale (an outside review read them as current): bim-compiler prompts/JASAD_ROADMAP.md letter N
  ['Its "phantom" list (107 fields read in production', 'Its "phantom" list (136 fields read in production', 'recounted 2026-12-22: phantom=136, untied=0'],
  ['Many witnesses hard-code the author\'s home folder | Expect to adjust paths', '609 of 2,711 test and witness files hard-code a home folder', 'the shared resolver exists since 2026-11-18; the count measured'],
  ['**Clear the phantom fields**: 107 `APP.x` fields', '**Clear the phantom fields**: 136 `APP.x` fields', 'the same recount'],
  ['retire the duplicates the type generator lists (`ERPKernel` in two files;', 'retire the duplicates the type generator lists (`ERPKernel` and `CpmSchedule` in two files each;', 'the type generator lists four today'],
  // 2026-12-22: the 506 run-output copies under build/scriptor/*/_kw_old/ were deleted (roadmap letter N, N5): three guide lines say so
  ['**⚠ Copies.** This repo still holds old copies of many bim-ootb files (under `build/scriptor/*/_kw_old/`, `deploy/live/`,', '**⚠ Copies.** This repo still holds old copies of many bim-ootb files (under `deploy/live/`, `deploy/sandbox/`, `deploy/dev/`).', 'the _kw_old copies are gone'],
  ['`deploy/sandbox/`, `deploy/dev/`). 329 of them differ from the real file. **bim-ootb is the source.** The committed', 'has not been recounted since (329 differed on 2026-11-13', 'the count is no longer current'],
  // 2026-12-22, site review: bim-ootb #4243 (sw.js is written, not in git) and scripts/dev.js as it stands
  ['until its `?v=` code and the worker\'s `CACHE_VERSION` change. Run', 'the version is worked out from the files when the worker is written', '#4243'],
  ['and keep it in `modeller/sw.js` while', 'and keep it in the Modeller\'s precache list (`modeller/modules.json`) while', '#4243'],
  ['lazy lists and pages included; CACHE_VERSION +1 when', '(writes the three service workers of this folder; they are not in git)', '#4243'],
  ['| A warning on line 1 after you save an edited file the offline cache serves', 'You no longer get it for the Viewer, the ERP or the Modeller:', '#4243'],
  ['It prints one `§DEV_*` line per step and ends with `§DEV steps=5', '`§DEV steps=6 gaps=0 verdict=PASS`', 'scripts/dev.js prints steps=6'],
  ['press again: the cache bump is written in a second', 'press again: the new `?v=` codes are written in a second', '#4243'],
  // the second pass: counts and places read again on bim-ootb 1cb007479
  ['*As of 2026-11-13 · for a developer who will read', '*First written 2026-11-13; counts read again on 2026-12-22', 'recounted'],
  ['One production file uses ES modules.', 'Two app files do (`modeller/bonsai_kernel_worker.js`, `viewer/rvt_worker.js`).', 'recounted'],
  ['1,676 fields, each with the', '2,097 fields, each with the', 'internal/APP_SURFACE.md'],
  ['(`console.log(\'§CLASH_FILM …\')`); about 9,300 distinct tags.', 'the three apps print 4,734 different tags', '§CODE_DICT_STATE tags='],
  ['About 1,350 witness files.', '1,691 files are named `witness_*.js`.', 'size_stack.sh'],
  ['(`viewer/schedule_inject.js:259`)', '(the end of `viewer/schedule_inject.js`)', 'the line had moved'],
  ['| Witness files | 1,403 named', '| Witness files | 1,691 named', 'recounted; the command named'],
  ['| What a page caches up front |', 'viewer 343, ERP 466, Modeller 206 precache entries', 'recounted'],
  ['with no witness beside it. Re-measure with', 'run `node scripts/gen_manifest.js --sw` in that tree first', 'the workers are not in git'],
  ['**bim-ootb folders, by role** (file counts', '**bim-ootb folders, by role** (tracked files, 2026-12-22)', 'recounted'],
  ['| `viewer/scene.js:8`, `:163` |', '| `viewer/scene.js`, `setupScene` |', 'line numbers drift: the name instead'],
  ['| `viewer/cpm_schedule.js:44`', '| `viewer/cpm_schedule.js`, its first and last lines |', 'the same'],
  ['| `viewer/db_resolve.js:6-14` |', '| the top of `viewer/db_resolve.js` |', 'the same'],
  ['`console.log(\'§TAG key=value …\')`, about 9,300 distinct tags', '`console.log(\'§TAG key=value …\')` |', 'the count stands in section 0'],
  ['\'find_erp_push.js?v=5\'', '\'find_erp_push.js?v=9e8580f7\'', 'a ?v= is a code now'],
  ['| `erp/kernel_ops.js:79` |', '| `erp/kernel_ops.js`, `commitOp` |', 'the name instead of a line'],
  ['| `viewer/scene.js:2111` |', '| `viewer/scene.js`, `_applyPendingPatch` |', 'the same'],
  ['`modeller/element_defaults.json`.', '`§DXF_HOVER_INDEX REFUSED a key at more than one line: dxf2bim_import:stair`', 'measured 2026-12-22'],
  ['400+ lines, for example `_cinemaPathPlan`', '400+ lines (counted 2026-11-13, not counted again), for example', 'the counting rule is not recorded'],
  ['`scripts/lib/core_pure.js`, 125 files)', '`scripts/lib/core_pure.js`, 131 files on 2026-12-22)', '§CORE_PURE files='],
  ['| `migration/` (186 files) |', '| `migration/` (382 files, 2026-12-22) |', 'git ls-files'],
  ['long function (29 functions are 400+ lines)', 'long function (§5.5)', 'the count has one place'],
  ['Counts were measured on 2026-11-13 (bim-ootb', 'Counts were first measured on 2026-11-13 (bim-ootb', 'recounted'],
  // 2026-12-22, W-DOC-XREF review: two lines that pointed at a place by words now name its section
  ['a terminal command (the end of this part, "The same facts in a terminal")', 'and a terminal command ([§3.4]', 'the text has its own section now'],
  ['| Opened the copy instead of the source | 329 stale copies in this repo |', '| Opened the copy instead of the source | old copies under `deploy/live/`', 'the same']
];

// Passages rewritten as a whole: [a piece of the first OLD line, a piece of the last OLD line, why, the facts dropped on purpose].
const REWRITTEN = [
  ['There are three service workers, each with its own `CACHE_VERSION`', 'and keep the number above main\'s. Comments between the tags stay yours.', '2026-12-22 site review: sw.js left git and its version is derived (bim-ootb #4243); the text still told the reader to raise it',
    ['vNNN', 'viewer/sw.js', 'erp/sw.js', 'modeller/sw.js', '2026-11-18', '2026-11-20', '11', '18', '20', 'sw.js']],
  ['`capex/index.html` from `erp/modules.json`, the same way.', 'raise any `CACHE_VERSION`. `archive/gallery.html` is frozen', 'the same: no press raises a version', []],
  // the second pass (2026-12-22, owner: "make them more readable and accurate"): walls of text made into tables and lists
  ['**The same facts in a terminal: `code-facts`.**', '**The SQL Doctor in your terminal and editor (read-only).**', 'two paragraphs made into a table, a list and a command block', []],
  ['**The last three rows are first versions (2026-11-13).', 'merge, wait a minute or two and press it again.', '"the last three rows" pointed at a table that had moved; now a list that names its subjects', []],
  ['**See it on a model: the touch panel.**', '`code --install-extension devtools/vscode/dist/code-facts-0.1.0.vsix`, then *Developer: Reload Window*.', 'one paragraph made into a table; db.js does not exist (helpers.js sets A.dbQuery), camera has four writers', ['db.js']],
  ['terminal. After a pull, reinstall the add-on: `node devtools/vscode/pack.js --install`.', 'terminal. After a pull, reinstall the add-on: `node devtools/vscode/pack.js --install`.', 'section 3.1 owns the install steps', []],
  ['question* (the list of `q @`; Enter on a row opens the place)', 'question* (the list of `q @`; Enter on a row opens the place)', 'the same lines, broken elsewhere', []],
  ['**Size, measured 2026-11-13 (bim-ootb):**', 'not counted). You will not read it all;', 'one owner for the size: the table in section 0.1', ['2026-11-13', '856', '286,724', '11', '13']]
];
// Lines whose NUMBERS were read again and whose words are the same (a piece of the old line that holds no number): the page must hold the line with other numbers.
const RECOUNTED = ['A **witness** is this project\'s test', 'JS files in test folders<br/>', 'T["Dev tools<br/>', 'C["App code<br/>', 'V["Vendored libraries<br/>', 'D["Deploy (deploy-pages.yml)<br/>', 'P["Page load<br/>', '| App code |',
  '| What the deploy ships of its own JS |', '| `§` lines that ship |', '| `viewer/` (', '| `erp/` (', '| `modeller/` (', '| `common/` (', '**Fetch the code** (no git', '| **Before** | ask an AI, or search', '**Split the longest functions** with the byte-identical method',
  '**The whole picture: the dev side beside the deployed side**'];
const masked = l => l.replace(/`[0-9a-f]{8,9}`/g, 'N').replace(/\d[\d,.]*/g, 'N');
const facts = t => [...new Set([...t.matchAll(/`([^`\n]+)`/g)].map(m => m[1]).concat(t.replace(/\]\([^)]*\)/g, ']').match(/§[A-Z][\w-]+|\b\d[\d,.]*\d\b|#\d+/g) || []))];
/** The old passages and what of them is gone. now = the three pages' text in one line. */
function rewritten(before, now, list) {
  const b = before.split('\n'), covered = new Set(), gone = [], notFound = []; let judged = 0;
  for (const [from, to, , dropped] of list) {
    const i = b.findIndex(l => l.includes(from)), j = i < 0 ? -1 : b.findIndex((l, k) => k >= i && l.includes(to)); if (j < 0) { notFound.push(from); continue; }
    const old = b.slice(i, j + 1); old.forEach(l => covered.add(norm(l)));
    for (const f of facts(old.join('\n'))) { judged++; if (!now.includes(f) && !dropped.includes(f)) gone.push(from.slice(0, 40) + ' … : ' + f); }
  }
  return { covered, gone, notFound, judged };
}

const read = p => fs.readFileSync(p, 'utf8');
/** One line, normalised: a cited section becomes a bare "§" however it is written, a heading loses its level and number, a bold step its number. */
const norm = l => l.replace(/\[[^\][]*§\d+(?:\.\d+)?\]\([^)\s]*\)/g, '§').replace(/§\d+(?:\.\d+)?(?![\w.]*\w)/g, '§')
  .replace(/^#+\s+(?:\d+(?:\.\d+)*\.?\s+)?/, '').replace(/^\*\*\d+\. /, '**').replace(/\s+/g, ' ').trim();
const lines = t => t.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n').map(norm).filter(l => /[\p{L}\p{N}]/u.test(l));   // a rule, a fence, a table separator holds no word
const count = a => { const m = new Map(); a.forEach(l => m.set(l, (m.get(l) || 0) + 1)); return m; };

/** R1 */
function split(before, pages) {
  const b = lines(before), per = pages.map(p => count(lines(p))), all = count(pages.flatMap(lines)), flat = pages.map(p => p.replace(/\s+/g, ' ')).join('\n');
  const W = rewritten(before, pages.join('\n').replace(/\s+/g, ' '), REWRITTEN), r = { facts: W.judged, gone: W.gone, notFound: W.notFound, judged: b.length, moved: 0, same: 0, reworded: 0, lost: [], doubled: [], badReword: [] };
  const flatMasked = new Set([...all.keys()].map(masked)); r.recounted = 0;
  for (const [l, n] of count(b)) {
    const now = all.get(l) || 0, rw = REWORDED.find(x => l.includes(norm(x[0])));
    if (now === 0 && rw) { r.reworded += n; if (!flat.includes(rw[1])) r.badReword.push(rw[1]); continue; }
    if (now < n && W.covered.has(l)) { r.reworded += n - now; r.same += now; continue; }
    if (now < n && RECOUNTED.some(x => l.includes(norm(x))) && flatMasked.has(masked(l))) { r.reworded += n - now; r.recounted++; r.same += now; continue; }
    if (now < n) r.lost.push(l); else if (now > n && l.length > 40) r.doubled.push(l);   // a short line (a table heading, a command) may stand on two pages
    const kept = Math.min(now, n); r.same += kept; r.moved += Math.min(kept, (per[1].get(l) || 0) + (per[2].get(l) || 0));
  }
  return r;
}

/** Python-Markdown's toc slug (the default of mkdocs), with its _1, _2 for a repeated heading; plus raw HTML ids. */
function anchors(md) {
  const ids = new Set(); let fence = false;
  for (const raw of md.replace(/^---\n[\s\S]*?\n---\n/, '').split('\n')) {
    if (/^\s*```/.test(raw)) { fence = !fence; continue; } if (fence) continue;
    for (const m of raw.matchAll(/\bid="([^"]+)"/g)) ids.add(m[1]);
    const h = /^#{1,6}\s+(.*?)\s*#*$/.exec(raw); if (!h) continue;
    const base = h[1].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').normalize('NFKD').replace(/[^\x00-\x7f]/g, '').replace(/[^\w\s-]/g, '').trim().toLowerCase().replace(/[-\s]+/g, '-');
    let id = base, n = 0; while (ids.has(id)) id = base + '_' + (++n); ids.add(id);
  }
  return ids;
}
/** R2: pages = { name: text } */
function links(pages) {
  const r = { links: 0, broken: [], anchors: 0, badAnchor: [] };
  for (const [name, text] of Object.entries(pages)) {
    const body = text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
    const hrefs = [...body.matchAll(/\]\(([^)\s]+)\)/g)].map(m => m[1]);
    for (const h of hrefs) {
      if (/^(?:[a-z]+:|\/\/)/i.test(h)) continue;
      const [file, anc] = h.split('#'), target = file || name; r.links++;
      const known = Object.prototype.hasOwnProperty.call(pages, target), p = path.join(DOCS, target);
      if (!known && !fs.existsSync(p)) { r.broken.push(name + ' -> ' + h); continue; }
      if (anc != null) { r.anchors++; if (!anchors(known ? pages[target] : read(p)).has(anc)) r.badAnchor.push(name + ' -> ' + h); }
    }
  }
  return r;
}

let before = ''; try { before = cp.execFileSync('git', ['-C', ROOT, 'show', REF + ':docs/DeveloperGuide.md'], { encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }); } catch (e) { /* said below */ }
const missing = PAGES.filter(p => !fs.existsSync(path.join(DOCS, p)));
if (missing.length) { say('§JASAD_GUIDES_SPLIT missing=' + missing.join(',') + ' verdict=FAIL'); process.exit(1); }
const now = Object.fromEntries(PAGES.map(p => [p, read(path.join(DOCS, p))])), S = split(before, Object.values(now)), K = links(now);
const nav = NEW.every(p => new RegExp('^\\s+- .*: ' + p.replace('.', '\\.') + '\\s*$', 'm').test(read(path.join(ROOT, 'mkdocs.yml'))));
const mp = Object.entries(now).flatMap(([n, t]) => t.split('\n').map((l, i) => [n + ':' + (i + 1), l]).filter(x => /\/home\/|\/tmp\//.test(x[1])));
const oldIds = ['41-code-facts-the-repos-own-vs-code-extension-and-terminal-command', '44-the-code-dictionary-the-code-as-tables-asked-with-query', '45-the-cockpit-which-seat-answers-which-question'];
const oldKept = oldIds.filter(i => anchors(now[PAGES[0]]).has(i)).length;   // published films link to these

S.lost.forEach(l => say('  LOST ' + l.slice(0, 160))); S.doubled.forEach(l => say('  DOUBLED ' + l.slice(0, 160))); S.badReword.forEach(l => say('  REWORDED TEXT NOT FOUND ' + l)); S.gone.forEach(l => say('  FACT GONE ' + l)); S.notFound.forEach(l => say('  REWRITTEN PASSAGE NOT FOUND ' + l));
K.broken.forEach(l => say('  BROKEN LINK ' + l)); K.badAnchor.forEach(l => say('  BROKEN ANCHOR ' + l)); mp.forEach(x => say('  MACHINE PATH ' + x[0]));
REWORDED.forEach(x => say('  reworded: "' + x[0].slice(0, 70) + '" · ' + x[2]));

// red controls, on copies in memory
const dev = now[NEW[0]], moved = before.split('\n').filter(l => l.length > 90 && dev.includes(l))[0] || '\0';
const r1 = split(before, [now[PAGES[0]], dev.replace(moved, ''), now[NEW[1]]]).lost.length > S.lost.length;
const r2 = split(before, [now[PAGES[0]] + '\n' + moved + '\n', dev, now[NEW[1]]]).doubled.length > S.doubled.length;
const r3 = links(Object.assign({}, now, { [NEW[0]]: dev.replace('](JASADTechnicalGuide.md)', '](JASADTechnicalGuideX.md)') })).broken.length > K.broken.length;
const r4 = links(Object.assign({}, now, { [NEW[1]]: now[NEW[1]].replace(/\]\(#[^)]+\)/, '](#no-such-heading)') })).badAnchor.length > K.badAnchor.length;
const oneFact = '§MANIFEST:NONE', r5 = rewritten('start here `' + oneFact + '`\nend here', now[PAGES[0]], [['start here', 'end here', '', []]]).gone.length === 1;
const red = [r1, r2, r3, r4, r5].filter(Boolean).length;
say('§JASAD_GUIDES_SPLIT_RED deleted_paragraph_lost=' + (r1 ? 'Y' : 'N') + ' second_copy_doubled=' + (r2 ? 'Y' : 'N') + ' broken_link_caught=' + (r3 ? 'Y' : 'N') + ' broken_anchor_caught=' + (r4 ? 'Y' : 'N') + ' rewritten_fact_caught=' + (r5 ? 'Y' : 'N'));

const judged = S.judged > 0 && S.moved > 0 && K.links > 0;
const ok = !S.lost.length && !S.doubled.length && !S.badReword.length && !K.broken.length && !K.badAnchor.length && nav && !mp.length && oldKept === 3 && red === 5 && !S.gone.length && !S.notFound.length;
const verdict = !judged ? 'INCONCLUSIVE' : ok ? 'PASS' : 'FAIL';
say(`§JASAD_GUIDES_SPLIT moved_lines=${S.moved} kept_same=${S.same} lost=${S.lost.length} new_pages=${NEW.length} links_checked=${K.links} links_broken=${K.broken.length} anchors_checked=${K.anchors} anchors_broken=${K.badAnchor.length} nav=${nav ? 'Y' : 'N'} machine_paths=${mp.length} before=${REF.slice(0, 9)} judged=${S.judged} reworded=${S.reworded} doubled=${S.doubled.length} old_anchors=${oldKept}/3 recounted=${S.recounted} rewritten_facts=${S.facts} facts_gone=${S.gone.length} red=${red}/5 verdict=${verdict}`);
process.exit(verdict === 'PASS' ? 0 : verdict === 'FAIL' ? 1 : 2);
