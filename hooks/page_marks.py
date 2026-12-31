# SPDX-License-Identifier: MIT
# ⚠ DO NOT REMOVE — SPEC: prompts/JASAD_ROADMAP.md AC. Read the §MARKS line of the build log. Witness: scripts/tests/witness_page_marks.py (W-PAGE-MARKS).
# ISSUE: an old page did not say that it is old, or said it each time in another place and other words.
# WHAT:  hooks/page_marks.yml, a row per page (since / instead / also / why), is shown at the top of that page (overrides/main.html prints page.meta.page_mark). A wrong row stops the build.
# RUN:   python3 hooks/page_marks.py --due [days]     the unmarked pages whose text has not changed for that long (default 90), oldest first
import datetime, html, logging, os, re, subprocess, sys
import yaml
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.dirname(HERE)
log = logging.getLogger('mkdocs.hooks.page_marks')
LANG = re.compile(r'\.(es|fr|de|id|ja|zh|ms)\.md$')
STATE = {'marks': None, 'shown': {}, 'translated': set()}

def load(path=None):
    with open(path or os.path.join(HERE, 'page_marks.yml'), encoding='utf-8') as fh:
        return yaml.safe_load(fh) or {}

def last_change(page, docs):
    r = subprocess.run(['git', '-C', docs, 'log', '-1', '--format=%cs', '--', page], capture_output=True, text=True).stdout.strip()
    return datetime.date.fromisoformat(r) if r else None

def faults(marks, docs, dates=True):
    """Every wrong row, in words. An empty list = the table may be used."""
    out = []; there = lambda p: os.path.isfile(os.path.join(docs, p))
    for page, m in marks.items():
        m = m or {}; bad = lambda t: out.append(page + ': ' + t)
        if not there(page): bad('there is no such page'); continue
        if set(m) - {'since', 'instead', 'also', 'why'}: bad('unknown word ' + ', '.join(sorted(set(m) - {'since', 'instead', 'also', 'why'})))
        if not (m.get('since') or m.get('instead') or m.get('also')): bad('the row says nothing')
        for t in (m.get('instead') or []) + (m.get('also') or []):
            if t == page: bad('names itself')
            elif not there(t): bad('names a page that is not there: ' + t)
        if m.get('since') is not None:
            if not isinstance(m['since'], datetime.date): bad('since is not a date')
            elif dates:
                d = last_change(page, docs)
                if d and m['since'] > d: bad('since %s is later than the last change of its text, %s' % (m['since'], d))
    return out

def title_of(page, docs):
    with open(os.path.join(docs, page), encoding='utf-8') as fh:
        m = re.search(r'^# +(.+)$', fh.read(), re.M)
    return re.sub(r'\s*\{#.*?\}|[*`]', '', m.group(1)).strip() if m else page

def render(m, url_of, docs):
    link = lambda p: '<a href="%s">%s</a>' % (html.escape(url_of(p)), html.escape(title_of(p, docs)))
    lines = []; d = m.get('since')
    if m.get('why'): lines.append(html.escape(m['why']))
    if m.get('instead'): lines.append('<strong>Read this instead:</strong> ' + ' · '.join(map(link, m['instead'])))
    if m.get('also'): lines.append('<strong>Read this also:</strong> ' + ' · '.join(map(link, m['also'])))
    head = 'No longer watched since %d %s' % (d.day, d.strftime('%B %Y')) if d else ('Read this instead' if m.get('instead') else 'Read this also')
    if not d: lines = [l.replace('<strong>%s:</strong> ' % head, '', 1) for l in lines]
    return '<div class="admonition %s page-mark"><p class="admonition-title">%s</p>%s</div>' % ('warning' if d or m.get('instead') else 'info', head, ''.join('<p>%s</p>' % l for l in lines))

def on_config(config):
    if STATE['marks'] is None:
        marks = load(); bad = faults(marks, config['docs_dir'])
        if bad:
            from mkdocs.exceptions import PluginError
            raise PluginError('§MARKS verdict=FAIL ' + ' | '.join(bad))
        STATE['marks'] = marks
    return config

def on_page_context(context, page, config, nav):
    src = LANG.sub('.md', page.file.src_uri); m = STATE['marks'].get(src)
    if m:
        from mkdocs.utils import get_relative_url
        files = {}   # by the English name: a translated page (USER_GUIDE.fr.md) stands in for the English one in its language's site
        for f in sorted(STATE['files'], key=lambda f: bool(LANG.search(f.src_uri))): files[LANG.sub('.md', f.src_uri)] = f
        page.meta['page_mark'] = render(m, lambda p: get_relative_url(files[p].url, page.url), config['docs_dir'])
        lang = config.theme.get('language') or 'en'; STATE['shown'].setdefault(lang, set()).add(src)
        if src != page.file.src_uri: STATE['translated'].add(page.file.src_uri)
    return context

def on_nav(nav, config, files):
    STATE['files'] = list(files); return nav

def on_post_build(config):
    lang = config.theme.get('language') or 'en'; n = len(STATE['shown'].get(lang, ()))
    left = sorted(set(STATE['marks']) - STATE['shown'].get(lang, set()))
    log.info('§MARKS build=%s rows=%d shown=%d not_shown=%s english_mark_on_translated=%s' % (lang, len(STATE['marks']), n, ','.join(left) or 'none', ','.join(sorted(STATE['translated'])) or 'none'))

if __name__ == '__main__':
    if '--due' not in sys.argv: sys.exit('usage: page_marks.py --due [days]')
    i = sys.argv.index('--due'); days = int(sys.argv[i + 1]) if len(sys.argv) > i + 1 else 90
    docs = os.path.join(REPO, 'docs'); marks = load(); rows = []; n = 0
    for r, dirs, fs in os.walk(docs):
        dirs[:] = [d for d in dirs if d not in ('archive', 'internal')]
        for f in fs:
            p = os.path.relpath(os.path.join(r, f), docs)
            if f.endswith('.md') and not LANG.search(f):
                n += 1; d = last_change(p, docs)
                if p not in marks and d and (datetime.date.today() - d).days > days: rows.append((d, p))
    for d, p in sorted(rows): print(d, p)
    print('§MARKS_DUE pages=%d marked=%d due=%d days=%d' % (n, len(marks), len(rows), days))
