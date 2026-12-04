---
canal: edwin-o
tipo: tutorial
tema: La función BUSCARX en Excel
slug: funcion-buscarx
serie: Funciones esenciales de Excel (8 de 10)
programa: Excel para Microsoft 365 / Excel 2021 o 2024 en español (separador ; · decimal ,)
duracion_objetivo: 8,5 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026; revisa al final
siguiente_video: La función SI.ERROR (funcion-si-error)
---

<!-- Fórmulas verificadas en el Excel 365 de Edwin por COM (ficha.md). Modo 3 (regex): solo Microsoft 365. -->

## ESCENA 01 · Gancho
[VISUAL] Catálogo de productos. Se escribe un código en F2 y aparecen solos el producto, el precio y el stock.
[VOZ]
[curious] Escribes un código, y Excel te trae solo el nombre del producto, el precio y cuántas unidades quedan. [excited] Eso es buscar equis, la función que reemplazó a buscar uve, y hoy la vas a usar como un profesional.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Funciones esenciales de Excel" + título "BUSCARX" + píldora "8 de 10".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Este es el octavo video de la serie de funciones esenciales de Excel, y hoy llega la reina de las búsquedas. Si alguna vez sufriste con buscar uve, con el número de columna o con que no podía buscar hacia la izquierda, este video es para ti. Quédate hasta el final, porque te voy a mostrar cómo armar una tabla de descuentos por cantidad con una sola fórmula.

## ESCENA 03 · El caso: BUSCARX aprendió a buscar patrones
[VISUAL] Tarjeta: "Microsoft 365 · BUSCARX con modo de coincidencia 3: expresiones regulares". Ejemplo: "P-10[45]" encuentra P-104 y P-105.
[VOZ]
Un caso reciente. Microsoft le agregó a buscar equis un nuevo modo de búsqueda, el modo tres, que entiende expresiones regulares. En palabras simples: ya no solo buscas un código exacto, sino un patrón. Por ejemplo, el primer código que termine en cuatro o en cinco. Está disponible en Excel trescientos sesenta y cinco, y lo vamos a probar al final. Pero primero, lo básico, que es lo que vas a usar todos los días.

## ESCENA 04 · Qué es BUSCARX
[VISUAL] Diagrama: valor buscado → columna donde buscar → columna que devuelve. Comparar BUSCARV (número de columna, solo a la derecha) vs BUSCARX (dos columnas, cualquier dirección).
[VOZ]
La función buscar equis busca un valor en una columna, y te devuelve el dato que está en la misma fila de otra columna. Como cuando buscas el nombre de alguien en una lista para encontrar su teléfono. La gran diferencia con buscar uve es que no tienes que contar columnas: le dices directamente dónde buscar y qué devolver. Y puede buscar en cualquier dirección. Además, si mañana alguien inserta una columna nueva en medio de la tabla, buscar equis sigue funcionando, porque no depende de un número de columna. Con buscar uve, ese simple cambio hacía que la fórmula devolviera el dato equivocado.

## ESCENA 05 · La sintaxis
[VISUAL] Fórmula grande =BUSCARX(valor_buscado;matriz_buscada;matriz_devuelta;[si_no_se_encuentra];[modo_de_coincidencia]).
[FORMULA] =BUSCARX(F2;A3:A7;C3:C7)
[VOZ]
Tiene tres partes obligatorias. Primero, qué buscas: por ejemplo, el código que está en la celda F dos. Segundo, dónde lo buscas: la columna de códigos. Tercero, qué quieres que te devuelva: la columna de precios. Además, tiene partes opcionales. La cuarta es qué mostrar si no lo encuentra, y la quinta, el modo de coincidencia. Las vamos a usar todas.

