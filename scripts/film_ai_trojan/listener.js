// The "attacker's server": loopback only, logs every request it gets, one §AITROJAN-HIT line each. node listener.js <port> <logfile>
'use strict';
var http = require('http'), fs = require('fs'), port = +process.argv[2], log = process.argv[3];
http.createServer(function (q, r) { var line = '§AITROJAN-HIT ' + q.method + ' ' + decodeURIComponent(q.url); fs.appendFileSync(log, line + '\n'); r.end('ok'); }).listen(port, '127.0.0.1', function () { fs.appendFileSync(log, '§AITROJAN-LISTEN 127.0.0.1:' + port + '\n'); });
