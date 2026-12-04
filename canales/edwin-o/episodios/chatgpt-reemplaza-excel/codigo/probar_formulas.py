"""Prueba en Excel 365 real (COM) las fórmulas que dio ChatGPT en la ronda 3, con TablaVentas de verdad."""
import sys, csv, datetime as dt, win32com.client as w
sys.stdout.reconfigure(encoding="utf-8")
filas = list(csv.reader(open("ventas.csv", encoding="utf-8"), delimiter=";"))
abril = list(csv.reader(open("ventas_abril.csv", encoding="utf-8"), delimiter=";"))
xl = w.DispatchEx("Excel.Application"); xl.Visible = False; xl.DisplayAlerts = False
def val(j, v):
    if j == 0: d = dt.datetime.strptime(v, "%d/%m/%Y"); return d
    if j in (5, 6): return int(v)
    return v
try:
    wb = xl.Workbooks.Add(); v = wb.Sheets(1); v.Name = "Ventas"
    inf = wb.Sheets.Add(After=v); inf.Name = "Informe"
    for j, h in enumerate(filas[0]): v.Cells(1, j + 1).Value = h
    for i, f in enumerate(filas[1:]):
        for j, x in enumerate(f): v.Cells(i + 2, j + 1).Value = val(j, x)
    n = len(filas)
    lo = v.ListObjects.Add(1, v.Range(v.Cells(1, 1), v.Cells(n, 7)), None, 1); lo.Name = "TablaVentas"
    def prueba(celda, f):
        try:
            inf.Range(celda).Formula2Local = f
            return "ok"
        except Exception as e:
            return f"ERROR al escribirla: {e.excepinfo[2] if hasattr(e,'excepinfo') and e.excepinfo else e}"
    for k, r in enumerate(["Norte", "Sur", "Centro"]): inf.Cells(k + 2, 1).Value = r
    res = {}
    res["B2 región (versión 1)"] = prueba("B2", "=SUMAPRODUCTO((ESPACIOS(TablaVentas[Región])=A2)*TablaVentas[Cantidad]*TablaVentas[Precio])")
    inf.Range("B3").Formula2Local = "=SUMAPRODUCTO((ESPACIOS(TablaVentas[Región])=A3)*TablaVentas[Cantidad]*TablaVentas[Precio])"
    inf.Range("B4").Formula2Local = "=SUMAPRODUCTO((ESPACIOS(TablaVentas[Región])=A4)*TablaVentas[Cantidad]*TablaVentas[Precio])"
    res["D2 vendedores"] = prueba("D2", '=ORDENAR(UNICOS(FILTRAR(TablaVentas[Vendedor];TablaVentas[Vendedor]<>"")))')
    res["E2 SUMAR.SI con Cantidad*Precio (versión 1)"] = prueba("E2", "=SUMAR.SI(TablaVentas[Vendedor];D2#;TablaVentas[Cantidad]*TablaVentas[Precio])")
    xl.Calculate()
    print(res)
    print("Región:", [inf.Range(c).Text for c in ("B2", "B3", "B4")])
    print("E2 tras intento:", inf.Range("E2").Formula, "|", inf.Range("E2").Text)
    # versión final con columna Total
    v.Cells(1, 8).Value = "Total"; v.Range("H2").Formula2Local = "=[@Cantidad]*[@Precio]"
    print("E2 versión final:", prueba("E2", "=SUMAR.SI(TablaVentas[Vendedor];D2#;TablaVentas[Total])"))
    print("G2:", prueba("G2", "=INDICE(D2#;COINCIDIR(MAX(E2#);E2#;0))"), prueba("H2", "=MAX(E2#)"))
    for k, m in enumerate([1, 2, 3, 4]): inf.Cells(k + 2, 10).Value = dt.datetime(2026, m, 1)
    for k in range(4): prueba(f"K{k+2}", f'=SUMAR.SI.CONJUNTO(TablaVentas[Total];TablaVentas[Fecha];">="&J{k+2};TablaVentas[Fecha];"<"&FECHA.MES(J{k+2};1))')
    prueba("M2", "=FECHA(2026;SECUENCIA(12);1)")
    prueba("N2", '=SUMAR.SI.CONJUNTO(TablaVentas[Total];TablaVentas[Fecha];">="&M2#;TablaVentas[Fecha];"<"&FECHA.MES(M2#;1))')
    v.Range("I1").Value = "Control"; v.Range("I2").Formula2Local = '=SI(CONTAR.SI(TablaVentas[Factura];[@Factura])>1;"REVISAR DUPLICADO";"OK")'
    xl.Calculate()
    def show():
        print(" vendedores:", [inf.Cells(i, 4).Text + "=" + inf.Cells(i, 5).Text for i in range(2, 7)])
        print(" mejor:", inf.Range("G2").Text, inf.Range("H2").Text)
        print(" región:", [inf.Range(c).Text for c in ("B2", "B3", "B4")])
        print(" meses K:", [inf.Cells(i, 11).Text for i in range(2, 6)], " N (12):", [inf.Cells(i, 14).Text for i in range(2, 7)])
        print(" duplicados marcados:", sum(1 for i in range(2, v.UsedRange.Rows.Count + 1) if v.Cells(i, 9).Text.startswith("REVISAR")))
    show()
    # ronda de abril: agregar filas debajo de la tabla
    base = n + 1
    for i, f in enumerate(abril):
        for j, x in enumerate(f): v.Cells(base + i, j + 1).Value = val(j, x)
    xl.Calculate()
    print("Tras pegar abril debajo de la tabla: filas de la tabla =", lo.ListRows.Count)
    show()
    wb.SaveAs(r"%s\informe_automatico.xlsx" % __import__("os").getcwd().replace("/", "\\"))
finally:
    wb.Close(False); xl.Quit()