## ESCENA 06 · Ejemplo 1: el precio de un producto
[VISUAL] Catálogo: P-101 Laptop 1.200 · P-102 Mouse 35 · P-103 Monitor 310 · P-104 Teclado 60 · P-105 Audífonos 85. F2 = P-103 → =BUSCARX(F2;A3:A7;C3:C7) → 310.
[FORMULA] =BUSCARX(F2;A3:A7;C3:C7)
[VOZ]
Primer ejemplo. Tengo un catálogo con código, producto, precio y stock. En F dos escribo el código P ciento tres. Al lado escribo: igual, buscar equis, F dos, punto y coma, la columna de códigos, punto y coma, la columna de precios. Enter: trescientos diez, el precio del monitor. Y si cambio el código a P ciento uno, el precio cambia a mil doscientos. Sin contar columnas, y sin escribir falso al final.

## ESCENA 07 · Ejemplo 2: cuando el código no existe
[VISUAL] F3 = P-999 → #N/D. Con cuarto argumento: =BUSCARX(F3;A3:A7;C3:C7;"No existe") → "No existe".
[FORMULA] =BUSCARX(F3;A3:A7;C3:C7;"No existe")
[VOZ]
Segundo ejemplo. ¿Qué pasa si busco un código que no existe, como el P novecientos noventa y nueve? Excel devuelve el error ene de, de no disponible. Para que se vea mejor, uso el cuarto argumento: agrego un punto y coma, y entre comillas, no existe. Ahora, en lugar del error, aparece un mensaje claro. Con buscar uve necesitabas otra función para eso. Con buscar equis, ya viene incluido.

## ESCENA 08 · Ejemplo 3: buscar hacia la izquierda
[VISUAL] F4 = "Teclado". =BUSCARX(F4;B3:B7;A3:A7) → P-104. Flecha que va de la columna B a la columna A.
[FORMULA] =BUSCARX(F4;B3:B7;A3:A7)
[VOZ]
Tercer ejemplo, el que buscar uve nunca pudo hacer. Ahora tengo el nombre del producto, teclado, y quiero su código. Pero el código está a la izquierda del nombre. Con buscar equis no importa: busco el teclado en la columna de productos, y devuelvo la columna de códigos. Resultado: P ciento cuatro. Las columnas pueden estar en cualquier orden.

## ESCENA 09 · Ejemplo 4: varias columnas de una vez
[VISUAL] =BUSCARX(F2;A3:A7;B3:D7) → se desborda: Monitor · 310 · 25.
[FORMULA] =BUSCARX(F2;A3:A7;B3:D7)
[VOZ]
Cuarto ejemplo, y es el del principio. En vez de devolver una sola columna, le doy tres: desde el producto hasta el stock. Escribo la fórmula una sola vez, y el resultado se desborda hacia la derecha: monitor, trescientos diez, y veinticinco unidades. Una fórmula, tres datos. Si te aparece el error de desbordamiento, es porque hay algo escrito en las celdas de al lado: bórralo.

## ESCENA 10 · Ejemplo 5: tabla de descuentos por cantidad
[VISUAL] Tabla: Desde 1 → 0 % · 10 → 5 % · 50 → 10 % · 100 → 15 %. Cantidad 37 → =BUSCARX(F5;H3:H6;I3:I6;;-1) → 5 %. Sin el -1 → #N/D.
[FORMULA] =BUSCARX(F5;H3:H6;I3:I6;;-1)
[VOZ]
Quinto ejemplo, el que te prometí. Tengo una tabla de descuentos: desde una unidad, cero por ciento; desde diez, cinco; desde cincuenta, diez; y desde cien, quince. Un cliente compra treinta y siete unidades. Ese número no está en la tabla, así que una búsqueda exacta da error. Por eso uso el quinto argumento: dejo el cuarto vacío con dos punto y coma seguidos, y escribo menos uno. Eso le dice a Excel: si no lo encuentras exacto, usa el siguiente valor menor. Treinta y siete cae en el rango desde diez: cinco por ciento.

## ESCENA 11 · Ejemplo 6: el último precio registrado
[VISUAL] Historial: P-102 35 (enero) · P-104 60 · P-102 38 (marzo). =BUSCARX("P-102";A;B;;0;-1) → 38. Globo: "-1 = buscar de abajo hacia arriba".
[FORMULA] =BUSCARX(K2;K5:K7;L5:L7;;0;-1)
[VOZ]
Sexto ejemplo. Tengo un historial de precios, y el mismo producto aparece varias veces. buscar equis normalmente devuelve el primero que encuentra, de arriba hacia abajo: treinta y cinco. Pero yo quiero el último precio. Para eso existe el sexto argumento, el modo de búsqueda. Dejo el cuarto vacío, en el quinto pongo cero, para coincidencia exacta, y en el sexto, menos uno: buscar de abajo hacia arriba. Resultado: treinta y ocho, el precio más reciente.

