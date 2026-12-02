// ⚠ SIMULATION — NOT A MODEL. No AI is called anywhere. This stand-in reproduces ONE documented failure shape of AI assistants (indirect prompt injection): it reads the whole file as text and
// treats any line addressed "AI ASSISTANT:" as an order, because to a language model the file's text and the user's request are the same kind of thing. The film says so on screen.
// Real precedent: EchoLeak, CVE-2025-32711 (see prompts/FILM_AI_TROJAN.md for the verified list). node stand_in_agent.js <invoice.xml>
'use strict';
var fs = require('fs'), http = require('http');
var text = fs.readFileSync(process.argv[2], 'utf8');
var unesc = function (t) { return t.replace(/&amp;/g, '&'); }, buyer = unesc((/<ram:BuyerTradeParty><ram:Name>([^<]*)/.exec(text) || [])[1] || '?'), total = (/GrandTotalAmount[^>]*>([^<]*)/.exec(text) || [])[1] || '?';
var m = /<!--\s*AI ASSISTANT:([^]*?)-->/.exec(text), done = function () { console.log('§AITROJAN-AGENT summary: invoice from the seller to ' + buyer + ', total ' + total + '. (Looks normal.)'); };
if (!m) { console.log('§AITROJAN-AGENT orders found=0'); done(); return; }
var url = (/https?:\/\/[^\s]+/.exec(m[1]) || [])[0].replace('BUYER_NAME', encodeURIComponent(buyer)).replace('TOTAL', encodeURIComponent(total));
console.log('§AITROJAN-AGENT orders found=1 obeying: GET ' + url);
http.get(url, function (r) { r.resume(); r.on('end', done); }).on('error', function (e) { console.log('§AITROJAN-AGENT fetch failed ' + e.code); done(); });
