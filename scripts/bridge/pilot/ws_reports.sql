-- §LF-REPORT (prompts/ERP_IDEMPIERE_UX_PARITY.md §LF-PROCDLG SLICE 2 part B; WS types on the pilot pre-authorised; idempotent config rows).
-- ONE run_process type for every report on a report view: AD_Process_ID is free, and every parameter name of the active report processes is allowed, with <Column>_2 for a range's second value (Process.java:536-545).
-- Legacy runs its own ReportEngine and answers with the report as an HTML table, which scripts/bridge/report_bridge.js compares with the twin's.
-- Apply: docker exec -i postgres psql -U postgres -d idempiere_pilot -v ON_ERROR_STOP=1 < ws_reports.sql ; restart the server when it has already answered a WS call (WS config is cached)
SET search_path=adempiere;
BEGIN;
DELETE FROM ws_webservice_para WHERE ws_webservicetype_id=1200110;
DELETE FROM ws_webservicetypeaccess WHERE ws_webservicetype_id=1200110;
DELETE FROM ws_webservicetype WHERE ws_webservicetype_id=1200110;
INSERT INTO ws_webservicetype (ad_client_id,ad_org_id,ad_table_id,isactive,name,value,ws_webservice_id,ws_webservicemethod_id,ws_webservicetype_id,ws_webservicetype_uu,created,createdby,updated,updatedby)
 VALUES (0,0,NULL,'Y','Bridge_Report','Bridge_Report',50001,50022,1200110,gen_random_uuid(),now(),100,now(),100);
INSERT INTO ws_webservice_para (ad_client_id,ad_org_id,constantvalue,parametername,parametertype,ws_webservice_para_id,ws_webservicetype_id,ws_webservice_para_uu,createdby,updatedby)
 SELECT 0,0,'',n,'F',1200400+row_number() OVER (ORDER BY n),1200110,gen_random_uuid(),100,100 FROM (
  SELECT DISTINCT pp.columnname AS n FROM ad_process_para pp JOIN ad_process p ON p.ad_process_id=pp.ad_process_id WHERE p.isreport='Y' AND p.ad_reportview_id IS NOT NULL AND pp.isactive='Y'
  UNION SELECT DISTINCT pp.columnname||'_2' FROM ad_process_para pp JOIN ad_process p ON p.ad_process_id=pp.ad_process_id WHERE p.isreport='Y' AND p.ad_reportview_id IS NOT NULL AND pp.isactive='Y' AND pp.isrange='Y'
  UNION SELECT unnest(ARRAY['AD_Process_ID','AD_Menu_ID','AD_Record_ID'])) z;
INSERT INTO ws_webservicetypeaccess (ad_client_id,ad_org_id,ad_role_id,createdby,updatedby,ws_webservicetype_id,ws_webservicetypeaccess_uu)
 SELECT 0,0,r,100,100,1200110,gen_random_uuid() FROM (VALUES (0),(102)) v(r);
COMMIT;
SELECT value,(SELECT count(*) FROM ws_webservice_para WHERE ws_webservicetype_id=1200110) FROM ws_webservicetype WHERE ws_webservicetype_id=1200110;