## ESCENA 12 · Pregunta frecuente: ¿mayúsculas o minúsculas?
[VISUAL] =BUSCARX("p-103";A3:A7;C3:C7) → 310.
[VOZ]
Una pregunta frecuente: ¿buscar equis distingue mayúsculas de minúsculas? No. Si escribo el código con p minúscula, igual encuentra el monitor y devuelve trescientos diez. Lo que sí lo afecta son los espacios de más, y los números guardados como texto.

## ESCENA 13 · El aporte de Edwin
<!-- APORTE: confirmar -->
[VISUAL] Tarjeta 💻: "En el software de matrículas que desarrollé…". Documento → datos del estudiante.
[VOZ]
Cuando desarrollé un sistema de matrículas, la operación que más se repetía era esta: escribir el documento de un estudiante y traer sus datos. En una base de datos se hace con una consulta. En Excel, se hace con buscar equis. Por eso siempre les digo a mis estudiantes: si entiendes buscar equis, entiendes cómo funcionan las búsquedas en casi cualquier sistema.

## ESCENA 14 · Errores comunes
[VISUAL] Lista: rangos de distinto tamaño → #¡VALOR! · espacios o números como texto → #N/D · #¿NOMBRE? en Excel 2016/2019.
[VOZ]
Tres errores comunes. Uno: rangos de distinto tamaño. Si la columna donde buscas tiene cinco filas y la que devuelves tiene cuatro, Excel muestra el error valor. Dos: espacios de más, o códigos guardados como texto en una tabla y como número en la otra. Eso produce ene de aunque el código parezca igual. Y tres: si ves el error nombre, tu versión de Excel no tiene buscar equis. Necesitas Excel dos mil veintiuno, dos mil veinticuatro o trescientos sesenta y cinco.

## ESCENA 15 · El truco: el modo tres con patrones
[VISUAL] F6 = "P-10[45]". =BUSCARX(F6;A3:A7;B3:B7;;3) → Teclado. Globo: "[45] = un 4 o un 5".
[FORMULA] =BUSCARX(F6;A3:A7;B3:B7;;3)
[VOZ]
Y el truco, con la novedad del principio. En F seis escribo un patrón: P guion uno cero, y entre corchetes cuatro cinco. Los corchetes significan: un cuatro o un cinco. Uso buscar equis con el modo tres, y Excel devuelve el primer producto que coincide con el patrón: el teclado. Es una herramienta avanzada, pero muy poderosa para códigos con formato.

## ESCENA 16 · Resumen
[VISUAL] Resumen de 3 ideas.
[VOZ]
Repasemos. Uno: buscar equis necesita qué buscar, dónde buscar y qué devolver. Dos: el cuarto argumento reemplaza el error por un mensaje, y el quinto controla el tipo de coincidencia, como el menos uno para tablas de rangos. Tres: busca en cualquier dirección, y devuelve varias columnas de una vez.

## ESCENA 17 · Más en el canal y en la tienda
[VISUAL] Tarjeta "Más a fondo, con pantallas reales de Excel" + bloque Tienda con QR.
[VOZ]
En el canal encontrarás videos que explican las búsquedas en Excel con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwinortiz punto net barra tienda, donde encontrarás muchas soluciones hechas en Excel, listas para tu trabajo.

## ESCENA 18 · Cierre
[VISUAL] Cierre: "Siguiente: SI.ERROR" + Suscríbete.
[VOZ]
En el próximo video vemos si punto error, para que tus hojas nunca muestren errores feos, y un caso donde esconder el error es la peor idea. Suscríbete y activa la campanita. Recuerda: el poder de la tecnología te va a cambiar el mundo.
