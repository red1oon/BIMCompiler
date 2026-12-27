# ⚠ DO NOT REMOVE — scope: scripts for the guides that have no film yet (owner 2026-12-27). Read the log after every run.

Status: **SCRIPTS DRAFTED, nothing recorded.** Owner reads and corrects the voice lines before any take.
House rules for every film here: `prompts/FILM_NARRATION.md` (split screen and real key sounds, show it working,
SQLite voiced "S Q Lite", guide link on the last card and in the hand-over message, closer `scripts/film_closer/`).
Every number below is quoted from the guide. A take must show the same number from its own log, or the line changes.
After a film is uploaded, add its `▶ Watch` line under the guide's title.

Order to make them (my recommendation): 1 Modeller, 2 Ask, 3 New company, 4 Till, 5 Offline, 6 IFC export. 7 can be skipped.

Voices: **Q** asks, **A** answers.

---

## 1. Modeller, first steps (~2 min) — `docs/ModellerFirstSteps.md`
| On screen | Voice |
|:--|:--|
| Empty Modeller, Open, Duplex, Fit | Q: I have never used a modeller. Where do I start? A: Open a house. One click. |
| Click the low wall, Move, drag the red arrow | Q: Can I break it? A: Move a wall. |
| Ctrl+Z, wall returns | A: One key puts it back. |
| Save, status line | A: It checks for clashes, then saves. |
| Stretch the wall, hover: material change line | Q: What did that change cost? A: It says so on the wall: 127 more in material. A projection, not a quote. |
| ERP ▸ Project Order, Generate, Open in ERP | A: And one button makes it a project order. |
| Guide card | A: Ten minutes, every step is written down. |

## 2. Viewer Ask, first steps (~1.5 min) — `docs/AskFirstSteps.md`
| On screen | Voice |
|:--|:--|
| Front door, Terminal loads, status line | Q: A building this big, and I just want answers. A: 48,428 elements, in a browser tab. |
| F, Ask, the question list | Q: What may I ask? A: What is listed. |
| `cost MEP`, materials card | A: Materials for services: 2,038,000. |
| `clash ARC MEP` | A: 114 real clashes. Box overlaps alone would say 200. |
| `exit` | A: The way out from the worst room: 105.6 metres. |
| `schedule` | A: And the programme: 122 days. |
| Save .xlsx, open the file | A: Take the answers to your own AI. |

## 3. A new company in the ERP (~2 min) — `docs/ERP_FirstSetup.md`
| On screen | Voice |
|:--|:--|
| Sign-in card | Q: I need books for a new company. Do I install something? A: No. Open the page. |
| System Administrator, Initial Tenant Setup, currency MYR | A: Name it, pick a currency. The company is born. |
| New customer, vendor, product | A: A customer, a vendor, something to sell. |
| Address, sales order, Complete | Q: A real order? A: Completed. |
| Journal of an invoice, Trial Balance | A: And the books balance. |
| Backup, wipe, restore (guide step 13) | Q: And if the browser is wiped? A: Restore from your backup: 47 changes came back in the test. |

## 4. Till and kitchen (~1.5 min) — `docs/TillUserGuide.md`
| On screen | Voice |
|:--|:--|
| till.html, tap a name | Q: Can a cashier use this today? A: Tap your name. |
| Sales: chair, hoe, two rose bushes | A: Tap what they buy. 104.25. |
| 10 then Line discount | A: Ten per cent off that line. |
| Card part payment then cash, change pop-up | A: Pay two ways. The change is worked out. |
| Receipt | A: The receipt you know. |
| Send Order, kitchen.html marks done | Q: And the kitchen? A: It sees the order, and answers back. |
| Trial notice card | A: In one browser this is a trial on demo data. A shop needs the set-up in the guide. |

