---
canal: edwin-o
tipo: experimento
tema: Nunca combines celdas en Excel antes de conocer este problema
slug: no-combines-celdas
serie: Excel sin filtros (10)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: ¿Las tablas dinámicas siguen siendo necesarias en 2027?
voces: principal = Edwin · {jefe} = Jaider (el jefe que pide el informe)
---

<!-- Pruebas reales en Excel 365 (COM): codigo/resultados_com.txt -->

## ESCENA 01 · Provocación
[VISUAL] Tabla con la zona "Norte" combinada en tres filas, centrada y bonita. Título "¡NO COMBINES CELDAS!".
[VOZ]
[curious] Combinar celdas es de las primeras cosas que aprendemos en Excel. Seleccionas, combinas y centras, y la tabla se ve ordenada y profesional. Hasta que necesitas ordenar, filtrar o sumar. Hoy te muestro, con pruebas, qué se rompe cuando combinas celdas, y la alternativa que se ve igual sin romper nada.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Lo bonito que rompe todo".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a enseñar a deshacer en segundos una tabla llena de celdas combinadas.

## ESCENA 03 · Contexto
[VISUAL] Tarjeta con la recomendación de Microsoft: "Evita las celdas combinadas" (accesibilidad). Ícono del Comprobador de accesibilidad.
[VOZ]
No es solo una opinión mía. La propia Microsoft, en su guía de accesibilidad para Excel, recomienda evitar las celdas combinadas en las tablas. ¿La razón? Los lectores de pantalla que usan las personas con discapacidad visual cuentan las celdas para ubicarse, y una celda combinada los confunde. Excel incluso tiene un comprobador de accesibilidad que las marca como un problema.

## ESCENA 04 · Por qué importa ahora
[VISUAL] Íconos: Tablas dinámicas · Power Query · IA. Píldora "Todas necesitan una fila = un registro".
[VOZ]
Y en dos mil veintisiete hay una razón más. Las tablas dinámicas, Power Query y la inteligencia artificial necesitan datos donde cada fila sea un registro completo. Una celda combinada rompe esa regla, porque el dato queda escrito en una sola fila y las demás quedan vacías.

