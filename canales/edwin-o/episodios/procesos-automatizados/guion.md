---
canal: edwin-o
tipo: experimento
tema: ¿Por qué las empresas siguen haciendo a mano lo que debería estar automatizado? 96 acciones contra 1 clic
slug: procesos-automatizados
serie: Excel sin filtros (30)
programa: Excel para Microsoft 365 en español (Power Query desde una carpeta)
duracion_objetivo: 9 min
estado: aprobado   # lote pedido por Edwin el 28 nov 2026 (sin revisiones intermedias); revisa al final
siguiente_video: ¿El fin de los cursos de Excel? Lo que la IA cambia al aprender
voces: principal = Edwin · {jefe} = Jaider (el jefe que pide el consolidado mensual)
---

<!-- Prueba real en Excel 365 (COM): codigo/resultados_com.txt · Caso: McKinsey Global Institute, «A future that works» (ene 2017) -->

## ESCENA 01 · Provocación
[VISUAL] Contador de acciones: 1, 2, 3… 96 (abrir, copiar, pegar, cerrar) vs un botón "Actualizar". Título "96 vs 1".
[VOZ]
[curious] Cada mes, en miles de oficinas, alguien abre doce archivos, copia, pega, cierra, y repite. Lo conté: son noventa y seis acciones. Hice lo mismo con un solo clic, y además el total salió exacto. Hoy te muestro la prueba, y por qué tantas empresas siguen haciéndolo a mano.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla "Excel sin filtros" + tarjeta "Lo que se repite, se automatiza".
[VOZ]
[excited] ¡Bienvenidos, amigos del canal! Vamos en busca del poder tecnológico. Esto es Excel sin filtros. Y quédate hasta el final, porque te voy a dar una fórmula sencilla para decidir qué automatizar primero.

## ESCENA 03 · Contexto
[VISUAL] Tarjeta: McKinsey Global Institute, "A future that works" (enero de 2017): ~60 % de las ocupaciones tienen al menos 30 % de actividades técnicamente automatizables · menos del 5 % se podría automatizar por completo.
[VOZ]
El contexto. En dos mil diecisiete, el McKinsey Global Institute analizó más de dos mil actividades de trabajo en unas ochocientas ocupaciones. Su conclusión: en cerca del sesenta por ciento de las ocupaciones, al menos el treinta por ciento de las actividades se podría automatizar con la tecnología que ya existía. Pero menos del cinco por ciento se podría automatizar por completo. No se trata de reemplazar personas, sino tareas.

## ESCENA 04 · Por qué importa
[VISUAL] Íconos: tarea repetida cada mes · copiar y pegar · error humano · horas perdidas. Píldora "Lo repetitivo es donde más nos equivocamos".
[VOZ]
¿Por qué importa? Porque las tareas que se repiten igual cada semana o cada mes son las que más tiempo roban, y también donde más nos equivocamos. Cuando una persona copia y pega por centésima vez, es muy fácil saltarse un archivo o pegarlo dos veces.

## ESCENA 05 · El escenario
[VISUAL] Carpeta "ventas_mensuales" con 12 archivos (ventas_01-ene.xlsx … ventas_12-dic.xlsx), 1.500 ventas cada uno.
[VOZ]
El escenario: una carpeta con doce archivos de ventas, uno por mes, de mil quinientas ventas cada uno. Dieciocho mil ventas en total. Y el jefe dice, como cada mes:
{jefe}Necesito el consolidado del año para mañana temprano.{/jefe}

## ESCENA 06 · Las reglas
[VISUAL] Lista: camino manual (contar acciones) · camino automático (Power Query desde la carpeta) · comparar el total · y llega un archivo nuevo.
[VOZ]
Las reglas: dos caminos. El manual, contando cada acción. Y el automático, con Power Query leyendo la carpeta completa. Comparo el total con el valor real. Y al final llega un archivo nuevo, como pasa en la vida real.

## ESCENA 07 · El camino manual
[VISUAL] Por archivo: abrir · ir a la hoja · seleccionar · copiar · cambiar al consolidado · ir al final · pegar · cerrar = 8 acciones × 12 = 96.
[VOZ]
El camino manual. Por cada archivo: abrirlo, ir a la hoja, seleccionar los datos, copiar, cambiar al consolidado, ir al final, pegar y cerrar. Ocho acciones. Por doce archivos, noventa y seis acciones, cada mes. Y en cada una de ellas puedes equivocarte: copiar sin el último renglón, pegar encima de otro mes, o saltarte un archivo.

