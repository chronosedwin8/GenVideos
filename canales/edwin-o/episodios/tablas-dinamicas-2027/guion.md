---
canal: edwin-o
tipo: experimento
tema: ¿Las tablas dinámicas siguen siendo necesarias en 2027? Tabla dinámica vs. AGRUPARPOR y PIVOTARPOR
slug: tablas-dinamicas-2027
serie: Excel sin filtros (11)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: Ocultar filas en Excel NO protege tus datos
voces: principal = Edwin · {jefe} = Jaider (el gerente que cambia un dato a última hora)
---

<!-- Pruebas reales en Excel 365 (COM): codigo/resultados_com.txt -->

## ESCENA 01 · Provocación
[VISUAL] Tabla dinámica que muestra "Norte 270" mientras el dato real ya cambió a 1.270. Título "¿ESTÁN OBSOLETAS?".
[VOZ]
[curious] Durante años, la tabla dinámica fue la herramienta estrella de Excel. Pero desde dos mil veinticuatro, Excel tiene fórmulas que hacen lo mismo y se actualizan solas. Entonces, ¿las tablas dinámicas siguen siendo necesarias? Las puse frente a frente, con los mismos datos, y una de ellas me mostró un número viejo como si fuera nuevo.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Tabla dinámica vs. fórmulas".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Quédate hasta el final, porque te voy a dar una regla muy clara para saber cuándo usar cada una.

## ESCENA 03 · Contexto
[VISUAL] Cronología: 1993 tablas dinámicas en Excel 5 · 2024 AGRUPARPOR y PIVOTARPOR disponibles para todos en Microsoft 365.
[VOZ]
Las tablas dinámicas llegaron a Excel en los años noventa, y desde entonces resumen millones de informes en todo el mundo. En septiembre de dos mil veinticuatro, Microsoft dejó disponibles para todos los usuarios de Microsoft trescientos sesenta y cinco dos funciones nuevas: agrupar por y pivotar por. Hacen resúmenes como una tabla dinámica, pero escritos como una fórmula.

## ESCENA 04 · Por qué importa
[VISUAL] Comparar: "Arrastrar campos" vs "Escribir una fórmula".
[VOZ]
¿Por qué importa esta discusión? Porque cambia la forma de trabajar. Una tabla dinámica se arma arrastrando campos con el mouse. Una fórmula se escribe una vez y vive en la celda. Las dos dan resúmenes, pero se comportan muy distinto cuando los datos cambian. Y ahí está la clave del experimento.

## ESCENA 05 · El escenario
[VISUAL] Tabla "TV": Zona, Producto, Monto con 6 ventas. Foto de una tienda.
[VOZ]
El escenario: una pequeña tabla de ventas por zona y producto, convertida en tabla de Excel con control T. Seis ventas, tres zonas y dos productos. Pocos datos, para que puedas comprobar cada número con calculadora.

## ESCENA 06 · Las reglas
[VISUAL] Lista: mismo resumen · dos herramientas · tres pruebas (resumir, cambiar un dato, cruzar dos campos).
[VOZ]
Las reglas: el mismo resumen hecho con las dos herramientas. Y tres pruebas: resumir las ventas por zona, cambiar un dato a última hora, y cruzar zonas con productos.

## ESCENA 07 · Prueba 1: resumir
[VISUAL] Lado a lado: tabla dinámica (Centro 70 · Norte 270 · Sur 280 · Total 620) y =AGRUPARPOR(TV[Zona];TV[Monto];SUMA) con los mismos números.
[FORMULA] =AGRUPARPOR(TV[Zona];TV[Monto];SUMA)
[VOZ]
Prueba uno: total por zona. Con la tabla dinámica: insertar, tabla dinámica, arrastro zona a las filas y monto a los valores. Con la fórmula: igual, agrupar por, la columna zona, la columna monto y la palabra suma. Los dos dan exactamente lo mismo: Centro, setenta. Norte, doscientos setenta. Sur, doscientos ochenta. Total, seiscientos veinte. Empate.

