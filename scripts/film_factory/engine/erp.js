// ⚠ DO NOT REMOVE — FILM FACTORY, the ERP's own verbs and checks (prompts/ERP_COURSE.md §3). Loaded by run.js for a lesson that says "app": "erp"; the Modeller's lessons never load it. Read the log after every run.
// A field is named by the label beside it on the screen, a button by its row in names_erp.json. Real mouse and keys only: nothing here calls the page's own functions, save to READ.
// Every verb says what it then reads on the page; a check "data" asks the ERP's own tables (the signed op-log folded over the demo data, as its windows read them).
'use strict';
module.exports = ({ page, press, glide, key, type, until, sleep, shot, hold, pause, down, up, R, J, NM, log, offstage, fact }) => {
  const q = f => (...a) => page().evaluate(f, ...a), settle = ms => sleep(ms || 350);
  // ── what stands on the screen ──
  /** A field by its label, inside the front dialog when one is open; marked, so that a selector reaches it. */
  const mark = q(name => {
    document.querySelectorAll('[data-ff], [data-ff-row]').forEach(e => { e.removeAttribute('data-ff'); e.removeAttribute('data-ff-row'); }); const seen = e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; }, clean = t => t.replace(/[*:\u00a0]/g, ' ').replace(/\s+/g, ' ').trim();
    const over = ['#idmp-docaction-ov .idmp-docaction', '#idmp-procdlg > *', '#idmp-infowin .idmp-dlg', '#idmp-find-ov', '.idmp-dlg', '#idmp-content'].map(s => [...document.querySelectorAll(s)].filter(seen).pop()).find(Boolean) || document;
    for (const r of [...over.querySelectorAll('.cfrow, .fld, .iwcrit > label')].filter(seen)) {
      const l = r.querySelector('.cfl, label') || r, e = [...(r.matches('.iwcrit > label') ? r.nextElementSibling : r).querySelectorAll('input[data-box-txt], select, textarea, input:not([type=hidden])')].find(seen); if (!e || clean(l.textContent) !== name) continue;
      e.setAttribute('data-ff', 'field'); r.setAttribute('data-ff-row', '1'); const kind = e.getAttribute('data-box-txt') ? 'search' : e.tagName === 'SELECT' ? 'list' : e.type === 'checkbox' ? 'tick' : 'text';
      return { kind, off: e.disabled || e.readOnly, text: kind === 'list' ? (e.selectedOptions[0] ? e.selectedOptions[0].text.trim() : '') : kind === 'tick' ? (e.checked ? 'Y' : 'N') : e.value };
    } return null;
  });
  const FIELD = '[data-ff="field"]', into = async sel => { const moved = await page().evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); if (h && (h === e || e.contains(h) || h.contains(e))) { let p = e.parentElement, cut = false; while (p) { const b = p.getBoundingClientRect(); if (/auto|scroll|hidden/.test(getComputedStyle(p).overflowY) && (r.bottom > b.bottom - 4 || r.top < b.top + 2)) cut = true; p = p.parentElement; } if (!cut) return false; } e.scrollIntoView({ block: 'center' }); return true; }, sel); if (moved) { await sleep(250); await shot(); } return moved; };
  const field = async (name, want) => { const f = await until(() => mark(name), 12000); if (!f) throw new Error('no field "' + name + '" on the screen'); if (want && f.off) throw new Error('the field "' + name + '" is closed'); await into(FIELD); return f; };
  const reads = async name => { const f = await mark(name); return f && f.text; }, same = (a, b) => String(a == null ? '' : a).replace(/\s+/g, ' ').trim() === String(b).trim();
  const tabs = q(() => (window.IdmpGridTab && IdmpGridTab.tabs ? IdmpGridTab.tabs() : [])), openTab = async () => ((await tabs()).find(t => t.active) || {}).name;
  const front = q(() => { const h = document.querySelector('#idmp-content .idmp-procpane h3'); if (h && h.getBoundingClientRect().height > 1) return h.textContent.trim(); const t = [...document.querySelectorAll('#idmp-wintabs .active')].pop(); return t ? (t.title || t.textContent).replace(/[*×]/g, '').trim() : ''; });
  const sql = async s => { const r = await page().evaluate(x => window.__crud.withModelTrx(f => f(x)), fact(s)); return (r || []).map(o => Object.values(o)); };
  /** Press the button of that name that is on the screen now (a name may have a home in more than one dialog). */
  const click = async (name, sel) => { const on = await until(() => page().evaluate(s => { document.querySelectorAll('[data-ff]').forEach(e => e.removeAttribute('data-ff')); const e = [...document.querySelectorAll(s)].filter(e => !e.disabled && e.getBoundingClientRect().width > 1).pop(); if (e) e.setAttribute('data-ff', 'field'); return !!e; }, sel), 15000); if (!on) throw new Error(name + ' is not on the page, or is off'); await into(FIELD); await press(FIELD, name); await settle(); };
  const box = s => page().evaluate(s => { const e = [...document.querySelectorAll(s)].find(e => e.getBoundingClientRect().width > 1); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }, s);
  /** A row or a button by the words on it, in a place; marks it. */
  const words = q((place, t) => { document.querySelectorAll('[data-ff]').forEach(e => e.removeAttribute('data-ff')); const P = [...document.querySelectorAll(place || 'body')].filter(e => e.getBoundingClientRect().width > 1), T = t.toLowerCase(), all = P.flatMap(p => [...p.querySelectorAll('button, a, tr, [role=button], .gs-row, .idmp-login-user, .idmp-dtab, .idmp-row, li, label, option, td')]).filter(e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; }), say = e => (e.innerText || e.title || '').replace(/\s+/g, ' ').trim().toLowerCase(), e = all.find(e => say(e) === T || (e.title || '').toLowerCase().split('    ')[0].trim() === T) || all.find(e => say(e).includes(T)); if (!e) return null; e.setAttribute('data-ff', 'field'); return say(e).slice(0, 80); });
  /** The box of a row (no column), or its cell under a heading, in the list of the front dialog. */
  const cell = q((text, col) => {
    document.querySelectorAll('[data-ff], [data-ff-row]').forEach(e => { e.removeAttribute('data-ff'); e.removeAttribute('data-ff-row'); }); const seen = e => e.getBoundingClientRect().width > 1, T = [...document.querySelectorAll('#idmp-infowin table, #idmp-content table, #idmp-detail table')].filter(seen);
    for (const t of T) { const r = [...t.querySelectorAll('tbody tr')].filter(seen).find(r => [...r.cells].map(c => c.innerText + ' ' + [...c.querySelectorAll('input')].map(i => i.value).join(' ')).join(' ').includes(text)); if (!r) continue; let e = null; if (!col) e = r.querySelector('input[type=checkbox]') || r; else { const i = [...t.querySelectorAll('thead th')].findIndex(h => h.textContent.trim() === col); e = i < 0 ? null : r.cells[i].querySelector('input, select') || r.cells[i]; } if (!e) continue; e.setAttribute('data-ff', 'field'); r.setAttribute('data-ff-row', '1'); return r.innerText.replace(/\s+/g, ' ').trim().slice(0, 120); } return null; });
  /** The rows whose box is ticked, in the list that holds the row named: their words as a person reads them (a closed list by its chosen row only). */
  const ticked = q(text => { const seen = e => e.getBoundingClientRect().width > 1, say = r => [...r.cells].map(c => { const f = [...c.querySelectorAll('select, input:not([type=checkbox])')].filter(seen); return f.length ? f.map(e => e.tagName === 'SELECT' ? (e.selectedOptions[0] || {}).text : e.value).join(' ') : c.innerText; }).join(' ').replace(/\s+/g, ' ').trim();
    for (const t of [...document.querySelectorAll('#idmp-infowin table, #idmp-content table, #idmp-detail table')].filter(seen)) { const R = [...t.querySelectorAll('tbody tr')].filter(r => seen(r) && r.querySelector('input[type=checkbox]')), m = R.find(r => say(r).includes(text)); if (!m) continue; const on = R.filter(r => r.querySelector('input[type=checkbox]').checked); return { n: R.length, on: on.map(r => say(r).slice(0, 90)), mine: on.includes(m) }; } return { n: 0, on: [], mine: false }; });
  const mend = async text => { await type(text); pause(1.1); };   // the hand rests before the key that ends the word, so the strip shows the word first

  const V = {
    async click(s) { const sel = NM.buttons[s.on]; if (sel && !s.in) await click(s.on, sel); else { const w = await until(() => words(NM.places[s.in] || s.in || null, s.on), 12000); if (!w) throw new Error('nothing says "' + s.on + '"' + (s.in ? ' in ' + s.in : '')); await into(FIELD); await press(FIELD, s.on); await settle(); R.box = null; } if (s.wait) await settle(s.wait * 1000); },
    /** Open a window, a report or a process by its name: Alt+G, the name, Enter. */
    async open(s) {
      await key('Alt+g'); await settle(250); await shot(); if (await page().evaluate(() => document.querySelector('#idmp-search').value)) await key('Control+a'); await mend(s.type || s.window); await until(() => box('#idmp-gpop .gs-row'), 5000); await shot(); await key('Enter');
      const t = await until(async () => { const t = await front(); return t.startsWith(s.window) ? t : null; }, 20000); if (!t) throw new Error('the window "' + s.window + '" did not open; in front: ' + await front()); await until(() => box('#idmp-inline-mount .cfrow, #idmp-content .idmp-procform, #idmp-find-ov, #idmp-content table'), 15000); await settle(900); return 'in front: ' + t;
    },
    /** Choose from a closed list: a click on it, the first letters of the name, Enter. */
    async pick(s) {
      const f = await field(s.field, true); if (f.kind !== 'list') throw new Error('"' + s.field + '" is a ' + f.kind + ', not a list'); const row = fact(s.row), is = t => s.starts ? String(t || '').trim().startsWith(row) : same(t, row);   // "starts": the row goes on with a date or a sum
      if (!is(f.text)) { await press(FIELD, s.field); await settle(250); await mend(fact(s.type || row)); await key('Enter'); await settle(500); } else if (!s.stands) { await press(FIELD, s.field); await settle(200); await key('Enter'); }
      const t = await until(async () => { const t = await reads(s.field); return is(t) ? t : null; }, 5000); if (!t) throw new Error('"' + s.field + '" says "' + await reads(s.field) + '" and not "' + row + '"'); return s.field + ' says ' + t;
    },
    /** Type into a field; what stood there is marked first and replaced. Tab ends it. */
    async fill(s) {
      const f = await field(s.field, true), text = fact(s.text); await press(FIELD, s.field); if (f.text) await key('Control+a'); await mend(text); await key('Tab'); await settle(500);
      const want = s.says == null ? text : fact(s.says), t = await until(async () => { const t = await reads(s.field); return same(t, want) ? String(t) : null; }, 8000); if (t == null) throw new Error('"' + s.field + '" says "' + await reads(s.field) + '" and not "' + want + '"'); return s.field + ' says ' + t;
    },
    async tick(s) { const f = await field(s.field, true), want = s.off ? 'N' : 'Y'; if (f.text !== want) await press(FIELD, s.field); await settle(); const t = await reads(s.field); if (t !== want) throw new Error('"' + s.field + '" is ' + t); return s.field + ' is ' + (want === 'Y' ? 'ticked' : 'clear'); },
    /** In a list with boxes: tick the row that says so. Judged there: its own box is ticked, and no other box of that list. */
    async row(s) { const t = await until(() => cell(fact(s.text), null), 15000); if (!t) throw new Error('no row says "' + fact(s.text) + '"'); await into(FIELD); await press(FIELD, 'the box of ' + s.text); await settle(); const k = await ticked(fact(s.text)); if (k.on.length !== 1 || !k.mine) throw new Error('boxes ticked=' + J(k.on) + ' of ' + k.n + ', asked only the row "' + fact(s.text) + '"'); return 'ticked: ' + k.on[0] + ' (1 of ' + k.n + ' rows)'; },
    /** In the same list: type into a column of that row. */
    async cell(s) { const t = await until(() => cell(s.text, s.column), 15000); if (!t) throw new Error('no cell ' + s.column + ' in "' + s.text + '"'); await into(FIELD); await press(FIELD, s.column); await key('Control+a'); await mend(s.type); await key('Tab'); await settle(500); await cell(s.text, s.column); const v = await page().evaluate(f => document.querySelector(f).value, FIELD); if (Number(v) !== Number(s.type)) throw new Error(s.column + ' says ' + v); return s.column + ' says ' + v; },
    /** Mark the words the step speaks of, with no click. */
    async show(s) { if (s.field) { const f = await field(s.field); return s.field + ' says ' + f.text; } const b = await box(NM.places[s.place] || NM.buttons[s.place]); if (!b) throw new Error(s.place + ' is not on the page'); return s.place + ' is shown'; }
  };
  const CHECK = {
    /** A value read from the ERP's own tables. equals: one value a column; "=before+3" works with facts read earlier. rows: how many. as: names the values, so the page, the voice and the next checks can use them. */
    async data(c) {
      const want = c.equals && c.equals.map(v => typeof v === 'string' && v[0] === '=' ? Function('return (' + v.slice(1).replace(/[a-z_]\w*/gi, n => { if (!(n in R.facts)) throw new Error('no fact ' + n); return Number(R.facts[n]); }) + ')')() : typeof v === 'string' ? fact(v) : v);
      const eq = (a, b) => (b === null ? a == null : typeof b === 'number' ? a != null && a !== '' && Math.abs(Number(a) - b) < 1e-6 : String(a) === String(b)); let r = [];
      const ok = await until(async () => { r = await sql(c.sql); return (c.rows == null || r.length === c.rows) && (!want || (r[0] && want.every((v, i) => eq(r[0][i], v)))) && (want || c.rows != null || (r[0] && r[0].every(v => v != null))); }, c.wait ? c.wait * 1000 : 20000);
      if (ok && c.as) c.as.forEach((n, i) => { if (n) R.facts[n] = typeof r[0][i] === 'number' ? +r[0][i].toFixed(4) : r[0][i]; }); return [!!ok, c.what + ': ' + J(r.slice(0, 4)) + (want ? ' asked ' + J(want) : '') + (c.rows != null ? ' rows=' + r.length + ' asked ' + c.rows : '')];
    },
    async field(c) { const w = fact(c.says), g = await until(async () => { const t = await reads(c.field); return t != null && same(t, w) ? [t] : null; }, 15000), t = g && g[0]; if (t != null) await into(FIELD); return [t != null, c.field + ' says "' + (t == null ? await reads(c.field) : t) + '"' + (t == null ? ' asked "' + w + '"' : '')]; },
    async tab(c) { const t = await until(async () => { const t = await openTab(); return t && t.trim() === c.says ? t : null; }, 10000); return [!!t, 'the open tab is ' + (t || await openTab())]; },
    async front(c) { const w = fact(c.says), t = await until(async () => { const t = await front(); return t.startsWith(w) ? t : null; }, 15000); return [!!t, 'in front: ' + (t || await front() + ' asked ' + w)]; },
    /** The page's own words in a place; the groups of `match` become facts. */
    async reads(c) { const sel = NM.places[c.place] || NM.buttons[c.place] || c.place, get = () => page().evaluate(s => [...document.querySelectorAll(s)].filter(e => e.getBoundingClientRect().width > 1).map(e => (e.innerText || e.value || '').replace(/\s+/g, ' ')).join(' ¦ '), sel); let m = null; const re = new RegExp(fact(c.match)), ok = await until(async () => (m = re.exec(await get())), c.wait ? c.wait * 1000 : 15000); if (ok && c.as) c.as.forEach((n, i) => { R.facts[n] = m[i + 1]; }); return [!!ok, c.place + ': ' + (ok ? m[0] : 'says "' + (await get()).slice(0, 200) + '", asked ' + c.match)]; },
    async shows(c) { const b = await until(() => box(NM.places[c.place] || NM.buttons[c.place]), 12000); return [!!b, c.place + (b ? ' is on the page' : ' is not on the page')]; },
    async gone(c) { const g = await until(async () => !(await box(NM.places[c.place] || NM.buttons[c.place])), 8000); return [!!g, c.place + (g ? ' is gone' : ' still stands')]; }
  };
  return {
    V, CHECK, settle,
    ready: () => page().evaluate(() => !!window.__idmpDb && !!window.PluginRelease && !!document.querySelector('#idmp-login-clients') && document.querySelector('#idmp-login-clients').children.length > 0 || !!document.querySelector('#idmp-tree') && document.querySelector('#idmp-tree').children.length > 0),
    /** Where a name stands: a field by its label, for the close-up. */
    where: async w => { const n = [].concat(w); let b = null; for (const x of n) { const sel = NM.places[x] || NM.buttons[x]; if (!sel && !(await mark(x))) throw new Error('nothing to go near: ' + x); if (!sel) await into(FIELD); const r = await box(sel || '[data-ff-row]') || await box(FIELD); if (!r) throw new Error('nothing to go near: ' + x); b = b ? [Math.min(b[0], r[0]), Math.min(b[1], r[1]), Math.max(b[2], r[2]), Math.max(b[3], r[3])] : r; } return b; },
    /** The box drawn round what the step spoke of, when it still stands there. */
    mark: async s => { if (s.field) { if (!(await mark(s.field))) return null; return box(FIELD); } const sel = s.box ? NM.places[s.box] || NM.buttons[s.box] : s.on && !s.in ? NM.buttons[s.on] : s.do === 'open' ? (await box('#idmp-content .idmp-procpane h3') ? '#idmp-content .idmp-procpane h3' : '#idmp-wintabs .active') : null; const b = sel && await box(sel); return b && await page().evaluate((s, x, y) => { const h = document.elementFromPoint(x, y); return !!h && [...document.querySelectorAll(s)].some(e => e.contains(h) || h.contains(e) && h.closest('#idmp-toolbar, #idmp-wintabs')); }, sel, (b[0] + b[2]) / 2, (b[1] + b[3]) / 2) ? b : null; },   // nothing is drawn over a dialog that covers it
    /** Words the course never shows, standing in the part of the page that is in the picture. */
    gaps: win => page().evaluate((w, h) => { const out = [], t = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (t.nextNode()) { const s = t.currentNode.textContent; if (!/not ported yet|not available yet|coming soon/i.test(s)) continue; const r = t.currentNode.parentElement.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, e = document.elementFromPoint(x, y); if (r.width > 1 && x > w[0] && x < w[0] + w[2] && y > w[1] && y < w[1] + h && e && (e === t.currentNode.parentElement || e.contains(t.currentNode))) out.push(s.trim().slice(0, 40)); } return out; }, win, win[2] * 700 / 1600),
    front, openTab, sql
  };
};
