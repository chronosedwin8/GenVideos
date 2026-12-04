"""Procesos que deberían estar automatizados: consolidar 12 archivos mensuales a mano vs con Power Query (carpeta).
Mide el tiempo real de actualización y cuenta las acciones manuales. Excel 365 en español (COM), 30 nov 2026."""
import sys, time, random, shutil, tempfile
from pathlib import Path
import win32com.client as w
sys.stdout.reconfigure(encoding="utf-8")
AQUI = Path(__file__).parent
CARP = Path(tempfile.gettempdir()) / "esf_lote4" / "ventas_mensuales"
if CARP.exists():
    shutil.rmtree(CARP)
CARP.mkdir(parents=True)
MESES = ["01-ene", "02-feb", "03-mar", "04-abr", "05-may", "06-jun", "07-jul", "08-ago", "09-sep", "10-oct", "11-nov", "12-dic"]
random.seed(5)
lineas = []


def log(*a):
    s = " ".join(str(x) for x in a); lineas.append(s); print(s)


xl = w.DispatchEx("Excel.Application"); xl.Visible = False; xl.DisplayAlerts = False
total_real = 0
try:
    def crear_mes(nombre, n=1500):
        global total_real
        wb = xl.Workbooks.Add(); h = wb.Sheets(1); h.Name = "Ventas"
        filas = [(f"{nombre}-{i:04d}", random.choice(["Norte", "Sur", "Centro"]), random.randint(10, 900)) for i in range(n)]
        h.Range("A1:C1").Value = ("Venta", "Zona", "Monto"); h.Range(f"A2:C{n+1}").Value = filas
        total_real += sum(f[2] for f in filas)
        wb.SaveAs(str(CARP / f"ventas_{nombre}.xlsx"), 51); wb.Close(False)
    for m in MESES:
        crear_mes(m)
    log(f"12 archivos mensuales de 1.500 ventas cada uno (18.000 ventas) en una carpeta · total real {total_real:,}")
    m = f'''let
    Origen = Folder.Files("{CARP}"),
    SoloExcel = Table.SelectRows(Origen, each [Extension] = ".xlsx" and not Text.StartsWith([Name], "~$")),
    Hojas = Table.AddColumn(SoloExcel, "Datos", each Excel.Workbook([Content], true){{[Item="Ventas", Kind="Sheet"]}}[Data]),
    Combinado = Table.Combine(Hojas[Datos]),
    Tipos = Table.TransformColumnTypes(Combinado, {{{{"Venta", type text}}, {{"Zona", type text}}, {{"Monto", Int64.Type}}}})
in
    Tipos'''
    wb = xl.Workbooks.Add(); wb.Queries.Add("Consolidado", m); r = wb.Sheets(1)
    lo = r.ListObjects.Add(0, 'OLEDB;Provider=Microsoft.Mashup.OleDb.1;Data Source=$Workbook$;Location=Consolidado;Extended Properties=""', None, 1, r.Range("A1"))
    lo.QueryTable.CommandType = 2; lo.QueryTable.CommandText = "SELECT * FROM [Consolidado]"
    t0 = time.perf_counter(); lo.QueryTable.Refresh(False); t1 = time.perf_counter() - t0
    r.Range("F1").Formula2Local = "=SUMA(Tabla_Consolidado[Monto])" if False else "=SUMA(C:C)"; xl.Calculate()
    log(f"Power Query desde la carpeta: {lo.ListRows.Count:,} ventas en {t1:.1f} s · suma {r.Range('F1').Value:,.0f} (coincide: {abs(r.Range('F1').Value - total_real) < 1})")
    crear_mes("13-ene-siguiente")
    t0 = time.perf_counter(); lo.QueryTable.Refresh(False); t2 = time.perf_counter() - t0; xl.Calculate()
    log(f"Llega un archivo nuevo a la carpeta → Actualizar: {lo.ListRows.Count:,} ventas en {t2:.1f} s · suma {r.Range('F1').Value:,.0f} (coincide: {abs(r.Range('F1').Value - total_real) < 1})")
    log("Paso a paso manual por archivo: abrir · ir a la hoja · seleccionar los datos · copiar · cambiar al consolidado · ir al final · pegar · cerrar = 8 acciones")
    log(f"A mano: 12 archivos × 8 acciones = 96 acciones cada mes (y cada copiar/pegar es una oportunidad de saltarse o repetir un archivo). Automatizado: 1 clic en Actualizar.")
    wb.Close(False)
finally:
    try:
        while xl.Workbooks.Count:
            xl.Workbooks(1).Close(False)
    except Exception:
        pass
    xl.Quit()
    (AQUI / "resultados_com.txt").write_text("Pruebas del 30 nov 2026 en Excel para Microsoft 365 en español (COM).\n" + "\n".join(lineas) + "\n", encoding="utf-8")
