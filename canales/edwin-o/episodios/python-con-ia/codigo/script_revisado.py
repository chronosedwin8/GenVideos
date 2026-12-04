import pandas as pd
from pathlib import Path

archivos = []
for archivo in Path("ventas").glob("*.xlsx"):
    if archivo.name.startswith("~$"):          # archivo temporal de Excel abierto
        continue
    df = pd.read_excel(archivo, sheet_name="Datos")
    df["Archivo"] = archivo.name
    archivos.append(df)

ventas = pd.concat(archivos, ignore_index=True)
ventas["Precio"] = pd.to_numeric(ventas["Precio"], errors="coerce")
sin_precio = ventas[ventas["Precio"].isna()]
if not sin_precio.empty:                         # avisar en vez de omitir en silencio
    print(f"⚠ {len(sin_precio)} ventas sin precio válido:")
    print(sin_precio[["Archivo", "Fecha", "Producto", "Cantidad"]].to_string(index=False))

ventas["Total"] = ventas["Cantidad"] * ventas["Precio"]
resumen = ventas.groupby("Producto", as_index=False)["Total"].sum()
print("Filas leídas:", len(ventas), "· total:", resumen["Total"].sum())
resumen.to_excel("resumen_revisado.xlsx", index=False)
