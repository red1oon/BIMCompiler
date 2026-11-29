// ⚠ DO NOT REMOVE — static server for ONE clean bim-ootb checkout (never edited) + the building files from ~/bim-ootb/viewer/buildings (range requests: the viewer reads big files in slices).
// A second listener answers, over https with a throw-away certificate, the host the landing page's building card opens (the OCI object-storage host, mapped to this machine by a browser
// host-resolver rule): the card's URL is therefore used as it is, never rewritten; the file name is answered from the local building file (LOCAL_OF). The request log proves what a page fetched.
'use strict';
const http = require('http'), https = require('https'), fs = require('fs'), path = require('path'), crypto = require('crypto'), cp = require('child_process');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.sql': 'text/plain', '.db': 'application/octet-stream', '.png': 'image/png', '.css': 'text/css', '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.bin': 'application/octet-stream', '.webmanifest': 'application/json', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg' };
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Expose-Headers': 'Content-Range, Content-Length, Accept-Ranges' };
function handler(root, bld, reqLog, mapOf) {
  return (req, res) => {
    const u = new URL(req.url, 'http://x'); let p = decodeURIComponent(u.pathname); if (p === '/') p = '/index.html';
    if (req.method === 'OPTIONS') { res.writeHead(204, CORS); res.end(); return; }
    if (mapOf) p = mapOf(p);                                                    // the OCI-host listener: /n/<ns>/b/<bucket>/o/buildings/X -> /buildings/<local name of X>
    let file = path.join(root, p);
    const m = /^\/(?:viewer\/)?buildings\/([^/]+)$/.exec(p);                    // a building file: the real bytes live under ~/bim-ootb/viewer/buildings (symlinks); the checkout holds stubs
    if (m && fs.existsSync(path.join(bld, m[1]))) file = path.join(bld, m[1]);
    fs.stat(file, (e, st) => {
      reqLog.push({ p, ok: !e && st.isFile(), t: Date.now(), host: req.headers.host });
      if (e || !st.isFile()) { res.writeHead(404, CORS); res.end('404'); return; }
      const h = Object.assign({ 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store', 'Accept-Ranges': 'bytes' }, CORS);
      const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
      if (r) { const a = r[1] === '' ? Math.max(0, st.size - +r[2]) : +r[1], b = r[1] === '' || r[2] === '' ? st.size - 1 : Math.min(+r[2], st.size - 1);
        res.writeHead(206, Object.assign(h, { 'Content-Range': 'bytes ' + a + '-' + b + '/' + st.size, 'Content-Length': b - a + 1 })); fs.createReadStream(file, { start: a, end: b }).pipe(res); return; }
      res.writeHead(200, Object.assign(h, { 'Content-Length': st.size })); fs.createReadStream(file).pipe(res);
    });
  };
}
// start(root, bld, port, oci): oci = { port, localOf } also opens the https listener for the OCI host
async function start(root, bld, port, oci) {
  const reqLog = [], ociLog = [];
  const server = http.createServer(handler(root, bld, reqLog)); await new Promise(r => server.listen(port || 0, '127.0.0.1', r));
  let s2 = null;
  if (oci) {
    const dir = oci.certDir; fs.mkdirSync(dir, { recursive: true }); const k = path.join(dir, 'key.pem'), c = path.join(dir, 'cert.pem');
    if (!fs.existsSync(c)) cp.execSync('openssl req -x509 -newkey rsa:2048 -nodes -keyout ' + k + ' -out ' + c + ' -days 30 -subj "/CN=objectstorage.ap-kulai-2.oraclecloud.com" -addext "subjectAltName=DNS:objectstorage.ap-kulai-2.oraclecloud.com" 2>/dev/null');
    const mapOf = p => { const m = /\/o\/(buildings\/.*)$/.exec(p); if (!m) return p; const parts = m[1].split('/'), name = parts[parts.length - 1]; return parts[1] === 'patches' ? '/buildings/patches/' + name : '/buildings/' + ((oci.localOf && oci.localOf[name]) || name); };
    s2 = https.createServer({ key: fs.readFileSync(k), cert: fs.readFileSync(c) }, handler(root, bld, ociLog, mapOf)); await new Promise(r => s2.listen(oci.port, '127.0.0.1', r));
  }
  return { server, s2, port: server.address().port, reqLog, ociLog, close: () => { server.close(); if (s2) s2.close(); } };
}
const md5 = f => crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex');
module.exports = { start, md5, MIME };
