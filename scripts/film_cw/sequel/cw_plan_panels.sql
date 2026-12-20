-- ⚠ DO NOT REMOVE — Civil Works: the planner's values on the ERP's OWN panels (spec bim-compiler prompts/FILM_CIVILWORKS_ERP_LIBERO.md §14.13; owner 2026-12-20:
--   "It's better to show values on actual ERP panel rather than mockup.. may need to adjust AD. Put together into migration script").
-- WHAT: Application Dictionary adjustments of ONE installation, the way an implementer adjusts legacy iDempiere (EntityType U = user maintained). Plain SQL that runs on the
--   kernel's SQLite and on legacy PostgreSQL alike. Applied by seq_build.js --plan (READ its §CW-SEQ-PANELS line: statements run / failed) or by hand on a tenant.
--   1. Manufacturing Order grid: the planner's columns first (order, item, quantity, start, finish, promised, routing, status, planned cost); rows in date order.
--   2. Manufacturing Order: a COMPUTED column "Planned Cost" = the order's routing steps' required time x the work centre's standard rate (never stored; the same sum the
--      master schedule gives each works order).
--   3. Requisition grid: document, material, date required, total first; rows in date order. A COMPUTED column "Material" = the item of the requisition's lines.
-- IDs 9560001.. are this script's own band (no seed row, no bundle). Re-running is safe: inserts are guarded, updates are idempotent.

-- 2. Planned Cost (element, computed column, field) ------------------------------------------------------------------------------------------------------
INSERT INTO AD_Element (AD_Element_ID, AD_Client_ID, AD_Org_ID, IsActive, Created, CreatedBy, Updated, UpdatedBy, ColumnName, EntityType, Name, PrintName, Description, AD_Element_UU)
SELECT 9560001, 0, 0, 'Y', '2026-12-20 00:00:00', 100, '2026-12-20 00:00:00', 100, 'CW_PlannedCost', 'U', 'Planned Cost', 'Planned Cost', 'Routing time required x the work centre rate', 'cw-panels-element-9560001'
WHERE NOT EXISTS (SELECT 1 FROM AD_Element WHERE AD_Element_ID = 9560001);

INSERT INTO AD_Column (AD_Column_ID, AD_Client_ID, AD_Org_ID, IsActive, Created, CreatedBy, Updated, UpdatedBy, Name, Description, Version, EntityType, ColumnName, AD_Table_ID, AD_Reference_ID, FieldLength,
  IsKey, IsParent, IsMandatory, IsUpdateable, IsIdentifier, SeqNo, IsTranslated, IsEncrypted, IsSelectionColumn, AD_Element_ID, IsSyncDatabase, IsAlwaysUpdateable, IsAllowLogging, IsAllowCopy, IsToolbarButton, AD_Column_UU, ColumnSQL)
SELECT 9560001, 0, 0, 'Y', '2026-12-20 00:00:00', 100, '2026-12-20 00:00:00', 100, 'Planned Cost', 'Routing time required x the work centre rate (computed, never stored)', 0, 'U', 'CW_PlannedCost', 53027, 12, 22,
  'N', 'N', 'N', 'N', 'N', 0, 'N', 'N', 'N', 9560001, 'N', 'N', 'N', 'N', 'N', 'cw-panels-column-9560001',
  '(SELECT COALESCE(SUM((COALESCE(n.DurationRequiered,0) + COALESCE(n.SetupTimeRequiered,0)) * c.CurrentCostPrice),0) FROM PP_Order_Node n JOIN M_Product rp ON rp.S_Resource_ID = n.S_Resource_ID JOIN M_Cost c ON c.M_Product_ID = rp.M_Product_ID JOIN M_CostElement ce ON ce.M_CostElement_ID = c.M_CostElement_ID AND ce.CostElementType = ''R'' WHERE n.PP_Order_ID = PP_Order.PP_Order_ID)'
WHERE NOT EXISTS (SELECT 1 FROM AD_Column WHERE AD_Column_ID = 9560001);

