"""Prueba de generalización: el código M que la IA escribió viendo la exportación de abril se ejecuta sobre la exportación
del mes siguiente, con formatos que no aparecían en el ejemplo. Excel 365 en español real (COM).
Uso: python probar_m_mes_siguiente.py archivo.pq etiqueta"""
import sys, datetime
from pathlib import Path
import win32com.client as w
sys.stdout.reconfigure(encoding="utf-8")
AQUI = Path(__file__).parent
SUCIO = [
    ("Fecha", "Cliente", "Monto"),
    ("05/05/2026", "carlos ruiz", "$2.100,00"),   # mismo formato que abril
    ("8 de mayo de 2026", "Elena Vargas", "640"), # fecha escrita completa
    ("10-05-2026", "MARIO DÍAZ", "1.300"),        # día-mes-año con guiones
    ("2026/05/12", "lucía gómez", "780,50"),      # año/mes/día con barras
    ("14/05/2026", "Raúl Peña", "USD 900"),       # moneda escrita
    ("20/05/2026", "ana ruiz", "1.150"),
]
VERDAD = [
    ("2026-05-05", "Carlos Ruiz", 2100.0), ("2026-05-08", "Elena Vargas", 640.0), ("2026-05-10", "Mario Díaz", 1300.0),
    ("2026-05-12", "Lucía Gómez", 780.5), ("2026-05-14", "Raúl Peña", 900.0), ("2026-05-20", "Ana Ruiz", 1150.0),
]
m = Path(sys.argv[1]).read_text(encoding="utf-8"); etiqueta = sys.argv[2]
xl = w.DispatchEx("Excel.Application"); xl.Visible = False; xl.DisplayAlerts = False
lineas = [f"== {etiqueta} · exportación de mayo (formatos nuevos) · {datetime.date.today()}"]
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
        lineas.append(f"✗ La consulta falló al actualizar: {getattr(e, 'excepinfo', [None, None, e])[2]}"); raise SystemExit
    ok_n = avisos = silenciosos = 0
    for k, i in enumerate(range(2, lo.ListRows.Count + 2)):
        f, c, mo = r.Cells(i, 1).Value2, r.Cells(i, 2).Text, r.Cells(i, 3).Value2
        if isinstance(f, (int, float)):
            f = (datetime.date(1899, 12, 30) + datetime.timedelta(days=int(f))).isoformat()
        obs = r.Cells(i, 4).Text if lo.ListColumns.Count >= 4 else ""
        v = VERDAD[k]
        ok = f == v[0] and c == v[1] and mo == v[2]
        ok_n += ok
        if not ok:
            if obs and obs.upper() != "OK": avisos += 1
            else: silenciosos += 1
        lineas.append(f"  {'✓' if ok else '✗'} {SUCIO[k+1][0]!r:22} {SUCIO[k+1][2]!r:12} → {(f, c, mo)}" + (f" · aviso: {obs}" if obs else "") + ("" if ok else f"   ← correcto: {v}"))
    lineas.append(f"Correctas: {ok_n} de {len(VERDAD)} · errores con aviso: {avisos} · errores en silencio (celda vacía sin aviso): {silenciosos}")
finally:
    try:
        while xl.Workbooks.Count: xl.Workbooks(1).Close(False)
    except Exception: pass
    xl.Quit()
    t = "\n".join(lineas) + "\n"; print(t)
    with (AQUI / "resultados_mes_siguiente.txt").open("a", encoding="utf-8") as fh: fh.write(t + "\n")
