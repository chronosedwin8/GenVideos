---
canal: edwin-o
tipo: experimento
tema: Cómo impedir que alguien escriba información incorrecta en Excel: validación de datos puesta a prueba
slug: controla-los-datos
serie: Excel sin filtros (21)
programa: Excel para Microsoft 365 en español
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: Excel vs Google Sheets: ¿estás usando la herramienta equivocada?
voces: principal = Edwin · {noticiero} = JC (el caso Samsung Securities) · {jefe} = Jaider (el jefe que comparte la plantilla)
---

<!-- Pruebas reales en Excel 365 (COM): codigo/resultados_com.txt. Caso: Bloomberg (12 abr 2018), Korea Times, Business Standard. -->

## ESCENA 01 · Provocación
[VISUAL] Celda con lista desplegable Norte/Sur/Centro. Pegan "Nortee" → entra. Título "¿TU VALIDACIÓN FUNCIONA?".
[VOZ]
[curious] Pusiste una lista desplegable para que nadie escriba mal la zona. Perfecto. Pero alguien copia y pega, y el dato equivocado entra igual. Y la regla desaparece. Hoy pongo a prueba la validación de datos de Excel: lo que sí protege, y por dónde se escapan los errores.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Datos que nadie revisa".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a mostrar cómo encontrar en dos clics los datos inválidos que ya están en tu archivo.

## ESCENA 03 · Contexto: el caso
[VISUAL] Foto de una bolsa de valores. Titular estilo noticiero: "Samsung Securities · abril de 2018 · 2.800 millones de acciones fantasma".
[VOZ]
{noticiero}Abril de dos mil dieciocho. En Samsung Securities, un pago de dividendos a los empleados se registra en acciones en lugar de en wones. El sistema emite unos dos mil ochocientos millones de acciones que no existían, valoradas en más de cien mil millones de dólares. Algunos empleados alcanzan a venderlas, y la acción llega a caer cerca de un doce por ciento en el día.{/noticiero}
No fue Excel. Fue un sistema que aceptó un dato absurdo sin preguntar. Y el regulador coreano señaló justamente eso: faltaban controles.

## ESCENA 04 · Por qué importa
[VISUAL] Plantilla compartida: muchas personas escribiendo en la misma hoja. Píldora "Un error de digitación se multiplica".
[VOZ]
En Excel pasa lo mismo a menor escala. Cuando una plantilla la llenan muchas personas, cada una escribe a su manera: Norte, norte con un espacio, o N r t e. Y después ninguna suma, ningún filtro y ninguna tabla dinámica cuadra. La validación de datos existe para evitar eso. La pregunta es si de verdad lo evita.

## ESCENA 05 · El escenario
[VISUAL] Plantilla: Código · Cliente · Zona · Cantidad. Reglas: Zona = lista Norte/Sur/Centro · Cantidad = número entero entre 1 y 100 · Código sin repetidos.
[VOZ]
El escenario: una plantilla de pedidos con código, cliente, zona y cantidad. Le puse tres reglas de validación. La zona, una lista desplegable con Norte, Sur y Centro. La cantidad, un número entero entre uno y cien. Y el código, sin repetidos, con una regla personalizada que usa contar si. Y el jefe dice:
{jefe}Perfecto. Ya la comparto con todo el equipo. Con esas reglas, nadie se puede equivocar.{/jefe}

## ESCENA 06 · Las reglas del experimento
[VISUAL] Lista: escribir · copiar y pegar · pegado especial › valores · hoja protegida · datos que ya estaban.
[VOZ]
Las reglas del experimento: probé cinco formas en que un dato entra a una hoja en la vida real. Escribiéndolo, copiando y pegando, pegando solo los valores, en una hoja protegida, y con datos que ya estaban antes de crear la regla.

