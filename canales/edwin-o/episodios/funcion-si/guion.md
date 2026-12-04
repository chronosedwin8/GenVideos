---
canal: edwin-o
tipo: tutorial
tema: La función SI en Excel
slug: funcion-si
serie: Funciones esenciales de Excel (5 de 10)
programa: Excel para Microsoft 365 en español (separador ; · decimal ,)
duracion_objetivo: 8,5 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026; revisa al final
siguiente_video: La función CONTAR.SI (funcion-contar-si)
---

<!-- Fórmulas verificadas en el Excel 365 de Edwin por COM (ficha.md). -->

## ESCENA 01 · Gancho
[VISUAL] Columna de notas; en C se escribe =SI(B3>=60;"Aprobado";"Reprobado") y se arrastra: aparecen Aprobado en verde y Reprobado en rojo.
[VOZ]
[curious] ¿Y si tu hoja de Excel pudiera tomar decisiones sola? [excited] Aprobado o reprobado, pagado o por cobrar, con bono o sin bono. Una sola función hace todo eso, y hoy la vas a dominar.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Funciones esenciales de Excel" + título "SI" + píldora "5 de 10".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Este es el quinto video de la serie de funciones esenciales de Excel, y hoy llegamos a la función si, la que convierte una hoja de cálculo en algo que piensa. Quédate hasta el final, porque te voy a mostrar un error con comillas que hace que una nota de noventa y dos salga reprobada.

## ESCENA 03 · El caso: la IA que clasifica, y su advertencia
[VISUAL] Tarjeta: "Agosto 2025: función COPILOT en Excel". Cita resumida: Microsoft recomienda no usarla en tareas que exigen exactitud o resultados repetibles. Comparar: COPILOT 🤖 (aproximado) vs SI ✅ (exacto).
[VOZ]
Un caso actual. En agosto de dos mil veinticinco, Microsoft presentó una función llamada copilot, que usa inteligencia artificial dentro de las celdas para clasificar o resumir textos. Es impresionante. Pero la misma Microsoft advirtió que no la uses en tareas donde necesitas exactitud, o donde el resultado debe repetirse siempre igual. ¿Y cuando sí necesitas exactitud, como para decidir quién aprueba o quién recibe un bono? Ahí entra una función de toda la vida, que nunca se equivoca si la escribes bien: la función si.

## ESCENA 04 · Qué es SI
[VISUAL] Diagrama: pregunta → ¿verdadero? → resultado A · ¿falso? → resultado B.
[VOZ]
La función si hace una pregunta, y según la respuesta, devuelve una cosa u otra. Es como cuando dices: si llueve, llevo paraguas; si no, llevo gafas de sol. En Excel, la pregunta es una comparación, como si la nota es mayor o igual a sesenta. Si es verdad, Excel muestra un resultado. Si es falso, muestra otro.

## ESCENA 05 · La sintaxis
[VISUAL] Fórmula grande =SI(prueba_lógica;valor_si_verdadero;valor_si_falso) con las tres partes de colores. Tabla de operadores: = · <> · > · < · >= · <=.
[FORMULA] =SI(B3>=60;"Aprobado";"Reprobado")
[VOZ]
La función si tiene tres partes, separadas con punto y coma. Primero, la prueba lógica: la pregunta. Segundo, qué mostrar si la respuesta es verdadera. Tercero, qué mostrar si es falsa. Para las preguntas usas los operadores de comparación: igual, distinto, mayor que, menor que, mayor o igual, y menor o igual. Y una regla de oro: los textos siempre van entre comillas.

## ESCENA 06 · Ejemplo 1: aprobado o reprobado
[VISUAL] Hoja Notas: Ana 85, Luis 45, Marta 60, Pedro 59, Sofía 92. =SI(B3>=60;"Aprobado";"Reprobado") → Aprobado, Reprobado, Aprobado, Reprobado, Aprobado.
[FORMULA] =SI(B3>=60;"Aprobado";"Reprobado")
[VOZ]
Primer ejemplo. Tengo cinco estudiantes con su nota. En la columna C escribo: igual, si, abro paréntesis, B tres mayor o igual a sesenta, punto y coma, entre comillas aprobado, punto y coma, entre comillas reprobado. Enter. Ana, con ochenta y cinco, aprobado. Arrastro hacia abajo. Luis, con cuarenta y cinco, reprobado. Marta, con sesenta justos, aprobada, porque usé mayor o igual. Y Pedro, con cincuenta y nueve, reprobado por un punto.

