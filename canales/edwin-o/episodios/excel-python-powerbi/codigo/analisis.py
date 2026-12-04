import pandas as pd, glob
partes = []
for archivo in glob.glob("ventas_*.csv"):
    df = pd.read_csv(archivo, sep=";", decimal=",", parse_dates=["Fecha"])
    df["Sucursal"] = archivo[7:-4].title()
    partes.append(df)
ventas = pd.concat(partes)
ventas["Total"] = ventas["Cantidad"] * ventas["Precio"]
ventas["Mes"] = ventas["Fecha"].dt.month
resumen = ventas.pivot_table(index="Producto", columns="Mes", values="Total", aggfunc="sum")
print(resumen)
print(ventas.groupby("Sucursal")["Total"].sum())
