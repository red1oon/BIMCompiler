// ⚠ DO NOT REMOVE — film "Post Quantum Security? Checked!" (FILM_NARRATION.md house style "always give a guide link"): fetches the live guide page, requires HTTP 200 and the film's title in the page, writes out/guide.json
// for cards.js (the last card) and logs `§FILM_GUIDE url= http= title=Y|N`. A page that does not answer 200 or does not carry the title FAILS the build (never link a page that does not cover the film). READ the log.
'use strict';
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const URL = 'https://red1oon.github.io/BIMCompiler/PostQuantumSecurity/', TITLE = 'Post Quantum Security? Checked!', OUT = path.join(__dirname, process.env.OUTD || 'out'); fs.mkdirSync(OUT, { recursive: true });
const r = spawnSync('curl', ['-sL', '-m', '40', '-w', '\n%{http_code}', URL], { encoding: 'utf8', maxBuffer: 1 << 26 }), http = (r.stdout || '').trim().split('\n').pop(), body = (r.stdout || '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'"), title = body.indexOf(TITLE) >= 0;
console.log('§FILM_GUIDE url=' + URL + ' http=' + http + ' title=' + (title ? 'Y' : 'N'));
fs.writeFileSync(path.join(OUT, 'guide.json'), JSON.stringify({ url: URL, http, title, made: new Date().toISOString() }));
if (http !== '200' || !title) { console.error('§GUIDE_FAIL'); process.exit(1); }
