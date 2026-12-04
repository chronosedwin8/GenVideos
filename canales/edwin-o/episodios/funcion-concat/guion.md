---
canal: edwin-o
tipo: tutorial
tema: La función CONCAT en Excel
slug: funcion-concat
serie: Funciones esenciales de Excel (10 de 10)
programa: Excel para Microsoft 365 / Excel 2019 o posterior en español (separador ; · decimal ,)
duracion_objetivo: 8,5 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026; revisa al final
siguiente_video: Lista de reproducción «Funciones esenciales de Excel»
---

<!-- Fórmulas verificadas en el Excel 365 de Edwin por COM (ficha.md). El código de formato de TEXTO depende de la configuración regional. -->

## ESCENA 01 · Gancho
[VISUAL] Columna de nombres y apellidos; se escribe una fórmula y aparecen correos: ana.torres@empresa.com, luis.rojas@empresa.com…
[VOZ]
[curious] ¿Tienes que escribir cien correos corporativos a mano, nombre punto apellido arroba empresa? [excited] Con una fórmula, Excel los arma todos en un segundo. Hoy cerramos la serie con concat, la función que une textos.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Funciones esenciales de Excel" + título "CONCAT" + píldora "10 de 10".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Llegamos al décimo y último video de la serie de funciones esenciales de Excel. Hoy vemos concat, para unir nombres, armar frases automáticas, crear códigos y correos. Quédate hasta el final, porque te voy a mostrar por qué tus números salen feos cuando los unes con texto, y cómo arreglarlo.

## ESCENA 03 · El caso: los goleadores del Mundial
[VISUAL] Foto de balón/estadio. Tabla: Kylian Mbappé 10 · Lionel Messi 8 · Jude Bellingham 7 · Erling Haaland 7. Frases automáticas: "Kylian Mbappé anotó 10 goles".
[VOZ]
Un caso para arrancar. En el Mundial de dos mil veintiséis, Kylian Mbappé fue el goleador del torneo con diez goles, y con eso llegó a veintidós en toda la historia de los mundiales, uno más que Lionel Messi. Detrás, en esa edición, quedaron Messi con ocho, y Jude Bellingham y Erling Haaland con siete. Ahora imagina que tienes esa tabla y quieres que Excel escriba solo las frases para un informe o una publicación. Kylian Mbappé anotó diez goles. Eso se hace uniendo textos y números, y es justo lo que hace concat.

## ESCENA 04 · Qué es CONCAT
[VISUAL] Piezas que se unen: "Ana" + " " + "Torres" = "Ana Torres".
[VOZ]
La función concat une el contenido de varias celdas o textos en uno solo. Le das las piezas, en el orden que quieras, y Excel las pega una detrás de otra. Puedes unir celdas, textos escritos entre comillas, números y resultados de otras fórmulas. Llegó en Excel dos mil diecinueve para reemplazar a la vieja concatenar, que todavía funciona, pero ya no se recomienda.

## ESCENA 05 · La sintaxis
[VISUAL] Fórmula grande =CONCAT(texto1;[texto2];…). Globo: "Los espacios también son piezas".
[FORMULA] =CONCAT(A3;" ";B3)
[VOZ]
La sintaxis: igual, concat, abres paréntesis, y escribes las piezas separadas con punto y coma. Y aquí va lo más importante: Excel no agrega espacios por su cuenta. Si quieres un espacio entre dos palabras, el espacio es una pieza más, y se escribe así: comillas, espacio, comillas.

## ESCENA 06 · Ejemplo 1: nombre completo
[VISUAL] Hoja: Ana Torres, Luis Rojas, Marta Silva. =CONCAT(A3;B3) → "AnaTorres" ❌. =CONCAT(A3;" ";B3) → "Ana Torres" ✅.
[FORMULA] =CONCAT(A3;" ";B3)
[VOZ]
Primer ejemplo. Tengo el nombre en la columna A y el apellido en la B. Si escribo concat de A tres y B tres, me da Ana Torres, todo pegado. Le falta el espacio. Corrijo: concat, A tres, punto y coma, comillas espacio comillas, punto y coma, B tres. Ahora sí: Ana Torres. Arrastro hacia abajo, y tengo todos los nombres completos.