## 5. Working with the network off (~1.5 min) — `docs/OFFLINE_INSTALL_GUIDE.md`
| On screen | Voice |
|:--|:--|
| Open the Viewer and the ERP once, open one building | Q: The site has no signal. A: Open what you need once, while you have it. |
| Network off (show the switch) | A: Now pull the plug. |
| Reload the Viewer bookmark, building renders | A: The building is still there. |
| ERP: complete a sale | A: A sale completes, and posts, on this machine. |
| Cold visit to the front door fails | Q: Anything that does not work? A: Yes. Start from your bookmark, not the front door. |

Film the app bookmarks, not the downloaded ZIP: the guide says the ZIP copy keeps no offline copy of its own.

## 6. Exporting IFC so it opens (~1.5 min) — `docs/IFC_ExportGuide.md`
| On screen | Voice |
|:--|:--|
| A large file opens: building looks whole, services missing | Q: It opened. So it is fine? A: No. It showed 3,955 of 66,214 elements, and no error. |
| Revit export dialog: tick solid models | A: Export solids, not triangles. |
| Property Sets tab: untick | A: Send only the data you owe. |
| One file per discipline | A: One file per discipline, never one giant file. |
| The guide's check step, then a clean open | A: Check it before you send it. |

Before filming: use a public model for every screen and name no client project. The Revit dialog needs a
recording the owner already has; no new Revit visit.

## 7. Systems installer (optional, ~1 min) — `docs/SYSTEMS_INSTALLER_GUIDE.md`
The guide itself says most people can skip it (the old Java path). Recommended: no film. If wanted:
| On screen | Voice |
|:--|:--|
| Front door, About, Run it yourself | Q: Do I need Java? A: No. The app is a folder and a small web server. |
| Terminal: clone, Maven compile, test gate | A: The original compiler is still here for those who want to build it. |

## §FILM-2-BUILD — "Viewer Ask, first steps", built 2026-12-27 (NOT uploaded; owner views first)

Builder `scripts/film_viewer_ask_first_steps/` (`bash run.sh take.js <out> <log>` = the take on the live pages + the saved file in LibreOffice Calc, all on Xvfb; `bash build.sh vN` = voice, cut, closer, checks).
Film `~/Videos/Viewer_Ask_First_Steps_EN_v3_2026-12-27.mp4` (95 s; `_phone.mp4` beside it; v1, v2 are earlier cuts). Logs `~/.cache/film_viewer_ask/logs/`: read them after every run. v3 = `§FILM_CHECKS PASS`.
Voice lines changed, each from the take's own log (same numbers on two takes and one probe):
1. "48,428 elements, in a browser tab." → **"48,384 elements drawn, in a browser tab."** (the status line; 44 duplicate shapes are not drawn twice, `§DUP_SHELL hidden=44 of=48428`).
2. "114 real clashes. Box overlaps alone would say 200." → **"199 … 303."** (200 was one page of results read as the total; bim-ootb `470aa6ceb`, WO-20, removed that path).
3. "And the programme: 122 days." → **"100 days."** (`§ASK_ANSWER id=schedule_4d … days=100`; labour USD 1,737,403).

Guide `docs/AskFirstSteps.md` is out of date on the live page (fix before posting the film; its link is on the last card):
- Step 1: a first-time visitor meets the red / blue pill before "Buildings / IFC"; the status reads 48,384 elements, not 48,428.
- Step 5: 199 clashes (303 box overlaps: 104 cleared), not 114 (200 : 86).  Step 7: 100 days, labour 1,737,403, not 122 days, 1,721,750.
- Step 8: the file is about 36 KB, not 30 KB.  Steps 5–7: the new card is below the visible list, the user has to scroll.
- Screenshots 6 and 8 show the old numbers.  Steps 4 (2,038,000) and 6 (105.6 m, 5 doors, 10 alternatives) still match.
App findings (not fixed): bim-ootb `prompts/FIND_ASK_ANSWERS.md` §FILM-ASK-FINDINGS F1–F3 (local branch `film/viewer-ask-findings`).
