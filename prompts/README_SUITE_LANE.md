# ⚠ DO NOT REMOVE — scope: the suite's front door (READMEs, guide films, the "How close?" chart). Read the log after every run.
Keyword: **resume readme**. Related: `prompts/BETA_LANE.md` (Beta), `prompts/FILM_GUIDE_SCRIPTS.md` (scripts), `prompts/FILM_NARRATION.md`.

## ▶ RESUME HERE (closed 2026-12-29)
### Done
- bim-ootb README is a suite catalogue with folder READMEs, film links, sovereignty line, Beta sheet link. BIMCompiler README: clone and dead links fixed.
- Film links under 24 guide titles. Public Beta check sheet (Trilogy; gates C1-C4; nothing declared Beta).
- Fixed and live: Modeller Project Order panel and hidden project line; Viewer Ask cards; ERP backup now carries created companies; kitchen Bump press (parity PASS, deploy run by hand: a bot merge starts no deploy).
- Repo watcher `~/.local/bin/own_repo_watch.sh` also reads Discussions and pops a desktop notice.
- bim-ootb README now opens with a "What it is for: BIM assurance" highlight, linking the MCP User Guide's seven questions and the film https://youtu.be/CsBhdMtfaPw (bim-ootb #4435). The guide is live at https://red1oon.github.io/BIMCompiler/MCPUserGuide/ with complete beginner steps (BIMCompiler #2237, #2238).

### Films (videos and YouTube texts in `~/Videos`, `~/Videos/youtube_2026-12-27/`; only scripts in git, on branches `film/*`, NOT merged)
| # | Film | Published | Guide / README |
|---|---|---|---|
| 1 | Modeller first steps | https://youtu.be/dQnQ6wZISa0 (shows the old A/B message, since fixed) | both |
| 2 | Viewer Ask | https://youtu.be/ijcETbx-8Sc (shows two card faults, since fixed) | both |
| 3 | ERP new company | https://youtu.be/k_zsoNGxqnw (backup step left out; since fixed) | both |
| 4 | Till and kitchen | https://youtu.be/JjRiZ4BBcCM | both |
| 5 | Network off | https://youtu.be/W9bqVeErmTE | both (README: bim-ootb #4436) |
| 6 | IFC export | NOT built. Owner: draw the Revit panels (his recording is on another partition); no Revit visit | pending |
| 7 | MCP layer on BIM and ERP (trailer "Stopping AI Slop with MCP") | https://youtu.be/CsBhdMtfaPw | both |

Film 7's setup card shows `git clone ... && npm ci` only. The building tools also need `npm install --no-save puppeteer@24`, which the guide states.

Owner rules: the last card thanks "Adithya S (India) and Syafiee MR (Malaysia)" (MR; earlier films keep MF). Batch README updates until films are done unless told otherwise. He uploads and sends the link.

### Open, in the order to take them
1. ~~Offline: one visit not enough~~ FIXED 2026-12-27, live (bim-ootb #4421, W-OFFLINE-FIRST-VISIT; record §FIRST-VISIT of `prompts/OFFLINE_HUB_SW_SCOPE_GAP.md`). The guide note says one visit. The root Hub is still dead offline (top of that file). **Offline guarantee for the Viewer** also live (bim-ootb #4425, W-OFFLINE-GUARANTEE); ERP too (bim-ootb #4427).
2. ERP faults from film 3 (`prompts/ERP_FIRST_SETUP_GUIDE.md` on `film/new-company-erp`): new company tax 9 % (iDempiere 0; twin rule), no cash book, POS order cannot complete, product flash after save, Trial Balance raw names. A tax fix means retaking film 3.
3. Guides wrong on the live UI: Modeller first steps, ERP first setup, Till, Offline (lists in each film branch's notes).
4. Film 6. Then list older films that show outdated screens.
5. Beta: ~~give the nightly run its test browser~~ DONE 2026-12-29: `cd ~/bim-compiler && npx puppeteer browsers install` put Chrome 147.0.7727.57 in `~/.cache/puppeteer` (puppeteer 24.42.0 wants that build; 148 alone did not serve it); a headless launch from `~/bim-compiler/node_modules` prints `LAUNCH OK Chrome/147.0.7727.57`. The nightly itself has not run since: read its next run before calling it clear. Then measure the Viewer.
6. ~~bim-ootb #4412: a known-red row for `witness_lf_formfields`~~ MERGED 2026-12-28.
7. Smaller: `erp/page_status.js` redraws every second (a Retry press may be lost, unmeasured); projects folded before the fix keep level P.

### Waiting for the owner
- "How close?" chart: `scripts/trilogy_gauge/how_close.py` (branch `scripts/trilogy-gauge`, not merged), image `~/Pictures/How_Close_Kernel_BIM_ERP_OOTB_2026-12-27.png`. Modeller figures are recorded; the rest are estimates and proposed pending items. Where to publish it is undecided.
- YouTube API editing of titles and "not made for kids": offered, not set up.
