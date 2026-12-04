---
canal: los-atemporales
tipo: ciencia
tema: ¿Por qué 23 personas bastan para tener más del 50 % de probabilidad de compartir cumpleaños?
slug: paradoja-cumpleanos
duracion_objetivo: 9 min
creado_para_ninos: false
publico: bachillerato (9.º a 11.º)
estilo: normal
elenco: Profe Edwin, Tempo · invitado: Richard von Mises
voces: tempo
estado: aprobado   # Edwin, 30 nov 2026
publicacion: mié 21 abr 2027, 4:00 p. m.
siguiente_video: altura-avion-triangulacion
---

<!-- Cuentas verificadas con Python (ficha.md). Supuestos: 365 días, cumpleaños uniformes e independientes. -->

## ESCENA 01 · Gancho
[VISUAL] Un salón con 23 estudiantes. Encima de cada uno, una fecha. Dos fechas iguales se iluminan: «14 de agosto». Pregunta en grande: «¿Casualidad?». Barra de probabilidad: «50,7 %». FOTO: un salón de clase lleno de estudiantes.
[VOZ]
En tu salón hay veintitrés estudiantes. ¿Qué tan probable es que dos de ellos cumplan años el mismo día? El año tiene trescientos sesenta y cinco días, así que parece casi imposible. La mayoría de la gente diría que un diez por ciento, quizás menos. Pero la respuesta real es más de la mitad: un cincuenta coma siete por ciento. Y con treinta estudiantes, más del setenta por ciento. Esto se llama la paradoja del cumpleaños.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla con el portal y Tempo. Título «La paradoja del CUMPLEAÑOS». Etiqueta «Matemáticas · 9.º a 11.º». Tempo con un gorro de fiesta y un pastel.
[VOZ]
[cheerfully] ¡Hola, atemporales! Bienvenidos al canal donde lo que aprendes no pasa de moda. Soy el profe Edwin, y este video es para estudiantes de noveno a once. Hoy vamos a calcular una probabilidad que parece imposible, y vamos a entender por qué nuestra intuición se equivoca tanto. Te advierto: después de este video, vas a querer preguntarles la fecha de cumpleaños a todos tus compañeros.
{tempo}Yo cumplo años el uno de enero de dos mil trescientos ochenta y ocho. Nadie me gana.{/tempo}
Ya veremos, Tempo. Al final te dejo un reto con un salón de treinta.

## ESCENA 03 · Primero, las reglas del juego
[VISUAL] Tarjeta «SUPUESTOS» con tres casillas: «1. El año tiene 365 días (sin 29 de febrero) · 2. Cada día es igual de probable · 3. No hay gemelos ni relación entre las fechas». Luego dos preguntas distintas en dos columnas: «¿Dos CUALESQUIERA comparten?» y «¿Alguien comparte MI cumpleaños?».
[VOZ]
Antes de calcular, definamos las reglas, porque en probabilidad son la mitad del problema. Vamos a suponer tres cosas. Primero, que el año tiene trescientos sesenta y cinco días: dejamos por fuera el veintinueve de febrero. Segundo, que cualquier día es igual de probable para nacer. Y tercero, que en el grupo no hay gemelos. Y ahora, lo más importante: la pregunta es si dos personas cualesquiera del grupo cumplen el mismo día. No es la probabilidad de que alguien cumpla el mismo día que tú. Esas son dos preguntas muy diferentes, y confundirlas es la razón por la que esta paradoja sorprende a tanta gente.

## ESCENA 04 · El secreto está en las parejas
[VISUAL] Puntos que representan personas. Con 2 personas: 1 línea. Con 3: 3 líneas. Con 4: 6 líneas. Con 23: una red enorme de líneas. Fórmula: «parejas = n · (n − 1) ÷ 2 → 23 · 22 ÷ 2 = 253».
[VOZ]
¿Por qué la probabilidad es tan alta? Porque no estamos comparando personas, sino parejas. Con dos personas, hay una sola pareja posible. Con tres personas, hay tres parejas. Con cuatro, ya hay seis. Y con veintitrés personas, ¿cuántas parejas hay? Cada persona puede formar pareja con las otras veintidós. Veintitrés por veintidós da quinientos seis, pero así contamos cada pareja dos veces, así que dividimos entre dos. Doscientas cincuenta y tres parejas. ¡Doscientas cincuenta y tres oportunidades de coincidir! Ahora el cincuenta por ciento ya no parece tan loco, ¿verdad? Tu intuición pensaba en veintitrés. La matemática piensa en doscientas cincuenta y tres.

