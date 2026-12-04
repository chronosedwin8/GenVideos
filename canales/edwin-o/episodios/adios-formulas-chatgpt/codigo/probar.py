"""Prueba en Excel 365 real (COM) las 6 fórmulas que dio ChatGPT (plan gratuito) el 28 nov 2026, con casos límite."""
import sys, datetime as dt, win32com.client as w
sys.stdout.reconfigure(encoding="utf-8")
xl = w.DispatchEx("Excel.Application"); xl.Visible = False; xl.DisplayAlerts = False
D = dt.datetime
def S(x):  # número de serie de Excel (evita el corrimiento de hora de pywin32)
    return (x - dt.datetime(1899,12,30)).total_seconds()/86400
try:
    wb = xl.Workbooks.Add(); h = wb.Sheets(1); h.Name = "Datos"
    p = wb.Sheets.Add(After=h); p.Name = "Precios"
    # 1. ventas
    ventas = [(D(2026,2,28),"Ana",500),(D(2026,3,1),"Ana",300),(D(2026,3,8),"Luis",900),(D(2026,3,10),"Ana",450),
              (D(2026,3,15),"Ana",200),(D(2026,3,15,15,0),"Ana",1000),(D(2026,3,16),"Ana",700),(D(2026,3,5),"ana",100)]
    for i,(f,v,m) in enumerate(ventas):
        h.Cells(i+2,1).Value2=S(f); h.Cells(i+2,1).NumberFormat='dd/mm/yyyy hh:mm'; h.Cells(i+2,2).Value=v; h.Cells(i+2,3).Value=m
    def F(celda, f):
        h.Range(celda).Formula2Local = f; xl.Calculate(); return h.Range(celda).Text
    print("1 ChatGPT (<=15):", F("E2", '=SUMAR.SI.CONJUNTO(C2:C50;B2:B50;"Ana";A2:A50;">="&FECHA(2026;3;1);A2:A50;"<="&FECHA(2026;3;15))'))
    print("1 2.ª versión (<16):", F("E3", '=SUMAR.SI.CONJUNTO(C2:C50;B2:B50;"Ana";A2:A50;">="&FECHA(2026;3;1);A2:A50;"<"&FECHA(2026;3;16))'))
    print("   fechas:", [h.Cells(r,1).Text for r in range(2,10)]); print("   esperado: 300+450+200+1000+100(ana minúscula cuenta? SUMAR.SI no distingue may/min) =", 300+450+200+1000+100)
    # 2. días hábiles
    h.Range("H2").Value2 = S(D(2026,3,2)); h.Range("I2").Value2 = S(D(2026,3,27))
    for i,f in enumerate([D(2026,3,23), D(2026,3,28)]): h.Cells(i+2,6).Value2 = S(f)   # festivo lunes + uno en sábado
    print("2 DIAS.LAB:", F("E5", "=DIAS.LAB(H2;I2;F2:F10)"), "(lun 2 a vie 27 mar = 20 hábiles, menos festivo 23 = 19)")
    # 3. dominio
    for i,c in enumerate(["maria.lopez@empresa.com","juan@correo.edu.co","sin-arroba.com"," ana@mail.com "]):
        h.Cells(i+2,10).Value = c
        print("3 dominio", repr(c), "→", repr(F(f"K{i+2}", f'=DERECHA(J{i+2};LARGO(J{i+2})-ENCONTRAR("@";J{i+2}))')))
    # 4. edad
    hoy = dt.date.today()
    cases = [D(2000,1,15), D(hoy.year-30, hoy.month, hoy.day), D(1996, 12, 31), D(2004,2,29)]
    for i,c in enumerate(cases):
        h.Cells(i+2,12).Value2 = S(c)
        print("4 edad", c.date(), "→", F(f"M{i+2}", f'=SIFECHA(L{i+2};HOY();"Y")'))
    # 5. precios
    for i,(c,pr) in enumerate([("P-01",1200),("P-02",3400),("P-03",560)]):
        p.Cells(i+1,1).Value=c; p.Cells(i+1,2).Value=pr
    for i,c in enumerate(["P-02","P-09","p-03"]):
        h.Cells(i+2,15).Value=c
        print("5 precio", c, "→", F(f"P{i+2}", f'=SI.ERROR(BUSCARX(O{i+2};Precios!A:A;Precios!B:B);"No existe")'))
    # 6. promedio con vacías como cero
    vals = {2:100, 3:None, 4:200, 5:None, 6:300}
    for r in range(2, 101): h.Cells(r, 18).Value = vals.get(r)
    print("6 ChatGPT:", F("S2", "=PROMEDIO(R2:R100)*(CONTAR(R2:R100)/FILAS(R2:R100))"), "| simple SUMA/FILAS:", F("S3", "=SUMA(R2:R100)/FILAS(R2:R100)"),
          "| PROMEDIO normal:", F("S4", "=PROMEDIO(R2:R100)"), "| PROMEDIOA:", F("S5", "=PROMEDIOA(R2:R100)"), "| esperado 600/99 =", round(600/99, 4))
    h.Range("R2:R100").ClearContents()
    print("6 con la columna vacía → ChatGPT:", F("S2", "=PROMEDIO(R2:R100)*(CONTAR(R2:R100)/FILAS(R2:R100))"), "| SUMA/FILAS:", F("S3", "=SUMA(R2:R100)/FILAS(R2:R100)"))
finally:
    wb.Close(False); xl.Quit()
