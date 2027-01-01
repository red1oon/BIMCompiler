-- POC, PILOT ONLY (snapshot first, restored after): what iDempiere's own Pack Out (AD_Process 50004) needs to build META-INF/2Pack_13.1.2.zip
-- (bim-compiler prompts/datacentre_cabling.md §B7.5; way of working: prompts/BIM_OOTB_LEGACY_IDEMPIERE_INTEGRATION.md §8.2, §8.10 item 3). Same pattern as bimootb_link_packout_poc.sql.
-- Apply first: scripts/bridge/pilot/ws_bimootb_project_note.sql and ws_bimootb_project_header.sql (they make the rows; here they are only NAMED, each by its UU). Run through the System role "Bridge System WS".
-- Order: the two update types with their parameters, inputs and role access (the role itself is in 13.1.0), then the four columns added to BIMOOTB_Create_C_Project.
-- Not here: the Note output of BIMOOTB_Query_C_Project. It is in 2Pack_13.1.0 already (UU 88539d03-...).
SET search_path=adempiere;
DO $$
DECLARE pid int; ln int := 0; n int; d record;
BEGIN
  SELECT count(*) INTO n FROM ws_webservicefieldinput WHERE ws_webservicefieldinput_uu IN ('32ae876e-f87e-4d04-b8ef-ce61e6f4bd07','34122937-74dd-4f3b-8e0f-5542600ba936','f9aa2bee-8d12-4a8c-9496-e53b73a21f8a','37b3b217-5fa5-42b3-901e-519864e6cd0a');
  IF n <> 4 THEN RAISE EXCEPTION 'apply ws_bimootb_project_note.sql and ws_bimootb_project_header.sql first: % of 4 header inputs are there', n; END IF;
  SELECT count(*) INTO n FROM ws_webservicetype WHERE ws_webservicetype_uu IN ('23332c27-c46f-4760-a7fa-b39466f00591','dce8db89-72a4-4ccf-8fc5-4de9c945b830');
  IF n <> 2 THEN RAISE EXCEPTION 'the two update types are not both there: %', n; END IF;
  SELECT ad_package_exp_id INTO pid FROM ad_package_exp WHERE ad_client_id=0 AND name='org.idempiere.bimootb' AND pk_version='13.1.2';
  IF pid IS NULL THEN
    pid := nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='AD_Package_Exp' AND istableid='Y')::int,'N'::varchar);
    INSERT INTO ad_package_exp(ad_package_exp_id,ad_client_id,ad_org_id,isactive,created,createdby,updated,updatedby,name,pk_version,description,instructions,isexportdictionaryentity,isincludeorganizationid,processing,ad_package_exp_uu)
    VALUES (pid,0,0,'Y',now(),100,now(),100,'org.idempiere.bimootb','13.1.2','BIM OOTB: the push may fill in a new project''s Sales Representative, Warehouse, Payment Term and Note, and may update the Note of a project and the quantity, price and description of a project line',
      'Restart, or Cache Reset, after it is taken in (web-service types are cached).','N','N','N',gen_random_uuid());
    FOR d IN SELECT * FROM (VALUES
        ('WS_WebServiceType','SELECT * FROM WS_WebServiceType WHERE WS_WebServiceType_UU IN (''23332c27-c46f-4760-a7fa-b39466f00591'',''dce8db89-72a4-4ccf-8fc5-4de9c945b830'');WS_WebService_Para;WS_WebServiceFieldInput;WS_WebServiceFieldOutput;WS_WebServiceTypeAccess'),
        ('WS_WebServiceFieldInput','SELECT * FROM WS_WebServiceFieldInput WHERE WS_WebServiceFieldInput_UU IN (''32ae876e-f87e-4d04-b8ef-ce61e6f4bd07'',''34122937-74dd-4f3b-8e0f-5542600ba936'',''f9aa2bee-8d12-4a8c-9496-e53b73a21f8a'',''37b3b217-5fa5-42b3-901e-519864e6cd0a'')')) AS v(tbl,sqlst)
    LOOP
      ln := ln + 10;
      INSERT INTO ad_package_exp_detail(ad_package_exp_detail_id,ad_package_exp_id,ad_client_id,ad_org_id,isactive,created,createdby,updated,updatedby,line,type,ad_table_id,sqlstatement,processing,ad_package_exp_detail_uu)
      VALUES (nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='AD_Package_Exp_Detail' AND istableid='Y')::int,'N'::varchar),pid,0,0,'Y',now(),100,now(),100,ln,'D',
        (SELECT ad_table_id FROM ad_table WHERE tablename=d.tbl),d.sqlst,'N',gen_random_uuid());
    END LOOP;
  END IF;
  RAISE NOTICE '§BIMOOTB_HEADER_PACKOUT_SETUP AD_Package_Exp_ID=%', pid;
END $$;
