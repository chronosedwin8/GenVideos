"""Dashboards: gráficos que engañan y gráficos que no se actualizan. Excel 365 en español (COM), 30 nov 2026. Anexa a resultados_com.txt."""
import sys
from pathlib import Path
import win32com.client as w
sys.stdout.reconfigure(encoding="utf-8")
AQUI = Path(__file__).parent
lineas = []


def log(*a):
    s = " ".join(str(x) for x in a); lineas.append(s); print(s)


xl = w.DispatchEx("Excel.Application"); xl.Visible = False; xl.DisplayAlerts = False
try:
    wb = xl.Workbooks.Add(); h = wb.Sheets(1)
    h.Range("A1:B5").Value = (("Canal", "Ventas"), ("Tienda", 30), ("Web", 25), ("Distribuidores", 25), ("Teléfono", 20))
    for nombre, tipo, extra in (("torta_3d", -4102, True), ("barras", 57, False)):
        co = h.ChartObjects().Add(300, 20, 520, 340); ch = co.Chart
        ch.ChartType = tipo; ch.SetSourceData(h.Range("A1:B5")); ch.HasTitle = True; ch.ChartTitle.Text = "Ventas por canal (%)"
        if extra:
            ch.Elevation = 15; ch.Rotation = 300
            ch.SeriesCollection(1).HasDataLabels = False
        ch.Export(str(AQUI / f"grafico_{nombre}.png")); co.Delete()
        log(f"Mismos datos (30 · 25 · 25 · 20) · gráfico {nombre} → grafico_{nombre}.png")
    # Gráfico que no se actualiza
    g = wb.Sheets.Add(); g.Name = "Meses"
    g.Range("A1:B7").Value = (("Mes", "Ventas"), ("Ene", 120), ("Feb", 135), ("Mar", 128), ("Abr", 150), ("May", 162), ("Jun", 170))
    co = g.ChartObjects().Add(300, 20, 520, 340); ch = co.Chart; ch.ChartType = 4; ch.SetSourceData(g.Range("A1:B7"))
    g.Range("A8:B8").Value = ("Jul", 185)
    log(f"Gráfico con rango fijo A1:B7 · se agrega julio en la fila 8 → puntos en el gráfico: {ch.SeriesCollection(1).Points().Count} (julio no aparece)")
    co.Delete()
    lo = g.ListObjects.Add(1, g.Range("A1:B8"), None, 1); lo.Name = "Ventas"
    co = g.ChartObjects().Add(300, 20, 520, 340); ch = co.Chart; ch.ChartType = 4; ch.SetSourceData(lo.Range)
    g.Range("A9:B9").Value = ("Ago", 190)
    log(f"Gráfico sobre una Tabla (Ctrl+T) · se agrega agosto → puntos en el gráfico: {ch.SeriesCollection(1).Points().Count} (agosto sí aparece)")
finally:
    try:
        while xl.Workbooks.Count:
            xl.Workbooks(1).Close(False)
    except Exception:
        pass
    xl.Quit()
    with (AQUI / "resultados_com.txt").open("a", encoding="utf-8") as f:
        f.write("\n".join(lineas) + "\n")
