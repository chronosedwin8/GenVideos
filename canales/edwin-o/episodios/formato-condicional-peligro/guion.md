---
canal: edwin-o
tipo: experimento
tema: ¿Puedes confiar en los colores de Excel? El peligro del formato condicional, con pruebas reales
slug: formato-condicional-peligro
serie: Excel sin filtros (20)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: Cómo impedir que alguien escriba información incorrecta en Excel
voces: principal = Edwin · {jefe} = Jaider (el jefe que revisa la cartera)
---

<!-- Pruebas reales en Excel 365 (COM, DisplayFormat): codigo/resultados_com.txt -->

## ESCENA 01 · Provocación
[VISUAL] Lista de saldos con 4 celdas en rojo. CONTAR.SI(">1000") → 2. Título "¿CONFÍAS EN LOS COLORES?".
[VOZ]
[curious] En esta lista hay cuatro clientes en rojo, con saldo vencido mayor a mil. Pero si le pregunto a Excel cuántos son, me dice dos. Y uno de los rojos debe apenas quinientos. Hoy pongo a prueba el formato condicional, y te muestro por qué no debes confiar ciegamente en los colores.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Los colores también mienten".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a enseñar a hacer un formato condicional que se pueda leer aunque no veas los colores.

## ESCENA 03 · Contexto
[VISUAL] Tarjeta: MedlinePlus (Biblioteca Nacional de Medicina de EE. UU.): deficiencia de visión de rojo y verde ≈ 1 de cada 12 hombres y 1 de cada 200 mujeres (ascendencia del norte de Europa).
[VOZ]
Un dato para empezar. Según MedlinePlus, de la Biblioteca Nacional de Medicina de Estados Unidos, la dificultad para distinguir el rojo del verde afecta a cerca de uno de cada doce hombres y una de cada doscientas mujeres de ascendencia del norte de Europa. En otras poblaciones es menos frecuente, pero existe. Y el rojo y el verde son justamente los colores que más usamos en Excel para decir bien y mal.

## ESCENA 04 · Por qué importa
[VISUAL] Informes con semáforos rojo, amarillo y verde. Píldora "El color decide qué se revisa".
[VOZ]
¿Por qué importa? Porque en muchas empresas el color decide qué se revisa y qué no. Si una celda está en rojo, alguien llama al cliente. Si está en blanco, nadie la mira. Así que un color equivocado no es un problema estético. Es una decisión equivocada.

