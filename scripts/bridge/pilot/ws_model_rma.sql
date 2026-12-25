-- PILOT-ONLY. The READ types the return-cycle arm (cycle_rma.js, M3_ONLY=RMA) needs beside ws_shopday_rma.sql (M_RMA / M_RMALine) and ws_port_four.sql (M_InOutConfirm doc action).
--   QueryMInOutConfirm, QueryMInOutLineMA, QueryMRMATax, QueryMCostQueue: Read, every non-virtual column. WebService configuration only (D6), no core row. Idempotent.
--   Apply:  docker exec -i postgres psql -U postgres -d idempiere_pilot -v ON_ERROR_STOP=1 < ws_model_rma.sql ; then
--           curl -X POST http://127.0.0.1:8097/ -d '{"op":"cachereset","tables":["WS_WebServiceType","WS_WebServiceTypeAccess"]}'
SET search_path=adempiere;
DO $$
DECLARE d record; tid int; t int; col record;
BEGIN
  FOR d IN SELECT * FROM (VALUES
      ('QueryMInOutConfirm','M_InOutConfirm','queryData'), ('QueryMInOutLineMA','M_InOutLineMA','queryData'), ('QueryMRMATax','M_RMATax','queryData'), ('QueryMCostQueue','M_CostQueue','queryData')) AS v(val,tbl,m) LOOP
    IF EXISTS (SELECT 1 FROM ws_webservicetype WHERE value=d.val) THEN CONTINUE; END IF;
    t := (SELECT ad_table_id FROM ad_table WHERE tablename=d.tbl);
    IF t IS NULL THEN RAISE NOTICE 'skip % (no AD_Table)', d.val; CONTINUE; END IF;
    tid := nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebServiceType')::int,'N'::varchar);
    INSERT INTO ws_webservicetype(ad_client_id,ad_org_id,created,createdby,updated,updatedby,isactive,name,value,ws_webservice_id,ws_webservicemethod_id,ws_webservicetype_id,ws_webservicetype_uu,ad_table_id,description)
    VALUES (0,0,now(),100,now(),100,'Y',d.val,d.val,50001,(SELECT ws_webservicemethod_id FROM ws_webservicemethod WHERE value=d.m),tid,gen_random_uuid(),t,'Bridge: '||d.m||' '||d.tbl);
    INSERT INTO ws_webservicetypeaccess(ad_client_id,ad_org_id,ad_role_id,created,createdby,updated,updatedby,isactive,isreadwrite,ws_webservicetype_id,ws_webservicetypeaccess_uu)
    VALUES (11,0,102,now(),100,now(),100,'Y',CASE d.m WHEN 'queryData' THEN 'N' ELSE 'Y' END,tid,gen_random_uuid());
    IF d.m = 'queryData' THEN
      INSERT INTO ws_webservice_para(ad_client_id,ad_org_id,constantvalue,created,createdby,isactive,parametername,parametertype,updated,updatedby,ws_webservice_para_id,ws_webservicetype_id,ws_webservice_para_uu)
      SELECT 0,0,v.cv,now(),100,'Y',v.pn,v.pt,now(),100,nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebService_Para')::int,'N'::varchar),tid,gen_random_uuid()
      FROM (VALUES ('TableName','C',d.tbl),('Action','C','Read'),('RecordID','F',NULL),('Filter','F',NULL)) AS v(pn,pt,cv);
      FOR col IN SELECT ad_column_id FROM ad_column WHERE ad_table_id=t AND isactive='Y' AND columnsql IS NULL LOOP
        INSERT INTO ws_webservicefieldoutput(ad_client_id,ad_column_id,ad_org_id,created,createdby,isactive,updated,updatedby,ws_webservicefieldoutput_id,ws_webservicetype_id,ws_webservicefieldoutput_uu)
        VALUES (0,col.ad_column_id,0,now(),100,'Y',now(),100,nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebServiceFieldOutput')::int,'N'::varchar),tid,gen_random_uuid());
      END LOOP;
    END IF;
  END LOOP;
END $$;
SELECT value FROM ws_webservicetype WHERE value IN ('QueryMInOutConfirm','QueryMInOutLineMA','QueryMRMATax','QueryMCostQueue') ORDER BY 1;
