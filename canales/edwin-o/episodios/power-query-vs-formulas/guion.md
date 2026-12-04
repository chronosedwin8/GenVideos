---
canal: edwin-o
tipo: experimento
tema: Power Query vs fórmulas: ¿cuál te ahorra más tiempo? Prueba con tres meses de ventas y un archivo que llega distinto
slug: power-query-vs-formulas
serie: Excel sin filtros (19)
programa: Excel para Microsoft 365 en español (fórmulas y Power Query)
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: ¿Puedes confiar en los colores de Excel? El peligro del formato condicional
voces: principal = Edwin · {jefe} = Jaider (el jefe que pide el consolidado)
---

<!-- Pruebas reales en Excel 365 (COM): codigo/resultados_com.txt (fórmulas y consulta M ejecutada) -->

## ESCENA 01 · Provocación
[VISUAL] Dos totales iguales: 1.970 y 1.970 ✓. Luego el total del Café: 500 vs 770. Título "¿FÓRMULAS O POWER QUERY?".
[VOZ]
[curious] Uní tres meses de ventas con una fórmula moderna, y el total general dio perfecto. Pero el total del café estaba mal, y Excel no mostró ningún error. Hoy pongo frente a frente a las fórmulas y a Power Query, con un archivo que llega un poco distinto. Y te digo cuándo conviene cada uno.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Fórmulas vs Power Query".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a mostrar el único paso de Power Query que casi todo el mundo olvida.

## ESCENA 03 · Contexto
[VISUAL] Cronología: 2010 Power Query como complemento · 2016 integrado en Excel ("Obtener y transformar") · hoy APILARV y las matrices dinámicas.
[VOZ]
Un poco de historia. Power Query nació como un complemento gratuito para Excel dos mil diez, y desde Excel dos mil dieciséis viene integrado, en la pestaña datos, con el nombre obtener y transformar. Y en los últimos años, las fórmulas también crecieron: hoy existen funciones como apilar v, que unen varias tablas en una sola fórmula. Por eso la pregunta es válida: ¿todavía necesitas Power Query?

## ESCENA 04 · Por qué importa
[VISUAL] Íconos: un archivo por mes · consolidar · informe. Píldora "Lo que se repite cada mes, se automatiza".
[VOZ]
Esto importa porque es una de las tareas más comunes en una oficina: cada mes llega un archivo nuevo, y hay que unirlo con los anteriores para hacer el informe. Si lo haces mal una vez, el error se repite todos los meses.

