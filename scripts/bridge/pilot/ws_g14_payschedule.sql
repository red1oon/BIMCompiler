-- PILOT-ONLY. bim-compiler prompts/SQLiteIDEMPIERE.md §G14 (payment term validity): the web-service types payterm_legacy.js writes through. Same generator as ws_nc6_masters.sql, plus deleteData
-- (stock DeleteBPartner's shape) and the run_process type of AD_Process 243 (C_PaymentTerm Validate). Idempotent. Role 102 (GardenWorld Admin).
-- No restart: reset the caches of WS_WebServiceType and WS_WebServiceTypeAccess through the oracle bundle.
SET search_path=adempiere;
DO $$
DECLARE d record; tid int; t int; m text; mid int;
BEGIN
  FOR d IN SELECT * FROM (VALUES ('C_PaymentTerm'),('C_PaySchedule')) AS v(tbl) LOOP
    t := (SELECT ad_table_id FROM ad_table WHERE tablename=d.tbl);
    FOREACH m IN ARRAY ARRAY['createData','updateData','deleteData'] LOOP
      IF EXISTS (SELECT 1 FROM ws_webservicetype WHERE value='Bridge_'||m||'_'||d.tbl) THEN CONTINUE; END IF;
      mid := CASE m WHEN 'createData' THEN 50024 WHEN 'updateData' THEN 50025 ELSE 50026 END;
      tid := nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebServiceType')::int,'N'::varchar);
      INSERT INTO ws_webservicetype(ad_client_id,ad_org_id,created,createdby,updated,updatedby,isactive,name,value,ws_webservice_id,ws_webservicemethod_id,ws_webservicetype_id,ws_webservicetype_uu,ad_table_id,description)
      VALUES (0,0,now(),100,now(),100,'Y','Bridge_'||m||'_'||d.tbl,'Bridge_'||m||'_'||d.tbl,50001,mid,tid,gen_random_uuid(),t,'Bridge: '||m||' '||d.tbl);
      INSERT INTO ws_webservicetypeaccess(ad_client_id,ad_org_id,ad_role_id,created,createdby,updated,updatedby,isactive,isreadwrite,ws_webservicetype_id,ws_webservicetypeaccess_uu)
      VALUES (11,0,102,now(),100,now(),100,'Y','Y',tid,gen_random_uuid());
      INSERT INTO ws_webservice_para(ad_client_id,ad_org_id,constantvalue,created,createdby,isactive,parametername,parametertype,updated,updatedby,ws_webservice_para_id,ws_webservicetype_id,ws_webservice_para_uu)
      SELECT 0,0,v.cv,now(),100,'Y',v.pn,v.pt,now(),100,nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebService_Para')::int,'N'::varchar),tid,gen_random_uuid()
      FROM (VALUES ('TableName','C',d.tbl),('RecordID','F',NULL),('Action','C',CASE m WHEN 'createData' THEN 'Create' WHEN 'updateData' THEN 'Update' ELSE 'Delete' END)) AS v(pn,pt,cv);
      IF m <> 'deleteData' THEN
        INSERT INTO ws_webservicefieldinput(ad_client_id,ad_org_id,ad_column_id,ws_webservicetype_id,ad_reference_id,ws_webservicefieldinput_id,ws_webservicefieldinput_uu,createdby,updatedby)
        SELECT 0,0,c.ad_column_id,tid,c.ad_reference_id,nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebServiceFieldInput')::int,'N'::varchar),gen_random_uuid(),100,100
        FROM ad_column c WHERE c.ad_table_id=t AND c.isactive='Y' AND c.columnsql IS NULL AND c.ad_reference_id<>28;
      END IF;
    END LOOP;
  END LOOP;
  IF NOT EXISTS (SELECT 1 FROM ws_webservicetype WHERE value='Bridge_RunProcess_PaymentTermValidate') THEN
    tid := nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebServiceType')::int,'N'::varchar);
    INSERT INTO ws_webservicetype(ad_client_id,ad_org_id,created,createdby,updated,updatedby,isactive,name,value,ws_webservice_id,ws_webservicemethod_id,ws_webservicetype_id,ws_webservicetype_uu)
    VALUES (0,0,now(),100,now(),100,'Y','Bridge_RunProcess_PaymentTermValidate','Bridge_RunProcess_PaymentTermValidate',50001,50022,tid,gen_random_uuid());
    INSERT INTO ws_webservicetypeaccess(ad_client_id,ad_org_id,ad_role_id,created,createdby,updated,updatedby,isactive,isreadwrite,ws_webservicetype_id,ws_webservicetypeaccess_uu)
    VALUES (11,0,102,now(),100,now(),100,'Y','Y',tid,gen_random_uuid());
    INSERT INTO ws_webservice_para(ad_client_id,ad_org_id,constantvalue,created,createdby,isactive,parametername,parametertype,updated,updatedby,ws_webservice_para_id,ws_webservicetype_id,ws_webservice_para_uu)
    SELECT 0,0,v.cv,now(),100,'Y',v.pn,v.pt,now(),100,nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebService_Para')::int,'N'::varchar),tid,gen_random_uuid()
    FROM (VALUES ('AD_Process_ID','C','243'),('AD_Menu_ID','F',''),('AD_Record_ID','F','')) AS v(pn,pt,cv);
  END IF;
END $$;
SELECT value FROM ws_webservicetype WHERE value LIKE 'Bridge%\_C\_Pay%' OR value='Bridge_RunProcess_PaymentTermValidate' ORDER BY 1;
