---
canal: edwin-o
tipo: experimento
tema: Excel no es una base de datos: cuándo dar el salto a SQL o Power BI. Prueba con 1,1 millones de filas
slug: excel-no-es-base-datos
serie: Excel sin filtros (29)
programa: Excel para Microsoft 365 en español + SQLite (base de datos gratuita)
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: ¿Por qué las empresas siguen haciendo a mano lo que debería estar automatizado?
voces: principal = Edwin · {noticiero} = JC (el caso de Public Health England) · {jefe} = Jaider (el jefe del archivo gigante)
---

<!-- Pruebas reales: codigo/resultados_com.txt (Excel 365 por COM y SQLite con Python) · Caso: The Register, BBC y comunicado de PHE (oct 2020) -->

## ESCENA 01 · Provocación
[VISUAL] Archivo CSV de 1.100.000 ventas → Excel abre 1.048.576 filas. Contador: 51.425 ventas por fuera. Título "¿DÓNDE ESTÁN?".
[VOZ]
[curious] Abrí en Excel un archivo con un millón cien mil ventas. Excel lo abrió, se veía normal… y cincuenta y un mil cuatrocientas veinticinco ventas se quedaron por fuera. Hoy te muestro, con pruebas, por qué Excel no es una base de datos, y cuándo es hora de dar el salto.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Excel vs base de datos".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a mostrar una base de datos gratuita que cargó todo el archivo en seis segundos.

## ESCENA 03 · Contexto: el caso
[VISUAL] Foto de un laboratorio. Titular estilo noticiero: "Inglaterra · octubre de 2020 · 15.841 casos sin reportar".
[VOZ]
{noticiero}Octubre de dos mil veinte. Salud Pública de Inglaterra informa que quince mil ochocientos cuarenta y un casos positivos de covid, registrados entre el veinticinco de septiembre y el dos de octubre, no se incluyeron en los reportes diarios. La causa: los datos se pasaban por archivos de Excel en un formato antiguo, con un límite de unas sesenta y cinco mil filas.{/noticiero}
Y lo que más me llama la atención: el problema no fue un error de fórmula. Fue usar Excel para algo que le quedaba grande.

## ESCENA 04 · Por qué importa
[VISUAL] Íconos: un archivo que crece cada mes · varias personas escribiendo · copias "final_v3". Píldora "Funciona… hasta que no".
[VOZ]
¿Por qué importa? Porque muchos procesos empiezan en Excel y van creciendo: cada mes más filas, más personas escribiendo en el mismo archivo, más copias con nombres como final versión tres. Funciona, hasta que un día deja de funcionar, y casi nunca avisa.

