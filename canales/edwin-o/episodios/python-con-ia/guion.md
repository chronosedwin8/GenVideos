---
canal: edwin-o
tipo: experimento
tema: ¿Vale la pena aprender Python en 2027 si la IA ya programa por ti? Prueba real con ChatGPT
slug: python-con-ia
serie: Excel sin filtros (15)
programa: chatgpt.com (plan gratuito) + Python 3.14 + pandas
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: Deja de hacer esto en Excel: existe una forma mucho más rápida
voces: principal = Edwin · {ia} = Luisa (respuestas reales de ChatGPT) · {jefe} = Jaider
---

<!-- Resultados reales en codigo/resultados.md · scripts de ChatGPT ejecutados tal cual: script_chatgpt.py y script_chatgpt_v2.py -->

## ESCENA 01 · Provocación
[VISUAL] Pantalla con código generado en segundos y un mensaje "Proceso completado correctamente ✓". Título "¿PYTHON SIN APRENDER?".
[VOZ]
[curious] ¿Para qué aprender Python si puedes pedirle a la inteligencia artificial que escriba el código por ti? Le pedí a ChatGPT un programa real, lo ejecuté con datos reales, y el programa terminó diciendo proceso completado correctamente. El problema es que no era cierto.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Código de IA, datos reales".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Quédate hasta el final, porque te voy a decir exactamente qué parte de Python ya no necesitas memorizar, y cuál es más importante que nunca.

## ESCENA 03 · Contexto: programar con vibras
[VISUAL] Tarjeta: Collins, palabra del año 2025: "vibe coding". Definición: convertir lenguaje natural en código con IA.
[VOZ]
En noviembre de dos mil veinticinco, el diccionario Collins eligió como palabra del año vibe coding, algo así como programar por intuición. Describe una forma de programar en la que le explicas a la inteligencia artificial lo que quieres, en tu idioma, y ella escribe el código. El término lo popularizó el investigador Andrej Karpathy a comienzos de ese año.

## ESCENA 04 · La pregunta de 2027
[VISUAL] Comparar: "Antes: memorizar sintaxis" vs "Ahora: describir lo que quieres".
[VOZ]
Entonces la pregunta es lógica. Si antes había que memorizar cómo se escribe cada instrucción, y ahora basta con describir lo que quieres, ¿todavía vale la pena aprender Python? Vamos a comprobarlo con un caso de oficina.

## ESCENA 05 · El escenario
[VISUAL] Carpeta "ventas" con ventas_enero.xlsx, ventas_febrero.xlsx, ventas_marzo.xlsx. Mensaje del jefe.
[VOZ]
El escenario: una carpeta con tres libros de Excel, uno por mes, con las ventas de una tienda. Y el pedido de siempre:
{jefe}Une las ventas de los tres meses y sácame el total por producto. Y que sirva para los próximos meses también.{/jefe}
Un trabajo perfecto para un programa de Python.

## ESCENA 06 · Las dos trampas
[VISUAL] Dos íconos: archivo "~$ventas_marzo.xlsx" (Excel abierto) · celda Precio = "N/A".
[VOZ]
Pero dejé dos trampas de la vida real. La primera: cuando tienes un libro de Excel abierto, Excel crea en la misma carpeta un archivo temporal que empieza con una virgulilla y un signo de dólar. La segunda: en marzo, una venta de trece cafés tiene el precio escrito como ene a, porque alguien no lo sabía.

## ESCENA 07 · El pedido a ChatGPT
[VISUAL] Chat: "Escribe un script de Python que una todos los archivos de Excel de la carpeta ventas… Dame solo el código."
[VOZ]
Le pedí a ChatGPT, en su plan gratuito, un programa que una todos los archivos de la carpeta, agregue el nombre del archivo, calcule el total y guarde un resumen por producto. Solo el código.

## ESCENA 08 · El código
[VISUAL] Código de ChatGPT (31 líneas de código, bien comentado): glob("*.xlsx") · read_excel · concat · groupby · ExcelWriter.
[CODIGO] script_chatgpt.py
[VOZ]
En segundos me dio un código limpio, bien organizado y con comentarios en español. Recorre la carpeta, lee cada libro, calcula cantidad por precio, une todo y agrupa por producto. A simple vista, perfecto. Un principiante habría tardado horas en escribir esto.

## ESCENA 09 · Primera ejecución
[VISUAL] Terminal: ValueError: Excel file format cannot be determined, you must specify an engine manually.
[VOZ]
Lo ejecuté tal cual. Y falló: un error en inglés que dice que no puede determinar el formato de un archivo de Excel. ¿Cuál archivo? El temporal, el que empieza con virgulilla. El código intentó abrirlo como si fuera un libro normal.

## ESCENA 10 · Le muestro el error
[VISUAL] Chat: el error pegado. Respuesta real (recreada): "Hay archivos temporales de Excel que comienzan con ~$".
[VOZ]
Hice lo que haría cualquiera: le pegué el error a ChatGPT. Y el diagnóstico fue correcto:
{ia}Ese error ocurre porque pandas no logra identificar el formato de alguno de los archivos. La causa más común: hay archivos temporales de Excel que comienzan con virgulilla y signo de dólar.{/ia}
Me dio una versión corregida que ignora esos archivos.

## ESCENA 11 · Segunda ejecución
[VISUAL] Terminal: "Procesando: ventas_enero.xlsx · febrero · marzo · ¡Proceso completado!". Resumen: Café 3.510 · Chocolate 1.980 · Té 1.662,5 · Galletas 715 → total 7.867,5.
[VOZ]
Segunda ejecución. Procesó los tres archivos y terminó con un mensaje feliz: proceso completado. El resumen se veía bien: café, tres mil quinientos diez; chocolate, mil novecientos ochenta. Total: siete mil ochocientos sesenta y siete coma cinco. ¿Listo para enviarlo al jefe?

