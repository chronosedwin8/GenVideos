---
canal: edwin-o
tipo: experimento
tema: ¿Estás usando Excel mal? 5 errores de organización que casi todos cometen
slug: usas-mal-excel
serie: Excel sin filtros (6)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: ¿Excel, Python o Power BI? La herramienta que deberías aprender primero
voces: principal = Edwin · {jefe} = Jaider (el jefe con prisa)
---

<!-- Errores distintos a los del video del 24 dic 2026 (texto-número, referencias, BUSCARV sin FALSO, formato, celdas combinadas).
     Pruebas en Excel 365 real (COM): codigo/probar.py y codigo/resultados_com.txt -->

## ESCENA 01 · Provocación
[VISUAL] Título "¿USAS MAL EXCEL?" sobre un libro con 12 pestañas de colores y celdas pintadas.
[VOZ]
[curious] Puedes llevar años usando Excel, saber buscar equis, tablas dinámicas y atajos, y aun así estar usándolo mal. No por las fórmulas, sino por cómo organizas los datos. Hoy te muestro cinco errores que casi todos cometemos, y cuánto trabajo cuestan de verdad.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Antes y después".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque el quinto error no tiene nada que ver con fórmulas, y seguramente lo estás cometiendo hoy mismo.

## ESCENA 03 · Contexto
[VISUAL] Foto de un computador antiguo. Cronología: 30 sep 1985 Excel para Macintosh · 1987 Excel para Windows · 2025 Excel cumple 40 años · 2026 IA dentro de Excel.
[VOZ]
Excel cumplió cuarenta años en dos mil veinticinco. Nació en mil novecientos ochenta y cinco, para el Macintosh. Y en cuarenta años cambió casi todo: llegaron las tablas, las fórmulas dinámicas, Power Query, Python y la inteligencia artificial. Pero hay algo que no cambió: la mayoría de los archivos se siguen organizando como si fueran una hoja de papel.

## ESCENA 04 · Por qué importa en 2027
[VISUAL] Tarjeta: "La IA, las tablas dinámicas y Power Query necesitan datos ordenados". Íconos de los tres.
[VOZ]
Y en dos mil veintisiete eso importa más que nunca, porque las herramientas modernas, incluida la inteligencia artificial, trabajan mucho mejor con datos ordenados. Un archivo desordenado no solo te hace perder tiempo a ti. También confunde a la IA que le pidas ayuda.

## ESCENA 05 · El escenario
[VISUAL] Dos libros lado a lado: "Libro A: una hoja por mes, colores, subtotales" vs "Libro B: una sola tabla".
[VOZ]
El experimento: armé dos libros con exactamente las mismas ventas de un trimestre. El libro A, organizado como lo hace mucha gente. El libro B, organizado bien. Y a los dos les hice la misma pregunta del jefe:
{jefe}¿Cuánto vendió Ana en el trimestre, y cuánto en cada mes? Lo necesito ya.{/jefe}

## ESCENA 06 · Error 1: una hoja por mes
[VISUAL] Libro A con pestañas Enero, Febrero, Marzo. Fórmula 3D =SUMAR.SI(Enero:Marzo!A2:A10;"Ana";Enero:Marzo!B2:B10) → #¡VALOR!.
[FORMULA] =SUMAR.SI(Enero:Marzo!A2:A10;"Ana";Enero:Marzo!B2:B10)
[VOZ]
Error uno: una hoja por mes. Parece ordenado, ¿verdad? Pero mira lo que pasa. Para sumar todo el trimestre, la función suma acepta varias hojas a la vez. Pero si intento sumar solo lo de Ana con sumar punto si a través de las tres hojas, Excel responde con un error de valor. Esa función no trabaja con varias hojas.

## ESCENA 07 · La salida difícil
[VISUAL] Fórmula larga con tres SUMAR.SI unidos por "+" → 1.650. Píldora "¿Y con 12 meses? ¿Y con 3 años?".
[VOZ]
La salida es escribir tres sumar punto si, uno por hoja, y sumarlos. Funciona: mil seiscientos cincuenta. Pero imagina hacer eso con doce meses. O con tres años. Cada pregunta nueva del jefe es una fórmula larguísima.