## ESCENA 07 · Prueba 1: escribir
[VISUAL] Escribir "Nortee" → mensaje de Excel: "Este valor no coincide con las restricciones de validación de datos definidas para esta celda." Estilo Detener.
[VOZ]
Prueba uno: escribir. Si alguien escribe Nortee, con doble e, Excel lo detiene con un mensaje: el valor no coincide con las restricciones de validación. Lo mismo con una cantidad de cinco mil. Aquí la validación funciona bien, siempre que el estilo del error sea detener. Si eliges advertencia o información, la persona puede aceptar el dato malo con un clic.

## ESCENA 08 · Prueba 2: copiar y pegar
[VISUAL] Copiar "Nortee" de otra celda → Ctrl+V en la columna Zona → entra. Datos › Validación: "Cualquier valor". La regla desapareció.
[VOZ]
Prueba dos: copiar y pegar. Escribí Nortee en otra celda, la copié, y la pegué en la columna de zona con control V. Entró sin ningún aviso. Y lo peor: cuando revisé la validación de esa celda, ya no tenía ninguna regla. Al pegar, Excel pegó también el formato de la celda de origen, y eso incluye su validación, que estaba vacía. Lo mismo pasó con la cantidad de cinco mil.

## ESCENA 09 · Prueba 3: pegar solo valores
[VISUAL] Pegado especial › Valores "Nortee" → la regla sigue ahí, pero el dato inválido entra. Validation.Value = Falso.
[VOZ]
Prueba tres: pegado especial, solo valores. Esta vez la regla se quedó en la celda. Pero el dato inválido entró igual, sin aviso. La celda tiene una regla que dice Norte, Sur o Centro, y adentro dice Nortee. La validación solo revisa lo que se escribe con el teclado, no lo que se pega.

## ESCENA 10 · Prueba 4: la hoja protegida
[VISUAL] Revisar › Proteger hoja, con las celdas de entrada desbloqueadas. Pegar 5000 en Cantidad → entra.
[VOZ]
Prueba cuatro. Pensé: si protejo la hoja, dejando desbloqueadas solo las celdas donde se escribe, el pegado quedará controlado. Pegué cinco mil en la cantidad. Entró. Esta vez la regla no se borró, porque la hoja protegida no deja cambiar el formato. Pero el dato inválido quedó adentro igual.

## ESCENA 11 · Prueba 5: lo que ya estaba
[VISUAL] Columna con "Norte", "norte ", "Nrte" escritos antes. Se crea la regla → Excel no dice nada.
[VOZ]
Prueba cinco: los datos que ya estaban. Tenía tres zonas escritas antes de crear la regla: Norte, norte con un espacio al final, y N r t e. Creé la lista desplegable encima. Excel no dijo nada. Las reglas nuevas no revisan lo que ya existe.

## ESCENA 12 · El truco: rodear con un círculo
[VISUAL] Datos › Validación de datos › Rodear con un círculo datos no válidos → 2 círculos rojos.
[VOZ]
Y aquí está el truco que te prometí. En la pestaña datos, en el botón de validación de datos, hay una opción que casi nadie usa: rodear con un círculo datos no válidos. La usé y Excel dibujó dos círculos rojos, justo en norte con espacio y en N r t e. En dos clics encuentras todo lo que se coló, sin importar cómo entró.

## ESCENA 13 · Resultado
[VISUAL] Marcador: Escribir ✓ bloqueado · Pegar ✗ entra y borra la regla · Pegar valores ✗ entra · Hoja protegida ✗ entra · Datos previos ✗ sin aviso. Criterios: tiempo, precisión, errores, calidad.
[VOZ]
El resultado. De cinco formas de meter un dato, la validación detuvo una: escribirlo. En las otras cuatro, el dato malo entró sin aviso, y en una de ellas la regla desapareció. Tiempo: crear las reglas toma un minuto. Precisión: buena para quien escribe, débil para quien pega. Calidad: la validación es una ayuda, no una garantía.

