// ⚠ DO NOT REMOVE — shared UI actions for the P2P-depth drivers (prompts/ERP_DEPTH_FILM.md §P2P-DEPTH SPEC). READ THE RUN LOG (§P2P_UI lines).
// The witness uses the plain actions below; the film recorder passes its own (visible cursor, typed keys) with the same names.
'use strict';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function plain() {
  return {
    async click(loc) { await loc.scrollIntoViewIfNeeded().catch(() => {}); await loc.click(); },
    async type(loc, text) { await loc.click(); await loc.fill(text); },
    async key(page, k) { await page.keyboard.press(k); },
    async select(loc, value) { await loc.selectOption(value); },
    async beat() {}, async pause(ms) { await sleep(ms || 0); },
  };
}
module.exports = { sleep, plain };
