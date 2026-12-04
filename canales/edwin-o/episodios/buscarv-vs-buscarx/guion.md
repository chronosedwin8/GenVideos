---
canal: edwin-o
tipo: experimento
tema: BUSCARV tiene un problema: por qué BUSCARX es mejor en muchos casos (prueba real)
slug: buscarv-vs-buscarx
serie: Excel sin filtros (13)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: El problema de los datos duplicados que arruina tus informes
voces: principal = Edwin · {jefe} = Jaider (el compañero que inserta una columna)
---

<!-- Pruebas reales en Excel 365 (COM): codigo/resultados_com.txt -->

## ESCENA 01 · Provocación
[VISUAL] Hoja: BUSCARV muestra "Motor" donde debería decir 450. Título "¡ADIÓS BUSCARV!".
[VOZ]
[curious] Tu fórmula de buscar uve funcionó perfecto durante meses. Un día alguien inserta una columna en la tabla, y sin ningún error, la fórmula empieza a devolver el nombre del producto en lugar del precio. Hoy pongo a buscar uve y a buscar equis frente a frente, en cinco pruebas, y te muestro cuándo todavía tiene sentido usar buscar uve.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "5 pruebas · 1 ganador".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Quédate hasta el final, porque buscar equis tiene un truco nuevo que casi nadie conoce: buscar con patrones.

## ESCENA 03 · Contexto
[VISUAL] Cronología: 1985 BUSCARV · 2019–2020 BUSCARX llega a Microsoft 365 · 2021 Excel 2021 · ago 2024 BUSCARX con expresiones regulares.
[VOZ]
Buscar uve existe desde las primeras versiones de Excel, y es probablemente la función más famosa después de suma. Buscar equis llegó a Microsoft trescientos sesenta y cinco hace unos años, y en agosto de dos mil veinticuatro recibió una mejora: ahora puede buscar con expresiones regulares, es decir, con patrones. Aun así, millones de archivos siguen usando buscar uve.

## ESCENA 04 · El escenario
[VISUAL] Tabla de productos: Código · Producto · Precio (P-101 Cable 12 · P-205 Motor 450 · P-150 Tornillo 1 · P-310 Batería 80). Celda F1 = P-205.
[VOZ]
El escenario: una lista de productos con su código, su nombre y su precio. Y una celda donde escribo un código para traer el precio. Algo que se hace en cualquier factura, inventario o cotización.

## ESCENA 05 · Las reglas
[VISUAL] Lista de 5 pruebas: búsqueda básica · olvidar el último argumento · insertar una columna · buscar hacia la izquierda · el código que no existe.
[VOZ]
Cinco pruebas, todas en Excel real. La búsqueda básica. Olvidar el último argumento. Insertar una columna. Buscar hacia la izquierda. Y un código que no existe.

## ESCENA 06 · Prueba 1: la búsqueda básica
[VISUAL] =BUSCARV(F1;A:C;3;FALSO) → 450 · =BUSCARX(F1;A:A;C:C) → 450.
[FORMULA] =BUSCARV(F1;A:C;3;FALSO) · =BUSCARX(F1;A:A;C:C)
[VOZ]
Prueba uno. Busco el código P doscientos cinco. Buscar uve: el código, la tabla de A a C, la columna tres y falso. Resultado: cuatrocientos cincuenta. Buscar equis: el código, dónde buscarlo y qué devolver. Cuatrocientos cincuenta. Empate. Pero fíjate que buscar equis no necesita contar columnas ni escribir falso.

## ESCENA 07 · Prueba 2: olvidar el último argumento
[VISUAL] =BUSCARV(F1;A:C;3) → 1 (¡el precio del tornillo!). Globo "Coincidencia aproximada".
[VOZ]
Prueba dos, el error más común. Escribo buscar uve sin el último argumento. Excel no se queja, y devuelve uno. ¡Uno! Ese es el precio del tornillo, no del motor. Sin el falso, buscar uve hace una búsqueda aproximada, que solo funciona si la lista está ordenada. Buscar equis, en cambio, busca la coincidencia exacta por defecto.

