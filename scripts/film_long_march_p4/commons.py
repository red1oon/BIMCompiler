#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART IV (prompts/FILM_REVIT_LONG_MARCH.md PART IV STORYBOARD v1, "Opening still"): the two stills, checked by the
# Wikimedia Commons API AT BUILD: licence must be the one recorded in the film file (CC BY 4.0) with its attribution line ("Kremlin.ru"); the file's sha1 must equal
# the API's; author, date, size, description, licence URL logged (§COMMONS -> logs/commons.log). A check that fails prints §COMMONS_REFUSE and exits 1 (the film
# is not built on it). The photos stay out of git (this script fetches them by their Commons URL). Read the log.
# usage: python3 -I commons.py <cache dir> > logs/commons.log
import sys, os, json, re, html, hashlib, urllib.request, urllib.parse, datetime
CACHE = sys.argv[1]; os.makedirs(CACHE, exist_ok=True)
UA = {'User-Agent': 'BIMCompilerFilmBuilder/1.0 (https://github.com/red1oon/BIMCompiler; local build script)'}
FILES = [('File:Xi Jinping and Putin inspected the PLA troops-20260520.jpg', 'parade_review_20260520.jpg', 'CC BY 4.0', 'Kremlin.ru'),
         ('File:Chinese UN Peacekeepers at the 2025 China Victory Day Parade.jpg', 'parade_ranks_20250903.jpg', 'CC BY 4.0', 'Kremlin.ru')]
ok = True
for title, local, want_lic, want_attr in FILES:
    u = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|size|sha1|extmetadata&titles=' + urllib.parse.quote(title)
    d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60))
    p = next(iter(d['query']['pages'].values())); ii = p['imageinfo'][0]; em = ii.get('extmetadata', {})
    g = lambda k: re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', '', str(em.get(k, {}).get('value', ''))))).strip()
    lic, cr = g('LicenseShortName'), g('Copyrighted')
    path = os.path.join(CACHE, local)
    if not os.path.exists(path) or hashlib.sha1(open(path, 'rb').read()).hexdigest() != ii['sha1']:
        url = ii['url'].split('?')[0]; open(path, 'wb').write(urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120).read())
    sha = hashlib.sha1(open(path, 'rb').read()).hexdigest()
    attr = g('Attribution'); good = lic == want_lic and attr == want_attr and sha == ii['sha1']
    ok &= good
    print(f'§COMMONS file="{title}" url=https://commons.wikimedia.org/wiki/{urllib.parse.quote(title.replace(" ", "_"))} size={ii["width"]}x{ii["height"]} sha1={sha} api_sha1={ii["sha1"]} '
          f'licence="{lic}" licence_url="{g("LicenseUrl")}" attribution="{g("Attribution")}" usage="{g("UsageTerms")}" artist="{g("Artist")}" credit="{g("Credit")[:120]}" date="{g("DateTimeOriginal")[:40]}" desc="{g("ImageDescription")[:160]}" '
          f'(Commons API {datetime.date.today().isoformat()}) local={path}')
    if not good: print(f'§COMMONS_REFUSE {title}: licence={lic!r} (want {want_lic!r}) attribution={attr!r} (want {want_attr!r}) sha1 match={sha == ii["sha1"]}')
print('§COMMONS_VERDICT ' + ('PASS' if ok else 'FAIL'))
sys.exit(0 if ok else 1)
