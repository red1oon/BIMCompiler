-- §G4 (prompts/SQLiteIDEMPIERE.md §G4-SPEC, bridge arm; WS types on the pilot pre-authorised 2026-10-13 "You can inject any new type needed for WS"; idempotent config rows).
-- runProcess type for AD_Process 310 (Trial Balance, org.compiere.report.TrialBalance): legacy runs its OWN TrialBalance.java and leaves T_TrialBalance rows for the instance,
-- which scripts/bridge/g4_trialbalance_bridge.js compares with the twin's port over the same pilot Fact_Acct rows. A range parameter's second value is field <Column>_2 (Process.java:536-545).
-- Apply: docker exec -i postgres psql -U postgres -d idempiere_pilot -v ON_ERROR_STOP=1 < ws_g4_trialbalance.sql ; restart the server (WS config is cached)
SET search_path=adempiere;
BEGIN;
DELETE FROM ws_webservice_para WHERE ws_webservicetype_id=1200100;
DELETE FROM ws_webservicetypeaccess WHERE ws_webservicetype_id=1200100;
DELETE FROM ws_webservicetype WHERE ws_webservicetype_id=1200100;
INSERT INTO ws_webservicetype (ad_client_id,ad_org_id,ad_table_id,isactive,name,value,ws_webservice_id,ws_webservicemethod_id,ws_webservicetype_id,ws_webservicetype_uu,created,createdby,updated,updatedby)
 VALUES (0,0,NULL,'Y','Bridge_RunProcess_TrialBalance','Bridge_RunProcess_TrialBalance',50001,50022,1200100,gen_random_uuid(),now(),100,now(),100);
INSERT INTO ws_webservice_para (ad_client_id,ad_org_id,constantvalue,parametername,parametertype,ws_webservice_para_id,ws_webservicetype_id,ws_webservice_para_uu,createdby,updatedby) VALUES
 (0,0,'310','AD_Process_ID','C',1200300,1200100,gen_random_uuid(),100,100),
 (0,0,'','AD_Menu_ID','F',1200301,1200100,gen_random_uuid(),100,100),
 (0,0,'','AD_Record_ID','F',1200302,1200100,gen_random_uuid(),100,100),
 (0,0,'','C_AcctSchema_ID','F',1200303,1200100,gen_random_uuid(),100,100),
 (0,0,'','PostingType','F',1200304,1200100,gen_random_uuid(),100,100),
 (0,0,'','DateAcct','F',1200305,1200100,gen_random_uuid(),100,100),
 (0,0,'','DateAcct_2','F',1200306,1200100,gen_random_uuid(),100,100),
 (0,0,'','C_Period_ID','F',1200307,1200100,gen_random_uuid(),100,100),
 (0,0,'','Account_ID','F',1200308,1200100,gen_random_uuid(),100,100);
INSERT INTO ws_webservicetypeaccess (ad_client_id,ad_org_id,ad_role_id,createdby,updatedby,ws_webservicetype_id,ws_webservicetypeaccess_uu)
 SELECT 0,0,r,100,100,1200100,gen_random_uuid() FROM (VALUES (0),(102)) v(r);
COMMIT;
SELECT value FROM ws_webservicetype WHERE ws_webservicetype_id=1200100;
