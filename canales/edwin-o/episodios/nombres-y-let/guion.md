---
canal: edwin-o
tipo: experimento
tema: El truco que hace tus fórmulas de Excel más fáciles de entender: nombres y LET, puestos a prueba
slug: nombres-y-let
serie: Excel sin filtros (26)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: ¿Saber Excel básico es suficiente para conseguir empleo en 2027?
voces: principal = Edwin · {jefe} = Jaider (el jefe que hereda el archivo)
---

<!-- Pruebas reales en Excel 365 (COM): codigo/resultados_com.txt (20.000 filas) -->

## ESCENA 01 · Provocación
[VISUAL] Fórmula de 181 caracteres con BUSCARX repetido tres veces. Se transforma en una de 93. Título "¿QUÉ HACE ESTA FÓRMULA?".
[VOZ]
[curious] ¿Puedes decirme qué hace esta fórmula? Tiene ciento ochenta y un caracteres, y repite la misma búsqueda tres veces. Ahora mira esta otra: hace exactamente lo mismo, con noventa y tres caracteres, y se lee casi como una frase. Hoy te muestro el truco, y lo pongo a prueba con veinte mil filas.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Fórmulas que se leen".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a mostrar cómo cambiar un valor en veinte mil fórmulas tocando una sola celda.

## ESCENA 03 · Contexto
[VISUAL] Cronología: nombres definidos desde hace décadas · nov 2020 LET disponible para todos en Microsoft 365 · hoy en Excel 2021, 2024 y 365.
[VOZ]
El contexto. Los nombres definidos existen en Excel desde hace muchos años, pero casi nadie los usa. Y la función let llegó a Microsoft trescientos sesenta y cinco para todos en noviembre de dos mil veinte. Hoy está en Excel dos mil veintiuno, dos mil veinticuatro y trescientos sesenta y cinco. Dos herramientas con el mismo objetivo: que una fórmula se entienda.

## ESCENA 04 · Por qué importa
[VISUAL] Íconos: tú dentro de 6 meses · el compañero que hereda el archivo · el auditor. Píldora "Una fórmula se escribe una vez y se lee muchas".
[VOZ]
¿Por qué importa? Porque una fórmula se escribe una vez, pero se lee muchas veces: tú mismo dentro de seis meses, el compañero que hereda el archivo, o la persona que tiene que revisar por qué un total no cuadra. Una fórmula que nadie entiende es una fórmula que nadie se atreve a corregir.

