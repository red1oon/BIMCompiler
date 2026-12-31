-- PILOT-ONLY (idempiere_pilot). prompts/datacentre_cabling.md §A0: AD_Process 225 "Generate PO from Project" (menu: Project Management) callable through run_process. WebService configuration only.
-- Pattern: ws_nc2_finreport.sql. Idempotent. Apply: docker exec -i postgres psql -U postgres -d idempiere_pilot -v ON_ERROR_STOP=1 < this ; restart the pilot (WS config is cached).
SET search_path=adempiere;
DO $$
DECLARE tid int;
BEGIN
  IF EXISTS (SELECT 1 FROM ws_webservicetype WHERE value='Bridge_RunProcess_ProjectGenPO') THEN RETURN; END IF;
  tid := nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebServiceType')::int,'N'::varchar);
  INSERT INTO ws_webservicetype(ad_client_id,ad_org_id,created,createdby,updated,updatedby,isactive,name,value,ws_webservice_id,ws_webservicemethod_id,ws_webservicetype_id,ws_webservicetype_uu,description)
  VALUES (11,0,now(),100,now(),100,'Y','Bridge_RunProcess_ProjectGenPO','Bridge_RunProcess_ProjectGenPO',50001,(SELECT ws_webservicemethod_id FROM ws_webservicemethod WHERE value='runProcess'),tid,gen_random_uuid(),'Bridge: Generate PO from Project');
  INSERT INTO ws_webservicetypeaccess(ad_client_id,ad_org_id,ad_role_id,created,createdby,updated,updatedby,isactive,isreadwrite,ws_webservicetype_id,ws_webservicetypeaccess_uu)
  VALUES (11,0,102,now(),100,now(),100,'Y','Y',tid,gen_random_uuid());
  INSERT INTO ws_webservice_para(ad_client_id,ad_org_id,constantvalue,created,createdby,isactive,parametername,parametertype,updated,updatedby,ws_webservice_para_id,ws_webservicetype_id,ws_webservice_para_uu)
  SELECT 11,0,v.cv,now(),100,'Y',v.pn,v.pt,now(),100,nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebService_Para')::int,'N'::varchar),tid,gen_random_uuid()
  FROM (VALUES ('AD_Process_ID','C','225'),('AD_Menu_ID','F',NULL),('AD_Record_ID','F',NULL),('C_Project_ID','F',NULL),('C_ProjectPhase_ID','F',NULL),('C_ProjectLine_ID','F',NULL),('ConsolidateDocument','F',NULL)) AS v(pn,pt,cv);
END $$;
SELECT value FROM ws_webservicetype WHERE value='Bridge_RunProcess_ProjectGenPO';
