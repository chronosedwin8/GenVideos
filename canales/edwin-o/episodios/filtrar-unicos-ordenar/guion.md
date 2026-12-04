---
canal: edwin-o
tipo: experimento
tema: 3 funciones de Excel que reemplazan decenas de fórmulas (FILTRAR, UNICOS y ORDENAR) y las trampas que nadie te cuenta
slug: filtrar-unicos-ordenar
serie: Excel sin filtros (18)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: Power Query vs fórmulas: ¿cuál te ahorra más tiempo?
voces: principal = Edwin · {jefe} = Jaider (el jefe que pide los reportes)
---

<!-- Pruebas reales en Excel 365 (COM): codigo/resultados_com.txt -->

## ESCENA 01 · Provocación
[VISUAL] Columna con siete fórmulas largas de INDICE y COINCIDIR → se borran → una sola fórmula. Título "1 FÓRMULA EN VEZ DE 7".
[VOZ]
[curious] Para sacar una lista sin repetidos, antes copiabas una fórmula larguísima fila por fila. Hoy lo hace una sola fórmula de una palabra. Pero estas funciones nuevas tienen trampas que casi nadie explica. Hoy las pongo a prueba: lo bueno, y lo que te puede fallar.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "FILTRAR · UNICOS · ORDENAR".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a mostrar por qué tus fórmulas nuevas a veces no ven los datos que agregas.

## ESCENA 03 · Contexto
[VISUAL] Cronología: 2018 vista previa · 2020 matrices dinámicas en Microsoft 365 · 2021 Excel 2021. Nota: Excel 2019 y anteriores no las tienen.
[VOZ]
Un poco de contexto. Estas funciones llegaron con algo que Microsoft llamó matrices dinámicas. Se presentaron en dos mil dieciocho, llegaron a Microsoft trescientos sesenta y cinco en dos mil veinte, y están en Excel dos mil veintiuno y en las versiones posteriores. Si usas Excel dos mil diecinueve o anterior, no las tienes. Y eso importa si compartes archivos con alguien que usa una versión antigua.

## ESCENA 04 · Por qué importa
[VISUAL] Una fórmula que "derrama" sus resultados hacia abajo. Píldora "Una fórmula, muchas celdas".
[VOZ]
¿Qué cambió? Antes, una fórmula devolvía un solo resultado en una sola celda. Ahora, una fórmula puede devolver una lista completa, que se derrama hacia abajo y hacia los lados. Eso cambia la forma de hacer reportes, porque una sola fórmula reemplaza columnas enteras de fórmulas copiadas. Y un detalle útil: cuando seleccionas una celda del resultado, Excel dibuja un borde azul alrededor de toda la lista. Ese borde te dice que todo el bloque sale de una sola fórmula, la que está en la primera celda.

