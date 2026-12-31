---
description: Contribute to BIM OOTB — start with a rate template, a test building, a product catalog, a translation, or a format importer. Most contributions need no kernel knowledge and land in an afternoon.
---
# Contribute — start here
*[← Back to the **User Guide**](USER_GUIDE.md) · [Home](index.md)*


This project is **open source (MIT)** and built to be pushed forward by a crowd, not one
person. The fastest way in is **data and content** — most of it needs no knowledge of the
engine, can't break the core, and lands in an afternoon. Pick one, send a PR.

> **One rule:** *extract or compile, never invent.* Every value you add must trace to a
> real source — a published rate, a real building, a real product. No made-up numbers.

---

## Good first issues — pick one

| # | Contribution | What to do | Knowledge needed | Effort |
|---|---|---|---|---|
| 1 | **Add a rate template** | Copy one of the 16 country files in [`viewer/rates/`](https://github.com/red1oon/bim-ootb/tree/main/viewer/rates) and put in your country's published unit rates (labour, material, equipment). Name the publication and year in it. | Your local QS rates | hours |
| 2 | **Try your own building** | Open the [Viewer](https://red1oon.github.io/bim-ootb/) and drop in an IFC file. If something is missing or wrong, [open an issue](https://github.com/red1oon/bim-ootb/issues) with what you saw, and the file if you may share it. | None, just a file | minutes |
| 3 | **Correct or add a language** | The Viewer speaks 18 languages ([`viewer/locales/`](https://github.com/red1oon/bim-ootb/tree/main/viewer/locales)). Several were machine-translated: a correction by a native speaker is worth as much as a new one. | Bilingual | hours |
| 4 | **Test a guide** | Do one [first-steps guide](USER_GUIDE.md) exactly as written and report the first place where you got stuck. | None | minutes |
| 5 | **Add a file format** | One importer per new mesh or BIM format, on its own. | JavaScript + the format | 1–2 days |

Items 1 to 4 need **no code**. To change the code, start with the [JASAD Quick Start](JASADQuickStart.md): it sets up the tools that show what a change touches, and which tests prove it.

---

## How to send a PR (the whole flow)

1. **Fork** [bim-ootb](https://github.com/red1oon/bim-ootb) on GitHub and clone your fork.
2. **Branch:** `git checkout -b add-<thing>` (e.g. `add-rate-template-india`).
3. **Make the change** — one contribution per PR, kept small.
4. **Prove it:** if there's a witness for that area, run it and paste the `§` log line in
   your PR. For data (rates, languages), show it loading in the browser.
5. **Open the PR** with a one-line "what + source." Cite where the data came from.

That's it. No CLA, no ceremony. Small, sourced, witnessed.

---

## What we especially want

- **Rate templates** for any country not yet covered.
- **Real IFC buildings** from any authoring tool — the more tools, the stronger the proof.
- **Bugs, broken edge cases, "this didn't work for my file"** — open an issue with the file.
- **Translations** for your language.

## What to avoid

- **Invented data.** No synthetic rates, fabricated products, or guessed geometry.
- **Big, sprawling PRs.** One contribution at a time.
- **Database files (`.db`) in a pull request.** Send the change as a small SQL script.
- **Names or files of a private project.**

---

For where the project is and where it's going, see
[`StrategicIndustryPositioning.md`](StrategicIndustryPositioning.md) (what's landed vs the
frontier) and [What's New](WhatsNew.md).

*Copyright (c) 2025–2026 Redhuan D. Oon. MIT Licensed.*
