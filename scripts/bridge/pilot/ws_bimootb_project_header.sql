-- PILOT-ONLY config rows (owner standing authorisation 2026-10-13: "You can inject any new type needed for WS. We are to follow exact L&F of legacy at least in shape and context.").
-- bim-compiler prompts/datacentre_cabling.md §B7.5. The viewer's push to a real iDempiere needs two things its plugin (org.idempiere.bimootb, 2Pack 13.1.0 / 13.1.1) does not list:
--   (a) SalesRep_ID, M_Warehouse_ID, C_PaymentTerm_ID as allowed inputs of BIMOOTB_Create_C_Project: the push sends "@#SalesRep_ID" and so on, the server reads them from ITS login, as its own Project
--       window does for a New record (GridField.getDefault step 5). Without them Generate PO refuses the project.
--   (b) BIMOOTB_Update_C_ProjectLine, updateData on C_ProjectLine, inputs PlannedQty, PlannedPrice, Description: a cable whose length changed.
-- Same shape as the 13.1.0 family and as ws_bimootb_project_note.sql (System level, client 0, access through the master role "BIM OOTB Push"). Idempotent; config rows only.
-- Apply: docker exec -i postgres psql -U postgres -d idempiere_pilot -v ON_ERROR_STOP=1 < this ; then restart the pilot (web-service types are cached for an hour).
SET search_path=adempiere;
DO $$
DECLARE tc int; tu int; role int; n int := 0; r record;
BEGIN
  SELECT ws_webservicetype_id INTO tc FROM ws_webservicetype WHERE value='BIMOOTB_Create_C_Project';
  SELECT ad_role_id INTO role FROM ad_role WHERE ad_client_id=0 AND name='BIM OOTB Push';
  IF tc IS NULL OR role IS NULL THEN RAISE EXCEPTION 'BIMOOTB_Create_C_Project or the role "BIM OOTB Push" is missing: install 2Pack_13.1.0 first'; END IF;

  -- (a)
  FOR r IN SELECT c.ad_column_id, v.uu FROM (VALUES ('SalesRep_ID','34122937-74dd-4f3b-8e0f-5542600ba936'),('M_Warehouse_ID','f9aa2bee-8d12-4a8c-9496-e53b73a21f8a'),('C_PaymentTerm_ID','37b3b217-5fa5-42b3-901e-519864e6cd0a')) AS v(col,uu)
           JOIN ad_column c ON c.columnname=v.col AND c.ad_table_id=(SELECT ad_table_id FROM ad_table WHERE tablename='C_Project')
           WHERE NOT EXISTS (SELECT 1 FROM ws_webservicefieldinput f WHERE f.ws_webservicetype_id=tc AND f.ad_column_id=c.ad_column_id) LOOP
    INSERT INTO ws_webservicefieldinput(ad_client_id,ad_org_id,created,createdby,isactive,updated,updatedby,ws_webservicefieldinput_id,ws_webservicetype_id,ad_column_id,ws_webservicefieldinput_uu)
    VALUES (0,0,now(),100,'Y',now(),100,nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebServiceFieldInput' AND istableid='Y')::int,'N'::varchar),tc,r.ad_column_id,r.uu::uuid); n := n + 1;
  END LOOP;

  -- (b)
  SELECT ws_webservicetype_id INTO tu FROM ws_webservicetype WHERE value='BIMOOTB_Update_C_ProjectLine';
  IF tu IS NULL THEN
    tu := nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebServiceType')::int,'N'::varchar);
    INSERT INTO ws_webservicetype(ad_client_id,ad_org_id,created,createdby,updated,updatedby,isactive,name,value,description,ws_webservice_id,ws_webservicemethod_id,ws_webservicetype_id,ws_webservicetype_uu,ad_table_id)
    VALUES (0,0,now(),100,now(),100,'Y','BIMOOTB_Update_C_ProjectLine','BIMOOTB_Update_C_ProjectLine','BIM OOTB push (org.idempiere.bimootb)',50001,
            (SELECT ws_webservicemethod_id FROM ws_webservicemethod WHERE value='updateData'),tu,'dce8db89-72a4-4ccf-8fc5-4de9c945b830',(SELECT ad_table_id FROM ad_table WHERE tablename='C_ProjectLine')); n := n + 1;
    INSERT INTO ws_webservice_para(ad_client_id,ad_org_id,constantvalue,created,createdby,isactive,parametername,parametertype,updated,updatedby,ws_webservice_para_id,ws_webservicetype_id,ws_webservice_para_uu)
    SELECT 0,0,v.cv,now(),100,'Y',v.pn,v.pt,now(),100,nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebService_Para' AND istableid='Y')::int,'N'::varchar),tu,v.uu::uuid
    FROM (VALUES ('TableName','C','C_ProjectLine','945742f4-bba3-4fa6-8d2c-055588dda8dc'),('RecordID','F',NULL,'45555ab7-dbc7-4cdf-a3ef-e58e7c50bf26'),('Action','C','Update','72cd3343-4bd4-4fb9-8b24-1e61d8f46452')) AS v(pn,pt,cv,uu);
    INSERT INTO ws_webservicefieldinput(ad_client_id,ad_org_id,created,createdby,isactive,updated,updatedby,ws_webservicefieldinput_id,ws_webservicetype_id,ad_column_id,ws_webservicefieldinput_uu)
    SELECT 0,0,now(),100,'Y',now(),100,nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='WS_WebServiceFieldInput' AND istableid='Y')::int,'N'::varchar),tu,c.ad_column_id,v.uu::uuid
    FROM (VALUES ('PlannedQty','5478e6e4-0c68-4564-b14c-185b332ac1f3'),('PlannedPrice','285b8819-7513-492a-94ad-4f4e3719100e'),('Description','6b498004-40c9-49b5-be39-69a3288c6285')) AS v(col,uu) JOIN ad_column c ON c.columnname=v.col AND c.ad_table_id=(SELECT ad_table_id FROM ad_table WHERE tablename='C_ProjectLine');
    INSERT INTO ws_webservicetypeaccess(ad_client_id,ad_org_id,ad_role_id,created,createdby,updated,updatedby,isactive,isreadwrite,ws_webservicetype_id,ws_webservicetypeaccess_uu)
    VALUES (0,0,role,now(),100,now(),100,'Y','Y',tu,gen_random_uuid());
  END IF;
  RAISE NOTICE '§BIMOOTB_HEADER_SETUP rows_added=% header_inputs=% line_update_type=% line_update_inputs=% paras=% access=%', n,
    (SELECT count(*) FROM ws_webservicefieldinput f JOIN ad_column c ON c.ad_column_id=f.ad_column_id WHERE f.ws_webservicetype_id=tc AND c.columnname IN ('SalesRep_ID','M_Warehouse_ID','C_PaymentTerm_ID')),
    tu, (SELECT count(*) FROM ws_webservicefieldinput WHERE ws_webservicetype_id=tu), (SELECT count(*) FROM ws_webservice_para WHERE ws_webservicetype_id=tu), (SELECT count(*) FROM ws_webservicetypeaccess WHERE ws_webservicetype_id=tu);
END $$;
