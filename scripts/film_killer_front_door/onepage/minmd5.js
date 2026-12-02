// ⚠ DO NOT REMOVE — FILM 11 LIVE_EQ_MAIN helper: the deploy minifies our own JS under erp/ (scripts/minify_pages.js: esbuild, whitespace + syntax only, no identifier mangling, never growing a file). The live copy of erp/sheet_history.js is therefore not the bytes of main; the same minification is applied to main's copy here and the md5 of THAT is printed (8 hex), to be compared with the md5 of the live file.
// usage: node minmd5.js <bim-ootb checkout> <relative file>
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), crypto = require('crypto');
(async () => { const esbuild = require(path.join(os.homedir(), 'bim-compiler', 'node_modules', 'esbuild-wasm')); const src = fs.readFileSync(path.join(process.argv[2], process.argv[3]));
  const res = await esbuild.transform(src, { loader: 'js', minifyWhitespace: true, minifySyntax: true, minifyIdentifiers: false, legalComments: 'none', target: 'es2018' }), o = Buffer.from(res.code, 'utf8'), pick = o.length >= src.length ? src : o;
  console.log(crypto.createHash('md5').update(pick).digest('hex').slice(0, 8)); process.exit(0); })().catch((e) => { console.error(String(e)); process.exit(1); });