## ESCENA 05 · El escenario
[VISUAL] Tabla: Zona (Norte combinada A2:A4, Sur combinada A5:A7) · Vendedor · Ventas.
[VOZ]
El escenario: un informe de ventas por zona. En la zona Norte venden Ana, Luis y Marta. En la zona Sur, Pedro, Sofía y Juan. Para que se vea bonito, alguien combinó las tres celdas de cada zona. Y el jefe pregunta:
{jefe}¿Cuánto vendió la zona Norte? Y ordénamelo de mayor a menor, por favor.{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: mismos datos · dos versiones (combinada y sin combinar) · tres pruebas: sumar, ordenar y filtrar.
[VOZ]
Las reglas del experimento: los mismos datos en dos versiones, una con celdas combinadas y otra sin combinar. Y tres pruebas que cualquiera hace en su trabajo: sumar por zona, ordenar y filtrar.

## ESCENA 07 · Prueba 1: sumar
[VISUAL] Hoja: =SUMAR.SI(A2:A7;"Norte";C2:C7) → 300 (combinada) vs 900 (sin combinar).
[FORMULA] =SUMAR.SI(A2:A7;"Norte";C2:C7)
[VOZ]
Prueba uno: sumar. Con la tabla sin combinar, sumar punto si de la zona Norte da novecientos: trescientos de Ana, cuatrocientos cincuenta de Luis y ciento cincuenta de Marta. Con las celdas combinadas, la misma fórmula da trescientos. Solo cuenta la venta de Ana.

## ESCENA 08 · Por qué pasa
[VISUAL] Zoom a la celda combinada: A2 = "Norte", A3 = vacía, A4 = vacía.
[VOZ]
¿Por qué? Porque una celda combinada guarda el texto solo en la primera celda. A dos dice Norte, pero A tres y A cuatro están vacías, aunque en pantalla parezca que todo dice Norte. Para Excel, las ventas de Luis y Marta no tienen zona. Y lo peor: no aparece ningún error.

## ESCENA 09 · Prueba 2: ordenar
[VISUAL] Clic en Ordenar de mayor a menor → mensaje de Excel: "Para ello, es necesario que todas las celdas combinadas tengan el mismo tamaño".
[VOZ]
Prueba dos: ordenar por ventas de mayor a menor. Con las celdas combinadas, Excel se niega y muestra este mensaje: para ello, es necesario que todas las celdas combinadas tengan el mismo tamaño. No puedes ordenar tu propio informe.

## ESCENA 10 · Prueba 3: filtrar
[VISUAL] Filtro Zona = Norte → solo aparece la fila de Ana. Luis y Marta desaparecen.
[VOZ]
Prueba tres: filtrar. Activo el filtro y elijo la zona Norte. Excel muestra una sola fila: la de Ana. Luis y Marta desaparecen, porque sus celdas de zona están vacías. Si alguien revisa este filtro con prisa, va a creer que Norte tiene un solo vendedor.

## ESCENA 11 · Prueba extra: la tabla dinámica
[VISUAL] Tabla dinámica con los datos combinados: Norte 300 · Sur 500 · (en blanco) 1.150 · Total 1.950.
[VOZ]
Hice una prueba extra, porque muchos piensan que una tabla dinámica lo arregla todo. Con los mismos datos combinados, la tabla dinámica mostró Norte, trescientos. Sur, quinientos. Y una tercera zona llamada en blanco, con mil ciento cincuenta. El total general sí da mil novecientos cincuenta, así que el informe parece cuadrar. Pero cuatro de las seis ventas quedaron en una zona que no existe.

## ESCENA 12 · Y hay más
[VISUAL] Lista: CONTAR.SI cuenta 1 en vez de 3 · pegar sobre parte de una combinada muestra un error · hay que descombinar para editar.
[VOZ]
Y los problemas siguen. Contar punto si de la zona Norte da uno, cuando son tres vendedores. Y si intentas pegar dos datos sobre una parte de la celda combinada, Excel muestra un error: el área de copiar y el área de pegado no tienen el mismo tamaño. Cada tarea sencilla se vuelve una pelea con el archivo.

## ESCENA 13 · Resultado
[VISUAL] Marcador: Combinadas 0 de 3 · Sin combinar 3 de 3. Criterios: tiempo, precisión, errores, calidad.
[VOZ]
El resultado: con celdas combinadas, cero de tres pruebas superadas. La suma da un número equivocado sin avisar, el orden se bloquea y el filtro esconde datos. Y la tabla dinámica inventa una zona en blanco. Sin combinar, las tres pruebas salen bien al primer intento. Y la diferencia visual entre las dos tablas es mínima.

## ESCENA 14 · La alternativa: centrar en la selección
[VISUAL] Formato de celdas › Alineación › Horizontal: Centrar en la selección. El título se ve centrado, pero cada celda sigue siendo independiente.
[VOZ]
Entonces, ¿cómo logro que se vea bonito? Con centrar en la selección. Seleccionas las celdas, abres formato de celdas, vas a alineación, y en horizontal eliges centrar en la selección. El texto se ve centrado sobre varias columnas, exactamente igual que combinado, pero cada celda sigue siendo independiente. Ideal para los títulos. Un atajo: control uno abre formato de celdas directamente. Y si ya tenías un título combinado, primero lo descombinas y después aplicas centrar en la selección.

## ESCENA 15 · Y para las filas: repetir el dato
[VISUAL] Columna Zona con "Norte" en cada fila. Opcional: formato condicional para ocultar repetidos visualmente.
[VOZ]
¿Y para las zonas, que van en filas? La regla es escribir la zona en cada fila. Norte, Norte, Norte. Se ve repetido, sí, pero es lo correcto. Si te molesta visualmente, puedes usar una tabla dinámica para el informe impreso, que agrupa las zonas sin romper los datos.

## ESCENA 16 · El truco: descombinar en segundos
[VISUAL] Pasos: seleccionar · Combinar y centrar (desactivar) · Ir a especial › Celdas en blanco · escribir =A2 · Ctrl+Enter · pegar como valores.
[VOZ]
Y el truco que te prometí, para cuando recibes una tabla llena de combinadas. Selecciona la columna y desactiva combinar y centrar. Las celdas quedan vacías. Ahora ve a buscar y seleccionar, ir a especial, y elige celdas en blanco. Escribe igual y la celda de arriba, por ejemplo A dos, y presiona control Enter. Todas las vacías se llenan con la zona de arriba. Al final, copia y pega como valores. Listo: sumar punto si vuelve a dar novecientos.

## ESCENA 17 · ¿Cuándo sí se puede combinar?
[VISUAL] Dos columnas: Sí (título de un formulario impreso, encabezado de una factura) · No (cualquier tabla de datos).
[VOZ]
Entonces, ¿nunca se puede combinar? Sí se puede, en lugares donde nadie va a calcular. El título de un formulario que se imprime, el encabezado de una factura o una portada. La pregunta que debes hacerte es una sola: ¿alguien va a sumar, ordenar o filtrar estas celdas? Si la respuesta es sí, no las combines.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Cuando me llega un archivo para revisar, lo primero que busco son celdas combinadas en los datos. Casi siempre explican por qué una suma o un filtro no cuadran.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (centrar en la selección para títulos, un dato por fila) vs Deja de hacerlo (combinar celdas dentro de los datos).
[VOZ]
El veredicto: combinar celdas no es un pecado en todas partes. En un título o en un formulario impreso, no hace daño. Pero dentro de los datos, nunca. Lo que sigue valiendo: un dato en cada fila, y centrar en la selección para que se vea bien. Lo que deberías dejar de hacer: combinar celdas en cualquier tabla que alguien vaya a sumar, ordenar o filtrar.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": tabla con 3 zonas combinadas → descombinar y rellenar en menos de un minuto.
[VOZ]
Te dejo un reto para practicar. Busca un archivo con celdas combinadas en una columna de datos, o crea uno con tres zonas. Descombínalo y rellena las celdas vacías con el truco de ir a especial, en menos de un minuto. Después prueba de nuevo la suma, el orden y el filtro. Vas a ver la diferencia de inmediato.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Combinas celdas? ¿Dónde?".
[VOZ]
Cuéntame en los comentarios: ¿tienes en tu trabajo algún archivo lleno de celdas combinadas? ¿Y quién se atreve a descombinarlo?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de tablas, filtros y tablas dinámicas que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "¿Las tablas dinámicas siguen siendo necesarias?".
[VOZ]
En el próximo video pongo a prueba a las tablas dinámicas contra las fórmulas nuevas de Excel. ¿Siguen siendo necesarias? Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
