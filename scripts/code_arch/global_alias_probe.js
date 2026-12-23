#!/usr/bin/env node
// # ⚠ DO NOT REMOVE — SCOPE: bim-compiler prompts/JASAD_ROADMAP.md letter Q, finding F2 (the review of 2026-12-23) and item R2.
// Read the § line after every run; the exit code is not evidence. Reads only (the built Code Dictionary and the source files).
// ISSUE it measures: the Code Dictionary ties `local.member` to a module global when the local's initialiser only MENTIONS the global
//   (a regex over source text, kept by name for the whole file). How many CF_GlobalUse rows are tied to the wrong thing?
// HOW (independent of the generator's alias rule): the declarator's AST shape, per function. A row is RIGHT when the declarator that
//   binds the name for that use holds the global itself: NAME, <root>.NAME, require('…'), or a && / || / ?: of those with null-ish
//   sides. Scope: a declarator or parameter of the use's own function, else a top-level one; a name bound in an enclosing function
//   is NOT JUDGED (counted). KNOWN FALSE ALARM: a function that declares the name twice, once guarded (`globalThis.X || require(…)`):
//   the probe wants every declarator to hold the global. R2's witness fixes this first, with a planted case.
// Usage: node scripts/code_arch/global_alias_probe.js <bim-ootb root>   (the dictionary: $CODE_FACTS_DICT, else ~/.cache/bim_code_facts/code_facts.db)
const path = require('path'), fs = require('fs'), cp = require('child_process'), root = process.argv[2];
const espree = require(require(path.join(root, 'witness_kit/paths.js')).nodeModule('espree'));
const DICT = process.env.CODE_FACTS_DICT || path.join(require('os').homedir(), '.cache', 'bim_code_facts', 'code_facts.db');
const rows = JSON.parse(cp.execFileSync('sqlite3', ['-json', DICT, "SELECT GlobalName, Via, Member, File, Line, FunctionName, FunctionLine FROM CF_GlobalUse WHERE Via<>''"], { maxBuffer: 1 << 28 }).toString());
const total = +cp.execFileSync('sqlite3', [DICT, 'SELECT COUNT(*) FROM CF_GlobalUse']).toString();
const ROOTS = { global: 1, window: 1, root: 1, self: 1, globalThis: 1, g: 1, GL: 1 };
const nullish = n => (n.type === 'Literal' && (n.value === null || n.value === false)) || (n.type === 'Identifier' && n.name === 'undefined') || (n.type === 'ObjectExpression' && !n.properties.length);
function itself(n, G) {            // G: the global's name the row claims
  if (!n) return false;
  if (n.type === 'Identifier') return n.name === G;
  if (n.type === 'MemberExpression' && !n.computed && n.object.type === 'Identifier' && ROOTS[n.object.name]) return n.property.name === G;
  if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && n.callee.name === 'require') return true;      // which file: the dictionary's own job, not judged here
  if (n.type === 'LogicalExpression' && n.operator === '&&') return itself(n.right, G);
  if (n.type === 'LogicalExpression') return (itself(n.left, G) || nullish(n.left)) && (itself(n.right, G) || nullish(n.right)) && (itself(n.left, G) || itself(n.right, G));
  if (n.type === 'ConditionalExpression') return (itself(n.consequent, G) || nullish(n.consequent)) && (itself(n.alternate, G) || nullish(n.alternate)) && (itself(n.consequent, G) || itself(n.alternate, G));
  return false;
}
const isFn = n => /^(?:FunctionDeclaration|FunctionExpression|ArrowFunctionExpression)$/.test(n.type);
const cache = new Map();
function decls(file) {
  if (cache.has(file)) return cache.get(file);
  const out = []; let ast; const src = fs.readFileSync(path.join(root, file), 'utf8');
  try { ast = espree.parse(src, { ecmaVersion: 'latest', sourceType: 'script', loc: true, range: true }); } catch (e) { try { ast = espree.parse(src, { ecmaVersion: 'latest', sourceType: 'module', loc: true, range: true }); } catch (e2) { cache.set(file, out); return out; } }
  (function walk(n, fnLine, parent) { if (!n || typeof n.type !== 'string') return;
    if (isFn(n)) { fnLine = n.loc.start.line; (n.params || []).forEach(p => { if (p.type === 'Identifier') out.push({ name: p.name, fnLine, param: true, line: p.loc.start.line }); }); }
    if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier') out.push({ name: n.id.name, fnLine, init: n.init, line: n.loc.start.line, text: n.init ? src.slice(n.init.range[0], Math.min(n.init.range[1], n.init.range[0] + 80)).replace(/\s+/g, ' ') : '(none)' });
    for (const k of Object.keys(n)) { if (k === 'loc' || k === 'range') continue; const v = n[k]; (Array.isArray(v) ? v : [v]).forEach(c => c && typeof c.type === 'string' && walk(c, fnLine, n)); } })(ast, 0, null);
  cache.set(file, out); return out;
}
let right = 0, wrong = 0, param = 0, unsure = 0; const bad = new Map();
for (const r of rows) {
  const all = decls(r.File).filter(d => d.name === r.Via);
  let mine = all.filter(d => d.fnLine === r.FunctionLine && r.FunctionLine);   // bound in the use's own function (a parameter or a var there)
  if (!mine.length) mine = all.filter(d => d.fnLine === 0);                     // else a top-level name of the file
  if (!mine.length) { unsure++; continue; }                                     // bound in an enclosing function this probe does not walk: not judged
  if (mine.some(d => d.param)) { param++; wrong++; note(r, { line: mine[0].line, text: '(a parameter of the function)' }); continue; }
  if (mine.every(d => itself(d.init, r.GlobalName))) right++; else { wrong++; note(r, mine.find(d => !itself(d.init, r.GlobalName))); }
}
function note(r, d) { const k = r.GlobalName + ' via ' + r.Via + ' in ' + r.File; const b = bad.get(k) || { n: 0, m: new Set(), d }; b.n++; b.m.add(r.Member); bad.set(k, b); }
const globalsHit = new Set([...bad.keys()].map(k => k.split(' via ')[0]));
console.log('§ALIAS_PROBE2 global_use_rows=' + total + ' via_a_local_name=' + rows.length + ' right=' + right + ' wrong=' + wrong + ' (of which a_parameter=' + param + ') not_judged=' + unsure + ' wrong_groups=' + bad.size + ' globals_with_a_wrong_member=' + globalsHit.size);
[...bad.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 14).forEach(([k, b]) => console.log('  ' + b.n + ' ' + k + ' :: line ' + b.d.line + ' :: ' + b.d.text + ' :: ' + [...b.m].slice(0, 4).join(',')));
