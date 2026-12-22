#!/usr/bin/env node
// # ⚠ DO NOT REMOVE — SPEC (W-DOC-XREF). Scope: the five developer pages below, their nav lines, and nothing else. Read the log after every run: the exit
//   code is not evidence.
// ISSUE THIS PROVES OR DISPROVES: "a reference between the developer guides points at nothing, or at the wrong section". On 2026-12-22 the Developer
//   Guide's §4 was split into the two JASAD guides and the section numbers moved; a link checker sees a broken #anchor, never a wrong "§4.4" in the text.
// JUDGED, by reading the headings of each page (never by a list kept here):
//   R1 links: every relative markdown link or image, and every raw HTML href / src, reaches a file that exists; every #anchor reaches a heading or an id.
//      mkdocs serves X.md at X/, so a raw HTML path is resolved from docs/X/ (it needs ../), a markdown link from docs/. A page's own print file
//      (<page>.pdf, made at deploy) is accepted by name. An http(s) link is counted, not opened.
//   R2 sections: every "§N" / "§N.N" (and "section N" right after a guide's name) names a numbered heading of the guide it speaks of: the guide named in
//      its own link text; else the page its link goes to; else the guide named in front of it, carried over a list ("Developer Guide §3, §4.2"); else its own page. A link whose text says §N must
//      also land on heading N. A number after another file's name (`x.md` §8) speaks of that file: counted as foreign, not judged.
//   R3 verbs: every `code-facts <verb>` (also `cf <verb>`) in code is a verb the tool's own `help` prints, run from --ootb <dir>. No such checkout, or a
//      help that lists nothing: verbs=NOT_JUDGED, and the verdict is INCONCLUSIVE, never PASS.
//   R4 nav: every one of the pages stands in mkdocs.yml's nav.
// RED CONTROL (every run, on copies in a temp folder): a wrong section number, a wrong anchor, a link to another section than its text says, a raw path
//   without ../, a verb that does not exist: each must be reported, at its line. One missed = FAIL.
// INCONCLUSIVE: a page is missing, no link or no section was judged, or R3 was not judged.
// RUN: node scripts/code_arch/doc_xref.js --ootb <bim-ootb checkout> [--docs <dir>] | tee logs/doc_xref.log       exit 0 PASS · 1 FAIL · 2 INCONCLUSIVE
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const ROOT = path.resolve(__dirname, '..', '..'), arg = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const DOCS = path.resolve(arg('--docs') || path.join(ROOT, 'docs')), OOTB = arg('--ootb') && path.resolve(arg('--ootb')), say = l => console.log(l);
const DEV = 'DeveloperGuide.md', JDEV = 'JASADDeveloperGuide.md', JTEC = 'JASADTechnicalGuide.md';
const PAGES = [DEV, JDEV, JTEC, 'JASADQuickStart.md', 'JASADCourse.md'];
const NAMED = [[/JASAD Developer Guide/, JDEV], [/(?:JASAD )?Technical Guide/, JTEC], [/Developer Guide/, DEV]];   // the longest name first

