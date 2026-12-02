# ⚠ DO NOT REMOVE — FILM 11: the MADE workbook of the film (never committed): a small budget with a table, a conditional format, a bar chart and formulas inside the /xls page's subset.
# openpyxl writes formulas without cached values; this script injects them (computed here from the same cells) so the file opens with numbers in any reader; film11.js then checks them against LibreOffice's own recalculation (§FILM11_MADE_ORACLE).
# usage: python -I make_budget.py out.xlsx   (prints one JSON line: the cells and the cached values)
import sys, json, zipfile, re, io
from openpyxl import Workbook
from openpyxl.chart import BarChart, Reference
from openpyxl.formatting.rule import CellIsRule
from openpyxl.styles import PatternFill
from openpyxl.worksheet.table import Table, TableStyleInfo
rows = [('Rent', 1800, 1800), ('Salaries', 5200, 5200), ('Software', 450, 520), ('Travel', 900, 760), ('Supplies', 300, 340)]
wb = Workbook(); ws = wb.active; ws.title = 'Budget'
ws.append(['Item', 'Planned', 'Actual', 'Variance'])
for i, (n, p, a) in enumerate(rows, start=2): ws.append([n, p, a, '=C%d-B%d' % (i, i)])
ws.append(['Total', '=SUM(B2:B6)', '=SUM(C2:C6)', '=C7-B7'])
t = Table(displayName='Budget', ref='A1:D6'); t.tableStyleInfo = TableStyleInfo(name='TableStyleMedium2', showRowStripes=True); ws.add_table(t)
ws.conditional_formatting.add('D2:D6', CellIsRule(operator='greaterThan', formula=['0'], fill=PatternFill(start_color='FFC7CE', end_color='FFC7CE', fill_type='solid')))
ch = BarChart(); ch.title = 'Planned and actual'; ch.add_data(Reference(ws, min_col=2, max_col=3, min_row=1, max_row=6), titles_from_data=True); ch.set_categories(Reference(ws, min_col=1, min_row=2, max_row=6)); ws.add_chart(ch, 'G2')
for c, w in (('A', 14), ('B', 12), ('C', 12), ('D', 12)): ws.column_dimensions[c].width = w
buf = io.BytesIO(); wb.save(buf)
P = {r[0]: r[1] for r in rows}; A = {r[0]: r[2] for r in rows}; cv = {}
for i, (n, p, a) in enumerate(rows, start=2): cv['D%d' % i] = a - p
cv['B7'] = sum(r[1] for r in rows); cv['C7'] = sum(r[2] for r in rows); cv['D7'] = cv['C7'] - cv['B7']
zin = zipfile.ZipFile(io.BytesIO(buf.getvalue())); out = io.BytesIO(); zo = zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED)
for zi in zin.infolist():
    d = zin.read(zi.filename)
    if zi.filename == 'xl/worksheets/sheet1.xml':
        s = d.decode('utf8')
        for a, v in cv.items():
            s, n = re.subn(r'(<c r="%s"[^>]*>)(<f>[^<]*</f>)<v\s*/>|(<c r="%s"[^>]*>)(<f>[^<]*</f>)<v></v>' % (a, a), lambda m: (m.group(1) or m.group(3)) + (m.group(2) or m.group(4)) + '<v>%s</v>' % v, s)
            if n != 1:
                s, n = re.subn(r'(<c r="%s"[^>]*>)(<f>[^<]*</f>)(</c>)' % a, lambda m: m.group(1) + m.group(2) + '<v>%s</v>' % v + m.group(3), s)
            assert n == 1, (a, n)
        d = s.encode('utf8')
    zo.writestr(zi, d)
zo.close(); open(sys.argv[1], 'wb').write(out.getvalue())
print(json.dumps({'cached': cv, 'rows': rows}))