## ESCENA 08 · Prueba 3: insertar una columna
[VISUAL] Mensaje del compañero. Se inserta la columna B "Categoría". BUSCARV sigue con 3 → "Motor". BUSCARX → 450.
[VOZ]
Prueba tres, la que te conté al inicio. Llega un compañero y dice:
{jefe}Le agregué a la lista una columna de categoría, para organizarla mejor.{/jefe}
La inserta entre el código y el producto. Buscar uve sigue pidiendo la columna tres, que ahora es la del producto. Resultado: motor. Ningún error, solo un dato equivocado. Buscar equis se ajustó sola y sigue mostrando cuatrocientos cincuenta.

## ESCENA 09 · Por qué pasa
[VISUAL] BUSCARV(…;3;…) → el "3" es un número fijo. BUSCARX(…;D:D) → la referencia se mueve con la columna.
[VOZ]
¿Por qué? Porque en buscar uve el número de columna es un número fijo, escrito a mano. Excel no sabe que ese tres significaba precio. En buscar equis le dices directamente cuál es la columna de precios, y si la columna se mueve, la referencia se mueve con ella.

## ESCENA 10 · Prueba 4: buscar hacia la izquierda
[VISUAL] Buscar el código de "Batería": =BUSCARX("Batería";C:C;A:A) → P-310. BUSCARV: imposible (la columna de búsqueda debe ser la primera).
[FORMULA] =BUSCARX("Batería";C:C;A:A)
[VOZ]
Prueba cuatro. Ahora quiero lo contrario: tengo el nombre del producto, batería, y necesito su código, que está a la izquierda. Buscar uve no puede, porque siempre busca en la primera columna de la tabla y solo devuelve hacia la derecha. Buscar equis lo hace sin problema: busco batería en la columna de productos y devuelvo la columna de códigos. P trescientos diez.

## ESCENA 11 · Prueba 5: el código que no existe
[VISUAL] =BUSCARV("P-999";…) → #N/D · =BUSCARX("P-999";A:A;D:D;"No existe") → No existe.
[VOZ]
Prueba cinco: un código que no existe. Buscar uve devuelve el error ene de, y tendrías que envolverlo en si punto error. Buscar equis tiene su propio argumento: le escribo no existe, y eso muestra. Más corto y sin esconder otros errores.

## ESCENA 12 · El bonus: buscar con patrones
[VISUAL] =BUSCARX("P-3\d\d";A2:A5;C2:C5;"No existe";3) → 80. Explicación: \d = cualquier dígito.
[FORMULA] =BUSCARX("P-3\d\d";A2:A5;C2:C5;"No existe";3)
[VOZ]
Y el truco que te prometí. Con el modo de búsqueda tres, buscar equis acepta expresiones regulares. Por ejemplo, P guion tres, barra invertida de, barra invertida de, significa: un código que empiece por P tres, seguido de dos dígitos cualesquiera. Lo probé y encontró P trescientos diez, con precio ochenta. Es ideal para códigos con formatos variables.

## ESCENA 13 · Bonus 2: varias columnas a la vez
[VISUAL] =BUSCARX("P-205";A2:A5;B2:C5) → se derrama: Motor | 450.
[FORMULA] =BUSCARX("P-205";A2:A5;B2:C5)
[VOZ]
Otra ventaja que probé. Buscar equis puede devolver varias columnas con una sola fórmula. Si en lugar de una columna le das dos, la del producto y la del precio, el resultado se derrama hacia la derecha: motor y cuatrocientos cincuenta. Con buscar uve necesitarías dos fórmulas, una por columna, cada una con su número fijo.

