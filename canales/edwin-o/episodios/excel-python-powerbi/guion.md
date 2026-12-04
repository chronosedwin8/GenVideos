---
canal: edwin-o
tipo: experimento
tema: ¿Excel, Python o Power BI? El mismo reto en las tres y cuál aprender primero
slug: excel-python-powerbi
serie: Excel sin filtros (7)
programa: Excel para Microsoft 365 en español · Python 3.14 + pandas · Power BI (según documentación oficial; no se ejecutó)
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: El error de Excel que puede hacerte perder mucho dinero
voces: principal = Edwin · {jefe} = Jaider (el gerente que pide el informe)
---

<!-- Resultados reales en codigo/resultados.md: Excel por COM (probar_excel.py) y pandas (analisis.py). Power BI no está instalado:
     se muestra como «así se haría», con la etiqueta «Según la documentación oficial». -->

## ESCENA 01 · Provocación
[VISUAL] Tres logos en un ring: Excel · Python · Power BI. Título "¿CUÁL PRIMERO?".
[VOZ]
[curious] Si quieres trabajar con datos, seguro te has preguntado qué aprender primero: Excel, Python o Power BI. Y en internet cada quien defiende la suya. Así que hoy no voy a opinar. Le voy a dar el mismo reto a las tres, y vamos a ver qué hace bien cada una.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Mismo reto, tres herramientas".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Quédate hasta el final, porque la respuesta no es la que dicen la mayoría de los cursos, y te voy a dar una ruta concreta según lo que quieras hacer.

## ESCENA 03 · Contexto
[VISUAL] Cronología: Power Query en Excel y Power BI · sep 2024 Python dentro de Excel (disponible para empresas) · 2026 la IA escribe código y fórmulas.
[VOZ]
¿Por qué esta pregunta cambió? Porque las tres herramientas se están mezclando. Power Query, el motor para limpiar datos, vive dentro de Excel y dentro de Power BI. Desde septiembre de dos mil veinticuatro, Python funciona dentro de Excel para las cuentas empresariales de Microsoft trescientos sesenta y cinco. Y en dos mil veintiséis, la inteligencia artificial escribe fórmulas y código por ti. Ya no se trata de elegir un bando.

## ESCENA 04 · Qué es cada una
[VISUAL] Tres tarjetas con íconos: Excel (hoja de cálculo para todos) · Python (lenguaje de programación) · Power BI (tableros interactivos para compartir).
[VOZ]
En una frase cada una. Excel es la hoja de cálculo que casi todas las empresas ya tienen. Python es un lenguaje de programación, gratuito, muy usado en análisis y automatización. Y Power BI es la herramienta de Microsoft para crear tableros interactivos y compartirlos con otras personas.

## ESCENA 05 · El escenario
[VISUAL] Tres archivos: ventas_centro.csv · ventas_norte.csv · ventas_sur.csv (40 filas cada uno). Mensaje del gerente.
[VOZ]
El reto: una cadena con tres sucursales, cada una con su propio archivo de ventas del primer trimestre. Y llega el pedido:
{jefe}Necesito el total por producto y por mes de las tres sucursales juntas. Y el mes que viene, lo mismo.{/jefe}
Fíjate en la segunda parte. No es un informe. Es un informe que se repite.

## ESCENA 06 · Las reglas
[VISUAL] Lista: mismos datos · mismo resultado esperado · qué pasa el mes siguiente · qué tan fácil es compartirlo.
[VOZ]
Las reglas: los mismos datos, el mismo resultado esperado, y cuatro criterios. Cuánto cuesta prepararlo, cuánto cuesta repetirlo el mes siguiente, qué tan fácil es compartirlo, y cuánto hay que aprender. Excel y Python los probé de verdad. Power BI no lo tengo instalado en este equipo, así que te mostraré cómo se haría según la documentación oficial de Microsoft.

## ESCENA 07 · Excel: una sola fórmula
[VISUAL] Hoja Resumen: =LET(d;APILARV(Centro:Sur!A2:D41);PIVOTARPOR(INDICE(d;;2);MES(INDICE(d;;1));INDICE(d;;3)*INDICE(d;;4);SUMA)).
[FORMULA] =LET(d;APILARV(Centro:Sur!A2:D41);PIVOTARPOR(INDICE(d;;2);MES(INDICE(d;;1));INDICE(d;;3)*INDICE(d;;4);SUMA))
[VOZ]
Primero, Excel. Pegué cada sucursal en su propia hoja, y con una sola fórmula resolví todo. Let guarda los datos de las tres hojas, apilados con apilar v. Y pivotar por arma la tabla: productos en las filas, meses en las columnas, y cantidad por precio como valor.

## ESCENA 08 · Excel: el resultado
[VISUAL] Matriz resultante: Café 1.224 · 1.980 · 1.332 · total 4.536 … Total general 14.813,5.
[VOZ]
El resultado: café, mil doscientos veinticuatro en enero, mil novecientos ochenta en febrero y mil trescientos treinta y dos en marzo. Chocolate fue el producto que más vendió, con cinco mil setecientos noventa y seis. Y el total de las tres sucursales: catorce mil ochocientos trece coma cinco.

## ESCENA 09 · Excel: el punto débil
[VISUAL] Píldora "El mes que viene: pegar datos + ampliar el rango". Alternativa: Datos › Obtener datos › Desde carpeta (Power Query).
[VOZ]
¿El punto débil? El mes que viene tengo que pegar los datos nuevos y ampliar el rango de la fórmula. Se puede evitar con Power Query, conectando Excel a la carpeta donde llegan los archivos. Pero eso ya es un paso más que aprender.

