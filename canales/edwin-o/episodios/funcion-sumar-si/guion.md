---
canal: edwin-o
tipo: tutorial
tema: La función SUMAR.SI en Excel
slug: funcion-sumar-si
serie: Funciones esenciales de Excel (7 de 10)
programa: Excel para Microsoft 365 en español (separador ; · decimal ,)
duracion_objetivo: 8,5 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026; revisa al final
siguiente_video: La función BUSCARX (funcion-buscarx)
---

<!-- Fórmulas verificadas en el Excel 365 de Edwin por COM (ficha.md). -->

## ESCENA 01 · Gancho
[VISUAL] Lista de 10 ventas desordenadas. Al lado, una mini tabla Juan / Ana / Luis que se llena sola: 1.660 · 1.000 · 1.390.
[VOZ]
[curious] Diez ventas, tres vendedores, todo mezclado. ¿Cuánto vendió cada uno? [excited] Sin filtros, sin calculadora y sin tablas dinámicas: una fórmula, la arrastras, y listo. Hoy aprendes sumar si.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Funciones esenciales de Excel" + título "SUMAR.SI" + píldora "7 de 10".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Este es el séptimo video de la serie de funciones esenciales de Excel. En el anterior aprendiste a contar lo que cumple una condición. Hoy vas a sumar lo que cumple una condición. Quédate hasta el final, porque te voy a mostrar el error de los signos de dólar que hace que tu tabla de totales se desordene al arrastrar.

## ESCENA 03 · El caso: la IA que arma tus hojas… y su calificación
[VISUAL] Tarjeta: "Sept 2025 · Agent Mode en Excel". Barras: Agent Mode 57,2 % · Personas 71,3 % (SpreadsheetBench, según Microsoft).
[VOZ]
Un caso actual. En septiembre de dos mil veinticinco, Microsoft presentó el modo agente de Copilot en Excel, que arma hojas completas a partir de una instrucción. Y algo que me gustó es que Microsoft publicó su calificación en una prueba de hojas de cálculo llamada SpreadsheetBench: el agente resolvió el cincuenta y siete coma dos por ciento de las tareas, mientras que las personas resolvieron el setenta y uno coma tres. Es decir, la IA ayuda muchísimo, pero se equivoca. Y si no entiendes fórmulas como sumar si, no vas a saber cuándo se equivocó.

## ESCENA 04 · Qué es SUMAR.SI
[VISUAL] Tarjeta: "SUMAR.SI: suma solo los valores que cumplen UNA condición". Lista de ventas donde se iluminan las de Juan y se suman.
[VOZ]
La función sumar si suma los valores de un rango, pero solo los que cumplen una condición. Por ejemplo, solo las ventas de Juan, solo las de la región Sur, o solo las mayores a quinientos. Es la prima de contar si. La diferencia es que contar si te dice cuántas filas cumplen, y sumar si te dice cuánto suman. Piensa en todas las preguntas de una oficina que empiezan con cuánto: cuánto vendió cada vendedor, cuánto gastamos en transporte, cuánto nos deben los clientes con facturas vencidas. Todas se responden con esta función.

## ESCENA 05 · La sintaxis
[VISUAL] Fórmula grande =SUMAR.SI(rango;criterio;[rango_suma]) con las tres partes de colores.
[FORMULA] =SUMAR.SI(A3:A12;"Juan";C3:C12)
[VOZ]
Tiene tres partes. Primero, el rango donde Excel revisa la condición, por ejemplo, la columna de vendedores. Segundo, el criterio: qué estás buscando, como Juan. Y tercero, el rango que se suma: la columna de montos. Este tercer argumento es opcional. Si no lo pones, Excel suma el mismo rango donde revisó la condición. Ya vas a ver cuándo sirve eso.

## ESCENA 06 · Ejemplo 1: las ventas de Juan
[VISUAL] Hoja Ventas: Vendedor, Región, Monto (10 filas). =SUMAR.SI(A3:A12;"Juan";C3:C12) → 1.660. Se iluminan las 4 filas de Juan: 450, 620, 330, 260.
[FORMULA] =SUMAR.SI(A3:A12;"Juan";C3:C12)
[VOZ]
Primer ejemplo, el clásico. Tengo diez ventas con el vendedor, la región y el monto. Escribo: igual, sumar punto si, la columna de vendedores, punto y coma, entre comillas Juan, punto y coma, la columna de montos. Enter. Juan vendió mil seiscientos sesenta. Excel encontró sus cuatro ventas, cuatrocientos cincuenta, seiscientos veinte, trescientos treinta y doscientos sesenta, y solo sumó esas.

