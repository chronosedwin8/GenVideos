"""Ejecuta un código M (Power Query) sobre la tabla Datos en Excel 365 real y lo compara con la verdad.
Uso: python probar_m.py archivo.pq [etiqueta]"""
import json, sys, datetime
from pathlib import Path
import win32com.client as w
sys.stdout.reconfigure(encoding="utf-8")
AQUI = Path(__file__).parent
DATOS = AQUI.parent.parent / "analista-sin-ia" / "codigo"
sys.path.insert(0, str(DATOS))
from datos import SUCIO, VERDAD

m = Path(sys.argv[1]).read_text(encoding="utf-8")
etiqueta = sys.argv[2] if len(sys.argv) > 2 else Path(sys.argv[1]).stem
xl = w.DispatchEx("Excel.Application"); xl.Visible = False; xl.DisplayAlerts = False
lineas = [f"== {etiqueta} · {datetime.date.today()} · Excel para Microsoft 365 en español (Power Query por COM)"]
try:
    wb = xl.Workbooks.Add(); h = wb.Sheets(1)
    h.Range(f"A1:C{len(SUCIO)}").NumberFormat = "@"
    for i, f in enumerate(SUCIO, 1):
        h.Range(h.Cells(i, 1), h.Cells(i, 3)).Value = f
    h.ListObjects.Add(1, h.Range(f"A1:C{len(SUCIO)}"), None, 1).Name = "Datos"
    wb.Queries.Add("Limpio", m)
    r = wb.Sheets.Add(); r.Name = "Limpio"
    lo = r.ListObjects.Add(0, 'OLEDB;Provider=Microsoft.Mashup.OleDb.1;Data Source=$Workbook$;Location=Limpio;Extended Properties=""', None, 1, r.Range("A1"))
    lo.QueryTable.CommandType = 2; lo.QueryTable.CommandText = "SELECT * FROM [Limpio]"
    try:
        lo.QueryTable.Refresh(False)
    except Exception as e:
        lineas.append(f"✗ La consulta falló al actualizar: {getattr(e, 'excepinfo', [None, None, e])[2]}")
        raise SystemExit
    filas = []
    for i in range(2, lo.ListRows.Count + 2):
        f, c, mo = r.Cells(i, 1).Value2, r.Cells(i, 2).Text, r.Cells(i, 3).Value2
        if isinstance(f, (int, float)):
            f = (datetime.date(1899, 12, 30) + datetime.timedelta(days=int(f))).isoformat()
        filas.append((f, c, mo))
        if lo.ListColumns.Count >= 4:
            lineas.append(f"  Observaciones fila {i-1}: {r.Cells(i, 4).Text}")
    lineas.append(f"Filas que devolvió: {len(filas)} (correcto: {len(VERDAD)})")
    errores = 0
    for k, fila in enumerate(filas):
        ok = k < len(VERDAD) and fila[0] == VERDAD[k][0] and fila[1] == VERDAD[k][1] and (fila[2] == VERDAD[k][2] or (fila[2] in (None, "") and VERDAD[k][2] is None))
        errores += not ok
        lineas.append(f"  {'✓' if ok else '✗'} {fila}" + ("" if ok or k >= len(VERDAD) else f"   ← correcto: {VERDAD[k]}"))
    total = sum(x[2] for x in filas if isinstance(x[2], (int, float)))
    lineas.append(f"Filas con algún error: {errores} · Total de Monto: {total:,.2f} (correcto: {sum(v for *_, v in VERDAD if v):,.2f})")
    lineas.append(f"Celdas con error en el resultado (Power Query las deja como error): {sum(1 for x in filas for v in x if isinstance(v, int) and v < -2000000000)}")
finally:
    try:
        while xl.Workbooks.Count:
            xl.Workbooks(1).Close(False)
    except Exception:
        pass
    xl.Quit()
    texto = "\n".join(lineas) + "\n"
    print(texto)
    with (AQUI / "resultados_abril.md").open("a", encoding="utf-8") as fh:
        fh.write("\n```\n" + texto + "```\n")