## ESCENA 10 · Python: doce líneas
[VISUAL] Código pandas (12 líneas) que lee ventas_*.csv, los une, calcula Total y Mes, y hace pivot_table. Terminal con el resultado.
[CODIGO] analisis.py
[VOZ]
Ahora, Python. Escribí un programa de doce líneas con pandas, la biblioteca más usada para datos. Lee todos los archivos que empiecen por ventas, los une, calcula el total y el mes, y arma la misma tabla. Lo ejecuté y dio exactamente los mismos números que Excel: café, mil doscientos veinticuatro, y el total, catorce mil ochocientos trece coma cinco.

## ESCENA 11 · Python: la ventaja y el costo
[VISUAL] Comparar: "El mes que viene: ejecutar otra vez, sin tocar nada" vs "Instalar Python · leer errores · nadie más lo puede editar si no sabe".
[VOZ]
La gran ventaja: el mes que viene, si llegan cuatro sucursales o cuarenta, ejecuto el mismo programa sin tocar nada. Pero tiene un costo. Hay que instalar Python, entender los mensajes de error, y si se lo paso a un compañero que no sabe programar, no lo va a poder ajustar.

## ESCENA 12 · Power BI: según la documentación
[VISUAL] Recreación con etiqueta "Según la documentación oficial (no se ejecutó)": Obtener datos › Carpeta · medida DAX Total = SUMX(Ventas; Ventas[Cantidad]*Ventas[Precio]) · matriz Producto × Mes · tablero.
[VOZ]
Y Power BI. Según la documentación de Microsoft, el camino sería: obtener datos desde la carpeta, con el mismo Power Query de Excel. Crear una medida que multiplique cantidad por precio. Y armar una matriz de productos por mes, más gráficos que el gerente puede filtrar con un clic.

## ESCENA 13 · Power BI: la ventaja y el costo
[VISUAL] Comparar: "Tablero interactivo, se actualiza con un clic" vs "Para compartirlo en la nube se necesita una licencia de pago".
[VOZ]
Su ventaja es la presentación: un tablero interactivo que se actualiza con un clic y se ve muy profesional. Power BI Desktop es gratuito, pero para publicar y compartir los tableros en la nube con tu equipo se necesita una licencia de pago. Y hay que aprender un lenguaje propio para las medidas, llamado DAX.

## ESCENA 14 · Resultado
[VISUAL] Tabla de 4 criterios × 3 herramientas: preparar · repetir · compartir · aprender.
[VOZ]
El resultado en los cuatro criterios. Preparar: Excel, una fórmula; Python, doce líneas; Power BI, varios pasos guiados. Repetir el mes siguiente: Python y Power BI ganan, porque se conectan a la carpeta. Compartir: Power BI gana para tableros, y Excel, para archivos que cualquiera abre. Y aprender: Excel es el más rápido, porque ya lo tienes y ya sabes lo básico.

## ESCENA 15 · El dato clave
[VISUAL] Diagrama: Power Query en el centro, conectado a Excel y a Power BI; Python dentro de Excel.
[VOZ]
Y el dato clave que casi nadie menciona: lo que aprendes en Excel no se pierde. Power Query es el mismo en Excel y en Power BI. Pensar en tablas, filas y columnas es lo mismo en pandas. Y Python ya funciona dentro de Excel. Aprender Excel bien es la mitad del camino hacia las otras dos. Fíjate en este experimento: la lógica fue idéntica en las tres herramientas. Juntar los datos, calcular el total y resumir por producto y mes. Lo que cambia es la forma de escribirlo. Si entiendes la lógica, cambiar de herramienta es mucho más fácil.

## ESCENA 16 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Lo que he visto en mis estudiantes: los que llegan a Python sabiendo bien Excel aprenden mucho más rápido, porque ya piensan en datos. Los que empiezan directo por Python se pelean con el código y con los datos al mismo tiempo.

## ESCENA 17 · Veredicto
[VISUAL] Ruta en 3 pasos: 1. Excel moderno (tablas, fórmulas dinámicas, Power Query) · 2a. Power BI si presentas a otros · 2b. Python si automatizas o vas hacia ciencia de datos.
[VOZ]
El veredicto: primero, Excel moderno. Tablas, fórmulas dinámicas y Power Query. Después, depende de tu trabajo. Si tu trabajo es presentar informes a otras personas, sigue con Power BI. Si tu trabajo es repetir procesos con muchos archivos, automatizar o ir hacia la ciencia de datos, sigue con Python. Y lo que deberías dejar de hacer: aprender las tres al mismo tiempo sin un problema real que resolver. Si eres estudiante o trabajas en una oficina, empieza por resolver con Excel los informes que ya haces cada semana. Cuando sientas que repites lo mismo cada mes, ese es el momento de dar el siguiente paso. El problema te dirá qué herramienta necesitas.

## ESCENA 18 · Y la IA
[VISUAL] Tarjeta: "La IA escribe el código, tú decides qué pedir y revisas el resultado".
[VOZ]
¿Y la inteligencia artificial? Te ayuda en las tres: escribe la fórmula, el código de Python o la medida de Power BI. Pero, como vimos en los videos anteriores de esta serie, alguien tiene que saber qué pedir y revisar el resultado. Y eso se aprende resolviendo problemas, no copiando respuestas.

## ESCENA 19 · Debate
[VISUAL] Píldora "💬 ¿Con cuál empezaste tú?".
[VOZ]
Cuéntame en los comentarios: ¿con cuál empezaste tú? ¿Y cuál te ha servido más en tu trabajo o en tus estudios?

## ESCENA 20 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de Power Query, de Python con Excel y de fórmulas dinámicas que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 21 · Cierre
[VISUAL] Cierre con próximo video: "El error de Excel que puede hacerte perder mucho dinero".
[VOZ]
En el próximo video te cuento los errores de Excel más caros de la historia, y cómo evitar que te pase a ti. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
