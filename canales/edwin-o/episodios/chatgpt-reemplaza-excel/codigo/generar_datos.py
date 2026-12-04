"""Datos del experimento: ventas de una distribuidora (ene–mar 2026), con 4 trampas realistas."""
import random, datetime as dt, csv
random.seed(2027)
vend = ["Ana Ruiz", "Carlos Peña", "Lucía Mora", "Jorge Silva"]
reg = {"Ana Ruiz": "Norte", "Carlos Peña": "Sur", "Lucía Mora": "Centro", "Jorge Silva": "Norte"}
prod = {"Café 500 g": 18000, "Té verde": 9500, "Chocolate": 12000, "Galletas": 6500, "Azúcar 1 kg": 4800}
filas = []
d0 = dt.date(2026, 1, 5)
for i in range(78):
    f = d0 + dt.timedelta(days=random.randint(0, 84))
    v = random.choice(vend)
    p = random.choice(list(prod))
    filas.append([f, v, reg[v], p, random.randint(2, 30), prod[p]])
filas.sort(key=lambda r: r[0])
out = []
for n, r in enumerate(filas, start=1001):
    out.append([r[0].strftime("%d/%m/%Y"), f"F-{n}", *r[1:]])
# Trampas
out[12][3] = "Norte "          # 1. región con espacio al final
out[47][3] = "Norte "
out.insert(31, list(out[30]))     # 2. factura duplicada (misma fila dos veces)
out[60][5] = -6                    # 3. devolución registrada como cantidad negativa
out[66][2] = ""                    # 4. venta sin vendedor
with open("ventas.csv", "w", newline="", encoding="utf-8") as fh:
    w = csv.writer(fh, delimiter=";")
    w.writerow(["Fecha", "Factura", "Vendedor", "Región", "Producto", "Cantidad", "Precio"])
    w.writerows(out)
# Filas nuevas para la ronda 2
nuevas = []
random.seed(99)
for k in range(10):
    f = dt.date(2026, 4, 1) + dt.timedelta(days=random.randint(0, 27))
    v = random.choice(vend); p = random.choice(list(prod))
    nuevas.append([f.strftime("%d/%m/%Y"), f"F-{1080+k}", v, reg[v], p, random.randint(2, 30), prod[p]])
nuevas.sort(key=lambda r: dt.datetime.strptime(r[0], "%d/%m/%Y"))
with open("ventas_abril.csv", "w", newline="", encoding="utf-8") as fh:
    csv.writer(fh, delimiter=";").writerows(nuevas)
print(len(out), "filas +", len(nuevas))