## ESCENA 12 · El error silencioso
[VISUAL] Fila de marzo: Café · 13 · "N/A" → Total vacío. Faltan 13 × 18 = 234. Total real: 8.101,5.
[VOZ]
No. Faltaba una venta. La biblioteca pandas leyó el ene a como un valor vacío. Al multiplicar trece por vacío, el total de esa venta quedó vacío, y la suma simplemente lo ignoró. Trece cafés, doscientos treinta y cuatro de ventas, desaparecieron sin ningún aviso. Y el programa dijo correctamente.

## ESCENA 13 · Y hay otro riesgo
[VISUAL] Código v2: try/except que solo imprime "Error en …" y continúa.
[VOZ]
Y la versión corregida trae otro riesgo escondido. Agregó un bloque que, si un archivo falla, solo imprime un mensaje y sigue con los demás. Si un libro llega dañado, desaparece del resumen, con una línea en la consola que nadie lee. Funciona, pero en silencio.

## ESCENA 14 · La versión revisada
[VISUAL] Código revisado (19 líneas): to_numeric(errors="coerce") + aviso "⚠ 1 ventas sin precio válido: ventas_marzo.xlsx · Café · 13".
[CODIGO] script_revisado.py
[VOZ]
Entonces escribí una versión revisada, de diecinueve líneas. La diferencia está en tres líneas: convierte el precio a número y, si alguna venta no tiene un precio válido, avisa cuál es, en qué archivo y cuántas unidades. Al ejecutarla, mostró la venta de los trece cafés. Ahora el total viene con una advertencia, en lugar de una mentira.

## ESCENA 15 · Resultado
[VISUAL] Tabla de 4 criterios: Tiempo · Precisión · Errores · Calidad, IA vs. revisión humana.
[VOZ]
El resultado. En tiempo, la inteligencia artificial ganó por mucho: código en segundos y una corrección acertada en cuanto le mostré el error. En precisión, el resumen se veía bien, pero estaba incompleto. En errores, hubo uno ruidoso, que se arregló fácil, y uno silencioso, que nadie habría notado. Y en calidad, el código era bonito; le faltaba desconfiar de los datos. Ojo: el problema no fue que la inteligencia artificial sea mala programando. Fue que nadie le dijo que los datos podían venir sucios, y nadie revisó el total antes de entregarlo.

## ESCENA 16 · Cómo pedirlo mejor
[VISUAL] Mensaje recomendado: "…ignora archivos temporales, avisa si hay precios o cantidades no numéricas y muestra cuántas filas leíste de cada archivo."
[VOZ]
La próxima vez, pídelo mejor desde el principio. Además de lo que quieres, dile qué debe vigilar: que ignore los archivos temporales, que te avise si hay precios o cantidades que no son números, y que muestre cuántas filas leyó de cada archivo. Con esa última instrucción, si un archivo llega vacío o dañado, lo notas en el mismo momento. No es magia: es saber qué puede salir mal.

## ESCENA 17 · Lo que sí debes aprender
[VISUAL] Cuadrícula: Tipos de datos · Valores vacíos · Rutas y archivos · Leer un error (traceback) · Verificar totales.
[VOZ]
Entonces, ¿qué sí debes aprender de Python? Cinco cosas que la IA no te puede ahorrar. Los tipos de datos: número, texto, fecha. Qué pasa con los valores vacíos. Cómo funcionan las rutas y los archivos. Leer un mensaje de error sin miedo. Y verificar un total contra la fuente. Con eso, puedes revisar cualquier código que te escriba una inteligencia artificial.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Lo que les digo a mis estudiantes: la IA es como un asistente muy rápido y muy seguro de sí mismo. Le puedes delegar el trabajo, pero no la responsabilidad de revisarlo.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (leer código, entender los datos, verificar totales, saber qué pedir) vs Deja de hacerlo (memorizar sintaxis, escribir todo desde cero).
[VOZ]
El veredicto: sí vale la pena aprender Python, pero no como antes. Lo que puedes dejar de hacer: memorizar la sintaxis y escribir todo desde cero. Para eso, la IA es una ayuda enorme. Lo que vale más que nunca: leer código y entender qué hace cada línea, conocer tus datos y verificar los totales contra la fuente. La IA escribe. Tú respondes por el resultado.

## ESCENA 20 · Cómo aprender Python en 2027
[VISUAL] Lista: 1. Pide el código · 2. Pide que lo explique línea por línea · 3. Ejecuta con datos difíciles · 4. Compara el total con Excel.
[VOZ]
Y mi recomendación para aprender en dos mil veintisiete. Pide el código a la IA. Después pídele que te lo explique línea por línea. Ejecútalo con datos difíciles, no solo con los perfectos. Y compara el total con Excel. Así aprendes Python de verdad, y a la vez aprendes a desconfiar como un profesional.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Programas con IA? ¿Revisas el código?".
[VOZ]
Cuéntame en los comentarios: ¿has usado código hecho por inteligencia artificial en tu trabajo? ¿Y lo revisaste línea por línea?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de Python con Excel y de automatización que explican estos temas con mayor profundidad, con pantallas reales. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "Deja de hacer esto en Excel".
[VOZ]
En el próximo video te muestro una tarea que mucha gente hace a mano durante minutos, y que Excel resuelve en un segundo. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
