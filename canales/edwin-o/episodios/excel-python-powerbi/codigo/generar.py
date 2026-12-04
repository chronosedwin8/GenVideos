import random, csv, datetime as dt
random.seed(5)
prod = {"Café": 18, "Té": 9.5, "Chocolate": 12, "Galletas": 6.5}
for suc in ("Centro", "Norte", "Sur"):
    with open(f"ventas_{suc.lower()}.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f, delimiter=";"); w.writerow(["Fecha", "Producto", "Cantidad", "Precio"])
        for _ in range(40):
            d = dt.date(2026, 1, 1) + dt.timedelta(days=random.randint(0, 89)); p = random.choice(list(prod))
            w.writerow([d.isoformat(), p, random.randint(1, 20), str(prod[p]).replace(".", ",")])
