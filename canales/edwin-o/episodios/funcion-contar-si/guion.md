---
canal: edwin-o
tipo: tutorial
tema: La función CONTAR.SI en Excel
slug: funcion-contar-si
serie: Funciones esenciales de Excel (6 de 10)
programa: Excel para Microsoft 365 en español (separador ; · decimal ,)
duracion_objetivo: 8,5 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026; revisa al final
siguiente_video: La función SUMAR.SI (funcion-sumar-si)
---

<!-- Fórmulas verificadas en el Excel 365 de Edwin por COM (ficha.md). Casillas = valores VERDADERO/FALSO. -->

## ESCENA 01 · Gancho
[VISUAL] Lista de 10 estudiantes con casillas de verificación. Se marcan casillas y un contador "7 de 10 entregaron · 70 %" sube solo.
[VOZ]
[curious] ¿Cuántos aprobaron? ¿Cuántos sacaron más de ochenta? ¿Cuántas casillas están marcadas? [excited] Las tres preguntas se responden con la misma función, y el número se actualiza solo cada vez que cambias algo. Hoy vemos contar si.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Funciones esenciales de Excel" + título "CONTAR.SI" + píldora "6 de 10".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Este es el sexto video de la serie de funciones esenciales de Excel. Ya sabes contar con contar y contara, y ya sabes preguntar con la función si. Hoy juntamos las dos ideas en contar si. Quédate hasta el final, porque te voy a mostrar cómo contar casillas de verificación, una de las novedades más útiles de Excel.

## ESCENA 03 · El caso: las casillas de verificación llegaron a las celdas
[VISUAL] Tarjeta: "2024 · Microsoft 365: casillas de verificación dentro de las celdas (Insertar → Casilla)". Una celda marcada = VERDADERO, sin marcar = FALSO.
[VOZ]
Un caso reciente. Durante años, para poner una casilla de verificación en Excel había que activar herramientas de programador y dibujar controles uno por uno. En dos mil veinticuatro, Microsoft llevó las casillas directamente a las celdas en Excel trescientos sesenta y cinco: seleccionas el rango, vas a Insertar, y eliges Casilla. Por dentro, una casilla marcada vale verdadero, y una sin marcar vale falso. Y eso significa que se pueden contar con una fórmula. La de hoy.

## ESCENA 04 · Qué es CONTAR.SI
[VISUAL] Tarjeta: "CONTAR.SI: cuenta las celdas que cumplen UNA condición". Embudo: lista → condición → número.
[VOZ]
La función contar si cuenta cuántas celdas de un rango cumplen una condición. No todas las celdas, como contara, sino solo las que pasan el filtro. Por ejemplo, cuántas dicen aprobado, cuántas notas son mayores a ochenta, o cuántos productos tienen la palabra café. Es como hacer un filtro y contar, pero en una sola fórmula que se actualiza sola. Y aquí está su verdadero poder: con un filtro, el resultado se queda congelado hasta que vuelvas a filtrar. Con contar si, el número cambia en el mismo instante en que alguien cambia un dato. Por eso es la base de cualquier tablero de seguimiento, desde notas de un curso hasta pedidos de una tienda.

## ESCENA 05 · La sintaxis
[VISUAL] Fórmula grande =CONTAR.SI(rango;criterio) con las dos partes de colores.
[FORMULA] =CONTAR.SI(D3:D12;"Aprobado")
[VOZ]
Tiene solo dos partes. Primero, el rango donde vas a buscar. Segundo, el criterio, es decir, la condición. El criterio puede ser un texto, un número, una comparación o una celda. Y aquí va la regla más importante del video: si el criterio tiene un operador, como mayor que, todo va entre comillas.

