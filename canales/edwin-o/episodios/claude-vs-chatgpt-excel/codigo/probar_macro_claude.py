"""Ejecuta en Excel 365 real la macro CrearResumen que escribió Claude (claude.ai, Opus 5.5, 30 nov 2026), con los mismos datos que la de ChatGPT y la compara con la verdad.
Única modificación para poder automatizar la prueba: MsgBox → Debug.Print (un cuadro de mensaje detendría la automatización)."""
import sys, time, random
from collections import defaultdict
from pathlib import Path
import win32com.client as w
sys.stdout.reconfigure(encoding="utf-8")
AQUI = Path(__file__).parent
codigo = (AQUI / "macro_claude.bas").read_text(encoding="utf-8").replace("MsgBox ", "Debug.Print ")
random.seed(11)
N = 20000
FILAS = [[f"V-{i:05d}", random.choice(["Norte", "Sur", "Centro"]), random.choice(["Café", "Té", "Pan"]), random.randint(10, 900)] for i in range(N)]
TRAMPAS = [["V-90001", "norte", "Café", 500], ["V-90002", "Norte", "Té", "N/A"], ["V-90003", "Sur", "Pan", "1.200"]]
lineas = []


def log(*a):
    s = " ".join(str(x) for x in a); lineas.append(s); print(s)


def verdad(filas):
    t = defaultdict(float)
    for _, z, p, m in filas:
        t[(z, p)] += m if isinstance(m, (int, float)) else 0
    return t


def correr(filas, etiqueta):
    xl = w.DispatchEx("Excel.Application"); xl.Visible = True; xl.DisplayAlerts = False
    try:
        wb = xl.Workbooks.Add(); h = wb.Sheets(1); h.Name = "Ventas"
        h.Range("A1:D1").Value = ("Venta", "Zona", "Producto", "Monto")
        h.Range(f"D2:D{len(filas)+1}").NumberFormat = "General"
        for i, f in enumerate(filas):
            if isinstance(f[3], str):
                h.Cells(i + 2, 4).NumberFormat = "@"
        h.Range(f"A2:D{len(filas)+1}").Value = filas
        wb.VBProject.VBComponents.Add(1).CodeModule.AddFromString(codigo)
        t0 = time.perf_counter(); xl.Run(f"'{wb.Name}'!CrearResumen"); t = time.perf_counter() - t0
        r = wb.Sheets("Resumen"); u = r.UsedRange
        tabla = [[r.Cells(i, j).Value for j in range(1, u.Columns.Count + 1)] for i in range(1, u.Rows.Count + 1)]
        log(f"== {etiqueta}: macro ejecutada en {t:.2f} s · hoja Resumen {u.Rows.Count} filas × {u.Columns.Count} columnas")
        for fila in tabla:
            log("   ", " | ".join("" if v is None else (f"{v:,.0f}" if isinstance(v, float) else str(v)) for v in fila))
        return tabla
    finally:
        try:
            while xl.Workbooks.Count:
                xl.Workbooks(1).Close(False)
        except Exception:
            pass
        xl.Quit()


try:
    tab = correr(FILAS, "Datos limpios (20.000 ventas)")
    ver = verdad(FILAS)
    enc = tab[0]
    ok = all(abs((tab[i][j] or 0) - ver[(tab[i][0], enc[j])]) < 1e-6 for i in range(1, len(tab) - 1) for j in range(1, len(enc) - 1))
    log(f"   Comparación con la suma calculada en Python: {'todas las celdas coinciden ✓' if ok else 'HAY DIFERENCIAS ✗'} · total general real {sum(ver.values()):,.0f}")
    tab2 = correr(FILAS + TRAMPAS, "Con 3 filas trampa: «norte» en minúscula, Monto «N/A» y Monto «1.200» como texto")
    zonas = [f[0] for f in tab2[1:-1]]
    log(f"   Zonas en el resumen: {zonas}")
finally:
    (AQUI / "resultados_macro_claude.txt").write_text("Claude (claude.ai, plan Pro, Opus 5.5, chat incógnito, 30 nov 2026) escribió la macro CrearResumen (macro_claude.bas, sin cambios salvo MsgBox → Debug.Print).\n"
                                              "Ejecutada en Excel para Microsoft 365 en español (COM).\n" + "\n".join(lineas) + "\n", encoding="utf-8")
