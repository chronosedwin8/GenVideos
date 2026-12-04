"""100 000 ventas de una cadena (2026) con trampas realistas: duplicados exactos, devoluciones negativas,
precios vacíos, un precio mal digitado (×100), categorías con espacios y mayúsculas distintas."""
import numpy as np, pandas as pd
rng = np.random.default_rng(2026)
N = 100_000
tiendas = [f"T{i:02d}" for i in range(1, 21)]
cats = {"Bebidas": 3.5, "Snacks": 2.8, "Lácteos": 4.2, "Aseo": 6.5, "Panadería": 2.2, "Frutas": 3.0, "Carnes": 12.0, "Congelados": 7.5}
fechas = pd.to_datetime("2026-01-01") + pd.to_timedelta(rng.integers(0, 365, N), unit="D")
cat = rng.choice(list(cats), N, p=[.2, .15, .15, .1, .1, .1, .1, .1])
precio = np.round(np.array([cats[c] for c in cat]) * rng.uniform(0.8, 1.3, N), 2)
df = pd.DataFrame({"ID": np.arange(1, N + 1), "Fecha": fechas.strftime("%Y-%m-%d"), "Tienda": rng.choice(tiendas, N), "Categoria": cat,
                   "Cantidad": rng.integers(1, 12, N), "Precio": precio})
# Trampas
idx = rng.choice(N, 400, replace=False); df.loc[idx[:300], "Cantidad"] *= -1                 # 300 devoluciones
df.loc[idx[300:], "Precio"] = np.nan                                                          # 100 precios vacíos
k = int(rng.integers(0, N)); df.loc[k, "Precio"] = df.loc[k, "Precio"] * 100                  # 1 precio ×100
mal = rng.choice(N, 250, replace=False); df.loc[mal, "Categoria"] = df.loc[mal, "Categoria"].map(lambda s: s.upper() if rng.random() < .5 else s + " ")
dup = df.sample(500, random_state=7)                                                          # 500 filas duplicadas exactas
df = pd.concat([df, dup]).sort_values(["Fecha", "ID"]).reset_index(drop=True)
df.to_csv("ventas_100mil.csv", index=False)
print(len(df), "filas ·", round(df.memory_usage().sum() / 1e6, 1), "MB en memoria · outlier ID", int(df.loc[df.Precio.idxmax(), "ID"]))
