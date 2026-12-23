-- PILOT-ONLY (idempiere_pilot, local copy). The Bridge's read types keep a FREE Filter parameter (ws_changelog_read.sql, ws_shopday_readtypes.sql declare them so).
-- Three of them were found with Filter = Constant '1=1' (changed 2026-11-03 by an early version of iDempiereOOTB bimootb_setup_poc.sql, which now changes only its own BIMOOTB_Query_* clones):
-- a where clause sent to such a type is dropped, so a read by Value returned every row (witness_client_ctx: 82 products for one Value, AMBIGUOUS). Spec: prompts/SQLiteIDEMPIERE.md §G6-p.5.
-- Idempotent. After apply: curl -X POST http://127.0.0.1:8097/ -d '{"op":"cachereset","tables":["WS_WebServiceType","WS_WebService_Para"]}'
SET search_path=adempiere;
UPDATE ws_webservice_para p SET parametertype='F', constantvalue=NULL, updated=now()
  FROM ws_webservicetype t
 WHERE t.ws_webservicetype_id=p.ws_webservicetype_id AND t.value IN ('QueryMProduct','QueryMProductCategory','QueryCProject')
   AND p.parametername='Filter' AND p.parametertype<>'F';
