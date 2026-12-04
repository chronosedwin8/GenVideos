# Experimento real · chatgpt.com (plan gratuito, modelo por defecto, sin «Think»), 28 nov 2026, Chrome de Edwin
Chat: «Informe de ventas trimestrales». ChatGPT mostró dos opciones (A/B); se tomó siempre la «Option 1».

## Ronda 1 (prompt1.txt: 79 filas, 4 trampas) — respondió en 42 s («Worked for 42s»), usó análisis con código
- Por región (con el duplicado, normalizó "Norte "): Norte 5.507.500 · Sur 3.839.800 · Centro 2.486.400 · total 11.833.700 → **correcto**
- Mejor vendedor: Carlos Peña 3.947.800 (33,4 %) → **correcto**; listó «Sin vendedor asignado 240.000»
- Por mes: ene 4.371.800 · feb 2.749.400 · mar 4.712.500 + gráfico de barras → **correcto** (con el duplicado)
- Anomalías: encontró **las 4** (F-1031 duplicada, cantidad -6 en F-1060, F-1066 sin vendedor, «Norte » con espacio en F-1013 y F-1048)
- Dio escenario corregido sin duplicado: total 11.737.700, Centro 2.390.400 → **correcto**
- Supuso por su cuenta «pesos colombianos (COP)» (no se le dijo el país)
- No notó que F-1013 la vendió Carlos Peña (región Sur) en la región Norte

## Ronda 2 (prompt2.txt: 10 ventas de abril) — «Worked for 13s»
- Norte 6.490.600 · Sur 4.106.400 · Centro 2.674.900 · total 13.271.900 · Carlos Peña 4.214.400 · abril 1.438.200 → **todo correcto**
- Avisó que abril solo tiene datos hasta el 25 (no es una caída real todavía).
- Por un error de envío le llegaron **las mismas 10 filas dos veces**: lo detectó («coinciden con los registros ya procesados») y **no las sumó dos veces**.

## Ronda 3 (prompt3.txt: «¿cómo hago que se actualice solo en Excel?») — por un error de envío la pregunta salió 3 veces → 3 respuestas distintas
Propuesta común: Tabla (Ctrl+T) «TablaVentas» + columna Total `=[@Cantidad]*[@Precio]` + SUMAPRODUCTO con ESPACIOS + ORDENAR/UNICOS/FILTRAR + INDICE/COINCIDIR + SUMAR.SI.CONJUNTO por mes + control de duplicados con CONTAR.SI.
Probado en Excel 365 real (probar_formulas.py, COM):
- ✓ `=SUMAPRODUCTO((ESPACIOS(TablaVentas[Región])=A2)*TablaVentas[Cantidad]*TablaVentas[Precio])` → 5.507.500 / 3.839.800 / 2.486.400
- ✗ Respuesta 1, paso 3: `=SUMAR.SI(TablaVentas[Vendedor];D2#;TablaVentas[Cantidad]*TablaVentas[Precio])` → **Excel no deja ni escribirla** (SUMAR.SI exige un rango, no una multiplicación). En la misma respuesta, más abajo, la corrige usando la columna Total.
- ✓ `=SUMAR.SI(TablaVentas[Vendedor];D2#;TablaVentas[Total])` + `=INDICE(D2#;COINCIDIR(MAX(E2#);E2#;0))` → Carlos Peña 3.947.800
- ✓ SUMAR.SI.CONJUNTO por mes con fechas en J2:J5 → 4.371.800 / 2.749.400 / 4.712.500 / 1.438.200
- ✗ Respuesta 3: `=FECHA(2026;SECUENCIA(12);1)` + `=SUMAR.SI.CONJUNTO(TablaVentas[Total];TablaVentas[Fecha];">="&J2#;TablaVentas[Fecha];"<"&FECHA.MES(J2#;1))` → **devuelve 0 en los 12 meses, sin mostrar error**. Causa: FECHA.MES no acepta un rango derramado (FECHA.MES(J2#;1) = #¡VALOR!). Arreglo probado: `FECHA.MES(J2#+0;1)` → 4.371.800 / 2.749.400 / 4.712.500 / 1.438.200 / 0…
- ✓ Al pegar las 10 filas de abril debajo de la Tabla, la tabla creció a 89 filas y **todo se actualizó solo** (Carlos 4.214.400, Norte 6.490.600).
- ✓ Control de duplicados marca las 2 filas de F-1031.
Archivo resultante: informe_automatico.xlsx

## Conclusión para el guion
- Para **analizar** un lote de datos, ChatGPT (gratis) fue rápido y preciso: 0 errores de cálculo y 4/4 trampas encontradas.
- Pero no **reemplaza** el archivo: cada mes hay que volver a pegar los datos, y cuando le pedí el sistema que se actualiza solo,
  escribió fórmulas de Excel… con 2 errores (uno que Excel rechaza y otro silencioso que da ceros). La misma pregunta dio 3 versiones.
- Veredicto: ChatGPT es el analista; Excel es el sistema. Y necesitas saber Excel para revisar lo que te da ChatGPT.
