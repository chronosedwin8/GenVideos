"""El mismo análisis en Excel 365 real (COM) con las 100 500 filas."""
import os, sys, time, pythoncom, win32com.client as w
sys.stdout.reconfigure(encoding="utf-8")
xl = w.DispatchEx("Excel.Application"); xl.Visible = False; xl.DisplayAlerts = False
try:
    t0 = time.time()
    xl.Workbooks.OpenText(os.path.abspath("ventas_100mil.txt"), Origin=65001, DataType=1, Comma=True, Tab=False, Semicolon=False, DecimalSeparator=".", ThousandsSeparator=","); wb = xl.ActiveWorkbook
    h = wb.Sheets(1)
    h.Columns(1).TextToColumns(Destination=h.Range('A1'), DataType=1, TextQualifier=1, ConsecutiveDelimiter=False, Tab=False, Semicolon=False, Comma=True, Space=False, Other=False, DecimalSeparator='.', ThousandsSeparator=',')
    n = h.UsedRange.Rows.Count
    print("Filas cargadas:", n - 1, f"({time.time()-t0:.1f} s)", "· F2 =", repr(h.Range("F2").Value), repr(h.Range("A1:F1").Value))
    print("Precio leído como:", type(h.Range("F2").Value).__name__, "· Fecha:", type(h.Range("B2").Value).__name__, "· Cantidad:", type(h.Range("E2").Value).__name__)
    h.Range("G1").Value = "PrecioNum"
    h.Range(h.Cells(2, 7), h.Cells(n, 7)).Formula2Local = '=SI(F2="";"";VALOR.NUMERO(F2;".";","))'
    xl.Calculate(); h.Range(h.Cells(2, 7), h.Cells(n, 7)).Value2 = h.Range(h.Cells(2, 7), h.Cells(n, 7)).Value2
    h.Columns(6).Delete(); h.Range("F1").Value = "Precio"
    lo = h.ListObjects.Add(1, h.Range(h.Cells(1, 1), h.Cells(n, 6)), None, 1); lo.Name = "Ventas"
    r = wb.Sheets.Add(After=h); r.Name = "Analisis"
    def F(c, f):
        r.Range(c).Formula2Local = f; xl.Calculate(); return r.Range(c).Text
    print("Total tal cual:", F("A1", "=SUMAPRODUCTO(Ventas[Cantidad];Ventas[Precio])"))
    print("Precio máximo:", F("A2", "=MAX(Ventas[Precio])"), "· mediana:", F("A3", "=MEDIANA(Ventas[Precio])"))
    print("ID del máximo:", F("A4", "=BUSCARX(MAX(Ventas[Precio]);Ventas[Precio];Ventas[ID])"))
    print("Categorías distintas:", F("A5", "=FILAS(UNICOS(Ventas[Categoria]))"), "→ normalizadas:", F("A6", "=FILAS(UNICOS(NOMPROPIO(ESPACIOS(Ventas[Categoria]))))"))
    # Quitar duplicados (Datos › Quitar duplicados, todas las columnas)
    lo.Range.RemoveDuplicates(Columns=[1, 2, 3, 4, 5, 6], Header=1)
    for _ in range(30):
        try:
            xl.Calculate(); break
        except Exception:
            time.sleep(2)
    print("Tras quitar duplicados:", lo.ListRows.Count, "filas · total:", F("A7", "=SUMAPRODUCTO(Ventas[Cantidad];Ventas[Precio])"))
    f = '=LET(ok;Ventas[Precio]<50;AGRUPARPOR(FILTRAR(Ventas[Tienda];ok);FILTRAR(Ventas[Cantidad]*Ventas[Precio];ok);SUMA;0;0;-2))'
    F("C1", f); rg = r.Range("C1").SpillingToRange
    print("Top tiendas (sin el ×100):", [(rg.Cells(i, 1).Text, rg.Cells(i, 2).Text) for i in range(1, 6)])
    f2 = '=LET(ok;Ventas[Precio]<50;AGRUPARPOR(MES(FILTRAR(Ventas[Fecha];ok));FILTRAR(Ventas[Cantidad]*Ventas[Precio];ok);SUMA;0;0;-2))'
    F("F1", f2); rg = r.Range("F1").SpillingToRange
    print("Top meses (sin el ×100):", [(rg.Cells(i, 1).Text, rg.Cells(i, 2).Text) for i in range(1, 4)])
    print("Fórmulas:", f, "|", f2)
    print(f"Tiempo total: {time.time()-t0:.1f} s")
finally:
    for b in list(xl.Workbooks): b.Close(False)
    xl.Quit()
