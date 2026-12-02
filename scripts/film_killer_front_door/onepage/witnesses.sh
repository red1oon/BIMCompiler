#!/bin/bash
# ⚠ DO NOT REMOVE — FILM v2 ONE PAGE: run the witnesses whose verdict lines the credits card quotes. READ every log; an exit code is not evidence.
# Usage: OOTB=<bim-ootb worktree at origin/main> LOGD=<dir> ./witnesses.sh        (headless, CPU only, DBUS unset, no paid call)
set -u; OOTB=${OOTB:?set OOTB}; LOGD=${LOGD:?set LOGD}; mkdir -p $LOGD; cd $OOTB
LIVE=https://red1oon.github.io/bim-ootb/
if [ "${FILM:-}" = ei1 ]; then   # When do I need E-Invoice? CH 0 (EINVOICE_MY §18): the Do-I-have-to page (node + its page, with its planted faults), the batch file, the answer back, the QR (node, with planted faults), the real ERP page served from this tree (L7-L10)
  EINV_MUTANTS=1 env -u DBUS_SESSION_BUS_ADDRESS node einvois/tests/witness_einv_perlu.js > $LOGD/w_perlu_local.log 2>&1
  EINV_MUTANTS=1 node erp/tests/witness_einv_batch.js > $LOGD/w_batch_local.log 2>&1
  EINV_MUTANTS=1 node erp/tests/witness_einv_return.js > $LOGD/w_return_local.log 2>&1
  EINV_MUTANTS=1 node erp/tests/witness_einv_qr.js > $LOGD/w_qr_local.log 2>&1
  env -u DBUS_SESSION_BUS_ADDRESS node erp/tests/witness_einv_shell_live.js > $LOGD/w_einvshell_live_local.log 2>&1
  echo "§WITNESSES_DONE" > $LOGD/w_done.flag; exit 0; fi
if [ "${FILM:-}" = ei0 ]; then   # Malaysian E-Invoice Integration CH 0 (EINVOICE_MY §7): the receiving side on the LIVE site; the plugin shell in node (with its mutants) and on the real page served from this tree
  env -u DBUS_SESSION_BUS_ADDRESS MI_BASE=$LIVE node erp/tests/witness_myinvois.js > $LOGD/w_myinvois_live.log 2>&1
  EINV_MUTANTS=1 node erp/tests/witness_einv_shell.js > $LOGD/w_einvshell_local.log 2>&1
  env -u DBUS_SESSION_BUS_ADDRESS node erp/tests/witness_einv_shell_live.js > $LOGD/w_einvshell_live_local.log 2>&1
  echo "§WITNESSES_DONE" > $LOGD/w_done.flag; exit 0; fi
