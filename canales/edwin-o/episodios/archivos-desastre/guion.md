---
canal: edwin-o
tipo: experimento
tema: ¿Por qué tus archivos de Excel terminan siendo un desastre? Lo medí: peso, velocidad y errores escondidos
slug: archivos-desastre
serie: Excel sin filtros (23)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: Deja de usar el mouse: estos atajos de Excel te ahorran muchísimo tiempo
voces: principal = Edwin · {jefe} = Jaider (el jefe que se queja del archivo lento)
---

<!-- Mediciones reales en Excel 365 (COM): codigo/resultados_com.txt (20.000 ventas; tiempos = mediana de 5 ediciones) -->

## ESCENA 01 · Provocación
[VISUAL] Contador: 6 ms → 4.438 ms. Archivo: 535 KB → 6.950 KB. Título "¿POR QUÉ ES TAN LENTO?".
[VOZ]
[curious] Escribí un número en una celda que ninguna fórmula usa, y Excel tardó más de cuatro segundos en responder. El mismo archivo, con otra fórmula que da el mismo resultado, tardó seis milésimas. Hoy medí, con números, qué hace que un archivo de Excel se vuelva lento, pesado y confuso.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Archivos desastre".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a mostrar el botón que Excel agregó para limpiar archivos pesados.

## ESCENA 03 · Contexto
[VISUAL] Tarjeta: Raymond Panko (Universidad de Hawái), recopilación de auditorías de campo 1995–2007: errores en el 88 % de 113 hojas de cálculo revisadas.
[VOZ]
Un dato de contexto. El investigador Raymond Panko, de la Universidad de Hawái, recopiló auditorías reales de hojas de cálculo hechas entre mil novecientos noventa y cinco y dos mil siete. En ciento trece hojas revisadas, el ochenta y ocho por ciento tenía al menos un error. No es un dato sobre todos los archivos del mundo, pero muestra algo claro: entre más desordenado el archivo, más fácil que un error se esconda.

## ESCENA 04 · Por qué importa
[VISUAL] Íconos: archivo lento · archivo pesado · "nadie sabe qué hace esta hoja". Píldora "El desorden se acumula sin que lo notes".
[VOZ]
Y el desorden no llega de un día para otro. Se acumula: un formato por aquí, una fórmula por allá, una hoja auxiliar que nadie borra. Hasta que un día el archivo tarda en abrir, pesa demasiado para enviarlo por correo, y nadie se atreve a tocarlo.