## ESCENA 14 · Bonus 3: el último precio
[VISUAL] Historial del motor: enero 430 · febrero 440 · marzo 450. =BUSCARX("Motor";D9:D11;B9:B11;;0;-1) → 450.
[FORMULA] =BUSCARX("Motor";D9:D11;B9:B11;;0;-1)
[VOZ]
Y una más, muy útil en inventarios. Si un producto aparece varias veces, por ejemplo el precio del motor en enero, febrero y marzo, buscar uve siempre devuelve el primero: cuatrocientos treinta. Buscar equis, con el último argumento en menos uno, busca de abajo hacia arriba y devuelve el más reciente: cuatrocientos cincuenta. El precio actual, sin ordenar nada.

## ESCENA 15 · Y los comodines
[VISUAL] =BUSCARX("*ater*";B2:B5;C2:C5;"No existe";2) → 80 · =BUSCARV("*ater*";B2:C5;2;FALSO) → 80.
[VOZ]
¿Y los comodines, el asterisco y el signo de interrogación? Aquí buscar uve no se queda atrás: los acepta siempre. Con asterisco, a, te, e, erre, asterisco, encontró la batería y devolvió ochenta. Buscar equis también lo hace, pero hay que pedírselo con el modo de búsqueda dos. Es la única prueba donde buscar uve es incluso más directo.

## ESCENA 16 · Resultado
[VISUAL] Marcador: BUSCARX 5/5 · BUSCARV 2/5 (empate en la básica; con FALSO y SI.ERROR resuelve la 5). Criterios: tiempo, precisión, errores, calidad.
[VOZ]
El resultado. En la búsqueda básica, empate. En el olvido del último argumento, buscar uve devolvió un dato equivocado. Al insertar una columna, otra vez un dato equivocado, sin aviso. Hacia la izquierda, buscar uve no puede. Y con el código inexistente, necesita ayuda de otra función. Buscar equis superó las cinco pruebas, con fórmulas más cortas.

## ESCENA 17 · Entonces, ¿cuándo sí usar BUSCARV?
[VISUAL] Tarjeta: BUSCARX existe en Excel 2021, 2024, Microsoft 365 y Excel para la web. Archivos para versiones antiguas → BUSCARV.
[VOZ]
Entonces, ¿buscar uve está muerto? No del todo. Buscar equis no existe en versiones antiguas de Excel. Si tu archivo lo van a abrir personas con Excel dos mil diecinueve o anterior, verán un error de nombre. En ese caso, buscar uve, siempre con falso, sigue siendo la opción compatible. También conviene conocerlo, porque vas a encontrarlo en miles de archivos heredados.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Lo que más veo en los archivos que me llegan: buscar uve sin el falso. Casi siempre es la causa de un precio o un nombre que no cuadra, y nadie sospecha de la fórmula porque nunca mostró un error.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (BUSCARV con FALSO para archivos compatibles, entender la coincidencia exacta) vs Deja de hacerlo (BUSCARV con número de columna fijo en archivos nuevos).
[VOZ]
El veredicto: para archivos nuevos en Microsoft trescientos sesenta y cinco, usa buscar equis. Lo que sigue valiendo: entender la diferencia entre coincidencia exacta y aproximada, y saber leer buscar uve en archivos viejos. Lo que deberías dejar de hacer: escribir buscar uve con un número de columna fijo en archivos que otras personas van a modificar.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": busca en tus archivos un BUSCARV sin FALSO y cámbialo por BUSCARX.
[VOZ]
Te dejo un reto. Busca en tus archivos una fórmula de buscar uve y revisa si tiene el falso al final. Si no lo tiene, cámbiala por buscar equis y compara los resultados. Puede que descubras un error que llevaba meses ahí.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿BUSCARV o BUSCARX?".
[VOZ]
Y tú, ¿ya te pasaste a buscar equis, o sigues fiel a buscar uve? Cuéntame en los comentarios por qué.

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes un video completo de buscar equis y otros de búsquedas que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "Los duplicados que arruinan tus informes".
[VOZ]
En el próximo video te muestro por qué quitar duplicados no siempre quita todos los duplicados. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