## ESCENA 07 · Ejemplo 2: el atajo del ampersand
[VISUAL] =A4&" "&B4 → "Luis Rojas". Tecla & resaltada (Shift + 6).
[FORMULA] =A4&" "&B4
[VOZ]
Segundo ejemplo, un atajo que usan muchos profesionales. En lugar de la función, puedes usar el signo ampersand, que está en la tecla del seis con Mayúscula. A cuatro, ampersand, comillas espacio comillas, ampersand, B cuatro. Mismo resultado: Luis Rojas. Para unir dos o tres piezas, el ampersand es más rápido. Para muchas piezas, concat se lee mejor.

## ESCENA 08 · Ejemplo 3: frases automáticas
[VISUAL] Tabla de goleadores. =CONCAT(F3;" anotó ";G3;" goles") → "Kylian Mbappé anotó 10 goles", "Lionel Messi anotó 8 goles"…
[FORMULA] =CONCAT(F3;" anotó ";G3;" goles")
[VOZ]
Tercer ejemplo, con los goleadores. Escribo: concat, la celda del jugador, punto y coma, entre comillas espacio anotó espacio, punto y coma, la celda de los goles, punto y coma, entre comillas espacio goles. Resultado: Kylian Mbappé anotó diez goles. Arrastro, y Excel escribe todas las frases. Fíjate en los espacios dentro de las comillas: sin ellos, las palabras quedan pegadas a los números.

## ESCENA 09 · Ejemplo 4: correos corporativos
[VISUAL] =MINUSC(CONCAT(A3;".";B3;"@empresa.com")) → ana.torres@empresa.com, luis.rojas@…, marta.silva@….
[FORMULA] =MINUSC(CONCAT(A3;".";B3;"@empresa.com"))
[VOZ]
Cuarto ejemplo, el del principio. Para el correo, uno el nombre, un punto, el apellido, y el texto arroba empresa punto com. Y como los correos van en minúscula, envuelvo todo en la función minúsc. Resultado: ana punto torres arroba empresa punto com. Un consejo: si los nombres tienen tildes o eñes, revisa el resultado, porque muchos sistemas de correo no las aceptan.

## ESCENA 10 · Ejemplo 5: el número que sale feo
[VISUAL] =CONCAT("Total: $";C3) → "Total: $1250,5" ❌. =CONCAT("Total: $";TEXTO(C3;"#.##0,00")) → "Total: $1.250,50" ✅. Globo: "El código depende de tu configuración regional".
[FORMULA] =CONCAT("Total: $";TEXTO(C3;"#.##0,00"))
[VOZ]
Quinto ejemplo, el que te prometí. Quiero la frase: total, mil doscientos cincuenta con cincuenta. Pero al unirlo, Excel me muestra mil doscientos cincuenta coma cinco, sin separador de miles y con un solo decimal. ¿Por qué? Porque concat usa el valor, no el formato de la celda. La solución es la función texto, que le da formato al número antes de unirlo. Ojo: el código de formato depende de tu configuración regional. En mi Excel, los miles van con punto y los decimales con coma. En otros, es al revés.

## ESCENA 11 · Ejemplo 6: fechas dentro de frases
[VISUAL] =CONCAT("Entrega: ";D3) → "Entrega: 46419" ❌. =CONCAT("Entrega: ";TEXTO(D3;"dd/mm/yyyy")) → "Entrega: 01/02/2027" ✅. Globo: "En otros Excel el año es aaaa".
[FORMULA] =CONCAT("Entrega: ";TEXTO(D3;"dd/mm/yyyy"))
[VOZ]
Sexto ejemplo, con fechas. Si uno el texto entrega con una celda que tiene una fecha, Excel me muestra un número de cinco cifras. Es el número de serie de la fecha. La solución, otra vez, es texto: texto de la celda, y entre comillas el formato: d d, barra, m m, barra, y cuatro letras para el año. Ahora la frase dice: entrega, uno de febrero de dos mil veintisiete. Ojo con la letra del año: depende de la configuración regional. En mi Excel es la y griega. En otros es la a, de año. Si te sale el día de la semana en lugar del año, cambia esa letra.

