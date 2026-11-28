// ⚠ DO NOT REMOVE — FILM-M2 "site missions" — the static server + team-folder relay under the camera. Scope: serves ONE clean bim-ootb checkout
// (never edits it) and the dumb folder relay the mission witnesses use (/pipe/list, /pipe/f/<name>). READ the recorder's log after every run.
// ALIAS (disclosed, deployment-level, not a product patch): the Office sample's source file (its file name carries a prefix this film does not show) is served under the public
// name Office_extracted.db, so the product itself says "Office" everywhere. The log prints path + md5 of the file behind the alias.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.sql': 'text/plain', '.db': 'application/octet-stream', '.png': 'image/png', '.css': 'text/css', '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.bin': 'application/octet-stream', '.webmanifest': 'application/json' };
function walkDir(d, rel, out) { if (!fs.existsSync(d)) return out; fs.readdirSync(d).forEach(n => { const p = path.join(d, n), r = rel ? rel + '/' + n : n;
  if (fs.statSync(p).isDirectory()) walkDir(p, r, out); else out.push(r); }); return out; }
function start(root, folder, alias, port) {
  const reqLog = [];
  const server = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x'); let p = decodeURIComponent(u.pathname);
    if (p === '/pipe/list') { const pre = u.searchParams.get('prefix') || '';
      res.writeHead(200, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(walkDir(folder, '', []).filter(n => n.indexOf(pre) === 0))); return; }
    if (p.indexOf('/pipe/f/') === 0) { const fp = path.join(folder, p.slice(8)); if (fp.indexOf(folder) !== 0) { res.writeHead(400); res.end(); return; }
      if (req.method === 'PUT') { const ch = []; req.on('data', c => ch.push(c)); req.on('end', () => {
        if (u.searchParams.get('absent') === '1' && fs.existsSync(fp)) { res.writeHead(412); res.end(); return; }
        fs.mkdirSync(path.dirname(fp), { recursive: true }); fs.writeFileSync(fp, Buffer.concat(ch)); res.writeHead(201); res.end('ok'); }); return; }
      if (!fs.existsSync(fp)) { res.writeHead(404); res.end(); return; }
      res.writeHead(200, { 'Content-Type': 'application/octet-stream' }); fs.createReadStream(fp).pipe(res); return; }
    if (p === '/') p = '/viewer/viewer.html';
    let file = path.join(root, p); if (alias && alias[p]) file = alias[p];
    fs.readFile(file, (e, buf) => { reqLog.push({ p, ok: !e, bytes: e ? 0 : buf.length, t: Date.now(), host: req.headers.host });
      if (e) { res.writeHead(404); res.end('404'); return; }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(buf); });
  });
  return new Promise(r => server.listen(port || 0, '127.0.0.1', () => r({ server, port: server.address().port, reqLog })));
}
const md5 = f => crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex');
module.exports = { start, walkDir, md5, MIME };
