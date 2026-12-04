"""El mismo reto en Excel 365 real (COM): 3 hojas (una por sucursal) → una fórmula con APILARV + PIVOTARPOR."""
import sys, csv, datetime as dt, win32com.client as w
sys.stdout.reconfigure(encoding="utf-8")
xl = w.DispatchEx("Excel.Application"); xl.Visible = False; xl.DisplayAlerts = False
S = lambda d: (dt.datetime.fromisoformat(d) - dt.datetime(1899, 12, 30)).days
try:
    wb = xl.Workbooks.Add()
    for k, suc in enumerate(("Centro", "Norte", "Sur")):
        sh = wb.Sheets.Add(After=wb.Sheets(wb.Sheets.Count)) if k else wb.Sheets(1); sh.Name = suc
        filas = list(csv.reader(open(f"ventas_{suc.lower()}.csv", encoding="utf-8"), delimiter=";"))
        sh.Range("A1:D1").Value = tuple(filas[0])
        for i, f in enumerate(filas[1:], start=2):
            sh.Cells(i, 1).Value2 = S(f[0]); sh.Cells(i, 2).Value = f[1]; sh.Cells(i, 3).Value = int(f[2]); sh.Cells(i, 4).Value = float(f[3].replace(",", "."))
    r = wb.Sheets.Add(After=wb.Sheets(wb.Sheets.Count)); r.Name = "Resumen"
    f = ("=LET(d;APILARV(Centro:Sur!A2:D41);PIVOTARPOR(INDICE(d;;2);MES(INDICE(d;;1));INDICE(d;;3)*INDICE(d;;4);SUMA))")
    r.Range("A1").Formula2Local = f; xl.Calculate()
    for fila in r.Range("A1").SpillingToRange.Rows: print([c.Text for c in fila.Cells])
    print("Fórmula:", f)
finally:
    wb.Close(False); xl.Quit()