## ESCENA 05 · El escenario
[VISUAL] Tabla: 12 ventas · Vendedor · Zona · Producto · Monto. Seis vendedores, tres zonas.
[VOZ]
El escenario: doce ventas con vendedor, zona, producto y monto. Seis vendedores y tres zonas. Y el jefe pide tres reportes:
{jefe}Quiero la lista de vendedores sin repetidos y en orden. Las ventas de la zona Norte, de mayor a menor. Y el top tres de todo el mes.{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: forma antigua vs funciones nuevas · contar fórmulas · probar cuatro trampas.
[VOZ]
Las reglas: cada reporte lo hago de dos formas. Con las fórmulas de antes, y con las funciones nuevas. Cuento cuántas fórmulas necesita cada forma. Y al final pongo a prueba cuatro trampas que te pueden pasar en el trabajo real.

## ESCENA 07 · La forma antigua
[VISUAL] Hoja: columna F con =SI.ERROR(INDICE($A$2:$A$13;COINCIDIR(0;CONTAR.SI($F$1:F1;$A$2:$A$13);0));"") copiada 7 filas → Ana, Luis, Marta, Pedro, Sofía, Juan, (vacía).
[FORMULA] =SI.ERROR(INDICE($A$2:$A$13;COINCIDIR(0;CONTAR.SI($F$1:F1;$A$2:$A$13);0));"")
[VOZ]
Primero, la forma antigua. Para la lista sin repetidos, se usaba esta fórmula: si error, índice, coincidir y contar si, con referencias mixtas. Hay que copiarla hacia abajo en tantas filas como nombres creas que habrá. La probé: funciona. Pero son siete fórmulas, una muy difícil de leer, y si llegan más vendedores, tienes que acordarte de copiarla más abajo.

## ESCENA 08 · UNICOS
[VISUAL] =UNICOS(A2:A13) → Ana, Luis, Marta, Pedro, Sofía, Juan (se derrama).
[FORMULA] =UNICOS(A2:A13)
[VOZ]
Ahora la nueva. Únicos, abro paréntesis, la columna de vendedores. Enter. Y aparecen los seis nombres, sin repetidos. Una sola fórmula. Los resultados se derraman hacia abajo solos, y si cambian los datos, la lista se actualiza.

## ESCENA 09 · ORDENAR
[VISUAL] =ORDENAR(UNICOS(A2:A13)) → Ana, Juan, Luis, Marta, Pedro, Sofía.
[FORMULA] =ORDENAR(UNICOS(A2:A13))
[VOZ]
¿Y en orden alfabético? Envuelvo la fórmula en ordenar. Ordenar, únicos, la columna. Ana, Juan, Luis, Marta, Pedro y Sofía. Primer reporte listo, con una fórmula. Y si lo quisieras al revés, de la zeta a la a, agregas uno y menos uno al final.

## ESCENA 10 · FILTRAR
[VISUAL] =ORDENAR(FILTRAR(A2:D13;B2:B13="Norte");4;-1) → Marta Pan 450 · Ana Café 300 · Ana Té 200 · Marta Café 150.
[FORMULA] =ORDENAR(FILTRAR(A2:D13;B2:B13="Norte");4;-1)
[VOZ]
Segundo reporte: las ventas de la zona Norte, de mayor a menor. Filtrar devuelve las filas que cumplen una condición: la tabla, y la condición, zona igual a Norte. Y lo envuelvo en ordenar, por la columna cuatro, la del monto, con menos uno para que sea de mayor a menor. Cuatro ventas: Marta con cuatrocientos cincuenta, Ana con trescientos, Ana con doscientos y Marta con ciento cincuenta. Antes, esto era filtrar a mano, copiar y pegar cada vez.

## ESCENA 11 · El top tres
[VISUAL] =TOMAR(ORDENAR(A2:D13;4;-1);3) → Sofía 510 · Marta 450 · Juan 400.
[FORMULA] =TOMAR(ORDENAR(A2:D13;4;-1);3)
[VOZ]
Tercer reporte: el top tres. Ordeno toda la tabla por monto, de mayor a menor, y con tomar me quedo con las tres primeras filas. Sofía con quinientos diez, Marta con cuatrocientos cincuenta y Juan con cuatrocientos. Y si mañana cambia una venta, el top se actualiza solo, sin que toques nada.

## ESCENA 12 · Un bonus
[VISUAL] =SUMAR.SI(A2:A13;UNICOS(A2:A13);D2:D13) → 500 · 210 · 600 · 350 · 570 · 730.
[FORMULA] =SUMAR.SI(A2:A13;UNICOS(A2:A13);D2:D13)
[VOZ]
Y un bonus. Si le das a sumar si la lista de únicos como criterio, te devuelve el total de cada vendedor, de una vez. Juan es el que más vendió, con setecientos treinta. Tres funciones, combinadas, reemplazan lo que antes eran columnas enteras de fórmulas.

## ESCENA 13 · Trampa 1: el desbordamiento
[VISUAL] Un dato en H5, dentro del espacio de la lista → H2 muestra #¡DESBORDAMIENTO!.
[VOZ]
Ahora las trampas. Trampa uno: el desbordamiento. Si en el espacio donde la fórmula necesita derramar sus resultados hay cualquier dato, aunque sea uno, la fórmula muestra el error desbordamiento. Lo probé escribiendo una palabra tres filas más abajo. La solución: deja libre el espacio debajo y a la derecha de estas fórmulas. Cuando borras el dato que estorba, la lista vuelve a aparecer sola.

## ESCENA 14 · Trampa 2: cuando no hay resultados
[VISUAL] =FILTRAR(A2:D13;B2:B13="Oeste") → #¡CALC! · con tercer argumento "Sin ventas" → Sin ventas.
[FORMULA] =FILTRAR(A2:D13;B2:B13="Oeste";"Sin ventas")
[VOZ]
Trampa dos: cuando no hay nada que filtrar. Si pido la zona Oeste, que no existe, filtrar devuelve el error calc. En un reporte, eso se ve feo y asusta. La solución está en el tercer argumento de filtrar: escribe lo que quieres mostrar si no hay resultados, por ejemplo, sin ventas.

## ESCENA 15 · Trampa 3: mayúsculas
[VISUAL] Fila nueva con "ANA" → UNICOS sigue mostrando 6 nombres: "Ana" y "ANA" cuentan como el mismo.
[VOZ]
Trampa tres: las mayúsculas. Agregué una venta con el nombre ANA, todo en mayúsculas. Únicos la tomó como la misma Ana, porque no distingue mayúsculas de minúsculas. Casi siempre eso es lo que quieres. Pero si para ti son códigos distintos, como A B C uno y a b c uno, únicos los va a juntar.

## ESCENA 16 · Trampa 4: la fila que no entra
[VISUAL] Fila 14 nueva → fórmula con A2:A13 no la ve. Luego Ctrl+T, tabla Ventas → =ORDENAR(UNICOS(Ventas[Vendedor])) → aparece Valeria.
[FORMULA] =ORDENAR(UNICOS(Ventas[Vendedor]))
[VOZ]
Y la trampa cuatro, la que te prometí. Si escribes la fórmula con un rango fijo, de la fila dos a la trece, y agregas una venta en la fila catorce, la fórmula no la ve. Lo comprobé. La solución: convierte los datos en tabla con control T, y usa el nombre de la columna. Agregué a Valeria al final de la tabla, y apareció sola en la lista. Así, la referencia crece con la tabla, y nunca más tienes que corregir los rangos.

## ESCENA 17 · Resultado
[VISUAL] Marcador: Forma antigua 7 fórmulas (solo la lista) · Funciones nuevas 1 por reporte. Criterios: tiempo, precisión, errores, calidad.
[VOZ]
El resultado. Tiempo: la lista sin repetidos pasó de siete fórmulas copiadas a una. Precisión: las dos formas dieron los mismos nombres. Errores: las funciones nuevas tienen trampas, pero todas se ven, y todas tienen solución. Calidad: una fórmula corta se entiende, se revisa y se mantiene mucho mejor que una columna de fórmulas largas.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
En mis archivos, estas tres funciones reemplazaron muchas tablas dinámicas pequeñas que solo usaba para sacar listas. Y lo que más agradezco es que cualquiera puede leer la fórmula y entender qué hace.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (Tablas con Ctrl+T, revisar el espacio libre) vs Deja de hacerlo (copiar fórmulas larguísimas fila por fila · rangos fijos que no crecen).
[VOZ]
El veredicto: si tienes Microsoft trescientos sesenta y cinco o Excel dos mil veintiuno, filtrar, únicos y ordenar deberían ser parte de tu día a día. Lo que sigue valiendo: trabajar con tablas, y dejar espacio libre para que las fórmulas se derramen. Lo que deberías dejar de hacer: copiar fórmulas larguísimas fila por fila, y usar rangos fijos que no crecen.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": lista de productos sin repetidos, ordenada, con el total de cada uno, en dos fórmulas.
[VOZ]
Te dejo un reto. Con tus propios datos, saca la lista de productos sin repetidos y en orden, y al lado, el total de cada producto. Solo con dos fórmulas. Si lo logras, cuéntame qué fórmulas usaste.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Todavía usas INDICE y COINCIDIR?".
[VOZ]
Cuéntame en los comentarios: ¿todavía usas índice y coincidir para estas tareas? ¿O ya te pasaste a las funciones nuevas?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de filtrar, únicos y ordenar que explican estas funciones con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "Power Query vs fórmulas".
[VOZ]
En el próximo video pongo frente a frente a Power Query y a las fórmulas, con un archivo que llega con las columnas en otro orden. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
