// ⚠ DO NOT REMOVE — film "Working with the network off": the switch. A proxy that ONLY the recording browser uses (the machine's network is untouched). off() closes every open connection and refuses every new one, so pages,
// service workers and workers of that browser all lose the network. Every request refused while off is kept in .refused (host, time). Read the take log after every run.
'use strict';
const http = require('http'), net = require('net');
async function proxy() {
  const P = { on: true, refused: [], passed: 0, socks: new Set() };
  const srv = http.createServer((req, res) => { if (!P.on) { P.refused.push({ t: Date.now() / 1000, host: req.url.slice(0, 100) }); return req.socket.destroy(); }
    P.passed++; const u = new URL(req.url); const up = http.request({ host: u.hostname, port: u.port || 80, path: u.pathname + u.search, method: req.method, headers: req.headers }, r => { res.writeHead(r.statusCode, r.headers); r.pipe(res); }); up.on('error', () => res.destroy()); req.pipe(up); });
  srv.on('connect', (req, sock, head) => { sock.on('error', () => { }); if (!P.on) { P.refused.push({ t: Date.now() / 1000, host: req.url }); return sock.destroy(); }
    const [h, p] = req.url.split(':'); P.passed++; const up = net.connect(+p, h, () => { if (!P.on) { up.destroy(); return sock.destroy(); } sock.write('HTTP/1.1 200 Connection Established\r\n\r\n'); up.write(head); up.pipe(sock); sock.pipe(up); });
    up.on('error', () => sock.destroy()); P.socks.add(up); P.socks.add(sock); sock.on('close', () => { up.destroy(); P.socks.delete(sock); }); up.on('close', () => P.socks.delete(up)); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  P.url = 'http://127.0.0.1:' + srv.address().port;
  P.off = () => { P.on = false; for (const s of P.socks) s.destroy(); P.socks.clear(); };
  P.close = () => { P.off(); srv.close(); };
  return P;
}
module.exports = { proxy };