## ESCENA 05 · El escenario
[VISUAL] Archivo ventas_1100000.csv (Venta · Zona · Monto). El jefe frente a un archivo que tarda en abrir.
[VOZ]
El escenario: el registro de ventas de una empresa, exportado a un archivo de un millón cien mil filas, con venta, zona y monto. Y el jefe dice:
{jefe}Ábrelo en Excel y dime cuánto vendimos por zona. Como siempre.{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: abrir 1,1 millones de filas en Excel · guardar en el formato antiguo .xls · hacer lo mismo en una base de datos gratuita.
[VOZ]
Las reglas: tres pruebas. Uno: abrir el archivo completo en Excel. Dos: guardar setenta mil ventas en el formato antiguo de Excel, el punto x l s, como en el caso de Inglaterra. Y tres: hacer lo mismo en una base de datos gratuita, SQLite, y comparar.

## ESCENA 07 · Prueba 1: el límite de filas
[VISUAL] Excel: última fila 1.048.576. Faltan 51.425 ventas (de 1.100.000). Tiempo para abrir: 188 s.
[VOZ]
Prueba uno. Cada hoja de Excel tiene un límite: un millón cuarenta y ocho mil quinientas setenta y seis filas. Abrí el archivo, y Excel cargó exactamente hasta ese límite. Las cincuenta y un mil cuatrocientas veinticinco ventas restantes no estaban. Y si hubiera sumado las ventas por zona, el total habría salido incompleto. Además, tardó más de tres minutos en abrir.

## ESCENA 08 · Prueba 2: el formato antiguo
[VISUAL] Guardar 70.000 ventas como "Libro de Excel 97-2003 (.xls)" → al abrir: 65.535 ventas. Se perdieron 4.465.
[VOZ]
Prueba dos. Guardé setenta mil ventas en el formato antiguo, el que se llama libro de Excel noventa y siete a dos mil tres. Volví a abrir el archivo, y solo había sesenta y cinco mil quinientas treinta y cinco ventas. Cuatro mil cuatrocientas sesenta y cinco desaparecieron. Ese formato tiene un límite de sesenta y cinco mil quinientas treinta y seis filas, contando el encabezado. Es el mismo tipo de límite del caso de Inglaterra.

## ESCENA 09 · Prueba 3: una base de datos
[VISUAL] SQLite: 1.100.000 ventas cargadas en 6,2 s · consulta por zona en 1,1 s → Centro 366.666 · Norte 366.667 · Sur 366.667.
[VOZ]
Prueba tres. Cargué el mismo archivo en SQLite, una base de datos gratuita que viene incluida en muchos programas. Seis segundos para cargar el millón cien mil ventas, sin perder ninguna. Y la consulta del jefe, ventas por zona, tardó un segundo. Todas las filas, todas las zonas.

## ESCENA 10 · Lo que una base de datos sí hace
[VISUAL] Intento de insertar otra vez la venta V-0000001 → "UNIQUE constraint failed" (rechazado). En Excel: entra sin aviso.
[VOZ]
Y hay algo que una base de datos hace y Excel no. Le dije que el código de venta era una clave única, e intenté agregar otra vez la misma venta. La base de datos la rechazó con un mensaje de error. En Excel, esa venta repetida habría entrado sin aviso, y habría inflado el total.

## ESCENA 11 · Excel no es el problema
[VISUAL] Comparar: Excel (analizar, explorar, calcular, presentar) vs Base de datos (guardar, proteger, muchos usuarios, millones de filas).
[VOZ]
Ojo: esto no significa que Excel sea malo. Significa que cada herramienta tiene su trabajo. Excel es excelente para analizar, explorar, calcular y presentar. Una base de datos es mejor para guardar mucha información, protegerla de duplicados y errores, y permitir que muchas personas escriban al mismo tiempo sin dañarla.

## ESCENA 12 · Resultado
[VISUAL] Tarjetas: Excel: 51.425 ventas fuera · .xls: 4.465 perdidas · SQLite: 1.100.000 en 6 s · duplicado: rechazado.
[VOZ]
El resultado. Tiempo: Excel tardó más de tres minutos en abrir el archivo; SQLite, seis segundos en cargarlo. Precisión: Excel dejó por fuera cincuenta y un mil ventas, y el formato antiguo perdió más de cuatro mil. Errores: la base de datos rechazó un duplicado que Excel habría aceptado. Calidad: para este volumen, Excel ya no era la herramienta correcta.

## ESCENA 13 · Señal 1: el tamaño
[VISUAL] Lista de señales: cientos de miles de filas · archivos que tardan minutos · Excel "no responde".
[VOZ]
Entonces, ¿cuándo dar el salto? Te dejo cinco señales. La primera: el tamaño. Si tus datos se acercan a cientos de miles de filas, si el archivo tarda minutos en abrir o Excel se queda sin responder, es hora de buscar otra forma de guardarlos.

## ESCENA 14 · Señales 2 a 5
[VISUAL] Lista: varias personas escribiendo a la vez · necesitas historial y control de cambios · los datos alimentan otros sistemas · copias que no coinciden.
[VOZ]
Las otras señales. Dos: varias personas tienen que escribir al mismo tiempo. Tres: necesitas saber quién cambió qué y cuándo. Cuatro: los datos alimentan otros sistemas o informes automáticos. Y cinco: hay varias copias del archivo y ya no sabes cuál es la buena.

## ESCENA 15 · El paso intermedio: Power Query y el modelo de datos
[VISUAL] Power Query › Cargar en › Solo conexión + Agregar al modelo de datos → tabla dinámica sobre millones de filas.
[VOZ]
¿Y si todavía no estás listo para una base de datos? Hay un paso intermedio dentro del mismo Excel: Power Query con el modelo de datos. En lugar de cargar los datos en una hoja, los cargas solo como conexión y los agregas al modelo de datos. Así puedes hacer tablas dinámicas sobre millones de filas, sin el límite de la hoja.

## ESCENA 16 · ¿SQL o Power BI?
[VISUAL] Comparar: SQL / base de datos (guardar y consultar) vs Power BI (analizar y presentar tableros con muchos datos). Gratis para empezar: SQLite · Power BI Desktop.
[VOZ]
¿Y qué aprender, SQL o Power BI? No compiten: hacen cosas distintas. SQL sirve para guardar y consultar los datos en una base de datos. Power BI sirve para analizarlos y presentarlos en tableros, incluso con millones de filas. Y para empezar sin pagar, SQLite es gratuita, y Power BI Desktop también.

## ESCENA 17 · Lo que se lleva de Excel
[VISUAL] Lista: Power Query (también está en Power BI) · tablas dinámicas → visualizaciones · pensar en tablas (una fila, un registro).
[VOZ]
Y lo mejor: casi nada de lo que aprendiste en Excel se pierde. Power Query es el mismo en Power BI. La lógica de las tablas dinámicas es la misma de los tableros. Y la regla más importante, una fila por registro y una columna por dato, es exactamente lo que necesita una base de datos. Y tus archivos de Excel no se pierden: Power BI y las bases de datos pueden leerlos directamente, así que el salto se puede dar paso a paso.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Cuando un cliente me pide arreglar un Excel que ya no abre, a veces la mejor solución no es arreglarlo, sino ayudarle a pasar los datos a una base de datos y dejar Excel para el análisis.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (Excel para analizar, Power Query y modelo de datos, pensar en tablas) vs Deja de hacerlo (usar una hoja como base de datos gigante · guardar en .xls).
[VOZ]
El veredicto: Excel no es una base de datos, y no tiene por qué serlo. Lo que sigue valiendo: Excel para analizar, Power Query y el modelo de datos para volúmenes grandes, y pensar siempre en tablas. Lo que deberías dejar de hacer: usar una hoja como base de datos gigante, y guardar en el formato antiguo punto x l s.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": revisa tu archivo más grande: ¿cuántas filas tiene? ¿cuántas personas lo editan? ¿cuántas copias hay?
[VOZ]
Te dejo un reto. Revisa el archivo más grande de tu trabajo y responde tres preguntas: cuántas filas tiene, cuántas personas lo editan y cuántas copias existen. Si alguna respuesta te asusta, ya sabes qué hacer.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Cuántas filas tiene tu archivo más grande?".
[VOZ]
Cuéntame en los comentarios: ¿cuántas filas tiene el archivo de Excel más grande que manejas? ¿Y ya te pasó que Excel no pudo con él?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de Power Query y del modelo de datos, con pantallas reales de Excel, que explican estos temas con mayor profundidad. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "Procesos que deberían estar automatizados".
[VOZ]
En el próximo video te muestro por qué las empresas siguen haciendo a mano lo que debería estar automatizado, y cuánto cuesta. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
