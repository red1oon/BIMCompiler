// OURS: the deterministic reader (bim-ootb pdf/invoice_xml.js), no model, no network code on its path. node our_reader.js <invoice.xml>
'use strict';
var fs = require('fs'), path = require('path'), IX = require(path.join(process.env.OOTB || '/tmp/wt-sec7', 'pdf/invoice_xml.js'));
var r = IX.parse(fs.readFileSync(process.argv[2], 'utf8'));
console.log('§AITROJAN-OURS read ok=' + !r.error + ' seller=' + JSON.stringify(r.seller && r.seller.name) + ' buyer=' + JSON.stringify(r.buyer && r.buyer.name) + ' number=' + r.number + ' total=' + r.grand);