## ESCENA 05 · El escenario
[VISUAL] Hoja: 20.000 ventas (Producto · Monto) + hoja Tarifas (Café 12,5 · Té 8 · Pan 3,2). Regla: precio × cantidad × IVA 19 %; si pasa de 5.000, 10 % de descuento.
[VOZ]
El escenario: veinte mil ventas con producto y cantidad, y una hoja de tarifas con el precio de cada producto. La regla: precio por cantidad, más el diecinueve por ciento de IVA. Y si el total pasa de cinco mil, un diez por ciento de descuento. Y el jefe, que acaba de heredar el archivo, dice:
{jefe}No entiendo nada de esta columna. ¿Qué pasa si el IVA cambia?{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: tres versiones de la misma fórmula · mismos resultados · medir caracteres y tiempo · y cambiar el IVA.
[VOZ]
Las reglas: escribí tres versiones de la misma fórmula. La tradicional, una con let, y una con let y nombres. Comprobé que las tres dieran los mismos resultados en las veinte mil filas, conté los caracteres, medí el tiempo de cálculo, y al final cambié el IVA.

## ESCENA 07 · Versión 1: la tradicional
[VISUAL] =SI(BUSCARX(C2;Tarifas!$A$2:$A$4;Tarifas!$B$2:$B$4)*D2*1,19>5000;BUSCARX(…)*D2*1,19*0,9;BUSCARX(…)*D2*1,19) · 181 caracteres · BUSCARX ×3.
[FORMULA] =SI(BUSCARX(C2;Tarifas!$A$2:$A$4;Tarifas!$B$2:$B$4)*D2*1,19>5000;BUSCARX(C2;Tarifas!$A$2:$A$4;Tarifas!$B$2:$B$4)*D2*1,19*0,9;BUSCARX(C2;Tarifas!$A$2:$A$4;Tarifas!$B$2:$B$4)*D2*1,19)
[VOZ]
Versión uno, la tradicional. Un si que pregunta si el precio por la cantidad por uno coma diecinueve pasa de cinco mil. Para eso busca el precio con buscar equis. Y si es verdadero, lo vuelve a buscar para aplicar el descuento. Y si es falso, lo busca una tercera vez. Ciento ochenta y un caracteres, la misma búsqueda tres veces, y el uno coma diecinueve escrito tres veces.

## ESCENA 08 · Versión 2: con LET
[VISUAL] =LET(precio;BUSCARX(…);total;precio*D2*1,19;SI(total>5000;total*0,9;total)) · 112 caracteres.
[FORMULA] =LET(precio;BUSCARX(C2;Tarifas!$A$2:$A$4;Tarifas!$B$2:$B$4);total;precio*D2*1,19;SI(total>5000;total*0,9;total))
[VOZ]
Versión dos, con let. Let te deja ponerle nombre a un cálculo dentro de la fórmula. Primero digo: precio es buscar equis del producto. Luego: total es precio por cantidad por uno coma diecinueve. Y al final, la decisión: si total es mayor que cinco mil, total por cero coma nueve; si no, total. Ciento doce caracteres, y la búsqueda se escribe una sola vez.

## ESCENA 09 · Versión 3: LET y nombres
[VISUAL] Nombres: IVA = Tarifas!D2 · Productos = Tarifas!A2:A4 · Precios = Tarifas!B2:B4. =LET(precio;BUSCARX(C2;Productos;Precios);total;precio*D2*IVA;SI(total>5000;total*0,9;total)) · 93 caracteres.
[FORMULA] =LET(precio;BUSCARX(C2;Productos;Precios);total;precio*D2*IVA;SI(total>5000;total*0,9;total))
[VOZ]
Versión tres: let más nombres. En la hoja de tarifas, a la columna de productos le puse el nombre Productos, a la de precios, Precios, y a la celda del IVA, IVA. Ahora la fórmula dice: precio es buscar equis del producto en Productos, devolviendo Precios; total es precio por cantidad por IVA. Noventa y tres caracteres, y se lee como una frase.

## ESCENA 10 · ¿Dan lo mismo?
[VISUAL] Tres columnas, mismas cifras: 3.377,70 · 4.541,04 · 2.960,12 · 3.778,25 ✓.
[VOZ]
¿Dan lo mismo? Revisé las tres columnas, y en todas las filas que comparé el resultado fue idéntico. Por ejemplo, tres mil trescientos setenta y siete con setenta en la primera venta. La lógica no cambió: solo cambió lo fácil que es entenderla.

## ESCENA 11 · ¿Y la velocidad?
[VISUAL] Recalcular 20.000 filas: tradicional 0,014 s · LET 0,056 s · LET + nombres 0,010 s. Píldora "Todas en centésimas: la diferencia no importa aquí".
[VOZ]
¿Y la velocidad? Seguramente has leído que let hace las fórmulas más rápidas, porque calcula una sola vez lo que antes se repetía. En teoría es así. Pero en mi prueba, con veinte mil filas, las tres versiones recalcularon en centésimas de segundo, y las diferencias fueron tan pequeñas que cambiaban de una medición a otra. Así que no te voy a vender velocidad. Aquí la ventaja es otra.

## ESCENA 12 · La prueba del IVA
[VISUAL] Celda IVA: 1,19 → 1,16. G2: 3.377,70 → 3.292,54 al instante. Contra: 3 números × 20.000 fórmulas = 60.000 cambios.
[VOZ]
La ventaja de verdad: el cambio. Supongamos que el IVA baja al dieciséis por ciento. En la versión con nombres, cambié una sola celda, la del IVA, y las veinte mil fórmulas se actualizaron al instante. En la versión tradicional, el uno coma diecinueve está escrito tres veces en cada una de las veinte mil fórmulas. Son sesenta mil números que cambiar, con el riesgo de olvidar alguno.

## ESCENA 13 · Resultado
[VISUAL] Tarjetas: Tiempo de cálculo: igual · Precisión: idéntica · Errores: 60.000 lugares vs 1 celda · Calidad: 181 → 93 caracteres.
[VOZ]
El resultado. Tiempo de cálculo: prácticamente igual. Precisión: idéntica en las tres. Errores: con la fórmula tradicional, cambiar una regla significa tocar sesenta mil números; con nombres, una celda. Calidad: de ciento ochenta y un caracteres a noventa y tres, y una fórmula que se explica sola.

## ESCENA 14 · Cómo crear un nombre
[VISUAL] Seleccionar Tarifas!D2 → cuadro de nombres (a la izquierda de la barra de fórmulas) → escribir IVA → Enter. Fórmulas › Administrador de nombres.
[VOZ]
¿Cómo se crea un nombre? Es muy fácil. Selecciona la celda o el rango, ve al cuadro de nombres, que está a la izquierda de la barra de fórmulas, escribe el nombre, por ejemplo IVA, y presiona Enter. Para verlos todos, editarlos o borrarlos, usa fórmulas, administrador de nombres.

## ESCENA 15 · Cómo escribir un LET
[VISUAL] Estructura: =LET(nombre1; valor1; nombre2; valor2; resultado). Consejo: Alt+Enter para un renglón por paso.
[VOZ]
¿Y let? La estructura es siempre la misma: un nombre, su valor, otro nombre, su valor, y al final el cálculo que quieres mostrar. Un consejo que cambia todo: dentro de la barra de fórmulas, presiona alt Enter para pasar al siguiente renglón. Así cada paso queda en su propia línea, como una receta.

## ESCENA 16 · Buenas prácticas
[VISUAL] Lista: nombres cortos y claros · sin espacios (usa Tasa_IVA) · nada de nombres que parezcan celdas (A1, IVA1) · revisar los nombres con errores.
[VOZ]
Algunas buenas prácticas. Usa nombres cortos y claros, sin espacios: si necesitas dos palabras, únelas con un guion bajo. No uses nombres que parezcan una celda, como IVA uno o A dos, porque Excel los confunde. Y de vez en cuando revisa el administrador de nombres, para borrar los que quedaron rotos.

## ESCENA 17 · ¿Cuándo no hace falta?
[VISUAL] Comparar: fórmulas cortas y únicas → no hace falta · fórmulas largas, repetidas o con constantes → LET y nombres.
[VOZ]
¿Siempre hay que usarlos? No. Para una suma o un promedio sencillo, no hace falta. Úsalos cuando una fórmula repite el mismo cálculo, cuando tiene números fijos que podrían cambiar, como tasas o porcentajes, o cuando otra persona va a tener que entenderla.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
En los archivos que entrego, las tasas, porcentajes y metas siempre van en celdas con nombre. Así el cliente puede cambiarlas sin tocar ni una fórmula.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (nombres para constantes, LET para fórmulas largas, Alt+Enter) vs Deja de hacerlo (números fijos escritos dentro de las fórmulas · repetir el mismo cálculo).
[VOZ]
El veredicto: nombres y let no hacen magia con la velocidad, pero hacen tus fórmulas mucho más fáciles de entender y de cambiar. Lo que sigue valiendo: nombres para las constantes, let para las fórmulas largas y alt Enter para ordenarlas. Lo que deberías dejar de hacer: escribir números fijos dentro de las fórmulas, y repetir el mismo cálculo varias veces.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": busca la fórmula más larga de tu archivo y reescríbela con LET.
[VOZ]
Te dejo un reto. Busca la fórmula más larga de uno de tus archivos, y reescríbela con let. Cuenta los caracteres antes y después. Y si tiene algún número fijo, pásalo a una celda con nombre.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Usas nombres o LET?".
[VOZ]
Cuéntame en los comentarios: ¿ya usas nombres o let en tus fórmulas? ¿Cuál es la fórmula más larga que te ha tocado entender?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de buscar equis y de fórmulas avanzadas que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "¿Basta con Excel básico para conseguir empleo?".
[VOZ]
En el próximo video respondo una pregunta que me hacen mucho: ¿saber Excel básico es suficiente para conseguir empleo en dos mil veintisiete? Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
