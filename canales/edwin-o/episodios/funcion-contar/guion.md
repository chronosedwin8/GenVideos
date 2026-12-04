---
canal: edwin-o
tipo: tutorial
tema: La función CONTAR en Excel
slug: funcion-contar
serie: Funciones esenciales de Excel (3 de 10)
programa: Excel para Microsoft 365 en español (separador ; · decimal ,)
duracion_objetivo: 8,5 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026; revisa al final
siguiente_video: La función CONTARA (funcion-contara)
---

<!-- Fórmulas verificadas en el Excel 365 de Edwin por COM (ficha.md). -->

## ESCENA 01 · Gancho
[VISUAL] Hoja de inventario con 5 cantidades. =CONTAR → 3. Lupa sobre dos celdas con triángulo verde.
[VOZ]
[curious] Aquí hay cinco cantidades. Cinco. Pero Excel dice que hay tres. [excited] No es un error de Excel: es una pista. Hoy te enseño a usar contar, y de paso, a descubrir los números que están disfrazados de texto en tus hojas.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Funciones esenciales de Excel" + título "CONTAR" + píldora "3 de 10".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Este es el tercer video de la serie de funciones esenciales de Excel, y hoy aprendemos a contar. Parece lo más simple del mundo, pero contar tiene reglas que casi nadie conoce. Quédate, porque al final te voy a mostrar un detalle de la barra de estado que te ahorra fórmulas.

## ESCENA 03 · El caso: el Mundial de Excel
[VISUAL] Foto de arena de esports. Tarjeta: "Microsoft Excel World Championship 2025 · Las Vegas · Campeón: Diarmuid Early (Irlanda)". Píldora "Venció a Andrew Ngai, tricampeón".
[VOZ]
Un dato que parece broma, pero es real: existe un campeonato mundial de Excel. En diciembre de dos mil veinticinco, en una arena de videojuegos de Las Vegas, el irlandés Diarmuid Early ganó el Microsoft Excel World Championship. Venció en la final a Andrew Ngai, que llevaba tres títulos seguidos. Los competidores resuelven casos llenos de datos contra el reloj. Y, como en cualquier análisis, una de las primeras preguntas siempre es la misma: ¿cuántos datos válidos tengo? Esa pregunta se responde con la función de hoy.

## ESCENA 04 · Qué es CONTAR
[VISUAL] Tarjeta: "CONTAR: cuenta las celdas que tienen NÚMEROS". Íconos: número ✅, fecha ✅, texto ❌, vacía ❌.
[VOZ]
La función contar cuenta cuántas celdas de un rango tienen números. Ojo con la palabra: números. Las celdas vacías no las cuenta. Los textos tampoco. Pero las fechas y las horas sí, porque para Excel, una fecha también es un número, solo que con otro formato. Esa regla es la clave de todo el video.

## ESCENA 05 · La sintaxis
[VISUAL] Fórmula grande =CONTAR(valor1;[valor2];…).
[FORMULA] =CONTAR(B3:B12)
[VOZ]
La sintaxis es sencilla. Igual, contar, abres paréntesis, y le das el rango. Puedes darle varios rangos separados con punto y coma, y Excel te devuelve cuántas celdas con números encontró en total. No necesitas decirle qué contar: contar siempre busca números.

## ESCENA 06 · Ejemplo 1: pedidos con datos incompletos
[VISUAL] Hoja Pedidos: P-01 a P-10 con valores 150, vacío, 230, "Pendiente", 90, 310, "N/A", 120, vacío, 75. =CONTAR(B3:B12) → 6.
[FORMULA] =CONTAR(B3:B12)
[VOZ]
Primer ejemplo. Tengo diez pedidos, y en la columna B, su valor. Pero la columna está desordenada: hay celdas vacías, un pedido dice pendiente y otro dice ene a. Escribo: igual, contar, B tres dos puntos B doce, y Enter. Resultado: seis. Seis pedidos tienen un valor en número. Los vacíos y los textos quedaron por fuera. En un segundo sé cuántos pedidos ya tienen precio.

## ESCENA 07 · Ejemplo 2: CONTAR frente a CONTARA
[VISUAL] Comparar: CONTAR → 6 (solo números) · CONTARA → 8 (todo lo que no está vacío). Diferencia 2 = textos.
[VOZ]
Segundo ejemplo. Al lado, uso contara, con A al final, sobre el mismo rango. contara cuenta todas las celdas que no están vacías, sin importar qué tengan. Me da ocho. ¿Y la diferencia entre ocho y seis? Son las dos celdas con texto: el pendiente y el ene a. Esa resta es un detector rápido de textos en una columna que debería tener solo números. contara es la protagonista del próximo video.

## ESCENA 08 · Ejemplo 3: las fechas también cuentan
[VISUAL] Hoja Fechas: 01/02/2027, "Sin fecha", 03/02/2027, 04/02/2027. =CONTAR(E3:E6) → 3. Globo: "01/02/2027 = 46.419".
[FORMULA] =CONTAR(E3:E6)
[VOZ]
Tercer ejemplo. Tengo una columna de fechas de entrega, y uno de los pedidos dice sin fecha. Si aplico contar, me da tres. ¿Por qué cuenta las fechas? Porque Excel guarda cada fecha como un número de días contados desde el año mil novecientos. Por eso puedes restar fechas, y por eso contar las ve. Así que si quieres saber cuántos pedidos ya tienen fecha de entrega, contar te lo dice.