## ESCENA 07 · Ejemplo 2: el bono de ventas
[VISUAL] Hoja Ventas: Ana 1.200, Luis 800, Marta 1.000. =SI(F3>=1000;F3*5%;0) → 60, 0, 50.
[FORMULA] =SI(F3>=1000;F3*5%;0)
[VOZ]
Segundo ejemplo, ahora con números. La empresa paga un bono del cinco por ciento a quien venda mil o más. Escribo: si, F tres mayor o igual a mil, punto y coma, F tres por cinco por ciento, punto y coma, cero. Ana vendió mil doscientos: bono de sesenta. Luis vendió ochocientos: cero. Y Marta, con mil exactos, recibe cincuenta. Fíjate que aquí los resultados no llevan comillas, porque son cálculos, no textos.

## ESCENA 08 · Ejemplo 3: pagado o por cobrar
[VISUAL] Hoja Facturas: F-101 "Pagado", F-102 "Pendiente", F-103 "pagado". =SI(J3="Pagado";"✔";"Cobrar") → ✔, Cobrar, ✔.
[FORMULA] =SI(J3="Pagado";"✔";"Cobrar")
[VOZ]
Tercer ejemplo, comparando textos. Tengo una lista de facturas con su estado. Escribo: si, J tres igual a pagado, entre comillas, entonces una marca de verificación, y si no, cobrar. La factura pendiente queda marcada para cobrar. Y mira la tercera: dice pagado con minúscula, y aun así la reconoce. La función si no distingue mayúsculas de minúsculas. Lo que sí la confunde son los espacios de más, así que cuidado al escribir.

## ESCENA 09 · Ejemplo 4: SI anidado, tres resultados
[VISUAL] =SI(B3>=90;"Excelente";SI(B3>=60;"Aprobado";"Reprobado")) → Sofía Excelente, Ana Aprobado, Luis Reprobado. Diagrama de escalera.
[FORMULA] =SI(B3>=90;"Excelente";SI(B3>=60;"Aprobado";"Reprobado"))
[VOZ]
Cuarto ejemplo: ¿y si necesito tres resultados? Pongo un si dentro de otro. Primero pregunto si la nota es mayor o igual a noventa: entonces, excelente. Si no, en vez de un texto, escribo otro si: si es mayor o igual a sesenta, aprobado, y si no, reprobado. Sofía, con noventa y dos, excelente. Ana, aprobado. Luis, reprobado. Excel lee las preguntas en orden, como una escalera, así que siempre empieza por la condición más exigente.

## ESCENA 10 · Ejemplo 5: dos condiciones con Y
[VISUAL] =SI(Y(B5>=60;B5<70);"Por poco";"-") → Marta "Por poco". Tarjeta: Y = todas se cumplen · O = basta una.
[FORMULA] =SI(Y(B5>=60;B5<70);"Por poco";"-")
[VOZ]
Quinto ejemplo. Quiero marcar a quienes aprobaron, pero por poco: nota de sesenta o más, y menor de setenta. Son dos condiciones al mismo tiempo, así que uso la función Y dentro del si. Si se cumplen las dos, escribe por poco. Marta, con sesenta, queda marcada. Si te basta con que se cumpla una sola condición, cambias la Y por la O.

## ESCENA 11 · Ejemplo 6: envío gratis con O
[VISUAL] Hoja Pedidos: Compra 120 / Cliente Normal → Gratis · 80 / VIP → Gratis · 60 / Normal → 10. =SI(O(B3>100;C3="VIP");"Gratis";10).
[FORMULA] =SI(O(B3>100;C3="VIP");"Gratis";10)
[VOZ]
Sexto ejemplo, con la función O. Una tienda da envío gratis si la compra pasa de cien, o si el cliente es VIP. Basta con que se cumpla una de las dos. Escribo: si, O, B tres mayor que cien, punto y coma, C tres igual a VIP, cierro la O, y luego: gratis, o un costo de diez. Una compra de ciento veinte: gratis. Un cliente VIP que compró ochenta: también gratis. Y una compra de sesenta, de un cliente normal: paga diez de envío.