## ESCENA 05 · El escenario
[VISUAL] Tabla: Cliente · Saldo vencido. Ana 1.500 · Luis 300 · Marta "500" · Pedro 2.200 · Sofía 800 · Juan "1200". Marta y Juan llegaron como texto.
[VOZ]
El escenario: una lista de seis clientes con su saldo vencido. Dos de esos saldos llegaron como texto, de un sistema externo: el de Marta, quinientos, y el de Juan, mil doscientos. En pantalla se ven iguales a los demás. Y el jefe pide:
{jefe}Márcame en rojo los clientes que deben más de mil. Esos son los que hay que llamar hoy.{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: 4 pruebas · números como texto · referencias en la fórmula · orden de las reglas · escalas de color. Verificado con el color real que muestra Excel.
[VOZ]
Las reglas: cuatro pruebas, cada una con un error que pasa en la vida real. Y no me guío por lo que creo que debería pasar: para cada celda, leí el color que Excel realmente muestra en pantalla.

## ESCENA 07 · Prueba 1: el texto que se pinta
[VISUAL] Regla "Valor de la celda mayor que 1000 → rojo". Marta "500" (texto) → ROJO ✗ · Juan "1200" (texto) → ROJO.
[VOZ]
Prueba uno. Creo la regla más sencilla: si el valor de la celda es mayor que mil, relleno rojo. Ana y Pedro se pintan, bien. Pero Marta, que debe quinientos, también aparece en rojo. ¿Por qué? Porque su saldo es texto, y en Excel, al comparar, cualquier texto se considera mayor que cualquier número. Para la regla, ese quinientos es más grande que mil.

## ESCENA 08 · El conteo que no cuadra
[VISUAL] Cuatro celdas rojas · CONTAR.SI(B2:B7;">1000") → 2 · SUMA(B2:B7) → 4.800 (sin Marta ni Juan).
[FORMULA] =CONTAR.SI(B2:B7;">1000")
[VOZ]
Y ahora mira el conteo. En pantalla hay cuatro celdas rojas. Pero contar si, mayor que mil, da dos. Y la suma de los saldos da cuatro mil ochocientos, porque ignora los dos textos. El color dice una cosa, las fórmulas dicen otra, y ninguna te avisa. La solución: convertir esos textos en números antes de aplicar cualquier regla.

## ESCENA 09 · Prueba 2: la fórmula sin el signo pesos
[VISUAL] Regla con fórmula =B2>1000 aplicada a A2:B7 → solo se pintan los nombres; los saldos no. Con =$B2>1000 → filas completas.
[FORMULA] =$B2>1000
[VOZ]
Prueba dos. Quiero pintar la fila completa, nombre y saldo. Para eso uso una regla con fórmula: B dos mayor que mil, aplicada a las dos columnas. Resultado: se pintan los nombres, pero los saldos no. ¿Qué pasó? Que para la columna del saldo, Excel movió la referencia una columna a la derecha, y empezó a revisar una columna vacía. La solución: fijar la columna con el signo pesos, pesos B dos. Con eso, la fila completa se pinta bien.

## ESCENA 10 · Prueba 3: el orden de las reglas
[VISUAL] Dos reglas: 1.ª ">500 amarillo", 2.ª ">1000 verde" → 1.500, 2.200 y 1.200 en amarillo ✗. Cambiar el orden → verde ✓.
[VOZ]
Prueba tres: el orden. Creo dos reglas: mayor que quinientos en amarillo, y mayor que mil en verde. Resultado: los saldos de mil quinientos y dos mil doscientos quedaron en amarillo, no en verde. Cuando dos reglas se cruzan, gana la que está más arriba en la lista. Al subir la regla de mayor que mil, todo quedó como debía. Se ve en inicio, formato condicional, administrar reglas.

## ESCENA 11 · Prueba 4: la escala engañosa
[VISUAL] Valores 120 · 150 · 180 · 210 · 240 · 9.000. Escala de 2 colores → los cinco primeros con el mismo color. Escala de 3 colores → se distinguen.
[VOZ]
Prueba cuatro: las escalas de color. Tengo cinco valores entre ciento veinte y doscientos cuarenta, y uno atípico de nueve mil. Con una escala de dos colores, los cinco valores normales quedaron exactamente del mismo color, porque la escala va del mínimo al máximo y el atípico se lleva todo el rango. Con una escala de tres colores, que usa la mediana en el medio, sí se distinguen. El color depende de cómo lo configures.

## ESCENA 12 · Lo que el color no puede hacer
[VISUAL] Lista: no hay función para sumar por color · el color no viaja a un CSV · un lector de pantalla no lo lee igual · al imprimir en blanco y negro se pierde.
[VOZ]
Y hay cosas que el color, sencillamente, no puede hacer. No existe una función de Excel para sumar o contar por color. Si exportas a un archivo de texto, el color desaparece. Si imprimes en blanco y negro, también. Y una persona que no distingue el rojo del verde puede no ver la diferencia.

## ESCENA 13 · Resultado
[VISUAL] Marcador: 4 pruebas · 4 errores silenciosos · 4 soluciones. Criterios: tiempo, precisión, errores, calidad.
[VOZ]
El resultado. Tiempo: crear una regla toma segundos. Precisión: en las cuatro pruebas encontré un caso en que el color no decía la verdad. Errores: ninguno de los cuatro mostró un aviso; todos parecían correctos. Calidad: el formato condicional es una gran herramienta para ver, pero no para decidir solo con él.

## ESCENA 14 · Solución 1: el dato primero
[VISUAL] Columna "Estado" con =SI(B2>1000;"Llamar";"Al día"). Regla de color basada en la columna Estado.
[FORMULA] =SI(B2>1000;"Llamar";"Al día")
[VOZ]
¿Cómo usarlo bien? Solución uno: el dato primero, el color después. Crea una columna que diga el estado con palabras, por ejemplo, con si: si el saldo es mayor que mil, llamar; si no, al día. Esa columna se puede filtrar, contar y sumar. Y el color solo acompaña lo que ya dice el texto. Pero ojo, que también lo probé: con el saldo de Marta todavía como texto, esta fórmula también dice llamar. Por eso, el primer paso siempre es convertir esos textos en números.

## ESCENA 15 · Solución 2: más que color
[VISUAL] Conjunto de íconos (✓ ! ✗) + texto. Paleta azul y naranja en lugar de rojo y verde.
[VOZ]
Solución dos: no dependas solo del color. Usa los conjuntos de íconos, que agregan una forma distinta a cada nivel, o acompaña el color con texto. Y si usas colores, prueba con azul y naranja en lugar de rojo y verde: son más fáciles de distinguir para más personas.

## ESCENA 16 · Solución 3: revisar las reglas
[VISUAL] Administrar reglas: orden · "Se aplica a" · fórmulas con $. Lista de chequeo.
[VOZ]
Solución tres: revisa tus reglas como revisas tus fórmulas. En administrar reglas mira tres cosas: el orden, el rango donde se aplica cada una, y que las fórmulas tengan el signo pesos donde corresponde. Y antes de aplicar reglas, asegúrate de que tus números sean números.

## ESCENA 17 · Comprobar si son números
[VISUAL] =ESNUMERO(B4) → FALSO. Triángulo verde de advertencia en la esquina. Convertir en número.
[FORMULA] =ESNUMERO(B4)
[VOZ]
¿Cómo sabes si un número es texto? Hay tres pistas. Suele estar alineado a la izquierda. Puede tener un triangulito verde en la esquina, que al hacer clic te ofrece convertir en número. Y la fórmula es número te responde verdadero o falso. Con el saldo de Marta, dijo falso.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
En los tableros que diseño, cada color tiene al lado una palabra o un ícono. Así el informe se entiende igual en pantalla, impreso, o para alguien que no distingue los colores.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (formato condicional para ver rápido, columna de estado, íconos) vs Deja de hacerlo (decidir solo por el color · reglas sin revisar).
[VOZ]
El veredicto: sí puedes usar el formato condicional, pero no confíes solo en él. Lo que sigue valiendo: usarlo para ver rápido, con una columna de estado detrás y con íconos o texto. Lo que deberías dejar de hacer: tomar decisiones solo por el color, y dejar reglas sin revisar durante meses.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": abre Administrar reglas en un archivo de tu trabajo y revisa orden, rango y signos pesos.
[VOZ]
Te dejo un reto. Abre un archivo de tu trabajo que tenga colores automáticos, entra a administrar reglas y revisa las tres cosas: el orden, el rango y los signos pesos. Y cuenta cuántas reglas encontraste que ya nadie recordaba.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Tus informes dependen del color?".
[VOZ]
Cuéntame en los comentarios: ¿en tu trabajo hay informes que solo se entienden por los colores? ¿Alguna vez un color te hizo tomar una mala decisión?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de formato condicional que explican este tema con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "Cómo impedir que alguien escriba datos incorrectos".
[VOZ]
En el próximo video te muestro cómo impedir que alguien escriba datos incorrectos en Excel, y la forma en que casi todos se saltan esa protección. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