## ESCENA 08 · Lo que cuesta un error
[VISUAL] Si se salta un mes: el total baja ~683.000 (un mes de ventas) sin ninguna alerta.
[VOZ]
¿Y cuánto cuesta un error así? En mi prueba, cada mes suma alrededor de seiscientos ochenta mil. Si te saltas un archivo, el total del año queda corto en esa cifra, y nada te avisa. El informe se ve igual de profesional. Solo que está mal.

## ESCENA 09 · El camino automático
[VISUAL] Power Query: Origen = Folder.Files("…\ventas_mensuales") · solo .xlsx · Excel.Workbook · Combinar · Tipos.
[VOZ]
El camino automático. En Power Query, en lugar de abrir cada archivo, le digo: lee esta carpeta. Filtro solo los archivos de Excel, saco la hoja de ventas de cada uno, los combino y le pongo el tipo de dato a cada columna. Esta consulta la armas una sola vez, en pocos minutos, con los botones del editor. Y si un archivo llega con las columnas en otro orden, Power Query combina por el nombre de la columna, como vimos en el video de Power Query contra fórmulas.

## ESCENA 10 · El resultado automático
[VISUAL] Actualizar → 18.000 ventas en 3,7 s · suma 8.183.143 = total real ✓.
[VOZ]
Y el resultado. Presioné actualizar, y en tres coma siete segundos Power Query leyó los doce archivos: dieciocho mil ventas. La suma, ocho millones ciento ochenta y tres mil ciento cuarenta y tres, coincidió exactamente con el total real. Sin abrir ningún archivo, y sin copiar ni pegar.

## ESCENA 11 · Llega un archivo nuevo
[VISUAL] Se agrega ventas_13-ene-siguiente.xlsx a la carpeta → Actualizar → 19.500 ventas en 2,4 s ✓ · suma correcta.
[VOZ]
Ahora llega el archivo del mes siguiente. Lo guardé en la misma carpeta, presioné actualizar, y en dos coma cuatro segundos el consolidado pasó a diecinueve mil quinientas ventas, con la suma correcta. No tuve que tocar la consulta. El mes que viene, el trabajo será el mismo: guardar el archivo y presionar un botón.

## ESCENA 12 · Resultado
[VISUAL] Tarjetas: Tiempo: 96 acciones vs 1 clic (3,7 s) · Precisión: total exacto · Errores: saltarse un mes = −683.000 sin aviso · Calidad: el proceso queda documentado.
[VOZ]
El resultado. Tiempo: de noventa y seis acciones a un clic. Precisión: el total automático coincidió con el real, al peso. Errores: en el camino manual, un solo descuido le quita al total un mes entero sin avisar. Calidad: la consulta deja cada paso documentado, y cualquiera puede revisarla.

## ESCENA 13 · Entonces, ¿por qué se sigue haciendo a mano?
[VISUAL] Lista: "siempre se ha hecho así" · nadie mide el tiempo · no saben que existe · miedo a dañar algo · el que sabe no tiene tiempo para enseñar.
[VOZ]
Entonces, ¿por qué tantas empresas lo siguen haciendo a mano? No tengo una encuesta para darte porcentajes, pero hay razones que se repiten: porque siempre se ha hecho así, porque nadie mide cuánto tiempo se va en eso, porque no saben que existe una alternativa, por miedo a dañar algo que funciona, o porque quien sabe automatizar no tiene tiempo de enseñar. Y a veces hay miedo de que, si la tarea se automatiza, el trabajo de alguien deje de ser necesario. Pero automatizar lo repetitivo libera tiempo para lo que sí necesita criterio.

## ESCENA 14 · La fórmula para decidir
[VISUAL] Fórmula: Minutos por vez × Veces al año = Minutos al año. Ejemplo: 45 min × 12 = 540 min (9 horas).
[FORMULA] =Minutos_por_vez*Veces_al_año
[VOZ]
Y la fórmula que te prometí, para decidir qué automatizar primero. Multiplica los minutos que te toma una tarea por las veces que la haces al año. Por ejemplo, una tarea de cuarenta y cinco minutos que haces cada mes son quinientos cuarenta minutos al año: nueve horas. Haz la lista de tus tareas repetidas, calcula ese número, y empieza por la más grande.

