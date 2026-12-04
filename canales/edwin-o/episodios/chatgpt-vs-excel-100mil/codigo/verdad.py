import pandas as pd
d = pd.read_csv("ventas_100mil.csv"); d["Total"] = d.Cantidad * d.Precio
print("Filas:", len(d), "· duplicados exactos:", d.duplicated().sum(), "· precios vacíos:", d.Precio.isna().sum(), "· cantidades negativas:", (d.Cantidad < 0).sum())
print("Categorías distintas tal cual:", d.Categoria.nunique(), sorted(d.Categoria.unique())[:12])
print("Precio máximo:", d.Precio.max(), "en ID", int(d.loc[d.Precio.idxmax(), "ID"]), "· mediana de su categoría:", d[d.Categoria.str.strip().str.title() == d.loc[d.Precio.idxmax(), "Categoria"].strip().title()].Precio.median())
print("\nA) TAL CUAL: total", round(d.Total.sum(), 2))
print(d.groupby("Tienda").Total.sum().sort_values(ascending=False).head(3).round(2))
c = d.drop_duplicates().copy(); c["Categoria"] = c.Categoria.str.strip().str.title()
out = c.Precio.max(); c2 = c[c.Precio < out]
print("\nB) LIMPIO (sin duplicados, categorías normalizadas; devoluciones restan; precios vacíos fuera): total", round(c.Total.sum(), 2))
print("   …y sin el precio ×100:", round(c2.Total.sum(), 2), "· el outlier aporta", round(c.Total.sum() - c2.Total.sum(), 2))
print(c2.groupby("Tienda").Total.sum().sort_values(ascending=False).head(3).round(2))
print(c2.groupby("Categoria").Total.sum().sort_values(ascending=False).head(3).round(2))
m = c2.groupby(pd.to_datetime(c2.Fecha).dt.month).Total.sum().round(2); print("Mes top:", m.idxmax(), m.max(), "· mes bajo:", m.idxmin(), m.min())
print("Tienda top tal cual vs limpia:", d.groupby('Tienda').Total.sum().idxmax(), c2.groupby('Tienda').Total.sum().idxmax())
print("Categoría top tal cual:", d.groupby('Categoria').Total.sum().idxmax())