## ESCENA 13 · El aporte de Edwin
<!-- APORTE: confirmar -->
[VISUAL] Tarjeta 💻: "En el sistema de hojas de vida que desarrollé…". Encabezado generado: "TORRES, Ana · Docente".
[VOZ]
Cuando desarrollé un sistema de hojas de vida, una de las tareas era armar automáticamente los encabezados de cada documento: el apellido en mayúsculas, una coma, el nombre, y el cargo. Todo eso es unir textos. La misma idea que hoy ves en Excel con concat y mayúsc, la usé en el software. Por eso digo que estas funciones son la base de muchas automatizaciones.

## ESCENA 14 · Errores comunes
[VISUAL] Lista: olvidar los espacios · números y fechas sin TEXTO · esperar separadores con un rango (=CONCAT(A3:A5) → "AnaLuisMarta").
[VOZ]
Tres errores comunes. Uno: olvidar los espacios, y que todo quede pegado. Dos: unir números o fechas sin la función texto. Una fecha unida a un texto aparece como un número de cinco cifras. Y tres: darle a concat un rango completo, esperando que separe con comas. concat une todo seguido: Ana, Luis y Marta quedan pegados en una sola palabra.

## ESCENA 15 · El truco: UNIRCADENAS
[VISUAL] =UNIRCADENAS(", ";VERDADERO;A3:A5) → "Ana, Luis, Marta". Globo: "VERDADERO = ignora las vacías".
[FORMULA] =UNIRCADENAS(", ";VERDADERO;A3:A5)
[VOZ]
Para ese tercer caso existe unir cadenas. Primero le das el separador, por ejemplo coma y espacio. Luego, verdadero, para que ignore las celdas vacías. Y al final, el rango. Resultado: Ana, Luis, Marta, separados como debe ser. Es perfecta para armar listas de correos o de nombres en una sola celda.

## ESCENA 16 · Tu reto
[VISUAL] Mini hoja: Código "P-101", Producto "Laptop", Precio 1200. "?" → "P-101 | Laptop | $1.200".
[VOZ]
Tu reto final de la serie. Tienes un código, un producto y un precio. Arma con una fórmula esta etiqueta: el código, una barra vertical, el producto, otra barra vertical, y el precio con signo de dólar y separador de miles. Déjame tu fórmula en los comentarios.

## ESCENA 17 · Resumen de la serie
[VISUAL] Cuadrícula con las 10 funciones de la serie: SUMA, PROMEDIO, CONTAR, CONTARA, SI, CONTAR.SI, SUMAR.SI, BUSCARX, SI.ERROR, CONCAT.
[VOZ]
Repasemos. concat une piezas, y los espacios son piezas. El ampersand es su atajo, texto le da formato a los números, y unir cadenas separa con comas. Y con esto completas las diez funciones esenciales de Excel: suma, promedio, contar, contara, si, contar si, sumar si, buscar equis, si error y concat. Con ellas ya resuelves la mayor parte del trabajo diario en cualquier oficina.

## ESCENA 18 · Más en el canal y en la tienda
[VISUAL] Tarjeta "Más a fondo, con pantallas reales de Excel" + bloque Tienda con QR.
[VOZ]
En el canal encontrarás videos que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwinortiz punto net barra tienda, donde encontrarás muchas soluciones hechas en Excel.

## ESCENA 19 · Cierre
[VISUAL] Cierre: "Mira la serie completa: Funciones esenciales de Excel" + Suscríbete.
[VOZ]
Si te perdiste alguna, la serie completa está en la lista de reproducción Funciones esenciales de Excel. Suscríbete y activa la campanita, que vienen muchos más trucos. Y recuerda: si no lo aprendes ahora, te extingues. El poder de la tecnología te va a cambiar el mundo.
