// ⚠ DO NOT REMOVE — film M2D user POV, ALTERNATE cut only: the author's own plan sheet reduced to LINEWORK. Read from the private DXF by LAYER: S-GRID lines, their bubble places and labels, and the -MCUT (cut) lines
// inside the box of the axes. Nothing else of the sheet is read into the output: no title block, no notes, no tags, no names, no numbers. Output stays in ~/.cache (private), never in a repo.
// usage: node author_lines.js <sheet.dxf> <out.json>    Reader = the shipped witness's own functions (viewer/tests/witness_2d_rosetta.js), so the picture is what the measure read.
'use strict';
const fs = require('fs'), path = require('path'), TREE = process.env.TREE || '/tmp/wt-film-m2d', src = fs.readFileSync(TREE + '/viewer/tests/witness_2d_rosetta.js', 'utf8');
const cut = src.slice(src.indexOf('const hyp = '), src.indexOf('function nearIndex')), readSheet = new Function('require', 'fs', 'path', 'ROOT', cut + '\nreturn readSheet;')(require, fs, path, TREE);
const s = readSheet(process.argv[2]), r = v => [+v[0].toFixed(3), +v[1].toFixed(3)];
fs.writeFileSync(process.argv[3], JSON.stringify({ axes: s.axes.map(a => ({ t: a.label, a: r(a.a), b: r(a.b) })), cut: s.cut.map(c => [r(c.a), r(c.b)]) }));
console.log('§AUTHOR_LINES axes=' + s.axes.length + ' cut_pieces=' + s.cut.length + ' other_content=0');
