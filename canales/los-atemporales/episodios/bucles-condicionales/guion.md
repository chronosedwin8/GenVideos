---
canal: los-atemporales
tipo: concepto
tema: Bucles y condicionales para niños (con Scratch)
slug: bucles-condicionales
duracion_objetivo: 9 min
creado_para_ninos: true
elenco: Profe Edwin, Tempo, Sofi, Mateo
estado: aprobado   # borrador | aprobado (Edwin, 26 nov 2026)
siguiente_video: lista «Programación para niños» (fin de la serie de 2026)
---

<!-- Hechos con fuente en ficha.md. Bloques de Scratch con el texto oficial en español. Público: niños de 3.º a 6.º. -->

## ESCENA 01 · Gancho
[VISUAL] Mateo arma en Scratch un programa para que su gato dé diez saltos: el mismo bloque «mover (10) pasos» apilado diez veces, una torre altísima que se tambalea. Sofi lo mira con los brazos cruzados.
[GLOBO] Mateo: ¡Listo! Solo tuve que poner el bloque diez veces.
[GLOBO] Sofi: ¿Y si quieres que salte mil veces?
[VOZ]
[laughs] Mateo quería que su personaje saltara diez veces. Así que puso el mismo bloque diez veces, uno debajo del otro. ¡Mira esa torre! Funciona, sí. Pero Sofi le hace una pregunta: ¿y si quieres que salte mil veces? Mateo se queda pálido. Tranquilo, Mateo. Los programadores tienen un truco para eso. Y otro truco para que el programa tome decisiones solito. Hoy vas a aprender los dos.

## ESCENA 02 · Presentación
[VISUAL] Cortinilla del canal. Título «BUCLES y CONDICIONALES». Etiqueta «Programación · 3.º a 6.º».
[VOZ]
[cheerfully] ¡Hola, atemporales! Bienvenidos al canal donde lo que aprendes no pasa de moda. Soy el profe Edwin. Este video es para niños y niñas de tercero a sexto grado. Hace dos semanas aprendimos qué es programar y qué es un algoritmo. Hoy subimos de nivel. Vas a conocer los bucles, que sirven para repetir, y los condicionales, que sirven para decidir. Con estos dos, ya puedes hacer tus propios juegos. ¿Listos para la misión?

## ESCENA 03 · Repaso rápido
[VISUAL] Recuerdo del video anterior: la lista de pasos para lavarse los dientes. Se transforma en una fila de bloques de Scratch, uno debajo del otro, con la etiqueta «SECUENCIA».
[VOZ]
Primero, un repaso rapidito. Un algoritmo es una lista de pasos en orden. Cuando los pasos van uno detrás del otro, como en una fila, eso se llama secuencia. El computador lee el primero, después el segundo, después el tercero, y así hasta el final. Pero con solo secuencias, los programas serían larguísimos y aburridos. Y siempre harían lo mismo, pase lo que pase. Como un robot que camina hacia adelante aunque tenga una pared enfrente. Para eso existen los bucles.

## ESCENA 04 · Misión 1: los bucles
[VISUAL] Portal del tiempo. Etiqueta «MISIÓN 1 · Los bucles». Una pista atlética: un niño da vueltas. Contador de vueltas: 1, 2, 3… 10. Palabra «BUCLE» con una flecha circular.
[GLOBO] Tempo: ¡Portal del tiempo, activado!
[VOZ]
[excited] ¡Tempo, activa el portal! Misión número uno: los bucles. Un bucle es una instrucción que repite otras instrucciones. Imagina que tu profesor de educación física te dice: da diez vueltas a la cancha. No te dice: da una vuelta, da una vuelta, da una vuelta, diez veces. Te dice: repite diez veces, da una vuelta. Eso es un bucle. Y en tu vida hay bucles por todas partes. Cepillarse los dientes es mover el cepillo, una y otra vez. Y cantar el coro de una canción también es un bucle.

## ESCENA 05 · El bloque repetir
[BLOQUES] al hacer clic en 🏁 · repetir (10) [ mover (10) pasos · esperar (0.2) segundos · siguiente disfraz ]
[VISUAL] La torre de Mateo se derrumba y queda un solo bloque naranja «repetir (10)» que abraza tres bloques. El gato salta diez veces mientras un contador sube.
[VOZ]
En Scratch, el bucle es un bloque naranja que se llama repetir. Mira cómo queda el programa de Mateo. Al hacer clic en la bandera verde, repetir diez: mover diez pasos, esperar un poquito, y cambiar al siguiente disfraz. El bloque repetir abraza a los otros bloques, como una boca abierta. Todo lo que queda adentro, se repite. ¿Y si Mateo quiere mil saltos? Fácil. Cambia el diez por mil. ¡Una sola cifra, y listo!