## ESCENA 05 · El escenario
[VISUAL] Libro con 20.000 ventas (Venta · Zona · Producto · Monto). 535 KB. Ctrl+Fin → D20001.
[VOZ]
El escenario: un libro con veinte mil ventas, con zona, producto y monto. Limpio, pesa quinientos treinta y cinco kilobytes, y control fin me lleva a la última venta. Y el jefe dice:
{jefe}Este archivo antes abría rápido. Ahora cada vez que escribo algo se congela. ¿Qué le hicieron?{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: 4 hábitos comunes · medir peso (KB) y tiempo de recálculo · comparar con el archivo limpio.
[VOZ]
Las reglas: tomé cuatro hábitos muy comunes y los apliqué al archivo limpio, uno por uno. Después de cada uno medí el peso del archivo y el tiempo que tarda Excel en recalcular cuando escribes algo. Sin suposiciones, solo mediciones.

## ESCENA 07 · Hábito 1: las funciones volátiles
[VISUAL] Columna con =SUMA($D$2:D2) → escribir en Z1 → 6 ms. Columna con =SUMA(INDIRECTO("D2:D"&FILA())) → escribir en Z1 → 4.438 ms.
[FORMULA] =SUMA(INDIRECTO("D2:D"&FILA()))
[VOZ]
Hábito uno: las funciones volátiles. Agregué una columna de acumulados, con suma desde la primera venta hasta la fila actual. Escribir en una celda cualquiera: seis milésimas de segundo. Luego cambié esa fórmula por otra que da exactamente lo mismo, pero usando indirecto. Escribir en la misma celda: cuatro mil cuatrocientos treinta y ocho milésimas. Más de ochocientas veces más lento.

## ESCENA 08 · Por qué pasa
[VISUAL] Lista de funciones volátiles: INDIRECTO · DESREF · HOY · AHORA · ALEATORIO. "Se recalculan con cualquier cambio". Con DESREF simple: 21 ms · con HOY: 14 ms.
[VOZ]
¿Por qué? Porque indirecto es una función volátil: Excel la recalcula cada vez que cambias cualquier cosa en el libro, aunque no tenga relación. Otras volátiles son desref, hoy, ahora y aleatorio. Ojo: no son malas por sí solas. Con fórmulas sencillas, desref tardó veintiún milésimas y hoy, catorce. El problema es combinarlas con cálculos pesados, en miles de filas.

## ESCENA 09 · Hábito 2: formato por todas partes
[VISUAL] Relleno a las columnas A:Z completas → 544 KB (+9 KB). Relleno y bordes a un bloque A2:Z100001 → 6.950 KB.
[VOZ]
Hábito dos: el formato. Aquí me llevé una sorpresa. Seleccioné las columnas completas, de la A a la zeta, y les puse relleno. El archivo pasó de quinientos treinta y cinco a quinientos cuarenta y cuatro kilobytes. Casi nada. Pero cuando seleccioné un bloque de cien mil filas por veintiséis columnas, y le puse relleno y bordes, el archivo saltó a seis mil novecientos cincuenta kilobytes. Trece veces más pesado, por un formato que ni siquiera tiene datos.

## ESCENA 10 · La diferencia
[VISUAL] Comparar: "Columna completa" → Excel guarda una sola regla · "Bloque de celdas" → Excel guarda celda por celda.
[VOZ]
La diferencia es cómo lo guarda Excel. Cuando das formato a una columna completa, Excel guarda una sola instrucción para toda la columna. Cuando das formato a un bloque de celdas, guarda la información celda por celda. Por eso, si necesitas dar formato a mucho espacio, es mejor la columna completa. O mejor aún: una tabla, que aplica el formato solo donde hay datos.

## ESCENA 11 · Hábito 3: la celda olvidada
[VISUAL] Escribir "prueba" en H1048000 y borrarla → Ctrl+Fin lleva a H1048000. Con relleno blanco → rango usado A1:H1048000.
[VOZ]
Hábito tres: la celda olvidada. Escribí la palabra prueba en la fila un millón cuarenta y ocho mil, y la borré. Control fin ya no me llevaba a la última venta, sino a esa fila. Y si esa celda queda con algún formato, como un relleno blanco, Excel considera que tu hoja usa más de un millón de filas. La barra de desplazamiento se vuelve casi inútil, y moverte por la hoja se vuelve incómodo.

## ESCENA 12 · El arreglo
[VISUAL] Seleccionar desde la fila 20.002 hasta el final → Eliminar filas (no "borrar"). Igual con las columnas. Guardar. Rango usado: A1:D20001 ✓.
[VOZ]
El arreglo: selecciona todas las filas que sobran, desde la primera fila vacía hasta el final, y elimínalas. No las borres: elimínalas, con clic derecho, eliminar. Haz lo mismo con las columnas sobrantes, y guarda. Al hacerlo, el rango usado volvió a terminar en la última venta.

## ESCENA 13 · Hábito 4: los nombres rotos
[VISUAL] 25 hojas auxiliares con un nombre cada una → se borran las hojas → Administrador de nombres: 25 nombres con =#REF!$A$1. Fórmula con Tasa_3 → #¡REF!.
[VOZ]
Hábito cuatro: los nombres rotos. Creé veinticinco hojas auxiliares, cada una con un nombre definido, como tasa uno o tasa dos. Después borré las hojas. Los veinticinco nombres siguieron en el libro, apuntando a referencias rotas. Y cualquier fórmula que use uno de ellos muestra el error referencia. Son pequeñas minas escondidas que alguien va a pisar.

## ESCENA 14 · Resultado
[VISUAL] Tabla: Volátiles → ×800 más lento · Formato en bloque → ×13 más pesado · Celda olvidada → 1.048.000 filas usadas · Nombres rotos → 25 #¡REF!. Criterios: tiempo, precisión, errores, calidad.
[VOZ]
El resultado. Tiempo: una sola columna con indirecto hizo el archivo más de ochocientas veces más lento al escribir. Peso: un formato mal aplicado lo hizo trece veces más pesado. Errores: veinticinco nombres rotos, listos para dar error referencia. Calidad: ninguno de estos problemas muestra un aviso. Por eso los archivos se vuelven un desastre sin que nadie sepa por qué.

## ESCENA 15 · El botón para limpiar
[VISUAL] Revisar › Control de rendimiento → panel con las celdas vacías que tienen formato · "Optimizar hoja".
[VOZ]
Y aquí está el botón que te prometí. Excel para Microsoft trescientos sesenta y cinco tiene, en la pestaña revisar, una opción llamada control de rendimiento. Busca celdas vacías que tienen formato y te ofrece limpiarlas, hoja por hoja. Microsoft lo llevó a Excel para Windows en dos mil veinticuatro. Úsalo con calma: si una celda vacía tiene un formato a propósito, también lo quita.

## ESCENA 16 · Limpiar nombres y volátiles
[VISUAL] Fórmulas › Administrador de nombres › Filtro › "Nombres con errores" → seleccionar → Eliminar. Inicio › Buscar y seleccionar › Buscar: INDIRECTO y DESREF (buscar en fórmulas).
[VOZ]
Para los nombres: ve a fórmulas, administrador de nombres, y en el filtro elige nombres con errores. Los seleccionas todos y los eliminas. Para las volátiles: con buscar y seleccionar, busca en tus fórmulas indirecto y desref. Muchas veces se pueden reemplazar por índice, por referencias de tabla, o por funciones nuevas como filtrar, que no son volátiles.

## ESCENA 17 · Prevenir es más fácil
[VISUAL] Lista de hábitos: datos en tablas · formato con estilos de tabla · una hoja auxiliar = documentarla o borrarla · revisar Ctrl+Fin cada mes.
[VOZ]
Y prevenir es más fácil que limpiar. Pon tus datos en tablas, que aplican el formato solo donde hay datos. No pintes bloques enormes de celdas vacías. Si creas una hoja auxiliar, documéntala o bórrala cuando ya no sirva. Y una vez al mes, presiona control fin: si te lleva muy lejos de tus datos, algo sobra.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Cuando un cliente me dice que su archivo está lento, lo primero que hago es presionar control fin en cada hoja. Muchas veces el problema aparece en ese primer minuto.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (tablas, formato por columnas o estilos, Control de rendimiento, revisar Ctrl+Fin) vs Deja de hacerlo (INDIRECTO en miles de filas · pintar bloques vacíos · dejar nombres rotos).
[VOZ]
El veredicto: tus archivos no se vuelven un desastre por culpa de Excel, sino por pequeños hábitos que se acumulan. Lo que sigue valiendo: tablas, formato bien aplicado, el control de rendimiento y revisar control fin. Lo que deberías dejar de hacer: usar indirecto en miles de filas, pintar bloques enormes de celdas vacías, y dejar nombres rotos en el libro.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": en tu archivo más pesado, Ctrl+Fin en cada hoja + Administrador de nombres › Nombres con errores.
[VOZ]
Te dejo un reto. Abre el archivo más pesado de tu trabajo. Presiona control fin en cada hoja, y revisa en el administrador de nombres cuántos nombres tienen errores. Después usa el control de rendimiento, y compara el peso antes y después.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Cuánto pesa tu archivo más grande?".
[VOZ]
Cuéntame en los comentarios: ¿cuánto pesa el archivo de Excel más grande que tienes que usar? ¿Y cuánto bajó después de limpiarlo?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de tablas y de buenas prácticas en Excel que explican estos temas con mayor profundidad, con pantallas reales. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "Deja de usar el mouse".
[VOZ]
En el próximo video te muestro los atajos que de verdad funcionan en Excel en español, porque muchos de los que ves en internet no sirven. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