## ESCENA 08 · Prueba 2: el cambio de última hora
[VISUAL] Mensaje del gerente. En la tabla, la venta de Norte/Café cambia de 120 a 1.120.
[VOZ]
Prueba dos, la de la vida real. Cinco minutos antes de la reunión llega esto:
{jefe}Corrige la venta de café en Norte: no eran ciento veinte, eran mil ciento veinte.{/jefe}
Cambio el dato en la tabla. Y miro los dos resúmenes.

## ESCENA 09 · El resultado
[VISUAL] Tabla dinámica: Norte sigue en 270, total 620 (rojo). AGRUPARPOR: Norte 1.270, total 1.620 (verde).
[VOZ]
La fórmula se actualizó al instante: Norte, mil doscientos setenta, y el total, mil seiscientos veinte. La tabla dinámica siguió mostrando doscientos setenta y seiscientos veinte. No muestra ningún aviso. Para que cambie, alguien tiene que acordarse de presionar actualizar. Si no, el gerente llega a la reunión con el número viejo.

## ESCENA 10 · Actualizar
[VISUAL] Análisis de tabla dinámica › Actualizar (Alt+F5). Norte pasa a 1.270.
[VOZ]
Cuando presioné actualizar, la tabla dinámica mostró mil doscientos setenta. El problema no es que esté mal. Es que depende de que alguien recuerde actualizarla. Puedes configurarla para que se actualice al abrir el archivo: clic derecho en la tabla dinámica, opciones de tabla dinámica, pestaña datos, y marcas actualizar al abrir el archivo. Pero mientras lo tienes abierto, sigue congelada hasta que presiones actualizar, o el atajo alt efe cinco.

## ESCENA 11 · Prueba 3: cruzar dos campos
[VISUAL] =PIVOTARPOR(TV[Zona];TV[Producto];TV[Monto];SUMA) → matriz Zona × Producto con totales.
[FORMULA] =PIVOTARPOR(TV[Zona];TV[Producto];TV[Monto];SUMA)
[VOZ]
Prueba tres: zonas en las filas y productos en las columnas. La tabla dinámica lo hace arrastrando producto a columnas. La fórmula pivotar por lo hace en una línea: zona, producto, monto y suma. Norte vendió mil doscientos diez en café y sesenta en té. Los mismos números en las dos.

## ESCENA 12 · Lo que la tabla dinámica hace mejor
[VISUAL] Lista: segmentaciones y escala de tiempo · expandir y contraer · gráficos dinámicos · cero fórmulas · grandes volúmenes y modelos de datos.
[VOZ]
Pero ojo, la tabla dinámica no está muerta. Sigue haciendo cosas que las fórmulas no hacen igual. Las segmentaciones, esos botones para filtrar con un clic. Expandir y contraer niveles. Los gráficos dinámicos. Y algo muy importante: no hay que saber escribir ninguna fórmula. Para alguien que explora datos sin saber qué busca, sigue siendo la herramienta más amigable.

## ESCENA 13 · Lo que la fórmula hace mejor
[VISUAL] Lista: se actualiza sola · alimenta otras fórmulas · se puede combinar con FILTRAR, ORDENAR o LET · queda documentada en la celda.
[VOZ]
Y la fórmula gana en otras cosas. Se actualiza sola, como vimos. Su resultado puede alimentar otras fórmulas, por ejemplo un buscar equis o un gráfico. Se combina con filtrar, ordenar o let. Y cualquiera puede ver cómo se calculó, porque la fórmula está escrita en la celda.

