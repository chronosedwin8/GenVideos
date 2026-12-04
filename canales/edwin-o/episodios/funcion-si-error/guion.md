---
canal: edwin-o
tipo: tutorial
tema: La función SI.ERROR en Excel
slug: funcion-si-error
serie: Funciones esenciales de Excel (9 de 10)
programa: Excel para Microsoft 365 en español (separador ; · decimal ,)
duracion_objetivo: 8,5 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026; revisa al final
siguiente_video: La función CONCAT (funcion-concat)
---

<!-- Fórmulas verificadas en el Excel 365 de Edwin por COM (ficha.md). -->

## ESCENA 01 · Gancho
[VISUAL] Reporte lleno de #¡DIV/0! y #N/D en rojo. Se aplica SI.ERROR y queda limpio. Luego un ⚠️: "¿y si escondiste un error de verdad?"
[VOZ]
[curious] Tu reporte está lleno de errores feos, como división entre cero o ene de. [excited] Con una función, desaparecen. Pero cuidado: si la usas mal, también puedes esconder un error de verdad, y ese sí te puede costar caro. Hoy te enseño las dos cosas.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Funciones esenciales de Excel" + título "SI.ERROR" + píldora "9 de 10".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Este es el noveno video de la serie de funciones esenciales de Excel, y hoy vemos si punto error, la función que controla los errores de tus fórmulas. Quédate hasta el final, porque te voy a mostrar un caso en el que si error te dice no encontrado, cuando en realidad la fórmula está mal escrita.

## ESCENA 03 · El caso: la IA ya corrige fórmulas rotas
[VISUAL] Tarjeta: "Enero 2026 · Agent Mode, disponible en Excel para Windows: revisa y corrige fórmulas". Píldora: "#¡DIV/0!, el error más frecuente".
[VOZ]
Un caso actual. En enero de dos mil veintiséis, el modo agente de Copilot quedó disponible de forma general en Excel para Windows, para quienes tienen una licencia de Microsoft trescientos sesenta y cinco Copilot. Entre otras cosas, puede revisar tus hojas y ayudarte a corregir fórmulas que dan error. Suena genial, pero hay algo que ninguna inteligencia artificial puede decidir por ti: qué debe mostrar tu hoja cuando un cálculo no se puede hacer. ¿Un cero? ¿Un mensaje? ¿Una celda vacía? Esa decisión se toma con la función de hoy.

## ESCENA 04 · Qué es SI.ERROR
[VISUAL] Diagrama: fórmula → ¿da error? → no: muestra el resultado · sí: muestra el valor alternativo. Lista de errores: #¡DIV/0! #N/D #¡VALOR! #¡REF! #¿NOMBRE?
[VOZ]
La función si error revisa una fórmula. Si la fórmula funciona, muestra su resultado normal. Pero si da cualquier error, como división entre cero, ene de, valor, o referencia, muestra lo que tú le digas. Es como un plan B para tus fórmulas: si todo sale bien, perfecto; si algo falla, en vez del error aparece algo que tú elegiste.

## ESCENA 05 · La sintaxis
[VISUAL] Fórmula grande =SI.ERROR(valor;valor_si_error).
[FORMULA] =SI.ERROR(A2/B2;0)
[VOZ]
Solo tiene dos partes. Primero, el valor, que normalmente es la fórmula que quieres proteger. Segundo, qué mostrar si esa fórmula da error. Puede ser un número, como cero, un texto entre comillas, o dos comillas seguidas, para dejar la celda en blanco. Así de simple.

## ESCENA 06 · Ejemplo 1: la división entre cero
[VISUAL] Hoja Tiendas: Centro 1.200/30 → 40 · Norte 800/0 → #¡DIV/0! · Sur 950/19 → 50. =SI.ERROR(B4/C4;0) → 0.
[FORMULA] =SI.ERROR(B4/C4;0)
[VOZ]
Primer ejemplo. Tengo tres tiendas con sus ventas y su número de clientes, y quiero la venta por cliente. Divido ventas entre clientes. El centro da cuarenta, y el sur, cincuenta. Pero la tienda norte no tuvo clientes registrados, y dividir entre cero da error. Envuelvo la división: igual, si punto error, B cuatro entre C cuatro, punto y coma, cero. Ahora la tienda norte muestra cero en lugar del error.