## ESCENA 14 · Solución 1: listas que crecen
[VISUAL] Tabla TZonas (Norte, Sur, Centro). Se agrega "Oeste". Lista con rango fijo → Oeste no vale ✗ · Lista con =INDIRECTO("TZonas[Zonas]") → Oeste vale ✓.
[FORMULA] =INDIRECTO("TZonas[Zonas]")
[VOZ]
¿Cómo hacerlo mejor? Solución uno: que la lista salga de una tabla. Puse las zonas en una tabla llamada T zonas y agregué una nueva: Oeste. La lista que apuntaba a un rango fijo no la reconoció. La que usa indirecto con el nombre de la tabla, sí. Así, cuando cambie la lista, no tienes que corregir las reglas.

## ESCENA 15 · Solución 2: una columna de control
[VISUAL] Columna "Control": =SI(CONTAR.SI(TZonas[Zonas];C2)=0;"Revisar zona";"") + formato condicional con texto.
[FORMULA] =SI(CONTAR.SI(TZonas[Zonas];C2)=0;"Revisar zona";"")
[VOZ]
Solución dos: una columna de control. Una fórmula al lado de cada fila que revise el dato, sin importar cómo entró. Por ejemplo: si contar si de la zona en la lista da cero, que diga revisar zona. Esa columna sí detecta lo que se pegó, y se puede filtrar y contar.

## ESCENA 16 · Solución 3: otra forma de capturar
[VISUAL] Íconos: Microsoft Forms · tabla de Excel · Power Query. Píldora "Que la gente no escriba directo en la base".
[VOZ]
Solución tres: que la gente no escriba directo en tu base de datos. Si muchas personas registran información, un formulario, por ejemplo de Microsoft Forms, obliga a elegir de una lista, y nadie toca directamente tu tabla. Las respuestas se pueden abrir en Excel, y tú las revisas antes de usarlas. Con macros también se puede bloquear el pegado, pero eso es tema para otro video.

## ESCENA 17 · La revisión semanal
[VISUAL] Lista de chequeo: Rodear con un círculo datos no válidos · filtrar la columna de control · contar las zonas con UNICOS.
[VOZ]
Y un hábito que te recomiendo: una revisión rápida cada semana. Rodear con un círculo los datos no válidos, filtrar la columna de control, y sacar una lista de las zonas con únicos para ver si apareció alguna rara. Tres minutos que evitan horas de corregir informes.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Cuando diseño una plantilla para un equipo, siempre agrego un mensaje de entrada en la validación, que explica qué se debe escribir. Muchos errores no son descuidos: la persona simplemente no sabía qué se esperaba.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (validación con estilo Detener, listas desde tablas, columna de control, rodear con círculo) vs Deja de hacerlo (confiar en que la validación lo detiene todo).
[VOZ]
El veredicto: la validación de datos sí sirve, pero no es un muro. Lo que sigue valiendo: usarla con el estilo detener, con listas que salgan de tablas, una columna de control y la revisión con círculos. Lo que deberías dejar de hacer: creer que, porque pusiste una lista desplegable, nadie se puede equivocar.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": en una plantilla con validación, usa Rodear con un círculo datos no válidos y cuenta los círculos.
[VOZ]
Te dejo un reto. Abre una plantilla de tu trabajo que tenga validación de datos, y usa rodear con un círculo datos no válidos. Cuenta cuántos círculos aparecen. Te apuesto a que más de uno.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Cuántos círculos te salieron?".
[VOZ]
Cuéntame en los comentarios: ¿cuántos círculos te salieron? ¿Y cuál es el error de digitación más raro que has encontrado en un archivo?

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de validación de datos y listas desplegables que explican estos temas con mayor profundidad, con pantallas reales de Excel. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "Excel vs Google Sheets".
[VOZ]
En el próximo video pongo frente a frente a Excel y a Google Sheets, con las mismas fórmulas. Y una de ellas da un resultado distinto en cada uno. Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