INSERT INTO AD_Field (AD_Field_ID, AD_Client_ID, AD_Org_ID, IsActive, Created, CreatedBy, Updated, UpdatedBy, Name, Description, IsCentrallyMaintained, AD_Tab_ID, AD_Column_ID, IsDisplayed, DisplayLength, IsReadOnly,
  SeqNo, IsSameLine, IsHeading, IsFieldOnly, IsEncrypted, EntityType, AD_Field_UU, SeqNoGrid, IsDisplayedGrid)
SELECT 9560001, 0, 0, 'Y', '2026-12-20 00:00:00', 100, '2026-12-20 00:00:00', 100, 'Planned Cost', 'Routing time required x the work centre rate', 'Y', 53054, 9560001, 'Y', 22, 'Y',
  905, 'N', 'N', 'N', 'N', 'U', 'cw-panels-field-9560001', 9, 'Y'
WHERE NOT EXISTS (SELECT 1 FROM AD_Field WHERE AD_Field_ID = 9560001);

-- 3. Material of a requisition (element, computed column, field) ------------------------------------------------------------------------------------------
INSERT INTO AD_Element (AD_Element_ID, AD_Client_ID, AD_Org_ID, IsActive, Created, CreatedBy, Updated, UpdatedBy, ColumnName, EntityType, Name, PrintName, Description, AD_Element_UU)
SELECT 9560002, 0, 0, 'Y', '2026-12-20 00:00:00', 100, '2026-12-20 00:00:00', 100, 'CW_Material', 'U', 'Material', 'Material', 'The item of the requisition''s lines', 'cw-panels-element-9560002'
WHERE NOT EXISTS (SELECT 1 FROM AD_Element WHERE AD_Element_ID = 9560002);

INSERT INTO AD_Column (AD_Column_ID, AD_Client_ID, AD_Org_ID, IsActive, Created, CreatedBy, Updated, UpdatedBy, Name, Description, Version, EntityType, ColumnName, AD_Table_ID, AD_Reference_ID, FieldLength,
  IsKey, IsParent, IsMandatory, IsUpdateable, IsIdentifier, SeqNo, IsTranslated, IsEncrypted, IsSelectionColumn, AD_Element_ID, IsSyncDatabase, IsAlwaysUpdateable, IsAllowLogging, IsAllowCopy, IsToolbarButton, AD_Column_UU, ColumnSQL)
SELECT 9560002, 0, 0, 'Y', '2026-12-20 00:00:00', 100, '2026-12-20 00:00:00', 100, 'Material', 'The item of the requisition''s lines (computed, never stored)', 0, 'U', 'CW_Material', 702, 10, 60,
  'N', 'N', 'N', 'N', 'N', 0, 'N', 'N', 'N', 9560002, 'N', 'N', 'N', 'N', 'N', 'cw-panels-column-9560002',
  '(SELECT MIN(p.Name) FROM M_RequisitionLine l JOIN M_Product p ON p.M_Product_ID = l.M_Product_ID WHERE l.M_Requisition_ID = M_Requisition.M_Requisition_ID)'
WHERE NOT EXISTS (SELECT 1 FROM AD_Column WHERE AD_Column_ID = 9560002);

INSERT INTO AD_Field (AD_Field_ID, AD_Client_ID, AD_Org_ID, IsActive, Created, CreatedBy, Updated, UpdatedBy, Name, Description, IsCentrallyMaintained, AD_Tab_ID, AD_Column_ID, IsDisplayed, DisplayLength, IsReadOnly,
  SeqNo, IsSameLine, IsHeading, IsFieldOnly, IsEncrypted, EntityType, AD_Field_UU, SeqNoGrid, IsDisplayedGrid)
SELECT 9560002, 0, 0, 'Y', '2026-12-20 00:00:00', 100, '2026-12-20 00:00:00', 100, 'Material', 'The item of the requisition''s lines', 'Y', 641, 9560002, 'Y', 40, 'Y',
  905, 'N', 'N', 'N', 'N', 'U', 'cw-panels-field-9560002', 2, 'Y'