## ESCENA 08 · La solución
[VISUAL] Libro B: una sola tabla con columna Mes. =SUMAR.SI(TVentas[Vendedor];"Ana";TVentas[Monto]) → 1.650. =PIVOTARPOR → matriz vendedor × mes.
[FORMULA] =PIVOTARPOR(TVentas[Vendedor];TVentas[Mes];TVentas[Monto];SUMA)
[VOZ]
En el libro B, todos los meses están en una sola tabla, con una columna que dice el mes. Una sola fórmula: mil seiscientos cincuenta. Y para la segunda pregunta, la función pivotar por arma en un segundo la tabla de cada vendedor por mes: Ana, setecientos en enero, trescientos cincuenta en febrero y seiscientos en marzo. Dos fórmulas, y el jefe tiene su respuesta.

## ESCENA 09 · Error 2: no usar tablas
[VISUAL] Rango normal: una fila nueva queda fuera de la fórmula. Luego Ctrl+T: la tabla crece y la fórmula la incluye.
[VOZ]
Error dos: trabajar con rangos sueltos en lugar de tablas. Con un rango, cada fila nueva queda por fuera de tus fórmulas, de tus gráficos y de tus tablas dinámicas, hasta que alguien se acuerde de ampliarlos. Con control T conviertes los datos en una tabla, y todo crece solo. Además, las fórmulas se leen mejor: ventas, columna monto, en lugar de B dos dos puntos B mil. Y la tabla trae regalos: los filtros ya vienen puestos, el formato se aplica solo a cada fila nueva, y en la pestaña de diseño de tabla activas una fila de totales con una sola casilla.

## ESCENA 10 · Error 3: subtotales dentro de los datos
[VISUAL] Columna con ventas y filas "Subtotal enero 1.000" intercaladas. SUMA de la columna = 3.600 en lugar de 1.800.
[VOZ]
Error tres: meter subtotales y filas vacías en medio de los datos. Se ve bonito para imprimir. Pero si después alguien suma la columna completa, suma también los subtotales, y el total queda duplicado. Y las filas vacías hacen que los filtros, el orden y las tablas dinámicas se detengan a mitad de camino.

## ESCENA 11 · La solución
[VISUAL] Datos limpios (una fila = un registro) + resumen aparte con SUBTOTALES o tabla dinámica.
[VOZ]
La regla es simple: una fila, un registro. Nada de subtotales, títulos ni filas vacías dentro de los datos. Los resúmenes van aparte, en otra hoja, con una tabla dinámica o con fórmulas. Los datos son una cosa, y el informe es otra.

## ESCENA 12 · Error 4: usar colores como datos
[VISUAL] Lista de facturas pintadas de amarillo ("pagadas") y de rojo ("vencidas"). Pregunta: "¿Cuánto está pagado?" → no existe función.
[VOZ]
Error cuatro, de los más comunes: usar colores como datos. Las facturas pagadas, en amarillo. Las vencidas, en rojo. Se ve clarísimo. Pero ahora pregúntale a Excel cuánto está pagado. No existe una función de Excel que sume por color. Puedes filtrar por color, pero no puedes calcular con él, y la IA tampoco lo ve fácilmente.

## ESCENA 13 · La solución
[VISUAL] Columna "Estado" con Pagada / Vencida. SUMAR.SI por estado. Luego formato condicional que pinta según el estado.
[VOZ]
La solución: el dato va en una columna. Una columna estado que diga pagada o vencida. Con eso, sumar punto si te da el total en segundos. ¿Y los colores? Que los ponga el formato condicional según esa columna. Así tienes el color y el dato.