## ESCENA 07 · Ejemplo 2: solo las ventas grandes
[VISUAL] =SUMAR.SI(C3:C12;">500") → 1.830 (620 + 510 + 700). =SUMAR.SI(C3:C12;"<300") → 730.
[FORMULA] =SUMAR.SI(C3:C12;">500")
[VOZ]
Segundo ejemplo. ¿Cuánto suman las ventas mayores a quinientos? Aquí la condición y la suma están en la misma columna, así que uso solo dos argumentos: la columna de montos, y entre comillas, mayor que quinientos. Resultado: mil ochocientos treinta. Son tres ventas: seiscientos veinte, quinientos diez y setecientos. Y las ventas pequeñas, menores a trescientos, suman setecientos treinta.

## ESCENA 08 · Ejemplo 3: elige la región en una celda
[VISUAL] J2 = "Sur" (lista desplegable). =SUMAR.SI(B3:B12;J2;C3:C12) → 1.620. Se cambia a "Norte" → 1.500.
[FORMULA] =SUMAR.SI(B3:B12;J2;C3:C12)
[VOZ]
Tercer ejemplo. Quiero un pequeño tablero donde elijo la región y veo el total. En la celda J dos escribo Sur, y la fórmula es: sumar si, la columna de regiones, punto y coma, J dos, sin comillas porque es una celda, punto y coma, la columna de montos. Sur vendió mil seiscientos veinte. Si cambio la celda a Norte, el total cambia a mil quinientos. Y con una lista desplegable en esa celda, queda un tablero muy profesional.

## ESCENA 09 · Ejemplo 4: la tabla de totales por vendedor
[VISUAL] Tabla F: Juan, Ana, Luis. =SUMAR.SI($A$3:$A$12;F3;$C$3:$C$12) arrastrada → 1.660 · 1.000 · 1.390. Suma total 4.050 = SUMA de la columna.
[FORMULA] =SUMAR.SI($A$3:$A$12;F3;$C$3:$C$12)
[VOZ]
Cuarto ejemplo, el del principio. Escribo los nombres de los tres vendedores en una columna aparte. En la primera fila escribo sumar si, pero ahora el criterio es la celda con el nombre. Y antes de arrastrar, fijo los dos rangos con F cuatro. Arrastro: Juan, mil seiscientos sesenta. Ana, mil. Luis, mil trescientos noventa. Y para comprobar, sumo los tres: cuatro mil cincuenta, exactamente igual al total de la columna. Ninguna venta se quedó por fuera.

## ESCENA 10 · Ejemplo 5: comodines
[VISUAL] =SUMAR.SI(A3:A12;"J*";C3:C12) → 1.660. Globo: "* = cualquier texto".
[FORMULA] =SUMAR.SI(A3:A12;"J*";C3:C12)
[VOZ]
Quinto ejemplo. Igual que en contar si, puedes usar comodines. Si escribo jota asterisco, Excel suma todas las ventas de vendedores cuyo nombre empieza con jota. Aquí solo está Juan, así que da lo mismo: mil seiscientos sesenta. Pero imagina una lista de productos: con asterisco café asterisco sumas todo lo que tenga la palabra café, sin importar si es molido, en grano o descafeinado.

## ESCENA 11 · Ejemplo 6: todo menos Juan
[VISUAL] =SUMAR.SI(A3:A12;"<>Juan";C3:C12) → 2.390. Comprobación: 4.050 − 1.660 = 2.390.
[FORMULA] =SUMAR.SI(A3:A12;"<>Juan";C3:C12)
[VOZ]
Sexto ejemplo. ¿Cuánto vendieron todos, menos Juan? Uso el operador distinto, que se escribe con menor que y mayor que, entre comillas junto al nombre. Resultado: dos mil trescientos noventa. Y para comprobar: el total era cuatro mil cincuenta, menos los mil seiscientos sesenta de Juan, da exactamente dos mil trescientos noventa.