## ESCENA 14 · Bonus: ordenar y quitar totales
[VISUAL] =AGRUPARPOR(TV[Zona];TV[Monto];SUMA;0;0;-2) → Norte 1.270 · Sur 280 · Centro 70, ordenado de mayor a menor, sin fila de total.
[FORMULA] =AGRUPARPOR(TV[Zona];TV[Monto];SUMA;0;0;-2)
[VOZ]
Un bonus que casi nadie conoce. Agrupar por tiene más argumentos opcionales. El cuarto dice si quieres encabezados. El quinto, si quieres la fila de total. Y el sexto ordena el resultado: menos dos significa ordenar por la segunda columna, de mayor a menor. Con cero, cero y menos dos, obtienes un ranking de zonas limpio, sin total, del que más vende al que menos. Y se reordena solo cada vez que cambian los datos.

## ESCENA 15 · ¿Y si mi Excel no la tiene?
[VISUAL] Tarjeta: "AGRUPARPOR y PIVOTARPOR: versiones recientes de Microsoft 365". Si no aparecen: tabla dinámica.
[VOZ]
¿Y si escribes agrupar por y tu Excel no la reconoce? Estas funciones solo existen en las versiones recientes de Microsoft trescientos sesenta y cinco. Si trabajas con una versión más antigua, o compartes el archivo con alguien que la tiene, la tabla dinámica sigue siendo tu mejor opción, porque funciona en todas las versiones.

## ESCENA 16 · Resultado
[VISUAL] Tabla de 4 criterios: Tiempo · Precisión · Errores · Calidad, Tabla dinámica vs AGRUPARPOR/PIVOTARPOR.
[VOZ]
El resultado en cuatro criterios. En tiempo de armado, empate: los dos se hacen en menos de un minuto. En precisión, empate: los mismos números. En errores, la tabla dinámica perdió: mostró un dato viejo sin avisar. Y en calidad, depende: la tabla dinámica es mejor para explorar e interactuar; la fórmula, para informes que deben estar siempre al día.

## ESCENA 17 · La regla
[VISUAL] Dos tarjetas: "Explorar y presentar → Tabla dinámica" · "Informe que se actualiza solo → AGRUPARPOR / PIVOTARPOR".
[VOZ]
Entonces, la regla que te prometí. Si vas a explorar datos, filtrar con botones o presentar un informe interactivo, usa tabla dinámica. Si necesitas un resumen que se actualice solo, o que alimente otros cálculos, usa agrupar por o pivotar por. Y si usas tabla dinámica, acostúmbrate a presionar actualizar antes de cualquier reunión.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Lo que veo en las oficinas: casi nadie recuerda actualizar sus tablas dinámicas. Por eso, en los informes que se revisan todos los días, prefiero las fórmulas. En los que se exploran una vez, la tabla dinámica.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (tablas dinámicas para explorar, Ctrl+T, saber actualizar) vs Deja de hacerlo (usar tablas dinámicas para informes diarios sin actualizar).
[VOZ]
El veredicto: las tablas dinámicas no están obsoletas, pero ya no son la única opción. Lo que sigue valiendo: saber armarlas, convertir tus datos en tabla y entender cuándo hay que actualizar. Lo que deberías dejar de hacer: usar tablas dinámicas para informes diarios esperando que se actualicen solas, porque no lo hacen.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": arma el mismo resumen con tabla dinámica y con AGRUPARPOR, cambia un dato y compara.
[VOZ]
Te dejo un reto. Toma cualquier tabla de ventas que tengas y arma el mismo resumen de las dos formas: una tabla dinámica y un agrupar por, uno al lado del otro. Después cambia un solo dato y mira cuál de los dos se entera primero. Es la mejor manera de entender la diferencia, y de no olvidarla nunca.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Tabla dinámica o fórmula?".
[VOZ]
Y tú, ¿qué usas más: tablas dinámicas o fórmulas como agrupar por? Cuéntame en los comentarios y por qué.

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de tablas dinámicas y de agrupar por que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "Ocultar filas NO protege tus datos".
[VOZ]
En el próximo video te muestro por qué ocultar filas en Excel no protege tus datos, y cómo protegerlos de verdad. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