if [ "${FILM:-}" = 9 ]; then   # FILM 9 HISTORY (PDF_EDITING_BASICS F2/F3/F4): W-HISTORY-SCRUB, W-VERIFY, W-EXPLAIN, W-MERGE-COPIES on THIS main checkout (mutants on), and W-PDF-OFFLINE; the build's LIVE_EQ_MAIN proves the live site serves the same files
  for w in history_scrub:HS verify:VF explain:EX merge_copies:MC; do n=${w%%:*}; P=${w##*:}; env -u DBUS_SESSION_BUS_ADDRESS ${P}_MUTANTS=1 node pdf/tests/witness_$n.js > $LOGD/w_$n.log 2>&1; done
  env -u DBUS_SESSION_BUS_ADDRESS node pdf/tests/witness_pdf_offline.js > $LOGD/w_pdf_offline.log 2>&1
  echo "§WITNESSES_DONE" > $LOGD/w_done.flag; exit 0; fi
if [ "${FILM:-}" = 11 ]; then   # FILM 11 XLS (XLS_LOCAL_EDITOR X6): the /xls witnesses on THIS main checkout (none takes a *_URL; the build's LIVE_EQ_MAIN proves the live site serves the same files), mutants on; LibreOffice Calc from xls/tests/lo_setup.sh (private temp dir; if it cannot run the witnesses print INCONCLUSIVE)
  export XLP_LO_RUN=$(sh xls/tests/lo_setup.sh 2>$LOGD/w_lo_setup.err | tail -1); echo "§FILM11_LO_RUN $XLP_LO_RUN" > $LOGD/w_lo_setup.log
  env -u DBUS_SESSION_BUS_ADDRESS XLS_MUTANTS=1 node xls/tests/witness_xls_page.js > $LOGD/w_xls_page.log 2>&1
  env -u DBUS_SESSION_BUS_ADDRESS XLS_MUTANTS=1 node xls/tests/witness_xls_offline.js > $LOGD/w_xls_offline.log 2>&1
  env -u DBUS_SESSION_BUS_ADDRESS XLS_MUTANTS=1 node xls/tests/witness_xls_calc.js > $LOGD/w_xls_calc.log 2>&1
  node xls/tests/witness_xlsx_patch.js > $LOGD/w_xlsx_patch.log 2>&1   # the witness itself (its verdict + the 100,000-row §XLP-PERF line); with XLP_MUTANTS=1 it prints only the mutant sweep, kept in its own log
  XLP_MUTANTS=1 node xls/tests/witness_xlsx_patch.js > $LOGD/w_xlsx_patch_mut.log 2>&1
  XLS_MUTANTS=1 node erp/tests/witness_sheet_checkpoint.js > $LOGD/w_sheet_checkpoint.log 2>&1
  echo "§WITNESSES_DONE" > $LOGD/w_done.flag; exit 0; fi
if [ "${FILM:-}" = 10 ]; then   # FILM 10 REDACTION (PDF_EDITING_BASICS F1): W-REDACT and W-AUDIT on THIS main checkout (none takes a *_URL; the build's LIVE_EQ_MAIN proves the live site serves the same files), mutants on, and W-PDF-OFFLINE
  env -u DBUS_SESSION_BUS_ADDRESS RDX_MUTANTS=1 node pdf/tests/witness_redact.js > $LOGD/w_redact.log 2>&1
  env -u DBUS_SESSION_BUS_ADDRESS AUD_MUTANTS=1 node pdf/tests/witness_audit.js > $LOGD/w_audit.log 2>&1
  env -u DBUS_SESSION_BUS_ADDRESS node pdf/tests/witness_pdf_offline.js > $LOGD/w_pdf_offline.log 2>&1
  echo "§WITNESSES_DONE" > $LOGD/w_done.flag; exit 0; fi
if [ "${FILM:-}" = 8 ]; then   # FILM 8 EDITING BASICS (PDF_EDITING_BASICS E1-E4): the five witnesses serve the page from THIS main checkout (none takes a *_URL); the build's own LIVE_EQ_MAIN proves the live site serves the same files
  for w in edit_pages:EPG add_text:ATX pictures_a:PICA pictures_b:PICB form_fill:FF; do n=${w%%:*}; P=${w##*:}; env -u DBUS_SESSION_BUS_ADDRESS ${P}_MUTANTS=1 node pdf/tests/witness_$n.js > $LOGD/w_$n.log 2>&1; done
  env -u DBUS_SESSION_BUS_ADDRESS node pdf/tests/witness_pdf_offline.js > $LOGD/w_pdf_offline.log 2>&1   # rc2: W-PDF-OFFLINE (server stopped, the page's files answer from the service worker): the verdict line is the only thing that lets a card say the network can be off
  echo "§WITNESSES_DONE" > $LOGD/w_done.flag; exit 0; fi
if [ "${FILM:-}" = 7 ]; then   # FILM 7 ANTI PHISHING QR SCANNER (SHEET_FRONT_DOOR §49): W-CODE-BUBBLE against the LIVE site (the PDF page served by GitHub Pages), its own made files
  env -u DBUS_SESSION_BUS_ADDRESS CODEBUB_URL=$LIVE CODEBUB_CORPUS=$HOME/.cache/bim_film4_codes node pdf/tests/witness_code_bubble.js > $LOGD/w_codebub_live.log 2>&1
  echo "§WITNESSES_DONE" > $LOGD/w_done.flag; exit 0; fi
if [ "${FILM:-}" = 4 ]; then
  env -u DBUS_SESSION_BUS_ADDRESS INVCODES_URL=$LIVE INVCODES_CORPUS=$HOME/.cache/bim_film4_codes node pdf/tests/witness_invoice_codes.js > $LOGD/w_invcodes_live.log 2>&1   # the site ROOT, not /pdf/
  echo "§WITNESSES_DONE" > $LOGD/w_done.flag; exit 0; fi
if [ "${FILM:-}" = 5 ]; then
  env -u DBUS_SESSION_BUS_ADDRESS EDSHEET_URL=${LIVE}pdf/ node pdf/tests/witness_edit_sheet.js > $LOGD/w_edsheet_live.log 2>&1
  echo "§WITNESSES_DONE" > $LOGD/w_done.flag; exit 0; fi
if [ "${FILM:-}" = 3 ]; then
  env -u DBUS_SESSION_BUS_ADDRESS PDFORG_URL=${LIVE}pdf/ node pdf/tests/witness_pdf_organise.js > $LOGD/w_pdforg_live.log 2>&1
  env -u DBUS_SESSION_BUS_ADDRESS DOORDROP_BASE=$LIVE node erp/tests/witness_door_drop.js > $LOGD/w_doordrop_live.log 2>&1
  env -u DBUS_SESSION_BUS_ADDRESS XD_BASE=$LIVE XD_PAR=1 XD_LIMIT=6 node erp/tests/witness_xml_drop.js > $LOGD/w_xmldrop_live.log 2>&1   # ONE ERP at a time against the live site (GitHub Pages answers 429 to several at once)
  echo "§WITNESSES_DONE" > $LOGD/w_done.flag; exit 0; fi
if [ "${FILM:-}" = 2 ]; then env -u DBUS_SESSION_BUS_ADDRESS DOORDROP_BASE=$LIVE node erp/tests/witness_door_drop.js > $LOGD/w_doordrop_live.log 2>&1; echo "§WITNESSES_DONE" > $LOGD/w_done.flag; exit 0; fi
env -u DBUS_SESSION_BUS_ADDRESS EDSHEET_URL=${LIVE}pdf/ node pdf/tests/witness_edit_sheet.js > $LOGD/w_edsheet_live.log 2>&1
[ "${FILM:-}" = 1 ] || env -u DBUS_SESSION_BUS_ADDRESS NINJAPDF_LIVE=$LIVE node erp/tests/witness_ninja_pdf.js > $LOGD/w_ninjapdf_live.log 2>&1
env -u DBUS_SESSION_BUS_ADDRESS PDFM_URL=${LIVE}pdf/ node pdf/tests/witness_pdf_mobile.js > $LOGD/w_pdfm_live.log 2>&1
[ "${FILM:-}" = 1 ] || env -u DBUS_SESSION_BUS_ADDRESS node erp/tests/witness_file_it.js > $LOGD/w_fileit_local.log 2>&1
[ "${FILM:-}" = 1 ] || env -u DBUS_SESSION_BUS_ADDRESS DOORERP_SKIP_OLD=1 node erp/tests/witness_door_erp.js > $LOGD/w_doorerp_local.log 2>&1
echo "§WITNESSES_DONE" > $LOGD/w_done.flag
