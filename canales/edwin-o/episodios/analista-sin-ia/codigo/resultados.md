# Analista sin IA · resultados reales

ChatGPT (plan gratuito, chatgpt.com, cuenta de Edwin), 28 nov 2026. Conversación completa en prompt.txt. Cada código M se ejecutó
en Excel para Microsoft 365 en español (Power Query por COM) contra exportacion.csv; la verdad está en verdad.json (7 filas, total 6.301,25).

## Resumen
| Camino | ¿Carga? | Filas correctas | Qué pasó |
|---|---|---|---|
| Sin IA (botones del editor) | No, hasta arreglar la fecha | 6 de 7 en la vista previa | «6 abr 2026» aparece como Error (visible, en rojo) |
| ChatGPT v1 | No | — | [DataFormat.Error] We couldn't parse the input provided as a Date value. Además, su código lee «1.050» y «2.300» como 1,05 y 2,3 (en-US) |
| ChatGPT v2 (le pasé el error) | Sí | 6 de 7 | Marta Díaz queda SIN fecha y sin aviso (try … otherwise null). ChatGPT había escrito «6 abr 2026 → 06/04/2026» |
| ChatGPT v3 (le dije que revisé) | Sí | 6 de 7 | Misma conversión de fecha, pero ahora la columna Observaciones dice «Fecha no convertible». Su tabla de «resultado esperado» decía Marta OK y Pedro 07/04/2026 (es 4 de julio) |
| v4 = v3 + arreglo del analista | Sí | 7 de 7 | Power Query en español espera la abreviatura con punto: «6 abr. 2026» sí convierte (diag2_resultado.txt) |

Diagnóstico de conversiones (diag.pq): «1.050» con en-US = 1,05 · con es-ES = 1050 · «6 abr 2026» falla con es-ES, es-CO y es-MX.

## Detalle de cada ejecución

```
== ChatGPT v1 (primera respuesta) · 2026-11-28 · Excel para Microsoft 365 en español (Power Query por COM)
✗ La consulta falló al actualizar: [DataFormat.Error] We couldn't parse the input provided as a Date value.
```

```
== ChatGPT v2 (después de pasarle el error) · 2026-11-28 · Excel para Microsoft 365 en español (Power Query por COM)
Filas que devolvió: 7 (correcto: 7)
  ✓ ('2026-04-03', 'Ana Ruiz', 1200.5)
  ✓ ('2026-04-05', 'Luis Peña', 980.0)
  ✗ (None, 'Marta Díaz', 1050.0)   ← correcto: ('2026-04-06', 'Marta Díaz', 1050)
  ✓ ('2026-07-04', 'Pedro Gómez', 450.0)
  ✓ ('2026-04-15', 'Ana Ruiz', None)
  ✓ ('2026-04-18', 'Sofía Torres', 320.75)
  ✓ ('2026-04-22', 'Juan Pérez', 2300.0)
Filas con algún error: 1 · Total de Monto: 6,301.25 (correcto: 6,301.25)
Celdas con error en el resultado (Power Query las deja como error): 0
```

```
== ChatGPT v3 (con columna Observaciones) · 2026-11-28 · Excel para Microsoft 365 en español (Power Query por COM)
  Observaciones fila 1: OK
  Observaciones fila 2: OK
  Observaciones fila 3: Fecha no convertible
  Observaciones fila 4: OK
  Observaciones fila 5: Monto no disponible (N/A)
  Observaciones fila 6: OK
  Observaciones fila 7: OK
Filas que devolvió: 7 (correcto: 7)
  ✓ ('2026-04-03', 'Ana Ruiz', 1200.5)
  ✓ ('2026-04-05', 'Luis Peña', 980.0)
  ✗ (None, 'Marta Díaz', 1050.0)   ← correcto: ('2026-04-06', 'Marta Díaz', 1050)
  ✓ ('2026-07-04', 'Pedro Gómez', 450.0)
  ✓ ('2026-04-15', 'Ana Ruiz', None)
  ✓ ('2026-04-18', 'Sofía Torres', 320.75)
  ✓ ('2026-04-22', 'Juan Pérez', 2300.0)
Filas con algún error: 1 · Total de Monto: 6,301.25 (correcto: 6,301.25)
Celdas con error en el resultado (Power Query las deja como error): 0
```

```
== Versión 4: v3 + arreglo del analista (abreviatura con punto) · 2026-11-28 · Excel para Microsoft 365 en español (Power Query por COM)
  Observaciones fila 1: OK
  Observaciones fila 2: OK
  Observaciones fila 3: OK
  Observaciones fila 4: OK
  Observaciones fila 5: Monto no disponible (N/A)
  Observaciones fila 6: OK
  Observaciones fila 7: OK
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

```
== Sin IA: pasos con botones del editor (vista previa; «Error» = la celda que el editor marca en rojo).
   Al cargar a la hoja sin revisar, Excel muestra el mismo error que la v1 de ChatGPT: [DataFormat.Error] We couldn't parse the input provided as a Date value.
Fecha | Cliente | Monto
3/04/2026 | Ana Ruiz | 1200,5
5/04/2026 | Luis Peña | 980
Error | Marta Díaz | 1050
4/07/2026 | Pedro Gómez | 450
15/04/2026 | Ana Ruiz | 
18/04/2026 | Sofía Torres | 320,75
22/04/2026 | Juan Pérez | 2300
```