const blank = s => s.replace(/[^\n]/g, ' ');   // same length, same lines: a position stays a position
const lineAt = (t, i) => t.slice(0, i).split('\n').length;
const noFront = t => t.replace(/^---\n[\s\S]*?\n---\n/, blank);
const noFence = t => t.replace(/^[ \t]*```[\s\S]*?^[ \t]*```[ \t]*$/gm, blank).replace(/<pre[\s\S]*?<\/pre>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, blank);
const prose = t => noFence(noFront(t)).replace(/`[^`\n]*`/g, blank).replace(/<code>[\s\S]*?<\/code>/g, blank);

/** A page's headings: ids (python-markdown's slug, an {#id}, any raw id) and the section numbers, each with its id. */
const memo = new Map();
function heads(text) {
  if (memo.has(text)) return memo.get(text);
  const ids = new Set(), nums = new Map(), body = noFence(noFront(text));
  for (const m of body.matchAll(/\bid="([^"]+)"/g)) ids.add(m[1]);
  for (const m of body.matchAll(/^#{1,6}[ \t]+(.+?)[ \t]*#*[ \t]*$/gm)) {
    const own = /\{[^}]*#([\w-]+)[^}]*\}\s*$/.exec(m[1]), title = m[1].replace(/\s*\{[^}]*\}\s*$/, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1');
    const base = title.normalize('NFKD').replace(/[^\x00-\x7f]/g, '').replace(/[^\w\s-]/g, '').trim().toLowerCase().replace(/[-\s]+/g, '-');
    let id = own ? own[1] : base, n = 0; if (!own) while (ids.has(id)) id = base + '_' + (++n);
    ids.add(id);
    const num = /^(\d+(?:\.\d+)*)\.?\s/.exec(title); if (num) nums.set(num[1], id);
  }
  const r = { ids, nums }; memo.set(text, r); return r;
}

/** Judge one set of pages. pages = { name: text }; verbs = Set or null. -> { links, sections, verbs … , rows: [{ at, ref, why }] } */
function judge(pages, docs, verbs) {
  const r = { links: 0, links_ok: 0, sections: 0, sections_ok: 0, verbs: 0, verbs_ok: 0, external: 0, foreign: 0, rows: [] };
  const textOf = f => pages[f] != null ? pages[f] : fs.readFileSync(path.join(docs, f), 'utf8');
  const bad = (page, text, i, ref, why) => r.rows.push({ at: page + ':' + lineAt(text, i), ref, why });
  for (const [page, text] of Object.entries(pages)) {
    const p = prose(text), spans = [];
    // R1
    const link = (i, href, raw) => {
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) { r.external++; return null; }
      r.links++;
      const [file, anc] = href.split('#'), rel = !file ? page : raw ? path.posix.normalize(path.posix.join(page.replace(/\.md$/, ''), file)) : path.posix.normalize(file);
      const full = path.join(docs, rel), served = raw && !fs.existsSync(full) ? rel.replace(/\/$/, '') + '.md' : rel;   // a raw ../Page/ is the page Page.md
      if (pages[served] == null && !fs.existsSync(path.join(docs, served)) && rel !== page.replace(/\.md$/, '.pdf')) { bad(page, text, i, href, 'no such file: docs/' + rel); return null; }
      if (anc && /\.md$/.test(served) && !heads(textOf(served)).ids.has(anc)) { bad(page, text, i, href, 'no heading or id "' + anc + '" in ' + served); return null; }
      r.links_ok++; return { file: served, anc: anc || null };
    };
    for (const m of p.matchAll(/\[((?:[^\[\]]|\[[^\]]*\])*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) { const to = link(m.index, m[2], false); spans.push({ a: m.index, b: m.index + m[0].length, text: m[1], to }); }
    for (const m of p.matchAll(/\b(?:href|src)="([^"]+)"/g)) link(m.index, m[1], true);
    // R2: the text as a reader sees it, links flattened to their words, each character keeping its place in the page
    let flat = '', pos = []; const put = (a, b) => { for (let i = a; i < b; i++) { flat += p[i] === '\n' ? ' ' : p[i]; pos.push(i); } };
    let last = 0; for (const s of spans) { put(last, s.a); const a = p.indexOf('[', s.a) + 1; put(a, a + s.text.length); last = s.b; } put(last, p.length);
    for (const m of flat.matchAll(/§\s?(\d+(?:\.\d+)*)(?![\w])|(?<=Guide )section (\d+(?:\.\d+)*)/g)) {
      const num = m[1] || m[2], at = pos[m.index], s = spans.find(x => at >= x.a && at < x.b);
      // what stands in front: a guide's name, then only a list of other § between it and this one
      const before = flat.slice(Math.max(0, m.index - 160), m.index), list = /((?:JASAD )?(?:Developer|Technical) Guide),?\s+((?:§\s?\d+(?:\.\d+)*\s*(?:,|and|to|–|-|·)?\s*(?:and\s+)?)*)$/.exec(before);
      const inLink = s && NAMED.find(x => x[0].test(s.text)), carried = list && NAMED.find(x => x[0].test(list[1])), own = s && s.to && PAGES.includes(s.to.file) ? s.to.file : null;
      const named = inLink ? inLink[1] : own ? null : carried && carried[1];
      if (!named && !own && /\.(?:md|js|html)`?\s*$/.test(text.slice(Math.max(0, at - 90), at))) { r.foreign++; continue; }
      const guide = named || own || page; r.sections++;
      const id = heads(textOf(guide)).nums.get(num), ref = (guide === page ? '' : guide.replace('.md', '') + ' ') + '§' + num;
      if (!id) { bad(page, text, at, ref, 'no section ' + num + ' in ' + guide); continue; }
      if (s && s.to && s.to.anc && (s.to.file !== guide || s.to.anc !== id)) { bad(page, text, at, ref, 'its link goes to ' + s.to.file + '#' + s.to.anc + ', not to section ' + num + ' of ' + guide); continue; }
      r.sections_ok++;
    }
    // R3: only inside code (a span, a fence, a <pre> / <code>): in a sentence "code-facts" is a name
    if (verbs) for (const c of text.matchAll(/```[\s\S]*?```|`[^`\n]+`|<pre[\s\S]*?<\/pre>|<code>[\s\S]*?<\/code>/g))
      for (const m of c[0].matchAll(/(?:^|[\s`>(;|&])(?:(?:node )?(?:devtools\/code-facts\/)?code-facts(?:\.js)?|cf)[ \t]+([a-z][\w-]*)/g)) {
        if (/^<pre class="lab-ref"/.test(c[0]) && !/(?:^|\n|e\.g\. |>)$/.test(c[0].slice(0, m.index + (/^[\s`>(;|&]/.test(m[0]) ? 1 : 0)))) continue;   // the tool's printed help holds sentences too
        if (/mcp (?:add|remove)\s*$/.test(c[0].slice(0, m.index + 1))) continue;   // the facts server's name in another program's command
        r.verbs++; if (verbs.has(m[1])) r.verbs_ok++; else bad(page, text, c.index + m.index, 'code-facts ' + m[1], 'not a verb of the tool\'s help');
      }
  }
  return r;
}

function helpVerbs(root) {
  const f = root && path.join(root, 'devtools', 'code-facts', 'code-facts.js'); if (!f || !fs.existsSync(f)) return null;
  const o = cp.spawnSync(process.execPath, [f, 'help'], { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26 });
  const v = [...String(o.stdout).matchAll(/^ {2}([a-z]+) {2,}/gm)].map(m => m[1]);
  return v.length ? new Set(v.concat('help')) : null;
}

const missing = PAGES.filter(f => !fs.existsSync(path.join(DOCS, f)));
if (missing.length) { say('§DOC_XREF_W files=' + (PAGES.length - missing.length) + ' links=0 links_ok=0 sections=0 sections_ok=0 verbs=0 verbs_ok=0 broken=0 verdict=INCONCLUSIVE (no ' + missing.join(', ') + ')'); process.exit(2); }
const pages = Object.fromEntries(PAGES.map(f => [f, fs.readFileSync(path.join(DOCS, f), 'utf8')])), verbs = helpVerbs(OOTB), R = judge(pages, DOCS, verbs);
const yml = path.join(DOCS, '..', 'mkdocs.yml'), nav = fs.existsSync(yml) ? fs.readFileSync(yml, 'utf8').replace(/^[\s\S]*?^nav:/m, '') : '';
for (const f of PAGES) if (!new RegExp(':\\s+' + f.replace('.', '\\.') + '\\s*$', 'm').test(nav)) R.rows.push({ at: 'mkdocs.yml', ref: f, why: 'not in the nav' });
R.rows.forEach(x => say('  BROKEN ' + x.at + '  ' + x.ref + '  ' + x.why));
say('  headings read: ' + PAGES.map(f => f + ' ' + heads(pages[f]).ids.size + ' ids, ' + heads(pages[f]).nums.size + ' numbered').join(' · '));
say('  not judged: ' + R.external + ' http(s) links, ' + R.foreign + ' section numbers of other files' + (verbs ? '' : ' · VERBS NOT JUDGED (no tool help' + (OOTB ? ' at ' + OOTB : ': pass --ootb <bim-ootb checkout>') + ')'));

// the red control: planted lines at the end of copies in a temp folder, read back from there
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'doc_xref_')), PLANT = [
  ['a wrong section number', DEV, 'See JASAD Developer Guide §99.9 for it.', 'no section 99.9'],
  ['a wrong anchor', JTEC, 'See [the parts](#1-no-such-heading).', 'no heading or id'],
  ['a link to another section than its text', JTEC, 'See [§2](#1-the-parts).', 'its link goes to'],
  ['a raw path without ../', JDEV, '<img src="figs/x0/01_editor.png">', 'no such file'],
  ['a verb that does not exist', JDEV, 'Type `code-facts nosuchverb x`.', 'not a verb']
].filter(p => verbs || !/verb/.test(p[0]));
let caught = 0;
try {
  for (const [what, f, line, why] of PLANT) {
    const file = path.join(tmp, f); fs.writeFileSync(file, pages[f].replace(/\n*$/, '\n\n') + line + '\n');
    const text = fs.readFileSync(file, 'utf8'), at = f + ':' + (text.split('\n').length - 1), seen = judge(Object.assign({}, pages, { [f]: text }), DOCS, verbs).rows.some(x => x.at === at && x.why.includes(why));
    if (seen) caught++; say('  red: ' + what + ' planted at ' + at + ': ' + (seen ? 'reported' : 'MISSED'));
  }
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
say('§DOC_XREF_RED planted=' + PLANT.length + ' caught=' + caught);

const fail = R.rows.length || caught !== PLANT.length, verdict = fail ? 'FAIL' : !R.links || !R.sections || !verbs || !R.verbs ? 'INCONCLUSIVE' : 'PASS';
say(`§DOC_XREF_W files=${PAGES.length} links=${R.links} links_ok=${R.links_ok} sections=${R.sections} sections_ok=${R.sections_ok} verbs=${verbs ? R.verbs : 'NOT_JUDGED'} verbs_ok=${verbs ? R.verbs_ok : 'NOT_JUDGED'} broken=${R.rows.length} verdict=${verdict}`);
process.exit(verdict === 'PASS' ? 0 : verdict === 'FAIL' ? 1 : 2);
