import pandas as pd
from pathlib import Path

# Carpeta que contiene los archivos Excel
carpeta = Path("ventas")

# Lista para almacenar los datos
archivos = []

# Leer todos los archivos Excel de la carpeta
for archivo in carpeta.glob("*.xlsx"):
    if archivo.name == "resumen.xlsx":
        continue

    df = pd.read_excel(archivo, sheet_name="Datos")

    # Agregar el nombre del archivo de origen
    df["Archivo"] = archivo.name

    # Calcular el total de cada registro
    df["Total"] = df["Cantidad"] * df["Precio"]

    archivos.append(df)

# Unir todos los archivos
if not archivos:
    raise ValueError("No se encontraron archivos Excel en la carpeta ventas.")

ventas = pd.concat(archivos, ignore_index=True)

# Calcular el resumen del total vendido por producto
resumen = (
    ventas.groupby("Producto", as_index=False)["Total"]
    .sum()
    .sort_values("Total", ascending=False)
)

# Guardar resultados en un nuevo archivo Excel
with pd.ExcelWriter("resumen.xlsx", engine="openpyxl") as writer:
    ventas.to_excel(writer, sheet_name="Ventas_Unificadas", index=False)
    resumen.to_excel(writer, sheet_name="Resumen_Productos", index=False)

print("Proceso completado. Archivo resumen.xlsx generado correctamente.")
