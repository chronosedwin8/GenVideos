"""Datos del experimento «El analista que no usa IA»: una exportación desordenada y su versión correcta (verdad)."""
import json, sys
from pathlib import Path
sys.stdout.reconfigure(encoding="utf-8")
AQUI = Path(__file__).parent

# Exportación tal como llega de dos sistemas distintos (fechas día/mes/año, salvo una ISO y una escrita en texto)
SUCIO = [
    ("Fecha", "Cliente", "Monto"),
    ("03/04/2026", "ana ruiz", "$1.200,50"),
    ("2026-04-05", "LUIS PEÑA", "980"),
    ("6 abr 2026", "Marta Díaz ", "1.050"),
    ("04/07/2026", "Pedro Gómez", "450"),
    ("15/04/2026", "Ana Ruiz", "N/A"),
    ("18/04/2026", "sofía torres", " 320,75 "),
    ("03/04/2026", "ana ruiz", "$1.200,50"),
    ("22/04/2026", "Juan Pérez", "2.300"),
]
# Lo correcto: fechas día/mes/año (04/07/2026 = 4 de julio), «1.050» = mil cincuenta (punto de miles), «N/A» = vacío y se avisa,
# la fila 7 es un duplicado exacto de la 1.
VERDAD = [
    ("2026-04-03", "Ana Ruiz", 1200.50),
    ("2026-04-05", "Luis Peña", 980),
    ("2026-04-06", "Marta Díaz", 1050),
    ("2026-07-04", "Pedro Gómez", 450),
    ("2026-04-15", "Ana Ruiz", None),
    ("2026-04-18", "Sofía Torres", 320.75),
    ("2026-04-22", "Juan Pérez", 2300),
]
if __name__ == "__main__":
    (AQUI / "exportacion.csv").write_text("\n".join(";".join(f) for f in SUCIO) + "\n", encoding="utf-8")
    (AQUI / "verdad.json").write_text(json.dumps(VERDAD, ensure_ascii=False, indent=1), encoding="utf-8")
    print("Total correcto:", sum(v for *_, v in VERDAD if v), "· filas:", len(VERDAD))