## ESCENA 09 · Ejemplo 4: el detective de números disfrazados
[VISUAL] Hoja Inventario: 250, '180, 320, '95, 140 (dos alineados a la izquierda con triángulo verde). CONTAR → 3 · CONTARA → 5 · SUMA → 710 (debería ser 985).
[VOZ]
Cuarto ejemplo, el del principio. Mi inventario tiene cinco cantidades, pero contar dice tres, y contara dice cinco. Ya sabes qué significa: hay dos números guardados como texto. Y no es un detalle menor, porque la suma da setecientos diez, cuando el total real es novecientos ochenta y cinco. Las pistas son dos: esos números se alinean a la izquierda, y tienen un triangulito verde en la esquina. Normalmente llegan así cuando copias datos de un sistema o de una página web.

## ESCENA 10 · Ejemplo 5: conviértelos en números
[VISUAL] Clic en el rombo de advertencia → "Convertir en número". CONTAR pasa a 5 y SUMA a 985. Alternativa: Datos → Texto en columnas → Finalizar.
[VOZ]
Quinto ejemplo: arreglarlo. Selecciono las celdas con el triangulito, hago clic en el rombo amarillo de advertencia, y elijo convertir en número. Listo: contar sube a cinco, y la suma a novecientos ochenta y cinco. Si son muchas celdas, otra opción es seleccionar la columna, ir a Datos, Texto en columnas, y darle Finalizar directamente. Excel vuelve a leer todo como número.

## ESCENA 11 · Ejemplo 6: el porcentaje de avance
[VISUAL] =CONTAR(B3:B12)/FILAS(B3:B12) → 60 %. Barra de progreso "6 de 10 pedidos con precio".
[FORMULA] =CONTAR(B3:B12)/FILAS(B3:B12)
[VOZ]
Sexto ejemplo, uno muy práctico. Quiero saber qué porcentaje de los pedidos ya tiene precio. Divido contar de la columna de valores, entre filas del mismo rango. La función filas me dice cuántas filas tiene el rango: diez. Seis entre diez: sesenta por ciento. Le doy formato de porcentaje, y tengo un indicador de avance que sube solo cada vez que alguien llena un precio.

## ESCENA 12 · Pregunta frecuente: ¿el cero cuenta?
[VISUAL] Celdas: 0 ✅ · VERDADERO ❌ · "0" como texto ❌. =CONTAR → 1.
[VOZ]
Una pregunta que me hacen mucho: ¿contar cuenta los ceros? Sí. El cero es un número, así que cuenta. En cambio, un valor verdadero o falso escrito en una celda no cuenta, porque es un valor lógico, no un número. Y un cero guardado como texto tampoco. Así que, si contar te da un resultado raro, revisa qué tipo de dato hay en cada celda.

## ESCENA 13 · El aporte de Edwin
<!-- APORTE: confirmar -->
[VISUAL] Tarjeta 💻: "Cuando desarrollo software de inventarios…". Flecha sistema → Excel con triángulos verdes.
[VOZ]
Cuando he desarrollado sistemas de inventario para empresas, este es uno de los problemas que más aparece al exportar los datos a Excel. Los códigos y las cantidades llegan como texto, y los reportes empiezan a dar totales que no cuadran. Desde entonces, lo primero que hago con un archivo nuevo es comparar contar con contara. Si no coinciden, ya sé dónde buscar.

## ESCENA 14 · Errores comunes
[VISUAL] Lista: confundir CONTAR con SUMA · usar CONTAR para contar textos (da 0) · querer contar con condición (→ CONTAR.SI).
[VOZ]
Tres errores comunes. Uno: confundir contar con suma. contar dice cuántos números hay, no cuánto suman. Dos: usar contar para una lista de nombres. Te va a dar cero, porque los nombres son texto. Para eso está contara. Y tres: querer contar solo los que cumplen algo, como los pedidos mayores a cien. Para eso existe contar si, que también tiene su video en esta serie.

## ESCENA 15 · El truco: recuento numérico
[VISUAL] Barra de estado: clic derecho → activar "Recuento numérico". Se ven "Recuento: 8" y "Recuento numérico: 6".
[VOZ]
Ahora, el truco de la barra de estado. Cuando seleccionas celdas, abajo aparece la palabra Recuento, pero ese recuento funciona como contara: cuenta todo lo que no está vacío. Haz clic derecho sobre la barra y activa Recuento numérico. Ahora ves los dos al mismo tiempo, sin escribir fórmulas. Si no coinciden, ya sabes que hay textos escondidos.

## ESCENA 16 · Tu reto
[VISUAL] Mini hoja: 12, "doce", vacío, 15/03/2027, 8, "N/A". "?"
[VOZ]
Tu reto. En una columna tienes: doce en número, la palabra doce escrita con letras, una celda vacía, una fecha, el número ocho, y el texto ene a. ¿Cuánto da contar? ¿Y cuánto da contara? Déjame tus dos respuestas en los comentarios, y explícame por qué.

## ESCENA 17 · Resumen
[VISUAL] Resumen de 3 ideas.
[VOZ]
Repasemos. Uno: contar solo cuenta números, y las fechas también son números. Dos: si contar y contara no coinciden, hay textos en tu columna. Tres: los números guardados como texto se convierten con el rombo de advertencia o con Texto en columnas.

## ESCENA 18 · Más en el canal y en la tienda
[VISUAL] Tarjeta "Más a fondo, con pantallas reales de Excel" + bloque Tienda con QR.
[VOZ]
En el canal encontrarás videos que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y no olvides pasarte por la tienda, en edwinortiz punto net barra tienda, donde vas a encontrar muchas soluciones hechas en Excel.

## ESCENA 19 · Cierre
[VISUAL] Cierre: "Siguiente: la función CONTARA" + Suscríbete.
[VOZ]
En el próximo video vemos contara a fondo, con un truco para saber quién no ha entregado una tarea y un espacio invisible que te puede arruinar el conteo. Suscríbete y activa la campanita. Recuerda: el poder de la tecnología te va a cambiar el mundo.