## ESCENA 06 · Ejemplo 1: cuántos aprobaron
[VISUAL] Hoja Curso: 10 estudiantes, columna D Estado. =CONTAR.SI(D3:D12;"Aprobado") → 6.
[FORMULA] =CONTAR.SI(D3:D12;"Aprobado")
[VOZ]
Primer ejemplo. Tengo un curso de diez estudiantes con su nota y su estado. Escribo: igual, contar punto si, abro paréntesis, D tres dos puntos D doce, punto y coma, y entre comillas: aprobado. Enter. Seis estudiantes aprobaron. Y un detalle: contar si no distingue mayúsculas de minúsculas, así que aprobado con minúscula también cuenta. Si mañana un estudiante recupera y su estado cambia a aprobado, el conteo sube a siete sin que toques la fórmula.

## ESCENA 07 · Ejemplo 2: comparaciones con números
[VISUAL] =CONTAR.SI(C3:C12;">=80") → 3. =CONTAR.SI(C3:C12;"<60") → 4.
[FORMULA] =CONTAR.SI(C3:C12;">=80")
[VOZ]
Segundo ejemplo. ¿Cuántos sacaron ochenta o más? Ahora el rango es la columna de notas, y el criterio, entre comillas: mayor o igual a ochenta. Resultado: tres. ¿Y cuántos están por debajo de sesenta? Cambio el criterio a menor que sesenta: cuatro. Fíjate que el operador y el número van juntos dentro de las comillas. Si quitas las comillas, Excel ni siquiera te deja escribir la fórmula.

## ESCENA 08 · Ejemplo 3: el criterio en una celda
[VISUAL] J2 = "Aprobado", J3 = 80. =CONTAR.SI(D3:D12;J2) → 6. =CONTAR.SI(C3:C12;">="&J3) → 3. Se cambia J3 a 60 → 6.
[FORMULA] =CONTAR.SI(C3:C12;">="&J3)
[VOZ]
Tercer ejemplo, el de los profesionales. En vez de escribir el criterio dentro de la fórmula, lo pongo en una celda. Para el texto es fácil: el criterio es J dos. Para la comparación, se escribe así: entre comillas el mayor o igual, luego el signo ampersand, y luego la celda J tres. El ampersand une el operador con el número. Ahora, si cambio el ochenta por un sesenta en la celda, el conteo cambia solo, sin tocar la fórmula.

## ESCENA 09 · Ejemplo 4: comodines
[VISUAL] Lista de productos: Café molido, Té verde, Café en grano, Chocolate, Café descafeinado, Galletas. =CONTAR.SI(H3:H8;"Café*") → 3. Globo: "* = cualquier texto".
[FORMULA] =CONTAR.SI(H3:H8;"*café*")
[VOZ]
Cuarto ejemplo. Tengo una lista de productos y quiero saber cuántos son de café, sin importar el tipo. Uso el asterisco, que significa cualquier texto. Café asterisco cuenta todo lo que empieza por café: tres. Y si pongo un asterisco antes y otro después, cuenta todo lo que contiene la palabra café en cualquier parte. Hay otro comodín, el signo de interrogación, que reemplaza un solo carácter.

## ESCENA 10 · Ejemplo 5: contar casillas marcadas
[VISUAL] Columna E con casillas (7 marcadas). =CONTAR.SI(E3:E12;VERDADERO) → 7. =CONTAR.SI(E3:E12;VERDADERO)/CONTARA(E3:E12) → 70 %.
[FORMULA] =CONTAR.SI(E3:E12;VERDADERO)
[VOZ]
Quinto ejemplo, el de las casillas. Agrego una columna de casillas para marcar quién entregó el trabajo. Para contarlas escribo: contar si, el rango de casillas, punto y coma, verdadero. Siete casillas marcadas. Y si divido ese resultado entre contara del mismo rango, obtengo el porcentaje de entrega: setenta por ciento. Cada vez que marco una casilla, el porcentaje sube solo.

## ESCENA 11 · Ejemplo 6: contar lo que NO es
[VISUAL] =CONTAR.SI(D3:D12;"<>Aprobado") → 4. Globo: "<> = distinto de".
[FORMULA] =CONTAR.SI(D3:D12;"<>Aprobado")
[VOZ]
Sexto ejemplo. ¿Y si quiero contar todo lo que no es aprobado? Uso el operador distinto, que se escribe con el signo menor que seguido del mayor que. Entre comillas: distinto de aprobado. Resultado: cuatro. Ese operador es muy útil para contar lo que falta, lo que no está pagado, o lo que no es de cierta región.