## ESCENA 05 · El truco del complemento
[VISUAL] Tarjeta: «P(alguna coincidencia) = 1 − P(ninguna coincidencia)». Una balanza: de un lado «al menos una pareja», del otro «todos diferentes»; juntas suman 100 %. Ejemplo sencillo con un dado: «P(al menos un 6 en 2 lanzamientos) = 1 − (5/6)²».
[VOZ]
Para calcularlo, usamos un truco muy útil en probabilidad: el complemento. Calcular directamente la probabilidad de al menos una coincidencia es complicado, porque puede haber una pareja, o dos, o tres. Pero lo contrario es fácil: que todos cumplan en días diferentes. Y como una de las dos cosas tiene que pasar, sus probabilidades suman el cien por ciento. Entonces, la probabilidad de que haya alguna coincidencia es uno menos la probabilidad de que no haya ninguna. Es como preguntar cuál es la probabilidad de sacar al menos un seis en dos lanzamientos de un dado: es más fácil calcular la de no sacar ninguno, y restarla.

## ESCENA 06 · La cuenta paso a paso
[VISUAL] Personas que llegan una por una a un calendario. La primera: «365/365». La segunda debe evitar 1 día: «364/365». La tercera evita 2: «363/365»… La número 23: «343/365». Multiplicación que se va acumulando: «≈ 0,4927». Resultado: «1 − 0,4927 = 0,5073 → 50,7 %». Gráfica de la curva: 10 → 11,7 % · 23 → 50,7 % · 30 → 70,6 % · 50 → 97 % · 70 → 99,9 %.
[VOZ]
Hagámoslo paso a paso. La primera persona puede cumplir cualquier día: trescientos sesenta y cinco de trescientos sesenta y cinco. La segunda tiene que evitar ese día: le quedan trescientos sesenta y cuatro de trescientos sesenta y cinco. La tercera tiene que evitar dos días: trescientos sesenta y tres. Y así, hasta la persona número veintitrés, que tiene que evitar veintidós días. Multiplicamos todas esas fracciones, y la probabilidad de que nadie coincida da más o menos cero coma cuarenta y nueve. Entonces, la de que alguien coincida es uno menos eso: cincuenta coma siete por ciento. Mira la curva: con cincuenta personas ya es el noventa y siete por ciento, y con setenta, casi seguro.

## ESCENA 07 · El error típico: la mitad de 365
[VISUAL] Pizarra: «✗ Necesito 183 personas (365 ÷ 2)». Luego: «✗ Con 23 personas, alguien cumple el mismo día que YO: 50 %». Cálculo correcto en verde: «Que alguien comparta TU fecha, con 22 personas más: ≈ 5,9 %».
[VOZ]
El error más común es pensar: si el año tiene trescientos sesenta y cinco días, necesito la mitad, unas ciento ochenta y tres personas, para tener el cincuenta por ciento. Ese razonamiento sería correcto si preguntaras por una fecha fija. Pero estamos comparando todas las parejas. Y aquí está la otra confusión. Con veintitrés personas, la probabilidad de que alguien cumpla el mismo día que tú es apenas de un cinco coma nueve por ciento. Es baja, porque ahí solo cuentan las veintidós parejas que te incluyen a ti.
<!-- APORTE: confirmado por Edwin 30 nov 2026 -->
Cada año hago la prueba en un salón de treinta. Casi siempre aparece una pareja, y el salón estalla. Una vez no hubo ninguna, y también sirvió: setenta por ciento no es cien por ciento.

## ESCENA 08 · Experimento: simula 20 salones en una hoja de cálculo
[VISUAL] Una hoja de cálculo: 23 celdas con la fórmula «=ALEATORIO.ENTRE(1;365)». Al lado, una celda que detecta repetidos con CONTAR.SI. Se presiona F9 varias veces y se anota «sí / no». Tabla de 20 intentos: «11 sí · 9 no → 55 %». FOTO: un calendario de pared con fechas marcadas. Al final, una simulación de 20 000 grupos: «51,1 %».
[VOZ]
Puedes comprobarlo tú mismo con una hoja de cálculo. En una columna, escribe veintitrés veces la fórmula aleatorio punto entre, de uno a trescientos sesenta y cinco. Cada celda es el cumpleaños de una persona imaginaria, contando los días del año. En otra columna, usa contar punto si para ver si algún número aparece más de una vez. Ahora presiona la tecla F nueve para generar un grupo nuevo, y anota si hubo coincidencia o no. Hazlo veinte veces. Con tan pocos intentos, el resultado puede variar, pero debería rondar la mitad. Yo lo simulé con veinte mil grupos en un computador, y dio cincuenta y uno por ciento. La teoría y el experimento coinciden.

## ESCENA 09 · ¿Y en la vida real?
[VISUAL] Dos tarjetas. 1) Un gráfico de nacimientos por mes que no es plano: «Los nacimientos no son uniformes → la probabilidad sube un poco». 2) Un candado digital y dos archivos distintos con la misma «huella» (hash): «Ataque de cumpleaños: buscar coincidencias es más fácil de lo que parece».
[VOZ]
¿Y en la vida real, con fechas reales? Ahí pasa algo curioso. Los nacimientos no se reparten igual en todo el año: hay meses en que nacen más bebés que en otros. Y cuando las fechas no son uniformes, la probabilidad de coincidir sube un poquito. Así que nuestro cálculo es, más bien, el caso mínimo. Esta paradoja también es importante en ciberseguridad. Los sistemas usan huellas digitales de los archivos, llamadas hash, y se supone que dos archivos distintos no deberían tener la misma huella. Pero, igual que con los cumpleaños, encontrar dos que coincidan es más fácil de lo que parece. Por eso a ese tipo de ataque se le llama, literalmente, ataque de cumpleaños.

