# Experimento real · chatgpt.com (plan gratuito), 28 nov 2026, Chrome de Edwin · chat «Analizar ventas 2026»
Archivo ventas_100mil.csv (100 500 filas, generar.py) subido como adjunto. Mensaje exacto: prompt.txt. Verdad: verdad.py (pandas).

Trampas escondidas: 500 filas duplicadas exactas · 302 cantidades negativas (devoluciones) · 100 precios vacíos ·
24 formas de escribir 8 categorías («Carnes», «CARNES», «Carnes ») · **1 precio digitado ×100** (ID 61130: 11 bebidas a $341 en vez de ~$3,41; T10, 30 ago).

## Respuesta 1 (análisis con código, ~50 s)
| Pregunta | ChatGPT | Verdad (limpia) | ¿Bien? |
|---|---|---|---|
| Total tal cual | 3.052.024,63 | 3.052.024,63 | ✓ |
| Total sin duplicados | 3.037.087,14 | 3.037.087,14 (sin el ×100: 3.033.336,14) | ✓ / ✗ por el ×100 |
| Top 3 tiendas | T18 · **T10** · T16 | T18 · T16 · T13 (T10 queda **8.ª**) | ✗ |
| Categoría top | Carnes 739.165,99 | Carnes 739.165,99 | ✓ |
| Mes top | **Agosto** 265.196,16 | **Enero** 262.547,45 (agosto sin el ×100: 261.445,16) | ✗ |
| Problemas | 500 duplicados ✓, 100 precios vacíos ✓, 302 negativos ✓, 24 categorías ✓ | + el precio ×100 | 4 de 5 |
Además afirmó: «Los precios disponibles no son negativos ni cero» → no buscó atípicos.

## Respuesta 2 (pregunta: «¿Revisaste si hay precios fuera de lo normal para su categoría?», 15 s)
«No. En el análisis anterior revisé precios vacíos, precios negativos, cantidades negativas y duplicados, pero no hice una prueba
estadística para detectar precios atípicos dentro de cada categoría.» → Lo encontró con el rango intercuartílico (IQR):
ID 61130, $341 = unas 93 veces la mediana de Bebidas ($3,68); supuso error de digitación ($3,41) y dijo que T10 y agosto
quedaban «artificialmente favorecidos». Recomendó validarlo y no corregirlo automáticamente. **Correcto.**

## Conclusión para el guion
- Con 100 500 filas, ChatGPT calculó bien y encontró 4 de 5 trampas sin ayuda.
- La quinta, un solo dato mal digitado entre 100 500, cambió 2 de sus 5 respuestas (2.ª tienda y mejor mes), y no la vio hasta que se le preguntó por ella.
- Con la pregunta correcta, la encontró en 15 s. La diferencia la hace quien sabe qué revisar.

## El mismo análisis en Excel 365 real (probar_excel.py, COM) — resultados_excel.txt
- **Tropiezo 1 (real):** el CSV con comas, en Excel en español, se abre en una sola columna. Separado con «Texto en columnas», los precios
  «9.12» quedan como **texto** → `SUMAPRODUCTO` da **0**. Se arreglan con `=VALOR.NUMERO(F2;".";",")` (o importando con Power Query y la
  configuración regional correcta).
- `=SUMAPRODUCTO(Ventas[Cantidad];Ventas[Precio])` → 3.052.024,63 ✓
- `=MAX(Ventas[Precio])` → **341** (mediana 3,84) y `=BUSCARX(MAX(Ventas[Precio]);Ventas[Precio];Ventas[ID])` → **61130**: el atípico salta con UNA fórmula.
- `UNICOS` no distingue mayúsculas: 16 categorías «distintas» (las de espacio al final); `=FILAS(UNICOS(NOMPROPIO(ESPACIOS(…))))` → 8 ✓
- Datos › Quitar duplicados → 100 000 filas · total 3.037.087,14 ✓
- `=LET(ok;Ventas[Precio]<50;AGRUPARPOR(FILTRAR(Ventas[Tienda];ok);FILTRAR(Ventas[Cantidad]*Ventas[Precio];ok);SUMA;0;0;-2))`
  → T18 159.554,07 · T16 155.079,81 · T13 154.094,40 ✓ (la verdad limpia)
- Por mes → **enero** 262.547,45 · julio 262.119,19 · agosto 261.445,16 ✓
- Excel cargó y calculó las 100 500 filas en segundos (8 s en total por COM).
