"""Una hoja por mes vs. una sola tabla. Excel 365 real (COM)."""
import sys, win32com.client as w
sys.stdout.reconfigure(encoding="utf-8")
xl = w.DispatchEx("Excel.Application"); xl.Visible = False; xl.DisplayAlerts = False
datos = {"Enero": [("Ana", 500), ("Luis", 300), ("Ana", 200)], "Febrero": [("Luis", 450), ("Ana", 350)], "Marzo": [("Ana", 600), ("Marta", 250), ("Luis", 100)]}
try:
    wb = xl.Workbooks.Add()
    hojas = []
    for k, (mes, filas) in enumerate(datos.items()):
        sh = wb.Sheets.Add(After=wb.Sheets(wb.Sheets.Count)) if k else wb.Sheets(1); sh.Name = mes
        sh.Range("A1:B1").Value = ("Vendedor", "Monto")
        for i, (v, m) in enumerate(filas): sh.Cells(i + 2, 1).Value = v; sh.Cells(i + 2, 2).Value = m
    r = wb.Sheets.Add(After=wb.Sheets(wb.Sheets.Count)); r.Name = "Resumen"
    def F(c, f):
        try: r.Range(c).Formula2Local = f; xl.Calculate(); return r.Range(c).Text
        except Exception as e: return "Excel no acepta la fórmula"
    print("3D SUMA(Enero:Marzo!B2:B10) =", F("A1", "=SUMA(Enero:Marzo!B2:B10)"))
    print("3D SUMAR.SI(Enero:Marzo!A2:A10;\"Ana\";Enero:Marzo!B2:B10) =", F("A2", '=SUMAR.SI(Enero:Marzo!A2:A10;"Ana";Enero:Marzo!B2:B10)'))
    print("Ana a mano sumando 3 SUMAR.SI =", F("A3", '=SUMAR.SI(Enero!A:A;"Ana";Enero!B:B)+SUMAR.SI(Febrero!A:A;"Ana";Febrero!B:B)+SUMAR.SI(Marzo!A:A;"Ana";Marzo!B:B)'))
    print("APILARV + FILTRAR =", F("A4", '=SUMA(FILTRAR(APILARV(Enero:Marzo!B2:B10);APILARV(Enero:Marzo!A2:A10)="Ana"))'))
    # una sola tabla
    t = wb.Sheets.Add(After=wb.Sheets(wb.Sheets.Count)); t.Name = "Ventas"
    t.Range("A1:C1").Value = ("Mes", "Vendedor", "Monto"); i = 2
    for mes, filas in datos.items():
        for v, m in filas: t.Cells(i, 1).Value = mes; t.Cells(i, 2).Value = v; t.Cells(i, 3).Value = m; i += 1
    lo = t.ListObjects.Add(1, t.Range(f"A1:C{i-1}"), None, 1); lo.Name = "TVentas"
    print("Tabla única SUMAR.SI =", F("A5", '=SUMAR.SI(TVentas[Vendedor];"Ana";TVentas[Monto])'))
    print("Por vendedor y mes con PIVOTARPOR:", F("A7", "=PIVOTARPOR(TVentas[Vendedor];TVentas[Mes];TVentas[Monto];SUMA)"))
    rg = r.Range("A7").SpillingToRange
    for fila in rg.Rows: print("   ", [c.Text for c in fila.Cells])
finally:
    wb.Close(False); xl.Quit()