## ESCENA 06 · Por siempre y repetir hasta que
[BLOQUES] por siempre [ mover (10) pasos · si toca un borde, rebotar ] · repetir hasta que <¿tocando (borde)?> [ mover (10) pasos ]
[VISUAL] Dos tarjetas. «POR SIEMPRE»: el gato camina y rebota en los bordes sin parar. «REPETIR HASTA QUE»: el gato camina hasta tocar el borde y se detiene.
[VOZ]
Scratch tiene dos bucles más. El primero se llama por siempre. Repite y repite, sin parar, hasta que detengas el programa. Es perfecto para los juegos, que tienen que estar atentos todo el tiempo. Y el segundo se llama repetir hasta que. Este repite hasta que pase algo. Por ejemplo: repetir hasta que toques el borde, mover diez pasos. El gato camina, camina, camina… y cuando toca el borde, se detiene. Repetir diez es un número fijo. Repetir hasta que depende de lo que pase.

## ESCENA 07 · Misión 2: los condicionales
[VISUAL] Portal. Etiqueta «MISIÓN 2 · Los condicionales». Sofi mira por la ventana: está lloviendo. Diagrama de decisión: «¿Llueve?» → Sí: paraguas · No: gorra.
[VOZ]
Misión número dos: los condicionales. Un condicional sirve para tomar decisiones. Tú tomas decisiones así todos los días. Sofi mira por la ventana y piensa: si llueve, entonces llevo paraguas. Si no, llevo gorra. Eso es un condicional. Tiene una pregunta que se responde con sí o con no. Y dependiendo de la respuesta, hace una cosa o la otra. Otro ejemplo: si tengo hambre, entonces como algo. Si el semáforo está en rojo, entonces espero. Tu cerebro hace condicionales todo el día, sin darte cuenta.

## ESCENA 08 · El bloque si… entonces
[BLOQUES] si <¿tecla (flecha derecha) presionada?> entonces [ mover (10) pasos ]
[VISUAL] Bloque naranja «si < > entonces» con un hueco en forma de rombo. Entra la pregunta celeste «¿tecla flecha derecha presionada?». Al presionar la flecha, el gato avanza.
[VOZ]
En Scratch, el condicional se llama si, entonces. Tiene un hueco en forma de rombo, para poner la pregunta. Por ejemplo: si la tecla flecha derecha está presionada, entonces mover diez pasos. El computador se pregunta: ¿están presionando la flecha? Si la respuesta es sí, el gato avanza. Si la respuesta es no, no hace nada. Las preguntas siempre se responden con sí o con no. Por eso tienen forma de rombo.

## ESCENA 09 · Si no
[BLOQUES] si <¿tocando (manzana)?> entonces [ sumar a (puntos) (1) · decir (¡Ñam!) ] si no [ decir (Busco manzanas…) ]
[VISUAL] Bloque «si… entonces… si no». El gato toca una manzana: suma un punto y dice «¡Ñam!». Si no la toca, dice «Busco manzanas…». Marcador de puntos arriba.
[VOZ]
Y si quieres que pase algo también cuando la respuesta es no, usas el bloque si, entonces, si no. Mira este ejemplo. Si el gato está tocando la manzana, entonces sumar uno a los puntos y decir ñam. Si no, decir: busco manzanas. Es como el paraguas de Sofi: una cosa si es sí, y otra cosa si es no. ¡Ya casi tenemos un juego!

## ESCENA 10 · El error de Mateo
[BLOQUES] Mal: al hacer clic en 🏁 · si <¿tecla (flecha derecha) presionada?> entonces [ mover (10) pasos ] → Bien: al hacer clic en 🏁 · por siempre [ si <¿tecla (flecha derecha) presionada?> entonces [ mover (10) pasos ] ]
[VISUAL] Mateo arma el programa sin «por siempre». Presiona la flecha… y el gato no se mueve. Mateo, frustrado. Profe Edwin arrastra el «si» dentro de un «por siempre». ¡Ahora sí!
[GLOBO] Mateo: ¡Profe, no funciona!
[VOZ]
Ahora, Mateo arma su juego. Pone: al hacer clic en la bandera, si la flecha derecha está presionada, mover diez pasos. Presiona la flecha… y nada. [laughs] ¡Profe, no funciona! <!-- APORTE: confirmado por Edwin 26 nov 2026 --> Este es el error que más veo en mis clases de Scratch. El programa sí funciona, pero pregunta una sola vez, justo cuando haces clic en la bandera. En ese momento no estabas presionando nada, y ahí se acabó. La solución es meter el si dentro de un por siempre. Así el programa pregunta una y otra vez, todo el tiempo. Un bucle con un condicional adentro. ¡Esa es la receta de casi todos los videojuegos!

