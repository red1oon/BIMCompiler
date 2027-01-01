// SPDX-License-Identifier: MIT
//
// # ⚠ DO NOT REMOVE — SCOPE: bim-compiler prompts/JASAD_ROADMAP.md H6. Read the log after every run.
// ISSUE: the course book's layout and print rules must be judged on the BUILT page, and building the whole site (every page, seven languages) to judge one page takes many minutes.
// WHAT:  a small mkdocs site holding only the book (docs/JASADCourse.md + docs/img/jasad_course), the Developer Guide (the book links to it), the site's own stylesheet, and the same theme
//        and markdown extensions as mkdocs.yml. The published build (scripts/safe_gh_deploy.sh step 2b) builds the full site and prints the same page; this is the stand-in the witness and the lead's look use.
// USE:   node scripts/jasad_course/mini_site.js <out dir>      -> <out dir>/site/JASADCourse/index.html, and prints the folder
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process');
const REPO = path.join(__dirname, '..', '..');
/** book: another course's page, the folders of docs/ its pictures lie in, and the pages it links to. */
function build(outDir, pageFile, book) {
  const B = Object.assign({ name: 'JASADCourse', folders: ['img/jasad_course'], pages: ['DeveloperGuide.md'] }, book || {});
  const docs = path.join(outDir, 'docs'), site = path.join(outDir, 'site');
  fs.rmSync(outDir, { recursive: true, force: true }); fs.mkdirSync(path.join(docs, 'stylesheets'), { recursive: true });
  fs.copyFileSync(pageFile || path.join(REPO, 'docs', B.name + '.md'), path.join(docs, B.name + '.md'));
  for (const d of B.folders) fs.cpSync(path.join(REPO, 'docs', d), path.join(docs, d), { recursive: true });
  for (const f of B.pages) fs.copyFileSync(path.join(REPO, 'docs', f), path.join(docs, f));
  fs.copyFileSync(path.join(REPO, 'docs', 'stylesheets', 'custom.css'), path.join(docs, 'stylesheets', 'custom.css'));
  fs.writeFileSync(path.join(outDir, 'mkdocs.yml'), [
    'site_name: BIM Intent Compiler', 'site_url: https://red1oon.github.io/BIMCompiler/', 'theme:', '  name: material', '  palette:', '    - scheme: default', '      primary: blue grey', '      accent: orange',
    'docs_dir: docs', 'markdown_extensions:', '  - tables', '  - footnotes', '  - admonition', '  - attr_list', '  - md_in_html', '  - pymdownx.details', '  - toc:', '      permalink: true',
    'extra_css:', '  - stylesheets/custom.css', 'nav:', ...[B.name + '.md', ...B.pages].map(f => '  - ' + f), ''].join('\n'));
  const r = cp.spawnSync('mkdocs', ['build', '-q', '-f', path.join(outDir, 'mkdocs.yml'), '-d', site], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('mkdocs build failed: ' + (r.stderr || r.stdout).slice(0, 400));
  return site;
}
module.exports = { build };
if (require.main === module) { const out = path.resolve(process.argv[2] || 'jasad-mini'); console.log(build(out)); }
