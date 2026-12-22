#!/usr/bin/env node
// # ⚠ DO NOT REMOVE — SPEC (W-DOC-XREF). Scope: the five developer pages below and their nav lines; with --site, every published page of docs/ (the SITE MODE block
//   below). Read the log after every run: the exit code is not evidence.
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
// SITE MODE (--site), W-DOC-SITE. ISSUE: "a page of the public site links to a page, a heading or a picture that is not there", or is reachable from no menu.
//   Pages = every docs/**/*.md and *.html that mkdocs.yml does not exclude (exclude_docs), language copies included; the nav gives in_nav, the rest are
//   orphans, listed (a page on mkdocs.yml's own not_in_nav list is marked so, a language copy counts with its English page). Judged: markdown links, reference
//   links, raw href / src (outside <script>), and our own absolute https links to this site. A link is resolved as mkdocs does (a source file beside the page),
//   else as the browser does from the address the page is served at. A target that is excluded from the build is broken: the file is there, the page is not.
//   A language copy is served at /<lang>/, where no picture is copied: a raw picture path that is right on the English page is a 404 there. In a translated page it is
//   broken; in the English page shown in its place it is counted apart (§DOC_SITE_LANG): the build mends it (hooks/i18n_pages.py rule 4, prompts/DOCS_I18N.md §6h).
//   Red control: a dead link, a dead #anchor, a dead picture, a link into an excluded folder, planted in temp copies. INCONCLUSIVE: no page or no link judged.
// RUN: node scripts/code_arch/doc_xref.js --site | tee logs/doc_site.log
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