## ESCENA 15 · Las herramientas
[VISUAL] Tarjetas: Power Query (unir y limpiar sin código) · Tablas y fórmulas modernas (cálculos que se actualizan) · Macros VBA (acciones en Excel de escritorio) · Power Automate (flujos entre aplicaciones).
[VOZ]
¿Con qué automatizar? Para unir y limpiar archivos, Power Query, sin escribir código. Para cálculos que se actualizan solos, tablas y fórmulas modernas. Para acciones dentro de Excel de escritorio, macros. Y para mover información entre aplicaciones, como guardar adjuntos de correo en una carpeta, Microsoft tiene Power Automate. Y para cosas sencillas, a veces basta con una tabla y una tabla dinámica bien hechas.

## ESCENA 16 · Empieza pequeño
[VISUAL] Pasos: 1 una sola tarea · 2 hazla en paralelo un mes (manual y automática) · 3 compara totales · 4 documenta · 5 suelta la manual.
[VOZ]
Un consejo para empezar sin miedo: elige una sola tarea. Durante un mes, hazla de las dos formas, manual y automática, y compara los totales. Cuando coincidan, documenta cómo funciona, y entonces sí, deja la forma manual. Así nadie corre riesgos. Y antes de cambiar cualquier proceso, guarda una copia de los archivos originales.

## ESCENA 17 · Lo que no se debe automatizar
[VISUAL] Comparar: Sí (repetitivo, con reglas claras, frecuente) vs No todavía (cambia cada vez, necesita criterio, se hace una vez al año y es sencillo).
[VOZ]
Ojo: no todo se debe automatizar. Si una tarea cambia cada vez, si necesita criterio humano, o si se hace una vez al año y toma cinco minutos, automatizarla puede costar más de lo que ahorra. Lo ideal es lo repetitivo, frecuente y con reglas claras.

## ESCENA 18 · El aporte de Edwin
[VISUAL] Tarjeta del aporte de Edwin.
[VOZ]
<!-- APORTE: confirmado por Edwin el 30 nov 2026 -->
Cuando visito una empresa, le pregunto a cada persona qué hace todos los meses de la misma forma. Casi siempre, la primera respuesta ya es algo que se puede automatizar.

## ESCENA 19 · Veredicto
[VISUAL] Veredicto: Sigue valiendo (Power Query para lo repetitivo, medir minutos × veces, empezar con una tarea) vs Deja de hacerlo (copiar y pegar archivos cada mes · confiar en que nadie se salta un archivo).
[VOZ]
El veredicto: muchas tareas se siguen haciendo a mano por costumbre, no por necesidad. Lo que sigue valiendo: Power Query para lo repetitivo, medir minutos por veces al año, y empezar por una sola tarea. Lo que deberías dejar de hacer: copiar y pegar archivos cada mes, y confiar en que nadie se va a saltar uno.

## ESCENA 20 · Tu reto
[VISUAL] Tarjeta "Tu reto": lista 3 tareas repetidas · calcula minutos × veces al año · elige la mayor.
[VOZ]
Te dejo un reto. Escribe tres tareas que repites cada semana o cada mes. Calcula los minutos por las veces al año de cada una, y elige la más grande. Esa es tu primera automatización.

## ESCENA 21 · Debate
[VISUAL] Píldora "💬 ¿Qué haces a mano cada mes?".
[VOZ]
Cuéntame en los comentarios: ¿qué tarea haces a mano cada mes que sabes que debería estar automatizada? Quizás la próxima prueba sea con tu idea.

## ESCENA 22 · Canal y tienda
[VISUAL] Tarjeta "Más a fondo en el canal" + tienda con QR.
[VOZ]
En el canal tienes videos de Power Query y de macros, con pantallas reales de Excel, que explican estos temas con mayor profundidad. Y pásate por la tienda, en edwin ortiz punto net, donde encontrarás muchas soluciones hechas con Excel.

## ESCENA 23 · Cierre
[VISUAL] Cierre con próximo video: "¿El fin de los cursos de Excel?".
[VOZ]
En el próximo video respondo una pregunta polémica: si la inteligencia artificial te contesta todo, ¿se acabaron los cursos de Excel? Suscríbete para no perdértelo. Y recuerda: vamos en busca del poder tecnológico.