## ESCENA 12 · Ejemplo 7: no muestres nada en filas vacías
[VISUAL] Filas sin nota mostraban "Reprobado". =SI(B8="";"";SI(B8>=60;"Aprobado";"Reprobado")) → vacío.
[FORMULA] =SI(B8="";"";SI(B8>=60;"Aprobado";"Reprobado"))
[VOZ]
Séptimo ejemplo, un detalle profesional. Si arrastras la fórmula a filas donde todavía no hay nota, Excel muestra reprobado, porque una celda vacía vale cero. Para evitarlo, primero pregunto si la nota está vacía: si B ocho es igual a comillas vacías, entonces comillas vacías. Si no, hago el si normal. Así la columna queda limpia hasta que alguien escriba la nota.

## ESCENA 13 · El aporte de Edwin
<!-- APORTE: confirmar -->
[VISUAL] Tarjeta 💻: "En los simuladores de exámenes que he programado…". Diagrama: respuesta correcta → +1 punto.
[VOZ]
Te cuento algo. En los simuladores de exámenes que he programado, el corazón de todo es una decisión como esta: si la respuesta del estudiante es igual a la correcta, suma un punto; si no, no suma nada. Cambia el lenguaje de programación, pero la lógica es la misma de la función si. Por eso digo que, si dominas el si de Excel, ya estás pensando como programador.

## ESCENA 14 · El error de las comillas
[VISUAL] =SI(B7>="60";"Aprobado";"Reprobado") → Sofía con 92 sale "Reprobado" ❌. Corrección sin comillas ✅.
[VOZ]
Y ahora, el error que te prometí. Si escribes el sesenta entre comillas, Excel ya no lo trata como número, sino como texto. Y para Excel, cualquier número es menor que cualquier texto. Resultado: Sofía, con noventa y dos, sale reprobada. Regla de oro: los números van sin comillas, y los textos con comillas.

## ESCENA 16 · El truco: SI.CONJUNTO
[VISUAL] =SI.CONJUNTO(B7>=90;"Excelente";B7>=60;"Aprobado";VERDADERO;"Reprobado") → Excelente.
[FORMULA] =SI.CONJUNTO(B7>=90;"Excelente";B7>=60;"Aprobado";VERDADERO;"Reprobado")
[VOZ]
Un truco para cuando tienes muchos niveles. En vez de meter un si dentro de otro, usa si punto conjunto. Escribes las parejas de pregunta y resultado, una tras otra, y al final pones verdadero para el caso que sobra. Es más fácil de leer, y menos propenso a errores de paréntesis.

## ESCENA 17 · Resumen
[VISUAL] Resumen de 3 ideas.
[VOZ]
Repasemos. Uno: si tiene tres partes: la pregunta, el resultado si es verdad y el resultado si es falso. Dos: los textos van con comillas, y los números sin comillas. Tres: para varias condiciones usa Y u O, y para muchos niveles, si punto conjunto.

## ESCENA 18 · Más en el canal y en la tienda
[VISUAL] Tarjeta "Más a fondo, con pantallas reales de Excel" + bloque Tienda con QR.
[VOZ]
En el canal encontrarás videos que explican la función si con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwinortiz punto net barra tienda, donde encontrarás muchas soluciones hechas en Excel.

## ESCENA 19 · Cierre
[VISUAL] Cierre: "Siguiente: CONTAR.SI" + Suscríbete.
[VOZ]
En el próximo video juntamos lo que ya sabes: contar y preguntar. Llega contar si, para contar solo lo que cumple una condición, y hasta casillas marcadas. Suscríbete y activa la campanita. Recuerda: el poder de la tecnología te va a cambiar el mundo.