/** SITE MODE: see the header. */
function site() {
  const yml = fs.readFileSync(path.join(DOCS, '..', 'mkdocs.yml'), 'utf8'), HOME = (/^site_url:\s*(\S+)/m.exec(yml) || [])[1] || '\0';
  const list = k => ((new RegExp('^' + k + ': \\|\\n((?:[ \\t]+.*\\n)+)', 'm').exec(yml) || [])[1] || '').split('\n').map(x => x.trim()).filter(Boolean);
  const EXCL = list('exclude_docs'), OFF = list('not_in_nav'), LANGS = [...yml.matchAll(/^\s+- locale: (\w+)/gm)].map(m => m[1]).filter(l => l !== 'en');
  const excluded = f => EXCL.some(e => e.endsWith('/') ? f.startsWith(e) : f === e) || /(^|\/)\./.test(f);
  const all = []; (function walk(d) { for (const e of fs.readdirSync(path.join(DOCS, d), { withFileTypes: true })) { const f = path.posix.join(d, e.name); if (excluded(f + (e.isDirectory() ? '/' : ''))) continue; let st; try { st = fs.statSync(path.join(DOCS, f)); } catch (x) { continue; } if (st.isDirectory()) walk(f); else all.push(f); } })('');
  const have = new Set(all), nav = new Set([...yml.replace(/^[\s\S]*?^nav:/m, '').split(/^plugins:/m)[0].matchAll(/:\s+(\S+\.(?:md|html))\s*$/gm)].map(m => m[1]));
  const names = all.filter(f => /\.(md|html)$/.test(f)), langOf = f => (new RegExp('\\.(' + LANGS.join('|') + ')\\.md$').exec(f) || [])[1], english = f => langOf(f) ? f.replace(/\.\w+\.md$/, '.md') : f;
  const texts = Object.fromEntries(names.map(f => [f, fs.readFileSync(path.join(DOCS, f), 'utf8')]));
  const htmlIds = t => new Set([...t.matchAll(/\b(?:id|name)=["']([^"']+)["']/g)].map(m => m[1])), idsOf = (f, T) => /\.md$/.test(f) ? heads(T[f]).ids : htmlIds(T[f]);
  /** The address a source file is served at, and back: '' -> index.md, 'X/' -> X.md, a file as it is; under /<lang>/ only pages exist. */
  const servedAt = f => { const l = langOf(f), e = english(f); return (l ? l + '/' : '') + (/\.md$/.test(e) ? e.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '/') : e); };
  const source = u => {
    const m = new RegExp('^(' + LANGS.join('|') + ')/(.*)$').exec(u), lang = m && m[1], rest = m ? m[2] : u, base = rest.replace(/\/(?:index\.html)?$/, '').replace(/^index\.html$/, '');
    if (rest === '' || rest === 'index.html' || !/\.\w+$/.test(base) || /\/$/.test(rest)) for (const c of base ? [base + '.md', base + '/index.md', base + '/index.html'] : ['index.md']) if (have.has(c)) { const tr = lang && c.replace(/\.md$/, '.' + lang + '.md'); return tr && have.has(tr) ? tr : c; }
    return !lang && have.has(rest) ? rest : null;
  };
  const isPrint = u => /^[^/]+\.pdf$/.test(u) && /window\.print\(\)/.test(texts[u.replace(/pdf$/, 'md')] || '');   // safe_gh_deploy.sh step 2b makes it at deploy
  function look(T, only) {
    const r = { links: 0, links_ok: 0, images: 0, images_ok: 0, external: 0, own: 0, rows: [], lang: new Map() };
    for (const f of only || Object.keys(T)) {
      const md = /\.md$/.test(f), text = T[f], p = md ? prose(text) : text.replace(/<!--[\s\S]*?-->|<script(?![^>]*\bsrc=)[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<(pre|code)\b[\s\S]*?<\/\1>/g, blank), at = servedAt(f), dir = at.replace(/[^/]*$/, '');
      const one = (i, href, image, raw) => {
        href = href.replace(/&amp;/g, '&').replace(/^<|>$/g, ''); if (href.startsWith(HOME) || href + '/' === HOME) { r.own++; href = '/' + href.slice(HOME.length); }
        else if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)) { r.external++; return; }
        if (!raw && /[{}$]/.test(href) || raw && /\$\{|\{\{/.test(href)) return;   // a template's text, not a link
        r[image ? 'images' : 'links']++; const bad = why => r.rows.push({ at: f + ':' + lineAt(text, i), ref: href, why });
        let [u, anc] = href.split('#'); u = u.split('?')[0]; try { u = decodeURI(u); } catch (e) { /* as written */ }
        const abs = u.startsWith('/'), beside = !raw && !abs && u && path.posix.normalize(path.posix.join(path.posix.dirname(f), u)), url = abs ? u.slice(1) : path.posix.normalize(path.posix.join(dir || '.', u)).replace(/^\.\/?$/, '');
        let t = !u ? f : beside && have.has(beside) ? beside : source(url); if (!t && isPrint(url)) { r[image ? 'images_ok' : 'links_ok']++; return; }
        if (t && beside === t && langOf(f) && have.has(t.replace(/\.md$/, '.' + langOf(f) + '.md'))) t = t.replace(/\.md$/, '.' + langOf(f) + '.md');   // the plugin sends the reader to the same language
        if (!t) { const near = [beside, url, url.replace(/\/$/, '') + '.md'].find(x => x && excluded(x) && fs.existsSync(path.join(DOCS, x)));
          bad(near ? 'excluded from the site (mkdocs.yml exclude_docs): docs/' + near : /^\.\./.test(url) ? 'leaves the site: ' + url : 'nothing at ' + (url || '/')); return; }
        if (anc && T[t] != null && !/^(?:fn|fnref):|^__/.test(anc) && !idsOf(t, T).has(decodeURIComponent(anc))) { bad('no heading or id "' + anc + '" in ' + t); return; }
        r[image ? 'images_ok' : 'links_ok']++;
        if (raw && md && !langOf(f) && !abs && u && !/\.md$/.test(t) && !source(LANGS[0] + '/' + url)) r.lang.set(f, (r.lang.get(f) || 0) + 1);
      };
      if (md) {
        for (const m of p.matchAll(/(!?)\[((?:[^\[\]]|\[[^\]]*\](?:\([^)]*\))?)*)\]\((<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\)/g)) { one(m.index, m[3], !!m[1], false); for (const n of m[2].matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g)) one(m.index, n[1], true, false); }
        for (const m of p.matchAll(/^\[(?!\^)[^\]]+\]:[ \t]*(\S+)/gm)) one(m.index, m[1], false, false);
      }
      for (const m of p.matchAll(/<(\w+)\b[^>]*?\s(href|src|data|poster)=["']([^"']+)["']/g)) if (m[2] !== 'data' || m[1] === 'object') one(m.index, m[3], m[1] === 'img' || m[1] === 'image', true);
    }
    return r;
  }
  const R = look(texts), orphan = names.filter(f => !nav.has(english(f))), pagesOf = names.length;
  for (const f of nav) if (!have.has(f)) R.rows.push({ at: 'mkdocs.yml', ref: f, why: 'the nav names a page that is not there' });
  R.rows.forEach(x => say('  BROKEN ' + x.at + '  ' + x.ref + '  ' + x.why));
  const inbound = f => names.some(g => g !== f && english(g) !== english(f) && texts[g].includes(path.posix.basename(f).replace(/\.(md|html)$/, '')));
  orphan.forEach(f => say('  ORPHAN ' + f + (OFF.includes(f) ? '  (on purpose: not_in_nav)' : '') + (inbound(f) ? '  (another page names it)' : '  (NO page names it)')));
  const langRaw = [...R.lang.values()].reduce((a, b) => a + b, 0);
  R.lang.forEach((n, f) => say('  LANG ' + f + ': ' + n + ' raw picture or file path(s), rewritten in the copy under each /<lang>/'));
  say('  not judged: ' + R.external + ' http(s) links to other sites; links to our own site by full address, judged: ' + R.own);
  const PLANT = [['a dead link', 'index.md', 'See [x](NoSuchPage.md).', 'nothing at'], ['a dead anchor', 'index.md', 'See [x](DeveloperGuide.md#no-such-heading).', 'no heading or id'],
    ['a dead picture', 'DeveloperGuide.md', '<img src="../figs/none.png">', 'nothing at'], ['a link into an excluded folder', 'index.md', 'See [x](archive/DEVELOPER_GUIDE.md).', 'excluded from the site']];
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'doc_site_')); let caught = 0;
  try { for (const [what, f, l, why] of PLANT) {
    const file = path.join(tmp, f); fs.writeFileSync(file, texts[f].replace(/\n*$/, '\n\n') + l + '\n'); const text = fs.readFileSync(file, 'utf8'), at = f + ':' + (text.split('\n').length - 1);
    const seen = look(Object.assign({}, texts, { [f]: text }), [f]).rows.some(x => x.at === at && x.why.includes(why)); if (seen) caught++; say('  red: ' + what + ' planted at ' + at + ': ' + (seen ? 'reported' : 'MISSED'));
  } } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  say('§DOC_SITE_RED planted=' + PLANT.length + ' caught=' + caught);
  say('§DOC_SITE_LANG languages=' + LANGS.length + ' english_pages_with_raw_paths=' + R.lang.size + ' raw_paths=' + langRaw + ' (mended at build by hooks/i18n_pages.py rule 4; the built site is judged by W-DOCS-I18N I12)');
  const verdict = R.rows.length || caught !== PLANT.length ? 'FAIL' : !pagesOf || !R.links ? 'INCONCLUSIVE' : 'PASS';
  say(`§DOC_SITE_W pages=${pagesOf} in_nav=${pagesOf - orphan.length} orphan=${orphan.length} orphan_on_purpose=${orphan.filter(f => OFF.includes(f)).length} links=${R.links} links_ok=${R.links_ok} images=${R.images} images_ok=${R.images_ok} broken=${R.rows.length} verdict=${verdict}`);
  process.exit(verdict === 'PASS' ? 0 : verdict === 'FAIL' ? 1 : 2);
}
if (process.argv.includes('--site')) site();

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
