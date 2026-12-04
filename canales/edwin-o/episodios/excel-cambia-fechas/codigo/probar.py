"""Qué hace Excel 365 (español) con lo que escribes: se simula escribir en la celda con FormulaLocal."""
import sys, os, win32com.client as w
sys.stdout.reconfigure(encoding="utf-8")
xl = w.DispatchEx("Excel.Application"); xl.Visible = False; xl.DisplayAlerts = False
print("Separador decimal:", xl.International[2], "· fecha orden (0=mdy,1=dmy,2=ymd):", xl.International[31])
try:
    wb = xl.Workbooks.Add(); h = wb.Sheets(1)
    entradas = ["1-2", "3/4", "1/2", "12-10", "MAR1", "SEP2", "SEPT1", "MARCH1", "DIC1", "00123", "0012345678", "1234567890123456789", "4111111111111111",
                "1E5", "2E3", "'00123", "15-25", "3:30", "1/2/3"]
    for i, e in enumerate(entradas, start=1):
        c = h.Cells(i, 1); c.FormulaLocal = e
        print(f"{e!r:24} → muestra {c.Text!r:18} valor {c.Value2!r:24} formato {c.NumberFormatLocal!r}")
    # celda con formato Texto antes de escribir
    c = h.Cells(30, 1); c.NumberFormat = "@"; c.FormulaLocal = "00123"; print("Formato texto primero → ", repr(c.Text), repr(c.Value2))
    c = h.Cells(31, 1); c.NumberFormat = "@"; c.FormulaLocal = "1234567890123456789"; print("Texto primero (19 dígitos) → ", repr(c.Text))
finally:
    wb.Close(False)
# CSV con fechas de formato mes/día (como lo exportaría un sistema configurado en inglés)
csv = "Pedido,Fecha\nP-1,04/03/2026\nP-2,04/13/2026\nP-3,12/01/2026\nP-4,01/25/2026\n"
p = os.path.join(os.getcwd(), "pedidos_mdy.csv"); open(p, "w").write(csv)
try:
    wb = xl.Workbooks.Open(p, Local=True); h = wb.Sheets(1)
    print("\nCSV abierto con doble clic (Local=True):")
    for r in range(2, 6): print("  ", h.Cells(r, 2).Formula, "→ muestra", repr(h.Cells(r, 2).Text), "tipo", type(h.Cells(r, 2).Value).__name__)
    wb.Close(False)
finally:
    xl.Quit()
