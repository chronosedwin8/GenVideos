import pandas as pd
d = pd.read_csv("ventas.csv", sep=";", dayfirst=True, parse_dates=["Fecha"])
d["Total"] = d.Cantidad * d.Precio
print("Total bruto (tal cual):", d.Total.sum())
print("Por región tal cual:\n", d.groupby("Región").Total.sum())
dup = d[d.duplicated(keep="first")]
print("Duplicadas:\n", dup)
c = d.drop_duplicates().copy(); c["Región"] = c["Región"].str.strip()
print("Limpio total:", c.Total.sum())
print("Por región limpio:\n", c.groupby("Región").Total.sum())
print("Por vendedor limpio:\n", c.groupby(c.Vendedor.fillna("(sin)")).Total.sum().sort_values())
print("Por mes limpio:\n", c.groupby(c.Fecha.dt.month).Total.sum())
print(d[d.Cantidad < 0]); print(d[d.Vendedor.isna()])
a = pd.read_csv("ventas_abril.csv", sep=";", header=None, names=d.columns[:-1], dayfirst=True, parse_dates=["Fecha"])
a["Total"] = a.Cantidad * a.Precio
t = pd.concat([c, a]); print("Abril:", a.Total.sum(), "\nPor región con abril:\n", t.groupby("Región").Total.sum(), "\nPor vendedor con abril:\n", t.groupby(t.Vendedor.fillna("(sin)")).Total.sum().sort_values())
