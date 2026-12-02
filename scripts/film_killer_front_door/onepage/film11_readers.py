# ⚠ DO NOT REMOVE — FILM 11 independent readers of the xlsx files of the film (python zipfile + openpyxl; run with `python -I`; nothing here is the page's own code).
# usage: film11_readers.py raw ORIG EDITED          -> every zip entry of both with raw (compressed) bytes compared: identical / changed / added / removed
#        film11_readers.py read FILE                -> sheets (name, state), the values (and formulas) of a few cells, and what the package holds (chart, table, conditional format parts)
#        film11_readers.py usual ORIG OUT CELL VAL  -> the same edit "the usual way": openpyxl load + save of ORIG with CELL=VAL, then raw comparison against ORIG and what the package holds
import sys, json, zipfile, struct, io

def raw_entries(path):
    data = open(path, 'rb').read(); z = zipfile.ZipFile(io.BytesIO(data)); res = {}
    for zi in z.infolist():
        o = zi.header_offset; n, m = struct.unpack('<HH', data[o + 26:o + 30]); s = o + 30 + n + m
        res[zi.filename] = (zi.compress_type, zi.CRC, zi.file_size, data[s:s + zi.compress_size])
    return res

def raw_cmp(a, b):
    A, B = raw_entries(a), raw_entries(b); same = sorted(k for k in A if k in B and A[k] == B[k]); changed = sorted(k for k in A if k in B and A[k] != B[k])
    return {'a_entries': len(A), 'b_entries': len(B), 'identical': len(same), 'changed': changed, 'added': sorted(k for k in B if k not in A), 'removed': sorted(k for k in A if k not in B), 'identical_names': same}

def holds(path):
    z = zipfile.ZipFile(path); names = z.namelist(); sheets = [n for n in names if n.startswith('xl/worksheets/sheet')]
    cf = any(b'<conditionalFormatting' in z.read(n) for n in sheets)
    import re
    fc = sum(len(re.findall(rb'<f[ >]', z.read(n))) for n in sheets); fv = sum(len(re.findall(rb'<f[^>]*>[^<]*</f><v>[^<]+</v>', z.read(n))) for n in sheets)
    return {'chart_parts': len([n for n in names if n.startswith('xl/charts/chart')]), 'table_parts': len([n for n in names if n.startswith('xl/tables/')]), 'drawing_parts': len([n for n in names if n.startswith('xl/drawings/drawing')]), 'conditional_format': cf, 'entries': len(names), 'formula_cells': fc, 'formula_cells_with_stored_result': fv}

def read(path):
    import openpyxl
    wv = openpyxl.load_workbook(path, data_only=True); wf = openpyxl.load_workbook(path, data_only=False)
    cells = {}
    for a in ['C3', 'C4', 'C5', 'D4', 'D5', 'C7', 'D7']:
        cells[a] = {'value': wv['Budget'][a].value, 'formula': wf['Budget'][a].value if isinstance(wf['Budget'][a].value, str) and str(wf['Budget'][a].value).startswith('=') else None}
    return {'sheets': [[s.title, s.sheet_state] for s in wf.worksheets], 'cells': cells, 'holds': holds(path)}

if sys.argv[1] == 'raw': print(json.dumps(raw_cmp(sys.argv[2], sys.argv[3])))
elif sys.argv[1] == 'read': print(json.dumps(read(sys.argv[2])))
elif sys.argv[1] == 'usual':
    import openpyxl
    wb = openpyxl.load_workbook(sys.argv[2]); ws = wb['Budget']; ws[sys.argv[4]] = float(sys.argv[5]) if '.' in sys.argv[5] else int(sys.argv[5]); wb.save(sys.argv[3])
    r = raw_cmp(sys.argv[2], sys.argv[3]); r.pop('identical_names'); r['holds'] = holds(sys.argv[3]); r['holds_before'] = holds(sys.argv[2]); r['tool'] = 'openpyxl ' + openpyxl.__version__ + ' load + save'; print(json.dumps(r))
elif sys.argv[1] == 'holds': print(json.dumps(holds(sys.argv[2])))
elif sys.argv[1] == 'count':   # in how many parts of the package does the byte string occur
    z = zipfile.ZipFile(sys.argv[2]); needle = sys.argv[3].encode(); print(json.dumps({'needle': sys.argv[3], 'parts': [n for n in z.namelist() if needle in z.read(n)]}))
