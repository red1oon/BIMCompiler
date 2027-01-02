// ⚠ DO NOT REMOVE — film "Data Centre cabling": a small static server over an app tree that is not live yet, for a REHEARSAL (SITE=http://127.0.0.1:<port>/). Read only: it writes nothing.
// ISSUE: the new scenes use app code of a branch. A file the tree does not hold (building data) is served from the main checkout; each such file is said once (§SERVE_FALLBACK), so a rehearsal knows what it did not take from the tree.
// usage: node serve_tree.js <tree> [port] [fallback tree]
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(process.argv[2]), PORT = +(process.argv[3] || 8437), ALT = process.argv[4] ? path.resolve(process.argv[4]) : null;
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.sql': 'text/plain', '.xml': 'text/xml', '.webmanifest': 'application/manifest+json' };
const said = new Set();
const file = (root, u) => { const f = path.join(root, u); if (!f.startsWith(root + path.sep) && f !== root) return null; try { const s = fs.statSync(f); if (s.isDirectory()) { const i = path.join(f, 'index.html'); return fs.existsSync(i) ? i : null; } return f; } catch (e) { return null; } };
http.createServer((q, r) => {
  let u; try { u = path.posix.normalize(decodeURIComponent(q.url.split('?')[0])); } catch (e) { r.writeHead(400); return r.end(); }
  let f = file(ROOT, u); if (!f && ALT) { f = file(ALT, u); if (f && !said.has(u)) { said.add(u); console.log('§SERVE_FALLBACK ' + u); } }
  if (!f) { console.log('§SERVE_404 ' + u); r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream', 'content-length': fs.statSync(f).size, 'last-modified': fs.statSync(f).mtime.toUTCString() });
  if (q.method === 'HEAD') return r.end(); fs.createReadStream(f).pipe(r);
}).listen(PORT, '127.0.0.1', () => console.log('§SERVE_TREE root=' + ROOT + ' fallback=' + ALT + ' port=' + PORT));
