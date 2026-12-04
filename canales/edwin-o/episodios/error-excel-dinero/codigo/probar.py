"""Réplicas pequeñas de errores famosos. Excel 365 real (COM)."""
import sys, win32com.client as w
sys.stdout.reconfigure(encoding="utf-8")
xl = w.DispatchEx("Excel.Application"); xl.Visible = False; xl.DisplayAlerts = False
try:
    wb = xl.Workbooks.Add(); h = wb.Sheets(1)
    # 1. JPMorgan 2012: (nueva-vieja) dividida entre la SUMA en vez del PROMEDIO
    h.Range("A1:B1").Value = ("Tasa vieja", "Tasa nueva"); h.Range("A2:B2").Value = (0.020, 0.030)
    h.Range("C2").Formula2Local = "=(B2-A2)/PROMEDIO(A2:B2)"; h.Range("D2").Formula2Local = "=(B2-A2)/SUMA(A2:B2)"
    xl.Calculate(); print("JPM cambio relativo con PROMEDIO =", round(h.Range("C2").Value, 4), "· con SUMA =", round(h.Range("D2").Value, 4), "→ la mitad")
    # 2. Fidelity 1994: un signo
    h.Range("A5").Value = -1.3; h.Range("B5").Value = 1.3
    print("Fidelity: diferencia por un signo =", h.Range("B5").Value - h.Range("A5").Value, "mil millones")
    # 3. Ordenar una sola columna (desalinear filas, como TransAlta: filas corridas en una oferta)
    h.Range("A10:B10").Value = ("Producto", "Precio")
    for i, (p, v) in enumerate([("Cable", 12), ("Tornillo", 1), ("Motor", 450), ("Batería", 80)]): h.Cells(11 + i, 1).Value = p; h.Cells(11 + i, 2).Value = v
    h.Range("B11:B14").Sort(Key1=h.Range("B11"), Order1=2, Header=2)  # solo la columna B
    print("Tras ordenar SOLO la columna de precios:", [(h.Cells(r, 1).Text, h.Cells(r, 2).Text) for r in range(11, 15)])
finally:
    wb.Close(False); xl.Quit()
