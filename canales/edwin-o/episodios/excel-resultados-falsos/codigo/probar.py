"""Archivo trampa: 5 errores que dan números que parecen correctos. Probado en Excel 365 real (COM)."""
import sys, win32com.client as w
sys.stdout.reconfigure(encoding="utf-8")
xl = w.DispatchEx("Excel.Application"); xl.Visible = False; xl.DisplayAlerts = False
vend = ["Ana", "Luis", "Marta", "Pedro"] * 6
montos = [1200, 850, 430, 990, 1500, 640, 720, 310, 880, 1250, 560, 940, 1100, 470, 830, 610, 1320, 900, 750, 1040, 680, 590, 1180, 820]
try:
    wb = xl.Workbooks.Add(); h = wb.Sheets(1)
    h.Range("A1:D1").Value = ("Fecha", "Vendedor", "Zona", "Monto")
    for i, m in enumerate(montos):
        h.Cells(i + 2, 2).Value = vend[i]; h.Cells(i + 2, 3).Value = "Norte" if i % 3 else "Sur"; h.Cells(i + 2, 4).Value = m
    n = len(montos) + 1  # última fila 25
    # Error 1: el rango del total no creció (se agregaron 5 filas después)
    h.Range("F2").Formula2Local = "=SUMA(D2:D20)"; h.Range("F3").Formula2Local = "=SUMA(D2:D25)"
    xl.Calculate(); print("E1 total SUMA(D2:D20) =", h.Range("F2").Text, "· real SUMA(D2:D25) =", h.Range("F3").Text, "· faltan", sum(montos[19:]), "en 5 filas")
    # Error 2: comisión 5 % con una celda escrita a mano encima de la fórmula
    for r in range(2, n + 1): h.Cells(r, 5).Formula2Local = f"=D{r}*5%"
    h.Range("E7").Value = 75  # alguien pegó el valor del mes pasado
    xl.Calculate(); print("E2 comisión fila 7 = ", h.Range("E7").Text, "(debería ser", montos[5] * 0.05, ") · ESFORMULA(E7)=", end=" ")
    h.Range("H1").Formula2Local = "=ESFORMULA(E7)"; xl.Calculate(); print(h.Range("H1").Text)
    # Error 3: redondeo solo visual
    h.Range("J1:J3").Value = ((1.4,), (1.4,), (1.4,)); h.Range("J4").Formula2Local = "=SUMA(J1:J3)"; h.Range("J1:J4").NumberFormat = "0"
    xl.Calculate(); print("E3 se ve:", [h.Range(f"J{r}").Text for r in range(1, 5)], "→ 1+1+1 = 4?? valor real", h.Range("J4").Value)
    h.Range("K1").Formula2Local = "=SUMA(REDONDEAR(J1:J3;0))"; xl.Calculate(); print("   SUMA(REDONDEAR(J1:J3;0)) =", h.Range("K1").Text)
    # Error 4: filtro + SUMA
    lo = h.ListObjects.Add(1, h.Range(f"A1:D{n}"), None, 1); lo.Name = "Ventas"
    lo.Range.AutoFilter(3, "Norte")
    h.Range("M1").Formula2Local = "=SUMA(Ventas[Monto])"; h.Range("M2").Formula2Local = "=SUBTOTALES(109;Ventas[Monto])"
    h.Range("M3").Formula2Local = '=SUMAR.SI(Ventas[Zona];"Norte";Ventas[Monto])'
    xl.Calculate(); print("E4 con filtro Norte: SUMA =", h.Range("M1").Text, "· SUBTOTALES(109) =", h.Range("M2").Text, "· SUMAR.SI Norte =", h.Range("M3").Text)
    lo.Range.AutoFilter(3)
    # Error 5: cálculo manual
    xl.Calculation = -4135  # manual
    h.Range("D2").Value = 5000; print("E5 manual: cambié D2 de 1200 a 5000 → SUMA(D2:D25) sigue mostrando", h.Range("F3").Text)
    xl.Calculation = -4105; xl.Calculate(); print("   automático → ", h.Range("F3").Text)
finally:
    wb.Close(False); xl.Quit()
