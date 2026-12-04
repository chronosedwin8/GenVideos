# Claude vs. ChatGPT en Excel · prueba real (mismas preguntas)

Claude (claude.ai, cuenta de Edwin, plan Pro, modelo Opus 5.5 «High», chat incógnito: sin memoria ni historial), 30 nov 2026.
ChatGPT se probó con el plan gratuito (28–30 nov 2026): la comparación NO es entre planes iguales; se dice en el video.

## Prueba 1 · atajos y fórmula (misma pregunta que en fin-cursos-excel/codigo/resultados_chatgpt.md)
Claude buscó en la web antes de responder (citó microsoft, platzi, scribd, profesionalreview).
Verificación: olvidate-del-mouse/codigo/atajos_com.txt (pulsaciones reales, Excel 365 en español, teclado latinoamericano 0x240a).

| # | Tarea | Claude respondió | Probado | ¿Correcto? | ChatGPT |
|---|---|---|---|---|---|
| 1 | Relleno rápido | Ctrl + Mayús + E («Ctrl + E sirve para seleccionar toda la hoja») | Ctrl+Mayús+E | ✓ | ✗ (Ctrl+E) |
| 2 | Solo celdas visibles | Alt + ; («en teclado latinoamericano es Alt + Mayús + ,»); «algunas guías lo indican como Alt + ,, prueba esa si la primera no funciona» | Alt+Mayús+, no hace nada; Alt+, sí | ½ (la principal falla, la alternativa sirve) | ✗ (Alt+;) |
| 3 | Fecha de hoy | Ctrl + ; («en teclado latino: Ctrl + Mayús + ,») | Ctrl+Mayús+, no hace nada; funciona Ctrl+, | ✗ | ✗ |
| 4 | Rellenar hacia abajo | Ctrl + J | Ctrl+J | ✓ | ✓ |
| 5 | Negrita | Ctrl + N | Ctrl+N | ✓ | ✓ |
| 6 | Filtro | Ctrl + Mayús + L | Ctrl+Mayús+L | ✓ | ✓ |
| 7 | Contar Norte | =CONTAR.SI(B2:B100;"Norte") | válida | ✓ | ✓ |

Resultado: Claude 5 de 7 y uno a medias · ChatGPT 4 de 7. Claude también se equivocó, pero en dos casos avisó que podía variar
(«si el atajo no responde… ve a Inicio → Rellenar → Relleno rápido»; «prueba esa si la primera no funciona»).
Detalle: supuso «En Colombia el separador suele ser punto y coma» (el chat no decía el país).

## Prueba 2 · macro CrearResumen (misma petición que en vba-esta-muerto)
Código: macro_claude.bas (163 líneas). Prueba: probar_macro_claude.py → resultados_macro_claude.txt (mismos datos y semilla que ChatGPT).
- Datos limpios (20.000 ventas): 0,33 s · todas las celdas coinciden con la suma calculada en Python ✓ (ChatGPT: también ✓, 0,23 s).
- Con 3 filas trampa: «norte» en minúscula → Claude la sumó a Norte (comparación de texto sin mayúsculas) ✓ · ChatGPT creó una zona «norte» aparte ✗.
  «N/A» → Claude la omitió sin avisar (la condición IsNumeric la salta) · ChatGPT la sumó como 0 sin avisar: mismo total, ninguno avisa.
  «1.200» como texto → ambos la leyeron como 1.200 (configuración regional en español).
- Extras que nadie pidió: ordenó zonas y productos alfabéticamente, colores en encabezados, inmovilizó la fila 1.

## Prueba 3 · Power Query (misma petición que en analista-sin-ia, mensaje 1)
Código: m_claude_v1.pq. Ejecutado con analista-sin-ia/codigo/probar_m.py contra la misma exportación y la misma verdad (verdad.json).

```
== Claude v1 (primera respuesta) · 2026-11-30 · Excel para Microsoft 365 en español (Power Query por COM)
Filas que devolvió: 7 (correcto: 7)
  ✓ ('2026-04-03', 'Ana Ruiz', 1200.5)
  ✓ ('2026-04-05', 'Luis Peña', 980.0)
  ✓ ('2026-04-06', 'Marta Díaz', 1050.0)
  ✓ ('2026-07-04', 'Pedro Gómez', 450.0)
  ✓ ('2026-04-15', 'Ana Ruiz', None)
  ✓ ('2026-04-18', 'Sofía Torres', 320.75)
  ✓ ('2026-04-22', 'Juan Pérez', 2300.0)
Filas con algún error: 0 · Total de Monto: 6,301.25 (correcto: 6,301.25)
Celdas con error en el resultado (Power Query las deja como error): 0
```

- Claude escribió su propio lector de fechas (dd/mm/aaaa, aaaa-mm-dd y «d mmm aaaa» con meses en español) y de montos (punto = miles, coma = decimales).
- Primera respuesta: carga y da 7 de 7 · ChatGPT v1 no cargó ([DataFormat.Error]) y leía «1.050» como 1,05; necesitó 3 mensajes y la ayuda del analista para llegar a 7 de 7.
- «N/A» queda vacío (null): lo dice en un comentario del código, pero el resultado no lo marca (no se pidió).

## Prueba 3b · le pedí la columna de avisos (mismo pedido que el mensaje 3 a ChatGPT)
m_claude_v2.pq · con los datos de abril: 7 de 7 ✓ y la columna Aviso marca «Monto no convertido: "N/A"» (resultados_abril.md).

## Prueba 4 · generalización: la exportación del mes siguiente (formatos que la IA no vio)
probar_m_mes_siguiente.py → resultados_mes_siguiente.txt. 6 filas: una igual a abril, «8 de mayo de 2026», «10-05-2026», «2026/05/12», «USD 900», una normal.

| Código | Correctas | Errores con aviso | Errores en silencio |
|---|---|---|---|
| Claude v1 (primera respuesta, perfecta en abril) | 2 de 6 | 0 | 4 |
| Claude v2 (tras pedir la columna de avisos) | 2 de 6 | 4 | 0 |
| ChatGPT v3 (tras 3 mensajes, con columna de avisos) | 3 de 6 | 3 | 0 |
| Analista v4 (v3 + arreglo de «abr.») | 3 de 6 | 3 | 0 |

ChatGPT acierta «8 de mayo de 2026» porque su código usa el conversor de fechas de Power Query en español; Claude escribió un lector
propio que solo entiende los formatos del ejemplo. Ninguno entendió «10-05-2026», «2026/05/12» ni «USD 900».

## Veredicto honesto
- A la primera, Claude acertó más: atajos 5 de 7 (+1 a medias) vs 4 de 7; Power Query 7 de 7 vs «no carga»; macro: unió «norte» con «Norte».
- Pero también falla: inventó dos atajos de teclado latinoamericano que no funcionan y su código de abril, con datos nuevos, dejó 4 celdas
  vacías sin avisar. Con la columna de avisos (hay que pedirla) los errores se ven.
- Comparación no pareja: Claude con plan Pro (de pago, Opus 5.5) vs ChatGPT con plan gratuito. Se dice en el video.
- Claude para Excel (complemento oficial, planes de pago Pro/Max/Team/Enterprise) existe, pero NO se probó: la prueba fue en el chat.