## ESCENA 11 · Juntos son poderosos
[BLOQUES] al hacer clic en 🏁 · por siempre [ si <¿tecla (flecha derecha) presionada?> entonces [ mover (10) pasos ] · si <¿tocando (manzana)?> entonces [ sumar a (puntos) (1) ] ]
[VISUAL] Juego completo: el gato se mueve con la flecha y suma puntos al tocar manzanas que caen. Sofi y Mateo juegan y celebran.
[VOZ]
Mira lo que pasa cuando juntamos todo. Al hacer clic en la bandera, por siempre: si la flecha derecha está presionada, mover diez pasos. Y si estás tocando la manzana, sumar un punto. Con un bucle y dos condicionales, ¡ya tenemos un juego! Los videojuegos que juegas en el celular o en la consola funcionan con esta misma idea, pero con muchísimos más bloques. Revisan una y otra vez qué está pasando, y deciden qué hacer.

## ESCENA 12 · Misión 3: bucles y condicionales en tu ciudad
[VISUAL] Portal hacia una glorieta de Bogotá. Semáforos que cambian en ciclo: verde, amarillo, rojo. Un peatón presiona un botón. Tarjeta: «20 sep 2026 · Bogotá, calle 63 con carrera 50: semáforos con botón peatonal y para bicicletas».
[GLOBO] Tempo: ¡Bip! Noticia del presente.
[VOZ]
Misión número tres. Tempo nos trae un ejemplo de la vida real. En septiembre de este año empezaron a funcionar unos semáforos nuevos en una glorieta de Bogotá, en la calle sesenta y tres con carrera cincuenta. Tienen semáforos para bicicletas, y pasos peatonales con un botón. ¿Ves los bucles y los condicionales? Una idea sencilla de cómo funciona sería esta. El semáforo repite su ciclo de colores, una y otra vez: eso es un bucle. Y si alguien presiona el botón, entonces le llega el turno al peatón: eso es un condicional. Alguien tuvo que programar esas decisiones.

## ESCENA 13 · Reto: el juego de las palmas
[VISUAL] Tempo lanza el reto. Tarjeta con un «programa» para personas: «repetir 3 [ aplaudir · saltar ] · si alguien dice ¡ya!, entonces sentarse, si no, seguir de pie». Sofi y Mateo lo hacen.
[GLOBO] Tempo: Reto: programa a tu familia con un bucle.
[VOZ]
Ahora, tu reto. Escribe un programa para personas y juégalo con tu familia o tus amigos. Por ejemplo: repetir tres veces, aplaudir y saltar. Después, si alguien dice ya, entonces todos se sientan. Si no, se quedan de pie. Inventa tus propios bucles y condicionales. Y si tienes un computador, abre Scratch, que es gratis, y arma el juego del gato y la manzana. ¡Con la ayuda de un adulto!

## ESCENA 14 · Quiz
[QUIZ] 1) Un bucle sirve para… A) Decidir B) Repetir → B · 2) ¿Qué bloque usas para tomar una decisión? A) Repetir 10 B) Si… entonces → B · 3) ¿Por qué no funcionaba el juego de Mateo? A) Faltaba el por siempre B) El gato estaba cansado → A
[VISUAL] Tarjetas de quiz con cuenta regresiva de cinco segundos. Mateo responde la tercera riéndose.
[VOZ]
¡Llegó el quiz! Pregunta uno. Un bucle sirve para… A, decidir. B, repetir. ¡Es la B, repetir! Pregunta dos. ¿Qué bloque usas para tomar una decisión? A, repetir diez. B, si, entonces. ¡La B! Pregunta tres. ¿Por qué no funcionaba el juego de Mateo? A, porque faltaba el por siempre. B, porque el gato estaba cansado. [laughs] ¡La A! Faltaba el por siempre. ¿Cuántas acertaste?

## ESCENA 15 · Resumen
[VISUAL] Tres tarjetas: «1. Secuencia = pasos en fila» · «2. Bucle = repetir (repetir, por siempre, repetir hasta que)» · «3. Condicional = decidir (si… entonces, si no)».
[VOZ]
Repasemos en tres ideas. Uno: una secuencia son pasos en orden, uno detrás del otro. Dos: un bucle repite instrucciones, con repetir, por siempre o repetir hasta que. Tres: un condicional toma decisiones con una pregunta de sí o no, con el bloque si, entonces, y si no. Y el secreto de los juegos: un bucle con condicionales adentro.

## ESCENA 16 · Cierre
[VISUAL] Elenco completo celebrando el fin de año con el juego del gato en pantalla. Tarjeta: «Serie Programación para niños».
[VOZ]
Así termina nuestra serie de programación de este año. Ya sabes qué es un algoritmo, qué es un programa, qué es un bug, y ahora, cómo repetir y cómo decidir. ¡Eres todo un programador o programadora! Si te perdiste algún video, búscalo en la lista de programación para niños. Pídele a un adulto que te ayude a suscribirte, que el próximo año vienen muchas más misiones. [cheerfully] Recuerda: lo que aprendes hoy, te sirve siempre.
