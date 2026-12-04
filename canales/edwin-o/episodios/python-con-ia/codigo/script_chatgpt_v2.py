import pandas as pd
from pathlib import Path

carpeta = Path("ventas")
archivos = []

for archivo in carpeta.glob("*.xlsx"):

    # Ignorar archivos temporales de Excel
    if archivo.name.startswith("~$"):
        continue

    try:
        print(f"Procesando: {archivo.name}")

        df = pd.read_excel(
            archivo,
            sheet_name="Datos",
            engine="openpyxl"
        )

        df["Archivo"] = archivo.name
        df["Total"] = df["Cantidad"] * df["Precio"]

        archivos.append(df)

    except Exception as e:
        print(f"Error en {archivo.name}: {e}")

if not archivos:
    raise ValueError("No se pudo leer ningún archivo Excel válido.")

# Unificar archivos
ventas = pd.concat(archivos, ignore_index=True)

# Resumir ventas por producto
resumen = (
    ventas.groupby("Producto", as_index=False)["Total"]
    .sum()
    .sort_values("Total", ascending=False)
)

# Exportar resultados
with pd.ExcelWriter("resumen.xlsx", engine="openpyxl") as writer:
    ventas.to_excel(writer, sheet_name="Ventas_Unificadas", index=False)
    resumen.to_excel(writer, sheet_name="Resumen_Productos", index=False)

print("¡Proceso completado!")