## ESCENA 10 · Caso actual: las selecciones del Mundial 2026
[VISUAL] Tempo trae la tarjeta: «Mundial 2026 · 48 selecciones · 26 jugadores cada una». Cálculo: «P(coincidencia en una selección) ≈ 59,8 % · Se esperan ≈ 29 de 48 selecciones». Una cuadrícula de 48 escudos genéricos, sin marcas: unos 29 se iluminan. FOTO: una selección de fútbol en la foto oficial (ilustración genérica).
[VOZ]
{tempo}Cálculo especial para el Mundial de dos mil veintiséis: cuarenta y ocho selecciones, veintiséis jugadores cada una.{/tempo}
Hagamos la cuenta con el Mundial de dos mil veintiséis. Cada selección llevó veintiséis jugadores. Con veintiséis personas, la probabilidad de que al menos dos cumplan el mismo día es de casi el sesenta por ciento. Y como fueron cuarenta y ocho selecciones, si las fechas fueran uniformes, esperaríamos que unas veintinueve tuvieran al menos una pareja de cumpleañeros. Aquí tienes un proyecto: busca las listas oficiales de jugadores con sus fechas de nacimiento, revisa varias selecciones y cuenta cuántas tienen coincidencias. Después, compara tu resultado con la teoría. Así se trabaja en estadística: se predice y se verifica con datos reales.

## ESCENA 11 · Curiosidad histórica: un problema de café
[VISUAL] Portal del tiempo hacia la década de 1930. Etiqueta «HISTORIA · Richard von Mises». Un matemático con anteojos frente a una pizarra llena de fracciones. Antes, en una mesa de café, otro matemático le plantea el acertijo a sus amigos: «¿Cuántas personas hacen falta…?». Libro de 1939.
[VOZ]
{tempo}¡Portal del tiempo, activado! Destino: Europa, década de mil novecientos treinta.{/tempo}
No se sabe con exactitud quién planteó primero este problema. Se le atribuye al matemático británico Harold Davenport, que lo comentaba hacia mil novecientos veintisiete, pero no lo publicó. En mil novecientos treinta y nueve, el matemático austriaco Richard von Mises publicó un análisis del problema. Von Mises fue uno de los grandes pensadores de la probabilidad y la estadística. Desde entonces, la paradoja del cumpleaños se volvió uno de los ejemplos favoritos de los profesores. No porque cambie el mundo, sino porque nos enseña una lección muy valiosa: nuestra intuición no es buena contando parejas.

## ESCENA 12 · Reto final: un salón de treinta
[VISUAL] Tarjeta «RETO». Un salón de 30 estudiantes. Pregunta 1: «¿Probabilidad de que al menos dos compartan cumpleaños?». Opciones: «A) ≈ 8 % · B) ≈ 50 % · C) ≈ 71 %». Cuenta regresiva de 5 s. Respuesta: C. Pregunta 2: «¿Y de que alguien cumpla el mismo día que TÚ?» → «≈ 7,6 %».
[VOZ]
Tu reto. En un salón hay treinta estudiantes. ¿Cuál es la probabilidad de que al menos dos cumplan el mismo día? A: más o menos ocho por ciento. B: más o menos cincuenta por ciento. C: más o menos setenta y uno por ciento. Cinco segundos. ¡La respuesta es la C! Con treinta personas hay cuatrocientas treinta y cinco parejas, y la probabilidad sube al setenta por ciento. Ahora, la pregunta trampa: ¿y la probabilidad de que alguno de los otros veintinueve cumpla el mismo día que tú? Solo un siete coma seis por ciento. Esa era la opción A. Haz la prueba en tu salón y cuéntame en los comentarios si encontraron una pareja.

## ESCENA 13 · Resumen y cierre
[VISUAL] Tres tarjetas: «1. Con 23 personas hay 253 parejas → 50,7 %» · «2. P(alguna) = 1 − P(ninguna)» · «3. "Dos cualesquiera" ≠ "alguien igual a mí"». Tempo apaga las velas de su pastel.
[VOZ]
Repasemos. Uno: con veintitrés personas hay doscientas cincuenta y tres parejas, y por eso la probabilidad de una coincidencia pasa del cincuenta por ciento. Dos: para calcularlo, usamos el complemento: uno menos la probabilidad de que nadie coincida. Tres: que dos personas cualesquiera compartan cumpleaños no es lo mismo que alguien comparta el tuyo. En el próximo video volvemos a la trigonometría: cómo calcular la altura de un avión desde dos puntos en la Tierra. [cheerfully] Recuerda: lo que aprendes hoy, te sirve siempre.
