#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART III (prompts/FILM_REVIT_LONG_MARCH.md PART III STORYBOARD v1, opening): the battle still at the Great Wall, checked
# by the Wikimedia Commons API AT BUILD: licence must be "Public domain" or "CC0" and Copyrighted False; the file's sha1 must equal the API's; author, date, size,
# description logged (§COMMONS -> logs/commons.log). A check that fails prints §COMMONS_REFUSE and exits 1 (the film is not built on it). Read the log.
# usage: python3 -I commons.py <cache dir> > logs/commons.log
import sys, os, json, re, html, hashlib, urllib.request, urllib.parse, datetime
CACHE = sys.argv[1]; os.makedirs(CACHE, exist_ok=True)
UA = {'User-Agent': 'film-builder/1.0 (local build script)'}
FILES = [('File:Battle of Chajianling, Great Wall, Laiyuan, Hebei, autumn 1937.jpg', 'greatwall_chajianling_1937.jpg')]
ok = True
for title, local in FILES:
    u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|size|sha1|extmetadata&titles=' + urllib.parse.quote(title)
    d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60))
    p = next(iter(d['query']['pages'].values())); ii = p['imageinfo'][0]; em = ii.get('extmetadata', {})
    g = lambda k: re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', '', str(em.get(k, {}).get('value', ''))))).strip()
    lic, cr = g('LicenseShortName'), g('Copyrighted')
    path = os.path.join(CACHE, local)
    if not os.path.exists(path) or hashlib.sha1(open(path, 'rb').read()).hexdigest() != ii['sha1']:
        url = ii['url'].split('?')[0]; open(path, 'wb').write(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120).read())
    sha = hashlib.sha1(open(path, 'rb').read()).hexdigest()
    good = lic in ('Public domain', 'CC0') and cr.lower() == 'false' and sha == ii['sha1']
    ok &= good
    print(f'§COMMONS file="{title}" url=https://commons.wikimedia.org/wiki/{urllib.parse.quote(title.replace(" ", "_"))} size={ii["width"]}x{ii["height"]} sha1={sha} api_sha1={ii["sha1"]} '
          f'licence="{lic}" copyrighted={cr} usage="{g("UsageTerms")}" artist="{g("Artist")}" date="{g("DateTimeOriginal")[:40]}" desc="{g("ImageDescription")[:160]}" '
          f'(Commons API {datetime.date.today().isoformat()}) local={path}')
    if not good: print(f'§COMMONS_REFUSE {title}: licence={lic!r} copyrighted={cr!r} sha1 match={sha == ii["sha1"]}')
print('§COMMONS_VERDICT ' + ('PASS' if ok else 'FAIL'))
sys.exit(0 if ok else 1)