## ESCENA 07 · Ejemplo 2: un mensaje claro
[VISUAL] =SI.ERROR(B4/C4;"Sin clientes") → "Sin clientes".
[FORMULA] =SI.ERROR(B4/C4;"Sin clientes")
[VOZ]
Segundo ejemplo. A veces un cero confunde, porque parece que la tienda vendió cero por cliente. Mejor, un mensaje. Cambio el segundo argumento por un texto entre comillas: sin clientes. Ahora cualquiera que lea el reporte entiende qué pasó. Mi regla: si el resultado se va a usar en otros cálculos, pon un número; si solo se va a leer, pon un mensaje.

## ESCENA 08 · Ejemplo 3: el cero que daña el promedio
[VISUAL] =PROMEDIO de la columna con ceros → 30 ❌. =PROMEDIO(SI.ERROR(B3:B5/C3:C5;"")) → 45 ✅. Globo: "El 0 entró al promedio".
[FORMULA] =PROMEDIO(SI.ERROR(B3:B5/C3:C5;""))
[VOZ]
Tercer ejemplo, y aquí empieza lo interesante. Si promedio la columna donde puse ceros, me da treinta. Pero eso está mal, porque el cero de la tienda norte no es una venta real: es un cálculo que no se pudo hacer. Si en lugar del cero uso comillas vacías, promedio ignora esa celda, y el promedio correcto es cuarenta y cinco. El valor que eliges en si error cambia los resultados de toda la hoja.

## ESCENA 09 · Ejemplo 4: búsquedas que no encuentran
[VISUAL] Lista de precios P-101, P-102, P-103. BUSCARV("P-999") → #N/D. =SI.ERROR(BUSCARV(I3;F3:G5;2;FALSO);"No encontrado") → "No encontrado".
[FORMULA] =SI.ERROR(BUSCARV(I3;F3:G5;2;FALSO);"No encontrado")
[VOZ]
Cuarto ejemplo, el uso más común. Si buscas un código que no existe con buscar uve, obtienes ene de. Envuelves el buscar uve en si error, y como valor alternativo escribes: no encontrado. Listo. En el video anterior viste que buscar equis ya trae su propio argumento para esto, pero en archivos con buscar uve, que son millones, esta es la solución clásica.

## ESCENA 10 · Ejemplo 5: el error escondido
[VISUAL] BUSCARV con columna 3 en un rango de 2 columnas → #¡REF!. Con SI.ERROR → "No encontrado" (¡mentira!). Con SI.ND → #¡REF! (te avisa).
[FORMULA] =SI.ND(BUSCARV(I2;F3:G5;3;FALSO);"No encontrado")
[VOZ]
Quinto ejemplo, el que te prometí. Busco un código que sí existe, pero me equivoqué al escribir la fórmula: pedí la columna tres, y la tabla solo tiene dos. Eso da error de referencia. Si lo envolví en si error, la hoja me dice no encontrado. ¡Mentira! El código sí existe, la fórmula es la que está mal. La solución es si punto ene de. Solo atrapa el error ene de, de no encontrado. Cualquier otro error lo deja ver, para que lo corrijas.

## ESCENA 11 · Los cinco errores más comunes
[VISUAL] Tabla: #¡DIV/0! (dividir entre cero o vacío) · #N/D (no encontrado) · #¡VALOR! (tipo de dato incorrecto) · #¡REF! (referencia inválida) · #¿NOMBRE? (función mal escrita).
[VOZ]
Antes de seguir, conoce a los cinco errores más comunes. División entre cero: divides entre cero o entre una celda vacía. ene de: una búsqueda no encontró el valor. Valor: usaste un texto donde iba un número. Referencia: la fórmula apunta a una celda o columna que no existe. Y nombre: escribiste mal el nombre de una función. si error atrapa a los cinco, y eso, como vas a ver, no siempre es bueno.

