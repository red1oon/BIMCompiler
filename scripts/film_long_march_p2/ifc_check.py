#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART II (copied from Part I), beat 12 ("the file carries both types, and opens again with the door of its type"): an INDEPENDENT
# read of the take's exported IFC with IfcOpenShell. Prints ONE §TAKE_IFCOS JSON line: every IfcWallType (name, its walls, its layer thicknesses), the drawn
# floor (IfcSlab named 'Floor <id>', its PredefinedType), the drawn roof (IfcRoof 'Roof <id>', its PredefinedType), counts by class.
# usage: python3 ifc_check.py <file.ifc> <floor id> <roof id>   (the dev venv of bim-ootb modeller/tests/pyenv.js). Read the log.
import sys, json
import ifcopenshell, ifcopenshell.util.element as UE
f = ifcopenshell.open(sys.argv[1]); fl, rf = sys.argv[2], sys.argv[3]
types = []
for t in f.by_type('IfcWallType'):
    mat = UE.get_material(t)
    types.append({'name': t.Name, 'walls': sorted(w.Name for w in UE.get_types(t)),
                  'layers': [round(l.LayerThickness, 6) for l in (mat.MaterialLayers if mat and mat.is_a('IfcMaterialLayerSet') else [])]})
floor = [[s.Name, s.PredefinedType] for s in f.by_type('IfcSlab') if s.Name == 'Floor ' + fl]
dtypes = [{'cls': t.is_a(), 'name': t.Name, 'guid': t.GlobalId, 'n': len(UE.get_types(t)), 'occClasses': sorted(set(o.is_a() for o in UE.get_types(t)))} for t in f.by_type('IfcDoorType')]
roof = [[r.Name, r.PredefinedType] for r in f.by_type('IfcRoof') if r.Name == 'Roof ' + rf]
print('§TAKE_IFCOS ' + json.dumps({'schema': f.schema, 'wallTypes': types, 'doorTypes': dtypes, 'floor': floor, 'roof': roof,
      'count': {k: len(f.by_type(k)) for k in ('IfcWall', 'IfcSlab', 'IfcRoof', 'IfcDoor', 'IfcWallType')}}))
