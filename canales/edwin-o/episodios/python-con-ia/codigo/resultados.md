# Experimento real · chatgpt.com (plan gratuito), 28 nov 2026 · chat «Escribir script Python»
Mensaje exacto: prompt.txt («…une todos los archivos de Excel de la carpeta ventas… guarda un resumen por producto en resumen.xlsx. Dame solo el código.»)
Carpeta de prueba `ventas/` con 3 libros (enero, febrero, marzo; hoja Datos) y dos trampas de la vida real:
- `~$ventas_marzo.xlsx`: el archivo temporal de bloqueo que Excel crea mientras un libro está abierto.
- En marzo, una venta de 13 cafés con el precio escrito «N/A».

## Versión 1 (script_chatgpt.py) — limpia, bien comentada, 45 líneas
- Ejecutada tal cual: **falla** → `ValueError: Excel file format cannot be determined, you must specify an engine manually.` (leyó el `~$`).
- Sin el `~$` (como si Excel estuviera cerrado): imprime «Proceso completado. Archivo resumen.xlsx generado correctamente.»
  pero pandas leyó «N/A» como vacío y **la venta de 13 cafés (234) quedó fuera sin aviso**: total 7.867,5 en vez de 8.101,5.

## Versión 2 (script_chatgpt_v2.py) — tras pegarle el error
- Diagnóstico correcto: «Hay archivos temporales de Excel que comienzan con ~$». Agrega `if archivo.name.startswith("~$"): continue`,
  `engine="openpyxl"` y un `try/except` que solo imprime el error y sigue.
- Funciona con la carpeta original ✓… pero **sigue omitiendo la venta «N/A» en silencio** (7.867,5). Además, el `except` que solo imprime
  haría que un libro dañado desaparezca del resumen con una línea en la consola.

## Conclusión para el guion
- La IA escribe en segundos un código que a un principiante le tomaría horas, y corrige bien un error cuando se lo muestras.
- Pero los errores que no hacen ruido (un dato «N/A», un `except` que traga errores) solo los ve quien sabe leer el código y comprobar el total.
- Lo que hay que aprender de Python ya no es la sintaxis de memoria: es leer código, entender los datos y verificar resultados.

## Versión revisada (script_revisado.py, escrita por el canal y ejecutada) — 19 líneas
- Salta el `~$`, convierte Precio con `pd.to_numeric(errors="coerce")` y **avisa** de las ventas sin precio en vez de omitirlas:
  «⚠ 1 ventas sin precio válido: ventas_marzo.xlsx · 2026-03-05 · Café · 13». Filas leídas: 75 · total 7.867,5 (ahora sabes que falta una).
