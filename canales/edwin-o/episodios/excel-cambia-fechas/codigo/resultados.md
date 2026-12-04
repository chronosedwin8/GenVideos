# Pruebas reales · Excel 365 de Edwin en español (separador decimal «,», listas «;», fechas d/m/a), COM, 28 nov 2026
Se escribió en la celda igual que a mano (FormulaLocal) — probar.py

| Escribes | Excel muestra | Qué guardó |
|---|---|---|
| 1-2 | 1-feb | fecha 1 de febrero |
| 3/4 | 3-abr | fecha 3 de abril |
| 12-10 | 12-oct | fecha |
| SEPT1 (gen humano, hoy SEPTIN1) | sep-01 | fecha: septiembre de 2001 |
| MAR1 · DIC1 · SEP2 | mar-01 · dic-01 · sep-02 | fechas (marzo 2001…) |
| MARCH1 | MARCH1 | texto (en Excel en español «march» no es mes) |
| 00123 | 123 | número: se pierden los ceros |
| 0012345678 | 12345678 | número |
| 4111111111111111 (16 dígitos, tarjeta de prueba) | 4,1111E+15 | **4111111111111110**: el último dígito se vuelve 0 (Excel guarda 15 dígitos) |
| 1234567890123456789 | 1,2346E+18 | número truncado |
| 2E3 (un código de producto) | 2,00E+03 | **2000** (notación científica) |
| 1/2/3 | 1/02/2003 | fecha |
| 3:30 | 3:30 | hora (0,1458 de día) |
| '00123 (con apóstrofo) | 00123 | texto ✓ |
| 00123 con la celda en formato Texto ANTES de escribir | 00123 | texto ✓ (también los 19 dígitos) |

## CSV exportado por un sistema en inglés (mes/día/año) — pedidos_mdy.csv
- Con comas y doble clic: **todo queda en la columna A** («Pedido,Fecha»), porque en un equipo en español el separador de listas es «;».
- Con «;» y doble clic (Local=True):
  - P-1 04/03/2026 (3 de abril) → **4/03/2026 = 4 de marzo** ✗ fecha equivocada, sin aviso
  - P-2 04/13/2026 → queda como **texto** «04/13/2026»
  - P-3 12/01/2026 (1 de diciembre) → **12 de enero** ✗
  - P-4 01/25/2026 → **texto**
  → La misma columna queda con fechas equivocadas y textos: los filtros, los ordenamientos y las sumas por mes fallan.

## Caso real (fuentes)
- 2016 (Ziemann et al., Genome Biology): alrededor de 1 de cada 5 artículos de genética con listas en Excel tenía nombres de genes alterados. 2021 (Abeysooriya et al.): más del 30 % de 11 000+ artículos (2014–2020).
- Ago 2020: el HGNC renombró unos 27 genes, como SEPT1 → SEPTIN1 y MARCH1 → MARCHF1. Lo reportó The Verge; Engadget y The Register también.
- Oct 2023: Microsoft agregó en Excel (Windows y Mac) **Archivo › Opciones › Datos › Conversión automática de datos**, que permite desactivar quitar los ceros a la izquierda, los 15 dígitos en notación científica, la «E» y las fechas.
