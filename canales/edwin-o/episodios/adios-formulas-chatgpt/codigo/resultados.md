# Experimento real · chatgpt.com (plan gratuito, modelo por defecto), 28 nov 2026, Chrome de Edwin
Chat «Fórmulas Excel en español». Mensaje exacto: prompt.txt (6 problemas, «Dame solo la fórmula»). Respondió en segundos.

| # | Problema | Fórmula de ChatGPT | Prueba en Excel 365 real (probar.py, COM) |
|---|---|---|---|
| 1 | Total de «Ana» del 1 al 15 de marzo | `=SUMAR.SI.CONJUNTO(C2:C50;B2:B50;"Ana";A2:A50;">="&FECHA(2026;3;1);A2:A50;"<="&FECHA(2026;3;15))` | ✓ con fechas sin hora. ✗ **Silencioso**: una venta del 15/03 a las 15:00 (1.000) queda fuera → da **1.050** en vez de **2.050** |
| 2 | Días hábiles sin festivos | `=DIAS.LAB(A2;B2;F2:F10)` | ✓ lun 2 → vie 27 mar con festivo el 23 = **19** |
| 3 | Dominio del correo | `=DERECHA(A2;LARGO(A2)-ENCONTRAR("@";A2))` | ✓ empresa.com, correo.edu.co. Sin «@» → #¡VALOR!; con espacios copia el espacio |
| 4 | Edad exacta | `=SIFECHA(A2;HOY();"Y")` | ✓ (SIFECHA es una función oculta: no aparece en el asistente de Excel; cumpleaños hoy → 30) |
| 5 | Precio o «No existe» | `=SI.ERROR(BUSCARX(A2;Precios!A:A;Precios!B:B);"No existe")` | ✓ 3.400 / No existe. (BUSCARX ya trae su propio «si no se encuentra»: `=BUSCARX(A2;Precios!A:A;Precios!B:B;"No existe")`, y SI.ERROR esconde cualquier otro error) |
| 6 | Promedio con vacías = 0 | `=PROMEDIO(A2:A100)*(CONTAR(A2:A100)/FILAS(A2:A100))` | ✓ 6,06 (= 600/99). Equivale a `=SUMA(A2:A100)/FILAS(A2:A100)`, más simple. Con la columna vacía: #¡DIV/0! (la simple da 0). Ojo: PROMEDIO y PROMEDIOA dan 200 (ignoran las vacías) |

**Otra prueba:** en un chat nuevo pregunté como un principiante, sin rangos: «como saco en excel cuanto vendio ana en la primera quincena de marzo».
- ChatGPT **recordó el chat anterior**: usó los mismos rangos C2:C50, B2:B50 y el año 2026, porque tiene activada la memoria de chats.
- Esta vez escribió `"<"&FECHA(2026;3;16)`, la versión que **sí** incluye la venta de las 15:00 → 2.050 ✓.
- Misma pregunta, dos fórmulas distintas, y solo una sobrevive al caso límite.

**Marcador:** 6 de 6 funcionan en el caso normal. Hay 2 casos límite que ChatGPT no previó (la hora dentro de la fecha y la columna vacía) y 1 detalle de calidad (SI.ERROR en vez del argumento de BUSCARX).

**Conclusión:** ChatGPT escribe fórmulas buenas. El valor de saber fórmulas pasó de escribirlas a: 1) pedirlas con precisión; 2) leerlas; 3) probarlas con casos límite. No necesitas memorizar la sintaxis, pero sí entender qué hace cada pieza.