WHERE NOT EXISTS (SELECT 1 FROM AD_Field WHERE AD_Field_ID = 9560002);

-- 1. Manufacturing Order grid (AD_Tab 53054): the planner's columns first, rows by start ----------------------------------------------------------------
UPDATE AD_Field SET SeqNoGrid = 1 WHERE AD_Tab_ID = 53054 AND AD_Column_ID = (SELECT AD_Column_ID FROM AD_Column WHERE AD_Table_ID = 53027 AND ColumnName = 'DocumentNo');
UPDATE AD_Field SET SeqNoGrid = 2 WHERE AD_Tab_ID = 53054 AND AD_Column_ID = (SELECT AD_Column_ID FROM AD_Column WHERE AD_Table_ID = 53027 AND ColumnName = 'M_Product_ID');
UPDATE AD_Field SET SeqNoGrid = 3 WHERE AD_Tab_ID = 53054 AND AD_Column_ID = (SELECT AD_Column_ID FROM AD_Column WHERE AD_Table_ID = 53027 AND ColumnName = 'QtyEntered');
UPDATE AD_Field SET SeqNoGrid = 4 WHERE AD_Tab_ID = 53054 AND AD_Column_ID = (SELECT AD_Column_ID FROM AD_Column WHERE AD_Table_ID = 53027 AND ColumnName = 'DateStartSchedule');
UPDATE AD_Field SET SeqNoGrid = 5 WHERE AD_Tab_ID = 53054 AND AD_Column_ID = (SELECT AD_Column_ID FROM AD_Column WHERE AD_Table_ID = 53027 AND ColumnName = 'DateFinishSchedule');
UPDATE AD_Field SET SeqNoGrid = 6 WHERE AD_Tab_ID = 53054 AND AD_Column_ID = (SELECT AD_Column_ID FROM AD_Column WHERE AD_Table_ID = 53027 AND ColumnName = 'DatePromised');
UPDATE AD_Field SET SeqNoGrid = 7 WHERE AD_Tab_ID = 53054 AND AD_Column_ID = (SELECT AD_Column_ID FROM AD_Column WHERE AD_Table_ID = 53027 AND ColumnName = 'AD_Workflow_ID');
UPDATE AD_Field SET SeqNoGrid = 8 WHERE AD_Tab_ID = 53054 AND AD_Column_ID = (SELECT AD_Column_ID FROM AD_Column WHERE AD_Table_ID = 53027 AND ColumnName = 'DocStatus');
UPDATE AD_Tab SET OrderByClause = 'PP_Order.DateStartSchedule, PP_Order.PP_Order_ID' WHERE AD_Tab_ID = 53054;

-- 3. Requisition grid (AD_Tab 641): document, material, date required, total first, rows by date -----------------------------------------------------------
UPDATE AD_Field SET SeqNoGrid = 1 WHERE AD_Tab_ID = 641 AND AD_Column_ID = (SELECT AD_Column_ID FROM AD_Column WHERE AD_Table_ID = 702 AND ColumnName = 'DocumentNo');
UPDATE AD_Field SET SeqNoGrid = 3 WHERE AD_Tab_ID = 641 AND AD_Column_ID = (SELECT AD_Column_ID FROM AD_Column WHERE AD_Table_ID = 702 AND ColumnName = 'DateRequired');
UPDATE AD_Field SET SeqNoGrid = 4 WHERE AD_Tab_ID = 641 AND AD_Column_ID = (SELECT AD_Column_ID FROM AD_Column WHERE AD_Table_ID = 702 AND ColumnName = 'TotalLines');
UPDATE AD_Field SET SeqNoGrid = 5 WHERE AD_Tab_ID = 641 AND AD_Column_ID = (SELECT AD_Column_ID FROM AD_Column WHERE AD_Table_ID = 702 AND ColumnName = 'DocStatus');
UPDATE AD_Tab SET OrderByClause = 'M_Requisition.DateRequired, M_Requisition.M_Requisition_ID' WHERE AD_Tab_ID = 641;