## ESCENA 14 · Error 5: final final versión tres
[VISUAL] Carpeta con "Informe.xlsx", "Informe_final.xlsx", "Informe_final2.xlsx", "Informe_FINAL_ahora_sí.xlsx". Luego Archivo › Información › Historial de versiones.
[VOZ]
Y el error cinco, el que te prometí: guardar copias con nombres como informe final, informe final dos, e informe final ahora sí. Al mes nadie sabe cuál es el bueno, y alguien termina corrigiendo la versión equivocada. Si guardas en OneDrive o SharePoint, Excel guarda el historial de versiones solo. En archivo, información, historial de versiones, puedes ver y recuperar cualquier versión anterior.

## ESCENA 15 · Bonus: arreglar el libro A en un minuto
[VISUAL] Fórmula =APILARV(Enero:Marzo!A2:B10) que junta las tres hojas en una sola lista. Luego =SUMA(FILTRAR(APILARV(Enero:Marzo!B2:B10);APILARV(Enero:Marzo!A2:A10)="Ana")) → 1.650.
[FORMULA] =APILARV(Enero:Marzo!A2:B10)
[VOZ]
Un bonus, por si ya tienes un libro con una hoja por mes y no quieres rehacerlo a mano. La función apilar v junta los datos de varias hojas, uno debajo del otro, en una sola lista. Con eso, filtrar y sumar te da otra vez los mil seiscientos cincuenta de Ana. Es un puente útil. Pero la solución de fondo sigue siendo una sola tabla, porque cada mes nuevo te obliga a tocar la fórmula.

## ESCENA 16 · Resultado
[VISUAL] Comparar: Libro A (fórmula 3D con error, 3 fórmulas por pregunta, totales duplicados, colores sin cálculo) vs Libro B (2 fórmulas, todo crece solo).
[VOZ]
El resultado del experimento. En el libro A, la fórmula natural dio error, la alternativa necesitó una fórmula por mes, los subtotales duplicaron el total y los colores no se podían sumar. En el libro B, dos fórmulas respondieron las dos preguntas del jefe, y la próxima fila que llegue entra sola. Misma información. Muchísimo menos trabajo.

## ESCENA 17 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Cuando una empresa me pide ayuda con un archivo lento o lleno de errores, casi nunca el problema son las fórmulas. Es la estructura. Cuando ordenamos los datos, la mitad de las fórmulas sobran.

## ESCENA 18 · Veredicto
[VISUAL] Resumen de las 5 reglas: una sola tabla · Ctrl+T · una fila = un registro · el dato en una columna, no en un color · historial de versiones.
[VOZ]
El veredicto: lo que sigue valiendo, y vale más que cualquier fórmula, es organizar bien los datos. Una sola tabla, creada con control T, una fila por registro, los datos en columnas y no en colores, y un solo archivo con historial. Y lo que deberías dejar de hacer: diseñar tus datos para que se vean bonitos impresos. Para eso están los informes.

## ESCENA 19 · Tu reto
[VISUAL] Tarjeta "Tu reto": abre tu archivo más usado y cuenta cuántos de los 5 errores tiene.
[VOZ]
Y te dejo un reto. Abre el archivo de Excel que más usas en tu trabajo o en tus estudios, y cuenta cuántos de estos cinco errores tiene. Si tiene cero, felicitaciones. Si tiene tres o más, ya sabes por dónde empezar esta semana.

## ESCENA 20 · Debate
[VISUAL] Píldora "💬 ¿Cuántas versiones de 'final' tienes?".
[VOZ]
Confiesa en los comentarios: ¿cuántos archivos que dicen final tienes en tu computador ahora mismo? Y ¿cuál de los cinco errores te cuesta más dejar?

## ESCENA 21 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos que explican las tablas, pivotar por y el formato condicional con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel, ya organizadas como debe ser.

## ESCENA 22 · Cierre
[VISUAL] Cierre con próximo video: "¿Excel, Python o Power BI?".
[VOZ]
En el próximo video resolvemos el mismo reto en Excel y en Python, y te digo cuál conviene aprender primero. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