## ESCENA 12 · Ejemplo 7: encontrar duplicados
[VISUAL] Lista con un nombre repetido. Columna F: =CONTAR.SI($B$3:$B$12;B3)>1 → VERDADERO en las filas repetidas, resaltadas en rojo.
[FORMULA] =CONTAR.SI($B$3:$B$12;B3)>1
[VOZ]
Séptimo ejemplo, un clásico de oficina: encontrar duplicados. Al lado de la lista escribo: contar si, toda la lista con signos de dólar, punto y coma, la celda de esa fila. Eso me dice cuántas veces aparece ese nombre. Si le agrego mayor que uno, me responde verdadero cuando el nombre está repetido. Y con un formato condicional, los duplicados se pintan de rojo.

## ESCENA 13 · El aporte de Edwin
<!-- APORTE: confirmar -->
[VISUAL] Tarjeta 🏫: "En mis talleres con docentes…". Mini tablero: aprobados, en riesgo, entregas.
[VOZ]
En mis talleres con docentes, contar si es la función que más agradecen. Con tres o cuatro fórmulas arman un pequeño tablero de seguimiento: cuántos aprobaron, cuántos están en riesgo, y cuántos no han entregado. Y como todo se actualiza solo, el día de la reunión de padres ya tienen los números listos, sin contar a mano.

## ESCENA 14 · Errores comunes
[VISUAL] Lista: operador sin comillas · esperar que distinga MAYÚSCULAS · espacios extra en el texto.
[VOZ]
Tres errores comunes. Uno: olvidar las comillas en criterios como mayor que ochenta. Dos: esperar que distinga mayúsculas. Para contar si, aprobado, Aprobado y aprobado son exactamente lo mismo, así que no sirve para separar códigos que solo cambian en eso. Y tres: los espacios de más. Si una celda dice aprobado con un espacio al final, ya no coincide con el criterio.

## ESCENA 15 · El truco: CONTAR.SI.CONJUNTO
[VISUAL] =CONTAR.SI.CONJUNTO(D3:D12;"Aprobado";E3:E12;VERDADERO) (aprobados que entregaron).
[VOZ]
El truco para cuando tienes dos condiciones: contar si punto conjunto. Le das parejas de rango y criterio, una detrás de otra. Por ejemplo, cuántos estudiantes aprobaron y además entregaron el trabajo. Es la misma lógica de hoy, pero con todas las condiciones que necesites.

## ESCENA 16 · Tu reto
[VISUAL] Mini hoja de ventas por región. "?"
[VOZ]
Tu reto. Tienes una lista de ventas con la columna región. ¿Cómo cuentas cuántas ventas son de la región Norte, si el nombre de la región está escrito en la celda G uno? Pista: no lleva comillas. Escríbeme tu fórmula en los comentarios.

## ESCENA 17 · Resumen
[VISUAL] Resumen de 3 ideas.
[VOZ]
Repasemos. Uno: contar si cuenta lo que cumple una condición, con un rango y un criterio. Dos: los operadores van entre comillas, y para usar una celda los unes con el ampersand. Tres: las casillas marcadas se cuentan con verdadero.

## ESCENA 18 · Más en el canal y en la tienda
[VISUAL] Tarjeta "Más a fondo, con pantallas reales de Excel" + bloque Tienda con QR.
[VOZ]
En el canal encontrarás videos que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwinortiz punto net barra tienda, donde encontrarás muchas soluciones hechas en Excel.

## ESCENA 19 · Cierre
[VISUAL] Cierre: "Siguiente: SUMAR.SI" + Suscríbete.
[VOZ]
En el próximo video pasamos de contar a sumar: sumar si, para sacar el total de cada vendedor o de cada región sin tablas dinámicas. Suscríbete y activa la campanita. Recuerda: el poder de la tecnología te va a cambiar el mundo.