## ESCENA 12 · Cuándo SÍ y cuándo NO usar SI.ERROR
[VISUAL] Comparar: ✅ divisiones con datos que pueden faltar, búsquedas de códigos · ❌ para tapar fórmulas que no entiendes.
[VOZ]
Entonces, ¿cuándo sí usarla? Cuando el error es esperado y normal: una división donde a veces falta el dato, o una búsqueda de un código que puede no existir. ¿Y cuándo no? Cuando la usas para tapar una fórmula que no entiendes. Un error es un mensaje de Excel que te dice que algo anda mal. Si lo tapas, pierdes ese aviso.

## ESCENA 13 · El aporte de Edwin
<!-- APORTE: confirmar -->
[VISUAL] Tarjeta 🔍: "Revisando el archivo de una empresa…". Reporte con ceros sospechosos.
[VOZ]
Esto lo he visto en archivos reales. Revisando hojas de cálculo de empresas, me he encontrado reportes donde todas las fórmulas tenían si error con cero. Se veían limpios y bonitos, pero varios totales estaban mal desde hacía tiempo, porque los errores de verdad quedaron tapados con ceros. Por eso mi consejo es: primero haz que la fórmula funcione, y solo al final agrega si error.

## ESCENA 14 · Errores comunes
[VISUAL] Lista: usar SI.ERROR desde el principio · poner 0 cuando debería ser vacío · envolver fórmulas enormes completas.
[VOZ]
Tres errores comunes. Uno: escribir si error desde el principio, antes de comprobar que la fórmula funciona. Así nunca ves los errores reales. Dos: poner cero por costumbre, cuando ese cero va a entrar en promedios o gráficos. Y tres: envolver una fórmula gigante completa. Mejor protege solo la parte que puede fallar, como la división o la búsqueda.

## ESCENA 15 · El truco: el promedio real
[VISUAL] =SUMA(B3:B5)/SUMA(C3:C5) → 60,2 (venta por cliente de toda la empresa). Comparar con 45.
[FORMULA] =SUMA(B3:B5)/SUMA(C3:C5)
[VOZ]
Un truco extra para los analistas. El promedio de cuarenta y cinco es el promedio de las tiendas. Pero si quieres la venta por cliente de toda la empresa, divide el total de ventas entre el total de clientes: sesenta coma dos. Son preguntas distintas, y es justo el error del promedio de promedios que vimos en el video de promedio.

## ESCENA 16 · Tu reto
[VISUAL] Mini hoja: precio / cantidad con una celda vacía. "?"
[VOZ]
Tu reto. Tienes el precio total de un pedido en A dos, y la cantidad de unidades en B dos, pero a veces la cantidad está vacía. Escribe una fórmula que calcule el precio por unidad, y que si no se puede, muestre la palabra revisar. Déjamela en los comentarios.

## ESCENA 17 · Resumen
[VISUAL] Resumen de 3 ideas.
[VOZ]
Repasemos. Uno: si error muestra un valor alternativo cuando una fórmula falla. Dos: elige bien ese valor, porque un cero puede dañar tus promedios. Tres: si solo quieres atrapar el no encontrado, usa si punto ene de, para no esconder errores reales.

## ESCENA 18 · Más en el canal y en la tienda
[VISUAL] Tarjeta "Más a fondo, con pantallas reales de Excel" + bloque Tienda con QR.
[VOZ]
En el canal encontrarás videos que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwinortiz punto net barra tienda, donde encontrarás muchas soluciones hechas en Excel.

## ESCENA 19 · Cierre
[VISUAL] Cierre: "Siguiente: CONCAT" + Suscríbete.
[VOZ]
En el próximo y último video de la serie vemos concat, para unir textos, armar frases automáticas y hasta crear correos con una fórmula. Suscríbete y activa la campanita. Recuerda: el poder de la tecnología te va a cambiar el mundo.