## ESCENA 12 · Ejemplo 7: el porcentaje de cada vendedor
[VISUAL] Columna H: =G3/SUMA($C$3:$C$12) → Juan 41 % · Ana 25 % · Luis 34 %. Gráfico circular.
[FORMULA] =G3/SUMA($C$3:$C$12)
[VOZ]
Séptimo ejemplo. Ya tengo el total de cada vendedor. ¿Qué parte del total representa cada uno? Divido el total de Juan entre la suma de todas las ventas, con el rango fijo. Juan: cuarenta y uno por ciento. Ana: veinticinco. Luis: treinta y cuatro. Con esos porcentajes, un gráfico circular queda listo en dos clics.

## ESCENA 13 · El aporte de Edwin
<!-- APORTE: confirmar -->
[VISUAL] Tarjeta 🧩: "En las plantillas que hago para mi tienda…". Mini tablero con totales por categoría.
[VOZ]
Te cuento un secreto. En muchas de las plantillas que desarrollo, como inventarios o controles de ventas, los resúmenes por categoría están hechos con sumar si. No hay programación complicada detrás. Es esta misma función, bien organizada, y con los rangos fijados. Cuando la dominas, puedes construir tus propios tableros.

## ESCENA 14 · El error de los signos de dólar
[VISUAL] Tabla en orden Ana, Luis, Juan. Sin $: al arrastrar, el rango baja (A4:A13, A5:A14) y Juan sale con 1.210 ❌ (se quedó por fuera su venta de la fila 3). Con $: 1.660 ✅.
[VOZ]
Ahora, el error que te prometí. Si no fijas los rangos con signos de dólar, al arrastrar la fórmula hacia abajo los rangos también bajan una fila cada vez. La primera fila sale bien, pero las siguientes van dejando ventas por fuera, y nadie lo nota. Por eso, cada vez que vayas a arrastrar un sumar si, fija los rangos con F cuatro.

## ESCENA 15 · Otros errores comunes
[VISUAL] Lista: rangos de distinto tamaño · montos guardados como texto · espacios en los nombres.
[VOZ]
Otros tres errores. Uno: rangos de distinto tamaño. Excel no siempre te avisa: toma el primer rango como guía, y puede sumar celdas que no son. Usa siempre rangos del mismo tamaño. Dos: montos guardados como texto, que sumar si simplemente ignora. Y tres: espacios de más en los nombres. Juan con un espacio al final ya no es Juan.

## ESCENA 16 · El truco: SUMAR.SI.CONJUNTO
[VISUAL] =SUMAR.SI.CONJUNTO(C3:C12;A3:A12;"Juan";B3:B12;"Norte") → 710. Globo: "Ojo: aquí el rango de suma va primero".
[FORMULA] =SUMAR.SI.CONJUNTO(C3:C12;A3:A12;"Juan";B3:B12;"Norte")
[VOZ]
Y el truco final: ¿cuánto vendió Juan, pero solo en la región Norte? Son dos condiciones, así que usas sumar si punto conjunto. Atención, que aquí el orden cambia: primero va el rango que se suma, y luego las parejas de rango y criterio. Resultado: setecientos diez.

## ESCENA 17 · Resumen
[VISUAL] Resumen de 3 ideas.
[VOZ]
Repasemos. Uno: sumar si necesita dónde mirar, qué buscar y qué sumar. Dos: si la condición y la suma están en la misma columna, bastan dos argumentos. Tres: antes de arrastrar, fija los rangos con F cuatro.

## ESCENA 18 · Más en el canal y en la tienda
[VISUAL] Tarjeta "Más a fondo, con pantallas reales de Excel" + bloque Tienda con QR.
[VOZ]
En el canal encontrarás videos que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwinortiz punto net barra tienda, donde encontrarás muchas soluciones hechas en Excel.

## ESCENA 19 · Cierre
[VISUAL] Cierre: "Siguiente: BUSCARX" + Suscríbete.
[VOZ]
En el próximo video llega la reina de las búsquedas: buscar equis, la que reemplaza a buscar uve y busca hasta hacia la izquierda. Suscríbete y activa la campanita. Recuerda: el poder de la tecnología te va a cambiar el mundo.