## ESCENA 05 · El escenario
[VISUAL] Tres hojas: Ene, Feb (Fecha · Producto · Monto) y Mar con las columnas en otro orden (Producto · Fecha · Monto).
[VOZ]
El escenario: tres hojas de ventas, enero, febrero y marzo, con fecha, producto y monto. Tres ventas por mes. Pero marzo llegó de otro sistema, y sus columnas vienen en otro orden: primero el producto, después la fecha. Algo muy normal cuando la información viene de distintas personas. Y el jefe pide:
{jefe}Necesito el consolidado del trimestre y el total vendido de café.{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: mismos datos · camino 1: fórmulas (APILARV) · camino 2: Power Query · y al final llega abril.
[VOZ]
Las reglas: los mismos datos, dos caminos. Primero, con fórmulas. Después, con Power Query. Reviso el total general y el total del café, que debería dar setecientos setenta. Y al final hago la prueba más real de todas: llega el archivo de abril.

## ESCENA 07 · Camino 1: fórmulas
[VISUAL] =APILARV(Ene!A2:C4;Feb!A2:C4;Mar!A2:C4) → 9 filas.
[FORMULA] =APILARV(Ene!A2:C4;Feb!A2:C4;Mar!A2:C4)
[VOZ]
Camino uno: fórmulas. En una hoja de resumen escribo apilar v, y le doy los tres rangos, uno de cada mes. Enter. Aparecen las nueve ventas, una debajo de otra. Rápido y elegante. El total general, con suma, da mil novecientos setenta. Correcto. Y si cambio una venta de enero, el resultado cambia al instante.

## ESCENA 08 · El error escondido
[VISUAL] Filas de marzo en el resultado: "Té" en la columna Fecha, 45717 en la columna Producto. SUMAR.SI Café → 500 (real 770).
[FORMULA] =SUMAR.SI(B1:B9;"Café";C1:C9)
[VOZ]
Pero miremos las filas de marzo. En la columna de fecha dice té, café y pan. Y en la columna de producto aparecen números raros: son las fechas, vistas como números. Apilar v unió las tablas por posición, no por nombre de columna. Por eso, sumar si del café da quinientos, cuando el total real es setecientos setenta. Las ventas de café de marzo desaparecieron del cálculo. Y el total general seguía cuadrando, porque la columna de monto sí estaba en su lugar.

## ESCENA 09 · El arreglo con fórmulas
[VISUAL] =ELEGIRCOLS(Mar!A2:C4;2;1;3) reordena marzo → Fecha · Producto · Monto.
[FORMULA] =APILARV(Ene!A2:C4;Feb!A2:C4;ELEGIRCOLS(Mar!A2:C4;2;1;3))
[VOZ]
¿Se puede arreglar con fórmulas? Sí. Con elegir cols puedo reordenar las columnas de marzo: la dos, la uno y la tres. Lo probé y funciona. El problema es que primero tienes que darte cuenta del error. Y el próximo mes, si otro archivo llega distinto, la fórmula vuelve a equivocarse en silencio.

## ESCENA 10 · Camino 2: Power Query
[VISUAL] Editor de Power Query: Origen = Excel.CurrentWorkbook() · filtrar tablas "Mes_" · Combinar · Tipos. Resultado: 9 filas correctas.
[VOZ]
Camino dos: Power Query. Convertí cada mes en una tabla, con nombres que empiezan por mes guion bajo. Luego creé una consulta que toma todas las tablas cuyo nombre empieza así, las combina y les pone el tipo de dato a cada columna. La parte importante: Power Query combina por el nombre de la columna, no por su posición. Y cada paso queda guardado en la lista de pasos aplicados, a la derecha del editor.

## ESCENA 11 · El resultado de Power Query
[VISUAL] Tabla Combinado: marzo con Té, Café, Pan en Producto y fechas en Fecha. SUMAR.SI Café → 770 ✓ · SUMA → 1.970 ✓.
[VOZ]
El resultado: las nueve ventas, cada dato en su columna, aunque marzo venía en otro orden. El total del café da setecientos setenta, y el total general, mil novecientos setenta. Las dos cifras correctas, sin que yo tuviera que detectar el problema.

## ESCENA 12 · Llega abril
[VISUAL] Hoja nueva "Abr" con tabla Mes_Abr (2 ventas). APILARV: sigue con 9 filas. Power Query antes de Actualizar: 9 filas.
[VOZ]
Ahora la prueba más real: llega abril, con dos ventas. Lo convierto en tabla con el mismo tipo de nombre. La fórmula de apilar v sigue con nueve filas, porque solo conoce los tres rangos que le escribí. Hay que editarla a mano cada mes. ¿Y Power Query? También sigue con nueve filas. Y aquí está el paso que todo el mundo olvida.

## ESCENA 13 · El paso que todos olvidan
[VISUAL] Datos › Actualizar todo. Power Query: 11 filas · SUMA 2.510 ✓. Píldora "Power Query no se actualiza solo".
[VOZ]
Power Query no se actualiza solo. Hay que ir a la pestaña datos y presionar actualizar todo. Al hacerlo, la consulta encontró la tabla de abril por su nombre, y ahora muestra once filas, con un total de dos mil quinientos diez. No tuve que tocar la consulta: antes de actualizar, nueve filas; después, once. Pero si nadie presiona actualizar, el informe muestra los datos viejos, igual que una tabla dinámica.

## ESCENA 14 · Resultado
[VISUAL] Tabla: Fórmulas (rápidas, se recalculan solas, error silencioso con columnas en otro orden, hay que editarlas cada mes) vs Power Query (combina por nombre, abril sin editar, requiere Actualizar). Criterios: tiempo, precisión, errores, calidad.
[VOZ]
El resultado. Tiempo: para unir tres rangos una sola vez, la fórmula es más rápida de escribir. Para algo que se repite cada mes, Power Query gana, porque no hay que editarlo. Precisión: la fórmula falló en silencio con las columnas en otro orden; Power Query no. Errores: el riesgo de Power Query es olvidar actualizar. Calidad: Power Query deja cada paso registrado, y cualquiera puede revisarlo.

## ESCENA 15 · Cuándo usar fórmulas
[VISUAL] Lista: pocos datos · estructura que no cambia · resultado que debe recalcularse al instante · cálculos dentro del informe.
[VOZ]
Entonces, ¿cuándo usar fórmulas? Cuando son pocos datos, la estructura no cambia y necesitas que el resultado se recalcule al instante, mientras escribes. Por ejemplo, un resumen dentro del mismo libro, o un cálculo que depende de lo que el usuario escribe en una celda.

## ESCENA 16 · Cuándo usar Power Query
[VISUAL] Lista: archivos que llegan cada mes · columnas que cambian de orden · limpieza repetida · muchos datos. Tip: "Actualizar al abrir el archivo".
[VOZ]
¿Y cuándo Power Query? Cuando cada mes llegan archivos nuevos, cuando las columnas pueden venir en otro orden, cuando hay que limpiar los mismos errores una y otra vez, o cuando son muchos datos. Y un consejo para el paso olvidado: en las propiedades de la consulta puedes activar actualizar al abrir el archivo.

## ESCENA 17 · Lo mejor de los dos
[VISUAL] Flujo: Power Query prepara la tabla limpia → fórmulas (UNICOS, SUMAR.SI, AGRUPARPOR) hacen el informe.
[VOZ]
Y lo mejor: no tienes que elegir uno solo. Mi forma favorita es usar Power Query para traer y limpiar los datos, y encima de esa tabla limpia, usar fórmulas para el informe. Cada herramienta hace lo que mejor sabe hacer.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Mi regla personal es simple: si una tarea la voy a repetir más de tres veces, la paso a Power Query. Si es algo de una sola vez, una fórmula es suficiente.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (fórmulas para cálculos vivos, revisar totales parciales, Power Query para lo repetitivo) vs Deja de hacerlo (copiar y pegar meses a mano · unir por posición sin revisar).
[VOZ]
El veredicto: Power Query no reemplaza a las fórmulas, y las fórmulas no reemplazan a Power Query. Lo que sigue valiendo: revisar totales parciales, no solo el total general, y usar Power Query para lo que se repite. Lo que deberías dejar de hacer: copiar y pegar los meses a mano, y unir tablas por posición sin revisar que las columnas coincidan.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": tres tablas con una columna cambiada de lugar → unir con APILARV y con Power Query → comparar un total parcial.
[VOZ]
Te dejo un reto. Crea tres tablas pequeñas y cambia el orden de las columnas en una de ellas. Únelas con apilar v y con Power Query, y compara el total de un solo producto. Vas a ver la diferencia con tus propios ojos.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Fórmulas o Power Query?".
[VOZ]
Cuéntame en los comentarios: ¿tú eres más de fórmulas o de Power Query? ¿Y qué tarea repites cada mes que deberías automatizar?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de Power Query y de apilar v que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "¿Puedes confiar en los colores de Excel?".
[VOZ]
En el próximo video pongo a prueba el formato condicional: ¿puedes confiar en los colores de Excel? Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
